import { NextResponse } from 'next/server';
import {
  ACTIVATE_MAX_BODY_BYTES,
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
  readJsonObjectBounded,
} from '@/lib/api/security';
import { getAuthenticatedUserFromRequest } from '@/lib/auth/server';
import { redeemUserActivationCode } from '@/lib/sync/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const ipRl = checkRateLimit(`rl:${ip}:activate-ip`, {
    limit: 15,
    windowMs: 60_000,
  });
  if (!ipRl.allowed) {
    return rateLimitResponse(ipRl.retryAfterSec, ipRl.limit);
  }

  const auth = await getAuthenticatedUserFromRequest(request);
  if (!auth) {
    return NextResponse.json(
      { ok: false, user: null, error: 'يجب تسجيل الدخول أولًا لتفعيل الكود.' },
      { status: 401 },
    );
  }

  const userRl = checkRateLimit(`rl:user:${auth.user.id}:activate`, {
    limit: 10,
    windowMs: 60_000,
  });
  if (!userRl.allowed) {
    return rateLimitResponse(userRl.retryAfterSec, userRl.limit);
  }

  const parsed = await readJsonObjectBounded(request, ACTIVATE_MAX_BODY_BYTES, {
    includeNullUser: true,
  });
  if (!parsed.ok) {
    return parsed.response;
  }
  const body = parsed.data;

  const result = await redeemUserActivationCode(auth.user.id, body.code);
  return NextResponse.json(
    {
      ok: result.ok,
      user: result.user,
      tier: result.tier,
      plan: result.plan,
      alreadyActive: result.alreadyActive,
      message: result.message,
      error: result.error,
    },
    { status: result.status },
  );
}
