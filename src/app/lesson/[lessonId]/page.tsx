import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllLessons, getLessonById, getStationById } from '@/content';
import { LessonPlayerClient } from '@/app/_components/LessonPlayerClient';
import { SITE_NAME, SITE_URL } from '@/constants/seo';

export function generateStaticParams() {
  return getAllLessons().map((lesson) => ({
    lessonId: lesson.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}): Promise<Metadata> {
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

  return {
    title,
    description,
    alternates: {
      canonical: lessonUrl,
    },
    openGraph: {
      type: 'article',
      title: `${lesson.title} | ${SITE_NAME}`,
      description,
      url: lessonUrl,
      siteName: SITE_NAME,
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
    />
  );
}
