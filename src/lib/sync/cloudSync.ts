import { DEFAULT_COURSE_ID } from '@/content/catalog';
import { getDb, isIndexedDbAvailable, type IctDatabase } from '@/lib/storage/db';
import {
  canonicalCourseId,
  clearAllProgress,
  deriveLearnerStats,
  getAllFrictionEvents,
  getAllLearningEvents,
  getCairoDate,
  getLearnerStats,
  inferCourseIdFromIds,
  resolveCourseIdForLesson,
} from '@/lib/storage/progress';
import type {
  BlockType,
  FlashcardReviewedPayload,
  FrictionEvent,
  LearnerStats,
  LearningEvent,
} from '@/types/curriculum';

export type UserTier = 'free' | 'premium';

export interface CloudUser {
  id: string;
  email: string;
  name: string;
  tier: UserTier;
  guardianConsentAt: number;
  createdAt: number;
}

export interface AuthResult {
  ok: boolean;
  user: CloudUser | null;
  error?: string;
}

export interface SyncResult {
  ok: boolean;
  user: CloudUser | null;
  syncedAt?: number;
  stats?: LearnerStats;
  importedEvents?: number;
  importedFriction?: number;
  serverEventCount?: number;
  error?: string;
}

export interface ActivateResult {
  ok: boolean;
  user: CloudUser | null;
  tier?: UserTier;
  alreadyActive?: boolean;
  message?: string;
  error?: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  name?: string;
  guardianConsent: boolean;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AnonymousFrictionInput {
  courseId?: string;
  lessonId: string;
  blockId: string;
  blockType: BlockType | 'quiz';
  isCorrect?: boolean;
  attempts?: number;
  wrongCount?: number;
}

export interface OAuthResult {
  ok: boolean;
  configured: boolean;
  provider: 'google' | 'facebook';
  authUrl?: string;
  message: string;
}

interface SyncApiResponse {
  ok?: boolean;
  user?: CloudUser | null;
  syncedAt?: number;
  learningEvents?: LearningEvent[];
  frictionEvents?: Array<
    FrictionEvent & {
      attemptsBeforePass?: number;
      wrongCount?: number;
    }
  >;
  flashcardStates?: Array<{
    cardId: string;
    courseId?: string;
    box: number;
    status: 'known' | 'review_again';
    reviewCount: number;
    stationId?: string;
    updatedAt: number;
  }>;
  error?: string;
}

const NETWORK_ERROR_AR =
  'تعذّر الاتصال بالخادم حاليًا. تحقق من اتصال الإنترنت وحاول مرة أخرى.';
const STORAGE_READ_ERROR_AR =
  'تعذّر قراءة بيانات التقدم المحلية حاليًا. حاول مرة أخرى.';

const DEFAULT_FETCH_TIMEOUT_MS = 15_000;
const DEFAULT_MAX_RETRIES = 2;
const DEFAULT_RETRY_BASE_DELAY_MS = 200;
const MAX_RETRY_AFTER_MS = 5_000;

export interface FetchRetryOptions {
  timeoutMs?: number;
  maxRetries?: number;
  baseDelayMs?: number;
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || (status >= 500 && status <= 599);
}

function parseRetryAfterMs(headerValue: string | null): number | null {
  if (!headerValue) return null;
  const trimmed = headerValue.trim();
  if (!/^\d+(?:\.\d+)?$/.test(trimmed)) return null;
  const seconds = Number.parseFloat(trimmed);
  if (!Number.isFinite(seconds) || seconds < 0) return null;
  return Math.min(Math.round(seconds * 1000), MAX_RETRY_AFTER_MS);
}

function sleep(ms: number): Promise<void> {
  if (ms <= 0) return Promise.resolve();
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isBrowserOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}

async function fetchWithAbortTimeout(
  input: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  if (typeof AbortController === 'undefined') {
    return fetch(input, init);
  }
  const controller = new AbortController();
  const externalSignal = init.signal;
  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }
  const timer = setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}

