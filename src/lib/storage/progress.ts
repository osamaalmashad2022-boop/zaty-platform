import type {
  ActivityAttemptPayload,
  BadgeId,
  BadgeStatus,
  BlockType,
  CachedLessonRecord,
  CardViewedPayload,
  CoursePack,
  CourseProgressSummary,
  FlashcardReviewState,
  FlashcardReviewedPayload,
  FrictionEvent,
  FrictionSummary,
  LastVisitedPointer,
  LearnerStats,
  LearningEvent,
  LearningEventType,
  LessonCompletedPayload,
  LessonPack,
  LessonProgressSummary,
  LessonTile,
  QuizAttemptSummary,
  QuizSubmittedPayload,
  SectionProgressSummary,
  StationProgressSummary,
  StationUnlockedPayload,
} from '@/types/curriculum';
import { isValidLessonTile } from '@/content/validation';
import { getDb, isIndexedDbAvailable, type IctDatabase } from './db';

export const DEFAULT_COURSE_ID = 'prep3-term1';
export const ACTIVE_PHASE1_COURSE_ID = 'prep3-term1-science';
export const TERM2_COURSE_ID = 'prep3-term2-ict';
export const SCIENCE_PHASE1_COURSE_ID = 'prep3-term1-science';
export const ICT_TERM1_COURSE_ID = 'prep3-term1-ict';
export const MATH_TERM1_COURSE_ID = 'prep3-term1-math';
export const SOCIAL_TERM1_COURSE_ID = 'prep3-term1-social';
export const ARABIC_TERM1_COURSE_ID = 'prep3-term1-arabic';
export const ENGLISH_TERM1_COURSE_ID = 'prep3-term1-english';

const COURSE_ID_PREFIX_TABLE: ReadonlyArray<readonly [RegExp, string]> = [
  [/^sci-(?:p3t1|fc)-/i, SCIENCE_PHASE1_COURSE_ID],
  [/^ict-(?:p3t1|fc)-/i, ICT_TERM1_COURSE_ID],
  [/^math-(?:p3t1|fc)-/i, MATH_TERM1_COURSE_ID],
  [/^soc-(?:p3t1|fc)-/i, SOCIAL_TERM1_COURSE_ID],
  [/^ar-(?:p3t1|fc)-/i, ARABIC_TERM1_COURSE_ID],
  [/^en-(?:p3t1|fc)-/i, ENGLISH_TERM1_COURSE_ID],
];

function matchCourseIdPrefix(value?: string | null): string | null {
  const trimmed = typeof value === 'string' ? value.trim() : '';
  if (!trimmed) return null;
  for (const [pattern, courseId] of COURSE_ID_PREFIX_TABLE) {
    if (pattern.test(trimmed)) return courseId;
  }
  return null;
}

const BACKUP_PREFIX = 'SL1:';
const REFLECTION_PREF_PREFIX = 'reflection:';
const REFLECTION_LS_PREFIX = 'zaty_reflection_';
const LAST_VISITED_PREF_PREFIX = 'last_visited_';
const MAX_REFLECTION_LENGTH = 4000;

export const VALID_LEARNING_EVENT_TYPES: ReadonlySet<LearningEventType> = new Set([
  'card_viewed',
  'lesson_completed',
  'quiz_submitted',
  'flashcard_reviewed',
  'activity_attempt',
  'station_unlocked',
]);

export const VALID_BLOCK_TYPES: ReadonlySet<BlockType | 'quiz'> = new Set([
  // Phase 1 Mindsmith tiles
  'heroBanner',
  'richText',
  'imageTile',
  'mediaPlayer',
  'dataTable',
  'accordion',
  'tabs',
  'staircaseList',
  'checklist',
  'flashcards',
  'sortingBuckets',
  'matchingPairs',
  'mcqQuestion',
  'shortAnswer',
  'reflectionRecall',
  // Legacy ICT block identifiers (preserved for sync/backup compatibility)
  'heroHook',
  'listBlock',
  'imageBlock',
  'codeView',
  'workedExample',
  'processStepper',
  'tableBlock',
  'accordionBlock',
  'flipCards',
  'comparisonTabs',
  'calloutWarning',
  'quizQuestion',
  'orderFlowBuilder',
  'codeLab',
  'predictOutput',
  'spotBug',
  'interactiveSim',
  'quiz',
]);

export const NON_TRACKABLE_DISPLAY_BLOCK_TYPES: ReadonlySet<BlockType | 'quiz'> = new Set([
  'codeView',
  'workedExample',
]);

export const TRACKABLE_BLOCK_TYPES: ReadonlySet<BlockType | 'quiz'> = new Set(
  Array.from(VALID_BLOCK_TYPES).filter((t) => !NON_TRACKABLE_DISPLAY_BLOCK_TYPES.has(t)),
);

export function canonicalCourseId(courseId?: string | null): string {
  const trimmed = typeof courseId === 'string' ? courseId.trim() : '';
  if (!trimmed) return DEFAULT_COURSE_ID;
  if (trimmed === 'prep3-term2' || trimmed === 'prep3-term2-ict' || trimmed === 'term-2') {
    return TERM2_COURSE_ID;
  }
  if (trimmed === 'prep3-term1' || trimmed === 'term-1') {
    return DEFAULT_COURSE_ID;
  }
  return trimmed;
}

export const normalizeCourseId = canonicalCourseId;

export function resolveCourseIdForStation(stationId?: string | null): string {
  const trimmed = typeof stationId === 'string' ? stationId.trim() : '';
  const matched = matchCourseIdPrefix(trimmed);
  if (matched) return matched;
  const match = /^station-(\d+)$/i.exec(trimmed);
  if (match) {
    const num = Number.parseInt(match[1], 10);
    if (num >= 10 && num <= 15) return TERM2_COURSE_ID;
    if (num >= 1 && num <= 9) return DEFAULT_COURSE_ID;
  }
  return DEFAULT_COURSE_ID;
}

export function resolveCourseIdForLesson(lessonId?: string | null): string {
  const trimmed = typeof lessonId === 'string' ? lessonId.trim() : '';
  const matched = matchCourseIdPrefix(trimmed);
  if (matched) return matched;
  const lessonMatch = /^(\d+)\./.exec(trimmed);
  if (lessonMatch) {
    const stationNum = Number.parseInt(lessonMatch[1], 10);
    if (stationNum >= 10 && stationNum <= 15) return TERM2_COURSE_ID;
    if (stationNum >= 1 && stationNum <= 9) return DEFAULT_COURSE_ID;
  }
  if (/^station-\d+$/i.test(trimmed)) {
    return resolveCourseIdForStation(trimmed);
  }
  return DEFAULT_COURSE_ID;
}

export function inferCourseIdFromIds(
  stationId?: string | null,
  lessonId?: string | null,
  cardId?: string | null,
): string | null {
  const lsTrimmed = typeof lessonId === 'string' ? lessonId.trim() : '';
  const lsMatched = matchCourseIdPrefix(lsTrimmed);
  if (lsMatched) return lsMatched;

  const stTrimmed = typeof stationId === 'string' ? stationId.trim() : '';
  const stMatched = matchCourseIdPrefix(stTrimmed);
  if (stMatched) return stMatched;

  const cardMatched = matchCourseIdPrefix(cardId);
  if (cardMatched) return cardMatched;

  const stMatch = /^station-(\d+)$/i.exec(stTrimmed);
  if (stMatch) {
    const num = Number.parseInt(stMatch[1], 10);
    if (num >= 10 && num <= 15) return TERM2_COURSE_ID;
    if (num >= 1 && num <= 9) return DEFAULT_COURSE_ID;
  }

  const lsMatch = /^(\d+)\./.exec(lsTrimmed);
  if (lsMatch) {
    const num = Number.parseInt(lsMatch[1], 10);
    if (num >= 10 && num <= 15) return TERM2_COURSE_ID;
    if (num >= 1 && num <= 9) return DEFAULT_COURSE_ID;
  }
  const lsStMatch = /^station-(\d+)$/i.exec(lsTrimmed);
  if (lsStMatch) {
    const num = Number.parseInt(lsStMatch[1], 10);
    if (num >= 10 && num <= 15) return TERM2_COURSE_ID;
    if (num >= 1 && num <= 9) return DEFAULT_COURSE_ID;
  }

  return null;
}

export interface CurriculumTopology {
  stationLessons: Record<string, string[]>;
  unit1Stations: string[];
  allStations: string[];
}

export const PREP3_TERM1_TOPOLOGY: CurriculumTopology = {
  stationLessons: {
    'station-1': ['1.1', '1.2', '1.3', '1.4', '1.5'],
    'station-2': ['2.1', '2.2', '2.3', '2.4'],
    'station-3': ['3.1', '3.2', '3.3', '3.4'],
    'station-4': ['4.1', '4.2', '4.3'],
    'station-5': ['5.1', '5.2', '5.3'],
    'station-6': ['6.1', '6.2', '6.3'],
    'station-7': ['7.1', '7.2'],
    'station-8': ['8.1', '8.2'],
    'station-9': ['9.1', '9.2', '9.3'],
  },
  unit1Stations: ['station-1', 'station-2', 'station-3', 'station-4', 'station-5'],
  allStations: [
    'station-1',
    'station-2',
    'station-3',
    'station-4',
    'station-5',
    'station-6',
    'station-7',
    'station-8',
    'station-9',
  ],
};

