import type { QuestionRubric, UnitPack } from '@/types/curriculum';
import { UNIT6_ENGLISH_EXAM_BANK } from './u6-examBank';
import {
  ENGLISH_U6_LESSON_1,
  ENGLISH_U6_LESSON_2,
  ENGLISH_U6_LESSON_3,
  EN_U6_L1_3_RUBRICS,
} from './u6-l1-3';
import {
  ENGLISH_U6_LESSON_4,
  ENGLISH_U6_LESSON_5,
  ENGLISH_U6_LESSON_6,
  EN_U6_L4_6_RUBRICS,
} from './u6-l4-6';
import {
  ENGLISH_REV2_LESSON,
  EN_REV2_RUBRICS,
} from './u6-review2';

export { ALL_ENGLISH_U6_FLASHCARDS } from './u6-flashcards';
export { UNIT6_ENGLISH_EXAM_BANK } from './u6-examBank';

export const ALL_ENGLISH_U6_RUBRICS: Record<string, QuestionRubric> = {
  ...EN_U6_L1_3_RUBRICS,
  ...EN_U6_L4_6_RUBRICS,
  ...EN_REV2_RUBRICS,
};

export const UNIT6_ENGLISH_PACK: UnitPack = {
  id: 'en-p3t1-u6',
  number: 6,
  title: 'Why Do We Like Stories? + Review 2',
  description:
    'دروس الوحدة السادسة الستة والمراجعة الثانية الختامية: The Power of Stories (كيف تشكّل القصص تفكيرنا وتعاطفنا)، وThe Story That Helped Me (حوار علي وعمر عن المناظرة وقاعدة الكلام المنقول Reported Speech)، وElements of A Story (أنواع القصص السبعة وعناصر القصة وفابلة الثعلب الذكي)، والفصل السادس والأخير من قصة حديقة المدرسة (Looking Forward)، وLet\'s Talk (سارة وأمل ولعبة الميكروفون عبر Learner A / B)، وMy Own Story (الكلب وظله، كتابة قصة ١١٠ كلمات، وركن التقييم)، إضافةً إلى Review 2 (مراجعة الوحدات ٤–٦ وفصول القصة ٤–٦).',
  textbookPages: 'ص ٨٥–١١١',
  lessons: [
    ENGLISH_U6_LESSON_1,
    ENGLISH_U6_LESSON_2,
    ENGLISH_U6_LESSON_3,
    ENGLISH_U6_LESSON_4,
    ENGLISH_U6_LESSON_5,
    ENGLISH_U6_LESSON_6,
    ENGLISH_REV2_LESSON,
  ],
  examBank: UNIT6_ENGLISH_EXAM_BANK,
  mediaAssets: Array.from(
    new Set([
      ...(ENGLISH_U6_LESSON_1.mediaAssets ?? []),
      ...(ENGLISH_U6_LESSON_2.mediaAssets ?? []),
      ...(ENGLISH_U6_LESSON_3.mediaAssets ?? []),
      ...(ENGLISH_U6_LESSON_4.mediaAssets ?? []),
      ...(ENGLISH_U6_LESSON_5.mediaAssets ?? []),
      ...(ENGLISH_U6_LESSON_6.mediaAssets ?? []),
      ...(ENGLISH_REV2_LESSON.mediaAssets ?? []),
    ]),
  ),
};
