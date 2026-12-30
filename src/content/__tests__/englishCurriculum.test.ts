import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ALL_ENGLISH_U1_FLASHCARDS,
  ALL_ENGLISH_U1_RUBRICS,
  UNIT1_ENGLISH_EXAM_BANK,
  UNIT1_ENGLISH_PACK,
} from '../prep3-term1-english/unit1';
import {
  ALL_ENGLISH_U2_FLASHCARDS,
  ALL_ENGLISH_U2_RUBRICS,
  UNIT2_ENGLISH_EXAM_BANK,
  UNIT2_ENGLISH_PACK,
} from '../prep3-term1-english/unit2';
import {
  ALL_ENGLISH_U3_FLASHCARDS,
  ALL_ENGLISH_U3_RUBRICS,
  UNIT3_ENGLISH_EXAM_BANK,
  UNIT3_ENGLISH_PACK,
} from '../prep3-term1-english/unit3';
import {
  ALL_ENGLISH_U4_FLASHCARDS,
  ALL_ENGLISH_U4_RUBRICS,
  UNIT4_ENGLISH_EXAM_BANK,
  UNIT4_ENGLISH_PACK,
} from '../prep3-term1-english/unit4';
import {
  ALL_ENGLISH_U5_FLASHCARDS,
  ALL_ENGLISH_U5_RUBRICS,
  UNIT5_ENGLISH_EXAM_BANK,
  UNIT5_ENGLISH_PACK,
} from '../prep3-term1-english/unit5';
import {
  ALL_ENGLISH_U6_FLASHCARDS,
  ALL_ENGLISH_U6_RUBRICS,
  UNIT6_ENGLISH_EXAM_BANK,
  UNIT6_ENGLISH_PACK,
} from '../prep3-term1-english/unit6';
import {
  ALL_ENGLISH_FLASHCARDS,
  ALL_ENGLISH_RUBRICS,
  ENGLISH_PREP3_TERM1_PACK,
  FULL_ENGLISH_EXAM_BANK,
} from '../prep3-term1-english';
import {
  COURSE_CATALOG,
  COURSE_RUBRICS,
  getAllLessons,
  getAllUnits,
  getCourseMediaAssets,
  getCoursePackById,
  getExamBankForCourse,
  getFlashcardsForCourse,
  getNextLessonPack,
  getPreviousLessonPack,
} from '../index';
import { validateCoursePack } from '../validation';
import { isSafeBlockId, isSafeCurriculumId } from '@/lib/storage/progress';
import { evaluateShortAnswerLocally } from '@/lib/grading/localFallback';
import type { CoursePack, LessonPack } from '@/types/curriculum';

const DIACRITICS_TATWEEL_RE = /[\u064B-\u065F\u0670\u0640]/g;
const BANNED_PROCLITIC_SRC =
  '(?:[\u0648\u0641]?(?:[\u0628\u0643\u0644]\u0627\u0644|\u0644\u0644|\u0627\u0644|[\u0628\u0643\u0644])?)';
const BANNED_PRON_SRC =
  '(?:\u0647\u0645\u0627|\u0647\u0645|\u0647\u0646|\u0643\u0645\u0627|\u0643\u0645|\u0643\u0646|\u0646\u0627|\u0647\u0627|\u0647|\u0643|\u064a)';
const BANNED_TA_PRON_SRC = `\u062a${BANNED_PRON_SRC}`;
const BANNED_END_SRC = `(?:\u062a\u0627\u0646|\u062a\u064a\u0646|\u0627\u062a|\u0627\u0646|\u064a\u0646|\u0648\u0646|\u0648|\u0629|\u0627)?${BANNED_PRON_SRC}?`;
const BANNED_TERM_STRIPPED_RE = new RegExp(
  `(?:^|[^\u0621-\u064A])${BANNED_PROCLITIC_SRC}(?:\u0637\u0627\u0644\u0628(?:${BANNED_TA_PRON_SRC}|${BANNED_END_SRC})|\u0637\u0644\u0627\u0628(?:\u0627|${BANNED_PRON_SRC})?|\u0637\u0644\u0628(?:\u0629|${BANNED_TA_PRON_SRC})|\u062a\u0644\u0645\u064a\u0630(?:${BANNED_TA_PRON_SRC}|${BANNED_END_SRC})|\u062a\u0644\u0627\u0645\u064a\u0630(?:\u0627|${BANNED_PRON_SRC})?|\u062a\u0644\u0627\u0645\u0630(?:\u0629|${BANNED_TA_PRON_SRC}))(?:$|[^\u0621-\u064A])`,
);

const APOSTROPHE_CLASS = "['\\u2018\\u2019\\u02BC]";
const CONTRACTION_RE = new RegExp(
  `\\b(?:i|you|he|she|it|we|they|that|there|here|what|who|where|when|how)${APOSTROPHE_CLASS}(?:s|d|ve|ll|re|m)\\b|\\b\\w+n${APOSTROPHE_CLASS}t\\b|\\blet${APOSTROPHE_CLASS}s\\b|\\bcannot\\b`,
  'i',
);

function stripArabicMarks(text: string): string {
  return text.replace(DIACRITICS_TATWEEL_RE, '');
}

