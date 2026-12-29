import type { Client, InStatement } from '@libsql/client';
import { DEFAULT_COURSE_ID } from '@/content/catalog';
import { ensureSchema } from '@/db/schema';
import {
  MAX_ACTIVATION_CODE_LENGTH,
  SYNC_MAX_PAYLOAD_JSON_BYTES,
  TELEMETRY_MAX_ITEMS,
} from '@/lib/api/security';
import { getUserById, type CloudUser, type UserTier } from '@/lib/auth/server';
import {
  canonicalCourseId,
  getCairoDate,
  inferCourseIdFromIds,
  isSafeBlockId,
  isSafeCurriculumId,
  isSafeEventId,
  isValidCairoDate,
  isValidTimestampMs,
  resolveBackupCourseId,
  sanitizeErrorKind,
  sanitizePlainObject,
  TRACKABLE_BLOCK_TYPES,
} from '@/lib/storage/progress';
import type {
  BlockType,
  FlashcardReviewedPayload,
  FrictionEvent,
  LearningEvent,
  LearningEventType,
} from '@/types/curriculum';

const VALID_LEARNING_EVENT_TYPES = new Set<LearningEventType>([
  'card_viewed',
  'lesson_completed',
  'quiz_submitted',
  'flashcard_reviewed',
  'activity_attempt',
  'station_unlocked',
]);

export interface IncomingFrictionRecord {
  id?: string;
  eventId?: string;
  courseId?: string;
  lessonId: string;
  stationId?: string;
  blockId: string;
  blockType: BlockType | 'quiz';
  attemptCount?: number;
  attemptsBeforePass?: number;
  wrongCount?: number;
  isCorrect?: boolean;
  errorKind?: string;
  cairoDate?: string;
  createdAt: number;
}

export interface IncomingFlashcardState {
  cardId: string;
  courseId?: string;
  box?: number;
  status?: 'known' | 'review_again';
  reviewCount?: number;
  stationId?: string;
  updatedAt: number;
}

export interface SyncRequestPayload {
  learningEvents?: LearningEvent[];
  frictionEvents?: IncomingFrictionRecord[];
  flashcardStates?: IncomingFlashcardState[];
  skipSnapshot?: boolean;
}

export interface ServerFrictionDTO extends FrictionEvent {
  idString: string;
  attemptsBeforePass: number;
  wrongCount: number;
}

export interface ServerFlashcardStateDTO {
  cardId: string;
  courseId?: string;
  box: number;
  status: 'known' | 'review_again';
  reviewCount: number;
  stationId?: string;
  updatedAt: number;
}

export type SyncServerResult =
  | {
      ok: true;
      user: CloudUser;
      syncedAt: number;
      learningEvents: LearningEvent[];
      frictionEvents: ServerFrictionDTO[];
      flashcardStates: ServerFlashcardStateDTO[];
      rejectedLearningIds?: string[];
      rejectedFrictionIds?: string[];
      rejectedFlashcardKeys?: string[];
    }
  | {
      ok: false;
      status: number;
      user: null;
      error: string;
    };

export interface ActivateServerResult {
  ok: boolean;
  status: number;
  user: CloudUser | null;
  tier?: UserTier;
  plan?: string;
  alreadyActive?: boolean;
  message?: string;
  error?: string;
}

export interface AnonymousFrictionPayloadItem {
  courseId?: string;
  lessonId: string;
  blockId: string;
  blockType: string;
  isCorrect?: boolean;
  attempts?: number;
  wrongCount?: number;
}

const UTF8_ENCODER = new TextEncoder();
const MAX_FRICTION_ATTEMPTS = 1000;
const MAX_FLASHCARD_BOX = 100;
const MAX_FLASHCARD_REVIEW_COUNT = 1_000_000;
const MAX_SAFE_CAIRO_TIMESTAMP_MS = Date.UTC(9999, 11, 31, 0, 0, 0);

type NormalizedLearningEvent = LearningEvent & { courseId: string };

function getUtf8ByteLength(value: string): number {
  return UTF8_ENCODER.encode(value).byteLength;
}

function isNonEmptyString(val: unknown): val is string {
  return typeof val === 'string' && val.trim().length > 0;
}

/**
 * Parses an optional string field: returns undefined if absent/empty, trimmed string if valid, or null on non-string input.
 */