export const PREP3_TERM2_TOPOLOGY: CurriculumTopology = {
  stationLessons: {
    'station-10': ['10.1', '10.2', '10.3'],
    'station-11': ['11.1', '11.2', '11.3'],
    'station-12': ['12.1', '12.2', '12.3'],
    'station-13': ['13.1', '13.2', '13.3'],
    'station-14': ['14.1', '14.2', '14.3'],
    'station-15': ['15.1', '15.2', '15.3'],
  },
  unit1Stations: ['station-10', 'station-11', 'station-12'],
  allStations: [
    'station-10',
    'station-11',
    'station-12',
    'station-13',
    'station-14',
    'station-15',
  ],
};

export function getTopologyForCourse(courseId?: string): CurriculumTopology {
  const normalized = canonicalCourseId(courseId);
  if (normalized === TERM2_COURSE_ID) {
    return PREP3_TERM2_TOPOLOGY;
  }
  return PREP3_TERM1_TOPOLOGY;
}

export interface BadgeDefinition {
  id: BadgeId;
  title: string;
  description: string;
  icon: string;
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first_lesson',
    title: 'بداية المتعلم',
    description: 'أكمل أول درس لك في المنصة',
    icon: 'Rocket',
  },
  {
    id: 'first_station',
    title: 'أول وحدة',
    description: 'أنهِ جميع دروس أول محطة كاملة',
    icon: 'Flag',
  },
  {
    id: 'perfect_quiz',
    title: 'علامة كاملة',
    description: 'احصل على ١٠٠٪ في اختبار وحدة أو تقييم',
    icon: 'Award',
  },
  {
    id: 'streak_3',
    title: '3 أيام متتالية',
    description: 'حافظ على المذاكرة ٣ أيام متتالية بتوقيت القاهرة',
    icon: 'Flame',
  },
  {
    id: 'unit_1_hero',
    title: 'بطل الوحدة الأولى',
    description: 'أكمل جميع دروس الوحدة الأولى',
    icon: 'Trophy',
  },
  {
    id: 'term_1_complete',
    title: 'ختام الترم الأول',
    description: 'أكمل جميع دروس الترم الأول',
    icon: 'Crown',
  },
];

export function getBadgeDefinitions(
  topology: CurriculumTopology = PREP3_TERM1_TOPOLOGY,
  courseId?: string,
): BadgeDefinition[] {
  const isTerm2 =
    (courseId ? canonicalCourseId(courseId) === TERM2_COURSE_ID : false) ||
    topology === PREP3_TERM2_TOPOLOGY ||
    topology.allStations.includes('station-10');

  if (!isTerm2) {
    return BADGE_DEFINITIONS;
  }

  return BADGE_DEFINITIONS.map((def) => {
    if (def.id === 'unit_1_hero') {
      return {
        ...def,
        title: 'بطل الوحدة الثالثة',
        description: 'أكمل جميع دروس الوحدة الثالثة',
      };
    }
    if (def.id === 'term_1_complete') {
      return {
        ...def,
        title: 'ختام الترم الثاني',
        description: 'أكمل جميع دروس الترم الثاني',
      };
    }
    return def;
  });
}

// ---------------------------------------------------------------------------
// Date, ID & Safety Helpers
// ---------------------------------------------------------------------------

export function getCairoDate(timestamp: number | Date = Date.now()): string {
  const dateObj = timestamp instanceof Date ? timestamp : new Date(timestamp);
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Cairo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const parts = formatter.formatToParts(dateObj);
  const year = parts.find((p) => p.type === 'year')?.value ?? '1970';
  const month = parts.find((p) => p.type === 'month')?.value ?? '01';
  const day = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${year}-${month}-${day}`;
}

export const getCairoDateString = getCairoDate;

export function addDaysToCairoDate(cairoDate: string, deltaDays: number): string {
  const [y, m, d] = cairoDate.split('-').map((n) => Number.parseInt(n, 10));
  const next = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const year = String(next.getUTCFullYear()).padStart(4, '0');
  const month = String(next.getUTCMonth() + 1).padStart(2, '0');
  const day = String(next.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createEventId(prefix = 'evt'): string {
  if (
    typeof globalThis.crypto !== 'undefined' &&
    typeof globalThis.crypto.randomUUID === 'function'
  ) {
    return `${prefix}_${globalThis.crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function safeParseJson<T>(raw: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function resolveDb(dbOverride?: IctDatabase): IctDatabase {
  return dbOverride ?? getDb();
}

const MAX_IMPORTED_METRIC_VALUE = 1_000_000;
const MAX_IMPORTED_XP_AWARDED = 100_000;
const MAX_TOTAL_XP = 1_000_000_000;
export const MAX_TIMESTAMP_MS = 8_640_000_000_000_000;

export function isValidTimestampMs(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= MAX_TIMESTAMP_MS
  );
}

export const FORBIDDEN_PROTOTYPE_KEYS = new Set([
  '__proto__',
  'constructor',
  'prototype',
  'toString',
  'valueOf',
  'hasOwnProperty',
  'toLocaleString',
  'isPrototypeOf',
  'propertyIsEnumerable',
  '__defineGetter__',
  '__defineSetter__',
  '__lookupGetter__',
  '__lookupSetter__',
]);

const KNOWN_BACKUP_COURSE_IDS = new Set([
  'prep3-term1',
  'prep3-term2',
  'prep3-term2-ict',
  'term-1',
  'term-2',
  SCIENCE_PHASE1_COURSE_ID,
  ICT_TERM1_COURSE_ID,
  MATH_TERM1_COURSE_ID,
  SOCIAL_TERM1_COURSE_ID,
  ARABIC_TERM1_COURSE_ID,
  ENGLISH_TERM1_COURSE_ID,
]);

const MAX_BACKUP_CODE_LENGTH = 2_000_000;
const MAX_BACKUP_EVENTS = 10_000;
const MAX_PAYLOAD_JSON_BYTES = 16_384;
const SAFE_EVENT_ID_RE = /^[a-zA-Z0-9._:-]{1,128}$/;
const SAFE_CURRICULUM_ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/;
const SAFE_BLOCK_ID_RE = /^[a-zA-Z0-9._:-]{1,64}$/;
const CAIRO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function sanitizeJsonValue(value: unknown): unknown {
  if (
    value === null ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(sanitizeJsonValue);
  }
  if (typeof value === 'object') {
    const out = Object.create(null) as Record<string, unknown>;
    for (const [k, v] of Object.entries(value)) {
      if (FORBIDDEN_PROTOTYPE_KEYS.has(k) || v === undefined) continue;
      out[k] = sanitizeJsonValue(v);
    }
    return out;
  }
  return undefined;
}

export function sanitizePlainObject(
  input: Record<string, unknown>,
): Record<string, unknown> {
  return sanitizeJsonValue(input) as Record<string, unknown>;
}

export function isSafeEventId(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    SAFE_EVENT_ID_RE.test(value) &&
    !FORBIDDEN_PROTOTYPE_KEYS.has(value)
  );
}

export function isSafeCurriculumId(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    SAFE_CURRICULUM_ID_RE.test(value) &&
    !FORBIDDEN_PROTOTYPE_KEYS.has(value)
  );
}

export function isSafeBlockId(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    SAFE_BLOCK_ID_RE.test(value) &&
    !FORBIDDEN_PROTOTYPE_KEYS.has(value)
  );
}

export function resolveBackupCourseId(
  rawCourseId: unknown,
  stationId?: string,
  lessonId?: string,
  cardId?: string,
): string | null {
  if (rawCourseId === undefined || rawCourseId === null) {
    return inferCourseIdFromIds(stationId, lessonId, cardId) ?? DEFAULT_COURSE_ID;
  }
  if (typeof rawCourseId !== 'string') {
    return null;
  }
  const trimmed = rawCourseId.trim();
  if (!trimmed) {
    return inferCourseIdFromIds(stationId, lessonId, cardId) ?? DEFAULT_COURSE_ID;
  }
  if (FORBIDDEN_PROTOTYPE_KEYS.has(trimmed) || !KNOWN_BACKUP_COURSE_IDS.has(trimmed)) {
    return null;
  }
  return canonicalCourseId(trimmed);
}

export function isValidCairoDate(value: unknown): value is string {
  if (typeof value !== 'string' || !CAIRO_DATE_RE.test(value)) {
    return false;
  }
  const [y, m, d] = value.split('-').map((n) => Number.parseInt(n, 10));
  if (m < 1 || m > 12 || d < 1 || d > 31) {
    return false;
  }
  const probe = new Date(Date.UTC(y, m - 1, d));
  return (
    probe.getUTCFullYear() === y &&
    probe.getUTCMonth() + 1 === m &&
    probe.getUTCDate() === d
  );
}

export function sanitizeErrorKind(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const cleaned = value
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, 64);
  return cleaned || undefined;
}

// ---------------------------------------------------------------------------
// Weak Spots & CoursePack Progress Derivation (Phase 1 Mindsmith Engine)
// ---------------------------------------------------------------------------

