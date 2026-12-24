import type { UnitPack } from '@/types/curriculum';
import { UNIT3_SOCIAL_EXAM_BANK } from './u3-examBank';
import { SOCIAL_U3_LESSON_1 } from './u3-lesson1';
import { SOCIAL_U3_LESSON_2 } from './u3-lesson2';
import { SOCIAL_U3_LESSON_3 } from './u3-lesson3';

const ALL_UNIT3_SOCIAL_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(SOCIAL_U3_LESSON_1.mediaAssets ?? []),
    ...(SOCIAL_U3_LESSON_2.mediaAssets ?? []),
    ...(SOCIAL_U3_LESSON_3.mediaAssets ?? []),
  ]),
);

export const UNIT3_SOCIAL_PACK: UnitPack = {
  id: 'soc-p3t1-u3',
  number: 3,
  title: 'النُّظُم البيئية والتغير المناخي',
  description:
    'نُظُم الغابات والحشائش في قارات العالم الجديد، والنُّظُم الصحراوية والمائية العذبة والمالحة، والتغير المناخي وأسبابه وآثاره والجهود الدولية (اتفاقية ١٩٩٢م، التحالف الدولي للطاقة الشمسية، ومؤتمر COP27 بشرم الشيخ) ودور الفرد وفق كتاب الوزارة ص ٦٢–٨٩.',
  textbookPages: 'ص ٦٢–٨٩ (PDF ٦٣–٩٠)',
  lessons: [SOCIAL_U3_LESSON_1, SOCIAL_U3_LESSON_2, SOCIAL_U3_LESSON_3],
  examBank: UNIT3_SOCIAL_EXAM_BANK,
  mediaAssets: ALL_UNIT3_SOCIAL_MEDIA_ASSETS,
};