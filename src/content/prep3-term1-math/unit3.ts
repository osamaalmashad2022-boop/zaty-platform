import type { UnitPack } from '@/types/curriculum';
import { UNIT3_MATH_EXAM_BANK } from './u3-examBank';
import { MATH_U3_LESSON_1 } from './u3-lesson1';
import { MATH_U3_LESSON_2 } from './u3-lesson2';
import { MATH_U3_LESSON_3 } from './u3-lesson3';

const ALL_UNIT3A_MATH_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(MATH_U3_LESSON_1.mediaAssets ?? []),
    ...(MATH_U3_LESSON_2.mediaAssets ?? []),
    ...(MATH_U3_LESSON_3.mediaAssets ?? []),
  ]),
);

export const UNIT3_MATH_PACK: UnitPack = {
  id: 'math-p3t1-u3',
  number: 3,
  title: 'الهندسة (التشابه والتمدد)',
  description:
    'تشابه المضلعات، حالات تشابه المثلثات الثلاث (AA · SSS · SAS) والتشابه في المثلث القائم، والتمدد في المستوى الإحداثي وتطبيقاته وفق كتاب الرياضيات الرسمي للصف الثالث الإعدادي ٢٠٢٦/٢٠٢٧م.',
  textbookPages: 'ص ٤٧–٦٧ (PDF ٥٢–٧٢)',
  lessons: [MATH_U3_LESSON_1, MATH_U3_LESSON_2, MATH_U3_LESSON_3],
  examBank: UNIT3_MATH_EXAM_BANK,
  mediaAssets: ALL_UNIT3A_MATH_MEDIA_ASSETS,
};
