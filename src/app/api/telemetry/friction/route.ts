import { NextResponse } from 'next/server';
import {
  TELEMETRY_MAX_BODY_BYTES,
  TELEMETRY_MAX_ITEMS,
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
  readJsonObjectBounded,
} from '@/lib/api/security';
import {
  recordAnonymousFrictionBatch,
  type AnonymousFrictionPayloadItem,
} from '@/lib/sync/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rl = checkRateLimit(`rl:${ip}:telemetry-friction`, {
      limit: 60,
      windowMs: 60_000,
    });
    if (!rl.allowed) {
      return rateLimitResponse(rl.retryAfterSec, rl.limit);
    }

    const parsed = await readJsonObjectBounded(request, TELEMETRY_MAX_BODY_BYTES, {
      invalidJsonError: 'صيغة بيانات القياس غير صالحة.',
    });
    if (!parsed.ok) {
      return parsed.response;
    }
    const body = parsed.data;

    let items: AnonymousFrictionPayloadItem[];
    if (body.items !== undefined) {
      if (
        !Array.isArray(body.items) ||
        body.items.length === 0 ||
        body.items.length > TELEMETRY_MAX_ITEMS
      ) {
        return NextResponse.json(
          { ok: false, error: 'بيانات القياس المرسلة غير صالحة أو تتجاوز الحد المسموح.' },
          { status: 400 },
        );
      }
      items = body.items as AnonymousFrictionPayloadItem[];
    } else {
      items = [body as unknown as AnonymousFrictionPayloadItem];
    }

    const result = await recordAnonymousFrictionBatch(items);
    return NextResponse.json(
      { ok: result.ok, recorded: result.recorded, error: result.error },
      { status: result.status },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'حدث خطأ غير متوقع أثناء تسجيل بيانات القياس.' },
      { status: 500 },
    );
  }
}
