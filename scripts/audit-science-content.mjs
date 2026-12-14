#!/usr/bin/env node
/**
 * Zaty Phase 1 Science Content & Runtime Compatibility Audit Script
 * Checks:
 * 1. Zero occurrences of banned learner terms (طالب / الطالب / طلاب / طالبة / طالبات) in src/ and public/
 * 2. Zero Safari-incompatible regex lookbehinds ((?<= or (?<!) in src/ and public/
 * 3. <= 64-char ASCII IDs & uniqueness across courses, units, lessons, sections, tiles, flashcards, exam items, rubrics
 * 4. AGENTS.md Known-to-Unknown ordering, Worked-Example Fading, and SPEC §6 scientific accuracy
 * 5. >= 25-char diagnostic feedback, >= 15 exam items covering all 3 lessons & mcq/matching/sorting
 * 6. Presence & size (< 25 MB) of all referenced Science media assets in public/media/science/u1/ and u2/
 */

import fs from 'node:fs';
import { registerHooks, stripTypeScriptTypes } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();

const SAFE_CURRICULUM_ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/;
const SAFE_BLOCK_ID_RE = /^[a-zA-Z0-9._:-]{1,64}$/;
const BANNED_TERM_RE = /(?:\u0627\u0644)?\u0637\u0627\u0644\u0628(?:\u0629|\u0627\u062a)?|(?:\u0627\u0644)?\u0637\u0644\u0627\u0628/;
const LOOKBEHIND_POSITIVE = '(' + '?<=';
const LOOKBEHIND_NEGATIVE = '(' + '?<!';

const errors = [];
function assert(cond, message) {
  if (!cond) {
    errors.push(message);
  }
}

function walkFiles(dir, exts, options = {}) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (
        entry.name === 'node_modules' ||
        entry.name === '.next' ||
        (options.skipTests && entry.name === '__tests__') ||
        (options.skipVendor && entry.name === 'vendor')
      ) {
        continue;
      }
      results.push(...walkFiles(full, exts, options));
    } else if (exts.has(path.extname(entry.name).toLowerCase())) {
      results.push(full);
    }
  }
  return results;
}

// Register Node 24 in-memory TypeScript + @/ alias loader (zero temp files)
function resolveTsTarget(candidate) {
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  if (fs.existsSync(`${candidate}.ts`)) return `${candidate}.ts`;
  if (fs.existsSync(path.join(candidate, 'index.ts'))) return path.join(candidate, 'index.ts');
  return null;
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('@/')) {
      const target = resolveTsTarget(path.join(ROOT, 'src', specifier.slice(2)));
      if (target) {
        return { url: pathToFileURL(target).href, shortCircuit: true };
      }
    }
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      context.parentURL?.startsWith('file:')
    ) {
      const parentDir = path.dirname(new URL(context.parentURL).pathname);
      // On Windows pathname starts with /C:/...
      const normParentDir = process.platform === 'win32' && parentDir.startsWith('/')
        ? parentDir.slice(1)
        : parentDir;
      const target = resolveTsTarget(path.resolve(normParentDir, specifier));
      if (target) {
        return { url: pathToFileURL(target).href, shortCircuit: true };
      }
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.endsWith('.ts')) {
      const filePath = new URL(url);
      const raw = fs.readFileSync(filePath, 'utf8');
      const stripped = stripTypeScriptTypes(raw, { mode: 'strip', sourceUrl: url });
      return { format: 'module', source: stripped, shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});

// ---------------------------------------------------------------------------
// 1. Banned learner terms ("طالب") across src/ and public/
// ---------------------------------------------------------------------------
const textScanFiles = [
  ...walkFiles(path.join(ROOT, 'src'), new Set(['.ts', '.tsx', '.js', '.mjs']), {
    skipTests: true,
    skipVendor: true,
  }),
  ...walkFiles(
    path.join(ROOT, 'public'),
    new Set(['.js', '.mjs', '.vtt', '.webmanifest', '.html', '.svg']),
    { skipVendor: true },
  ),
];

