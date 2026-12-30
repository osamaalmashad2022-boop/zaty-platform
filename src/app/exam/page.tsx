import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { getExamCourseBundles } from '@/content/bundles';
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
import { ExamClient } from '@/app/_components/ExamClient';

const EXAM_URL = canonicalUrl('/exam');
const EXAM_TITLE = 'الاختبار الشامل للوحدات';
const EXAM_DESCRIPTION =
  'اختبارات موضوعية شاملة لمنهج العلوم ٢٠٢٧ الكامل (الوحدات الأربع) ومنهج الكمبيوتر وتكنولوجيا المعلومات (الوحدة الأولى: الذكاء الاصطناعي والبرمجة بلغة Python) للصف الثالث الإعدادي تعمل ١٠٠٪ بدون إنترنت مع تصحيح فوري وروابط مراجعة مباشرة.';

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
  const courseBundles = getExamCourseBundles();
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
          جارٍ تجهيز الاختبار...
        </div>
      }
    >
      <ExamClient
        coursePack={defaultBundle.coursePack}
        examBank={defaultBundle.examBank}
        courseBundles={courseBundles}
      />
    </Suspense>
  );
}
