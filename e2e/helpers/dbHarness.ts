import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { Client } from '@libsql/client';
import { vi } from 'vitest';
import { createDbClient, resetDbClient, setDbClientOverride } from '@/db/client';
import { ensureSchema } from '@/db/schema';
import { resetRateLimiter } from '@/lib/api/security';
import { POST as activateRoute } from '@/app/api/activate/route';
import { DELETE as deleteAccountRoute } from '@/app/api/auth/delete-account/route';
import { POST as loginRoute } from '@/app/api/auth/login/route';
import { POST as logoutRoute } from '@/app/api/auth/logout/route';
import { GET as meRoute } from '@/app/api/auth/me/route';
import { GET as oauthCallbackRoute } from '@/app/api/auth/oauth/[provider]/callback/route';
import { GET as oauthRoute } from '@/app/api/auth/oauth/[provider]/route';
import { POST as registerRoute } from '@/app/api/auth/register/route';
import { POST as gradeRoute } from '@/app/api/grade/route';
import { POST as syncRoute } from '@/app/api/sync/route';
import { POST as frictionRoute } from '@/app/api/telemetry/friction/route';

export function getSetCookieHeaders(res: Response): string[] {
  const headersWithList = res.headers as Headers & {
    getSetCookie?: () => string[];
  };
  if (typeof headersWithList.getSetCookie === 'function') {
    return headersWithList.getSetCookie();
  }
  const single = res.headers.get('set-cookie');
  return single ? [single] : [];
}

export function extractCookieValue(
  setCookieHeader: string | null,
  name: string,
): string | null {
  if (!setCookieHeader) return null;
  const regex = new RegExp(`${name}=([^;]+)`);
  const match = regex.exec(setCookieHeader);
  return match ? match[1] : null;
}

export interface TempDbContext {
  dbFilePath: string;
  client: Client;
  cleanup: () => void;
}

export async function createTempSqliteDb(): Promise<TempDbContext> {
  resetRateLimiter();
  resetDbClient();
  const dbFilePath = path.join(
    os.tmpdir(),
    `sl-e2e-${Date.now()}-${Math.random().toString(36).slice(2)}.db`,
  );
  const client = createDbClient({
    url: `file:${dbFilePath.replace(/\\/g, '/')}`,
  });
  setDbClientOverride(client);
  await ensureSchema(client);

  const cleanup = () => {
    resetDbClient();
    resetRateLimiter();
    for (const suffix of ['', '-wal', '-shm', '-journal']) {
      try {
        fs.rmSync(`${dbFilePath}${suffix}`, { force: true });
      } catch {
        // Ignore Windows handle release timing on temp sqlite cleanup
      }
    }
  };

  return { dbFilePath, client, cleanup };
}

export interface ApiFetchBridge {
  setOffline: (offline: boolean) => void;
  isOffline: () => boolean;
  getCookie: (name: string) => string | undefined;
  setCookie: (name: string, value: string) => void;
  clearCookies: () => void;
  getRequestLog: () => Array<{ method: string; pathname: string; status: number }>;
  restore: () => void;
}

export interface ApiFetchBridgeOptions {
  fallbackFetch?: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
  defaultIp?: string;
}

