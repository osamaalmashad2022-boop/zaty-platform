// @vitest-environment node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { Client } from '@libsql/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ACTIVATE_MAX_BODY_BYTES,
  AUTH_MAX_BODY_BYTES,
  MAX_ACTIVATION_CODE_LENGTH,
  SYNC_MAX_BODY_BYTES,
  SYNC_MAX_PAYLOAD_JSON_BYTES,
  TELEMETRY_MAX_BODY_BYTES,
  TELEMETRY_MAX_ITEMS,
  getClientIp,
  resetRateLimiter,
} from '@/lib/api/security';
import {
  createDbClient,
  resetDbClient,
  resolveDbConfig,
  setDbClientOverride,
} from '@/db/client';
import { ensureSchema } from '@/db/schema';
import { POST as activateRoute } from '@/app/api/activate/route';
import { DELETE as deleteAccountRoute } from '@/app/api/auth/delete-account/route';
import { POST as loginRoute } from '@/app/api/auth/login/route';
import { POST as logoutRoute } from '@/app/api/auth/logout/route';
import { GET as meRoute } from '@/app/api/auth/me/route';
import { GET as oauthRoute } from '@/app/api/auth/oauth/[provider]/route';
import { POST as registerRoute } from '@/app/api/auth/register/route';
import { POST as syncRoute } from '@/app/api/sync/route';
import { POST as frictionRoute } from '@/app/api/telemetry/friction/route';

function extractCookieValue(
  setCookieHeader: string | null,
  name: string,
): string | null {
  if (!setCookieHeader) return null;
  const regex = new RegExp(`${name}=([^;]+)`);
  const match = regex.exec(setCookieHeader);
  return match ? match[1] : null;
}