for (const file of textScanFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (rel === 'src/lib/grading/providers.ts') continue;
  assert(
    !BANNED_TERM_RE.test(raw),
    `Banned learner term (طالب/طلاب) found in ${rel}`,
  );
}

// ---------------------------------------------------------------------------
// 2. Safari-incompatible regex lookbehinds across src/ and public/
// ---------------------------------------------------------------------------
const regexScanFiles = [
  ...walkFiles(path.join(ROOT, 'src'), new Set(['.ts', '.tsx', '.js', '.mjs']), {
    skipVendor: true,
  }),
  ...walkFiles(path.join(ROOT, 'public'), new Set(['.js', '.mjs']), {
    skipVendor: true,
  }),
];

for (const file of regexScanFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (rel.endsWith('curriculum.test.ts')) continue;
  const raw = fs.readFileSync(file, 'utf8');
  const codeWithoutComments = raw
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
  assert(
    !codeWithoutComments.includes(LOOKBEHIND_POSITIVE) &&
      !codeWithoutComments.includes(LOOKBEHIND_NEGATIVE),
    `Safari-incompatible regex lookbehind found in ${rel}`,
  );
}

// ---------------------------------------------------------------------------
// 3. Load Science Content, Catalog, ExamBank, and Rubrics
// ---------------------------------------------------------------------------
const contentMod = await import(pathToFileURL(path.join(ROOT, 'src/content/index.ts')).href);
const {
  COURSE_CATALOG,
  COURSE_RUBRICS,
  SCIENCE_PREP3_TERM1_PACK,
  getAllLessons,
  getCourseMediaAssets,
  getExamBankForCourse,
} = contentMod;

for (const manifest of COURSE_CATALOG) {
  assert(
    SAFE_CURRICULUM_ID_RE.test(manifest.id) && manifest.id.length <= 64,
    `Invalid manifest ID: ${manifest.id}`,
  );
}

const pack = SCIENCE_PREP3_TERM1_PACK;
assert(
  SAFE_CURRICULUM_ID_RE.test(pack.id) && pack.id.length <= 64,
  `Invalid CoursePack ID: ${pack.id}`,
);
assert(
  SAFE_CURRICULUM_ID_RE.test(pack.courseId) && pack.courseId.length <= 64,
  `Invalid CoursePack courseId: ${pack.courseId}`,
);

const seenLessonIds = new Set();
const seenSectionIds = new Set();
const seenTileIds = new Set();
const seenFlashcardIds = new Set();
const gradedQuestionIds = new Set();
const referencedMedia = new Set();

