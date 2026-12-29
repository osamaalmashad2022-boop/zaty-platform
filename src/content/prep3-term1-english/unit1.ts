import type { QuestionRubric, UnitPack } from '@/types/curriculum';
import { UNIT1_ENGLISH_EXAM_BANK } from './u1-examBank';
import { ALL_ENGLISH_U1_FLASHCARDS } from './u1-flashcards';
import {
  ENGLISH_U1_LESSON_1,
  ENGLISH_U1_LESSON_2,
  ENGLISH_U1_LESSON_3,
  EN_U1_L1_3_RUBRICS,
} from './u1-l1-3';
import {
  ENGLISH_U1_LESSON_4,
  ENGLISH_U1_LESSON_5,
  ENGLISH_U1_LESSON_6,
  EN_U1_L4_6_RUBRICS,
} from './u1-l4-6';
import { ENGLISH_START_SMART_LESSON, EN_START_RUBRICS } from './u1-startSmart';

export { ALL_ENGLISH_U1_FLASHCARDS } from './u1-flashcards';
export { UNIT1_ENGLISH_EXAM_BANK } from './u1-examBank';

export const ALL_ENGLISH_U1_RUBRICS: Record<string, QuestionRubric> = {
  ...EN_START_RUBRICS,
  ...EN_U1_L1_3_RUBRICS,
  ...EN_U1_L4_6_RUBRICS,
};

export const UNIT1_ENGLISH_PACK: UnitPack = {
  id: 'en-p3t1-u1',
  number: 1,
  title: 'Personal Identity (مع Start Smart)',
  description:
    'محطة Start Smart التشخيصية (حوار Laila & Hany، نص الصحراء الكبرى، ١٤ سؤالًا، وفقرة Your school)، تليها دروس الوحدة الأولى الستة: Beyond My Looks، وSelf-Discovery (مقابلة ليلى، د. مجدي يعقوب، المضارع التام المعلوم والمجهول وsince/for)، وThe Mirror Moment، والفصل الأول من قصة حديقة المدرسة (زينة ونانسي)، وLet\'s Talk، وThis Is Me (الفقرة الوصفية ١١٠ كلمات وركن التقييم).',
  textbookPages: 'ص ١١–٢٦ و١٠٣–١٠٤ و١٠٨–١١١',
  lessons: [
    ENGLISH_START_SMART_LESSON,
    ENGLISH_U1_LESSON_1,
    ENGLISH_U1_LESSON_2,
    ENGLISH_U1_LESSON_3,
    ENGLISH_U1_LESSON_4,
    ENGLISH_U1_LESSON_5,
    ENGLISH_U1_LESSON_6,
  ],
  examBank: UNIT1_ENGLISH_EXAM_BANK,
  mediaAssets: Array.from(
    new Set([
      ...(ENGLISH_START_SMART_LESSON.mediaAssets ?? []),
      ...(ENGLISH_U1_LESSON_1.mediaAssets ?? []),
      ...(ENGLISH_U1_LESSON_2.mediaAssets ?? []),
      ...(ENGLISH_U1_LESSON_3.mediaAssets ?? []),
      ...(ENGLISH_U1_LESSON_4.mediaAssets ?? []),
      ...(ENGLISH_U1_LESSON_5.mediaAssets ?? []),
      ...(ENGLISH_U1_LESSON_6.mediaAssets ?? []),
    ]),
  ),
};
