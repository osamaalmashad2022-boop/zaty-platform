import '@testing-library/jest-dom/vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import * as Sentry from '@sentry/nextjs';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  EDUCATIONAL_PROGRAM,
  OG_IMAGE_ALT,
  OG_IMAGE_PATH,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_URL,
} from '@/constants/seo';
import { getAllLessons, getAllStations } from '@/content';
import manifest from '../manifest';
import robots from '../robots';
import sitemap from '../sitemap';
import ErrorBoundary from '../error';
import GlobalError from '../global-error';

vi.mock('@sentry/nextjs', () => ({
  captureException: vi.fn(),
}));

vi.mock('next/font/google', () => ({
  IBM_Plex_Sans_Arabic: () => ({ variable: '--font-ibm-plex-sans-arabic' }),
  JetBrains_Mono: () => ({ variable: '--font-jetbrains-mono' }),
}));

vi.mock('next/script', () => ({
  default: (props: Record<string, unknown>) => <script data-testid="next-script" {...props} />,
}));

vi.mock('@/components/layout/AppShell', () => ({
  AppShell: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="app-shell">{children}</div>
  ),
}));

vi.mock('@/components/providers/PostHogProvider', () => ({
  PostHogProvider: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="posthog-provider">{children}</div>
  ),
}));

function collectSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '__tests__' || entry.name === 'node_modules') continue;
      results.push(...collectSourceFiles(fullPath));
    } else if (/\.(tsx?|css)$/.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

describe('M3 SEO routes, OG image, manifest, error boundaries, and contrast invariants', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('removes broken public/og-image.png and keeps crisp opengraph-image.png with matching alt & OG_IMAGE_PATH', () => {
    const brokenOgPath = path.resolve(process.cwd(), 'public/og-image.png');
    const crispOgPath = path.resolve(process.cwd(), 'src/app/opengraph-image.png');
    const altTxtPath = path.resolve(process.cwd(), 'src/app/opengraph-image.alt.txt');

    expect(fs.existsSync(brokenOgPath)).toBe(false);
    expect(fs.existsSync(crispOgPath)).toBe(true);
    expect(fs.existsSync(altTxtPath)).toBe(true);
    expect(fs.readFileSync(altTxtPath, 'utf8')).toBe(OG_IMAGE_ALT);
    expect(OG_IMAGE_PATH).toBe('/opengraph-image.png');
  });

  it('includes both Term 1 and Term 2 metadata in seo.ts and layout.tsx while preserving R1 analytics', async () => {
    expect(SITE_DESCRIPTION).toContain('الترم الأول');
    expect(SITE_DESCRIPTION).toContain('الترم الثاني');
    expect(SITE_KEYWORDS).toContain('الترم الثاني');
    expect(SITE_KEYWORDS).toContain('البرمجة كائنية التوجه');
    expect(SITE_KEYWORDS).toContain('هياكل البيانات');
    expect(EDUCATIONAL_PROGRAM.term).toContain('الأول');
    expect(EDUCATIONAL_PROGRAM.term).toContain('الثاني');

    const { metadata } = await import('../layout');
    expect(metadata.openGraph?.images).toEqual([
      expect.objectContaining({ url: '/opengraph-image.png' }),
    ]);
    expect(metadata.twitter?.images).toEqual(['/opengraph-image.png']);

    const iconList = Array.isArray((metadata.icons as { icon?: unknown[] })?.icon)
      ? ((metadata.icons as { icon: Array<{ url: string; sizes?: string }> }).icon)
      : [];
    expect(iconList.some((i) => i.url === '/brand/zaty-icon-192.png' && i.sizes === '192x192')).toBe(
      true,
    );

    const layoutSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/app/layout.tsx'), 'utf8');
    expect(layoutSrc).toContain('PREP3-COMP-T1');
    expect(layoutSrc).toContain('PREP3-COMP-T2');
    // R1 protected analytics/observability
    expect(layoutSrc).toContain('id="newrelic-browser-agent"');
    expect(layoutSrc).toContain('src="/newrelic.js"');
    expect(layoutSrc).toContain('<PostHogProvider>');
  });

  it('registers crisp 192x192 and 512x512 (any + maskable) icons in manifest.ts with accurate dimensions', () => {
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
          purpose: 'any',
        }),
      ]),
    );
    const icon192 = path.resolve(process.cwd(), 'public/brand/zaty-icon-192.png');
    expect(fs.existsSync(icon192)).toBe(true);
    expect(fs.statSync(icon192).size).toBeGreaterThan(1000);
  });

  it('generates robots.txt directives disallowing /api/ while allowing /_next/static/ and pointing to sitemap.xml', () => {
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
  });

  it('exports route-specific metadata and canonical URLs for station, quiz, exam, review, and progress pages', async () => {
    const { metadata: rootMeta } = await import('../layout');
    const parentResolving = Promise.resolve(rootMeta) as unknown as Parameters<
      typeof import('../station/[stationId]/page').generateMetadata
    >[1];

    const [{ generateMetadata: genStation }, { generateMetadata: genQuiz }, examPage, reviewPage, progressPage] =
      await Promise.all([
        import('../station/[stationId]/page'),
        import('../station/[stationId]/quiz/page'),
        import('../exam/page'),
        import('../review/page'),
        import('../progress/page'),
      ]);

    const stationMeta = await genStation(
      { params: Promise.resolve({ stationId: 'station-10' }) },
      parentResolving,
    );
    expect(stationMeta.alternates?.canonical).toBe(`${SITE_URL}/station/station-10`);
    expect(stationMeta.openGraph?.url).toBe(`${SITE_URL}/station/station-10`);
    expect(stationMeta.openGraph?.images).toEqual([
      expect.objectContaining({ url: '/opengraph-image.png' }),
    ]);

    const quizMeta = await genQuiz(
      { params: Promise.resolve({ stationId: 'station-10' }) },
      parentResolving,
    );
    expect(quizMeta.alternates?.canonical).toBe(`${SITE_URL}/station/station-10/quiz`);
    expect(quizMeta.openGraph?.url).toBe(`${SITE_URL}/station/station-10/quiz`);

    for (const [routePath, meta] of [
      ['/exam', examPage.metadata],
      ['/review', reviewPage.metadata],
      ['/progress', progressPage.metadata],
    ] as const) {
      expect(meta.title).toBeTruthy();
      expect(meta.description).toBeTruthy();
      expect(meta.alternates?.canonical).toBe(`${SITE_URL}${routePath}`);
      expect(meta.openGraph?.url).toBe(`${SITE_URL}${routePath}`);
      expect(meta.openGraph?.images).toEqual([
        expect.objectContaining({ url: '/opengraph-image.png' }),
      ]);
    }
  });

  it('generates sitemap.xml entries for all public routes, 15 stations + quizzes, and 47 lessons without /api/', () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    const stations = getAllStations();
    const lessons = getAllLessons();

    expect(urls).toContain(SITE_URL);
    expect(urls).toContain(`${SITE_URL}/review`);
    expect(urls).toContain(`${SITE_URL}/exam`);
    expect(urls).toContain(`${SITE_URL}/progress`);

    for (const s of stations) {
      expect(urls).toContain(`${SITE_URL}/station/${s.id}`);
      expect(urls).toContain(`${SITE_URL}/station/${s.id}/quiz`);
    }
    for (const l of lessons) {
      expect(urls).toContain(`${SITE_URL}/lesson/${l.id}`);
    }
    expect(urls.every((u) => u.startsWith(SITE_URL))).toBe(true);
    expect(urls.some((u) => u.includes('/api/'))).toBe(false);
    expect(entries).toHaveLength(4 + stations.length * 2 + lessons.length);
  });

  it('renders Arabic RTL segment error boundary (error.tsx), reports to Sentry, triggers retry/reset, and avoids forbidden wording', () => {
    const err = new Error('Boom segment');
    const retrySpy = vi.fn();
    const resetSpy = vi.fn();

    const { container, rerender } = render(<ErrorBoundary error={err} retry={retrySpy} />);
    expect(Sentry.captureException).toHaveBeenCalledWith(err);
    expect(screen.getByRole('alert')).toHaveAttribute('dir', 'rtl');
    expect(screen.getByRole('link', { name: /العودة للرئيسية/ })).toHaveAttribute('href', '/');
    expect(container.textContent).not.toMatch(/(?:ال)?طالب/);

    fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
    expect(retrySpy).toHaveBeenCalledTimes(1);

    rerender(<ErrorBoundary error={err} reset={resetSpy} />);
    fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
    expect(resetSpy).toHaveBeenCalledTimes(1);

    const originalLocation = window.location;
    const reloadSpy = vi.fn();
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: { ...originalLocation, reload: reloadSpy },
    });
    try {
      rerender(<ErrorBoundary error={err} />);
      fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
      expect(reloadSpy).toHaveBeenCalledTimes(1);
    } finally {
      Object.defineProperty(window, 'location', {
        configurable: true,
        value: originalLocation,
      });
    }
  });

  it('localizes global-error.tsx to Arabic RTL with high-contrast styles, Sentry capture, retry/reset, and zero forbidden wording', () => {
    const globalErrSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/app/global-error.tsx'),
      'utf8',
    );
    expect(globalErrSrc).toContain('lang="ar"');
    expect(globalErrSrc).toContain('dir="rtl"');
    expect(globalErrSrc).not.toMatch(/(?:ال)?طالب/);

    const err = new Error('Global crash');
    const resetSpy = vi.fn();
    const { container } = render(<GlobalError error={err} reset={resetSpy} />);
    expect(Sentry.captureException).toHaveBeenCalledWith(err);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /العودة للرئيسية/ })).toHaveAttribute('href', '/');
    expect(container.textContent).not.toMatch(/(?:ال)?طالب/);

    fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
    expect(resetSpy).toHaveBeenCalledTimes(1);
  });

  it('enforces #B91C3C contrast remediation and zero bare focus:outline-none across src/', () => {
    const srcRoot = path.resolve(process.cwd(), 'src');
    const files = collectSourceFiles(srcRoot);
    expect(files.length).toBeGreaterThan(20);

    for (const file of files) {
      const rel = path.relative(srcRoot, file).replace(/\\/g, '/');
      const content = fs.readFileSync(file, 'utf8');

      // Only ZatyEmblem.tsx decorative SVG gradient stop is permitted to retain #E14B63
      if (rel !== 'components/brand/ZatyEmblem.tsx') {
        expect(content, `Low-contrast #E14B63 found in ${rel}`).not.toMatch(/#E14B63/i);
      }
      expect(content, `Low-contrast #c93d54 found in ${rel}`).not.toMatch(/#c93d54/i);
      expect(content, `Bare focus:outline-none found in ${rel}`).not.toContain('focus:outline-none');
    }
  });

  it('defines reduced-motion fallbacks, overflow-x: clip, dark-surface focus contrast, and secondary disabled state in globals.css', () => {
    const css = fs.readFileSync(path.resolve(process.cwd(), 'src/app/globals.css'), 'utf8');
    expect(css).toContain('overflow-x: clip');
    expect(css).toContain('.orchid-btn-secondary:disabled');
    expect(css).toContain('#2EC4B6');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
    expect(css).toContain('scroll-behavior: auto');
    expect(css).toContain('.animate-card-enter');
    expect(css).toContain('.streak-flame-pulse');
  });
});
