import type { UnitPack } from '@/types/curriculum';
import { UNIT4_MATH_EXAM_BANK } from './u4-examBank';
import { MATH_U4_LESSON_1 } from './u4-lesson1';

export const UNIT4_MATH_PACK: UnitPack = {
  id: 'math-p3t1-u4',
  number: 4,
  title: 'الإحصاء',
  description:
    'مقاييس التشتت: المدى، الربيعات والمدى الربيعي، المخطط الصندوقي والساق والأوراق، والانحراف المعياري للمفردات والتوزيع التكراري البسيط وذي المجموعات مع التقييم النهائي وفق كتاب الوزارة ٢٠٢٦/٢٠٢٧م.',
  textbookPages: 'ص ٩٥–١٠٧ (PDF ١٠٠–١١٢)',
  lessons: [MATH_U4_LESSON_1],
  examBank: UNIT4_MATH_EXAM_BANK,
  mediaAssets: [...(MATH_U4_LESSON_1.mediaAssets ?? [])],
};
