import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST as loginRoute } from '@/app/api/auth/login/route';
import { GET as oauthCallbackRoute } from '@/app/api/auth/oauth/[provider]/callback/route';
import { GET as oauthRoute } from '@/app/api/auth/oauth/[provider]/route';
import { POST as registerRoute } from '@/app/api/auth/register/route';
import { resetRateLimiter } from '@/lib/api/security';
import { MAX_PASSWORD_LENGTH } from '@/lib/auth/server';
import { createTempSqliteDb, type TempDbContext } from '../helpers/dbHarness';

describe('Tier 2 — FG2 Edge: Auth, Session Security & Hardening Boundaries', () => {
  let dbCtx: TempDbContext;

  beforeEach(async () => {
    dbCtx = await createTempSqliteDb();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    dbCtx.cleanup();
  });

  it('T2.2.1: register and login reject password > 128 chars with 400 before creating or hashing user rows', async () => {
    expect(MAX_PASSWORD_LENGTH).toBe(128);
    const oversizedPassword = 'A'.repeat(129);

    const regRes = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'longpw@example.com',
          password: oversizedPassword,
          guardianConsent: true,
        }),
      }),
    );
    expect(regRes.status).toBe(400);
    const regJson = (await regRes.json()) as { error: string };
    expect(regJson.error).toContain('١٢٨');

    const loginRes = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'longpw@example.com',
          password: oversizedPassword,
        }),
      }),
    );
    expect(loginRes.status).toBe(400);
    const loginJson = (await loginRes.json()) as { error: string };
    expect(loginJson.error).toContain('١٢٨');

    const countRes = await dbCtx.client.execute('SELECT COUNT(*) AS cnt FROM users');
    expect(Number(countRes.rows[0]?.cnt)).toBe(0);
  });

  it('T2.2.2: register rejects missing guardianConsent (400 citing 151) and duplicate email (409)', async () => {
    const noConsent = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'dup@example.com',
          password: 'password123',
          guardianConsent: false,
        }),
      }),
    );
    expect(noConsent.status).toBe(400);
    const noConsentJson = (await noConsent.json()) as { error: string };
    expect(noConsentJson.error).toContain('151');

    const okReg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'dup@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    expect(okReg.status).toBe(201);

    const dupReg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'DUP@example.com',
          password: 'password123',
          guardianConsent: true,
        }),
      }),
    );
    expect(dupReg.status).toBe(409);
  });

  it('T2.2.3: sliding-window rate limiter enforces 429 + Retry-After on login, isolates separate client IPs, and resets cleanly via fake timers', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-28T10:00:00Z'));
    resetRateLimiter();

    for (let i = 0; i < 15; i += 1) {
      const r = await loginRoute(
        new Request('http://localhost/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'cf-connecting-ip': '203.0.113.10',
          },
          body: JSON.stringify({ email: 'missing@example.com', password: 'password123' }),
        }),
      );
      expect(r.status).toBe(401);
    }

    const limited = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.10',
        },
        body: JSON.stringify({ email: 'missing@example.com', password: 'password123' }),
      }),
    );
    expect(limited.status).toBe(429);
    expect(Number(limited.headers.get('Retry-After'))).toBeGreaterThan(0);

    // Distinct IP is unaffected
    const otherIp = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.99',
        },
        body: JSON.stringify({ email: 'missing@example.com', password: 'password123' }),
      }),
    );
    expect(otherIp.status).toBe(401);

    // Advancing past the 60s window expires the limit deterministically
    vi.advanceTimersByTime(61_000);
    const afterWindow = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.10',
        },
        body: JSON.stringify({ email: 'missing@example.com', password: 'password123' }),
      }),
    );
    expect(afterWindow.status).toBe(401);
  });

  it('T2.2.4: oversized auth payload returns 413 and malformed JSON returns 400', async () => {
    const oversizedBody = JSON.stringify({
      email: 'big@example.com',
      password: 'password123',
      name: 'x'.repeat(20_000),
      guardianConsent: true,
    });

    const tooLarge = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: oversizedBody,
      }),
    );
    expect(tooLarge.status).toBe(413);

    const badJson = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{"email": bad-json',
      }),
    );
    expect(badJson.status).toBe(400);
  });

  it('T2.2.5: OAuth rejects unsupported providers (400), unconfigured providers (501), and invalid/missing CSRF state (400)', async () => {
    const unsupported = await oauthRoute(
      new Request('http://localhost/api/auth/oauth/github'),
      { params: Promise.resolve({ provider: 'github' }) },
    );
    expect(unsupported.status).toBe(400);

    vi.stubEnv('GOOGLE_CLIENT_ID', '');
    vi.stubEnv('GOOGLE_CLIENT_SECRET', '');
    const unconfigured = await oauthRoute(
      new Request('http://localhost/api/auth/oauth/google'),
      { params: Promise.resolve({ provider: 'google' }) },
    );
    expect(unconfigured.status).toBe(501);

    vi.stubEnv('GOOGLE_CLIENT_ID', 'id-1');
    vi.stubEnv('GOOGLE_CLIENT_SECRET', 'sec-1');
    const badState = await oauthCallbackRoute(
      new Request('http://localhost/api/auth/oauth/google/callback?code=c1&state=evil', {
        headers: { Cookie: 'zaty_oauth_state=good' },
      }),
      { params: Promise.resolve({ provider: 'google' }) },
    );
    expect(badState.status).toBe(400);
    expect(badState.headers.get('set-cookie')).toMatch(/Max-Age=0/i);
  });

  it('T2.2.6: Google OAuth callback rejects verified_email === false with 403, clears state cookie, and inserts no user', async () => {
    vi.stubEnv('GOOGLE_CLIENT_ID', 'google-client-1');
    vi.stubEnv('GOOGLE_CLIENT_SECRET', 'google-secret-1');

    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      if (url === 'https://oauth2.googleapis.com/token') {
        return new Response(JSON.stringify({ access_token: 'mock-access-tok' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      if (url === 'https://www.googleapis.com/oauth2/v2/userinfo') {
        return new Response(
          JSON.stringify({
            email: 'unverified@example.com',
            verified_email: false,
            name: 'Unverified User',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }
      return new Response('unexpected', { status: 500 });
    });
    vi.stubGlobal('fetch', fetchMock);

    const state = 'valid-oauth-csrf-state-123';
    const res = await oauthCallbackRoute(
      new Request(
        `http://localhost/api/auth/oauth/google/callback?code=auth-code-1&state=${state}`,
        {
          headers: {
            Cookie: `zaty_oauth_state=${state}`,
            'cf-connecting-ip': '198.51.100.7',
          },
        },
      ),
      { params: Promise.resolve({ provider: 'google' }) },
    );

    expect(res.status).toBe(403);
    const body = (await res.json()) as { ok: boolean; error: string };
    expect(body.ok).toBe(false);
    expect(body.error).toContain('غير مُوثّق');
    expect(res.headers.get('set-cookie')).toMatch(/zaty_oauth_state=.*Max-Age=0/i);

    const userCount = await dbCtx.client.execute('SELECT COUNT(*) AS cnt FROM users');
    expect(Number(userCount.rows[0]?.cnt)).toBe(0);
  });
});
