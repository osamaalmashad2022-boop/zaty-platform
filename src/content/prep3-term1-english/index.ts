import type {
  CoursePack,
  ExamQuestion,
  FlashcardItem,
  QuestionRubric,
  UnitPack,
} from '@/types/curriculum';
import {
  ALL_ENGLISH_U1_FLASHCARDS,
  ALL_ENGLISH_U1_RUBRICS,
  UNIT1_ENGLISH_EXAM_BANK,
  UNIT1_ENGLISH_PACK,
} from './unit1';
import {
  ALL_ENGLISH_U2_FLASHCARDS,
  ALL_ENGLISH_U2_RUBRICS,
  UNIT2_ENGLISH_EXAM_BANK,
  UNIT2_ENGLISH_PACK,
} from './unit2';
import {
  ALL_ENGLISH_U3_FLASHCARDS,
  ALL_ENGLISH_U3_RUBRICS,
  UNIT3_ENGLISH_EXAM_BANK,
  UNIT3_ENGLISH_PACK,
} from './unit3';
import {
  ALL_ENGLISH_U4_FLASHCARDS,
  ALL_ENGLISH_U4_RUBRICS,
  UNIT4_ENGLISH_EXAM_BANK,
  UNIT4_ENGLISH_PACK,
} from './unit4';
import {
  ALL_ENGLISH_U5_FLASHCARDS,
  ALL_ENGLISH_U5_RUBRICS,
  UNIT5_ENGLISH_EXAM_BANK,
  UNIT5_ENGLISH_PACK,
} from './unit5';
import {
  ALL_ENGLISH_U6_FLASHCARDS,
  ALL_ENGLISH_U6_RUBRICS,
  UNIT6_ENGLISH_EXAM_BANK,
  UNIT6_ENGLISH_PACK,
} from './unit6';

export {
  ALL_ENGLISH_U1_FLASHCARDS,
  ALL_ENGLISH_U1_RUBRICS,
  UNIT1_ENGLISH_EXAM_BANK,
  UNIT1_ENGLISH_PACK,
  ALL_ENGLISH_U2_FLASHCARDS,
  ALL_ENGLISH_U2_RUBRICS,
  UNIT2_ENGLISH_EXAM_BANK,
  UNIT2_ENGLISH_PACK,
  ALL_ENGLISH_U3_FLASHCARDS,
  ALL_ENGLISH_U3_RUBRICS,
  UNIT3_ENGLISH_EXAM_BANK,
  UNIT3_ENGLISH_PACK,
  ALL_ENGLISH_U4_FLASHCARDS,
  ALL_ENGLISH_U4_RUBRICS,
  UNIT4_ENGLISH_EXAM_BANK,
  UNIT4_ENGLISH_PACK,
  ALL_ENGLISH_U5_FLASHCARDS,
  ALL_ENGLISH_U5_RUBRICS,
  UNIT5_ENGLISH_EXAM_BANK,
  UNIT5_ENGLISH_PACK,
  ALL_ENGLISH_U6_FLASHCARDS,
  ALL_ENGLISH_U6_RUBRICS,
  UNIT6_ENGLISH_EXAM_BANK,
  UNIT6_ENGLISH_PACK,
};

/**
 * Shallow-linked unit copies ensure a seamless bidirectional prevLessonId/nextLessonId
 * chain across all 39 lessons (en-p3t1-start-l1 at order 0 through en-p3t1-rev2-l1 at order 38)
 * without mutating unit1.ts..unit6.ts.
 */
const LINKED_UNIT1_ENGLISH_PACK: UnitPack = {
  ...UNIT1_ENGLISH_PACK,
  lessons: UNIT1_ENGLISH_PACK.lessons.map((lesson) =>
    lesson.id === 'en-p3t1-u1-l6'
      ? { ...lesson, nextLessonId: 'en-p3t1-u2-l1' }
      : lesson,
  ),
};

const LINKED_UNIT2_ENGLISH_PACK: UnitPack = {
  ...UNIT2_ENGLISH_PACK,
  lessons: UNIT2_ENGLISH_PACK.lessons.map((lesson) => {
    if (lesson.id === 'en-p3t1-u2-l1') {
      return { ...lesson, prevLessonId: 'en-p3t1-u1-l6' };
    }
    if (lesson.id === 'en-p3t1-u2-l6') {
      return { ...lesson, nextLessonId: 'en-p3t1-u3-l1' };
    }
    return lesson;
  }),
};

