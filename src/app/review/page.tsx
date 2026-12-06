import type { Metadata } from 'next';
import { getActivePhase1CoursePack, getFlashcardsForCourse } from '@/content';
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
  'بطاقات المراجعة التفاعلية لمفاهيم ومعادلات الوحدة الأولى في العلوم للصف الثالث الإعدادي ٢٠٢٧ (التفاعلات الكيميائية وآثارها البيئية) بدون إنترنت.';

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
  const coursePack = getActivePhase1CoursePack();
  const flashcards = getFlashcardsForCourse(coursePack.courseId);

  return <ReviewClient coursePack={coursePack} flashcards={flashcards} />;
}
