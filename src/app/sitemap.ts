import type { MetadataRoute } from 'next';
import { canonicalUrl } from '@/constants/seo';
import { getActivePhase1CoursePack } from '@/content';

const CONTENT_LAST_MODIFIED = new Date('2026-12-06T00:00:00.000Z');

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

  const activePack = getActivePhase1CoursePack();
  const lessonRoutes: MetadataRoute.Sitemap = activePack.units.flatMap((unit) =>
    unit.lessons.map((lesson) => ({
      url: canonicalUrl(
        `/lesson/${encodeURIComponent(activePack.courseId)}/${encodeURIComponent(lesson.id)}`,
      ),
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    })),
  );

  return [...staticRoutes, ...lessonRoutes];
}
