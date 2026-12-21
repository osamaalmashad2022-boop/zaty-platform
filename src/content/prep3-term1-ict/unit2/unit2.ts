import type { UnitPack } from '@/types/curriculum';
import { UNIT2_ICT_EXAM_BANK } from './u2-examBank';
import { ICT_U2_LESSON_1 } from './u2-lesson1';
import { ICT_U2_LESSON_2 } from './u2-lesson2';
import { ICT_U2_LESSON_3 } from './u2-lesson3';
import { ICT_U2_LESSON_4 } from './u2-lesson4';

const ALL_UNIT2_ICT_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(ICT_U2_LESSON_1.mediaAssets ?? []),
    ...(ICT_U2_LESSON_2.mediaAssets ?? []),
    ...(ICT_U2_LESSON_3.mediaAssets ?? []),
    ...(ICT_U2_LESSON_4.mediaAssets ?? []),
  ]),
);

export const UNIT2_ICT_PACK: UnitPack = {
  id: 'ict-p3t1-u2',
  number: 2,
  title: 'الذكاء الاصطناعي والأمن السيبراني',
  description:
    'نماذج الذكاء الاصطناعي والانحدار الخطي بلغة Python، وحقوق الملكية الفكرية وحماية الخصوصية، والوعي السيبراني بالألعاب الإلكترونية الخطرة، وكشف التزييف العميق (Deepfake) وفق كتاب الكمبيوتر وتكنولوجيا المعلومات للصف الثالث الإعدادي.',
  textbookPages: 'ص ٦٤–٩٥ (PDF ٦٤–٩٥)',
  lessons: [
    ICT_U2_LESSON_1,
    ICT_U2_LESSON_2,
    ICT_U2_LESSON_3,
    ICT_U2_LESSON_4,
  ],
  examBank: UNIT2_ICT_EXAM_BANK,
  mediaAssets: ALL_UNIT2_ICT_MEDIA_ASSETS,
};
