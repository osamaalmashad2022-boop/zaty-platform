import type { GradingPolicy } from '@/types/curriculum';

export const GRADE_MAX_BODY_BYTES = 8 * 1024;
export const GRADE_MAX_ANSWER_LENGTH = 2500;

export function isStrictDeterministicGradingPolicy(
  policy?: GradingPolicy,
): policy is 'strictSpelling' | 'strictHarakat' {
  return policy === 'strictSpelling' || policy === 'strictHarakat';
}

export type GradeStatus = 'correct' | 'partial' | 'incorrect';

export type GradeProviderName =
  | 'gemini'
  | 'groq'
  | 'mistral'
  | 'cloudflare-ai'
  | 'openrouter'
  | 'local-offline';

export interface GradeRequest {
  courseId: string;
  lessonId: string;
  questionId: string;
  answer: string;
}

export interface GradeResponse {
  ok: true;
  status: GradeStatus;
  score: 1 | 0.5 | 0;
  feedback: string;
  matchedConcepts: string[];
  missingConcepts: string[];
  provider: GradeProviderName;
  modelAnswer?: string;
}

export interface GradeErrorResponse {
  ok: false;
  error: string;
  fallbackRequired?: boolean;
  reason?: 'rate_limited' | 'rate_limit_unavailable' | 'providers_unavailable';
  retryAfterSec?: number;
}
