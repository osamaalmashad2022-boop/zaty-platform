import '@testing-library/jest-dom/vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import * as Sentry from '@sentry/nextjs';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ErrorBoundary from '@/app/error';
import GlobalError from '@/app/global-error';
import { generateMetadata as generateLessonMetadata } from '@/app/lesson/[lessonId]/page';
import manifest from '@/app/manifest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { OG_IMAGE_ALT, OG_IMAGE_PATH, SITE_URL } from '@/constants/seo';
import { getAllLessons, getAllStations } from '@/content';

vi.mock('@sentry/nextjs', () => ({
  captureException: vi.fn(),
}));

vi.mock('next/font/google', () => ({
  IBM_Plex_Sans_Arabic: () => ({ variable: '--font-ibm-plex-sans-arabic' }),
  JetBrains_Mono: () => ({ variable: '--font-jetbrains-mono' }),
}));

vi.mock('next/script', () => ({
  default: (props: Record<string, unknown>) => <script {...props} />,
}));

vi.mock('@/components/providers/PostHogProvider', () => ({
  PostHogProvider: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="posthog-provider">{children}</div>
  ),
}));

vi.mock('@/components/layout/AppShell', () => ({
  AppShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

describe('Tier 1 — FG4: SEO, OG, PWA Manifest, Robots/Sitemap & Error Pages', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('T1.4.1: broken public/og-image.png is absent and src/app/opengraph-image.png + alt match seo constants', () => {
    expect(fs.existsSync(path.resolve(process.cwd(), 'public/og-image.png'))).toBe(false);
    const ogPng = path.resolve(process.cwd(), 'src/app/opengraph-image.png');
    const ogAlt = path.resolve(process.cwd(), 'src/app/opengraph-image.alt.txt');
    expect(fs.existsSync(ogPng)).toBe(true);
    expect(fs.statSync(ogPng).size).toBeGreaterThan(100_000);
    expect(fs.readFileSync(ogAlt, 'utf8').trim()).toBe(OG_IMAGE_ALT);
    expect(OG_IMAGE_PATH).toBe('/opengraph-image.png');
  });

  it('T1.4.2: lesson/[lessonId] generateMetadata inherits /opengraph-image.png for both Term 1 (1.1) and Term 2 (11.1)', async () => {
    const { metadata: rootMeta } = await import('@/app/layout');
    const parentResolving = Promise.resolve(rootMeta) as unknown as Parameters<
      typeof generateLessonMetadata
    >[1];

    for (const lessonId of ['1.1', '11.1']) {
      const meta = await generateLessonMetadata(
        { params: Promise.resolve({ lessonId }) },
        parentResolving,
      );
      expect(meta.openGraph?.images).toEqual([
        expect.objectContaining({ url: '/opengraph-image.png' }),
      ]);
      expect(meta.twitter?.images).toEqual(['/opengraph-image.png']);
      expect(meta.alternates?.canonical).toBe(`${SITE_URL}/lesson/${encodeURIComponent(lessonId)}`);
    }
  });

  it('T1.4.3: robots() and sitemap() emit valid public directives and all 81 static, station/quiz, and lesson URLs', () => {
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
    expect(rules[0]).toMatchObject({
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    });
    expect(rules[0]?.disallow).not.toContain('/_next/');
    expect(rules[0]?.disallow).not.toContain('/_next/static/');
    expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);

    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(entries).toHaveLength(4 + getAllStations().length * 2 + getAllLessons().length);
    expect(urls).toContain(SITE_URL);
    expect(urls).toContain(`${SITE_URL}/review`);
    expect(urls).toContain(`${SITE_URL}/exam`);
    expect(urls).toContain(`${SITE_URL}/progress`);
    expect(urls).toContain(`${SITE_URL}/station/station-10`);
    expect(urls).toContain(`${SITE_URL}/station/station-10/quiz`);
    expect(urls).toContain(`${SITE_URL}/lesson/11.1`);
  });

  it('T1.4.4: manifest() uses Arabic RTL and registers crisp 192x192, 512x512 (any + maskable), and 717x717 icons present on disk', () => {
    const m = manifest();
    expect(m.dir).toBe('rtl');
    expect(m.lang).toBe('ar');
    expect(m.icons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          src: '/brand/zaty-icon-192.png',
          sizes: '192x192',
          type: 'image/png',
        }),
        expect.objectContaining({
          src: '/brand/zaty-icon-512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any',
        }),
        expect.objectContaining({
          src: '/brand/zaty-icon-512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        }),
        expect.objectContaining({
          src: '/media/robot-puzzle.png',
          sizes: '717x717',
          type: 'image/png',
        }),
      ]),
    );
    expect(
      fs.existsSync(path.resolve(process.cwd(), 'public/brand/zaty-icon-192.png')),
    ).toBe(true);
    expect(
      fs.existsSync(path.resolve(process.cwd(), 'public/brand/zaty-icon-512.png')),
    ).toBe(true);
  });

  it('T1.4.6: station/[stationId], station/[stationId]/quiz, exam, review, and progress export distinct metadata and canonical URLs', async () => {
    const { metadata: rootMeta } = await import('@/app/layout');
    const [
      { generateMetadata: genStationMeta },
      { generateMetadata: genQuizMeta },
      examMod,
      reviewMod,
      progressMod,
    ] = await Promise.all([
      import('@/app/station/[stationId]/page'),
      import('@/app/station/[stationId]/quiz/page'),
      import('@/app/exam/page'),
      import('@/app/review/page'),
      import('@/app/progress/page'),
    ]);

    const parentResolving = Promise.resolve(rootMeta) as unknown as Parameters<
      typeof genStationMeta
    >[1];

    const stationMeta = await genStationMeta(
      { params: Promise.resolve({ stationId: 'station-10' }) },
      parentResolving,
    );
    expect(stationMeta.title).toBeTruthy();
    expect(stationMeta.alternates?.canonical).toBe(`${SITE_URL}/station/station-10`);
    expect(stationMeta.openGraph?.url).toBe(`${SITE_URL}/station/station-10`);
    expect(stationMeta.openGraph?.images).toEqual([
      expect.objectContaining({ url: '/opengraph-image.png' }),
    ]);

    const quizMeta = await genQuizMeta(
      { params: Promise.resolve({ stationId: 'station-10' }) },
      parentResolving,
    );
    expect(quizMeta.title).toBeTruthy();
    expect(quizMeta.alternates?.canonical).toBe(`${SITE_URL}/station/station-10/quiz`);
    expect(quizMeta.openGraph?.url).toBe(`${SITE_URL}/station/station-10/quiz`);
    expect(quizMeta.openGraph?.images).toEqual([
      expect.objectContaining({ url: '/opengraph-image.png' }),
    ]);

    for (const [routePath, meta] of [
      ['/exam', examMod.metadata],
      ['/review', reviewMod.metadata],
      ['/progress', progressMod.metadata],
    ] as const) {
      expect(meta.title).toBeTruthy();
      expect(meta.description).toBeTruthy();
      expect(meta.alternates?.canonical).toBe(`${SITE_URL}${routePath}`);
      expect(meta.openGraph?.url).toBe(`${SITE_URL}${routePath}`);
      expect(meta.openGraph?.images).toEqual([
        expect.objectContaining({ url: '/opengraph-image.png' }),
      ]);
      expect(meta.twitter?.images).toEqual(['/opengraph-image.png']);
    }
  });

  it('T1.4.5: error.tsx and global-error.tsx render Arabic RTL alert UI with retry callbacks while R1 analytics stay intact in layout.tsx', () => {
    const retrySpy = vi.fn();
    const { unmount } = render(<ErrorBoundary error={new Error('E2E err')} retry={retrySpy} />);
    expect(screen.getByRole('alert')).toHaveAttribute('dir', 'rtl');
    fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
    expect(retrySpy).toHaveBeenCalledTimes(1);
    expect(Sentry.captureException).toHaveBeenCalledTimes(1);
    unmount();

    const resetSpy = vi.fn();
    render(<GlobalError error={new Error('Global E2E err')} reset={resetSpy} />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
    expect(resetSpy).toHaveBeenCalledTimes(1);

    const layoutSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/app/layout.tsx'), 'utf8');
    expect(layoutSrc).toContain('id="newrelic-browser-agent"');
    expect(layoutSrc).toContain('src="/newrelic.js"');
    expect(layoutSrc).toContain('<PostHogProvider>');
  });
});