function parseOptionalTrimmed(val: unknown): string | undefined | null {
  if (val === undefined || val === null) return undefined;
  if (typeof val !== 'string') return null;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function parseOptionalCurriculumId(val: unknown): string | undefined | null {
  const parsed = parseOptionalTrimmed(val);
  if (parsed === null || parsed === undefined) return parsed;
  return isSafeCurriculumId(parsed) ? parsed : null;
}

function safeDerivedCairoDate(createdAt: number): string {
  return getCairoDate(Math.min(createdAt, MAX_SAFE_CAIRO_TIMESTAMP_MS));
}

function normalizeOptionalCairoDate(
  rawDate: unknown,
  createdAt: number,
): string | null {
  const parsed = parseOptionalTrimmed(rawDate);
  if (parsed === null) return null;
  if (parsed === undefined) return safeDerivedCairoDate(createdAt);
  return isValidCairoDate(parsed) ? parsed : null;
}

function sanitizeLearningPayloadJson(
  type: LearningEventType,
  raw: unknown,
): string | null {
  if (typeof raw !== 'string' || getUtf8ByteLength(raw) > SYNC_MAX_PAYLOAD_JSON_BYTES) {
    return null;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return null;
  }
  const sanitized = sanitizePlainObject(parsed as Record<string, unknown>);
  if (type === 'activity_attempt') {
    if (Object.hasOwn(sanitized, 'blockType')) {
      if (sanitized.blockType === null || sanitized.blockType === undefined) {
        delete sanitized.blockType;
      } else if (
        typeof sanitized.blockType !== 'string' ||
        !TRACKABLE_BLOCK_TYPES.has(sanitized.blockType as BlockType | 'quiz')
      ) {
        return null;
      }
    }
    if (Object.hasOwn(sanitized, 'errorKind')) {
      if (sanitized.errorKind === null || sanitized.errorKind === undefined) {
        delete sanitized.errorKind;
      } else if (typeof sanitized.errorKind !== 'string') {
        return null;
      } else {
        const cleaned = sanitizeErrorKind(sanitized.errorKind);
        if (cleaned) {
          sanitized.errorKind = cleaned;
        } else {
          delete sanitized.errorKind;
        }
      }
    }
  }
  const serialized = JSON.stringify(sanitized);
  return getUtf8ByteLength(serialized) <= SYNC_MAX_PAYLOAD_JSON_BYTES
    ? serialized
    : null;
}

function resolveSyncCourseId(
  rawCourseId: unknown,
  stationId?: string | null,
  lessonId?: string | null,
  cardId?: string | null,
): string {
  if (isNonEmptyString(rawCourseId)) {
    return canonicalCourseId(rawCourseId);
  }
  return inferCourseIdFromIds(stationId, lessonId, cardId) ?? DEFAULT_COURSE_ID;
}

function safeRowTimestamp(val: unknown): number {
  const n = Number(val);
  return isValidTimestampMs(n) ? Math.trunc(n) : 0;
}

function safeRowCairoDate(rawDate: unknown, createdAt: number): string {
  const trimmed = typeof rawDate === 'string' ? rawDate.trim() : '';
  return isValidCairoDate(trimmed) ? trimmed : safeDerivedCairoDate(createdAt);
}

function normalizeLearningEvent(raw: unknown): NormalizedLearningEvent | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const evt = raw as Record<string, unknown>;
  if (
    typeof evt.eventId !== 'string' ||
    typeof evt.type !== 'string' ||
    typeof evt.lessonId !== 'string' ||
    !isValidTimestampMs(evt.createdAt)
  ) {
    return null;
  }

  const eventId = evt.eventId.trim();
  const type = evt.type.trim() as LearningEventType;
  const lessonId = evt.lessonId.trim();
  if (
    !isSafeEventId(eventId) ||
    !VALID_LEARNING_EVENT_TYPES.has(type) ||
    !isSafeCurriculumId(lessonId)
  ) {
    return null;
  }

  const stationId = parseOptionalCurriculumId(evt.stationId);
  if (stationId === null) {
    return null;
  }

  const createdAt = Math.trunc(evt.createdAt);
  const cairoDate = normalizeOptionalCairoDate(evt.cairoDate, createdAt);
  if (!cairoDate) return null;

  const payloadJson = sanitizeLearningPayloadJson(type, evt.payloadJson);
  if (payloadJson === null) return null;

  let cardIdForCourse: string | undefined;
  if (type === 'flashcard_reviewed') {
    try {
      const parsedPayload = JSON.parse(payloadJson) as Record<string, unknown>;
      if (typeof parsedPayload.cardId === 'string') {
        const trimmedCardId = parsedPayload.cardId.trim();
        if (isSafeBlockId(trimmedCardId)) {
          cardIdForCourse = trimmedCardId;
        }
      }
    } catch {
      cardIdForCourse = undefined;
    }
  }

  const courseId = resolveBackupCourseId(
    evt.courseId,
    stationId,
    lessonId,
    cardIdForCourse,
  );
  if (!courseId) return null;

  return {
    eventId,
    courseId,
    type,
    lessonId,
    stationId,
    payloadJson,
    cairoDate,
    createdAt,
  };
}

