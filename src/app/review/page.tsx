import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { getReviewCourseBundles } from '@/content/bundles';
import { ACTIVE_PHASE1_COURSE_ID } from '@/content/catalog';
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
  'بطاقات المراجعة التفاعلية لمفاهيم ومعادلات منهج العلوم ٢٠٢٧ الكامل (الوحدات الأربع) ومنهج الكمبيوتر وتكنولوجيا المعلومات (الوحدة الأولى: الذكاء الاصطناعي والبرمجة بلغة Python) للصف الثالث الإعدادي بدون إنترنت.';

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
  const courseBundles = getReviewCourseBundles();
  const defaultBundle =
    courseBundles.find((b) => b.coursePack.courseId === ACTIVE_PHASE1_COURSE_ID) ??
    courseBundles[0];

  return (
    <Suspense
      fallback={
        <div
          dir="rtl"
          className="min-h-dvh bg-[#F6FAF9] flex items-center justify-center p-6 text-sm font-semibold text-[#3B5A58]"
        >
          جارٍ تجهيز بطاقات المراجعة...
        </div>
      }
    >
      <ReviewClient
        coursePack={defaultBundle.coursePack}
        flashcards={defaultBundle.flashcards}
        courseBundles={courseBundles}
      />
    </Suspense>
  );
}
