import 'fake-indexeddb/auto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST as registerRoute } from '@/app/api/auth/register/route';
import { POST as syncRoute } from '@/app/api/sync/route';
import { POST as frictionRoute } from '@/app/api/telemetry/friction/route';
import { createDbClient, resolveDbConfig } from '@/db/client';
import { ensureSchema } from '@/db/schema';
import { db } from '@/lib/storage/db';
import { importProgressBackup } from '@/lib/storage/progress';
import { createTempSqliteDb, extractCookieValue, type TempDbContext } from '../helpers/dbHarness';

describe('Tier 2 — FG3 Edge: Sync, DB Migration & Telemetry Boundary Validation', () => {
  let dbCtx: TempDbContext;

  beforeEach(async () => {
    await db.delete();
    await db.open();
    dbCtx = await createTempSqliteDb();
  });

  afterEach(async () => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    dbCtx.cleanup();
    await db.delete();
  });

  it('T2.3.1: legacy single-PK SQLite tables without course_id migrate safely to composite PKs without data loss', async () => {
    const legacyPath = path.join(
      os.tmpdir(),
      `sl-legacy-mig-${Date.now()}-${Math.random().toString(36).slice(2)}.db`,
    );
    const legacyClient = createDbClient({ url: `file:${legacyPath.replace(/\\/g, '/')}` });

    try {
      await legacyClient.executeMultiple(`
        CREATE TABLE users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, name TEXT NOT NULL, tier TEXT NOT NULL, guardian_consent_at INTEGER NOT NULL, created_at INTEGER NOT NULL);
        CREATE TABLE learning_events (event_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, type TEXT NOT NULL, lesson_id TEXT NOT NULL, station_id TEXT, payload_json TEXT NOT NULL, cairo_date TEXT NOT NULL, created_at INTEGER NOT NULL);
        CREATE TABLE friction_events (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, lesson_id TEXT NOT NULL, station_id TEXT, block_id TEXT NOT NULL, block_type TEXT NOT NULL, attempts_before_pass INTEGER NOT NULL, wrong_count INTEGER NOT NULL, is_correct INTEGER NOT NULL, error_kind TEXT, cairo_date TEXT NOT NULL, created_at INTEGER NOT NULL);
        CREATE TABLE flashcard_state (user_id TEXT NOT NULL, card_id TEXT NOT NULL, box INTEGER NOT NULL, status TEXT NOT NULL, review_count INTEGER NOT NULL, station_id TEXT, updated_at INTEGER NOT NULL, PRIMARY KEY (user_id, card_id));
        CREATE TABLE anonymous_friction_stats (lesson_id TEXT NOT NULL, block_id TEXT NOT NULL, block_type TEXT NOT NULL, total_attempts INTEGER NOT NULL, total_wrong INTEGER NOT NULL, last_error_kind TEXT, updated_at INTEGER NOT NULL, PRIMARY KEY (lesson_id, block_id));
        INSERT INTO users VALUES ('u-legacy', 'legacy@example.com', 'scrypt$salt$hash', 'متعلم قديم', 'free', 1700000000000, 1700000000000);
        INSERT INTO learning_events VALUES ('evt-legacy-1', 'u-legacy', 'lesson_completed', '10.1', 'station-10', '{}', '2026-11-20', 1700000000000);
        INSERT INTO friction_events VALUES ('fric-legacy-1', 'u-legacy', '11.1', 'station-11', '11.1-fill', 'codeLab', 2, 1, 0, 'ValueError', '2026-11-20', 1700000000001);
        INSERT INTO flashcard_state VALUES ('u-legacy', 'fc-legacy-1', 2, 'known', 3, 'station-12', 1700000000002);
        INSERT INTO anonymous_friction_stats VALUES ('12.1', '12.1-bug', 'spotBug', 5, 2, 'SyntaxError', 1700000000003);
      `);

      await ensureSchema(legacyClient);

      const pkCols = (await legacyClient.execute('PRAGMA table_info(learning_events)')).rows
        .filter((r) => Number(r.pk) > 0)
        .sort((a, b) => Number(a.pk) - Number(b.pk))
        .map((r) => String(r.name));
      expect(pkCols).toEqual(['user_id', 'event_id']);

      const migratedLearning = await legacyClient.execute(
        `SELECT user_id, course_id, lesson_id FROM learning_events WHERE event_id = 'evt-legacy-1'`,
      );
      expect(migratedLearning.rows).toHaveLength(1);
      expect(String(migratedLearning.rows[0]?.user_id)).toBe('u-legacy');
      expect(String(migratedLearning.rows[0]?.course_id)).toBe('prep3-term1');
      expect(String(migratedLearning.rows[0]?.lesson_id)).toBe('10.1');

      const migratedFriction = await legacyClient.execute(
        `SELECT user_id, course_id, lesson_id, block_id FROM friction_events WHERE id = 'fric-legacy-1'`,
      );
      expect(migratedFriction.rows).toHaveLength(1);
      expect(String(migratedFriction.rows[0]?.user_id)).toBe('u-legacy');
      expect(String(migratedFriction.rows[0]?.course_id)).toBe('prep3-term1');
      expect(String(migratedFriction.rows[0]?.lesson_id)).toBe('11.1');
      expect(String(migratedFriction.rows[0]?.block_id)).toBe('11.1-fill');

      const migratedFlashcard = await legacyClient.execute(
        `SELECT user_id, course_id, card_id, box, status FROM flashcard_state WHERE card_id = 'fc-legacy-1'`,
      );
      expect(migratedFlashcard.rows).toHaveLength(1);
      expect(String(migratedFlashcard.rows[0]?.user_id)).toBe('u-legacy');
      expect(String(migratedFlashcard.rows[0]?.course_id)).toBe('prep3-term1');
      expect(Number(migratedFlashcard.rows[0]?.box)).toBe(2);
      expect(String(migratedFlashcard.rows[0]?.status)).toBe('known');

      const migratedAnon = await legacyClient.execute(
        `SELECT course_id, lesson_id, block_id, total_attempts FROM anonymous_friction_stats WHERE lesson_id = '12.1' AND block_id = '12.1-bug'`,
      );
      expect(migratedAnon.rows).toHaveLength(1);
      expect(String(migratedAnon.rows[0]?.course_id)).toBe('prep3-term1');
      expect(String(migratedAnon.rows[0]?.lesson_id)).toBe('12.1');
      expect(Number(migratedAnon.rows[0]?.total_attempts)).toBe(5);
    } finally {
      legacyClient.close();
      for (const suffix of ['', '-wal', '-shm', '-journal']) {
        try {
          fs.rmSync(`${legacyPath}${suffix}`, { force: true });
        } catch {
          // Ignore Windows handle release timing
        }
      }
    }
  });

  it('T2.3.2: /api/sync rejects oversized array counts (>2000 learning/friction, >1000 flashcards), >16KB payloadJson, and >1MB body', async () => {
    const reg = await registerRoute(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'bounds@example.com',
          password: 'Password!1',
          guardianConsent: true,
        }),
      }),
    );
    const cookie = extractCookieValue(reg.headers.get('set-cookie'), 'sl_session')!;

    const tooManyEvents = Array.from({ length: 2001 }, (_, i) => ({
      eventId: `e-${i}`,
      type: 'card_viewed',
      lessonId: '1.1',
      payloadJson: '{}',
      cairoDate: '2026-11-25',
      createdAt: Date.now(),
    }));
    const resOverArray = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: `sl_session=${cookie}` },
        body: JSON.stringify({ learningEvents: tooManyEvents }),
      }),
    );
    expect(resOverArray.status).toBe(400);

    const tooManyFriction = Array.from({ length: 2001 }, (_, i) => ({
      eventId: `f-${i}`,
      lessonId: '1.1',
      blockId: '1.1-hero',
      blockType: 'heroHook',
      attemptCount: 1,
      isCorrect: true,
      cairoDate: '2026-11-25',
      createdAt: Date.now(),
    }));
    const resOverFriction = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: `sl_session=${cookie}` },
        body: JSON.stringify({ frictionEvents: tooManyFriction }),
      }),
    );
    expect(resOverFriction.status).toBe(400);

    const resOverFlashcards = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: `sl_session=${cookie}` },
        body: JSON.stringify({
          flashcardStates: Array.from({ length: 1001 }, (_, i) => ({
            cardId: `fc-${i}`,
            box: 1,
            status: 'known',
            updatedAt: Date.now(),
          })),
        }),
      }),
    );
    expect(resOverFlashcards.status).toBe(400);

    const resWithinPayloadJson = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: `sl_session=${cookie}` },
        body: JSON.stringify({
          learningEvents: [
            {
              eventId: 'e-ok-payload',
              type: 'lesson_completed',
              lessonId: '1.1',
              payloadJson: JSON.stringify({ xpAwarded: 50, note: 'a'.repeat(1_000) }),
              cairoDate: '2026-11-25',
              createdAt: Date.now(),
            },
          ],
        }),
      }),
    );
    expect(resWithinPayloadJson.status).toBe(200);

    const resOverPayloadJson = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: `sl_session=${cookie}` },
        body: JSON.stringify({
          learningEvents: [
            {
              eventId: 'e-big-payload',
              type: 'lesson_completed',
              lessonId: '1.1',
              payloadJson: JSON.stringify({ xpAwarded: 50, note: 'a'.repeat(17_000) }),
              cairoDate: '2026-11-25',
              createdAt: Date.now(),
            },
          ],
        }),
      }),
    );
    expect(resOverPayloadJson.status).toBe(400);

    const resOverBody = await syncRoute(
      new Request('http://localhost/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: `sl_session=${cookie}` },
        body: 'x'.repeat(1_050_000),
      }),
    );
    expect(resOverBody.status).toBe(413);
  });

  it('T2.3.3: /api/telemetry/friction rejects empty items, >50 items, and missing lessonId/blockId with 400', async () => {
    const emptyItems = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [] }),
      }),
    );
    expect(emptyItems.status).toBe(400);

    const tooMany = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: Array.from({ length: 51 }, (_, i) => ({
            lessonId: '1.1',
            blockId: `b-${i}`,
            blockType: 'quizQuestion',
          })),
        }),
      }),
    );
    expect(tooMany.status).toBe(400);

    const missingIds = await frictionRoute(
      new Request('http://localhost/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ blockType: 'codeLab' }),
      }),
    );
    expect(missingIds.status).toBe(400);
  });

  it('T2.3.4: importProgressBackup rejects non-SL1 prefixes, corrupt JSON, XSS errorKind, and excessive XP (>1000)', async () => {
    await expect(importProgressBackup('INVALID_PREFIX:abc', db)).rejects.toThrow(/SL1:/);
    await expect(importProgressBackup('SL1:not-valid-base64!!!', db)).rejects.toThrow();

    const encodeSl1 = (obj: unknown) =>
      `SL1:${Buffer.from(JSON.stringify(obj), 'utf8').toString('base64')}`;

    const badPayload = encodeSl1({
      v: 1,
      events: [
        {
          eventId: 'evt-bad-xp',
          type: 'lesson_completed',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson: JSON.stringify({ xpAwarded: 100_001 }),
          cairoDate: '2026-11-25',
          createdAt: Date.now(),
        },
        {
          eventId: 'evt-neg-xp',
          type: 'lesson_completed',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson: JSON.stringify({ xpAwarded: -50 }),
          cairoDate: '2026-11-25',
          createdAt: Date.now(),
        },
      ],
      frictionEvents: [
        {
          eventId: 'fric-xss',
          lessonId: '1.1',
          stationId: 'station-1',
          blockId: 'b1',
          blockType: 'codeLab',
          attemptCount: 1,
          isCorrect: false,
          errorKind: '<script>alert(1)</script>SyntaxError',
          cairoDate: '2026-11-25',
          createdAt: Date.now(),
        },
      ],
    });

    const res = await importProgressBackup(badPayload, db);
    expect(res.importedEvents).toBe(0);
    expect(res.importedFriction).toBe(1);
    const savedFriction = await db.frictionEvents.toArray();
    expect(savedFriction[0]?.errorKind).toBe('scriptalert(1)/scriptSyntaxError');
    expect(savedFriction[0]?.errorKind).not.toContain('<');
  });

  it('T2.3.5: resolveDbConfig throws explicit error on Cloudflare-Workers runtime when TURSO_DATABASE_URL is missing', () => {
    vi.stubEnv('TURSO_DATABASE_URL', '');
    vi.stubGlobal('navigator', { userAgent: 'Cloudflare-Workers' });

    expect(() => resolveDbConfig()).toThrow(/TURSO_DATABASE_URL/);
  });
});
