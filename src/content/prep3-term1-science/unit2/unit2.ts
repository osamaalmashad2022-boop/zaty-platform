import type { UnitPack } from '@/types/curriculum';
import { UNIT2_EXAM_BANK } from './u2-examBank';
import { SCIENCE_U2_LESSON_1 } from './u2-lesson1';
import { SCIENCE_U2_LESSON_2 } from './u2-lesson2';
import { SCIENCE_U2_LESSON_3 } from './u2-lesson3';

const ALL_UNIT2_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(SCIENCE_U2_LESSON_1.mediaAssets ?? []),
    ...(SCIENCE_U2_LESSON_2.mediaAssets ?? []),
    ...(SCIENCE_U2_LESSON_3.mediaAssets ?? []),
  ]),
);

export const UNIT2_SCIENCE_PACK: UnitPack = {
  id: 'sci-p3t1-u2',
  number: 2,
  title: 'الكهربية والمغناطيسية',
  description:
    'استكشاف التيار الكهربي وشدة التيار وفرق الجهد والمقاومة، وقانون أوم وتوصيل المقاومات وحساب تكلفة الطاقة الكهربائية، والتأثير المغناطيسي للتيار والمغناطيس الكهربي والمحرك والمولد الكهربائي وفق كتاب العلوم ٢٠٢٧ للصف الثالث الإعدادي.',
  textbookPages: 'ص ٣٤–٦٣ (PDF 40–69)',
  lessons: [SCIENCE_U2_LESSON_1, SCIENCE_U2_LESSON_2, SCIENCE_U2_LESSON_3],
  examBank: UNIT2_EXAM_BANK,
  mediaAssets: ALL_UNIT2_MEDIA_ASSETS,
};