export function deriveWeakSpots(frictionEvents: FrictionEvent[]): FrictionSummary[] {
  const uniqueMap = new Map<string, FrictionEvent>();
  for (const event of frictionEvents) {
    if (!uniqueMap.has(event.eventId)) {
      uniqueMap.set(event.eventId, event);
    }
  }

  const ordered = Array.from(uniqueMap.values()).sort((a, b) => a.createdAt - b.createdAt);
  const grouped = new Map<string, FrictionSummary>();

  for (const event of ordered) {
    const key = `${event.lessonId}::${event.blockId}`;
    const current = grouped.get(key) ?? {
      lessonId: event.lessonId,
      stationId: event.stationId,
      blockId: event.blockId,
      blockType: event.blockType,
      wrongAttempts: 0,
      totalAttempts: 0,
      lastErrorKind: undefined,
    };

    current.totalAttempts += 1;
    if (!event.isCorrect) {
      current.wrongAttempts += 1;
      if (event.errorKind) {
        current.lastErrorKind = event.errorKind;
      }
    }
    if (event.stationId) {
      current.stationId = event.stationId;
    }
    grouped.set(key, current);
  }

  return Array.from(grouped.values())
    .filter((item) => item.wrongAttempts > 0)
    .sort((a, b) => {
      if (b.wrongAttempts !== a.wrongAttempts) {
        return b.wrongAttempts - a.wrongAttempts;
      }
      return b.totalAttempts - a.totalAttempts;
    });
}

export function isTrackedTile(tile: LessonTile): boolean {
  if (NON_TRACKABLE_DISPLAY_BLOCK_TYPES.has(tile.type)) return false;
  if (!isValidLessonTile(tile)) return false;
  if (tile.trackProgress === false) return false;
  if (tile.trackProgress === true) return true;
  if (tile.type === 'shortAnswer') {
    return !tile.data.ungraded;
  }
  return (
    tile.type === 'mcqQuestion' ||
    tile.type === 'sortingBuckets' ||
    tile.type === 'matchingPairs' ||
    tile.type === 'predictOutput' ||
    tile.type === 'spotBug' ||
    tile.type === 'orderFlowBuilder' ||
    tile.type === 'codeLab' ||
    tile.type === 'interactiveSim'
  );
}

export function deriveCourseProgressSummary(
  coursePack: CoursePack,
  events: LearningEvent[],
  frictionEvents: FrictionEvent[] = [],
  storedLastVisited?: LastVisitedPointer | null,
): CourseProgressSummary {
  const targetCourseId = canonicalCourseId(coursePack.courseId || coursePack.id);
  const filteredEvents = events.filter(
    (e) =>
      canonicalCourseId(
        e.courseId ?? inferCourseIdFromIds(e.stationId, e.lessonId) ?? DEFAULT_COURSE_ID,
      ) === targetCourseId,
  );
  const filteredFriction = frictionEvents.filter(
    (f) =>
      canonicalCourseId(
        f.courseId ?? inferCourseIdFromIds(f.stationId, f.lessonId) ?? DEFAULT_COURSE_ID,
      ) === targetCourseId,
  );

  const dedupedEvents = new Map<string, LearningEvent>();
  for (const evt of filteredEvents) {
    if (!dedupedEvents.has(evt.eventId)) {
      dedupedEvents.set(evt.eventId, evt);
    }
  }
  const orderedEvents = Array.from(dedupedEvents.values()).sort((a, b) => {
    if (a.createdAt !== b.createdAt) return a.createdAt - b.createdAt;
    return a.eventId.localeCompare(b.eventId);
  });

  const visitedSectionsByLesson = new Map<string, Set<string>>();
  const completedTilesByLesson = new Map<string, Set<string>>();
  const completedLessonSet = new Set<string>();
  const flashcardStates: Record<string, FlashcardReviewState> = Object.create(null);
  let latestEventVisited: LastVisitedPointer | null = null;

  for (const evt of orderedEvents) {
    if (evt.type === 'card_viewed') {
      const payload = safeParseJson<CardViewedPayload>(evt.payloadJson);
      if (!payload || typeof payload.cardId !== 'string' || !payload.cardId) continue;
      let set = visitedSectionsByLesson.get(evt.lessonId);
      if (!set) {
        set = new Set<string>();
        visitedSectionsByLesson.set(evt.lessonId, set);
      }
      set.add(payload.cardId);
      latestEventVisited = {
        courseId: targetCourseId,
        lessonId: evt.lessonId,
        sectionId: payload.cardId,
        updatedAt: evt.createdAt,
      };
    } else if (evt.type === 'activity_attempt') {
      const payload = safeParseJson<ActivityAttemptPayload>(evt.payloadJson);
      if (!payload || typeof payload.blockId !== 'string' || !payload.blockId) continue;
      if (payload.isCorrect) {
        let set = completedTilesByLesson.get(evt.lessonId);
        if (!set) {
          set = new Set<string>();
          completedTilesByLesson.set(evt.lessonId, set);
        }
        set.add(payload.blockId);
      }
    } else if (evt.type === 'lesson_completed') {
      completedLessonSet.add(evt.lessonId);
    } else if (evt.type === 'flashcard_reviewed') {
      const payload = safeParseJson<FlashcardReviewedPayload>(evt.payloadJson);
      if (!payload || typeof payload.cardId !== 'string' || !payload.cardId) continue;
      const prev = Object.hasOwn(flashcardStates, payload.cardId)
        ? flashcardStates[payload.cardId]
        : undefined;
      flashcardStates[payload.cardId] = {
        cardId: payload.cardId,
        status: payload.result === 'known' ? 'known' : 'review_again',
        reviewCount: (prev?.reviewCount ?? 0) + 1,
        lastReviewedAt: evt.createdAt,
      };
    }
  }

  const allLessons = coursePack.units.flatMap((u) => u.lessons);
  const lessons: Record<string, LessonProgressSummary> = Object.create(null);
  let lessonPercentSum = 0;

  for (const lesson of allLessons) {
    const visitedSet = visitedSectionsByLesson.get(lesson.id) ?? new Set<string>();
    const completedTileSet = completedTilesByLesson.get(lesson.id) ?? new Set<string>();
    const sections: Record<string, SectionProgressSummary> = Object.create(null);

    let sectionPercentSum = 0;
    let visitedSectionsCount = 0;
    let lessonCompletedTracked = 0;
    let lessonTotalTracked = 0;

    for (const section of lesson.sections) {
      const trackedIds = Array.isArray(section.trackedTileIds)
        ? section.trackedTileIds
        : section.tiles.filter(isTrackedTile).map((t) => t.id);
      const totalTracked = trackedIds.length;
      const completedTracked = trackedIds.filter((id) =>
        completedTileSet.has(id),
      ).length;
      const visited = visitedSet.has(section.id);

      const rawPct =
        totalTracked === 0
          ? visited
            ? 100
            : 0
          : Math.round((((visited ? 1 : 0) + completedTracked) / (1 + totalTracked)) * 100);
      const percent = Math.max(0, Math.min(100, Number.isFinite(rawPct) ? rawPct : 0));

      sections[section.id] = {
        sectionId: section.id,
        visited,
        completedTrackedTiles: completedTracked,
        totalTrackedTiles: totalTracked,
        percent,
      };

      if (visited) visitedSectionsCount += 1;
      lessonCompletedTracked += completedTracked;
      lessonTotalTracked += totalTracked;
      sectionPercentSum += percent;
    }

    const totalSections = lesson.sections.length;
    const lessonPercent =
      totalSections > 0 ? Math.round(sectionPercentSum / totalSections) : 0;
    const isCompleted =
      completedLessonSet.has(lesson.id) ||
      (totalSections > 0 &&
        lesson.sections.every((s) => sections[s.id]?.percent === 100));

    lessons[lesson.id] = {
      lessonId: lesson.id,
      percent: lessonPercent,
      visitedSections: visitedSectionsCount,
      totalSections,
      completedTrackedTiles: lessonCompletedTracked,
      totalTrackedTiles: lessonTotalTracked,
      isCompleted,
      sections,
    };
    lessonPercentSum += lessonPercent;
  }

  const overallPercent =
    allLessons.length > 0 ? Math.round(lessonPercentSum / allLessons.length) : 0;

  const isValidPointer = (ptr: LastVisitedPointer | null | undefined): ptr is LastVisitedPointer => {
    if (!ptr) return false;
    const targetLesson = allLessons.find((l) => l.id === ptr.lessonId);
    if (!targetLesson) return false;
    return targetLesson.sections.some((s) => s.id === ptr.sectionId);
  };

  const lastVisited = isValidPointer(storedLastVisited)
    ? storedLastVisited
    : isValidPointer(latestEventVisited)
      ? latestEventVisited
      : null;

  return {
    courseId: targetCourseId,
    overallPercent,
    lessons,
    lastVisited,
    flashcardStates,
    weakSpots: deriveWeakSpots(filteredFriction),
  };
}

export async function getCourseProgressSummary(
  coursePack: CoursePack,
  dbOverride?: IctDatabase,
): Promise<CourseProgressSummary> {
  const targetCourseId = canonicalCourseId(coursePack.courseId || coursePack.id);
  if (!dbOverride && !isIndexedDbAvailable()) {
    return deriveCourseProgressSummary(coursePack, [], [], null);
  }
  const db = resolveDb(dbOverride);
  const [events, friction, lastVisitedPref] = await Promise.all([
    db.learningEvents.toArray(),
    db.frictionEvents.toArray(),
    db.preferences
      ? db.preferences.get(`${LAST_VISITED_PREF_PREFIX}${targetCourseId}`).catch(() => undefined)
      : Promise.resolve(undefined),
  ]);

  let storedLastVisited: LastVisitedPointer | null = null;
  if (lastVisitedPref?.value) {
    const parsed = safeParseJson<LastVisitedPointer>(lastVisitedPref.value);
    if (
      parsed &&
      typeof parsed.lessonId === 'string' &&
      typeof parsed.sectionId === 'string'
    ) {
      storedLastVisited = {
        courseId: targetCourseId,
        lessonId: parsed.lessonId,
        sectionId: parsed.sectionId,
        updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : lastVisitedPref.updatedAt,
      };
    }
  }

  return deriveCourseProgressSummary(coursePack, events, friction, storedLastVisited);
}