function normalizeFrictionRecord(raw: unknown): {
  id: string;
  courseId: string;
  lessonId: string;
  stationId: string | null;
  blockId: string;
  blockType: string;
  attemptsBeforePass: number;
  wrongCount: number;
  isCorrect: number;
  errorKind: string | null;
  cairoDate: string;
  createdAt: number;
} | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const fe = raw as Record<string, unknown>;
  const id = isNonEmptyString(fe.eventId)
    ? fe.eventId.trim()
    : isNonEmptyString(fe.id)
      ? fe.id.trim()
      : '';
  if (
    !isSafeEventId(id) ||
    typeof fe.lessonId !== 'string' ||
    typeof fe.blockId !== 'string' ||
    typeof fe.blockType !== 'string' ||
    !isValidTimestampMs(fe.createdAt)
  ) {
    return null;
  }

  const lessonId = fe.lessonId.trim();
  const blockId = fe.blockId.trim();
  const blockType = fe.blockType.trim();
  if (
    !isSafeCurriculumId(lessonId) ||
    !isSafeBlockId(blockId) ||
    !TRACKABLE_BLOCK_TYPES.has(blockType as BlockType | 'quiz')
  ) {
    return null;
  }

  const stationId = parseOptionalCurriculumId(fe.stationId);
  if (stationId === null) {
    return null;
  }

  const courseId = resolveBackupCourseId(fe.courseId, stationId, lessonId);
  if (!courseId) return null;

  const createdAt = Math.trunc(fe.createdAt);
  const cairoDate = normalizeOptionalCairoDate(fe.cairoDate, createdAt);
  if (!cairoDate) return null;

  const attemptsBeforePass =
    typeof fe.attemptsBeforePass === 'number' && Number.isFinite(fe.attemptsBeforePass)
      ? Math.max(1, Math.min(MAX_FRICTION_ATTEMPTS, Math.trunc(fe.attemptsBeforePass)))
      : typeof fe.attemptCount === 'number' && Number.isFinite(fe.attemptCount)
        ? Math.max(1, Math.min(MAX_FRICTION_ATTEMPTS, Math.trunc(fe.attemptCount)))
        : 1;

  const isCorrectBool =
    typeof fe.isCorrect === 'boolean'
      ? fe.isCorrect
      : typeof fe.wrongCount === 'number' && Number.isFinite(fe.wrongCount)
        ? fe.wrongCount === 0
        : true;

  const wrongCount =
    typeof fe.wrongCount === 'number' && Number.isFinite(fe.wrongCount)
      ? Math.max(0, Math.min(MAX_FRICTION_ATTEMPTS, Math.trunc(fe.wrongCount)))
      : isCorrectBool
        ? 0
        : 1;

  return {
    id,
    courseId,
    lessonId,
    stationId: stationId ?? null,
    blockId,
    blockType,
    attemptsBeforePass,
    wrongCount,
    isCorrect: isCorrectBool ? 1 : 0,
    errorKind: sanitizeErrorKind(fe.errorKind) ?? null,
    cairoDate,
    createdAt,
  };
}

function normalizeFlashcardState(raw: unknown): ServerFlashcardStateDTO | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const fc = raw as Record<string, unknown>;
  if (typeof fc.cardId !== 'string' || !isValidTimestampMs(fc.updatedAt)) {
    return null;
  }

  const cardId = fc.cardId.trim();
  if (!isSafeBlockId(cardId)) return null;

  const stationId = parseOptionalCurriculumId(fc.stationId);
  if (stationId === null) {
    return null;
  }

  const courseId = resolveBackupCourseId(fc.courseId, stationId, undefined, cardId);
  if (!courseId) return null;

  const status: 'known' | 'review_again' =
    fc.status === 'known' || fc.status === 'review_again'
      ? fc.status
      : typeof fc.box === 'number' && fc.box >= 2
        ? 'known'
        : 'review_again';

  const box =
    typeof fc.box === 'number' && Number.isFinite(fc.box)
      ? Math.max(1, Math.min(MAX_FLASHCARD_BOX, Math.trunc(fc.box)))
      : status === 'known'
        ? 2
        : 1;

  const reviewCount =
    typeof fc.reviewCount === 'number' && Number.isFinite(fc.reviewCount)
      ? Math.max(0, Math.min(MAX_FLASHCARD_REVIEW_COUNT, Math.trunc(fc.reviewCount)))
      : 1;

  return {
    cardId,
    courseId,
    box,
    status,
    reviewCount,
    stationId,
    updatedAt: Math.trunc(fc.updatedAt),
  };
}

/**
 * Idempotently merges incoming learning events, friction events, and flashcard states
 * for the authenticated user, then returns the full merged server snapshot.
 */
