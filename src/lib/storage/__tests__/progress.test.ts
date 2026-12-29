import 'fake-indexeddb/auto';
import Dexie from 'dexie';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SCIENCE_PREP3_TERM1_PACK } from '@/content';
import type { LessonPack } from '@/types/curriculum';
import { IctDatabase } from '../db';
import {
  ACTIVE_PHASE1_COURSE_ID,
  ARABIC_TERM1_COURSE_ID,
  ENGLISH_TERM1_COURSE_ID,
  ICT_TERM1_COURSE_ID,
  MATH_TERM1_COURSE_ID,
  SCIENCE_PHASE1_COURSE_ID,
  SOCIAL_TERM1_COURSE_ID,
  TERM2_COURSE_ID,
  NON_TRACKABLE_DISPLAY_BLOCK_TYPES,
  TRACKABLE_BLOCK_TYPES,
  VALID_BLOCK_TYPES,
  canonicalCourseId,
  clearAllProgress,
  deriveCourseProgressSummary,
  deriveLearnerStats,
  exportProgressBackup,
  getCachedLesson,
  getCairoDate,
  getCairoDateString,
  getCourseProgressSummary,
  getLearnerStats,
  getReflectionResponse,
  importProgressBackup,
  inferCourseIdFromIds,
  normalizeCourseId,
  recordActivityAttempt,
  recordFlashcardReviewed,
  recordLearningEvent,
  recordLessonCompleted,
  recordSectionViewed,
  recordTileAttempt,
  requestPersistentStorage,
  resolveCourseIdForLesson,
  resolveCourseIdForStation,
  saveReflectionResponse,
  syncLessonCache,
} from '../progress';

function createSampleScienceLesson(
  id: string,
  courseId: string,
  version: number,
): LessonPack {
  return {
    id,
    courseId,
    unitId: 'sci-p3t1-u1',
    order: 1,
    title: version === 1 ? 'درس تجريبي' : 'درس تجريبي محدّث',
    durationMin: 12,
    contentVersion: version,
    coverImage: 'science/u1/cover-l1.png',
    summary: 'ملخص الدرس التجريبي',
    objectives: ['هدف ١'],
    flashcards: [],
    sections: [
      {
        id: `${id}-s1`,
        title: 'القسم الأول',
        kind: 'intro',
        tiles: [
          {
            id: `${id}-t1`,
            type: 'richText',
            data: { body: 'نص تمهيدي' },
          },
        ],
      },
    ],
  };
}

function encodeBackup(payload: unknown): string {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return `SL1:${btoa(bin)}`;
}

