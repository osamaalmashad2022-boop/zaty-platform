import type { CoursePack, UnitPack } from '@/types/curriculum';
import { UNIT1_ICT_EXAM_BANK } from './examBank';
import { ICT_LESSON_1 } from './lesson1';
import { ICT_LESSON_2 } from './lesson2';
import { ICT_LESSON_3 } from './lesson3';
import { ICT_LESSON_4 } from './lesson4';
import { ICT_LESSON_5 } from './lesson5';
import { UNIT2_ICT_PACK } from './unit2/unit2';

const ALL_UNIT1_ICT_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(ICT_LESSON_1.mediaAssets ?? []),
    ...(ICT_LESSON_2.mediaAssets ?? []),
    ...(ICT_LESSON_3.mediaAssets ?? []),
    ...(ICT_LESSON_4.mediaAssets ?? []),
    ...(ICT_LESSON_5.mediaAssets ?? []),
  ]),
);

export const UNIT1_ICT_PACK: UnitPack = {
  id: 'ict-p3t1-u1',
  number: 1,
  title: 'الذكاء الاصطناعي ولغات البرمجة',
  description:
    'التفكير الحاسوبي وحل المشكلات، وخوارزميات الذكاء الاصطناعي، والسلاسل النصية والقوائم والدوال ومعالجة أخطاء الإدخال بلغة Python وفق كتاب الكمبيوتر وتكنولوجيا المعلومات للصف الثالث الإعدادي.',
  textbookPages: 'ص ٤–٦٣ (PDF ٤–٦٣)',
  lessons: [
    ICT_LESSON_1,
    ICT_LESSON_2,
    ICT_LESSON_3,
    ICT_LESSON_4,
    ICT_LESSON_5,
  ],
  examBank: UNIT1_ICT_EXAM_BANK,
  mediaAssets: ALL_UNIT1_ICT_MEDIA_ASSETS,
};

export const ICT_PREP3_TERM1_PACK: CoursePack = {
  id: 'prep3-term1-ict',
  courseId: 'prep3-term1-ict',
  title: 'الكمبيوتر وتكنولوجيا المعلومات — ٣ إعدادي (الترم الأول)',
  grade: 'الصف الثالث الإعدادي',
  term: 'الفصل الدراسي الأول',
  units: [UNIT1_ICT_PACK, UNIT2_ICT_PACK],
  mediaAssets: [...ALL_UNIT1_ICT_MEDIA_ASSETS, ...(UNIT2_ICT_PACK.mediaAssets ?? [])],
};
