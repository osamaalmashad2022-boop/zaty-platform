import type { Client } from '@libsql/client';
import { getDbClient } from '@/db/client';
import { ensureSchema } from '@/db/schema';
import { getClientIp } from '@/lib/api/security';
import { getCairoDate } from '@/lib/storage/progress';

export const GRADE_LIMIT_PER_MIN = 10;
export const GRADE_LIMIT_PER_DAY = 40;
export const GRADE_RATE_LIMIT_PRUNE_AGE_MS = 48 * 60 * 60 * 1000;

export class RateLimitUnavailableError extends Error {
  constructor(message = 'Rate limit storage is unavailable.') {
    super(message);
    this.name = 'RateLimitUnavailableError';
  }
}

export interface GradeRateLimitResult {
  allowed: boolean;
  retryAfterSec: number;
  limitReason?: 'minute' | 'day';
  remainingMin: number;
  remainingDay: number;
}

export interface CheckGradeRateLimitOptions {
  clientOverride?: Client;
  nowMs?: number;
  ipOverride?: string;
}

async function hashIpKey(rawIp: string): Promise<string> {
  const input = new TextEncoder().encode(rawIp || 'unknown');
  const digest = await globalThis.crypto.subtle.digest('SHA-256', input);
  const bytes = new Uint8Array(digest);
  let hex = '';
  for (let i = 0; i < 8; i += 1) {
    hex += bytes[i].toString(16).padStart(2, '0');
  }
  return `ip_${hex}`;
}

function isSqliteBusyError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = (err as { code?: unknown }).code;
  if (code === 'SQLITE_BUSY') return true;
  const msg = (err as { message?: unknown }).message;
  return typeof msg === 'string' && /SQLITE_BUSY|database is locked/i.test(msg);
}

function secondsUntilNextCairoMidnight(nowMs: number): number {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Cairo',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    const parts = formatter.formatToParts(new Date(nowMs));
    const rawHour = Number.parseInt(
      parts.find((p) => p.type === 'hour')?.value ?? '0',
      10,
    );
    const hour = rawHour === 24 ? 0 : rawHour;
    const minute = Number.parseInt(
      parts.find((p) => p.type === 'minute')?.value ?? '0',
      10,
    );
    const second = Number.parseInt(
      parts.find((p) => p.type === 'second')?.value ?? '0',
      10,
    );
    const elapsed = hour * 3600 + minute * 60 + second;
    return Math.max(60, 86400 - elapsed);
  } catch {
    return 3600;
  }
}

export async function checkGradeRateLimit(
  request: Request,
  options?: CheckGradeRateLimitOptions,
): Promise<GradeRateLimitResult> {
  const nowMs = options?.nowMs ?? Date.now();
  // getClientIp enforces Cloudflare-Workers / explicit trusted-proxy guarantees
  // so spoofed forwarded headers cannot rotate rate-limit buckets.
  const rawIp = options?.ipOverride ?? getClientIp(request);
  const ipKey = await hashIpKey(rawIp);

  const minuteBucket = Math.floor(nowMs / 60_000);
  const minWindowKey = `min:${minuteBucket}`;
  const dayWindowKey = `day:${getCairoDate(nowMs)}`;

  let client: Client;
  try {
    client = await ensureSchema(options?.clientOverride ?? getDbClient());
  } catch (err) {
    throw new RateLimitUnavailableError(
      err instanceof Error ? err.message : 'Failed to initialize rate-limit schema.',
    );
  }

  const maxAttempts = 5;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    let tx: Awaited<ReturnType<Client['transaction']>> | null = null;
    try {
      tx = await client.transaction('write');
      const res = await tx.execute({
        sql: `SELECT window_key, request_count
              FROM grade_rate_limits
              WHERE ip_key = ? AND window_key IN (?, ?)`,
        args: [ipKey, minWindowKey, dayWindowKey],
      });

      let minCount = 0;
      let dayCount = 0;
      for (const row of res.rows) {
        const wKey = String(row.window_key ?? '');
        const count = Number(row.request_count ?? 0);
        if (wKey === minWindowKey) minCount = count;
        if (wKey === dayWindowKey) dayCount = count;
      }

      if (minCount >= GRADE_LIMIT_PER_MIN || dayCount >= GRADE_LIMIT_PER_DAY) {
        await tx.rollback();
        const isDayExhausted = dayCount >= GRADE_LIMIT_PER_DAY;
        const retryAfterMinSec = Math.max(
          1,
          60 - Math.floor((nowMs % 60_000) / 1000),
        );
        const retryAfterSec = isDayExhausted
          ? secondsUntilNextCairoMidnight(nowMs)
          : retryAfterMinSec;

        return {
          allowed: false,
          retryAfterSec,
          limitReason: isDayExhausted ? 'day' : 'minute',
          remainingMin: Math.max(0, GRADE_LIMIT_PER_MIN - minCount),
          remainingDay: Math.max(0, GRADE_LIMIT_PER_DAY - dayCount),
        };
      }

      const upsertSql = `INSERT INTO grade_rate_limits (ip_key, window_key, request_count, updated_at)
        VALUES (?, ?, 1, ?)
        ON CONFLICT(ip_key, window_key) DO UPDATE SET
          request_count = grade_rate_limits.request_count + 1,
          updated_at = excluded.updated_at`;

      await tx.execute({
        sql: upsertSql,
        args: [ipKey, minWindowKey, nowMs],
      });
      await tx.execute({
        sql: upsertSql,
        args: [ipKey, dayWindowKey, nowMs],
      });
      await tx.commit();

      if (minuteBucket % 20 === 0) {
        void client
          .execute({
            sql: `DELETE FROM grade_rate_limits WHERE updated_at < ?`,
            args: [nowMs - GRADE_RATE_LIMIT_PRUNE_AGE_MS],
          })
          .catch(() => undefined);
      }

      return {
        allowed: true,
        retryAfterSec: 0,
        remainingMin: Math.max(0, GRADE_LIMIT_PER_MIN - (minCount + 1)),
        remainingDay: Math.max(0, GRADE_LIMIT_PER_DAY - (dayCount + 1)),
      };
    } catch (err) {
      if (tx) {
        try {
          await tx.rollback();
        } catch {
          // Ignore rollback errors
        }
      }
      if (isSqliteBusyError(err) && attempt < maxAttempts) {
        const jitterMs = Math.floor(Math.random() * 20);
        await new Promise((resolve) =>
          setTimeout(resolve, 15 * attempt + jitterMs),
        );
        continue;
      }
      throw new RateLimitUnavailableError(
        err instanceof Error ? err.message : 'Rate limit transaction failed.',
      );
    }
  }

  throw new RateLimitUnavailableError('Rate limit transaction retries exhausted.');
}
