import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ALL_ARABIC_U1_FLASHCARDS,
  ALL_ARABIC_U1_RUBRICS,
  ARABIC_PREP3_TERM1_PACK,
  UNIT1_ARABIC_EXAM_BANK,
  UNIT1_ARABIC_PACK,
} from '../prep3-term1-arabic/unit1';
import {
  ALL_ARABIC_U2_FLASHCARDS,
  ALL_ARABIC_U2_RUBRICS,
  UNIT2_ARABIC_EXAM_BANK,
  UNIT2_ARABIC_PACK,
} from '../prep3-term1-arabic/unit2';
import {
  ALL_ARABIC_U3_FLASHCARDS,
  ALL_ARABIC_U3_RUBRICS,
  UNIT3_ARABIC_EXAM_BANK,
  UNIT3_ARABIC_PACK,
} from '../prep3-term1-arabic/unit3';
import {
  ALL_ARABIC_FLASHCARDS,
  ALL_ARABIC_RUBRICS,
  ARABIC_PREP3_TERM1_PACK as FULL_ARABIC_PACK,
  FULL_ARABIC_EXAM_BANK,
} from '../prep3-term1-arabic';
import {
  COURSE_CATALOG,
  COURSE_RUBRICS,
  getAllLessons,
  getAllUnits,
  getCourseMediaAssets,
  getCoursePackById,
  getExamBankForCourse,
  getNextLessonPack,
  getPreviousLessonPack,
} from '../index';
import { validateCoursePack } from '../validation';
import { isSafeBlockId, isSafeCurriculumId } from '@/lib/storage/progress';
import {
  evaluateShortAnswerLocally,
  evaluateStrictRubricLocally,
} from '@/lib/grading/localFallback';
import type { LessonPack } from '@/types/curriculum';

const DIACRITICS_TATWEEL_RE = /[\u064B-\u065F\u0670\u0640]/g;
const BANNED_PROCLITIC_SRC =
  '(?:[\u0648\u0641]?(?:[\u0628\u0643\u0644]\u0627\u0644|\u0644\u0644|\u0627\u0644|[\u0628\u0643\u0644])?)';
const BANNED_PRON_SRC =
  '(?:\u0647\u0645\u0627|\u0647\u0645|\u0647\u0646|\u0643\u0645\u0627|\u0643\u0645|\u0643\u0646|\u0646\u0627|\u0647\u0627|\u0647|\u0643|\u064a)';
const BANNED_TA_PRON_SRC = `\u062a${BANNED_PRON_SRC}`;
const BANNED_END_SRC = `(?:\u062a\u0627\u0646|\u062a\u064a\u0646|\u0627\u062a|\u0627\u0646|\u064a\u0646|\u0648\u0646|\u0648|\u0629|\u0627)?${BANNED_PRON_SRC}?`;
const BANNED_TERM_STRIPPED_RE = new RegExp(
  `(?:^|[^\u0621-\u064A])${BANNED_PROCLITIC_SRC}(?:\u0637\u0627\u0644\u0628(?:${BANNED_TA_PRON_SRC}|${BANNED_END_SRC})|\u0637\u0644\u0627\u0628${BANNED_PRON_SRC}?|\u062a\u0644\u0645\u064a\u0630(?:${BANNED_TA_PRON_SRC}|${BANNED_END_SRC})|\u062a\u0644\u0627\u0645\u064a\u0630${BANNED_PRON_SRC}?|\u062a\u0644\u0627\u0645\u0630(?:\u0629|${BANNED_TA_PRON_SRC}))(?:$|[^\u0621-\u064A])`,
);

const BANNED_TERM_EXEMPT_NAME_RE =
  /\u0639\u0644\u064a\s+\u0628\u0646\s+(?:\u0623|\u0627)\u0628\u064a\s+\u0637\u0627\u0644\u0628/g;

function stripArabicMarks(text: string): string {
  return text.replace(DIACRITICS_TATWEEL_RE, '');
}

