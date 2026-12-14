import type { UnitPack } from '@/types/curriculum';
import { UNIT4_EXAM_BANK } from './u4-examBank';
import { SCIENCE_U4_LESSON_1 } from './u4-lesson1';
import { SCIENCE_U4_LESSON_2 } from './u4-lesson2';

const ALL_UNIT4_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(SCIENCE_U4_LESSON_1.mediaAssets ?? []),
    ...(SCIENCE_U4_LESSON_2.mediaAssets ?? []),
  ]),
);

export const UNIT4_SCIENCE_PACK: UnitPack = {
  id: 'sci-p3t1-u4',
  number: 4,
  title: 'تأريخ كوكب الأرض',
  description:
    'استكشاف السجل الحفري وأنواع الحفريات الأربع ومصر عبر العصور والانعزال الجغرافي والتشريح المقارن، ثم مقياس الزمن الجيولوجي والشواهد الصخرية والعمر النسبي بالتعاقب الطبقي والعمر المطلق وبلورات الزركون وفق كتاب العلوم ٢٠٢٧.',
  textbookPages: 'ص ٨٤–١٠٢ (PDF ٩٠–١٠٨)',
  lessons: [SCIENCE_U4_LESSON_1, SCIENCE_U4_LESSON_2],
  examBank: UNIT4_EXAM_BANK,
  mediaAssets: ALL_UNIT4_MEDIA_ASSETS,
};
