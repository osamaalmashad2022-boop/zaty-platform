import type { Metadata } from 'next';
import { getActivePhase1CoursePack, getExamBankForCourse } from '@/content';
import {
  canonicalUrl,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_HANDLE,
  SITE_LOCALE,
  SITE_NAME,
} from '@/constants/seo';
import { ExamClient } from '@/app/_components/ExamClient';

const EXAM_URL = canonicalUrl('/exam');
const EXAM_TITLE = 'اختبار الوحدة الأولى';
const EXAM_DESCRIPTION =
  'اختبار موضوعي شامل لوحدة التفاعلات الكيميائية وآثارها البيئية (الصف الثالث الإعدادي ٢٠٢٧) يعمل ١٠٠٪ بدون إنترنت مع تصحيح فوري وروابط مراجعة مباشرة.';

export const metadata: Metadata = {
  title: EXAM_TITLE,
  description: EXAM_DESCRIPTION,
  alternates: {
    canonical: EXAM_URL,
  },
  openGraph: {
    type: 'website',
    locale: SITE_LOCALE,
    siteName: SITE_NAME,
    url: EXAM_URL,
    title: `${EXAM_TITLE} | ${SITE_NAME}`,
    description: EXAM_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: OG_IMAGE_ALT,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: SITE_HANDLE,
    creator: SITE_HANDLE,
    title: `${EXAM_TITLE} | ${SITE_NAME}`,
    description: EXAM_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
};

export default function ExamPage() {
  const coursePack = getActivePhase1CoursePack();
  const examBank = getExamBankForCourse(coursePack.courseId);

  return <ExamClient coursePack={coursePack} examBank={examBank} />;
}
