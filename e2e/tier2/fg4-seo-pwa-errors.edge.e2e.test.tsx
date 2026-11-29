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
import { canonicalUrl, SITE_URL } from '@/constants/seo';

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

function walkSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '__tests__' || entry.name === 'node_modules') continue;
      out.push(...walkSourceFiles(full));
    } else if (/\.(tsx?|css)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

describe('Tier 2 — FG4 Edge: SEO, Error Boundaries & Contrast Compliance', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('T2.4.1: lesson/[lessonId] generateMetadata returns empty metadata for nonexistent lessonId', async () => {
    const { metadata: rootMeta } = await import('@/app/layout');
    const parentResolving = Promise.resolve(rootMeta) as unknown as Parameters<
      typeof generateLessonMetadata
    >[1];
    const meta = await generateLessonMetadata(
      { params: Promise.resolve({ lessonId: 'nonexistent-99.9' }) },
      parentResolving,
    );
    expect(meta).toEqual({});
  });

  it('T2.4.2: canonicalUrl normalizes missing leading slash, trailing slash, and root path', () => {
    expect(canonicalUrl('/')).toBe(SITE_URL);
    expect(canonicalUrl('')).toBe(SITE_URL);
    expect(canonicalUrl('station/station-10/')).toBe(`${SITE_URL}/station/station-10`);
    expect(canonicalUrl('/lesson/11.1/')).toBe(`${SITE_URL}/lesson/11.1`);
  });

  it('T2.4.3: ErrorBoundary falls back cleanly from retry to reset when retry is omitted', () => {
    const resetSpy = vi.fn();
    render(<ErrorBoundary error={new Error('No retry prop')} reset={resetSpy} />);
    fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
    expect(resetSpy).toHaveBeenCalledTimes(1);
    expect(Sentry.captureException).toHaveBeenCalledTimes(1);
  });

  it('T2.4.4: GlobalError reports to Sentry and renders RTL Arabic home link even without retry/reset callbacks', () => {
    const err = new Error('Fatal crash');
    render(<GlobalError error={err} />);
    expect(Sentry.captureException).toHaveBeenCalledWith(err);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /العودة للرئيسية/ })).toHaveAttribute('href', '/');
  });

  it('T2.4.5: zero low-contrast #E14B63 or #c93d54 tokens or bare focus:outline-none exist in src/app or src/components UI', () => {
    const srcRoot = path.resolve(process.cwd(), 'src');
    for (const file of walkSourceFiles(srcRoot)) {
      const rel = path.relative(srcRoot, file).replace(/\\/g, '/');
      const code = fs.readFileSync(file, 'utf8');
      if (rel !== 'components/brand/ZatyEmblem.tsx') {
        expect(code, `Low-contrast #E14B63 found in ${rel}`).not.toMatch(/#E14B63/i);
      }
      expect(code, `Low-contrast #c93d54 found in ${rel}`).not.toMatch(/#c93d54/i);

      const lines = code.split(/\r?\n/);
      for (let i = 0; i < lines.length; i += 1) {
        if (lines[i]!.includes('focus:outline-none')) {
          const contextWindow = lines.slice(Math.max(0, i - 1), i + 2).join(' ');
          const hasFocusReplacement =
            /\bfocus(?:-visible)?:(?:ring-|outline-(?!none)|border-|bg-|shadow-)/.test(
              contextWindow,
            );
          expect(
            hasFocusReplacement,
            `Unreplaced focus:outline-none found in ${rel}:${i + 1}`,
          ).toBe(true);
        }
      }
    }
  });
});
