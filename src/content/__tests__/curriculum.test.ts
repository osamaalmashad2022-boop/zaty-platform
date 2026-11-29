import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { describe, expect, it } from 'vitest';
import { composeCodeWithPrefix, evaluateStdoutCheck } from '@/lib/python/skulptRunner';
import { createSkulptVfs, type SkulptRuntimeLike } from '@/lib/python/skulptVfs';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';
import {
  CATALOG_GRADES,
  CATALOG_TERMS_META,
  COURSE_CATALOG,
  PLATFORM_BRAND,
  getAllLessons,
  getAllStations,
  getAllUnits,
  getCourseManifest,
  getCoursesByFilter,
  getExamQuizPool,
  getFlashcardsByStation,
  getLessonById,
  getNextLesson,
  getStationById,
  getStationQuizItems,
  TERM_1_PACK,
  TERM_2_PACK,
} from '../index';
import {
  convertExportToDraft,
  decodeLessonDataFile,
} from '../../../scripts/import-mindsmith.mjs';

const INTERACTIVE_BLOCK_TYPES = new Set([
  'quizQuestion',
  'sortingBuckets',
  'matchingPairs',
  'orderFlowBuilder',
  'codeLab',
  'flipCards',
  'comparisonTabs',
  'predictOutput',
  'spotBug',
  'interactiveSim',
]);

const EXPECTED_PYTHON_EXCEPTIONS = new Set([
  'ValueError',
  'ZeroDivisionError',
  'NameError',
  'TypeError',
  'KeyError',
  'IndexError',
  'FileNotFoundError',
  'IndentationError',
  'SyntaxError',
  'AttributeError',
  'RuntimeError',
]);

let cachedLocalSkulpt:
  | (SkulptRuntimeLike & {
      configure: (opts: Record<string, unknown>) => void;
      python3: unknown;
      execStart?: Date;
      misceval: { asyncToPromise: (fn: () => unknown) => Promise<unknown> };
      importMainWithBody: (name: string, dump: boolean, body: string, canSuspend: boolean) => unknown;
    })
  | null = null;

function getLocalSkulpt() {
  if (cachedLocalSkulpt) return cachedLocalSkulpt;
  const ctx: Record<string, unknown> = {
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    Date,
    Promise,
    Error,
    Math,
    RegExp,
    Array,
    Object,
    String,
    Number,
    Boolean,
    JSON,
    Map,
    Set,
    Uint8Array,
  };
  ctx.global = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);
  const skulptCode = fs.readFileSync(path.resolve(process.cwd(), 'public/vendor/skulpt/skulpt.min.js'), 'utf8');
  const stdlibCode = fs.readFileSync(path.resolve(process.cwd(), 'public/vendor/skulpt/skulpt-stdlib.js'), 'utf8');
  vm.runInContext(skulptCode, ctx);
  vm.runInContext(stdlibCode, ctx);
  cachedLocalSkulpt = ctx.Sk as typeof cachedLocalSkulpt;
  return cachedLocalSkulpt!;
}

async function runCodeInLocalSkulpt(
  code: string,
  stdinQueue: string[] = [],
  files?: Record<string, string>,
  label = 'unknown',
): Promise<string> {
  const Sk = getLocalSkulpt();
  const vfs = createSkulptVfs(Sk, files);
  let stdout = '';
  let idx = 0;
  Sk.configure({
    output: (text: string) => {
      stdout += text;
    },
    nonreadopen: vfs.nonreadopen,
    read: vfs.read,
    fileopen: vfs.fileopen,
    filewrite: vfs.filewrite,
    __future__: Sk.python3,
    execLimit: 3000,
    inputfunTakesPrompt: true,
    inputfun: () => Promise.resolve(idx < stdinQueue.length ? String(stdinQueue[idx++]) : ''),
  });
  Sk.execStart = new Date();
  try {
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, code, true));
  } catch (err) {
    const skErr = err as { tp$name?: string; args?: { v?: Array<{ v?: unknown }> } };
    if (skErr?.tp$name) {
      const wrapped = new Error(
        `[${label}] ${skErr.tp$name}: ${String(skErr.args?.v?.[0]?.v ?? '')}`,
      ) as Error & { tp$name?: string };
      wrapped.tp$name = skErr.tp$name;
      throw wrapped;
    }
    throw err;
  }
  return stdout;
}

