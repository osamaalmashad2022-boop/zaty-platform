import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllLessons, getLessonById, getStationById } from '@/content';
import { LessonPlayerClient } from '@/app/_components/LessonPlayerClient';
import { SITE_LOCALE, SITE_NAME, SITE_URL } from '@/constants/seo';
import { resolveCourseIdForLesson } from '@/lib/storage/progress';

export function generateStaticParams() {
  return getAllLessons().map((lesson) => ({
    lessonId: lesson.id,
  }));
}

export async function generateMetadata(
  {
    params,
  }: {
    params: Promise<{ lessonId: string }>;
  },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { lessonId } = await params;
  const decodedId = decodeURIComponent(lessonId);
  const lesson = getLessonById(decodedId);
  if (!lesson) {
    return {};
  }

  const station = getStationById(lesson.stationId);
  const title = `${lesson.title} | ${station ? station.title : 'درس'}`;
  const description =
    lesson.summary ||
    lesson.subtitle ||
    `درس ${lesson.title} في منصة ذاتي للتعلّم الذاتي التفاعلي`;
  const lessonUrl = `${SITE_URL}/lesson/${encodeURIComponent(lesson.id)}`;

  const parentMeta = await parent;
  const parentOgImages = parentMeta.openGraph?.images;
  const parentTwitterImages = parentMeta.twitter?.images ?? parentOgImages;
  const hasOgImages = Array.isArray(parentOgImages)
    ? parentOgImages.length > 0
    : Boolean(parentOgImages);
  const hasTwitterImages = Array.isArray(parentTwitterImages)
    ? parentTwitterImages.length > 0
    : Boolean(parentTwitterImages);
  const ogTitle = `${lesson.title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: {
      canonical: lessonUrl,
    },
    openGraph: {
      type: 'article',
      title: ogTitle,
      description,
      url: lessonUrl,
      siteName: SITE_NAME,
      locale: parentMeta.openGraph?.locale ?? SITE_LOCALE,
      ...(hasOgImages ? { images: parentOgImages } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      ...(hasTwitterImages ? { images: parentTwitterImages } : {}),
    },
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = getLessonById(decodeURIComponent(lessonId));
  if (!lesson) {
    notFound();
  }

  const station = getStationById(lesson.stationId);

  return (
    <LessonPlayerClient
      lesson={lesson}
      stationTitle={station ? `المحطة ${station.number}: ${station.title}` : 'العودة للمحطة'}
      courseId={resolveCourseIdForLesson(lesson.id)}
    />
  );
}
