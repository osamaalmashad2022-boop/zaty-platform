import type { UnitPack } from '@/types/curriculum';
import { UNIT3_EXAM_BANK } from './u3-examBank';
import { SCIENCE_U3_LESSON_1 } from './u3-lesson1';
import { SCIENCE_U3_LESSON_2 } from './u3-lesson2';

const ALL_UNIT3_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(SCIENCE_U3_LESSON_1.mediaAssets ?? []),
    ...(SCIENCE_U3_LESSON_2.mediaAssets ?? []),
  ]),
);

export const UNIT3_SCIENCE_PACK: UnitPack = {
  id: 'sci-p3t1-u3',
  number: 3,
  title: 'تنوع الصفات في الكائنات الحية',
  description:
    'استكشاف الأساس الجزيئي للوراثة وقانوني مندل ومربع بانيت والأمراض الوراثية والمسح الجيني، ثم الجماعة الحيوية ومنحنى النمو والسعة التحملية والانتخاب الطبيعي والصناعي وفق كتاب العلوم ٢٠٢٧ للصف الثالث الإعدادي.',
  textbookPages: 'ص ٦٤–٨٣ (PDF ٧٠–٨٩)',
  lessons: [SCIENCE_U3_LESSON_1, SCIENCE_U3_LESSON_2],
  examBank: UNIT3_EXAM_BANK,
  mediaAssets: ALL_UNIT3_MEDIA_ASSETS,
};