for (const unit of pack.units) {
  assert(
    SAFE_CURRICULUM_ID_RE.test(unit.id) && unit.id.length <= 64,
    `Invalid UnitPack ID: ${unit.id}`,
  );

  for (const lesson of unit.lessons) {
    assert(
      SAFE_CURRICULUM_ID_RE.test(lesson.id) && lesson.id.length <= 64,
      `Invalid LessonPack ID: ${lesson.id}`,
    );
    assert(!seenLessonIds.has(lesson.id), `Duplicate lesson ID: ${lesson.id}`);
    seenLessonIds.add(lesson.id);

    if (lesson.coverImage) referencedMedia.add(lesson.coverImage);
    for (const m of lesson.mediaAssets ?? []) referencedMedia.add(m);

    for (const section of lesson.sections) {
      assert(
        SAFE_CURRICULUM_ID_RE.test(section.id) && section.id.length <= 64,
        `Invalid LessonSection ID: ${section.id}`,
      );
      assert(!seenSectionIds.has(section.id), `Duplicate section ID: ${section.id}`);
      seenSectionIds.add(section.id);

      for (const tile of section.tiles) {
        assert(
          SAFE_BLOCK_ID_RE.test(tile.id) && tile.id.length <= 64,
          `Invalid LessonTile ID: ${tile.id}`,
        );
        assert(!seenTileIds.has(tile.id), `Duplicate tile ID: ${tile.id}`);
        seenTileIds.add(tile.id);

        if (tile.type === 'imageTile') {
          referencedMedia.add(tile.data.src);
        } else if (tile.type === 'mediaPlayer') {
          referencedMedia.add(tile.data.src);
          if (tile.data.vttSrc) referencedMedia.add(tile.data.vttSrc);
          if (tile.data.poster) referencedMedia.add(tile.data.poster);
        } else if (tile.type === 'mcqQuestion') {
          assert(
            tile.data.explanation.trim().length >= 25,
            `Lesson MCQ ${tile.id} explanation < 25 chars`,
          );
          for (const opt of tile.data.options) {
            assert(
              opt.feedback.trim().length >= 25,
              `Lesson MCQ ${tile.id}/${opt.id} option feedback < 25 chars`,
            );
          }
        } else if (tile.type === 'shortAnswer') {
          if (tile.data.reflectionKey) {
            assert(
              SAFE_BLOCK_ID_RE.test(tile.data.reflectionKey) &&
                tile.data.reflectionKey.length <= 64,
              `Invalid reflectionKey: ${tile.data.reflectionKey}`,
            );
          }
          if (!tile.data.ungraded) {
            const qId = tile.data.questionId;
            assert(Boolean(qId), `Graded shortAnswer ${tile.id} missing questionId`);
            if (qId) {
              assert(
                SAFE_BLOCK_ID_RE.test(qId) && qId.length <= 64,
                `Invalid questionId: ${qId}`,
              );
              gradedQuestionIds.add(qId);
              assert(
                Boolean(COURSE_RUBRICS[qId]),
                `Missing COURSE_RUBRICS entry for ${qId}`,
              );
            }
          }
        }
      }
    }

    for (const fc of lesson.flashcards) {
      assert(
        SAFE_BLOCK_ID_RE.test(fc.id) && fc.id.length <= 64,
        `Invalid flashcard ID: ${fc.id}`,
      );
      assert(!seenFlashcardIds.has(fc.id), `Duplicate flashcard ID: ${fc.id}`);
      seenFlashcardIds.add(fc.id);
    }
  }
}

for (const [key, rubric] of Object.entries(COURSE_RUBRICS)) {
  assert(
    SAFE_BLOCK_ID_RE.test(key) && key.length <= 64,
    `Invalid rubric key: ${key}`,
  );
  assert(
    gradedQuestionIds.has(key),
    `Orphaned rubric in COURSE_RUBRICS not referenced by any shortAnswer tile: ${key}`,
  );
  assert(
    SAFE_CURRICULUM_ID_RE.test(rubric.courseId) &&
      SAFE_CURRICULUM_ID_RE.test(rubric.lessonId) &&
      SAFE_CURRICULUM_ID_RE.test(rubric.sectionId),
    `Invalid rubric location IDs on ${key}`,
  );
}

// ---------------------------------------------------------------------------
// 4. Pedagogical Known-to-Unknown & Scientific Accuracy Invariants
// ---------------------------------------------------------------------------
const lessons = getAllLessons('prep3-term1-science');
assert(lessons.length === 10, `Expected 10 lessons across Units 1–4, found ${lessons.length}`);
const [l1, l2, l3, u2l1, u2l2, u2l3, u3l1, u3l2, u4l1, u4l2] = lessons;

const l1s1 = l1.sections[0];
const openingRef = l1s1.tiles.find(
  (t) =>
    t.type === 'shortAnswer' &&
    t.data.ungraded === true &&
    t.data.reflectionKey === 'sci-p3t1-u1-smoking-stance',
);
assert(Boolean(openingRef), 'Missing ungraded smoking stance reflection in L1-S1');

const l3Last = l3.sections[l3.sections.length - 1];
const closingRef = l3Last.tiles.find(
  (t) =>
    t.type === 'reflectionRecall' &&
    t.data.reflectionKey === 'sci-p3t1-u1-smoking-stance',
);
assert(Boolean(closingRef), 'Missing reflectionRecall for smoking stance in L3 closing');

const l1s2 = l1.sections[1];
const hgoTeachIdx = l1s2.tiles.findIndex(
  (t) => t.type === 'tabs' && JSON.stringify(t).includes('HgO'),
);
const hgoMcqIdx = l1s2.tiles.findIndex((t) => t.type === 'mcqQuestion');
assert(
  hgoTeachIdx >= 0 && hgoMcqIdx > hgoTeachIdx,
  'Known-to-Unknown violation: HgO question before HgO thermal decomposition explanation',
);

