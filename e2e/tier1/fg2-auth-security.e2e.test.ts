import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DELETE as deleteAccountRoute } from '@/app/api/auth/delete-account/route';
import { POST as loginRoute } from '@/app/api/auth/login/route';
import { POST as logoutRoute } from '@/app/api/auth/logout/route';
import { GET as meRoute } from '@/app/api/auth/me/route';
import { POST as registerRoute } from '@/app/api/auth/register/route';
import { POST as activateRoute } from '@/app/api/activate/route';
import { POST as syncRoute } from '@/app/api/sync/route';
import { loginOrCreateOAuthUser } from '@/lib/auth/server';
import {
  createTempSqliteDb,
  extractCookieValue,
  getSetCookieHeaders,
  type TempDbContext,
} from '../helpers/dbHarness';

describe('Tier 1 — FG2: Auth, Session Security & Hardening', () => {
  let dbCtx: TempDbContext;

  beforeEach(async () => {
    dbCtx = await createTempSqliteDb();
  });

  afterEach(() => {
    dbCtx.cleanup();
  });

  it('T1.2.1: POST /api/auth/register creates user with guardianConsent, sets HttpOnly sl_session cookie, and omits token from JSON', async () => {
    const res = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'E2E.Learner@Example.com',
          password: 'secure-password-123',
          name: 'نور الهدى',
          guardianConsent: true,
        }),
      }),
    );

    expect(res.status).toBe(201);
    const body = (await res.json()) as Record<string, unknown>;
    expect(body.ok).toBe(true);
    expect('token' in body).toBe(false);
    expect(body.token).toBeUndefined();
    expect((body.user as { email: string; tier: string }).email).toBe('e2e.learner@example.com');
    expect((body.user as { tier: string }).tier).toBe('free');

    const cookies = getSetCookieHeaders(res);
    const sessionHeader = cookies.find((c) => c.startsWith('sl_session='));
    expect(sessionHeader).toBeTruthy();
    expect(sessionHeader).toMatch(/HttpOnly/i);
    expect(extractCookieValue(sessionHeader ?? null, 'sl_session')).toBeTruthy();
  });

  it('T1.2.2: POST /api/auth/login verifies scrypt password, rotates sl_session cookie, and omits token from JSON body', async () => {
    const reg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'login-check@example.com',
          password: 'Password!2026',
          guardianConsent: true,
        }),
      }),
    );
    expect(reg.status).toBe(201);
    const regSession = extractCookieValue(reg.headers.get('set-cookie'), 'sl_session');
    expect(regSession).toBeTruthy();

    const loginRes = await loginRoute(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'login-check@example.com',
          password: 'Password!2026',
        }),
      }),
    );

    expect(loginRes.status).toBe(200);
    const loginBody = (await loginRes.json()) as Record<string, unknown>;
    expect(loginBody.ok).toBe(true);
    expect('token' in loginBody).toBe(false);
    const loginSession = extractCookieValue(loginRes.headers.get('set-cookie'), 'sl_session');
    expect(loginSession).toBeTruthy();
    expect(loginSession).not.toBe(regSession);
  });

  it('T1.2.3: GET /api/auth/me authenticates via sl_session cookie and POST /api/auth/logout revokes session in SQLite', async () => {
    const reg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'session-cycle@example.com',
          password: 'Password!2026',
          guardianConsent: true,
        }),
      }),
    );
    const token = extractCookieValue(reg.headers.get('set-cookie'), 'sl_session')!;

    const meBefore = await meRoute(
      new Request('http://localhost/api/auth/me', {
        headers: { Cookie: `sl_session=${token}` },
      }),
    );
    expect(meBefore.status).toBe(200);
    const meBeforeJson = (await meBefore.json()) as { authenticated: boolean; user: { email: string } | null };
    expect(meBeforeJson.authenticated).toBe(true);
    expect(meBeforeJson.user?.email).toBe('session-cycle@example.com');

    const logoutRes = await logoutRoute(
      new Request('http://localhost/api/auth/logout', {
        method: 'POST',
        headers: { Cookie: `sl_session=${token}` },
      }),
    );
    expect(logoutRes.status).toBe(200);
    expect(logoutRes.headers.get('set-cookie')).toMatch(/Max-Age=0/i);

    const meAfter = await meRoute(
      new Request('http://localhost/api/auth/me', {
        headers: { Cookie: `sl_session=${token}` },
      }),
    );
    const meAfterJson = (await meAfter.json()) as { authenticated: boolean; user: unknown };
    expect(meAfterJson.authenticated).toBe(false);
    expect(meAfterJson.user).toBeNull();
  });

  it('T1.2.4: POST /api/activate redeems ICT-2027-PRO to upgrade authenticated user tier to premium', async () => {
    const reg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'vip@example.com',
          password: 'Password!2026',
          guardianConsent: true,
        }),
      }),
    );
    const token = extractCookieValue(reg.headers.get('set-cookie'), 'sl_session')!;

    const actRes = await activateRoute(
      new Request('http://localhost/api/activate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${token}`,
        },
        body: JSON.stringify({ code: 'ICT-2027-PRO' }),
      }),
    );
    expect(actRes.status).toBe(200);
    const actBody = (await actRes.json()) as { ok: boolean; tier: string; user: { tier: string } };
    expect(actBody.ok).toBe(true);
    expect(actBody.tier).toBe('premium');
    expect(actBody.user.tier).toBe('premium');
  });

  it('T1.2.5: DELETE /api/auth/delete-account removes user data & sessions while R1 OAuth guardian_consent_at auto-fill remains intact', async () => {
    const reg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'to-delete@example.com',
          password: 'Password!2026',
          guardianConsent: true,
        }),
      }),
    );
    const { user } = (await reg.json()) as { user: { id: string } };
    const token = extractCookieValue(reg.headers.get('set-cookie'), 'sl_session')!;

    const syncRes = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${token}`,
        },
        body: JSON.stringify({
          learningEvents: [
            {
              eventId: 'evt-del-1',
              courseId: 'prep3-term1',
              type: 'lesson_completed',
              lessonId: '1.1',
              stationId: 'station-1',
              payloadJson: '{"xpAwarded":50}',
              cairoDate: '2026-11-25',
              createdAt: Date.now(),
            },
          ],
        }),
      }),
    );
    expect(syncRes.status).toBe(200);

    const preDelEvents = await dbCtx.client.execute({
      sql: 'SELECT COUNT(*) AS cnt FROM learning_events WHERE user_id = ?',
      args: [user.id],
    });
    expect(Number(preDelEvents.rows[0]?.cnt)).toBe(1);
    const preDelSessions = await dbCtx.client.execute({
      sql: 'SELECT COUNT(*) AS cnt FROM sessions WHERE user_id = ?',
      args: [user.id],
    });
    expect(Number(preDelSessions.rows[0]?.cnt)).toBeGreaterThanOrEqual(1);

    const delRes = await deleteAccountRoute(
      new Request('http://localhost/api/auth/delete-account', {
        method: 'DELETE',
        headers: { Cookie: `sl_session=${token}` },
      }),
    );
    expect(delRes.status).toBe(200);
    expect(delRes.headers.get('set-cookie')).toMatch(/Max-Age=0/i);

    const remainingUser = await dbCtx.client.execute({
      sql: 'SELECT COUNT(*) AS cnt FROM users WHERE id = ?',
      args: [user.id],
    });
    expect(Number(remainingUser.rows[0]?.cnt)).toBe(0);
    const remainingEvents = await dbCtx.client.execute({
      sql: 'SELECT COUNT(*) AS cnt FROM learning_events WHERE user_id = ?',
      args: [user.id],
    });
    expect(Number(remainingEvents.rows[0]?.cnt)).toBe(0);
    const remainingSessions = await dbCtx.client.execute({
      sql: 'SELECT COUNT(*) AS cnt FROM sessions WHERE user_id = ?',
      args: [user.id],
    });
    expect(Number(remainingSessions.rows[0]?.cnt)).toBe(0);

    // R1 protected OAuth auto-fill invariant check
    const oauthRes = await loginOrCreateOAuthUser({
      email: 'oauth-r1@example.com',
      name: 'متعلم جوجل',
    });
    expect(oauthRes.ok).toBe(true);
    if (oauthRes.ok) {
      expect(oauthRes.user.guardianConsentAt).toBeGreaterThan(0);
    }
  });
});
