import type { Metadata } from 'next';
import { CATALOG_TERMS, getFlashcardsByStation } from '@/content';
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
import { ReviewClient } from '@/app/_components/ReviewClient';

const REVIEW_URL = canonicalUrl('/review');
const REVIEW_TITLE = 'المراجعة بالبطاقات';
const REVIEW_DESCRIPTION =
  'بطاقات المراجعة الذكية (Flashcards) لمصطلحات وتعريفات مقرر الكمبيوتر وتكنولوجيا المعلومات والبايثون والذكاء الاصطناعي للصف الثالث الإعدادي بدون إنترنت.';

export const metadata: Metadata = {
  title: REVIEW_TITLE,
  description: REVIEW_DESCRIPTION,
  alternates: {
    canonical: REVIEW_URL,
  },
  openGraph: {
    type: 'website',
    locale: SITE_LOCALE,
    siteName: SITE_NAME,
    url: REVIEW_URL,
    title: `${REVIEW_TITLE} | ${SITE_NAME}`,
    description: REVIEW_DESCRIPTION,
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
    title: `${REVIEW_TITLE} | ${SITE_NAME}`,
    description: REVIEW_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
};

export default function ReviewPage() {
  const flashcards = getFlashcardsByStation();
  const stations = CATALOG_TERMS.flatMap((term) =>
    term.units.flatMap((u) =>
      u.stations.map((s) => ({
        id: s.id,
        number: s.number,
        title: s.title,
        termId: term.id,
        packId: term.courseId || term.id,
      })),
    ),
  );

  return <ReviewClient flashcards={flashcards} stations={stations} />;
}