function stripExemptProperNames(strippedText: string): string {
  return strippedText.replace(BANNED_TERM_EXEMPT_NAME_RE, '');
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

describe('Arabic Prep 3 Term 1 — Unit 1 (قِيَمٌ تَحْمِي شَبَابَنَا)', () => {
  const lessons: LessonPack[] = UNIT1_ARABIC_PACK.lessons;

  it('defines Unit 1 with 4 lessons, verified media paths, and passes validateCoursePack', () => {
    expect(ARABIC_PREP3_TERM1_PACK.id).toBe('prep3-term1-arabic');
    expect(ARABIC_PREP3_TERM1_PACK.courseId).toBe('prep3-term1-arabic');
    expect(UNIT1_ARABIC_PACK.id).toBe('ar-p3t1-u1');
    expect(UNIT1_ARABIC_PACK.number).toBe(1);
    expect(UNIT1_ARABIC_PACK.title).toContain('قِيَمٌ تَحْمِي شَبَابَنَا');
    expect(lessons.map((l) => l.id)).toEqual([
      'ar-p3t1-u1-l1',
      'ar-p3t1-u1-l2',
      'ar-p3t1-u1-l3',
      'ar-p3t1-u1-l4',
    ]);

    expect(UNIT1_ARABIC_PACK.mediaAssets ?? []).toHaveLength(14);
    expect(ARABIC_PREP3_TERM1_PACK.mediaAssets ?? []).toEqual(UNIT1_ARABIC_PACK.mediaAssets);

    for (let i = 0; i < lessons.length; i += 1) {
      const lesson = lessons[i];
      expect(lesson.coverImage).toBe(`arabic/u1/cover-u1-l${i + 1}.jpg`);
      expect((lesson.mediaAssets ?? []).length).toBeGreaterThanOrEqual(2);
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'workedExample') {
            expect((tile as { trackProgress?: unknown }).trackProgress).toBeUndefined();
          }
        }
      }
    }

    expect(validateCoursePack(ARABIC_PREP3_TERM1_PACK)).toEqual([]);
  });

  it('enforces safe <= 64 char ASCII IDs and global uniqueness across lessons, sections, tiles, flashcards, examBank, and rubrics', () => {
    const seenLesson = new Set<string>();
    const seenSection = new Set<string>();
    const seenTile = new Set<string>();
    const seenFlashcard = new Set<string>();
    const seenExam = new Set<string>();
    const seenReflectionKeys = new Set<string>();

    expect(isSafeCurriculumId(ARABIC_PREP3_TERM1_PACK.id)).toBe(true);
    expect(isSafeCurriculumId(UNIT1_ARABIC_PACK.id)).toBe(true);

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

    for (const fc of ALL_ARABIC_U1_FLASHCARDS) {
      expect(isSafeBlockId(fc.id)).toBe(true);
      expect(fc.id.length).toBeLessThanOrEqual(64);
      expect(seenFlashcard.has(fc.id)).toBe(false);
      seenFlashcard.add(fc.id);
    }

    for (const q of UNIT1_ARABIC_EXAM_BANK) {
      expect(isSafeBlockId(q.id)).toBe(true);
      expect(q.id.length).toBeLessThanOrEqual(64);
      expect(seenExam.has(q.id)).toBe(false);
      seenExam.add(q.id);
    }

    for (const [key, rubric] of Object.entries(ALL_ARABIC_U1_RUBRICS)) {
      expect(rubric.questionId).toBe(key);
      expect(isSafeBlockId(key)).toBe(true);
      expect(key.length).toBeLessThanOrEqual(64);
      expect(isSafeCurriculumId(rubric.courseId)).toBe(true);
      expect(isSafeCurriculumId(rubric.lessonId)).toBe(true);
      expect(isSafeCurriculumId(rubric.sectionId)).toBe(true);
    }
  });

  it('enforces Known-to-Unknown ordering and Worked-Example Fading across Lessons 1–4', () => {
    const [l1, l2, l3, l4] = lessons;

    // L1 opens with reflection before foundation and teaches General Review before listening
    const l1Opening = l1.sections[0].tiles.find(
      (t) => t.type === 'shortAnswer' && t.data.reflectionKey === 'ar-ref-u1-values-stance',
    );
    expect(l1Opening).toBeDefined();
    expect(l1Opening?.trackProgress).toBe(false);
    if (l1Opening?.type === 'shortAnswer') {
      expect(l1Opening.data.ungraded).toBe(true);
    }

    const l1Text = stripArabicMarks(JSON.stringify(l1));
    expect(l1Text).toContain('اللازم');
    expect(l1Text).toContain('المتعدي');
    expect(l1Text).toContain('المجرد');
    expect(l1Text).toContain('المزيد');
    expect(l1Text).toContain('الصحيح');
    expect(l1Text).toContain('المعتل');
    expect(l1Text).toContain('المبني للمجهول');
    expect(l1Text).toContain('الحال');
    expect(l1Text).toContain('المنادى');

    const l1GrammarIdx = l1.sections.findIndex((s) =>
      stripArabicMarks(JSON.stringify(s)).includes('المجرد'),
    );
    const l1ListenIdx = l1.sections.findIndex((s) =>
      stripArabicMarks(JSON.stringify(s)).includes('أسلوب راق'),
    );
    expect(l1GrammarIdx).toBeGreaterThanOrEqual(0);
    expect(l1ListenIdx).toBeGreaterThan(l1GrammarIdx);

    // L2 morphology fading: rule -> workedExample -> orderFlowBuilder -> spotBug -> shortAnswer
    const l2FaelSection = l2.sections.find((s) =>
      stripArabicMarks(s.title).includes('اسم الفاعل'),
    );
    expect(l2FaelSection).toBeDefined();
    const l2RuleIdx = l2FaelSection!.tiles.findIndex((t) => t.type === 'richText');
    const l2WorkedIdx = l2FaelSection!.tiles.findIndex((t) => t.type === 'workedExample');
    const l2OrderIdx = l2FaelSection!.tiles.findIndex((t) => t.type === 'orderFlowBuilder');
    const l2BugIdx = l2FaelSection!.tiles.findIndex((t) => t.type === 'spotBug');
    const l2ShortIdx = l2FaelSection!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(l2RuleIdx).toBeGreaterThanOrEqual(0);
    expect(l2WorkedIdx).toBeGreaterThan(l2RuleIdx);
    expect(l2OrderIdx).toBeGreaterThan(l2WorkedIdx);
    expect(l2BugIdx).toBeGreaterThan(l2OrderIdx);
    expect(l2ShortIdx).toBeGreaterThan(l2BugIdx);

    // L3 morphology fading: rule -> workedExample -> orderFlowBuilder -> spotBug -> shortAnswer
    const l3MafoulSection = l3.sections.find((s) =>
      stripArabicMarks(s.title).includes('اسم المفعول'),
    );
    expect(l3MafoulSection).toBeDefined();
    const l3RuleIdx = l3MafoulSection!.tiles.findIndex((t) => t.type === 'richText');
    const l3WorkedIdx = l3MafoulSection!.tiles.findIndex((t) => t.type === 'workedExample');
    const l3OrderIdx = l3MafoulSection!.tiles.findIndex((t) => t.type === 'orderFlowBuilder');
    const l3BugIdx = l3MafoulSection!.tiles.findIndex((t) => t.type === 'spotBug');
    const l3ShortIdx = l3MafoulSection!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(l3RuleIdx).toBeGreaterThanOrEqual(0);
    expect(l3WorkedIdx).toBeGreaterThan(l3RuleIdx);
    expect(l3OrderIdx).toBeGreaterThan(l3WorkedIdx);
    expect(l3BugIdx).toBeGreaterThan(l3OrderIdx);
    expect(l3ShortIdx).toBeGreaterThan(l3BugIdx);

    // L4 closes by recalling the opening reflection
    const closingRecall = l4.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'reflectionRecall');
    expect(closingRecall?.type).toBe('reflectionRecall');
    if (closingRecall?.type === 'reflectionRecall') {
      expect(closingRecall.data.reflectionKey).toBe('ar-ref-u1-values-stance');
    }
  });

  it('preserves verbatim Ministry textbook facts, OCR-verified text, and all 7 poetry verses with ∴', () => {
    const [, l2, l3, l4] = lessons;
    const l2Stripped = stripArabicMarks(JSON.stringify(l2));
    expect(l2Stripped).toContain('محمد رشوان');
    expect(l2Stripped).toContain('١٩٨٤');
    expect(l2Stripped).toContain('١٩٨٥');
    expect(l2Stripped).toContain('ياماشيتا');
    expect(l2Stripped).toContain('الشمس المشرقة');

    const l3Stripped = stripArabicMarks(JSON.stringify(l3));
    expect(l3Stripped).toContain('شوقي ضيف');
    expect(l3Stripped).toContain('١٩١٠');
    expect(l3Stripped).toContain('٢٠٠٥');
    expect(l3Stripped).toContain('١٩٨٩');
    expect(l3Stripped).toContain('مصونة');
    expect(l3Stripped).toContain('مقتدى');
    expect(l3Stripped).toContain('مستوفى');
    expect(l3Stripped).toContain('مشتاق');
    expect(l3Stripped).toContain('معتز');

    const poetryTile = l4.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'richText' && t.data.variant === 'poetry');
    expect(poetryTile).toBeDefined();
    if (poetryTile?.type === 'richText') {
      const verses = poetryTile.data.body
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.includes('∴'));
      expect(verses).toHaveLength(7);

      const strippedVerses = stripArabicMarks(verses.join('\n'));
      expect(strippedVerses).toContain('أتـنظم للشباب'.replace('ـ', ''));
      expect(strippedVerses).toContain('جيد الزمان');
      expect(strippedVerses).toContain('عقد مآثر');
      expect(strippedVerses).toContain('معقودا');
      expect(strippedVerses).toContain('حناجرهم');
      expect(strippedVerses).toContain('وفودا');
      expect(strippedVerses).toContain('باذخا وشديدا');
      expect(strippedVerses).toContain('حباكم');
      expect(strippedVerses).toContain('كأوطان النجوم مجيدا');
    }

    // OCR-corrected listening text in L4
    const l4Stripped = stripArabicMarks(JSON.stringify(l4));
    expect(l4Stripped).toContain('الحوار الهادئ');
    expect(l4Stripped).not.toContain('الجوار الهادئ');
    expect(l4Stripped).toContain('أحمد شوقي');
    expect(l4Stripped).toContain('١٨٦٨');
    expect(l4Stripped).toContain('١٩٣٢');
  });

  it('includes >= 35 flashcards covering all 35 official vocab terms in Lessons 2–4', () => {
    expect(ALL_ARABIC_U1_FLASHCARDS.length).toBeGreaterThanOrEqual(35);
    const terms = ALL_ARABIC_U1_FLASHCARDS.map((fc) => stripArabicMarks(fc.termAr));

    const requiredTerms = [
      // L2 (11)
      'السياج', 'تتجلى', 'كنف', 'المغريات', 'ساحقة', 'النزال', 'كفيلة', 'التتويج',
      'الدنايا', 'التعصب', 'أحلك',
      // L3 (14)
      'أسدوها', 'حصيف', 'الخلصاء', 'حري', 'يسعفك', 'العسرة', 'باش', 'مراء',
      'الإيثار', 'التروي', 'الزلل', 'موجدة', 'عابر', 'نحت',
      // L4 (10)
      'جيد', 'مآثر', 'الثناء', 'معقود', 'حناجر', 'منوا', 'وفود', 'باذخ', 'حباكم', 'مجيد',
    ];

    for (const term of requiredTerms) {
      expect(
        terms.some((t) => t.includes(term)),
        `Missing required flashcard term: ${term}`,
      ).toBe(true);
    }
  });

  it('has exactly 30 unique exam questions covering all 4 lessons and all 3 question kinds', () => {
    expect(UNIT1_ARABIC_EXAM_BANK).toHaveLength(30);
    const kinds = new Set(UNIT1_ARABIC_EXAM_BANK.map((q) => q.kind));
    expect(kinds).toEqual(new Set(['mcq', 'matching', 'sorting']));

    const validSectionsByLesson = new Map<string, Set<string>>();
    for (const lesson of lessons) {
      validSectionsByLesson.set(lesson.id, new Set(lesson.sections.map((s) => s.id)));
    }

    const coveredLessons = new Set<string>();
    for (const q of UNIT1_ARABIC_EXAM_BANK) {
      coveredLessons.add(q.lessonId);
      const secSet = validSectionsByLesson.get(q.lessonId);
      expect(secSet, `Unknown lessonId ${q.lessonId} on ${q.id}`).toBeDefined();
      expect(secSet!.has(q.sectionId), `Unknown sectionId ${q.sectionId} on ${q.id}`).toBe(true);
      expect(q.sourceTag?.trim().length).toBeGreaterThan(3);
      expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);

      if (q.kind === 'mcq') {
        expect(q.options.length).toBeGreaterThanOrEqual(4);
        expect(q.options.filter((o) => o.isCorrect)).toHaveLength(1);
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

    expect(coveredLessons).toEqual(
      new Set(['ar-p3t1-u1-l1', 'ar-p3t1-u1-l2', 'ar-p3t1-u1-l3', 'ar-p3t1-u1-l4']),
    );
  });

  it('maintains 100% parity between graded shortAnswer tiles and ALL_ARABIC_U1_RUBRICS, and validates strict spelling, harakat, and essay modes', () => {
    const referencedRubricIds = new Set<string>();
    const spellingWordsSeen = new Set<string>();
    let essayCount = 0;

    for (const lesson of lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'shortAnswer' || tile.data.ungraded) continue;

          const qId = tile.data.questionId;
          expect(qId, `Graded shortAnswer ${tile.id} must define questionId`).toBeTruthy();
          const rubric = ALL_ARABIC_U1_RUBRICS[qId!];
          expect(rubric, `Missing rubric for ${qId}`).toBeDefined();
          expect(rubric.courseId).toBe('prep3-term1-arabic');
          expect(rubric.lessonId).toBe(lesson.id);
          expect(rubric.sectionId).toBe(section.id);
          expect(rubric.modelAnswer.trim().length).toBeGreaterThan(5);
          expect(rubric.requiredConcepts.length).toBeGreaterThanOrEqual(1);
          referencedRubricIds.add(qId!);

          if (tile.data.localExactMode === 'arabicSpelling') {
            expect(rubric.gradingPolicy).toBe('strictSpelling');
            expect(
              (tile.data.localKeywords?.length ?? 0) +
                (tile.data.localRequiredKeywords?.length ?? 0),
            ).toBeGreaterThan(0);

            for (const kw of [
              ...(tile.data.localKeywords ?? []),
              ...(tile.data.localRequiredKeywords ?? []),
            ]) {
              for (const part of kw.split('|')) {
                const trimmed = part.trim();
                if (trimmed) spellingWordsSeen.add(trimmed);
              }
            }

            if (tile.data.quickChips && tile.data.quickChips.length > 0) {
              const targetWords = (tile.data.localRequiredKeywords ?? tile.data.localKeywords ?? [])
                .flatMap((w) => w.split('|'))
                .map((w) => w.trim())
                .filter(Boolean);
              const chipSet = new Set(tile.data.quickChips.map((c) => c.trim()));
              const hasDistractor = [...chipSet].some((chip) => !targetWords.includes(chip));
              expect(
                hasDistractor,
                `strictSpelling quickChips on ${qId} must include distractors instead of giving away exact answers`,
              ).toBe(true);
              expect(
                tile.data.quickChips,
                `strictSpelling quickChips on ${qId} must not match exact answer order`,
              ).not.toEqual(targetWords);
            }

            const localRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-arabic',
              answer: rubric.modelAnswer,
              localExactMode: 'arabicSpelling',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(localRes.status, `Strict spelling local check failed for ${qId}`).toBe('correct');

            const rubricRes = evaluateStrictRubricLocally(rubric, rubric.modelAnswer);
            expect(rubricRes?.status, `Strict spelling rubric check failed for ${qId}`).toBe('correct');
          }

          if (tile.data.localExactMode === 'arabicHarakat') {
            expect(rubric.gradingPolicy).toBe('strictHarakat');
            const localRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-arabic',
              answer: rubric.modelAnswer,
              localExactMode: 'arabicHarakat',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(localRes.status, `Strict harakat local check failed for ${qId}`).toBe('correct');

            const rubricRes = evaluateStrictRubricLocally(rubric, rubric.modelAnswer);
            expect(rubricRes?.status, `Strict harakat rubric check failed for ${qId}`).toBe('correct');
          }

          if (tile.data.localExactMode === 'essayStructure') {
            essayCount += 1;
            expect(rubric.gradingPolicy).toBe('essay');
            expect(tile.data.minWordCount).toBe(150);
            expect(tile.data.reflectionKey).toBeTruthy();
            expect(tile.data.quickChips).toEqual(
              expect.arrayContaining(['لأن', 'لذلك', 'من جهة أخرى', 'فضلًا عن', 'ومن ثمّ']),
            );
            expect(
              section.tiles.some((sibling) => sibling.type === 'checklist'),
              `Essay section ${section.id} must include a paired checklist self-review tile`,
            ).toBe(true);
            const essayRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-arabic',
              answer: rubric.modelAnswer,
              localExactMode: 'essayStructure',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              minWordCount: tile.data.minWordCount,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              essayRes.status,
              `Essay modelAnswer failed local essayStructure check for ${qId}: ${essayRes.feedback}`,
            ).toBe('correct');
          }
        }
      }
    }

    expect(new Set(Object.keys(ALL_ARABIC_U1_RUBRICS))).toEqual(referencedRubricIds);
    expect(essayCount).toBeGreaterThanOrEqual(2);

    // Core Alif Layina spelling targets must appear in strictSpelling checks
    for (const word of ['دعا', 'هدى', 'سجايا', 'يحيى', 'يحيا', 'إلى', 'على', 'موسى']) {
      expect(spellingWordsSeen.has(word), `Missing strictSpelling target word: ${word}`).toBe(true);
    }

    // Verify tanwin-bearing strictHarakat answers pass and wrong harakat/spelling fail
    expect(
      evaluateStrictRubricLocally(ALL_ARABIC_U1_RUBRICS['ar-q-u1-l2-fael-harakat'], 'مُحْسِنٌ مُسْتَجِيبٌ')?.status,
    ).toBe('correct');
    expect(
      evaluateStrictRubricLocally(ALL_ARABIC_U1_RUBRICS['ar-q-u1-l2-fael-harakat'], 'مُحْسَن مُسْتَجَاب')?.status,
    ).toBe('incorrect');
    expect(
      evaluateStrictRubricLocally(
        ALL_ARABIC_U1_RUBRICS['ar-q-u1-l2-fael-harakat'],
        'مُحْسِن مُحْسَن مُسْتَجِيب مُسْتَجَاب',
      )?.status,
    ).toBe('partial');
    expect(
      evaluateStrictRubricLocally(
        ALL_ARABIC_U1_RUBRICS['ar-q-u1-l2-alif-layina-1'],
        'دعا هدى سجايا عيسى',
      )?.status,
    ).toBe('correct');
    expect(
      evaluateStrictRubricLocally(
        ALL_ARABIC_U1_RUBRICS['ar-q-u1-l2-alif-layina-2'],
        'يحيى يحيا على إلى',
      )?.status,
    ).toBe('incorrect');
    expect(
      evaluateStrictRubricLocally(ALL_ARABIC_U1_RUBRICS['ar-q-u1-l3-mafoul-harakat'], 'مَصُونٌ مَدْعُوٌّ مُكْرَمٌ')?.status,
    ).toBe('correct');
    expect(
      evaluateStrictRubricLocally(ALL_ARABIC_U1_RUBRICS['ar-q-u1-l3-mafoul-harakat'], 'مَصُون مَدْعِيّ مُكْرِم')?.status,
    ).toBe('partial');
    expect(
      evaluateStrictRubricLocally(ALL_ARABIC_U1_RUBRICS['ar-q-u1-l2-alif-layina-1'], 'دعى هدا سجايى موسا')?.status,
    ).toBe('incorrect');
  });

  it('contains zero banned learner terms (even with diacritics/tatweel) and zero Safari-incompatible lookbehinds', () => {
    const arabicFiles = [
      ...walkTsFiles(path.resolve(process.cwd(), 'src/content/prep3-term1-arabic')),
      path.resolve(process.cwd(), 'src/content/__tests__/arabicCurriculum.test.ts'),
    ];
    expect(arabicFiles.length).toBeGreaterThanOrEqual(8);

    const lookbehindPos = '(' + '?<=';
    const lookbehindNeg = '(' + '?<!';

    for (const file of arabicFiles) {
      const raw = fs.readFileSync(file, 'utf8');
      const stripped = stripExemptProperNames(stripArabicMarks(raw));
      const match = stripped.match(BANNED_TERM_STRIPPED_RE);
      expect(match, `Banned term "${match?.[0]}" found in ${file}`).toBeNull();
      expect(raw.includes(lookbehindPos), `Lookbehind found in ${file}`).toBe(false);
      expect(raw.includes(lookbehindNeg), `Negative lookbehind found in ${file}`).toBe(false);
    }

    // Negative check: only the full patronymic is exempted, never un-prefixed usages
    const unprefixed = stripExemptProperNames(stripArabicMarks('\u0623\u0628\u064a \u0637\u0627\u0644\u0628 \u0639\u0644\u0645'));
    expect(BANNED_TERM_STRIPPED_RE.test(unprefixed)).toBe(true);
    const fullName = stripExemptProperNames(stripArabicMarks('\u0639\u0644\u064a \u0628\u0646 \u0623\u0628\u064a \u0637\u0627\u0644\u0628'));
    expect(BANNED_TERM_STRIPPED_RE.test(fullName)).toBe(false);

    // Explicit positive & negative word-boundary checks (tanwin, suffixes, stacked proclitics, non-learner words)
    const bannedCases: ReadonlyArray<readonly [string, boolean]> = [
      ['\u0627\u0644\u0645\u0637\u0627\u0644\u0628', false],
      ['\u0637\u0644\u0628\u062a', false],
      ['\u0645\u062a\u0637\u0644\u0628\u0627\u062a', false],
      ['\u0637\u0627\u0644\u0628\u064b\u0627', true],
      ['\u062a\u0644\u0645\u064a\u0630\u064b\u0627', true],
      ['\u0637\u0644\u0627\u0628\u0646\u0627', true],
      ['\u0637\u0644\u0627\u0628\u0647', true],
      ['\u0637\u0644\u0627\u0628\u0643\u0645', true],
      ['\u0637\u0644\u0627\u0628\u0647\u0645', true],
      ['\u0637\u0627\u0644\u0628\u0646\u0627', true],
      ['\u0637\u0627\u0644\u0628\u062a\u0646\u0627', true],
      ['\u0648\u0637\u0627\u0644\u0628\u0647\u0627', true],
      ['\u0627\u0644\u0637\u0627\u0644\u0628\u0627\u0646', true],
      ['\u0627\u0644\u0637\u0627\u0644\u0628\u062a\u064a\u0646', true],
      ['\u0637\u0627\u0644\u0628\u064a\u0646', true],
      ['\u062a\u0644\u0645\u064a\u0630\u0647', true],
      ['\u0648\u062a\u0644\u0627\u0645\u0630\u062a\u0646\u0627', true],
      ['\u0648\u0628\u0627\u0644\u0637\u0627\u0644\u0628', true],
      ['\u0627\u0644\u0637\u064e\u0651\u0627\u0644\u0650\u0628', true],
      ['\u0637\u0627\u0644\u0628\u0648 \u0627\u0644\u0639\u0644\u0645', true],
      ['\u0637\u0627\u0644\u0628\u0648\u0646 \u0641\u064a \u0627\u0644\u0645\u062f\u0631\u0633\u0629', true],
    ];
    for (const [sample, expected] of bannedCases) {
      expect(
        BANNED_TERM_STRIPPED_RE.test(stripArabicMarks(sample)),
        `Unexpected banned-term regex result for "${sample}"`,
      ).toBe(expected);
    }
  });
});