describe('storage/progress Phase 1 CoursePack progress, reflection, SL1: backup & Dexie v1->v4 migration', () => {
  let db: IctDatabase;

  beforeEach(() => {
    db = new IctDatabase(`zaty_test_${Math.random().toString(36).slice(2)}`);
  });

  afterEach(async () => {
    await db.delete();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('upgrades Dexie v1 -> v2 -> v3 -> v4 without UpgradeError and preserves learningEvents, frictionEvents, and preferences', async () => {
    const dbName = `zaty_upgrade_${Math.random().toString(36).slice(2)}`;

    // 1. Seed a legacy v1 database (&lessonId primary key on cachedLessons)
    const legacyV1 = new Dexie(dbName);
    legacyV1.version(1).stores({
      learningEvents: '++id, &eventId, type, lessonId, stationId, cairoDate, createdAt',
      frictionEvents: '++id, &eventId, lessonId, stationId, blockId, blockType, createdAt',
      cachedLessons: '&lessonId, contentVersion, cachedAt',
      preferences: '&key, updatedAt',
    });
    await legacyV1.open();
    await legacyV1.table('learningEvents').add({
      eventId: 'legacy_v1_evt',
      type: 'lesson_completed',
      lessonId: '1.1',
      stationId: 'station-1',
      payloadJson: '{}',
      cairoDate: '2026-11-16',
      createdAt: 1000,
    });
    await legacyV1.table('frictionEvents').add({
      eventId: 'legacy_v1_fric',
      lessonId: '1.1',
      stationId: 'station-1',
      blockId: 'b1',
      blockType: 'quizQuestion',
      attemptCount: 1,
      isCorrect: false,
      cairoDate: '2026-11-16',
      createdAt: 1001,
    });
    await legacyV1.table('cachedLessons').add({
      lessonId: '1.1',
      contentVersion: 1,
      pack: { id: '1.1' },
      cachedAt: 1002,
    });
    await legacyV1.table('preferences').put({
      key: 'reflection:sci-p3t1-u1-smoking-stance',
      value: 'لا للتدخين',
      updatedAt: 1003,
    });
    legacyV1.close();

    // 2. Open the same database name with v4 IctDatabase -> must migrate cleanly
    const upgraded = new IctDatabase(dbName);
    try {
      await upgraded.open();
      expect(upgraded.verno).toBe(4);

      const events = await upgraded.learningEvents.toArray();
      const friction = await upgraded.frictionEvents.toArray();
      const pref = await upgraded.preferences.get('reflection:sci-p3t1-u1-smoking-stance');

      expect(events).toHaveLength(1);
      expect(events[0].eventId).toBe('legacy_v1_evt');
      expect(friction).toHaveLength(1);
      expect(friction[0].eventId).toBe('legacy_v1_fric');
      expect(pref?.value).toBe('لا للتدخين');

      // Ephemeral cachedLessons was recreated with composite key [courseId+lessonId]
      expect(await upgraded.cachedLessons.count()).toBe(0);
      const sciLesson = createSampleScienceLesson('shared-l1', 'prep3-term1-science', 1);
      const ictLesson = createSampleScienceLesson('shared-l1', 'prep3-term1-ict', 1);
      await syncLessonCache(sciLesson, upgraded);
      await syncLessonCache(ictLesson, upgraded);

      expect(await upgraded.cachedLessons.count()).toBe(2);
      expect(
        (await getCachedLesson('shared-l1', 1, upgraded, 'prep3-term1-science'))?.courseId,
      ).toBe('prep3-term1-science');
      expect(
        (await getCachedLesson('shared-l1', 1, upgraded, 'prep3-term1-ict'))?.courseId,
      ).toBe('prep3-term1-ict');
    } finally {
      await upgraded.delete();
    }
  });

  it('computes deterministic CoursePack section completion % (0-tracked reading = 100% on visit, zero NaN) and supports open navigation', async () => {
    // Empty initial state -> 0% everywhere, no NaN, no locks, null lastVisited
    const initial = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK, db);
    expect(initial.courseId).toBe(ACTIVE_PHASE1_COURSE_ID);
    expect(initial.overallPercent).toBe(0);
    expect(initial.lastVisited).toBeNull();
    expect(Object.keys(initial.lessons)).toEqual([
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l2',
      'sci-p3t1-u1-l3',
      'sci-p3t1-u2-l1',
      'sci-p3t1-u2-l2',
      'sci-p3t1-u2-l3',
      'sci-p3t1-u3-l1',
      'sci-p3t1-u3-l2',
      'sci-p3t1-u4-l1',
      'sci-p3t1-u4-l2',
    ]);
    for (const lessonSummary of Object.values(initial.lessons)) {
      expect((lessonSummary as unknown as { locked?: boolean }).locked).toBeUndefined();
      expect(Number.isNaN(lessonSummary.percent)).toBe(false);
      for (const sec of Object.values(lessonSummary.sections)) {
        expect((sec as unknown as { locked?: boolean }).locked).toBeUndefined();
        expect(Number.isNaN(sec.percent)).toBe(false);
        expect(sec.percent).toBe(0);
      }
    }

    const baseTs = Date.UTC(2026, 11, 6, 10, 0, 0);

    // 1. Open navigation: jump straight to Lesson 3 reading section (0 tracked tiles)
    await recordSectionViewed(
      'prep3-term1-science',
      'sci-p3t1-u1-l3',
      'sci-p3t1-u1-l3-s1',
      0,
      6,
      db,
      baseTs,
    );
    const afterL3Read = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK, db);
    const l3s1 = afterL3Read.lessons['sci-p3t1-u1-l3'].sections['sci-p3t1-u1-l3-s1'];
    expect(l3s1.totalTrackedTiles).toBe(0);
    expect(l3s1.visited).toBe(true);
    expect(l3s1.percent).toBe(100);
    expect(afterL3Read.lastVisited).toMatchObject({
      courseId: 'prep3-term1-science',
      lessonId: 'sci-p3t1-u1-l3',
      sectionId: 'sci-p3t1-u1-l3-s1',
    });

    // 2. Section with only ungraded reflection (sci-p3t1-u1-l1-s1) also counts as 0 tracked tiles -> 100% on visit
    await recordSectionViewed(
      'prep3-term1-science',
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1-s1',
      0,
      8,
      db,
      baseTs + 1000,
    );
    const afterL1S1 = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK, db);
    expect(afterL1S1.lessons['sci-p3t1-u1-l1'].sections['sci-p3t1-u1-l1-s1']).toMatchObject({
      totalTrackedTiles: 0,
      visited: true,
      percent: 100,
    });

    // 3. Tracked section sci-p3t1-u1-l1-s2 has 2 tracked tiles (l1-s2-mcq, l1-s2-sa)
    await recordSectionViewed(
      'prep3-term1-science',
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1-s2',
      1,
      8,
      db,
      baseTs + 2000,
    );
    const afterVisitL1S2 = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK, db);
    expect(afterVisitL1S2.lessons['sci-p3t1-u1-l1'].sections['sci-p3t1-u1-l1-s2']).toMatchObject({
      visited: true,
      completedTrackedTiles: 0,
      totalTrackedTiles: 2,
      percent: 33, // Math.round((1 + 0) / (1 + 2) * 100)
    });

    // Wrong attempt adds to weakSpots without advancing completion %
    await recordTileAttempt(
      'prep3-term1-science',
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1-s2',
      'l1-s2-mcq',
      'mcqQuestion',
      false,
      1,
      'wrong_option',
      db,
      baseTs + 3000,
    );
    const afterWrong = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK, db);
    expect(afterWrong.lessons['sci-p3t1-u1-l1'].sections['sci-p3t1-u1-l1-s2'].percent).toBe(33);
    expect(afterWrong.weakSpots).toHaveLength(1);
    expect(afterWrong.weakSpots[0]).toMatchObject({
      lessonId: 'sci-p3t1-u1-l1',
      blockId: 'l1-s2-mcq',
      wrongAttempts: 1,
      totalAttempts: 1,
    });

    // Completing 1st tile -> 67%, 2nd tile -> 100%
    await recordTileAttempt(
      'prep3-term1-science',
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1-s2',
      'l1-s2-mcq',
      'mcqQuestion',
      true,
      2,
      undefined,
      db,
      baseTs + 4000,
    );
    const afterOneTile = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK, db);
    expect(afterOneTile.lessons['sci-p3t1-u1-l1'].sections['sci-p3t1-u1-l1-s2'].percent).toBe(67);

    await recordTileAttempt(
      'prep3-term1-science',
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1-s2',
      'l1-s2-sa',
      'shortAnswer',
      true,
      1,
      undefined,
      db,
      baseTs + 5000,
    );
    await recordFlashcardReviewed(
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1-s8',
      { cardId: 'sci-fc-l1-01', result: 'known' },
      db,
      baseTs + 6000,
      'prep3-term1-science',
    );
    const afterBothTiles = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK, db);
    expect(afterBothTiles.lessons['sci-p3t1-u1-l1'].sections['sci-p3t1-u1-l1-s2'].percent).toBe(100);
    expect(afterBothTiles.flashcardStates['sci-fc-l1-01']?.status).toBe('known');

    // Stored lastVisited pointer ignores stale/unknown section IDs and falls back safely
    const fallbackPtr = deriveCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK, [], [], {
      courseId: 'prep3-term1-science',
      lessonId: 'non-existent',
      sectionId: 'bad-sec',
    });
    expect(fallbackPtr.lastVisited).toBeNull();
  });

  it('persists and recalls sci-p3t1-u1-smoking-stance reflection across Dexie and localStorage fallback', async () => {
    const store = new Map<string, string>();
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => {
          store.set(k, v);
        },
        removeItem: (k: string) => {
          store.delete(k);
        },
        get length() {
          return store.size;
        },
        key: (idx: number) => Array.from(store.keys())[idx] ?? null,
      },
    });

    await saveReflectionResponse(
      'sci-p3t1-u1-smoking-stance',
      '  سأرفض التدخين وأشرح له أضراره الصحية  ',
      db,
    );

    expect(await getReflectionResponse('sci-p3t1-u1-smoking-stance', db)).toBe(
      'سأرفض التدخين وأشرح له أضراره الصحية',
    );
    expect(store.get('zaty_reflection_sci-p3t1-u1-smoking-stance')).toBe(
      'سأرفض التدخين وأشرح له أضراره الصحية',
    );

    // Fallback to localStorage if Dexie preferences is missing the key
    await db.preferences.delete('reflection:sci-p3t1-u1-smoking-stance');
    expect(await getReflectionResponse('sci-p3t1-u1-smoking-stance', db)).toBe(
      'سأرفض التدخين وأشرح له أضراره الصحية',
    );

    // Rejects unsafe keys
    await expect(saveReflectionResponse('__proto__', 'bad', db)).rejects.toThrow();
    expect(await getReflectionResponse('../evil', db)).toBeNull();
  });

  it('roundtrips SL1: backup with Science events + reflections, accepts legacy v1 backups without reflections, and blocks prototype pollution', async () => {
    const ts = Date.UTC(2026, 11, 6, 12, 0, 0);
    await recordSectionViewed(
      'prep3-term1-science',
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1-s1',
      0,
      8,
      db,
      ts,
    );
    await recordTileAttempt(
      'prep3-term1-science',
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1-s2',
      'l1-s2-mcq',
      'mcqQuestion',
      false,
      1,
      'wrong_option',
      db,
      ts + 1000,
    );
    await saveReflectionResponse(
      'sci-p3t1-u1-smoking-stance',
      'أرفض التجربة لأن القطران وأول أكسيد الكربون يدمران الرئة والدم',
      db,
    );

    const backupCode = await exportProgressBackup(db);
    expect(backupCode.startsWith('SL1:')).toBe(true);

    const targetDb = new IctDatabase(`zaty_import_${Math.random().toString(36).slice(2)}`);
    try {
      const formatted = `${backupCode.slice(0, 24)}\n  ${backupCode.slice(24)}`;
      const res = await importProgressBackup(formatted, targetDb);
      expect(res.importedEvents).toBe(2);
      expect(res.importedFriction).toBe(1);
      expect(res.importedReflections).toBe(1);

      expect(await getReflectionResponse('sci-p3t1-u1-smoking-stance', targetDb)).toBe(
        'أرفض التجربة لأن القطران وأول أكسيد الكربون يدمران الرئة والدم',
      );
      const summary = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK, targetDb);
      expect(summary.lessons['sci-p3t1-u1-l1'].sections['sci-p3t1-u1-l1-s1'].percent).toBe(100);
      expect(summary.weakSpots).toHaveLength(1);

      // Re-importing same backup skips duplicates cleanly
      const repeat = await importProgressBackup(backupCode, targetDb);
      expect(repeat.importedEvents).toBe(0);
      expect(repeat.importedFriction).toBe(0);

      // Legacy v1 payload without `reflections` imports cleanly
      const legacyV1Code = encodeBackup({
        v: 1,
        exportedAt: ts,
        events: [
          {
            eventId: 'legacy_no_reflections_evt',
            courseId: 'prep3-term1',
            type: 'lesson_completed',
            lessonId: '1.1',
            stationId: 'station-1',
            payloadJson: '{}',
            cairoDate: '2026-12-06',
            createdAt: ts + 5000,
          },
        ],
        frictionEvents: [],
      });
      const legacyRes = await importProgressBackup(legacyV1Code, targetDb);
      expect(legacyRes.importedEvents).toBe(1);
      expect(legacyRes.importedReflections).toBe(0);
    } finally {
      await targetDb.delete();
    }

    // Prototype pollution & invalid payload rejection
    const poisonedCode = encodeBackup({
      v: 1,
      exportedAt: ts,
      events: [
        {
          eventId: 'constructor',
          courseId: 'prep3-term1-science',
          type: 'card_viewed',
          lessonId: 'sci-p3t1-u1-l1',
          payloadJson: '{"cardId":"sci-p3t1-u1-l1-s1"}',
          cairoDate: '2026-12-06',
          createdAt: ts,
        },
        {
          eventId: 'xss_course',
          courseId: '<script>',
          type: 'card_viewed',
          lessonId: 'sci-p3t1-u1-l1',
          payloadJson: '{"cardId":"sci-p3t1-u1-l1-s1"}',
          cairoDate: '2026-12-06',
          createdAt: ts + 1,
        },
        {
          eventId: 'ok_sanitize',
          courseId: 'prep3-term1-science',
          type: 'activity_attempt',
          lessonId: 'sci-p3t1-u1-l1',
          payloadJson:
            '{"blockId":"l1-s2-mcq","blockType":"mcqQuestion","isCorrect":false,"attemptNumber":1,"errorKind":"<BadErr>","__proto__":{"polluted":true}}',
          cairoDate: '2026-12-06',
          createdAt: ts + 2,
        },
      ],
      frictionEvents: [
        {
          eventId: 'proto_fe',
          courseId: 'prep3-term1-science',
          lessonId: 'sci-p3t1-u1-l1',
          blockId: '__proto__',
          blockType: 'mcqQuestion',
          attemptCount: 1,
          isCorrect: false,
          cairoDate: '2026-12-06',
          createdAt: ts + 3,
        },
      ],
      reflections: {
        __proto__: 'evil',
        constructor: 'evil',
        '../bad': 'evil',
        'sci-p3t1-u1-smoking-stance': 'موقف آمن',
      },
    });

    await clearAllProgress(db);
    const poisonedRes = await importProgressBackup(poisonedCode, db);
    expect(poisonedRes.importedEvents).toBe(1);
    expect(poisonedRes.importedFriction).toBe(0);
    expect(poisonedRes.importedReflections).toBe(1);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();

    const savedEvt = await db.learningEvents.where('eventId').equals('ok_sanitize').first();
    expect(savedEvt?.payloadJson).not.toContain('__proto__');
    expect(JSON.parse(savedEvt!.payloadJson)).toEqual({
      blockId: 'l1-s2-mcq',
      blockType: 'mcqQuestion',
      isCorrect: false,
      attemptNumber: 1,
      errorKind: 'BadErr',
    });

    await clearAllProgress(db);
    expect(await db.learningEvents.count()).toBe(0);
    expect(await db.frictionEvents.count()).toBe(0);
    expect(await getReflectionResponse('sci-p3t1-u1-smoking-stance', db)).toBeNull();
  });

  it('rejects non-trackable display-only block types (workedExample, codeView) on backup import while keeping heroHook trackable', async () => {
    expect(VALID_BLOCK_TYPES.has('workedExample')).toBe(true);
    expect(VALID_BLOCK_TYPES.has('codeView')).toBe(true);
    expect(NON_TRACKABLE_DISPLAY_BLOCK_TYPES.has('workedExample')).toBe(true);
    expect(NON_TRACKABLE_DISPLAY_BLOCK_TYPES.has('codeView')).toBe(true);
    expect(TRACKABLE_BLOCK_TYPES.has('workedExample')).toBe(false);
    expect(TRACKABLE_BLOCK_TYPES.has('codeView')).toBe(false);
    expect(TRACKABLE_BLOCK_TYPES.has('heroHook')).toBe(true);

    const ts = Date.UTC(2026, 11, 6, 12, 0, 0);
    const displayOnlyBackup = encodeBackup({
      v: 1,
      exportedAt: ts,
      events: [
        {
          eventId: 'evt_we_reject',
          courseId: 'prep3-term1-science',
          type: 'activity_attempt',
          lessonId: 'sci-p3t1-u1-l1',
          payloadJson: '{"blockId":"we-1","blockType":"workedExample","isCorrect":true,"attemptNumber":1}',
          cairoDate: '2026-12-06',
          createdAt: ts,
        },
        {
          eventId: 'evt_cv_reject',
          courseId: 'prep3-term1-science',
          type: 'activity_attempt',
          lessonId: 'sci-p3t1-u1-l1',
          payloadJson: '{"blockId":"cv-1","blockType":"codeView","isCorrect":true,"attemptNumber":1}',
          cairoDate: '2026-12-06',
          createdAt: ts + 1,
        },
        {
          eventId: 'evt_hh_accept',
          courseId: 'prep3-term1-science',
          type: 'activity_attempt',
          lessonId: 'sci-p3t1-u1-l1',
          payloadJson: '{"blockId":"hh-1","blockType":"heroHook","isCorrect":true,"attemptNumber":1}',
          cairoDate: '2026-12-06',
          createdAt: ts + 2,
        },
      ],
      frictionEvents: [
        {
          eventId: 'fe_we_reject',
          courseId: 'prep3-term1-science',
          lessonId: 'sci-p3t1-u1-l1',
          blockId: 'we-1',
          blockType: 'workedExample',
          attemptCount: 1,
          isCorrect: false,
          cairoDate: '2026-12-06',
          createdAt: ts + 3,
        },
        {
          eventId: 'fe_hh_accept',
          courseId: 'prep3-term1-science',
          lessonId: 'sci-p3t1-u1-l1',
          blockId: 'hh-1',
          blockType: 'heroHook',
          attemptCount: 1,
          isCorrect: false,
          cairoDate: '2026-12-06',
          createdAt: ts + 4,
        },
      ],
      reflections: {},
    });

    await clearAllProgress(db);
    const res = await importProgressBackup(displayOnlyBackup, db);
    expect(res.importedEvents).toBe(1);
    expect(res.importedFriction).toBe(1);
    expect(await db.learningEvents.where('eventId').equals('evt_we_reject').count()).toBe(0);
    expect(await db.learningEvents.where('eventId').equals('evt_cv_reject').count()).toBe(0);
    expect(await db.learningEvents.where('eventId').equals('evt_hh_accept').count()).toBe(1);
    expect(await db.frictionEvents.where('eventId').equals('fe_we_reject').count()).toBe(0);
    expect(await db.frictionEvents.where('eventId').equals('fe_hh_accept').count()).toBe(1);
  });

  it('preserves backend courseId resolution, unconditional dual-write, Cairo dates, and storage.persist()', async () => {
    expect(canonicalCourseId('prep3-term2')).toBe(TERM2_COURSE_ID);
    expect(canonicalCourseId('prep3-term1-science')).toBe(SCIENCE_PHASE1_COURSE_ID);
    expect(normalizeCourseId(undefined)).toBe('prep3-term1');

    expect(resolveCourseIdForLesson('sci-p3t1-u1-l1')).toBe(SCIENCE_PHASE1_COURSE_ID);
    expect(resolveCourseIdForLesson('ict-p3t1-u1-l1')).toBe(ICT_TERM1_COURSE_ID);
    expect(resolveCourseIdForLesson('math-p3t1-u1-l1')).toBe(MATH_TERM1_COURSE_ID);
    expect(resolveCourseIdForLesson('soc-p3t1-u1-l1')).toBe(SOCIAL_TERM1_COURSE_ID);
    expect(resolveCourseIdForLesson('ar-p3t1-u1-l1')).toBe(ARABIC_TERM1_COURSE_ID);
    expect(resolveCourseIdForLesson('en-p3t1-start-l1')).toBe(ENGLISH_TERM1_COURSE_ID);
    expect(resolveCourseIdForLesson('en-p3t1-u1-l1')).toBe(ENGLISH_TERM1_COURSE_ID);
    expect(resolveCourseIdForLesson('1.1')).toBe('prep3-term1');
    expect(resolveCourseIdForLesson('10.1')).toBe(TERM2_COURSE_ID);
    expect(resolveCourseIdForStation('sci-p3t1-u1')).toBe(SCIENCE_PHASE1_COURSE_ID);
    expect(resolveCourseIdForStation('math-p3t1-u2')).toBe(MATH_TERM1_COURSE_ID);
    expect(resolveCourseIdForStation('soc-p3t1-u3')).toBe(SOCIAL_TERM1_COURSE_ID);
    expect(resolveCourseIdForStation('ar-p3t1-u1')).toBe(ARABIC_TERM1_COURSE_ID);
    expect(resolveCourseIdForStation('en-p3t1-u4')).toBe(ENGLISH_TERM1_COURSE_ID);
    expect(inferCourseIdFromIds(undefined, 'sci-p3t1-u1-l2')).toBe(SCIENCE_PHASE1_COURSE_ID);
    expect(inferCourseIdFromIds(undefined, 'math-p3t1-u2-l1')).toBe(MATH_TERM1_COURSE_ID);
    expect(inferCourseIdFromIds(undefined, 'soc-p3t1-u1-l3')).toBe(SOCIAL_TERM1_COURSE_ID);
    expect(inferCourseIdFromIds(undefined, 'ar-p3t1-u3-l4')).toBe(ARABIC_TERM1_COURSE_ID);
    expect(inferCourseIdFromIds(undefined, 'en-p3t1-rev1-l1')).toBe(ENGLISH_TERM1_COURSE_ID);
    expect(inferCourseIdFromIds(undefined, undefined, 'ar-fc-u1-l2-01')).toBe(ARABIC_TERM1_COURSE_ID);
    expect(inferCourseIdFromIds(undefined, undefined, 'en-fc-start-01')).toBe(ENGLISH_TERM1_COURSE_ID);
    expect(inferCourseIdFromIds(undefined, undefined, 'math-fc-u1-l1-01')).toBe(MATH_TERM1_COURSE_ID);
    expect(inferCourseIdFromIds(undefined, undefined, 'soc-fc-u1-l1-01')).toBe(SOCIAL_TERM1_COURSE_ID);

    // 2026-11-16T22:30:00Z is 2026-11-17T00:30:00+02:00 in Africa/Cairo
    expect(getCairoDateString(new Date('2026-11-16T22:30:00Z'))).toBe('2026-11-17');
    expect(getCairoDate(new Date('2026-11-16T22:30:00Z'))).toBe('2026-11-17');

    // recordActivityAttempt dual-writes unconditionally into learningEvents & frictionEvents
    await recordActivityAttempt(
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1-s2',
      {
        blockId: 'l1-s2-mcq',
        blockType: 'mcqQuestion',
        isCorrect: true,
        attemptNumber: 1,
      },
      db,
      Date.UTC(2026, 11, 6, 9, 0, 0),
    );
    expect(await db.learningEvents.count()).toBe(1);
    expect(await db.frictionEvents.count()).toBe(1);

    // Idempotent duplicate eventId
    await recordLearningEvent(
      {
        eventId: 'dup_sci_evt',
        type: 'lesson_completed',
        lessonId: 'sci-p3t1-u1-l1',
        payload: {},
        createdAt: 1000,
      },
      db,
    );
    await recordLearningEvent(
      {
        eventId: 'dup_sci_evt',
        type: 'lesson_completed',
        lessonId: 'sci-p3t1-u1-l1',
        payload: {},
        createdAt: 1000,
      },
      db,
    );
    expect(await db.learningEvents.where('eventId').equals('dup_sci_evt').count()).toBe(1);

    const legacyStats = await getLearnerStats(db, { courseId: 'prep3-term1-science' });
    expect(legacyStats.completedLessonIds).toEqual(['sci-p3t1-u1-l1']);
    expect(deriveLearnerStats([], []).totalCompletedLessons).toBe(0);

    const unsupportedPersist = await requestPersistentStorage();
    expect(unsupportedPersist).toEqual({ supported: false, persisted: false });
    vi.stubGlobal('navigator', {
      storage: {
        persisted: vi.fn().mockResolvedValue(false),
        persist: vi.fn().mockResolvedValue(true),
      },
    });
    expect(await requestPersistentStorage()).toEqual({ supported: true, persisted: true });
  });

  it('round-trips SL1: backup export/import across all 6 active Prep 3 Term 1 courses without dropping records', async () => {
    const courses = [
      { courseId: SCIENCE_PHASE1_COURSE_ID, lessonId: 'sci-p3t1-u1-l1', stationId: 'sci-p3t1-u1-l1-s2', blockId: 'sci-blk-1' },
      { courseId: ICT_TERM1_COURSE_ID, lessonId: 'ict-p3t1-u1-l1', stationId: 'ict-p3t1-u1-l1-s2', blockId: 'ict-blk-1' },
      { courseId: MATH_TERM1_COURSE_ID, lessonId: 'math-p3t1-u1-l1', stationId: 'math-p3t1-u1-l1-s2', blockId: 'math-blk-1' },
      { courseId: SOCIAL_TERM1_COURSE_ID, lessonId: 'soc-p3t1-u1-l1', stationId: 'soc-p3t1-u1-l1-s2', blockId: 'soc-blk-1' },
      { courseId: ARABIC_TERM1_COURSE_ID, lessonId: 'ar-p3t1-u1-l1', stationId: 'ar-p3t1-u1-l1-s2', blockId: 'ar-blk-1' },
      { courseId: ENGLISH_TERM1_COURSE_ID, lessonId: 'en-p3t1-start-l1', stationId: 'en-p3t1-start-l1-s2', blockId: 'en-blk-1' },
    ];

    const baseTs = Date.UTC(2026, 11, 10, 12, 0, 0);
    for (let i = 0; i < courses.length; i += 1) {
      const c = courses[i]!;
      await recordTileAttempt(
        c.courseId,
        c.lessonId,
        c.stationId,
        c.blockId,
        'mcqQuestion',
        i % 2 === 0,
        1,
        i % 2 === 0 ? undefined : 'mcq_wrong',
        db,
        baseTs + i * 1000,
      );
      await recordSectionViewed(
        c.courseId,
        c.lessonId,
        c.stationId,
        0,
        4,
        db,
        baseTs + i * 1000 + 500,
      );
    }

    const exported = await exportProgressBackup(db);
    expect(exported.startsWith('SL1:')).toBe(true);

    const targetDb = new IctDatabase(`zaty_all6_import_${Math.random().toString(36).slice(2)}`);
    try {
      const res = await importProgressBackup(exported, targetDb);
      expect(res.importedEvents).toBe(12);
      expect(res.importedFriction).toBe(6);

      const importedEvents = await targetDb.learningEvents.toArray();
      const importedFriction = await targetDb.frictionEvents.toArray();
      expect(new Set(importedEvents.map((e) => e.courseId))).toEqual(
        new Set(courses.map((c) => c.courseId)),
      );
      expect(new Set(importedFriction.map((f) => f.courseId))).toEqual(
        new Set(courses.map((c) => c.courseId)),
      );
    } finally {
      await targetDb.delete();
    }
  });
});
