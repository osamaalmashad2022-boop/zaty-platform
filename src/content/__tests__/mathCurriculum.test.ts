import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  COURSE_CATALOG,
  COURSE_RUBRICS,
  MATH_PREP3_TERM1_PACK,
  UNIT1_MATH_EXAM_BANK,
  UNIT2_MATH_EXAM_BANK,
  UNIT3_MATH_EXAM_BANK,
  getAllLessons,
  getCourseMediaAssets,
  getCoursePackById,
  getExamBankForCourse,
  getFlashcardsForCourse,
  getLessonPack,
  getNextLessonPack,
  getPreviousLessonPack,
  validateCoursePack,
} from '../index';
import { normalizeMathToken } from '@/lib/grading/localFallback';
import { isSafeBlockId, isSafeCurriculumId } from '@/lib/storage/progress';

const BANNED_TERM_RE =
  /(?:\u0627\u0644)?\u0637\u0627\u0644\u0628(?:\u0629|\u0627\u062a)?|(?:\u0627\u0644)?\u0637\u0644\u0627\u0628|\u062a\u0644\u0645\u064a\u0630/;

describe('Math (prep3-term1-math) Units 1–3a — Numbers, Algebra & Geometry (M1 + M2 + M3a)', () => {
  it('registers prep3-term1-math in catalog with Units 1–3a counts, valid schema, and lesson links', () => {
    const manifest = COURSE_CATALOG.find((c) => c.id === 'prep3-term1-math');
    expect(manifest).toMatchObject({
      id: 'prep3-term1-math',
      subjectId: 'math',
      status: 'available',
      badgeText: 'الوحدات ١–٣',
      unitsCount: 3,
      lessonsCount: 10,
      quizCount:
        UNIT1_MATH_EXAM_BANK.length +
        UNIT2_MATH_EXAM_BANK.length +
        UNIT3_MATH_EXAM_BANK.length,
      packId: 'prep3-term1-math',
    });
    expect(UNIT1_MATH_EXAM_BANK).toHaveLength(24);
    expect(UNIT2_MATH_EXAM_BANK).toHaveLength(32);
    expect(UNIT3_MATH_EXAM_BANK).toHaveLength(18);
    expect(getCoursePackById('prep3-term1-math')?.id).toBe('prep3-term1-math');
    expect(validateCoursePack(MATH_PREP3_TERM1_PACK)).toEqual([]);

    const lessons = getAllLessons('prep3-term1-math');
    expect(lessons.map((l) => l.id)).toEqual([
      'math-p3t1-u1-l1',
      'math-p3t1-u1-l2',
      'math-p3t1-u2-l1',
      'math-p3t1-u2-l2',
      'math-p3t1-u2-l3',
      'math-p3t1-u2-l4',
      'math-p3t1-u2-l5',
      'math-p3t1-u3-l1',
      'math-p3t1-u3-l2',
      'math-p3t1-u3-l3',
    ]);
    expect(getPreviousLessonPack('prep3-term1-math', 'math-p3t1-u1-l1')).toBeUndefined();
    expect(getNextLessonPack('prep3-term1-math', 'math-p3t1-u1-l2')?.id).toBe('math-p3t1-u2-l1');
    expect(getNextLessonPack('prep3-term1-math', 'math-p3t1-u2-l5')?.id).toBe('math-p3t1-u3-l1');
    expect(getNextLessonPack('prep3-term1-math', 'math-p3t1-u3-l2')?.id).toBe('math-p3t1-u3-l3');
    expect(getNextLessonPack('prep3-term1-math', 'math-p3t1-u3-l3')).toBeUndefined();
  });

  it('preserves visually verified PDF facts, worked-example fading stages, sims, and AGENTS.md invariants', () => {
    const lessons = getAllLessons('prep3-term1-math');
    const l1 = JSON.stringify(getLessonPack('prep3-term1-math', 'math-p3t1-u1-l1')!);
    const l2 = JSON.stringify(getLessonPack('prep3-term1-math', 'math-p3t1-u1-l2')!);
    const u2l1 = JSON.stringify(getLessonPack('prep3-term1-math', 'math-p3t1-u2-l1')!);
    const u2l2 = JSON.stringify(getLessonPack('prep3-term1-math', 'math-p3t1-u2-l2')!);
    const u2l3 = JSON.stringify(getLessonPack('prep3-term1-math', 'math-p3t1-u2-l3')!);
    const u2l4 = JSON.stringify(getLessonPack('prep3-term1-math', 'math-p3t1-u2-l4')!);
    const u2l5 = JSON.stringify(getLessonPack('prep3-term1-math', 'math-p3t1-u2-l5')!);
    const u3l1 = JSON.stringify(getLessonPack('prep3-term1-math', 'math-p3t1-u3-l1')!);
    const u3l2 = JSON.stringify(getLessonPack('prep3-term1-math', 'math-p3t1-u3-l2')!);
    const u3l3 = JSON.stringify(getLessonPack('prep3-term1-math', 'math-p3t1-u3-l3')!);
    const exam = JSON.stringify([
      ...UNIT1_MATH_EXAM_BANK,
      ...UNIT2_MATH_EXAM_BANK,
      ...UNIT3_MATH_EXAM_BANK,
    ]);
    const allJson = l1 + l2 + u2l1 + u2l2 + u2l3 + u2l4 + u2l5 + u3l1 + u3l2 + u3l3 + exam;

    // Unit 1 visually verified checks
    expect(l1).toContain('4b^3');
    expect(l1).toContain('4b^2');
    expect(l1).toContain('2x^4');
    expect(l1).toContain('9\\\\pi a^4b^2');
    expect(l1).toContain('c < a < b');
    expect(l2).toContain('192');
    expect(l2).toContain('674');
    expect(l2).toContain('x = -2');

    // Unit 2 visually verified checks
    expect(u2l1).toContain('quadraticExplorer');
    expect(u2l1).toContain('(2, 4)');
    expect(u2l1).toContain('C(0, 3)');
    expect(u2l1).toContain('19.6');
    expect(u2l2).toContain('\\\\{-1, 5\\\\}');
    expect(u2l2).toContain('-2, -1, 1');
    expect(u2l3).toContain('k(x) = \\\\frac{4x(x+2)}{x+2} = 4x');
    expect(u2l4).toContain('\\\\mathbb{R} - \\\\{1, 2, 3\\\\}');
    expect(u2l4).toContain('4x(x - 2)');
    expect(u2l5).toContain('a+b=25');
    expect(exam).toContain('الشكل (ب)');

    // Unit 3a visually verified checks
    expect(u3l1).toContain('y=2.4');
    expect(u3l1).toContain('195');
    expect(u3l2).toContain('h=11.4');
    expect(u3l2).toContain('3.6');
    expect(u3l2).toContain('90');
    expect(u3l3).toContain('k=15');
    expect(u3l3).toContain('y=26');
    expect(u3l3).toContain('50');

    // Terminology & hygiene invariants
    expect(allJson).not.toMatch(BANNED_TERM_RE);
    expect(allJson).not.toMatch(/Export\s+[ABC]\b|Mindsmith/i);

    // Worked-example fading + prerequisite known-to-unknown check
    for (const lesson of lessons) {
      const text = JSON.stringify(lesson);
      expect(text).toContain('معلومة سابقة');
      const tileTypes = new Set(lesson.sections.flatMap((s) => s.tiles.map((t) => t.type)));
      expect(tileTypes.has('workedExample')).toBe(true);
      expect(tileTypes.has('orderFlowBuilder')).toBe(true);
      expect(tileTypes.has('spotBug')).toBe(true);
      expect(tileTypes.has('shortAnswer')).toBe(true);
    }
  });

  it('maintains 1:1 parity for 40 media files, 74 flashcards, 74 balanced MCQs, 20 rubrics, and safe formula tokens', () => {
    const declared = getCourseMediaAssets('prep3-term1-math');
    const onDisk = [
      ...fs.readdirSync(path.resolve(process.cwd(), 'public/media/math/u1')).map((f) => `math/u1/${f}`),
      ...fs.readdirSync(path.resolve(process.cwd(), 'public/media/math/u2')).map((f) => `math/u2/${f}`),
      ...fs.readdirSync(path.resolve(process.cwd(), 'public/media/math/u3')).map((f) => `math/u3/${f}`),
    ];

    expect(declared).toHaveLength(40);
    expect(new Set(onDisk)).toEqual(new Set(declared));

    for (const rel of declared) {
      const fullPath = path.resolve(process.cwd(), 'public/media', rel);
      const stat = fs.statSync(fullPath);
      expect(stat.size).toBeGreaterThan(0);
      expect(stat.size).toBeLessThan(25 * 1024 * 1024);
      if (rel.endsWith('.svg')) {
        const svg = fs.readFileSync(fullPath, 'utf8');
        expect(svg).toContain('role="img"');
        expect(svg).toContain('<title');
        expect(svg).not.toMatch(/<script\b|\bon[a-z]+\s*=/i);
        expect(svg).not.toMatch(BANNED_TERM_RE);
      }
    }

    const flashcards = getFlashcardsForCourse('prep3-term1-math');
    expect(flashcards).toHaveLength(74);
    for (const card of flashcards) {
      expect(JSON.stringify(card)).not.toMatch(BANNED_TERM_RE);
    }

    for (const unitBank of [
      UNIT1_MATH_EXAM_BANK,
      UNIT2_MATH_EXAM_BANK,
      UNIT3_MATH_EXAM_BANK,
    ]) {
      const mcqs = unitBank.filter((q) => q.kind === 'mcq');
      const posCounts: Record<string, number> = {};
      for (const q of mcqs) {
        expect(isSafeBlockId(q.id)).toBe(true);
        expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);
        if (q.kind === 'mcq') {
          const correctId = q.options.find((o) => o.isCorrect)?.id ?? '';
          posCounts[correctId] = (posCounts[correctId] ?? 0) + 1;
          for (const opt of q.options) {
            expect(opt.feedback.trim().length).toBeGreaterThanOrEqual(25);
            expect(opt.text).not.toMatch(/\((?:صواب|خطأ|صحيح)\)/);
          }
        }
      }
      for (const count of Object.values(posCounts)) {
        expect(count / mcqs.length).toBeLessThanOrEqual(0.45);
      }
    }

    const examBank = getExamBankForCourse('prep3-term1-math');
    expect(examBank).toHaveLength(74);

    const mathRubrics = Object.values(COURSE_RUBRICS).filter(
      (r) => r.courseId === 'prep3-term1-math',
    );
    expect(mathRubrics).toHaveLength(20);
    const rubricIds = new Set(mathRubrics.map((r) => r.questionId));
    expect(JSON.stringify(mathRubrics)).not.toMatch(BANNED_TERM_RE);

    for (const lesson of getAllLessons('prep3-term1-math')) {
      expect(isSafeCurriculumId(lesson.id)).toBe(true);
      expect(declared).toContain(lesson.coverImage);
      for (const s of lesson.sections) {
        expect(isSafeCurriculumId(s.id)).toBe(true);
        for (const t of s.tiles) {
          expect(isSafeBlockId(t.id)).toBe(true);
          if (t.type === 'imageTile') {
            expect(declared).toContain(t.data.src);
          }
          if (t.type === 'shortAnswer') {
            if (t.data.questionId) {
              expect(rubricIds.has(t.data.questionId)).toBe(true);
            }
            for (const tok of [
              ...(t.data.localFormulaTokens ?? []),
              ...(t.data.localRequiredFormulaTokens ?? []),
            ]) {
              for (const alt of tok.split('|')) {
                expect(normalizeMathToken(alt.trim()).length).toBeGreaterThanOrEqual(2);
              }
            }
          }
        }
      }
    }
  });
});