// ---------------------------------------------------------------------------
// Preserved Backend Compatibility Stats Derivation (syncAndAuth / cloudSync)
// ---------------------------------------------------------------------------

export function deriveLearnerStats(
  events: LearningEvent[],
  frictionEvents: FrictionEvent[] = [],
  options?:
    | string
    | {
        todayCairoDate?: string;
        topology?: CurriculumTopology;
        courseId?: string;
      },
  courseIdArg?: string,
): LearnerStats {
  const resolvedOptions =
    typeof options === 'string' ? { courseId: options } : (options ?? {});
  const rawCourseId = courseIdArg ?? resolvedOptions.courseId;
  const targetCourseId = rawCourseId ? canonicalCourseId(rawCourseId) : undefined;
  const topology =
    resolvedOptions.topology ?? getTopologyForCourse(targetCourseId);
  const todayCairoDate = isValidCairoDate(resolvedOptions.todayCairoDate)
    ? resolvedOptions.todayCairoDate
    : getCairoDate();

  const filteredEvents = targetCourseId
    ? events.filter(
        (e) => canonicalCourseId(e.courseId ?? DEFAULT_COURSE_ID) === targetCourseId,
      )
    : events;
  const filteredFriction = targetCourseId
    ? frictionEvents.filter(
        (f) => canonicalCourseId(f.courseId ?? DEFAULT_COURSE_ID) === targetCourseId,
      )
    : frictionEvents;

  const dedupedMap = new Map<string, LearningEvent>();
  for (const evt of filteredEvents) {
    if (!dedupedMap.has(evt.eventId)) {
      dedupedMap.set(evt.eventId, evt);
    }
  }

  const orderedEvents = Array.from(dedupedMap.values()).sort((a, b) => {
    if (a.createdAt !== b.createdAt) {
      return a.createdAt - b.createdAt;
    }
    return a.eventId.localeCompare(b.eventId);
  });

  let xp = 0;
  const addXp = (delta: number) => {
    if (Number.isFinite(delta) && delta > 0) {
      xp = Math.min(MAX_TOTAL_XP, xp + delta);
    }
  };
  const seenCardKeys = new Set<string>();
  const seenCorrectActivities = new Set<string>();
  const completedLessonSet = new Set<string>();
  const completedLessonTimes = new Map<string, number>();
  const todayCompletedLessons = new Set<string>();
  const flashcardDailyKeys = new Set<string>();

  const viewedCardsByLesson: Record<string, string[]> = Object.create(null);
  const lastCardIndexByLesson: Record<string, number> = Object.create(null);
  let lastLessonId: string | null = null;

  const quizHistory: QuizAttemptSummary[] = [];
  const flashcardStates: Record<string, FlashcardReviewState> = Object.create(null);
  const earlyUnlockedStations = new Set<string>();
  const activeDates = new Map<string, number>();

  let firstLessonCompletedAt: number | null = null;
  let firstPerfectQuizAt: number | null = null;

  for (const evt of orderedEvents) {
    if (evt.cairoDate && isValidCairoDate(evt.cairoDate)) {
      const existingDateAt = activeDates.get(evt.cairoDate);
      if (existingDateAt === undefined || evt.createdAt < existingDateAt) {
        activeDates.set(evt.cairoDate, evt.createdAt);
      }
    }

    switch (evt.type) {
      case 'card_viewed': {
        const payload = safeParseJson<CardViewedPayload>(evt.payloadJson);
        if (!payload || typeof payload.cardId !== 'string' || !payload.cardId) break;
        const cardKey = `${evt.lessonId}::${payload.cardId}`;
        if (!seenCardKeys.has(cardKey)) {
          seenCardKeys.add(cardKey);
          addXp(2);
        }
        if (!Object.hasOwn(viewedCardsByLesson, evt.lessonId)) {
          viewedCardsByLesson[evt.lessonId] = [];
        }
        if (!viewedCardsByLesson[evt.lessonId].includes(payload.cardId)) {
          viewedCardsByLesson[evt.lessonId].push(payload.cardId);
        }
        lastLessonId = evt.lessonId;
        if (
          typeof payload.cardIndex === 'number' &&
          Number.isFinite(payload.cardIndex) &&
          payload.cardIndex >= 0
        ) {
          lastCardIndexByLesson[evt.lessonId] = Math.min(
            payload.cardIndex,
            MAX_IMPORTED_METRIC_VALUE,
          );
        }
        break;
      }

      case 'activity_attempt': {
        const payload = safeParseJson<ActivityAttemptPayload>(evt.payloadJson);
        if (!payload || typeof payload.blockId !== 'string' || !payload.blockId) break;
        if (payload.isCorrect) {
          const actKey = `${evt.lessonId}::${payload.blockId}`;
          if (!seenCorrectActivities.has(actKey)) {
            seenCorrectActivities.add(actKey);
            addXp(5);
          }
        }
        break;
      }

      case 'lesson_completed': {
        const payload = safeParseJson<LessonCompletedPayload>(evt.payloadJson) ?? {};
        if (!completedLessonSet.has(evt.lessonId)) {
          completedLessonSet.add(evt.lessonId);
          completedLessonTimes.set(evt.lessonId, evt.createdAt);
          const xpAwarded =
            typeof payload.xpAwarded === 'number' &&
            Number.isFinite(payload.xpAwarded) &&
            payload.xpAwarded >= 0
              ? Math.min(payload.xpAwarded, MAX_IMPORTED_XP_AWARDED)
              : 30;
          addXp(xpAwarded);
          if (firstLessonCompletedAt === null) {
            firstLessonCompletedAt = evt.createdAt;
          }
        }
        if (evt.cairoDate === todayCairoDate) {
          todayCompletedLessons.add(evt.lessonId);
        }
        lastLessonId = evt.lessonId;
        break;
      }

      case 'quiz_submitted': {
        const payload = safeParseJson<QuizSubmittedPayload>(evt.payloadJson);
        if (!payload) break;
        if (
          typeof payload.score !== 'number' ||
          !Number.isFinite(payload.score) ||
          payload.score < 0 ||
          typeof payload.total !== 'number' ||
          !Number.isFinite(payload.total) ||
          payload.total < 0
        ) {
          break;
        }
        const safeTotal = Math.min(payload.total, MAX_IMPORTED_METRIC_VALUE);
        const safeScore = safeTotal > 0 ? Math.min(payload.score, safeTotal) : 0;
        const quizRatio = safeTotal > 0 ? safeScore / safeTotal : 0;
        const percentage =
          typeof payload.percentage === 'number' && Number.isFinite(payload.percentage)
            ? Math.max(0, Math.min(100, payload.percentage))
            : Math.round(quizRatio * 100);

        const isPerfect = payload.total > 0 && payload.score === payload.total;
        addXp(10 + safeScore * 2 + (isPerfect ? 15 : 0));

        if (isPerfect && firstPerfectQuizAt === null) {
          firstPerfectQuizAt = evt.createdAt;
        }

        let safeBreakdown: Record<string, { correct: number; total: number }> | undefined;
        if (
          payload.stationBreakdown &&
          typeof payload.stationBreakdown === 'object' &&
          !Array.isArray(payload.stationBreakdown)
        ) {
          const cleanedBreakdown: Record<string, { correct: number; total: number }> =
            Object.create(null);
          for (const [key, val] of Object.entries(payload.stationBreakdown)) {
            if (FORBIDDEN_PROTOTYPE_KEYS.has(key)) continue;
            if (val && typeof val === 'object' && !Array.isArray(val)) {
              const rawCorrect = (val as { correct?: unknown }).correct;
              const rawTotal = (val as { total?: unknown }).total;
              if (
                typeof rawCorrect === 'number' &&
                Number.isFinite(rawCorrect) &&
                rawCorrect >= 0 &&
                typeof rawTotal === 'number' &&
                Number.isFinite(rawTotal) &&
                rawTotal >= 0
              ) {
                const clampedTotal = Math.min(rawTotal, MAX_IMPORTED_METRIC_VALUE);
                const clampedCorrect =
                  clampedTotal > 0 ? Math.min(rawCorrect, clampedTotal) : 0;
                cleanedBreakdown[key] = {
                  correct: clampedCorrect,
                  total: clampedTotal,
                };
              }
            }
          }
          safeBreakdown = cleanedBreakdown;
        }

        const safeMode = payload.mode === 'exam' ? 'exam' : 'station';
        quizHistory.push({
          eventId: evt.eventId,
          mode: safeMode,
          stationId: typeof payload.stationId === 'string' ? payload.stationId : evt.stationId,
          score: safeScore,
          total: safeTotal,
          percentage,
          wrongMicroLessonIds: Array.isArray(payload.wrongMicroLessonIds)
            ? payload.wrongMicroLessonIds.filter((id): id is string => typeof id === 'string')
            : [],
          stationBreakdown: safeBreakdown,
          createdAt: evt.createdAt,
        });
        break;
      }

      case 'flashcard_reviewed': {
        const payload = safeParseJson<FlashcardReviewedPayload>(evt.payloadJson);
        if (!payload || typeof payload.cardId !== 'string' || !payload.cardId) break;
        const dailyKey = `${evt.cairoDate}::${payload.cardId}`;
        if (!flashcardDailyKeys.has(dailyKey)) {
          flashcardDailyKeys.add(dailyKey);
          addXp(2);
        }
        const prev = Object.hasOwn(flashcardStates, payload.cardId)
          ? flashcardStates[payload.cardId]
          : undefined;
        flashcardStates[payload.cardId] = {
          cardId: payload.cardId,
          status: payload.result === 'known' ? 'known' : 'review_again',
          reviewCount: (prev?.reviewCount ?? 0) + 1,
          lastReviewedAt: evt.createdAt,
        };
        break;
      }

      case 'station_unlocked': {
        const payload = safeParseJson<StationUnlockedPayload>(evt.payloadJson);
        const targetStation =
          typeof payload?.stationId === 'string' && payload.stationId
            ? payload.stationId
            : evt.stationId;
        if (targetStation) {
          earlyUnlockedStations.add(targetStation);
        }
        break;
      }
    }
  }

  const stationProgress: Record<string, StationProgressSummary> = Object.create(null);
  let firstStationCompletedAt: number | null = null;

  for (const stationId of topology.allStations) {
    const lessonIds = topology.stationLessons[stationId] ?? [];
    const completedInStation = lessonIds.filter((id) => completedLessonSet.has(id));
    const stationQuizzes = quizHistory.filter(
      (q) => q.mode === 'station' && q.stationId === stationId,
    );
    const bestQuizScore =
      stationQuizzes.length > 0
        ? Math.max(...stationQuizzes.map((q) => q.percentage))
        : null;
    const lastQuizScore =
      stationQuizzes.length > 0
        ? stationQuizzes[stationQuizzes.length - 1].percentage
        : null;

    stationProgress[stationId] = {
      stationId,
      completedLessons: completedInStation.length,
      totalLessons: lessonIds.length,
      completedLessonIds: completedInStation,
      bestQuizScore,
      lastQuizScore,
      earlyChallengeUnlocked: earlyUnlockedStations.has(stationId),
    };

    if (lessonIds.length > 0 && completedInStation.length === lessonIds.length) {
      const stationDoneAt = Math.max(
        ...lessonIds.map((id) => completedLessonTimes.get(id) ?? 0),
      );
      if (firstStationCompletedAt === null || stationDoneAt < firstStationCompletedAt) {
        firstStationCompletedAt = stationDoneAt;
      }
    }
  }

  const sortedDates = Array.from(activeDates.keys()).sort();
  let longestStreakDays = 0;
  let threeDayStreakAt: number | null = null;
  let currentRun = 0;
  let prevDate: string | null = null;

  for (const date of sortedDates) {
    if (prevDate !== null && addDaysToCairoDate(prevDate, 1) === date) {
      currentRun += 1;
    } else {
      currentRun = 1;
    }
    if (currentRun > longestStreakDays) {
      longestStreakDays = currentRun;
    }
    if (currentRun >= 3 && threeDayStreakAt === null) {
      threeDayStreakAt = activeDates.get(date) ?? null;
    }
    prevDate = date;
  }

  const yesterdayCairoDate = addDaysToCairoDate(todayCairoDate, -1);
  let streakDays = 0;
  let cursorDate: string | null = activeDates.has(todayCairoDate)
    ? todayCairoDate
    : activeDates.has(yesterdayCairoDate)
      ? yesterdayCairoDate
      : null;

  while (cursorDate !== null && activeDates.has(cursorDate)) {
    streakDays += 1;
    cursorDate = addDaysToCairoDate(cursorDate, -1);
  }

  const lastActiveCairoDate =
    sortedDates.length > 0 ? sortedDates[sortedDates.length - 1] : null;

  const unit1Lessons = topology.unit1Stations.flatMap(
    (s) => topology.stationLessons[s] ?? [],
  );
  const unit1Done =
    unit1Lessons.length > 0 &&
    unit1Lessons.every((id) => completedLessonSet.has(id));
  const unit1DoneAt = unit1Done
    ? Math.max(...unit1Lessons.map((id) => completedLessonTimes.get(id) ?? 0))
    : null;

  const allTermLessons = topology.allStations.flatMap(
    (s) => topology.stationLessons[s] ?? [],
  );
  const term1Done =
    allTermLessons.length > 0 &&
    allTermLessons.every((id) => completedLessonSet.has(id));
  const term1DoneAt = term1Done
    ? Math.max(...allTermLessons.map((id) => completedLessonTimes.get(id) ?? 0))
    : null;

  const badgeTimestamps: Record<BadgeId, number | null> = {
    first_lesson: firstLessonCompletedAt,
    first_station: firstStationCompletedAt,
    perfect_quiz: firstPerfectQuizAt,
    streak_3: threeDayStreakAt,
    unit_1_hero: unit1DoneAt,
    term_1_complete: term1DoneAt,
  };

  const badges: BadgeStatus[] = getBadgeDefinitions(topology, targetCourseId).map((def) => {
    const unlockedAt = badgeTimestamps[def.id];
    return {
      ...def,
      unlocked: unlockedAt !== null,
      unlockedAt,
    };
  });

  const completedLessonIds = Array.from(completedLessonSet);
  const weakSpots = deriveWeakSpots(filteredFriction);

  return {
    xp,
    streakDays,
    longestStreakDays,
    lastActiveCairoDate,
    todayLessonsCount: todayCompletedLessons.size,
    completedLessonIds,
    totalCompletedLessons: completedLessonIds.length,
    viewedCardsByLesson,
    lastLessonId,
    lastCardIndexByLesson,
    badges,
    stationProgress,
    quizHistory,
    flashcardStates,
    weakSpots,
  };
}

