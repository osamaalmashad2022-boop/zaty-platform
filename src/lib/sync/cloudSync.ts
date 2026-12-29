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
  getProgressClearGeneration,
  inferCourseIdFromIds,
  resolveCourseIdForLesson,
} from '@/lib/storage/progress';
import {
  SYNC_MAX_BODY_BYTES,
  SYNC_MAX_FLASHCARD_STATES,
  SYNC_MAX_FRICTION_EVENTS,
  SYNC_MAX_LEARNING_EVENTS,
} from '@/lib/sync/limits';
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
  rejectedLearningIds?: string[];
  rejectedFrictionIds?: string[];
  rejectedFlashcardKeys?: string[];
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
const SYNC_MAX_RETRY_AFTER_MS = 65_000;

export interface FetchRetryOptions {
  timeoutMs?: number;
  maxRetries?: number;
  baseDelayMs?: number;
  maxRetryAfterMs?: number;
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || (status >= 500 && status <= 599);
}

function parseRetryAfterMs(
  headerValue: string | null,
  capMs = MAX_RETRY_AFTER_MS,
): number | null {
  if (!headerValue) return null;
  const trimmed = headerValue.trim();
  if (!/^\d+(?:\.\d+)?$/.test(trimmed)) return null;
  const seconds = Number.parseFloat(trimmed);
  if (!Number.isFinite(seconds) || seconds < 0) return null;
  return Math.min(Math.round(seconds * 1000), capMs);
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
  afterResponse?: (response: Response) => Promise<void>,
): Promise<Response> {
  if (typeof AbortController === 'undefined') {
    const response = await fetch(input, init);
    if (afterResponse) {
      await afterResponse(response);
    }
    return response;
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
    const response = await fetch(input, { ...init, signal: controller.signal });
    if (afterResponse) {
      await afterResponse(response);
    }
    return response;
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
  const maxRetryAfterMs = options.maxRetryAfterMs ?? MAX_RETRY_AFTER_MS;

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
      const retryAfterMs = parseRetryAfterMs(retryAfterHeader, maxRetryAfterMs);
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

async function fetchJsonWithTimeoutAndRetry<T>(
  input: string,
  init: RequestInit = {},
  options: FetchRetryOptions = {},
): Promise<{ response: Response; data: T | null }> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_FETCH_TIMEOUT_MS;
  const maxRetries = Math.max(0, options.maxRetries ?? DEFAULT_MAX_RETRIES);
  const baseDelayMs = options.baseDelayMs ?? DEFAULT_RETRY_BASE_DELAY_MS;
  const maxRetryAfterMs = options.maxRetryAfterMs ?? MAX_RETRY_AFTER_MS;

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      let parsedData: T | null = null;
      const response = await fetchWithAbortTimeout(
        input,
        init,
        timeoutMs,
        async (res) => {
          parsedData = await safeParseJson<T>(res);
        },
      );
      if (
        !isRetryableStatus(response.status) ||
        attempt >= maxRetries ||
        isBrowserOffline()
      ) {
        return { response, data: parsedData };
      }

      const retryAfterHeader =
        typeof response.headers?.get === 'function'
          ? response.headers.get('Retry-After')
          : null;
      const retryAfterMs = parseRetryAfterMs(retryAfterHeader, maxRetryAfterMs);
      const delayMs =
        retryAfterMs !== null ? retryAfterMs : baseDelayMs * Math.pow(2, attempt);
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
    await clearActiveSyncUserPreference();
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

const SYNC_ACTIVE_USER_PREF_KEY = 'cloud_sync_active_user_v1';
const SYNC_STATE_PREF_PREFIX = 'cloud_sync_state_v1:';
const TARGET_SYNC_CHUNK_BYTES = Math.floor(SYNC_MAX_BODY_BYTES * 0.75);
const HARD_MAX_SYNC_CHUNK_BYTES = SYNC_MAX_BODY_BYTES - 2048;
const CHUNK_ENVELOPE_BYTES = 128;

const sharedUtf8Encoder =
  typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;

function getUtf8ByteLength(value: string): number {
  if (sharedUtf8Encoder) {
    return sharedUtf8Encoder.encode(value).length;
  }
  let bytes = 0;
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code < 0x80) bytes += 1;
    else if (code < 0x800) bytes += 2;
    else if (code >= 0xd800 && code <= 0xdbff) {
      bytes += 4;
      i += 1;
    } else bytes += 3;
  }
  return bytes;
}