const LINKED_UNIT3_ENGLISH_PACK: UnitPack = {
  ...UNIT3_ENGLISH_PACK,
  lessons: UNIT3_ENGLISH_PACK.lessons.map((lesson) => {
    if (lesson.id === 'en-p3t1-u3-l1') {
      return { ...lesson, prevLessonId: 'en-p3t1-u2-l6' };
    }
    if (lesson.id === 'en-p3t1-rev1-l1') {
      return { ...lesson, nextLessonId: 'en-p3t1-u4-l1' };
    }
    return lesson;
  }),
};

const LINKED_UNIT4_ENGLISH_PACK: UnitPack = {
  ...UNIT4_ENGLISH_PACK,
  lessons: UNIT4_ENGLISH_PACK.lessons.map((lesson) => {
    if (lesson.id === 'en-p3t1-u4-l1') {
      return { ...lesson, prevLessonId: 'en-p3t1-rev1-l1' };
    }
    if (lesson.id === 'en-p3t1-u4-l6') {
      return { ...lesson, nextLessonId: 'en-p3t1-u5-l1' };
    }
    return lesson;
  }),
};

const LINKED_UNIT5_ENGLISH_PACK: UnitPack = {
  ...UNIT5_ENGLISH_PACK,
  lessons: UNIT5_ENGLISH_PACK.lessons.map((lesson) => {
    if (lesson.id === 'en-p3t1-u5-l1') {
      return { ...lesson, prevLessonId: 'en-p3t1-u4-l6' };
    }
    if (lesson.id === 'en-p3t1-u5-l6') {
      return { ...lesson, nextLessonId: 'en-p3t1-u6-l1' };
    }
    return lesson;
  }),
};

const LINKED_UNIT6_ENGLISH_PACK: UnitPack = {
  ...UNIT6_ENGLISH_PACK,
  lessons: UNIT6_ENGLISH_PACK.lessons.map((lesson) =>
    lesson.id === 'en-p3t1-u6-l1'
      ? { ...lesson, prevLessonId: 'en-p3t1-u5-l6' }
      : lesson,
  ),
};

export const ALL_ENGLISH_FLASHCARDS: FlashcardItem[] = [
  ...ALL_ENGLISH_U1_FLASHCARDS,
  ...ALL_ENGLISH_U2_FLASHCARDS,
  ...ALL_ENGLISH_U3_FLASHCARDS,
  ...ALL_ENGLISH_U4_FLASHCARDS,
  ...ALL_ENGLISH_U5_FLASHCARDS,
  ...ALL_ENGLISH_U6_FLASHCARDS,
];

export const FULL_ENGLISH_EXAM_BANK: ExamQuestion[] = [
  ...UNIT1_ENGLISH_EXAM_BANK,
  ...UNIT2_ENGLISH_EXAM_BANK,
  ...UNIT3_ENGLISH_EXAM_BANK,
  ...UNIT4_ENGLISH_EXAM_BANK,
  ...UNIT5_ENGLISH_EXAM_BANK,
  ...UNIT6_ENGLISH_EXAM_BANK,
];

export const ALL_ENGLISH_RUBRICS: Record<string, QuestionRubric> = {
  ...ALL_ENGLISH_U1_RUBRICS,
  ...ALL_ENGLISH_U2_RUBRICS,
  ...ALL_ENGLISH_U3_RUBRICS,
  ...ALL_ENGLISH_U4_RUBRICS,
  ...ALL_ENGLISH_U5_RUBRICS,
  ...ALL_ENGLISH_U6_RUBRICS,
};

export const ENGLISH_PREP3_TERM1_PACK: CoursePack = {
  id: 'prep3-term1-english',
  courseId: 'prep3-term1-english',
  title: 'اللغة الإنجليزية — الصف الثالث الإعدادي (الترم الأول)',
  grade: 'الصف الثالث الإعدادي',
  term: 'الفصل الدراسي الأول',
  units: [
    LINKED_UNIT1_ENGLISH_PACK,
    LINKED_UNIT2_ENGLISH_PACK,
    LINKED_UNIT3_ENGLISH_PACK,
    LINKED_UNIT4_ENGLISH_PACK,
    LINKED_UNIT5_ENGLISH_PACK,
    LINKED_UNIT6_ENGLISH_PACK,
  ],
  mediaAssets: Array.from(
    new Set([
      ...(LINKED_UNIT1_ENGLISH_PACK.mediaAssets ?? []),
      ...(LINKED_UNIT2_ENGLISH_PACK.mediaAssets ?? []),
      ...(LINKED_UNIT3_ENGLISH_PACK.mediaAssets ?? []),
      ...(LINKED_UNIT4_ENGLISH_PACK.mediaAssets ?? []),
      ...(LINKED_UNIT5_ENGLISH_PACK.mediaAssets ?? []),
      ...(LINKED_UNIT6_ENGLISH_PACK.mediaAssets ?? []),
    ]),
  ),
};
