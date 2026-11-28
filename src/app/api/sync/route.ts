import { NextResponse } from 'next/server';
import {
  SYNC_MAX_BODY_BYTES,
  SYNC_MAX_FLASHCARD_STATES,
  SYNC_MAX_FRICTION_EVENTS,
  SYNC_MAX_LEARNING_EVENTS,
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
  readJsonObjectBounded,
} from '@/lib/api/security';
import { getAuthenticatedUserFromRequest } from '@/lib/auth/server';
import { syncUserProgress, type SyncRequestPayload } from '@/lib/sync/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const ipRl = checkRateLimit(`rl:${ip}:sync-ip`, {
    limit: 60,
    windowMs: 60_000,
  });
  if (!ipRl.allowed) {
    return rateLimitResponse(ipRl.retryAfterSec, ipRl.limit);
  }

  const auth = await getAuthenticatedUserFromRequest(request);
  if (!auth) {
    return NextResponse.json(
      { ok: false, user: null, error: 'يجب تسجيل الدخول أولًا للمزامنة السحابية.' },
      { status: 401 },
    );
  }

  const userRl = checkRateLimit(`rl:user:${auth.user.id}:sync`, {
    limit: 30,
    windowMs: 60_000,
  });
  if (!userRl.allowed) {
    return rateLimitResponse(userRl.retryAfterSec, userRl.limit);
  }

  const parsed = await readJsonObjectBounded(request, SYNC_MAX_BODY_BYTES, {
    allowEmpty: true,
    includeNullUser: true,
    invalidJsonError: 'بيانات المزامنة المرسلة غير صالحة.',
  });
  if (!parsed.ok) {
    return parsed.response;
  }
  const body = parsed.data;

  if (
    body.learningEvents !== undefined &&
    (!Array.isArray(body.learningEvents) ||
      body.learningEvents.length > SYNC_MAX_LEARNING_EVENTS)
  ) {
    return NextResponse.json(
      { ok: false, user: null, error: 'قائمة أحداث التعلم غير صالحة أو تتجاوز الحد المسموح.' },
      { status: 400 },
    );
  }

  if (
    body.frictionEvents !== undefined &&
    (!Array.isArray(body.frictionEvents) ||
      body.frictionEvents.length > SYNC_MAX_FRICTION_EVENTS)
  ) {
    return NextResponse.json(
      { ok: false, user: null, error: 'قائمة أحداث التعثر غير صالحة أو تتجاوز الحد المسموح.' },
      { status: 400 },
    );
  }

  if (
    body.flashcardStates !== undefined &&
    (!Array.isArray(body.flashcardStates) ||
      body.flashcardStates.length > SYNC_MAX_FLASHCARD_STATES)
  ) {
    return NextResponse.json(
      { ok: false, user: null, error: 'قائمة البطاقات التعليمية غير صالحة أو تتجاوز الحد المسموح.' },
      { status: 400 },
    );
  }

  if (
    body.skipSnapshot !== undefined &&
    typeof body.skipSnapshot !== 'boolean'
  ) {
    return NextResponse.json(
      { ok: false, user: null, error: 'خيار المزامنة الجزئية غير صالح.' },
      { status: 400 },
    );
  }

  try {
    const result = await syncUserProgress(
      auth.user.id,
      body as SyncRequestPayload,
    );
    return NextResponse.json(result, { status: result.ok ? 200 : result.status });
  } catch {
    return NextResponse.json(
      { ok: false, user: null, error: 'تعذّر إتمام المزامنة السحابية حاليًا.' },
      { status: 500 },
    );
  }
}
