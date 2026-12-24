import type { CoursePack, UnitPack } from '@/types/curriculum';
import { UNIT1_MATH_EXAM_BANK } from './u1-examBank';
import { MATH_U1_LESSON_1 } from './u1-lesson1';
import { MATH_U1_LESSON_2 } from './u1-lesson2';
import { UNIT2_MATH_PACK } from './unit2';
import { UNIT3_MATH_PACK } from './unit3';
import { UNIT4_MATH_PACK } from './unit4';

const ALL_UNIT1_MATH_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(MATH_U1_LESSON_1.mediaAssets ?? []),
    ...(MATH_U1_LESSON_2.mediaAssets ?? []),
  ]),
);

export const UNIT1_MATH_PACK: UnitPack = {
  id: 'math-p3t1-u1',
  number: 1,
  title: 'الأعداد والعمليات عليها',
  description:
    'قوانين قُوى القُوى وقوة حاصل الضرب وخارج القسمة، وحل المعادلات الأسية وتطبيقاتها الهندسية والحياتية وفق كتاب الرياضيات الرسمي للصف الثالث الإعدادي ٢٠٢٦/٢٠٢٧م.',
  textbookPages: 'ص ١–١٢ (PDF ٦–١٧)',
  lessons: [MATH_U1_LESSON_1, MATH_U1_LESSON_2],
  examBank: UNIT1_MATH_EXAM_BANK,
  mediaAssets: ALL_UNIT1_MATH_MEDIA_ASSETS,
};

export const MATH_PREP3_TERM1_PACK: CoursePack = {
  id: 'prep3-term1-math',
  courseId: 'prep3-term1-math',
  title: 'الرياضيات — ٣ إعدادي (الترم الأول ٢٠٢٦/٢٠٢٧م)',
  grade: 'الصف الثالث الإعدادي',
  term: 'الفصل الدراسي الأول',
  units: [UNIT1_MATH_PACK, UNIT2_MATH_PACK, UNIT3_MATH_PACK, UNIT4_MATH_PACK],
  mediaAssets: Array.from(
    new Set([
      ...ALL_UNIT1_MATH_MEDIA_ASSETS,
      ...(UNIT2_MATH_PACK.mediaAssets ?? []),
      ...(UNIT3_MATH_PACK.mediaAssets ?? []),
      ...(UNIT4_MATH_PACK.mediaAssets ?? []),
    ]),
  ),
};
