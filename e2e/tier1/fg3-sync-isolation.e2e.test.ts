import 'fake-indexeddb/auto';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { POST as registerRoute } from '@/app/api/auth/register/route';
import { POST as syncRoute } from '@/app/api/sync/route';
import { POST as frictionRoute } from '@/app/api/telemetry/friction/route';
import {
  PREP3_TERM2_TOPOLOGY,
  exportProgressBackup,
  getBadgeDefinitions,
  getLearnerStats,
  importProgressBackup,
  recordLessonCompleted,
} from '@/lib/storage/progress';
import { db } from '@/lib/storage/db';
import { createTempSqliteDb, extractCookieValue, type TempDbContext } from '../helpers/dbHarness';

describe('Tier 1 — FG3: Sync, DB Isolation & Telemetry Bounds', () => {
  let dbCtx: TempDbContext;

  beforeEach(async () => {
    await db.delete();
    await db.open();
    dbCtx = await createTempSqliteDb();
  });

  afterEach(async () => {
    dbCtx.cleanup();
    await db.delete();
  });

  it('T1.3.1: ensureSchema builds composite PKs on learning_events, friction_events, flashcard_state, and anonymous_friction_stats', async () => {
    const getPkCols = async (table: string): Promise<string[]> => {
      const info = await dbCtx.client.execute(`PRAGMA table_info(${table})`);
      return info.rows
        .filter((r) => Number(r.pk) > 0)
        .sort((a, b) => Number(a.pk) - Number(b.pk))
        .map((r) => String(r.name));
    };

    expect(await getPkCols('learning_events')).toEqual(['user_id', 'event_id']);
    expect(await getPkCols('friction_events')).toEqual(['user_id', 'id']);
    expect(await getPkCols('flashcard_state')).toEqual(['user_id', 'course_id', 'card_id']);
    expect(await getPkCols('anonymous_friction_stats')).toEqual([
      'course_id',
      'lesson_id',
      'block_id',
    ]);
  });

  it('T1.3.2: two users syncing identical eventId, friction id, and flashcard cardId remain completely isolated', async () => {
    const regA = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'user-a@example.com',
          password: 'Password!1',
          guardianConsent: true,
        }),
      }),
    );
    const regB = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'user-b@example.com',
          password: 'Password!2',
          guardianConsent: true,
        }),
      }),
    );

    const cookieA = extractCookieValue(regA.headers.get('set-cookie'), 'sl_session')!;
    const cookieB = extractCookieValue(regB.headers.get('set-cookie'), 'sl_session')!;

    const now = Date.now();
    const syncA = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookieA}`,
        },
        body: JSON.stringify({
          learningEvents: [
            {
              eventId: 'shared-evt-1',
              courseId: 'prep3-term1',
              type: 'lesson_completed',
              lessonId: '1.1',
              stationId: 'station-1',
              payloadJson: '{"xpAwarded":50}',
              cairoDate: '2026-11-25',
              createdAt: now,
            },
          ],
          frictionEvents: [
            {
              eventId: 'shared-fric-1',
              courseId: 'prep3-term1',
              lessonId: '1.1',
              stationId: 'station-1',
              blockId: 'q1',
              blockType: 'quizQuestion',
              attemptsBeforePass: 1,
              wrongCount: 0,
              isCorrect: true,
              cairoDate: '2026-11-25',
              createdAt: now,
            },
          ],
          flashcardStates: [
            {
              cardId: 'shared-fc-1',
              courseId: 'prep3-term1',
              box: 3,
              status: 'known',
              reviewCount: 4,
              stationId: 'station-1',
              updatedAt: now,
            },
          ],
        }),
      }),
    );
    expect(syncA.status).toBe(200);

    const syncB = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookieB}`,
        },
        body: JSON.stringify({
          learningEvents: [
            {
              eventId: 'shared-evt-1',
              courseId: 'prep3-term1',
              type: 'lesson_completed',
              lessonId: '2.1',
              stationId: 'station-2',
              payloadJson: '{"xpAwarded":60}',
              cairoDate: '2026-11-25',
              createdAt: now + 1000,
            },
          ],
          frictionEvents: [
            {
              eventId: 'shared-fric-1',
              courseId: 'prep3-term1',
              lessonId: '2.1',
              stationId: 'station-2',
              blockId: 'q2',
              blockType: 'quizQuestion',
              attemptsBeforePass: 3,
              wrongCount: 2,
              isCorrect: false,
              cairoDate: '2026-11-25',
              createdAt: now + 1000,
            },
          ],
          flashcardStates: [
            {
              cardId: 'shared-fc-1',
              courseId: 'prep3-term1',
              box: 1,
              status: 'review_again',
              reviewCount: 1,
              stationId: 'station-2',
              updatedAt: now + 1000,
            },
          ],
        }),
      }),
    );
    expect(syncB.status).toBe(200);
    const bodyB = (await syncB.json()) as {
      user: { email: string };
      learningEvents: Array<{ eventId: string; courseId: string; lessonId: string }>;
      frictionEvents: Array<{
        eventId: string;
        courseId: string;
        lessonId: string;
        blockId: string;
        isCorrect: boolean;
      }>;
      flashcardStates: Array<{
        cardId: string;
        courseId: string;
        box: number;
        status: string;
      }>;
    };
    expect(bodyB.user.email).toBe('user-b@example.com');
    expect(bodyB.learningEvents).toHaveLength(1);
    expect(bodyB.learningEvents[0]?.eventId).toBe('shared-evt-1');
    expect(bodyB.learningEvents[0]?.lessonId).toBe('2.1');
    expect(bodyB.frictionEvents).toHaveLength(1);
    expect(bodyB.frictionEvents[0]).toMatchObject({
      eventId: 'shared-fric-1',
      courseId: 'prep3-term1',
      lessonId: '2.1',
      blockId: 'q2',
      isCorrect: false,
    });
    expect(bodyB.flashcardStates).toHaveLength(1);
    expect(bodyB.flashcardStates[0]).toMatchObject({
      cardId: 'shared-fc-1',
      courseId: 'prep3-term1',
      box: 1,
      status: 'review_again',
    });

    // Re-sync User A with empty payload -> still sees only User A's data
    const checkA = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookieA}`,
        },
        body: JSON.stringify({}),
      }),
    );
    expect(checkA.status).toBe(200);
    const bodyA = (await checkA.json()) as typeof bodyB;
    expect(bodyA.user.email).toBe('user-a@example.com');
    expect(bodyA.learningEvents).toHaveLength(1);
    expect(bodyA.learningEvents[0]?.eventId).toBe('shared-evt-1');
    expect(bodyA.learningEvents[0]?.lessonId).toBe('1.1');
    expect(bodyA.frictionEvents).toHaveLength(1);
    expect(bodyA.frictionEvents[0]).toMatchObject({
      eventId: 'shared-fric-1',
      courseId: 'prep3-term1',
      lessonId: '1.1',
      blockId: 'q1',
      isCorrect: true,
    });
    expect(bodyA.flashcardStates).toHaveLength(1);
    expect(bodyA.flashcardStates[0]).toMatchObject({
      cardId: 'shared-fc-1',
      courseId: 'prep3-term1',
      box: 3,
      status: 'known',
    });
  });

  it('T1.3.3: same user syncing identical flashcard cardId across prep3-term1 and prep3-term2-ict preserves independent rows', async () => {
    const reg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'dual-term@example.com',
          password: 'Password!1',
          guardianConsent: true,
        }),
      }),
    );
    const cookie = extractCookieValue(reg.headers.get('set-cookie'), 'sl_session')!;
    const now = Date.now();

    const syncRes = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: `sl_session=${cookie}`,
        },
        body: JSON.stringify({
          flashcardStates: [
            {
              cardId: 'fc-shared-id',
              courseId: 'prep3-term1',
              box: 3,
              status: 'known',
              reviewCount: 3,
              stationId: 'station-1',
              updatedAt: now,
            },
            {
              cardId: 'fc-shared-id',
              courseId: 'prep3-term2',
              box: 1,
              status: 'review_again',
              reviewCount: 1,
              stationId: 'station-10',
              updatedAt: now + 500,
            },
          ],
        }),
      }),
    );

    expect(syncRes.status).toBe(200);
    const body = (await syncRes.json()) as {
      flashcardStates: Array<{ courseId: string; status: string }>;
    };
    expect(body.flashcardStates).toHaveLength(2);
    const term1Row = body.flashcardStates.find((f) => f.courseId === 'prep3-term1');
    const term2Row = body.flashcardStates.find((f) => f.courseId === 'prep3-term2-ict');
    expect(term1Row?.status).toBe('known');
    expect(term2Row?.status).toBe('review_again');
  });

  it('T1.3.4: POST /api/telemetry/friction single-item payload preserves courseId prep3-term2-ict', async () => {
    const res = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: 'prep3-term2',
          lessonId: '11.1',
          blockId: '11.1-codelab',
          blockType: 'codeLab',
          isCorrect: false,
          attempts: 2,
          wrongCount: 1,
        }),
      }),
    );

    expect(res.status).toBe(200);
    const rows = await dbCtx.client.execute({
      sql: `SELECT course_id, lesson_id, block_id, total_attempts, total_wrong
            FROM anonymous_friction_stats
            WHERE lesson_id = '11.1' AND block_id = '11.1-codelab'`,
    });
    expect(rows.rows).toHaveLength(1);
    expect(String(rows.rows[0]?.course_id)).toBe('prep3-term2-ict');
    expect(Number(rows.rows[0]?.total_attempts)).toBe(2);
    expect(Number(rows.rows[0]?.total_wrong)).toBe(1);
  });

  it('T1.3.5: exportProgressBackup -> importProgressBackup round-trips Term 1 & Term 2 events and exposes Term 2 badge titles', async () => {
    await recordLessonCompleted('1.1', 'station-1', { xpAwarded: 50 }, db, undefined, 'prep3-term1');
    await recordLessonCompleted(
      '10.1',
      'station-10',
      { xpAwarded: 50 },
      db,
      undefined,
      'prep3-term2-ict',
    );

    const backupCode = await exportProgressBackup(db);
    expect(backupCode.startsWith('SL1:')).toBe(true);

    await db.delete();
    await db.open();

    const imported = await importProgressBackup(backupCode, db);
    expect(imported.importedEvents).toBe(2);

    const t1Stats = await getLearnerStats(db, { courseId: 'prep3-term1' });
    const t2Stats = await getLearnerStats(db, { courseId: 'prep3-term2-ict' });
    expect(t1Stats.completedLessonIds).toEqual(['1.1']);
    expect(t2Stats.completedLessonIds).toEqual(['10.1']);

    const t2Badges = getBadgeDefinitions(PREP3_TERM2_TOPOLOGY, 'prep3-term2-ict').map(
      (b) => b.title,
    );
    expect(t2Badges).toContain('بطل الوحدة الثالثة');
    expect(t2Badges).toContain('ختام الترم الثاني');
  });
});
