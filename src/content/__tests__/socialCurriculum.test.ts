import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  COURSE_CATALOG,
  COURSE_RUBRICS,
  SOCIAL_PREP3_TERM1_PACK,
  UNIT1_SOCIAL_EXAM_BANK,
  UNIT2_SOCIAL_EXAM_BANK,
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
import { isSafeBlockId, isSafeCurriculumId } from '@/lib/storage/progress';

const BANNED_TERM_RE = /(?:\u0627\u0644)?\u0637\u0627\u0644\u0628(?:\u0629|\u0627\u062a)?|(?:\u0627\u0644)?\u0637\u0644\u0627\u0628/;

describe('Social Studies (prep3-term1-social) Units 1–2 Curriculum & Textbook Fidelity', () => {
  it('registers prep3-term1-social as available with exact Units 1–2 counts and links', () => {
    const manifest = COURSE_CATALOG.find((c) => c.id === 'prep3-term1-social');
    expect(manifest).toMatchObject({
      id: 'prep3-term1-social',
      subjectId: 'social',
      status: 'available',
      badgeText: 'الوحدتان ١–٢ جاهزتان',
      unitsCount: 2,
      lessonsCount: 6,
      quizCount: UNIT1_SOCIAL_EXAM_BANK.length + UNIT2_SOCIAL_EXAM_BANK.length,
      packId: 'prep3-term1-social',
    });
    expect(UNIT1_SOCIAL_EXAM_BANK).toHaveLength(30);
    expect(UNIT2_SOCIAL_EXAM_BANK).toHaveLength(30);
    expect(getCoursePackById('prep3-term1-social')?.id).toBe('prep3-term1-social');
    expect(validateCoursePack(SOCIAL_PREP3_TERM1_PACK)).toEqual([]);

    const lessons = getAllLessons('prep3-term1-social');
    expect(lessons.map((l) => l.id)).toEqual([
      'soc-p3t1-u1-l1',
      'soc-p3t1-u1-l2',
      'soc-p3t1-u1-l3',
      'soc-p3t1-u2-l1',
      'soc-p3t1-u2-l2',
      'soc-p3t1-u2-l3',
    ]);
    expect(getPreviousLessonPack('prep3-term1-social', 'soc-p3t1-u1-l1')).toBeUndefined();
    expect(getNextLessonPack('prep3-term1-social', 'soc-p3t1-u1-l3')?.id).toBe('soc-p3t1-u2-l1');
    expect(getPreviousLessonPack('prep3-term1-social', 'soc-p3t1-u2-l1')?.id).toBe('soc-p3t1-u1-l3');
    expect(getNextLessonPack('prep3-term1-social', 'soc-p3t1-u2-l1')?.id).toBe('soc-p3t1-u2-l2');
    expect(getNextLessonPack('prep3-term1-social', 'soc-p3t1-u2-l2')?.id).toBe('soc-p3t1-u2-l3');
    expect(getNextLessonPack('prep3-term1-social', 'soc-p3t1-u2-l3')).toBeUndefined();
  });

  it('preserves visually verified PDF facts, dates, coordinates, and AGENTS.md invariants across Units 1–2', () => {
    const l1 = JSON.stringify(getLessonPack('prep3-term1-social', 'soc-p3t1-u1-l1')!);
    const l2 = JSON.stringify(getLessonPack('prep3-term1-social', 'soc-p3t1-u1-l2')!);
    const l3 = JSON.stringify(getLessonPack('prep3-term1-social', 'soc-p3t1-u1-l3')!);
    const u2l1 = JSON.stringify(getLessonPack('prep3-term1-social', 'soc-p3t1-u2-l1')!);
    const u2l2 = JSON.stringify(getLessonPack('prep3-term1-social', 'soc-p3t1-u2-l2')!);
    const u2l3 = JSON.stringify(getLessonPack('prep3-term1-social', 'soc-p3t1-u2-l3')!);
    const allJson = l1 + l2 + l3 + u2l1 + u2l2 + u2l3;

    expect(l1).toContain('7°30′');
    expect(l1).toContain('٢٤,٢');
    expect(l1).toContain('١٩١٤م');
    expect(l2).toContain('٣٦٥ يومًا');
    expect(l2).toContain('١٩٨٣م');
    expect(l3).toContain('١٤٩٢–١٤٩٣م');
    expect(l3).toContain('١٩٩٢م');

    expect(u2l1).toContain('١٨٠٢م');
    expect(u2l1).toContain('١٨٠٥م');
    expect(u2l1).toContain('١٨٠٧م');
    expect(u2l1).toContain('١٨٠٩م');
    expect(u2l1).toContain('١٨١١م');
    expect(u2l2).toContain('١٨٢٧م');
    expect(u2l2).toContain('١٨٣١م');
    expect(u2l2).toContain('١٨٤٠م');
    expect(u2l3).toContain('١٨٥٤');
    expect(u2l3).toContain('١٨٥٦');
    expect(u2l3).toContain('١٨٦٢م');
    expect(u2l3).toContain('١٨٦٦م');
    expect(u2l3).toContain('١٨٧٥م');
    expect(u2l3).toContain('١٨٧٦م');
    expect(u2l3).toContain('١٨٧٨م');
    expect(u2l3).toContain('١٨٧٩م');

    expect(allJson).not.toMatch(BANNED_TERM_RE);
    expect(allJson).not.toMatch(/Export\s+[ABC]\b|Mindsmith/i);
    expect(allJson).not.toContain('$');
  });

  it('maintains 1:1 parity for 20 media assets, 60 flashcards, 60 balanced exam items, and 12 rubrics', () => {
    const declared = getCourseMediaAssets('prep3-term1-social');
    const onDisk = [
      ...fs.readdirSync(path.resolve(process.cwd(), 'public/media/social/u1')).map((f) => `social/u1/${f}`),
      ...fs.readdirSync(path.resolve(process.cwd(), 'public/media/social/u2')).map((f) => `social/u2/${f}`),
    ];
    expect(declared).toHaveLength(20);
    expect(new Set(onDisk)).toEqual(new Set(declared));
    for (const rel of declared) {
      const stat = fs.statSync(path.resolve(process.cwd(), 'public/media', rel));
      expect(stat.size).toBeGreaterThan(0);
      expect(stat.size).toBeLessThan(25 * 1024 * 1024);
    }

    expect(getFlashcardsForCourse('prep3-term1-social')).toHaveLength(60);

    const examBank = getExamBankForCourse('prep3-term1-social');
    for (const unitBank of [UNIT1_SOCIAL_EXAM_BANK, UNIT2_SOCIAL_EXAM_BANK]) {
      const mcqs = unitBank.filter((q) => q.kind === 'mcq');
      const posCounts: Record<string, number> = {};
      for (const q of mcqs) {
        if (q.kind === 'mcq') {
          const correctId = q.options.find((o) => o.isCorrect)?.id ?? '';
          posCounts[correctId] = (posCounts[correctId] ?? 0) + 1;
          for (const o of q.options) {
            expect(o.text).not.toMatch(/\((?:صواب|خطأ|صحيح)\)/);
          }
        }
      }
      for (const count of Object.values(posCounts)) {
        expect(count / mcqs.length).toBeLessThanOrEqual(0.45);
      }
    }
    for (const q of examBank) {
      expect(isSafeBlockId(q.id)).toBe(true);
      expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);
      if (q.kind === 'mcq') {
        for (const o of q.options) {
          expect(o.feedback.trim().length).toBeGreaterThanOrEqual(25);
        }
      }
    }

    const u2Mcqs = UNIT2_SOCIAL_EXAM_BANK.filter((q) => q.kind === 'mcq');
    const posCounts: Record<string, number> = {};
    for (const q of u2Mcqs) {
      if (q.kind === 'mcq') {
        const correctId = q.options.find((o) => o.isCorrect)?.id ?? '';
        posCounts[correctId] = (posCounts[correctId] ?? 0) + 1;
      }
    }
    for (const count of Object.values(posCounts)) {
      expect(count / u2Mcqs.length).toBeLessThanOrEqual(0.45);
    }

    const socRubrics = Object.values(COURSE_RUBRICS).filter(
      (r) => r.courseId === 'prep3-term1-social',
    );
    expect(socRubrics).toHaveLength(12);
    for (const lesson of getAllLessons('prep3-term1-social')) {
      expect(isSafeCurriculumId(lesson.id)).toBe(true);
      expect(declared).toContain(lesson.coverImage);
      for (const s of lesson.sections) {
        expect(isSafeCurriculumId(s.id)).toBe(true);
        for (const t of s.tiles) {
          expect(isSafeBlockId(t.id)).toBe(true);
          if (t.type === 'imageTile') {
            expect(declared).toContain(t.data.src);
          }
        }
      }
    }
  });
});