// ---------------------------------------------------------------------------
// Event Logging API (Dexie IndexedDB)
// ---------------------------------------------------------------------------

export interface RecordLearningEventInput {
  eventId?: string;
  courseId?: string;
  type: LearningEventType;
  lessonId: string;
  stationId?: string;
  payload: unknown;
  cairoDate?: string;
  createdAt?: number;
}

export async function recordLearningEvent(
  input: RecordLearningEventInput,
  dbOverride?: IctDatabase,
): Promise<LearningEvent> {
  const db = resolveDb(dbOverride);
  const createdAt = input.createdAt ?? Date.now();
  const cairoDate = input.cairoDate ?? getCairoDate(createdAt);
  const eventId = input.eventId ?? createEventId(input.type);
  const inferredCourseId = inferCourseIdFromIds(input.stationId, input.lessonId);
  let courseId: string;
  if (input.courseId?.trim()) {
    courseId = canonicalCourseId(input.courseId);
  } else if (inferredCourseId) {
    courseId = inferredCourseId;
  } else {
    let storedCourseId: string | undefined;
    try {
      storedCourseId =
        typeof window !== 'undefined'
          ? window.localStorage?.getItem('zaty_active_course_id') || undefined
          : undefined;
    } catch {
      storedCourseId = undefined;
    }
    courseId = storedCourseId ? canonicalCourseId(storedCourseId) : DEFAULT_COURSE_ID;
  }

  const existing = await db.learningEvents.where('eventId').equals(eventId).first();
  if (existing) {
    return existing;
  }

  const event: LearningEvent = {
    eventId,
    courseId,
    type: input.type,
    lessonId: input.lessonId,
    stationId: input.stationId,
    payloadJson: JSON.stringify(input.payload),
    cairoDate,
    createdAt,
  };

  if (input.type === 'activity_attempt') {
    const attempt = input.payload as Partial<ActivityAttemptPayload>;
    const friction: FrictionEvent = {
      eventId: `friction_${eventId}`,
      courseId,
      lessonId: input.lessonId,
      stationId: input.stationId,
      blockId: attempt.blockId ?? 'unknown',
      blockType: attempt.blockType ?? 'quiz',
      attemptCount: typeof attempt.attemptNumber === 'number' ? attempt.attemptNumber : 1,
      isCorrect: Boolean(attempt.isCorrect),
      errorKind: attempt.errorKind,
      cairoDate,
      createdAt,
    };
    await db.transaction('rw', db.learningEvents, db.frictionEvents, async () => {
      await db.learningEvents.add(event);
      await db.frictionEvents.add(friction);
    });
    return event;
  }

  await db.learningEvents.add(event);
  return event;
}

export async function recordSectionViewed(
  courseId: string,
  lessonId: string,
  sectionId: string,
  sectionIndex: number,
  totalSections: number,
  dbOverride?: IctDatabase,
  createdAt?: number,
): Promise<LearningEvent> {
  const resolvedCourseId = canonicalCourseId(courseId);
  const ts = createdAt ?? Date.now();
  const event = await recordLearningEvent(
    {
      type: 'card_viewed',
      courseId: resolvedCourseId,
      lessonId,
      stationId: lessonId,
      payload: {
        cardId: sectionId,
        cardIndex: sectionIndex,
        totalCards: totalSections,
      } satisfies CardViewedPayload,
      createdAt: ts,
    },
    dbOverride,
  );

  try {
    const db = resolveDb(dbOverride);
    if (db.preferences && typeof db.preferences.put === 'function') {
      await db.preferences.put({
        key: `${LAST_VISITED_PREF_PREFIX}${resolvedCourseId}`,
        value: JSON.stringify({
          courseId: resolvedCourseId,
          lessonId,
          sectionId,
          updatedAt: ts,
        } satisfies LastVisitedPointer),
        updatedAt: ts,
      });
    }
  } catch {
    // Non-fatal: event log still preserves last-visited fallback
  }

  return event;
}

export async function recordTileAttempt(
  courseId: string,
  lessonId: string,
  sectionId: string,
  tileId: string,
  tileType: BlockType | 'quiz',
  isCorrect: boolean,
  attemptNumber: number,
  errorKind?: string,
  dbOverride?: IctDatabase,
  createdAt?: number,
): Promise<LearningEvent> {
  return recordActivityAttempt(
    lessonId,
    sectionId,
    {
      blockId: tileId,
      blockType: tileType,
      isCorrect,
      attemptNumber,
      errorKind,
    },
    dbOverride,
    createdAt,
    courseId,
  );
}