export async function syncUserProgress(
  userId: string,
  payload: SyncRequestPayload,
  clientOverride?: Client,
): Promise<SyncServerResult> {
  if (Array.isArray(payload.learningEvents)) {
    for (const rawEvt of payload.learningEvents) {
      if (
        rawEvt &&
        typeof rawEvt === 'object' &&
        typeof rawEvt.payloadJson === 'string' &&
        getUtf8ByteLength(rawEvt.payloadJson) > SYNC_MAX_PAYLOAD_JSON_BYTES
      ) {
        return {
          ok: false,
          status: 400,
          user: null,
          error: 'حجم حمولة حدث التعلم يتجاوز الحد المسموح.',
        };
      }
    }
  }

  const client = await ensureSchema(clientOverride);
  const eventStatements: InStatement[] = [];
  const rejectedLearningIds: string[] = [];
  const rejectedFrictionIds: string[] = [];
  const rejectedFlashcardKeys: string[] = [];

  const incomingEvents: NormalizedLearningEvent[] = [];
  if (Array.isArray(payload.learningEvents)) {
    for (const rawEvt of payload.learningEvents) {
      const normalized = normalizeLearningEvent(rawEvt);
      if (normalized) {
        incomingEvents.push(normalized);
      } else if (
        rawEvt &&
        typeof rawEvt === 'object' &&
        typeof (rawEvt as { eventId?: unknown }).eventId === 'string'
      ) {
        const trimmedId = (rawEvt as { eventId: string }).eventId.trim();
        if (trimmedId) rejectedLearningIds.push(trimmedId);
      }
    }
  }

  for (const evt of incomingEvents) {
    eventStatements.push({
      sql: `INSERT INTO learning_events (
              event_id, user_id, course_id, type, lesson_id, station_id, payload_json, cairo_date, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(user_id, event_id) DO NOTHING`,
      args: [
        evt.eventId,
        userId,
        evt.courseId,
        evt.type,
        evt.lessonId,
        evt.stationId ?? null,
        evt.payloadJson,
        evt.cairoDate,
        evt.createdAt,
      ],
    });
  }

  const incomingFriction: NonNullable<ReturnType<typeof normalizeFrictionRecord>>[] = [];
  if (Array.isArray(payload.frictionEvents)) {
    for (const rawFe of payload.frictionEvents) {
      const normalized = normalizeFrictionRecord(rawFe);
      if (normalized) {
        incomingFriction.push(normalized);
      } else if (rawFe && typeof rawFe === 'object') {
        const rawObj = rawFe as { eventId?: unknown; id?: unknown };
        const candidate =
          typeof rawObj.eventId === 'string'
            ? rawObj.eventId.trim()
            : typeof rawObj.id === 'string'
              ? rawObj.id.trim()
              : '';
        if (candidate) rejectedFrictionIds.push(candidate);
      }
    }
  }

  for (const fe of incomingFriction) {
    eventStatements.push({
      sql: `INSERT INTO friction_events (
              id, user_id, course_id, lesson_id, station_id, block_id, block_type,
              attempts_before_pass, wrong_count, is_correct, error_kind, cairo_date, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(user_id, id) DO NOTHING`,
      args: [
        fe.id,
        userId,
        fe.courseId,
        fe.lessonId,
        fe.stationId,
        fe.blockId,
        fe.blockType,
        fe.attemptsBeforePass,
        fe.wrongCount,
        fe.isCorrect,
        fe.errorKind,
        fe.cairoDate,
        fe.createdAt,
      ],
    });
  }

  // Persist learning and friction events first so distinct review counts reflect all committed rows across chunks
  if (eventStatements.length > 0) {
    await client.batch(eventStatements, 'write');
  }

  // Combine explicit flashcardStates with any derived from flashcard_reviewed events
  const flashcardMap = new Map<string, ServerFlashcardStateDTO>();
  const reviewedScopesFromEvents = new Set<string>();
  for (const evt of incomingEvents) {
    if (evt.type !== 'flashcard_reviewed') continue;
    try {
      const parsed = JSON.parse(evt.payloadJson) as Partial<FlashcardReviewedPayload>;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) continue;
      if (typeof parsed.cardId !== 'string') continue;
      const cardId = parsed.cardId.trim();
      if (!isSafeBlockId(cardId)) continue;
      const rawPayloadStation = parseOptionalCurriculumId(parsed.stationId);
      const stationId = rawPayloadStation ?? evt.stationId;
      const resolvedCourseId = evt.courseId;
      const scopeKey = `${resolvedCourseId}::${cardId}`;
      reviewedScopesFromEvents.add(scopeKey);
      const status: 'known' | 'review_again' =
        parsed.result === 'known' ? 'known' : 'review_again';
      const existing = flashcardMap.get(scopeKey);
      const nextCount = (existing?.reviewCount ?? 0) + 1;
      if (!existing || evt.createdAt >= existing.updatedAt) {
        flashcardMap.set(scopeKey, {
          cardId,
          courseId: resolvedCourseId,
          box: status === 'known' ? 2 : 1,
          status,
          reviewCount: nextCount,
          stationId: stationId ?? existing?.stationId,
          updatedAt: evt.createdAt,
        });
      } else {
        flashcardMap.set(scopeKey, {
          ...existing,
          reviewCount: nextCount,
          stationId: existing.stationId ?? stationId,
        });
      }
    } catch {
      // Ignore malformed flashcard payloadJson
    }
  }

  if (reviewedScopesFromEvents.size > 0) {
    const persistedReviewRes = await client.execute({
      sql: `SELECT course_id, lesson_id, station_id, payload_json
            FROM learning_events
            WHERE user_id = ? AND type = 'flashcard_reviewed'`,
      args: [userId],
    });
    const persistedCounts = new Map<string, number>();
    for (const row of persistedReviewRes.rows) {
      try {
        const parsed = JSON.parse(String(row.payload_json)) as Partial<FlashcardReviewedPayload>;
        if (!parsed || typeof parsed.cardId !== 'string') continue;
        const cardId = parsed.cardId.trim();
        if (!isSafeBlockId(cardId)) continue;
        const rowCourseId = resolveSyncCourseId(
          row.course_id,
          row.station_id ? String(row.station_id) : null,
          String(row.lesson_id),
        );
        const scopeKey = `${rowCourseId}::${cardId}`;
        if (!reviewedScopesFromEvents.has(scopeKey)) continue;
        persistedCounts.set(scopeKey, (persistedCounts.get(scopeKey) ?? 0) + 1);
      } catch {
        // Ignore malformed historical flashcard payload
      }
    }
    for (const [scopeKey, distinctCount] of persistedCounts) {
      const existing = flashcardMap.get(scopeKey);
      if (existing && distinctCount > existing.reviewCount) {
        flashcardMap.set(scopeKey, {
          ...existing,
          reviewCount: distinctCount,
        });
      }
    }
  }

  if (Array.isArray(payload.flashcardStates)) {
    for (const rawFc of payload.flashcardStates) {
      const normalized = normalizeFlashcardState(rawFc);
      if (!normalized) {
        if (
          rawFc &&
          typeof rawFc === 'object' &&
          !Array.isArray(rawFc) &&
          typeof (rawFc as { cardId?: unknown }).cardId === 'string'
        ) {
          const fcObj = rawFc as { cardId: string; courseId?: unknown; stationId?: unknown };
          const rawCardId = fcObj.cardId.trim();
          const rawStation =
            typeof fcObj.stationId === 'string' ? fcObj.stationId.trim() : undefined;
          const resolvedCourse =
            typeof fcObj.courseId === 'string' && fcObj.courseId.trim()
              ? canonicalCourseId(fcObj.courseId)
              : inferCourseIdFromIds(rawStation, undefined, rawCardId) ?? DEFAULT_COURSE_ID;
          if (rawCardId) {
            rejectedFlashcardKeys.push(`${resolvedCourse}::${rawCardId}`);
          }
        }
        continue;
      }
      const scopeKey = `${normalized.courseId ?? DEFAULT_COURSE_ID}::${normalized.cardId}`;
      const existing = flashcardMap.get(scopeKey);
      if (!existing || normalized.updatedAt >= existing.updatedAt) {
        flashcardMap.set(scopeKey, {
          ...normalized,
          reviewCount: existing
            ? Math.max(existing.reviewCount, normalized.reviewCount)
            : normalized.reviewCount,
          stationId: normalized.stationId ?? existing?.stationId,
        });
      } else if (normalized.reviewCount > existing.reviewCount) {
        flashcardMap.set(scopeKey, {
          ...existing,
          reviewCount: normalized.reviewCount,
        });
      }
    }
  }

  const flashcardStatements: InStatement[] = [];
  for (const fc of flashcardMap.values()) {
    flashcardStatements.push({
      sql: `INSERT INTO flashcard_state (
              user_id, card_id, course_id, box, status, review_count, station_id, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(user_id, course_id, card_id) DO UPDATE SET
              box = CASE
                WHEN excluded.updated_at >= flashcard_state.updated_at THEN excluded.box
                ELSE flashcard_state.box
              END,
              status = CASE
                WHEN excluded.updated_at >= flashcard_state.updated_at THEN excluded.status
                ELSE flashcard_state.status
              END,
              review_count = MAX(flashcard_state.review_count, excluded.review_count),
              station_id = CASE
                WHEN excluded.updated_at >= flashcard_state.updated_at
                  THEN COALESCE(excluded.station_id, flashcard_state.station_id)
                ELSE COALESCE(flashcard_state.station_id, excluded.station_id)
              END,
              updated_at = MAX(flashcard_state.updated_at, excluded.updated_at)`,
      args: [
        userId,
        fc.cardId,
        fc.courseId ?? DEFAULT_COURSE_ID,
        fc.box,
        fc.status,
        fc.reviewCount,
        fc.stationId ?? null,
        fc.updatedAt,
      ],
    });
  }

  if (flashcardStatements.length > 0) {
    await client.batch(flashcardStatements, 'write');
  }

  const rejectionMeta: Partial<{
    rejectedLearningIds: string[];
    rejectedFrictionIds: string[];
    rejectedFlashcardKeys: string[];
  }> = {};
  if (rejectedLearningIds.length > 0) {
    rejectionMeta.rejectedLearningIds = rejectedLearningIds;
  }
  if (rejectedFrictionIds.length > 0) {
    rejectionMeta.rejectedFrictionIds = rejectedFrictionIds;
  }
  if (rejectedFlashcardKeys.length > 0) {
    rejectionMeta.rejectedFlashcardKeys = rejectedFlashcardKeys;
  }

  if (payload.skipSnapshot === true) {
    const user = await getUserById(userId, client);
    if (!user) {
      throw new Error('Authenticated user was not found during sync.');
    }
    return {
      ok: true,
      user,
      syncedAt: Date.now(),
      learningEvents: [],
      frictionEvents: [],
      flashcardStates: [],
      ...rejectionMeta,
    };
  }

  const [eventsRes, frictionRes, flashcardsRes, user] = await Promise.all([
    client.execute({
      sql: `SELECT event_id, course_id, type, lesson_id, station_id, payload_json, cairo_date, created_at
            FROM learning_events
            WHERE user_id = ?
            ORDER BY created_at ASC, event_id ASC`,
      args: [userId],
    }),
    client.execute({
      sql: `SELECT id, course_id, lesson_id, station_id, block_id, block_type,
                   attempts_before_pass, wrong_count, is_correct, error_kind, cairo_date, created_at
            FROM friction_events
            WHERE user_id = ?
            ORDER BY created_at ASC, id ASC`,
      args: [userId],
    }),
    client.execute({
      sql: `SELECT card_id, course_id, box, status, review_count, station_id, updated_at
            FROM flashcard_state
            WHERE user_id = ?
            ORDER BY updated_at DESC, card_id ASC`,
      args: [userId],
    }),
    getUserById(userId, client),
  ]);

  if (!user) {
    throw new Error('Authenticated user was not found during sync.');
  }

  const learningEvents: LearningEvent[] = eventsRes.rows.map((row) => {
    const lessonId = String(row.lesson_id);
    const stationId = row.station_id ? String(row.station_id) : undefined;
    const createdAt = safeRowTimestamp(row.created_at);
    return {
      eventId: String(row.event_id),
      courseId: resolveSyncCourseId(row.course_id, stationId, lessonId),
      type: String(row.type) as LearningEventType,
      lessonId,
      stationId,
      payloadJson: String(row.payload_json),
      cairoDate: safeRowCairoDate(row.cairo_date, createdAt),
      createdAt,
    };
  });

  const frictionEvents: ServerFrictionDTO[] = frictionRes.rows.map((row) => {
    const idStr = String(row.id);
    const attemptCount = Number(row.attempts_before_pass ?? 1);
    const wrongCount = Number(row.wrong_count ?? 0);
    const lessonId = String(row.lesson_id);
    const stationId = row.station_id ? String(row.station_id) : undefined;
    const createdAt = safeRowTimestamp(row.created_at);
    return {
      idString: idStr,
      eventId: idStr,
      courseId: resolveSyncCourseId(row.course_id, stationId, lessonId),
      lessonId,
      stationId,
      blockId: String(row.block_id),
      blockType: String(row.block_type) as BlockType | 'quiz',
      attemptCount,
      attemptsBeforePass: attemptCount,
      wrongCount,
      isCorrect: Number(row.is_correct ?? (wrongCount === 0 ? 1 : 0)) === 1,
      errorKind: row.error_kind ? String(row.error_kind) : undefined,
      cairoDate: safeRowCairoDate(row.cairo_date, createdAt),
      createdAt,
    };
  });

  const flashcardStates: ServerFlashcardStateDTO[] = flashcardsRes.rows.map((row) => {
    const stationId = row.station_id ? String(row.station_id) : undefined;
    const cardId = String(row.card_id);
    return {
      cardId,
      courseId: resolveSyncCourseId(row.course_id, stationId, undefined, cardId),
      box: Number(row.box ?? 1),
      status: row.status === 'known' ? 'known' : 'review_again',
      reviewCount: Number(row.review_count ?? 0),
      stationId,
      updatedAt: safeRowTimestamp(row.updated_at),
    };
  });

  return {
    ok: true,
    user,
    syncedAt: Date.now(),
    learningEvents,
    frictionEvents,
    flashcardStates,
    ...rejectionMeta,
  };
}