describe('API route hardening: rate limits, payload bounds, telemetry courseId & Workers guard', () => {
  let dbFilePath: string;
  let client: Client;

  beforeEach(async () => {
    resetRateLimiter();
    resetDbClient();
    dbFilePath = path.join(
      os.tmpdir(),
      `sl-api-hardening-${Date.now()}-${Math.random().toString(36).slice(2)}.db`,
    );
    client = createDbClient({
      url: `file:${dbFilePath.replace(/\\/g, '/')}`,
    });
    setDbClientOverride(client);
    await ensureSchema(client);
  });

  afterEach(() => {
    vi.useRealTimers();
    resetRateLimiter();
    resetDbClient();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    for (const suffix of ['', '-wal', '-shm', '-journal']) {
      try {
        fs.rmSync(`${dbFilePath}${suffix}`, { force: true });
      } catch {
        // Ignore Windows handle release timing
      }
    }
  });

  it('enforces sliding-window rate limits (429 + Retry-After), isolates by IP, and resets after window', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-25T10:00:00Z'));

    // /api/auth/login allows 15 requests per 60s per IP
    for (let i = 0; i < 15; i += 1) {
      const res = await loginRoute(
        new Request('http://localhost/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'cf-connecting-ip': '203.0.113.10',
          },
          body: JSON.stringify({ email: 'nobody@example.com', password: 'wrong' }),
        }),
      );
      expect(res.status).toBe(401);
    }

    const blocked = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.10',
        },
        body: JSON.stringify({ email: 'nobody@example.com', password: 'wrong' }),
      }),
    );
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get('Retry-After'))).toBeGreaterThanOrEqual(1);
    expect(blocked.headers.get('X-RateLimit-Limit')).toBe('15');
    expect(blocked.headers.get('X-RateLimit-Remaining')).toBe('0');

    // Different IP via x-forwarded-for is not blocked
    const otherIpRes = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-forwarded-for': '203.0.113.99, 10.0.0.1',
        },
        body: JSON.stringify({ email: 'nobody@example.com', password: 'wrong' }),
      }),
    );
    expect(otherIpRes.status).toBe(401);

    // Verify true sliding-window expiry (1 request at t=0, 14 at t=50s, at t=61s only the t=0 entry expired -> 1 succeeds then 1 blocks)
    vi.setSystemTime(new Date('2026-11-25T10:05:00Z'));
    const firstSliding = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.55',
        },
        body: JSON.stringify({ email: 'nobody@example.com', password: 'wrong' }),
      }),
    );
    expect(firstSliding.status).toBe(401);

    vi.advanceTimersByTime(50_000);
    for (let i = 0; i < 14; i += 1) {
      const r = await loginRoute(
        new Request('http://localhost/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'cf-connecting-ip': '203.0.113.55',
          },
          body: JSON.stringify({ email: 'nobody@example.com', password: 'wrong' }),
        }),
      );
      expect(r.status).toBe(401);
    }

    vi.advanceTimersByTime(11_000); // t=61s: initial request expired, 14 still active
    const slidingAllowed = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.55',
        },
        body: JSON.stringify({ email: 'nobody@example.com', password: 'wrong' }),
      }),
    );
    expect(slidingAllowed.status).toBe(401);

    const slidingBlocked = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.55',
        },
        body: JSON.stringify({ email: 'nobody@example.com', password: 'wrong' }),
      }),
    );
    expect(slidingBlocked.status).toBe(429);

    // Advance past 60s window -> first IP recovers
    vi.advanceTimersByTime(61_000);
    const recovered = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.10',
        },
        body: JSON.stringify({ email: 'nobody@example.com', password: 'wrong' }),
      }),
    );
    expect(recovered.status).toBe(401);

    // Check rate limiting on /api/auth/register (10/min) and /api/auth/oauth/[provider] (20/min)
    for (let i = 0; i < 10; i += 1) {
      const r = await registerRoute(
        new Request('http://localhost/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'cf-connecting-ip': '198.51.100.5',
          },
          body: JSON.stringify({ guardianConsent: false }),
        }),
      );
      expect(r.status).toBe(400);
    }
    const regBlocked = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-connecting-ip': '198.51.100.5',
        },
        body: JSON.stringify({ guardianConsent: false }),
      }),
    );
    expect(regBlocked.status).toBe(429);

    for (let i = 0; i < 20; i += 1) {
      const o = await oauthRoute(
        new Request('http://localhost/api/auth/oauth/google', {
          headers: { 'cf-connecting-ip': '198.51.100.6' },
        }),
        { params: Promise.resolve({ provider: 'google' }) },
      );
      expect([200, 501]).toContain(o.status);
    }
    const oauthBlocked = await oauthRoute(
      new Request('http://localhost/api/auth/oauth/google', {
        headers: { 'cf-connecting-ip': '198.51.100.6' },
      }),
      { params: Promise.resolve({ provider: 'google' }) },
    );
    expect(oauthBlocked.status).toBe(429);

    // /api/auth/me (60/min), /api/auth/logout (30/min), /api/auth/delete-account (10/min)
    for (let i = 0; i < 10; i += 1) {
      const d = await deleteAccountRoute(
        new Request('http://localhost/api/auth/delete-account', {
          method: 'DELETE',
          headers: { 'cf-connecting-ip': '198.51.100.7' },
        }),
      );
      expect(d.status).toBe(401);
    }
    const delBlocked = await deleteAccountRoute(
      new Request('http://localhost/api/auth/delete-account', {
        method: 'DELETE',
        headers: { 'cf-connecting-ip': '198.51.100.7' },
      }),
    );
    expect(delBlocked.status).toBe(429);

    for (let i = 0; i < 30; i += 1) {
      const l = await logoutRoute(
        new Request('http://localhost/api/auth/logout', {
          method: 'POST',
          headers: { 'cf-connecting-ip': '198.51.100.8' },
        }),
      );
      expect(l.status).toBe(200);
    }
    const logoutBlocked = await logoutRoute(
      new Request('http://localhost/api/auth/logout', {
        method: 'POST',
        headers: { 'cf-connecting-ip': '198.51.100.8' },
      }),
    );
    expect(logoutBlocked.status).toBe(429);

    for (let i = 0; i < 60; i += 1) {
      const m = await meRoute(
        new Request('http://localhost/api/auth/me', {
          headers: { 'cf-connecting-ip': '198.51.100.9' },
        }),
      );
      expect(m.status).toBe(200);
    }
    const meBlocked = await meRoute(
      new Request('http://localhost/api/auth/me', {
        headers: { 'cf-connecting-ip': '198.51.100.9' },
      }),
    );
    expect(meBlocked.status).toBe(429);
  });

  it('rejects oversized bodies with 413 (via Content-Length and streamed payload) across routes', async () => {
    const reg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'bounds@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const cookie = extractCookieValue(reg.headers.get('set-cookie'), 'sl_session');

    // Auth route > 16 KB (streamed without Content-Length)
    const hugeAuthPayload = JSON.stringify({
      email: 'bounds@example.com',
      password: 'password123',
      pad: 'x'.repeat(AUTH_MAX_BODY_BYTES + 256),
    });
    const auth413 = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: hugeAuthPayload,
      }),
    );
    expect(auth413.status).toBe(413);

    // Auth route Content-Length fast-path
    const authHeader413 = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': String(AUTH_MAX_BODY_BYTES + 1),
        },
        body: JSON.stringify({ email: 'a@b.com' }),
      }),
    );
    expect(authHeader413.status).toBe(413);

    // Activate route > 8 KB
    const act413 = await activateRoute(
      new Request('http://localhost/api/activate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookie}`,
        },
        body: JSON.stringify({
          code: 'ICT-2027-PRO',
          pad: 'y'.repeat(ACTIVATE_MAX_BODY_BYTES + 128),
        }),
      }),
    );
    expect(act413.status).toBe(413);

    // Telemetry route > 64 KB
    const tel413 = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: '1.1',
          blockId: 'b1',
          blockType: 'codeLab',
          pad: 'z'.repeat(TELEMETRY_MAX_BODY_BYTES + 128),
        }),
      }),
    );
    expect(tel413.status).toBe(413);

    // Sync route > 1 MB
    const sync413 = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookie}`,
        },
        body: JSON.stringify({
          pad: 'w'.repeat(SYNC_MAX_BODY_BYTES + 256),
        }),
      }),
    );
    expect(sync413.status).toBe(413);
  });

  it('returns 400 for malformed JSON, non-plain-object JSON, oversized arrays, payloadJson > 16 KB, and activation code > 64 chars', async () => {
    const reg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'validate@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const cookie = extractCookieValue(reg.headers.get('set-cookie'), 'sl_session');

    // Malformed, null, array JSON on /api/sync and /api/auth/login
    for (const invalidBody of ['{broken', 'null', '[]', '"hello"']) {
      const syncBad = await syncRoute(
        new Request('http://localhost/api/sync', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Cookie: `sl_session=${cookie}`,
          },
          body: invalidBody,
        }),
      );
      expect(syncBad.status).toBe(400);

      const loginBad = await loginRoute(
        new Request('http://localhost/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: invalidBody,
        }),
      );
      expect(loginBad.status).toBe(400);
    }

    // Activation code > 64 chars -> 400
    const longCodeRes = await activateRoute(
      new Request('http://localhost/api/activate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookie}`,
        },
        body: JSON.stringify({ code: 'A'.repeat(MAX_ACTIVATION_CODE_LENGTH + 1) }),
      }),
    );
    expect(longCodeRes.status).toBe(400);

    // Telemetry empty items [] and > 50 items -> 400
    const emptyItemsRes = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [] }),
      }),
    );
    expect(emptyItemsRes.status).toBe(400);

    const tooManyItemsRes = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: Array.from({ length: TELEMETRY_MAX_ITEMS + 1 }, (_, i) => ({
            lessonId: '1.1',
            blockId: `b-${i}`,
            blockType: 'codeLab',
          })),
        }),
      }),
    );
    expect(tooManyItemsRes.status).toBe(400);

    // Sync oversized learningEvents array (> 2000) -> 400
    const tooManySyncEvents = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookie}`,
        },
        body: JSON.stringify({
          learningEvents: Array.from({ length: 2001 }, () => ({})),
        }),
      }),
    );
    expect(tooManySyncEvents.status).toBe(400);

    // Sync event with payloadJson > 16 KB -> 400
    const bigPayloadEvent = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookie}`,
        },
        body: JSON.stringify({
          learningEvents: [
            {
              eventId: 'evt_big_payload',
              type: 'activity_attempt',
              lessonId: '1.1',
              payloadJson: 'x'.repeat(SYNC_MAX_PAYLOAD_JSON_BYTES + 1),
              createdAt: Date.now(),
            },
          ],
        }),
      }),
    );
    expect(bigPayloadEvent.status).toBe(400);
  });

  it('preserves and canonicalizes courseId on single-item /api/telemetry/friction requests', async () => {
    // 1. Single-item with 'prep3-term2' -> canonicalized to 'prep3-term2-ict'
    const term2AliasRes = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: 'prep3-term2',
          lessonId: '10.1',
          blockId: 'shared-block',
          blockType: 'codeLab',
          isCorrect: false,
          attempts: 2,
          wrongCount: 1,
        }),
      }),
    );
    expect(term2AliasRes.status).toBe(200);

    // 2. Single-item with 'prep3-term2-ict' -> increments same canonical Term 2 bucket
    const term2CanonRes = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: 'prep3-term2-ict',
          lessonId: '10.1',
          blockId: 'shared-block',
          blockType: 'codeLab',
          isCorrect: true,
          attempts: 1,
          wrongCount: 0,
        }),
      }),
    );
    expect(term2CanonRes.status).toBe(200);

    // 3. Single-item omitting courseId for Term 2 lesson '11.2' -> inferred as 'prep3-term2-ict'
    const inferredTerm2Res = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: '11.2',
          blockId: 'open-lab',
          blockType: 'codeLab',
          isCorrect: false,
          attempts: 1,
          wrongCount: 1,
        }),
      }),
    );
    expect(inferredTerm2Res.status).toBe(200);

    // 4. Single-item with Term 1 courseId using same (lessonId, blockId) stays isolated
    const term1SameBlockRes = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: 'prep3-term1',
          lessonId: '10.1',
          blockId: 'shared-block',
          blockType: 'codeLab',
          isCorrect: true,
          attempts: 5,
          wrongCount: 0,
        }),
      }),
    );
    expect(term1SameBlockRes.status).toBe(200);

    const rows = await client.execute(
      `SELECT course_id, lesson_id, block_id, total_attempts, total_wrong
       FROM anonymous_friction_stats
       ORDER BY course_id ASC, lesson_id ASC`,
    );

    expect(rows.rows).toEqual([
      expect.objectContaining({
        course_id: 'prep3-term1',
        lesson_id: '10.1',
        block_id: 'shared-block',
        total_attempts: 5,
        total_wrong: 0,
      }),
      expect.objectContaining({
        course_id: 'prep3-term2-ict',
        lesson_id: '10.1',
        block_id: 'shared-block',
        total_attempts: 3,
        total_wrong: 1,
      }),
      expect.objectContaining({
        course_id: 'prep3-term2-ict',
        lesson_id: '11.2',
        block_id: 'open-lab',
        total_attempts: 1,
        total_wrong: 1,
      }),
    ]);
  });

  it('guards resolveDbConfig against file:./local.db fallback inside Cloudflare Workers', () => {
    vi.stubEnv('TURSO_DATABASE_URL', '');
    vi.stubGlobal('navigator', { userAgent: 'Cloudflare-Workers' });

    expect(() => resolveDbConfig()).toThrow(/TURSO_DATABASE_URL/);
    expect(
      resolveDbConfig({ url: 'libsql://example-db.turso.io', authToken: 'tok' }),
    ).toEqual({
      url: 'libsql://example-db.turso.io',
      authToken: 'tok',
    });
  });

  it('validates and bounds /api/telemetry/friction item fields, clamps attempts/wrongCount, and catches DB errors as 500 JSON', async () => {
    // 1. Non-object and malformed items in batch -> 400 without partial writes
    for (const badBody of [
      { items: [null] },
      { items: ['not-an-object'] },
      {
        items: [
          { lessonId: '1.1', blockId: 'b1', blockType: 'codeLab' },
          'bad-second-item',
        ],
      },
      {
        items: [
          {
            lessonId: '1.1',
            blockId: 'b1',
            blockType: 'notAValidBlockType',
          },
        ],
      },
      {
        items: [
          {
            courseId: '<script>alert(1)</script>',
            lessonId: '1.1',
            blockId: 'b1',
            blockType: 'codeLab',
          },
        ],
      },
      {
        items: [
          {
            lessonId: '../etc/passwd',
            blockId: 'b1',
            blockType: 'codeLab',
          },
        ],
      },
      {
        items: [
          {
            lessonId: '1.1',
            blockId: 'b\u00001',
            blockType: 'codeLab',
          },
        ],
      },
      {
        items: [
          {
            lessonId: '1.1',
            blockId: 'b1',
            blockType: 'codeLab',
            attempts: 'evil',
          },
        ],
      },
      {
        lessonId: '1.1',
        blockId: 'b1',
        blockType: 'codeLab',
        courseId: 123,
      },
    ]) {
      const res = await frictionRoute(
        new Request('http://localhost/api/telemetry/friction', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(badBody),
        }),
      );
      expect(res.status).toBe(400);
    }

    const afterBad = await client.execute(`SELECT COUNT(*) AS cnt FROM anonymous_friction_stats`);
    expect(Number(afterBad.rows[0]?.cnt)).toBe(0);

    // 2. Bounded attempts (1..1000) and wrongCount clamped (0..attempts)
    const boundedRes = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: [
            {
              lessonId: '1.2',
              blockId: 'huge-lab',
              blockType: 'codeLab',
              attempts: 999_999_999,
              wrongCount: 999_999_999,
            },
            {
              lessonId: '1.3',
              blockId: 'clamped-wrong',
              blockType: 'codeLab',
              attempts: 3,
              wrongCount: 99,
            },
          ],
        }),
      }),
    );
    expect(boundedRes.status).toBe(200);

    const boundedRows = await client.execute(
      `SELECT lesson_id, total_attempts, total_wrong FROM anonymous_friction_stats ORDER BY lesson_id ASC`,
    );
    expect(boundedRows.rows).toEqual([
      expect.objectContaining({
        lesson_id: '1.2',
        total_attempts: 1000,
        total_wrong: 1000,
      }),
      expect.objectContaining({
        lesson_id: '1.3',
        total_attempts: 3,
        total_wrong: 3,
      }),
    ]);

    // 3. Unexpected DB error returns clean 500 JSON instead of unhandled throw
    vi.spyOn(client, 'batch').mockRejectedValueOnce(new Error('DB connection lost'));
    const errRes = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: '1.1',
          blockId: 'b-err',
          blockType: 'codeLab',
        }),
      }),
    );
    expect(errRes.status).toBe(500);
    const errBody = await errRes.json();
    expect(errBody.ok).toBe(false);
    expect(typeof errBody.error).toBe('string');
  });

  it('T6: getClientIp enforces Cloudflare-Workers and explicit proxy trust boundaries against header spoofing', () => {
    try {
      // 1. Cloudflare Workers runtime: trusts only cf-connecting-ip, never x-forwarded-for / x-real-ip
      vi.stubGlobal('navigator', { userAgent: 'Cloudflare-Workers' });
      expect(
        getClientIp(
          new Request('http://localhost/api/grade', {
            headers: {
              'cf-connecting-ip': '203.0.113.40',
              'x-forwarded-for': '198.51.100.1',
              'x-real-ip': '198.51.100.2',
            },
          }),
        ),
      ).toBe('203.0.113.40');

      expect(
        getClientIp(
          new Request('http://localhost/api/grade', {
            headers: {
              'x-forwarded-for': '198.51.100.1',
              'x-real-ip': '198.51.100.2',
            },
          }),
        ),
      ).toBe('unknown');

      // Malformed / non-IP tokens in cf-connecting-ip are rejected
      expect(
        getClientIp(
          new Request('http://localhost/api/grade', {
            headers: { 'cf-connecting-ip': 'spoofed-arbitrary-token' },
          }),
        ),
      ).toBe('unknown');

      // 2. Production Node without proxy opt-in: rejects all forwarded headers, keeps platform request.ip
      vi.unstubAllGlobals();
      vi.stubEnv('NODE_ENV', 'production');
      vi.stubEnv('VITEST', '');

      expect(
        getClientIp(
          new Request('http://localhost/api/grade', {
            headers: {
              'cf-connecting-ip': '203.0.113.50',
              'x-forwarded-for': '198.51.100.50',
              'x-real-ip': '198.51.100.51',
            },
          }),
        ),
      ).toBe('unknown');

      const withPlatformIp = Object.assign(
        new Request('http://localhost/api/grade', {
          headers: { 'x-forwarded-for': '198.51.100.50' },
        }),
        { ip: '[2001:db8::42]:443' },
      );
      expect(getClientIp(withPlatformIp)).toBe('2001:db8::42');

      // 3. Explicit proxy opt-in extracts right-most XFF hop (ignores client-prepended fake hop)
      vi.stubEnv('TRUST_PROXY_HEADERS', '1');
      expect(
        getClientIp(
          new Request('http://localhost/api/grade', {
            headers: {
              'cf-connecting-ip': '203.0.113.99',
              'x-forwarded-for': '198.51.100.77, 203.0.113.12',
            },
          }),
        ),
      ).toBe('203.0.113.12');

      // 4. Explicit Cloudflare header opt-in honors valid IPv6 cf-connecting-ip
      vi.stubEnv('TRUST_CLOUDFLARE_HEADERS', '1');
      expect(
        getClientIp(
          new Request('http://localhost/api/grade', {
            headers: { 'cf-connecting-ip': '2a06:98c0::1' },
          }),
        ),
      ).toBe('2a06:98c0::1');
    } finally {
      vi.unstubAllGlobals();
      vi.unstubAllEnvs();
    }
  });
});