export async function fetchWithTimeoutAndRetry(
  input: string,
  init: RequestInit = {},
  options: FetchRetryOptions = {},
): Promise<Response> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_FETCH_TIMEOUT_MS;
  const maxRetries = Math.max(0, options.maxRetries ?? DEFAULT_MAX_RETRIES);
  const baseDelayMs = options.baseDelayMs ?? DEFAULT_RETRY_BASE_DELAY_MS;

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      const response = await fetchWithAbortTimeout(input, init, timeoutMs);
      if (
        !isRetryableStatus(response.status) ||
        attempt >= maxRetries ||
        isBrowserOffline()
      ) {
        return response;
      }

      const retryAfterHeader =
        typeof response.headers?.get === 'function'
          ? response.headers.get('Retry-After')
          : null;
      const retryAfterMs = parseRetryAfterMs(retryAfterHeader);
      const delayMs =
        retryAfterMs !== null ? retryAfterMs : baseDelayMs * Math.pow(2, attempt);
      void response.body?.cancel?.().catch(() => undefined);
      await sleep(delayMs);
    } catch (error) {
      const isInvalidUrlError =
        error instanceof TypeError &&
        /parse URL|Invalid URL/i.test(error.message);
      if (
        isInvalidUrlError ||
        init.signal?.aborted ||
        attempt >= maxRetries ||
        isBrowserOffline()
      ) {
        throw error;
      }
      await sleep(baseDelayMs * Math.pow(2, attempt));
    }
  }

  throw new Error('Retry attempts exhausted');
}

