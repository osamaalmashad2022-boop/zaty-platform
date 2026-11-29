import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getAllStations,
  getStationById,
  getStationQuizItems,
} from '@/content';
import { canonicalUrl, SITE_LOCALE, SITE_NAME } from '@/constants/seo';
import { resolveCourseIdForStation } from '@/lib/storage/progress';
import { StationQuizClient } from '@/app/_components/StationQuizClient';

export function generateStaticParams() {
  return getAllStations().map((station) => ({
    stationId: station.id,
  }));
}

export async function generateMetadata(
  {
    params,
  }: {
    params: Promise<{ stationId: string }>;
  },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { stationId } = await params;
  const decodedId = decodeURIComponent(stationId);
  const station = getStationById(decodedId);
  if (!station) {
    return {};
  }

  const title = `اختبار المحطة ${station.number}: ${station.title}`;
  const description = `اختبار تفاعلي شامل لمحطة ${station.title} (${station.quizBank.length} سؤالًا) مع تصحيح فوري وشرح لكل إجابة في منصة ذاتي.`;
  const quizUrl = canonicalUrl(`/station/${encodeURIComponent(station.id)}/quiz`);

  const parentMeta = await parent;
  const parentOgImages = parentMeta.openGraph?.images;
  const parentTwitterImages = parentMeta.twitter?.images ?? parentOgImages;
  const hasOgImages = Array.isArray(parentOgImages)
    ? parentOgImages.length > 0
    : Boolean(parentOgImages);
  const hasTwitterImages = Array.isArray(parentTwitterImages)
    ? parentTwitterImages.length > 0
    : Boolean(parentTwitterImages);
  const ogTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: {
      canonical: quizUrl,
    },
    openGraph: {
      type: 'website',
      title: ogTitle,
      description,
      url: quizUrl,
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

export default async function StationQuizPage({
  params,
}: {
  params: Promise<{ stationId: string }>;
}) {
  const { stationId } = await params;
  const decodedId = decodeURIComponent(stationId);
  const station = getStationById(decodedId);
  if (!station) {
    notFound();
  }

  const items = getStationQuizItems(station.id);

  return (
    <StationQuizClient
      stationId={station.id}
      stationTitle={`المحطة ${station.number}: ${station.title}`}
      items={items}
      courseId={resolveCourseIdForStation(station.id)}
    />
  );
}