describe('Arabic Prep 3 Term 1 — Unit 2 (نَحْوَ تَفْكِيرٍ سَلِيمٍ)', () => {
  const lessons: LessonPack[] = UNIT2_ARABIC_PACK.lessons;

  it('defines Unit 2 with 4 lessons, verified media paths, and passes validateCoursePack', () => {
    expect(UNIT2_ARABIC_PACK.id).toBe('ar-p3t1-u2');
    expect(UNIT2_ARABIC_PACK.number).toBe(2);
    expect(stripArabicMarks(UNIT2_ARABIC_PACK.title)).toContain('نحو تفكير سليم');
    expect(lessons.map((l) => l.id)).toEqual([
      'ar-p3t1-u2-l1',
      'ar-p3t1-u2-l2',
      'ar-p3t1-u2-l3',
      'ar-p3t1-u2-l4',
    ]);
    expect(UNIT2_ARABIC_PACK.mediaAssets ?? []).toHaveLength(14);

    for (let i = 0; i < lessons.length; i += 1) {
      const lesson = lessons[i];
      expect(lesson.coverImage).toBe(`arabic/u2/cover-u2-l${i + 1}.jpg`);
      expect((lesson.mediaAssets ?? []).length).toBeGreaterThanOrEqual(2);
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'workedExample') {
            expect((tile as { trackProgress?: unknown }).trackProgress).toBeUndefined();
          }
        }
      }
    }

    const tempPack = {
      ...ARABIC_PREP3_TERM1_PACK,
      units: [UNIT1_ARABIC_PACK, UNIT2_ARABIC_PACK],
    };
    expect(validateCoursePack(tempPack)).toEqual([]);
  });

  it('enforces safe <= 64 char ASCII IDs and global uniqueness across Unit 1 & Unit 2', () => {
    const seenLesson = new Set<string>(UNIT1_ARABIC_PACK.lessons.map((l) => l.id));
    const seenSection = new Set<string>(
      UNIT1_ARABIC_PACK.lessons.flatMap((l) => l.sections.map((s) => s.id)),
    );
    const seenTile = new Set<string>(
      UNIT1_ARABIC_PACK.lessons.flatMap((l) =>
        l.sections.flatMap((s) => s.tiles.map((t) => t.id)),
      ),
    );
    const seenFlashcard = new Set<string>(ALL_ARABIC_U1_FLASHCARDS.map((fc) => fc.id));
    const seenExam = new Set<string>(UNIT1_ARABIC_EXAM_BANK.map((q) => q.id));
    const seenRubrics = new Set<string>(Object.keys(ALL_ARABIC_U1_RUBRICS));
    const seenReflectionKeys = new Set<string>();

    for (const lesson of UNIT1_ARABIC_PACK.lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'shortAnswer' && tile.data.reflectionKey) {
            seenReflectionKeys.add(tile.data.reflectionKey);
          }
        }
      }
    }

    expect(isSafeCurriculumId(UNIT2_ARABIC_PACK.id)).toBe(true);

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

    for (const fc of ALL_ARABIC_U2_FLASHCARDS) {
      expect(isSafeBlockId(fc.id)).toBe(true);
      expect(fc.id.length).toBeLessThanOrEqual(64);
      expect(seenFlashcard.has(fc.id)).toBe(false);
      seenFlashcard.add(fc.id);
    }

    for (const q of UNIT2_ARABIC_EXAM_BANK) {
      expect(isSafeBlockId(q.id)).toBe(true);
      expect(q.id.length).toBeLessThanOrEqual(64);
      expect(seenExam.has(q.id)).toBe(false);
      seenExam.add(q.id);
    }

    for (const [key, rubric] of Object.entries(ALL_ARABIC_U2_RUBRICS)) {
      expect(rubric.questionId).toBe(key);
      expect(isSafeBlockId(key)).toBe(true);
      expect(key.length).toBeLessThanOrEqual(64);
      expect(seenRubrics.has(key)).toBe(false);
      seenRubrics.add(key);
      expect(isSafeCurriculumId(rubric.courseId)).toBe(true);
      expect(isSafeCurriculumId(rubric.lessonId)).toBe(true);
      expect(isSafeCurriculumId(rubric.sectionId)).toBe(true);
    }
  });

  it('enforces Known-to-Unknown ordering and Worked-Example Fading across Unit 2 Lessons 1–4', () => {
    const [l1, l2, l3, l4] = lessons;

    const l1Opening = l1.sections[0].tiles.find(
      (t) => t.type === 'shortAnswer' && t.data.reflectionKey === 'ar-ref-u2-thinking-stance',
    );
    expect(l1Opening).toBeDefined();
    expect(l1Opening?.trackProgress).toBe(false);
    if (l1Opening?.type === 'shortAnswer') {
      expect(l1Opening.data.ungraded).toBe(true);
    }

    // L2 Mubalagha fading: rule -> workedExample -> orderFlowBuilder -> spotBug -> shortAnswer
    const l2MubalaghaSection = l2.sections.find((s) =>
      stripArabicMarks(s.title).includes('صيغ المبالغة'),
    );
    expect(l2MubalaghaSection).toBeDefined();
    const l2RuleIdx = l2MubalaghaSection!.tiles.findIndex((t) => t.type === 'richText');
    const l2WorkedIdx = l2MubalaghaSection!.tiles.findIndex((t) => t.type === 'workedExample');
    const l2OrderIdx = l2MubalaghaSection!.tiles.findIndex((t) => t.type === 'orderFlowBuilder');
    const l2BugIdx = l2MubalaghaSection!.tiles.findIndex((t) => t.type === 'spotBug');
    const l2ShortIdx = l2MubalaghaSection!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(l2RuleIdx).toBeGreaterThanOrEqual(0);
    expect(l2WorkedIdx).toBeGreaterThan(l2RuleIdx);
    expect(l2OrderIdx).toBeGreaterThan(l2WorkedIdx);
    expect(l2BugIdx).toBeGreaterThan(l2OrderIdx);
    expect(l2ShortIdx).toBeGreaterThan(l2BugIdx);

    // L2 Hamza fading: rule -> workedExample -> sortingBuckets -> spotBug -> shortAnswer
    const l2HamzaSection = l2.sections.find((s) =>
      stripArabicMarks(s.title).includes('الهمزة'),
    );
    expect(l2HamzaSection).toBeDefined();
    const l2HRule = l2HamzaSection!.tiles.findIndex((t) => t.type === 'richText');
    const l2HWorked = l2HamzaSection!.tiles.findIndex((t) => t.type === 'workedExample');
    const l2HSort = l2HamzaSection!.tiles.findIndex((t) => t.type === 'sortingBuckets');
    const l2HBug = l2HamzaSection!.tiles.findIndex((t) => t.type === 'spotBug');
    const l2HShort = l2HamzaSection!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(l2HRule).toBeGreaterThanOrEqual(0);
    expect(l2HWorked).toBeGreaterThan(l2HRule);
    expect(l2HSort).toBeGreaterThan(l2HWorked);
    expect(l2HBug).toBeGreaterThan(l2HSort);
    expect(l2HShort).toBeGreaterThan(l2HBug);

    // L3 Ism Makan fading: rule -> workedExample -> orderFlowBuilder -> spotBug -> shortAnswer
    const l3MakanSection = l3.sections.find((s) =>
      stripArabicMarks(s.title).includes('اسم المكان'),
    );
    expect(l3MakanSection).toBeDefined();
    const l3RuleIdx = l3MakanSection!.tiles.findIndex((t) => t.type === 'richText');
    const l3WorkedIdx = l3MakanSection!.tiles.findIndex((t) => t.type === 'workedExample');
    const l3OrderIdx = l3MakanSection!.tiles.findIndex((t) => t.type === 'orderFlowBuilder');
    const l3BugIdx = l3MakanSection!.tiles.findIndex((t) => t.type === 'spotBug');
    const l3ShortIdx = l3MakanSection!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(l3RuleIdx).toBeGreaterThanOrEqual(0);
    expect(l3WorkedIdx).toBeGreaterThan(l3RuleIdx);
    expect(l3OrderIdx).toBeGreaterThan(l3WorkedIdx);
    expect(l3BugIdx).toBeGreaterThan(l3OrderIdx);
    expect(l3ShortIdx).toBeGreaterThan(l3BugIdx);
    expect(stripArabicMarks(JSON.stringify(l3MakanSection))).toContain('اسم المفعول');

    // L4 recalls opening reflection
    const closingRecall = l4.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'reflectionRecall');
    expect(closingRecall?.type).toBe('reflectionRecall');
    if (closingRecall?.type === 'reflectionRecall') {
      expect(closingRecall.data.reflectionKey).toBe('ar-ref-u2-thinking-stance');
    }
  });

  it('preserves OCR-verified Ministry facts, grammar weights, all 6 verses of تاج الفضائل, and رضي الله عنه', () => {
    const [l1, l2, l3, l4] = lessons;

    const l1Stripped = stripArabicMarks(JSON.stringify(l1));
    expect(l1Stripped).toContain('لهذا الغرض');
    expect(l1Stripped).not.toContain('لهذا العرض');
    expect(l1Stripped).toContain('وهم المعرفة');
    expect(l1Stripped).toContain('المعرفة بين العمق والسطحية');
    expect(l1Stripped).not.toContain('محقق بصريا');

    const l2Stripped = stripArabicMarks(JSON.stringify(l2));
    expect(l2Stripped).toContain('زكي نجيب محمود');
    expect(l2Stripped).toContain('غير ناضجة');
    expect(l2Stripped).not.toContain('غير ناضحة');
    for (const w of ['فعال', 'مفعال', 'فعول', 'فعيل', 'فعل']) {
      expect(l2Stripped).toContain(w);
    }
    expect(l2Stripped).toContain('معوان');
    expect(l2Stripped).toContain('أعان');
    expect(l2Stripped).toContain('يؤم');
    expect(l2Stripped).toContain('يئن');
    expect(l2Stripped).toContain('المسئولية');
    expect(l2Stripped).toContain('مؤهلون');
    expect(l2Stripped).toContain('خالد العناني');
    expect(l2Stripped).toContain('٢٠٢٥');
    expect(l2Stripped).toContain('التقرير الصحفي');

    const l3Stripped = stripArabicMarks(JSON.stringify(l3));
    expect(l3Stripped).toContain('أحمد زكي');
    expect(l3Stripped).toContain('١٨٩٤');
    expect(l3Stripped).toContain('١٩٧٥');
    expect(l3Stripped).toContain('مفعل');
    expect(l3Stripped).toContain('مقصد');
    expect(l3Stripped).toContain('مورد');
    expect(l3Stripped).toContain('مصنع');
    expect(l3Stripped).toContain('منبع');
    expect(l3Stripped).toContain('مأوى');
    expect(l3Stripped).toContain('منافس');
    expect(l3Stripped).toContain('متجه');
    expect(l3Stripped).toContain('مستخرج');
    expect(l3Stripped).toContain('حين تزهر الرمال');

    // Verify all 6 verses of تاج الفضائل and الإمام علي (رضي الله عنه)
    const poetryTile = l4.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'richText' && t.data.variant === 'poetry');
    expect(poetryTile).toBeDefined();
    if (poetryTile?.type === 'richText') {
      const verses = poetryTile.data.body
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.includes('∴'));
      expect(verses).toHaveLength(6);

      const strippedVerses = stripArabicMarks(verses.join('\n'));
      expect(strippedVerses).toContain('وأفضل قسم الله للمرء عقله');
      expect(strippedVerses).toContain('فليس من الخيرات شيء يقاربه');
      expect(strippedVerses).toContain('إذا أكمل الرحمن للمرء عقله');
      expect(strippedVerses).toContain('فقد كملت أخلاقه ومآربه');
      expect(strippedVerses).toContain('يعيش الفتى في الناس بالعقل إنه');
      expect(strippedVerses).toContain('يزين الفتى في الناس صحة عقله');
      expect(strippedVerses).toContain('يشين الفتى في الناس قلة عقله');
      expect(strippedVerses).toContain('ومن كان غلابا بعقل ونجدة');
    }

    const l4Raw = JSON.stringify(l4);
    const l4Stripped = stripArabicMarks(l4Raw);
    expect(l4Stripped).toContain('رضي الله عنه');
    expect(l4Raw).not.toContain('عليه السلام');
    expect(l4Raw).not.toContain('ﷺ');
    expect(l4Raw).not.toContain('(ع)');
    expect(l4Stripped).toContain('تعبيرات أعجبتني');
    expect(l4Stripped).toContain('معلومات جديدة');
    expect(l4Stripped).toContain('مهارات اكتسبتها');
    expect(l4Stripped).toContain('قيم ودروس مستفادة');
    expect(l4Stripped).not.toContain('محقق بصريا');
  });

  it('includes >= 24 flashcards covering all 22 official vocab terms + 2 context words in Unit 2', () => {
    expect(ALL_ARABIC_U2_FLASHCARDS.length).toBeGreaterThanOrEqual(24);
    const terms = ALL_ARABIC_U2_FLASHCARDS.map((fc) => stripArabicMarks(fc.termAr));

    const requiredTerms = [
      // L2 (4 + 2 context)
      'يبدد', 'تمحيص', 'مبتسرة', 'الموثوقة', 'إعمال', 'البصيرة',
      // L3 (10)
      'ينشدك', 'أمسها', 'التفريج', 'الأنس', 'تجهمت', 'شحذ', 'إرهاف', 'تصقل', 'مواهبك', 'وجدانك',
      // L4 (8)
      'قسم', 'يقاربه', 'مآربه', 'يزين', 'محظور', 'أعراقه', 'مناسبه', 'نجدة',
    ];

    for (const term of requiredTerms) {
      expect(
        terms.some((t) => t.includes(term)),
        `Missing required Unit 2 flashcard term: ${term}`,
      ).toBe(true);
    }
  });

  it('has exactly 30 unique exam questions covering all 4 lessons, all 3 kinds, and varied answer keys', () => {
    expect(UNIT2_ARABIC_EXAM_BANK).toHaveLength(30);
    const kinds = new Set(UNIT2_ARABIC_EXAM_BANK.map((q) => q.kind));
    expect(kinds).toEqual(new Set(['mcq', 'matching', 'sorting']));

    const validSectionsByLesson = new Map<string, Set<string>>();
    for (const lesson of lessons) {
      validSectionsByLesson.set(lesson.id, new Set(lesson.sections.map((s) => s.id)));
    }

    const coveredLessons = new Set<string>();
    const correctKeyCounts: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };

    for (const q of UNIT2_ARABIC_EXAM_BANK) {
      coveredLessons.add(q.lessonId);
      const secSet = validSectionsByLesson.get(q.lessonId);
      expect(secSet, `Unknown lessonId ${q.lessonId} on ${q.id}`).toBeDefined();
      expect(secSet!.has(q.sectionId), `Unknown sectionId ${q.sectionId} on ${q.id}`).toBe(true);
      expect(q.sourceTag?.trim().length).toBeGreaterThan(3);
      expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);

      if (q.kind === 'mcq') {
        expect(q.options.length).toBeGreaterThanOrEqual(4);
        const correctOpts = q.options.filter((o) => o.isCorrect);
        expect(correctOpts).toHaveLength(1);
        correctKeyCounts[correctOpts[0].id] = (correctKeyCounts[correctOpts[0].id] ?? 0) + 1;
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

    expect(coveredLessons).toEqual(
      new Set(['ar-p3t1-u2-l1', 'ar-p3t1-u2-l2', 'ar-p3t1-u2-l3', 'ar-p3t1-u2-l4']),
    );
    // Ensure answer keys are well distributed across a/b/c/d
    for (const key of ['a', 'b', 'c', 'd']) {
      expect(correctKeyCounts[key], `Expected balanced correct key '${key}'`).toBeGreaterThanOrEqual(3);
    }
  });

  it('maintains 100% parity between graded shortAnswer tiles and ALL_ARABIC_U2_RUBRICS, and validates strict spelling, harakat, and essay modes', () => {
    const referencedRubricIds = new Set<string>();
    let essayCount = 0;

    for (const lesson of lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'shortAnswer' || tile.data.ungraded) continue;

          const qId = tile.data.questionId;
          expect(qId, `Graded shortAnswer ${tile.id} must define questionId`).toBeTruthy();
          const rubric = ALL_ARABIC_U2_RUBRICS[qId!];
          expect(rubric, `Missing rubric for ${qId}`).toBeDefined();
          expect(rubric.courseId).toBe('prep3-term1-arabic');
          expect(rubric.lessonId).toBe(lesson.id);
          expect(rubric.sectionId).toBe(section.id);
          expect(rubric.modelAnswer.trim().length).toBeGreaterThan(5);
          expect(rubric.requiredConcepts.length).toBeGreaterThanOrEqual(1);
          referencedRubricIds.add(qId!);

          if (tile.data.localExactMode === 'arabicSpelling') {
            expect(rubric.gradingPolicy).toBe('strictSpelling');
            expect(
              (tile.data.localKeywords?.length ?? 0) +
                (tile.data.localRequiredKeywords?.length ?? 0),
            ).toBeGreaterThan(0);

            if (tile.data.quickChips && tile.data.quickChips.length > 0) {
              const targetWords = (tile.data.localRequiredKeywords ?? tile.data.localKeywords ?? [])
                .map((w) => w.trim())
                .filter(Boolean);
              const chipSet = new Set(tile.data.quickChips.map((c) => c.trim()));
              const hasDistractor = [...chipSet].some((chip) => !targetWords.includes(chip));
              expect(
                hasDistractor,
                `strictSpelling quickChips on ${qId} must include distractors`,
              ).toBe(true);
              expect(
                tile.data.quickChips,
                `strictSpelling quickChips on ${qId} must not match exact answer order`,
              ).not.toEqual(targetWords);
            }

            const localRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-arabic',
              answer: rubric.modelAnswer,
              localExactMode: 'arabicSpelling',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(localRes.status, `Strict spelling local check failed for ${qId}`).toBe('correct');

            const rubricRes = evaluateStrictRubricLocally(rubric, rubric.modelAnswer);
            expect(rubricRes?.status, `Strict spelling rubric check failed for ${qId}`).toBe('correct');
          }

          if (tile.data.localExactMode === 'arabicHarakat') {
            expect(rubric.gradingPolicy).toBe('strictHarakat');
            const localRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-arabic',
              answer: rubric.modelAnswer,
              localExactMode: 'arabicHarakat',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(localRes.status, `Strict harakat local check failed for ${qId}`).toBe('correct');

            const rubricRes = evaluateStrictRubricLocally(rubric, rubric.modelAnswer);
            expect(rubricRes?.status, `Strict harakat rubric check failed for ${qId}`).toBe('correct');
          }

          if (tile.data.localExactMode === 'essayStructure') {
            essayCount += 1;
            expect(rubric.gradingPolicy).toBe('essay');
            expect([110, 150]).toContain(tile.data.minWordCount);
            expect(tile.data.reflectionKey).toBeTruthy();
            expect(
              section.tiles.some((sibling) => sibling.type === 'checklist'),
              `Essay section ${section.id} must include a paired checklist self-review tile`,
            ).toBe(true);
            const essayRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-arabic',
              answer: rubric.modelAnswer,
              localExactMode: 'essayStructure',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              minWordCount: tile.data.minWordCount,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              essayRes.status,
              `Essay modelAnswer failed local essayStructure check for ${qId}: ${essayRes.feedback}`,
            ).toBe('correct');
          }
        }
      }
    }

    expect(new Set(Object.keys(ALL_ARABIC_U2_RUBRICS))).toEqual(referencedRubricIds);
    expect(essayCount).toBeGreaterThanOrEqual(2);

    // Negative checks for strict hamza spelling and strict harakat
    expect(
      evaluateStrictRubricLocally(ALL_ARABIC_U2_RUBRICS['ar-q-u2-l2-hamza-fix'], 'اهتدا يأدي يؤن التؤكد رأية')?.status,
    ).toBe('incorrect');
    expect(
      evaluateStrictRubricLocally(ALL_ARABIC_U2_RUBRICS['ar-q-u2-l3-makan-harakat'], 'مَوْرَد مَنْبِع مُسْتَخْرِج')?.status,
    ).toBe('incorrect');

    const u2l2MindTile = lessons[1].sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'shortAnswer' && t.data.questionId === 'ar-q-u2-l2-mind-beacon');
    expect(u2l2MindTile?.type).toBe('shortAnswer');
    if (u2l2MindTile?.type === 'shortAnswer') {
      const mindRes = evaluateShortAnswerLocally({
        courseId: 'prep3-term1-arabic',
        answer: ALL_ARABIC_U2_RUBRICS['ar-q-u2-l2-mind-beacon'].modelAnswer,
        localKeywords: u2l2MindTile.data.localKeywords,
        modelAnswer: ALL_ARABIC_U2_RUBRICS['ar-q-u2-l2-mind-beacon'].modelAnswer,
      });
      expect(mindRes.status).toBe('correct');
      expect(mindRes.score).toBe(1);
    }
  });
});