interface OutgoingFrictionPayload extends FrictionEvent {
  attemptsBeforePass: number;
  wrongCount: number;
}

interface OutgoingFlashcardPayload {
  cardId: string;
  courseId: string;
  box: number;
  status: 'known' | 'review_again';
  reviewCount: number;
  stationId?: string;
  updatedAt: number;
}

interface SyncBatchChunk {
  learningEvents: LearningEvent[];
  frictionEvents: OutgoingFrictionPayload[];
  flashcardStates: OutgoingFlashcardPayload[];
}

interface CloudSyncLedger {
  learningIds: Set<string>;
  frictionIds: Set<string>;
  flashcardUpdatedAt: Map<string, number>;
}

function createEmptyLedger(): CloudSyncLedger {
  return {
    learningIds: new Set<string>(),
    frictionIds: new Set<string>(),
    flashcardUpdatedAt: new Map<string, number>(),
  };
}

function hasPreferencesStore(db: IctDatabase | undefined): db is IctDatabase {
  return Boolean(
    db &&
      db.preferences &&
      typeof db.preferences.get === 'function' &&
      typeof db.preferences.put === 'function',
  );
}

async function clearActiveSyncUserPreference(): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  try {
    const db = getDb();
    if (db.preferences && typeof db.preferences.delete === 'function') {
      await db.preferences.delete(SYNC_ACTIVE_USER_PREF_KEY);
    }
  } catch {
    // Ignore local cursor cleanup failures on logout
  }
}

async function readActiveSyncUserId(
  db: IctDatabase | undefined,
): Promise<string | null> {
  if (!hasPreferencesStore(db)) return null;
  try {
    const record = await db.preferences.get(SYNC_ACTIVE_USER_PREF_KEY);
    const val = typeof record?.value === 'string' ? record.value.trim() : '';
    return val || null;
  } catch {
    return null;
  }
}

async function readSyncLedger(
  db: IctDatabase | undefined,
  userId: string,
): Promise<CloudSyncLedger> {
  const ledger = createEmptyLedger();
  if (!hasPreferencesStore(db)) return ledger;
  try {
    const record = await db.preferences.get(`${SYNC_STATE_PREF_PREFIX}${userId}`);
    if (!record?.value) return ledger;
    const parsed = JSON.parse(record.value) as {
      l?: unknown;
      f?: unknown;
      fc?: unknown;
    };
    if (Array.isArray(parsed.l)) {
      for (const id of parsed.l) {
        if (typeof id === 'string' && id) ledger.learningIds.add(id);
      }
    }
    if (Array.isArray(parsed.f)) {
      for (const id of parsed.f) {
        if (typeof id === 'string' && id) ledger.frictionIds.add(id);
      }
    }
    if (parsed.fc && typeof parsed.fc === 'object' && !Array.isArray(parsed.fc)) {
      for (const [scopeKey, ts] of Object.entries(parsed.fc)) {
        if (typeof ts === 'number' && Number.isFinite(ts)) {
          ledger.flashcardUpdatedAt.set(scopeKey, ts);
        }
      }
    }
  } catch {
    // Corrupted local cursor self-heals via idempotent server merge
  }
  return ledger;
}

async function writeSyncLedger(
  db: IctDatabase | undefined,
  userId: string,
  ledger: CloudSyncLedger,
): Promise<void> {
  if (!hasPreferencesStore(db)) return;
  try {
    const now = Date.now();
    const serialized = JSON.stringify({
      l: Array.from(ledger.learningIds),
      f: Array.from(ledger.frictionIds),
      fc: Object.fromEntries(ledger.flashcardUpdatedAt),
    });
    await db.preferences.bulkPut([
      {
        key: SYNC_ACTIVE_USER_PREF_KEY,
        value: userId,
        updatedAt: now,
      },
      {
        key: `${SYNC_STATE_PREF_PREFIX}${userId}`,
        value: serialized,
        updatedAt: now,
      },
    ]);
  } catch {
    // Non-fatal: next sync will still be idempotent server-side
  }
}