export async function recordCardViewed(
  lessonId: string,
  stationId: string,
  payload: CardViewedPayload,
  dbOverride?: IctDatabase,
  createdAt?: number,
  courseId?: string,
): Promise<LearningEvent> {
  return recordLearningEvent(
    {
      type: 'card_viewed',
      lessonId,
      stationId,
      payload,
      createdAt,
      courseId,
    },
    dbOverride,
  );
}

export async function recordLessonCompleted(
  lessonId: string,
  stationId: string,
  payload: LessonCompletedPayload = {},
  dbOverride?: IctDatabase,
  createdAt?: number,
  courseId?: string,
): Promise<LearningEvent> {
  return recordLearningEvent(
    {
      type: 'lesson_completed',
      lessonId,
      stationId,
      payload,
      createdAt,
      courseId,
    },
    dbOverride,
  );
}

export async function recordQuizSubmitted(
  lessonId: string,
  stationId: string | undefined,
  payload: QuizSubmittedPayload,
  dbOverride?: IctDatabase,
  createdAt?: number,
  courseId?: string,
): Promise<LearningEvent> {
  return recordLearningEvent(
    {
      type: 'quiz_submitted',
      lessonId,
      stationId,
      payload,
      createdAt,
      courseId,
    },
    dbOverride,
  );
}

export async function recordFlashcardReviewed(
  lessonId: string,
  stationId: string,
  payload: FlashcardReviewedPayload,
  dbOverride?: IctDatabase,
  createdAt?: number,
  courseId?: string,
): Promise<LearningEvent> {
  return recordLearningEvent(
    {
      type: 'flashcard_reviewed',
      lessonId,
      stationId,
      payload,
      createdAt,
      courseId,
    },
    dbOverride,
  );
}

export async function recordActivityAttempt(
  lessonId: string,
  stationId: string,
  payload: ActivityAttemptPayload,
  dbOverride?: IctDatabase,
  createdAt?: number,
  courseId?: string,
): Promise<LearningEvent> {
  return recordLearningEvent(
    {
      type: 'activity_attempt',
      lessonId,
      stationId,
      payload,
      createdAt,
      courseId,
    },
    dbOverride,
  );
}

export async function recordStationUnlocked(
  stationId: string,
  dbOverride?: IctDatabase,
  createdAt?: number,
  courseId?: string,
): Promise<LearningEvent> {
  return recordLearningEvent(
    {
      type: 'station_unlocked',
      lessonId: stationId,
      stationId,
      payload: { stationId, reason: 'early_challenge' } satisfies StationUnlockedPayload,
      createdAt,
      courseId,
    },
    dbOverride,
  );
}

// ---------------------------------------------------------------------------
// Reflection Persistence (Opening -> Closing Stance Recall)
// ---------------------------------------------------------------------------

export async function saveReflectionResponse(
  key: string,
  text: string,
  dbOverride?: IctDatabase,
): Promise<boolean> {
  if (!isSafeBlockId(key)) {
    throw new Error('معرّف التأمل غير صالح.');
  }
  const normalizedText = String(text ?? '').trim().slice(0, MAX_REFLECTION_LENGTH);
  const now = Date.now();
  let localStoragePersisted = false;
  let indexedDbPersisted = false;

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      if (normalizedText) {
        window.localStorage.setItem(`${REFLECTION_LS_PREFIX}${key}`, normalizedText);
      } else {
        window.localStorage.removeItem(`${REFLECTION_LS_PREFIX}${key}`);
      }
      localStoragePersisted = true;
    } catch {
      // Ignore storage quota or private mode failures
    }
  }

  if (!dbOverride && !isIndexedDbAvailable()) {
    return localStoragePersisted;
  }

  const db = resolveDb(dbOverride);
  if (db.preferences) {
    const prefKey = `${REFLECTION_PREF_PREFIX}${key}`;
    if (normalizedText) {
      await db.preferences.put({
        key: prefKey,
        value: normalizedText,
        updatedAt: now,
      });
    } else {
      await db.preferences.delete(prefKey);
    }
    indexedDbPersisted = true;
  }

  return localStoragePersisted || indexedDbPersisted;
}

export async function getReflectionResponse(
  key: string,
  dbOverride?: IctDatabase,
): Promise<string | null> {
  if (!isSafeBlockId(key)) return null;

  if (dbOverride || isIndexedDbAvailable()) {
    try {
      const db = resolveDb(dbOverride);
      if (db.preferences) {
        const record = await db.preferences.get(`${REFLECTION_PREF_PREFIX}${key}`);
        if (record && typeof record.value === 'string' && record.value.trim()) {
          return record.value;
        }
      }
    } catch {
      // Fall back to localStorage
    }
  }

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const raw = window.localStorage.getItem(`${REFLECTION_LS_PREFIX}${key}`);
      if (raw && raw.trim()) {
        return raw;
      }
    } catch {
      // Ignore storage read errors
    }
  }

  return null;
}

export async function getAllLearningEvents(
  dbOverride?: IctDatabase,
): Promise<LearningEvent[]> {
  if (!dbOverride && !isIndexedDbAvailable()) {
    return [];
  }
  const db = resolveDb(dbOverride);
  return db.learningEvents.orderBy('createdAt').toArray();
}

export async function getAllFrictionEvents(
  dbOverride?: IctDatabase,
): Promise<FrictionEvent[]> {
  if (!dbOverride && !isIndexedDbAvailable()) {
    return [];
  }
  const db = resolveDb(dbOverride);
  return db.frictionEvents.orderBy('createdAt').toArray();
}

export async function getLearnerStats(
  dbOverride?: IctDatabase,
  options?: {
    todayCairoDate?: string;
    topology?: CurriculumTopology;
    courseId?: string;
  },
): Promise<LearnerStats> {
  const rawCourseId =
    options?.courseId ??
    (typeof window !== 'undefined'
      ? window.localStorage?.getItem('zaty_active_course_id') || undefined
      : undefined);
  const effectiveCourseId = rawCourseId ? canonicalCourseId(rawCourseId) : undefined;
  const effectiveOptions = {
    ...options,
    courseId: effectiveCourseId,
    topology:
      options?.topology ??
      (effectiveCourseId ? getTopologyForCourse(effectiveCourseId) : undefined),
  };

  if (!dbOverride && !isIndexedDbAvailable()) {
    return deriveLearnerStats([], [], effectiveOptions);
  }
  const db = resolveDb(dbOverride);
  const [events, friction] = await Promise.all([
    db.learningEvents.toArray(),
    db.frictionEvents.toArray(),
  ]);
  return deriveLearnerStats(events, friction, effectiveOptions);
}

let progressClearGeneration = 0;

export function getProgressClearGeneration(): number {
  return progressClearGeneration;
}

export async function clearAllProgress(dbOverride?: IctDatabase): Promise<void> {
  progressClearGeneration += 1;
  const db = resolveDb(dbOverride);
  if (db.preferences) {
    await db.transaction(
      'rw',
      db.learningEvents,
      db.frictionEvents,
      db.preferences,
      async () => {
        await db.learningEvents.clear();
        await db.frictionEvents.clear();
        await db.preferences.where('key').startsWith('cloud_sync_').delete();
        await db.preferences.where('key').startsWith(LAST_VISITED_PREF_PREFIX).delete();
        await db.preferences.where('key').startsWith(REFLECTION_PREF_PREFIX).delete();
      },
    );
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        const keysToRemove: string[] = [];
        for (let i = 0; i < window.localStorage.length; i += 1) {
          const k = window.localStorage.key(i);
          if (k && k.startsWith(REFLECTION_LS_PREFIX)) {
            keysToRemove.push(k);
          }
        }
        for (const k of keysToRemove) {
          window.localStorage.removeItem(k);
        }
      } catch {
        // Ignore storage cleanup errors
      }
    }
    progressClearGeneration += 1;
    return;
  }
  await db.transaction('rw', db.learningEvents, db.frictionEvents, async () => {
    await db.learningEvents.clear();
    await db.frictionEvents.clear();
  });
  progressClearGeneration += 1;
}

// ---------------------------------------------------------------------------
// ContentVersion-Aware Lesson Caching (Dexie v4 Composite Key [courseId+lessonId])
// ---------------------------------------------------------------------------

export async function getCachedLesson(
  lessonId: string,
  expectedVersion?: number,
  dbOverride?: IctDatabase,
  courseId?: string,
): Promise<LessonPack | null> {
  if (!dbOverride && !isIndexedDbAvailable()) {
    return null;
  }
  const db = resolveDb(dbOverride);
  const resolvedCourseId = courseId?.trim()
    ? canonicalCourseId(courseId)
    : resolveCourseIdForLesson(lessonId);
  const record = await db.cachedLessons.get([resolvedCourseId, lessonId]);
  if (!record) return null;
  if (expectedVersion !== undefined && record.contentVersion !== expectedVersion) {
    return null;
  }
  return record.pack;
}

