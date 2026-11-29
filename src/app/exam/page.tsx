import type { Metadata } from 'next';
import { CATALOG_TERMS, getExamQuizPool } from '@/content';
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
const EXAM_TITLE = 'الامتحان الشامل';
const EXAM_DESCRIPTION =
  'امتحان تجريبي مختلط بمؤقت هادئ يغطي محطات مقرر الكمبيوتر وتكنولوجيا المعلومات للصف الثالث الإعدادي مع تقرير نقاط القوة والضعف بدون إنترنت.';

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
  const stations = CATALOG_TERMS.flatMap((term) =>
    term.units.flatMap((u) =>
      u.stations.map((s) => ({
        id: s.id,
        number: s.number,
        title: s.title,
        termId: term.id,
        packId: term.courseId || term.id,
        lessons: s.lessons.map((l) => ({ id: l.id, title: l.title })),
      })),
    ),
  );
  const quizPool = getExamQuizPool();

  return <ExamClient stations={stations} quizPool={quizPool} />;
}
