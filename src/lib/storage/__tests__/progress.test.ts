import 'fake-indexeddb/auto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { LessonPack } from '@/types/curriculum';
import { IctDatabase } from '../db';
import {
  PREP3_TERM1_TOPOLOGY,
  PREP3_TERM2_TOPOLOGY,
  TERM2_COURSE_ID,
  VALID_LEARNING_EVENT_TYPES,
  canonicalCourseId,
  clearAllProgress,
  deriveLearnerStats,
  exportProgressBackup,
  getCachedLesson,
  getCairoDate,
  getCairoDateString,
  getLearnerStats,
  importProgressBackup,
  normalizeCourseId,
  recordActivityAttempt,
  recordCardViewed,
  recordFlashcardReviewed,
  recordLearningEvent,
  recordLessonCompleted,
  recordQuizSubmitted,
  recordStationUnlocked,
  requestPersistentStorage,
  resolveCourseIdForLesson,
  resolveCourseIdForStation,
  syncLessonCache,
} from '../progress';

function createSampleLesson(version: number): LessonPack {
  return {
    id: '1.1',
    stationId: 'station-1',
    unitId: 'unit-1',
    order: 1,
    title: version === 1 ? 'يعني إيه مشكلة؟' : 'يعني إيه مشكلة؟ (محدّث)',
    durationMin: 8,
    contentVersion: version,
    access: 'free',
    status: 'ready',
    objectives: ['يشرح معنى المشكلة'],
    cards: [
      {
        id: 'card-1',
        title: 'البداية',
        role: 'hero',
        blocks: [
          {
            id: 'b1',
            type: 'heroHook',
            data: {
              title: 'يعني إيه مشكلة؟',
              durationMin: 8,
              goal: 'تعرف معنى المشكلة',
              hook: 'بطارية الموبايل ٥٪!',
            },
          },
        ],
      },
    ],
    summary: 'المشكلة هدف + عائق.',
    additionalSources: [],
    sources: [],
    nextStep: {
      kind: 'lesson',
      targetId: '1.2',
      label: 'الدرس الجاي',
    },
  };
}