function isSqliteBusyError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = (err as { code?: unknown }).code;
  if (code === 'SQLITE_BUSY') return true;
  const msg = (err as { message?: unknown }).message;
  return typeof msg === 'string' && /SQLITE_BUSY|database is locked/i.test(msg);
}

const activationTxQueue = new WeakMap<Client, Promise<void>>();

/**
 * Serializes activation write transactions per libSQL Client so concurrent calls
 * on the same pooled SQLite client do not collide on SQLITE_BUSY.
 */
async function withClientActivationLock<T>(
  client: Client,
  fn: () => Promise<T>,
): Promise<T> {
  const prev = activationTxQueue.get(client) ?? Promise.resolve();
  let release!: () => void;
  const current = new Promise<void>((resolve) => {
    release = resolve;
  });
  const tail = prev.catch(() => undefined).then(() => current);
  activationTxQueue.set(client, tail);
  await prev.catch(() => undefined);
  try {
    return await fn();
  } finally {
    release();
    if (activationTxQueue.get(client) === tail) {
      activationTxQueue.delete(client);
    }
  }
}

/**
 * Redeems an activation code for an authenticated user and upgrades their tier to 'premium'.
 */
export async function redeemUserActivationCode(
  userId: string,
  rawCode: unknown,
  clientOverride?: Client,
): Promise<ActivateServerResult> {
  const code = typeof rawCode === 'string' ? rawCode.trim().toUpperCase() : '';
  if (!code) {
    return {
      ok: false,
      status: 400,
      user: null,
      error: 'من فضلك أدخل كود التفعيل أولًا.',
    };
  }
  if (code.length > MAX_ACTIVATION_CODE_LENGTH) {
    return {
      ok: false,
      status: 400,
      user: null,
      error: 'كود التفعيل طويل جدًا.',
    };
  }

  const client = await ensureSchema(clientOverride);
  const existingUser = await getUserById(userId, client);
  if (!existingUser) {
    return {
      ok: false,
      status: 404,
      user: null,
      error: 'الحساب غير موجود.',
    };
  }

  const codeRes = await client.execute({
    sql: `SELECT code, plan, max_uses, used_count, expires_at
          FROM activation_codes
          WHERE code = ?
          LIMIT 1`,
    args: [code],
  });

  const codeRow = codeRes.rows[0] as Record<string, unknown> | undefined;
  if (!codeRow) {
    return {
      ok: false,
      status: 404,
      user: existingUser,
      error: 'كود التفعيل غير صحيح أو غير موجود.',
    };
  }

  const now = Date.now();
  if (codeRow.expires_at !== null && codeRow.expires_at !== undefined) {
    const expiresAt = Number(codeRow.expires_at);
    if (Number.isFinite(expiresAt) && expiresAt <= now) {
      return {
        ok: false,
        status: 400,
        user: existingUser,
        error: 'انتهت صلاحية كود التفعيل.',
      };
    }
  }

  if (existingUser.tier === 'premium') {
    return {
      ok: true,
      status: 200,
      user: existingUser,
      tier: 'premium',
      plan: String(codeRow.plan ?? 'premium'),
      alreadyActive: true,
      message: 'النسخة الكاملة مفعّلة بالفعل على حسابك!',
    };
  }

  const earlyResult = await withClientActivationLock<ActivateServerResult | null>(
    client,
    async () => {
      const maxAttempts = 12;
      for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        let tx: Awaited<ReturnType<Client['transaction']>> | null = null;
        try {
          const attemptNow = Date.now();
          if (codeRow.expires_at !== null && codeRow.expires_at !== undefined) {
            const expiresAt = Number(codeRow.expires_at);
            if (Number.isFinite(expiresAt) && expiresAt <= attemptNow) {
              return {
                ok: false,
                status: 400,
                user: existingUser,
                error: 'انتهت صلاحية كود التفعيل.',
              };
            }
          }

          tx = await client.transaction('write');
          const updateUser = await tx.execute({
            sql: `UPDATE users SET tier = 'premium' WHERE id = ? AND tier != 'premium'`,
            args: [userId],
          });

          if (updateUser.rowsAffected !== 1) {
            await tx.rollback();
            const latestUser = await getUserById(userId, client);
            if (latestUser?.tier === 'premium') {
              return {
                ok: true,
                status: 200,
                user: latestUser,
                tier: 'premium',
                plan: String(codeRow.plan ?? 'premium'),
                alreadyActive: true,
                message: 'النسخة الكاملة مفعّلة بالفعل على حسابك!',
              };
            }
            return {
              ok: false,
              status: 404,
              user: null,
              error: 'الحساب غير موجود.',
            };
          }

          const updateCode = await tx.execute({
            sql: `UPDATE activation_codes
                  SET used_count = used_count + 1
                  WHERE code = ?
                    AND used_count < max_uses
                    AND (expires_at IS NULL OR expires_at > ?)`,
            args: [code, attemptNow],
          });

          if (updateCode.rowsAffected !== 1) {
            await tx.rollback();
            return {
              ok: false,
              status: 400,
              user: existingUser,
              error: 'تم استنفاد الحد الأقصى لاستخدام هذا الكود.',
            };
          }

          await tx.commit();
          return null;
        } catch (err) {
          if (tx) {
            try {
              await tx.rollback();
            } catch {
              // Ignore rollback errors
            }
          }
          if (isSqliteBusyError(err) && attempt < maxAttempts) {
            const jitterMs = Math.floor(Math.random() * 25);
            await new Promise((resolve) =>
              setTimeout(resolve, 15 * attempt + jitterMs),
            );
            continue;
          }
          throw err;
        }
      }
      return null;
    },
  );

  if (earlyResult) {
    return earlyResult;
  }

  const updatedUser = await getUserById(userId, client);
  return {
    ok: true,
    status: 200,
    user: updatedUser,
    tier: 'premium',
    plan: String(codeRow.plan ?? 'premium'),
    message: 'تم تفعيل النسخة الكاملة بنجاح! كل المحتوى متاح لك الآن.',
  };
}