function getFlashcardScopeKey(
  courseId: string | undefined,
  cardId: string,
): string {
  const resolved = courseId?.trim()
    ? canonicalCourseId(courseId)
    : DEFAULT_COURSE_ID;
  return `${resolved}::${cardId}`;
}

function filterPendingSyncItems(
  learningEvents: LearningEvent[],
  frictionEvents: OutgoingFrictionPayload[],
  flashcardStates: OutgoingFlashcardPayload[],
  ledger: CloudSyncLedger,
  alreadySentLearningIds?: Set<string>,
  alreadySentFrictionIds?: Set<string>,
  alreadySentFlashcards?: Map<string, number>,
): {
  learningEvents: LearningEvent[];
  frictionEvents: OutgoingFrictionPayload[];
  flashcardStates: OutgoingFlashcardPayload[];
} {
  return {
    learningEvents: learningEvents.filter(
      (evt) =>
        (!evt.eventId || !ledger.learningIds.has(evt.eventId)) &&
        (!evt.eventId || !alreadySentLearningIds?.has(evt.eventId)),
    ),
    frictionEvents: frictionEvents.filter(
      (fe) =>
        (!fe.eventId || !ledger.frictionIds.has(fe.eventId)) &&
        (!fe.eventId || !alreadySentFrictionIds?.has(fe.eventId)),
    ),
    flashcardStates: flashcardStates.filter((fc) => {
      const scopeKey = getFlashcardScopeKey(fc.courseId, fc.cardId);
      const ledgerTs = ledger.flashcardUpdatedAt.get(scopeKey);
      const sentTs = alreadySentFlashcards?.get(scopeKey);
      const maxKnownTs = Math.max(ledgerTs ?? -1, sentTs ?? -1);
      return fc.updatedAt > maxKnownTs;
    }),
  };
}

function buildSyncChunks(
  learningEvents: LearningEvent[],
  frictionEvents: OutgoingFrictionPayload[],
  flashcardStates: OutgoingFlashcardPayload[],
): SyncBatchChunk[] {
  if (
    learningEvents.length === 0 &&
    frictionEvents.length === 0 &&
    flashcardStates.length === 0
  ) {
    return [{ learningEvents: [], frictionEvents: [], flashcardStates: [] }];
  }

  const chunks: SyncBatchChunk[] = [];
  let current: SyncBatchChunk = {
    learningEvents: [],
    frictionEvents: [],
    flashcardStates: [],
  };
  let currentBytes = CHUNK_ENVELOPE_BYTES;

  const hasItems = (chunk: SyncBatchChunk): boolean =>
    chunk.learningEvents.length > 0 ||
    chunk.frictionEvents.length > 0 ||
    chunk.flashcardStates.length > 0;

  const flushCurrent = () => {
    if (hasItems(current)) {
      chunks.push(current);
      current = { learningEvents: [], frictionEvents: [], flashcardStates: [] };
      currentBytes = CHUNK_ENVELOPE_BYTES;
    }
  };

  const pushTypedItems = <K extends keyof SyncBatchChunk>(
    key: K,
    items: SyncBatchChunk[K],
    maxCount: number,
  ) => {
    for (const item of items) {
      const itemBytes = getUtf8ByteLength(JSON.stringify(item)) + 1;
      if (
        current[key].length >= maxCount ||
        (hasItems(current) && currentBytes + itemBytes > TARGET_SYNC_CHUNK_BYTES)
      ) {
        flushCurrent();
      }
      (current[key] as Array<(typeof items)[number]>).push(item);
      currentBytes += itemBytes;
    }
  };

  pushTypedItems('learningEvents', learningEvents, SYNC_MAX_LEARNING_EVENTS);
  pushTypedItems('frictionEvents', frictionEvents, SYNC_MAX_FRICTION_EVENTS);
  pushTypedItems('flashcardStates', flashcardStates, SYNC_MAX_FLASHCARD_STATES);
  flushCurrent();

  return chunks;
}

