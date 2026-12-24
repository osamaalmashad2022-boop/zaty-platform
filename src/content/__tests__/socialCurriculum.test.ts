import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  COURSE_CATALOG,
  COURSE_RUBRICS,
  SOCIAL_PREP3_TERM1_PACK,
  UNIT1_SOCIAL_EXAM_BANK,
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

describe('Social Studies (prep3-term1-social) Unit 1 Curriculum & Textbook Fidelity', () => {
  it('registers prep3-term1-social as available with exact Unit 1 catalog counts and links', () => {
    const manifest = COURSE_CATALOG.find((c) => c.id === 'prep3-term1-social');
    expect(manifest).toMatchObject({
      id: 'prep3-term1-social',
      subjectId: 'social',
      status: 'available',
      badgeText: 'الوحدة ١ جاهزة',
      unitsCount: 1,
      lessonsCount: 3,
      quizCount: UNIT1_SOCIAL_EXAM_BANK.length,
      packId: 'prep3-term1-social',
    });
    expect(UNIT1_SOCIAL_EXAM_BANK).toHaveLength(30);
    expect(getCoursePackById('prep3-term1-social')?.id).toBe('prep3-term1-social');
    expect(validateCoursePack(SOCIAL_PREP3_TERM1_PACK)).toEqual([]);

    const lessons = getAllLessons('prep3-term1-social');
    expect(lessons.map((l) => l.id)).toEqual([
      'soc-p3t1-u1-l1',
      'soc-p3t1-u1-l2',
      'soc-p3t1-u1-l3',
    ]);
    expect(getPreviousLessonPack('prep3-term1-social', 'soc-p3t1-u1-l1')).toBeUndefined();
    expect(getNextLessonPack('prep3-term1-social', 'soc-p3t1-u1-l1')?.id).toBe('soc-p3t1-u1-l2');
    expect(getNextLessonPack('prep3-term1-social', 'soc-p3t1-u1-l2')?.id).toBe('soc-p3t1-u1-l3');
    expect(getNextLessonPack('prep3-term1-social', 'soc-p3t1-u1-l3')).toBeUndefined();
  });

  it('preserves visually verified PDF facts, dates, coordinates, and AGENTS.md invariants', () => {
    const l1 = getLessonPack('prep3-term1-social', 'soc-p3t1-u1-l1')!;
    const l2 = getLessonPack('prep3-term1-social', 'soc-p3t1-u1-l2')!;
    const l3 = getLessonPack('prep3-term1-social', 'soc-p3t1-u1-l3')!;

    const l1Json = JSON.stringify(l1);
    const l2Json = JSON.stringify(l2);
    const l3Json = JSON.stringify(l3);
    const allJson = l1Json + l2Json + l3Json;

    // North America southern latitude verified visually from printed page 11 (OCR had 30°)
    expect(l1Json).toContain('7°30′');
    expect(l1Json).toContain('٢٤,٢');
    expect(l1Json).toContain('١٧,٨');
    expect(l1Json).toContain('١٢,٣');
    expect(l1Json).toContain('٧,٨');
    expect(l1Json).toContain('١٩١٤م');

    // Maya / Inca / Machu Picchu UNESCO date
    expect(l2Json).toContain('٣٦٥ يومًا');
    expect(l2Json).toContain('الكيبو');
    expect(l2Json).toContain('١٩٨٣م');

    // Explorers dates from map 7 legend + Mabo + UDHR
    expect(l3Json).toContain('١٤٩٢–١٤٩٣م');
    expect(l3Json).toContain('١٥٠١–١٥٠٢م');
    expect(l3Json).toContain('١٥١٩–١٥٢٢م');
    expect(l3Json).toContain('١٧٧٠م');
    expect(l3Json).toContain('١٩٩٢م');
    expect(l3Json).toContain('١٩٤٨م');

    // Zero banned learner terms, zero raw $ math delimiters, zero authoring leaks
    expect(allJson).not.toMatch(BANNED_TERM_RE);
    expect(allJson).not.toMatch(/Export\s+[ABC]\b|Mindsmith/i);
    expect(allJson).not.toContain('$');
  });

  it('maintains 1:1 parity for media assets, 30 flashcards, 30 exam items, and 6 rubrics', () => {
    const declared = getCourseMediaAssets('prep3-term1-social');
    const diskDir = path.resolve(process.cwd(), 'public/media/social/u1');
    const onDisk = fs.readdirSync(diskDir).map((f) => `social/u1/${f}`);
    expect(declared).toHaveLength(13);
    expect(new Set(onDisk)).toEqual(new Set(declared));
    for (const rel of declared) {
      const stat = fs.statSync(path.resolve(process.cwd(), 'public/media', rel));
      expect(stat.size).toBeGreaterThan(0);
      expect(stat.size).toBeLessThan(25 * 1024 * 1024);
    }

    const flashcards = getFlashcardsForCourse('prep3-term1-social');
    expect(flashcards).toHaveLength(30);
    expect(getFlashcardsForCourse('prep3-term1-social', 'soc-p3t1-u1-l1')).toHaveLength(12);
    expect(getFlashcardsForCourse('prep3-term1-social', 'soc-p3t1-u1-l2')).toHaveLength(9);
    expect(getFlashcardsForCourse('prep3-term1-social', 'soc-p3t1-u1-l3')).toHaveLength(9);

    const examBank = getExamBankForCourse('prep3-term1-social');
    expect(examBank).toHaveLength(30);
    expect(examBank.filter((q) => q.kind === 'mcq')).toHaveLength(24);
    expect(examBank.filter((q) => q.kind === 'matching')).toHaveLength(3);
    expect(examBank.filter((q) => q.kind === 'sorting')).toHaveLength(3);
    const u1Mcqs = UNIT1_SOCIAL_EXAM_BANK.filter((q) => q.kind === 'mcq');
    const u1Pos: Record<string, number> = {};
    for (const q of u1Mcqs) {
      if (q.kind === 'mcq') {
        const correctId = q.options.find((o) => o.isCorrect)?.id ?? '';
        u1Pos[correctId] = (u1Pos[correctId] ?? 0) + 1;
        for (const o of q.options) {
          expect(o.text).not.toMatch(/\((?:صواب|خطأ|صحيح)\)/);
        }
      }
    }
    for (const count of Object.values(u1Pos)) {
      expect(count / u1Mcqs.length).toBeLessThanOrEqual(0.45);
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

    const socRubrics = Object.values(COURSE_RUBRICS).filter(
      (r) => r.courseId === 'prep3-term1-social',
    );
    expect(socRubrics).toHaveLength(6);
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
