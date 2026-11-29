import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllStations, getStationById, getUnitById } from '@/content';
import { canonicalUrl, SITE_LOCALE, SITE_NAME } from '@/constants/seo';
import { resolveMediaUrl } from '@/lib/storage/media';
import { resolveCourseIdForStation } from '@/lib/storage/progress';
import type { StationPack } from '@/types/curriculum';
import {
  StationClient,
  type StationSummary,
} from '@/app/_components/StationClient';

function collectStationMediaUrls(station: StationPack): string[] {
  const urls = new Set<string>();
  for (const asset of station.mediaAssets ?? []) {
    const resolved = resolveMediaUrl(asset);
    if (resolved) urls.add(resolved);
  }
  for (const lesson of station.lessons) {
    for (const card of lesson.cards) {
      for (const block of card.blocks) {
        if (block.type === 'mediaPlayer') {
          if (block.data.src) urls.add(resolveMediaUrl(block.data.src));
          if (block.data.vttSrc) urls.add(resolveMediaUrl(block.data.vttSrc));
          if (block.data.poster) urls.add(resolveMediaUrl(block.data.poster));
        } else if (block.type === 'imageBlock' && block.data.src) {
          urls.add(resolveMediaUrl(block.data.src));
        } else if (block.type === 'heroHook' && block.data.image) {
          urls.add(resolveMediaUrl(block.data.image));
        } else if (block.type === 'processStepper') {
          for (const step of block.data.steps) {
            if (
              step.visual &&
              (step.visual.startsWith('/') ||
                step.visual.startsWith('http') ||
                /\.(png|jpe?g|webp|svg)$/i.test(step.visual))
            ) {
              urls.add(resolveMediaUrl(step.visual));
            }
          }
        }
      }
    }
    for (const extra of lesson.additionalSources) {
      if (extra.type === 'audio' && extra.src) {
        urls.add(resolveMediaUrl(extra.src));
      }
    }
  }
  return Array.from(urls).filter(Boolean);
}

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

  const unit = getUnitById(station.unitId);
  const title = `المحطة ${station.number}: ${station.title}${unit ? ` | ${unit.title}` : ''}`;
  const description =
    station.description ||
    `المحطة ${station.number}: ${station.title} — دروس بايثون وتدريبات تفاعلية في منصة ذاتي.`;
  const stationUrl = canonicalUrl(`/station/${encodeURIComponent(station.id)}`);

  const parentMeta = await parent;
  const parentOgImages = parentMeta.openGraph?.images;
  const parentTwitterImages = parentMeta.twitter?.images ?? parentOgImages;
  const hasOgImages = Array.isArray(parentOgImages)
    ? parentOgImages.length > 0
    : Boolean(parentOgImages);
  const hasTwitterImages = Array.isArray(parentTwitterImages)
    ? parentTwitterImages.length > 0
    : Boolean(parentTwitterImages);
  const ogTitle = `المحطة ${station.number}: ${station.title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: {
      canonical: stationUrl,
    },
    openGraph: {
      type: 'website',
      title: ogTitle,
      description,
      url: stationUrl,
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

export default async function StationPage({
  params,
}: {
  params: Promise<{ stationId: string }>;
}) {
  const { stationId } = await params;
  const station = getStationById(decodeURIComponent(stationId));
  if (!station) {
    notFound();
  }

  const unit = getUnitById(station.unitId);
  const mediaUrls = collectStationMediaUrls(station);
  const stationSummary: StationSummary = {
    id: station.id,
    unitId: station.unitId,
    number: station.number,
    title: station.title,
    description: station.description,
    textbookPages: station.textbookPages,
    access: station.access,
    status: station.status,
    objectives: station.objectives,
    mediaAssets: station.mediaAssets,
    lessons: station.lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      subtitle: lesson.subtitle,
      durationMin: lesson.durationMin,
      status: lesson.status,
    })),
  };

  return (
    <StationClient
      station={stationSummary}
      unitTitle={unit?.title}
      courseId={resolveCourseIdForStation(station.id)}
      quizCount={station.quizBank.length}
      mediaUrls={mediaUrls}
    />
  );
}
