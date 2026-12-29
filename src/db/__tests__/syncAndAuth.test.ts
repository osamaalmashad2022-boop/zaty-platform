// @vitest-environment node
import 'fake-indexeddb/auto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { Client } from '@libsql/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { IctDatabase } from '@/lib/storage/db';
import {
  getLearnerStats,
  recordActivityAttempt,
  recordFlashcardReviewed,
  recordLessonCompleted,
} from '@/lib/storage/progress';
import {
  deleteUserAccount,
  fetchCurrentUser,
  loginWithEmail,
  redeemActivationCode,
  registerWithEmail,
  requestOAuthLogin,
  sendAnonymousFriction,
  syncProgressWithCloud,
} from '@/lib/sync/cloudSync';
import {
  resetRateLimiter,
  SYNC_MAX_BODY_BYTES,
  SYNC_MAX_FRICTION_EVENTS,
  SYNC_MAX_LEARNING_EVENTS,
  SYNC_MAX_PAYLOAD_JSON_BYTES,
} from '@/lib/api/security';
import {
  MAX_PASSWORD_LENGTH,
  hashPassword,
  verifyPassword,
} from '@/lib/auth/server';
import { MAX_TIMESTAMP_MS } from '@/lib/storage/progress';
import { redeemUserActivationCode, syncUserProgress } from '@/lib/sync/server';
import { createDbClient, resetDbClient, setDbClientOverride } from '../client';
import { ensureSchema } from '../schema';
import { DELETE as deleteAccountRoute } from '@/app/api/auth/delete-account/route';
import { POST as loginRoute } from '@/app/api/auth/login/route';
import { POST as logoutRoute } from '@/app/api/auth/logout/route';
import { GET as meRoute } from '@/app/api/auth/me/route';
import { GET as oauthRoute } from '@/app/api/auth/oauth/[provider]/route';
import { GET as oauthCallbackRoute } from '@/app/api/auth/oauth/[provider]/callback/route';
import { POST as registerRoute } from '@/app/api/auth/register/route';
import { POST as activateRoute } from '@/app/api/activate/route';
import { POST as syncRoute } from '@/app/api/sync/route';
import { POST as frictionRoute } from '@/app/api/telemetry/friction/route';

function extractCookieValue(setCookieHeader: string | null, name: string): string | null {
  if (!setCookieHeader) return null;
  const regex = new RegExp(`${name}=([^;]+)`);
  const match = regex.exec(setCookieHeader);
  return match ? match[1] : null;
}

function getSetCookieHeaders(res: Response): string[] {
  const headersWithList = res.headers as Headers & {
    getSetCookie?: () => string[];
  };
  if (typeof headersWithList.getSetCookie === 'function') {
    return headersWithList.getSetCookie();
  }
  const single = res.headers.get('set-cookie');
  return single ? [single] : [];
}