describe('storage/progress event-sourced layer', () => {
  let db: IctDatabase;

  beforeEach(() => {
    db = new IctDatabase(`test_db_${Math.random().toString(36).slice(2)}`);
  });

  afterEach(async () => {
    await db.delete();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('derives XP, completed lessons, and avoids duplicate XP on repeated views/completions', async () => {
    const day1 = Date.UTC(2026, 10, 16, 10, 0, 0);

    await recordCardViewed(
      '1.1',
      'station-1',
      { cardId: 'c1', cardIndex: 0, totalCards: 3 },
      db,
      day1,
    );
    // Viewing the same card again updates position without duplicating +2 XP
    await recordCardViewed(
      '1.1',
      'station-1',
      { cardId: 'c1', cardIndex: 0, totalCards: 3 },
      db,
      day1 + 1000,
    );
    await recordActivityAttempt(
      '1.1',
      'station-1',
      { blockId: 'act1', blockType: 'sortingBuckets', isCorrect: true, attemptNumber: 1 },
      db,
      day1 + 2000,
    );
    await recordLessonCompleted('1.1', 'station-1', {}, db, day1 + 3000);
    // Completing same lesson twice does not double-count XP
    await recordLessonCompleted('1.1', 'station-1', {}, db, day1 + 4000);

    const stats = await getLearnerStats(db, {
      todayCairoDate: getCairoDate(day1),
    });

    // +2 (c1) + 5 (act1) + 30 (lesson 1.1) = 37
    expect(stats.xp).toBe(37);
    expect(stats.totalCompletedLessons).toBe(1);
    expect(stats.completedLessonIds).toEqual(['1.1']);
    expect(stats.todayLessonsCount).toBe(1);
    expect(stats.badges.find((b) => b.id === 'first_lesson')?.unlocked).toBe(true);
    expect(stats.badges.find((b) => b.id === 'first_station')?.unlocked).toBe(false);
  });

  it('computes Cairo-date streaks accurately across consecutive and broken days', async () => {
    const d1 = Date.UTC(2026, 10, 10, 12, 0, 0);
    const d2 = Date.UTC(2026, 10, 11, 12, 0, 0);
    const d3 = Date.UTC(2026, 10, 12, 12, 0, 0);

    await recordLessonCompleted('1.1', 'station-1', {}, db, d1);
    await recordLessonCompleted('1.2', 'station-1', {}, db, d2);
    await recordLessonCompleted('1.3', 'station-1', {}, db, d3);

    // Active on day 3 -> streak is 3
    const onDay3 = await getLearnerStats(db, { todayCairoDate: '2026-11-12' });
    expect(onDay3.streakDays).toBe(3);
    expect(onDay3.longestStreakDays).toBe(3);
    expect(onDay3.badges.find((b) => b.id === 'streak_3')?.unlocked).toBe(true);

    // Next day (before studying today) -> streak still preserved at 3
    const onDay4Morning = await getLearnerStats(db, { todayCairoDate: '2026-11-13' });
    expect(onDay4Morning.streakDays).toBe(3);

    // Two days missed -> current streak resets to 0, longest remains 3, badge stays unlocked
    const onDay5 = await getLearnerStats(db, { todayCairoDate: '2026-11-14' });
    expect(onDay5.streakDays).toBe(0);
    expect(onDay5.longestStreakDays).toBe(3);
    expect(onDay5.badges.find((b) => b.id === 'streak_3')?.unlocked).toBe(true);
  });

  it('unlocks all 6 badges when milestones are achieved', async () => {
    const baseTs = Date.UTC(2026, 10, 14, 9, 0, 0);
    // 3 consecutive days of activity
    await recordCardViewed(
      '1.1',
      'station-1',
      { cardId: 'c1', cardIndex: 0, totalCards: 2 },
      db,
      baseTs,
    );
    await recordCardViewed(
      '1.1',
      'station-1',
      { cardId: 'c2', cardIndex: 1, totalCards: 2 },
      db,
      baseTs + 86_400_000,
    );

    let offset = baseTs + 2 * 86_400_000;
    for (const stationId of PREP3_TERM1_TOPOLOGY.allStations) {
      for (const lessonId of PREP3_TERM1_TOPOLOGY.stationLessons[stationId]) {
        offset += 1000;
        await recordLessonCompleted(lessonId, stationId, {}, db, offset);
      }
    }

    await recordQuizSubmitted(
      'station-1',
      'station-1',
      {
        mode: 'station',
        stationId: 'station-1',
        score: 10,
        total: 10,
        percentage: 100,
        wrongQuestionIds: [],
        wrongMicroLessonIds: [],
      },
      db,
      offset + 5000,
    );

    const stats = await getLearnerStats(db, { todayCairoDate: '2026-11-16' });
    expect(stats.totalCompletedLessons).toBe(29);
    expect(stats.badges.every((b) => b.unlocked)).toBe(true);
  });

  it('tracks friction_events and sorts weakSpots by wrong attempts', async () => {
    const ts = Date.UTC(2026, 10, 16, 14, 0, 0);
    await recordActivityAttempt(
      '1.3',
      'station-1',
      {
        blockId: 'lab-1',
        blockType: 'codeLab',
        isCorrect: false,
        attemptNumber: 1,
        errorKind: 'ValueError',
      },
      db,
      ts,
    );
    await recordActivityAttempt(
      '1.3',
      'station-1',
      {
        blockId: 'lab-1',
        blockType: 'codeLab',
        isCorrect: false,
        attemptNumber: 2,
        errorKind: 'SyntaxError',
      },
      db,
      ts + 1000,
    );
    await recordActivityAttempt(
      '1.3',
      'station-1',
      {
        blockId: 'lab-1',
        blockType: 'codeLab',
        isCorrect: true,
        attemptNumber: 3,
      },
      db,
      ts + 2000,
    );
    await recordActivityAttempt(
      '1.1',
      'station-1',
      {
        blockId: 'q-1',
        blockType: 'quizQuestion',
        isCorrect: false,
        attemptNumber: 1,
        errorKind: 'wrong_option',
      },
      db,
      ts + 3000,
    );

    const stats = await getLearnerStats(db, { todayCairoDate: '2026-11-16' });
    expect(stats.weakSpots).toHaveLength(2);
    expect(stats.weakSpots[0]).toMatchObject({
      lessonId: '1.3',
      blockId: 'lab-1',
      wrongAttempts: 2,
      totalAttempts: 3,
      lastErrorKind: 'SyntaxError',
    });
    expect(stats.weakSpots[1]).toMatchObject({
      lessonId: '1.1',
      blockId: 'q-1',
      wrongAttempts: 1,
      totalAttempts: 1,
    });
  });

  it('updates lesson cache on contentVersion bump without erasing learner progress', async () => {
    const ts = Date.UTC(2026, 10, 16, 15, 0, 0);
    await recordLessonCompleted('1.1', 'station-1', {}, db, ts);

    const v1 = createSampleLesson(1);
    const firstSync = await syncLessonCache(v1, db);
    expect(firstSync.updated).toBe(true);
    expect(await getCachedLesson('1.1', 1, db)).toMatchObject({ title: 'يعني إيه مشكلة؟' });
    expect(await getCachedLesson('1.1', 2, db)).toBeNull();

    const sameSync = await syncLessonCache(v1, db);
    expect(sameSync.updated).toBe(false);

    const v2 = createSampleLesson(2);
    const bumpSync = await syncLessonCache(v2, db);
    expect(bumpSync.updated).toBe(true);
    expect(await getCachedLesson('1.1', 2, db)).toMatchObject({
      title: 'يعني إيه مشكلة؟ (محدّث)',
    });

    const stats = await getLearnerStats(db, { todayCairoDate: '2026-11-16' });
    expect(stats.completedLessonIds).toEqual(['1.1']);
  });

  it('exports and imports SL1 backup code with UTF-8 Arabic and union deduplication', async () => {
    const ts = Date.UTC(2026, 10, 16, 16, 0, 0);
    await recordLessonCompleted('1.1', 'station-1', {}, db, ts);
    await recordFlashcardReviewed(
      '1.1',
      'station-1',
      { cardId: 'fc-1', stationId: 'station-1', result: 'review_again' },
      db,
      ts + 1000,
    );
    await recordActivityAttempt(
      '1.1',
      'station-1',
      {
        blockId: 'sort-1',
        blockType: 'sortingBuckets',
        isCorrect: false,
        attemptNumber: 1,
        errorKind: 'mismatch',
      },
      db,
      ts + 2000,
    );

    const backupCode = await exportProgressBackup(db);
    expect(backupCode.startsWith('SL1:')).toBe(true);

    // Import into a second fresh DB that already has 1 local event
    const targetDb = new IctDatabase(`target_db_${Math.random().toString(36).slice(2)}`);
    try {
      await recordLessonCompleted('1.2', 'station-1', {}, targetDb, ts + 5000);

      // Add whitespace/newlines to test mobile copy-paste tolerance
      const formattedCode = `${backupCode.slice(0, 20)}\n  ${backupCode.slice(20)}`;
      const res = await importProgressBackup(formattedCode, targetDb);
      expect(res.importedEvents).toBe(3);
      expect(res.importedFriction).toBe(1);
      expect(res.stats.completedLessonIds).toEqual(['1.1', '1.2']);
      expect(res.stats.flashcardStates['fc-1']?.status).toBe('review_again');
      expect(res.stats.weakSpots).toHaveLength(1);

      // Re-importing same code skips duplicates cleanly
      const repeat = await importProgressBackup(backupCode, targetDb);
      expect(repeat.importedEvents).toBe(0);
      expect(repeat.importedFriction).toBe(0);
    } finally {
      await targetDb.delete();
    }

    await expect(importProgressBackup('INVALID_CODE', db)).rejects.toThrow();
    await clearAllProgress(db);
    const cleared = await getLearnerStats(db);
    expect(cleared.xp).toBe(0);
    expect(cleared.totalCompletedLessons).toBe(0);
  });

  it('requests navigator.storage.persist() safely across supported and unsupported browsers', async () => {
    const unsupported = await requestPersistentStorage();
    expect(unsupported).toEqual({ supported: false, persisted: false });

    vi.stubGlobal('navigator', {
      storage: {
        persisted: vi.fn().mockResolvedValue(false),
        persist: vi.fn().mockResolvedValue(true),
      },
    });
    const granted = await requestPersistentStorage();
    expect(granted).toEqual({ supported: true, persisted: true });
    vi.unstubAllGlobals();
  });

  it('derives deterministic state independently via pure deriveLearnerStats', () => {
    const stats = deriveLearnerStats([], [], { todayCairoDate: '2026-11-16' });
    expect(stats.xp).toBe(0);
    expect(stats.badges).toHaveLength(6);
    expect(Object.keys(stats.stationProgress)).toHaveLength(9);
  });

  it('handles Africa/Cairo UTC midnight crossover and idempotent eventId writes', async () => {
    // 2026-11-16T22:30:00Z is 2026-11-17T00:30:00+02:00 in Africa/Cairo
    expect(getCairoDateString(new Date('2026-11-16T22:30:00Z'))).toBe('2026-11-17');

    const evt1 = await recordLearningEvent(
      {
        eventId: 'dup_evt_1',
        type: 'lesson_completed',
        lessonId: '1.1',
        stationId: 'station-1',
        payload: { xpAwarded: 30 },
        cairoDate: '2026-11-17',
        createdAt: 1000,
      },
      db,
    );
    const evt2 = await recordLearningEvent(
      {
        eventId: evt1.eventId,
        type: 'lesson_completed',
        lessonId: '1.1',
        stationId: 'station-1',
        payload: { xpAwarded: 30 },
        cairoDate: '2026-11-17',
        createdAt: 1000,
      },
      db,
    );

    expect(evt2.eventId).toBe('dup_evt_1');
    expect(await db.learningEvents.count()).toBe(1);
  });

  it('defaults courseId to prep3-term1 and isolates stats when filtering by courseId', async () => {
    const ts = Date.UTC(2026, 10, 16, 15, 0, 0);
    const defaultEvt = await recordLearningEvent(
      {
        eventId: 'evt_ict_1',
        type: 'lesson_completed',
        lessonId: '1.1',
        stationId: 'station-1',
        payload: { xpAwarded: 50 },
        createdAt: ts,
      },
      db,
    );
    expect(defaultEvt.courseId).toBe('prep3-term1');

    await recordLearningEvent(
      {
        eventId: 'evt_sci_1',
        courseId: 'prep3-term1-science',
        type: 'lesson_completed',
        lessonId: 'sci-1.1',
        stationId: 'sci-station-1',
        payload: { xpAwarded: 40 },
        createdAt: ts + 1000,
      },
      db,
    );

    const ictStats = await getLearnerStats(db, {
      todayCairoDate: getCairoDate(ts),
      courseId: 'prep3-term1',
    });
    expect(ictStats.xp).toBe(50);
    expect(ictStats.completedLessonIds).toEqual(['1.1']);

    const scienceStats = await getLearnerStats(db, {
      todayCairoDate: getCairoDate(ts),
      courseId: 'prep3-term1-science',
    });
    expect(scienceStats.xp).toBe(40);
    expect(scienceStats.completedLessonIds).toEqual(['sci-1.1']);
  });

  it('canonicalizes courseId aliases and resolves Term 1 vs Term 2 from station/lesson IDs', () => {
    expect(canonicalCourseId('prep3-term2')).toBe(TERM2_COURSE_ID);
    expect(canonicalCourseId('prep3-term2-ict')).toBe(TERM2_COURSE_ID);
    expect(canonicalCourseId('term-2')).toBe(TERM2_COURSE_ID);
    expect(normalizeCourseId('prep3-term1')).toBe('prep3-term1');
    expect(normalizeCourseId('term-1')).toBe('prep3-term1');
    expect(normalizeCourseId('prep3-term1-science')).toBe('prep3-term1-science');
    expect(normalizeCourseId(undefined)).toBe('prep3-term1');

    expect(resolveCourseIdForStation('station-1')).toBe('prep3-term1');
    expect(resolveCourseIdForStation('station-9')).toBe('prep3-term1');
    expect(resolveCourseIdForStation('station-10')).toBe(TERM2_COURSE_ID);
    expect(resolveCourseIdForStation('station-15')).toBe(TERM2_COURSE_ID);

    expect(resolveCourseIdForLesson('1.1')).toBe('prep3-term1');
    expect(resolveCourseIdForLesson('9.3')).toBe('prep3-term1');
    expect(resolveCourseIdForLesson('10.1')).toBe(TERM2_COURSE_ID);
    expect(resolveCourseIdForLesson('15.3')).toBe(TERM2_COURSE_ID);
  });

  it('auto-resolves Term 2 courseId on record* and syncLessonCache even when localStorage defaults to Term 1', async () => {
    const storageMock = {
      getItem: vi.fn((key: string) =>
        key === 'zaty_active_course_id' ? 'prep3-term1' : null,
      ),
    };
    vi.stubGlobal('window', { localStorage: storageMock });

    const ts = Date.UTC(2026, 10, 18, 12, 0, 0);
    const e1 = await recordCardViewed(
      '10.1',
      'station-10',
      { cardId: '10.1-c1', cardIndex: 0, totalCards: 5 },
      db,
      ts,
    );
    const e2 = await recordLessonCompleted('10.1', 'station-10', {}, db, ts + 1000);
    const e3 = await recordActivityAttempt(
      '11.1',
      'station-11',
      { blockId: '11.1-lab', blockType: 'codeLab', isCorrect: true, attemptNumber: 1 },
      db,
      ts + 2000,
    );
    const e4 = await recordStationUnlocked('station-12', db, ts + 3000);

    expect(e1.courseId).toBe(TERM2_COURSE_ID);
    expect(e2.courseId).toBe(TERM2_COURSE_ID);
    expect(e3.courseId).toBe(TERM2_COURSE_ID);
    expect(e4.courseId).toBe(TERM2_COURSE_ID);

    const term2Lesson: LessonPack = {
      ...createSampleLesson(1),
      id: '10.1',
      stationId: 'station-10',
      unitId: 'unit-3',
    };
    const cached = await syncLessonCache(term2Lesson, db);
    expect(cached.record.courseId).toBe(TERM2_COURSE_ID);

    const term1Stats = await getLearnerStats(db, { courseId: 'prep3-term1' });
    expect(term1Stats.xp).toBe(0);
    expect(term1Stats.completedLessonIds).toEqual([]);

    const term2Stats = await getLearnerStats(db, { courseId: 'prep3-term2' });
    expect(term2Stats.completedLessonIds).toEqual(['10.1']);
    expect(term2Stats.stationProgress['station-12']?.earlyChallengeUnlocked).toBe(true);
  });

  it('derives Term 2 badges (9 Unit 3 lessons / 18 Term 2 lessons) and merges legacy prep3-term2 with prep3-term2-ict', async () => {
    const baseTs = Date.UTC(2026, 10, 15, 10, 0, 0);
    let offset = baseTs;

    for (const stationId of PREP3_TERM2_TOPOLOGY.allStations) {
      for (const lessonId of PREP3_TERM2_TOPOLOGY.stationLessons[stationId]) {
        offset += 1000;
        if (lessonId === '10.1') {
          // Bypass recordLessonCompleted canonicalization to verify legacy stored 'prep3-term2' rows merge accurately
          await db.learningEvents.add({
            eventId: 'legacy-term2-10-1',
            courseId: 'prep3-term2',
            type: 'lesson_completed',
            lessonId,
            stationId,
            payloadJson: JSON.stringify({ xpAwarded: 30 }),
            cairoDate: getCairoDate(offset),
            createdAt: offset,
          });
        } else {
          await recordLessonCompleted(lessonId, stationId, {}, db, offset, 'prep3-term2-ict');
        }
      }
    }

    const stats = await getLearnerStats(db, { courseId: 'prep3-term2-ict' });
    expect(stats.totalCompletedLessons).toBe(18);

    // Ensure quiz_submitted scores above MAX_IMPORTED_METRIC_VALUE are not falsely treated as perfect when score < total
    const nearPerfect = deriveLearnerStats(
      [
        {
          eventId: 'quiz-cap-edge',
          courseId: 'prep3-term1',
          type: 'quiz_submitted',
          lessonId: 'exam-1',
          payloadJson: JSON.stringify({
            quizId: 'exam-1',
            score: 1_000_000,
            total: 1_000_001,
            percentage: 99,
          }),
          cairoDate: '2026-11-15',
          createdAt: baseTs,
        },
      ],
      [],
    );
    expect(nearPerfect.badges.find((b) => b.id === 'perfect_quiz')?.unlocked).toBe(false);

    const unitHero = stats.badges.find((b) => b.id === 'unit_1_hero');
    const termComplete = stats.badges.find((b) => b.id === 'term_1_complete');
    expect(unitHero).toMatchObject({
      unlocked: true,
      title: 'بطل الوحدة الثالثة',
      description: 'أكمل جميع دروس الوحدة الثالثة (٩ دروس)',
    });
    expect(termComplete).toMatchObject({
      unlocked: true,
      title: 'ختام الترم الثاني',
      description: 'أكمل جميع دروس الترم الثاني (١٨ درسًا)',
    });

    const directAliasStats = deriveLearnerStats(
      await db.learningEvents.toArray(),
      [],
      'prep3-term2',
    );
    expect(directAliasStats.totalCompletedLessons).toBe(18);
  });

  it('hardens importProgressBackup against oversized, malformed, and unsafe payloads', async () => {
    const oversizedCode = `SL1:${'A'.repeat(2_000_005)}`;
    await expect(importProgressBackup(oversizedCode, db)).rejects.toThrow();

    const encodeBackup = (payload: unknown): string => {
      const json = JSON.stringify(payload);
      const bytes = new TextEncoder().encode(json);
      let bin = '';
      for (let i = 0; i < bytes.length; i += 1) {
        bin += String.fromCharCode(bytes[i]);
      }
      return `SL1:${btoa(bin)}`;
    };

    const tooManyEvents = Array.from({ length: 10_001 }, (_, i) => ({
      eventId: `e_${i}`,
      type: 'lesson_completed',
      lessonId: '1.1',
      payloadJson: '{}',
      cairoDate: '2026-11-16',
      createdAt: 1000 + i,
    }));
    await expect(
      importProgressBackup(
        encodeBackup({ v: 1, exportedAt: Date.now(), events: tooManyEvents, frictionEvents: [] }),
        db,
      ),
    ).rejects.toThrow();

    expect(VALID_LEARNING_EVENT_TYPES.has('lesson_completed')).toBe(true);

    const mixedBackup = encodeBackup({
      v: 1,
      exportedAt: Date.now(),
      events: [
        // Valid Term 2 event with legacy courseId alias -> should import & normalize
        {
          eventId: 'valid_t2_evt',
          courseId: 'prep3-term2',
          type: 'lesson_completed',
          lessonId: '10.1',
          stationId: 'station-10',
          payloadJson: '{"xpAwarded":30}',
          cairoDate: '2026-11-16',
          createdAt: 5000,
        },
        // Invalid type
        {
          eventId: 'bad_type_evt',
          type: 'admin_override',
          lessonId: '1.1',
          payloadJson: '{}',
          cairoDate: '2026-11-16',
          createdAt: 5001,
        },
        // Invalid lessonId (XSS/path)
        {
          eventId: 'bad_lesson_evt',
          type: 'lesson_completed',
          lessonId: '../etc/passwd',
          payloadJson: '{}',
          cairoDate: '2026-11-16',
          createdAt: 5002,
        },
        // Non-object payloadJson
        {
          eventId: 'bad_payload_array',
          type: 'lesson_completed',
          lessonId: '1.1',
          payloadJson: '[1,2,3]',
          cairoDate: '2026-11-16',
          createdAt: 5003,
        },
        // Oversized payloadJson (> 16_384 bytes)
        {
          eventId: 'bad_payload_size',
          type: 'lesson_completed',
          lessonId: '1.1',
          payloadJson: JSON.stringify({ pad: 'x'.repeat(17_000) }),
          cairoDate: '2026-11-16',
          createdAt: 5004,
        },
        // Invalid cairoDate
        {
          eventId: 'bad_date_evt',
          type: 'lesson_completed',
          lessonId: '1.1',
          payloadJson: '{}',
          cairoDate: '2026-02-31',
          createdAt: 5005,
        },
        // Non-finite createdAt
        {
          eventId: 'bad_ts_evt',
          type: 'lesson_completed',
          lessonId: '1.1',
          payloadJson: '{}',
          cairoDate: '2026-11-16',
          createdAt: -10,
        },
      ],
      frictionEvents: [
        // Valid friction event with unsafe errorKind characters -> sanitized
        {
          eventId: 'valid_fe_1',
          courseId: 'prep3-term2',
          lessonId: '11.1',
          stationId: 'station-11',
          blockId: 'lab-1',
          blockType: 'codeLab',
          attemptCount: 2,
          isCorrect: false,
          errorKind: '<FileNotFoundError>\n',
          cairoDate: '2026-11-16',
          createdAt: 6000,
        },
        // Invalid blockType -> rejected
        {
          eventId: 'bad_fe_type',
          lessonId: '11.1',
          blockId: 'lab-1',
          blockType: 'scriptTag',
          attemptCount: 1,
          isCorrect: false,
          cairoDate: '2026-11-16',
          createdAt: 6001,
        },
      ],
    });

    const result = await importProgressBackup(mixedBackup, db);
    expect(result.importedEvents).toBe(1);
    expect(result.importedFriction).toBe(1);

    const savedEvents = await db.learningEvents.toArray();
    expect(savedEvents).toHaveLength(1);
    expect(savedEvents[0].eventId).toBe('valid_t2_evt');
    expect(savedEvents[0].courseId).toBe(TERM2_COURSE_ID);

    const savedFriction = await db.frictionEvents.toArray();
    expect(savedFriction).toHaveLength(1);
    expect(savedFriction[0].courseId).toBe(TERM2_COURSE_ID);
    expect(savedFriction[0].errorKind).toBe('FileNotFoundError');
  });

  it('rejects prototype-key IDs, NaN-poisoned quiz payloads, and invalid courseId in importProgressBackup while keeping deriveLearnerStats crash-safe', async () => {
    const encodeBackup = (payload: unknown): string => {
      const json = JSON.stringify(payload);
      const bytes = new TextEncoder().encode(json);
      let bin = '';
      for (let i = 0; i < bytes.length; i += 1) {
        bin += String.fromCharCode(bytes[i]);
      }
      return `SL1:${btoa(bin)}`;
    };

    const adversarialBackup = encodeBackup({
      v: 1,
      exportedAt: Date.now(),
      events: [
        // Prototype keys across eventId, lessonId, stationId, cardId, courseId
        {
          eventId: 'proto_lesson_constructor',
          type: 'card_viewed',
          lessonId: 'constructor',
          stationId: 'station-1',
          payloadJson: '{"cardId":"c1","cardIndex":0}',
          cairoDate: '2026-11-16',
          createdAt: 7000,
        },
        {
          eventId: 'constructor',
          type: 'lesson_completed',
          lessonId: '1.1',
          payloadJson: '{}',
          cairoDate: '2026-11-16',
          createdAt: 7001,
        },
        {
          eventId: 'proto_station_tostring',
          type: 'station_unlocked',
          lessonId: '1.1',
          stationId: 'toString',
          payloadJson: '{"stationId":"valueOf"}',
          cairoDate: '2026-11-16',
          createdAt: 7002,
        },
        {
          eventId: 'proto_card_hasown',
          type: 'flashcard_reviewed',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson: '{"cardId":"hasOwnProperty","result":"known"}',
          cairoDate: '2026-11-16',
          createdAt: 7003,
        },
        {
          eventId: 'proto_card_tolocale',
          type: 'card_viewed',
          lessonId: 'isPrototypeOf',
          stationId: 'propertyIsEnumerable',
          payloadJson: '{"cardId":"toLocaleString","cardIndex":0}',
          cairoDate: '2026-11-16',
          createdAt: 7004,
        },
        // NaN XP poisoning attempts
        {
          eventId: 'nan_quiz_score',
          type: 'quiz_submitted',
          lessonId: 'station-1',
          stationId: 'station-1',
          payloadJson: '{"mode":"station","score":"evil","total":10}',
          cairoDate: '2026-11-16',
          createdAt: 7005,
        },
        {
          eventId: 'nan_lesson_xp',
          type: 'lesson_completed',
          lessonId: '1.2',
          stationId: 'station-1',
          payloadJson: '{"xpAwarded":"evil"}',
          cairoDate: '2026-11-16',
          createdAt: 7006,
        },
        // Invalid/XSS courseId
        {
          eventId: 'xss_course_id',
          courseId: '<script>alert(1)</script>',
          type: 'lesson_completed',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson: '{}',
          cairoDate: '2026-11-16',
          createdAt: 7007,
        },
        {
          eventId: 'proto_course_id',
          courseId: 'constructor',
          type: 'lesson_completed',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson: '{}',
          cairoDate: '2026-11-16',
          createdAt: 7008,
        },
      ],
      frictionEvents: [
        {
          eventId: 'proto_fe_block',
          lessonId: '1.1',
          stationId: 'station-1',
          blockId: '__proto__',
          blockType: 'codeLab',
          attemptCount: 1,
          isCorrect: false,
          cairoDate: '2026-11-16',
          createdAt: 7009,
        },
        {
          eventId: 'xss_fe_course',
          courseId: '<script>alert(1)</script>',
          lessonId: '1.1',
          stationId: 'station-1',
          blockId: 'lab-1',
          blockType: 'codeLab',
          attemptCount: 1,
          isCorrect: false,
          cairoDate: '2026-11-16',
          createdAt: 7010,
        },
      ],
    });

    const res = await importProgressBackup(adversarialBackup, db);
    expect(res.importedEvents).toBe(0);
    expect(res.importedFriction).toBe(0);
    expect(await db.learningEvents.count()).toBe(0);
    expect(await db.frictionEvents.count()).toBe(0);
    expect(Number.isFinite(res.stats.xp)).toBe(true);
    expect(res.stats.xp).toBe(0);

    // Direct deriveLearnerStats safety even if untrusted raw events contain prototype keys or NaN-producing payloads
    const directStats = deriveLearnerStats(
      [
        {
          eventId: 'raw_1',
          courseId: 'prep3-term1',
          type: 'card_viewed',
          lessonId: 'constructor',
          stationId: 'toString',
          payloadJson: '{"cardId":"valueOf","cardIndex":0}',
          cairoDate: '2026-11-16',
          createdAt: 1000,
        },
        {
          eventId: 'raw_2',
          courseId: 'prep3-term1',
          type: 'flashcard_reviewed',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson: '{"cardId":"constructor","result":"known"}',
          cairoDate: '2026-11-16',
          createdAt: 1001,
        },
        {
          eventId: 'raw_3',
          courseId: 'prep3-term1',
          type: 'quiz_submitted',
          lessonId: 'station-1',
          stationId: 'station-1',
          payloadJson: '{"mode":"station","score":"evil","total":10}',
          cairoDate: '2026-11-16',
          createdAt: 1002,
        },
      ],
      [],
      { todayCairoDate: '2026-11-16', courseId: 'prep3-term1' },
    );

    expect(Number.isFinite(directStats.xp)).toBe(true);
    expect(directStats.xp).toBe(4); // +2 card_viewed +2 flashcard_reviewed (poisoned quiz skipped)
    expect(directStats.viewedCardsByLesson['constructor']).toEqual(['valueOf']);
    expect(directStats.flashcardStates['constructor']?.status).toBe('known');
    expect(directStats.quizHistory).toHaveLength(0);

    // Valid quiz_submitted backup still imports cleanly and computes exact XP
    const validQuizBackup = encodeBackup({
      v: 1,
      exportedAt: Date.now(),
      events: [
        {
          eventId: 'valid_quiz_evt',
          type: 'quiz_submitted',
          lessonId: 'station-10',
          stationId: 'station-10',
          payloadJson: JSON.stringify({
            mode: 'station',
            stationId: 'station-10',
            score: 8,
            total: 10,
            percentage: 80,
            wrongQuestionIds: ['s10-q1'],
            wrongMicroLessonIds: ['10.1'],
          }),
          cairoDate: '2026-11-16',
          createdAt: 8000,
        },
      ],
      frictionEvents: [],
    });
    const validQuizRes = await importProgressBackup(validQuizBackup, db);
    expect(validQuizRes.importedEvents).toBe(1);
    const savedQuiz = await db.learningEvents.where('eventId').equals('valid_quiz_evt').first();
    expect(savedQuiz?.courseId).toBe(TERM2_COURSE_ID);
    const term2QuizStats = await getLearnerStats(db, { courseId: TERM2_COURSE_ID });
    expect(term2QuizStats.xp).toBe(26); // 10 + 8*2
    expect(term2QuizStats.quizHistory).toHaveLength(1);
  });

  it('rejects unbounded xpAwarded/numeric metrics (e.g. 1e308) in importProgressBackup and keeps deriveLearnerStats finite', async () => {
    const encodeBackup = (payload: unknown): string => {
      const json = JSON.stringify(payload);
      const bytes = new TextEncoder().encode(json);
      let bin = '';
      for (let i = 0; i < bytes.length; i += 1) {
        bin += String.fromCharCode(bytes[i]);
      }
      return `SL1:${btoa(bin)}`;
    };

    const overflowBackup = encodeBackup({
      v: 1,
      exportedAt: Date.now(),
      events: [
        {
          eventId: 'huge_xp_1',
          type: 'lesson_completed',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson: JSON.stringify({ xpAwarded: 1e308 }),
          cairoDate: '2026-11-16',
          createdAt: 9001,
        },
        {
          eventId: 'huge_xp_2',
          type: 'lesson_completed',
          lessonId: '1.2',
          stationId: 'station-1',
          payloadJson: JSON.stringify({ xpAwarded: 1e308 }),
          cairoDate: '2026-11-16',
          createdAt: 9002,
        },
        {
          eventId: 'over_cap_xp',
          type: 'lesson_completed',
          lessonId: '1.3',
          stationId: 'station-1',
          payloadJson: JSON.stringify({ xpAwarded: 100_001 }),
          cairoDate: '2026-11-16',
          createdAt: 9003,
        },
        {
          eventId: 'huge_quiz_score',
          type: 'quiz_submitted',
          lessonId: 'station-1',
          stationId: 'station-1',
          payloadJson: JSON.stringify({ mode: 'station', score: 1e308, total: 1e308 }),
          cairoDate: '2026-11-16',
          createdAt: 9004,
        },
        {
          eventId: 'huge_card_index',
          type: 'card_viewed',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson: JSON.stringify({ cardId: 'c1', cardIndex: 1e308 }),
          cairoDate: '2026-11-16',
          createdAt: 9005,
        },
      ],
      frictionEvents: [],
    });

    const importRes = await importProgressBackup(overflowBackup, db);
    expect(importRes.importedEvents).toBe(0);
    expect(Number.isFinite(importRes.stats.xp)).toBe(true);
    expect(importRes.stats.xp).toBe(0);

    // Direct deriveLearnerStats with raw untrusted huge numeric payloads must never overflow to Infinity
    const directBounded = deriveLearnerStats(
      [
        {
          eventId: 'raw_huge_1',
          courseId: 'prep3-term1',
          type: 'lesson_completed',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson: JSON.stringify({ xpAwarded: 1e308 }),
          cairoDate: '2026-11-16',
          createdAt: 1000,
        },
        {
          eventId: 'raw_huge_2',
          courseId: 'prep3-term1',
          type: 'lesson_completed',
          lessonId: '1.2',
          stationId: 'station-1',
          payloadJson: JSON.stringify({ xpAwarded: 1e308 }),
          cairoDate: '2026-11-16',
          createdAt: 1001,
        },
        {
          eventId: 'raw_huge_quiz',
          courseId: 'prep3-term1',
          type: 'quiz_submitted',
          lessonId: 'station-1',
          stationId: 'station-1',
          payloadJson: JSON.stringify({
            mode: 'station',
            score: 1e308,
            total: 1e308,
            stationBreakdown: { 'station-1': { correct: 1e308, total: 1e308 } },
          }),
          cairoDate: '2026-11-16',
          createdAt: 1002,
        },
      ],
      [],
      { todayCairoDate: '2026-11-16', courseId: 'prep3-term1' },
    );

    expect(Number.isFinite(directBounded.xp)).toBe(true);
    expect(directBounded.xp).toBeLessThanOrEqual(1_000_000_000);
    expect(directBounded.quizHistory[0]?.score).toBeLessThanOrEqual(1_000_000);
    expect(directBounded.quizHistory[0]?.total).toBeLessThanOrEqual(1_000_000);
    expect(JSON.parse(JSON.stringify(directBounded)).xp).toBe(directBounded.xp);
  });

  it('reconstructs sanitized payloadJson in importProgressBackup, sanitizes activity_attempt.errorKind, and rejects score > total', async () => {
    const encodeBackup = (payload: unknown): string => {
      const json = JSON.stringify(payload);
      const bytes = new TextEncoder().encode(json);
      let bin = '';
      for (let i = 0; i < bytes.length; i += 1) {
        bin += String.fromCharCode(bytes[i]);
      }
      return `SL1:${btoa(bin)}`;
    };

    const backup = encodeBackup({
      v: 1,
      exportedAt: Date.now(),
      events: [
        // activity_attempt with __proto__, unknown extra field, and unsafe errorKind
        {
          eventId: 'act_sanitize_1',
          type: 'activity_attempt',
          lessonId: '1.3',
          stationId: 'station-1',
          payloadJson:
            '{"blockId":"lab-1","blockType":"codeLab","isCorrect":false,"attemptNumber":1,"errorKind":"\\u0000<SyntaxError>\\n","__proto__":{"polluted":true},"extraInjected":"<script>"}',
          cairoDate: '2026-11-20',
          createdAt: 10_000,
        },
        // quiz_submitted with score > total -> rejected
        {
          eventId: 'quiz_score_gt_total',
          type: 'quiz_submitted',
          lessonId: 'station-1',
          stationId: 'station-1',
          payloadJson: JSON.stringify({
            mode: 'station',
            stationId: 'station-1',
            score: 15,
            total: 10,
          }),
          cairoDate: '2026-11-20',
          createdAt: 10_001,
        },
        // quiz_submitted with stationBreakdown correct > total -> rejected
        {
          eventId: 'quiz_breakdown_gt_total',
          type: 'quiz_submitted',
          lessonId: 'station-1',
          stationId: 'station-1',
          payloadJson: JSON.stringify({
            mode: 'station',
            stationId: 'station-1',
            score: 5,
            total: 10,
            stationBreakdown: { 'station-1': { correct: 9, total: 5 } },
          }),
          cairoDate: '2026-11-20',
          createdAt: 10_002,
        },
      ],
      frictionEvents: [],
    });

    const res = await importProgressBackup(backup, db);
    expect(res.importedEvents).toBe(1);
    const saved = await db.learningEvents.where('eventId').equals('act_sanitize_1').first();
    expect(saved).toBeTruthy();
    expect(saved?.payloadJson).not.toContain('__proto__');
    expect(saved?.payloadJson).not.toContain('extraInjected');
    expect(saved?.payloadJson).not.toContain('<');
    const parsedPayload = JSON.parse(saved!.payloadJson);
    expect(parsedPayload).toEqual({
      blockId: 'lab-1',
      blockType: 'codeLab',
      isCorrect: false,
      attemptNumber: 1,
      errorKind: 'SyntaxError',
    });
  });
});