interface NormalizedAnonymousFrictionItem {
  courseId: string;
  lessonId: string;
  blockId: string;
  blockType: string;
  attempts: number;
  wrong: number;
}

function normalizeAnonymousFrictionItem(
  raw: unknown,
): NormalizedAnonymousFrictionItem | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }
  const item = raw as Record<string, unknown>;
  if (
    typeof item.lessonId !== 'string' ||
    typeof item.blockId !== 'string' ||
    typeof item.blockType !== 'string'
  ) {
    return null;
  }

  const lessonId = item.lessonId.trim();
  const blockId = item.blockId.trim();
  const blockType = item.blockType.trim();
  if (
    !isSafeCurriculumId(lessonId) ||
    !isSafeBlockId(blockId) ||
    !TRACKABLE_BLOCK_TYPES.has(blockType as BlockType | 'quiz')
  ) {
    return null;
  }

  let courseId: string | null;
  if (item.courseId === undefined) {
    courseId = inferCourseIdFromIds(undefined, lessonId) ?? DEFAULT_COURSE_ID;
  } else if (typeof item.courseId !== 'string') {
    return null;
  } else {
    courseId = resolveBackupCourseId(item.courseId, undefined, lessonId);
  }
  if (!courseId) return null;

  if (item.isCorrect !== undefined && typeof item.isCorrect !== 'boolean') {
    return null;
  }

  let attempts = 1;
  if (item.attempts !== undefined) {
    if (typeof item.attempts !== 'number' || !Number.isFinite(item.attempts)) {
      return null;
    }
    attempts = Math.max(1, Math.min(MAX_FRICTION_ATTEMPTS, Math.trunc(item.attempts)));
  }

  let wrong = item.isCorrect === false ? 1 : 0;
  if (item.wrongCount !== undefined) {
    if (typeof item.wrongCount !== 'number' || !Number.isFinite(item.wrongCount)) {
      return null;
    }
    wrong = Math.max(0, Math.min(attempts, Math.trunc(item.wrongCount)));
  }

  return {
    courseId,
    lessonId,
    blockId,
    blockType,
    attempts,
    wrong,
  };
}

