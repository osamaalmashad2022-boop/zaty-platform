import type { QuestionRubric, UnitPack } from '@/types/curriculum';
import { UNIT4_ENGLISH_EXAM_BANK } from './u4-examBank';
import {
  ENGLISH_U4_LESSON_1,
  ENGLISH_U4_LESSON_2,
  ENGLISH_U4_LESSON_3,
  EN_U4_L1_3_RUBRICS,
} from './u4-l1-3';
import {
  ENGLISH_U4_LESSON_4,
  ENGLISH_U4_LESSON_5,
  ENGLISH_U4_LESSON_6,
  EN_U4_L4_6_RUBRICS,
} from './u4-l4-6';

export { ALL_ENGLISH_U4_FLASHCARDS } from './u4-flashcards';
export { UNIT4_ENGLISH_EXAM_BANK } from './u4-examBank';

export const ALL_ENGLISH_U4_RUBRICS: Record<string, QuestionRubric> = {
  ...EN_U4_L1_3_RUBRICS,
  ...EN_U4_L4_6_RUBRICS,
};

export const UNIT4_ENGLISH_PACK: UnitPack = {
  id: 'en-p3t1-u4',
  number: 4,
  title: 'Screen Time',
  description:
    'دروس الوحدة الرابعة الستة: Screen Time (حد الساعتين للترفيه والآثار الجسدية والنفسية)، وEgypt\'s Smart Future (العاصمة الإدارية والمونوريل والنهر الأخضر والأفعال الناقصة وروابط التناقض والتوازن)، وBalancing Screen Time (خطة خفض وقت الهاتف من ٦ ساعات إلى ساعة)، والفصل الرابع من قصة حديقة المدرسة (القيادة المسؤولة والأسمدة الطبيعية)، وLet\'s Talk (الأم والابن وحوار نادر وجمال عبر Learner A / B وحروف الجر والروابط)، وSmall Change (تدوينة المتحف المصري الكبير وتطوير عادات الشاشات وركن التقييم).',
  textbookPages: 'ص ٥٩–٧١ و١٠٥–١٠٦ و١٠٨–١١١',
  lessons: [
    ENGLISH_U4_LESSON_1,
    ENGLISH_U4_LESSON_2,
    ENGLISH_U4_LESSON_3,
    ENGLISH_U4_LESSON_4,
    ENGLISH_U4_LESSON_5,
    ENGLISH_U4_LESSON_6,
  ],
  examBank: UNIT4_ENGLISH_EXAM_BANK,
  mediaAssets: Array.from(
    new Set([
      ...(ENGLISH_U4_LESSON_1.mediaAssets ?? []),
      ...(ENGLISH_U4_LESSON_2.mediaAssets ?? []),
      ...(ENGLISH_U4_LESSON_3.mediaAssets ?? []),
      ...(ENGLISH_U4_LESSON_4.mediaAssets ?? []),
      ...(ENGLISH_U4_LESSON_5.mediaAssets ?? []),
      ...(ENGLISH_U4_LESSON_6.mediaAssets ?? []),
    ]),
  ),
};
