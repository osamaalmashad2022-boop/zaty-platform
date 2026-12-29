import { NextResponse } from 'next/server';
import { readJsonObjectBounded } from '@/lib/api/security';
import {
  GRADE_MAX_ANSWER_LENGTH,
  GRADE_MAX_BODY_BYTES,
  RateLimitUnavailableError,
  checkGradeRateLimit,
  evaluateStrictRubricLocally,
  gradeWithProviders,
  resolveQuestionRubric,
} from '@/lib/grading';
import { isSafeBlockId, isSafeCurriculumId } from '@/lib/storage/progress';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    // 1. Body size & JSON object validation (413 / 400)
    const parsed = await readJsonObjectBounded(request, GRADE_MAX_BODY_BYTES, {
      invalidJsonError: 'صيغة بيانات التصحيح المرسلة غير صالحة.',
      tooLargeError: 'حجم الإجابة المرسلة يتجاوز الحد المسموح.',
    });
    if (!parsed.ok) {
      return parsed.response;
    }
    const body = parsed.data;

    // 2. Field validation (400)
    const rawCourseId = typeof body.courseId === 'string' ? body.courseId.trim() : '';
    const rawLessonId = typeof body.lessonId === 'string' ? body.lessonId.trim() : '';
    const rawQuestionId =
      typeof body.questionId === 'string' ? body.questionId.trim() : '';
    const rawAnswer = typeof body.answer === 'string' ? body.answer.trim() : '';

    if (
      !isSafeCurriculumId(rawCourseId) ||
      !isSafeCurriculumId(rawLessonId) ||
      !isSafeBlockId(rawQuestionId) ||
      rawAnswer.length === 0 ||
      rawAnswer.length > GRADE_MAX_ANSWER_LENGTH
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: 'بيانات السؤال أو الإجابة غير مكتملة أو غير صالحة.',
        },
        { status: 400 },
      );
    }

    // 3. Server-side rubric lookup (400 for ungraded reflections, 404 if unknown/mismatched)
    const rubricResult = resolveQuestionRubric(
      rawQuestionId,
      rawCourseId,
      rawLessonId,
    );
    if (!rubricResult.ok) {
      return NextResponse.json(
        { ok: false, error: rubricResult.error },
        { status: rubricResult.status },
      );
    }

    // 3b. Deterministic strict Arabic spelling/harakat grading (no AI provider or quota consumed)
    const strictLocalResult = evaluateStrictRubricLocally(
      rubricResult.rubric,
      rawAnswer,
    );
    if (strictLocalResult) {
      return NextResponse.json(strictLocalResult, { status: 200 });
    }

    // 4. Distributed Turso/SQLite dual-window rate limiting
    let rateLimit;
    try {
      rateLimit = await checkGradeRateLimit(request);
    } catch (err) {
      if (err instanceof RateLimitUnavailableError) {
        return NextResponse.json(
          {
            ok: false,
            fallbackRequired: true,
            reason: 'rate_limit_unavailable',
            error:
              'تعذّر التحقق من الخدمة حاليًا؛ تم تفعيل التقييم المحلي الفوري.',
          },
          { status: 503 },
        );
      }
      throw err;
    }

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          fallbackRequired: true,
          reason: 'rate_limited',
          retryAfterSec: rateLimit.retryAfterSec,
          error:
            'تم تجاوز الحد المؤقت للتصحيح الذكي، يمكنك المقارنة بالتقييم المحلي فورًا.',
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(Math.max(1, Math.trunc(rateLimit.retryAfterSec))),
          },
        },
      );
    }

    // 5. Free multi-provider grading chain
    const graded = await gradeWithProviders(rubricResult.rubric, rawAnswer);
    if (!graded.ok) {
      return NextResponse.json(
        {
          ok: false,
          fallbackRequired: true,
          reason: 'providers_unavailable',
          error:
            'تعذّر الاتصال بالمصحح الذكي حاليًا؛ تم تفعيل التقييم المحلي الفوري.',
        },
        { status: 503 },
      );
    }

    return NextResponse.json(graded.result, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        fallbackRequired: true,
        reason: 'providers_unavailable',
        error: 'تعذّر الاتصال بالمصحح الذكي حاليًا؛ تم تفعيل التقييم المحلي الفوري.',
      },
      { status: 503 },
    );
  }
}