function recordChunkInLedger(
  ledger: CloudSyncLedger,
  chunk: SyncBatchChunk,
  rejected?: {
    learningIds?: ReadonlySet<string>;
    frictionIds?: ReadonlySet<string>;
    flashcardKeys?: ReadonlySet<string>;
  },
): void {
  for (const evt of chunk.learningEvents) {
    if (evt.eventId && !rejected?.learningIds?.has(evt.eventId)) {
      ledger.learningIds.add(evt.eventId);
    }
  }
  for (const fe of chunk.frictionEvents) {
    if (fe.eventId && !rejected?.frictionIds?.has(fe.eventId)) {
      ledger.frictionIds.add(fe.eventId);
    }
  }
  for (const fc of chunk.flashcardStates) {
    const scopeKey = getFlashcardScopeKey(fc.courseId, fc.cardId);
    if (rejected?.flashcardKeys?.has(scopeKey)) {
      continue;
    }
    const prev = ledger.flashcardUpdatedAt.get(scopeKey);
    if (prev === undefined || fc.updatedAt > prev) {
      ledger.flashcardUpdatedAt.set(scopeKey, fc.updatedAt);
    }
  }
}

export async function syncProgressWithCloud(
  dbOverride?: IctDatabase,
): Promise<SyncResult> {
  let stage: 'storage' | 'network' = 'storage';
  try {
    const clearGenAtStart = getProgressClearGeneration();
    const hasLocalDb = Boolean(dbOverride) || isIndexedDbAvailable();
    const localDb = hasLocalDb ? (dbOverride ?? getDb()) : undefined;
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
    const frictionEventsPayload: OutgoingFrictionPayload[] = rawFriction.map(
      ({ id: _id, ...rest }) => ({
        ...rest,
        courseId: rest.courseId?.trim()
          ? canonicalCourseId(rest.courseId)
          : inferCourseIdFromIds(rest.stationId, rest.lessonId) ?? DEFAULT_COURSE_ID,
        attemptsBeforePass: rest.attemptCount,
        wrongCount: rest.isCorrect ? 0 : 1,
      }),
    );

    const flashcardMap = new Map<string, OutgoingFlashcardPayload>();
    const orderedFlashcardEvents = [...learningEventsPayload]
      .filter((evt) => evt.type === 'flashcard_reviewed')
      .sort((a, b) => a.createdAt - b.createdAt);

    for (const evt of orderedFlashcardEvents) {
      try {
        const parsed = JSON.parse(evt.payloadJson) as Partial<FlashcardReviewedPayload>;
        if (!parsed.cardId) continue;
        const resolvedCourseId = evt.courseId?.trim()
          ? canonicalCourseId(evt.courseId)
          : inferCourseIdFromIds(evt.stationId, evt.lessonId, parsed.cardId) ?? DEFAULT_COURSE_ID;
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

    const assumedUserId = await readActiveSyncUserId(localDb);
    const assumedLedger = assumedUserId
      ? await readSyncLedger(localDb, assumedUserId)
      : createEmptyLedger();

    const initialPending = filterPendingSyncItems(
      learningEventsPayload,
      frictionEventsPayload,
      flashcardStatesPayload,
      assumedLedger,
    );
    const chunks = buildSyncChunks(
      initialPending.learningEvents,
      initialPending.frictionEvents,
      initialPending.flashcardStates,
    );

    stage = 'network';
    let finalData: SyncApiResponse | null = null;
    let activeUserId: string | null = null;
    let activeLedger: CloudSyncLedger | null = null;
    const uploadedByUser = new Map<
      string,
      { l: Set<string>; f: Set<string>; fc: Map<string, number> }
    >();
    const getUserUploaded = (uid: string) => {
      let entry = uploadedByUser.get(uid);
      if (!entry) {
        entry = { l: new Set<string>(), f: new Set<string>(), fc: new Map<string, number>() };
        uploadedByUser.set(uid, entry);
      }
      return entry;
    };

    for (let i = 0; i < chunks.length; i += 1) {
      const chunk = chunks[i]!;
      const isLastChunk = i === chunks.length - 1;
      const bodyObj: {
        learningEvents: LearningEvent[];
        frictionEvents: OutgoingFrictionPayload[];
        flashcardStates: OutgoingFlashcardPayload[];
        skipSnapshot?: boolean;
      } = {
        learningEvents: chunk.learningEvents,
        frictionEvents: chunk.frictionEvents,
        flashcardStates: chunk.flashcardStates,
      };
      if (!isLastChunk) {
        bodyObj.skipSnapshot = true;
      }

      let serializedBody = JSON.stringify(bodyObj);
      if (getUtf8ByteLength(serializedBody) > HARD_MAX_SYNC_CHUNK_BYTES) {
        const overflowLearning: LearningEvent[] = [];
        const overflowFriction: OutgoingFrictionPayload[] = [];
        const overflowFlashcards: OutgoingFlashcardPayload[] = [];

        while (getUtf8ByteLength(serializedBody) > HARD_MAX_SYNC_CHUNK_BYTES) {
          if (chunk.flashcardStates.length > 0) {
            overflowFlashcards.unshift(chunk.flashcardStates.pop()!);
          } else if (chunk.frictionEvents.length > 0) {
            overflowFriction.unshift(chunk.frictionEvents.pop()!);
          } else if (chunk.learningEvents.length > 0) {
            overflowLearning.unshift(chunk.learningEvents.pop()!);
          } else {
            break;
          }
          if (
            chunk.learningEvents.length +
              chunk.frictionEvents.length +
              chunk.flashcardStates.length ===
            0
          ) {
            return {
              ok: false,
              user: null,
              error: 'يوجد سجل محلي يتجاوز الحد الأقصى لحجم طلب المزامنة.',
            };
          }
          bodyObj.skipSnapshot = true;
          serializedBody = JSON.stringify(bodyObj);
        }

        const overflowChunks = buildSyncChunks(
          overflowLearning,
          overflowFriction,
          overflowFlashcards,
        );
        if (
          overflowChunks.some(
            (oc) =>
              oc.learningEvents.length > 0 ||
              oc.frictionEvents.length > 0 ||
              oc.flashcardStates.length > 0,
          )
        ) {
          chunks.splice(i + 1, 0, ...overflowChunks);
        }
      }

      const { response, data } = await fetchJsonWithTimeoutAndRetry<SyncApiResponse>(
        '/api/sync',
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: serializedBody,
        },
        {
          maxRetries: DEFAULT_MAX_RETRIES,
          maxRetryAfterMs: SYNC_MAX_RETRY_AFTER_MS,
        },
      );

      if (!response.ok || !data?.ok || !data.user) {
        if (
          activeUserId &&
          activeLedger &&
          localDb &&
          getProgressClearGeneration() === clearGenAtStart
        ) {
          await writeSyncLedger(localDb, activeUserId, activeLedger);
        }
        return {
          ok: false,
          user: null,
          error:
            data?.error ??
            'تعذّر مزامنة التقدم. تأكد من تسجيل الدخول والاتصال بالإنترنت.',
        };
      }

      const responseUserId = data.user.id;
      let needsReconcile = false;
      if (!activeUserId) {
        activeUserId = responseUserId;
        if (assumedUserId && assumedUserId !== activeUserId) {
          activeLedger = await readSyncLedger(localDb, activeUserId);
          needsReconcile = true;
        } else if (assumedUserId === activeUserId) {
          activeLedger = assumedLedger;
        } else {
          activeLedger = await readSyncLedger(localDb, activeUserId);
        }
      } else if (responseUserId !== activeUserId) {
        if (
          activeLedger &&
          localDb &&
          getProgressClearGeneration() === clearGenAtStart
        ) {
          await writeSyncLedger(localDb, activeUserId, activeLedger);
        }
        activeUserId = responseUserId;
        activeLedger = await readSyncLedger(localDb, activeUserId);
        needsReconcile = true;
      }

      const rejectedLearningSet = new Set(data.rejectedLearningIds ?? []);
      const rejectedFrictionSet = new Set(data.rejectedFrictionIds ?? []);
      const rejectedFlashcardSet = new Set(data.rejectedFlashcardKeys ?? []);

      recordChunkInLedger(activeLedger!, chunk, {
        learningIds: rejectedLearningSet,
        frictionIds: rejectedFrictionSet,
        flashcardKeys: rejectedFlashcardSet,
      });

      const userUploaded = getUserUploaded(activeUserId);
      for (const evt of chunk.learningEvents) {
        if (evt.eventId && !rejectedLearningSet.has(evt.eventId)) {
          userUploaded.l.add(evt.eventId);
        }
      }
      for (const fe of chunk.frictionEvents) {
        if (fe.eventId && !rejectedFrictionSet.has(fe.eventId)) {
          userUploaded.f.add(fe.eventId);
        }
      }
      for (const fc of chunk.flashcardStates) {
        const scopeKey = getFlashcardScopeKey(fc.courseId, fc.cardId);
        if (rejectedFlashcardSet.has(scopeKey)) continue;
        const prev = userUploaded.fc.get(scopeKey);
        if (prev === undefined || fc.updatedAt > prev) {
          userUploaded.fc.set(scopeKey, fc.updatedAt);
        }
      }

      if (needsReconcile && activeLedger) {
        const remainingPending = filterPendingSyncItems(
          learningEventsPayload,
          frictionEventsPayload,
          flashcardStatesPayload,
          activeLedger,
          userUploaded.l,
          userUploaded.f,
          userUploaded.fc,
        );
        if (
          remainingPending.learningEvents.length > 0 ||
          remainingPending.frictionEvents.length > 0 ||
          remainingPending.flashcardStates.length > 0
        ) {
          const remainingChunks = buildSyncChunks(
            remainingPending.learningEvents,
            remainingPending.frictionEvents,
            remainingPending.flashcardStates,
          );
          chunks.splice(i + 1, chunks.length - (i + 1), ...remainingChunks);
        } else {
          chunks.splice(i + 1, chunks.length - (i + 1));
        }
      }

      finalData = data;
    }

    if (getProgressClearGeneration() !== clearGenAtStart) {
      return {
        ok: false,
        user: null,
        error: 'تم مسح التقدم المحلي أثناء المزامنة.',
      };
    }

    if (!finalData?.user || !activeUserId) {
      return {
        ok: false,
        user: null,
        error: 'تعذّر مزامنة التقدم. تأكد من تسجيل الدخول والاتصال بالإنترنت.',
      };
    }

    const serverEvents = Array.isArray(finalData.learningEvents)
      ? finalData.learningEvents
      : [];
    const serverFriction = Array.isArray(finalData.frictionEvents)
      ? finalData.frictionEvents
      : [];
    const serverFlashcards = Array.isArray(finalData.flashcardStates)
      ? finalData.flashcardStates
      : [];

    if (activeLedger) {
      for (const evt of serverEvents) {
        if (evt?.eventId) activeLedger.learningIds.add(evt.eventId);
      }
      for (const fe of serverFriction) {
        if (fe?.eventId) activeLedger.frictionIds.add(fe.eventId);
      }
      for (const fc of serverFlashcards) {
        const scopeKey = getFlashcardScopeKey(fc.courseId, fc.cardId);
        const prev = activeLedger.flashcardUpdatedAt.get(scopeKey);
        if (prev === undefined || fc.updatedAt > prev) {
          activeLedger.flashcardUpdatedAt.set(scopeKey, fc.updatedAt);
        }
      }
    }

    let importedEvents = 0;
    let importedFriction = 0;

    if (hasLocalDb) {
      stage = 'storage';
      const db = localDb ?? getDb();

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
              : inferCourseIdFromIds(fc.stationId, fc.stationId, fc.cardId) ?? DEFAULT_COURSE_ID;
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

          if (getProgressClearGeneration() !== clearGenAtStart) {
            return;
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

      if (getProgressClearGeneration() !== clearGenAtStart) {
        return {
          ok: false,
          user: null,
          error: 'تم مسح التقدم المحلي أثناء المزامنة.',
        };
      }

      if (activeLedger) {
        await writeSyncLedger(db, activeUserId, activeLedger);
      }

      const stats = await getLearnerStats(dbOverride);
      return {
        ok: true,
        user: finalData.user,
        syncedAt: finalData.syncedAt ?? Date.now(),
        stats,
        importedEvents,
        importedFriction,
        serverEventCount: serverEvents.length,
      };
    }

    const stats = deriveLearnerStats(serverEvents, serverFriction);
    return {
      ok: true,
      user: finalData.user,
      syncedAt: finalData.syncedAt ?? Date.now(),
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
