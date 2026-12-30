import type { QuestionRubric, UnitPack } from '@/types/curriculum';
import { UNIT5_ENGLISH_EXAM_BANK } from './u5-examBank';
import {
  ENGLISH_U5_LESSON_1,
  ENGLISH_U5_LESSON_2,
  ENGLISH_U5_LESSON_3,
  EN_U5_L1_3_RUBRICS,
} from './u5-l1-3';
import {
  ENGLISH_U5_LESSON_4,
  ENGLISH_U5_LESSON_5,
  ENGLISH_U5_LESSON_6,
  EN_U5_L4_6_RUBRICS,
} from './u5-l4-6';

export { ALL_ENGLISH_U5_FLASHCARDS } from './u5-flashcards';
export { UNIT5_ENGLISH_EXAM_BANK } from './u5-examBank';

export const ALL_ENGLISH_U5_RUBRICS: Record<string, QuestionRubric> = {
  ...EN_U5_L1_3_RUBRICS,
  ...EN_U5_L4_6_RUBRICS,
};

export const UNIT5_ENGLISH_PACK: UnitPack = {
  id: 'en-p3t1-u5',
  number: 5,
  title: 'Design Thinking',
  description:
    'دروس الوحدة الخامسة الستة: Think Like a Designer (التفكير التصميمي وبناء النماذج الأولية وحقيبة المدرسة)، وDream It, Build It (مدونة سارة لسباق التصميم في ٥ أيام وظروف التسلسل وصيغة الأمر الإيجابية والمنفية)، وSee through Their Eyes (قصة عمر وكريم ومبادرة Welcome Buddy)، والفصل الخامس من قصة حديقة المدرسة (أثر النمو والزراعة والأمانة القيادية)، وLet\'s Talk (حوار أمير ومجدي وليلى وعمر عبر Learner A / B)، وTry, Learn, and Improve (كتابة مراجعة لعملية حل المشكلة وركن التقييم).',
  textbookPages: 'ص ٧٢–٨٤ و١٠٦ و١٠٨–١١١',
  lessons: [
    ENGLISH_U5_LESSON_1,
    ENGLISH_U5_LESSON_2,
    ENGLISH_U5_LESSON_3,
    ENGLISH_U5_LESSON_4,
    ENGLISH_U5_LESSON_5,
    ENGLISH_U5_LESSON_6,
  ],
  examBank: UNIT5_ENGLISH_EXAM_BANK,
  mediaAssets: Array.from(
    new Set([
      ...(ENGLISH_U5_LESSON_1.mediaAssets ?? []),
      ...(ENGLISH_U5_LESSON_2.mediaAssets ?? []),
      ...(ENGLISH_U5_LESSON_3.mediaAssets ?? []),
      ...(ENGLISH_U5_LESSON_4.mediaAssets ?? []),
      ...(ENGLISH_U5_LESSON_5.mediaAssets ?? []),
      ...(ENGLISH_U5_LESSON_6.mediaAssets ?? []),
    ]),
  ),
};
