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
  canonicalUrl,
} from '@/constants/seo';
import { getAllCoursePacks, getAllLessons } from '@/content';
import manifest from '../manifest';
import robots from '../robots';
import sitemap from '../sitemap';
import ErrorBoundary from '../error';
import GlobalError from '../global-error';
import NotFound from '../not-found';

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

vi.mock('@/components/layout/ClientShellProvider', () => ({
  ClientShellProvider: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="client-shell-provider">{children}</div>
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

describe('Phase 1 SEO, Manifest, Sitemap, Layout, Error Boundaries & CSS Invariants', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('keeps opengraph-image.png + matching alt and removes legacy public/og-image.png', () => {
    expect(fs.existsSync(path.resolve(process.cwd(), 'public/og-image.png'))).toBe(false);
    const crispOgPath = path.resolve(process.cwd(), 'src/app/opengraph-image.png');
    const altTxtPath = path.resolve(process.cwd(), 'src/app/opengraph-image.alt.txt');

    expect(fs.existsSync(crispOgPath)).toBe(true);
    expect(fs.existsSync(altTxtPath)).toBe(true);
    expect(fs.readFileSync(altTxtPath, 'utf8').trim()).toContain('ذاتي');
    expect(OG_IMAGE_ALT).toContain('ذاتي');
    expect(OG_IMAGE_PATH).toBe('/opengraph-image.png');
  });

  it('reflects Phase 1 & Unit 2 Science + Multi-Subject metadata & JSON-LD in seo.ts and layout.tsx with analytics intact', async () => {
    expect(SITE_DESCRIPTION).toContain('العلوم ٢٠٢٧');
    expect(SITE_DESCRIPTION).toContain('التفاعلات الكيميائية');
    expect(SITE_DESCRIPTION).toContain('الكهربية والمغناطيسية');
    expect(SITE_DESCRIPTION).toContain('الكمبيوتر وتكنولوجيا المعلومات');
    expect(SITE_DESCRIPTION).toContain('متعلم');
    expect(SITE_DESCRIPTION).not.toMatch(/طالب|طلاب|طالبة|طالبات/);
    expect(SITE_KEYWORDS).toContain('العلوم للصف الثالث الإعدادي');
    expect(SITE_KEYWORDS).toContain('الكهربية والمغناطيسية');
    expect(SITE_KEYWORDS).toContain('الكمبيوتر وتكنولوجيا المعلومات');
    expect(EDUCATIONAL_PROGRAM.grade).toContain('الثالث الإعدادي');
    expect(EDUCATIONAL_PROGRAM.term).not.toContain('المرحلة ٢');

    const { metadata } = await import('../layout');
    expect(metadata.openGraph?.images).toEqual([
      expect.objectContaining({ url: '/opengraph-image.png' }),
    ]);
    expect(metadata.twitter?.images).toEqual(['/opengraph-image.png']);

    const layoutSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/app/layout.tsx'), 'utf8');
    expect(layoutSrc).toContain('PREP3-SCI-T1-U1');
    expect(layoutSrc).toContain('PREP3-SCI-T1-U2');
    expect(layoutSrc).toContain('PREP3-SCI-T1-U3');
    expect(layoutSrc).toContain('PREP3-SCI-T1-U4');
    expect(layoutSrc).toContain('PREP3-ICT-T1');
    expect(layoutSrc).not.toContain('المرحلة ٢');
    expect(layoutSrc).not.toMatch(/طالب|طلاب|طالبة|طالبات/);
    expect(layoutSrc).toContain('id="newrelic-browser-agent"');
    expect(layoutSrc).toContain('src="/newrelic.js"');
    expect(layoutSrc).toContain('<PostHogProvider>');
    expect(layoutSrc).toContain('<ClientShellProvider>');
  });

  it('omits deleted /media/robot-puzzle.png from manifest.ts and registers crisp Phase 1 icons', () => {
    const m = manifest();
    expect(m.dir).toBe('rtl');
    expect(m.lang).toBe('ar');
    const iconSrcs = (m.icons ?? []).map((i) => i.src);
    expect(iconSrcs).not.toContain('/media/robot-puzzle.png');
    expect(iconSrcs).toEqual(
      expect.arrayContaining([
        '/icon.svg',
        '/brand/zaty-icon-192.png',
        '/brand/zaty-icon-512.png',
      ]),
    );

    expect(fs.existsSync(path.resolve(process.cwd(), 'src/app/icon.svg'))).toBe(true);
    expect(fs.existsSync(path.resolve(process.cwd(), 'public/brand/zaty-icon-192.png'))).toBe(true);
    expect(fs.existsSync(path.resolve(process.cwd(), 'public/brand/zaty-icon-512.png'))).toBe(true);
  });

  it('generates dynamic CoursePack sitemap without legacy /station/ routes and valid robots.ts', () => {
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
    expect(rules[0]).toMatchObject({
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    });
    expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);

    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    const allPacks = getAllCoursePacks();
    const allLessons = allPacks.flatMap((pack) =>
      getAllLessons(pack.courseId).map((lesson) => ({
        courseId: pack.courseId,
        lessonId: lesson.id,
      })),
    );
    expect(allLessons).toHaveLength(22);
    expect(entries).toHaveLength(4 + allLessons.length);
    expect(urls).toContain(SITE_URL);
    expect(urls).toContain(`${SITE_URL}/review`);
    expect(urls).toContain(`${SITE_URL}/exam`);
    expect(urls).toContain(`${SITE_URL}/progress`);
    expect(urls.some((u) => u.includes('/station/'))).toBe(false);
    for (const { courseId, lessonId } of allLessons) {
      expect(urls).toContain(
        `${SITE_URL}/lesson/${encodeURIComponent(courseId)}/${encodeURIComponent(lessonId)}`,
      );
    }
  });

  it('exports distinct metadata and canonical URLs across lesson/[courseId]/[lessonId], review, exam, and progress', async () => {
    const [lessonMod, reviewMod, examMod, progressMod] = await Promise.all([
      import('../lesson/[courseId]/[lessonId]/page'),
      import('../review/page'),
      import('../exam/page'),
      import('../progress/page'),
    ]);

    expect(lessonMod.generateStaticParams()).toEqual(
      getAllCoursePacks().flatMap((pack) =>
        getAllLessons(pack.courseId).map((l) => ({
          courseId: pack.courseId,
          lessonId: l.id,
        })),
      ),
    );

    const lessonMeta = await lessonMod.generateMetadata({
      params: Promise.resolve({
        courseId: 'prep3-term1-science',
        lessonId: 'sci-p3t1-u1-l1',
      }),
    });
    expect(lessonMeta.title).toContain('أنواع التفاعلات الكيميائية');
    expect(lessonMeta.alternates?.canonical).toBe(
      canonicalUrl('/lesson/prep3-term1-science/sci-p3t1-u1-l1'),
    );

    const ictLessonMeta = await lessonMod.generateMetadata({
      params: Promise.resolve({
        courseId: 'prep3-term1-ict',
        lessonId: 'ict-p3t1-u1-l1',
      }),
    });
    expect(ictLessonMeta.title).toContain('التفكير الحاسوبي');
    expect(ictLessonMeta.alternates?.canonical).toBe(
      canonicalUrl('/lesson/prep3-term1-ict/ict-p3t1-u1-l1'),
    );

    for (const [routePath, meta] of [
      ['/review', reviewMod.metadata],
      ['/exam', examMod.metadata],
      ['/progress', progressMod.metadata],
    ] as const) {
      expect(meta.title).toBeTruthy();
      expect(meta.description).toBeTruthy();
      expect(meta.description).toContain('العلوم');
      expect(meta.description).toContain('الكمبيوتر وتكنولوجيا المعلومات');
      expect(meta.description).not.toContain('وحدتي العلوم');
      expect(meta.description).not.toContain('المرحلة ٢');
      expect(meta.description).not.toMatch(/طالب|طلاب|طالبة|طالبات/);
      expect(meta.alternates?.canonical).toBe(`${SITE_URL}${routePath}`);
    }
  });

  it('renders error.tsx, not-found.tsx, and global-error.tsx in RTL and preserves .orchid-card & .orchid-btn-* in globals.css', () => {
    const globalsCss = fs.readFileSync(
      path.resolve(process.cwd(), 'src/app/globals.css'),
      'utf8',
    );
    expect(globalsCss).toContain('.orchid-card');
    expect(globalsCss).toContain('.orchid-btn-primary');
    expect(globalsCss).toContain('.orchid-btn-secondary');
    expect(globalsCss).toContain('katex/dist/katex.min.css');

    const retrySpy = vi.fn();
    const { unmount: unmountErr } = render(
      <ErrorBoundary error={new Error('UI crash')} retry={retrySpy} />,
    );
    expect(screen.getByRole('alert')).toHaveAttribute('dir', 'rtl');
    fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
    expect(retrySpy).toHaveBeenCalledTimes(1);
    expect(Sentry.captureException).toHaveBeenCalledTimes(1);
    unmountErr();

    const { unmount: unmountNotFound } = render(<NotFound />);
    expect(screen.getByText('الصفحة غير موجودة')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /العودة للرئيسية/ })).toHaveAttribute('href', '/');
    unmountNotFound();

    const resetSpy = vi.fn();
    render(<GlobalError error={new Error('Fatal error')} reset={resetSpy} />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
    expect(resetSpy).toHaveBeenCalledTimes(1);
  });

  it('enforces WCAG AA text contrast (no text-[#E14B63]) and focus-visible rules across src/', () => {
    const srcRoot = path.resolve(process.cwd(), 'src');
    for (const file of collectSourceFiles(srcRoot)) {
      const rel = path.relative(srcRoot, file).replace(/\\/g, '/');
      const code = fs.readFileSync(file, 'utf8');
      expect(code, `Low-contrast text-[#E14B63] found in ${rel}`).not.toMatch(
        /text-\[#E14B63\]/i,
      );
      expect(code, `Legacy #c93d54 found in ${rel}`).not.toMatch(/#c93d54/i);
    }
  });
});
