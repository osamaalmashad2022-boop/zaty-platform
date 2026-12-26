import type { UnitPack } from '@/types/curriculum';
import { UNIT2_MATH_EXAM_BANK } from './u2-examBank';
import { MATH_U2_LESSON_1 } from './u2-lesson1';
import { MATH_U2_LESSON_2 } from './u2-lesson2';
import { MATH_U2_LESSON_3 } from './u2-lesson3';
import { MATH_U2_LESSON_4 } from './u2-lesson4';
import { MATH_U2_LESSON_5 } from './u2-lesson5';

const ALL_UNIT2_MATH_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(MATH_U2_LESSON_1.mediaAssets ?? []),
    ...(MATH_U2_LESSON_2.mediaAssets ?? []),
    ...(MATH_U2_LESSON_3.mediaAssets ?? []),
    ...(MATH_U2_LESSON_4.mediaAssets ?? []),
    ...(MATH_U2_LESSON_5.mediaAssets ?? []),
  ]),
);

export const UNIT2_MATH_PACK: UnitPack = {
  id: 'math-p3t1-u2',
  number: 2,
  title: 'الجبر',
  description:
    'الدالة التربيعية، وأصفار دوال كثيرات الحدود، ودوال الكسور الجبرية النسبية، والمجال المشترك وتساوي الدوال، والعمليات الأربع على الكسور الجبرية النسبية وفق كتاب الوزارة ٢٠٢٦/٢٠٢٧م.',
  textbookPages: 'ص ١٣–٤٦ (PDF ١٨–٥١)',
  lessons: [
    MATH_U2_LESSON_1,
    MATH_U2_LESSON_2,
    MATH_U2_LESSON_3,
    MATH_U2_LESSON_4,
    MATH_U2_LESSON_5,
  ],
  examBank: UNIT2_MATH_EXAM_BANK,
  mediaAssets: ALL_UNIT2_MATH_MEDIA_ASSETS,
};
