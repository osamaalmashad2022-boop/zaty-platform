import { NextResponse } from 'next/server';
import { isCloudflareWorkersRuntime } from '@/db/client';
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

const IP_HEADER_MAX_LEN = 128;

function isValidIpv4(candidate: string): boolean {
  const parts = candidate.split('.');
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    if (!/^\d{1,3}$/.test(part)) return false;
    const num = Number(part);
    return num >= 0 && num <= 255;
  });
}

function isValidIpv6(candidate: string): boolean {
  if (!candidate.includes(':') || candidate.length < 2 || candidate.length > 45) {
    return false;
  }
  if (/[^0-9a-fA-F:.]/.test(candidate) || candidate.includes(':::')) {
    return false;
  }
  const doubleColons = candidate.match(/::/g);
  if (doubleColons && doubleColons.length > 1) {
    return false;
  }
  const hasDoubleColon = Boolean(doubleColons);
  let hexSource = candidate;
  let maxHexGroups = 8;

  if (candidate.includes('.')) {
    const lastColon = candidate.lastIndexOf(':');
    const ipv4Tail = candidate.slice(lastColon + 1);
    if (!isValidIpv4(ipv4Tail)) return false;
    hexSource = candidate.slice(0, lastColon);
    maxHexGroups = 6;
  }

  const groups = hexSource.split(':').filter((g) => g.length > 0);
  if (groups.some((g) => !/^[0-9a-fA-F]{1,4}$/.test(g))) {
    return false;
  }
  return hasDoubleColon ? groups.length < maxHexGroups : groups.length === maxHexGroups;
}

/**
 * Normalizes and validates a single candidate IP address token.
 * Rejects control chars, arbitrary strings, or oversized headers so attackers
 * cannot bypass rate limits or bloat limiter storage with synthetic tokens.
 */
export function normalizeClientIp(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  let token = raw.trim();
  if (!token || token.length > IP_HEADER_MAX_LEN) return null;

  // Handle bracketed IPv6 e.g. "[2001:db8::1]:443"
  if (token.startsWith('[')) {
    const closeIdx = token.indexOf(']');
    if (closeIdx <= 1) return null;
    token = token.slice(1, closeIdx);
  } else {
    // Handle IPv4:port without breaking plain IPv6
    const firstColon = token.indexOf(':');
    const lastColon = token.lastIndexOf(':');
    if (firstColon > 0 && firstColon === lastColon) {
      const host = token.slice(0, firstColon);
      const port = token.slice(firstColon + 1);
      if (/^\d{1,5}$/.test(port) && isValidIpv4(host)) {
        token = host;
      }
    }
  }

  if (isValidIpv4(token) || isValidIpv6(token)) {
    return token.toLowerCase();
  }
  return null;
}

function extractForwardedForIp(headerValue: string | null): string | null {
  if (!headerValue) return null;
  const hops = headerValue
    .split(',')
    .map((part) => normalizeClientIp(part))
    .filter((ip): ip is string => ip !== null);
  // Reverse proxies append the peer IP on the right; taking the right-most valid
  // hop prevents a client from spoofing the left-most entry of X-Forwarded-For.
  return hops.length > 0 ? hops[hops.length - 1] : null;
}

/**
 * Resolves the caller IP using only runtime-verified or explicitly trusted
 * sources:
 * - Cloudflare Workers / Pages: trusts only edge-injected `cf-connecting-ip`.
 * - Node / Next.js: prefers platform-attached `request.ip`, and only reads proxy
 *   headers when explicitly opted in via `TRUST_CLOUDFLARE_HEADERS=1` or
 *   `TRUST_PROXY_HEADERS=1` (with synthetic fixture headers also allowed inside
 *   Vitest runs when `NODE_ENV === 'test' && VITEST === 'true'`).
 */
export function getClientIp(request: Request): string {
  if (isCloudflareWorkersRuntime() || process.env.CF_PAGES === '1') {
    return normalizeClientIp(request.headers.get('cf-connecting-ip')) ?? 'unknown';
  }

  const platformIp = normalizeClientIp(
    (request as Request & { ip?: unknown }).ip,
  );
  if (platformIp) return platformIp;

  const isVitestEnv =
    process.env.NODE_ENV === 'test' && process.env.VITEST === 'true';

  if (process.env.TRUST_CLOUDFLARE_HEADERS?.trim() === '1' || isVitestEnv) {
    const cfIp = normalizeClientIp(request.headers.get('cf-connecting-ip'));
    if (cfIp) return cfIp;
  }

  if (process.env.TRUST_PROXY_HEADERS?.trim() === '1' || isVitestEnv) {
    const realIp = normalizeClientIp(request.headers.get('x-real-ip'));
    if (realIp) return realIp;

    const forwardedIp = extractForwardedForIp(
      request.headers.get('x-forwarded-for'),
    );
    if (forwardedIp) return forwardedIp;
  }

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
