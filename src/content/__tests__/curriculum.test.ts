import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ACTIVE_PHASE1_COURSE_ID,
  CATALOG_GRADES,
  CATALOG_TERMS_META,
  COURSE_CATALOG,
  COURSE_RUBRICS,
  ICT_PREP3_TERM1_PACK,
  PLATFORM_BRAND,
  SCIENCE_PREP3_TERM1_PACK,
  UNIT1_ICT_EXAM_BANK,
  UNIT1_ICT_PACK,
  UNIT2_ICT_EXAM_BANK,
  UNIT2_ICT_PACK,
  getAllCoursePacks,
  getAllLessons,
  getAllUnits,
  getCourseManifest,
  getCourseMediaAssets,
  getCoursePackById,
  getCoursesByFilter,
  getExamBankForCourse,
  getFlashcardsForCourse,
  getLessonById,
  getLessonPack,
  getNextLessonPack,
  getPreviousLessonPack,
  validateCoursePack,
  validateLessonSection,
  validateLessonTile,
} from '../index';
import type { LessonTile } from '@/types/curriculum';
import { isSafeBlockId, isSafeCurriculumId } from '@/lib/storage/progress';

const DIACRITICS_TATWEEL_RE = /[\u064B-\u065F\u0670\u0640]/g;
const BANNED_PROCLITIC_SRC =
  '(?:[\u0648\u0641]?(?:[\u0628\u0643\u0644]\u0627\u0644|\u0644\u0644|\u0627\u0644|[\u0628\u0643\u0644])?)';
const BANNED_PRON_SRC =
  '(?:\u0647\u0645\u0627|\u0647\u0645|\u0647\u0646|\u0643\u0645\u0627|\u0643\u0645|\u0643\u0646|\u0646\u0627|\u0647\u0627|\u0647|\u0643|\u064a)';
const BANNED_TA_PRON_SRC = `\u062a${BANNED_PRON_SRC}`;
const BANNED_END_SRC = `(?:\u062a\u0627\u0646|\u062a\u064a\u0646|\u0627\u062a|\u0627\u0646|\u064a\u0646|\u0648\u0646|\u0648|\u0629|\u0627)?${BANNED_PRON_SRC}?`;
const BANNED_TERM_RE = new RegExp(
  `(?:^|[^\u0621-\u064A])${BANNED_PROCLITIC_SRC}(?:\u0637\u0627\u0644\u0628(?:${BANNED_TA_PRON_SRC}|${BANNED_END_SRC})|\u0637\u0644\u0627\u0628${BANNED_PRON_SRC}?|\u062a\u0644\u0645\u064a\u0630(?:${BANNED_TA_PRON_SRC}|${BANNED_END_SRC})|\u062a\u0644\u0627\u0645\u064a\u0630${BANNED_PRON_SRC}?|\u062a\u0644\u0627\u0645\u0630(?:\u0629|${BANNED_TA_PRON_SRC}))(?:$|[^\u0621-\u064A])`,
);
const BANNED_TERM_EXEMPT_PATRONYMIC_RE =
  /\u0639\u0644\u064a\s+\u0628\u0646\s+(?:\u0623|\u0627)\u0628\u064a\s+\u0637\u0627\u0644\u0628/g;

function normalizeForBannedTermCheck(text: string): string {
  return text.replace(DIACRITICS_TATWEEL_RE, '').replace(BANNED_TERM_EXEMPT_PATRONYMIC_RE, '');
}
const LOOKBEHIND_POSITIVE = '(' + '?<=';
const LOOKBEHIND_NEGATIVE = '(' + '?<!';

const LOCKED_SCIENCE_MEDIA_FILES = [
  'science/u1/cover-l1.png',
  'science/u1/cover-l2.png',
  'science/u1/cover-l3.png',
  'science/u1/fig-mg-burning.png',
  'science/u1/fig-sodium-water.png',
  'science/u1/fig-combustion-triangle.png',
  'science/u1/fig-lungs-comparison.png',
  'science/u1/infographic-l1.png',
  'science/u1/infographic-l2.png',
  'science/u1/infographic-l3.png',
  'science/u1/mindmap-l1.png',
  'science/u1/mindmap-l2.png',
  'science/u1/mindmap-l3.png',
  'science/u1/summary-l1.mp3',
  'science/u1/summary-l1.vtt',
  'science/u1/summary-l2.mp3',
  'science/u1/summary-l2.vtt',
  'science/u1/summary-l3.mp3',
  'science/u1/summary-l3.vtt',
  'science/u1/video-l1.mp4',
  'science/u1/video-l1.vtt',
  'science/u1/video-l2.mp4',
  'science/u1/video-l2.vtt',
  'science/u1/video-l3.mp4',
  'science/u1/video-l3.vtt',
  'science/u2/cover-l1.png',
  'science/u2/cover-l2.png',
  'science/u2/cover-l3.png',
  'science/u2/fig-u2-l1-circuit-symbols.png',
  'science/u2/fig-u2-l1-cells-series-parallel.png',
  'science/u2/fig-u2-l2-ohms-law-circuit.png',
  'science/u2/fig-u2-l2-energy-cost.png',
  'science/u2/fig-u2-l3-electromagnet-bell.png',
  'science/u2/fig-u2-l3-motor-generator.png',
  'science/u2/infographic-l1.png',
  'science/u2/infographic-l2.png',
  'science/u2/infographic-l3.png',
  'science/u2/mindmap-l1.png',
  'science/u2/mindmap-l2.png',
  'science/u2/mindmap-l3.png',
  'science/u2/summary-l1.mp3',
  'science/u2/summary-l1.vtt',
  'science/u2/summary-l2.mp3',
  'science/u2/summary-l2.vtt',
  'science/u2/summary-l3.mp3',
  'science/u2/summary-l3.vtt',
  'science/u2/video-l1.mp4',
  'science/u2/video-l1.vtt',
  'science/u2/video-l2.mp4',
  'science/u2/video-l2.vtt',
  'science/u2/video-l3.mp4',
  'science/u2/video-l3.vtt',
  'science/u3/cover-l1.png',
  'science/u3/cover-l2.png',
  'science/u3/fig-u3-l1-dna-alleles.png',
  'science/u3/fig-u3-l1-mendel-punnett.png',
  'science/u3/fig-u3-l2-growth-curve.png',
  'science/u3/fig-u3-l2-peppered-moths.png',
  'science/u3/infographic-l1.png',
  'science/u3/infographic-l2.png',
  'science/u3/mindmap-l1.png',
  'science/u3/mindmap-l2.png',
  'science/u3/summary-l1.mp3',
  'science/u3/summary-l1.vtt',
  'science/u3/summary-l2.mp3',
  'science/u3/summary-l2.vtt',
  'science/u3/video-l1.mp4',
  'science/u3/video-l1.vtt',
  'science/u3/video-l2.mp4',
  'science/u3/video-l2.vtt',
  'science/u4/cover-l1.png',
  'science/u4/cover-l2.png',
  'science/u4/fig-u4-l1-fossil-types.png',
  'science/u4/fig-u4-l1-homologous-archaeopteryx.png',
  'science/u4/fig-u4-l2-geologic-timescale.png',
  'science/u4/fig-u4-l2-strata-correlation.png',
  'science/u4/infographic-l1.png',
  'science/u4/infographic-l2.png',
  'science/u4/mindmap-l1.png',
  'science/u4/mindmap-l2.png',
  'science/u4/summary-l1.mp3',
  'science/u4/summary-l1.vtt',
  'science/u4/summary-l2.mp3',
  'science/u4/summary-l2.vtt',
  'science/u4/video-l1.mp4',
  'science/u4/video-l1.vtt',
  'science/u4/video-l2.mp4',
  'science/u4/video-l2.vtt',
];

