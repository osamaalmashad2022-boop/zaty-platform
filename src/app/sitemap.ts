import type { MetadataRoute } from 'next';
import { canonicalUrl } from '@/constants/seo';
import { getAllLessons, getAllStations } from '@/content';

const CONTENT_LAST_MODIFIED = new Date('2026-11-25T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: canonicalUrl('/'),
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: canonicalUrl('/review'),
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: canonicalUrl('/exam'),
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: canonicalUrl('/progress'),
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
  ];

  const stations = getAllStations();
  const stationRoutes: MetadataRoute.Sitemap = stations.flatMap((station) => [
    {
      url: canonicalUrl(`/station/${encodeURIComponent(station.id)}`),
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: canonicalUrl(`/station/${encodeURIComponent(station.id)}/quiz`),
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ]);

  const lessonRoutes: MetadataRoute.Sitemap = getAllLessons().map((lesson) => ({
    url: canonicalUrl(`/lesson/${encodeURIComponent(lesson.id)}`),
    lastModified: CONTENT_LAST_MODIFIED,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...stationRoutes, ...lessonRoutes];
}