export async function syncLessonCache(
  pack: LessonPack,
  dbOverride?: IctDatabase,
  courseId?: string,
): Promise<{ updated: boolean; record: CachedLessonRecord }> {
  const db = resolveDb(dbOverride);
  const legacyStationId = (pack as { stationId?: string }).stationId;
  const resolvedCourseId = courseId?.trim()
    ? canonicalCourseId(courseId)
    : pack.courseId?.trim()
      ? canonicalCourseId(pack.courseId)
      : inferCourseIdFromIds(legacyStationId, pack.id) ?? DEFAULT_COURSE_ID;

  const existing = await db.cachedLessons.get([resolvedCourseId, pack.id]);
  if (
    existing &&
    existing.contentVersion === pack.contentVersion &&
    canonicalCourseId(existing.courseId ?? DEFAULT_COURSE_ID) === resolvedCourseId
  ) {
    return { updated: false, record: existing };
  }

  const nextRecord: CachedLessonRecord = {
    lessonId: pack.id,
    courseId: resolvedCourseId,
    contentVersion: pack.contentVersion,
    pack,
    cachedAt: Date.now(),
  };

  await db.cachedLessons.put(nextRecord);
  return { updated: true, record: nextRecord };
}

export const syncCachedLesson = syncLessonCache;

// ---------------------------------------------------------------------------
// Persistent Storage (Safari iOS / PWA Protection)
// ---------------------------------------------------------------------------

export async function requestPersistentStorage(): Promise<{
  supported: boolean;
  persisted: boolean;
}> {
  if (
    typeof globalThis.navigator === 'undefined' ||
    !globalThis.navigator.storage ||
    typeof globalThis.navigator.storage.persist !== 'function'
  ) {
    return { supported: false, persisted: false };
  }

  try {
    if (typeof globalThis.navigator.storage.persisted === 'function') {
      const already = await globalThis.navigator.storage.persisted();
      if (already) {
        return { supported: true, persisted: true };
      }
    }
    const granted = await globalThis.navigator.storage.persist();
    return { supported: true, persisted: granted };
  } catch {
    return { supported: true, persisted: false };
  }
}

// ---------------------------------------------------------------------------
// Backup Export / Import (SL1:<base64>)
// ---------------------------------------------------------------------------

interface ProgressBackupPayload {
  v: 1;
  exportedAt: number;
  events: LearningEvent[];
  frictionEvents: FrictionEvent[];
  reflections?: Record<string, string>;
}

function encodeUtf8Base64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decodeUtf8Base64(base64: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export async function exportProgressBackup(dbOverride?: IctDatabase): Promise<string> {
  const db = resolveDb(dbOverride);
  const [rawEvents, rawFriction, reflectionPrefs] = await Promise.all([
    db.learningEvents.orderBy('createdAt').toArray(),
    db.frictionEvents.orderBy('createdAt').toArray(),
    db.preferences
      ? db.preferences.where('key').startsWith(REFLECTION_PREF_PREFIX).toArray()
      : Promise.resolve([]),
  ]);

  const events = rawEvents.map(({ id: _id, ...rest }) => rest);
  const frictionEvents = rawFriction.map(({ id: _id, ...rest }) => rest);

  if (events.length > MAX_BACKUP_EVENTS || frictionEvents.length > MAX_BACKUP_EVENTS) {
    throw new Error(
      'عدد السجلات المحلية يتجاوز الحد الأقصى لكود النسخ الاحتياطي الواحد.',
    );
  }

  const reflections: Record<string, string> = {};
  for (const pref of reflectionPrefs) {
    const key = pref.key.slice(REFLECTION_PREF_PREFIX.length);
    if (isSafeBlockId(key) && typeof pref.value === 'string' && pref.value.trim()) {
      reflections[key] = pref.value.slice(0, MAX_REFLECTION_LENGTH);
    }
  }

  const payload: ProgressBackupPayload = {
    v: 1,
    exportedAt: Date.now(),
    events,
    frictionEvents,
    ...(Object.keys(reflections).length > 0 ? { reflections } : {}),
  };

  const encoded = `${BACKUP_PREFIX}${encodeUtf8Base64(JSON.stringify(payload))}`;
  if (encoded.length > MAX_BACKUP_CODE_LENGTH) {
    throw new Error(
      'حجم النسخة الاحتياطية يتجاوز الحد الأقصى المسموح به للاستيراد.',
    );
  }
  return encoded;
}

function copyOptionalCurriculumId(
  src: Record<string, unknown>,
  dest: Record<string, unknown>,
  key: string,
): boolean {
  if (!Object.hasOwn(src, key) || src[key] === undefined || src[key] === null || src[key] === '') {
    return true;
  }
  if (!isSafeCurriculumId(src[key])) return false;
  dest[key] = src[key];
  return true;
}

function copyOptionalMetric(
  src: Record<string, unknown>,
  dest: Record<string, unknown>,
  key: string,
  max = MAX_IMPORTED_METRIC_VALUE,
): boolean {
  if (!Object.hasOwn(src, key) || src[key] === undefined) {
    return true;
  }
  if (!isNonNegFiniteNumber(src[key], max)) return false;
  dest[key] = src[key];
  return true;
}

function isNonNegFiniteNumber(
  value: unknown,
  max = MAX_IMPORTED_METRIC_VALUE,
): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= max;
}

function sanitizePayloadJsonForEvent(type: LearningEventType, value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const encoder = new TextEncoder();
  if (encoder.encode(value).byteLength > MAX_PAYLOAD_JSON_BYTES) {
    return null;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(value);
  } catch {
    return null;
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return null;
  }
  const obj = parsed as Record<string, unknown>;
  const clean = Object.create(null) as Record<string, unknown>;

  switch (type) {
    case 'card_viewed': {
      if (!Object.hasOwn(obj, 'cardId') || !isSafeBlockId(obj.cardId)) {
        return null;
      }
      clean.cardId = obj.cardId;
      if (!copyOptionalMetric(obj, clean, 'cardIndex')) return null;
      if (!copyOptionalMetric(obj, clean, 'totalCards')) return null;
      break;
    }
    case 'lesson_completed': {
      if (!copyOptionalMetric(obj, clean, 'xpAwarded', MAX_IMPORTED_XP_AWARDED)) return null;
      if (!copyOptionalMetric(obj, clean, 'durationSec')) return null;
      break;
    }
    case 'quiz_submitted': {
      if (
        !Object.hasOwn(obj, 'score') ||
        !isNonNegFiniteNumber(obj.score) ||
        !Object.hasOwn(obj, 'total') ||
        !isNonNegFiniteNumber(obj.total) ||
        obj.score > obj.total
      ) {
        return null;
      }
      clean.score = obj.score;
      clean.total = obj.total;

      if (!copyOptionalMetric(obj, clean, 'percentage', 100)) return null;
      if (Object.hasOwn(obj, 'mode') && obj.mode !== undefined) {
        if (obj.mode !== 'station' && obj.mode !== 'exam') return null;
        clean.mode = obj.mode;
      }
      if (!copyOptionalCurriculumId(obj, clean, 'stationId')) return null;
      if (Object.hasOwn(obj, 'wrongMicroLessonIds') && obj.wrongMicroLessonIds !== undefined) {
        if (
          !Array.isArray(obj.wrongMicroLessonIds) ||
          !obj.wrongMicroLessonIds.every((id) => isSafeCurriculumId(id))
        ) {
          return null;
        }
        clean.wrongMicroLessonIds = [...obj.wrongMicroLessonIds];
      }
      if (Object.hasOwn(obj, 'wrongQuestionIds') && obj.wrongQuestionIds !== undefined) {
        if (
          !Array.isArray(obj.wrongQuestionIds) ||
          !obj.wrongQuestionIds.every((id) => isSafeBlockId(id))
        ) {
          return null;
        }
        clean.wrongQuestionIds = [...obj.wrongQuestionIds];
      }
      if (Object.hasOwn(obj, 'stationBreakdown') && obj.stationBreakdown !== undefined) {
        if (
          typeof obj.stationBreakdown !== 'object' ||
          obj.stationBreakdown === null ||
          Array.isArray(obj.stationBreakdown)
        ) {
          return null;
        }
        const cleanBreakdown = Object.create(null) as Record<
          string,
          { correct: number; total: number }
        >;
        for (const [key, val] of Object.entries(obj.stationBreakdown)) {
          if (!isSafeCurriculumId(key)) return null;
          if (typeof val !== 'object' || val === null || Array.isArray(val)) {
            return null;
          }
          const rawCorrect = (val as Record<string, unknown>).correct;
          const rawTotal = (val as Record<string, unknown>).total;
          if (
            !isNonNegFiniteNumber(rawCorrect) ||
            !isNonNegFiniteNumber(rawTotal) ||
            rawCorrect > rawTotal
          ) {
            return null;
          }
          const entry = Object.create(null) as { correct: number; total: number };
          entry.correct = rawCorrect;
          entry.total = rawTotal;
          cleanBreakdown[key] = entry;
        }
        clean.stationBreakdown = cleanBreakdown;
      }
      break;
    }
    case 'flashcard_reviewed': {
      if (!Object.hasOwn(obj, 'cardId') || !isSafeBlockId(obj.cardId)) {
        return null;
      }
      clean.cardId = obj.cardId;
      if (!copyOptionalCurriculumId(obj, clean, 'stationId')) return null;
      if (Object.hasOwn(obj, 'result') && obj.result !== undefined) {
        if (obj.result !== 'known' && obj.result !== 'review_again') return null;
        clean.result = obj.result;
      }
      break;
    }
    case 'activity_attempt': {
      if (!Object.hasOwn(obj, 'blockId') || !isSafeBlockId(obj.blockId)) {
        return null;
      }
      clean.blockId = obj.blockId;
      if (Object.hasOwn(obj, 'blockType') && obj.blockType !== undefined) {
        if (
          typeof obj.blockType !== 'string' ||
          !TRACKABLE_BLOCK_TYPES.has(obj.blockType as BlockType | 'quiz')
        ) {
          return null;
        }
        clean.blockType = obj.blockType;
      }
      if (Object.hasOwn(obj, 'attemptNumber') && obj.attemptNumber !== undefined) {
        if (!isNonNegFiniteNumber(obj.attemptNumber) || obj.attemptNumber < 1) {
          return null;
        }
        clean.attemptNumber = obj.attemptNumber;
      }
      if (Object.hasOwn(obj, 'isCorrect') && obj.isCorrect !== undefined) {
        if (typeof obj.isCorrect !== 'boolean') return null;
        clean.isCorrect = obj.isCorrect;
      }
      if (
        Object.hasOwn(obj, 'errorKind') &&
        obj.errorKind !== undefined &&
        obj.errorKind !== null
      ) {
        if (typeof obj.errorKind !== 'string') return null;
        const cleanedErrorKind = sanitizeErrorKind(obj.errorKind);
        if (cleanedErrorKind) {
          clean.errorKind = cleanedErrorKind;
        }
      }
      break;
    }
    case 'station_unlocked': {
      if (!copyOptionalCurriculumId(obj, clean, 'stationId')) return null;
      if (Object.hasOwn(obj, 'reason') && obj.reason === 'early_challenge') {
        clean.reason = 'early_challenge';
      }
      break;
    }
  }

  const serialized = JSON.stringify(clean);
  if (encoder.encode(serialized).byteLength > MAX_PAYLOAD_JSON_BYTES) {
    return null;
  }
  return serialized;
}

