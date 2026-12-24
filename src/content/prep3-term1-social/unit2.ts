import type { UnitPack } from '@/types/curriculum';
import { UNIT2_SOCIAL_EXAM_BANK } from './u2-examBank';
import { SOCIAL_U2_LESSON_1 } from './u2-lesson1';
import { SOCIAL_U2_LESSON_2 } from './u2-lesson2';
import { SOCIAL_U2_LESSON_3 } from './u2-lesson3';

const ALL_UNIT2_SOCIAL_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(SOCIAL_U2_LESSON_1.mediaAssets ?? []),
    ...(SOCIAL_U2_LESSON_2.mediaAssets ?? []),
    ...(SOCIAL_U2_LESSON_3.mediaAssets ?? []),
  ]),
);

export const UNIT2_SOCIAL_PACK: UnitPack = {
  id: 'soc-p3t1-u2',
  number: 2,
  title: 'مصر في عصر «محمد علي» وخلفائه',
  description:
    'أحوال مصر بعد خروج الحملة الفرنسية، وتولية محمد علي وتثبيت حكمه، وبناء الدولة المصرية الحديثة وحروبه ومعاهدة لندن ١٨٤٠م، ثم خلفاؤه (عباس الأول، محمد سعيد باشا، والخديو إسماعيل) وأزمة الديون والتدخل الأجنبي والحركة الوطنية وفق كتاب الوزارة ص ٣٦–٦١.',
  textbookPages: 'ص ٣٦–٦١ (PDF ٣٧–٦٢)',
  lessons: [SOCIAL_U2_LESSON_1, SOCIAL_U2_LESSON_2, SOCIAL_U2_LESSON_3],
  examBank: UNIT2_SOCIAL_EXAM_BANK,
  mediaAssets: ALL_UNIT2_SOCIAL_MEDIA_ASSETS,
};