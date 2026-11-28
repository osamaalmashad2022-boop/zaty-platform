import { NextResponse } from 'next/server';
import {
  SYNC_MAX_BODY_BYTES,
  SYNC_MAX_FLASHCARD_STATES,
  SYNC_MAX_FRICTION_EVENTS,
  SYNC_MAX_LEARNING_EVENTS,
  SYNC_MAX_PAYLOAD_JSON_BYTES,
} from '@/lib/sync/limits';

export const AUTH_MAX_BODY_BYTES = 16 * 1024;
export const ACTIVATE_MAX_BODY_BYTES = 8 * 1024;
export const TELEMETRY_MAX_BODY_BYTES = 64 * 1024;
export {
  SYNC_MAX_BODY_BYTES,
  SYNC_MAX_FLASHCARD_STATES,
  SYNC_MAX_FRICTION_EVENTS,
  SYNC_MAX_LEARNING_EVENTS,
  SYNC_MAX_PAYLOAD_JSON_BYTES,
};

export const TELEMETRY_MAX_ITEMS = 50;
export const MAX_ACTIVATION_CODE_LENGTH = 64;

export const MAX_RATE_LIMIT_BUCKETS = 10_000;

export interface RateLimitOptions {
  limit: number;
  windowMs: number;
  now?: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSec: number;
}

const globalForRateLimit = globalThis as typeof globalThis & {
  __slRateLimitBuckets?: Map<string, number[]>;
};

function getRateLimitBuckets(): Map<string, number[]> {
  if (!globalForRateLimit.__slRateLimitBuckets) {
    globalForRateLimit.__slRateLimitBuckets = new Map<string, number[]>();
  }
  return globalForRateLimit.__slRateLimitBuckets;
}

export function resetRateLimiter(): void {
  globalForRateLimit.__slRateLimitBuckets?.clear();
}

export function getClientIp(request: Request): string {
  const cfIp = request.headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp.slice(0, 128);

  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const first = forwardedFor.split(',')[0]?.trim();
    if (first) return first.slice(0, 128);
  }

  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp.slice(0, 128);

  return 'unknown';
}

function evictOverflowBuckets(
  buckets: Map<string, number[]>,
  cutoff: number,
): void {
  if (buckets.size < MAX_RATE_LIMIT_BUCKETS) return;

  // Lazy prune oldest-inserted entries first
  let scanned = 0;
  for (const [key, timestamps] of buckets) {
    scanned += 1;
    const latest = timestamps[timestamps.length - 1] ?? 0;
    if (latest <= cutoff) {
      buckets.delete(key);
    }
    if (buckets.size < MAX_RATE_LIMIT_BUCKETS || scanned >= 256) {
      break;
    }
  }

  while (buckets.size >= MAX_RATE_LIMIT_BUCKETS) {
    const oldestKey = buckets.keys().next().value;
    if (oldestKey === undefined) break;
    buckets.delete(oldestKey);
  }
}

export function checkRateLimit(
  bucketKey: string,
  opts: RateLimitOptions,
): RateLimitResult {
  const now = opts.now ?? Date.now();
  const cutoff = now - opts.windowMs;
  const buckets = getRateLimitBuckets();

  const existing = buckets.get(bucketKey);
  const active = existing ? existing.filter((ts) => ts > cutoff) : [];

  if (active.length >= opts.limit) {
    const oldest = active[0] ?? now;
    const retryAfterMs = Math.max(1000, oldest + opts.windowMs - now);
    const retryAfterSec = Math.ceil(retryAfterMs / 1000);
    buckets.delete(bucketKey);
    buckets.set(bucketKey, active);
    return {
      allowed: false,
      limit: opts.limit,
      remaining: 0,
      retryAfterSec,
    };
  }

  if (!existing) {
    evictOverflowBuckets(buckets, cutoff);
  }

  active.push(now);
  buckets.delete(bucketKey);
  buckets.set(bucketKey, active);

  return {
    allowed: true,
    limit: opts.limit,
    remaining: Math.max(0, opts.limit - active.length),
    retryAfterSec: 0,
  };
}

export function rateLimitResponse(
  retryAfterSec: number,
  limit: number,
  error = 'تم إرسال طلبات كثيرة خلال وقت قصير. يرجى المحاولة بعد قليل.',
): NextResponse {
  return NextResponse.json(
    { ok: false, error },
    {
      status: 429,
      headers: {
        'Retry-After': String(Math.max(1, Math.trunc(retryAfterSec))),
        'X-RateLimit-Limit': String(limit),
        'X-RateLimit-Remaining': '0',
      },
    },
  );
}

export interface ReadJsonBoundedOptions {
  allowEmpty?: boolean;
  includeNullUser?: boolean;
  invalidJsonError?: string;
  tooLargeError?: string;
}

export type ReadJsonBoundedResult =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; response: NextResponse };

function makeBoundedErrorResponse(
  status: number,
  error: string,
  includeNullUser?: boolean,
): NextResponse {
  const payload = includeNullUser
    ? { ok: false, user: null, error }
    : { ok: false, error };
  return NextResponse.json(payload, { status });
}

export async function readJsonObjectBounded(
  request: Request,
  maxBytes: number,
  opts?: ReadJsonBoundedOptions,
): Promise<ReadJsonBoundedResult> {
  const invalidJsonError =
    opts?.invalidJsonError ?? 'صيغة البيانات المرسلة غير صالحة.';
  const tooLargeError =
    opts?.tooLargeError ?? 'حجم البيانات المرسلة يتجاوز الحد المسموح.';

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader.trim());
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      return {
        ok: false,
        response: makeBoundedErrorResponse(
          413,
          tooLargeError,
          opts?.includeNullUser,
        ),
      };
    }
  }

  let rawText = '';
  try {
    if (request.body) {
      const reader = request.body.getReader();
      const chunks: Uint8Array[] = [];
      let totalBytes = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value || value.byteLength === 0) continue;

        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel().catch(() => {});
          return {
            ok: false,
            response: makeBoundedErrorResponse(
              413,
              tooLargeError,
              opts?.includeNullUser,
            ),
          };
        }
        chunks.push(value);
      }

      if (totalBytes > 0) {
        const merged = new Uint8Array(totalBytes);
        let offset = 0;
        for (const chunk of chunks) {
          merged.set(chunk, offset);
          offset += chunk.byteLength;
        }
        rawText = new TextDecoder().decode(merged);
      }
    } else {
      rawText = await request.text();
      const actualBytes = new TextEncoder().encode(rawText).byteLength;
      if (actualBytes > maxBytes) {
        return {
          ok: false,
          response: makeBoundedErrorResponse(
            413,
            tooLargeError,
            opts?.includeNullUser,
          ),
        };
      }
    }
  } catch {
    return {
      ok: false,
      response: makeBoundedErrorResponse(
        400,
        invalidJsonError,
        opts?.includeNullUser,
      ),
    };
  }

  if (rawText.trim().length === 0) {
    if (opts?.allowEmpty) {
      return { ok: true, data: {} };
    }
    return {
      ok: false,
      response: makeBoundedErrorResponse(
        400,
        invalidJsonError,
        opts?.includeNullUser,
      ),
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      response: makeBoundedErrorResponse(
        400,
        invalidJsonError,
        opts?.includeNullUser,
      ),
    };
  }

  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      ok: false,
      response: makeBoundedErrorResponse(
        400,
        invalidJsonError,
        opts?.includeNullUser,
      ),
    };
  }

  return { ok: true, data: parsed as Record<string, unknown> };
}
