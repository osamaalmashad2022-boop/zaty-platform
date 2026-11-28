import { NextResponse } from 'next/server';
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
} from '@/lib/api/security';
import {
  clearSessionCookie,
  extractSessionTokenFromRequest,
  getAuthenticatedUserFromRequest,
} from '@/lib/auth/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`rl:${ip}:auth-me`, {
    limit: 60,
    windowMs: 60_000,
  });
  if (!rl.allowed) {
    return rateLimitResponse(rl.retryAfterSec, rl.limit);
  }

  const auth = await getAuthenticatedUserFromRequest(request);
  if (!auth) {
    const response = NextResponse.json(
      { ok: true, authenticated: false, user: null },
      { status: 200 },
    );
    if (extractSessionTokenFromRequest(request)) {
      clearSessionCookie(response);
    }
    return response;
  }

  return NextResponse.json(
    { ok: true, authenticated: true, user: auth.user },
    { status: 200 },
  );
}