async function safeParseJson<T>(response: Response): Promise<T | null> {
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchCurrentUser(): Promise<CloudUser | null> {
  try {
    const response = await fetchWithTimeoutAndRetry(
      '/api/auth/me',
      {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store',
      },
      { maxRetries: DEFAULT_MAX_RETRIES },
    );
    if (!response.ok) {
      return null;
    }
    const data = await safeParseJson<{ ok?: boolean; user?: CloudUser | null }>(
      response,
    );
    return data?.user ?? null;
  } catch {
    return null;
  }
}

export async function registerWithEmail(
  input: RegisterInput,
): Promise<AuthResult> {
  try {
    const response = await fetchWithTimeoutAndRetry(
      '/api/auth/register',
      {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      },
      { maxRetries: 0 },
    );
    const data = await safeParseJson<{
      ok?: boolean;
      user?: CloudUser | null;
      error?: string;
    }>(response);

    if (!response.ok || !data?.ok || !data.user) {
      return {
        ok: false,
        user: null,
        error: data?.error ?? 'تعذّر إنشاء الحساب حاليًا.',
      };
    }

    return { ok: true, user: data.user };
  } catch {
    return { ok: false, user: null, error: NETWORK_ERROR_AR };
  }
}

export async function loginWithEmail(input: LoginInput): Promise<AuthResult> {
  try {
    const response = await fetchWithTimeoutAndRetry(
      '/api/auth/login',
      {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      },
      { maxRetries: 0 },
    );
    const data = await safeParseJson<{
      ok?: boolean;
      user?: CloudUser | null;
      error?: string;
    }>(response);

    if (!response.ok || !data?.ok || !data.user) {
      return {
        ok: false,
        user: null,
        error: data?.error ?? 'تعذّر تسجيل الدخول حاليًا.',
      };
    }

    return { ok: true, user: data.user };
  } catch {
    return { ok: false, user: null, error: NETWORK_ERROR_AR };
  }
}

export async function logoutUser(): Promise<{ ok: boolean; error?: string }> {
  try {
    const response = await fetchWithTimeoutAndRetry(
      '/api/auth/logout',
      {
        method: 'POST',
        credentials: 'include',
      },
      { maxRetries: 0 },
    );
    if (!response.ok) {
      const data = await safeParseJson<{ ok?: boolean; error?: string }>(
        response,
      );
      return {
        ok: false,
        error: data?.error ?? 'تعذّر تسجيل الخروج حاليًا.',
      };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: NETWORK_ERROR_AR };
  }
}

export async function deleteUserAccount(options?: {
  clearLocal?: boolean;
  dbOverride?: IctDatabase;
}): Promise<{ ok: boolean; message?: string; error?: string }> {
  try {
    const response = await fetchWithTimeoutAndRetry(
      '/api/auth/delete-account',
      {
        method: 'DELETE',
        credentials: 'include',
      },
      { maxRetries: 0 },
    );
    const data = await safeParseJson<{
      ok?: boolean;
      message?: string;
      error?: string;
    }>(response);

    if (!response.ok || !data?.ok) {
      return {
        ok: false,
        error: data?.error ?? 'تعذّر حذف الحساب حاليًا.',
      };
    }

    const shouldClearLocal = options?.clearLocal !== false;
    if (shouldClearLocal && (options?.dbOverride || isIndexedDbAvailable())) {
      await clearAllProgress(options?.dbOverride);
    }

    return {
      ok: true,
      message:
        data.message ?? 'تم حذف حسابك وجميع بياناتك الشخصية وسجل التعلم نهائيًا.',
    };
  } catch {
    return { ok: false, error: NETWORK_ERROR_AR };
  }
}

export async function syncProgressWithCloud(
  dbOverride?: IctDatabase,
): Promise<SyncResult> {
  let stage: 'storage' | 'network' = 'storage';
  try {
    const hasLocalDb = Boolean(dbOverride) || isIndexedDbAvailable();
    const rawEvents = hasLocalDb ? await getAllLearningEvents(dbOverride) : [];
    const rawFriction = hasLocalDb ? await getAllFrictionEvents(dbOverride) : [];

    const learningEventsPayload: LearningEvent[] = rawEvents.map(
      ({ id: _id, ...rest }) => ({
        ...rest,
        courseId: rest.courseId?.trim()
          ? canonicalCourseId(rest.courseId)
          : inferCourseIdFromIds(rest.stationId, rest.lessonId) ?? DEFAULT_COURSE_ID,
      }),
    );
    const frictionEventsPayload = rawFriction.map(({ id: _id, ...rest }) => ({
      ...rest,
      courseId: rest.courseId?.trim()
        ? canonicalCourseId(rest.courseId)
        : inferCourseIdFromIds(rest.stationId, rest.lessonId) ?? DEFAULT_COURSE_ID,
      attemptsBeforePass: rest.attemptCount,
      wrongCount: rest.isCorrect ? 0 : 1,
    }));

    const flashcardMap = new Map<
      string,
      {
        cardId: string;
        courseId: string;
        box: number;
        status: 'known' | 'review_again';
        reviewCount: number;
        stationId?: string;
        updatedAt: number;
      }
    >();
    const orderedFlashcardEvents = [...learningEventsPayload]
      .filter((evt) => evt.type === 'flashcard_reviewed')
      .sort((a, b) => a.createdAt - b.createdAt);

    for (const evt of orderedFlashcardEvents) {
      try {
        const parsed = JSON.parse(evt.payloadJson) as Partial<FlashcardReviewedPayload>;
        if (!parsed.cardId) continue;
        const resolvedCourseId = evt.courseId ?? DEFAULT_COURSE_ID;
        const scopeKey = `${resolvedCourseId}::${parsed.cardId}`;
        const status: 'known' | 'review_again' =
          parsed.result === 'known' ? 'known' : 'review_again';
        const prev = flashcardMap.get(scopeKey);
        flashcardMap.set(scopeKey, {
          cardId: parsed.cardId,
          courseId: resolvedCourseId,
          box: status === 'known' ? 2 : 1,
          status,
          reviewCount: (prev?.reviewCount ?? 0) + 1,
          stationId: parsed.stationId ?? evt.stationId ?? prev?.stationId,
          updatedAt: Math.max(prev?.updatedAt ?? 0, evt.createdAt),
        });
      } catch {
        // Ignore malformed flashcard payloadJson
      }
    }
    const flashcardStatesPayload = Array.from(flashcardMap.values());

    stage = 'network';
    const response = await fetchWithTimeoutAndRetry(
      '/api/sync',
      {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          learningEvents: learningEventsPayload,
          frictionEvents: frictionEventsPayload,
          flashcardStates: flashcardStatesPayload,
        }),
      },
      { maxRetries: DEFAULT_MAX_RETRIES },
    );

    const data = await safeParseJson<SyncApiResponse>(response);
    if (!response.ok || !data?.ok || !data.user) {
      return {
        ok: false,
        user: null,
        error:
          data?.error ??
          'تعذّر مزامنة التقدم. تأكد من تسجيل الدخول والاتصال بالإنترنت.',
      };
    }

    const serverEvents = Array.isArray(data.learningEvents)
      ? data.learningEvents
      : [];
    const serverFriction = Array.isArray(data.frictionEvents)
      ? data.frictionEvents
      : [];
    const serverFlashcards = Array.isArray(data.flashcardStates)
      ? data.flashcardStates
      : [];

    let importedEvents = 0;
    let importedFriction = 0;

    if (hasLocalDb) {
      stage = 'storage';
      const db = dbOverride ?? getDb();

      await db.transaction(
        'rw',
        db.learningEvents,
        db.frictionEvents,
        async () => {
          const existingEventIds = new Set(
            (await db.learningEvents.toArray()).map((e) => e.eventId),
          );
          const existingFrictionIds = new Set(
            (await db.frictionEvents.toArray()).map((f) => f.eventId),
          );

          const toInsertEvents: LearningEvent[] = [];
          for (const evt of serverEvents) {
            if (evt?.eventId && !existingEventIds.has(evt.eventId)) {
              existingEventIds.add(evt.eventId);
              const resolvedCourseId = evt.courseId?.trim()
                ? canonicalCourseId(evt.courseId)
                : inferCourseIdFromIds(evt.stationId, evt.lessonId) ?? DEFAULT_COURSE_ID;
              toInsertEvents.push({
                eventId: evt.eventId,
                courseId: resolvedCourseId,
                type: evt.type,
                lessonId: evt.lessonId,
                stationId: evt.stationId,
                payloadJson: evt.payloadJson,
                cairoDate: evt.cairoDate,
                createdAt: evt.createdAt,
              });
            }
          }

          // Reconcile any server-only flashcard states that lack a local flashcard_reviewed event (scoped by courseId + cardId)
          const mergedEventSnapshot = [...rawEvents, ...toInsertEvents];
          const latestFlashcardReviewByScope = new Map<string, number>();
          for (const evt of mergedEventSnapshot) {
            if (evt.type !== 'flashcard_reviewed') continue;
            try {
              const parsed = JSON.parse(evt.payloadJson) as Partial<FlashcardReviewedPayload>;
              if (!parsed.cardId) continue;
              const evtCourseId = evt.courseId?.trim()
                ? canonicalCourseId(evt.courseId)
                : inferCourseIdFromIds(evt.stationId, evt.lessonId) ?? DEFAULT_COURSE_ID;
              const scopeKey = `${evtCourseId}::${parsed.cardId}`;
              const prevTs = latestFlashcardReviewByScope.get(scopeKey);
              if (prevTs === undefined || evt.createdAt > prevTs) {
                latestFlashcardReviewByScope.set(scopeKey, evt.createdAt);
              }
            } catch {
              // Ignore malformed flashcard payloadJson
            }
          }

          for (const fc of serverFlashcards) {
            const fcCourseId = fc.courseId?.trim()
              ? canonicalCourseId(fc.courseId)
              : inferCourseIdFromIds(fc.stationId, fc.stationId) ?? DEFAULT_COURSE_ID;
            const scopeKey = `${fcCourseId}::${fc.cardId}`;
            const localUpdatedAt = latestFlashcardReviewByScope.get(scopeKey);
            if (localUpdatedAt === undefined || fc.updatedAt > localUpdatedAt) {
              const syntheticEventId = `sync_fc_${fcCourseId}_${fc.cardId}_${fc.updatedAt}`;
              if (!existingEventIds.has(syntheticEventId)) {
                existingEventIds.add(syntheticEventId);
                latestFlashcardReviewByScope.set(scopeKey, fc.updatedAt);
                toInsertEvents.push({
                  eventId: syntheticEventId,
                  courseId: fcCourseId,
                  type: 'flashcard_reviewed',
                  lessonId: fc.stationId ?? 'review',
                  stationId: fc.stationId,
                  payloadJson: JSON.stringify({
                    cardId: fc.cardId,
                    stationId: fc.stationId ?? '',
                    result: fc.status,
                  }),
                  cairoDate: getCairoDate(fc.updatedAt),
                  createdAt: fc.updatedAt,
                });
              }
            }
          }

          const toInsertFriction: FrictionEvent[] = [];
          for (const fe of serverFriction) {
            const eventId = fe?.eventId;
            if (eventId && !existingFrictionIds.has(eventId)) {
              existingFrictionIds.add(eventId);
              const resolvedCourseId = fe.courseId?.trim()
                ? canonicalCourseId(fe.courseId)
                : inferCourseIdFromIds(fe.stationId, fe.lessonId) ?? DEFAULT_COURSE_ID;
              toInsertFriction.push({
                eventId,
                courseId: resolvedCourseId,
                lessonId: fe.lessonId,
                stationId: fe.stationId,
                blockId: fe.blockId,
                blockType: fe.blockType,
                attemptCount:
                  typeof fe.attemptCount === 'number'
                    ? fe.attemptCount
                    : typeof fe.attemptsBeforePass === 'number'
                      ? fe.attemptsBeforePass
                      : 1,
                isCorrect:
                  typeof fe.isCorrect === 'boolean'
                    ? fe.isCorrect
                    : (fe.wrongCount ?? 0) === 0,
                errorKind: fe.errorKind,
                cairoDate: fe.cairoDate ?? getCairoDate(fe.createdAt),
                createdAt: fe.createdAt,
              });
            }
          }

          if (toInsertEvents.length > 0) {
            await db.learningEvents.bulkAdd(toInsertEvents);
            importedEvents = toInsertEvents.length;
          }
          if (toInsertFriction.length > 0) {
            await db.frictionEvents.bulkAdd(toInsertFriction);
            importedFriction = toInsertFriction.length;
          }
        },
      );

      const stats = await getLearnerStats(dbOverride);
      return {
        ok: true,
        user: data.user,
        syncedAt: data.syncedAt ?? Date.now(),
        stats,
        importedEvents,
        importedFriction,
        serverEventCount: serverEvents.length,
      };
    }

    const stats = deriveLearnerStats(serverEvents, serverFriction);
    return {
      ok: true,
      user: data.user,
      syncedAt: data.syncedAt ?? Date.now(),
      stats,
      importedEvents: serverEvents.length,
      importedFriction: serverFriction.length,
      serverEventCount: serverEvents.length,
    };
  } catch {
    return {
      ok: false,
      user: null,
      error: stage === 'storage' ? STORAGE_READ_ERROR_AR : NETWORK_ERROR_AR,
    };
  }
}

