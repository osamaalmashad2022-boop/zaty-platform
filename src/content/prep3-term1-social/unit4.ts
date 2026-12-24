import type { UnitPack } from '@/types/curriculum';
import { UNIT4_SOCIAL_EXAM_BANK } from './u4-examBank';
import { SOCIAL_U4_LESSON_1 } from './u4-lesson1';
import { SOCIAL_U4_LESSON_2 } from './u4-lesson2';

const ALL_UNIT4_SOCIAL_MEDIA_ASSETS: string[] = Array.from(
  new Set([
    ...(SOCIAL_U4_LESSON_1.mediaAssets ?? []),
    ...(SOCIAL_U4_LESSON_2.mediaAssets ?? []),
  ]),
);

export const UNIT4_SOCIAL_PACK: UnitPack = {
  id: 'soc-p3t1-u4',
  number: 4,
  title: 'الحركة الوطنية في مواجهة الاحتلال البريطاني',
  description:
    'مصر في عهد الخديو توفيق، والثورة العرابية والاحتلال البريطاني لمصر عام ١٨٨٢م وسياساته، ثم كفاح مصطفى كامل ومحمد فريد لبناء الوعي الوطني وحادثة دنشواي، مع المراجعة العامة الشاملة على الفصل الدراسي الأول (ص ٩٠–١١١).',
  textbookPages: 'ص ٩٠–١١١ (PDF ٩١–١١٢)',
  lessons: [SOCIAL_U4_LESSON_1, SOCIAL_U4_LESSON_2],
  examBank: UNIT4_SOCIAL_EXAM_BANK,
  mediaAssets: ALL_UNIT4_SOCIAL_MEDIA_ASSETS,
};