function walkFiles(dir: string, exts: ReadonlySet<string>): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.next') continue;
      out.push(...walkFiles(full, exts));
    } else if (exts.has(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

describe('Zaty Multi-Subject Catalog, Science Unit 1 & Unit 2 Curriculum & AGENTS.md Audits', () => {
  it('exposes the dynamic multi-subject topology and lookup helpers accurately', () => {
    expect(PLATFORM_BRAND.nameAr).toBe('ذاتي');
    expect(PLATFORM_BRAND.nameEn).toBe('Zaty');
    expect(CATALOG_GRADES.map((g) => g.id)).toEqual(['prep-1', 'prep-2', 'prep-3', 'sec-1']);
    expect(CATALOG_TERMS_META.map((t) => t.id)).toEqual(['term-1', 'term-2']);

    const scienceManifest = getCourseManifest('prep3-term1-science');
    expect(scienceManifest).toMatchObject({
      id: 'prep3-term1-science',
      status: 'available',
      unitsCount: 4,
      lessonsCount: 10,
      quizCount: 60,
      packId: 'prep3-term1-science',
    });

    const ictManifest = COURSE_CATALOG.find((c) => c.id === 'prep3-term1-ict');
    expect(ictManifest).toMatchObject({
      status: 'available',
      badgeText: 'المنهج كامل',
      unitsCount: 2,
      lessonsCount: 9,
      quizCount: 72,
      packId: 'prep3-term1-ict',
    });
    expect(ictManifest?.quizCount).toBe(
      UNIT1_ICT_EXAM_BANK.length + UNIT2_ICT_EXAM_BANK.length,
    );

    expect(getCoursesByFilter('prep-3', 'term-1').length).toBeGreaterThanOrEqual(4);
    expect(getAllCoursePacks().map((p) => p.id)).toEqual([
      'prep3-term1-science',
      'prep3-term1-ict',
      'prep3-term1-social',
      'prep3-term1-math',
      'prep3-term1-arabic',
      'prep3-term1-english',
    ]);
    expect(getCoursePackById('prep3-term1-science')?.id).toBe('prep3-term1-science');
    expect(getCoursePackById('prep3-term1-ict')?.id).toBe('prep3-term1-ict');
    expect(getCoursePackById('__proto__')).toBeUndefined();

    const units = getAllUnits(ACTIVE_PHASE1_COURSE_ID);
    const lessons = getAllLessons(ACTIVE_PHASE1_COURSE_ID);
    expect(units).toHaveLength(4);
    expect(lessons).toHaveLength(10);
    expect(lessons.map((l) => l.id)).toEqual([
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

    expect(getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')?.order).toBe(1);
    expect(getLessonById('sci-p3t1-u1-l2')?.order).toBe(2);
    expect(getLessonById('sci-p3t1-u2-l1')?.order).toBe(1);
    expect(getNextLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')?.id).toBe('sci-p3t1-u1-l2');
    expect(getNextLessonPack('prep3-term1-science', 'sci-p3t1-u1-l3')?.id).toBe('sci-p3t1-u2-l1');
    expect(getNextLessonPack('prep3-term1-science', 'sci-p3t1-u2-l3')?.id).toBe('sci-p3t1-u3-l1');
    expect(getNextLessonPack('prep3-term1-science', 'sci-p3t1-u3-l2')?.id).toBe('sci-p3t1-u4-l1');
    expect(getNextLessonPack('prep3-term1-science', 'sci-p3t1-u4-l2')).toBeUndefined();
    expect(getPreviousLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')).toBeUndefined();
    expect(getPreviousLessonPack('prep3-term1-science', 'sci-p3t1-u1-l2')?.id).toBe(
      'sci-p3t1-u1-l1',
    );
    expect(getPreviousLessonPack('prep3-term1-science', 'sci-p3t1-u2-l2')?.id).toBe(
      'sci-p3t1-u2-l1',
    );
    expect(getFlashcardsForCourse('prep3-term1-science').length).toBeGreaterThanOrEqual(70);
    expect(getFlashcardsForCourse('prep3-term1-science', 'sci-p3t1-u1-l1').length).toBeGreaterThanOrEqual(6);
    expect(getFlashcardsForCourse('prep3-term1-science', 'sci-p3t1-u2-l1')).toHaveLength(8);
    expect(getFlashcardsForCourse('prep3-term1-science', 'sci-p3t1-u2-l2')).toHaveLength(8);
    expect(getFlashcardsForCourse('prep3-term1-science', 'sci-p3t1-u2-l3')).toHaveLength(7);
    expect(getFlashcardsForCourse('prep3-term1-science', 'sci-p3t1-u3-l1')).toHaveLength(7);
    expect(getFlashcardsForCourse('prep3-term1-science', 'sci-p3t1-u3-l2')).toHaveLength(7);
    expect(getFlashcardsForCourse('prep3-term1-science', 'sci-p3t1-u4-l1')).toHaveLength(7);
    expect(getFlashcardsForCourse('prep3-term1-science', 'sci-p3t1-u4-l2')).toHaveLength(7);

    expect(ICT_PREP3_TERM1_PACK.courseId).toBe('prep3-term1-ict');
    expect(getAllUnits('prep3-term1-ict')).toHaveLength(2);
    expect(getAllLessons('prep3-term1-ict').map((l) => l.id)).toEqual([
      'ict-p3t1-u1-l1',
      'ict-p3t1-u1-l2',
      'ict-p3t1-u1-l3',
      'ict-p3t1-u1-l4',
      'ict-p3t1-u1-l5',
      'ict-p3t1-u2-l1',
      'ict-p3t1-u2-l2',
      'ict-p3t1-u2-l3',
      'ict-p3t1-u2-l4',
    ]);
    expect(getNextLessonPack('prep3-term1-ict', 'ict-p3t1-u1-l1')?.id).toBe('ict-p3t1-u1-l2');
    expect(getNextLessonPack('prep3-term1-ict', 'ict-p3t1-u1-l5')?.id).toBe('ict-p3t1-u2-l1');
    expect(getPreviousLessonPack('prep3-term1-ict', 'ict-p3t1-u2-l1')?.id).toBe('ict-p3t1-u1-l5');
    expect(getNextLessonPack('prep3-term1-ict', 'ict-p3t1-u2-l4')).toBeUndefined();
    expect(getPreviousLessonPack('prep3-term1-ict', 'ict-p3t1-u1-l5')?.id).toBe('ict-p3t1-u1-l4');
    expect(getCourseMediaAssets('prep3-term1-ict')).toHaveLength(81);
  });

  it('enforces ASCII <= 64 char namespaced IDs and global uniqueness across CoursePack, Flashcards, ExamBank & Rubrics', () => {
    const seenLessonIds = new Set<string>();
    const seenSectionIds = new Set<string>();
    const seenTileIds = new Set<string>();
    const seenFlashcardIds = new Set<string>();
    const seenExamIds = new Set<string>();

    for (const pack of getAllCoursePacks()) {
      expect(isSafeCurriculumId(pack.id)).toBe(true);
      expect(isSafeCurriculumId(pack.courseId)).toBe(true);

      for (const unit of pack.units) {
        expect(isSafeCurriculumId(unit.id)).toBe(true);
        expect(unit.id.length).toBeLessThanOrEqual(64);

        for (const lesson of unit.lessons) {
          expect(isSafeCurriculumId(lesson.id)).toBe(true);
          expect(lesson.id.length).toBeLessThanOrEqual(64);
          expect(seenLessonIds.has(lesson.id)).toBe(false);
          seenLessonIds.add(lesson.id);

          for (const section of lesson.sections) {
            expect(isSafeCurriculumId(section.id)).toBe(true);
            expect(section.id.length).toBeLessThanOrEqual(64);
            expect(seenSectionIds.has(section.id)).toBe(false);
            seenSectionIds.add(section.id);

            for (const tile of section.tiles) {
              expect(isSafeBlockId(tile.id)).toBe(true);
              expect(tile.id.length).toBeLessThanOrEqual(64);
              expect(seenTileIds.has(tile.id)).toBe(false);
              seenTileIds.add(tile.id);

              if (tile.type === 'shortAnswer') {
                if (tile.data.questionId) {
                  expect(isSafeBlockId(tile.data.questionId)).toBe(true);
                  expect(tile.data.questionId.length).toBeLessThanOrEqual(64);
                }
                if (tile.data.reflectionKey) {
                  expect(isSafeBlockId(tile.data.reflectionKey)).toBe(true);
                  expect(tile.data.reflectionKey.length).toBeLessThanOrEqual(64);
                }
              }
            }
          }

          for (const fc of lesson.flashcards) {
            expect(isSafeBlockId(fc.id)).toBe(true);
            expect(fc.id.length).toBeLessThanOrEqual(64);
            expect(seenFlashcardIds.has(fc.id)).toBe(false);
            seenFlashcardIds.add(fc.id);
          }
        }

        for (const q of unit.examBank) {
          expect(isSafeBlockId(q.id)).toBe(true);
          expect(q.id.length).toBeLessThanOrEqual(64);
          expect(seenExamIds.has(q.id)).toBe(false);
          seenExamIds.add(q.id);
        }
      }
    }

    for (const [key, rubric] of Object.entries(COURSE_RUBRICS)) {
      expect(rubric.questionId).toBe(key);
      expect(isSafeBlockId(key)).toBe(true);
      expect(key.length).toBeLessThanOrEqual(64);
      expect(isSafeCurriculumId(rubric.courseId)).toBe(true);
      expect(isSafeCurriculumId(rubric.lessonId)).toBe(true);
      expect(isSafeCurriculumId(rubric.sectionId)).toBe(true);
    }
  });

  it('satisfies AGENTS.md Known-to-Unknown ordering, Worked-Example Fading, and SPEC §6 scientific accuracy invariants', () => {
    const l1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')!;
    const l2 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l2')!;
    const l3 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l3')!;

    // 1. Opening reflection in L1-S1 and closing recall in L3-S6
    const l1s1 = l1.sections[0];
    expect(l1s1.id).toBe('sci-p3t1-u1-l1-s1');
    const openingReflection = l1s1.tiles.find(
      (t) => t.type === 'shortAnswer' && t.data.reflectionKey === 'sci-p3t1-u1-smoking-stance',
    );
    expect(openingReflection).toBeDefined();
    expect(openingReflection?.trackProgress).toBe(false);
    if (openingReflection?.type === 'shortAnswer') {
      expect(openingReflection.data.ungraded).toBe(true);
    }

    const l3Closing = l3.sections[l3.sections.length - 1];
    expect(l3Closing.id).toBe('sci-p3t1-u1-l3-s6');
    const closingRecall = l3Closing.tiles.find((t) => t.type === 'reflectionRecall');
    expect(closingRecall?.type).toBe('reflectionRecall');
    if (closingRecall?.type === 'reflectionRecall') {
      expect(closingRecall.data.reflectionKey).toBe('sci-p3t1-u1-smoking-stance');
    }

    // 2. Known-to-Unknown: HgO decomposition is taught in L1-S2 BEFORE L1-S2 assessment tiles
    const l1s2 = l1.sections[1];
    expect(l1s2.id).toBe('sci-p3t1-u1-l1-s2');
    const l1s2TeachIdx = l1s2.tiles.findIndex(
      (t) => t.type === 'tabs' && JSON.stringify(t).includes('HgO'),
    );
    const l1s2McqIdx = l1s2.tiles.findIndex((t) => t.type === 'mcqQuestion');
    const l1s2SaIdx = l1s2.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(l1s2TeachIdx).toBeGreaterThanOrEqual(0);
    expect(l1s2McqIdx).toBeGreaterThan(l1s2TeachIdx);
    expect(l1s2SaIdx).toBeGreaterThan(l1s2TeachIdx);

    // 3. Known-to-Unknown: 17-element staircaseList appears in L1-S4 BEFORE reactivity prediction exercises
    const l1s4Idx = l1.sections.findIndex((s) => s.id === 'sci-p3t1-u1-l1-s4');
    const l1s4 = l1.sections[l1s4Idx];
    const staircaseIdx = l1s4.tiles.findIndex((t) => t.type === 'staircaseList');
    const s4SortIdx = l1s4.tiles.findIndex((t) => t.type === 'sortingBuckets');
    const s4McqIdx = l1s4.tiles.findIndex((t) => t.type === 'mcqQuestion');
    expect(staircaseIdx).toBeGreaterThanOrEqual(0);
    expect(s4SortIdx).toBeGreaterThan(staircaseIdx);
    expect(s4McqIdx).toBeGreaterThan(staircaseIdx);

    const staircaseTile = l1s4.tiles[staircaseIdx];
    if (staircaseTile.type === 'staircaseList') {
      expect(staircaseTile.data.items).toHaveLength(17);
      expect(staircaseTile.data.items.map((i) => i.symbol)).toEqual([
        'K', 'Na', 'Li', 'Ba', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Sn', 'Pb', 'H', 'Cu', 'Hg', 'Ag', 'Pt', 'Au',
      ]);
      const hydrogen = staircaseTile.data.items.find((i) => i.symbol === 'H');
      expect(hydrogen?.isReference).toBe(true);
    }

    // No reactivity-series prediction question appears in sections earlier than L1-S4
    for (let i = 0; i < l1s4Idx; i += 1) {
      const serializedEarlier = JSON.stringify(l1.sections[i]);
      expect(serializedEarlier).not.toMatch(/تلي الهيدروجين|تسبق الهيدروجين/);
    }

    // 4. Scientific accuracy checks across Lesson 1, Lesson 2, Lesson 3
    const l1Text = JSON.stringify(l1);
    const l2Text = JSON.stringify(l2);
    const l3Text = JSON.stringify(l3);

    // 2Na + 2H2O -> 2NaOH + H2 + heat & dry sand extinguishing
    const l1s3Text = JSON.stringify(l1.sections[2]);
    expect(l1s3Text).toContain('2\\\\text{Na}_{(s)} + 2\\\\text{H}_2\\\\text{O}_{(l)} \\\\rightarrow 2\\\\text{NaOH}_{(aq)} + \\\\text{H}_{2(g)}\\\\uparrow + \\\\text{heat}');
    expect(l1Text).toContain('الرمل الجاف');

    // Limewater turbidity explicitly states insoluble white precipitate CaCO3
    expect(l1Text).toMatch(/CaCO\}?_?\{?3/);
    expect(l1Text).toContain('راسب أبيض غير ذائب');
    expect(l2Text).toMatch(/CaCO\}?_?\{?3/);

    // Colorless AgNO3 solution
    expect(l1Text).toContain('نترات الفضة **عديم اللون**');
    expect(l1Text).toMatch(/AgNO\}?_?3/);

    // Exact textbook terms: متسلسلة النشاط الكيميائي & مثلث الاحتراق
    expect(l1Text).toContain('متسلسلة النشاط الكيميائي');
    expect(l2Text).toContain('مثلث الاحتراق');
    expect(l2Text).toMatch(/CoCl\}?_?2/);
    expect(l3Text).toContain('البولونيوم-٢١٠');

    // 5. Worked-Example Fading presence across Lesson 1 (worked example -> partial completion -> scaffolded -> independent)
    expect(l1s2.tiles.some((t) => t.type === 'richText' && t.data.heading?.includes('مثال محلول'))).toBe(true);
    expect(l1s2.tiles.some((t) => t.type === 'shortAnswer' && t.data.prompt.includes('أكمل المعادلة'))).toBe(true);
    expect(l1.sections.some((s) => s.tiles.some((t) => t.type === 'sortingBuckets'))).toBe(true);
    expect(l1.sections.some((s) => s.tiles.some((t) => t.type === 'matchingPairs'))).toBe(true);
    expect(l1.sections[4].tiles.some((t) => t.type === 'shortAnswer' && t.data.prompt.includes('اكتب المعادلة'))).toBe(true);

    // 6. Unit 2 Known-to-Unknown, Worked-Example Fading, and Textbook Accuracy Invariants
    const u2l1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u2-l1')!;
    const u2l2 = getLessonPack('prep3-term1-science', 'sci-p3t1-u2-l2')!;
    const u2l3 = getLessonPack('prep3-term1-science', 'sci-p3t1-u2-l3')!;

    const u2l1s3 = u2l1.sections[2];
    expect(u2l1s3.id).toBe('sci-p3t1-u2-l1-s3');
    const iFormulaIdx = u2l1s3.tiles.findIndex(
      (t) => t.type === 'richText' && t.data.body.includes('I = \\frac{Q}{t}'),
    );
    expect(iFormulaIdx).toBeGreaterThanOrEqual(0);
    expect(u2l1s3.tiles.findIndex((t) => t.type === 'shortAnswer')).toBeGreaterThan(iFormulaIdx);
    expect(u2l1s3.tiles.findIndex((t) => t.type === 'mcqQuestion')).toBeGreaterThan(iFormulaIdx);

    const u2l1s4 = u2l1.sections[3];
    expect(u2l1s4.id).toBe('sci-p3t1-u2-l1-s4');
    const vFormulaIdx = u2l1s4.tiles.findIndex(
      (t) => t.type === 'richText' && t.data.body.includes('V = \\frac{W}{Q}'),
    );
    expect(vFormulaIdx).toBeGreaterThanOrEqual(0);
    expect(u2l1s4.tiles.findIndex((t) => t.type === 'sortingBuckets')).toBeGreaterThan(vFormulaIdx);
    expect(u2l1s4.tiles.findIndex((t) => t.type === 'mcqQuestion')).toBeGreaterThan(vFormulaIdx);

    const u2l1s7 = u2l1.sections[6];
    expect(u2l1s7.id).toBe('sci-p3t1-u2-l1-s7');
    const symTableIdx = u2l1s7.tiles.findIndex((t) => t.id === 'u2-l1-s7-symbols-table');
    expect(symTableIdx).toBeGreaterThanOrEqual(0);
    expect(u2l1s7.tiles.findIndex((t) => t.type === 'matchingPairs')).toBeGreaterThan(symTableIdx);
    expect(u2l1s7.tiles.findIndex((t) => t.type === 'mcqQuestion')).toBeGreaterThan(symTableIdx);

    const u2l1Text = JSON.stringify(u2l1);
    const u2l2Text = JSON.stringify(u2l2);
    const u2l3Text = JSON.stringify(u2l3);
    expect(JSON.stringify(u2l1.sections.slice(1))).not.toContain('قانون أوم');
    expect(u2l1Text).toContain('مثال محلول');
    expect(u2l1Text).toContain('أكمل الحل');
    expect(u2l1Text).toContain('1093');
    expect(u2l1Text).toContain('التنجستين');
    expect(u2l1Text).toContain('الاتجاه الاصطلاحي');

    expect(u2l2Text).toContain('مثال محلول');
    expect(u2l2Text).toContain('أكمل الحل');
    expect(u2l2Text).toContain('أكبر قيمة');
    expect(u2l2Text).toContain('منظم ضربات القلب');
    expect(u2l2Text).toContain('8.14');

    expect(u2l3Text).toContain('مثال محلول');
    expect(u2l3Text).toContain('أكمل التفسير');
    expect(u2l3Text).toContain('هانز أورستد');
    expect(u2l3Text).toContain('الحديد المطاوع');
    expect(u2l3Text).toContain('عزم الازدواج');
    expect(u2l3Text).toContain('دون فقد يُذكر');

    // 7. Unit 3 & Unit 4 Invariants
    const u3l1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u3-l1')!;
    const u3l2 = getLessonPack('prep3-term1-science', 'sci-p3t1-u3-l2')!;
    const u4l1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u4-l1')!;
    const u4l2 = getLessonPack('prep3-term1-science', 'sci-p3t1-u4-l2')!;
    expect(JSON.stringify(u3l1)).toContain('9 : 3 : 3 : 1');
    expect(JSON.stringify(u3l1)).toContain('أنيميا البحر المتوسط');
    expect(JSON.stringify(u3l2)).toContain('السعة التحملية');
    expect(JSON.stringify(u3l2)).toContain('فراش الفلفل');
    expect(JSON.stringify(u4l1)).toContain('وادي الحيتان');
    expect(JSON.stringify(u4l1)).toContain('الأركيوبتركس');
    expect(JSON.stringify(u4l2)).toContain('التعاقب الطبقي');
    expect(JSON.stringify(u4l2)).toContain('بلورات الزركون');
  });

  it('has 60 objective examBank items spanning all 10 lessons across Units 1–4 with >= 25-char diagnostic feedback', () => {
    const examBank = getExamBankForCourse('prep3-term1-science');
    expect(examBank).toHaveLength(60);

    const kinds = new Set(examBank.map((q) => q.kind));
    expect(kinds.has('mcq')).toBe(true);
    expect(kinds.has('matching')).toBe(true);
    expect(kinds.has('sorting')).toBe(true);

    const lessonsCovered = new Set(examBank.map((q) => q.lessonId));
    expect(lessonsCovered).toEqual(
      new Set([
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
      ]),
    );

    const validSectionsByLesson = new Map<string, Set<string>>();
    for (const lesson of getAllLessons('prep3-term1-science')) {
      validSectionsByLesson.set(
        lesson.id,
        new Set(lesson.sections.map((s) => s.id)),
      );
    }

    for (const q of examBank) {
      const sectionSet = validSectionsByLesson.get(q.lessonId);
      expect(sectionSet, `Unknown lessonId ${q.lessonId} on exam question ${q.id}`).toBeDefined();
      expect(
        sectionSet!.has(q.sectionId),
        `Unknown sectionId ${q.sectionId} for lesson ${q.lessonId} on ${q.id}`,
      ).toBe(true);
      expect(q.sourceTag?.trim().length).toBeGreaterThan(3);
      expect(
        q.explanation.trim().length,
        `Short explanation on exam question ${q.id}`,
      ).toBeGreaterThanOrEqual(25);

      if (q.kind === 'mcq') {
        expect(q.options.length).toBeGreaterThanOrEqual(4);
        expect(q.options.some((o) => o.isCorrect)).toBe(true);
        for (const opt of q.options) {
          expect(
            opt.feedback.trim().length,
            `Short feedback on ${q.id}/${opt.id}`,
          ).toBeGreaterThanOrEqual(25);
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
  });

  it('maintains 100% parity between every graded shortAnswer tile and server-side COURSE_RUBRICS', () => {
    const lessons = getAllCoursePacks().flatMap((p) => getAllLessons(p.id));
    const referencedRubricIds = new Set<string>();

    for (const lesson of lessons) {
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type !== 'shortAnswer' || tile.data.ungraded) continue;

          const qId = tile.data.questionId;
          expect(qId, `Graded shortAnswer tile ${tile.id} must define questionId`).toBeTruthy();
          const rubric = COURSE_RUBRICS[qId!];
          expect(rubric, `Missing COURSE_RUBRICS entry for ${qId}`).toBeDefined();
          expect(rubric.courseId).toBe(lesson.courseId);
          expect(rubric.lessonId).toBe(lesson.id);
          expect(rubric.sectionId).toBe(section.id);
          const minModelLen = rubric.gradingPolicy === 'englishGrammar' ? 1 : 10;
          expect(rubric.modelAnswer.trim().length).toBeGreaterThan(minModelLen);
          expect(rubric.requiredConcepts.length).toBeGreaterThanOrEqual(1);
          referencedRubricIds.add(qId!);
        }
      }
    }

    expect(new Set(Object.keys(COURSE_RUBRICS))).toEqual(referencedRubricIds);
  });

  it('uses "متعلم" exclusively with zero occurrences of banned learner terms in src/content/, public/media/science/u1/*.vtt, and src/ (excluding historical docs)', () => {
    const contentFiles = walkFiles(path.resolve(process.cwd(), 'src/content'), new Set(['.ts', '.tsx'])).filter(
      (f) => !f.includes('__tests__'),
    );
    let learnerTermCount = 0;
    for (const file of contentFiles) {
      const text = fs.readFileSync(file, 'utf8');
      const checked = normalizeForBannedTermCheck(text);
      expect(checked, `Banned term found in ${file}`).not.toMatch(BANNED_TERM_RE);
      const matches = text.match(/متعلم/g);
      if (matches) learnerTermCount += matches.length;
    }
    expect(learnerTermCount).toBeGreaterThanOrEqual(20);

    const vttFiles = [
      ...walkFiles(path.resolve(process.cwd(), 'public/media/science/u1'), new Set(['.vtt'])),
      ...walkFiles(path.resolve(process.cwd(), 'public/media/science/u2'), new Set(['.vtt'])),
      ...walkFiles(path.resolve(process.cwd(), 'public/media/science/u3'), new Set(['.vtt'])),
      ...walkFiles(path.resolve(process.cwd(), 'public/media/science/u4'), new Set(['.vtt'])),
    ];
    expect(vttFiles).toHaveLength(20);
    for (const file of vttFiles) {
      const text = fs.readFileSync(file, 'utf8');
      expect(normalizeForBannedTermCheck(text), `Banned term found in VTT ${file}`).not.toMatch(BANNED_TERM_RE);
      expect(text, `Unrendered TeX delimiter found in native VTT ${file}`).not.toContain('$');
    }

    const srcAndPublicFiles = [
      ...walkFiles(path.resolve(process.cwd(), 'src'), new Set(['.ts', '.tsx', '.js', '.mjs'])),
      ...walkFiles(path.resolve(process.cwd(), 'public'), new Set(['.js', '.mjs', '.vtt', '.webmanifest', '.html', '.svg'])),
    ].filter((f) => !f.includes('__tests__'));
    for (const file of srcAndPublicFiles) {
      const text = fs.readFileSync(file, 'utf8');
      const checked = normalizeForBannedTermCheck(text);
      expect(checked, `Banned term found in ${file}`).not.toMatch(BANNED_TERM_RE);
    }

    // Explicit positive & negative word-boundary checks (tanwin, suffixes, stacked proclitics, vowelized forms)
    const bannedCases: ReadonlyArray<readonly [string, boolean]> = [
      ['\u0627\u0644\u0645\u0637\u0627\u0644\u0628', false],
      ['\u0637\u0644\u0628\u062a', false],
      ['\u0645\u062a\u0637\u0644\u0628\u0627\u062a', false],
      ['\u0637\u0627\u0644\u0628\u064b\u0627', true],
      ['\u062a\u0644\u0645\u064a\u0630\u064b\u0627', true],
      ['\u0637\u0644\u0627\u0628\u0646\u0627', true],
      ['\u0648\u0628\u0627\u0644\u0637\u0627\u0644\u0628', true],
      ['\u0627\u0644\u0637\u064e\u0651\u0627\u0644\u0650\u0628', true],
      ['\u062a\u0644\u0645\u064a\u0630\u0647', true],
      ['\u0648\u062a\u0644\u0627\u0645\u0630\u062a\u0646\u0627', true],
    ];
    for (const [sample, expected] of bannedCases) {
      expect(
        BANNED_TERM_RE.test(normalizeForBannedTermCheck(sample)),
        `Unexpected banned-term regex result for "${sample}"`,
      ).toBe(expected);
    }
  });

  it('has all 88 Science media files (25 u1 + 27 u2 + 18 u3 + 18 u4) present on disk and declared consistently', () => {
    const declaredAssets = getCourseMediaAssets('prep3-term1-science');
    expect(new Set(declaredAssets)).toEqual(new Set(LOCKED_SCIENCE_MEDIA_FILES));

    for (const lesson of getAllLessons('prep3-term1-science')) {
      expect(LOCKED_SCIENCE_MEDIA_FILES).toContain(lesson.coverImage);
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'imageTile') {
            expect(declaredAssets).toContain(tile.data.src);
          } else if (tile.type === 'mediaPlayer') {
            expect(declaredAssets).toContain(tile.data.src);
            if (tile.data.vttSrc) {
              expect(declaredAssets).toContain(tile.data.vttSrc);
            }
            if (tile.data.poster) {
              expect(declaredAssets).toContain(tile.data.poster);
            }
          }
        }
      }
    }

    const diskFiles = [
      ...fs.readdirSync(path.resolve(process.cwd(), 'public/media/science/u1')).map((name) => `science/u1/${name}`),
      ...fs.readdirSync(path.resolve(process.cwd(), 'public/media/science/u2')).map((name) => `science/u2/${name}`),
      ...fs.readdirSync(path.resolve(process.cwd(), 'public/media/science/u3')).map((name) => `science/u3/${name}`),
      ...fs.readdirSync(path.resolve(process.cwd(), 'public/media/science/u4')).map((name) => `science/u4/${name}`),
    ];
    expect(new Set(diskFiles)).toEqual(new Set(LOCKED_SCIENCE_MEDIA_FILES));

    for (const relPath of LOCKED_SCIENCE_MEDIA_FILES) {
      const fullPath = path.resolve(process.cwd(), 'public/media', relPath);
      expect(fs.existsSync(fullPath), `Missing Science media file: ${fullPath}`).toBe(true);
      const stat = fs.statSync(fullPath);
      expect(stat.size).toBeGreaterThan(0);
      expect(stat.size).toBeLessThan(25 * 1024 * 1024);
    }
  });

  it('maintains 1:1 parity across declared ICT mediaAssets (81 files: 45 u1 + 36 u2), all 9 lesson tiles, and public/media/ict/u1..u2', () => {
    const declaredAssets = getCourseMediaAssets('prep3-term1-ict');
    expect(declaredAssets).toHaveLength(81);

    for (const lesson of [...UNIT1_ICT_PACK.lessons, ...UNIT2_ICT_PACK.lessons]) {
      expect(declaredAssets).toContain(lesson.coverImage);
      expect(lesson.mediaAssets).toHaveLength(9);
      for (const section of lesson.sections) {
        for (const tile of section.tiles) {
          if (tile.type === 'imageTile') {
            expect(declaredAssets).toContain(tile.data.src);
          } else if (tile.type === 'mediaPlayer') {
            expect(declaredAssets).toContain(tile.data.src);
            if (tile.data.vttSrc) {
              expect(declaredAssets).toContain(tile.data.vttSrc);
            }
            if (tile.data.poster) {
              expect(declaredAssets).toContain(tile.data.poster);
            }
          }
        }
      }
    }

    expect(UNIT1_ICT_PACK.mediaAssets).toHaveLength(45);
    expect(UNIT2_ICT_PACK.mediaAssets).toHaveLength(36);

    const diskFiles = [
      ...fs
        .readdirSync(path.resolve(process.cwd(), 'public/media/ict/u1'))
        .map((name) => `ict/u1/${name}`),
      ...fs
        .readdirSync(path.resolve(process.cwd(), 'public/media/ict/u2'))
        .map((name) => `ict/u2/${name}`),
    ];
    expect(new Set(diskFiles)).toEqual(new Set(declaredAssets));

    for (const relPath of declaredAssets) {
      const fullPath = path.resolve(process.cwd(), 'public/media', relPath);
      expect(fs.existsSync(fullPath), `Missing ICT media file: ${fullPath}`).toBe(true);
      const stat = fs.statSync(fullPath);
      expect(stat.size).toBeGreaterThan(0);
      expect(stat.size).toBeLessThan(25 * 1024 * 1024);
    }
  });

  it('maintains 1:1 parity across Arabic (42) and English (46) mediaAssets, disk files, caption metadata, and clean VTTs', () => {
    const courseChecks = [
      {
        courseId: 'prep3-term1-arabic',
        dir: 'arabic',
        expectedCount: 42,
        captionLang: 'ar' as const,
        captionLabel: 'النص العربي',
        units: [1, 2, 3],
      },
      {
        courseId: 'prep3-term1-english',
        dir: 'english',
        expectedCount: 46,
        captionLang: 'en' as const,
        captionLabel: 'English Captions',
        units: [1, 2, 3, 4, 5, 6],
      },
    ];

    for (const cfg of courseChecks) {
      const pack = getCoursePackById(cfg.courseId)!;
      const declared = getCourseMediaAssets(cfg.courseId);
      const diskFiles = cfg.units.flatMap((u) =>
        fs
          .readdirSync(path.resolve(process.cwd(), `public/media/${cfg.dir}/u${u}`))
          .map((name) => `${cfg.dir}/u${u}/${name}`),
      );

      expect(declared).toHaveLength(cfg.expectedCount);
      expect(new Set(declared)).toEqual(new Set(diskFiles));
      expect(new Set(pack.mediaAssets ?? [])).toEqual(new Set(diskFiles));

      function parseVttSeconds(ts: string): number {
        const parts = ts.trim().split(':');
        if (parts.length === 3) {
          return Number(parts[0]) * 3600 + Number(parts[1]) * 60 + Number(parts[2]);
        }
        return Number(parts[0]) * 60 + Number(parts[1]);
      }

      for (const rel of diskFiles) {
        const full = path.resolve(process.cwd(), 'public/media', rel);
        expect(fs.existsSync(full)).toBe(true);
        const stat = fs.statSync(full);
        expect(stat.size).toBeGreaterThan(0);
        expect(stat.size).toBeLessThan(25 * 1024 * 1024);

        if (rel.endsWith('.vtt')) {
          const text = fs.readFileSync(full, 'utf8');
          expect(text.charCodeAt(0), `UTF-8 BOM in VTT ${rel}`).not.toBe(0xfeff);
          expect(text.trimStart().startsWith('WEBVTT'), `Missing WEBVTT header in ${rel}`).toBe(true);
          expect(text).not.toContain('$');
          const checked = normalizeForBannedTermCheck(text);
          expect(checked, `Banned term found in VTT ${rel}`).not.toMatch(BANNED_TERM_RE);
          expect(checked, `Banned "الدارسين" found in VTT ${rel}`).not.toMatch(
            /(?:^|[^\u0621-\u064A])(?:[\u0648\u0641]?(?:[\u0628\u0643\u0644]\u0627\u0644|\u0644\u0644|\u0627\u0644|[\u0628\u0643\u0644])?)(?:\u062f\u0627\u0631\u0633\u064a\u0646|\u062f\u0627\u0631\u0633\u0648\u0646)(?:$|[^\u0621-\u064A])/,
          );
          let prevEnd = -1;
          let cueCount = 0;
          for (const line of text.trimStart().split(/\r?\n/)) {
            const trimmed = line.trim();
            if (!trimmed.includes('-->')) continue;
            const m = /^((?:\d{2,}:)?\d{2}:\d{2}\.\d{3})\s+-->\s+((?:\d{2,}:)?\d{2}:\d{2}\.\d{3})(?:\s|$)/.exec(
              trimmed,
            );
            expect(m, `Malformed VTT cue in ${rel}: ${line}`).not.toBeNull();
            const start = parseVttSeconds(m![1]!);
            const end = parseVttSeconds(m![2]!);
            expect(end, `Non-positive cue duration in ${rel}: ${line}`).toBeGreaterThan(start);
            expect(start, `Overlapping cue in ${rel}: ${line}`).toBeGreaterThanOrEqual(prevEnd);
            expect(end - start, `Cue exceeds 15s limit in ${rel}: ${line}`).toBeLessThanOrEqual(15);
            prevEnd = end;
            cueCount += 1;
          }
          expect(cueCount, `Empty cue list in ${rel}`).toBeGreaterThan(0);
        }
      }

      for (const lesson of getAllLessons(cfg.courseId)) {
        expect(lesson.coverImage).toBeTruthy();
        expect(declared).toContain(lesson.coverImage);
        const refs = new Set<string>([lesson.coverImage]);
        for (const section of lesson.sections) {
          for (const tile of section.tiles) {
            if (tile.type === 'imageTile') {
              refs.add(tile.data.src);
            } else if (tile.type === 'mediaPlayer') {
              refs.add(tile.data.src);
              expect(tile.data.vttSrc).toBeTruthy();
              refs.add(tile.data.vttSrc!);
              if (tile.data.poster) refs.add(tile.data.poster);
              expect(tile.data.captionLang).toBe(cfg.captionLang);
              expect(tile.data.captionLabel).toBe(cfg.captionLabel);
              expect(tile.data.transcript.trim().length).toBeGreaterThan(20);
              expect(tile.data.durationSec).toBeGreaterThan(0);
            }
          }
        }
        expect(new Set(lesson.mediaAssets ?? [])).toEqual(refs);
      }
    }
  });

  it('contains zero Safari-incompatible regex lookbehinds anywhere in src/ or public/', () => {
    const codeFiles = [
      ...walkFiles(path.resolve(process.cwd(), 'src'), new Set(['.ts', '.tsx', '.js', '.mjs'])),
      ...walkFiles(path.resolve(process.cwd(), 'public'), new Set(['.js', '.mjs'])),
    ];

    for (const file of codeFiles) {
      if (file.includes(`${path.sep}vendor${path.sep}`) || file.endsWith('curriculum.test.ts')) continue;
      const rawText = fs.readFileSync(file, 'utf8');
      // Strip block and line comments so JSDoc warnings explaining lookbehind avoidance do not false-positive
      const codeWithoutComments = rawText
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/^\s*\/\/.*$/gm, '');
      expect(
        codeWithoutComments.includes(LOOKBEHIND_POSITIVE),
        `Safari-incompatible positive lookbehind found in ${file}`,
      ).toBe(false);
      expect(
        codeWithoutComments.includes(LOOKBEHIND_NEGATIVE),
        `Safari-incompatible negative lookbehind found in ${file}`,
      ).toBe(false);
    }
  });

  it('validates SpotBug, OrderFlowBuilder, TrapDetector, GansArena, and CodeView invariants across course packs and authored tiles', () => {
    for (const pack of getAllCoursePacks()) {
      expect(validateCoursePack(pack)).toEqual([]);
    }

    const badCodeView = {
      id: 'cv-bad',
      type: 'codeView',
      trackProgress: true,
      data: { code: 'print(1)' },
    } as unknown as LessonTile;
    expect(validateLessonTile(badCodeView).length).toBeGreaterThan(0);

    const badSpotBugCode: LessonTile = {
      id: 'sb-bad-line',
      type: 'spotBug',
      data: {
        mode: 'code',
        prompt: 'find bug',
        code: 'a = 1\nb = 2',
        bugLine: 4,
        fixedLine: 'b = 3',
        fixExplanation: 'fix',
      },
    };
    expect(validateLessonTile(badSpotBugCode).length).toBeGreaterThan(0);

    const badSpotBugSteps: LessonTile = {
      id: 'sb-bad-step',
      type: 'spotBug',
      data: {
        mode: 'steps',
        prompt: 'find step',
        items: [{ id: 's1', text: 'Step 1' }],
        bugItemId: 'missing-id',
        fixedLine: 'fixed',
        fixExplanation: 'fix',
      },
    };
    expect(validateLessonTile(badSpotBugSteps).length).toBeGreaterThan(0);

    const badOrderFlow: LessonTile = {
      id: 'of-bad',
      type: 'orderFlowBuilder',
      data: {
        mode: 'steps',
        prompt: 'order',
        items: [
          { id: 'a', label: 'A' },
          { id: 'b', label: 'B' },
        ],
        correctOrder: ['a', 'b', 'c'],
        feedback: { correct: 'ok', incorrect: 'no' },
      },
    };
    expect(validateLessonTile(badOrderFlow).length).toBeGreaterThan(0);

    const allSafeTrap: LessonTile = {
      id: 'trap-empty',
      type: 'interactiveSim',
      data: {
        mode: 'trapDetector',
        prompt: 'find traps',
        cardTitle: 'card',
        items: [{ id: 'i1', label: 'safe', isTrap: false, clueAr: 'safe' }],
      },
    };
    expect(validateLessonTile(allSafeTrap).length).toBeGreaterThan(0);

    const emptyGans = {
      id: 'gans-empty',
      type: 'interactiveSim',
      data: {
        mode: 'gansArena',
        prompt: 'gan',
        rounds: [],
      },
    } as unknown as LessonTile;
    expect(
      validateLessonSection({
        id: 'sec-bad',
        title: 'Bad Section',
        kind: 'activity',
        tiles: [emptyGans],
      }).length,
    ).toBeGreaterThan(0);
  });
});