export async function redeemActivationCode(
  code: string,
): Promise<ActivateResult> {
  try {
    const response = await fetchWithTimeoutAndRetry(
      '/api/activate',
      {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      },
      { maxRetries: 0 },
    );

    const data = await safeParseJson<{
      ok?: boolean;
      user?: CloudUser | null;
      tier?: UserTier;
      alreadyActive?: boolean;
      message?: string;
      error?: string;
    }>(response);

    if (!response.ok || !data?.ok) {
      return {
        ok: false,
        user: data?.user ?? null,
        error: data?.error ?? 'تعذّر تفعيل الكود حاليًا.',
      };
    }

    return {
      ok: true,
      user: data.user ?? null,
      tier: data.tier ?? 'premium',
      alreadyActive: data.alreadyActive,
      message: data.message ?? 'تم تفعيل النسخة الكاملة بنجاح!',
    };
  } catch {
    return { ok: false, user: null, error: NETWORK_ERROR_AR };
  }
}

export async function sendAnonymousFriction(
  input: AnonymousFrictionInput,
): Promise<boolean> {
  try {
    const resolvedCourseId = input.courseId?.trim()
      ? canonicalCourseId(input.courseId)
      : resolveCourseIdForLesson(input.lessonId);
    const response = await fetchWithTimeoutAndRetry(
      '/api/telemetry/friction',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: resolvedCourseId,
          lessonId: input.lessonId,
          blockId: input.blockId,
          blockType: input.blockType,
          isCorrect: input.isCorrect,
          attempts: input.attempts,
          wrongCount: input.wrongCount,
        }),
      },
      { maxRetries: 0 },
    );
    return response.ok;
  } catch {
    return false;
  }
}

export async function requestOAuthLogin(
  provider: 'google' | 'facebook',
): Promise<OAuthResult> {
  try {
    const response = await fetchWithTimeoutAndRetry(
      `/api/auth/oauth/${provider}`,
      {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store',
      },
      { maxRetries: DEFAULT_MAX_RETRIES },
    );
    const data = await safeParseJson<{
      ok?: boolean;
      configured?: boolean;
      authUrl?: string;
      message?: string;
    }>(response);

    return {
      ok: Boolean(response.ok && data?.ok),
      configured: Boolean(data?.configured),
      provider,
      authUrl: data?.authUrl,
      message:
        data?.message ??
        `تسجيل الدخول عبر ${provider === 'google' ? 'Google' : 'Facebook'} غير متاح حاليًا.`,
    };
  } catch {
    return {
      ok: false,
      configured: false,
      provider,
      message: NETWORK_ERROR_AR,
    };
  }
}
