import type { QuestionRubric, UnitPack } from '@/types/curriculum';
import { UNIT3_ARABIC_EXAM_BANK } from './u3-examBank';
import { ALL_ARABIC_U3_FLASHCARDS } from './u3-flashcards';
import { ARABIC_U3_LESSON_1, AR_U3_L1_RUBRICS } from './u3-lesson1';
import { ARABIC_U3_LESSON_2, AR_U3_L2_RUBRICS } from './u3-lesson2';
import { ARABIC_U3_LESSON_3, AR_U3_L3_RUBRICS } from './u3-lesson3';
import { ARABIC_U3_LESSON_4, AR_U3_L4_RUBRICS } from './u3-lesson4';

export { ALL_ARABIC_U3_FLASHCARDS } from './u3-flashcards';
export { UNIT3_ARABIC_EXAM_BANK } from './u3-examBank';

export const ALL_ARABIC_U3_RUBRICS: Record<string, QuestionRubric> = {
  ...AR_U3_L1_RUBRICS,
  ...AR_U3_L2_RUBRICS,
  ...AR_U3_L3_RUBRICS,
  ...AR_U3_L4_RUBRICS,
};

const ALL_UNIT3_ARABIC_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(ARABIC_U3_LESSON_1.mediaAssets ?? []),
    ...(ARABIC_U3_LESSON_2.mediaAssets ?? []),
    ...(ARABIC_U3_LESSON_3.mediaAssets ?? []),
    ...(ARABIC_U3_LESSON_4.mediaAssets ?? []),
  ]),
);

export const UNIT3_ARABIC_PACK: UnitPack = {
  id: 'ar-p3t1-u3',
  number: 3,
  title: 'أَنَا وَالْمُسْتَقْبَلُ',
  description:
    'نص استماع «بناء المستقبل في عصر الآلة»، ونص قراءة «حِرْفَتُكَ بَيْنَ يَدَيْكَ» (ابن خلدون وتوماس إديسون) مع اسم الزمان والهمزة المتطرفة وتطبيقات النص الإقناعي، ونص «مستقبل مصر في الزراعة» (٢٠٢٢م / ٤٫٥ مليون فدان) مع اسم الآلة وتطبيقات الهمزة والتقرير الصحفي، ونص «اصنع بيدك مجدك» لمعروف الرصافي (٨ أبيات) وتقييم الوحدة الثالثة وحصادها.',
  textbookPages: 'ص ١٠٥–١٤٧ (PDF ١٠٦–١٤٨ و١٥٤–١٥٥ و١٥٧)',
  lessons: [
    ARABIC_U3_LESSON_1,
    ARABIC_U3_LESSON_2,
    ARABIC_U3_LESSON_3,
    ARABIC_U3_LESSON_4,
  ],
  examBank: UNIT3_ARABIC_EXAM_BANK,
  mediaAssets: ALL_UNIT3_ARABIC_MEDIA_ASSETS,
};