describe('ICT Prep 3 Term 1 curriculum integrity & importer', () => {
  it('decodes Export A, B, and C via scripts/import-mindsmith.mjs cleanly when local exports exist', () => {
    const exportADir = path.resolve(process.cwd(), '_______________');
    const exportBDir = path.resolve(process.cwd(), '_____________________________');
    const exportCDir = path.resolve(
      process.cwd(),
      '_____________________________________________________________________',
    );

    if (!fs.existsSync(exportADir) || !fs.existsSync(exportBDir) || !fs.existsSync(exportCDir)) {
      return;
    }

    const rawA = decodeLessonDataFile(path.join(exportADir, 'lesson-data.js'));
    expect(rawA).toHaveProperty('blocks');
    expect(rawA).toHaveProperty('blockOrder');

    const draftA = convertExportToDraft(exportADir);
    expect(draftA.pages).toHaveLength(11);

    const draftB = convertExportToDraft(exportBDir);
    expect(draftB.pages).toHaveLength(21);
    expect((draftB.blocksCount as Record<string, number>).questionTile).toBe(40);

    const draftC = convertExportToDraft(exportCDir);
    expect(draftC.pages).toHaveLength(13);
    expect((draftC.blocksCount as Record<string, number>).codeTile).toBe(15);
    expect((draftC.blocksCount as Record<string, number>).tableTile).toBe(5);
    expect((draftC.blocksCount as Record<string, number>).accordionTile).toBe(1);
  });

  it('contains exactly 2 units, 9 stations, 29 micro-lessons, and 295 official quiz items', () => {
    expect(TERM_1_PACK.id).toBe('prep3-term1');
    const units = getAllUnits('prep3-term1');
    const stations = getAllStations('prep3-term1');
    const lessons = getAllLessons('prep3-term1');
    const allQuiz = getExamQuizPool(undefined, undefined, 'prep3-term1');

    expect(units).toHaveLength(2);
    expect(stations).toHaveLength(9);
    expect(lessons).toHaveLength(29);
    expect(allQuiz).toHaveLength(295);

    const expectedCounts: Record<string, number> = {
      'station-1': 40,
      'station-2': 39,
      'station-3': 39,
      'station-4': 40,
      'station-5': 40,
      'station-6': 40,
      'station-7': 10,
      'station-8': 10,
      'station-9': 37,
    };
    for (const [stationId, count] of Object.entries(expectedCounts)) {
      expect(getStationQuizItems(stationId)).toHaveLength(count);
    }
  });

  it('has Station 1 fully ready with 5 lessons, 40 quiz questions, media, and NotebookLM additionalSources', () => {
    const s1 = getStationById('station-1')!;
    expect(s1.status).toBe('ready');
    expect(s1.access).toBe('free');
    expect(s1.lessons).toHaveLength(5);
    expect(s1.quizBank).toHaveLength(40);
    expect(s1.mediaAssets).toContain('/media/video-1-1.mp4');
    expect(s1.mediaAssets).toContain('/media/caption-1-1.vtt');
    expect(s1.mediaAssets).toContain('/media/robot-puzzle.png');

    for (const lesson of s1.lessons) {
      expect(lesson.status).toBe('ready');
      expect(lesson.access).toBe('free');
      expect(lesson.cards[0]?.blocks[0]?.type).toBe('heroHook');
      expect(lesson.additionalSources.length).toBeGreaterThanOrEqual(5);
      expect(lesson.additionalSources.some((s) => s.type === 'audio')).toBe(true);
      expect(lesson.sources.length).toBeGreaterThanOrEqual(2);
      expect(lesson.objectives.length).toBeGreaterThanOrEqual(2);

      const blocks = lesson.cards.flatMap((c) => c.blocks);
      expect(blocks.some((b) => b.type === 'mediaPlayer' && b.data.kind === 'video')).toBe(true);
      expect(blocks.some((b) => b.type === 'mediaPlayer' && b.data.kind === 'audio')).toBe(true);
      expect(
        blocks.some((b) => b.type === 'imageBlock') ||
        Boolean(lesson.cards[0]?.blocks[0]?.type === 'heroHook' && lesson.cards[0].blocks[0].data.image),
      ).toBe(true);
      expect(
        blocks.some((b) => b.type === 'flipCards' || b.type === 'comparisonTabs'),
      ).toBe(true);
      expect(
        blocks.some(
          (b) => b.type === 'quizQuestion' && b.data.sourceTag?.includes('خارج الكتاب'),
        ),
      ).toBe(true);
    }

    // Verify all declared Station 1 media files actually exist on disk under public/
    for (const asset of s1.mediaAssets ?? []) {
      const diskPath = path.resolve(process.cwd(), 'public', asset.replace(/^\//, ''));
      expect(fs.existsSync(diskPath), `Missing Station 1 media asset on disk: ${diskPath}`).toBe(true);
    }
  });

  it('marks all 9 stations and all 29 micro-lessons (1.1..9.3) as ready with 4 rich NotebookLM additionalSources and 10-part template cards', () => {
    const stations = getAllStations('prep3-term1');
    const lessons = getAllLessons('prep3-term1');
    expect(stations).toHaveLength(9);
    expect(lessons).toHaveLength(29);

    for (const station of stations) {
      expect(station.status, `Station ${station.id} must be ready`).toBe('ready');
      expect(station.lessons.length).toBeGreaterThanOrEqual(2);
      expect(station.flashcards.length).toBeGreaterThanOrEqual(3);
    }

    for (const lesson of lessons) {
      expect(lesson.status, `Lesson ${lesson.id} must be ready`).toBe('ready');
      expect(lesson.cards[0]?.blocks[0]?.type, `Lesson ${lesson.id} must start with heroHook`).toBe('heroHook');
      expect(lesson.cards.some((c) => c.role === 'summary')).toBe(true);
      expect(lesson.cards.some((c) => c.role === 'warning')).toBe(true);
      expect(lesson.cards.some((c) => c.role === 'quickCheck')).toBe(true);
      expect(lesson.objectives.length).toBeGreaterThanOrEqual(2);
      expect(lesson.sources.length).toBeGreaterThanOrEqual(2);
      expect(lesson.summary.trim().length).toBeGreaterThan(10);

      expect(
        lesson.additionalSources.length,
        `Lesson ${lesson.id} must have at least 4 additionalSources`,
      ).toBeGreaterThanOrEqual(4);
      const sourceTypes = new Set(lesson.additionalSources.map((s) => s.type));
      for (const expectedType of ['summary', 'faq', 'mindmap', 'glossary'] as const) {
        expect(sourceTypes.has(expectedType), `Lesson ${lesson.id} missing additionalSource type ${expectedType}`).toBe(true);
      }

      const serialized = JSON.stringify(lesson);
      expect(serialized, `Placeholder text in lesson ${lesson.id}`).not.toMatch(/مسودة هيكلية|Awaiting Pack/);
    }

    // Verify Unit 2 Stations 6-9 include rich interactive blocks and Station 6 includes predict_grade codeLabs
    for (const stationId of ['station-6', 'station-7', 'station-8', 'station-9']) {
      const station = getStationById(stationId)!;
      const blockTypes = new Set(
        station.lessons.flatMap((l) => l.cards.flatMap((c) => c.blocks.map((b) => b.type))),
      );
      const hasInteractive =
        blockTypes.has('sortingBuckets') ||
        blockTypes.has('matchingPairs') ||
        blockTypes.has('orderFlowBuilder') ||
        blockTypes.has('codeLab');
      expect(hasInteractive, `${stationId} must contain interactive blocks`).toBe(true);
    }

    const s6CodeLabs = getStationById('station-6')!
      .lessons.flatMap((l) => l.cards.flatMap((c) => c.blocks))
      .filter((b) => b.type === 'codeLab');
    expect(s6CodeLabs.length).toBeGreaterThanOrEqual(2);
    expect(s6CodeLabs.some((b) => b.type === 'codeLab' && b.data.solutionCode.includes('predict_grade'))).toBe(true);
  });

  it('maps every QuizItem and FlashcardItem microLessonId and lookup helper accurately', () => {
    const lessonIds = new Set(getAllLessons().map((l) => l.id));
    for (const q of getExamQuizPool()) {
      expect(lessonIds.has(q.microLessonId), `Invalid microLessonId ${q.microLessonId} on ${q.id}`).toBe(true);
      expect(q.options.some((o) => o.isCorrect)).toBe(true);
      expect(q.explanation.trim().length).toBeGreaterThan(3);
    }
    for (const f of getFlashcardsByStation()) {
      expect(lessonIds.has(f.microLessonId), `Invalid flashcard microLessonId ${f.microLessonId}`).toBe(true);
    }
    expect(getLessonById('1.1')?.id).toBe('1.1');
    expect(getLessonById('1-1')?.id).toBe('1.1');
    expect(getNextLesson('1.1')?.id).toBe('1.2');
    expect(getNextLesson('9.3')).toBeUndefined();
  });

  it('never uses the forbidden word "طالب" or "الطالب" anywhere in src/content/', () => {
    const contentDir = path.resolve(process.cwd(), 'src/content');
    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
        d.isDirectory()
          ? walk(path.join(dir, d.name))
          : d.name.endsWith('.ts')
            ? [path.join(dir, d.name)]
            : [],
      );
    for (const file of walk(contentDir)) {
      if (file.includes('__tests__')) continue;
      const text = fs.readFileSync(file, 'utf8');
      expect(text, `Forbidden word found in ${file}`).not.toMatch(/طالب/);
    }
  });

  it('executes every codeLab solutionCode, runnable codeView, and runnable predictOutput cleanly in local Skulpt with VFS and passes all checks', async () => {
    let codeLabCount = 0;
    let codeViewCount = 0;
    let predictCount = 0;
    let station11VfsLabCount = 0;

    for (const lesson of getAllLessons()) {
      for (const card of lesson.cards) {
        for (const block of card.blocks) {
          if (block.type === 'codeLab') {
            codeLabCount += 1;
            expect(block.data.checks.length).toBeGreaterThanOrEqual(1);
            const { fullCode } = composeCodeWithPrefix(
              block.data.solutionCode,
              block.data.hiddenPrefix,
            );
            for (const check of block.data.checks) {
              if (check.expectedOutputRegex) {
                expect(
                  check.expectedOutputRegex,
                  `${lesson.id}/${block.id}/${check.id} must avoid regex lookbehind for Safari <16.4 compatibility`,
                ).not.toMatch(/\(\?</);
              }
              const stdout = await runCodeInLocalSkulpt(
                fullCode,
                check.stdin,
                block.data.files,
                `${lesson.id}/codeLab/${block.id}/${check.id}`,
              );
              const res = evaluateStdoutCheck(stdout, check, true);
              expect(
                res.passed,
                `CodeLab ${lesson.id}/${block.id}/${check.id} failed (with files). stdout=${JSON.stringify(stdout)} reason=${res.reasonAr}`,
              ).toBe(true);

              if (lesson.stationId === 'station-11') {
                station11VfsLabCount += 1;
                expect(
                  block.data.solutionCode.includes('open('),
                  `Station 11 CodeLab ${lesson.id}/${block.id} must execute real open()`,
                ).toBe(true);
                const browserParityStdout = await runCodeInLocalSkulpt(
                  fullCode,
                  check.stdin,
                  undefined,
                  `${lesson.id}/codeLab-parity/${block.id}/${check.id}`,
                );
                const parityRes = evaluateStdoutCheck(browserParityStdout, check, true);
                expect(
                  parityRes.passed,
                  `Station 11 CodeLab ${lesson.id}/${block.id}/${check.id} failed browser parity (hiddenPrefix without data.files). stdout=${JSON.stringify(browserParityStdout)} reason=${parityRes.reasonAr}`,
                ).toBe(true);
              }
            }
          } else if (block.type === 'codeView' && block.data.runnable) {
            codeViewCount += 1;
            const { fullCode } = composeCodeWithPrefix(
              block.data.code,
              block.data.hiddenPrefix,
            );
            const stdout = await runCodeInLocalSkulpt(
              fullCode,
              ['5', '3', '8', 'Pass@123'],
              block.data.files,
              `${lesson.id}/codeView/${block.id}`,
            );
            expect(typeof stdout).toBe('string');

            if (
              lesson.stationId === 'station-11' &&
              (block.data.files || block.data.hiddenPrefix)
            ) {
              const browserParityStdout = await runCodeInLocalSkulpt(
                fullCode,
                ['5', '3', '8', 'Pass@123'],
                undefined,
                `${lesson.id}/codeView-parity/${block.id}`,
              );
              expect(
                browserParityStdout,
                `Station 11 CodeView ${lesson.id}/${block.id} failed browser parity (hiddenPrefix without data.files). stdout=${JSON.stringify(browserParityStdout)}`,
              ).toBe(stdout);
            }
          } else if (
            block.type === 'predictOutput' &&
            block.data.runnable &&
            block.data.code &&
            block.data.expectedOutput !== undefined
          ) {
            predictCount += 1;
            const { fullCode } = composeCodeWithPrefix(
              block.data.code,
              block.data.hiddenPrefix,
            );
            const hasStation11Seed =
              lesson.stationId === 'station-11' &&
              Boolean(block.data.files || block.data.hiddenPrefix);
            const normExpected = block.data.expectedOutput.replace(/\r\n/g, '\n').trim();
            if (EXPECTED_PYTHON_EXCEPTIONS.has(normExpected)) {
              const runExpectingError = async (
                filesArg: Record<string, string> | undefined,
                runLabel: string,
                failMsg: string,
              ) => {
                let caught: unknown;
                try {
                  await runCodeInLocalSkulpt(
                    fullCode,
                    block.data.stdin ?? [],
                    filesArg,
                    runLabel,
                  );
                } catch (err) {
                  caught = err;
                }
                expect((caught as { tp$name?: string } | undefined)?.tp$name, failMsg).toBe(
                  normExpected,
                );
              };

              await runExpectingError(
                block.data.files,
                `${lesson.id}/predictOutput/${block.id}`,
                `PredictOutput ${lesson.id}/${block.id} expected error ${normExpected}`,
              );
              if (hasStation11Seed) {
                await runExpectingError(
                  undefined,
                  `${lesson.id}/predictOutput-parity/${block.id}`,
                  `Station 11 PredictOutput ${lesson.id}/${block.id} failed browser parity (hiddenPrefix without data.files)`,
                );
              }
            } else {
              const stdout = await runCodeInLocalSkulpt(
                fullCode,
                block.data.stdin ?? [],
                block.data.files,
                `${lesson.id}/predictOutput/${block.id}`,
              );
              expect(typeof stdout).toBe('string');
              const normStdout = stdout.replace(/\r\n/g, '\n').trim();
              if (lesson.unitId === 'unit-3' || lesson.unitId === 'unit-4') {
                expect(
                  normStdout,
                  `PredictOutput ${lesson.id}/${block.id} expected ${JSON.stringify(normExpected)}`,
                ).toBe(normExpected);
              }
              if (hasStation11Seed) {
                const browserParityStdout = await runCodeInLocalSkulpt(
                  fullCode,
                  block.data.stdin ?? [],
                  undefined,
                  `${lesson.id}/predictOutput-parity/${block.id}`,
                );
                expect(
                  browserParityStdout,
                  `Station 11 PredictOutput ${lesson.id}/${block.id} failed browser parity (hiddenPrefix without data.files). stdout=${JSON.stringify(browserParityStdout)}`,
                ).toBe(stdout);
              }
            }
          }
        }
      }
    }

    expect(codeLabCount).toBeGreaterThanOrEqual(24);
    expect(codeViewCount).toBeGreaterThanOrEqual(18);
    expect(predictCount).toBeGreaterThanOrEqual(18);
    expect(station11VfsLabCount).toBeGreaterThanOrEqual(6);
  }, 30_000);

  it('rejects f.read() on 11.1-codelab while passing f.readline() solutionCode', async () => {
    const lesson111 = getLessonById('11.1')!;
    const codelab111 = lesson111.cards
      .flatMap((c) => c.blocks)
      .find((b) => b.type === 'codeLab' && b.id === '11.1-codelab');
    expect(codelab111?.type).toBe('codeLab');
    if (codelab111?.type !== 'codeLab') return;

    const check = codelab111.data.checks[0];
    const fReadAttempt = 'f = open("scores.txt", "r")\nprint(f.read())\nf.close()';
    const { fullCode: wrongCode } = composeCodeWithPrefix(
      fReadAttempt,
      codelab111.data.hiddenPrefix,
    );
    const wrongStdout = await runCodeInLocalSkulpt(
      wrongCode,
      check.stdin,
      codelab111.data.files,
      '11.1-codelab/negative-fread',
    );
    const wrongResult = evaluateStdoutCheck(wrongStdout, check, true);
    expect(wrongResult.passed).toBe(false);

    const { fullCode: rightCode } = composeCodeWithPrefix(
      codelab111.data.solutionCode,
      codelab111.data.hiddenPrefix,
    );
    const rightStdout = await runCodeInLocalSkulpt(
      rightCode,
      check.stdin,
      codelab111.data.files,
      '11.1-codelab/positive-readline',
    );
    const rightResult = evaluateStdoutCheck(rightStdout, check, true);
    expect(rightResult.passed).toBe(true);
  }, 15_000);

  it('exposes the multi-grade/multi-subject Zaty (ذاتي) catalog and filtering helpers', () => {
    expect(PLATFORM_BRAND.nameAr).toBe('ذاتي');
    expect(PLATFORM_BRAND.nameEn).toBe('Zaty');
    expect(PLATFORM_BRAND.repoSlug).toBe('zaty-platform');
    expect(CATALOG_GRADES.map((g) => g.id)).toEqual([
      'prep-1',
      'prep-2',
      'prep-3',
      'sec-1',
    ]);
    expect(CATALOG_TERMS_META.map((t) => t.id)).toEqual(['term-1', 'term-2']);
    expect(COURSE_CATALOG).toHaveLength(8);

    const active = getCourseManifest('prep3-term1');
    expect(active.status).toBe('available');
    expect(active.hasCodeLab).toBe(true);
    expect(getCourseManifest('unknown-course-id').id).toBe('prep3-term1');

    const prep3Courses = getCoursesByFilter('prep-3');
    expect(prep3Courses.length).toBeGreaterThanOrEqual(5);
    expect(getCoursesByFilter('prep-3', 'term-1').length).toBe(4);
    expect(getCoursesByFilter('prep-3', 'term-2').some((c) => c.id === 'prep3-term2-ict')).toBe(
      true,
    );
    expect(getCoursesByFilter('sec-1', 'term-1')[0]?.id).toBe('sec1-term1-ict');
  });

  it('contains Prep 3 Term 2 with 2 units, 6 stations (10-15), 18 micro-lessons (10.1-15.3), full pedagogical cycle, and 4+ additionalSources', () => {
    expect(TERM_2_PACK.id).toBe('prep3-term2');
    const units = getAllUnits('prep3-term2');
    const stations = getAllStations('prep3-term2');
    const lessons = getAllLessons('prep3-term2');
    const allQuiz = getExamQuizPool(undefined, undefined, 'prep3-term2');

    expect(units).toHaveLength(2);
    expect(stations).toHaveLength(6);
    expect(lessons).toHaveLength(18);
    expect(allQuiz).toHaveLength(92);

    for (const station of stations) {
      expect(station.status).toBe('ready');
      expect(station.lessons).toHaveLength(3);
      expect(station.flashcards.length).toBeGreaterThanOrEqual(10);
      expect(station.quizBank.length).toBeGreaterThanOrEqual(10);
      expect(station.mediaAssets?.length).toBeGreaterThanOrEqual(6);

      // Verify all declared media assets exist on disk under public/
      for (const asset of station.mediaAssets ?? []) {
        const diskPath = path.resolve(process.cwd(), 'public', asset.replace(/^\//, ''));
        expect(fs.existsSync(diskPath), `Missing media asset on disk: ${diskPath}`).toBe(true);
      }
    }

    for (const lesson of lessons) {
      expect(lesson.status).toBe('ready');
      expect(getLessonById(lesson.id)?.id).toBe(lesson.id);
      expect(lesson.cards[0]?.blocks[0]?.type).toBe('heroHook');
      expect(lesson.cards.length).toBeGreaterThanOrEqual(9);
      expect(lesson.cards.some((c) => c.role === 'summary')).toBe(true);
      expect(lesson.cards.some((c) => c.role === 'warning')).toBe(true);
      expect(lesson.cards.some((c) => c.role === 'quickCheck')).toBe(true);
      expect(lesson.objectives.length).toBeGreaterThanOrEqual(2);
      expect(lesson.sources).toEqual([]);
      expect(lesson.sources.some((s) => s.kind === 'textbook')).toBe(false);

      expect(
        lesson.additionalSources.length,
        `Term 2 Lesson ${lesson.id} must have at least 4 additionalSources`,
      ).toBeGreaterThanOrEqual(4);
      const sourceTypes = new Set(lesson.additionalSources.map((s) => s.type));
      for (const expectedType of ['summary', 'faq', 'mindmap', 'glossary'] as const) {
        expect(
          sourceTypes.has(expectedType),
          `Term 2 Lesson ${lesson.id} missing additionalSource type ${expectedType}`,
        ).toBe(true);
      }

      const blocks = lesson.cards.flatMap((c) => c.blocks);
      expect(blocks.some((b) => b.type === 'codeView'), `${lesson.id} missing codeView`).toBe(true);
      expect(blocks.some((b) => b.type === 'predictOutput'), `${lesson.id} missing predictOutput`).toBe(true);
      expect(blocks.some((b) => b.type === 'spotBug'), `${lesson.id} missing spotBug`).toBe(true);
      expect(blocks.some((b) => b.type === 'calloutWarning'), `${lesson.id} missing calloutWarning`).toBe(true);
      expect(blocks.some((b) => b.type === 'quizQuestion'), `${lesson.id} missing quizQuestion`).toBe(true);
      expect(
        blocks.some((b) => b.type === 'codeLab' && b.data.mode === 'fillLine'),
        `${lesson.id} missing fillLine codeLab`,
      ).toBe(true);
      if (lesson.id !== '10.1') {
        expect(
          blocks.some((b) => b.type === 'codeLab' && b.data.mode === 'freeRun'),
          `${lesson.id} missing freeRun codeLab`,
        ).toBe(true);
      }
    }
  });

  it('never sets requireInteraction: true on a card lacking an interactive completer block across all 47 lessons', () => {
    for (const lesson of getAllLessons()) {
      for (const card of lesson.cards) {
        if (!card.requireInteraction) continue;
        const hasInteractive = card.blocks.some(
          (block) =>
            (block.type === 'heroHook' && Boolean(block.data.starterChallenge?.options.length)) ||
            INTERACTIVE_BLOCK_TYPES.has(block.type) ||
            (block.type === 'listBlock' && block.data.mode === 'checkbox'),
        );
        expect(
          hasInteractive,
          `Card ${lesson.id}/${card.id} sets requireInteraction: true without an interactive block`,
        ).toBe(true);
      }
    }
  });

  it('enforces balanced MCQ answer positions (static and runtime <= 40%) and rich >= 25-char feedbacks across all 15 station quiz banks and Term 2 lessons', () => {
    const assertBalancedCounts = (counts: number[], total: number, label: string) => {
      if (total < 3) return;
      const maxShare = Math.max(...counts) / total;
      expect(
        maxShare,
        `${label} answer distribution skewed (${JSON.stringify(counts)} / ${total} = ${(maxShare * 100).toFixed(1)}%)`,
      ).toBeLessThanOrEqual(0.4);
    };

    for (const station of getAllStations()) {
      const staticCounts = [0, 0, 0, 0];
      const runtimeCounts = [0, 0, 0, 0];
      let mcqCount = 0;

      for (const item of station.quizBank) {
        expect(
          item.explanation.trim().length,
          `Short explanation on ${station.id}/${item.id}: ${JSON.stringify(item.explanation)}`,
        ).toBeGreaterThanOrEqual(25);
        for (const opt of item.options) {
          expect(
            opt.feedback.trim().length,
            `Short feedback on ${station.id}/${item.id}/${opt.id}: ${JSON.stringify(opt.feedback)}`,
          ).toBeGreaterThanOrEqual(25);
        }

        if (item.kind !== 'trueFalse') {
          mcqCount += 1;
          const staticIdx = item.options.findIndex((o) => o.isCorrect);
          expect(staticIdx, `${station.id}/${item.id} must have a correct option`).toBeGreaterThanOrEqual(0);
          staticCounts[staticIdx] += 1;

          const shuffled = shuffleOptionsDeterministically(item.id, item.options);
          const runtimeIdx = shuffled.findIndex((o) => o.isCorrect);
          runtimeCounts[runtimeIdx] += 1;
        }
      }

      assertBalancedCounts(staticCounts, mcqCount, `${station.id} static quizBank`);
      assertBalancedCounts(runtimeCounts, mcqCount, `${station.id} runtime quizBank`);
    }

    for (const station of getAllStations('prep3-term2')) {
      const starterCounts = [0, 0, 0];
      const predictCounts = [0, 0, 0, 0];
      const qqStaticCounts = [0, 0, 0, 0];
      const qqRuntimeCounts = [0, 0, 0, 0];
      let starterTotal = 0;
      let predictTotal = 0;
      let qqTotal = 0;

      for (const lesson of station.lessons) {
        for (const card of lesson.cards) {
          for (const block of card.blocks) {
            if (block.type === 'heroHook' && block.data.starterChallenge) {
              starterTotal += 1;
              const idx = block.data.starterChallenge.options.findIndex((o) => o.isCorrect);
              expect(idx, `${lesson.id} starterChallenge must have a correct option`).toBeGreaterThanOrEqual(0);
              starterCounts[idx] += 1;
              for (const opt of block.data.starterChallenge.options) {
                expect(
                  opt.feedback.trim().length,
                  `Short starterChallenge feedback on ${lesson.id}/${opt.id}`,
                ).toBeGreaterThanOrEqual(25);
              }
            } else if (block.type === 'predictOutput') {
              predictTotal += 1;
              const idx = block.data.options.findIndex((o) => o.isCorrect);
              expect(idx, `${lesson.id}/${block.id} predictOutput must have a correct option`).toBeGreaterThanOrEqual(0);
              predictCounts[idx] += 1;
              expect(
                block.data.explanation.trim().length,
                `Short predictOutput explanation on ${lesson.id}/${block.id}`,
              ).toBeGreaterThanOrEqual(25);
              for (const opt of block.data.options) {
                expect(
                  opt.feedback.trim().length,
                  `Short predictOutput feedback on ${lesson.id}/${block.id}/${opt.id}`,
                ).toBeGreaterThanOrEqual(25);
              }
            } else if (block.type === 'quizQuestion') {
              qqTotal += 1;
              const staticIdx = block.data.options.findIndex((o) => o.isCorrect);
              expect(staticIdx, `${lesson.id}/${block.id} quizQuestion must have a correct option`).toBeGreaterThanOrEqual(0);
              qqStaticCounts[staticIdx] += 1;
              const shuffled = shuffleOptionsDeterministically(
                block.id || block.data.question,
                block.data.options,
              );
              const runtimeIdx = shuffled.findIndex((o) => o.isCorrect);
              expect(runtimeIdx, `${lesson.id}/${block.id} shuffled quizQuestion must have a correct option`).toBeGreaterThanOrEqual(0);
              qqRuntimeCounts[runtimeIdx] += 1;
              expect(
                (block.data.explanation ?? '').trim().length,
                `Short quizQuestion explanation on ${lesson.id}/${block.id}`,
              ).toBeGreaterThanOrEqual(25);
              for (const opt of block.data.options) {
                expect(
                  opt.feedback.trim().length,
                  `Short quizQuestion feedback on ${lesson.id}/${block.id}/${opt.id}`,
                ).toBeGreaterThanOrEqual(25);
              }
            }
          }
        }
      }

      assertBalancedCounts(starterCounts, starterTotal, `${station.id} starterChallenge`);
      assertBalancedCounts(predictCounts, predictTotal, `${station.id} predictOutput`);
      assertBalancedCounts(qqStaticCounts, qqTotal, `${station.id} in-lesson quizQuestion static`);
      assertBalancedCounts(qqRuntimeCounts, qqTotal, `${station.id} in-lesson quizQuestion runtime`);
    }
  });

  it('resolves all 15 stations and all 47 lessons globally through getLessonById and getStationById', () => {
    const allStations = getAllStations();
    const allLessons = getAllLessons();
    expect(allStations).toHaveLength(15);
    expect(allLessons).toHaveLength(47);

    for (const st of allStations) {
      expect(getStationById(st.id)?.id).toBe(st.id);
    }
    for (const ls of allLessons) {
      expect(getLessonById(ls.id)?.id).toBe(ls.id);
    }
  });
});
