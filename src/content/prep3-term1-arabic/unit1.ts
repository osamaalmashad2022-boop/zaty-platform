import type { CoursePack, QuestionRubric, UnitPack } from '@/types/curriculum';
import { UNIT1_ARABIC_EXAM_BANK } from './u1-examBank';
import { ALL_ARABIC_U1_FLASHCARDS } from './u1-flashcards';
import { ARABIC_U1_LESSON_1, AR_U1_L1_RUBRICS } from './u1-lesson1';
import { ARABIC_U1_LESSON_2, AR_U1_L2_RUBRICS } from './u1-lesson2';
import { ARABIC_U1_LESSON_3, AR_U1_L3_RUBRICS } from './u1-lesson3';
import { ARABIC_U1_LESSON_4, AR_U1_L4_RUBRICS } from './u1-lesson4';

export { ALL_ARABIC_U1_FLASHCARDS } from './u1-flashcards';
export { UNIT1_ARABIC_EXAM_BANK } from './u1-examBank';

export const ALL_ARABIC_U1_RUBRICS: Record<string, QuestionRubric> = {
  ...AR_U1_L1_RUBRICS,
  ...AR_U1_L2_RUBRICS,
  ...AR_U1_L3_RUBRICS,
  ...AR_U1_L4_RUBRICS,
};

const ALL_UNIT1_ARABIC_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(ARABIC_U1_LESSON_1.mediaAssets ?? []),
    ...(ARABIC_U1_LESSON_2.mediaAssets ?? []),
    ...(ARABIC_U1_LESSON_3.mediaAssets ?? []),
    ...(ARABIC_U1_LESSON_4.mediaAssets ?? []),
  ]),
);

export const UNIT1_ARABIC_PACK: UnitPack = {
  id: 'ar-p3t1-u1',
  number: 1,
  title: 'قِيَمٌ تَحْمِي شَبَابَنَا',
  description:
    'تمهيد المراجعة العامة (التذوق الجمالي والإملاء والنحو التراكمي)، ونص استماع «آداب التعامل مع الوالدين»، ونص قراءة «أغلى من الذهب» مع اسم الفاعل والألف اللينة والنص الإقناعي، ونص «الصداقة» للدكتور شوقي ضيف مع اسم المفعول، ونص «تحية للشباب» لأمير الشعراء أحمد شوقي وتقييم الوحدة الأولى.',
  textbookPages: 'ص ٧–٥٨ (PDF ٨–٥٩ و١٥٠–١٥١ و١٥٦)',
  lessons: [
    ARABIC_U1_LESSON_1,
    ARABIC_U1_LESSON_2,
    ARABIC_U1_LESSON_3,
    ARABIC_U1_LESSON_4,
  ],
  examBank: UNIT1_ARABIC_EXAM_BANK,
  mediaAssets: ALL_UNIT1_ARABIC_MEDIA_ASSETS,
};

/**
 * Provisional Arabic CoursePack containing Unit 1 only.
 * Task 7 will expand this to Units 1–3 and wire it into catalog.ts, index.ts, and rubrics.ts.
 */
export const ARABIC_PREP3_TERM1_PACK: CoursePack = {
  id: 'prep3-term1-arabic',
  courseId: 'prep3-term1-arabic',
  title: 'اللغة العربية — الصف الثالث الإعدادي (الترم الأول)',
  grade: 'الصف الثالث الإعدادي',
  term: 'الفصل الدراسي الأول',
  units: [UNIT1_ARABIC_PACK],
  mediaAssets: ALL_UNIT1_ARABIC_MEDIA_ASSETS,
};
