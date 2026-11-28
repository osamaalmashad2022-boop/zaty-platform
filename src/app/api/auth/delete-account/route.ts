import { NextResponse } from 'next/server';
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
} from '@/lib/api/security';
import {
  clearSessionCookie,
  deleteAccountAndUserData,
  getAuthenticatedUserFromRequest,
} from '@/lib/auth/server';

export const dynamic = 'force-dynamic';

export async function DELETE(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`rl:${ip}:auth-delete`, {
    limit: 10,
    windowMs: 60_000,
  });
  if (!rl.allowed) {
    return rateLimitResponse(rl.retryAfterSec, rl.limit);
  }

  const auth = await getAuthenticatedUserFromRequest(request);
  if (!auth) {
    return NextResponse.json(
      { ok: false, error: 'يجب تسجيل الدخول أولًا لحذف الحساب.' },
      { status: 401 },
    );
  }

  await deleteAccountAndUserData(auth.user.id);

  const response = NextResponse.json(
    {
      ok: true,
      message: 'تم حذف حسابك وجميع بياناتك الشخصية وسجل التعلم نهائيًا.',
    },
    { status: 200 },
  );
  clearSessionCookie(response);
  return response;
}
