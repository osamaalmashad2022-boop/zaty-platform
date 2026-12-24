import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  COURSE_CATALOG,
  COURSE_RUBRICS,
  MATH_PREP3_TERM1_PACK,
  UNIT1_MATH_EXAM_BANK,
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

describe('Math (prep3-term1-math) Unit 1 — Numbers & Operations (M1)', () => {
  it('registers prep3-term1-math in catalog with Unit 1 counts, valid schema, and lesson links', () => {
    const manifest = COURSE_CATALOG.find((c) => c.id === 'prep3-term1-math');
    expect(manifest).toMatchObject({
      id: 'prep3-term1-math',
      subjectId: 'math',
      status: 'available',
      badgeText: 'الوحدة ١',
      unitsCount: 1,
      lessonsCount: 2,
      quizCount: UNIT1_MATH_EXAM_BANK.length,
      packId: 'prep3-term1-math',
    });
    expect(UNIT1_MATH_EXAM_BANK).toHaveLength(24);
    expect(getCoursePackById('prep3-term1-math')?.id).toBe('prep3-term1-math');
    expect(validateCoursePack(MATH_PREP3_TERM1_PACK)).toEqual([]);

    const lessons = getAllLessons('prep3-term1-math');
    expect(lessons.map((l) => l.id)).toEqual([
      'math-p3t1-u1-l1',
      'math-p3t1-u1-l2',
    ]);
    expect(getPreviousLessonPack('prep3-term1-math', 'math-p3t1-u1-l1')).toBeUndefined();
    expect(getNextLessonPack('prep3-term1-math', 'math-p3t1-u1-l1')?.id).toBe(
      'math-p3t1-u1-l2',
    );
    expect(getNextLessonPack('prep3-term1-math', 'math-p3t1-u1-l2')).toBeUndefined();
  });

  it('preserves visually verified PDF math facts, worked-example fading stages, and AGENTS.md invariants', () => {
    const l1Obj = getLessonPack('prep3-term1-math', 'math-p3t1-u1-l1')!;
    const l2Obj = getLessonPack('prep3-term1-math', 'math-p3t1-u1-l2')!;
    const l1 = JSON.stringify(l1Obj);
    const l2 = JSON.stringify(l2Obj);
    const exam = JSON.stringify(UNIT1_MATH_EXAM_BANK);
    const allJson = l1 + l2 + exam;

    // p. 5 Q8: 4b^3 vs 4b^2
    expect(l1).toContain('4b^3');
    expect(l1).toContain('4b^2');
    // p. 6 Q15 diagonal square 2x^4 & circle 9\pi a^4b^2
    expect(l1).toContain('2x^4');
    expect(l1).toContain('9\\\\pi a^4b^2');
    // p. 6 Q18 & Q19
    expect(l1).toContain('25');
    expect(l1).toContain('c < a < b');
    // p. 10 Self-Eval 5 perimeter 192
    expect(l2).toContain('192');
    // p. 11 Q13 cube 64, Q14 flowerbed 674, Q15 polygons x = -2
    expect(l2).toContain('64');
    expect(l2).toContain('674');
    expect(l2).toContain('x = -2');
    // p. 12 Q9 (65) & Q12 (-2) in exam bank
    expect(exam).toContain('65');
    expect(exam).toContain('-2');

    // Terminology & hygiene invariants
    expect(allJson).not.toMatch(BANNED_TERM_RE);
    expect(allJson).not.toMatch(/Export\s+[ABC]\b|Mindsmith/i);

    // Worked-example fading + prerequisite known-to-unknown check
    for (const lesson of [l1Obj, l2Obj]) {
      const text = JSON.stringify(lesson);
      expect(text).toContain('معلومة سابقة');
      const tileTypes = new Set(
        lesson.sections.flatMap((s) => s.tiles.map((t) => t.type)),
      );
      expect(tileTypes.has('workedExample')).toBe(true);
      expect(tileTypes.has('orderFlowBuilder')).toBe(true);
      expect(tileTypes.has('spotBug')).toBe(true);
      expect(tileTypes.has('shortAnswer')).toBe(true);
    }
  });

  it('maintains 1:1 parity for 13 media files, 20 flashcards, 24 balanced MCQs, 4 rubrics, and safe formula tokens', () => {
    const declared = getCourseMediaAssets('prep3-term1-math');
    const diskDir = path.resolve(process.cwd(), 'public/media/math/u1');
    const onDisk = fs.readdirSync(diskDir).map((f) => `math/u1/${f}`);

    expect(declared).toHaveLength(13);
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
    expect(flashcards).toHaveLength(20);
    for (const card of flashcards) {
      expect(JSON.stringify(card)).not.toMatch(BANNED_TERM_RE);
    }

    // Balanced MCQ positions <= 45% + feedback/explanation >= 25 chars
    const examBank = getExamBankForCourse('prep3-term1-math');
    const mcqs = examBank.filter((q) => q.kind === 'mcq');
    expect(mcqs).toHaveLength(24);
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

    // Rubric wiring + safe multi-char localFormulaTokens
    const mathRubrics = Object.values(COURSE_RUBRICS).filter(
      (r) => r.courseId === 'prep3-term1-math',
    );
    expect(mathRubrics).toHaveLength(4);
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
            for (const tok of t.data.localFormulaTokens ?? []) {
              expect(normalizeMathToken(tok).length).toBeGreaterThanOrEqual(2);
            }
          }
        }
      }
    }
  });
});