function normalizeSimpleEnglish(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u2018\u2019\u02BC`]/g, "'")
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function walkTsFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkTsFiles(full));
    } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
      out.push(full);
    }
  }
  return out;
}

describe('English Prep 3 Term 1 — Start Smart + Unit 1 (Personal Identity)', () => {
  const lessons: LessonPack[] = UNIT1_ENGLISH_PACK.lessons;
  const provisionalCoursePack: CoursePack = {
    id: 'prep3-term1-english',
    courseId: 'prep3-term1-english',
    title: 'English — Preparatory Year 3 (Term 1)',
    grade: 'الصف الثالث الإعدادي',
    term: 'الفصل الدراسي الأول',
    units: [UNIT1_ENGLISH_PACK],
    mediaAssets: [],
  };

  it('defines 7 lessons (Start Smart + Unit 1 L1..L6) with bidirectional prev/next chain, verified media, and passes validateCoursePack', () => {
    const expectedIds = [
      'en-p3t1-start-l1',
      'en-p3t1-u1-l1',
      'en-p3t1-u1-l2',
      'en-p3t1-u1-l3',
      'en-p3t1-u1-l4',
      'en-p3t1-u1-l5',
      'en-p3t1-u1-l6',
    ];
    expect(UNIT1_ENGLISH_PACK.id).toBe('en-p3t1-u1');
    expect(UNIT1_ENGLISH_PACK.number).toBe(1);
    expect(UNIT1_ENGLISH_PACK.title).toContain('Personal Identity');
    expect(UNIT1_ENGLISH_PACK.mediaAssets ?? []).toHaveLength(8);
    expect(lessons.map((l) => l.id)).toEqual(expectedIds);

    for (let i = 0; i < lessons.length; i += 1) {
      const lesson = lessons[i];
      expect(lesson.courseId).toBe('prep3-term1-english');
      expect(lesson.unitId).toBe('en-p3t1-u1');
      expect(lesson.coverImage).toBe('english/u1/cover-u1.jpg');
      expect(lesson.mediaAssets ?? []).toContain('english/u1/cover-u1.jpg');
      expect(lesson.prevLessonId).toBe(i === 0 ? undefined : expectedIds[i - 1]);
      expect(lesson.nextLessonId).toBe(
        i === lessons.length - 1 ? undefined : expectedIds[i + 1],
      );

      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'workedExample') {
            expect((tile as { trackProgress?: unknown }).trackProgress).toBeUndefined();
            expect(tile.data.formulaMode).toBe('prose');
            expect(tile.data.dir).toBe('auto');
          }
        }
      }
    }

    expect(validateCoursePack(provisionalCoursePack)).toEqual([]);
  });

  it('enforces safe <= 64 char ASCII IDs and global uniqueness across lessons, sections, tiles, flashcards, examBank, rubrics, and reflectionKeys', () => {
    const seenLesson = new Set<string>();
    const seenSection = new Set<string>();
    const seenTile = new Set<string>();
    const seenFlashcard = new Set<string>();
    const seenExam = new Set<string>();
    const seenReflectionKeys = new Set<string>();

    expect(isSafeCurriculumId(UNIT1_ENGLISH_PACK.id)).toBe(true);

    for (const lesson of lessons) {
      expect(isSafeCurriculumId(lesson.id)).toBe(true);
      expect(lesson.id.length).toBeLessThanOrEqual(64);
      expect(seenLesson.has(lesson.id)).toBe(false);
      seenLesson.add(lesson.id);

      for (const section of lesson.sections) {
        expect(isSafeCurriculumId(section.id)).toBe(true);
        expect(section.id.length).toBeLessThanOrEqual(64);
        expect(seenSection.has(section.id)).toBe(false);
        seenSection.add(section.id);

        for (const tile of section.tiles) {
          expect(isSafeBlockId(tile.id)).toBe(true);
          expect(tile.id.length).toBeLessThanOrEqual(64);
          expect(seenTile.has(tile.id)).toBe(false);
          seenTile.add(tile.id);

          if (tile.type === 'shortAnswer') {
            if (tile.data.questionId) {
              expect(isSafeBlockId(tile.data.questionId)).toBe(true);
              expect(tile.data.questionId.length).toBeLessThanOrEqual(64);
            }
            if (tile.data.reflectionKey) {
              expect(isSafeBlockId(tile.data.reflectionKey)).toBe(true);
              expect(tile.data.reflectionKey.length).toBeLessThanOrEqual(64);
              expect(seenReflectionKeys.has(tile.data.reflectionKey)).toBe(false);
              seenReflectionKeys.add(tile.data.reflectionKey);
            }
          }
        }
      }
    }

    for (const fc of ALL_ENGLISH_U1_FLASHCARDS) {
      expect(isSafeBlockId(fc.id)).toBe(true);
      expect(fc.id.length).toBeLessThanOrEqual(64);
      expect(seenFlashcard.has(fc.id)).toBe(false);
      seenFlashcard.add(fc.id);
    }

    for (const q of UNIT1_ENGLISH_EXAM_BANK) {
      expect(isSafeBlockId(q.id)).toBe(true);
      expect(q.id.length).toBeLessThanOrEqual(64);
      expect(seenExam.has(q.id)).toBe(false);
      seenExam.add(q.id);
    }

    for (const [key, rubric] of Object.entries(ALL_ENGLISH_U1_RUBRICS)) {
      expect(rubric.questionId).toBe(key);
      expect(isSafeBlockId(key)).toBe(true);
      expect(key.length).toBeLessThanOrEqual(64);
      expect(isSafeCurriculumId(rubric.courseId)).toBe(true);
      expect(isSafeCurriculumId(rubric.lessonId)).toBe(true);
      expect(isSafeCurriculumId(rubric.sectionId)).toBe(true);
    }
  });

  it('preserves authentic Ministry texts, key facts, Present Perfect Active/Passive & since/for, Story Ch. 1, and Learner A/B role-plays', () => {
    const [startSmart, l1, l2, l3, l4, l5, l6] = lessons;

    // Start Smart: Laila & Hany, Sahara Desert, 9 million, Bedouins, 14 diagnostic items (10 MCQ + 4 verbs), Your school essay
    const ssJson = JSON.stringify(startSmart);
    expect(ssJson).toContain('Laila');
    expect(ssJson).toContain('Hany');
    expect(ssJson).toContain('Sahara Desert');
    expect(ssJson).toContain('9 million');
    expect(ssJson).toContain('Bedouins');
    expect(ssJson).toContain('Your school');
    const ssDiagSection = startSmart.sections.find((s) => s.id === 'en-p3t1-start-l1-s4');
    expect(ssDiagSection).toBeDefined();
    expect(ssDiagSection!.tiles.filter((t) => t.type === 'mcqQuestion')).toHaveLength(10);
    expect(
      ssDiagSection!.tiles.filter(
        (t) => t.type === 'shortAnswer' && !t.data.ungraded && t.data.localExactMode === 'english',
      ),
    ).toHaveLength(4);

    // Unit 1 L1: Ahmed, 15, Giza, Who I Am Beyond My Looks
    const l1Json = JSON.stringify(l1);
    expect(l1Json).toContain('Who I Am Beyond My Looks');
    expect(l1Json).toContain('Ahmed');
    expect(l1Json).toContain('Giza');
    expect(l1Json).toContain('self-discovery');
    expect(l1Json).toContain('self-respect');

    // Unit 1 L2: Leila from Alexandria, Dr. Magdi Yacoub 1935, Present Perfect Active/Passive + since/for + fading
    const l2Json = JSON.stringify(l2);
    expect(l2Json).toContain('Alexandria');
    expect(l2Json).toContain('Magdi Yacoub');
    expect(l2Json).toContain('1935');
    expect(l2Json).toContain('heart surgeon');
    expect(l2Json).toContain('save lives');
    expect(l2Json).toContain('Present Perfect');
    expect(l2Json).toContain('Passive');
    expect(l2Json).toContain('since');
    expect(l2Json).toContain('for');
    expect(l2Json).toContain('1992');
    expect(l2Json).toContain('20 years');

    const l2GrammarSec = l2.sections.find((s) =>
      s.title.includes('Present Perfect'),
    );
    expect(l2GrammarSec).toBeDefined();
    const ruleIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'richText' || t.type === 'dataTable');
    const workedIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'workedExample');
    const orderIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'orderFlowBuilder');
    const sortIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'sortingBuckets');
    const bugIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'spotBug');
    const shortIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(ruleIdx).toBeGreaterThanOrEqual(0);
    expect(workedIdx).toBeGreaterThan(ruleIdx);
    expect(orderIdx).toBeGreaterThan(workedIdx);
    expect(sortIdx).toBeGreaterThan(workedIdx);
    expect(bugIdx).toBeGreaterThan(workedIdx);
    expect(shortIdx).toBeGreaterThan(bugIdx);

    // Unit 1 L3: The Mirror Moment, Nour, Ms. Hanan, Leila
    const l3Json = JSON.stringify(l3);
    expect(l3Json).toContain('The Mirror Moment');
    expect(l3Json).toContain('Nour');
    expect(l3Json).toContain('Ms. Hanan');
    expect(l3Json).toContain('Strong');
    expect(l3Json).toContain('Creative');
    expect(l3Json).toContain('Curious');

    // Unit 1 L4: Story Ch. 1 — The School Garden Project, Zeina & Nancy
    const l4Json = JSON.stringify(l4);
    expect(l4Json).toContain('The School Garden Project');
    expect(l4Json).toContain('Chapter One');
    expect(l4Json).toContain('Zeina');
    expect(l4Json).toContain('Nancy');
    expect(l4Json).toContain('depressing');
    expect(l4Json).toContain('worth it');

    // Unit 1 L5: Let's Talk — Hala & Omar, Mariam & Salma, Real-Talk Tip, Learner A / Learner B
    const l5Json = JSON.stringify(l5);
    expect(l5Json).toContain('Hala');
    expect(l5Json).toContain('Omar');
    expect(l5Json).toContain('Mariam');
    expect(l5Json).toContain('Salma');
    expect(l5Json).toContain("That's cool!");
    expect(l5Json).toContain('I can see that.');
    expect(l5Json).toContain("I'm super happy for you!");
    expect(l5Json).toContain('Learner A');
    expect(l5Json).toContain('Learner B');
    expect(l5Json).not.toContain('Student A');
    expect(l5Json).not.toContain('Student B');

    // Unit 1 L6: Descriptive Paragraph — What I Stand For + Assessment Corner + reflectionRecall
    const l6Json = JSON.stringify(l6);
    expect(l6Json).toContain('What I Stand For');
    expect(l6Json).toContain('Topic Sentence');
    expect(l6Json).toContain('Explanation');
    expect(l6Json).toContain('Evidence');
    expect(l6Json).toContain('Ending Sentence');
    expect(l6Json).toContain('Assessment Corner');
    expect(l6Json).toContain('science project');
    expect(l6Json).toContain('since 2017');
    const closingRecall = l6.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'reflectionRecall');
    expect(closingRecall?.type).toBe('reflectionRecall');
    if (closingRecall?.type === 'reflectionRecall') {
      expect(closingRecall.data.reflectionKey).toBe('en-ref-u1-identity-opener');
    }
  });

  it('applies dir: "ltr" consistently to English interactive and reading tiles', () => {
    const ltrCheckedTypes = new Set([
      'dataTable',
      'sortingBuckets',
      'matchingPairs',
      'orderFlowBuilder',
      'spotBug',
      'mcqQuestion',
      'shortAnswer',
    ]);

    const startsWithArabicRe = /^\s*[\u0600-\u06FF]/;
    let ltrTileCount = 0;
    for (const lesson of lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'shortAnswer' && startsWithArabicRe.test(tile.data.prompt)) {
            expect(
              tile.data.dir,
              `Arabic-opening shortAnswer ${tile.id} must NOT use dir: 'ltr'`,
            ).not.toBe('ltr');
            continue;
          }
          if (ltrCheckedTypes.has(tile.type)) {
            const dir = (tile.data as { dir?: string }).dir;
            expect(dir, `Tile ${tile.id} (${tile.type}) must specify dir: 'ltr'`).toBe('ltr');
            ltrTileCount += 1;
          }
        }
      }
    }
    expect(ltrTileCount).toBeGreaterThanOrEqual(45);

    for (const q of UNIT1_ENGLISH_EXAM_BANK) {
      expect(q.dir, `Exam question ${q.id} must specify dir: 'ltr'`).toBe('ltr');
    }
  });

  it('includes >= 30 flashcards covering official Start Smart & Unit 1 Glossary definitions', () => {
    expect(ALL_ENGLISH_U1_FLASHCARDS.length).toBeGreaterThanOrEqual(30);
    const byTerm = new Map(
      ALL_ENGLISH_U1_FLASHCARDS.map((fc) => [fc.termEn.toLowerCase(), fc]),
    );

    const requiredGlossaryTerms: Array<[string, string]> = [
      ['adjusting', 'changing something a little to make it better'],
      ['background', 'where someone comes from'],
      ['beliefs', 'ideas and principles that shape character'],
      ['confidence', 'feeling sure about your abilities'],
      ['depressing', 'something that makes you feel sad'],
      ['growth', 'developing or maturing personally'],
      ['identity', 'who a person is'],
      ['individuality', 'makes a person different from others'],
      ['notice', 'see or become aware of something'],
      ['proud', 'feeling good about success'],
      ['self-discovery', 'learning more about who you are'],
      ['self-respect', 'accept oneself'],
      ['strength', 'positive personal quality'],
      ['stressed', 'feeling worried or nervous'],
      ['supportive', 'giving help or encouragement'],
      ['unique', 'only one of its kind'],
      ['values', 'beliefs and principles that guide how we live'],
      ['weakness', 'lack of strength or energy'],
      ['worth', 'deserve the time, effort, or money'],
    ];

    for (const [term, defSnippet] of requiredGlossaryTerms) {
      const card = byTerm.get(term);
      expect(card, `Missing flashcard for Glossary term "${term}"`).toBeDefined();
      expect(card!.definition.toLowerCase()).toContain(defSnippet);
    }
  });

  it('has exactly 30 unique exam items (24 balanced MCQs 6a/6b/6c/6d + 3 matching + 3 sorting) covering all 7 lessons', () => {
    expect(UNIT1_ENGLISH_EXAM_BANK).toHaveLength(30);
    const mcqs = UNIT1_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'mcq');
    const matching = UNIT1_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'matching');
    const sorting = UNIT1_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'sorting');

    expect(mcqs).toHaveLength(24);
    expect(matching).toHaveLength(3);
    expect(sorting).toHaveLength(3);

    const correctSeq: string[] = [];
    const correctDistribution: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
    const validSectionsByLesson = new Map<string, Set<string>>();
    for (const lesson of lessons) {
      validSectionsByLesson.set(lesson.id, new Set(lesson.sections.map((s) => s.id)));
    }

    const coveredLessons = new Set<string>();
    for (const q of UNIT1_ENGLISH_EXAM_BANK) {
      coveredLessons.add(q.lessonId);
      const secSet = validSectionsByLesson.get(q.lessonId);
      expect(secSet, `Unknown lessonId ${q.lessonId} on ${q.id}`).toBeDefined();
      expect(secSet!.has(q.sectionId), `Unknown sectionId ${q.sectionId} on ${q.id}`).toBe(true);
      expect(q.sourceTag?.trim().length).toBeGreaterThan(3);
      expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);

      if (q.kind === 'mcq') {
        expect(q.options).toHaveLength(4);
        const correct = q.options.filter((o) => o.isCorrect);
        expect(correct).toHaveLength(1);
        correctSeq.push(correct[0].id);
        correctDistribution[correct[0].id] = (correctDistribution[correct[0].id] ?? 0) + 1;
        for (const opt of q.options) {
          expect(opt.feedback.trim().length).toBeGreaterThanOrEqual(25);
        }
      } else if (q.kind === 'matching') {
        expect(q.pairs.length).toBeGreaterThanOrEqual(3);
      } else if (q.kind === 'sorting') {
        expect(q.buckets.length).toBeGreaterThanOrEqual(2);
        expect(q.items.length).toBeGreaterThanOrEqual(4);
        const bucketIds = new Set(q.buckets.map((b) => b.id));
        for (const item of q.items) {
          expect(bucketIds.has(item.bucketId)).toBe(true);
        }
      }
    }

    expect(correctDistribution).toEqual({ a: 6, b: 6, c: 6, d: 6 });
    expect(correctSeq.join('')).not.toBe('abcd'.repeat(6));
    expect(coveredLessons).toEqual(new Set(lessons.map((l) => l.id)));
  });

  it('maintains strict parity between graded shortAnswer tiles and ALL_ENGLISH_U1_RUBRICS, uses uncontracted keywords, prevents hint leaks, and grades essays & contractions cleanly', () => {
    const referencedRubricIds = new Set<string>();
    const essayRubricIds: string[] = [];

    for (const lesson of lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'shortAnswer' || tile.data.ungraded) continue;

          const qId = tile.data.questionId;
          expect(qId, `Graded shortAnswer ${tile.id} must define questionId`).toBeTruthy();
          const rubric = ALL_ENGLISH_U1_RUBRICS[qId!];
          expect(rubric, `Missing rubric for ${qId}`).toBeDefined();
          expect(rubric.courseId).toBe('prep3-term1-english');
          expect(rubric.lessonId).toBe(lesson.id);
          expect(rubric.sectionId).toBe(section.id);
          expect(rubric.modelAnswer.trim().length).toBeGreaterThan(0);
          expect(rubric.requiredConcepts.length).toBeGreaterThanOrEqual(1);
          referencedRubricIds.add(qId!);
          expect(['english', 'essayStructure']).toContain(tile.data.localExactMode);
          expect(tile.data.localRequiredKeywords).toEqual(rubric.requiredConcepts);
          expect(tile.data.localForbiddenKeywords).toEqual(rubric.forbiddenConcepts);
          expect(tile.data.modelAnswer).toBe(rubric.modelAnswer);

          if (tile.data.localExactMode === 'english') {
            expect(rubric.gradingPolicy).toBe('englishGrammar');
            const reqKws = tile.data.localRequiredKeywords ?? [];
            expect(reqKws.length).toBeGreaterThan(0);

            // Canonical uncontracted forms only
            for (const kw of [
              ...(tile.data.localKeywords ?? []),
              ...reqKws,
              ...(tile.data.localForbiddenKeywords ?? []),
            ]) {
              expect(
                CONTRACTION_RE.test(kw),
                `Keyword "${kw}" on ${qId} must use uncontracted canonical form`,
              ).toBe(false);
            }

            // Hint & placeholder non-leakage check (modelAnswer and >= 4-char required keyword alternatives)
            for (const [label, fieldText] of [
              ['Hint', tile.data.hint],
              ['Placeholder', tile.data.placeholder],
            ] as const) {
              if (!fieldText) continue;
              const normField = normalizeSimpleEnglish(fieldText);
              if (tile.data.modelAnswer) {
                const normModel = normalizeSimpleEnglish(tile.data.modelAnswer);
                if (normModel.length >= 4) {
                  expect(
                    normField.includes(normModel),
                    `${label} on ${qId} leaks literal modelAnswer "${tile.data.modelAnswer}"`,
                  ).toBe(false);
                }
              }
              for (const spec of reqKws) {
                for (const alt of spec.split('|')) {
                  const normAlt = normalizeSimpleEnglish(alt);
                  if (normAlt.length >= 4) {
                    expect(
                      normField.includes(normAlt),
                      `${label} on ${qId} leaks required keyword "${alt}"`,
                    ).toBe(false);
                  }
                }
              }
            }

            const evalRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-english',
              answer: rubric.modelAnswer,
              localExactMode: 'english',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              localForbiddenKeywords: tile.data.localForbiddenKeywords,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              evalRes.status,
              `modelAnswer failed local english check for ${qId}: ${evalRes.feedback}`,
            ).toBe('correct');

            // Verify every acceptedFormula on strict englishGrammar rubrics grades correct
            for (const formula of rubric.acceptedFormulas ?? []) {
              const acceptedRes = evaluateShortAnswerLocally({
                courseId: 'prep3-term1-english',
                answer: formula,
                localExactMode: 'english',
                localKeywords: tile.data.localKeywords,
                localRequiredKeywords: tile.data.localRequiredKeywords,
                localForbiddenKeywords: tile.data.localForbiddenKeywords,
                modelAnswer: tile.data.modelAnswer,
              });
              expect(
                acceptedRes.status,
                `acceptedFormula "${formula}" failed local english check for ${qId}: ${acceptedRes.feedback}`,
              ).toBe('correct');
            }
          }

          if (tile.data.localExactMode === 'essayStructure') {
            essayRubricIds.push(qId!);
            expect(rubric.gradingPolicy).toBe('essay');
            expect(tile.data.minWordCount).toBe(85);
            expect(tile.data.reflectionKey).toBeTruthy();
            expect(
              section.tiles.some((sibling) => sibling.type === 'checklist'),
              `Essay section ${section.id} must include a paired checklist tile`,
            ).toBe(true);

            const evalRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-english',
              answer: rubric.modelAnswer,
              localExactMode: 'essayStructure',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              localForbiddenKeywords: tile.data.localForbiddenKeywords,
              minWordCount: tile.data.minWordCount,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              evalRes.status,
              `Essay modelAnswer failed local essayStructure check for ${qId}: ${evalRes.feedback}`,
            ).toBe('correct');
          }
        }
      }
    }

    expect(new Set(Object.keys(ALL_ENGLISH_U1_RUBRICS))).toEqual(referencedRubricIds);
    expect(essayRubricIds).toEqual(
      expect.arrayContaining(['en-q-start-essay-school', 'en-q-u1-l6-essay-values']),
    );

    // Contraction expansion & negative grammar checks on key items
    const ssVerb1 = ALL_ENGLISH_U1_RUBRICS['en-q-start-verb-1'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: "She didn't visit her grandparents.",
        localExactMode: 'english',
        localRequiredKeywords: ssVerb1.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'She not visited her grandparents.',
        localExactMode: 'english',
        localRequiredKeywords: ssVerb1.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    const ssDlg3 = ALL_ENGLISH_U1_RUBRICS['en-q-start-dlg-3'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'What did you do after that?',
        localExactMode: 'english',
        localRequiredKeywords: ssDlg3.requiredConcepts,
      }).status,
    ).toBe('correct');
    const ssDlg3YesNo = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: 'Did you play football?',
      localExactMode: 'english',
      localRequiredKeywords: ssDlg3.requiredConcepts,
    });
    expect(ssDlg3YesNo.status).not.toBe('correct');
    expect(ssDlg3YesNo.score).toBeLessThan(1);

    // Negative essayStructure checks (< 85 words and >= 85 off-topic words)
    const schoolEssay = ALL_ENGLISH_U1_RUBRICS['en-q-start-essay-school'];
    const shortEssayRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: 'My school has nice teachers and clean classrooms for learning every day.',
      localExactMode: 'essayStructure',
      localRequiredKeywords: schoolEssay.requiredConcepts,
      minWordCount: 85,
    });
    expect(shortEssayRes.status).not.toBe('correct');
    expect(shortEssayRes.score).toBeLessThan(1);

    const offTopicLong = Array(95).fill('banana').join(' ');
    const offTopicRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: offTopicLong,
      localExactMode: 'essayStructure',
      localRequiredKeywords: schoolEssay.requiredConcepts,
      minWordCount: 85,
    });
    expect(offTopicRes.status).toBe('incorrect');
    expect(offTopicRes.score).toBe(0);

    // Verify curly apostrophe detection in CONTRACTION_RE
    expect(CONTRACTION_RE.test('She\u2019s lived')).toBe(true);
    expect(CONTRACTION_RE.test('didn\u2019t visit')).toBe(true);
    expect(CONTRACTION_RE.test('She has lived')).toBe(false);

    const u1Passive = ALL_ENGLISH_U1_RUBRICS['en-q-u1-l6-lang-6'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: "It's been carried out already.",
        localExactMode: 'english',
        localRequiredKeywords: u1Passive.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'The task has carried out already.',
        localExactMode: 'english',
        localRequiredKeywords: u1Passive.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    // CodeRabbit PR #58 regressions: anchored Yes/No question, paraphrases, and contradiction rejection
    const ssDlg5 = ALL_ENGLISH_U1_RUBRICS['en-q-start-dlg-5'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Did you have anything after the game?',
        localExactMode: 'english',
        localRequiredKeywords: ssDlg5.requiredConcepts,
      }).status,
    ).toBe('correct');
    for (const badDlg5 of ['What did you eat after the game?', 'Did you had pizza?']) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: badDlg5,
          localExactMode: 'english',
          localRequiredKeywords: ssDlg5.requiredConcepts,
        }).status,
      ).not.toBe('correct');
    }

    const sahara5 = ALL_ENGLISH_U1_RUBRICS['en-q-start-sahara-5'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'To see the sand dunes and experience life in the desert.',
        localExactMode: 'english',
        localRequiredKeywords: sahara5.requiredConcepts,
      }).status,
    ).toBe('correct');

    const sahara6 = ALL_ENGLISH_U1_RUBRICS['en-q-start-sahara-6'];
    for (const ans of ['The people living in the desert.', 'The Bedouin people.']) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: ans,
          localExactMode: 'english',
          localRequiredKeywords: sahara6.requiredConcepts,
        }).status,
      ).toBe('correct');
    }

    const u1Read1 = ALL_ENGLISH_U1_RUBRICS['en-q-u1-l1-read-1'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Sometimes he feels stressed.',
        localExactMode: 'english',
        localRequiredKeywords: u1Read1.requiredConcepts,
        localForbiddenKeywords: u1Read1.forbiddenConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'He does not feel stressed.',
        localExactMode: 'english',
        localRequiredKeywords: u1Read1.requiredConcepts,
        localForbiddenKeywords: u1Read1.forbiddenConcepts,
      }).status,
    ).toBe('incorrect');

    const u1Read2 = ALL_ENGLISH_U1_RUBRICS['en-q-u1-l1-read-2'];
    for (const goodRead2 of [
      'Self-discovery and being real.',
      'He reminds himself that being real is more important than being popular.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: goodRead2,
          localExactMode: 'english',
          localRequiredKeywords: u1Read2.requiredConcepts,
          localForbiddenKeywords: u1Read2.forbiddenConcepts,
        }).status,
      ).toBe('correct');
    }
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Being popular in real life.',
        localExactMode: 'english',
        localRequiredKeywords: u1Read2.requiredConcepts,
        localForbiddenKeywords: u1Read2.forbiddenConcepts,
      }).status,
    ).toBe('incorrect');

    const u1Leila = ALL_ENGLISH_U1_RUBRICS['en-q-u1-l2-leila-id'];
    for (const goodLeila of [
      'Your personality, values, and dreams.',
      'Identity is not your personality alone, but also your values and dreams.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: goodLeila,
          localExactMode: 'english',
          localRequiredKeywords: u1Leila.requiredConcepts,
          localForbiddenKeywords: u1Leila.forbiddenConcepts,
        }).status,
      ).toBe('correct');
    }
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'It is not your personality or values.',
        localExactMode: 'english',
        localRequiredKeywords: u1Leila.requiredConcepts,
        localForbiddenKeywords: u1Leila.forbiddenConcepts,
      }).status,
    ).toBe('incorrect');

    const magdi2 = ALL_ENGLISH_U1_RUBRICS['en-q-u1-l2-magdi-2'];
    for (const ans of ["To save people's lives.", 'He wanted to save many lives.', 'Saving lives.']) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: ans,
          localExactMode: 'english',
          localRequiredKeywords: magdi2.requiredConcepts,
        }).status,
      ).toBe('correct');
    }

    const u1L4Q1 = ALL_ENGLISH_U1_RUBRICS['en-q-u1-l4-read-1'];
    for (const goodGarden of [
      'She wanted to plant a school garden.',
      'She wanted to plant a garden, not paint the benches.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: goodGarden,
          localExactMode: 'english',
          localRequiredKeywords: u1L4Q1.requiredConcepts,
          localForbiddenKeywords: u1L4Q1.forbiddenConcepts,
        }).status,
      ).toBe('correct');
    }
    for (const bad of [
      'She did not want a garden.',
      'She did not want to plant a garden.',
      'She wanted to paint the garden benches.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: bad,
          localExactMode: 'english',
          localRequiredKeywords: u1L4Q1.requiredConcepts,
          localForbiddenKeywords: u1L4Q1.forbiddenConcepts,
        }).status,
      ).toBe('incorrect');
    }

    const u1L4Q2 = ALL_ENGLISH_U1_RUBRICS['en-q-u1-l4-read-2'];
    for (const ans of [
      'She said she does not know how, but she wants to learn.',
      'She told the truth: she had no experience.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: ans,
          localExactMode: 'english',
          localRequiredKeywords: u1L4Q2.requiredConcepts,
        }).status,
      ).toBe('correct');
    }
  });

  it('contains zero banned Arabic learner terms (diacritic-stripped) and zero Safari-incompatible lookbehinds', () => {
    const englishFiles = [
      ...walkTsFiles(path.resolve(process.cwd(), 'src/content/prep3-term1-english')),
      path.resolve(process.cwd(), 'src/content/__tests__/englishCurriculum.test.ts'),
    ];
    expect(englishFiles.length).toBeGreaterThanOrEqual(7);

    const lookbehindPos = '(' + '?<=';
    const lookbehindNeg = '(' + '?<!';

    for (const file of englishFiles) {
      const raw = fs.readFileSync(file, 'utf8');
      const stripped = stripArabicMarks(raw);
      const match = stripped.match(BANNED_TERM_STRIPPED_RE);
      expect(match, `Banned Arabic term "${match?.[0]}" found in ${file}`).toBeNull();
      expect(raw.includes(lookbehindPos), `Lookbehind found in ${file}`).toBe(false);
      expect(raw.includes(lookbehindNeg), `Negative lookbehind found in ${file}`).toBe(false);
    }

    // Explicit positive & negative banned-term checks (including tanwin/plural/proclitic/suffix forms)
    const bannedCases: ReadonlyArray<readonly [string, boolean]> = [
      ['\u0627\u0644\u0645\u0637\u0627\u0644\u0628', false],
      ['\u0637\u0644\u0628\u062a', false],
      ['\u0645\u062a\u0637\u0644\u0628\u0627\u062a', false],
      ['\u0637\u0644\u0627\u0628\u0627', true],
      ['\u0637\u0644\u0627\u0628\u064b\u0627', true],
      ['\u062a\u0644\u0627\u0645\u064a\u0630\u0627', true],
      ['\u062a\u0644\u0627\u0645\u064a\u0630\u064b\u0627', true],
      ['\u0637\u0644\u0628\u0629', true],
      ['\u0627\u0644\u0637\u0644\u0628\u0629', true],
      ['\u0648\u0637\u0644\u0628\u062a\u0647\u0645', true],
      ['\u0648\u0628\u0627\u0644\u0637\u0627\u0644\u0628', true],
      ['\u0648\u062a\u0644\u0627\u0645\u0630\u062a\u0646\u0627', true],
      ['\u0637\u0627\u0644\u0628\u064b\u0627', true],
      ['\u062a\u0644\u0645\u064a\u0630\u064b\u0627', true],
      ['\u0627\u0644\u0637\u064e\u0651\u0627\u0644\u0650\u0628', true],
    ];
    for (const [sample, expected] of bannedCases) {
      expect(
        BANNED_TERM_STRIPPED_RE.test(stripArabicMarks(sample)),
        `Unexpected banned-term regex result for "${sample}"`,
      ).toBe(expected);
    }
  });
});

describe('English Prep 3 Term 1 — Unit 2 (Communication with Family and Friends)', () => {
  const u2Lessons: LessonPack[] = UNIT2_ENGLISH_PACK.lessons;
  const combinedCoursePack: CoursePack = {
    id: 'prep3-term1-english',
    courseId: 'prep3-term1-english',
    title: 'English — Preparatory Year 3 (Term 1)',
    grade: 'الصف الثالث الإعدادي',
    term: 'الفصل الدراسي الأول',
    units: [UNIT1_ENGLISH_PACK, UNIT2_ENGLISH_PACK],
    mediaAssets: [],
  };

  it('defines 6 lessons (en-p3t1-u2-l1..l6, order 7..12) with internal bidirectional chain, verified media, prose workedExamples, and passes validateCoursePack', () => {
    const expectedIds = [
      'en-p3t1-u2-l1',
      'en-p3t1-u2-l2',
      'en-p3t1-u2-l3',
      'en-p3t1-u2-l4',
      'en-p3t1-u2-l5',
      'en-p3t1-u2-l6',
    ];
    expect(UNIT2_ENGLISH_PACK.id).toBe('en-p3t1-u2');
    expect(UNIT2_ENGLISH_PACK.number).toBe(2);
    expect(UNIT2_ENGLISH_PACK.title).toContain('Communication with Family and Friends');
    expect(UNIT2_ENGLISH_PACK.mediaAssets ?? []).toHaveLength(6);
    expect(u2Lessons.map((l) => l.id)).toEqual(expectedIds);
    expect(u2Lessons.map((l) => l.order)).toEqual([7, 8, 9, 10, 11, 12]);

    for (let i = 0; i < u2Lessons.length; i += 1) {
      const lesson = u2Lessons[i];
      expect(lesson.courseId).toBe('prep3-term1-english');
      expect(lesson.unitId).toBe('en-p3t1-u2');
      expect(lesson.coverImage).toBe('english/u2/cover-u2.jpg');
      expect(lesson.mediaAssets ?? []).toContain('english/u2/cover-u2.jpg');
      expect(lesson.prevLessonId).toBe(i === 0 ? undefined : expectedIds[i - 1]);
      expect(lesson.nextLessonId).toBe(
        i === u2Lessons.length - 1 ? undefined : expectedIds[i + 1],
      );

      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'workedExample') {
            expect((tile as { trackProgress?: unknown }).trackProgress).toBeUndefined();
            expect(tile.data.formulaMode).toBe('prose');
            expect(tile.data.dir).toBe('auto');
          }
        }
      }
    }

    expect(validateCoursePack(combinedCoursePack)).toEqual([]);
  });

  it('enforces safe <= 64 char ASCII IDs and global uniqueness across Units 1 & 2', () => {
    const allUnits = [UNIT1_ENGLISH_PACK, UNIT2_ENGLISH_PACK];
    const seenLesson = new Set<string>();
    const seenSection = new Set<string>();
    const seenTile = new Set<string>();
    const seenFlashcard = new Set<string>();
    const seenExam = new Set<string>();
    const seenReflectionKeys = new Set<string>();
    const seenRubricKeys = new Set<string>();

    for (const unit of allUnits) {
      expect(isSafeCurriculumId(unit.id)).toBe(true);
      for (const lesson of unit.lessons) {
        expect(isSafeCurriculumId(lesson.id)).toBe(true);
        expect(lesson.id.length).toBeLessThanOrEqual(64);
        expect(seenLesson.has(lesson.id), `Duplicate lesson id ${lesson.id}`).toBe(false);
        seenLesson.add(lesson.id);

        for (const section of lesson.sections) {
          expect(isSafeCurriculumId(section.id)).toBe(true);
          expect(section.id.length).toBeLessThanOrEqual(64);
          expect(seenSection.has(section.id), `Duplicate section id ${section.id}`).toBe(false);
          seenSection.add(section.id);

          for (const tile of section.tiles) {
            expect(isSafeBlockId(tile.id)).toBe(true);
            expect(tile.id.length).toBeLessThanOrEqual(64);
            expect(seenTile.has(tile.id), `Duplicate tile id ${tile.id}`).toBe(false);
            seenTile.add(tile.id);

            if (tile.type === 'shortAnswer') {
              if (tile.data.questionId) {
                expect(isSafeBlockId(tile.data.questionId)).toBe(true);
                expect(tile.data.questionId.length).toBeLessThanOrEqual(64);
              }
              if (tile.data.reflectionKey) {
                expect(isSafeBlockId(tile.data.reflectionKey)).toBe(true);
                expect(tile.data.reflectionKey.length).toBeLessThanOrEqual(64);
                expect(
                  seenReflectionKeys.has(tile.data.reflectionKey),
                  `Duplicate reflectionKey ${tile.data.reflectionKey}`,
                ).toBe(false);
                seenReflectionKeys.add(tile.data.reflectionKey);
              }
            }
          }
        }
      }
    }

    for (const fc of [...ALL_ENGLISH_U1_FLASHCARDS, ...ALL_ENGLISH_U2_FLASHCARDS]) {
      expect(isSafeBlockId(fc.id)).toBe(true);
      expect(fc.id.length).toBeLessThanOrEqual(64);
      expect(seenFlashcard.has(fc.id), `Duplicate flashcard id ${fc.id}`).toBe(false);
      seenFlashcard.add(fc.id);
    }

    for (const q of [...UNIT1_ENGLISH_EXAM_BANK, ...UNIT2_ENGLISH_EXAM_BANK]) {
      expect(isSafeBlockId(q.id)).toBe(true);
      expect(q.id.length).toBeLessThanOrEqual(64);
      expect(seenExam.has(q.id), `Duplicate exam id ${q.id}`).toBe(false);
      seenExam.add(q.id);
    }

    for (const map of [ALL_ENGLISH_U1_RUBRICS, ALL_ENGLISH_U2_RUBRICS]) {
      for (const [key, rubric] of Object.entries(map)) {
        expect(rubric.questionId).toBe(key);
        expect(isSafeBlockId(key)).toBe(true);
        expect(key.length).toBeLessThanOrEqual(64);
        expect(seenRubricKeys.has(key), `Duplicate rubric key ${key}`).toBe(false);
        seenRubricKeys.add(key);
      }
    }
  });

  it('preserves authentic Ministry texts, Third Conditional fading, Story Ch. 2 characters, Role-Play Learner A/B, and Opinion Paragraph', () => {
    const [l1, l2, l3, l4, l5, l6] = u2Lessons;

    // L1: Stay Connected
    const l1Json = JSON.stringify(l1);
    for (const kw of ['Stay Connected', 'communication', 'siblings', 'connection', 'misunderstood', 'respectful', 'supportive', 'bond', 'resolve']) {
      expect(l1Json, `L1 missing "${kw}"`).toContain(kw);
    }

    // L2: Mariam listening + Third Conditional fading sequence
    const l2Json = JSON.stringify(l2);
    for (const kw of ['Mariam', 'group project', 'face-to-face', 'Third Conditional', 'had scored', "wouldn't have lost", 'had told', 'would have helped']) {
      expect(l2Json, `L2 missing "${kw}"`).toContain(kw);
    }
    const l2GrammarSec = l2.sections.find((s) => s.title.includes('Third Conditional'));
    expect(l2GrammarSec).toBeDefined();
    const ruleIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'richText');
    const tableIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'dataTable');
    const workedIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'workedExample');
    const orderIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'orderFlowBuilder');
    const sortIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'sortingBuckets');
    const bugIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'spotBug');
    const mcqIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'mcqQuestion');
    const shortIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(ruleIdx).toBeGreaterThanOrEqual(0);
    expect(tableIdx).toBeGreaterThan(ruleIdx);
    expect(workedIdx).toBeGreaterThan(tableIdx);
    expect(orderIdx).toBeGreaterThan(workedIdx);
    expect(sortIdx).toBeGreaterThan(workedIdx);
    expect(bugIdx).toBeGreaterThan(workedIdx);
    expect(mcqIdx).toBeGreaterThan(bugIdx);
    expect(shortIdx).toBeGreaterThan(bugIdx);

    const structTable = l2GrammarSec!.tiles.find((t) => t.id === 'en-t-u2-l2-s3-table');
    const ppTable = l2GrammarSec!.tiles.find((t) => t.id === 'en-t-u2-l2-s3-pp-table');
    expect(structTable?.type).toBe('dataTable');
    expect(ppTable?.type).toBe('dataTable');
    if (structTable?.type === 'dataTable') {
      expect(structTable.data.dir).toBe('ltr');
      expect(JSON.stringify(structTable.data.rows)).not.toContain('no comma before');
      expect(JSON.stringify(structTable.data.rows)).not.toContain('Key irregular p.p.');
      for (const row of structTable.data.rows) {
        expect(row).toHaveLength(structTable.data.headers.length);
      }
    }
    if (ppTable?.type === 'dataTable') {
      expect(ppTable.data.dir).toBe('ltr');
      expect(ppTable.data.headers).toEqual([
        'Base Verb',
        'Past Participle (p.p.)',
        'Third Conditional Example',
      ]);
      for (const row of ppTable.data.rows) {
        expect(row).toHaveLength(ppTable.data.headers.length);
      }
    }

    // L3: The Silent Dinner
    const l3Json = JSON.stringify(l3);
    for (const kw of ['The Silent Dinner', 'Omar', 'silence', 'awkward', 'distractions', 'frustrated', 'meaningful gesture', 'reconnect']) {
      expect(l3Json, `L3 missing "${kw}"`).toContain(kw);
    }

    // L4: Story Ch. 2 — Ms. Hoda, Nancy, Noha, Amal, Sarah
    const l4Json = JSON.stringify(l4);
    for (const kw of ['Chapter Two', 'Taking Initiative and Building a Team', 'Zeina', 'Ms. Hoda', 'Nancy', 'Noha', 'Amal', 'Sarah', 'proposal', 'courage', 'deserves', 'determination', 'talents', 'shared']) {
      expect(l4Json, `L4 missing "${kw}"`).toContain(kw);
    }

    // L5: Let's Talk — Mona & Naglaa, Learner A / Learner B
    const l5Json = JSON.stringify(l5);
    for (const kw of ['Mona', 'Naglaa', 'Listen first, then talk', 'I totally get that', 'For sure', 'Honestly', 'Absolutely', 'Learner A', 'Learner B']) {
      expect(l5Json, `L5 missing "${kw}"`).toContain(kw);
    }
    expect(l5Json).not.toContain('Student A');
    expect(l5Json).not.toContain('Student B');

    // L6: Staying Close — Opinion Paragraph + Assessment Corner + reflectionRecall
    const l6Json = JSON.stringify(l6);
    for (const kw of ['Staying Close', 'Opinion Paragraph', 'Assessment Corner', 'awkward', 'reconnect', 'frustrated', 'meaningful', 'gesture']) {
      expect(l6Json, `L6 missing "${kw}"`).toContain(kw);
    }
    const closingRecall = l6.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'reflectionRecall');
    expect(closingRecall?.type).toBe('reflectionRecall');
    if (closingRecall?.type === 'reflectionRecall') {
      expect(closingRecall.data.reflectionKey).toBe('en-ref-u2-comm-opener');
    }
  });

  it('enforces strict BiDi directions across Unit 2 tiles and exam items (no dir: "ltr" on Arabic-opening prompts)', () => {
    const ltrCheckedTypes = new Set([
      'dataTable',
      'sortingBuckets',
      'matchingPairs',
      'orderFlowBuilder',
      'spotBug',
      'mcqQuestion',
      'shortAnswer',
    ]);
    const startsWithArabicRe = /^\s*[\u0600-\u06FF]/;

    let ltrTileCount = 0;
    for (const lesson of u2Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'accordion' || tile.type === 'flashcards') {
            expect(tile.data.dir, `Mixed tile ${tile.id} (${tile.type}) must specify dir: 'auto'`).toBe('auto');
            continue;
          }
          if (tile.type === 'shortAnswer' && startsWithArabicRe.test(tile.data.prompt)) {
            expect(
              tile.data.dir,
              `Arabic-opening shortAnswer ${tile.id} must NOT use dir: 'ltr'`,
            ).not.toBe('ltr');
            continue;
          }
          if (ltrCheckedTypes.has(tile.type)) {
            const dir = (tile.data as { dir?: string }).dir;
            expect(dir, `Tile ${tile.id} (${tile.type}) must specify dir: 'ltr'`).toBe('ltr');
            ltrTileCount += 1;
          }
        }
      }
    }
    expect(ltrTileCount).toBeGreaterThanOrEqual(35);

    for (const q of UNIT2_ENGLISH_EXAM_BANK) {
      expect(q.dir, `Exam question ${q.id} must specify dir: 'ltr'`).toBe('ltr');
    }
  });

  it('includes >= 25 flashcards covering official Unit 2 Glossary definitions verbatim', () => {
    expect(ALL_ENGLISH_U2_FLASHCARDS.length).toBeGreaterThanOrEqual(25);
    const byTerm = new Map(
      ALL_ENGLISH_U2_FLASHCARDS.map((fc) => [fc.termEn.toLowerCase(), fc]),
    );

    const requiredGlossaryTerms: Array<[string, string]> = [
      ['communicate', 'share thoughts, feelings, or ideas'],
      ['siblings', 'brothers and sisters'],
      ['connection', 'strong link or bond between people'],
      ['misunderstanding', 'failure to understand correctly'],
      ['respectful', 'showing care and regard for others'],
      ['supportive', 'giving help or encouragement to others'],
      ['bond', 'strong connection between people'],
      ['resolve', 'find a solution to a problem or conflict'],
      ['face-to-face', 'talking to someone directly in person'],
      ['calm', 'relaxed and not angry or upset'],
      ['silence', 'the absence of sound'],
      ['awkward', 'feeling uncomfortable or strange'],
      ['distraction', 'takes attention away'],
      ['frustrated', 'feeling annoyed or upset due to difficulty'],
      ['gesture', 'movement or action that shows emotion or intent'],
      ['meaningful', 'important or valuable'],
      ['reconnect', 'build a relationship again after distance'],
      ['research', 'looking for information about something'],
      ['proposal', 'plan or suggestion for others to consider'],
      ['courage', 'bravery to do something new, difficult, or scary'],
      ['deserve', 'worthy of something because of what you did'],
      ['determination', 'strong decision to achieve something'],
      ['talents', 'natural ability to do something well'],
      ['shared', 'given or used by more than one person'],
      ['initiative', 'taking action without waiting for others'],
      ['honestly', 'always telling the truth'],
    ];

    for (const [term, defSnippet] of requiredGlossaryTerms) {
      const card = byTerm.get(term);
      expect(card, `Missing flashcard for Unit 2 Glossary term "${term}"`).toBeDefined();
      expect(card!.definition.toLowerCase()).toContain(defSnippet);
    }
  });

  it('has exactly 30 unique exam items (24 balanced non-cyclic MCQs 6a/6b/6c/6d + 3 matching + 3 sorting) covering all 6 Unit 2 lessons', () => {
    expect(UNIT2_ENGLISH_EXAM_BANK).toHaveLength(30);
    const mcqs = UNIT2_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'mcq');
    const matching = UNIT2_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'matching');
    const sorting = UNIT2_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'sorting');

    expect(mcqs).toHaveLength(24);
    expect(matching).toHaveLength(3);
    expect(sorting).toHaveLength(3);

    const correctSeq: string[] = [];
    const correctDistribution: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
    const validSectionsByLesson = new Map<string, Set<string>>();
    for (const lesson of u2Lessons) {
      validSectionsByLesson.set(lesson.id, new Set(lesson.sections.map((s) => s.id)));
    }

    const coveredLessons = new Set<string>();
    for (const q of UNIT2_ENGLISH_EXAM_BANK) {
      coveredLessons.add(q.lessonId);
      const secSet = validSectionsByLesson.get(q.lessonId);
      expect(secSet, `Unknown lessonId ${q.lessonId} on ${q.id}`).toBeDefined();
      expect(secSet!.has(q.sectionId), `Unknown sectionId ${q.sectionId} on ${q.id}`).toBe(true);
      expect(q.sourceTag?.trim().length).toBeGreaterThan(3);
      expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);

      if (q.kind === 'mcq') {
        expect(q.options).toHaveLength(4);
        const correct = q.options.filter((o) => o.isCorrect);
        expect(correct).toHaveLength(1);
        correctSeq.push(correct[0].id);
        correctDistribution[correct[0].id] = (correctDistribution[correct[0].id] ?? 0) + 1;
        for (const opt of q.options) {
          expect(opt.feedback.trim().length).toBeGreaterThanOrEqual(25);
        }
      } else if (q.kind === 'matching') {
        expect(q.pairs.length).toBeGreaterThanOrEqual(3);
      } else if (q.kind === 'sorting') {
        expect(q.buckets.length).toBeGreaterThanOrEqual(2);
        expect(q.items.length).toBeGreaterThanOrEqual(4);
        const bucketIds = new Set(q.buckets.map((b) => b.id));
        for (const item of q.items) {
          expect(bucketIds.has(item.bucketId)).toBe(true);
        }
      }
    }

    expect(correctDistribution).toEqual({ a: 6, b: 6, c: 6, d: 6 });
    expect(correctSeq.join('')).not.toBe('abcd'.repeat(6));
    expect(correctSeq.join('')).not.toContain('abcdabcd');
    expect(coveredLessons).toEqual(new Set(u2Lessons.map((l) => l.id)));
  });

  it('maintains strict parity between Unit 2 graded shortAnswer tiles and ALL_ENGLISH_U2_RUBRICS, uncontracted keywords, non-leaking hints, and Third Conditional / essay grading', () => {
    const referencedRubricIds = new Set<string>();
    const essayRubricIds: string[] = [];

    for (const lesson of u2Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'shortAnswer' || tile.data.ungraded) continue;

          const qId = tile.data.questionId;
          expect(qId, `Graded shortAnswer ${tile.id} must define questionId`).toBeTruthy();
          const rubric = ALL_ENGLISH_U2_RUBRICS[qId!];
          expect(rubric, `Missing rubric for ${qId}`).toBeDefined();
          expect(rubric.courseId).toBe('prep3-term1-english');
          expect(rubric.lessonId).toBe(lesson.id);
          expect(rubric.sectionId).toBe(section.id);
          expect(rubric.modelAnswer.trim().length).toBeGreaterThan(0);
          expect(rubric.requiredConcepts.length).toBeGreaterThanOrEqual(1);
          referencedRubricIds.add(qId!);
          expect(['english', 'essayStructure']).toContain(tile.data.localExactMode);
          expect(tile.data.localRequiredKeywords).toEqual(rubric.requiredConcepts);
          expect(tile.data.localForbiddenKeywords).toEqual(rubric.forbiddenConcepts);
          expect(tile.data.modelAnswer).toBe(rubric.modelAnswer);

          if (tile.data.localExactMode === 'english') {
            expect(rubric.gradingPolicy).toBe('englishGrammar');
            const reqKws = tile.data.localRequiredKeywords ?? [];
            expect(reqKws.length).toBeGreaterThan(0);

            for (const kw of [
              ...(tile.data.localKeywords ?? []),
              ...reqKws,
              ...(tile.data.localForbiddenKeywords ?? []),
            ]) {
              expect(
                CONTRACTION_RE.test(kw),
                `Keyword "${kw}" on ${qId} must use uncontracted canonical form`,
              ).toBe(false);
            }

            for (const [label, fieldText] of [
              ['Hint', tile.data.hint],
              ['Placeholder', tile.data.placeholder],
            ] as const) {
              if (!fieldText) continue;
              const normField = normalizeSimpleEnglish(fieldText);
              if (tile.data.modelAnswer) {
                const normModel = normalizeSimpleEnglish(tile.data.modelAnswer);
                if (normModel.length >= 4) {
                  expect(
                    normField.includes(normModel),
                    `${label} on ${qId} leaks literal modelAnswer "${tile.data.modelAnswer}"`,
                  ).toBe(false);
                }
              }
              for (const spec of reqKws) {
                for (const alt of spec.split('|')) {
                  const normAlt = normalizeSimpleEnglish(alt);
                  if (normAlt.length >= 4) {
                    expect(
                      normField.includes(normAlt),
                      `${label} on ${qId} leaks required keyword "${alt}"`,
                    ).toBe(false);
                  }
                }
              }
            }

            const evalRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-english',
              answer: rubric.modelAnswer,
              localExactMode: 'english',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              localForbiddenKeywords: tile.data.localForbiddenKeywords,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              evalRes.status,
              `modelAnswer failed local english check for ${qId}: ${evalRes.feedback}`,
            ).toBe('correct');

            for (const formula of rubric.acceptedFormulas ?? []) {
              const acceptedRes = evaluateShortAnswerLocally({
                courseId: 'prep3-term1-english',
                answer: formula,
                localExactMode: 'english',
                localKeywords: tile.data.localKeywords,
                localRequiredKeywords: tile.data.localRequiredKeywords,
                localForbiddenKeywords: tile.data.localForbiddenKeywords,
                modelAnswer: tile.data.modelAnswer,
              });
              expect(
                acceptedRes.status,
                `acceptedFormula "${formula}" failed local english check for ${qId}: ${acceptedRes.feedback}`,
              ).toBe('correct');
            }
          }

          if (tile.data.localExactMode === 'essayStructure') {
            essayRubricIds.push(qId!);
            expect(rubric.gradingPolicy).toBe('essay');
            expect(tile.data.minWordCount).toBe(85);
            expect(tile.data.reflectionKey).toBeTruthy();
            expect(
              section.tiles.some((sibling) => sibling.type === 'checklist'),
              `Essay section ${section.id} must include a paired checklist tile`,
            ).toBe(true);

            const evalRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-english',
              answer: rubric.modelAnswer,
              localExactMode: 'essayStructure',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              localForbiddenKeywords: tile.data.localForbiddenKeywords,
              minWordCount: tile.data.minWordCount,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              evalRes.status,
              `Essay modelAnswer failed local essayStructure check for ${qId}: ${evalRes.feedback}`,
            ).toBe('correct');
          }
        }
      }
    }

    expect(new Set(Object.keys(ALL_ENGLISH_U2_RUBRICS))).toEqual(referencedRubricIds);
    expect(essayRubricIds).toEqual(['en-q-u2-l6-essay-comm']);

    // Tight rubric checks on Omar's act of communication (en-q-u2-l3-read-5)
    const l3Q5 = ALL_ENGLISH_U2_RUBRICS['en-q-u2-l3-read-5'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'He spoke honestly and said he missed how they used to talk together.',
        localExactMode: 'english',
        localRequiredKeywords: l3Q5.requiredConcepts,
      }).status,
    ).toBe('correct');
    const l3Q5NegTalk = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: "He didn't talk at all",
      localExactMode: 'english',
      localRequiredKeywords: l3Q5.requiredConcepts,
    });
    expect(l3Q5NegTalk.status).not.toBe('correct');
    expect(l3Q5NegTalk.score).toBeLessThan(1);
    const l3Q5NegHonest = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: 'He was not honest',
      localExactMode: 'english',
      localRequiredKeywords: l3Q5.requiredConcepts,
    });
    expect(l3Q5NegHonest.status).not.toBe('correct');
    expect(l3Q5NegHonest.score).toBeLessThan(1);

    // Contraction expansion & negative Third Conditional grammar checks
    const ex7_1 = ALL_ENGLISH_U2_RUBRICS['en-q-u2-l2-ex7-1'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: "I wouldn't have gotten wet.",
        localExactMode: 'english',
        localRequiredKeywords: ex7_1.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'I would not get wet.',
        localExactMode: 'english',
        localRequiredKeywords: ex7_1.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    const ex7_4 = ALL_ENGLISH_U2_RUBRICS['en-q-u2-l2-ex7-4'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: "We wouldn\u2019t have gone out.",
        localExactMode: 'english',
        localRequiredKeywords: ex7_4.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'We would not went out.',
        localExactMode: 'english',
        localRequiredKeywords: ex7_4.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    const cornerB2 = ALL_ENGLISH_U2_RUBRICS['en-q-u2-l6-lang-2'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: "If she'd known about the test, she would've studied harder.",
        localExactMode: 'english',
        localRequiredKeywords: cornerB2.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'If she knew about the test, she would study harder.',
        localExactMode: 'english',
        localRequiredKeywords: cornerB2.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    // Negative essayStructure checks (< 85 words and >= 85 off-topic words)
    const commEssay = ALL_ENGLISH_U2_RUBRICS['en-q-u2-l6-essay-comm'];
    const shortRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: 'Good communication helps families stay close and resolve problems calmly.',
      localExactMode: 'essayStructure',
      localRequiredKeywords: commEssay.requiredConcepts,
      minWordCount: 85,
    });
    expect(shortRes.status).not.toBe('correct');
    expect(shortRes.score).toBeLessThan(1);

    const offTopicLong = Array(95).fill('banana').join(' ');
    const offTopicRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: offTopicLong,
      localExactMode: 'essayStructure',
      localRequiredKeywords: commEssay.requiredConcepts,
      minWordCount: 85,
    });
    expect(offTopicRes.status).toBe('incorrect');
    expect(offTopicRes.score).toBe(0);

    const u2Read2 = ALL_ENGLISH_U2_RUBRICS['en-q-u2-l1-read-2'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Misunderstandings can cause conflict.',
        localExactMode: 'english',
        localRequiredKeywords: u2Read2.requiredConcepts,
        localForbiddenKeywords: u2Read2.forbiddenConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Misunderstandings do not cause conflict; calm discussion does.',
        localExactMode: 'english',
        localRequiredKeywords: u2Read2.requiredConcepts,
        localForbiddenKeywords: u2Read2.forbiddenConcepts,
      }).status,
    ).toBe('incorrect');
  });
});

describe('English Prep 3 Term 1 — Unit 3 (Artificial Intelligence) + Review 1', () => {
  const u3Lessons: LessonPack[] = UNIT3_ENGLISH_PACK.lessons;
  const combinedCoursePack: CoursePack = {
    id: 'prep3-term1-english',
    courseId: 'prep3-term1-english',
    title: 'English — Preparatory Year 3 (Term 1)',
    grade: 'الصف الثالث الإعدادي',
    term: 'الفصل الدراسي الأول',
    units: [UNIT1_ENGLISH_PACK, UNIT2_ENGLISH_PACK, UNIT3_ENGLISH_PACK],
    mediaAssets: [],
  };

  it('defines 7 lessons (u3-l1..l6 + rev1-l1, order 13..19) with internal bidirectional chain, verified media, prose workedExamples, and passes validateCoursePack', () => {
    const expectedIds = [
      'en-p3t1-u3-l1',
      'en-p3t1-u3-l2',
      'en-p3t1-u3-l3',
      'en-p3t1-u3-l4',
      'en-p3t1-u3-l5',
      'en-p3t1-u3-l6',
      'en-p3t1-rev1-l1',
    ];
    expect(UNIT3_ENGLISH_PACK.id).toBe('en-p3t1-u3');
    expect(UNIT3_ENGLISH_PACK.number).toBe(3);
    expect(UNIT3_ENGLISH_PACK.title).toContain('Artificial Intelligence');
    expect(UNIT3_ENGLISH_PACK.mediaAssets ?? []).toHaveLength(10);
    expect(u3Lessons.map((l) => l.id)).toEqual(expectedIds);
    expect(u3Lessons.map((l) => l.order)).toEqual([13, 14, 15, 16, 17, 18, 19]);

    for (let i = 0; i < u3Lessons.length; i += 1) {
      const lesson = u3Lessons[i];
      expect(lesson.courseId).toBe('prep3-term1-english');
      expect(lesson.unitId).toBe('en-p3t1-u3');
      expect(lesson.coverImage).toBe('english/u3/cover-u3.jpg');
      expect(lesson.mediaAssets ?? []).toContain('english/u3/cover-u3.jpg');
      expect(lesson.prevLessonId).toBe(i === 0 ? undefined : expectedIds[i - 1]);
      expect(lesson.nextLessonId).toBe(
        i === u3Lessons.length - 1 ? undefined : expectedIds[i + 1],
      );

      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'workedExample') {
            expect((tile as { trackProgress?: unknown }).trackProgress).toBeUndefined();
            expect(tile.data.formulaMode).toBe('prose');
            expect(tile.data.dir).toBe('auto');
          }
          if (tile.type === 'dataTable') {
            for (const row of tile.data.rows) {
              expect(
                row.length,
                `dataTable ${tile.id} row length must equal headers length`,
              ).toBe(tile.data.headers.length);
            }
          }
        }
      }
    }

    expect(validateCoursePack(combinedCoursePack)).toEqual([]);
  });

  it('enforces safe <= 64 char ASCII IDs and global uniqueness across Units 1, 2, & 3', () => {
    const allUnits = [UNIT1_ENGLISH_PACK, UNIT2_ENGLISH_PACK, UNIT3_ENGLISH_PACK];
    const seenLesson = new Set<string>();
    const seenSection = new Set<string>();
    const seenTile = new Set<string>();
    const seenFlashcard = new Set<string>();
    const seenExam = new Set<string>();
    const seenReflectionKeys = new Set<string>();
    const seenRubricKeys = new Set<string>();

    for (const unit of allUnits) {
      expect(isSafeCurriculumId(unit.id)).toBe(true);
      for (const lesson of unit.lessons) {
        expect(isSafeCurriculumId(lesson.id)).toBe(true);
        expect(lesson.id.length).toBeLessThanOrEqual(64);
        expect(seenLesson.has(lesson.id), `Duplicate lesson id ${lesson.id}`).toBe(false);
        seenLesson.add(lesson.id);

        for (const section of lesson.sections) {
          expect(isSafeCurriculumId(section.id)).toBe(true);
          expect(section.id.length).toBeLessThanOrEqual(64);
          expect(seenSection.has(section.id), `Duplicate section id ${section.id}`).toBe(false);
          seenSection.add(section.id);

          for (const tile of section.tiles) {
            expect(isSafeBlockId(tile.id)).toBe(true);
            expect(tile.id.length).toBeLessThanOrEqual(64);
            expect(seenTile.has(tile.id), `Duplicate tile id ${tile.id}`).toBe(false);
            seenTile.add(tile.id);

            if (tile.type === 'shortAnswer') {
              if (tile.data.questionId) {
                expect(isSafeBlockId(tile.data.questionId)).toBe(true);
                expect(tile.data.questionId.length).toBeLessThanOrEqual(64);
              }
              if (tile.data.reflectionKey) {
                expect(isSafeBlockId(tile.data.reflectionKey)).toBe(true);
                expect(tile.data.reflectionKey.length).toBeLessThanOrEqual(64);
                expect(
                  seenReflectionKeys.has(tile.data.reflectionKey),
                  `Duplicate reflectionKey ${tile.data.reflectionKey}`,
                ).toBe(false);
                seenReflectionKeys.add(tile.data.reflectionKey);
              }
            }
          }
        }
      }
    }

    for (const fc of [
      ...ALL_ENGLISH_U1_FLASHCARDS,
      ...ALL_ENGLISH_U2_FLASHCARDS,
      ...ALL_ENGLISH_U3_FLASHCARDS,
    ]) {
      expect(isSafeBlockId(fc.id)).toBe(true);
      expect(fc.id.length).toBeLessThanOrEqual(64);
      expect(seenFlashcard.has(fc.id), `Duplicate flashcard id ${fc.id}`).toBe(false);
      seenFlashcard.add(fc.id);
    }

    for (const q of [
      ...UNIT1_ENGLISH_EXAM_BANK,
      ...UNIT2_ENGLISH_EXAM_BANK,
      ...UNIT3_ENGLISH_EXAM_BANK,
    ]) {
      expect(isSafeBlockId(q.id)).toBe(true);
      expect(q.id.length).toBeLessThanOrEqual(64);
      expect(seenExam.has(q.id), `Duplicate exam id ${q.id}`).toBe(false);
      seenExam.add(q.id);
    }

    for (const map of [ALL_ENGLISH_U1_RUBRICS, ALL_ENGLISH_U2_RUBRICS, ALL_ENGLISH_U3_RUBRICS]) {
      for (const [key, rubric] of Object.entries(map)) {
        expect(rubric.questionId).toBe(key);
        expect(isSafeBlockId(key)).toBe(true);
        expect(key.length).toBeLessThanOrEqual(64);
        expect(seenRubricKeys.has(key), `Duplicate rubric key ${key}`).toBe(false);
        seenRubricKeys.add(key);
      }
    }
  });

  it('preserves authentic Ministry texts, Future Simple Passive fading, Story Ch. 3, Learner A/B role-play, Email to Sandy, visually audited Assessment Corner, and Review 1', () => {
    const [l1, l2, l3, l4, l5, l6, rev1] = u3Lessons;

    // L1: Artificial Intelligence vs Robots
    const l1Json = JSON.stringify(l1);
    for (const kw of [
      'Artificial Intelligence',
      'robot',
      'tasks',
      'advanced',
      'behavior',
      'limits',
      'emotions',
      'humans',
      'vacuum cleaner',
      'surgery',
    ]) {
      expect(l1Json, `U3 L1 missing "${kw}"`).toContain(kw);
    }

    // L2: Adham & Lina + Future of Technology + Future Simple Passive fading
    const l2Json = JSON.stringify(l2);
    for (const kw of [
      'Adham',
      'Lina',
      'innovation',
      'algorithm',
      'compose',
      'poems',
      'creative',
      'virtual',
      'The future of technology',
      'reduces human errors',
      'Future Simple Passive',
      'will be finished',
      'will be',
    ]) {
      expect(l2Json, `U3 L2 missing "${kw}"`).toContain(kw);
    }
    const l2GrammarSec = l2.sections.find((s) => s.title.includes('Future Simple Passive'));
    expect(l2GrammarSec).toBeDefined();
    const ruleIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'richText');
    const tableIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'dataTable');
    const workedIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'workedExample');
    const orderIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'orderFlowBuilder');
    const sortIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'sortingBuckets');
    const bugIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'spotBug');
    const mcqIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'mcqQuestion');
    const shortIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(ruleIdx).toBeGreaterThanOrEqual(0);
    expect(tableIdx).toBeGreaterThan(ruleIdx);
    expect(workedIdx).toBeGreaterThan(tableIdx);
    expect(orderIdx).toBeGreaterThan(workedIdx);
    expect(sortIdx).toBeGreaterThan(workedIdx);
    expect(bugIdx).toBeGreaterThan(workedIdx);
    expect(mcqIdx).toBeGreaterThan(bugIdx);
    expect(shortIdx).toBeGreaterThan(bugIdx);

    // L3: A Robot Teacher (Sara & Nader)
    const l3Json = JSON.stringify(l3);
    for (const kw of [
      'A Robot Teacher',
      'Sara',
      'Nader',
      'surprising',
      'shiny',
      'confused',
      'customized',
      'instantly',
      'feedback',
      'notice',
      'connection',
    ]) {
      expect(l3Json, `U3 L3 missing "${kw}"`).toContain(kw);
    }

    // L4: Story Ch. 3 — Facing Problems with Determination
    const l4Json = JSON.stringify(l4);
    for (const kw of [
      'Chapter Three',
      'Facing Problems with Determination',
      'Zeina',
      'Amal',
      'initiative',
      'donations',
      'honest',
      'quit',
      'disappointed',
      'climate',
      'watering system',
    ]) {
      expect(l4Json, `U3 L4 missing "${kw}"`).toContain(kw);
    }

    // L5: Let's Talk — Eman & Ali, Fluency vs Accuracy, Learner A / Learner B
    const l5Json = JSON.stringify(l5);
    for (const kw of [
      'Eman',
      'Ali',
      'open',
      'Fluency',
      'Accuracy',
      'AI and the Future',
      'Learner A',
      'Learner B',
    ]) {
      expect(l5Json, `U3 L5 missing "${kw}"`).toContain(kw);
    }
    expect(l5Json).not.toContain('Student A');
    expect(l5Json).not.toContain('Student B');

    // L6: Smart Robots — Email to Sandy + Visually Audited Assessment Corner (en_p54.png) + reflectionRecall
    const l6Json = JSON.stringify(l6);
    for (const kw of [
      'Smart Robots',
      'Sandy',
      'Nader',
      'The Future use of AI',
      'Assessment Corner',
      'limits',
      'emotions',
      'compose',
      'Driverless cars',
      'London',
      'improved',
      'AI benefits',
    ]) {
      expect(l6Json, `U3 L6 missing "${kw}"`).toContain(kw);
    }
    const closingRecall = l6.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'reflectionRecall');
    expect(closingRecall?.type).toBe('reflectionRecall');
    if (closingRecall?.type === 'reflectionRecall') {
      expect(closingRecall.data.reflectionKey).toBe('en-ref-u3-ai-opener');
    }

    // Review 1: Sarah/Ahmed, Egypt — Where the Past Meets the Future, AI in Education, dis- prefix, Story Ch. 1–3
    const revJson = JSON.stringify(rev1);
    for (const kw of [
      'Review 1',
      'Sarah',
      'Ahmed',
      'national science fair',
      'Egypt – Where the Past Meets the Future',
      'New Administrative Capital',
      'solar power',
      'overpopulation',
      'dis-',
      'disappointed',
      'new library',
      'watering',
    ]) {
      expect(revJson, `Review 1 missing "${kw}"`).toContain(kw);
    }
  });

  it('enforces strict BiDi directions across Unit 3 + Review 1 tiles and exam items', () => {
    const ltrCheckedTypes = new Set([
      'dataTable',
      'sortingBuckets',
      'matchingPairs',
      'orderFlowBuilder',
      'spotBug',
      'mcqQuestion',
      'shortAnswer',
    ]);
    const startsWithArabicRe = /^\s*[\u0600-\u06FF]/;

    let ltrTileCount = 0;
    for (const lesson of u3Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'accordion' || tile.type === 'flashcards') {
            expect(tile.data.dir, `Mixed tile ${tile.id} (${tile.type}) must specify dir: 'auto'`).toBe('auto');
            continue;
          }
          if (tile.type === 'shortAnswer' && startsWithArabicRe.test(tile.data.prompt)) {
            expect(
              tile.data.dir,
              `Arabic-opening shortAnswer ${tile.id} must NOT use dir: 'ltr'`,
            ).not.toBe('ltr');
            continue;
          }
          if (ltrCheckedTypes.has(tile.type)) {
            const dir = (tile.data as { dir?: string }).dir;
            expect(dir, `Tile ${tile.id} (${tile.type}) must specify dir: 'ltr'`).toBe('ltr');
            ltrTileCount += 1;
          }
        }
      }
    }
    expect(ltrTileCount).toBeGreaterThanOrEqual(55);

    for (const q of UNIT3_ENGLISH_EXAM_BANK) {
      expect(q.dir, `Exam question ${q.id} must specify dir: 'ltr'`).toBe('ltr');
    }
  });

  it('includes >= 25 flashcards covering all official Unit 3 Glossary definitions verbatim', () => {
    expect(ALL_ENGLISH_U3_FLASHCARDS.length).toBeGreaterThanOrEqual(25);
    const byTerm = new Map(
      ALL_ENGLISH_U3_FLASHCARDS.map((fc) => [fc.termEn.toLowerCase(), fc]),
    );

    const requiredGlossaryTerms: Array<[string, string]> = [
      ['ai (artificial intelligence)', 'brain” inside a machine'],
      ['robot', 'machine that can move and perform tasks'],
      ['tasks', 'jobs or actions that need to be done'],
      ['advanced', 'very modern, developed, or complex'],
      ['behavior', 'way someone or something acts or responds'],
      ['limits', 'point where something stops or cannot go further'],
      ['emotions', 'internal feelings like happiness, sadness, anger, or fear'],
      ['humans', 'people; men, women, and children'],
      ['innovation', 'process of invention and improvement'],
      ['compose', 'create or produce, such as music or poetry'],
      ['creativity', 'producing or using unusual and original ideas'],
      ['shiny', 'reflecting light; bright'],
      ['confused', 'feeling unsure or puzzled'],
      ['customize', 'change something to make it the way you want'],
      ['instantly', 'without any delay'],
      ['notice', 'see or become aware of something'],
      ['connection', 'strong link or bond between people, things, or ideas'],
      ['initiative', 'taking action without waiting for others'],
      ['donations', 'money or gifts given to help a project'],
      ['honestly', 'always telling the truth'],
      ['quit', 'stop doing something because it\'s too hard'],
      ['disappointed', 'feeling sad when something doesn\'t work out'],
      ['climate', 'usual weather in a place'],
      ['determination', 'strong decision to achieve something'],
      ['modern', 'something new and advanced'],
      ['smart', 'using technology wisely or being advanced'],
    ];

    for (const [term, defSnippet] of requiredGlossaryTerms) {
      const card = byTerm.get(term);
      expect(card, `Missing flashcard for Unit 3 Glossary term "${term}"`).toBeDefined();
      expect(card!.definition.toLowerCase()).toContain(defSnippet);
    }
  });

  it('has exactly 30 unique exam items (24 balanced non-cyclic MCQs 6a/6b/6c/6d + 3 matching + 3 sorting) covering all 7 Unit 3 + Review 1 lessons', () => {
    expect(UNIT3_ENGLISH_EXAM_BANK).toHaveLength(30);
    const mcqs = UNIT3_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'mcq');
    const matching = UNIT3_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'matching');
    const sorting = UNIT3_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'sorting');

    expect(mcqs).toHaveLength(24);
    expect(matching).toHaveLength(3);
    expect(sorting).toHaveLength(3);

    const correctSeq: string[] = [];
    const correctDistribution: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
    const validSectionsByLesson = new Map<string, Set<string>>();
    for (const lesson of u3Lessons) {
      validSectionsByLesson.set(lesson.id, new Set(lesson.sections.map((s) => s.id)));
    }

    const coveredLessons = new Set<string>();
    for (const q of UNIT3_ENGLISH_EXAM_BANK) {
      coveredLessons.add(q.lessonId);
      const secSet = validSectionsByLesson.get(q.lessonId);
      expect(secSet, `Unknown lessonId ${q.lessonId} on ${q.id}`).toBeDefined();
      expect(secSet!.has(q.sectionId), `Unknown sectionId ${q.sectionId} on ${q.id}`).toBe(true);
      expect(q.sourceTag?.trim().length).toBeGreaterThan(3);
      expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);

      if (q.kind === 'mcq') {
        expect(q.options).toHaveLength(4);
        const correct = q.options.filter((o) => o.isCorrect);
        expect(correct).toHaveLength(1);
        correctSeq.push(correct[0].id);
        correctDistribution[correct[0].id] = (correctDistribution[correct[0].id] ?? 0) + 1;
        for (const opt of q.options) {
          expect(opt.feedback.trim().length).toBeGreaterThanOrEqual(25);
        }
      } else if (q.kind === 'matching') {
        expect(q.pairs.length).toBeGreaterThanOrEqual(3);
      } else if (q.kind === 'sorting') {
        expect(q.buckets.length).toBeGreaterThanOrEqual(2);
        expect(q.items.length).toBeGreaterThanOrEqual(4);
        const bucketIds = new Set(q.buckets.map((b) => b.id));
        for (const item of q.items) {
          expect(bucketIds.has(item.bucketId)).toBe(true);
        }
      }
    }

    expect(correctDistribution).toEqual({ a: 6, b: 6, c: 6, d: 6 });
    expect(correctSeq.join('')).not.toBe('abcd'.repeat(6));
    expect(correctSeq.join('')).not.toContain('abcdabcd');
    expect(coveredLessons).toEqual(new Set(u3Lessons.map((l) => l.id)));
  });

  it('maintains strict parity between Unit 3 + Review 1 graded shortAnswer tiles and ALL_ENGLISH_U3_RUBRICS, uncontracted keywords, non-leaking hints, and Future Passive / Email grading', () => {
    const referencedRubricIds = new Set<string>();
    const essayRubricIds: string[] = [];

    for (const lesson of u3Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'shortAnswer' || tile.data.ungraded) continue;

          const qId = tile.data.questionId;
          expect(qId, `Graded shortAnswer ${tile.id} must define questionId`).toBeTruthy();
          const rubric = ALL_ENGLISH_U3_RUBRICS[qId!];
          expect(rubric, `Missing rubric for ${qId}`).toBeDefined();
          expect(rubric.courseId).toBe('prep3-term1-english');
          expect(rubric.lessonId).toBe(lesson.id);
          expect(rubric.sectionId).toBe(section.id);
          expect(rubric.modelAnswer.trim().length).toBeGreaterThan(0);
          expect(rubric.requiredConcepts.length).toBeGreaterThanOrEqual(1);
          referencedRubricIds.add(qId!);
          expect(['english', 'essayStructure']).toContain(tile.data.localExactMode);
          expect(tile.data.localRequiredKeywords).toEqual(rubric.requiredConcepts);
          expect(tile.data.localForbiddenKeywords).toEqual(rubric.forbiddenConcepts);
          expect(tile.data.modelAnswer).toBe(rubric.modelAnswer);

          if (tile.data.localExactMode === 'english') {
            expect(rubric.gradingPolicy).toBe('englishGrammar');
            const reqKws = tile.data.localRequiredKeywords ?? [];
            expect(reqKws.length).toBeGreaterThan(0);

            for (const kw of [
              ...(tile.data.localKeywords ?? []),
              ...reqKws,
              ...(tile.data.localForbiddenKeywords ?? []),
            ]) {
              expect(
                CONTRACTION_RE.test(kw),
                `Keyword "${kw}" on ${qId} must use uncontracted canonical form`,
              ).toBe(false);
            }

            for (const [label, fieldText] of [
              ['Hint', tile.data.hint],
              ['Placeholder', tile.data.placeholder],
            ] as const) {
              if (!fieldText) continue;
              const normField = normalizeSimpleEnglish(fieldText);
              if (tile.data.modelAnswer) {
                const normModel = normalizeSimpleEnglish(tile.data.modelAnswer);
                if (normModel.length >= 4) {
                  expect(
                    normField.includes(normModel),
                    `${label} on ${qId} leaks literal modelAnswer "${tile.data.modelAnswer}"`,
                  ).toBe(false);
                }
              }
              for (const spec of reqKws) {
                for (const alt of spec.split('|')) {
                  const normAlt = normalizeSimpleEnglish(alt);
                  if (normAlt.length >= 4) {
                    expect(
                      normField.includes(normAlt),
                      `${label} on ${qId} leaks required keyword "${alt}"`,
                    ).toBe(false);
                  }
                }
              }
            }

            const evalRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-english',
              answer: rubric.modelAnswer,
              localExactMode: 'english',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              localForbiddenKeywords: tile.data.localForbiddenKeywords,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              evalRes.status,
              `modelAnswer failed local english check for ${qId}: ${evalRes.feedback}`,
            ).toBe('correct');

            for (const formula of rubric.acceptedFormulas ?? []) {
              const acceptedRes = evaluateShortAnswerLocally({
                courseId: 'prep3-term1-english',
                answer: formula,
                localExactMode: 'english',
                localKeywords: tile.data.localKeywords,
                localRequiredKeywords: tile.data.localRequiredKeywords,
                localForbiddenKeywords: tile.data.localForbiddenKeywords,
                modelAnswer: tile.data.modelAnswer,
              });
              expect(
                acceptedRes.status,
                `acceptedFormula "${formula}" failed local english check for ${qId}: ${acceptedRes.feedback}`,
              ).toBe('correct');
            }
          }

          if (tile.data.localExactMode === 'essayStructure') {
            essayRubricIds.push(qId!);
            expect(rubric.gradingPolicy).toBe('essay');
            expect(tile.data.minWordCount).toBe(85);
            expect(tile.data.reflectionKey).toBeTruthy();
            expect(
              section.tiles.some((sibling) => sibling.type === 'checklist'),
              `Essay section ${section.id} must include a paired checklist tile`,
            ).toBe(true);

            const evalRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-english',
              answer: rubric.modelAnswer,
              localExactMode: 'essayStructure',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              localForbiddenKeywords: tile.data.localForbiddenKeywords,
              minWordCount: tile.data.minWordCount,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              evalRes.status,
              `Essay modelAnswer failed local essayStructure check for ${qId}: ${evalRes.feedback}`,
            ).toBe('correct');
          }
        }
      }
    }

    expect(new Set(Object.keys(ALL_ENGLISH_U3_RUBRICS))).toEqual(referencedRubricIds);
    expect(essayRubricIds).toEqual(
      expect.arrayContaining(['en-q-u3-l6-email-sandy', 'en-q-u3-l6-para-ai']),
    );

    // Future Simple Passive grammar checks (U3 L6 Assessment Corner B + Review 1 Ex 3)
    const acB1 = ALL_ENGLISH_U3_RUBRICS['en-q-u3-l6-lang-1'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'be used',
        localExactMode: 'english',
        localRequiredKeywords: acB1.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'use',
        localExactMode: 'english',
        localRequiredKeywords: acB1.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    const rev3_2 = ALL_ENGLISH_U3_RUBRICS['en-q-rev1-ex3-2'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'The new library will be built next year.',
        localExactMode: 'english',
        localRequiredKeywords: rev3_2.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'The new library will build next year.',
        localExactMode: 'english',
        localRequiredKeywords: rev3_2.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    const rev3_3 = ALL_ENGLISH_U3_RUBRICS['en-q-rev1-ex3-3'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'been written',
        localExactMode: 'english',
        localRequiredKeywords: rev3_3.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'written',
        localExactMode: 'english',
        localRequiredKeywords: rev3_3.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    // Negative Email essayStructure checks (< 85 words and >= 85 off-topic words)
    const sandyEmail = ALL_ENGLISH_U3_RUBRICS['en-q-u3-l6-email-sandy'];
    const shortEmailRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: 'Hi Sandy, AI will help doctors and students in the future. Write back soon!',
      localExactMode: 'essayStructure',
      localRequiredKeywords: sandyEmail.requiredConcepts,
      minWordCount: 85,
    });
    expect(shortEmailRes.status).not.toBe('correct');
    expect(shortEmailRes.score).toBeLessThan(1);

    const offTopicLong = Array(95).fill('banana').join(' ');
    const offTopicRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: offTopicLong,
      localExactMode: 'essayStructure',
      localRequiredKeywords: sandyEmail.requiredConcepts,
      minWordCount: 85,
    });
    expect(offTopicRes.status).toBe('incorrect');
    expect(offTopicRes.score).toBe(0);

    // Fix Round 1: Prevent 85+-word off-topic filler containing only "sandy", "ai", "will be" from passing
    const sparseFillerEmail = `sandy ai will be ${Array(90).fill('banana').join(' ')}`;
    const sparseFillerRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: sparseFillerEmail,
      localExactMode: 'essayStructure',
      localKeywords: [
        'humans|creativity|safe|safely|control|controlled',
        'future|faster|easier|help|helpful|assist|assisted',
      ],
      localRequiredKeywords: sandyEmail.requiredConcepts,
      minWordCount: 85,
    });
    expect(sparseFillerRes.status).not.toBe('correct');
    expect(sparseFillerRes.score).toBeLessThan(1);

    // Fix Round 1: Positive valid student email check (94 words, inside 90–110 range)
    const validStudentEmail =
      'Dear Sandy, I am writing to share my ideas about AI in the future. Many tasks will be completed faster by smart robots, and hospitals will be helped with new medicines during delicate surgeries. Schools will be improved when lessons match each learner and feedback is given right away. Driverless cars will be used safely on clean streets, and personal data will be protected by special programs. I believe humans will always guide this technology with creativity and care. What do you think about these future changes? Write back soon! Your friend, Mona';
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: validStudentEmail,
        localExactMode: 'essayStructure',
        localRequiredKeywords: sandyEmail.requiredConcepts,
        minWordCount: 85,
      }).status,
    ).toBe('correct');

    // Fix Round 1: Reject "humans feel emotions" and accept any 2 of 3 limits on en-q-u3-l1-read-2
    const u3l1q2 = ALL_ENGLISH_U3_RUBRICS['en-q-u3-l1-read-2'];
    const badLimitRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: 'humans feel emotions',
      localExactMode: 'english',
      localRequiredKeywords: u3l1q2.requiredConcepts,
    });
    expect(badLimitRes.status).not.toBe('correct');
    expect(badLimitRes.score).toBeLessThan(1);

    const singleLimitRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: 'They are very expensive.',
      localExactMode: 'english',
      localRequiredKeywords: u3l1q2.requiredConcepts,
    });
    expect(singleLimitRes.status).not.toBe('correct');

    const deniedSecondLimitRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: 'They do not need human help and have no emotions.',
      localExactMode: 'english',
      localRequiredKeywords: u3l1q2.requiredConcepts,
    });
    expect(deniedSecondLimitRes.status).toBe('partial');
    expect(deniedSecondLimitRes.score).toBe(0.5);

    for (const twoLimits of [
      "They can't understand feelings and they are very expensive.",
      'They need humans to program them, and they can be very expensive.',
      'They cannot understand emotions and they need human help.',
      'They need human help and have no emotions.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: twoLimits,
          localExactMode: 'english',
          localRequiredKeywords: u3l1q2.requiredConcepts,
        }).status,
      ).toBe('correct');
    }

    const u3l1q1 = ALL_ENGLISH_U3_RUBRICS['en-q-u3-l1-read-1'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'A robot is a machine, but AI learns.',
        localExactMode: 'english',
        localRequiredKeywords: u3l1q1.requiredConcepts,
      }).status,
    ).toBe('correct');

    const u3Ex6_3 = ALL_ENGLISH_U3_RUBRICS['en-q-u3-l2-ex6-3'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'We will be use driverless cars.',
        localExactMode: 'english',
        localRequiredKeywords: u3Ex6_3.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    const u3B2 = ALL_ENGLISH_U3_RUBRICS['en-q-u3-l6-lang-2'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Nader will be travel to London next week.',
        localExactMode: 'english',
        localRequiredKeywords: u3B2.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    const u3Ex7_4 = ALL_ENGLISH_U3_RUBRICS['en-q-u3-l2-ex7-4'];
    for (const timeAns of [
      'Lunch will be served at 1 pm.',
      'Lunch will be served at 1pm.',
      "Lunch will be served at one o'clock.",
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: timeAns,
          localExactMode: 'english',
          localRequiredKeywords: u3Ex7_4.requiredConcepts,
        }).status,
      ).toBe('correct');
    }

    const u3L4Q1 = ALL_ENGLISH_U3_RUBRICS['en-q-u3-l4-read-1'];
    for (const donAns of [
      'She asked for donations.',
      'She asked people for donations and spoke honestly.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: donAns,
          localExactMode: 'english',
          localRequiredKeywords: u3L4Q1.requiredConcepts,
        }).status,
      ).toBe('correct');
    }

    // Fix Round 1: Verify zero verbatim pre-attempt answer leakage in L2 & L6
    const l2Grammar = u3Lessons[1].sections.find((s) => s.id === 'en-p3t1-u3-l2-s3')!;
    const mcqCheckIdx = l2Grammar.tiles.findIndex((t) => t.id === 'en-t-u3-l2-s3-mcq-check');
    const ex8KeyIdx = l2Grammar.tiles.findIndex((t) => t.id === 'en-t-u3-l2-s3-ex8-key');
    expect(mcqCheckIdx).toBeGreaterThanOrEqual(0);
    expect(ex8KeyIdx).toBeGreaterThan(mcqCheckIdx);

    const l6Write = u3Lessons[5].sections.find((s) => s.id === 'en-p3t1-u3-l6-s2')!;
    const workedTile = l6Write.tiles.find((t) => t.id === 'en-t-u3-l6-s2-worked');
    expect(workedTile?.type).toBe('workedExample');
    const workedJson = JSON.stringify(workedTile).toLowerCase();
    for (const leaked of ['will be driven', 'will be discovered', 'will be protected', 'will be created']) {
      expect(workedJson).not.toContain(leaked);
    }
    const m4Idx = l6Write.tiles.findIndex((t) => t.id === 'en-t-u3-l6-s2-m4');
    const naderKeyIdx = l6Write.tiles.findIndex((t) => t.id === 'en-t-u3-l6-s2-nader-key');
    expect(m4Idx).toBeGreaterThanOrEqual(0);
    expect(naderKeyIdx).toBeGreaterThan(m4Idx);

    // Fix Round 1: Verify balanced inline MCQ key distribution and no unbroken run >= 3
    const inlineSeq: string[] = [];
    const inlineDist: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
    for (const lesson of u3Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'mcqQuestion') continue;
          const correct = tile.data.options.filter((o) => o.isCorrect);
          expect(correct).toHaveLength(1);
          inlineSeq.push(correct[0].id);
          inlineDist[correct[0].id] = (inlineDist[correct[0].id] ?? 0) + 1;
        }
      }
    }
    expect(inlineSeq).toHaveLength(28);
    for (const letter of ['a', 'b', 'c', 'd']) {
      expect(inlineDist[letter]).toBeLessThanOrEqual(8);
    }
    expect(inlineSeq.join('')).not.toMatch(/([abcd])\1\1/);
  });
});

describe('English Prep 3 Term 1 — Unit 4 (Screen Time)', () => {
  const u4Lessons: LessonPack[] = UNIT4_ENGLISH_PACK.lessons;
  const combinedCoursePack: CoursePack = {
    id: 'prep3-term1-english',
    courseId: 'prep3-term1-english',
    title: 'English — Preparatory Year 3 (Term 1)',
    grade: 'الصف الثالث الإعدادي',
    term: 'الفصل الدراسي الأول',
    units: [
      UNIT1_ENGLISH_PACK,
      UNIT2_ENGLISH_PACK,
      UNIT3_ENGLISH_PACK,
      UNIT4_ENGLISH_PACK,
    ],
    mediaAssets: [],
  };

  it('defines 6 lessons (en-p3t1-u4-l1..l6, order 20..25) with internal bidirectional chain, verified media, prose workedExamples, and passes validateCoursePack', () => {
    const expectedIds = [
      'en-p3t1-u4-l1',
      'en-p3t1-u4-l2',
      'en-p3t1-u4-l3',
      'en-p3t1-u4-l4',
      'en-p3t1-u4-l5',
      'en-p3t1-u4-l6',
    ];
    expect(UNIT4_ENGLISH_PACK.id).toBe('en-p3t1-u4');
    expect(UNIT4_ENGLISH_PACK.number).toBe(4);
    expect(UNIT4_ENGLISH_PACK.title).toContain('Screen Time');
    expect(UNIT4_ENGLISH_PACK.mediaAssets ?? []).toHaveLength(6);
    expect(u4Lessons.map((l) => l.id)).toEqual(expectedIds);
    expect(u4Lessons.map((l) => l.order)).toEqual([20, 21, 22, 23, 24, 25]);

    for (let i = 0; i < u4Lessons.length; i += 1) {
      const lesson = u4Lessons[i];
      expect(lesson.courseId).toBe('prep3-term1-english');
      expect(lesson.unitId).toBe('en-p3t1-u4');
      expect(lesson.coverImage).toBe('english/u4/cover-u4.jpg');
      expect(lesson.mediaAssets ?? []).toContain('english/u4/cover-u4.jpg');
      expect(lesson.prevLessonId).toBe(i === 0 ? undefined : expectedIds[i - 1]);
      expect(lesson.nextLessonId).toBe(
        i === u4Lessons.length - 1 ? undefined : expectedIds[i + 1],
      );

      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'workedExample') {
            expect((tile as { trackProgress?: unknown }).trackProgress).toBeUndefined();
            expect(tile.data.formulaMode).toBe('prose');
            expect(tile.data.dir).toBe('auto');
          }
          if (tile.type === 'dataTable') {
            for (const row of tile.data.rows) {
              expect(
                row.length,
                `dataTable ${tile.id} row length must equal headers length`,
              ).toBe(tile.data.headers.length);
            }
          }
        }
      }
    }

    expect(validateCoursePack(combinedCoursePack)).toEqual([]);
  });

  it('enforces safe <= 64 char ASCII IDs and global uniqueness across Units 1, 2, 3, & 4', () => {
    const allUnits = [
      UNIT1_ENGLISH_PACK,
      UNIT2_ENGLISH_PACK,
      UNIT3_ENGLISH_PACK,
      UNIT4_ENGLISH_PACK,
    ];
    const seenLesson = new Set<string>();
    const seenSection = new Set<string>();
    const seenTile = new Set<string>();
    const seenFlashcard = new Set<string>();
    const seenExam = new Set<string>();
    const seenReflectionKeys = new Set<string>();
    const seenRubricKeys = new Set<string>();

    for (const unit of allUnits) {
      expect(isSafeCurriculumId(unit.id)).toBe(true);
      for (const lesson of unit.lessons) {
        expect(isSafeCurriculumId(lesson.id)).toBe(true);
        expect(lesson.id.length).toBeLessThanOrEqual(64);
        expect(seenLesson.has(lesson.id), `Duplicate lesson id ${lesson.id}`).toBe(false);
        seenLesson.add(lesson.id);

        for (const section of lesson.sections) {
          expect(isSafeCurriculumId(section.id)).toBe(true);
          expect(section.id.length).toBeLessThanOrEqual(64);
          expect(seenSection.has(section.id), `Duplicate section id ${section.id}`).toBe(false);
          seenSection.add(section.id);

          for (const tile of section.tiles) {
            expect(isSafeBlockId(tile.id)).toBe(true);
            expect(tile.id.length).toBeLessThanOrEqual(64);
            expect(seenTile.has(tile.id), `Duplicate tile id ${tile.id}`).toBe(false);
            seenTile.add(tile.id);

            if (tile.type === 'shortAnswer') {
              if (tile.data.questionId) {
                expect(isSafeBlockId(tile.data.questionId)).toBe(true);
                expect(tile.data.questionId.length).toBeLessThanOrEqual(64);
              }
              if (tile.data.reflectionKey) {
                expect(isSafeBlockId(tile.data.reflectionKey)).toBe(true);
                expect(tile.data.reflectionKey.length).toBeLessThanOrEqual(64);
                expect(
                  seenReflectionKeys.has(tile.data.reflectionKey),
                  `Duplicate reflectionKey ${tile.data.reflectionKey}`,
                ).toBe(false);
                seenReflectionKeys.add(tile.data.reflectionKey);
              }
            }
          }
        }
      }
    }

    for (const fc of [
      ...ALL_ENGLISH_U1_FLASHCARDS,
      ...ALL_ENGLISH_U2_FLASHCARDS,
      ...ALL_ENGLISH_U3_FLASHCARDS,
      ...ALL_ENGLISH_U4_FLASHCARDS,
    ]) {
      expect(isSafeBlockId(fc.id)).toBe(true);
      expect(fc.id.length).toBeLessThanOrEqual(64);
      expect(seenFlashcard.has(fc.id), `Duplicate flashcard id ${fc.id}`).toBe(false);
      seenFlashcard.add(fc.id);
    }

    for (const q of [
      ...UNIT1_ENGLISH_EXAM_BANK,
      ...UNIT2_ENGLISH_EXAM_BANK,
      ...UNIT3_ENGLISH_EXAM_BANK,
      ...UNIT4_ENGLISH_EXAM_BANK,
    ]) {
      expect(isSafeBlockId(q.id)).toBe(true);
      expect(q.id.length).toBeLessThanOrEqual(64);
      expect(seenExam.has(q.id), `Duplicate exam id ${q.id}`).toBe(false);
      seenExam.add(q.id);
    }

    for (const map of [
      ALL_ENGLISH_U1_RUBRICS,
      ALL_ENGLISH_U2_RUBRICS,
      ALL_ENGLISH_U3_RUBRICS,
      ALL_ENGLISH_U4_RUBRICS,
    ]) {
      for (const [key, rubric] of Object.entries(map)) {
        expect(rubric.questionId).toBe(key);
        expect(isSafeBlockId(key)).toBe(true);
        expect(key.length).toBeLessThanOrEqual(64);
        expect(seenRubricKeys.has(key), `Duplicate rubric key ${key}`).toBe(false);
        seenRubricKeys.add(key);
      }
    }
  });

  it('preserves authentic Ministry texts, <= 2h Screen Time, Egypt Smart Future, Modals & Contrast Connectors fading, Story Ch. 4, Role-Play Learner A/B, and Small Change Blog Post + Assessment Corner', () => {
    const [l1, l2, l3, l4, l5, l6] = u4Lessons;

    // L1: Screen Time (<= 2 hours entertainment)
    const l1Json = JSON.stringify(l1);
    for (const kw of [
      'Screen time',
      'scroll',
      'useful',
      'two hours',
      'entertainment',
      'balance',
      'physical',
      'mentally',
      'side effects',
      'tired eyes',
      'headaches',
    ]) {
      expect(l1Json, `U4 L1 missing "${kw}"`).toContain(kw);
    }

    // L2: Egypt's Smart Future + Modals & Contrast Connectors fading
    const l2Json = JSON.stringify(l2);
    for (const kw of [
      'New Administrative Capital',
      'Monorail',
      'Green River',
      'smart citizens',
      'cutting-edge',
      'must',
      'should',
      'While',
      'Although',
      'Even though',
      'On one hand',
      'On the other hand',
    ]) {
      expect(l2Json, `U4 L2 missing "${kw}"`).toContain(kw);
    }
    const l2GrammarSec = l2.sections.find((s) => s.title.includes('Modal Verbs'));
    expect(l2GrammarSec).toBeDefined();
    const ruleIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'richText');
    const tableIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'dataTable');
    const workedIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'workedExample');
    const orderIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'orderFlowBuilder');
    const sortIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'sortingBuckets');
    const bugIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'spotBug');
    const mcqIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'mcqQuestion');
    const shortIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(ruleIdx).toBeGreaterThanOrEqual(0);
    expect(tableIdx).toBeGreaterThan(ruleIdx);
    expect(workedIdx).toBeGreaterThan(tableIdx);
    expect(orderIdx).toBeGreaterThan(workedIdx);
    expect(sortIdx).toBeGreaterThan(workedIdx);
    expect(bugIdx).toBeGreaterThan(workedIdx);
    expect(mcqIdx).toBeGreaterThan(bugIdx);
    expect(shortIdx).toBeGreaterThan(bugIdx);

    // L3: Balancing Screen Time (6 hours -> 1 hour)
    const l3Json = JSON.stringify(l3);
    for (const kw of [
      'Balancing Screen Time',
      'shocked',
      'six hours',
      'realize',
      'one hour',
      'notifications',
      'in control',
      'relaxed',
    ]) {
      expect(l3Json, `U4 L3 missing "${kw}"`).toContain(kw);
    }

    // L4: Story Ch. 4 — Growing Success
    const l4Json = JSON.stringify(l4);
    for (const kw of [
      'Chapter Four',
      'Growing Success',
      'three months',
      'Zeina',
      'leader',
      'blame',
      'global responsibility',
      'eco-friendly methods',
      'natural fertilizers',
      'shared purpose',
    ]) {
      expect(l4Json, `U4 L4 missing "${kw}"`).toContain(kw);
    }

    // L5: Let's Talk — Mother & Son, Nader & Gamal, Learner A / Learner B
    const l5Json = JSON.stringify(l5);
    for (const kw of [
      'Mother',
      'Son',
      'Nader',
      'Gamal',
      'Learner A',
      'Learner B',
      'because',
      'off',
      'away',
    ]) {
      expect(l5Json, `U4 L5 missing "${kw}"`).toContain(kw);
    }
    expect(l5Json).not.toContain('Student A');
    expect(l5Json).not.toContain('Student B');

    // L6: Small Change — Grand Egyptian Museum Blog Post + Assessment Corner + reflectionRecall
    const l6Json = JSON.stringify(l6);
    for (const kw of [
      'Small Change',
      'Grand',
      'Museum',
      'connected',
      'citizen',
      'Assessment Corner',
      'Screen Time Habits',
      'blog post',
    ]) {
      expect(l6Json, `U4 L6 missing "${kw}"`).toContain(kw);
    }
    const closingRecall = l6.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'reflectionRecall');
    expect(closingRecall?.type).toBe('reflectionRecall');
    if (closingRecall?.type === 'reflectionRecall') {
      expect(closingRecall.data.reflectionKey).toBe('en-ref-u4-screen-opener');
    }

    // Verify independent workedExample in L6 does NOT print Grand Egyptian Museum gap-fill answers verbatim
    const l6Write = l6.sections.find((s) => s.id === 'en-p3t1-u4-l6-s2')!;
    const workedTile = l6Write.tiles.find((t) => t.id === 'en-t-u4-l6-s2-worked');
    expect(workedTile?.type).toBe('workedExample');
    const workedJson = JSON.stringify(workedTile).toLowerCase();
    expect(workedJson).not.toContain('grand egyptian museum');
    const g5Idx = l6Write.tiles.findIndex((t) => t.id === 'en-t-u4-l6-s2-gem-5');
    const gemKeyIdx = l6Write.tiles.findIndex((t) => t.id === 'en-t-u4-l6-s2-gem-key');
    expect(g5Idx).toBeGreaterThanOrEqual(0);
    expect(gemKeyIdx).toBeGreaterThan(g5Idx);
  });

  it('enforces strict BiDi directions across Unit 4 tiles and exam items', () => {
    const ltrCheckedTypes = new Set([
      'dataTable',
      'sortingBuckets',
      'matchingPairs',
      'orderFlowBuilder',
      'spotBug',
      'mcqQuestion',
      'shortAnswer',
    ]);
    const startsWithArabicRe = /^\s*[\u0600-\u06FF]/;

    let ltrTileCount = 0;
    for (const lesson of u4Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'accordion' || tile.type === 'flashcards') {
            expect(tile.data.dir, `Mixed tile ${tile.id} (${tile.type}) must specify dir: 'auto'`).toBe('auto');
            continue;
          }
          if (tile.type === 'shortAnswer' && startsWithArabicRe.test(tile.data.prompt)) {
            expect(
              tile.data.dir,
              `Arabic-opening shortAnswer ${tile.id} must NOT use dir: 'ltr'`,
            ).not.toBe('ltr');
            continue;
          }
          if (ltrCheckedTypes.has(tile.type)) {
            const dir = (tile.data as { dir?: string }).dir;
            expect(dir, `Tile ${tile.id} (${tile.type}) must specify dir: 'ltr'`).toBe('ltr');
            ltrTileCount += 1;
          }
        }
      }
    }
    expect(ltrTileCount).toBeGreaterThanOrEqual(45);

    for (const q of UNIT4_ENGLISH_EXAM_BANK) {
      expect(q.dir, `Exam question ${q.id} must specify dir: 'ltr'`).toBe('ltr');
    }
  });

  it('includes >= 25 flashcards covering all official Unit 4 Glossary definitions verbatim', () => {
    expect(ALL_ENGLISH_U4_FLASHCARDS.length).toBeGreaterThanOrEqual(25);
    const byTerm = new Map(
      ALL_ENGLISH_U4_FLASHCARDS.map((fc) => [fc.termEn.toLowerCase(), fc]),
    );

    const requiredGlossaryTerms: Array<[string, string]> = [
      ['screen time', 'total time a person spends looking at screens'],
      ['scroll', 'move through social media or digital content'],
      ['useful', 'helpful for learning or completing work'],
      ['expert', 'person who knows a lot about a specific subject'],
      ['entertainment', 'fun activities like games or watching tv'],
      ['balance', 'keep things equal or in the right amount'],
      ['physical', 'related to the body'],
      ['mentally', 'related to the mind'],
      ['side effects', 'unexpected and usually unpleasant results'],
      ['stressed', 'feeling worried or nervous'],
      ['face-to-face', 'talking to someone directly in person'],
      ['smart', 'using technology wisely or being advanced'],
      ['focused', 'not easily distracted; paying close attention'],
      ['modern', 'something new and advanced'],
      ['distraction', 'something that takes attention away'],
      ['shocked', 'feeling very surprised or upset'],
      ['realize', 'become aware of something or understand a situation'],
      ['notifications', 'alerts or messages from social media or digital apps'],
      ['in control', 'being able to manage your time and choices'],
      ['leader', 'person who guides or is in charge of a group'],
      ['blame', 'say that someone is responsible for a mistake'],
      ['global responsibility', 'caring for the earth and future generations'],
      ['eco-friendly', 'not harmful to nature'],
      ['natural fertilizers', 'materials used to help plants grow that come from nature'],
      ['proud', 'feeling good about success'],
      ['solution', 'way to solve a problem'],
      ['limits', 'point where something stops or cannot go further'],
    ];

    for (const [term, defSnippet] of requiredGlossaryTerms) {
      const card = byTerm.get(term);
      expect(card, `Missing flashcard for Unit 4 Glossary term "${term}"`).toBeDefined();
      expect(card!.definition.toLowerCase()).toContain(defSnippet);
    }
  });

  it('has exactly 30 unique exam items (24 balanced non-cyclic MCQs 6a/6b/6c/6d + 3 matching + 3 sorting) covering all 6 Unit 4 lessons', () => {
    expect(UNIT4_ENGLISH_EXAM_BANK).toHaveLength(30);
    const mcqs = UNIT4_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'mcq');
    const matching = UNIT4_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'matching');
    const sorting = UNIT4_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'sorting');

    expect(mcqs).toHaveLength(24);
    expect(matching).toHaveLength(3);
    expect(sorting).toHaveLength(3);

    const correctSeq: string[] = [];
    const correctDistribution: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
    const validSectionsByLesson = new Map<string, Set<string>>();
    for (const lesson of u4Lessons) {
      validSectionsByLesson.set(lesson.id, new Set(lesson.sections.map((s) => s.id)));
    }

    const coveredLessons = new Set<string>();
    for (const q of UNIT4_ENGLISH_EXAM_BANK) {
      coveredLessons.add(q.lessonId);
      const secSet = validSectionsByLesson.get(q.lessonId);
      expect(secSet, `Unknown lessonId ${q.lessonId} on ${q.id}`).toBeDefined();
      expect(secSet!.has(q.sectionId), `Unknown sectionId ${q.sectionId} on ${q.id}`).toBe(true);
      expect(q.sourceTag?.trim().length).toBeGreaterThan(3);
      expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);

      if (q.kind === 'mcq') {
        expect(q.options).toHaveLength(4);
        const correct = q.options.filter((o) => o.isCorrect);
        expect(correct).toHaveLength(1);
        correctSeq.push(correct[0].id);
        correctDistribution[correct[0].id] = (correctDistribution[correct[0].id] ?? 0) + 1;
        for (const opt of q.options) {
          expect(opt.feedback.trim().length).toBeGreaterThanOrEqual(25);
        }
      } else if (q.kind === 'matching') {
        expect(q.pairs.length).toBeGreaterThanOrEqual(3);
      } else if (q.kind === 'sorting') {
        expect(q.buckets.length).toBeGreaterThanOrEqual(2);
        expect(q.items.length).toBeGreaterThanOrEqual(4);
        const bucketIds = new Set(q.buckets.map((b) => b.id));
        for (const item of q.items) {
          expect(bucketIds.has(item.bucketId)).toBe(true);
        }
      }
    }

    expect(correctDistribution).toEqual({ a: 6, b: 6, c: 6, d: 6 });
    expect(correctSeq.join('')).not.toBe('abcd'.repeat(6));
    expect(correctSeq.join('')).not.toContain('abcdabcd');
    expect(correctSeq.join('')).not.toMatch(/([abcd])\1\1/);
    expect(coveredLessons).toEqual(new Set(u4Lessons.map((l) => l.id)));
  });

  it('maintains strict parity between Unit 4 graded shortAnswer tiles and ALL_ENGLISH_U4_RUBRICS, uncontracted keywords, non-leaking hints, Modal/Connector & Blog Post grading, and balanced inline MCQs', () => {
    const referencedRubricIds = new Set<string>();
    const essayRubricIds: string[] = [];
    const tileByQuestionId = new Map<string, Extract<LessonPack['sections'][number]['tiles'][number], { type: 'shortAnswer' }>>();

    for (const lesson of u4Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'shortAnswer' || tile.data.ungraded) continue;

          const qId = tile.data.questionId;
          expect(qId, `Graded shortAnswer ${tile.id} must define questionId`).toBeTruthy();
          tileByQuestionId.set(qId!, tile);
          const rubric = ALL_ENGLISH_U4_RUBRICS[qId!];
          expect(rubric, `Missing rubric for ${qId}`).toBeDefined();
          expect(rubric.courseId).toBe('prep3-term1-english');
          expect(rubric.lessonId).toBe(lesson.id);
          expect(rubric.sectionId).toBe(section.id);
          expect(rubric.modelAnswer.trim().length).toBeGreaterThan(0);
          expect(rubric.requiredConcepts.length).toBeGreaterThanOrEqual(1);
          referencedRubricIds.add(qId!);
          expect(['english', 'essayStructure']).toContain(tile.data.localExactMode);
          expect(tile.data.localRequiredKeywords).toEqual(rubric.requiredConcepts);
          expect(tile.data.localForbiddenKeywords).toEqual(rubric.forbiddenConcepts);
          expect(tile.data.modelAnswer).toBe(rubric.modelAnswer);

          if (tile.data.localExactMode === 'english') {
            expect(rubric.gradingPolicy).toBe('englishGrammar');
            const reqKws = tile.data.localRequiredKeywords ?? [];
            expect(reqKws.length).toBeGreaterThan(0);

            for (const kw of [
              ...(tile.data.localKeywords ?? []),
              ...reqKws,
              ...(tile.data.localForbiddenKeywords ?? []),
            ]) {
              expect(
                CONTRACTION_RE.test(kw),
                `Keyword "${kw}" on ${qId} must use uncontracted canonical form`,
              ).toBe(false);
            }

            for (const [label, fieldText] of [
              ['Hint', tile.data.hint],
              ['Placeholder', tile.data.placeholder],
            ] as const) {
              if (!fieldText) continue;
              const normField = normalizeSimpleEnglish(fieldText);
              if (tile.data.modelAnswer) {
                const normModel = normalizeSimpleEnglish(tile.data.modelAnswer);
                if (normModel.length >= 4) {
                  expect(
                    normField.includes(normModel),
                    `${label} on ${qId} leaks literal modelAnswer "${tile.data.modelAnswer}"`,
                  ).toBe(false);
                }
              }
              for (const spec of reqKws) {
                for (const alt of spec.split('|')) {
                  const normAlt = normalizeSimpleEnglish(alt);
                  if (normAlt.length >= 4) {
                    expect(
                      normField.includes(normAlt),
                      `${label} on ${qId} leaks required keyword "${alt}"`,
                    ).toBe(false);
                  }
                }
              }
            }

            const evalRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-english',
              answer: rubric.modelAnswer,
              localExactMode: 'english',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              localForbiddenKeywords: tile.data.localForbiddenKeywords,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              evalRes.status,
              `modelAnswer failed local english check for ${qId}: ${evalRes.feedback}`,
            ).toBe('correct');

            for (const formula of rubric.acceptedFormulas ?? []) {
              const acceptedRes = evaluateShortAnswerLocally({
                courseId: 'prep3-term1-english',
                answer: formula,
                localExactMode: 'english',
                localKeywords: tile.data.localKeywords,
                localRequiredKeywords: tile.data.localRequiredKeywords,
                localForbiddenKeywords: tile.data.localForbiddenKeywords,
                modelAnswer: tile.data.modelAnswer,
              });
              expect(
                acceptedRes.status,
                `acceptedFormula "${formula}" failed local english check for ${qId}: ${acceptedRes.feedback}`,
              ).toBe('correct');
            }
          }

          if (tile.data.localExactMode === 'essayStructure') {
            essayRubricIds.push(qId!);
            expect(rubric.gradingPolicy).toBe('essay');
            expect(tile.data.minWordCount).toBe(85);
            expect(tile.data.reflectionKey).toBeTruthy();
            expect(
              section.tiles.some((sibling) => sibling.type === 'checklist'),
              `Essay section ${section.id} must include a paired checklist tile`,
            ).toBe(true);

            const wc = rubric.modelAnswer.trim().split(/\s+/).length;
            expect(wc, `Essay modelAnswer word count for ${qId} should be ~105–115`).toBeGreaterThanOrEqual(100);
            expect(wc, `Essay modelAnswer word count for ${qId} should be ~105–115`).toBeLessThanOrEqual(125);

            const evalRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-english',
              answer: rubric.modelAnswer,
              localExactMode: 'essayStructure',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              localForbiddenKeywords: tile.data.localForbiddenKeywords,
              minWordCount: tile.data.minWordCount,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              evalRes.status,
              `Essay modelAnswer failed local essayStructure check for ${qId}: ${evalRes.feedback}`,
            ).toBe('correct');
          }
        }
      }
    }

    expect(new Set(Object.keys(ALL_ENGLISH_U4_RUBRICS))).toEqual(referencedRubricIds);
    expect(essayRubricIds).toEqual(
      expect.arrayContaining(['en-q-u4-l6-blog', 'en-q-u4-l6-para-habits']),
    );

    // Contraction expansion & negative Modal checks (mustn't / can't / shouldn't)
    const ex5_1 = ALL_ENGLISH_U4_RUBRICS['en-q-u4-l2-ex5-1'];
    const ex5_1Tile = tileByQuestionId.get('en-q-u4-l2-ex5-1')!;
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: "You mustn't make noise in the library.",
        localExactMode: 'english',
        localKeywords: ex5_1Tile.data.localKeywords,
        localRequiredKeywords: ex5_1.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'You must make noise in the library.',
        localExactMode: 'english',
        localKeywords: ex5_1Tile.data.localKeywords,
        localRequiredKeywords: ex5_1.requiredConcepts,
      }).status,
    ).toBe('incorrect');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'not',
        localExactMode: 'english',
        localKeywords: ex5_1Tile.data.localKeywords,
        localRequiredKeywords: ex5_1.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    // Wrong-polarity negative modals ("must not" / "shouldn't") must fail on affirmative "should" blank
    const ex5_5 = ALL_ENGLISH_U4_RUBRICS['en-q-u4-l2-ex5-5'];
    const ex5_5Tile = tileByQuestionId.get('en-q-u4-l2-ex5-5')!;
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'should',
        localExactMode: 'english',
        localKeywords: ex5_5Tile.data.localKeywords,
        localRequiredKeywords: ex5_5.requiredConcepts,
      }).status,
    ).toBe('correct');
    for (const wrongNeg of ['must not', "shouldn't", 'not']) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: wrongNeg,
          localExactMode: 'english',
          localKeywords: ex5_5Tile.data.localKeywords,
          localRequiredKeywords: ex5_5.requiredConcepts,
        }).status,
        `Wrong-polarity input "${wrongNeg}" must fail on ${ex5_5.questionId}`,
      ).toBe('incorrect');
    }

    const ex6_2 = ALL_ENGLISH_U4_RUBRICS['en-q-u4-l2-ex6-2'];
    const ex6_2Tile = tileByQuestionId.get('en-q-u4-l2-ex6-2')!;
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: "You can't post photos without asking.",
        localExactMode: 'english',
        localKeywords: ex6_2Tile.data.localKeywords,
        localRequiredKeywords: ex6_2.requiredConcepts,
      }).status,
    ).toBe('correct');
    for (const wrongPolaritySentence of [
      'You post photos without asking.',
      'You must post photos without asking.',
    ]) {
      const ex6_2Wrong = evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: wrongPolaritySentence,
        localExactMode: 'english',
        localKeywords: ex6_2Tile.data.localKeywords,
        localRequiredKeywords: ex6_2.requiredConcepts,
      });
      expect(ex6_2Wrong.status).not.toBe('correct');
      expect(ex6_2Wrong.score).toBeLessThan(1);
    }

    // Negative Contrast Connector checks
    const ex7_1 = ALL_ENGLISH_U4_RUBRICS['en-q-u4-l2-ex7-1'];
    const ex7_1Tile = tileByQuestionId.get('en-q-u4-l2-ex7-1')!;
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Although',
        localExactMode: 'english',
        localKeywords: ex7_1Tile.data.localKeywords,
        localRequiredKeywords: ex7_1.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Because',
        localExactMode: 'english',
        localKeywords: ex7_1Tile.data.localKeywords,
        localRequiredKeywords: ex7_1.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    // Negative & sparse-filler Blog Post essayStructure checks using LIVE tile.data.localKeywords
    const blogRubric = ALL_ENGLISH_U4_RUBRICS['en-q-u4-l6-blog'];
    const blogTile = tileByQuestionId.get('en-q-u4-l6-blog')!;
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'screen',
        localExactMode: 'essayStructure',
        localKeywords: blogTile.data.localKeywords,
        localRequiredKeywords: blogRubric.requiredConcepts,
        minWordCount: 85,
      }).status,
    ).toBe('incorrect');

    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'I want to reduce my screen time and read books before bed.',
        localExactMode: 'essayStructure',
        localKeywords: blogTile.data.localKeywords,
        localRequiredKeywords: blogRubric.requiredConcepts,
        minWordCount: 85,
      }).status,
    ).not.toBe('correct');

    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: Array(95).fill('banana').join(' '),
        localExactMode: 'essayStructure',
        localKeywords: blogTile.data.localKeywords,
        localRequiredKeywords: blogRubric.requiredConcepts,
        minWordCount: 85,
      }).status,
    ).toBe('incorrect');

    const sparseFillerBlog = `screen time goal ${Array(90).fill('banana').join(' ')}`;
    const sparseRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      answer: sparseFillerBlog,
      localExactMode: 'essayStructure',
      localKeywords: blogTile.data.localKeywords,
      localRequiredKeywords: blogRubric.requiredConcepts,
      minWordCount: 85,
    });
    expect(sparseRes.status).not.toBe('correct');
    expect(sparseRes.score).toBeLessThan(1);

    // Valid independent learner blog post (~96 words)
    const validLearnerBlog =
      'A Smarter Screen Plan! Last week, I checked my phone and felt surprised because I spent five hours scrolling online every day. I know I should reduce my screen time and build better habits. My new plan is to set a clear limit of one hour for entertainment after homework. I will turn off social media notifications so I can stay focused while studying. Before bedtime, I plan to read about the Grand Egyptian Museum or write in my journal instead of watching videos. Small changes help me feel relaxed, healthy, and more in control. Try this plan today!';
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: validLearnerBlog,
        localExactMode: 'essayStructure',
        localKeywords: blogTile.data.localKeywords,
        localRequiredKeywords: blogRubric.requiredConcepts,
        minWordCount: 85,
      }).status,
    ).toBe('correct');

    // Balanced inline MCQ key distribution and no unbroken run >= 3
    const inlineSeq: string[] = [];
    const inlineDist: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
    for (const lesson of u4Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'mcqQuestion') continue;
          const correct = tile.data.options.filter((o) => o.isCorrect);
          expect(correct).toHaveLength(1);
          inlineSeq.push(correct[0].id);
          inlineDist[correct[0].id] = (inlineDist[correct[0].id] ?? 0) + 1;
        }
      }
    }
    expect(inlineSeq).toHaveLength(20);
    expect(inlineDist).toEqual({ a: 5, b: 5, c: 5, d: 5 });
    expect(inlineSeq.join('')).not.toMatch(/([abcd])\1\1/);

    // CodeRabbit PR #58 regressions: modal + intervening "to" rejection & U4 reading contradictions
    for (const [id, badModal] of [
      ['en-q-u4-l2-ex6-1', 'Users must to read the privacy policy.'],
      ['en-q-u4-l2-ex6-2', 'You must not to post photos without asking.'],
      ['en-q-u4-l2-ex6-3', 'Students must to be quiet in the class.'],
      ['en-q-u4-l2-ex6-4', 'You must to go before 5:00 p.m.'],
    ] as const) {
      const r = ALL_ENGLISH_U4_RUBRICS[id];
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: badModal,
          localExactMode: 'english',
          localRequiredKeywords: r.requiredConcepts,
        }).status,
      ).not.toBe('correct');
    }

    const u4L1Q2 = ALL_ENGLISH_U4_RUBRICS['en-q-u4-l1-read-2'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'We should limit screens so they do not affect our health or cause headaches.',
        localExactMode: 'english',
        localRequiredKeywords: u4L1Q2.requiredConcepts,
        localForbiddenKeywords: u4L1Q2.forbiddenConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Screens only waste electricity and have no effect on health or sleep.',
        localExactMode: 'english',
        localRequiredKeywords: u4L1Q2.requiredConcepts,
        localForbiddenKeywords: u4L1Q2.forbiddenConcepts,
      }).status,
    ).toBe('incorrect');

    const u4L3Q5 = ALL_ENGLISH_U4_RUBRICS['en-q-u4-l3-read-5'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'The writer wants to sleep better instead of playing games.',
        localExactMode: 'english',
        localRequiredKeywords: u4L3Q5.requiredConcepts,
        localForbiddenKeywords: u4L3Q5.forbiddenConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'To spend more time playing games.',
        localExactMode: 'english',
        localRequiredKeywords: u4L3Q5.requiredConcepts,
        localForbiddenKeywords: u4L3Q5.forbiddenConcepts,
      }).status,
    ).toBe('incorrect');

    const u4L4Q1 = ALL_ENGLISH_U4_RUBRICS['en-q-u4-l4-read-1'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Students ate lunch in the garden and did not use it as a rubbish dump.',
        localExactMode: 'english',
        localRequiredKeywords: u4L4Q1.requiredConcepts,
        localForbiddenKeywords: u4L4Q1.forbiddenConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'The garden stayed empty and the cafeteria did not use its vegetables.',
        localExactMode: 'english',
        localRequiredKeywords: u4L4Q1.requiredConcepts,
        localForbiddenKeywords: u4L4Q1.forbiddenConcepts,
      }).status,
    ).toBe('incorrect');

    const u4L4Q2 = ALL_ENGLISH_U4_RUBRICS['en-q-u4-l4-read-2'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'She learned to take responsibility for successes and mistakes.',
        localExactMode: 'english',
        localRequiredKeywords: u4L4Q2.requiredConcepts,
      }).status,
    ).toBe('correct');

    const u4L4Q3 = ALL_ENGLISH_U4_RUBRICS['en-q-u4-l4-read-3'];
    for (const goodEco of [
      'They used natural fertilizers and never used harmful chemicals.',
      'They used natural fertilizers instead of using harmful chemicals.',
      'They used natural fertilizers and no chemical fertilizers.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: goodEco,
          localExactMode: 'english',
          localRequiredKeywords: u4L4Q3.requiredConcepts,
          localForbiddenKeywords: u4L4Q3.forbiddenConcepts,
        }).status,
      ).toBe('correct');
    }
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'They used harmful chemicals in the soil.',
        localExactMode: 'english',
        localRequiredKeywords: u4L4Q3.requiredConcepts,
        localForbiddenKeywords: u4L4Q3.forbiddenConcepts,
      }).status,
    ).toBe('incorrect');
  });
});

describe('English Prep 3 Term 1 — Unit 5 (Design Thinking)', () => {
  const u5Lessons: LessonPack[] = UNIT5_ENGLISH_PACK.lessons;
  const combinedCoursePack: CoursePack = {
    id: 'prep3-term1-english',
    courseId: 'prep3-term1-english',
    title: 'English — Preparatory Year 3 (Term 1)',
    grade: 'الصف الثالث الإعدادي',
    term: 'الفصل الدراسي الأول',
    units: [
      UNIT1_ENGLISH_PACK,
      UNIT2_ENGLISH_PACK,
      UNIT3_ENGLISH_PACK,
      UNIT4_ENGLISH_PACK,
      UNIT5_ENGLISH_PACK,
    ],
    mediaAssets: [],
  };

  it('defines 6 lessons (en-p3t1-u5-l1..l6, order 26..31) with internal bidirectional chain, verified media, prose workedExamples, aligned dataTables, and passes validateCoursePack', () => {
    const expectedIds = [
      'en-p3t1-u5-l1',
      'en-p3t1-u5-l2',
      'en-p3t1-u5-l3',
      'en-p3t1-u5-l4',
      'en-p3t1-u5-l5',
      'en-p3t1-u5-l6',
    ];
    expect(UNIT5_ENGLISH_PACK.id).toBe('en-p3t1-u5');
    expect(UNIT5_ENGLISH_PACK.number).toBe(5);
    expect(UNIT5_ENGLISH_PACK.title).toContain('Design Thinking');
    expect(UNIT5_ENGLISH_PACK.mediaAssets ?? []).toHaveLength(6);
    expect(u5Lessons.map((l) => l.id)).toEqual(expectedIds);
    expect(u5Lessons.map((l) => l.order)).toEqual([26, 27, 28, 29, 30, 31]);

    for (let i = 0; i < u5Lessons.length; i += 1) {
      const lesson = u5Lessons[i];
      expect(lesson.courseId).toBe('prep3-term1-english');
      expect(lesson.unitId).toBe('en-p3t1-u5');
      expect(lesson.coverImage).toBe('english/u5/cover-u5.jpg');
      expect(lesson.mediaAssets ?? []).toContain('english/u5/cover-u5.jpg');
      expect(lesson.prevLessonId).toBe(i === 0 ? undefined : expectedIds[i - 1]);
      expect(lesson.nextLessonId).toBe(
        i === u5Lessons.length - 1 ? undefined : expectedIds[i + 1],
      );

      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'workedExample') {
            expect((tile as { trackProgress?: unknown }).trackProgress).toBeUndefined();
            expect(tile.data.formulaMode).toBe('prose');
            expect(tile.data.dir).toBe('auto');
          }
          if (tile.type === 'dataTable') {
            for (const row of tile.data.rows) {
              expect(
                row.length,
                `dataTable ${tile.id} row length must equal headers length`,
              ).toBe(tile.data.headers.length);
            }
          }
        }
      }
    }

    expect(validateCoursePack(combinedCoursePack)).toEqual([]);
  });

  it('enforces safe <= 64 char ASCII IDs and global uniqueness across Units 1..5', () => {
    const allUnits = [
      UNIT1_ENGLISH_PACK,
      UNIT2_ENGLISH_PACK,
      UNIT3_ENGLISH_PACK,
      UNIT4_ENGLISH_PACK,
      UNIT5_ENGLISH_PACK,
    ];
    const seenLesson = new Set<string>();
    const seenSection = new Set<string>();
    const seenTile = new Set<string>();
    const seenFlashcard = new Set<string>();
    const seenExam = new Set<string>();
    const seenReflectionKeys = new Set<string>();
    const seenRubricKeys = new Set<string>();

    for (const unit of allUnits) {
      expect(isSafeCurriculumId(unit.id)).toBe(true);
      for (const lesson of unit.lessons) {
        expect(isSafeCurriculumId(lesson.id)).toBe(true);
        expect(lesson.id.length).toBeLessThanOrEqual(64);
        expect(seenLesson.has(lesson.id), `Duplicate lesson id ${lesson.id}`).toBe(false);
        seenLesson.add(lesson.id);

        for (const section of lesson.sections) {
          expect(isSafeCurriculumId(section.id)).toBe(true);
          expect(section.id.length).toBeLessThanOrEqual(64);
          expect(seenSection.has(section.id), `Duplicate section id ${section.id}`).toBe(false);
          seenSection.add(section.id);

          for (const tile of section.tiles) {
            expect(isSafeBlockId(tile.id)).toBe(true);
            expect(tile.id.length).toBeLessThanOrEqual(64);
            expect(seenTile.has(tile.id), `Duplicate tile id ${tile.id}`).toBe(false);
            seenTile.add(tile.id);

            if (tile.type === 'shortAnswer') {
              if (tile.data.questionId) {
                expect(isSafeBlockId(tile.data.questionId)).toBe(true);
                expect(tile.data.questionId.length).toBeLessThanOrEqual(64);
              }
              if (tile.data.reflectionKey) {
                expect(isSafeBlockId(tile.data.reflectionKey)).toBe(true);
                expect(tile.data.reflectionKey.length).toBeLessThanOrEqual(64);
                expect(
                  seenReflectionKeys.has(tile.data.reflectionKey),
                  `Duplicate reflectionKey ${tile.data.reflectionKey}`,
                ).toBe(false);
                seenReflectionKeys.add(tile.data.reflectionKey);
              }
            }
          }
        }
      }
    }

    for (const fc of [
      ...ALL_ENGLISH_U1_FLASHCARDS,
      ...ALL_ENGLISH_U2_FLASHCARDS,
      ...ALL_ENGLISH_U3_FLASHCARDS,
      ...ALL_ENGLISH_U4_FLASHCARDS,
      ...ALL_ENGLISH_U5_FLASHCARDS,
    ]) {
      expect(isSafeBlockId(fc.id)).toBe(true);
      expect(fc.id.length).toBeLessThanOrEqual(64);
      expect(seenFlashcard.has(fc.id), `Duplicate flashcard id ${fc.id}`).toBe(false);
      seenFlashcard.add(fc.id);
    }

    for (const q of [
      ...UNIT1_ENGLISH_EXAM_BANK,
      ...UNIT2_ENGLISH_EXAM_BANK,
      ...UNIT3_ENGLISH_EXAM_BANK,
      ...UNIT4_ENGLISH_EXAM_BANK,
      ...UNIT5_ENGLISH_EXAM_BANK,
    ]) {
      expect(isSafeBlockId(q.id)).toBe(true);
      expect(q.id.length).toBeLessThanOrEqual(64);
      expect(seenExam.has(q.id), `Duplicate exam id ${q.id}`).toBe(false);
      seenExam.add(q.id);
    }

    for (const map of [
      ALL_ENGLISH_U1_RUBRICS,
      ALL_ENGLISH_U2_RUBRICS,
      ALL_ENGLISH_U3_RUBRICS,
      ALL_ENGLISH_U4_RUBRICS,
      ALL_ENGLISH_U5_RUBRICS,
    ]) {
      for (const [key, rubric] of Object.entries(map)) {
        expect(rubric.questionId).toBe(key);
        expect(isSafeBlockId(key)).toBe(true);
        expect(key.length).toBeLessThanOrEqual(64);
        expect(seenRubricKeys.has(key), `Duplicate rubric key ${key}`).toBe(false);
        seenRubricKeys.add(key);
      }
    }
  });

  it('preserves authentic Ministry texts, Sarah 5-day Design Sprint, Sequence Adverbs & Imperatives fading, Welcome Buddy, Story Ch. 5, Learner A/B Let’s Talk, and Assessment Corner', () => {
    const [l1, l2, l3, l4, l5, l6] = u5Lessons;

    // L1: Think Like a Designer + Arabic-led opening reflection
    const l1Json = JSON.stringify(l1);
    for (const kw of [
      'Think Like a Designer',
      'problem-solvers',
      'schedule',
      'stylish',
      'points of view',
      'prototypes',
      'Creativity',
      'solutions',
      'comfort',
      'en-ref-u5-design-opener',
    ]) {
      expect(l1Json, `U5 L1 missing "${kw}"`).toContain(kw);
    }
    const openerTile = l1.sections[0].tiles.find(
      (t) => t.type === 'shortAnswer' && t.data.reflectionKey === 'en-ref-u5-design-opener',
    );
    expect(openerTile).toBeDefined();
    expect(openerTile!.trackProgress).toBe(false);
    if (openerTile!.type === 'shortAnswer') {
      expect(openerTile!.data.dir).toBe('auto');
      expect(openerTile!.data.ungraded).toBe(true);
    }

    // L2: Sarah's 5-day Design Sprint + Sequence Adverbs & Imperatives fading
    const l2Json = JSON.stringify(l2);
    for (const kw of [
      'Sarah',
      'design sprint',
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'robot chef',
      'express line',
      'First',
      'Next',
      'Then',
      'After that',
      'Finally',
      'Brainstorm',
      'Never',
    ]) {
      expect(l2Json, `U5 L2 missing "${kw}"`).toContain(kw);
    }
    const l2GrammarSec = l2.sections.find((s) => s.title.includes('Sequence Adverbs'));
    expect(l2GrammarSec).toBeDefined();
    const ruleIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'richText');
    const tableIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'dataTable');
    const workedIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'workedExample');
    const orderIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'orderFlowBuilder');
    const sortIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'sortingBuckets');
    const bugIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'spotBug');
    const mcqIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'mcqQuestion');
    const shortIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(ruleIdx).toBeGreaterThanOrEqual(0);
    expect(tableIdx).toBeGreaterThan(ruleIdx);
    expect(workedIdx).toBeGreaterThan(tableIdx);
    expect(orderIdx).toBeGreaterThan(workedIdx);
    expect(sortIdx).toBeGreaterThan(workedIdx);
    expect(bugIdx).toBeGreaterThan(workedIdx);
    expect(mcqIdx).toBeGreaterThan(bugIdx);
    expect(shortIdx).toBeGreaterThan(bugIdx);

    // L3: See through Their Eyes (Omar, Karim, Welcome Buddy)
    const l3Json = JSON.stringify(l3);
    for (const kw of [
      'See through Their Eyes',
      'Omar',
      'Karim',
      'Welcome',
      'Buddy',
      'confused',
      'nervous',
      'Good design starts with real people',
    ]) {
      expect(l3Json, `U5 L3 missing "${kw}"`).toContain(kw);
    }

    // L4: Story Ch. 5 — The Impact of Growth
    const l4Json = JSON.stringify(l4);
    for (const kw of [
      'Chapter Five',
      'The Impact of Growth',
      'Zeina',
      'Nancy',
      'agriculture',
      'Noha',
      'Amal',
      'quit',
      'dedicated',
      'trust',
      'Self-Awareness',
      'Personal Growth Through Honesty',
    ]) {
      expect(l4Json, `U5 L4 missing "${kw}"`).toContain(kw);
    }

    // L5: Let's Talk — Amir & Magdy, Layla & Omar, Learner A / Learner B (no Student A/B)
    const l5Json = JSON.stringify(l5);
    for (const kw of [
      'Amir',
      'Magdy',
      'Layla',
      'Omar',
      'Learner A',
      'Learner B',
      'makes sense',
      'practical',
      'process',
      'perfect',
      'come up with',
    ]) {
      expect(l5Json, `U5 L5 missing "${kw}"`).toContain(kw);
    }
    expect(l5Json).not.toContain('Student A');
    expect(l5Json).not.toContain('Student B');

    // L6: Try, Learn, and Improve + Assessment Corner (en_p84.png) + reflectionRecall
    const l6Json = JSON.stringify(l6);
    for (const kw of [
      'Helping Students Remember Homework',
      'Assessment Corner',
      'point of',
      'practical',
      'define',
      'hesitate',
      'Trust your abilities',
      'your time and effort',
      'aged 82',
      'Self-Reflection',
    ]) {
      expect(l6Json, `U5 L6 missing "${kw}"`).toContain(kw);
    }
    const closingRecall = l6.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'reflectionRecall');
    expect(closingRecall?.type).toBe('reflectionRecall');
    if (closingRecall?.type === 'reflectionRecall') {
      expect(closingRecall.data.reflectionKey).toBe('en-ref-u5-design-opener');
    }

    const l6Write = l6.sections.find((s) => s.id === 'en-p3t1-u5-l6-s2')!;
    const workedTile = l6Write.tiles.find((t) => t.type === 'workedExample');
    expect(workedTile).toBeDefined();
    expect(JSON.stringify(workedTile).toLowerCase()).not.toContain('remember homework');
    const hw4Idx = l6Write.tiles.findIndex((t) => t.id === 'en-t-u5-l6-s2-hw-4');
    const hwKeyIdx = l6Write.tiles.findIndex((t) => t.id === 'en-t-u5-l6-s2-hw-key');
    expect(hw4Idx).toBeGreaterThanOrEqual(0);
    expect(hwKeyIdx).toBeGreaterThan(hw4Idx);
  });

  it('enforces strict BiDi directions and zero Arabic text inside dir: "ltr" prose/table/prompt bodies across Unit 5', () => {
    const ltrCheckedTypes = new Set([
      'dataTable',
      'sortingBuckets',
      'matchingPairs',
      'orderFlowBuilder',
      'spotBug',
      'mcqQuestion',
      'shortAnswer',
    ]);
    const startsWithArabicRe = /^\s*[\u0600-\u06FF]/;
    const hasArabicRe = /[\u0600-\u06FF]/;

    let ltrTileCount = 0;
    for (const lesson of u5Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'accordion' || tile.type === 'flashcards') {
            expect(tile.data.dir, `Mixed tile ${tile.id} (${tile.type}) must specify dir: 'auto'`).toBe('auto');
            continue;
          }
          if (tile.type === 'shortAnswer' && startsWithArabicRe.test(tile.data.prompt)) {
            expect(
              tile.data.dir,
              `Arabic-opening shortAnswer ${tile.id} must NOT use dir: 'ltr'`,
            ).not.toBe('ltr');
            continue;
          }
          if (ltrCheckedTypes.has(tile.type)) {
            const dir = (tile.data as { dir?: string }).dir;
            expect(dir, `Tile ${tile.id} (${tile.type}) must specify dir: 'ltr'`).toBe('ltr');
            ltrTileCount += 1;
          }

          // Pure-English body check for any dir: 'ltr' tile
          const tileDir = (tile.data as { dir?: string }).dir;
          if (tileDir === 'ltr') {
            if (tile.type === 'richText') {
              expect(
                hasArabicRe.test(tile.data.body) || hasArabicRe.test(tile.data.heading ?? ''),
                `dir:'ltr' richText ${tile.id} must not contain Arabic text`,
              ).toBe(false);
            } else if (tile.type === 'dataTable') {
              const tableText = [
                tile.data.heading ?? '',
                ...tile.data.headers,
                ...tile.data.rows.flat(),
              ].join(' ');
              expect(
                hasArabicRe.test(tableText),
                `dir:'ltr' dataTable ${tile.id} must not contain Arabic text`,
              ).toBe(false);
            } else if (tile.type === 'checklist') {
              const chkText = [
                tile.data.heading ?? '',
                ...tile.data.items.map((i) => i.text),
              ].join(' ');
              expect(
                hasArabicRe.test(chkText),
                `dir:'ltr' checklist ${tile.id} must not contain Arabic text`,
              ).toBe(false);
            } else if (tile.type === 'shortAnswer') {
              const saText = [
                tile.data.prompt,
                tile.data.placeholder ?? '',
                tile.data.hint ?? '',
              ].join(' ');
              expect(
                hasArabicRe.test(saText),
                `dir:'ltr' shortAnswer ${tile.id} prompt/placeholder/hint must not contain Arabic text`,
              ).toBe(false);
            } else if (tile.type === 'mcqQuestion') {
              const mcqText = [
                tile.data.question,
                ...tile.data.options.map((o) => o.text),
              ].join(' ');
              expect(
                hasArabicRe.test(mcqText),
                `dir:'ltr' mcqQuestion ${tile.id} question/options must not contain Arabic text`,
              ).toBe(false);
            }
          }
        }
      }
    }
    expect(ltrTileCount).toBeGreaterThanOrEqual(45);

    for (const q of UNIT5_ENGLISH_EXAM_BANK) {
      expect(q.dir, `Exam question ${q.id} must specify dir: 'ltr'`).toBe('ltr');
    }
  });

  it('includes >= 28 flashcards covering all official Unit 5 Glossary definitions verbatim', () => {
    expect(ALL_ENGLISH_U5_FLASHCARDS.length).toBeGreaterThanOrEqual(28);
    const byTerm = new Map(
      ALL_ENGLISH_U5_FLASHCARDS.map((fc) => [fc.termEn.toLowerCase(), fc]),
    );

    const requiredGlossaryTerms: Array<[string, string]> = [
      ['design thinking', 'process used to solve problems by understanding users and testing ideas'],
      ['problem solvers', 'people who create useful things to solve issues'],
      ['schedule', 'list of planned activities and their times'],
      ['stylish', 'attractive in a fashionable way'],
      ['point of view', 'specific way of looking at or thinking about something'],
      ['prototype', 'simple model or drawing of a design used for testing'],
      ['creativity', 'producing or using unusual and original ideas; the ability to make new ideas'],
      ['solution', 'way to solve a problem'],
      ['practical', 'effective, suitable, or useful in real situations'],
      ['sprint', 'fast process used to solve complex problems in a short time'],
      ['crazy', 'very unusual'],
      ['ideation', 'process of brainstorming or coming up with ideas'],
      ['brainstorm', 'come up with and share many different ideas as a group'],
      ['buddy', 'partner assigned to help someone feel welcome'],
      ['empathy', 'ability to understand and share the feelings of another person'],
      ['confused', 'feeling unsure or puzzled'],
      ['agriculture', 'field of growing food and farming'],
      ['quit', "stop doing something because it's too hard"],
      ['dedicated', 'very committed to a task or cause'],
      ['growth', 'process of developing or maturing personally or through experience'],
      ['honestly', 'always telling the truth; acting in a truthful and sincere way'],
      ['limits', 'point where something stops or cannot go further'],
      ['come up with', 'invent or think of an idea or plan'],
      ['make sense', 'logically correct and easy to understand'],
      ['perfect', 'as good as possible; ideal'],
      ['process', 'series of steps or actions taken to achieve a result'],
      ['initiative', 'taking action without waiting for others'],
    ];

    for (const [term, defSnippet] of requiredGlossaryTerms) {
      const card = byTerm.get(term);
      expect(card, `Missing flashcard for Unit 5 Glossary term "${term}"`).toBeDefined();
      expect(card!.definition.toLowerCase()).toContain(defSnippet);
    }
  });

  it('has exactly 30 unique exam items (24 balanced non-cyclic MCQs 6a/6b/6c/6d + 3 matching + 3 sorting) covering all 6 Unit 5 lessons', () => {
    expect(UNIT5_ENGLISH_EXAM_BANK).toHaveLength(30);
    const mcqs = UNIT5_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'mcq');
    const matching = UNIT5_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'matching');
    const sorting = UNIT5_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'sorting');

    expect(mcqs).toHaveLength(24);
    expect(matching).toHaveLength(3);
    expect(sorting).toHaveLength(3);

    const correctSeq: string[] = [];
    const correctDistribution: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
    const validSectionsByLesson = new Map<string, Set<string>>();
    for (const lesson of u5Lessons) {
      validSectionsByLesson.set(lesson.id, new Set(lesson.sections.map((s) => s.id)));
    }

    const coveredLessons = new Set<string>();
    for (const q of UNIT5_ENGLISH_EXAM_BANK) {
      coveredLessons.add(q.lessonId);
      const secSet = validSectionsByLesson.get(q.lessonId);
      expect(secSet, `Unknown lessonId ${q.lessonId} on ${q.id}`).toBeDefined();
      expect(secSet!.has(q.sectionId), `Unknown sectionId ${q.sectionId} on ${q.id}`).toBe(true);
      expect(q.sourceTag?.trim().length).toBeGreaterThan(3);
      expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);

      if (q.kind === 'mcq') {
        expect(q.options).toHaveLength(4);
        const correct = q.options.filter((o) => o.isCorrect);
        expect(correct).toHaveLength(1);
        correctSeq.push(correct[0].id);
        correctDistribution[correct[0].id] = (correctDistribution[correct[0].id] ?? 0) + 1;
        for (const opt of q.options) {
          expect(opt.feedback.trim().length).toBeGreaterThanOrEqual(25);
        }
      } else if (q.kind === 'matching') {
        expect(q.pairs.length).toBeGreaterThanOrEqual(3);
      } else if (q.kind === 'sorting') {
        expect(q.buckets.length).toBeGreaterThanOrEqual(2);
        expect(q.items.length).toBeGreaterThanOrEqual(4);
        const bucketIds = new Set(q.buckets.map((b) => b.id));
        for (const item of q.items) {
          expect(bucketIds.has(item.bucketId)).toBe(true);
        }
      }
    }

    expect(correctDistribution).toEqual({ a: 6, b: 6, c: 6, d: 6 });
    expect(correctSeq.join('')).not.toBe('abcd'.repeat(6));
    expect(correctSeq.join('')).not.toContain('abcdabcd');
    expect(correctSeq.join('')).not.toMatch(/([abcd])\1/);
    expect(coveredLessons).toEqual(new Set(u5Lessons.map((l) => l.id)));
  });

  it('maintains strict parity between Unit 5 graded shortAnswer tiles and ALL_ENGLISH_U5_RUBRICS, uncontracted keywords, non-leaking hints, Negative Imperative & Essay grading, and balanced inline MCQs', () => {
    const referencedRubricIds = new Set<string>();
    const essayRubricIds: string[] = [];
    const tileByQuestionId = new Map<
      string,
      Extract<LessonPack['sections'][number]['tiles'][number], { type: 'shortAnswer' }>
    >();

    for (const lesson of u5Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'shortAnswer' || tile.data.ungraded) continue;

          const qId = tile.data.questionId;
          expect(qId, `Graded shortAnswer ${tile.id} must define questionId`).toBeTruthy();
          tileByQuestionId.set(qId!, tile);
          const rubric = ALL_ENGLISH_U5_RUBRICS[qId!];
          expect(rubric, `Missing rubric for ${qId}`).toBeDefined();
          expect(rubric.courseId).toBe('prep3-term1-english');
          expect(rubric.lessonId).toBe(lesson.id);
          expect(rubric.sectionId).toBe(section.id);
          expect(rubric.modelAnswer.trim().length).toBeGreaterThan(0);
          expect(rubric.requiredConcepts.length).toBeGreaterThanOrEqual(1);
          referencedRubricIds.add(qId!);
          expect(['english', 'essayStructure']).toContain(tile.data.localExactMode);
          expect(tile.data.localRequiredKeywords).toEqual(rubric.requiredConcepts);
          expect(tile.data.localForbiddenKeywords).toEqual(rubric.forbiddenConcepts);
          expect(tile.data.modelAnswer).toBe(rubric.modelAnswer);

          if (tile.data.localExactMode === 'english') {
            expect(rubric.gradingPolicy).toBe('englishGrammar');
            const reqKws = tile.data.localRequiredKeywords ?? [];
            expect(reqKws.length).toBeGreaterThan(0);

            for (const kw of [
              ...(tile.data.localKeywords ?? []),
              ...reqKws,
              ...(tile.data.localForbiddenKeywords ?? []),
            ]) {
              expect(
                CONTRACTION_RE.test(kw),
                `Keyword "${kw}" on ${qId} must use uncontracted canonical form`,
              ).toBe(false);
            }

            for (const [label, fieldText] of [
              ['Hint', tile.data.hint],
              ['Placeholder', tile.data.placeholder],
            ] as const) {
              if (!fieldText) continue;
              const normField = normalizeSimpleEnglish(fieldText);
              if (tile.data.modelAnswer) {
                const normModel = normalizeSimpleEnglish(tile.data.modelAnswer);
                if (normModel.length >= 4) {
                  expect(
                    normField.includes(normModel),
                    `${label} on ${qId} leaks literal modelAnswer "${tile.data.modelAnswer}"`,
                  ).toBe(false);
                }
              }
              for (const spec of reqKws) {
                for (const alt of spec.split('|')) {
                  const normAlt = normalizeSimpleEnglish(alt);
                  if (normAlt.length >= 4) {
                    expect(
                      normField.includes(normAlt),
                      `${label} on ${qId} leaks required keyword "${alt}"`,
                    ).toBe(false);
                  }
                }
              }
            }

            const evalRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-english',
              answer: rubric.modelAnswer,
              localExactMode: 'english',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              localForbiddenKeywords: tile.data.localForbiddenKeywords,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              evalRes.status,
              `modelAnswer failed local english check for ${qId}: ${evalRes.feedback}`,
            ).toBe('correct');

            for (const formula of rubric.acceptedFormulas ?? []) {
              const acceptedRes = evaluateShortAnswerLocally({
                courseId: 'prep3-term1-english',
                answer: formula,
                localExactMode: 'english',
                localKeywords: tile.data.localKeywords,
                localRequiredKeywords: tile.data.localRequiredKeywords,
                localForbiddenKeywords: tile.data.localForbiddenKeywords,
                modelAnswer: tile.data.modelAnswer,
              });
              expect(
                acceptedRes.status,
                `acceptedFormula "${formula}" failed local english check for ${qId}: ${acceptedRes.feedback}`,
              ).toBe('correct');
            }
          }

          if (tile.data.localExactMode === 'essayStructure') {
            essayRubricIds.push(qId!);
            expect(rubric.gradingPolicy).toBe('essay');
            expect(tile.data.minWordCount).toBe(85);
            expect(tile.data.reflectionKey).toBeTruthy();
            expect(
              section.tiles.some((sibling) => sibling.type === 'checklist'),
              `Essay section ${section.id} must include a paired checklist tile`,
            ).toBe(true);

            const wc = rubric.modelAnswer.trim().split(/\s+/).length;
            expect(wc, `Essay modelAnswer word count for ${qId} should be ~105–115`).toBeGreaterThanOrEqual(100);
            expect(wc, `Essay modelAnswer word count for ${qId} should be ~105–115`).toBeLessThanOrEqual(125);

            const evalRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-english',
              answer: rubric.modelAnswer,
              localExactMode: 'essayStructure',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              localForbiddenKeywords: tile.data.localForbiddenKeywords,
              minWordCount: tile.data.minWordCount,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              evalRes.status,
              `Essay modelAnswer failed local essayStructure check for ${qId}: ${evalRes.feedback}`,
            ).toBe('correct');
          }
        }
      }
    }

    expect(new Set(Object.keys(ALL_ENGLISH_U5_RUBRICS))).toEqual(referencedRubricIds);
    expect(essayRubricIds).toEqual(
      expect.arrayContaining(['en-q-u5-l6-review', 'en-q-u5-l6-para-design']),
    );

    // Negative imperative check on "Do not hesitate" / "Don't hesitate"
    const negHesitate = ALL_ENGLISH_U5_RUBRICS['en-q-u5-l6-ac-b-neg'];
    const negHesitateTile = tileByQuestionId.get('en-q-u5-l6-ac-b-neg')!;
    for (const validAns of ['Do not hesitate.', "Don't hesitate.", 'Do not hesitate. Trust your abilities.']) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: validAns,
          localExactMode: 'english',
          localKeywords: negHesitateTile.data.localKeywords,
          localRequiredKeywords: negHesitate.requiredConcepts,
        }).status,
        `Valid negative imperative "${validAns}" should grade correct`,
      ).toBe('correct');
    }
    for (const wrongAns of ['Hesitate', 'Hesitate.', "Aren't hesitate.", "Isn't hesitate.", "Doesn't hesitate."]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: wrongAns,
          localExactMode: 'english',
          localKeywords: negHesitateTile.data.localKeywords,
          localRequiredKeywords: negHesitate.requiredConcepts,
        }).status,
        `Invalid imperative "${wrongAns}" must fail`,
      ).toBe('incorrect');
    }

    // L2 Ex 7.1 negative imperative blank: "Don't" / "Do not" vs wrong auxiliaries / affirmative
    const ex7_1 = ALL_ENGLISH_U5_RUBRICS['en-q-u5-l2-ex7-1'];
    const ex7_1Tile = tileByQuestionId.get('en-q-u5-l2-ex7-1')!;
    for (const validAns of ['Do not', "Don't", "Don't open the window."]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: validAns,
          localExactMode: 'english',
          localKeywords: ex7_1Tile.data.localKeywords,
          localRequiredKeywords: ex7_1.requiredConcepts,
        }).status,
      ).toBe('correct');
    }
    for (const wrongAns of ['Do', "Aren't", "Isn't", "Haven't", "Doesn't"]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: wrongAns,
          localExactMode: 'english',
          localKeywords: ex7_1Tile.data.localKeywords,
          localRequiredKeywords: ex7_1.requiredConcepts,
        }).status,
      ).toBe('incorrect');
    }

    // L2 Ex 8 error corrections must reject unfixed mistakes
    const ex8_2 = ALL_ENGLISH_U5_RUBRICS['en-q-u5-l2-ex8-2'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Please, to modify your prototypes.',
        localExactMode: 'english',
        localRequiredKeywords: ex8_2.requiredConcepts,
      }).status,
    ).toBe('incorrect');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Please, modify your prototypes.',
        localExactMode: 'english',
        localRequiredKeywords: ex8_2.requiredConcepts,
      }).status,
    ).toBe('correct');

    const ex8_3 = ALL_ENGLISH_U5_RUBRICS['en-q-u5-l2-ex8-3'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: "Didn't explore ideas from only one person or point of view.",
        localExactMode: 'english',
        localRequiredKeywords: ex8_3.requiredConcepts,
      }).status,
    ).toBe('incorrect');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: "Don't explore ideas from only one person or point of view.",
        localExactMode: 'english',
        localRequiredKeywords: ex8_3.requiredConcepts,
      }).status,
    ).toBe('correct');

    // Negative & positive regressions for tightened Unit 5 rubrics (L1 Q1, L2 Ex 8.5, L5 Dlg 3)
    const u5L1Q1 = ALL_ENGLISH_U5_RUBRICS['en-q-u5-l1-read-1'];
    const u5L1Q1Tile = tileByQuestionId.get('en-q-u5-l1-read-1')!;
    for (const validAns of [
      u5L1Q1.modelAnswer,
      'Designers create buildings, phone apps, and daily schedules.',
      'They create things that are useful, easy to understand, and fun to use.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: validAns,
          localExactMode: 'english',
          localKeywords: u5L1Q1Tile.data.localKeywords,
          localRequiredKeywords: u5L1Q1.requiredConcepts,
        }).status,
        `Valid L1 Q1 answer "${validAns}" should grade correct`,
      ).toBe('correct');
    }
    for (const weakOrNeg of ['things', 'not useful', 'buildings']) {
      const res = evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: weakOrNeg,
        localExactMode: 'english',
        localKeywords: u5L1Q1Tile.data.localKeywords,
        localRequiredKeywords: u5L1Q1.requiredConcepts,
      });
      expect(res.status, `L1 Q1 loophole "${weakOrNeg}" must not grade correct`).not.toBe('correct');
      expect(res.score).toBeLessThan(1);
    }

    const u5L2Ex8_5 = ALL_ENGLISH_U5_RUBRICS['en-q-u5-l2-ex8-5'];
    const u5L2Ex8_5Tile = tileByQuestionId.get('en-q-u5-l2-ex8-5')!;
    for (const validAns of ['Eman, listen carefully.', 'Eman, listen to your teacher.', u5L2Ex8_5.modelAnswer]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: validAns,
          localExactMode: 'english',
          localKeywords: u5L2Ex8_5Tile.data.localKeywords,
          localRequiredKeywords: u5L2Ex8_5.requiredConcepts,
        }).status,
        `Valid L2 Ex 8.5 answer "${validAns}" should grade correct`,
      ).toBe('correct');
    }
    for (const wrongAns of ['Eman, listens carefully.', 'Do not listen.', 'Eman, to listen carefully.', 'listen']) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: wrongAns,
          localExactMode: 'english',
          localKeywords: u5L2Ex8_5Tile.data.localKeywords,
          localRequiredKeywords: u5L2Ex8_5.requiredConcepts,
        }).status,
        `Invalid L2 Ex 8.5 answer "${wrongAns}" must fail`,
      ).toBe('incorrect');
    }

    const u5L5Dlg3 = ALL_ENGLISH_U5_RUBRICS['en-q-u5-l5-dlg-3'];
    const u5L5Dlg3Tile = tileByQuestionId.get('en-q-u5-l5-dlg-3')!;
    for (const validAns of [
      u5L5Dlg3.modelAnswer,
      'Because a practical design is useful and solves real problems for people.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: validAns,
          localExactMode: 'english',
          localKeywords: u5L5Dlg3Tile.data.localKeywords,
          localRequiredKeywords: u5L5Dlg3.requiredConcepts,
        }).status,
        `Valid L5 Dlg 3 answer "${validAns}" should grade correct`,
      ).toBe('correct');
    }
    for (const weakOrNeg of ['people', 'It does not work.', 'useful']) {
      const res = evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: weakOrNeg,
        localExactMode: 'english',
        localKeywords: u5L5Dlg3Tile.data.localKeywords,
        localRequiredKeywords: u5L5Dlg3.requiredConcepts,
      });
      expect(res.status, `L5 Dlg 3 loophole "${weakOrNeg}" must not grade correct`).not.toBe('correct');
      expect(res.score).toBeLessThan(1);
    }

    // Negative & sparse-filler checks on both Unit 5 essays
    for (const essayId of ['en-q-u5-l6-review', 'en-q-u5-l6-para-design'] as const) {
      const rubric = ALL_ENGLISH_U5_RUBRICS[essayId];
      const tile = tileByQuestionId.get(essayId)!;

      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: 'First we defined the problem and built a simple prototype.',
          localExactMode: 'essayStructure',
          localKeywords: tile.data.localKeywords,
          localRequiredKeywords: rubric.requiredConcepts,
          minWordCount: 85,
        }).status,
      ).not.toBe('correct');

      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: Array(95).fill('banana').join(' '),
          localExactMode: 'essayStructure',
          localKeywords: tile.data.localKeywords,
          localRequiredKeywords: rubric.requiredConcepts,
          minWordCount: 85,
        }).status,
      ).toBe('incorrect');

      const sparseFiller = `First design thinking prototype ${Array(90).fill('banana').join(' ')}`;
      const sparseRes = evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: sparseFiller,
        localExactMode: 'essayStructure',
        localKeywords: tile.data.localKeywords,
        localRequiredKeywords: rubric.requiredConcepts,
        minWordCount: 85,
      });
      expect(sparseRes.status).not.toBe('correct');
      expect(sparseRes.score).toBeLessThan(1);
    }

    // Balanced inline MCQ key distribution and no unbroken run >= 3
    const inlineSeq: string[] = [];
    const inlineDist: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
    for (const lesson of u5Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'mcqQuestion') continue;
          const correct = tile.data.options.filter((o) => o.isCorrect);
          expect(correct).toHaveLength(1);
          inlineSeq.push(correct[0].id);
          inlineDist[correct[0].id] = (inlineDist[correct[0].id] ?? 0) + 1;
        }
      }
    }
    expect(inlineSeq).toHaveLength(20);
    expect(inlineDist).toEqual({ a: 5, b: 5, c: 5, d: 5 });
    expect(inlineSeq.join('')).not.toMatch(/([abcd])\1\1/);

    // CodeRabbit PR #58 regressions: reject "to try"/"to be" & Ch. 5 opposite answers
    const u5Ex7_2 = ALL_ENGLISH_U5_RUBRICS['en-q-u5-l2-ex7-2'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'to try',
        localExactMode: 'english',
        localRequiredKeywords: u5Ex7_2.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    const u5Ex7_3 = ALL_ENGLISH_U5_RUBRICS['en-q-u5-l2-ex7-3'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'to be',
        localExactMode: 'english',
        localRequiredKeywords: u5Ex7_3.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    const u5L4Q1 = ALL_ENGLISH_U5_RUBRICS['en-q-u5-l4-read-1'];
    for (const goodU5Q1 of [
      'Students threw less trash.',
      'Students showed more respect and did not throw more trash.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: goodU5Q1,
          localExactMode: 'english',
          localRequiredKeywords: u5L4Q1.requiredConcepts,
          localForbiddenKeywords: u5L4Q1.forbiddenConcepts,
        }).status,
      ).toBe('correct');
    }
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Students threw more trash.',
        localExactMode: 'english',
        localRequiredKeywords: u5L4Q1.requiredConcepts,
        localForbiddenKeywords: u5L4Q1.forbiddenConcepts,
      }).status,
    ).toBe('incorrect');

    const u5L4Q4 = ALL_ENGLISH_U5_RUBRICS['en-q-u5-l4-read-4'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'She was honest about her limits and did not give up on her team.',
        localExactMode: 'english',
        localRequiredKeywords: u5L4Q4.requiredConcepts,
        localForbiddenKeywords: u5L4Q4.forbiddenConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Her limits made her give up on the team.',
        localExactMode: 'english',
        localRequiredKeywords: u5L4Q4.requiredConcepts,
        localForbiddenKeywords: u5L4Q4.forbiddenConcepts,
      }).status,
    ).toBe('incorrect');
  });
});

const OFFICIAL_125_GLOSSARY_ENTRIES: ReadonlyArray<readonly [string, string]> = [
  ['Adjusting', 'changing something a little to make it better'],
  ['Advanced', 'very modern, developed, or complex'],
  ['Adventure stories', 'exciting journeys taken by brave characters'],
  ['Agriculture', 'field of growing food and farming'],
  ['AI (Artificial Intelligence)', 'allows it to make decisions and learn'],
  ['Ambition', 'strong desire to achieve something big'],
  ['Aware', 'knowing or noticing something'],
  ['Awkward', 'feeling uncomfortable or strange'],
  ['Background', 'where someone comes from'],
  ['Balance', 'keep things equal or in the right amount'],
  ['Behavior', 'way someone or something acts or responds'],
  ['Beliefs', 'ideas and principles that shape character'],
  ['Blame', 'someone is responsible for a mistake'],
  ['Bond', 'strong connection between people'],
  ['Brainstorm', 'come up with and share many different ideas'],
  ['Buddy', 'partner assigned to help someone feel welcome'],
  ['Calm', 'relaxed and not angry or upset'],
  ['Character', 'set of qualities and traits that make a person'],
  ['Climate', 'usual weather in a place'],
  ['Come up with', 'invent or think of an idea or plan'],
  ['Comic stories', 'funny stories full of humor'],
  ['Communicate', 'share thoughts, feelings, or ideas'],
  ['Compose', 'create or produce, such as music or poetry'],
  ['Confidence', 'feeling sure about your abilities'],
  ['Conflict', 'problem in a story'],
  ['Confused', 'feeling unsure or puzzled'],
  ['Connection', 'strong link or bond between people'],
  ['Courage', 'bravery to do something new, difficult, or scary'],
  ['Crazy', 'very unusual'],
  ['Creativity', 'producing or using unusual and original ideas'],
  ['Critically', 'thinking in a careful and thoughtful way'],
  ['Customize', 'change something to make it the way you want'],
  ['Debate', 'formal discussion with differing opinions'],
  ['Dedicated', 'very committed to a task or cause'],
  ['Depressing', 'something that makes you feel sad'],
  ['Deserve', 'be worthy of something because of what you did'],
  ['Design thinking', 'process used to solve problems by understanding users'],
  ['Determination', 'strong decision to achieve something'],
  ['Disappointed', "feeling sad when something doesn't work out"],
  ['Distraction', 'something that takes attention away'],
  ['Donations', 'money or gifts given to help a project'],
  ['Eco-friendly', 'not harmful to nature'],
  ['Emotions', 'internal feelings like happiness, sadness, anger, or fear'],
  ['Empathy', 'ability to understand and share the feelings'],
  ['Entertainment', 'fun activities like games or watching tv'],
  ['Expert', 'person who knows a lot about a specific subject'],
  ['Fables', 'short tales that teach a moral'],
  ['Face-to-face', 'talking to someone directly in person'],
  ['Fiction', 'stories made up with imaginary characters'],
  ['Focused', 'not easily distracted; paying close attention'],
  ['Folk stories', 'traditional stories that often contain lessons'],
  ['Frustrated', 'feeling annoyed or upset due to difficulty'],
  ['Gesture', 'movement or action that shows emotion or intent'],
  ['Global responsibility', 'caring for the earth and future generations'],
  ['Growth', 'process of developing or maturing personally'],
  ['Historical stories', 'stories based on real events from the past'],
  ['Honestly', 'always telling the truth'],
  ['Humans', 'people; men, women, and children'],
  ['Ideation', 'process of brainstorming or coming up with ideas'],
  ['Identity', 'who a person is, encompassing background, values'],
  ['In control', 'being able to manage your time and choices'],
  ['Individuality', 'quality that makes a person different from others'],
  ['Innovation', 'process of invention and improvement'],
  ['Initiative', 'taking action without waiting for others'],
  ['Instantly', 'without any delay'],
  ['Leader', 'person who guides or is in charge of a group'],
  ['Limits', 'point where something stops or cannot go further'],
  ['Make sense', 'logically correct and easy to understand'],
  ['Meaningful', 'important or valuable'],
  ['Mentally', 'related to the mind'],
  ['Misunderstanding', 'failure to understand correctly'],
  ['Modern', 'something new and advanced'],
  ['Moral', 'lesson related to what is right or wrong in behavior'],
  ['Natural fertilizers', 'materials used to help plants grow that come from nature'],
  ['Non-fiction', 'true stories based on real events and real characters'],
  ['Notice', 'see or become aware of something'],
  ['Notifications', 'alerts or messages from social media or digital apps'],
  ['Perfect', 'as good as possible; ideal'],
  ['Physical', 'related to the body'],
  ['Point of view', 'specific way of looking at or thinking about something'],
  ['Practical', 'effective, suitable, or useful in real situations'],
  ['Problem solvers', 'people who create useful things to solve issues'],
  ['Process', 'series of steps or actions taken to achieve a result'],
  ['Proposal', 'plan or suggestion for others to consider'],
  ['Prototype', 'simple model or drawing of a design used for testing'],
  ['Proud', 'feeling good about success'],
  ['Quit', "stop doing something because it's too hard"],
  ['Realize', 'become aware of something or understand a situation'],
  ['Recommendations', 'suggestions that something is good or suitable'],
  ['Reconnect', 'build a relationship again after distance or disagreement'],
  ['Research', 'looking for information about something'],
  ['Resolve', 'find a solution to a problem or conflict'],
  ['Respectful', 'showing care and regard for others'],
  ['Robot', 'machine that can move and perform tasks'],
  ['Schedule', 'list of planned activities and their times'],
  ['Screen time', 'total time a person spends looking at screens'],
  ['Scroll', 'move through social media or digital content'],
  ['Self-discovery', 'learning more about who you are'],
  ['Self-respect', 'learning to accept oneself'],
  ['Shared', 'given or used by more than one person'],
  ['Shiny', 'reflecting light; bright'],
  ['Shocked', 'feeling very surprised or upset'],
  ['Siblings', 'brothers and sisters'],
  ['Side effects', 'unexpected and usually unpleasant results'],
  ['Silence', 'absence of sound'],
  ['Smart', 'using technology wisely or being advanced'],
  ['Solution', 'way to solve a problem'],
  ['Spark', 'start or cause something to happen'],
  ['Special', 'valuable in a different way'],
  ['Sprint', 'fast process used to solve complex problems in a short time'],
  ['Strength', 'positive personal quality; ability to recover from difficulty'],
  ['Stressed', 'feeling worried or nervous'],
  ['Stuck', 'not able to continue reading, answering questions'],
  ['Stylish', 'attractive in a fashionable way'],
  ['Supportive', 'giving help or encouragement to others'],
  ['Symbol', 'sign of something else'],
  ['Talents', 'natural ability to do something well'],
  ['Tasks', 'jobs or actions that need to be done'],
  ['Unfair', 'not treating people in an equal way'],
  ['Unique', 'being the only one of its kind; different from others'],
  ['Useful', 'helpful for learning or completing work'],
  ['Values', 'beliefs and principles that guide how we live'],
  ['Various', 'many different kinds or types'],
  ['Weakness', 'lack of strength or energy'],
  ['Worth', 'good enough to deserve the time, effort, or money'],
];

describe('English Prep 3 Term 1 — Unit 6 (Why Do We Like Stories?) + Review 2 + Full Course Activation', () => {
  const u6Lessons: LessonPack[] = UNIT6_ENGLISH_PACK.lessons;

  it('defines 7 lessons (u6-l1..l6 + rev2-l1, order 32..38) with internal bidirectional chain, verified media, prose workedExamples, aligned dataTables, and passes validateCoursePack', () => {
    const expectedIds = [
      'en-p3t1-u6-l1',
      'en-p3t1-u6-l2',
      'en-p3t1-u6-l3',
      'en-p3t1-u6-l4',
      'en-p3t1-u6-l5',
      'en-p3t1-u6-l6',
      'en-p3t1-rev2-l1',
    ];
    expect(UNIT6_ENGLISH_PACK.id).toBe('en-p3t1-u6');
    expect(UNIT6_ENGLISH_PACK.number).toBe(6);
    expect(UNIT6_ENGLISH_PACK.title).toContain('Why Do We Like Stories?');
    expect(UNIT6_ENGLISH_PACK.mediaAssets ?? []).toHaveLength(10);
    expect(u6Lessons.map((l) => l.id)).toEqual(expectedIds);
    expect(u6Lessons.map((l) => l.order)).toEqual([32, 33, 34, 35, 36, 37, 38]);

    for (let i = 0; i < u6Lessons.length; i += 1) {
      const lesson = u6Lessons[i];
      expect(lesson.courseId).toBe('prep3-term1-english');
      expect(lesson.unitId).toBe('en-p3t1-u6');
      expect(lesson.coverImage).toBe('english/u6/cover-u6.jpg');
      expect(lesson.mediaAssets ?? []).toContain('english/u6/cover-u6.jpg');
      expect(lesson.prevLessonId).toBe(i === 0 ? undefined : expectedIds[i - 1]);
      expect(lesson.nextLessonId).toBe(
        i === u6Lessons.length - 1 ? undefined : expectedIds[i + 1],
      );

      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'workedExample') {
            expect((tile as { trackProgress?: unknown }).trackProgress).toBeUndefined();
            expect(tile.data.formulaMode).toBe('prose');
            expect(tile.data.dir).toBe('auto');
          }
          if (tile.type === 'dataTable') {
            for (const row of tile.data.rows) {
              expect(
                row.length,
                `dataTable ${tile.id} row length must equal headers length`,
              ).toBe(tile.data.headers.length);
            }
          }
        }
      }
    }

    expect(validateCoursePack(ENGLISH_PREP3_TERM1_PACK)).toEqual([]);
  });

  it('enforces safe <= 64 char ASCII IDs and global uniqueness across ALL 6 units (39 lessons, 180 exam items, flashcards, rubrics, reflectionKeys)', () => {
    const seenLesson = new Set<string>();
    const seenSection = new Set<string>();
    const seenTile = new Set<string>();
    const seenFlashcard = new Set<string>();
    const seenExam = new Set<string>();
    const seenRubricKeys = new Set<string>();
    const seenReflectionKeys = new Set<string>();

    expect(ENGLISH_PREP3_TERM1_PACK.units).toHaveLength(6);
    for (const unit of ENGLISH_PREP3_TERM1_PACK.units) {
      expect(isSafeCurriculumId(unit.id)).toBe(true);
      for (const lesson of unit.lessons) {
        expect(isSafeCurriculumId(lesson.id)).toBe(true);
        expect(lesson.id.length).toBeLessThanOrEqual(64);
        expect(seenLesson.has(lesson.id), `Duplicate lesson id ${lesson.id}`).toBe(false);
        seenLesson.add(lesson.id);

        for (const section of lesson.sections) {
          expect(isSafeCurriculumId(section.id)).toBe(true);
          expect(section.id.length).toBeLessThanOrEqual(64);
          expect(seenSection.has(section.id), `Duplicate section id ${section.id}`).toBe(false);
          seenSection.add(section.id);

          for (const tile of section.tiles) {
            expect(isSafeBlockId(tile.id)).toBe(true);
            expect(tile.id.length).toBeLessThanOrEqual(64);
            expect(seenTile.has(tile.id), `Duplicate tile id ${tile.id}`).toBe(false);
            seenTile.add(tile.id);

            if (tile.type === 'shortAnswer') {
              if (tile.data.questionId) {
                expect(isSafeBlockId(tile.data.questionId)).toBe(true);
                expect(tile.data.questionId.length).toBeLessThanOrEqual(64);
              }
              if (tile.data.reflectionKey) {
                expect(isSafeBlockId(tile.data.reflectionKey)).toBe(true);
                expect(tile.data.reflectionKey.length).toBeLessThanOrEqual(64);
                expect(
                  seenReflectionKeys.has(tile.data.reflectionKey),
                  `Duplicate reflectionKey ${tile.data.reflectionKey}`,
                ).toBe(false);
                seenReflectionKeys.add(tile.data.reflectionKey);
              }
            }
          }
        }
      }
    }

    expect(seenLesson.size).toBe(39);

    for (const fc of ALL_ENGLISH_FLASHCARDS) {
      expect(isSafeBlockId(fc.id)).toBe(true);
      expect(fc.id.length).toBeLessThanOrEqual(64);
      expect(seenFlashcard.has(fc.id), `Duplicate flashcard id ${fc.id}`).toBe(false);
      seenFlashcard.add(fc.id);
    }

    expect(FULL_ENGLISH_EXAM_BANK).toHaveLength(180);
    for (const q of FULL_ENGLISH_EXAM_BANK) {
      expect(isSafeBlockId(q.id)).toBe(true);
      expect(q.id.length).toBeLessThanOrEqual(64);
      expect(seenExam.has(q.id), `Duplicate exam id ${q.id}`).toBe(false);
      seenExam.add(q.id);
    }

    for (const [key, rubric] of Object.entries(ALL_ENGLISH_RUBRICS)) {
      expect(rubric.questionId).toBe(key);
      expect(isSafeBlockId(key)).toBe(true);
      expect(key.length).toBeLessThanOrEqual(64);
      expect(seenRubricKeys.has(key), `Duplicate rubric key ${key}`).toBe(false);
      seenRubricKeys.add(key);
    }
  });

  it('preserves authentic Ministry Unit 6 & Review 2 content: Stories, Ali & Omar Reported Speech fading, The Clever Fox, Story Ch. 6, The Dog and his Shadow, Sarah & Ahmed schedules, and Nancy growing food', () => {
    const [l1, l2, l3, l4, l5, l6, rev2] = u6Lessons;

    // L1: Stories shape our Thinking + Arabic-led opener
    const l1Json = JSON.stringify(l1);
    for (const kw of [
      'Stories shape our Thinking',
      'various',
      'emotional',
      'moral',
      'points of view',
      'empathy',
      'conflicts',
      'critically',
      'spark',
      'mentally',
      'aware',
      'en-ref-u6-stories-opener',
    ]) {
      expect(l1Json, `U6 L1 missing "${kw}"`).toContain(kw);
    }
    const openerTile = l1.sections[0].tiles.find(
      (t) => t.type === 'shortAnswer' && t.data.reflectionKey === 'en-ref-u6-stories-opener',
    );
    expect(openerTile).toBeDefined();
    expect(openerTile!.trackProgress).toBe(false);
    if (openerTile!.type === 'shortAnswer') {
      expect(openerTile!.data.dir).toBe('auto');
      expect(openerTile!.data.ungraded).toBe(true);
    }

    // L2: Ali & Omar debate + Reported Speech fading
    const l2Json = JSON.stringify(l2);
    for (const kw of [
      'Ali',
      'Omar',
      'class debate',
      'honestly',
      'unfair',
      'stuck',
      'recommendations',
      'Reported',
      'that day',
      'previous day',
      'following day',
      'Sama',
      'Rody',
      'Abdulrahman',
      'Ayman',
      'Rodayna',
      'Sohag',
      'Dahab',
    ]) {
      expect(l2Json, `U6 L2 missing "${kw}"`).toContain(kw);
    }
    const l2GrammarSec = l2.sections.find((s) => s.title.includes('Reported Speech'));
    expect(l2GrammarSec).toBeDefined();
    const ruleIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'richText');
    const tableIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'dataTable');
    const workedIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'workedExample');
    const orderIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'orderFlowBuilder');
    const sortIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'sortingBuckets');
    const bugIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'spotBug');
    const mcqIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'mcqQuestion');
    const shortIdx = l2GrammarSec!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(ruleIdx).toBeGreaterThanOrEqual(0);
    expect(tableIdx).toBeGreaterThan(ruleIdx);
    expect(workedIdx).toBeGreaterThan(tableIdx);
    expect(orderIdx).toBeGreaterThan(workedIdx);
    expect(sortIdx).toBeGreaterThan(workedIdx);
    expect(bugIdx).toBeGreaterThan(workedIdx);
    expect(mcqIdx).toBeGreaterThan(bugIdx);
    expect(shortIdx).toBeGreaterThan(bugIdx);

    // L3: Elements of A Story & The Clever Fox
    const l3Json = JSON.stringify(l3);
    for (const kw of [
      'The Clever Fox',
      'Fiction',
      'Non-fiction',
      'Folk stories',
      'Adventure stories',
      'Comic stories',
      'Historical stories',
      'Fables',
      'Setting',
      'Characters',
      'Conflict',
      'Solution',
      'Climax',
      'Beginning',
      'Middle',
      'End',
    ]) {
      expect(l3Json, `U6 L3 missing "${kw}"`).toContain(kw);
    }

    // L4: Story Ch. 6 — Looking Forward
    const l4Json = JSON.stringify(l4);
    for (const kw of [
      'Chapter Six',
      'Looking Forward',
      'Zeina',
      'president of the student council',
      'ambition',
      'special',
      'symbol',
      'courage',
      'Small ideas can lead to big changes',
    ]) {
      expect(l4Json, `U6 L4 missing "${kw}"`).toContain(kw);
    }

    // L5: Let's Talk — Sarah & Amal, Pass the Microphone Game, Learner A / B (no Student A/B)
    const l5Json = JSON.stringify(l5);
    for (const kw of [
      'Sarah',
      'Amal',
      'Pass the Microphone Game',
      'Learner A',
      'Learner B',
      'Conversation Tip',
      'Real Talk Tip',
    ]) {
      expect(l5Json, `U6 L5 missing "${kw}"`).toContain(kw);
    }
    expect(l5Json).not.toContain('Student A');
    expect(l5Json).not.toContain('Student B');

    // L6: The Dog and his Shadow + Assessment Corner + reflectionRecall
    const l6Json = JSON.stringify(l6);
    for (const kw of [
      'The Dog and his Shadow',
      'bone',
      'mouth',
      'bridge',
      'stream',
      'greedy',
      'barked',
      'Writing a Story',
      'Assessment Corner',
      'sparked',
      'responded',
      'aware',
      'conflicts',
      'brave knight',
      'Self-Reflection',
    ]) {
      expect(l6Json, `U6 L6 missing "${kw}"`).toContain(kw);
    }
    const closingRecall = l6.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'reflectionRecall');
    expect(closingRecall?.type).toBe('reflectionRecall');
    if (closingRecall?.type === 'reflectionRecall') {
      expect(closingRecall.data.reflectionKey).toBe('en-ref-u6-stories-opener');
    }

    // Independent workedExample in L6 must NOT leak "The Dog and his Shadow" or Assessment Corner answers
    const l6Write = l6.sections.find((s) => s.id === 'en-p3t1-u6-l6-s2')!;
    const workedTile = l6Write.tiles.find((t) => t.type === 'workedExample');
    expect(workedTile).toBeDefined();
    expect(JSON.stringify(workedTile).toLowerCase()).not.toContain('dog and his shadow');
    expect(JSON.stringify(workedTile).toLowerCase()).not.toContain('greedy');
    const dog6Idx = l6Write.tiles.findIndex((t) => t.id === 'en-t-u6-l6-s2-dog-6');
    const dogKeyIdx = l6Write.tiles.findIndex((t) => t.id === 'en-t-u6-l6-s2-dog-key');
    expect(dog6Idx).toBeGreaterThanOrEqual(0);
    expect(dogKeyIdx).toBeGreaterThan(dog6Idx);

    // Review 2: Sarah, Sandy & Basma, Teens & Screens, Ahmed, Nancy growing food, Balance Technology essay
    const rev2Json = JSON.stringify(rev2);
    for (const kw of [
      'Review 2',
      'six hours',
      'one hour on weekdays',
      'play basketball',
      'Sandy',
      'Basma',
      'eco-friendly fertilizers',
      'Today’s teenagers are growing up in a world controlled by screens',
      'Ahmed',
      'math for two hours',
      'reduces stress',
      'unfair',
      'full of',
      'growing food',
      'A Short Story: The Day I Learned to Balance Technology and Life',
    ]) {
      expect(rev2Json, `Review 2 missing "${kw}"`).toContain(kw);
    }
  });

  it('enforces strict BiDi directions and zero Arabic text inside dir: "ltr" prose/table/prompt bodies across Unit 6 + Review 2', () => {
    const ltrCheckedTypes = new Set([
      'dataTable',
      'sortingBuckets',
      'matchingPairs',
      'orderFlowBuilder',
      'spotBug',
      'mcqQuestion',
      'shortAnswer',
    ]);
    const startsWithArabicRe = /^\s*[\u0600-\u06FF]/;
    const hasArabicRe = /[\u0600-\u06FF]/;

    let ltrTileCount = 0;
    for (const lesson of u6Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'accordion' || tile.type === 'flashcards') {
            expect(tile.data.dir, `Mixed tile ${tile.id} (${tile.type}) must specify dir: 'auto'`).toBe('auto');
            continue;
          }
          if (tile.type === 'shortAnswer' && startsWithArabicRe.test(tile.data.prompt)) {
            expect(
              tile.data.dir,
              `Arabic-opening shortAnswer ${tile.id} must NOT use dir: 'ltr'`,
            ).not.toBe('ltr');
            continue;
          }
          if (ltrCheckedTypes.has(tile.type)) {
            const dir = (tile.data as { dir?: string }).dir;
            expect(dir, `Tile ${tile.id} (${tile.type}) must specify dir: 'ltr'`).toBe('ltr');
            ltrTileCount += 1;
          }

          const tileDir = (tile.data as { dir?: string }).dir;
          if (tileDir === 'ltr') {
            if (tile.type === 'richText') {
              expect(
                hasArabicRe.test(tile.data.body) || hasArabicRe.test(tile.data.heading ?? ''),
                `dir:'ltr' richText ${tile.id} must not contain Arabic text`,
              ).toBe(false);
            } else if (tile.type === 'dataTable') {
              const tableText = [
                tile.data.heading ?? '',
                ...tile.data.headers,
                ...tile.data.rows.flat(),
              ].join(' ');
              expect(
                hasArabicRe.test(tableText),
                `dir:'ltr' dataTable ${tile.id} must not contain Arabic text`,
              ).toBe(false);
            } else if (tile.type === 'checklist') {
              const chkText = [
                tile.data.heading ?? '',
                ...tile.data.items.map((i) => i.text),
              ].join(' ');
              expect(
                hasArabicRe.test(chkText),
                `dir:'ltr' checklist ${tile.id} must not contain Arabic text`,
              ).toBe(false);
            } else if (tile.type === 'shortAnswer') {
              const saText = [
                tile.data.prompt,
                tile.data.placeholder ?? '',
                tile.data.hint ?? '',
              ].join(' ');
              expect(
                hasArabicRe.test(saText),
                `dir:'ltr' shortAnswer ${tile.id} prompt/placeholder/hint must not contain Arabic text`,
              ).toBe(false);
            } else if (tile.type === 'mcqQuestion') {
              const mcqText = [
                tile.data.question,
                ...tile.data.options.map((o) => o.text),
              ].join(' ');
              expect(
                hasArabicRe.test(mcqText),
                `dir:'ltr' mcqQuestion ${tile.id} question/options must not contain Arabic text`,
              ).toBe(false);
            }
          }
        }
      }
    }
    expect(ltrTileCount).toBeGreaterThanOrEqual(55);

    for (const q of UNIT6_ENGLISH_EXAM_BANK) {
      expect(q.dir, `Exam question ${q.id} must specify dir: 'ltr'`).toBe('ltr');
    }
  });

  it('covers 100% of ALL 125 official Ministry Glossary entries across ALL_ENGLISH_FLASHCARDS (Units 1–6)', () => {
    expect(ALL_ENGLISH_U6_FLASHCARDS.length).toBeGreaterThanOrEqual(24);
    expect(OFFICIAL_125_GLOSSARY_ENTRIES).toHaveLength(125);

    const byTerm = new Map<string, typeof ALL_ENGLISH_FLASHCARDS>();
    for (const fc of ALL_ENGLISH_FLASHCARDS) {
      const key = fc.termEn.toLowerCase().trim();
      const arr = byTerm.get(key) ?? [];
      arr.push(fc);
      byTerm.set(key, arr);
    }

    for (const [term, defSnippet] of OFFICIAL_125_GLOSSARY_ENTRIES) {
      const cards = byTerm.get(term.toLowerCase());
      expect(cards?.length ?? 0, `Missing Glossary flashcard for "${term}"`).toBeGreaterThanOrEqual(1);
      const matchedDef = cards!.some((c) => c.definition.toLowerCase().includes(defSnippet));
      expect(
        matchedDef,
        `Glossary term "${term}" definition must contain "${defSnippet}" (got: ${cards!.map((c) => c.definition).join(' | ')})`,
      ).toBe(true);
    }
  });

  it('has exactly 30 unique exam items in UNIT6_ENGLISH_EXAM_BANK (24 balanced non-cyclic MCQs 6a/6b/6c/6d + 3 matching + 3 sorting) covering all 7 lessons', () => {
    expect(UNIT6_ENGLISH_EXAM_BANK).toHaveLength(30);
    const mcqs = UNIT6_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'mcq');
    const matching = UNIT6_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'matching');
    const sorting = UNIT6_ENGLISH_EXAM_BANK.filter((q) => q.kind === 'sorting');

    expect(mcqs).toHaveLength(24);
    expect(matching).toHaveLength(3);
    expect(sorting).toHaveLength(3);

    const correctSeq: string[] = [];
    const correctDistribution: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
    const validSectionsByLesson = new Map<string, Set<string>>();
    for (const lesson of u6Lessons) {
      validSectionsByLesson.set(lesson.id, new Set(lesson.sections.map((s) => s.id)));
    }

    const coveredLessons = new Set<string>();
    for (const q of UNIT6_ENGLISH_EXAM_BANK) {
      coveredLessons.add(q.lessonId);
      const secSet = validSectionsByLesson.get(q.lessonId);
      expect(secSet, `Unknown lessonId ${q.lessonId} on ${q.id}`).toBeDefined();
      expect(secSet!.has(q.sectionId), `Unknown sectionId ${q.sectionId} on ${q.id}`).toBe(true);
      expect(q.sourceTag?.trim().length).toBeGreaterThan(3);
      expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);

      if (q.kind === 'mcq') {
        expect(q.options).toHaveLength(4);
        const correct = q.options.filter((o) => o.isCorrect);
        expect(correct).toHaveLength(1);
        correctSeq.push(correct[0].id);
        correctDistribution[correct[0].id] = (correctDistribution[correct[0].id] ?? 0) + 1;
        for (const opt of q.options) {
          expect(opt.feedback.trim().length).toBeGreaterThanOrEqual(25);
        }
      } else if (q.kind === 'matching') {
        expect(q.pairs.length).toBeGreaterThanOrEqual(3);
      } else if (q.kind === 'sorting') {
        expect(q.buckets.length).toBeGreaterThanOrEqual(2);
        expect(q.items.length).toBeGreaterThanOrEqual(4);
        const bucketIds = new Set(q.buckets.map((b) => b.id));
        for (const item of q.items) {
          expect(bucketIds.has(item.bucketId)).toBe(true);
        }
      }
    }

    expect(correctDistribution).toEqual({ a: 6, b: 6, c: 6, d: 6 });
    expect(correctSeq.join('')).not.toBe('abcd'.repeat(6));
    expect(correctSeq.join('')).not.toContain('abcdabcd');
    expect(correctSeq.join('')).not.toMatch(/([abcd])\1/);
    expect(coveredLessons).toEqual(new Set(u6Lessons.map((l) => l.id)));
  });

  it('maintains strict parity between Unit 6 + Review 2 graded shortAnswer tiles and ALL_ENGLISH_U6_RUBRICS, uncontracted keywords, non-leaking hints, Reported Speech & Essay grading, and balanced inline MCQs', () => {
    const referencedRubricIds = new Set<string>();
    const essayRubricIds: string[] = [];
    const tileByQuestionId = new Map<
      string,
      Extract<LessonPack['sections'][number]['tiles'][number], { type: 'shortAnswer' }>
    >();

    for (const lesson of u6Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'shortAnswer' || tile.data.ungraded) continue;

          const qId = tile.data.questionId;
          expect(qId, `Graded shortAnswer ${tile.id} must define questionId`).toBeTruthy();
          tileByQuestionId.set(qId!, tile);
          const rubric = ALL_ENGLISH_U6_RUBRICS[qId!];
          expect(rubric, `Missing rubric for ${qId}`).toBeDefined();
          expect(rubric.courseId).toBe('prep3-term1-english');
          expect(rubric.lessonId).toBe(lesson.id);
          expect(rubric.sectionId).toBe(section.id);
          expect(rubric.modelAnswer.trim().length).toBeGreaterThan(0);
          expect(rubric.requiredConcepts.length).toBeGreaterThanOrEqual(1);
          referencedRubricIds.add(qId!);
          expect(['english', 'essayStructure']).toContain(tile.data.localExactMode);
          expect(tile.data.localRequiredKeywords).toEqual(rubric.requiredConcepts);
          expect(tile.data.localForbiddenKeywords).toEqual(rubric.forbiddenConcepts);
          expect(tile.data.modelAnswer).toBe(rubric.modelAnswer);

          if (tile.data.localExactMode === 'english') {
            expect(rubric.gradingPolicy).toBe('englishGrammar');
            const reqKws = tile.data.localRequiredKeywords ?? [];
            expect(reqKws.length).toBeGreaterThan(0);

            for (const kw of [
              ...(tile.data.localKeywords ?? []),
              ...reqKws,
              ...(tile.data.localForbiddenKeywords ?? []),
            ]) {
              expect(
                CONTRACTION_RE.test(kw),
                `Keyword "${kw}" on ${qId} must use uncontracted canonical form`,
              ).toBe(false);
            }

            for (const [label, fieldText] of [
              ['Hint', tile.data.hint],
              ['Placeholder', tile.data.placeholder],
            ] as const) {
              if (!fieldText) continue;
              const normField = normalizeSimpleEnglish(fieldText);
              if (tile.data.modelAnswer) {
                const normModel = normalizeSimpleEnglish(tile.data.modelAnswer);
                if (normModel.length >= 4) {
                  expect(
                    normField.includes(normModel),
                    `${label} on ${qId} leaks literal modelAnswer "${tile.data.modelAnswer}"`,
                  ).toBe(false);
                }
              }
              for (const spec of reqKws) {
                for (const alt of spec.split('|')) {
                  const normAlt = normalizeSimpleEnglish(alt);
                  if (normAlt.length >= 4) {
                    expect(
                      normField.includes(normAlt),
                      `${label} on ${qId} leaks required keyword "${alt}"`,
                    ).toBe(false);
                  }
                }
              }
            }

            const evalRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-english',
              answer: rubric.modelAnswer,
              localExactMode: 'english',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              localForbiddenKeywords: tile.data.localForbiddenKeywords,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              evalRes.status,
              `modelAnswer failed local english check for ${qId}: ${evalRes.feedback}`,
            ).toBe('correct');

            for (const formula of rubric.acceptedFormulas ?? []) {
              const acceptedRes = evaluateShortAnswerLocally({
                courseId: 'prep3-term1-english',
                answer: formula,
                localExactMode: 'english',
                localKeywords: tile.data.localKeywords,
                localRequiredKeywords: tile.data.localRequiredKeywords,
                localForbiddenKeywords: tile.data.localForbiddenKeywords,
                modelAnswer: tile.data.modelAnswer,
              });
              expect(
                acceptedRes.status,
                `acceptedFormula "${formula}" failed local english check for ${qId}: ${acceptedRes.feedback}`,
              ).toBe('correct');
            }
          }

          if (tile.data.localExactMode === 'essayStructure') {
            essayRubricIds.push(qId!);
            expect(rubric.gradingPolicy).toBe('essay');
            expect(tile.data.minWordCount).toBe(85);
            expect(tile.data.reflectionKey).toBeTruthy();
            expect(
              section.tiles.some((sibling) => sibling.type === 'checklist'),
              `Essay section ${section.id} must include a paired checklist tile`,
            ).toBe(true);

            const wc = rubric.modelAnswer.trim().split(/\s+/).length;
            expect(wc, `Essay modelAnswer word count for ${qId} should be ~100–125`).toBeGreaterThanOrEqual(100);
            expect(wc, `Essay modelAnswer word count for ${qId} should be ~100–125`).toBeLessThanOrEqual(125);

            const evalRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-english',
              answer: rubric.modelAnswer,
              localExactMode: 'essayStructure',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              localForbiddenKeywords: tile.data.localForbiddenKeywords,
              minWordCount: tile.data.minWordCount,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              evalRes.status,
              `Essay modelAnswer failed local essayStructure check for ${qId}: ${evalRes.feedback}`,
            ).toBe('correct');
          }
        }
      }
    }

    expect(new Set(Object.keys(ALL_ENGLISH_U6_RUBRICS))).toEqual(referencedRubricIds);
    expect(essayRubricIds).toEqual(
      expect.arrayContaining(['en-q-u6-l6-story', 'en-q-rev2-story']),
    );

    // Reported Speech backshift & negative polarity checks
    const rsEx6_1 = ALL_ENGLISH_U6_RUBRICS['en-q-u6-l2-ex6-1'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Sara said that she would visit her grandmother the following day.',
        localExactMode: 'english',
        localRequiredKeywords: rsEx6_1.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: "Sara said that she'd visit her grandmother the day after.",
        localExactMode: 'english',
        localRequiredKeywords: rsEx6_1.requiredConcepts,
      }).status,
    ).toBe('correct');
    for (const bad of [
      'Sara said that she will visit her grandmother tomorrow.',
      'Sara said that I would visit my grandmother the following day.',
      'Sara said that she would not visit her grandmother the following day.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: bad,
          localExactMode: 'english',
          localRequiredKeywords: rsEx6_1.requiredConcepts,
        }).status,
        `Unshifted or negated Reported Speech "${bad}" must not grade correct`,
      ).not.toBe('correct');
    }

    const rsNeg = ALL_ENGLISH_U6_RUBRICS['en-q-u6-l2-neg-1'];
    for (const good of [
      'Tarek said that he had not finished the novel the previous day.',
      "Tarek said he hadn't finished the novel the day before.",
      "Tarek said that he didn't finish the novel the previous day.",
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: good,
          localExactMode: 'english',
          localRequiredKeywords: rsNeg.requiredConcepts,
        }).status,
        `Valid negative reported speech "${good}" should pass`,
      ).toBe('correct');
    }
    for (const bad of [
      'Tarek said that he had finished the novel the previous day.',
      'Tarek said that he did not finish the novel yesterday.',
      'Tarek said I had not finished the novel the previous day.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: bad,
          localExactMode: 'english',
          localRequiredKeywords: rsNeg.requiredConcepts,
        }).status,
        `Polarity/shift error "${bad}" must not grade correct`,
      ).not.toBe('correct');
    }

    const ex7_1 = ALL_ENGLISH_U6_RUBRICS['en-q-u6-l2-ex7-1'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Ayman told Rodayna that she could go shopping.',
        localExactMode: 'english',
        localRequiredKeywords: ex7_1.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Ayman said Rodayna she could go shopping.',
        localExactMode: 'english',
        localRequiredKeywords: ex7_1.requiredConcepts,
      }).status,
    ).not.toBe('correct');

    // Loophole regression checks on tightened Unit 6 & Review 2 open-ended rubrics
    const u6Read1 = ALL_ENGLISH_U6_RUBRICS['en-q-u6-l1-read-1'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'think',
        localExactMode: 'english',
        localRequiredKeywords: u6Read1.requiredConcepts,
      }).status,
    ).not.toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Stories build empathy and spark our imagination.',
        localExactMode: 'english',
        localRequiredKeywords: u6Read1.requiredConcepts,
      }).status,
    ).toBe('correct');

    const rev2Dlg2 = ALL_ENGLISH_U6_RUBRICS['en-q-rev2-l1-dlg-2'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Yes, it distracts me.',
        localExactMode: 'english',
        localRequiredKeywords: rev2Dlg2.requiredConcepts,
      }).status,
    ).toBe('incorrect');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Not really, because I manage my screen time.',
        localExactMode: 'english',
        localRequiredKeywords: rev2Dlg2.requiredConcepts,
      }).status,
    ).toBe('correct');

    const rev2StoryA2 = ALL_ENGLISH_U6_RUBRICS['en-q-rev2-story-a2'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'honest',
        localExactMode: 'english',
        localRequiredKeywords: rev2StoryA2.requiredConcepts,
      }).status,
    ).not.toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Being honest about her limits builds trust and makes her a stronger leader.',
        localExactMode: 'english',
        localRequiredKeywords: rev2StoryA2.requiredConcepts,
      }).status,
    ).toBe('correct');

    // Fix Round 1 regressions: Yes/No dialog question, prompt-echo prevention in READ5 & L5 Q3, and Blank 4 masking
    const rev2Dlg3 = ALL_ENGLISH_U6_RUBRICS['en-q-rev2-l1-dlg-3'];
    for (const validYesNo of [
      rev2Dlg3.modelAnswer,
      'Is a schedule important?',
      'Is the schedule important?',
      'Is your schedule important?',
      'Is following a schedule important?',
      'A schedule? Is it important?',
      'Would it help you stay focused?',
      'Is it important to follow a schedule?',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: validYesNo,
          localExactMode: 'english',
          localRequiredKeywords: rev2Dlg3.requiredConcepts,
          localForbiddenKeywords: rev2Dlg3.forbiddenConcepts,
        }).status,
        `Valid Yes/No question "${validYesNo}" should grade correct`,
      ).toBe('correct');
    }
    for (const invalidDlg3 of [
      'Why is it important?',
      'How does it help?',
      'It is important.',
      'A schedule is important.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: invalidDlg3,
          localExactMode: 'english',
          localRequiredKeywords: rev2Dlg3.requiredConcepts,
          localForbiddenKeywords: rev2Dlg3.forbiddenConcepts,
        }).status,
        `Invalid Wh/statement "${invalidDlg3}" must NOT grade correct`,
      ).not.toBe('correct');
    }

    const u6Ex5_3 = ALL_ENGLISH_U6_RUBRICS['en-q-u6-l2-ex5-3'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'guessed / needed',
        localExactMode: 'english',
        localRequiredKeywords: u6Ex5_3.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'needed / guessed',
        localExactMode: 'english',
        localRequiredKeywords: u6Ex5_3.requiredConcepts,
      }).status,
    ).toBe('incorrect');

    const u6Ex6_4 = ALL_ENGLISH_U6_RUBRICS['en-q-u6-l2-ex6-4'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Malak told me that she could help me with my project.',
        localExactMode: 'english',
        localRequiredKeywords: u6Ex6_4.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Malak said that she could help you with my project.',
        localExactMode: 'english',
        localRequiredKeywords: u6Ex6_4.requiredConcepts,
      }).status,
    ).not.toBe('correct');

    const u6L3Read = ALL_ENGLISH_U6_RUBRICS['en-q-u6-l3-read-q'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'She was sad because the cheese fell down when she opened her beak.',
        localExactMode: 'english',
        localRequiredKeywords: u6L3Read.requiredConcepts,
        localForbiddenKeywords: u6L3Read.forbiddenConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'The fox and the crow shared the cheese happily.',
        localExactMode: 'english',
        localRequiredKeywords: u6L3Read.requiredConcepts,
        localForbiddenKeywords: u6L3Read.forbiddenConcepts,
      }).status,
    ).toBe('incorrect');

    const rev2Read4 = ALL_ENGLISH_U6_RUBRICS['en-q-rev2-l1-read-4'];
    for (const r4Good of [
      'They might feel tired because it harms their mental health.',
      'They might feel tired and stressed because they do not sleep well.',
      'They might feel tired and less energetic because too much screen time harms sleep routines.',
      'They feel unfocused because screen time does not improve mental health.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: r4Good,
          localExactMode: 'english',
          localRequiredKeywords: rev2Read4.requiredConcepts,
          localForbiddenKeywords: rev2Read4.forbiddenConcepts,
        }).status,
      ).toBe('correct');
    }

    const rev2Read5 = ALL_ENGLISH_U6_RUBRICS['en-q-rev2-l1-read-5'];
    for (const r5Good of [
      'They will get bad grades.',
      'They will get low grades and bad health.',
      'They will waste time, hurt their grades, and lose focus on real-life activities.',
      'It is not true that uncontrolled technology does no harm: it causes poor grades and health problems.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: r5Good,
          localExactMode: 'english',
          localRequiredKeywords: rev2Read5.requiredConcepts,
          localForbiddenKeywords: rev2Read5.forbiddenConcepts,
        }).status,
      ).toBe('correct');
    }
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Nothing bad will happen if students do not control technology.',
        localExactMode: 'english',
        localRequiredKeywords: rev2Read5.requiredConcepts,
        localForbiddenKeywords: rev2Read5.forbiddenConcepts,
      }).status,
    ).toBe('incorrect');

    const u6L5Q3 = ALL_ENGLISH_U6_RUBRICS['en-q-u6-l5-dlg-3'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Yes, because conflicts make stories exciting and teach us to solve difficult situations.',
        localExactMode: 'english',
        localRequiredKeywords: u6L5Q3.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'No, conflicts are not important to learn from.',
        localExactMode: 'english',
        localRequiredKeywords: u6L5Q3.requiredConcepts,
      }).status,
    ).not.toBe('correct');

    const dog4Tile = tileByQuestionId.get('en-q-u6-l6-dog-4')!;
    expect(dog4Tile.data.prompt.toLowerCase()).not.toContain('bridge');

    // Negative & sparse-filler checks on both Unit 6 + Review 2 essays
    for (const essayId of ['en-q-u6-l6-story', 'en-q-rev2-story'] as const) {
      const rubric = ALL_ENGLISH_U6_RUBRICS[essayId];
      const tile = tileByQuestionId.get(essayId)!;

      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: 'First I put my phone away and read a short story.',
          localExactMode: 'essayStructure',
          localKeywords: tile.data.localKeywords,
          localRequiredKeywords: rubric.requiredConcepts,
          minWordCount: 85,
        }).status,
      ).not.toBe('correct');

      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: Array(95).fill('banana').join(' '),
          localExactMode: 'essayStructure',
          localKeywords: tile.data.localKeywords,
          localRequiredKeywords: rubric.requiredConcepts,
          minWordCount: 85,
        }).status,
      ).toBe('incorrect');

      const sparseFiller = `First conflict moral phone balance ${Array(90).fill('banana').join(' ')}`;
      const sparseRes = evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: sparseFiller,
        localExactMode: 'essayStructure',
        localKeywords: tile.data.localKeywords,
        localRequiredKeywords: rubric.requiredConcepts,
        minWordCount: 85,
      });
      expect(sparseRes.status).not.toBe('correct');
      expect(sparseRes.score).toBeLessThan(1);
    }

    // Balanced inline MCQ key distribution across Unit 6 + Review 2
    const inlineSeq: string[] = [];
    const inlineDist: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
    for (const lesson of u6Lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'mcqQuestion') continue;
          const correct = tile.data.options.filter((o) => o.isCorrect);
          expect(correct).toHaveLength(1);
          inlineSeq.push(correct[0].id);
          inlineDist[correct[0].id] = (inlineDist[correct[0].id] ?? 0) + 1;
        }
      }
    }
    expect(inlineSeq).toHaveLength(28);
    expect(inlineDist).toEqual({ a: 7, b: 7, c: 7, d: 7 });
    expect(inlineSeq.join('')).not.toMatch(/([abcd])\1\1/);
  });

  it('activates prep3-term1-english live in COURSE_CATALOG, registry, COURSE_RUBRICS, continuous 39-lesson chain, and zero banned terms', () => {
    const manifest = COURSE_CATALOG.find((c) => c.id === 'prep3-term1-english');
    expect(manifest).toMatchObject({
      id: 'prep3-term1-english',
      gradeId: 'prep-3',
      termId: 'term-1',
      subjectId: 'english',
      status: 'available',
      access: 'free',
      unitsCount: 6,
      lessonsCount: 39,
      quizCount: 180,
      packId: 'prep3-term1-english',
    });

    const registered = getCoursePackById('prep3-term1-english');
    expect(registered?.id).toBe('prep3-term1-english');
    expect(getAllUnits('prep3-term1-english')).toHaveLength(6);

    const allLessons = getAllLessons('prep3-term1-english');
    expect(allLessons).toHaveLength(39);
    expect(allLessons.map((l) => l.order)).toEqual(
      Array.from({ length: 39 }, (_, i) => i),
    );
    expect(allLessons[0]?.id).toBe('en-p3t1-start-l1');
    expect(allLessons[38]?.id).toBe('en-p3t1-rev2-l1');

    for (let i = 0; i < allLessons.length; i += 1) {
      const lesson = allLessons[i];
      const expectedPrev = i > 0 ? allLessons[i - 1].id : undefined;
      const expectedNext = i < allLessons.length - 1 ? allLessons[i + 1].id : undefined;
      expect(lesson.prevLessonId, `prevLessonId on ${lesson.id}`).toBe(expectedPrev);
      expect(lesson.nextLessonId, `nextLessonId on ${lesson.id}`).toBe(expectedNext);
      expect(getPreviousLessonPack('prep3-term1-english', lesson.id)?.id).toBe(expectedPrev);
      expect(getNextLessonPack('prep3-term1-english', lesson.id)?.id).toBe(expectedNext);
    }

    expect(getExamBankForCourse('prep3-term1-english')).toHaveLength(180);
    expect(getFlashcardsForCourse('prep3-term1-english')).toHaveLength(
      ALL_ENGLISH_FLASHCARDS.length,
    );

    for (const [key, rubric] of Object.entries(ALL_ENGLISH_RUBRICS)) {
      expect(COURSE_RUBRICS[key], `Missing COURSE_RUBRICS entry for ${key}`).toEqual(rubric);
    }

    const englishFiles = walkTsFiles(path.resolve(process.cwd(), 'src/content/prep3-term1-english'));
    expect(englishFiles.length).toBeGreaterThanOrEqual(34);
    for (const file of englishFiles) {
      const raw = fs.readFileSync(file, 'utf8');
      const stripped = stripArabicMarks(raw);
      expect(stripped, `Banned Arabic term found in ${file}`).not.toMatch(BANNED_TERM_STRIPPED_RE);
      expect(raw, `Placeholder audio text found in ${file}`).not.toContain('لحين إضافة');
    }

    // All 39 English lessons: Arabic-opening shortAnswer tiles must NEVER force dir: 'ltr'
    const startsWithArabicRe = /^\s*[\u0600-\u06FF]/;
    for (const lesson of allLessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'shortAnswer' && startsWithArabicRe.test(tile.data.prompt)) {
            expect(
              tile.data.dir,
              `Arabic-opening shortAnswer ${tile.id} in ${lesson.id} must NOT use dir: 'ltr'`,
            ).not.toBe('ltr');
          }
        }
      }
    }

    // Review 1 prefix card must not spoil Exercise 4 Question 8 ('disappointed')
    const rev1Lesson = allLessons.find((l) => l.id === 'en-p3t1-rev1-l1')!;
    const rev1PrefixTile = rev1Lesson.sections[0]?.tiles.find(
      (t) => t.id === 'en-t-rev1-s1-prefix',
    );
    expect(rev1PrefixTile?.type).toBe('richText');
    if (rev1PrefixTile?.type === 'richText') {
      expect(rev1PrefixTile.data.body.toLowerCase()).not.toContain('disappointed');
      expect(rev1PrefixTile.data.body).not.toContain('Exercise 4');
    }

    // Final-wave rubric keyword gap & duplicate-concept regressions
    const rev2Dlg1 = ALL_ENGLISH_RUBRICS['en-q-rev2-l1-dlg-1'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Right.',
        localExactMode: 'english',
        localRequiredKeywords: rev2Dlg1.requiredConcepts,
      }).status,
    ).not.toBe('correct');
    for (const validDlg1 of [
      'Yes, we are!',
      'Yes, that is right! We are working on an interesting project.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: validDlg1,
          localExactMode: 'english',
          localRequiredKeywords: rev2Dlg1.requiredConcepts,
        }).status,
      ).toBe('correct');
    }

    const u6Read2 = ALL_ENGLISH_RUBRICS['en-q-u6-l1-read-2'];
    for (const validQ2 of [
      'By showing us different cultures and points of view.',
      'Stories help by introducing different lifestyles.',
    ]) {
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-english',
          answer: validQ2,
          localExactMode: 'english',
          localRequiredKeywords: u6Read2.requiredConcepts,
        }).status,
      ).toBe('correct');
    }
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'They show nothing useful.',
        localExactMode: 'english',
        localRequiredKeywords: u6Read2.requiredConcepts,
      }).status,
    ).not.toBe('correct');

    const u6Ex6_1 = ALL_ENGLISH_RUBRICS['en-q-u6-l2-ex6-1'];
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Sara said she would visit her grandmother the next day.',
        localExactMode: 'english',
        localRequiredKeywords: u6Ex6_1.requiredConcepts,
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: 'Sara said she would visit her grandmother tomorrow.',
        localExactMode: 'english',
        localRequiredKeywords: u6Ex6_1.requiredConcepts,
      }).status,
    ).not.toBe('correct');

    const u5ParaDesign = ALL_ENGLISH_RUBRICS['en-q-u5-l6-para-design'];
    const pastTenseDesignEssay =
      'Using the design thinking process helped our school team solve an everyday cafeteria waiting problem with care. ' +
      'First, we practiced empathy by listening closely to younger classmates during busy lunch breaks across three school days. ' +
      'Next, we defined the waiting issue clearly so everyone in our group shared one practical goal before planning solutions. ' +
      'Then, we brainstormed many creative ideas together without rejecting unusual thoughts early and selected an express healthy queue. ' +
      'After that, our group built a simple cardboard sign prototype and tested the new line with classmates for one full week. ' +
      'Finally, we improved the colored labels based on honest feedback until the cafeteria line moved smoothly for everyone.';
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        answer: pastTenseDesignEssay,
        localExactMode: 'essayStructure',
        localRequiredKeywords: u5ParaDesign.requiredConcepts,
        minWordCount: 85,
      }).status,
    ).toBe('correct');
  });

  it('maintains 1:1 parity across 46 English mediaAssets, disk files, measured durations, English captions, and clean VTTs', () => {
    const expectedDurations: Record<string, number> = {
      'english/u1/audio-u1-l2-ex2.mp3': 89,
      'english/u1/audio-u1-l2-ex5.mp3': 43,
      'english/u1/video-u1.mp4': 428,
      'english/u2/audio-u2-l2-ex2.mp3': 69,
      'english/u2/video-u2.mp4': 440,
      'english/u3/audio-u3-l2-ex2.mp3': 92,
      'english/u3/audio-u3-l2-ex4.mp3': 37,
      'english/u3/audio-rev1-l1.mp3': 56,
      'english/u3/video-u3.mp4': 493,
      'english/u4/audio-u4-l2-ex2.mp3': 48,
      'english/u4/video-u4.mp4': 448,
      'english/u5/audio-u5-l2-ex2.mp3': 62,
      'english/u5/video-u5.mp4': 478,
      'english/u6/audio-u6-l2-ex2.mp3': 58,
      'english/u6/audio-rev2-l1-sarah.mp3': 25,
      'english/u6/audio-rev2-l1-ahmed.mp3': 27,
      'english/u6/video-u6.mp4': 554,
    };
    const diskFiles = [1, 2, 3, 4, 5, 6].flatMap((u) =>
      fs
        .readdirSync(path.resolve(process.cwd(), `public/media/english/u${u}`))
        .map((f) => `english/u${u}/${f}`),
    );
    const declared = getCourseMediaAssets('prep3-term1-english');
    expect(declared).toHaveLength(46);
    expect(new Set(declared)).toEqual(new Set(diskFiles));
    expect(new Set(ENGLISH_PREP3_TERM1_PACK.mediaAssets ?? [])).toEqual(new Set(diskFiles));

    for (const rel of declared) {
      const fullPath = path.resolve(process.cwd(), 'public/media', rel);
      expect(fs.existsSync(fullPath), `Missing English media file: ${fullPath}`).toBe(true);
      const stat = fs.statSync(fullPath);
      expect(stat.size).toBeGreaterThan(0);
      expect(stat.size).toBeLessThan(25 * 1024 * 1024);
      if (rel.endsWith('.vtt')) {
        const vtt = fs.readFileSync(fullPath, 'utf8');
        expect(vtt.startsWith('WEBVTT')).toBe(true);
        expect(vtt).not.toContain('$');
        const stripped = stripArabicMarks(vtt).replace(/\u0639\u0644\u064a\s+\u0628\u0646\s+(?:\u0623|\u0627)\u0628\u064a\s+\u0637\u0627\u0644\u0628/g, '');
        expect(stripped, `Banned Arabic term in VTT ${rel}`).not.toMatch(BANNED_TERM_STRIPPED_RE);
        expect(stripped, `Banned "الدارسين" in VTT ${rel}`).not.toMatch(/(?:^|[^\u0621-\u064A])(?:[وف]?(?:[بكل]ال|لل|ال|[بكل])?)(?:دارسين|دارسون)(?:$|[^\u0621-\u064A])/);
      }
    }

    const seenPlayers = new Set<string>();
    const seenInfographics = new Set<string>();

    for (const unit of ENGLISH_PREP3_TERM1_PACK.units) {
      const unitReferenced = new Set<string>();
      for (const lesson of unit.lessons) {
        expect(lesson.coverImage).toBe(`english/u${unit.number}/cover-u${unit.number}.jpg`);
        expect(declared).toContain(lesson.coverImage);
        const lessonReferenced = new Set<string>([lesson.coverImage]);

        for (const section of lesson.sections) {
          for (const tile of section.tiles) {
            if (tile.type === 'imageTile') {
              expect(tile.data.kind).toBe('infographic');
              expect(tile.data.zoomable).toBe(true);
              expect(tile.data.alt.trim().length).toBeGreaterThan(10);
              lessonReferenced.add(tile.data.src);
              seenInfographics.add(tile.data.src);
            } else if (tile.type === 'mediaPlayer') {
              lessonReferenced.add(tile.data.src);
              seenPlayers.add(tile.data.src);
              expect(tile.data.vttSrc, `Missing vttSrc on ${tile.id}`).toBeTruthy();
              lessonReferenced.add(tile.data.vttSrc!);
              expect(tile.data.poster, `Missing poster on ${tile.id}`).toBeTruthy();
              lessonReferenced.add(tile.data.poster!);
              expect(tile.data.captionLang).toBe('en');
              expect(tile.data.captionLabel).toBe('English Captions');
              expect(tile.data.dir).toBe('ltr');
              expect(tile.data.transcript.trim().length).toBeGreaterThan(40);
              expect(tile.data.durationSec).toBe(expectedDurations[tile.data.src]);
              if (tile.data.kind === 'video') {
                expect(tile.data.aspect).toBe('landscape');
              }
            }
          }
        }

        expect(new Set(lesson.mediaAssets ?? [])).toEqual(lessonReferenced);
        for (const item of lessonReferenced) unitReferenced.add(item);
      }

      expect(new Set(unit.mediaAssets ?? [])).toEqual(unitReferenced);
    }

    expect(seenInfographics.size).toBe(6);
    expect(seenPlayers).toEqual(new Set(Object.keys(expectedDurations)));
  });
});
