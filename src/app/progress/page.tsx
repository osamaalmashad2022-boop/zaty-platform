import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { getShellCourseBundles } from '@/content/bundles';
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
import { ProgressClient } from '@/app/_components/ProgressClient';

const PROGRESS_URL = canonicalUrl('/progress');
const PROGRESS_TITLE = 'حفظ التقدم والأوفلاين';
const PROGRESS_DESCRIPTION =
  'سجل إنجاز المتعلم في منهج العلوم ٢٠٢٧ (الوحدات الأربع) ومنهج الكمبيوتر وتكنولوجيا المعلومات (الوحدة الأولى: البرمجة بلغة Python) وتصدير واستيراد النسخ الاحتياطية (SL1:) وتنزيل الوسائط للمذاكرة بدون إنترنت.';

export const metadata: Metadata = {
  title: PROGRESS_TITLE,
  description: PROGRESS_DESCRIPTION,
  alternates: {
    canonical: PROGRESS_URL,
  },
  openGraph: {
    type: 'website',
    locale: SITE_LOCALE,
    siteName: SITE_NAME,
    url: PROGRESS_URL,
    title: `${PROGRESS_TITLE} | ${SITE_NAME}`,
    description: PROGRESS_DESCRIPTION,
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
    title: `${PROGRESS_TITLE} | ${SITE_NAME}`,
    description: PROGRESS_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
};

export default function ProgressPage() {
  const courseBundles = getShellCourseBundles();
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
          جارٍ تحميل سجل التقدّم...
        </div>
      }
    >
      <ProgressClient
        coursePack={defaultBundle.coursePack}
        courseBundles={courseBundles}
      />
    </Suspense>
  );
}
