import '@testing-library/jest-dom/vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CodeLabBlock } from '@/components/blocks/CodeLabBlock';
import { createDbClient } from '@/db/client';
import { ensureSchema } from '@/db/schema';
import { readJsonObjectBounded } from '@/lib/api/security';
import * as skulptRunner from '@/lib/python/skulptRunner';
import {
  formatPythonErrorAr,
  runPython,
  SkulptWorkerRunner,
  terminateSkulptWorker,
} from '@/lib/python/skulptRunner';
import { db } from '@/lib/storage/db';
import { resolveMediaUrl } from '@/lib/storage/media';
import { importProgressBackup } from '@/lib/storage/progress';
import { cleanupBrowserState, resetBrowserState } from '../helpers/domHarness';
import {
  installSkulptWorkerPolyfill,
  type SkulptWorkerControl,
} from '../helpers/skulptHarness';
import { createSwHarness } from '../helpers/swHarness';

describe('Tier 5 — White-Box Adversarial Hardening & Regression Suite', () => {
  let uninstallWorker: (() => void) | null = null;

  beforeEach(async () => {
    await resetBrowserState();
  });

  afterEach(async () => {
    terminateSkulptWorker();
    uninstallWorker?.();
    uninstallWorker = null;
    vi.restoreAllMocks();
    await cleanupBrowserState();
  });

  it('T5.1: ensureSchema rebuilds intermediate legacy tables, merges alias course_ids, prunes orphans, and picks newest flashcard', async () => {
    const dbPath = path.join(
      os.tmpdir(),
      `sl-t5-mig-${Date.now()}-${Math.random().toString(36).slice(2)}.db`,
    );
    const client = createDbClient({ url: `file:${dbPath.replace(/\\/g, '/')}` });

    try {
      await client.executeMultiple(`
        CREATE TABLE users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL, password_hash TEXT, guardian_consent_at INTEGER NOT NULL, tier TEXT NOT NULL DEFAULT 'free', created_at INTEGER NOT NULL);
        CREATE TABLE learning_events (event_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, type TEXT NOT NULL, lesson_id TEXT NOT NULL, station_id TEXT, payload_json TEXT NOT NULL, cairo_date TEXT NOT NULL, created_at INTEGER NOT NULL);
        CREATE TABLE friction_events (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, lesson_id TEXT NOT NULL, station_id TEXT, block_id TEXT NOT NULL, block_type TEXT NOT NULL, attempts_before_pass INTEGER NOT NULL, wrong_count INTEGER NOT NULL, is_correct INTEGER NOT NULL, error_kind TEXT, cairo_date TEXT NOT NULL, created_at INTEGER NOT NULL);
        CREATE TABLE flashcard_state (user_id TEXT NOT NULL, card_id TEXT NOT NULL, course_id TEXT NOT NULL, box INTEGER NOT NULL, status TEXT NOT NULL, review_count INTEGER NOT NULL, station_id TEXT, updated_at INTEGER NOT NULL, PRIMARY KEY (user_id, card_id));
        CREATE TABLE anonymous_friction_stats (row_id INTEGER PRIMARY KEY, course_id TEXT NOT NULL, lesson_id TEXT NOT NULL, block_id TEXT NOT NULL, block_type TEXT NOT NULL, total_attempts INTEGER NOT NULL, total_wrong INTEGER NOT NULL, updated_at INTEGER NOT NULL);

        INSERT INTO users VALUES ('u1', 'u1@example.com', 'أحمد', 'scrypt$s$h', 1700000000000, 'free', 1700000000000);
        -- Orphan row whose user_id does not exist in users (must be pruned cleanly)
        INSERT INTO learning_events VALUES ('evt-orphan', 'ghost-user', 'card_viewed', '1.1', 'station-1', '{}', '2026-11-20', 100);
        INSERT INTO learning_events VALUES ('evt-valid', 'u1', 'card_viewed', '1.1', 'station-1', '{}', '2026-11-20', 200);

        -- Alias course_id normalization on flashcard_state ('term-2' -> 'prep3-term2-ict')
        INSERT INTO flashcard_state VALUES ('u1', 'fc-10-1', 'term-2', 2, 'known', 4, 'station-10', 1700000005000);

        -- Two alias rows in anonymous_friction_stats that normalize to the SAME canonical key
        INSERT INTO anonymous_friction_stats VALUES (1, 'prep3-term2', '10.1', 'b1', 'codeLab', 3, 1, 1000);
        INSERT INTO anonymous_friction_stats VALUES (2, 'prep3-term2-ict', '10.1', 'b1', 'codeLab', 5, 2, 2000);
      `);

      await ensureSchema(client);

      const fcPk = (await client.execute('PRAGMA table_info(flashcard_state)')).rows
        .filter((r) => Number(r.pk) > 0)
        .sort((a, b) => Number(a.pk) - Number(b.pk))
        .map((r) => String(r.name));
      expect(fcPk).toEqual(['user_id', 'course_id', 'card_id']);

      const fcRow = await client.execute(`SELECT course_id, box FROM flashcard_state WHERE user_id = 'u1' AND card_id = 'fc-10-1'`);
      expect(fcRow.rows).toHaveLength(1);
      expect(String(fcRow.rows[0]?.course_id)).toBe('prep3-term2-ict');

      const evRows = await client.execute(`SELECT event_id FROM learning_events`);
      expect(evRows.rows.map((r) => String(r.event_id))).toEqual(['evt-valid']);

      const anonMerged = await client.execute(
        `SELECT course_id, total_attempts, total_wrong, updated_at FROM anonymous_friction_stats WHERE lesson_id = '10.1' AND block_id = 'b1'`,
      );
      expect(anonMerged.rows).toHaveLength(1);
      expect(String(anonMerged.rows[0]?.course_id)).toBe('prep3-term2-ict');
      expect(Number(anonMerged.rows[0]?.total_attempts)).toBe(8);
      expect(Number(anonMerged.rows[0]?.total_wrong)).toBe(3);
      expect(Number(anonMerged.rows[0]?.updated_at)).toBe(2000);
    } finally {
      client.close();
      for (const suffix of ['', '-wal', '-shm', '-journal']) {
        try {
          fs.rmSync(`${dbPath}${suffix}`, { force: true });
        } catch {
          // Ignore Windows handle release timing
        }
      }
    }
  });

  it('T5.2: importProgressBackup defeats prototype pollution, invalid calendar dates, control-char errorKind, and extreme timestamps', async () => {
    const rawJson = JSON.stringify({
      v: 1,
      events: [
        {
          eventId: 'evt-proto-breakdown',
          type: 'quiz_submitted',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson:
            '{"score":5,"total":5,"stationBreakdown":{"__proto__":{"correct":5,"total":5}}}',
          cairoDate: '2026-11-25',
          createdAt: Date.now(),
        },
        {
          eventId: 'evt-bad-feb30',
          type: 'lesson_completed',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson: JSON.stringify({ xpAwarded: 20 }),
          cairoDate: '2026-02-30',
          createdAt: Date.now(),
        },
        {
          eventId: 'evt-future-ts',
          type: 'lesson_completed',
          lessonId: '1.1',
          stationId: 'station-1',
          payloadJson: JSON.stringify({ xpAwarded: 20 }),
          cairoDate: '2026-11-25',
          createdAt: 9_999_999_999_999_999,
        },
        {
          eventId: 'evt-ok-valid',
          type: 'lesson_completed',
          lessonId: '10.1',
          stationId: 'station-10',
          payloadJson: JSON.stringify({ xpAwarded: 30, durationSec: 120 }),
          cairoDate: '2026-11-25',
          createdAt: Date.now(),
        },
      ],
      frictionEvents: [
        {
          eventId: 'fric-ctrl',
          lessonId: '11.1',
          stationId: 'station-11',
          blockId: '11.1-codelab',
          blockType: 'codeLab',
          attemptCount: 2,
          isCorrect: false,
          errorKind: '\u0000<b>FileNotFoundError</b>\u0007',
          cairoDate: '2026-11-25',
          createdAt: Date.now(),
        },
      ],
    });

    const beforeProtoKeys = Object.getOwnPropertyNames(Object.prototype).sort();
    const beforeCorrectDescriptor = Object.getOwnPropertyDescriptor(Object.prototype, 'correct');
    const beforeTotalDescriptor = Object.getOwnPropertyDescriptor(Object.prototype, 'total');

    const sl1 = `SL1:${Buffer.from(rawJson, 'utf8').toString('base64')}`;
    const res = await importProgressBackup(sl1, db);

    expect(Object.getOwnPropertyNames(Object.prototype).sort()).toEqual(beforeProtoKeys);
    expect(Object.getOwnPropertyDescriptor(Object.prototype, 'correct')).toEqual(
      beforeCorrectDescriptor,
    );
    expect(Object.getOwnPropertyDescriptor(Object.prototype, 'total')).toEqual(
      beforeTotalDescriptor,
    );
    expect(({} as Record<string, unknown>).correct).toBeUndefined();
    expect(({} as Record<string, unknown>).total).toBeUndefined();
    expect(res.importedEvents).toBe(1);
    expect(res.importedFriction).toBe(1);

    const savedEv = await db.learningEvents.where('eventId').equals('evt-ok-valid').first();
    expect(savedEv?.courseId).toBe('prep3-term2-ict');

    const savedFric = await db.frictionEvents.where('eventId').equals('fric-ctrl').first();
    expect(savedFric?.errorKind).toBe('bFileNotFoundError/b');
    expect(savedFric?.courseId).toBe('prep3-term2-ict');
  });

  it('T5.3: readJsonObjectBounded rejects chunked streams exceeding maxBytes without Content-Length and rejects JSON arrays; resolveMediaUrl blocks unsafe schemes', async () => {
    const encoder = new TextEncoder();
    const chunks = [
      encoder.encode('{"a":"' + 'x'.repeat(400) + '",'),
      encoder.encode('"b":"' + 'y'.repeat(400) + '",'),
      encoder.encode('"c":"' + 'z'.repeat(400) + '"}'),
    ];
    let idx = 0;
    const stream = new ReadableStream<Uint8Array>({
      pull(controller) {
        if (idx < chunks.length) {
          controller.enqueue(chunks[idx]!);
          idx += 1;
        } else {
          controller.close();
        }
      },
    });

    const streamReq = new Request('http://localhost/api/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: stream,
      // @ts-expect-error Node/Undici duplex option for ReadableStream request body
      duplex: 'half',
    });
    const overLimit = await readJsonObjectBounded(streamReq, 1024);
    expect(overLimit.ok).toBe(false);
    if (!overLimit.ok) {
      expect(overLimit.response.status).toBe(413);
    }

    const arrayReq = new Request('http://localhost/api/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify([{ not: 'an-object' }]),
    });
    const arrResult = await readJsonObjectBounded(arrayReq, 1024);
    expect(arrResult.ok).toBe(false);
    if (!arrResult.ok) {
      expect(arrResult.response.status).toBe(400);
    }

    expect(resolveMediaUrl('  data:image/png;charset=utf-8;base64,iVBORw0KGgo=  ')).toBe(
      'data:image/png;charset=utf-8;base64,iVBORw0KGgo=',
    );
    expect(resolveMediaUrl('data:text/javascript;base64,YWxlcnQoMSk=')).toBe('');
    expect(resolveMediaUrl('data:image/png;base64,')).toBe('');
    expect(resolveMediaUrl('JAVASCRIPT:alert(1)')).toBe('');
  });

  it('T5.4: skulptRunner handles chained traceback without final line, innermost frame extraction, FIFO concurrent runs with AbortSignal, input_cancel, and worker error/init_error', async () => {
    // 1. Chained traceback where final block has no line number must NOT leak outer line 12
    const chainedMissingFinalLine = [
      'Traceback (most recent call last):',
      '  File "outer.py", line 12, in <module>',
      'ValueError: outer error',
      'Traceback (most recent call last):',
      "KeyError: 'missing'",
    ].join('\n');
    const parsedChain = formatPythonErrorAr(chainedMissingFinalLine);
    expect(parsedChain.errorType).toBe('KeyError');
    expect(parsedChain.line).toBeUndefined();

    // Innermost raising frame takes precedence over outer frame and "on line 1" in error message
    const multiFrame = [
      'Traceback (most recent call last):',
      '  File "<stdin>", line 2, in <module>',
      '  File "<stdin>", line 9, in inner',
      'ValueError: bad text on line 1',
    ].join('\n');
    const parsedMulti = formatPythonErrorAr(multiFrame);
    expect(parsedMulti.errorType).toBe('ValueError');
    expect(parsedMulti.line).toBe(9);

    // Multiline exception message must not be hijacked by continuation line; UnboundLocalError -> NameError
    expect(
      formatPythonErrorAr(
        'Traceback (most recent call last):\n  File "<stdin>", line 3\nAssertionError: failed because\nKeyError was not raised',
      ).errorType,
    ).toBe('RuntimeError');
    expect(
      formatPythonErrorAr(
        "UnboundLocalError: local variable 'x' referenced before assignment on line 4",
      ),
    ).toMatchObject({ errorType: 'NameError', line: 4 });

    // 2. Concurrent FIFO runs + queued AbortSignal + input_cancel
    const postedTypes: string[] = [];
    let releaseInput1!: (val: string) => void;
    uninstallWorker = installSkulptWorkerPolyfill({
      onMessageToWorker: (msg) => {
        const type = (msg as { type?: string })?.type;
        if (type) postedTypes.push(type);
      },
    });

    const runner = new SkulptWorkerRunner();
    const run1Promise = runner.run('v = input("first:")\nprint("R1:" + v)', {
      onInputRequest: () =>
        new Promise<string>((resolve) => {
          releaseInput1 = resolve;
        }),
    });

    const acQueued = new AbortController();
    const run2QueuedPromise = runner.run('print("R2")', { signal: acQueued.signal });
    const run3QueuedPromise = runner.run('print("R3")');

    // Abort run2 while queued behind run1 -> resolves immediately without disturbing run1 or run3
    acQueued.abort();
    const run2Res = await run2QueuedPromise;
    expect(run2Res.ok).toBe(false);
    expect(run2Res.error?.rawMessage).toBe('Cancelled by learner');

    // Finish run1 -> run3 runs next in FIFO order
    releaseInput1('ok');
    const [run1Res, run3Res] = await Promise.all([run1Promise, run3QueuedPromise]);
    expect(run1Res.ok).toBe(true);
    expect(run1Res.stdout.trim()).toBe('R1:ok');
    expect(run3Res.ok).toBe(true);
    expect(run3Res.stdout.trim()).toBe('R3');

    // input_cancel: rejecting onInputRequest dispatches input_cancel to worker cleanly
    const cancelRes = await runner.run('x = input("cancel:")\nprint(x)', {
      onInputRequest: () => Promise.reject(new Error('Cancelled')),
    });
    expect(cancelRes.ok).toBe(false);
    expect(postedTypes).toContain('input_cancel');

    // Active AbortSignal terminates running worker and auto-recovers on next run
    const acActive = new AbortController();
    let resolveInputRequested!: () => void;
    const inputRequestedPromise = new Promise<void>((resolve) => {
      resolveInputRequested = resolve;
    });
    const activeAbortPromise = runner.run('x = input("abort:")', {
      signal: acActive.signal,
      onInputRequest: () => {
        resolveInputRequested();
        return new Promise<string>(() => undefined);
      },
    });
    await inputRequestedPromise;
    acActive.abort();
    const abortedActiveRes = await activeAbortPromise;
    expect(abortedActiveRes.ok).toBe(false);
    expect(abortedActiveRes.error?.rawMessage).toBe('Cancelled by learner');

    const recovered = await runner.run('print("ALIVE")');
    expect(recovered.ok).toBe(true);
    expect(recovered.stdout.trim()).toBe('ALIVE');
    runner.terminate();
    uninstallWorker();
    uninstallWorker = null;

    // 3. Worker init_error hook
    uninstallWorker = installSkulptWorkerPolyfill({
      initError: 'Simulated worker init failure',
    });
    const initErrRes = await runPython('print(1)');
    expect(initErrRes.ok).toBe(false);
    expect(initErrRes.error?.rawMessage).toContain('Simulated worker init failure');
    uninstallWorker();
    uninstallWorker = null;

    // 4. Worker 'error' event hook mid-run
    let createdControl: SkulptWorkerControl | null = null;
    uninstallWorker = installSkulptWorkerPolyfill({
      onWorkerCreated: (ctrl) => {
        createdControl = ctrl;
      },
    });
    const workerErrPromise = runPython('x = input("wait:")', {
      onInputRequest: () => {
        createdControl?.emitError('Worker crashed mid-execution');
        return new Promise<string>(() => undefined);
      },
    });
    const workerErrRes = await workerErrPromise;
    expect(workerErrRes.ok).toBe(false);
    expect(workerErrRes.error?.rawMessage).toContain('Worker crashed mid-execution');
  });

  it('T5.5: CodeLabBlock executes data.files VFS WITHOUT hiddenPrefix, cancels input() cleanly, and discards stale check results after handleReset while isChecking', async () => {
    uninstallWorker = installSkulptWorkerPolyfill();

    // 1. CodeLabBlock with data.files and NO hiddenPrefix (both Run and Check Solution paths)
    const onCompleteFiles = vi.fn();
    const { unmount: unmountFiles } = render(
      <CodeLabBlock
        data={{
          mode: 'freeRun',
          title: 'قراءة ملف بدون hiddenPrefix',
          prompt: 'اقرأ الملف secret_data.txt',
          starterCode: 'with open("secret_data.txt", "r") as f:\n    print(f.read())',
          solutionCode: 'with open("secret_data.txt", "r") as f:\n    print(f.read())',
          files: { 'secret_data.txt': 'Alpha\nBeta' },
          checks: [{ id: 'vfs-no-prefix', stdin: [], contains: 'Beta' }],
          hint: 'افتح secret_data.txt بوضع القراءة.',
        }}
        onComplete={onCompleteFiles}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /شغّل الكود/ }));
    await waitFor(() => {
      expect(screen.getByText(/Alpha/)).toBeInTheDocument();
      expect(screen.getByText(/Beta/)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => {
      expect(screen.getByText(/كل الاختبارات نجحت/)).toBeInTheDocument();
    });
    expect(onCompleteFiles).toHaveBeenCalledWith(true);
    unmountFiles();

    // 2. PythonTerminal Cancel button during live input() unlocks CodeLabBlock cleanly
    const { unmount: unmountCancel } = render(
      <CodeLabBlock
        data={{
          mode: 'freeRun',
          prompt: 'أدخل اسمك',
          starterCode: 'name = input("اسمك:")\nprint("مرحبا", name)',
          solutionCode: 'name = input("اسمك:")\nprint("مرحبا", name)',
          checks: [],
          hint: 'أدخل الاسم عبر الطرفية.',
        }}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /شغّل الكود/ }));
    const cancelInputBtn = await screen.findByRole('button', { name: 'إلغاء' });
    fireEvent.click(cancelInputBtn);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /شغّل الكود/ })).toBeEnabled();
      expect(screen.getByRole('button', { name: /تحقق من الحل/ })).toBeEnabled();
    });
    unmountCancel();

    // 3. handleReset while isChecking is in-flight must discard stale resolution via runGenerationRef
    let resolveDeferredCheck!: (res: skulptRunner.CodeLabEvaluationResult) => void;
    vi.spyOn(skulptRunner, 'runCodeLabChecks').mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveDeferredCheck = resolve;
        }),
    );

    const onAttemptReset = vi.fn();
    const onCompleteReset = vi.fn();
    render(
      <CodeLabBlock
        data={{
          mode: 'fillLine',
          prompt: 'اطبع قيمة',
          starterCode: 'print("starter")',
          solutionCode: 'print("solved")',
          checks: [{ id: 'c-reset', stdin: [], contains: 'solved' }],
          hint: 'استبدل starter بـ solved.',
        }}
        onAttempt={onAttemptReset}
        onComplete={onCompleteReset}
      />,
    );

    const editor = screen.getByLabelText('محرر كود Python') as HTMLTextAreaElement;
    fireEvent.change(editor, { target: { value: 'print("solved")' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));

    expect(await screen.findByRole('button', { name: /جاري الفحص/ })).toBeDisabled();

    // Reset mid-check -> restores starterCode and clears checking state
    fireEvent.click(screen.getByRole('button', { name: /إعادة الكود الأصلي/ }));
    expect(editor.value).toBe('print("starter")');
    expect(screen.getByRole('button', { name: /تحقق من الحل/ })).toBeEnabled();

    // Now resolve the stale check promise -> must be completely ignored
    resolveDeferredCheck({
      allPassed: true,
      passedCount: 1,
      totalCount: 1,
      results: [{ checkId: 'c-reset', passed: true, stdout: 'solved\n' }],
    });
    await Promise.resolve();
    await Promise.resolve();

    expect(onAttemptReset).not.toHaveBeenCalled();
    expect(onCompleteReset).not.toHaveBeenCalled();
    expect(screen.queryByText(/كل الاختبارات نجحت/)).not.toBeInTheDocument();
  });

  it('T5.6: sw.js deduplicates concurrent 206 inFlightMediaCaches background fetches and recovers allowedMediaOrigins across restart', async () => {
    // 1. Concurrent 206 range requests only trigger ONE full background 200 fetch
    const videoUrl = 'https://cdn-r2.zaty.example/concurrent-stream.mp4';
    let rangeCount = 0;
    let fullFetchCount = 0;

    const sw1 = createSwHarness({
      origin: 'http://localhost',
      onLine: true,
      fetchImpl: async (input) => {
        const headers = input instanceof Request ? input.headers : new Headers();
        if (headers.get('range')) {
          rangeCount += 1;
          return new Response('PART', {
            status: 206,
            headers: { 'Content-Type': 'video/mp4', 'Content-Range': 'bytes 0-3/12' },
          });
        }
        fullFetchCount += 1;
        await new Promise((r) => setTimeout(r, 15));
        return new Response('0123456789AB', {
          status: 200,
          headers: { 'Content-Type': 'video/mp4', 'Content-Length': '12' },
        });
      },
    });

    const [r1, r2] = await Promise.all([
      sw1.dispatchFetch(videoUrl, { headers: { range: 'bytes=0-3' } }),
      sw1.dispatchFetch(videoUrl, { headers: { range: 'bytes=4-7' } }),
    ]);
    expect(r1.response?.status).toBe(206);
    expect(r2.response?.status).toBe(206);
    expect(rangeCount).toBe(2);
    expect(fullFetchCount).toBe(1);

    sw1.navigatorObj.onLine = false;
    const offlineSlice = await sw1.dispatchFetch(videoUrl, {
      headers: { range: 'bytes=8-11' },
    });
    expect(offlineSlice.response?.status).toBe(206);
    expect(await offlineSlice.response?.text()).toBe('89AB');
    expect(fullFetchCount).toBe(1);

    // 2. Durable allowedMediaOrigins recovery across fresh SW restart
    const persistedOrigin = 'https://durable-r2.zaty.example';
    const posterUrl = `${persistedOrigin}/infographic-15-1.png`;
    await sw1.dispatchMessage({
      type: 'REGISTER_MEDIA_ORIGIN',
      url: `${persistedOrigin}/video-15-1.mp4`,
    });
    const shellEntries = Object.fromEntries(
      sw1.storeMap.get('ict-prep3-shell-v2')?.entries.entries() ?? [],
    );
    expect(shellEntries['/__seraj_media_origins__']).toBeDefined();

    const swRestarted = createSwHarness({
      origin: 'http://localhost',
      onLine: true,
      initialCaches: {
        'ict-prep3-shell-v2': shellEntries,
      },
      fetchImpl: async (input) => {
        const u = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (u === posterUrl) {
          return new Response('DURABLE_POSTER_PNG', {
            status: 200,
            headers: { 'Content-Type': 'image/png', 'Content-Length': '18' },
          });
        }
        return new Response('missing', { status: 404 });
      },
    });
    await swRestarted.dispatchActivate();

    const fetchedOnline = await swRestarted.dispatchFetch(posterUrl);
    expect(fetchedOnline.intercepted).toBe(true);
    expect(fetchedOnline.response?.status).toBe(200);
    expect(swRestarted.storeMap.get('ict-prep3-media-v2')?.entries.has(posterUrl)).toBe(true);

    swRestarted.navigatorObj.onLine = false;
    const servedOffline = await swRestarted.dispatchFetch(posterUrl);
    expect(servedOffline.response?.status).toBe(200);
    expect(await servedOffline.response?.text()).toBe('DURABLE_POSTER_PNG');

    const uncachedCrossOrigin = await swRestarted.dispatchFetch(
      'https://untrusted-origin.example/secret.png',
    );
    expect(uncachedCrossOrigin.intercepted).toBe(true);
    expect(uncachedCrossOrigin.response?.status).toBe(503);
  });
});
