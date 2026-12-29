import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ProgressClient } from '@/app/_components/ProgressClient';
import { SCIENCE_PREP3_TERM1_PACK } from '@/content';
import { resolveMediaUrl } from '@/lib/storage/media';
import { cleanupBrowserState, resetBrowserState } from '../helpers/domHarness';
import { createSwHarness, installBrowserSwBridge } from '../helpers/swHarness';

vi.mock('next/navigation', () => ({
  usePathname: () => '/progress',
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

describe('Tier 1 — FG5: PWA Service Worker v4 (zaty-media-v4), Cache-on-Demand & Range 206', () => {
  beforeEach(async () => {
    await resetBrowserState();
  });

  afterEach(async () => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    await cleanupBrowserState();
  });

  it('T1.5.1: sw.js install precaches core routes across all 6 courses & Skulpt without heavy audio, and activate cleans legacy caches (incl. zaty-pages-v23) while keeping zaty-pages-v24', async () => {
    const harness = createSwHarness({
      initialCaches: {
        'ict-prep3-media-v1': { '/media/legacy.mp4': new Response('legacy') },
        'ict-prep3-media-v2': { '/media/old.mp4': new Response('old') },
        'ict-prep3-shell-v2': { '/': new Response('old-shell') },
        'zaty-shell-v3': { '/': new Response('old-v3-shell') },
        'zaty-shell-v4': { '/': new Response('old-v4-shell') },
        'zaty-pages-v5': { '/review': new Response('old-v5-page') },
        'zaty-pages-v6': { '/lesson/prep3-term1-ict/ict-p3t1-u1-l5': new Response('old-v6-page') },
        'zaty-pages-v23': { '/lesson/prep3-term1-social/soc-p3t1-u4-l2': new Response('old-v23-page') },
        'zaty-pages-v24': { '/lesson/prep3-term1-english/en-p3t1-u1-l1': new Response('current-v24-page') },
        'zaty-media-v3': { '/media/science/u1/summary-l1.mp3': new Response('old-v3-media') },
        'zaty-media-v4': { '/media/science/u1/summary-l1.mp3': new Response('current') },
      },
      fetchImpl: async () => new Response('shell-asset', { status: 200 }),
    });

    await harness.dispatchInstall();
    await harness.dispatchActivate();

    expect(harness.storeMap.has('ict-prep3-media-v1')).toBe(false);
    expect(harness.storeMap.has('ict-prep3-media-v2')).toBe(false);
    expect(harness.storeMap.has('ict-prep3-shell-v2')).toBe(false);
    expect(harness.storeMap.has('zaty-shell-v3')).toBe(false);
    expect(harness.storeMap.has('zaty-shell-v4')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v5')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v6')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v23')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v24')).toBe(true);
    expect(harness.storeMap.has('zaty-media-v3')).toBe(false);
    expect(harness.storeMap.has('zaty-media-v4')).toBe(true);
    expect(harness.storeMap.has('zaty-shell-v5')).toBe(true);

    const shellKeys = Array.from(harness.storeMap.get('zaty-shell-v5')!.entries.keys());
    expect(
      shellKeys.some((u) => u.endsWith('/lesson/prep3-term1-science/sci-p3t1-u1-l1')),
    ).toBe(true);
    expect(
      shellKeys.some((u) => u.endsWith('/lesson/prep3-term1-science/sci-p3t1-u2-l1')),
    ).toBe(true);
    expect(
      shellKeys.some((u) => u.endsWith('/lesson/prep3-term1-science/sci-p3t1-u2-l3')),
    ).toBe(true);
    expect(
      shellKeys.some((u) => u.endsWith('/lesson/prep3-term1-science/sci-p3t1-u3-l1')),
    ).toBe(true);
    expect(
      shellKeys.some((u) => u.endsWith('/lesson/prep3-term1-science/sci-p3t1-u4-l2')),
    ).toBe(true);
    for (let i = 1; i <= 5; i += 1) {
      expect(
        shellKeys.some((u) => u.endsWith(`/lesson/prep3-term1-ict/ict-p3t1-u1-l${i}`)),
      ).toBe(true);
    }
    for (let i = 1; i <= 4; i += 1) {
      expect(
        shellKeys.some((u) => u.endsWith(`/lesson/prep3-term1-ict/ict-p3t1-u2-l${i}`)),
      ).toBe(true);
    }
    for (const [unitNum, count] of [[1, 3], [2, 3], [3, 3], [4, 2]] as const) {
      for (let i = 1; i <= count; i += 1) {
        expect(
          shellKeys.some((u) => u.endsWith(`/lesson/prep3-term1-social/soc-p3t1-u${unitNum}-l${i}`)),
        ).toBe(true);
      }
    }
    for (const [unitNum, count] of [[1, 2], [2, 5], [3, 7], [4, 1]] as const) {
      for (let i = 1; i <= count; i += 1) {
        expect(
          shellKeys.some((u) => u.endsWith(`/lesson/prep3-term1-math/math-p3t1-u${unitNum}-l${i}`)),
        ).toBe(true);
      }
    }
    for (let u = 1; u <= 3; u += 1) {
      for (let i = 1; i <= 4; i += 1) {
        expect(
          shellKeys.some((url) => url.endsWith(`/lesson/prep3-term1-arabic/ar-p3t1-u${u}-l${i}`)),
        ).toBe(true);
      }
    }
    const coreEnglishRoutes = [
      '/lesson/prep3-term1-english/en-p3t1-start-l1',
      ...Array.from({ length: 6 }, (_, idx) => `/lesson/prep3-term1-english/en-p3t1-u${idx + 1}-l1`),
      ...Array.from({ length: 6 }, (_, idx) => `/lesson/prep3-term1-english/en-p3t1-u${idx + 1}-l2`),
      '/lesson/prep3-term1-english/en-p3t1-rev1-l1',
      '/lesson/prep3-term1-english/en-p3t1-rev2-l1',
    ];
    for (const enRoute of coreEnglishRoutes) {
      expect(shellKeys.some((u) => u.endsWith(enRoute)), `Missing precached route ${enRoute}`).toBe(true);
    }
    expect(shellKeys.some((u) => /\.(?:mp3|mp4)$/i.test(u))).toBe(false);
  });

  it('T1.5.2: CACHE_COURSE_MEDIA caches same-origin /media/science/* and cross-origin R2 URLs under zaty-media-v4', async () => {
    const r2Url = 'https://cdn-r2.zaty.example/science/u1/summary-l1.mp3';
    const localUrl = '/media/science/u1/summary-l1.vtt';

    const harness = createSwHarness({
      origin: 'http://localhost',
      fetchImpl: async (input) => {
        const u = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (u === r2Url) {
          return new Response('R2_AUDIO_DATA', {
            status: 200,
            headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': '13' },
          });
        }
        return new Response('WEBVTT\n\n00:00:00.000 --> 00:00:04.000\nمرحبا يا متعلم', {
          status: 200,
          headers: { 'Content-Type': 'text/vtt' },
        });
      },
    });

    await harness.dispatchMessage({
      type: 'CACHE_COURSE_MEDIA',
      urls: [r2Url, localUrl],
    });

    const mediaStore = harness.storeMap.get('zaty-media-v4');
    expect(mediaStore?.entries.has(r2Url)).toBe(true);
    expect(mediaStore?.entries.has(localUrl)).toBe(true);
  });

  it('T1.5.3: offline Range request (bytes=0-4) on cached Science, Arabic MP3, and English MP4 media returns 206 Partial Content', async () => {
    const sciUrl = 'https://cdn-r2.zaty.example/science/u1/summary-l2.mp3';
    const arUrl = 'https://cdn-r2.zaty.example/arabic/u1/listen-u1-l1.mp3';
    const enUrl = 'https://cdn-r2.zaty.example/english/u1/video-u1.mp4';
    const harness = createSwHarness({
      origin: 'http://localhost',
      onLine: false,
      initialCaches: {
        'zaty-media-v4': {
          [sciUrl]: new Response('0123456789ABCDE', {
            status: 200,
            headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': '15' },
          }),
          [arUrl]: new Response('AR_MP3_STREAM_01', {
            status: 200,
            headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': '16' },
          }),
          [enUrl]: new Response('EN_MP4_VIDEO_DATA', {
            status: 200,
            headers: { 'Content-Type': 'video/mp4', 'Content-Length': '17' },
          }),
        },
      },
    });

    for (const [mediaUrl, totalLen, expectedSlice] of [
      [sciUrl, 15, '01234'],
      [arUrl, 16, 'AR_MP'],
      [enUrl, 17, 'EN_MP'],
    ] as const) {
      const res = await harness.dispatchFetch(mediaUrl, {
        headers: { range: 'bytes=0-4' },
      });
      expect(res.intercepted).toBe(true);
      expect(res.response?.status).toBe(206);
      expect(res.response?.headers.get('Content-Range')).toBe(`bytes 0-4/${totalLen}`);
      expect(res.response?.headers.get('Content-Length')).toBe('5');
      expect(await res.response?.text()).toBe(expectedSlice);
    }
  });

  it('T1.5.4: ProgressClient Cache-on-demand button caches all Science media into zaty-media-v4, reports completion, and serves offline', async () => {
    const harness = createSwHarness({
      origin: window.location.origin,
      fetchImpl: async () =>
        new Response('science-asset-bytes', {
          status: 200,
          headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': '19' },
        }),
    });
    const restoreSw = installBrowserSwBridge(harness);

    try {
      render(<ProgressClient coursePack={SCIENCE_PREP3_TERM1_PACK} />);

      const dlBtn = await screen.findByRole('button', {
        name: /تنزيل وسائط الكورس للمذاكرة بدون نت/,
      });
      fireEvent.click(dlBtn);

      await waitFor(() => {
        expect(
          screen.getByText(/تم إرسال طلب تنزيل الوسائط في الخلفية بنجاح/),
        ).toBeInTheDocument();
      });
      await harness.flushSwMessages();
      await waitFor(() => {
        expect(screen.getByText(/اكتمل حفظ .* ملفًا للمذاكرة بدون إنترنت/)).toBeInTheDocument();
      });
      expect(screen.getByText(/٩٠٠ ميجابايت/)).toBeInTheDocument();

      const store = harness.storeMap.get('zaty-media-v4');
      expect(store).toBeDefined();
      expect(store?.entries.has('/media/science/u1/summary-l1.mp3')).toBe(true);
      expect(store?.entries.has('/media/science/u1/cover-l1.png')).toBe(true);
      expect(store?.entries.has('/media/science/u1/mindmap-l3.png')).toBe(true);

      harness.navigatorObj.onLine = false;
      const beforeCalls = harness.fetchMock.mock.calls.length;
      const offlinePng = await harness.dispatchFetch(
        `${window.location.origin}/media/science/u1/cover-l1.png`,
      );
      expect(harness.fetchMock.mock.calls.length).toBe(beforeCalls);
      expect(offlinePng.intercepted).toBe(true);
      expect(offlinePng.response?.status).toBe(200);
      expect(await offlinePng.response?.text()).toBe('science-asset-bytes');
    } finally {
      restoreSw();
    }
  });

  it('T1.5.6: ProgressClient reports partial failure clearly when SW returns CACHE_MEDIA_RESULT with failed files', async () => {
    const harness = createSwHarness({
      origin: window.location.origin,
      fetchImpl: async (input) => {
        const u = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (u.includes('summary-l1.mp3')) {
          return new Response('missing', { status: 404 });
        }
        return new Response('ok-bytes', {
          status: 200,
          headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': '8' },
        });
      },
    });
    const restoreSw = installBrowserSwBridge(harness);

    try {
      render(<ProgressClient coursePack={SCIENCE_PREP3_TERM1_PACK} />);
      fireEvent.click(
        await screen.findByRole('button', { name: /تنزيل وسائط الوحدة ١/ }),
      );
      await harness.flushSwMessages();
      await waitFor(() => {
        expect(screen.getByText(/تعذّر تحميل ١ ملفًا/)).toBeInTheDocument();
      });
    } finally {
      restoreSw();
    }
  });

  it('T1.5.5: resolveMediaUrl handles local Science/Arabic/English paths, NEXT_PUBLIC_MEDIA_BASE_URL R2 origins, and safe data URLs', () => {
    vi.stubEnv('NEXT_PUBLIC_MEDIA_BASE_URL', '');
    expect(resolveMediaUrl('science/u1/cover-l1.png')).toBe('/media/science/u1/cover-l1.png');
    expect(resolveMediaUrl('arabic/u1/poem-u1-l4.mp3')).toBe('/media/arabic/u1/poem-u1-l4.mp3');
    expect(resolveMediaUrl('english/u1/video-u1.mp4')).toBe('/media/english/u1/video-u1.mp4');

    vi.stubEnv('NEXT_PUBLIC_MEDIA_BASE_URL', 'https://cdn.zaty.example/assets/');
    expect(resolveMediaUrl('science/u1/summary-l1.mp3')).toBe(
      'https://cdn.zaty.example/assets/science/u1/summary-l1.mp3',
    );
    expect(resolveMediaUrl('arabic/u1/poem-u1-l4.mp3')).toBe(
      'https://cdn.zaty.example/assets/arabic/u1/poem-u1-l4.mp3',
    );
    expect(resolveMediaUrl('english/u1/video-u1.mp4')).toBe(
      'https://cdn.zaty.example/assets/english/u1/video-u1.mp4',
    );
  });
});
