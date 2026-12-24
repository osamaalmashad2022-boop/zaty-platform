import type { CoursePack, UnitPack } from '@/types/curriculum';
import { UNIT1_SOCIAL_EXAM_BANK } from './u1-examBank';
import { SOCIAL_U1_LESSON_1 } from './u1-lesson1';
import { SOCIAL_U1_LESSON_2 } from './u1-lesson2';
import { SOCIAL_U1_LESSON_3 } from './u1-lesson3';
import { UNIT2_SOCIAL_PACK } from './unit2';
import { UNIT3_SOCIAL_PACK } from './unit3';
import { UNIT4_SOCIAL_PACK } from './unit4';

const ALL_UNIT1_SOCIAL_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(SOCIAL_U1_LESSON_1.mediaAssets ?? []),
    ...(SOCIAL_U1_LESSON_2.mediaAssets ?? []),
    ...(SOCIAL_U1_LESSON_3.mediaAssets ?? []),
  ]),
);

export const UNIT1_SOCIAL_PACK: UnitPack = {
  id: 'soc-p3t1-u1',
  number: 1,
  title: 'الملامح الطبيعية والحضارية لقارات العالم الجديد',
  description:
    'موقع ومساحة وتضاريس قارات العالم الجديد، وحضارتا المايا والإنكا وأوجه التشابه مع مصر القديمة، وحركة الكشوف الجغرافية ودور العلماء المسلمين وآثارها الإنسانية وفق كتاب الدراسات الاجتماعية (مصر وقارات العالم الجديد) للصف الثالث الإعدادي.',
  textbookPages: 'ص ٨–٣٥ (PDF ٩–٣٦)',
  lessons: [SOCIAL_U1_LESSON_1, SOCIAL_U1_LESSON_2, SOCIAL_U1_LESSON_3],
  examBank: UNIT1_SOCIAL_EXAM_BANK,
  mediaAssets: ALL_UNIT1_SOCIAL_MEDIA_ASSETS,
};

export const SOCIAL_PREP3_TERM1_PACK: CoursePack = {
  id: 'prep3-term1-social',
  courseId: 'prep3-term1-social',
  title: 'الدراسات الاجتماعية — مصر وقارات العالم الجديد (الترم الأول)',
  grade: 'الصف الثالث الإعدادي',
  term: 'الفصل الدراسي الأول',
  units: [UNIT1_SOCIAL_PACK, UNIT2_SOCIAL_PACK, UNIT3_SOCIAL_PACK, UNIT4_SOCIAL_PACK],
  mediaAssets: Array.from(
    new Set([
      ...ALL_UNIT1_SOCIAL_MEDIA_ASSETS,
      ...(UNIT2_SOCIAL_PACK.mediaAssets ?? []),
      ...(UNIT3_SOCIAL_PACK.mediaAssets ?? []),
      ...(UNIT4_SOCIAL_PACK.mediaAssets ?? []),
    ]),
  ),
};