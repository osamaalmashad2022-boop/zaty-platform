import type { QuestionRubric, UnitPack } from '@/types/curriculum';
import { UNIT3_ENGLISH_EXAM_BANK } from './u3-examBank';
import {
  ENGLISH_U3_LESSON_1,
  ENGLISH_U3_LESSON_2,
  ENGLISH_U3_LESSON_3,
  EN_U3_L1_3_RUBRICS,
} from './u3-l1-3';
import {
  ENGLISH_U3_LESSON_4,
  ENGLISH_U3_LESSON_5,
  ENGLISH_U3_LESSON_6,
  EN_U3_L4_6_RUBRICS,
} from './u3-l4-6';
import {
  ENGLISH_REV1_LESSON,
  EN_REV1_RUBRICS,
} from './u3-review1';

export { ALL_ENGLISH_U3_FLASHCARDS } from './u3-flashcards';
export { UNIT3_ENGLISH_EXAM_BANK } from './u3-examBank';

export const ALL_ENGLISH_U3_RUBRICS: Record<string, QuestionRubric> = {
  ...EN_U3_L1_3_RUBRICS,
  ...EN_U3_L4_6_RUBRICS,
  ...EN_REV1_RUBRICS,
};

export const UNIT3_ENGLISH_PACK: UnitPack = {
  id: 'en-p3t1-u3',
  number: 3,
  title: 'Artificial Intelligence + Review 1',
  description:
    'دروس الوحدة الثالثة الستة والمراجعة الأولى: Artificial Intelligence (الفرق بين الروبوت والذكاء الاصطناعي)، وAI Technology (حوار أدهم ولينا ومستقبل التكنولوجيا وقاعدة Future Simple Passive)، وA Robot Teacher (سارة ونادر)، والفصل الثالث من قصة حديقة المدرسة (التبرعات والأمطار والإصرار)، وLet\'s Talk (إيمان وعلي والطلاقة والدقة)، وSmart Robots (بريد نادر إلى ساندي وركن التقييم)، بالإضافة إلى Review 1 (مراجعة الوحدات ١–٣ وفصول القصة ١–٣ ونص استماع مصر).',
  textbookPages: 'ص ٤١–٥٨ و١٠٤–١٠٥ و١٠٨–١١١',
  lessons: [
    ENGLISH_U3_LESSON_1,
    ENGLISH_U3_LESSON_2,
    ENGLISH_U3_LESSON_3,
    ENGLISH_U3_LESSON_4,
    ENGLISH_U3_LESSON_5,
    ENGLISH_U3_LESSON_6,
    ENGLISH_REV1_LESSON,
  ],
  examBank: UNIT3_ENGLISH_EXAM_BANK,
  mediaAssets: Array.from(
    new Set([
      ...(ENGLISH_U3_LESSON_1.mediaAssets ?? []),
      ...(ENGLISH_U3_LESSON_2.mediaAssets ?? []),
      ...(ENGLISH_U3_LESSON_3.mediaAssets ?? []),
      ...(ENGLISH_U3_LESSON_4.mediaAssets ?? []),
      ...(ENGLISH_U3_LESSON_5.mediaAssets ?? []),
      ...(ENGLISH_U3_LESSON_6.mediaAssets ?? []),
      ...(ENGLISH_REV1_LESSON.mediaAssets ?? []),
    ]),
  ),
};