describe('v2/v3 libSQL schema, auth, sync, activation, telemetry & deletion', () => {
  let dbFilePath: string;
  let client: Client;

  beforeEach(async () => {
    resetRateLimiter();
    resetDbClient();
    dbFilePath = path.join(
      os.tmpdir(),
      `sl-test-${Date.now()}-${Math.random().toString(36).slice(2)}.db`,
    );
    const dbUrl = `file:${dbFilePath.replace(/\\/g, '/')}`;
    client = createDbClient({ url: dbUrl });
    setDbClientOverride(client);
    await ensureSchema(client);
  });

  afterEach(() => {
    resetDbClient();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    for (const suffix of ['', '-wal', '-shm', '-journal']) {
      try {
        fs.rmSync(`${dbFilePath}${suffix}`, { force: true });
      } catch {
        // Ignore Windows handle release timing on temp sqlite cleanup
      }
    }
  });

  it('auto-initializes all 7 tables and seeds demo activation codes idempotently', async () => {
    await ensureSchema(client);
    const tablesRes = await client.execute(
      `SELECT name FROM sqlite_master WHERE type = 'table'`,
    );
    const tableNames = new Set(tablesRes.rows.map((r) => String(r.name)));
    expect(tableNames).toContain('users');
    expect(tableNames).toContain('sessions');
    expect(tableNames).toContain('learning_events');
    expect(tableNames).toContain('friction_events');
    expect(tableNames).toContain('flashcard_state');
    expect(tableNames).toContain('activation_codes');
    expect(tableNames).toContain('anonymous_friction_stats');

    const codesRes = await client.execute(
      `SELECT code, plan, max_uses, used_count FROM activation_codes ORDER BY code ASC`,
    );
    expect(codesRes.rows).toEqual([
      expect.objectContaining({
        code: 'ICT-2027-PRO',
        plan: 'premium',
        max_uses: 1000,
        used_count: 0,
      }),
      expect.objectContaining({
        code: 'PREP3-VIP',
        plan: 'premium',
        max_uses: 1000,
        used_count: 0,
      }),
    ]);
  });

  it('requires guardianConsent per Law 151/2020 on register, hashes password with scrypt, and supports login/me/logout', async () => {
    // Reject missing guardianConsent
    const rejectedRes = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'learner@example.com',
          password: 'password123',
          name: 'عمر أحمد',
          guardianConsent: false,
        }),
      }),
    );
    expect(rejectedRes.status).toBe(400);
    const rejectedBody = await rejectedRes.json();
    expect(rejectedBody.ok).toBe(false);
    expect(rejectedBody.error).toContain('151');
    expect(rejectedBody.error).not.toMatch(/طالب/);

    // Valid registration
    const regRes = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'Learner@Example.com',
          password: 'password123',
          name: 'عمر أحمد',
          guardianConsent: true,
        }),
      }),
    );
    expect(regRes.status).toBe(201);
    const regBody = await regRes.json();
    expect(regBody.ok).toBe(true);
    expect(regBody.token).toBeUndefined();
    expect(regBody.user.email).toBe('learner@example.com');
    expect(regBody.user.tier).toBe('free');
    expect(regBody.user.guardianConsentAt).toBeGreaterThan(0);

    const regCookie = extractCookieValue(
      regRes.headers.get('set-cookie'),
      'sl_session',
    );
    expect(regCookie).toBeTruthy();

    // Password stored as salted scrypt hash, never plaintext
    const dbUser = await client.execute({
      sql: `SELECT password_hash FROM users WHERE email = ?`,
      args: ['learner@example.com'],
    });
    const storedHash = String(dbUser.rows[0]?.password_hash ?? '');
    expect(storedHash.startsWith('scrypt$')).toBe(true);
    expect(storedHash).not.toContain('password123');

    // Duplicate email rejected
    const dupRes = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'learner@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    expect(dupRes.status).toBe(409);

    // Wrong password rejected
    const badLoginRes = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'learner@example.com',
          password: 'wrong-password',
        }),
      }),
    );
    expect(badLoginRes.status).toBe(401);

    // Valid login sets httpOnly cookie and omits token from JSON body
    const loginRes = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'learner@example.com',
          password: 'password123',
        }),
      }),
    );
    expect(loginRes.status).toBe(200);
    const loginBody = await loginRes.json();
    expect(loginBody.ok).toBe(true);
    expect(loginBody.token).toBeUndefined();

    const loginCookie = extractCookieValue(
      loginRes.headers.get('set-cookie'),
      'sl_session',
    );
    expect(loginCookie).toBeTruthy();

    // GET /api/auth/me works via Cookie
    const meCookieRes = await meRoute(
      new Request('http://localhost/api/auth/me', {
        headers: { Cookie: `sl_session=${regCookie}` },
      }),
    );
    const meCookieBody = await meCookieRes.json();
    expect(meCookieBody.authenticated).toBe(true);
    expect(meCookieBody.user.id).toBe(regBody.user.id);

    const meLoginCookieRes = await meRoute(
      new Request('http://localhost/api/auth/me', {
        headers: { Cookie: `sl_session=${loginCookie}` },
      }),
    );
    const meLoginCookieBody = await meLoginCookieRes.json();
    expect(meLoginCookieBody.authenticated).toBe(true);

    // Logout revokes session
    const logoutRes = await logoutRoute(
      new Request('http://localhost/api/auth/logout', {
        method: 'POST',
        headers: { Cookie: `sl_session=${loginCookie}` },
      }),
    );
    expect(logoutRes.status).toBe(200);

    const afterLogoutMe = await meRoute(
      new Request('http://localhost/api/auth/me', {
        headers: { Cookie: `sl_session=${loginCookie}` },
      }),
    );
    const afterLogoutBody = await afterLogoutMe.json();
    expect(afterLogoutBody.authenticated).toBe(false);
    expect(afterLogoutBody.user).toBeNull();
  });

  it('merges learning_events, friction_events, and flashcard_state idempotently across /api/sync calls', async () => {
    const regRes = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'sync-learner@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const regJson = await regRes.json();
    expect(regJson.token).toBeUndefined();
    const sessionCookie = extractCookieValue(
      regRes.headers.get('set-cookie'),
      'sl_session',
    );
    expect(sessionCookie).toBeTruthy();

    // Unauthenticated sync rejected
    const unauthSync = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      }),
    );
    expect(unauthSync.status).toBe(401);

    const t1 = Date.UTC(2026, 10, 16, 10, 0, 0);
    const payloadA = {
      learningEvents: [
        {
          eventId: 'evt_lesson_1_1',
          type: 'lesson_completed',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson: JSON.stringify({ xpAwarded: 50 }),
          cairoDate: '2026-11-16',
          createdAt: t1,
        },
      ],
      frictionEvents: [
        {
          eventId: 'fric_q1',
          lessonId: '1.1',
          stationId: 'station-1',
          blockId: 'q1',
          blockType: 'quizQuestion',
          attemptsBeforePass: 2,
          wrongCount: 1,
          isCorrect: false,
          cairoDate: '2026-11-16',
          createdAt: t1 + 1000,
        },
      ],
      flashcardStates: [
        {
          cardId: 'fc-1',
          box: 1,
          status: 'review_again',
          reviewCount: 1,
          stationId: 'station-1',
          updatedAt: t1 + 2000,
        },
      ],
    };

    const sync1 = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${sessionCookie}`,
        },
        body: JSON.stringify(payloadA),
      }),
    );
    expect(sync1.status).toBe(200);
    const body1 = await sync1.json();
    expect(body1.learningEvents).toHaveLength(1);
    expect(body1.frictionEvents).toHaveLength(1);
    expect(body1.flashcardStates).toHaveLength(1);
    expect(body1.flashcardStates[0].status).toBe('review_again');

    // Sync again with duplicate event + one new event + newer flashcard state + stale flashcard state
    const sync2 = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${sessionCookie}`,
        },
        body: JSON.stringify({
          learningEvents: [
            payloadA.learningEvents[0], // duplicate eventId must not duplicate
            {
              eventId: 'evt_lesson_1_2',
              type: 'lesson_completed',
              lessonId: '1.2',
              stationId: 'station-1',
              payloadJson: JSON.stringify({ xpAwarded: 50 }),
              cairoDate: '2026-11-16',
              createdAt: t1 + 5000,
            },
          ],
          frictionEvents: payloadA.frictionEvents, // duplicate id must not duplicate
          flashcardStates: [
            {
              cardId: 'fc-1',
              box: 2,
              status: 'known',
              reviewCount: 2,
              stationId: 'station-1',
              updatedAt: t1 + 9000, // newer wins
            },
          ],
        }),
      }),
    );
    expect(sync2.status).toBe(200);
    const body2 = await sync2.json();
    expect(body2.learningEvents).toHaveLength(2);
    expect(body2.frictionEvents).toHaveLength(1);
    expect(body2.flashcardStates).toHaveLength(1);
    expect(body2.flashcardStates[0].box).toBe(2);
    expect(body2.flashcardStates[0].status).toBe('known');
  });

  it('redeems ICT-2027-PRO to upgrade user tier to premium and enforces max_uses / expiry', async () => {
    const regRes = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'pro@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const { user } = await regRes.json();
    const session1 = extractCookieValue(
      regRes.headers.get('set-cookie'),
      'sl_session',
    );
    expect(session1).toBeTruthy();
    expect(user.tier).toBe('free');

    // Invalid code rejected
    const badCode = await activateRoute(
      new Request('http://localhost/api/activate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${session1}`,
        },
        body: JSON.stringify({ code: 'INVALID-CODE' }),
      }),
    );
    expect(badCode.status).toBe(404);

    // Valid code (case/whitespace insensitive) upgrades tier
    const okActivate = await activateRoute(
      new Request('http://localhost/api/activate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${session1}`,
        },
        body: JSON.stringify({ code: ' ict-2027-pro ' }),
      }),
    );
    expect(okActivate.status).toBe(200);
    const actBody = await okActivate.json();
    expect(actBody.ok).toBe(true);
    expect(actBody.tier).toBe('premium');
    expect(actBody.user.tier).toBe('premium');

    const codeRow = await client.execute({
      sql: `SELECT used_count FROM activation_codes WHERE code = 'ICT-2027-PRO'`,
    });
    expect(Number(codeRow.rows[0]?.used_count)).toBe(1);

    // Exhausted code rejected for a second user
    await client.execute({
      sql: `INSERT INTO activation_codes (code, plan, max_uses, used_count, expires_at)
            VALUES ('EXHAUSTED-1', 'premium', 1, 1, NULL)`,
    });
    const reg2 = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'free2@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const session2 = extractCookieValue(
      reg2.headers.get('set-cookie'),
      'sl_session',
    );
    expect(session2).toBeTruthy();
    const exhaustedRes = await activateRoute(
      new Request('http://localhost/api/activate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${session2}`,
        },
        body: JSON.stringify({ code: 'EXHAUSTED-1' }),
      }),
    );
    expect(exhaustedRes.status).toBe(400);

    // Re-redeeming a valid code when already premium succeeds without consuming another use
    const alreadyPremiumRes = await activateRoute(
      new Request('http://localhost/api/activate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${session1}`,
        },
        body: JSON.stringify({ code: 'ICT-2027-PRO' }),
      }),
    );
    expect(alreadyPremiumRes.status).toBe(200);
    const alreadyBody = await alreadyPremiumRes.json();
    expect(alreadyBody.alreadyActive).toBe(true);
    const codeRowAfter = await client.execute({
      sql: `SELECT used_count FROM activation_codes WHERE code = 'ICT-2027-PRO'`,
    });
    expect(Number(codeRowAfter.rows[0]?.used_count)).toBe(1);

    // Expired code rejected
    await client.execute({
      sql: `INSERT INTO activation_codes (code, plan, max_uses, used_count, expires_at)
            VALUES ('EXPIRED-1', 'premium', 10, 0, ?)`,
      args: [Date.now() - 60_000],
    });
    const expiredRes = await activateRoute(
      new Request('http://localhost/api/activate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${session2}`,
        },
        body: JSON.stringify({ code: 'EXPIRED-1' }),
      }),
    );
    expect(expiredRes.status).toBe(400);
  });

  it('deletes account and all user-scoped data permanently while keeping anonymous friction telemetry', async () => {
    const regRes = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'erase@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const { user } = await regRes.json();
    const sessionCookie = extractCookieValue(
      regRes.headers.get('set-cookie'),
      'sl_session',
    );
    expect(sessionCookie).toBeTruthy();

    // Populate learning events, friction events, flashcard state, and anonymous telemetry
    await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${sessionCookie}`,
        },
        body: JSON.stringify({
          learningEvents: [
            {
              eventId: 'evt_erase_1',
              type: 'lesson_completed',
              lessonId: '1.1',
              payloadJson: '{}',
              cairoDate: '2026-11-16',
              createdAt: Date.now(),
            },
          ],
          frictionEvents: [
            {
              eventId: 'fric_erase_1',
              lessonId: '1.1',
              blockId: 'b1',
              blockType: 'quizQuestion',
              isCorrect: false,
              createdAt: Date.now(),
            },
          ],
          flashcardStates: [
            { cardId: 'fc-erase', box: 1, status: 'review_again', updatedAt: Date.now() },
          ],
        }),
      }),
    );

    const telRes = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: '1.3',
          blockId: 'codelab-1',
          blockType: 'codeLab',
          isCorrect: false,
          attempts: 2,
          wrongCount: 1,
        }),
      }),
    );
    expect(telRes.status).toBe(200);

    // Delete account
    const delRes = await deleteAccountRoute(
      new Request('http://localhost/api/auth/delete-account', {
        method: 'DELETE',
        headers: { Cookie: `sl_session=${sessionCookie}` },
      }),
    );
    expect(delRes.status).toBe(200);
    const delBody = await delRes.json();
    expect(delBody.ok).toBe(true);

    // Verify zero rows remain for this user in every user table
    for (const [table, col] of [
      ['users', 'id'],
      ['sessions', 'user_id'],
      ['learning_events', 'user_id'],
      ['friction_events', 'user_id'],
      ['flashcard_state', 'user_id'],
    ]) {
      const check = await client.execute({
        sql: `SELECT COUNT(*) AS cnt FROM ${table} WHERE ${col} = ?`,
        args: [user.id],
      });
      expect(Number(check.rows[0]?.cnt)).toBe(0);
    }

    // Anonymous friction stats remain intact (zero PII)
    const anonCheck = await client.execute({
      sql: `SELECT total_attempts, total_wrong FROM anonymous_friction_stats
            WHERE lesson_id = '1.3' AND block_id = 'codelab-1'`,
    });
    expect(Number(anonCheck.rows[0]?.total_attempts)).toBe(2);
    expect(Number(anonCheck.rows[0]?.total_wrong)).toBe(1);
  });

  it('provides clear Arabic setup notice when OAuth env vars are absent and authUrl when configured', async () => {
    vi.stubEnv('GOOGLE_CLIENT_ID', '');
    vi.stubEnv('GOOGLE_CLIENT_SECRET', '');

    const unconfiguredRes = await oauthRoute(
      new Request('http://localhost:3000/api/auth/oauth/google'),
      { params: Promise.resolve({ provider: 'google' }) },
    );
    expect(unconfiguredRes.status).toBe(501);
    const unconfBody = await unconfiguredRes.json();
    expect(unconfBody.configured).toBe(false);
    expect(unconfBody.message).toContain('Google');
    expect(unconfBody.message).not.toMatch(/طالب/);

    vi.stubEnv('GOOGLE_CLIENT_ID', 'demo-google-id');
    vi.stubEnv('GOOGLE_CLIENT_SECRET', 'demo-google-secret');
    const configuredRes = await oauthRoute(
      new Request('http://localhost:3000/api/auth/oauth/google'),
      { params: Promise.resolve({ provider: 'google' }) },
    );
    expect(configuredRes.status).toBe(200);
    const confBody = await configuredRes.json();
    expect(confBody.configured).toBe(true);
    expect(confBody.authUrl).toContain('accounts.google.com');

    const authUrlObj = new URL(confBody.authUrl);
    const urlState = authUrlObj.searchParams.get('state');
    expect(urlState).toBeTruthy();

    const setCookies = getSetCookieHeaders(configuredRes);
    const stateCookieHeader = setCookies.find((c) =>
      c.startsWith('zaty_oauth_state='),
    );
    expect(stateCookieHeader).toBeTruthy();
    expect(extractCookieValue(stateCookieHeader ?? null, 'zaty_oauth_state')).toBe(
      urlState,
    );
    expect(stateCookieHeader).toMatch(/HttpOnly/i);
    expect(stateCookieHeader).toMatch(/SameSite=Lax/i);
    expect(stateCookieHeader).toMatch(/Max-Age=600/i);
  });

  it('skips seeding demo activation codes in production unless SEED_DEMO_CODES is true', async () => {
    const prodFileA = path.join(
      os.tmpdir(),
      `sl-prod-nosed-${Date.now()}-${Math.random().toString(36).slice(2)}.db`,
    );
    const prodFileB = path.join(
      os.tmpdir(),
      `sl-prod-seed-${Date.now()}-${Math.random().toString(36).slice(2)}.db`,
    );

    const prodClientNoSeed = createDbClient({
      url: `file:${prodFileA.replace(/\\/g, '/')}`,
    });
    const prodClientWithSeed = createDbClient({
      url: `file:${prodFileB.replace(/\\/g, '/')}`,
    });

    try {
      vi.stubEnv('NODE_ENV', 'production');
      vi.stubEnv('SEED_DEMO_CODES', '');
      await ensureSchema(prodClientNoSeed);

      const noSeedRes = await prodClientNoSeed.execute(
        `SELECT code FROM activation_codes`,
      );
      expect(noSeedRes.rows).toHaveLength(0);

      vi.stubEnv('SEED_DEMO_CODES', 'true');
      await ensureSchema(prodClientWithSeed);

      const seededRes = await prodClientWithSeed.execute(
        `SELECT code FROM activation_codes ORDER BY code ASC`,
      );
      expect(seededRes.rows.map((r) => String(r.code))).toEqual([
        'ICT-2027-PRO',
        'PREP3-VIP',
      ]);
    } finally {
      prodClientNoSeed.close();
      prodClientWithSeed.close();
      for (const filePath of [prodFileA, prodFileB]) {
        for (const suffix of ['', '-wal', '-shm', '-journal']) {
          try {
            fs.rmSync(`${filePath}${suffix}`, { force: true });
          } catch {
            // Ignore temp sqlite cleanup timing on Windows
          }
        }
      }
    }
  });

  it('rejects missing or mismatched OAuth state and provider errors while clearing zaty_oauth_state cookie', async () => {
    vi.stubEnv('GOOGLE_CLIENT_ID', 'demo-google-id');
    vi.stubEnv('GOOGLE_CLIENT_SECRET', 'demo-google-secret');

    // Mismatched state
    const mismatchRes = await oauthCallbackRoute(
      new Request(
        'http://localhost:3000/api/auth/oauth/google/callback?code=abc&state=attacker-state',
        {
          headers: { Cookie: 'zaty_oauth_state=legit-state' },
        },
      ),
      { params: Promise.resolve({ provider: 'google' }) },
    );
    expect(mismatchRes.status).toBe(400);
    const mismatchBody = await mismatchRes.json();
    expect(mismatchBody.ok).toBe(false);
    expect(mismatchBody.error).not.toMatch(/طالب/);
    const mismatchStateCookie = getSetCookieHeaders(mismatchRes).find((c) =>
      c.startsWith('zaty_oauth_state='),
    );
    expect(mismatchStateCookie).toMatch(/Max-Age=0/i);

    // Missing cookie state
    const missingCookieRes = await oauthCallbackRoute(
      new Request(
        'http://localhost:3000/api/auth/oauth/google/callback?code=abc&state=some-state',
      ),
      { params: Promise.resolve({ provider: 'google' }) },
    );
    expect(missingCookieRes.status).toBe(400);
    const missingCookieHeader = getSetCookieHeaders(missingCookieRes).find((c) =>
      c.startsWith('zaty_oauth_state='),
    );
    expect(missingCookieHeader).toMatch(/Max-Age=0/i);

    // Provider error query param handled cleanly
    const providerErrRes = await oauthCallbackRoute(
      new Request(
        'http://localhost:3000/api/auth/oauth/google/callback?error=access_denied',
        {
          headers: { Cookie: 'zaty_oauth_state=legit-state' },
        },
      ),
      { params: Promise.resolve({ provider: 'google' }) },
    );
    expect(providerErrRes.status).toBe(400);
    const providerErrBody = await providerErrRes.json();
    expect(providerErrBody.ok).toBe(false);
    expect(providerErrBody.providerError).toBe('access_denied');
    expect(
      getSetCookieHeaders(providerErrRes).find((c) =>
        c.startsWith('zaty_oauth_state='),
      ),
    ).toMatch(/Max-Age=0/i);
  });

  it('completes mocked Google OAuth callback, creates user + session cookie, clears state, and redirects to /', async () => {
    vi.stubEnv('GOOGLE_CLIENT_ID', 'demo-google-id');
    vi.stubEnv('GOOGLE_CLIENT_SECRET', 'demo-google-secret');

    // Step 1: start OAuth flow to get state + cookie
    const initRes = await oauthRoute(
      new Request('http://localhost:3000/api/auth/oauth/google?redirect=1'),
      { params: Promise.resolve({ provider: 'google' }) },
    );
    expect(initRes.status).toBe(307);
    const redirectLocation = initRes.headers.get('location');
    expect(redirectLocation).toBeTruthy();
    const oauthState = new URL(redirectLocation!).searchParams.get('state');
    expect(oauthState).toBeTruthy();
    const stateCookieVal = extractCookieValue(
      getSetCookieHeaders(initRes).find((c) => c.startsWith('zaty_oauth_state=')) ??
        null,
      'zaty_oauth_state',
    );
    expect(stateCookieVal).toBe(oauthState);

    // Step 2: mock Google token exchange and userinfo fetch
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const targetUrl = typeof input === 'string' ? input : input.toString();
      if (targetUrl === 'https://oauth2.googleapis.com/token') {
        return new Response(
          JSON.stringify({ access_token: 'google-access-token-123' }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }
      if (targetUrl === 'https://www.googleapis.com/oauth2/v2/userinfo') {
        return new Response(
          JSON.stringify({
            id: 'google-user-42',
            email: 'Nour.OAuth@Example.com',
            verified_email: true,
            name: 'نور محمد',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }
      return new Response('Not found', { status: 404 });
    });
    vi.stubGlobal('fetch', fetchMock);

    const callbackRes = await oauthCallbackRoute(
      new Request(
        `http://localhost:3000/api/auth/oauth/google/callback?code=valid-code-123&state=${encodeURIComponent(oauthState!)}`,
        {
          headers: { Cookie: `zaty_oauth_state=${oauthState}` },
        },
      ),
      { params: Promise.resolve({ provider: 'google' }) },
    );

    expect(callbackRes.status).toBe(302);
    expect(callbackRes.headers.get('location')).toBe('http://localhost:3000/');

    const callbackCookies = getSetCookieHeaders(callbackRes);
    const clearedStateCookie = callbackCookies.find((c) =>
      c.startsWith('zaty_oauth_state='),
    );
    expect(clearedStateCookie).toMatch(/Max-Age=0/i);

    const sessionCookieHeader = callbackCookies.find((c) =>
      c.startsWith('sl_session='),
    );
    const sessionToken = extractCookieValue(
      sessionCookieHeader ?? null,
      'sl_session',
    );
    expect(sessionToken).toBeTruthy();

    // Verify user was persisted cleanly with unguessable scrypt hash and guardian_consent_at
    const dbUserRes = await client.execute({
      sql: `SELECT id, email, name, password_hash, guardian_consent_at FROM users WHERE email = ?`,
      args: ['nour.oauth@example.com'],
    });
    expect(dbUserRes.rows).toHaveLength(1);
    const createdUserId = String(dbUserRes.rows[0]?.id);
    expect(String(dbUserRes.rows[0]?.name)).toBe('نور محمد');
    expect(String(dbUserRes.rows[0]?.password_hash).startsWith('scrypt$')).toBe(
      true,
    );
    expect(Number(dbUserRes.rows[0]?.guardian_consent_at)).toBeGreaterThan(0);

    // Verify session cookie authenticates /api/auth/me
    const meRes = await meRoute(
      new Request('http://localhost:3000/api/auth/me', {
        headers: { Cookie: `sl_session=${sessionToken}` },
      }),
    );
    const meBody = await meRes.json();
    expect(meBody.authenticated).toBe(true);
    expect(meBody.user.id).toBe(createdUserId);
    expect(meBody.user.email).toBe('nour.oauth@example.com');

    // Second callback for same email reuses existing user without duplicating rows
    const secondCallbackRes = await oauthCallbackRoute(
      new Request(
        `http://localhost:3000/api/auth/oauth/google/callback?code=valid-code-456&state=${encodeURIComponent(oauthState!)}`,
        {
          headers: { Cookie: `zaty_oauth_state=${oauthState}` },
        },
      ),
      { params: Promise.resolve({ provider: 'google' }) },
    );
    expect(secondCallbackRes.status).toBe(302);
    const usersAfterSecond = await client.execute({
      sql: `SELECT COUNT(*) AS cnt FROM users WHERE email = ?`,
      args: ['nour.oauth@example.com'],
    });
    expect(Number(usersAfterSecond.rows[0]?.cnt)).toBe(1);
  });

  it('integrates client cloudSync helper end-to-end with Dexie IndexedDB and Route Handlers', async () => {
    const dexieDb = new IctDatabase(`cloud_sync_test_${Math.random().toString(36).slice(2)}`);
    let sessionCookieHeader = '';

    // Route fetch calls to the actual Next.js API handlers
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const urlStr = typeof input === 'string' ? input : input.toString();
      const pathname = new URL(urlStr, 'http://localhost').pathname;
      const headers = new Headers(init?.headers);
      if (sessionCookieHeader) {
        headers.set('Cookie', sessionCookieHeader);
      }
      const req = new Request(`http://localhost${pathname}`, {
        method: init?.method ?? 'GET',
        headers,
        body: init?.body,
      });

      let res: Response;
      if (pathname === '/api/auth/register') res = await registerRoute(req);
      else if (pathname === '/api/auth/login') res = await loginRoute(req);
      else if (pathname === '/api/auth/me') res = await meRoute(req);
      else if (pathname === '/api/auth/logout') res = await logoutRoute(req);
      else if (pathname === '/api/auth/delete-account') res = await deleteAccountRoute(req);
      else if (pathname === '/api/sync') res = await syncRoute(req);
      else if (pathname === '/api/activate') res = await activateRoute(req);
      else if (pathname === '/api/telemetry/friction') res = await frictionRoute(req);
      else if (pathname === '/api/auth/oauth/google') {
        res = await oauthRoute(req, { params: Promise.resolve({ provider: 'google' }) });
      }
      else res = new Response('Not found', { status: 404 });

      const setCookie = res.headers.get('set-cookie');
      if (setCookie) {
        const val = extractCookieValue(setCookie, 'sl_session');
        sessionCookieHeader = val ? `sl_session=${val}` : '';
      }
      return res;
    });
    vi.stubGlobal('fetch', fetchMock);

    try {
      // Seed local Dexie progress before registering
      await recordLessonCompleted('1.1', 'station-1', { xpAwarded: 50 }, dexieDb);
      await recordActivityAttempt(
        '1.1',
        'station-1',
        { blockId: 'q1', blockType: 'quizQuestion', isCorrect: false, attemptNumber: 1 },
        dexieDb,
      );
      await recordFlashcardReviewed(
        '1.1',
        'station-1',
        { cardId: 'fc-1', stationId: 'station-1', result: 'known' },
        dexieDb,
      );

      // Unauthenticated sync returns ok: false gracefully without throwing
      const unauthSync = await syncProgressWithCloud(dexieDb);
      expect(unauthSync.ok).toBe(false);
      expect(unauthSync.error).toBeTruthy();

      // OAuth helper surfaces Arabic notice when unconfigured
      const oauthRes = await requestOAuthLogin('google');
      expect(oauthRes.configured).toBe(false);
      expect(oauthRes.message).toContain('Google');

      const regResult = await registerWithEmail({
        email: 'client-sync@example.com',
        password: 'secret123',
        name: 'سلمى',
        guardianConsent: true,
      });
      expect(regResult.ok).toBe(true);
      expect(regResult.user?.name).toBe('سلمى');

      const currentUser = await fetchCurrentUser();
      expect(currentUser?.email).toBe('client-sync@example.com');

      // Sync local Dexie -> cloud -> Dexie
      const syncResult = await syncProgressWithCloud(dexieDb);
      expect(syncResult.ok).toBe(true);
      expect(syncResult.serverEventCount).toBe(3);
      expect(syncResult.stats?.completedLessonIds).toEqual(['1.1']);

      // Simulate a fresh second device (empty Dexie) syncing down from cloud
      const secondDeviceDb = new IctDatabase(`cloud_sync_dev2_${Math.random().toString(36).slice(2)}`);
      const loginRes = await loginWithEmail({
        email: 'client-sync@example.com',
        password: 'secret123',
      });
      expect(loginRes.ok).toBe(true);

      const syncDev2 = await syncProgressWithCloud(secondDeviceDb);
      expect(syncDev2.ok).toBe(true);
      expect(syncDev2.importedEvents).toBe(3);
      const dev2Stats = await getLearnerStats(secondDeviceDb);
      expect(dev2Stats.completedLessonIds).toEqual(['1.1']);
      expect(dev2Stats.flashcardStates['fc-1']?.status).toBe('known');
      await secondDeviceDb.delete();

      // Activate premium
      const activateRes = await redeemActivationCode('PREP3-VIP');
      expect(activateRes.ok).toBe(true);
      expect(activateRes.tier).toBe('premium');

      // Anonymous friction telemetry
      const telemetryOk = await sendAnonymousFriction({
        lessonId: '1.3',
        blockId: 'codelab-2',
        blockType: 'codeLab',
        isCorrect: true,
      });
      expect(telemetryOk).toBe(true);

      // Delete account & wipe local progress
      const deleteRes = await deleteUserAccount({ dbOverride: dexieDb });
      expect(deleteRes.ok).toBe(true);
      const afterDeleteStats = await getLearnerStats(dexieDb);
      expect(afterDeleteStats.totalCompletedLessons).toBe(0);
      expect(await fetchCurrentUser()).toBeNull();
    } finally {
      await dexieDb.delete();
    }
  });

  it('isolates learning_events, friction_events, and flashcard_state across users sharing identical IDs', async () => {
    const regA = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'user-a@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const cookieA = extractCookieValue(regA.headers.get('set-cookie'), 'sl_session');
    expect(cookieA).toBeTruthy();

    const regB = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'user-b@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const cookieB = extractCookieValue(regB.headers.get('set-cookie'), 'sl_session');
    expect(cookieB).toBeTruthy();

    const now = Date.UTC(2026, 10, 20, 12, 0, 0);
    const syncA = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookieA}`,
        },
        body: JSON.stringify({
          learningEvents: [
            {
              eventId: 'shared_evt_1',
              courseId: 'prep3-term1',
              type: 'lesson_completed',
              lessonId: '1.1',
              stationId: 'station-1',
              payloadJson: JSON.stringify({ xpAwarded: 50 }),
              cairoDate: '2026-11-20',
              createdAt: now,
            },
          ],
          frictionEvents: [
            {
              eventId: 'shared_fric_1',
              courseId: 'prep3-term1',
              lessonId: '1.1',
              stationId: 'station-1',
              blockId: 'b1',
              blockType: 'codeLab',
              attemptsBeforePass: 3,
              wrongCount: 2,
              isCorrect: false,
              createdAt: now + 100,
            },
          ],
          flashcardStates: [
            {
              cardId: 'shared_fc_1',
              courseId: 'prep3-term1',
              box: 2,
              status: 'known',
              reviewCount: 2,
              stationId: 'station-1',
              updatedAt: now + 200,
            },
          ],
        }),
      }),
    );
    expect(syncA.status).toBe(200);

    // User B syncs with the EXACT SAME IDs and different data
    const syncB = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookieB}`,
        },
        body: JSON.stringify({
          learningEvents: [
            {
              eventId: 'shared_evt_1',
              courseId: 'prep3-term2',
              type: 'lesson_completed',
              lessonId: '10.1',
              stationId: 'station-10',
              payloadJson: JSON.stringify({ xpAwarded: 99 }),
              cairoDate: '2026-11-20',
              createdAt: now + 500,
            },
          ],
          frictionEvents: [
            {
              eventId: 'shared_fric_1',
              courseId: 'prep3-term2',
              lessonId: '10.1',
              stationId: 'station-10',
              blockId: 'b9',
              blockType: 'quizQuestion',
              attemptsBeforePass: 1,
              wrongCount: 0,
              isCorrect: true,
              createdAt: now + 600,
            },
          ],
          flashcardStates: [
            {
              cardId: 'shared_fc_1',
              courseId: 'prep3-term1',
              box: 1,
              status: 'review_again',
              reviewCount: 1,
              stationId: 'station-1',
              updatedAt: now + 700,
            },
          ],
        }),
      }),
    );
    expect(syncB.status).toBe(200);
    const bodyB = await syncB.json();
    expect(bodyB.learningEvents).toHaveLength(1);
    expect(bodyB.learningEvents[0].lessonId).toBe('10.1');
    expect(bodyB.learningEvents[0].courseId).toBe('prep3-term2-ict');
    expect(bodyB.frictionEvents).toHaveLength(1);
    expect(bodyB.frictionEvents[0].lessonId).toBe('10.1');
    expect(bodyB.flashcardStates).toHaveLength(1);
    expect(bodyB.flashcardStates[0].status).toBe('review_again');

    // Re-sync User A and verify zero overwrite or collision
    const checkA = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookieA}`,
        },
        body: JSON.stringify({}),
      }),
    );
    const bodyA = await checkA.json();
    expect(bodyA.learningEvents).toHaveLength(1);
    expect(bodyA.learningEvents[0].lessonId).toBe('1.1');
    expect(bodyA.learningEvents[0].courseId).toBe('prep3-term1');
    expect(bodyA.frictionEvents).toHaveLength(1);
    expect(bodyA.frictionEvents[0].lessonId).toBe('1.1');
    expect(bodyA.flashcardStates).toHaveLength(1);
    expect(bodyA.flashcardStates[0].status).toBe('known');
  });

  it('isolates flashcard_state across courses and canonicalizes prep3-term2 to prep3-term2-ict', async () => {
    const reg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'multi-course@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const cookie = extractCookieValue(reg.headers.get('set-cookie'), 'sl_session');
    const now = Date.UTC(2026, 10, 21, 9, 0, 0);

    const res = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookie}`,
        },
        body: JSON.stringify({
          learningEvents: [
            {
              eventId: 'evt_fc_t1',
              courseId: 'prep3-term1',
              type: 'flashcard_reviewed',
              lessonId: '1.1',
              stationId: 'station-1',
              payloadJson: JSON.stringify({
                cardId: 'fc-overlap',
                stationId: 'station-1',
                result: 'known',
              }),
              createdAt: now,
            },
            {
              eventId: 'evt_fc_t2',
              courseId: 'prep3-term2',
              type: 'flashcard_reviewed',
              lessonId: '10.1',
              stationId: 'station-10',
              payloadJson: JSON.stringify({
                cardId: 'fc-overlap',
                stationId: 'station-10',
                result: 'review_again',
              }),
              createdAt: now + 100,
            },
          ],
          flashcardStates: [
            {
              cardId: 'fc-explicit',
              courseId: 'prep3-term1',
              box: 2,
              status: 'known',
              reviewCount: 2,
              stationId: 'station-1',
              updatedAt: now + 200,
            },
            {
              cardId: 'fc-explicit',
              courseId: 'prep3-term2',
              box: 1,
              status: 'review_again',
              reviewCount: 1,
              stationId: 'station-10',
              updatedAt: now + 300,
            },
          ],
        }),
      }),
    );
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.flashcardStates).toHaveLength(4);

    const overlapT1 = body.flashcardStates.find(
      (f: { cardId: string; courseId: string }) =>
        f.cardId === 'fc-overlap' && f.courseId === 'prep3-term1',
    );
    const overlapT2 = body.flashcardStates.find(
      (f: { cardId: string; courseId: string }) =>
        f.cardId === 'fc-overlap' && f.courseId === 'prep3-term2-ict',
    );
    expect(overlapT1?.status).toBe('known');
    expect(overlapT2?.status).toBe('review_again');

    const explicitT1 = body.flashcardStates.find(
      (f: { cardId: string; courseId: string }) =>
        f.cardId === 'fc-explicit' && f.courseId === 'prep3-term1',
    );
    const explicitT2 = body.flashcardStates.find(
      (f: { cardId: string; courseId: string }) =>
        f.cardId === 'fc-explicit' && f.courseId === 'prep3-term2-ict',
    );
    expect(explicitT1?.status).toBe('known');
    expect(explicitT2?.status).toBe('review_again');
  });

  it('rebuilds legacy single-PK SQLite tables to composite PKs without data loss and idempotently', async () => {
    const legacyPath = path.join(
      os.tmpdir(),
      `sl-legacy-${Date.now()}-${Math.random().toString(36).slice(2)}.db`,
    );
    const legacyClient = createDbClient({
      url: `file:${legacyPath.replace(/\\/g, '/')}`,
    });

    try {
      // Create legacy single-column PK schema (including one table missing course_id)
      await legacyClient.batch(
        [
          `CREATE TABLE users (
            id TEXT PRIMARY KEY,
            email TEXT NOT NULL UNIQUE,
            name TEXT NOT NULL,
            password_hash TEXT,
            guardian_consent_at INTEGER NOT NULL,
            tier TEXT NOT NULL DEFAULT 'free',
            created_at INTEGER NOT NULL
          )`,
          `CREATE TABLE learning_events (
            event_id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            type TEXT NOT NULL,
            lesson_id TEXT NOT NULL,
            station_id TEXT,
            payload_json TEXT NOT NULL,
            cairo_date TEXT NOT NULL,
            created_at INTEGER NOT NULL
          )`,
          `CREATE TABLE friction_events (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            course_id TEXT,
            lesson_id TEXT NOT NULL,
            station_id TEXT,
            block_id TEXT NOT NULL,
            block_type TEXT NOT NULL,
            attempts_before_pass INTEGER NOT NULL DEFAULT 1,
            wrong_count INTEGER NOT NULL DEFAULT 0,
            is_correct INTEGER NOT NULL DEFAULT 1,
            error_kind TEXT,
            cairo_date TEXT NOT NULL,
            created_at INTEGER NOT NULL
          )`,
          `CREATE TABLE flashcard_state (
            user_id TEXT NOT NULL,
            card_id TEXT NOT NULL,
            course_id TEXT NOT NULL DEFAULT 'prep3-term1',
            box INTEGER NOT NULL DEFAULT 1,
            status TEXT NOT NULL DEFAULT 'review_again',
            review_count INTEGER NOT NULL DEFAULT 0,
            station_id TEXT,
            updated_at INTEGER NOT NULL,
            PRIMARY KEY (user_id, card_id)
          )`,
          `CREATE TABLE anonymous_friction_stats (
            course_id TEXT NOT NULL DEFAULT 'prep3-term1',
            lesson_id TEXT NOT NULL,
            block_id TEXT NOT NULL,
            block_type TEXT NOT NULL,
            total_attempts INTEGER NOT NULL DEFAULT 0,
            total_wrong INTEGER NOT NULL DEFAULT 0,
            updated_at INTEGER NOT NULL,
            PRIMARY KEY (lesson_id, block_id)
          )`,
        ],
        'write',
      );

      const now = Date.UTC(2026, 10, 15, 10, 0, 0);
      await legacyClient.batch(
        [
          {
            sql: `INSERT INTO users (id, email, name, password_hash, guardian_consent_at, tier, created_at)
                  VALUES ('u_leg_1', 'leg1@example.com', 'Legacy 1', 'scrypt$a$b', ?, 'free', ?)`,
            args: [now, now],
          },
          {
            sql: `INSERT INTO learning_events (event_id, user_id, type, lesson_id, station_id, payload_json, cairo_date, created_at)
                  VALUES ('evt_leg_1', 'u_leg_1', 'lesson_completed', '1.1', 'station-1', '{}', '2026-11-15', ?)`,
            args: [now],
          },
          // Orphaned row referencing non-existent user must not fail migration
          {
            sql: `INSERT INTO learning_events (event_id, user_id, type, lesson_id, station_id, payload_json, cairo_date, created_at)
                  VALUES ('evt_orphan', 'u_missing', 'lesson_completed', '1.1', 'station-1', '{}', '2026-11-15', ?)`,
            args: [now],
          },
          {
            sql: `INSERT INTO friction_events (id, user_id, course_id, lesson_id, station_id, block_id, block_type, attempts_before_pass, wrong_count, is_correct, cairo_date, created_at)
                  VALUES ('fric_leg_1', 'u_leg_1', 'prep3-term2', '10.1', 'station-10', 'b1', 'codeLab', 2, 1, 0, '2026-11-15', ?)`,
            args: [now],
          },
          {
            sql: `INSERT INTO flashcard_state (user_id, card_id, course_id, box, status, review_count, station_id, updated_at)
                  VALUES ('u_leg_1', 'fc_leg_1', '', 2, 'known', 3, 'station-1', ?)`,
            args: [now],
          },
          {
            sql: `INSERT INTO anonymous_friction_stats (course_id, lesson_id, block_id, block_type, total_attempts, total_wrong, updated_at)
                  VALUES ('prep3-term2', '10.1', 'b1', 'codeLab', 4, 2, ?)`,
            args: [now],
          },
        ],
        'write',
      );

      await ensureSchema(legacyClient);
      // Reopen a fresh Client for the same SQLite file to verify idempotent re-initialization
      const reopenedClient = createDbClient({
        url: `file:${legacyPath.replace(/\\/g, '/')}`,
      });
      try {
        await ensureSchema(reopenedClient);
      } finally {
        reopenedClient.close();
      }

      const getPkCols = async (table: string) => {
        const res = await legacyClient.execute(`PRAGMA table_info(${table})`);
        return res.rows
          .filter((r) => Number(r.pk ?? 0) > 0)
          .sort((a, b) => Number(a.pk) - Number(b.pk))
          .map((r) => String(r.name));
      };

      expect(await getPkCols('learning_events')).toEqual(['user_id', 'event_id']);
      expect(await getPkCols('friction_events')).toEqual(['user_id', 'id']);
      expect(await getPkCols('flashcard_state')).toEqual([
        'user_id',
        'course_id',
        'card_id',
      ]);
      expect(await getPkCols('anonymous_friction_stats')).toEqual([
        'course_id',
        'lesson_id',
        'block_id',
      ]);

      const leRes = await legacyClient.execute(
        `SELECT event_id, user_id, course_id FROM learning_events`,
      );
      expect(leRes.rows).toHaveLength(1);
      expect(leRes.rows[0]?.event_id).toBe('evt_leg_1');
      expect(leRes.rows[0]?.course_id).toBe('prep3-term1');

      const fricRes = await legacyClient.execute(
        `SELECT id, course_id FROM friction_events`,
      );
      expect(fricRes.rows[0]?.course_id).toBe('prep3-term2-ict');

      const fcRes = await legacyClient.execute(
        `SELECT card_id, course_id FROM flashcard_state`,
      );
      expect(fcRes.rows[0]?.course_id).toBe('prep3-term1');

      const anonRes = await legacyClient.execute(
        `SELECT course_id, total_attempts, total_wrong FROM anonymous_friction_stats`,
      );
      expect(anonRes.rows[0]?.course_id).toBe('prep3-term2-ict');
      expect(Number(anonRes.rows[0]?.total_attempts)).toBe(4);
      expect(Number(anonRes.rows[0]?.total_wrong)).toBe(2);
    } finally {
      legacyClient.close();
      for (const suffix of ['', '-wal', '-shm', '-journal']) {
        try {
          fs.rmSync(`${legacyPath}${suffix}`, { force: true });
        } catch {
          // Ignore Windows handle release timing
        }
      }
    }
  });

  it('enforces MAX_PASSWORD_LENGTH (128) on register, login, hashPassword, and verifyPassword', async () => {
    expect(MAX_PASSWORD_LENGTH).toBe(128);
    const validMaxPassword = 'p'.repeat(128);
    const overMaxPassword = 'p'.repeat(129);

    expect(() => hashPassword(overMaxPassword)).toThrow(RangeError);
    const validHash = hashPassword(validMaxPassword);
    expect(verifyPassword(validMaxPassword, validHash)).toBe(true);
    expect(verifyPassword(overMaxPassword, validHash)).toBe(false);

    const rejectReg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'maxpass@example.com',
          password: overMaxPassword,
          guardianConsent: true,
        }),
      }),
    );
    expect(rejectReg.status).toBe(400);

    const okReg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'maxpass@example.com',
          password: validMaxPassword,
          guardianConsent: true,
        }),
      }),
    );
    expect(okReg.status).toBe(201);

    const rejectLogin = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'maxpass@example.com',
          password: overMaxPassword,
        }),
      }),
    );
    expect(rejectLogin.status).toBe(400);

    const okLogin = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'maxpass@example.com',
          password: validMaxPassword,
        }),
      }),
    );
    expect(okLogin.status).toBe(200);
  });

  it('bounds timestamps, validates sync fields/UTF-8 payloadJson, sanitizes errorKind, and resists corrupt DB rows', async () => {
    const reg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'sync-bounds@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const { user } = await reg.json();
    const cookie = extractCookieValue(reg.headers.get('set-cookie'), 'sl_session')!;

    // 1. Out-of-bounds timestamps (1e20, -5, MAX_TIMESTAMP_MS + 1) must not crash with RangeError or poison flashcard_state
    const hugeTsRes = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookie}`,
        },
        body: JSON.stringify({
          learningEvents: [
            {
              eventId: 'evt_huge_ts',
              type: 'lesson_completed',
              lessonId: '1.1',
              payloadJson: '{}',
              createdAt: 1e20,
            },
            {
              eventId: 'evt_neg_ts',
              type: 'lesson_completed',
              lessonId: '1.1',
              payloadJson: '{}',
              createdAt: -5,
            },
            {
              eventId: 'evt_bad_date',
              type: 'lesson_completed',
              lessonId: '1.1',
              payloadJson: '{}',
              cairoDate: '2026-02-31',
              createdAt: Date.UTC(2026, 10, 20),
            },
            {
              eventId: 'evt_bad_json',
              type: 'lesson_completed',
              lessonId: '1.1',
              payloadJson: '{not-valid-json',
              createdAt: Date.UTC(2026, 10, 20),
            },
            {
              eventId: 'evt_bad_lesson',
              type: 'lesson_completed',
              lessonId: '../etc/passwd',
              payloadJson: '{}',
              createdAt: Date.UTC(2026, 10, 20),
            },
          ],
          frictionEvents: [
            {
              eventId: 'fric_huge_ts',
              lessonId: '1.1',
              blockId: 'b1',
              blockType: 'codeLab',
              createdAt: 1e20,
            },
            {
              eventId: 'fric_valid_xss',
              lessonId: '1.1',
              blockId: 'b2',
              blockType: 'codeLab',
              isCorrect: false,
              errorKind: '\u0000<SyntaxError>\n',
              createdAt: Date.UTC(2026, 10, 20),
            },
          ],
          flashcardStates: [
            {
              cardId: 'fc-poison',
              box: 1,
              status: 'review_again',
              reviewCount: 1,
              updatedAt: MAX_TIMESTAMP_MS + 1,
            },
            {
              cardId: 'fc-poison',
              box: 2,
              status: 'known',
              reviewCount: 2,
              updatedAt: Date.UTC(2026, 10, 20),
            },
          ],
        }),
      }),
    );
    expect(hugeTsRes.status).toBe(200);
    const hugeTsBody = await hugeTsRes.json();
    expect(hugeTsBody.learningEvents).toHaveLength(0);
    expect(hugeTsBody.frictionEvents).toHaveLength(1);
    expect(hugeTsBody.frictionEvents[0].errorKind).toBe('SyntaxError');
    expect(hugeTsBody.flashcardStates).toHaveLength(1);
    expect(hugeTsBody.flashcardStates[0].status).toBe('known');
    expect(hugeTsBody.flashcardStates[0].updatedAt).toBe(Date.UTC(2026, 10, 20));

    // 2. Multi-byte UTF-8 payloadJson exceeding SYNC_MAX_PAYLOAD_JSON_BYTES (even when .length <= limit) returns 400
    const arabicCharCount = Math.floor(SYNC_MAX_PAYLOAD_JSON_BYTES / 2) + 100; // ~8292 chars, ~16584 UTF-8 bytes
    expect(arabicCharCount).toBeLessThan(SYNC_MAX_PAYLOAD_JSON_BYTES);
    const utf8OverRes = await syncUserProgress(
      user.id,
      {
        learningEvents: [
          {
            eventId: 'evt_utf8_over',
            type: 'lesson_completed',
            lessonId: '1.1',
            payloadJson: JSON.stringify({ note: 'أ'.repeat(arabicCharCount) }),
            cairoDate: '2026-11-20',
            createdAt: Date.UTC(2026, 10, 20),
          },
        ],
      },
      client,
    );
    expect(utf8OverRes.ok).toBe(false);
    if (!utf8OverRes.ok) {
      expect(utf8OverRes.status).toBe(400);
    }

    // 3. Pre-existing DB row with out-of-range created_at and null cairo_date does not crash syncUserProgress,
    // and MAX_TIMESTAMP_MS derived fallback date stays within 4-digit YYYY-MM-DD format
    await client.execute({
      sql: `INSERT INTO friction_events (
              id, user_id, course_id, lesson_id, block_id, block_type,
              attempts_before_pass, wrong_count, is_correct, cairo_date, created_at
            ) VALUES ('fric_corrupt_row', ?, 'prep3-term1', '1.1', 'b9', 'codeLab', 1, 0, 1, '', ?)`,
      args: [user.id, 1e20],
    });
    const maxTsSync = await syncUserProgress(
      user.id,
      {
        learningEvents: [
          {
            eventId: 'evt_max_ts_valid',
            type: 'lesson_completed',
            lessonId: '1.2',
            payloadJson: '{}',
            cairoDate: '',
            createdAt: MAX_TIMESTAMP_MS,
          },
        ],
      },
      client,
    );
    expect(maxTsSync.ok).toBe(true);
    if (maxTsSync.ok) {
      const corruptRow = maxTsSync.frictionEvents.find(
        (f) => f.eventId === 'fric_corrupt_row',
      );
      expect(corruptRow?.cairoDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const maxTsEvt = maxTsSync.learningEvents.find(
        (e) => e.eventId === 'evt_max_ts_valid',
      );
      expect(maxTsEvt?.cairoDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('accumulates reviewCount for out-of-order flashcard_reviewed events while keeping latest status', async () => {
    const reg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'ooo-fc@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const { user } = await reg.json();

    const tOlder = Date.UTC(2026, 10, 20, 10, 0, 0);
    const tNewer = Date.UTC(2026, 10, 20, 12, 0, 0);

    const res = await syncUserProgress(
      user.id,
      {
        learningEvents: [
          {
            eventId: 'fc_evt_newer',
            courseId: 'prep3-term1',
            type: 'flashcard_reviewed',
            lessonId: '1.1',
            stationId: 'station-1',
            payloadJson: JSON.stringify({
              cardId: 'fc-ooo',
              stationId: 'station-1',
              result: 'known',
            }),
            cairoDate: '2026-11-20',
            createdAt: tNewer,
          },
          {
            eventId: 'fc_evt_older',
            courseId: 'prep3-term1',
            type: 'flashcard_reviewed',
            lessonId: '1.1',
            stationId: 'station-1',
            payloadJson: JSON.stringify({
              cardId: 'fc-ooo',
              stationId: 'station-1',
              result: 'review_again',
            }),
            cairoDate: '2026-11-20',
            createdAt: tOlder,
          },
        ],
      },
      client,
    );

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.flashcardStates).toHaveLength(1);
      expect(res.flashcardStates[0]).toMatchObject({
        cardId: 'fc-ooo',
        status: 'known',
        box: 2,
        reviewCount: 2,
        updatedAt: tNewer,
      });
    }
  });

  it('guards concurrent redeemUserActivationCode calls so a multi-use code is consumed at most once per user', async () => {
    const reg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'race-activate@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const { user } = await reg.json();

    const [r1, r2] = await Promise.all([
      redeemUserActivationCode(user.id, 'ICT-2027-PRO', client),
      redeemUserActivationCode(user.id, 'ICT-2027-PRO', client),
    ]);

    expect(r1.ok).toBe(true);
    expect(r2.ok).toBe(true);

    const codeRow = await client.execute({
      sql: `SELECT used_count FROM activation_codes WHERE code = 'ICT-2027-PRO'`,
    });
    expect(Number(codeRow.rows[0]?.used_count)).toBe(1);
    expect([r1.alreadyActive === true, r2.alreadyActive === true].filter(Boolean)).toHaveLength(1);

    // Concurrent race between TWO distinct users on a single-use code: only 1 succeeds, other rolls back to free
    await client.execute({
      sql: `INSERT INTO activation_codes (code, plan, max_uses, used_count, expires_at)
            VALUES ('SINGLE-RACE', 'premium', 1, 0, NULL)`,
    });
    const regU1 = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'race-u1@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const regU2 = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'race-u2@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    const { user: u1 } = await regU1.json();
    const { user: u2 } = await regU2.json();

    const [ru1, ru2] = await Promise.all([
      redeemUserActivationCode(u1.id, 'SINGLE-RACE', client),
      redeemUserActivationCode(u2.id, 'SINGLE-RACE', client),
    ]);
    expect([ru1.ok, ru2.ok].filter(Boolean)).toHaveLength(1);
    expect([ru1.status, ru2.status].sort()).toEqual([200, 400]);

    const singleCodeRow = await client.execute({
      sql: `SELECT used_count FROM activation_codes WHERE code = 'SINGLE-RACE'`,
    });
    expect(Number(singleCodeRow.rows[0]?.used_count)).toBe(1);
    const tiersRes = await client.execute({
      sql: `SELECT tier FROM users WHERE id IN (?, ?) ORDER BY tier ASC`,
      args: [u1.id, u2.id],
    });
    expect(tiersRes.rows.map((r) => String(r.tier))).toEqual(['free', 'premium']);
  });

  it('chunks large local histories and UTF-8 Arabic payloads within server bounds, then syncs incrementally and handles user switches', async () => {
    const dexieDb = new IctDatabase(`cloud_sync_chunk_${Math.random().toString(36).slice(2)}`);
    let sessionCookieHeader = '';
    const syncBodies: Array<{
      learningEvents?: unknown[];
      frictionEvents?: unknown[];
      flashcardStates?: unknown[];
      skipSnapshot?: boolean;
      byteLength: number;
    }> = [];

    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const urlStr = typeof input === 'string' ? input : input.toString();
      const pathname = new URL(urlStr, 'http://localhost').pathname;
      const headers = new Headers(init?.headers);
      if (sessionCookieHeader) {
        headers.set('Cookie', sessionCookieHeader);
      }
      if (pathname === '/api/sync' && typeof init?.body === 'string') {
        const parsed = JSON.parse(init.body) as {
          learningEvents?: unknown[];
          frictionEvents?: unknown[];
          flashcardStates?: unknown[];
          skipSnapshot?: boolean;
        };
        syncBodies.push({
          ...parsed,
          byteLength: new TextEncoder().encode(init.body).length,
        });
      }
      const req = new Request(`http://localhost${pathname}`, {
        method: init?.method ?? 'GET',
        headers,
        body: init?.body,
      });

      let res: Response;
      if (pathname === '/api/auth/register') res = await registerRoute(req);
      else if (pathname === '/api/auth/login') res = await loginRoute(req);
      else if (pathname === '/api/sync') res = await syncRoute(req);
      else res = new Response('Not found', { status: 404 });

      const setCookie = res.headers.get('set-cookie');
      if (setCookie) {
        const val = extractCookieValue(setCookie, 'sl_session');
        sessionCookieHeader = val ? `sl_session=${val}` : '';
      }
      return res;
    });
    vi.stubGlobal('fetch', fetchMock);

    try {
      const regA = await registerWithEmail({
        email: 'chunk-user-a@example.com',
        password: 'password123',
        guardianConsent: true,
      });
      expect(regA.ok).toBe(true);

      // Seed > SYNC_MAX_LEARNING_EVENTS (2300) and > SYNC_MAX_FRICTION_EVENTS (2100)
      const baseTs = Date.UTC(2026, 10, 1, 10, 0, 0);
      const events = Array.from({ length: SYNC_MAX_LEARNING_EVENTS + 300 }, (_, i) => ({
        eventId: `bulk-evt-${i}`,
        courseId: 'prep3-term1',
        type: 'card_viewed' as const,
        lessonId: '1.1',
        stationId: 'station-1',
        payloadJson: JSON.stringify({ cardId: `c-${i % 15}` }),
        cairoDate: '2026-11-01',
        createdAt: baseTs + i,
      }));
      const friction = Array.from({ length: SYNC_MAX_FRICTION_EVENTS + 100 }, (_, i) => ({
        eventId: `bulk-fric-${i}`,
        courseId: 'prep3-term1',
        lessonId: '1.1',
        stationId: 'station-1',
        blockId: `q-${i % 10}`,
        blockType: 'quizQuestion' as const,
        attemptCount: 1,
        isCorrect: true,
        cairoDate: '2026-11-01',
        createdAt: baseTs + i,
      }));
      await dexieDb.learningEvents.bulkAdd(events);
      await dexieDb.frictionEvents.bulkAdd(friction);

      // 1. Initial sync uploads across multiple bounded chunks without hitting 400 or 413
      const firstSync = await syncProgressWithCloud(dexieDb);
      expect(firstSync.ok).toBe(true);
      expect(firstSync.serverEventCount).toBe(events.length);
      expect(syncBodies.length).toBeGreaterThanOrEqual(2);
      for (let i = 0; i < syncBodies.length; i += 1) {
        const b = syncBodies[i]!;
        expect(b.learningEvents?.length ?? 0).toBeLessThanOrEqual(SYNC_MAX_LEARNING_EVENTS);
        expect(b.frictionEvents?.length ?? 0).toBeLessThanOrEqual(SYNC_MAX_FRICTION_EVENTS);
        expect(b.byteLength).toBeLessThan(SYNC_MAX_BODY_BYTES);
        if (i < syncBodies.length - 1) {
          expect(b.skipSnapshot).toBe(true);
        } else {
          expect(b.skipSnapshot).toBeUndefined();
        }
      }

      // 2. Subsequent sync sends incremental delta (0 unsent events initially, then only 1 newly added event)
      syncBodies.length = 0;
      const idleSync = await syncProgressWithCloud(dexieDb);
      expect(idleSync.ok).toBe(true);
      expect(idleSync.serverEventCount).toBe(events.length);
      expect(syncBodies).toHaveLength(1);
      expect(syncBodies[0]?.learningEvents).toEqual([]);
      expect(syncBodies[0]?.frictionEvents).toEqual([]);
      expect(syncBodies[0]?.flashcardStates).toEqual([]);

      await recordLessonCompleted('1.1', 'station-1', { xpAwarded: 50 }, dexieDb);
      syncBodies.length = 0;
      const deltaSync = await syncProgressWithCloud(dexieDb);
      expect(deltaSync.ok).toBe(true);
      expect(deltaSync.serverEventCount).toBe(events.length + 1);
      expect(syncBodies).toHaveLength(1);
      expect(syncBodies[0]?.learningEvents).toHaveLength(1);

      // 3. Heavy multi-byte UTF-8 Arabic payloads below 16 KiB each still split cleanly below 1 MiB request limit
      const arabicPad = 'نص عربي طويل لاختبار حجم UTF-8 '.repeat(140); // ~7.7 KiB UTF-8
      expect(new TextEncoder().encode(arabicPad).length).toBeLessThan(SYNC_MAX_PAYLOAD_JSON_BYTES);
      const utf8Events = Array.from({ length: 140 }, (_, i) => ({
        eventId: `utf8-evt-${i}`,
        courseId: 'prep3-term1',
        type: 'activity_attempt' as const,
        lessonId: '1.2',
        stationId: 'station-1',
        payloadJson: JSON.stringify({
          blockId: `utf8-${i}`,
          blockType: 'codeLab',
          isCorrect: true,
          attemptNumber: 1,
          errorKind: arabicPad,
        }),
        cairoDate: '2026-11-02',
        createdAt: baseTs + 50_000 + i,
      }));
      await dexieDb.learningEvents.bulkAdd(utf8Events);
      syncBodies.length = 0;
      const utf8Sync = await syncProgressWithCloud(dexieDb);
      expect(utf8Sync.ok).toBe(true);
      expect(syncBodies.length).toBeGreaterThanOrEqual(2);
      for (const b of syncBodies) {
        expect(b.byteLength).toBeLessThan(SYNC_MAX_BODY_BYTES);
      }

      // 4. Switching accounts on the same Dexie instance reconciles and uploads local events for User B
      const regB = await registerWithEmail({
        email: 'chunk-user-b@example.com',
        password: 'password123',
        guardianConsent: true,
      });
      expect(regB.ok).toBe(true);
      syncBodies.length = 0;
      const userBSync = await syncProgressWithCloud(dexieDb);
      expect(userBSync.ok).toBe(true);
      expect(userBSync.user?.email).toBe('chunk-user-b@example.com');
      expect(userBSync.serverEventCount).toBe(events.length + 1 + utf8Events.length);

      // 5. Direct API validation rejects non-boolean skipSnapshot
      const invalidSkipRes = await syncRoute(
        new Request('http://localhost/api/sync', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Cookie: sessionCookieHeader,
          },
          body: JSON.stringify({ skipSnapshot: 'yes' }),
        }),
      );
      expect(invalidSkipRes.status).toBe(400);

      // 6. Server rejects invalid-course learning event and excludes it from ledger & distinct flashcard reviews accumulate across chunks
      const regC = await registerWithEmail({
        email: 'distinct-fc-count@example.com',
        password: 'password123',
        guardianConsent: true,
      });
      expect(regC.ok).toBe(true);
      const userCId = regC.user!.id;

      const badCourseRes = await syncUserProgress(
        userCId,
        {
          learningEvents: [
            {
              eventId: 'bad-course-evt',
              courseId: 'unknown-course',
              type: 'card_viewed',
              lessonId: '1.1',
              stationId: 'station-1',
              payloadJson: JSON.stringify({ cardId: 'c1' }),
              cairoDate: '2026-11-01',
              createdAt: baseTs + 100,
            },
          ],
        },
        client,
      );
      expect(badCourseRes.ok).toBe(true);
      if (badCourseRes.ok) {
        expect(badCourseRes.rejectedLearningIds).toEqual(['bad-course-evt']);
      }

      const chunk1Fc = await syncUserProgress(
        userCId,
        {
          learningEvents: [
            {
              eventId: 'fc-chunk-1',
              courseId: 'prep3-term1',
              type: 'flashcard_reviewed',
              lessonId: '1.1',
              stationId: 'station-1',
              payloadJson: JSON.stringify({ cardId: 'fc-split', result: 'review_again' }),
              cairoDate: '2026-11-01',
              createdAt: baseTs + 200,
            },
          ],
        },
        client,
      );
      expect(chunk1Fc.ok).toBe(true);

      const chunk2Fc = await syncUserProgress(
        userCId,
        {
          learningEvents: [
            {
              eventId: 'fc-chunk-2',
              courseId: 'prep3-term1',
              type: 'flashcard_reviewed',
              lessonId: '1.1',
              stationId: 'station-1',
              payloadJson: JSON.stringify({ cardId: 'fc-split', result: 'known' }),
              cairoDate: '2026-11-01',
              createdAt: baseTs + 300,
            },
          ],
        },
        client,
      );
      expect(chunk2Fc.ok).toBe(true);
      if (chunk2Fc.ok) {
        expect(chunk2Fc.flashcardStates.find((f) => f.cardId === 'fc-split')?.reviewCount).toBe(2);
      }
      // Replay of chunk 2 does not inflate distinct review count
      const replayFc = await syncUserProgress(
        userCId,
        {
          learningEvents: [
            {
              eventId: 'fc-chunk-2',
              courseId: 'prep3-term1',
              type: 'flashcard_reviewed',
              lessonId: '1.1',
              stationId: 'station-1',
              payloadJson: JSON.stringify({ cardId: 'fc-split', result: 'known' }),
              cairoDate: '2026-11-01',
              createdAt: baseTs + 300,
            },
          ],
        },
        client,
      );
      expect(replayFc.ok).toBe(true);
      if (replayFc.ok) {
        expect(replayFc.flashcardStates.find((f) => f.cardId === 'fc-split')?.reviewCount).toBe(2);
      }

      // Older timestamp explicit flashcardState with higher reviewCount updates count while preserving newer status
      const higherCountOlder = await syncUserProgress(
        userCId,
        {
          flashcardStates: [
            {
              cardId: 'fc-split',
              courseId: 'prep3-term1',
              status: 'review_again',
              box: 1,
              reviewCount: 5,
              updatedAt: baseTs + 150,
            },
          ],
        },
        client,
      );
      expect(higherCountOlder.ok).toBe(true);
      if (higherCountOlder.ok) {
        expect(higherCountOlder.flashcardStates.find((f) => f.cardId === 'fc-split')).toMatchObject({
          status: 'known',
          box: 2,
          reviewCount: 5,
          updatedAt: baseTs + 300,
        });
      }
    } finally {
      await dexieDb.delete();
    }
  });

  it('rejects non-trackable display-only workedExample/codeView blockTypes in sync friction and anonymous telemetry while accepting heroHook', async () => {
    const reg = await registerWithEmail({
      email: 'trackable-block-check@example.com',
      password: 'password123',
      guardianConsent: true,
    });
    expect(reg.ok).toBe(true);
    const userId = reg.user!.id;
    const baseTs = Date.UTC(2026, 11, 6, 12, 0, 0);

    const syncRes = await syncUserProgress(
      userId,
      {
        learningEvents: [
          {
            eventId: 'evt-we-rejected',
            courseId: 'prep3-term1-science',
            type: 'activity_attempt',
            lessonId: 'sci-p3t1-u1-l1',
            payloadJson: JSON.stringify({
              blockId: 'we-1',
              blockType: 'workedExample',
              isCorrect: false,
              attemptNumber: 1,
            }),
            cairoDate: '2026-12-06',
            createdAt: baseTs,
          },
          {
            eventId: 'evt-cv-rejected',
            courseId: 'prep3-term1-science',
            type: 'activity_attempt',
            lessonId: 'sci-p3t1-u1-l1',
            payloadJson: JSON.stringify({
              blockId: 'cv-1',
              blockType: 'codeView',
              isCorrect: false,
              attemptNumber: 1,
            }),
            cairoDate: '2026-12-06',
            createdAt: baseTs + 1,
          },
          {
            eventId: 'evt-hh-accepted',
            courseId: 'prep3-term1-science',
            type: 'activity_attempt',
            lessonId: 'sci-p3t1-u1-l1',
            payloadJson: JSON.stringify({
              blockId: 'hh-1',
              blockType: 'heroHook',
              isCorrect: false,
              attemptNumber: 1,
            }),
            cairoDate: '2026-12-06',
            createdAt: baseTs + 2,
          },
        ],
        frictionEvents: [
          {
            eventId: 'sync-we-rejected',
            courseId: 'prep3-term1-science',
            lessonId: 'sci-p3t1-u1-l1',
            blockId: 'we-1',
            blockType: 'workedExample',
            isCorrect: false,
            attemptCount: 1,
            cairoDate: '2026-12-06',
            createdAt: baseTs,
          },
          {
            eventId: 'sync-cv-rejected',
            courseId: 'prep3-term1-science',
            lessonId: 'sci-p3t1-u1-l1',
            blockId: 'cv-1',
            blockType: 'codeView',
            isCorrect: false,
            attemptCount: 1,
            cairoDate: '2026-12-06',
            createdAt: baseTs + 1,
          },
          {
            eventId: 'sync-hh-accepted',
            courseId: 'prep3-term1-science',
            lessonId: 'sci-p3t1-u1-l1',
            blockId: 'hh-1',
            blockType: 'heroHook',
            isCorrect: false,
            attemptCount: 1,
            cairoDate: '2026-12-06',
            createdAt: baseTs + 2,
          },
        ],
      },
      client,
    );
    expect(syncRes.ok).toBe(true);
    if (syncRes.ok) {
      expect(syncRes.rejectedLearningIds).toEqual(['evt-we-rejected', 'evt-cv-rejected']);
      expect(syncRes.learningEvents.map((e) => e.eventId)).toContain('evt-hh-accepted');
      expect(syncRes.rejectedFrictionIds).toEqual(['sync-we-rejected', 'sync-cv-rejected']);
      expect(syncRes.frictionEvents.map((f) => f.eventId)).toContain('sync-hh-accepted');
    }

    const telWe = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: 'sci-p3t1-u1-l1',
          blockId: 'we-1',
          blockType: 'workedExample',
          isCorrect: false,
          attempts: 1,
        }),
      }),
    );
    expect(telWe.status).toBe(400);

    const telHh = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: '1.1',
          blockId: 'hh-1',
          blockType: 'heroHook',
          isCorrect: false,
          attempts: 1,
        }),
      }),
    );
    expect(telHh.status).toBe(200);
  });

  it('persists and round-trips /api/sync, flashcards (including omitted courseId), and anonymous friction across all 6 active courses', async () => {
    const regRes = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'multi6-sync@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    expect(regRes.status).toBe(201);
    const sessionCookie = extractCookieValue(
      regRes.headers.get('set-cookie'),
      'sl_session',
    );
    expect(sessionCookie).toBeTruthy();

    const courses = [
      { courseId: 'prep3-term1-science', lessonId: 'sci-p3t1-u1-l1', stationId: 'sci-p3t1-u1-l1-s2', cardId: 'sci-fc-l1-01' },
      { courseId: 'prep3-term1-ict', lessonId: 'ict-p3t1-u1-l1', stationId: 'ict-p3t1-u1-l1-s2', cardId: 'ict-fc-l1-01' },
      { courseId: 'prep3-term1-math', lessonId: 'math-p3t1-u1-l1', stationId: 'math-p3t1-u1-l1-s2', cardId: 'math-fc-u1-l1-01' },
      { courseId: 'prep3-term1-social', lessonId: 'soc-p3t1-u1-l1', stationId: 'soc-p3t1-u1-l1-s2', cardId: 'soc-fc-u1-l1-01' },
      { courseId: 'prep3-term1-arabic', lessonId: 'ar-p3t1-u1-l2', stationId: 'ar-p3t1-u1-l2-s2', cardId: 'ar-fc-u1-l2-01' },
      { courseId: 'prep3-term1-english', lessonId: 'en-p3t1-u1-l1', stationId: 'en-p3t1-u1-l1-s2', cardId: 'en-fc-u1-l1-01' },
    ];
    const baseTs = Date.UTC(2026, 11, 15, 10, 0, 0);

    const syncRes = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${sessionCookie}`,
        },
        body: JSON.stringify({
          learningEvents: courses.map((c, idx) => ({
            eventId: `m6-evt-${idx}`,
            courseId: c.courseId,
            type: 'lesson_completed',
            lessonId: c.lessonId,
            stationId: c.stationId,
            payloadJson: JSON.stringify({ durationSec: 120 }),
            cairoDate: '2026-12-15',
            createdAt: baseTs + idx * 1000,
          })),
          frictionEvents: courses.map((c, idx) => ({
            eventId: `m6-fric-${idx}`,
            courseId: c.courseId,
            lessonId: c.lessonId,
            stationId: c.stationId,
            blockId: `blk-${idx}`,
            blockType: 'mcqQuestion',
            attemptCount: 2,
            isCorrect: false,
            errorKind: 'mcq_wrong',
            cairoDate: '2026-12-15',
            createdAt: baseTs + idx * 1000 + 100,
          })),
          flashcardStates: courses.map((c, idx) => ({
            cardId: c.cardId,
            status: 'known',
            box: 2,
            reviewCount: 1,
            updatedAt: baseTs + idx * 1000 + 200,
          })),
        }),
      }),
    );

    expect(syncRes.status).toBe(200);
    const syncJson = await syncRes.json();
    expect(syncJson.ok).toBe(true);
    expect(syncJson.rejectedLearningIds).toBeUndefined();
    expect(syncJson.rejectedFrictionIds).toBeUndefined();
    expect(syncJson.rejectedFlashcardKeys).toBeUndefined();
    expect(new Set(syncJson.learningEvents.map((e: { courseId: string }) => e.courseId))).toEqual(
      new Set(courses.map((c) => c.courseId)),
    );
    expect(new Set(syncJson.frictionEvents.map((f: { courseId: string }) => f.courseId))).toEqual(
      new Set(courses.map((c) => c.courseId)),
    );
    expect(new Set(syncJson.flashcardStates.map((fc: { courseId: string }) => fc.courseId))).toEqual(
      new Set(courses.map((c) => c.courseId)),
    );

    // Anonymous friction batch for all 6 courses (explicit + omitted courseId inferred from lessonId)
    const telemetryRes = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: courses.map((c, idx) => ({
            courseId: idx % 2 === 0 ? c.courseId : undefined,
            lessonId: c.lessonId,
            blockId: `anon-blk-${idx}`,
            blockType: 'shortAnswer',
            isCorrect: false,
            attempts: 1,
          })),
        }),
      }),
    );
    expect(telemetryRes.status).toBe(200);
    const telBody = await telemetryRes.json();
    expect(telBody.recorded).toBe(6);

    const rows = await client.execute(
      `SELECT course_id, lesson_id FROM anonymous_friction_stats ORDER BY course_id ASC`,
    );
    expect(new Set(rows.rows.map((r) => String(r.course_id)))).toEqual(
      new Set(courses.map((c) => c.courseId)),
    );

    // #17: flashcard_reviewed events & flashcardStates omitting courseId must resolve identically via cardId
    const omittedCourseSync = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${sessionCookie}`,
        },
        body: JSON.stringify({
          learningEvents: [
            {
              eventId: 'omitted-fc-evt-ar',
              type: 'flashcard_reviewed',
              lessonId: 'ar-p3t1-u1-l2',
              stationId: 'ar-p3t1-u1-l2-s2',
              payloadJson: JSON.stringify({ cardId: 'ar-fc-u1-l2-01', result: 'known' }),
              cairoDate: '2026-12-15',
              createdAt: baseTs + 90_000,
            },
          ],
          flashcardStates: [
            {
              cardId: 'ar-fc-u1-l2-01',
              stationId: 'ar-p3t1-u1-l2-s2',
              status: 'known',
              box: 2,
              reviewCount: 2,
              updatedAt: baseTs + 95_000,
            },
          ],
        }),
      }),
    );
    expect(omittedCourseSync.status).toBe(200);
    const omittedJson = await omittedCourseSync.json();
    const matchedCardRows = (
      omittedJson.flashcardStates as Array<{ cardId: string; courseId: string }>
    ).filter((r) => r.cardId === 'ar-fc-u1-l2-01');
    expect(matchedCardRows).toHaveLength(1);
    expect(matchedCardRows[0]?.courseId).toBe('prep3-term1-arabic');
  });
});
