import type { QuestionRubric, UnitPack } from '@/types/curriculum';
import { UNIT2_ENGLISH_EXAM_BANK } from './u2-examBank';
import { ALL_ENGLISH_U2_FLASHCARDS } from './u2-flashcards';
import {
  ENGLISH_U2_LESSON_1,
  ENGLISH_U2_LESSON_2,
  ENGLISH_U2_LESSON_3,
  EN_U2_L1_3_RUBRICS,
} from './u2-l1-3';
import {
  ENGLISH_U2_LESSON_4,
  ENGLISH_U2_LESSON_5,
  ENGLISH_U2_LESSON_6,
  EN_U2_L4_6_RUBRICS,
} from './u2-l4-6';

export { ALL_ENGLISH_U2_FLASHCARDS } from './u2-flashcards';
export { UNIT2_ENGLISH_EXAM_BANK } from './u2-examBank';

export const ALL_ENGLISH_U2_RUBRICS: Record<string, QuestionRubric> = {
  ...EN_U2_L1_3_RUBRICS,
  ...EN_U2_L4_6_RUBRICS,
};

export const UNIT2_ENGLISH_PACK: UnitPack = {
  id: 'en-p3t1-u2',
  number: 2,
  title: 'Communication with Family and Friends',
  description:
    'دروس الوحدة الثانية الستة: Stay Connected (عناصر التواصل الفعّال)، وCommunication Challenges (مقابلة مريم وقاعدة الشرطية الثالثة Third Conditional)، وThe Silent Dinner (قصة عمر وكسر الصمت)، والفصل الثاني من قصة حديقة المدرسة (زينة وأ. هدى ونانسي ونهى وأمل وسارة)، وLet\'s Talk (حوار منى ونجلاء وعبارات التواصل)، وStaying Close (فقرة الرأي ١١٠ كلمات وركن التقييم).',
  textbookPages: 'ص ٢٧–٤٠ و١٠٤ و١٠٨–١١١',
  lessons: [
    ENGLISH_U2_LESSON_1,
    ENGLISH_U2_LESSON_2,
    ENGLISH_U2_LESSON_3,
    ENGLISH_U2_LESSON_4,
    ENGLISH_U2_LESSON_5,
    ENGLISH_U2_LESSON_6,
  ],
  examBank: UNIT2_ENGLISH_EXAM_BANK,
  mediaAssets: Array.from(
    new Set([
      ...(ENGLISH_U2_LESSON_1.mediaAssets ?? []),
      ...(ENGLISH_U2_LESSON_2.mediaAssets ?? []),
      ...(ENGLISH_U2_LESSON_3.mediaAssets ?? []),
      ...(ENGLISH_U2_LESSON_4.mediaAssets ?? []),
      ...(ENGLISH_U2_LESSON_5.mediaAssets ?? []),
      ...(ENGLISH_U2_LESSON_6.mediaAssets ?? []),
    ]),
  ),
};
