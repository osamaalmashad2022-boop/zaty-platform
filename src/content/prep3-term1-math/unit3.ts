import type { UnitPack } from '@/types/curriculum';
import { UNIT3_MATH_EXAM_BANK } from './u3-examBank';
import { MATH_U3_LESSON_1 } from './u3-lesson1';
import { MATH_U3_LESSON_2 } from './u3-lesson2';
import { MATH_U3_LESSON_3 } from './u3-lesson3';
import { MATH_U3_LESSON_4 } from './u3-lesson4';
import { MATH_U3_LESSON_5 } from './u3-lesson5';
import { MATH_U3_LESSON_6 } from './u3-lesson6';
import { MATH_U3_LESSON_7 } from './u3-lesson7';

const ALL_UNIT3_MATH_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(MATH_U3_LESSON_1.mediaAssets ?? []),
    ...(MATH_U3_LESSON_2.mediaAssets ?? []),
    ...(MATH_U3_LESSON_3.mediaAssets ?? []),
    ...(MATH_U3_LESSON_4.mediaAssets ?? []),
    ...(MATH_U3_LESSON_5.mediaAssets ?? []),
    ...(MATH_U3_LESSON_6.mediaAssets ?? []),
    ...(MATH_U3_LESSON_7.mediaAssets ?? []),
  ]),
);

export const UNIT3_MATH_PACK: UnitPack = {
  id: 'math-p3t1-u3',
  number: 3,
  title: 'الهندسة',
  description:
    'تشابه المضلعات والمثلثات والتمدد، النسب المثلثية للزاوية الحادة والزوايا الخاصة، وميلا المستقيمين المتوازيين والمتعامدين ومعادلة الخط المستقيم وفق كتاب الرياضيات الرسمي ٢٠٢٦/٢٠٢٧م.',
  textbookPages: 'ص ٤٧–٩٤ (PDF ٥٢–٩٩)',
  lessons: [
    MATH_U3_LESSON_1,
    MATH_U3_LESSON_2,
    MATH_U3_LESSON_3,
    MATH_U3_LESSON_4,
    MATH_U3_LESSON_5,
    MATH_U3_LESSON_6,
    MATH_U3_LESSON_7,
  ],
  examBank: UNIT3_MATH_EXAM_BANK,
  mediaAssets: ALL_UNIT3_MATH_MEDIA_ASSETS,
};