export function installApiFetchBridge(
  options: ApiFetchBridgeOptions = {},
): ApiFetchBridge {
  const cookies = new Map<string, string>();
  const requestLog: Array<{ method: string; pathname: string; status: number }> = [];
  let offline = false;
  const defaultIp = options.defaultIp ?? '127.0.0.1';

  const applySetCookies = (res: Response) => {
    for (const header of getSetCookieHeaders(res)) {
      const firstPart = header.split(';')[0] ?? '';
      const eqIdx = firstPart.indexOf('=');
      if (eqIdx <= 0) continue;
      const name = firstPart.slice(0, eqIdx).trim();
      const value = firstPart.slice(eqIdx + 1).trim();
      const maxAgeZero = /Max-Age=0/i.test(header);
      if (maxAgeZero || !value) {
        cookies.delete(name);
      } else {
        cookies.set(name, value);
      }
    }
  };

  const spy = vi
    .spyOn(globalThis, 'fetch')
    .mockImplementation(async (input: RequestInfo | URL, init?: RequestInit) => {
      if (offline) {
        throw new TypeError('Failed to fetch (offline)');
      }

      const rawUrl =
        typeof input === 'string'
          ? input
          : input instanceof URL
            ? input.href
            : input.url;
      const parsed = new URL(rawUrl, 'http://localhost');
      const method = (
        init?.method ??
        (input instanceof Request ? input.method : 'GET')
      ).toUpperCase();

      const headers = new Headers(
        init?.headers ?? (input instanceof Request ? input.headers : undefined),
      );
      if (!headers.has('x-forwarded-for') && !headers.has('cf-connecting-ip')) {
        headers.set('cf-connecting-ip', defaultIp);
      }
      if (!headers.has('cookie') && cookies.size > 0) {
        const cookieStr = Array.from(cookies.entries())
          .map(([k, v]) => `${k}=${v}`)
          .join('; ');
        headers.set('cookie', cookieStr);
      }

      const body =
        init?.body !== undefined
          ? init.body
          : input instanceof Request && method !== 'GET' && method !== 'HEAD'
            ? await input.clone().text()
            : undefined;

      const req = new Request(parsed.toString(), {
        method,
        headers,
        body: method === 'GET' || method === 'HEAD' ? undefined : body,
      });

      let res: Response | null = null;
      const p = parsed.pathname;

      if (p === '/api/auth/register' && method === 'POST') {
        res = await registerRoute(req);
      } else if (p === '/api/auth/login' && method === 'POST') {
        res = await loginRoute(req);
      } else if (p === '/api/auth/me' && method === 'GET') {
        res = await meRoute(req);
      } else if (p === '/api/auth/logout' && method === 'POST') {
        res = await logoutRoute(req);
      } else if (p === '/api/auth/delete-account' && method === 'DELETE') {
        res = await deleteAccountRoute(req);
      } else if (p === '/api/activate' && method === 'POST') {
        res = await activateRoute(req);
      } else if (p === '/api/grade' && method === 'POST') {
        res = await gradeRoute(req);
      } else if (p === '/api/sync' && method === 'POST') {
        res = await syncRoute(req);
      } else if (p === '/api/telemetry/friction' && method === 'POST') {
        res = await frictionRoute(req);
      } else if (/^\/api\/auth\/oauth\/([^/]+)$/.test(p) && method === 'GET') {
        const provider = p.split('/').pop() ?? '';
        res = await oauthRoute(req, {
          params: Promise.resolve({ provider }),
        });
      } else if (
        /^\/api\/auth\/oauth\/([^/]+)\/callback$/.test(p) &&
        method === 'GET'
      ) {
        const parts = p.split('/');
        const provider = parts[parts.length - 2] ?? '';
        res = await oauthCallbackRoute(req, {
          params: Promise.resolve({ provider }),
        });
      }

      if (res) {
        applySetCookies(res);
        requestLog.push({ method, pathname: p, status: res.status });
        return res;
      }

      if (options.fallbackFetch) {
        const fb = await options.fallbackFetch(input, init);
        requestLog.push({ method, pathname: p, status: fb.status });
        return fb;
      }

      const notFound = new Response(JSON.stringify({ ok: false, error: 'Not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
      requestLog.push({ method, pathname: p, status: 404 });
      return notFound;
    });

  return {
    setOffline: (next: boolean) => {
      offline = next;
    },
    isOffline: () => offline,
    getCookie: (name: string) => cookies.get(name),
    setCookie: (name: string, value: string) => {
      cookies.set(name, value);
    },
    clearCookies: () => {
      cookies.clear();
    },
    getRequestLog: () => [...requestLog],
    restore: () => {
      spy.mockRestore();
    },
  };
}
