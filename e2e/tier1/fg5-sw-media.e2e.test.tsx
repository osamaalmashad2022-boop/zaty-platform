import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { StationClient } from '@/app/_components/StationClient';
import { getStationById } from '@/content';
import { resolveMediaUrl } from '@/lib/storage/media';
import { cleanupBrowserState, resetBrowserState } from '../helpers/domHarness';
import { createSwHarness, installBrowserSwBridge } from '../helpers/swHarness';

describe('Tier 1 — FG5: PWA Service Worker v2 & Media Safety', () => {
  beforeEach(async () => {
    await resetBrowserState();
  });

  afterEach(async () => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    await cleanupBrowserState();
  });

  it('T1.5.1: sw.js install precaches shell assets and activate deletes legacy v1 caches while preserving ict-prep3-media-v2', async () => {
    const harness = createSwHarness({
      initialCaches: {
        'ict-prep3-media-v1': { '/media/legacy.mp4': new Response('legacy') },
        'ict-prep3-shell-v1': { '/': new Response('old') },
        'ict-prep3-media-v2': { '/media/current.mp4': new Response('current') },
      },
      fetchImpl: async () => new Response('shell-asset', { status: 200 }),
    });

    await harness.dispatchInstall();
    await harness.dispatchActivate();

    expect(harness.storeMap.has('ict-prep3-media-v1')).toBe(false);
    expect(harness.storeMap.has('ict-prep3-shell-v1')).toBe(false);
    expect(harness.storeMap.has('ict-prep3-media-v2')).toBe(true);
    expect(harness.storeMap.has('ict-prep3-shell-v2')).toBe(true);
  });

  it('T1.5.2: CACHE_STATION_MEDIA caches same-origin /media/* and cross-origin R2 URLs under ict-prep3-media-v2 preserving full href', async () => {
    const r2Url = 'https://cdn-r2.zaty.example/video-11-1.mp4';
    const localUrl = '/media/caption-11-1.vtt';

    const harness = createSwHarness({
      origin: 'http://localhost',
      fetchImpl: async (input) => {
        const u = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (u === r2Url) {
          return new Response('R2_VIDEO_DATA', {
            status: 200,
            headers: { 'Content-Type': 'video/mp4', 'Content-Length': '13' },
          });
        }
        return new Response('WEBVTT\n\n00:00:00.000 --> 00:00:04.000\nمرحبا', {
          status: 200,
          headers: { 'Content-Type': 'text/vtt' },
        });
      },
    });

    await harness.dispatchMessage({
      type: 'CACHE_STATION_MEDIA',
      urls: [r2Url, localUrl],
    });

    const mediaStore = harness.storeMap.get('ict-prep3-media-v2');
    expect(mediaStore?.entries.has(r2Url)).toBe(true);
    expect(mediaStore?.entries.has(localUrl)).toBe(true);
    expect(mediaStore?.entries.has('/video-11-1.mp4')).toBe(false);
  });

  it('T1.5.3: offline Range request (bytes=0-4) on cached media returns 206 Partial Content with exact Content-Range and bytes', async () => {
    const r2Url = 'https://cdn-r2.zaty.example/video-1-1.mp4';
    const harness = createSwHarness({
      origin: 'http://localhost',
      onLine: false,
      initialCaches: {
        'ict-prep3-media-v2': {
          [r2Url]: new Response('0123456789ABCDE', {
            status: 200,
            headers: { 'Content-Type': 'video/mp4', 'Content-Length': '15' },
          }),
        },
      },
    });

    const res = await harness.dispatchFetch(r2Url, {
      headers: { range: 'bytes=0-4' },
    });
    expect(res.intercepted).toBe(true);
    expect(res.response?.status).toBe(206);
    expect(res.response?.headers.get('Content-Range')).toBe('bytes 0-4/15');
    expect(res.response?.headers.get('Content-Length')).toBe('5');
    expect(await res.response?.text()).toBe('01234');
  });

  it('T1.5.4: StationClient offline download button writes into unified ict-prep3-media-v2 cache matching sw.js and updates UI status', async () => {
    const station10 = getStationById('station-10')!;
    const mediaUrls = ['/media/infographic-10-1.png', '/media/caption-10-1.vtt'];
    const harness = createSwHarness({
      origin: window.location.origin,
      fetchImpl: async () =>
        new Response('asset-bytes', {
          status: 200,
          headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': '11' },
        }),
    });
    const restoreSw = installBrowserSwBridge(harness);
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const u = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      if (u.includes('/api/auth/me')) {
        return new Response(JSON.stringify({ ok: true, authenticated: false, user: null }), {
          status: 200,
        });
      }
      return new Response('asset-bytes', {
        status: 200,
        headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': '11' },
      });
    });

    try {
      render(
        <StationClient
          station={{
            id: station10.id,
            unitId: station10.unitId,
            number: station10.number,
            title: station10.title,
            description: station10.description,
            textbookPages: station10.textbookPages,
            access: station10.access,
            status: station10.status,
            objectives: station10.objectives,
            mediaAssets: mediaUrls,
            lessons: station10.lessons.map((l) => ({
              id: l.id,
              title: l.title,
              subtitle: l.subtitle,
              durationMin: l.durationMin,
              status: l.status,
            })),
          }}
          courseId="prep3-term2-ict"
          quizCount={station10.quizBank.length}
          mediaUrls={mediaUrls}
        />,
      );

      const dlBtn = await screen.findByRole('button', {
        name: /تنزيل وسائط المحطة للمذاكرة بدون نت/,
      });
      fireEvent.click(dlBtn);

      await waitFor(() => {
        expect(screen.getByText(/تم تنزيل وسائط المحطة/)).toBeInTheDocument();
      });
      await harness.flushSwMessages();

      const store = harness.storeMap.get('ict-prep3-media-v2');
      expect(store).toBeDefined();
      expect(store?.entries.has('/media/infographic-10-1.png')).toBe(true);
      expect(store?.entries.has('/media/caption-10-1.vtt')).toBe(true);

      harness.navigatorObj.onLine = false;
      const beforeSwFetchCalls = harness.fetchMock.mock.calls.length;
      const offlinePng = await harness.dispatchFetch(
        `${window.location.origin}/media/infographic-10-1.png`,
      );
      expect(harness.fetchMock.mock.calls.length).toBe(beforeSwFetchCalls);
      expect(offlinePng.intercepted).toBe(true);
      expect(offlinePng.response?.status).toBe(200);
      expect(await offlinePng.response?.text()).toBe('asset-bytes');
    } finally {
      fetchSpy.mockRestore();
      restoreSw();
    }
  });

  it('T1.5.5: resolveMediaUrl handles local /media paths, NEXT_PUBLIC_MEDIA_BASE_URL R2 origins, and safe data:image/audio URLs', () => {
    vi.stubEnv('NEXT_PUBLIC_MEDIA_BASE_URL', '');
    expect(resolveMediaUrl('/media/video-1-1.mp4')).toBe('/media/video-1-1.mp4');
    expect(resolveMediaUrl('data:image/png;base64,iVBORw0KGgo=')).toBe(
      'data:image/png;base64,iVBORw0KGgo=',
    );
    expect(resolveMediaUrl('data:audio/mp3;base64,SUQz')).toBe(
      'data:audio/mp3;base64,SUQz',
    );

    vi.stubEnv('NEXT_PUBLIC_MEDIA_BASE_URL', 'https://cdn.zaty.example/assets/');
    expect(resolveMediaUrl('/media/video-11-1.mp4')).toBe(
      'https://cdn.zaty.example/assets/video-11-1.mp4',
    );
  });
});