const l1s4Idx = l1.sections.findIndex((s) => s.id === 'sci-p3t1-u1-l1-s4');
const l1s4 = l1.sections[l1s4Idx];
const stairIdx = l1s4.tiles.findIndex((t) => t.type === 'staircaseList');
const s4SortIdx = l1s4.tiles.findIndex((t) => t.type === 'sortingBuckets');
const s4McqIdx = l1s4.tiles.findIndex((t) => t.type === 'mcqQuestion');
assert(
  stairIdx >= 0 && s4SortIdx > stairIdx && s4McqIdx > stairIdx,
  'Known-to-Unknown violation in L1-S4: reactivity exercises must follow staircaseList',
);
assert(
  l1s4.tiles[stairIdx]?.data?.items?.length === 17,
  'Reactivity series staircaseList must contain exactly 17 elements',
);
for (let i = 0; i < l1s4Idx; i += 1) {
  const txt = JSON.stringify(l1.sections[i]);
  assert(
    !/تلي الهيدروجين|تسبق الهيدروجين/.test(txt),
    `Known-to-Unknown violation: reactivity series terminology in section ${l1.sections[i].id} before L1-S4`,
  );
}

const l1Str = JSON.stringify(l1);
const l2Str = JSON.stringify(l2);
const l3Str = JSON.stringify(l3);
assert(l1Str.includes('مثال محلول'), 'Missing worked example in L1');
assert(l1Str.includes('أكمل المعادلة'), 'Missing partial completion in L1');
assert(l1Str.includes('راسب أبيض غير ذائب'), 'Missing insoluble CaCO3 explanation in L1');
assert(l1Str.includes('نترات الفضة **عديم اللون**'), 'Missing colorless AgNO3 in L1');
assert(l1Str.includes('الرمل الجاف'), 'Missing dry sand sodium fire safety note in L1');
assert(l2Str.includes('مثلث الاحتراق'), 'Missing مثلث الاحتراق term in L2');
assert(l3Str.includes('البولونيوم-٢١٠'), 'Missing Polonium-210 in L3');

// Unit 2 Known-to-Unknown & Scientific Accuracy Invariants
const u2l1s3 = u2l1.sections.find((s) => s.id === 'sci-p3t1-u2-l1-s3');
const u2l1s3TeachIdx = u2l1s3.tiles.findIndex(
  (t) => t.type === 'richText' && t.data.body.includes('I = \\frac{Q}{t}'),
);
const u2l1s3SaIdx = u2l1s3.tiles.findIndex((t) => t.type === 'shortAnswer');
const u2l1s3McqIdx = u2l1s3.tiles.findIndex((t) => t.type === 'mcqQuestion');
assert(
  u2l1s3TeachIdx >= 0 && u2l1s3SaIdx > u2l1s3TeachIdx && u2l1s3McqIdx > u2l1s3TeachIdx,
  'Known-to-Unknown violation in U2-L1-S3: current exercises must follow I = Q/t explanation',
);

const u2l1s4 = u2l1.sections.find((s) => s.id === 'sci-p3t1-u2-l1-s4');
const u2l1s4TeachIdx = u2l1s4.tiles.findIndex(
  (t) => t.type === 'richText' && t.data.body.includes('V = \\frac{W}{Q}'),
);
const u2l1s4SortIdx = u2l1s4.tiles.findIndex((t) => t.type === 'sortingBuckets');
const u2l1s4McqIdx = u2l1s4.tiles.findIndex((t) => t.type === 'mcqQuestion');
assert(
  u2l1s4TeachIdx >= 0 && u2l1s4SortIdx > u2l1s4TeachIdx && u2l1s4McqIdx > u2l1s4TeachIdx,
  'Known-to-Unknown violation in U2-L1-S4: voltage exercises must follow V = W/Q explanation',
);