describe('Arabic Prep 3 Term 1 — Unit 3 (أَنَا وَالْمُسْتَقْبَلُ) & Full Course Activation', () => {
  const lessons: LessonPack[] = UNIT3_ARABIC_PACK.lessons;

  it('defines Unit 3 with 4 lessons, verified media paths, and passes validateCoursePack', () => {
    expect(UNIT3_ARABIC_PACK.id).toBe('ar-p3t1-u3');
    expect(UNIT3_ARABIC_PACK.number).toBe(3);
    expect(stripArabicMarks(UNIT3_ARABIC_PACK.title)).toContain('أنا والمستقبل');
    expect(lessons.map((l) => l.id)).toEqual([
      'ar-p3t1-u3-l1',
      'ar-p3t1-u3-l2',
      'ar-p3t1-u3-l3',
      'ar-p3t1-u3-l4',
    ]);
    expect(UNIT3_ARABIC_PACK.mediaAssets ?? []).toHaveLength(14);

    for (let i = 0; i < lessons.length; i += 1) {
      const lesson = lessons[i];
      expect(lesson.coverImage).toBe(`arabic/u3/cover-u3-l${i + 1}.jpg`);
      expect((lesson.mediaAssets ?? []).length).toBeGreaterThanOrEqual(2);
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'workedExample') {
            expect((tile as { trackProgress?: unknown }).trackProgress).toBeUndefined();
          }
        }
      }
    }

    expect(FULL_ARABIC_PACK.units.map((u) => u.id)).toEqual([
      'ar-p3t1-u1',
      'ar-p3t1-u2',
      'ar-p3t1-u3',
    ]);
    expect(FULL_ARABIC_PACK.mediaAssets ?? []).toHaveLength(42);
    expect(validateCoursePack(FULL_ARABIC_PACK)).toEqual([]);
  });

  it('maintains 1:1 parity across 42 Arabic mediaAssets, disk files, measured durations, Arabic captions, and clean VTTs', () => {
    const expectedDurations: Record<string, number> = {
      'arabic/u1/listen-u1-l1.mp3': 190,
      'arabic/u1/poem-u1-l4.mp3': 56,
      'arabic/u1/eval-u1-l4.mp3': 64,
      'arabic/u1/video-u1.mp4': 564,
      'arabic/u2/listen-u2-l1.mp3': 184,
      'arabic/u2/poem-u2-l4.mp3': 49,
      'arabic/u2/eval-u2-l4.mp3': 65,
      'arabic/u2/video-u2.mp4': 358,
      'arabic/u3/listen-u3-l1.mp3': 145,
      'arabic/u3/poem-u3-l4.mp3': 63,
      'arabic/u3/eval-u3-l4.mp3': 58,
      'arabic/u3/video-u3.mp4': 415,
    };
    const diskFiles = [1, 2, 3].flatMap((u) =>
      fs
        .readdirSync(path.resolve(process.cwd(), `public/media/arabic/u${u}`))
        .map((f) => `arabic/u${u}/${f}`),
    );
    const declared = getCourseMediaAssets('prep3-term1-arabic');
    expect(declared).toHaveLength(42);
    expect(new Set(declared)).toEqual(new Set(diskFiles));
    expect(new Set(FULL_ARABIC_PACK.mediaAssets ?? [])).toEqual(new Set(diskFiles));

    for (const rel of declared) {
      const fullPath = path.resolve(process.cwd(), 'public/media', rel);
      expect(fs.existsSync(fullPath), `Missing Arabic media file: ${fullPath}`).toBe(true);
      const stat = fs.statSync(fullPath);
      expect(stat.size).toBeGreaterThan(0);
      expect(stat.size).toBeLessThan(25 * 1024 * 1024);
      if (rel.endsWith('.vtt')) {
        const vtt = fs.readFileSync(fullPath, 'utf8');
        expect(vtt.startsWith('WEBVTT')).toBe(true);
        expect(vtt).not.toContain('$');
        const stripped = stripExemptProperNames(stripArabicMarks(vtt));
        expect(stripped, `Banned learner term in VTT ${rel}`).not.toMatch(BANNED_TERM_STRIPPED_RE);
        expect(stripped, `Banned "الدارسين" in VTT ${rel}`).not.toMatch(/(?:^|[^\u0621-\u064A])(?:[وف]?(?:[بكل]ال|لل|ال|[بكل])?)(?:دارسين|دارسون)(?:$|[^\u0621-\u064A])/);
      }
    }

    const seenPlayers = new Set<string>();
    const seenInfographics = new Set<string>();

    for (const unit of FULL_ARABIC_PACK.units) {
      const unitReferenced = new Set<string>();
      for (const lesson of unit.lessons) {
        expect(lesson.coverImage).toBeTruthy();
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
              expect(tile.data.captionLang).toBe('ar');
              expect(tile.data.captionLabel).toBe('النص العربي');
              expect(tile.data.dir).toBe('rtl');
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

  it('activates prep3-term1-arabic live in COURSE_CATALOG, registry, COURSE_RUBRICS, and links all 12 lessons u1-l1..u3-l4', () => {
    const manifest = COURSE_CATALOG.find((c) => c.id === 'prep3-term1-arabic');
    expect(manifest).toMatchObject({
      id: 'prep3-term1-arabic',
      gradeId: 'prep-3',
      termId: 'term-1',
      subjectId: 'arabic',
      status: 'available',
      access: 'free',
      unitsCount: 3,
      lessonsCount: 12,
      quizCount: 90,
      packId: 'prep3-term1-arabic',
    });

    const registered = getCoursePackById('prep3-term1-arabic');
    expect(registered?.id).toBe('prep3-term1-arabic');
    expect(getAllUnits('prep3-term1-arabic')).toHaveLength(3);
    const allLessons = getAllLessons('prep3-term1-arabic');
    const expectedIds = [
      'ar-p3t1-u1-l1',
      'ar-p3t1-u1-l2',
      'ar-p3t1-u1-l3',
      'ar-p3t1-u1-l4',
      'ar-p3t1-u2-l1',
      'ar-p3t1-u2-l2',
      'ar-p3t1-u2-l3',
      'ar-p3t1-u2-l4',
      'ar-p3t1-u3-l1',
      'ar-p3t1-u3-l2',
      'ar-p3t1-u3-l3',
      'ar-p3t1-u3-l4',
    ];
    expect(allLessons.map((l) => l.id)).toEqual(expectedIds);

    // Complete bidirectional prevLessonId/nextLessonId chain across all 12 lessons
    for (let i = 0; i < allLessons.length; i += 1) {
      const lesson = allLessons[i];
      const expectedPrev = i > 0 ? expectedIds[i - 1] : undefined;
      const expectedNext = i < expectedIds.length - 1 ? expectedIds[i + 1] : undefined;
      expect(lesson.prevLessonId, `prevLessonId on ${lesson.id}`).toBe(expectedPrev);
      expect(lesson.nextLessonId, `nextLessonId on ${lesson.id}`).toBe(expectedNext);
      expect(getPreviousLessonPack('prep3-term1-arabic', lesson.id)?.id).toBe(expectedPrev);
      expect(getNextLessonPack('prep3-term1-arabic', lesson.id)?.id).toBe(expectedNext);
    }

    expect(FULL_ARABIC_EXAM_BANK).toHaveLength(90);
    expect(getExamBankForCourse('prep3-term1-arabic')).toHaveLength(90);
    expect(ALL_ARABIC_FLASHCARDS.length).toBeGreaterThanOrEqual(
      ALL_ARABIC_U1_FLASHCARDS.length +
        ALL_ARABIC_U2_FLASHCARDS.length +
        ALL_ARABIC_U3_FLASHCARDS.length,
    );

    // All Arabic rubrics must be live in COURSE_RUBRICS
    for (const [key, rubric] of Object.entries(ALL_ARABIC_RUBRICS)) {
      expect(COURSE_RUBRICS[key], `Missing COURSE_RUBRICS entry for ${key}`).toEqual(rubric);
    }
  });

  it('enforces safe <= 64 char ASCII IDs and global uniqueness across Units 1, 2 & 3', () => {
    const seenLesson = new Set<string>([
      ...UNIT1_ARABIC_PACK.lessons.map((l) => l.id),
      ...UNIT2_ARABIC_PACK.lessons.map((l) => l.id),
    ]);
    const seenSection = new Set<string>([
      ...UNIT1_ARABIC_PACK.lessons.flatMap((l) => l.sections.map((s) => s.id)),
      ...UNIT2_ARABIC_PACK.lessons.flatMap((l) => l.sections.map((s) => s.id)),
    ]);
    const seenTile = new Set<string>([
      ...UNIT1_ARABIC_PACK.lessons.flatMap((l) => l.sections.flatMap((s) => s.tiles.map((t) => t.id))),
      ...UNIT2_ARABIC_PACK.lessons.flatMap((l) => l.sections.flatMap((s) => s.tiles.map((t) => t.id))),
    ]);
    const seenFlashcard = new Set<string>([
      ...ALL_ARABIC_U1_FLASHCARDS.map((fc) => fc.id),
      ...ALL_ARABIC_U2_FLASHCARDS.map((fc) => fc.id),
    ]);
    const seenExam = new Set<string>([
      ...UNIT1_ARABIC_EXAM_BANK.map((q) => q.id),
      ...UNIT2_ARABIC_EXAM_BANK.map((q) => q.id),
    ]);
    const seenRubrics = new Set<string>([
      ...Object.keys(ALL_ARABIC_U1_RUBRICS),
      ...Object.keys(ALL_ARABIC_U2_RUBRICS),
    ]);
    const seenReflectionKeys = new Set<string>();

    for (const lesson of [...UNIT1_ARABIC_PACK.lessons, ...UNIT2_ARABIC_PACK.lessons]) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'shortAnswer' && tile.data.reflectionKey) {
            seenReflectionKeys.add(tile.data.reflectionKey);
          }
        }
      }
    }

    expect(isSafeCurriculumId(UNIT3_ARABIC_PACK.id)).toBe(true);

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

    for (const fc of ALL_ARABIC_U3_FLASHCARDS) {
      expect(isSafeBlockId(fc.id)).toBe(true);
      expect(fc.id.length).toBeLessThanOrEqual(64);
      expect(seenFlashcard.has(fc.id)).toBe(false);
      seenFlashcard.add(fc.id);
    }

    for (const q of UNIT3_ARABIC_EXAM_BANK) {
      expect(isSafeBlockId(q.id)).toBe(true);
      expect(q.id.length).toBeLessThanOrEqual(64);
      expect(seenExam.has(q.id)).toBe(false);
      seenExam.add(q.id);
    }

    for (const [key, rubric] of Object.entries(ALL_ARABIC_U3_RUBRICS)) {
      expect(rubric.questionId).toBe(key);
      expect(isSafeBlockId(key)).toBe(true);
      expect(key.length).toBeLessThanOrEqual(64);
      expect(seenRubrics.has(key)).toBe(false);
      seenRubrics.add(key);
      expect(isSafeCurriculumId(rubric.courseId)).toBe(true);
      expect(isSafeCurriculumId(rubric.lessonId)).toBe(true);
      expect(isSafeCurriculumId(rubric.sectionId)).toBe(true);
    }
  });

  it('enforces Known-to-Unknown ordering and Worked-Example Fading across Unit 3 Lessons 1–4', () => {
    const [l1, l2, l3, l4] = lessons;

    const l1Opening = l1.sections[0].tiles.find(
      (t) => t.type === 'shortAnswer' && t.data.reflectionKey === 'ar-ref-u3-future-stance',
    );
    expect(l1Opening).toBeDefined();
    expect(l1Opening?.trackProgress).toBe(false);
    if (l1Opening?.type === 'shortAnswer') {
      expect(l1Opening.data.ungraded).toBe(true);
    }

    // L2 Ism Zaman fading: rule -> workedExample -> orderFlowBuilder -> spotBug -> shortAnswer
    const l2ZamanSection = l2.sections.find((s) =>
      stripArabicMarks(s.title).includes('اسم الزمان'),
    );
    expect(l2ZamanSection).toBeDefined();
    const l2RuleIdx = l2ZamanSection!.tiles.findIndex((t) => t.type === 'richText');
    const l2WorkedIdx = l2ZamanSection!.tiles.findIndex((t) => t.type === 'workedExample');
    const l2OrderIdx = l2ZamanSection!.tiles.findIndex((t) => t.type === 'orderFlowBuilder');
    const l2BugIdx = l2ZamanSection!.tiles.findIndex((t) => t.type === 'spotBug');
    const l2ShortIdx = l2ZamanSection!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(l2RuleIdx).toBeGreaterThanOrEqual(0);
    expect(l2WorkedIdx).toBeGreaterThan(l2RuleIdx);
    expect(l2OrderIdx).toBeGreaterThan(l2WorkedIdx);
    expect(l2BugIdx).toBeGreaterThan(l2OrderIdx);
    expect(l2ShortIdx).toBeGreaterThan(l2BugIdx);
    expect(stripArabicMarks(JSON.stringify(l2ZamanSection))).toContain('اسم المفعول');
    expect(stripArabicMarks(JSON.stringify(l2ZamanSection))).toContain('اسم المكان');

    // L2 Mutatarrifa Hamza fading: rule -> workedExample -> sortingBuckets -> spotBug -> shortAnswer
    const l2HamzaSection = l2.sections.find((s) =>
      stripArabicMarks(s.title).includes('الهمزة المتطرفة'),
    );
    expect(l2HamzaSection).toBeDefined();
    const l2HRule = l2HamzaSection!.tiles.findIndex((t) => t.type === 'richText');
    const l2HWorked = l2HamzaSection!.tiles.findIndex((t) => t.type === 'workedExample');
    const l2HSort = l2HamzaSection!.tiles.findIndex((t) => t.type === 'sortingBuckets');
    const l2HBug = l2HamzaSection!.tiles.findIndex((t) => t.type === 'spotBug');
    const l2HShort = l2HamzaSection!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(l2HRule).toBeGreaterThanOrEqual(0);
    expect(l2HWorked).toBeGreaterThan(l2HRule);
    expect(l2HSort).toBeGreaterThan(l2HWorked);
    expect(l2HBug).toBeGreaterThan(l2HSort);
    expect(l2HShort).toBeGreaterThan(l2HBug);

    // L3 Ism Ala fading: rule -> workedExample -> sortingBuckets -> spotBug -> shortAnswer
    const l3AlaSection = l3.sections.find((s) =>
      stripArabicMarks(s.title).includes('اسم الآلة'),
    );
    expect(l3AlaSection).toBeDefined();
    const l3RuleIdx = l3AlaSection!.tiles.findIndex((t) => t.type === 'richText');
    const l3WorkedIdx = l3AlaSection!.tiles.findIndex((t) => t.type === 'workedExample');
    const l3SortIdx = l3AlaSection!.tiles.findIndex((t) => t.type === 'sortingBuckets');
    const l3BugIdx = l3AlaSection!.tiles.findIndex((t) => t.type === 'spotBug');
    const l3ShortIdx = l3AlaSection!.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(l3RuleIdx).toBeGreaterThanOrEqual(0);
    expect(l3WorkedIdx).toBeGreaterThan(l3RuleIdx);
    expect(l3SortIdx).toBeGreaterThan(l3WorkedIdx);
    expect(l3BugIdx).toBeGreaterThan(l3SortIdx);
    expect(l3ShortIdx).toBeGreaterThan(l3BugIdx);

    // L4 recalls opening reflection
    const closingRecall = l4.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'reflectionRecall');
    expect(closingRecall?.type).toBe('reflectionRecall');
    if (closingRecall?.type === 'reflectionRecall') {
      expect(closingRecall.data.reflectionKey).toBe('ar-ref-u3-future-stance');
    }
  });

  it('preserves OCR-verified Unit 3 Ministry facts, grammar patterns, and all 8 verses of معروف الرصافي', () => {
    const [l1, l2, l3, l4] = lessons;

    const l1Stripped = stripArabicMarks(JSON.stringify(l1));
    expect(l1Stripped).toContain('يصوغ نصا');
    expect(l1Stripped).not.toContain('يصوع نصا');
    expect(l1Stripped).toContain('لا يتقنها');
    expect(l1Stripped).not.toContain('لا يثقنها');
    expect(l1Stripped).toContain('الذكاء الاصطناعي');

    const l2Stripped = stripArabicMarks(JSON.stringify(l2));
    expect(l2Stripped).toContain('حرفتك بين يديك');
    expect(l2Stripped).not.toContain('حزمتك');
    expect(l2Stripped).toContain('ابن خلدون');
    expect(l2Stripped).toContain('توماس إديسون');
    expect(l2Stripped).toContain('متقنا');
    expect(l2Stripped).not.toContain('مثقنا');
    for (const w of ['مغرس', 'موسم', 'مبدأ', 'معبر', 'مسعى', 'مكرم', 'متحقق', 'مستعاد']) {
      expect(l2Stripped).toContain(w);
    }
    for (const w of ['تبدأ', 'تكافؤ', 'يخطئ', 'جزء', 'بناء']) {
      expect(l2Stripped).toContain(w);
    }

    const l3Stripped = stripArabicMarks(JSON.stringify(l3));
    expect(l3Stripped).toContain('٢٠٢٢');
    expect(l3Stripped).toContain('٤٫٥ مليون فدان');
    expect(l3Stripped).toContain('روض الفرج');
    expect(l3Stripped).toContain('الضبعة');
    expect(l3Stripped).toContain('بغرض تعزيز');
    expect(l3Stripped).not.toContain('بعرض تعزيز');
    for (const w of ['منشار', 'مكنسة', 'مبرد', 'ثلاجة', 'قاطرة', 'حاسوب', 'فأس', 'قلم', 'سيف']) {
      expect(l3Stripped).toContain(w);
    }
    expect(l3Stripped).toContain('ناسا');
    expect(l3Stripped).toContain('٢٠٢٤');

    const poetryTile = l4.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'richText' && t.data.variant === 'poetry');
    expect(poetryTile).toBeDefined();
    if (poetryTile?.type === 'richText') {
      const verses = poetryTile.data.body
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.includes('∴'));
      expect(verses).toHaveLength(8);

      const strippedVerses = stripArabicMarks(verses.join('\n'));
      expect(strippedVerses).toContain('أرى مستقبل الأيام أولى');
      expect(strippedVerses).toContain('فما بلغ المقاصد غير ساع');
      expect(strippedVerses).toContain('ولا تلفت إلى الماضين جيدا');
      expect(strippedVerses).not.toContain('تلفث');
      expect(strippedVerses).toContain('وهل - إن كان حاضرنا شقيا -');
      expect(strippedVerses).toContain('طريف، واترك المجد التليدا');
      expect(strippedVerses).toContain('وخير الناس ذو حسب قديم');
      expect(strippedVerses).toContain('تقيم له مكارمه الشهودا');
      expect(strippedVerses).toContain('مضى الزمن القديم بهم حميدا');
    }

    const l4Stripped = stripArabicMarks(JSON.stringify(l4));
    expect(l4Stripped).toContain('معروف الرصافي');
    expect(l4Stripped).toContain('١٨٧٥');
    expect(l4Stripped).toContain('١٩٤٥');
    expect(l4Stripped).toContain('يصقلها');
    expect(l4Stripped).not.toContain('يصفلها');
    expect(l4Stripped).not.toContain('مثقنا');
  });

  it('includes >= 33 flashcards covering all 33 official vocab terms in Unit 3', () => {
    expect(ALL_ARABIC_U3_FLASHCARDS.length).toBeGreaterThanOrEqual(33);
    const terms = ALL_ARABIC_U3_FLASHCARDS.map((fc) => stripArabicMarks(fc.termAr));

    const requiredTerms = [
      // L2 (11)
      'وليدة', 'ثمرة', 'سواعد', 'الكامن', 'رصين', 'الريادة', 'مزيج', 'فريد', 'شتى', 'الدءوب', 'محور',
      // L3 (7)
      'تتبناها', 'المقنن', 'السحب الجائر', 'العمران', 'التكدس', 'يجسد', 'النماء',
      // L4 (15)
      'أولى', 'مطمح', 'يسود', 'المقاصد', 'ساع', 'سديد', 'عزمك', 'آت', 'جيد', 'شقي', 'طريف', 'حسب', 'ادعى', 'مكارمه', 'حميد',
    ];

    for (const term of requiredTerms) {
      expect(
        terms.some((t) => t.includes(term)),
        `Missing required Unit 3 flashcard term: ${term}`,
      ).toBe(true);
    }
  });

  it('has exactly 30 unique exam questions covering all 4 lessons, all 3 kinds, and balanced answer keys', () => {
    expect(UNIT3_ARABIC_EXAM_BANK).toHaveLength(30);
    const kinds = new Set(UNIT3_ARABIC_EXAM_BANK.map((q) => q.kind));
    expect(kinds).toEqual(new Set(['mcq', 'matching', 'sorting']));

    const validSectionsByLesson = new Map<string, Set<string>>();
    for (const lesson of lessons) {
      validSectionsByLesson.set(lesson.id, new Set(lesson.sections.map((s) => s.id)));
    }

    const coveredLessons = new Set<string>();
    const correctKeyCounts: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };

    for (const q of UNIT3_ARABIC_EXAM_BANK) {
      coveredLessons.add(q.lessonId);
      const secSet = validSectionsByLesson.get(q.lessonId);
      expect(secSet, `Unknown lessonId ${q.lessonId} on ${q.id}`).toBeDefined();
      expect(secSet!.has(q.sectionId), `Unknown sectionId ${q.sectionId} on ${q.id}`).toBe(true);
      expect(q.sourceTag?.trim().length).toBeGreaterThan(3);
      expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);

      if (q.kind === 'mcq') {
        expect(q.options.length).toBeGreaterThanOrEqual(4);
        const correctOpts = q.options.filter((o) => o.isCorrect);
        expect(correctOpts).toHaveLength(1);
        correctKeyCounts[correctOpts[0].id] = (correctKeyCounts[correctOpts[0].id] ?? 0) + 1;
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

    expect(coveredLessons).toEqual(
      new Set(['ar-p3t1-u3-l1', 'ar-p3t1-u3-l2', 'ar-p3t1-u3-l3', 'ar-p3t1-u3-l4']),
    );
    for (const key of ['a', 'b', 'c', 'd']) {
      expect(correctKeyCounts[key], `Expected balanced correct key '${key}'`).toBeGreaterThanOrEqual(5);
    }
  });

  it('maintains 100% parity between graded shortAnswer tiles and ALL_ARABIC_U3_RUBRICS, prevents hint leaks, and validates strict modes', () => {
    const referencedRubricIds = new Set<string>();
    let essayCount = 0;

    for (const lesson of lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'shortAnswer' || tile.data.ungraded) continue;

          const qId = tile.data.questionId;
          expect(qId, `Graded shortAnswer ${tile.id} must define questionId`).toBeTruthy();
          const rubric = ALL_ARABIC_U3_RUBRICS[qId!];
          expect(rubric, `Missing rubric for ${qId}`).toBeDefined();
          expect(rubric.courseId).toBe('prep3-term1-arabic');
          expect(rubric.lessonId).toBe(lesson.id);
          expect(rubric.sectionId).toBe(section.id);
          expect(rubric.modelAnswer.trim().length).toBeGreaterThan(5);
          expect(rubric.requiredConcepts.length).toBeGreaterThanOrEqual(1);
          referencedRubricIds.add(qId!);

          if (tile.data.localExactMode === 'arabicSpelling' || tile.data.localExactMode === 'arabicHarakat') {
            const expectedPolicy =
              tile.data.localExactMode === 'arabicSpelling' ? 'strictSpelling' : 'strictHarakat';
            expect(rubric.gradingPolicy).toBe(expectedPolicy);

            // Exact localRequiredKeywords parity with rubric.requiredConcepts
            expect(tile.data.localRequiredKeywords).toEqual(rubric.requiredConcepts);

            // Hints must NOT leak literal answer words
            const strippedHint = stripArabicMarks(tile.data.hint ?? '');
            for (const target of rubric.modelAnswer.split(/\s+/).filter(Boolean)) {
              const strippedTarget = stripArabicMarks(target);
              expect(
                strippedHint.includes(strippedTarget),
                `Hint on ${qId} leaks target word "${target}"`,
              ).toBe(false);
            }

            if (tile.data.quickChips && tile.data.quickChips.length > 0) {
              const targetAlternatives = rubric.requiredConcepts.flatMap((c) =>
                c.split('|').map((w) => w.trim()),
              );
              const hasDistractor = tile.data.quickChips.some(
                (chip) => !targetAlternatives.includes(chip.trim()),
              );
              expect(
                hasDistractor,
                `quickChips on ${qId} must include distractors`,
              ).toBe(true);
              expect(
                tile.data.quickChips,
                `quickChips on ${qId} must not match exact answer order`,
              ).not.toEqual(rubric.modelAnswer.split(/\s+/).filter(Boolean));
            }

            const localRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-arabic',
              answer: rubric.modelAnswer,
              localExactMode: tile.data.localExactMode,
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(localRes.status, `Strict local check failed for ${qId}`).toBe('correct');

            const rubricRes = evaluateStrictRubricLocally(rubric, rubric.modelAnswer);
            expect(rubricRes?.status, `Strict rubric check failed for ${qId}`).toBe('correct');
          }

          if (tile.data.localExactMode === 'essayStructure') {
            essayCount += 1;
            expect(rubric.gradingPolicy).toBe('essay');
            expect(tile.data.minWordCount).toBe(150);
            expect(tile.data.reflectionKey).toBeTruthy();
            expect(
              section.tiles.some((sibling) => sibling.type === 'checklist'),
              `Essay section ${section.id} must include a paired checklist self-review tile`,
            ).toBe(true);
            const essayRes = evaluateShortAnswerLocally({
              courseId: 'prep3-term1-arabic',
              answer: rubric.modelAnswer,
              localExactMode: 'essayStructure',
              localKeywords: tile.data.localKeywords,
              localRequiredKeywords: tile.data.localRequiredKeywords,
              minWordCount: tile.data.minWordCount,
              modelAnswer: tile.data.modelAnswer,
            });
            expect(
              essayRes.status,
              `Essay modelAnswer failed local essayStructure check for ${qId}: ${essayRes.feedback}`,
            ).toBe('correct');
          }
        }
      }
    }

    expect(new Set(Object.keys(ALL_ARABIC_U3_RUBRICS))).toEqual(referencedRubricIds);
    expect(essayCount).toBeGreaterThanOrEqual(2);

    // Negative checks for strict Unit 3 grammar & spelling
    expect(
      evaluateStrictRubricLocally(ALL_ARABIC_U3_RUBRICS['ar-q-u3-l2-zaman-harakat'], 'مَغْرَس مَوْسَم مُعْبَر مُسْتَعِيد')?.status,
    ).toBe('incorrect');
    // Grammatically exact idafa answer (single damma, no tanwin on mudaf nouns) must grade correct (score 1.0)
    const zamanIdafaRubric = evaluateStrictRubricLocally(
      ALL_ARABIC_U3_RUBRICS['ar-q-u3-l2-zaman-harakat'],
      'مَغْرِسُ مَوْسِمٌ مَعْبَرٌ مُسْتَعَادُ',
    );
    expect(zamanIdafaRubric?.status).toBe('correct');
    expect(zamanIdafaRubric?.score).toBe(1.0);
    const zamanIdafaLocal = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-arabic',
      answer: 'مَغْرِسُ مَوْسِمٌ مَعْبَرٌ مُسْتَعَادُ',
      localExactMode: 'arabicHarakat',
      preserveOrder: true,
      localRequiredKeywords: ALL_ARABIC_U3_RUBRICS['ar-q-u3-l2-zaman-harakat'].requiredConcepts,
      modelAnswer: ALL_ARABIC_U3_RUBRICS['ar-q-u3-l2-zaman-harakat'].modelAnswer,
    });
    expect(zamanIdafaLocal.status).toBe('correct');
    expect(zamanIdafaLocal.score).toBe(1.0);
    expect(
      evaluateStrictRubricLocally(
        ALL_ARABIC_U3_RUBRICS['ar-q-u3-l2-zaman-harakat'],
        'مَوْسِم مَغْرِس مُسْتَعَاد مَعْبَر',
      )?.status,
    ).toBe('incorrect');
    expect(
      evaluateStrictRubricLocally(ALL_ARABIC_U3_RUBRICS['ar-q-u3-l2-mutatarrifa-fix'], 'نقرء شاطيء تلكئ جزأ الدفأ')?.status,
    ).toBe('incorrect');
    expect(
      evaluateStrictRubricLocally(ALL_ARABIC_U3_RUBRICS['ar-q-u3-l3-ala-harakat'], 'مَنْشَار مَبْرَد حاسوب ثَلاجَة')?.status,
    ).toBe('incorrect');
    expect(
      evaluateStrictRubricLocally(ALL_ARABIC_U3_RUBRICS['ar-q-u3-l3-hamza-apps'], 'يجرأ شيئ لجؤ جزأ التباطأ')?.status,
    ).toBe('incorrect');

    // Positive/negative checks on Unit 3 Lesson 4 localKeywords & rubric alignment
    const l4 = lessons[3];
    const u3l4ImageryTile = l4.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'shortAnswer' && t.data.questionId === 'ar-q-u3-l4-imagery-rusafi');
    expect(u3l4ImageryTile?.type).toBe('shortAnswer');
    if (u3l4ImageryTile?.type === 'shortAnswer') {
      const imageryRubric = ALL_ARABIC_U3_RUBRICS['ar-q-u3-l4-imagery-rusafi'];
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-arabic',
          answer: imageryRubric.modelAnswer,
          localKeywords: u3l4ImageryTile.data.localKeywords,
          modelAnswer: imageryRubric.modelAnswer,
        }).status,
      ).toBe('correct');
      const withNatija = evaluateShortAnswerLocally({
        courseId: 'prep3-term1-arabic',
        answer: 'أمر للنصح مع تصوير العزم، ونهي للتحذير، وتقيم له مكارمه نتيجة لما قبلها، ويتفق مع شوقي في رفض التمني والعمل بسديد الرأي.',
        localKeywords: u3l4ImageryTile.data.localKeywords,
      });
      const withNatijatuha = evaluateShortAnswerLocally({
        courseId: 'prep3-term1-arabic',
        answer: 'أمر للنصح مع تصوير العزم، ونهي للتحذير، وتقيم له مكارمه نتيجتها لما قبلها، ويتفق مع شوقي في رفض التمني والعمل بسديد الرأي.',
        localKeywords: u3l4ImageryTile.data.localKeywords,
      });
      expect(withNatija.matchedConcepts).toContain('نتيجة');
      expect(withNatijatuha.matchedConcepts).toContain('نتيجة');
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-arabic',
          answer: 'يتحدث البيت عن الفخر بالماضي.',
          localKeywords: u3l4ImageryTile.data.localKeywords,
        }).status,
      ).toBe('incorrect');
    }

    const u3l4ListenTile = l4.sections
      .flatMap((s) => s.tiles)
      .find((t) => t.type === 'shortAnswer' && t.data.questionId === 'ar-q-u3-l4-eval-listening');
    expect(u3l4ListenTile?.type).toBe('shortAnswer');
    if (u3l4ListenTile?.type === 'shortAnswer') {
      const listenRubric = ALL_ARABIC_U3_RUBRICS['ar-q-u3-l4-eval-listening'];
      const modelListenRes = evaluateShortAnswerLocally({
        courseId: 'prep3-term1-arabic',
        answer: listenRubric.modelAnswer,
        localKeywords: u3l4ListenTile.data.localKeywords,
        modelAnswer: listenRubric.modelAnswer,
      });
      expect(modelListenRes.status).toBe('correct');
      expect(modelListenRes.missingConcepts).toEqual([]);
      for (const variant of ['وطن', 'وطنه', 'وطنك']) {
        const variantRes = evaluateShortAnswerLocally({
          courseId: 'prep3-term1-arabic',
          answer: `نستخدم الآلة بوعي ولا نترك لها قيادة عقولنا لأنها بلا روح أو تجاربه ونستمع لأهل الخبرة لنخدم ${variant}.`,
          localKeywords: u3l4ListenTile.data.localKeywords,
        });
        expect(variantRes.missingConcepts).toEqual([]);
      }
      expect(
        evaluateShortAnswerLocally({
          courseId: 'prep3-term1-arabic',
          answer: 'النجاح له طريق واحد فقط.',
          localKeywords: u3l4ListenTile.data.localKeywords,
        }).status,
      ).toBe('incorrect');
    }

    // Known-to-Unknown & Morphology checks for Unit 2 L2 and Unit 3 L4
    const u2l2Json = JSON.stringify(UNIT2_ARABIC_PACK.lessons[1]);
    expect(u2l2Json).not.toContain('صفة مشبهة');
    expect(u2l2Json).not.toContain('الهمزة المتطرفة بعد فتح');
    expect(JSON.stringify(l4)).not.toContain('استقبل/اقتبل');
  });
});
