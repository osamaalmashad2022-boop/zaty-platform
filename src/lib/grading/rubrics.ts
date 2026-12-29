import { COURSE_RUBRICS } from '@/content/rubrics';
import type { GradingPolicy, QuestionRubric } from '@/types/curriculum';

export function isStrictDeterministicGradingPolicy(
  policy?: GradingPolicy,
): policy is 'strictSpelling' | 'strictHarakat' {
  return policy === 'strictSpelling' || policy === 'strictHarakat';
}

export function isStrictDeterministicRubric(rubric: QuestionRubric): boolean {
  return isStrictDeterministicGradingPolicy(rubric.gradingPolicy);
}

export const UNGRADED_REFLECTION_IDS: ReadonlySet<string> = new Set([
  'sci-p3t1-u1-smoking-stance',
]);

export function isUngradedReflectionId(questionId: string): boolean {
  return UNGRADED_REFLECTION_IDS.has(questionId.trim());
}

export function getQuestionRubricById(
  questionId: string,
  rubricsOverride?: Record<string, QuestionRubric>,
): QuestionRubric | null {
  const normalized = typeof questionId === 'string' ? questionId.trim() : '';
  if (!normalized || isUngradedReflectionId(normalized)) {
    return null;
  }
  const source = rubricsOverride ?? COURSE_RUBRICS;
  if (!Object.hasOwn(source, normalized)) {
    return null;
  }
  return source[normalized] ?? null;
}

export type RubricResolutionResult =
  | { ok: true; rubric: QuestionRubric }
  | { ok: false; status: 400 | 404; error: string };

export function resolveQuestionRubric(
  questionId: string,
  courseId: string,
  lessonId: string,
  rubricsOverride?: Record<string, QuestionRubric>,
): RubricResolutionResult {
  if (isUngradedReflectionId(questionId)) {
    return {
      ok: false,
      status: 400,
      error: 'هذا السؤال تأملي شخصي غير خاضع للتصحيح الآلي ويُحفظ محليًا فقط.',
    };
  }

  const rubric = getQuestionRubricById(questionId, rubricsOverride);
  if (!rubric || rubric.courseId !== courseId || rubric.lessonId !== lessonId) {
    return {
      ok: false,
      status: 404,
      error: 'لم يتم العثور على معيار التصحيح المطلوب لهذا السؤال.',
    };
  }

  return { ok: true, rubric };
}
