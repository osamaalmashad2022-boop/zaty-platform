import type { CoursePack, UnitPack } from '@/types/curriculum';
import { UNIT1_EXAM_BANK } from './examBank';
import { SCIENCE_LESSON_1 } from './lesson1';
import { SCIENCE_LESSON_2 } from './lesson2';
import { SCIENCE_LESSON_3 } from './lesson3';
import { UNIT2_SCIENCE_PACK } from './unit2/unit2';
import { UNIT3_SCIENCE_PACK } from './unit3/unit3';
import { UNIT4_SCIENCE_PACK } from './unit4/unit4';

const ALL_UNIT1_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(SCIENCE_LESSON_1.mediaAssets ?? []),
    ...(SCIENCE_LESSON_2.mediaAssets ?? []),
    ...(SCIENCE_LESSON_3.mediaAssets ?? []),
  ]),
);

export const UNIT1_SCIENCE_PACK: UnitPack = {
  id: 'sci-p3t1-u1',
  number: 1,
  title: 'التفاعلات الكيميائية وآثارها البيئية',
  description:
    'استكشاف أنواع التفاعلات الكيميائية ومتسلسلة النشاط الكيميائي وتفاعلات الاحتراق وطرق الحد من التلوث ومخاطر التدخين وفق كتاب العلوم ٢٠٢٧ للصف الثالث الإعدادي.',
  textbookPages: 'ص ١–٣٣ (PDF ٧–٣٩)',
  lessons: [SCIENCE_LESSON_1, SCIENCE_LESSON_2, SCIENCE_LESSON_3],
  examBank: UNIT1_EXAM_BANK,
  mediaAssets: ALL_UNIT1_MEDIA_ASSETS,
};

export const SCIENCE_PREP3_TERM1_PACK: CoursePack = {
  id: 'prep3-term1-science',
  courseId: 'prep3-term1-science',
  title: 'العلوم — الصف الثالث الإعدادي (الترم الأول ٢٠٢٧)',
  grade: 'الصف الثالث الإعدادي',
  term: 'الفصل الدراسي الأول',
  units: [
    UNIT1_SCIENCE_PACK,
    UNIT2_SCIENCE_PACK,
    UNIT3_SCIENCE_PACK,
    UNIT4_SCIENCE_PACK,
  ],
  mediaAssets: Array.from(
    new Set([
      ...ALL_UNIT1_MEDIA_ASSETS,
      ...(UNIT2_SCIENCE_PACK.mediaAssets ?? []),
      ...(UNIT3_SCIENCE_PACK.mediaAssets ?? []),
      ...(UNIT4_SCIENCE_PACK.mediaAssets ?? []),
    ]),
  ),
};
