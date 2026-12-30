import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getAllCoursePacks,
  getLessonPack,
} from '@/content';
import { getLessonShellCoursePack } from '@/content/bundles';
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
import { MindsmithLessonPlayer } from '@/app/_components/MindsmithLessonPlayer';

interface LessonPageProps {
  params: Promise<{ courseId: string; lessonId: string }>;
}

export function generateStaticParams() {
  return getAllCoursePacks().flatMap((pack) =>
    pack.units.flatMap((unit) =>
      unit.lessons.map((lesson) => ({
        courseId: pack.courseId,
        lessonId: lesson.id,
      })),
    ),
  );
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { courseId, lessonId } = await params;
  const lesson = getLessonPack(courseId, lessonId);
  if (!lesson) {
    return { title: 'الدرس غير موجود' };
  }

  const pagePath = `/lesson/${encodeURIComponent(courseId)}/${encodeURIComponent(lessonId)}`;
  const url = canonicalUrl(pagePath);

  return {
    title: lesson.title,
    description: lesson.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: SITE_LOCALE,
      siteName: SITE_NAME,
      url,
      title: `${lesson.title} | ${SITE_NAME}`,
      description: lesson.summary,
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
      title: `${lesson.title} | ${SITE_NAME}`,
      description: lesson.summary,
      images: [OG_IMAGE_PATH],
    },
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { courseId, lessonId } = await params;
  const coursePack = getLessonShellCoursePack(courseId);
  const lesson = getLessonPack(courseId, lessonId);

  if (!coursePack || !lesson) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <div
          dir="rtl"
          className="min-h-dvh bg-[#F6FAF9] flex items-center justify-center p-6 text-sm font-semibold text-[#3B5A58]"
        >
          جارٍ تجهيز الدرس...
        </div>
      }
    >
      <MindsmithLessonPlayer coursePack={coursePack} lesson={lesson} />
    </Suspense>
  );
}
