import { NextResponse } from 'next/server';
import {
  AUTH_MAX_BODY_BYTES,
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
  readJsonObjectBounded,
} from '@/lib/api/security';
import { registerUser, setSessionCookie } from '@/lib/auth/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`rl:${ip}:auth-register`, {
    limit: 10,
    windowMs: 60_000,
  });
  if (!rl.allowed) {
    return rateLimitResponse(rl.retryAfterSec, rl.limit);
  }

  const parsed = await readJsonObjectBounded(request, AUTH_MAX_BODY_BYTES, {
    includeNullUser: true,
  });
  if (!parsed.ok) {
    return parsed.response;
  }
  const body = parsed.data;

  const result = await registerUser({
    email: body.email,
    password: body.password,
    name: body.name,
    guardianConsent: body.guardianConsent,
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, user: null, error: result.error },
      { status: result.status },
    );
  }

  const response = NextResponse.json(
    { ok: true, user: result.user },
    { status: 201 },
  );
  setSessionCookie(response, result.token);
  return response;
}