const u2l1s7 = u2l1.sections.find((s) => s.id === 'sci-p3t1-u2-l1-s7');
const u2l1s7SymIdx = u2l1s7.tiles.findIndex((t) => t.id === 'u2-l1-s7-symbols-table');
const u2l1s7MatchIdx = u2l1s7.tiles.findIndex((t) => t.type === 'matchingPairs');
const u2l1s7McqIdx = u2l1s7.tiles.findIndex((t) => t.type === 'mcqQuestion');
assert(
  u2l1s7SymIdx >= 0 && u2l1s7MatchIdx > u2l1s7SymIdx && u2l1s7McqIdx > u2l1s7SymIdx,
  'Known-to-Unknown violation in U2-L1-S7: symbol matching & questions must follow circuit symbols table',
);

const u2l1Str = JSON.stringify(u2l1);
const u2l2Str = JSON.stringify(u2l2);
const u2l3Str = JSON.stringify(u2l3);
assert(
  !JSON.stringify(u2l1.sections.slice(1)).includes('قانون أوم'),
  'Known-to-Unknown violation: Ohm law mentioned in U2-L1 sections before U2-L2',
);
assert(u2l1Str.includes('مثال محلول') && u2l1Str.includes('أكمل الحل'), 'Missing Worked-Example Fading in U2-L1');
assert(u2l2Str.includes('مثال محلول') && u2l2Str.includes('أكمل الحل'), 'Missing Worked-Example Fading in U2-L2');
assert(u2l3Str.includes('مثال محلول') && u2l3Str.includes('أكمل التفسير'), 'Missing Worked-Example Fading in U2-L3');
assert(u2l1Str.includes('1093') && u2l1Str.includes('التنجستين') && u2l1Str.includes('الاتجاه الاصطلاحي'), 'Missing U2-L1 textbook accuracy terms');
assert(u2l2Str.includes('منظم ضربات القلب') && u2l2Str.includes('أكبر قيمة') && u2l2Str.includes('8.14'), 'Missing U2-L2 textbook accuracy terms');
assert(u2l3Str.includes('هانز أورستد') && u2l3Str.includes('الحديد المطاوع') && u2l3Str.includes('عزم الازدواج') && u2l3Str.includes('دون فقد يُذكر'), 'Missing U2-L3 textbook accuracy terms');

// Unit 3 & Unit 4 Known-to-Unknown & Scientific Accuracy Invariants
const u3l1Str = JSON.stringify(u3l1);
const u3l2Str = JSON.stringify(u3l2);
const u4l1Str = JSON.stringify(u4l1);
const u4l2Str = JSON.stringify(u4l2);
assert(u3l1Str.includes('مثال محلول') && u3l1Str.includes('أكمل الحل'), 'Missing Worked-Example Fading in U3-L1');
assert(u3l2Str.includes('مثال محلول') && u3l2Str.includes('أكمل التفسير'), 'Missing Worked-Example Fading in U3-L2');
assert(u4l1Str.includes('مثال محلول') && u4l1Str.includes('أكمل التفسير'), 'Missing Worked-Example Fading in U4-L1');
assert(u4l2Str.includes('مثال محلول') && u4l2Str.includes('أكمل الاستنتاج'), 'Missing Worked-Example Fading in U4-L2');
assert(u3l1Str.includes('9 : 3 : 3 : 1') && u3l1Str.includes('أنيميا البحر المتوسط') && u3l1Str.includes('المسح الجيني الشامل'), 'Missing U3-L1 textbook accuracy terms');
assert(u3l2Str.includes('السعة التحملية') && u3l2Str.includes('الأشنات') && u3l2Str.includes('فراش الفلفل'), 'Missing U3-L2 textbook accuracy terms');
assert(u4l1Str.includes('وادي الحيتان') && u4l1Str.includes('الغابة المتحجرة') && u4l1Str.includes('الأركيوبتركس'), 'Missing U4-L1 textbook accuracy terms');
assert(u4l2Str.includes('التعاقب الطبقي') && u4l2Str.includes('بلورات الزركون') && u4l2Str.includes('B \\\\rightarrow D \\\\rightarrow A \\\\rightarrow C'), 'Missing U4-L2 textbook accuracy terms');

