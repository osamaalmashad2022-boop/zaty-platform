import type { QuestionRubric, UnitPack } from '@/types/curriculum';
import { UNIT2_ARABIC_EXAM_BANK } from './u2-examBank';
import { ALL_ARABIC_U2_FLASHCARDS } from './u2-flashcards';
import { ARABIC_U2_LESSON_1, AR_U2_L1_RUBRICS } from './u2-lesson1';
import { ARABIC_U2_LESSON_2, AR_U2_L2_RUBRICS } from './u2-lesson2';
import { ARABIC_U2_LESSON_3, AR_U2_L3_RUBRICS } from './u2-lesson3';
import { ARABIC_U2_LESSON_4, AR_U2_L4_RUBRICS } from './u2-lesson4';

export { ALL_ARABIC_U2_FLASHCARDS } from './u2-flashcards';
export { UNIT2_ARABIC_EXAM_BANK } from './u2-examBank';

export const ALL_ARABIC_U2_RUBRICS: Record<string, QuestionRubric> = {
  ...AR_U2_L1_RUBRICS,
  ...AR_U2_L2_RUBRICS,
  ...AR_U2_L3_RUBRICS,
  ...AR_U2_L4_RUBRICS,
};

const ALL_UNIT2_ARABIC_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(ARABIC_U2_LESSON_1.mediaAssets ?? []),
    ...(ARABIC_U2_LESSON_2.mediaAssets ?? []),
    ...(ARABIC_U2_LESSON_3.mediaAssets ?? []),
    ...(ARABIC_U2_LESSON_4.mediaAssets ?? []),
  ]),
);

export const UNIT2_ARABIC_PACK: UnitPack = {
  id: 'ar-p3t1-u2',
  number: 2,
  title: 'نَحْوَ تَفْكِيرٍ سَلِيمٍ',
  description:
    'نص استماع «ثمرة القراءة» ووهم المعرفة، ونص قراءة «أفضل النعم» مع صيغ المبالغة (الأوزان الخمسة ومثال الرباعي) والهمزة في بداية الكلمة ووسطها والتقرير الصحفي، ومقال «خير جليس» للدكتور أحمد زكي مع اسم المكان وتطبيقات الهمزة وتقرير «حين تزهر الرمال»، ونص «تاج الفضائل» للإمام علي (رضي الله عنه) وتقييم الوحدة الثانية وحصادها.',
  textbookPages: 'ص ٥٩–١٠٤ (PDF ٦٠–١٠٥ و١٥٢–١٥٣ و١٥٦)',
  lessons: [
    ARABIC_U2_LESSON_1,
    ARABIC_U2_LESSON_2,
    ARABIC_U2_LESSON_3,
    ARABIC_U2_LESSON_4,
  ],
  examBank: UNIT2_ARABIC_EXAM_BANK,
  mediaAssets: ALL_UNIT2_ARABIC_MEDIA_ASSETS,
};