export async function importProgressBackup(
  backupCode: string,
  dbOverride?: IctDatabase,
): Promise<{
  importedEvents: number;
  importedFriction: number;
  importedReflections: number;
  stats: LearnerStats;
}> {
  if (typeof backupCode !== 'string' || backupCode.length > MAX_BACKUP_CODE_LENGTH) {
    throw new Error('حجم كود النسخة الاحتياطية غير صالح أو يتجاوز الحد المسموح.');
  }

  const cleaned = backupCode.trim().replace(/\s+/g, '');
  if (cleaned.length > MAX_BACKUP_CODE_LENGTH) {
    throw new Error('حجم كود النسخة الاحتياطية غير صالح أو يتجاوز الحد المسموح.');
  }
  if (!cleaned.startsWith(BACKUP_PREFIX)) {
    throw new Error('كود النسخة الاحتياطية غير صالح: يجب أن يبدأ بـ SL1:');
  }

  let parsed: ProgressBackupPayload;
  try {
    const jsonText = decodeUtf8Base64(cleaned.slice(BACKUP_PREFIX.length));
    parsed = JSON.parse(jsonText) as ProgressBackupPayload;
  } catch {
    throw new Error('تعذّر قراءة كود النسخة الاحتياطية. تأكد من نسخه بالكامل.');
  }

  if (
    !parsed ||
    parsed.v !== 1 ||
    !Array.isArray(parsed.events) ||
    !Array.isArray(parsed.frictionEvents)
  ) {
    throw new Error('بنية النسخة الاحتياطية غير مدعومة.');
  }

  if (
    parsed.events.length > MAX_BACKUP_EVENTS ||
    parsed.frictionEvents.length > MAX_BACKUP_EVENTS
  ) {
    throw new Error('عدد السجلات في النسخة الاحتياطية يتجاوز الحد الأقصى المسموح.');
  }

  const cleanReflections = Object.create(null) as Record<string, string>;
  let reflectionCount = 0;
  if (
    parsed.reflections &&
    typeof parsed.reflections === 'object' &&
    !Array.isArray(parsed.reflections)
  ) {
    for (const [k, v] of Object.entries(parsed.reflections)) {
      if (reflectionCount >= 100) break;
      if (!isSafeBlockId(k) || FORBIDDEN_PROTOTYPE_KEYS.has(k)) continue;
      if (typeof v !== 'string') continue;
      const trimmedVal = v.trim().slice(0, MAX_REFLECTION_LENGTH);
      if (!trimmedVal) continue;
      cleanReflections[k] = trimmedVal;
      reflectionCount += 1;
    }
  }

  const db = resolveDb(dbOverride);
  let importedEvents = 0;
  let importedFriction = 0;
  let importedReflections = 0;

  const tables = db.preferences
    ? [db.learningEvents, db.frictionEvents, db.preferences]
    : [db.learningEvents, db.frictionEvents];

  await db.transaction('rw', tables, async () => {
    const existingEventIds = new Set(
      (await db.learningEvents.toArray()).map((e) => e.eventId),
    );
    const existingFrictionIds = new Set(
      (await db.frictionEvents.toArray()).map((f) => f.eventId),
    );

    const newEvents: LearningEvent[] = [];
    for (const evt of parsed.events) {
      if (!evt || typeof evt !== 'object') continue;
      if (!isSafeEventId(evt.eventId) || existingEventIds.has(evt.eventId)) {
        continue;
      }
      if (
        typeof evt.type !== 'string' ||
        !VALID_LEARNING_EVENT_TYPES.has(evt.type as LearningEventType)
      ) {
        continue;
      }
      if (!isSafeCurriculumId(evt.lessonId)) {
        continue;
      }
      let safeStationId: string | undefined;
      if (evt.stationId !== undefined && evt.stationId !== null && evt.stationId !== '') {
        if (!isSafeCurriculumId(evt.stationId)) {
          continue;
        }
        safeStationId = evt.stationId;
      }
      const sanitizedPayloadJson = sanitizePayloadJsonForEvent(
        evt.type as LearningEventType,
        evt.payloadJson,
      );
      if (sanitizedPayloadJson === null) {
        continue;
      }
      if (!isValidCairoDate(evt.cairoDate)) {
        continue;
      }
      if (!isValidTimestampMs(evt.createdAt)) {
        continue;
      }

      const resolvedCourseId = resolveBackupCourseId(
        evt.courseId,
        safeStationId,
        evt.lessonId,
      );
      if (!resolvedCourseId) {
        continue;
      }

      existingEventIds.add(evt.eventId);
      newEvents.push({
        eventId: evt.eventId,
        courseId: resolvedCourseId,
        type: evt.type,
        lessonId: evt.lessonId,
        stationId: safeStationId,
        payloadJson: sanitizedPayloadJson,
        cairoDate: evt.cairoDate,
        createdAt: Math.trunc(evt.createdAt),
      });
    }

    const newFriction: FrictionEvent[] = [];
    for (const fe of parsed.frictionEvents) {
      if (!fe || typeof fe !== 'object') continue;
      if (!isSafeEventId(fe.eventId) || existingFrictionIds.has(fe.eventId)) {
        continue;
      }
      if (!isSafeCurriculumId(fe.lessonId)) {
        continue;
      }
      let safeStationId: string | undefined;
      if (fe.stationId !== undefined && fe.stationId !== null && fe.stationId !== '') {
        if (!isSafeCurriculumId(fe.stationId)) {
          continue;
        }
        safeStationId = fe.stationId;
      }
      if (!isSafeBlockId(fe.blockId)) {
        continue;
      }
      if (
        typeof fe.blockType !== 'string' ||
        !TRACKABLE_BLOCK_TYPES.has(fe.blockType as BlockType | 'quiz')
      ) {
        continue;
      }
      if (typeof fe.isCorrect !== 'boolean') {
        continue;
      }
      if (!isValidCairoDate(fe.cairoDate)) {
        continue;
      }
      if (!isValidTimestampMs(fe.createdAt)) {
        continue;
      }

      const attemptCount =
        typeof fe.attemptCount === 'number' && Number.isFinite(fe.attemptCount)
          ? Math.max(1, Math.min(1000, Math.trunc(fe.attemptCount)))
          : 1;

      const resolvedCourseId = resolveBackupCourseId(
        fe.courseId,
        safeStationId,
        fe.lessonId,
      );
      if (!resolvedCourseId) {
        continue;
      }

      existingFrictionIds.add(fe.eventId);
      newFriction.push({
        eventId: fe.eventId,
        courseId: resolvedCourseId,
        lessonId: fe.lessonId,
        stationId: safeStationId,
        blockId: fe.blockId,
        blockType: fe.blockType,
        attemptCount,
        isCorrect: fe.isCorrect,
        errorKind: sanitizeErrorKind(fe.errorKind),
        cairoDate: fe.cairoDate,
        createdAt: Math.trunc(fe.createdAt),
      });
    }

    if (newEvents.length > 0) {
      await db.learningEvents.bulkAdd(newEvents);
      importedEvents = newEvents.length;
    }
    if (newFriction.length > 0) {
      await db.frictionEvents.bulkAdd(newFriction);
      importedFriction = newFriction.length;
    }

    if (db.preferences && reflectionCount > 0) {
      const now = Date.now();
      for (const [k, v] of Object.entries(cleanReflections)) {
        await db.preferences.put({
          key: `${REFLECTION_PREF_PREFIX}${k}`,
          value: v,
          updatedAt: now,
        });
        importedReflections += 1;
      }
    }
  });

  if (typeof window !== 'undefined' && window.localStorage && reflectionCount > 0) {
    try {
      for (const [k, v] of Object.entries(cleanReflections)) {
        window.localStorage.setItem(`${REFLECTION_LS_PREFIX}${k}`, v);
      }
    } catch {
      // Ignore storage errors
    }
  }

  const stats = await getLearnerStats(db);
  return { importedEvents, importedFriction, importedReflections, stats };
}
