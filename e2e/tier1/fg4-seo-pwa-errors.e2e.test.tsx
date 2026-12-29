import '@testing-library/jest-dom/vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import * as Sentry from '@sentry/nextjs';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ErrorBoundary from '@/app/error';
import GlobalError from '@/app/global-error';
import NotFound from '@/app/not-found';
import { generateMetadata as generateLessonMetadata } from '@/app/lesson/[courseId]/[lessonId]/page';
import manifest from '@/app/manifest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { OG_IMAGE_ALT, OG_IMAGE_PATH, SITE_URL } from '@/constants/seo';
import { getAllCoursePacks, getAllLessons } from '@/content';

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

vi.mock('@/components/layout/ClientShellProvider', () => ({
  ClientShellProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

describe('Tier 1 — FG4: Phase 1 SEO, OG, PWA Manifest, Robots/Sitemap & Error Pages', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('T1.4.1: broken public/og-image.png is absent and src/app/opengraph-image.png + alt exist', () => {
    expect(fs.existsSync(path.resolve(process.cwd(), 'public/og-image.png'))).toBe(false);
    const ogPng = path.resolve(process.cwd(), 'src/app/opengraph-image.png');
    const ogAlt = path.resolve(process.cwd(), 'src/app/opengraph-image.alt.txt');
    expect(fs.existsSync(ogPng)).toBe(true);
    expect(fs.statSync(ogPng).size).toBeGreaterThan(100_000);
    expect(fs.readFileSync(ogAlt, 'utf8').trim()).toContain('ذاتي');
    expect(OG_IMAGE_ALT).toContain('ذاتي');
    expect(OG_IMAGE_PATH).toBe('/opengraph-image.png');
  });

  it('T1.4.2: lesson/[courseId]/[lessonId] generateMetadata exports /opengraph-image.png & canonical URL across Science, ICT, Arabic, and English lessons', async () => {
    const sampleLessons = [
      { courseId: 'prep3-term1-science', lessonId: 'sci-p3t1-u1-l1' },
      { courseId: 'prep3-term1-science', lessonId: 'sci-p3t1-u1-l2' },
      { courseId: 'prep3-term1-science', lessonId: 'sci-p3t1-u1-l3' },
      { courseId: 'prep3-term1-ict', lessonId: 'ict-p3t1-u1-l1' },
      { courseId: 'prep3-term1-ict', lessonId: 'ict-p3t1-u1-l5' },
      { courseId: 'prep3-term1-arabic', lessonId: 'ar-p3t1-u1-l1' },
      { courseId: 'prep3-term1-arabic', lessonId: 'ar-p3t1-u3-l4' },
      { courseId: 'prep3-term1-english', lessonId: 'en-p3t1-start-l1' },
      { courseId: 'prep3-term1-english', lessonId: 'en-p3t1-u6-l6' },
      { courseId: 'prep3-term1-english', lessonId: 'en-p3t1-rev2-l1' },
    ];
    for (const { courseId, lessonId } of sampleLessons) {
      const meta = await generateLessonMetadata({
        params: Promise.resolve({ courseId, lessonId }),
      });
      expect(meta.openGraph?.images).toEqual([
        expect.objectContaining({ url: '/opengraph-image.png' }),
      ]);
      expect(meta.twitter?.images).toEqual(['/opengraph-image.png']);
      expect(meta.alternates?.canonical).toBe(
        `${SITE_URL}/lesson/${encodeURIComponent(courseId)}/${encodeURIComponent(lessonId)}`,
      );
    }
  });

  it('T1.4.3: robots() and sitemap() emit valid public directives and dynamic CoursePack URLs across all 6 active courses (96 lessons) with zero /station/ routes', () => {
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
    expect(rules[0]).toMatchObject({
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    });
    expect(rules[0]?.disallow).not.toContain('/_next/');
    expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);

    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    const allLessonRoutes = getAllCoursePacks().flatMap((pack) =>
      getAllLessons(pack.courseId).map((lesson) => ({
        courseId: pack.courseId,
        lessonId: lesson.id,
      })),
    );
    expect(allLessonRoutes).toHaveLength(96);
    expect(entries).toHaveLength(4 + allLessonRoutes.length);
    expect(urls).toContain(SITE_URL);
    expect(urls).toContain(`${SITE_URL}/review`);
    expect(urls).toContain(`${SITE_URL}/exam`);
    expect(urls).toContain(`${SITE_URL}/progress`);
    expect(urls.some((u) => u.includes('/station/'))).toBe(false);
    for (const { courseId, lessonId } of allLessonRoutes) {
      expect(urls).toContain(
        `${SITE_URL}/lesson/${encodeURIComponent(courseId)}/${encodeURIComponent(lessonId)}`,
      );
    }
  });

  it('T1.4.4: manifest() uses Arabic RTL, removes deleted /media/robot-puzzle.png, and keeps crisp brand icons', () => {
    const m = manifest();
    expect(m.dir).toBe('rtl');
    expect(m.lang).toBe('ar');
    const srcs = (m.icons ?? []).map((i) => i.src);
    expect(srcs).not.toContain('/media/robot-puzzle.png');
    expect(srcs).toEqual(
      expect.arrayContaining(['/icon.svg', '/brand/zaty-icon-192.png', '/brand/zaty-icon-512.png']),
    );
    expect(
      fs.existsSync(path.resolve(process.cwd(), 'public/brand/zaty-icon-192.png')),
    ).toBe(true);
    expect(
      fs.existsSync(path.resolve(process.cwd(), 'public/brand/zaty-icon-512.png')),
    ).toBe(true);
  });

  it('T1.4.5: error.tsx, not-found.tsx, and global-error.tsx render Arabic RTL alert UI while layout.tsx preserves analytics & ClientShellProvider', () => {
    const retrySpy = vi.fn();
    const { unmount: unmountErr } = render(
      <ErrorBoundary error={new Error('E2E err')} retry={retrySpy} />,
    );
    expect(screen.getByRole('alert')).toHaveAttribute('dir', 'rtl');
    fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
    expect(retrySpy).toHaveBeenCalledTimes(1);
    expect(Sentry.captureException).toHaveBeenCalledTimes(1);
    unmountErr();

    const { unmount: unmountNotFound } = render(<NotFound />);
    expect(screen.getByRole('link', { name: /العودة للرئيسية/ })).toHaveAttribute('href', '/');
    unmountNotFound();

    const resetSpy = vi.fn();
    render(<GlobalError error={new Error('Global E2E err')} reset={resetSpy} />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
    expect(resetSpy).toHaveBeenCalledTimes(1);

    const layoutSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/app/layout.tsx'), 'utf8');
    expect(layoutSrc).toContain('id="newrelic-browser-agent"');
    expect(layoutSrc).toContain('src="/newrelic.js"');
    expect(layoutSrc).toContain('<PostHogProvider>');
    expect(layoutSrc).toContain('<ClientShellProvider>');
  });
});
