import type { Metadata } from 'next';
import { getActivePhase1CoursePack } from '@/content';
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
  'سجل إنجاز المتعلم في وحدتي العلوم (التفاعلات الكيميائية، والكهربية والمغناطيسية) وتصدير واستيراد النسخ الاحتياطية (SL1:) وتنزيل الوسائط للمذاكرة بدون إنترنت.';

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
  const coursePack = getActivePhase1CoursePack();
  return <ProgressClient coursePack={coursePack} />;
}