/**
 * Increments anonymous per-block friction counters without storing any PII.
 */
export async function recordAnonymousFrictionBatch(
  items: AnonymousFrictionPayloadItem[],
  clientOverride?: Client,
): Promise<{ ok: boolean; status: number; recorded: number; error?: string }> {
  if (!Array.isArray(items) || items.length === 0 || items.length > TELEMETRY_MAX_ITEMS) {
    return {
      ok: false,
      status: 400,
      recorded: 0,
      error: 'بيانات التعثر المجهولة غير صالحة.',
    };
  }

  const now = Date.now();
  const statements: InStatement[] = [];

  for (const rawItem of items) {
    const item = normalizeAnonymousFrictionItem(rawItem);
    if (!item) {
      return {
        ok: false,
        status: 400,
        recorded: 0,
        error: 'بيانات التعثر المجهولة غير صالحة.',
      };
    }

    statements.push({
      sql: `INSERT INTO anonymous_friction_stats (
              course_id, lesson_id, block_id, block_type, total_attempts, total_wrong, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(course_id, lesson_id, block_id) DO UPDATE SET
              block_type = excluded.block_type,
              total_attempts = anonymous_friction_stats.total_attempts + excluded.total_attempts,
              total_wrong = anonymous_friction_stats.total_wrong + excluded.total_wrong,
              updated_at = excluded.updated_at`,
      args: [
        item.courseId,
        item.lessonId,
        item.blockId,
        item.blockType,
        item.attempts,
        item.wrong,
        now,
      ],
    });
  }

  const client = await ensureSchema(clientOverride);
  await client.batch(statements, 'write');

  return { ok: true, status: 200, recorded: statements.length };
}