// ---------------------------------------------------------------------------
// 5. Exam Bank (60 items across Units 1–4, all 10 lessons & mcq/matching/sorting, >= 25-char feedback)
// ---------------------------------------------------------------------------
const examBank = getExamBankForCourse('prep3-term1-science');
assert(examBank.length === 60, `Exam bank has ${examBank.length} items; expected 60`);

const examKinds = new Set(examBank.map((q) => q.kind));
for (const k of ['mcq', 'matching', 'sorting']) {
  assert(examKinds.has(k), `Exam bank missing question kind: ${k}`);
}

const examLessons = new Set(examBank.map((q) => q.lessonId));
for (const lid of [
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
]) {
  assert(examLessons.has(lid), `Exam bank missing questions for lesson ${lid}`);
}

const validSections = new Map(
  lessons.map((l) => [l.id, new Set(l.sections.map((s) => s.id))]),
);
const seenExamIds = new Set();
for (const q of examBank) {
  assert(
    SAFE_BLOCK_ID_RE.test(q.id) && q.id.length <= 64,
    `Invalid exam question ID: ${q.id}`,
  );
  assert(!seenExamIds.has(q.id), `Duplicate exam question ID: ${q.id}`);
  seenExamIds.add(q.id);
  assert(
    validSections.get(q.lessonId)?.has(q.sectionId),
    `Invalid sectionId ${q.sectionId} for lesson ${q.lessonId} on exam item ${q.id}`,
  );
  assert(
    q.explanation.trim().length >= 25,
    `Exam item ${q.id} explanation < 25 chars`,
  );
  if (q.kind === 'mcq') {
    for (const opt of q.options) {
      assert(
        opt.feedback.trim().length >= 25,
        `Exam MCQ ${q.id}/${opt.id} option feedback < 25 chars`,
      );
    }
  }
}

// ---------------------------------------------------------------------------
// 6. Media Assets in public/media/science/u1..u4/ (88 total)
// ---------------------------------------------------------------------------
const declaredAssets = new Set(getCourseMediaAssets('prep3-term1-science'));
assert(declaredAssets.size === 88, `Expected 88 declared media assets across u1–u4, found ${declaredAssets.size}`);
for (const ref of referencedMedia) {
  assert(declaredAssets.has(ref), `Media asset ${ref} referenced in tiles but missing from lesson.mediaAssets`);
}

for (const unitFolder of ['u1', 'u2', 'u3', 'u4']) {
  const unitMediaDir = path.join(ROOT, 'public/media/science', unitFolder);
  if (fs.existsSync(unitMediaDir)) {
    for (const name of fs.readdirSync(unitMediaDir)) {
      const relAsset = `science/${unitFolder}/${name}`;
      assert(
        declaredAssets.has(relAsset),
        `Media asset public/media/${relAsset} exists on disk but is missing from lesson.mediaAssets`,
      );
    }
  }
}

for (const relAsset of declaredAssets) {
  const fullPath = path.join(ROOT, 'public/media', relAsset);
  assert(fs.existsSync(fullPath), `Missing Science media asset on disk: public/media/${relAsset}`);
  if (fs.existsSync(fullPath)) {
    const stat = fs.statSync(fullPath);
    assert(stat.size > 0, `Empty media asset: public/media/${relAsset}`);
    assert(stat.size < 25 * 1024 * 1024, `Media asset >= 25 MB: public/media/${relAsset}`);
    if (relAsset.endsWith('.vtt')) {
      const vttText = fs.readFileSync(fullPath, 'utf8');
      assert(vttText.trimStart().startsWith('WEBVTT'), `Invalid WEBVTT header in ${relAsset}`);
      assert(!vttText.includes('$'), `Raw TeX '$' found in native VTT ${relAsset}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`\n❌ Science Content Audit FAILED with ${errors.length} error(s):\n`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `✅ Science Content Audit PASSED: ${lessons.length} lessons, ${seenSectionIds.size} sections, ${seenTileIds.size} tiles, ${seenFlashcardIds.size} flashcards, ${examBank.length} exam items, ${Object.keys(COURSE_RUBRICS).length} rubrics, ${declaredAssets.size} media assets verified.`,
);
