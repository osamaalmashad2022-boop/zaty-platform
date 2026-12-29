import type {
  CoursePack,
  ExamQuestion,
  FlashcardItem,
  QuestionRubric,
  UnitPack,
} from '@/types/curriculum';
import {
  ALL_ARABIC_U1_FLASHCARDS,
  ALL_ARABIC_U1_RUBRICS,
  UNIT1_ARABIC_EXAM_BANK,
  UNIT1_ARABIC_PACK,
} from './unit1';
import {
  ALL_ARABIC_U2_FLASHCARDS,
  ALL_ARABIC_U2_RUBRICS,
  UNIT2_ARABIC_EXAM_BANK,
  UNIT2_ARABIC_PACK,
} from './unit2';
import {
  ALL_ARABIC_U3_FLASHCARDS,
  ALL_ARABIC_U3_RUBRICS,
  UNIT3_ARABIC_EXAM_BANK,
  UNIT3_ARABIC_PACK,
} from './unit3';

export {
  ALL_ARABIC_U1_FLASHCARDS,
  ALL_ARABIC_U1_RUBRICS,
  UNIT1_ARABIC_EXAM_BANK,
  UNIT1_ARABIC_PACK,
  ALL_ARABIC_U2_FLASHCARDS,
  ALL_ARABIC_U2_RUBRICS,
  UNIT2_ARABIC_EXAM_BANK,
  UNIT2_ARABIC_PACK,
  ALL_ARABIC_U3_FLASHCARDS,
  ALL_ARABIC_U3_RUBRICS,
  UNIT3_ARABIC_EXAM_BANK,
  UNIT3_ARABIC_PACK,
};

/**
 * Shallow-linked unit copies ensure a seamless bidirectional prevLessonId/nextLessonId
 * chain across all 12 lessons (ar-p3t1-u1-l1..ar-p3t1-u3-l4) without mutating unit1.ts/unit2.ts.
 */
const LINKED_UNIT1_ARABIC_PACK: UnitPack = {
  ...UNIT1_ARABIC_PACK,
  lessons: UNIT1_ARABIC_PACK.lessons.map((lesson) =>
    lesson.id === 'ar-p3t1-u1-l4'
      ? { ...lesson, nextLessonId: 'ar-p3t1-u2-l1' }
      : lesson,
  ),
};

const LINKED_UNIT2_ARABIC_PACK: UnitPack = {
  ...UNIT2_ARABIC_PACK,
  lessons: UNIT2_ARABIC_PACK.lessons.map((lesson) => {
    if (lesson.id === 'ar-p3t1-u2-l1') {
      return { ...lesson, prevLessonId: 'ar-p3t1-u1-l4' };
    }
    if (lesson.id === 'ar-p3t1-u2-l4') {
      return { ...lesson, nextLessonId: 'ar-p3t1-u3-l1' };
    }
    return lesson;
  }),
};

export const ALL_ARABIC_FLASHCARDS: FlashcardItem[] = [
  ...ALL_ARABIC_U1_FLASHCARDS,
  ...ALL_ARABIC_U2_FLASHCARDS,
  ...ALL_ARABIC_U3_FLASHCARDS,
];

export const FULL_ARABIC_EXAM_BANK: ExamQuestion[] = [
  ...UNIT1_ARABIC_EXAM_BANK,
  ...UNIT2_ARABIC_EXAM_BANK,
  ...UNIT3_ARABIC_EXAM_BANK,
];

export const ALL_ARABIC_RUBRICS: Record<string, QuestionRubric> = {
  ...ALL_ARABIC_U1_RUBRICS,
  ...ALL_ARABIC_U2_RUBRICS,
  ...ALL_ARABIC_U3_RUBRICS,
};

export const ARABIC_PREP3_TERM1_PACK: CoursePack = {
  id: 'prep3-term1-arabic',
  courseId: 'prep3-term1-arabic',
  title: 'اللغة العربية — الصف الثالث الإعدادي (الترم الأول)',
  grade: 'الصف الثالث الإعدادي',
  term: 'الفصل الدراسي الأول',
  units: [
    LINKED_UNIT1_ARABIC_PACK,
    LINKED_UNIT2_ARABIC_PACK,
    UNIT3_ARABIC_PACK,
  ],
  mediaAssets: Array.from(
    new Set([
      ...(LINKED_UNIT1_ARABIC_PACK.mediaAssets ?? []),
      ...(LINKED_UNIT2_ARABIC_PACK.mediaAssets ?? []),
      ...(UNIT3_ARABIC_PACK.mediaAssets ?? []),
    ]),
  ),
};
