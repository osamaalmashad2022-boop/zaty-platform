import { afterEach, describe, expect, it, vi } from 'vitest';
import { resolveMediaUrl } from '@/lib/storage/media';
import { createSwHarness } from '../helpers/swHarness';

describe('Tier 2 — FG5 Edge: Service Worker v4 Range Boundaries, Eviction & Media Safety', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('T2.5.1: out-of-bounds Range request (bytes=99999-) returns 416 Range Not Satisfiable with Content-Range: bytes */len', async () => {
    const url = 'http://localhost/media/science/u1/summary-l1.mp3';
    const harness = createSwHarness({
      origin: 'http://localhost',
      onLine: false,
      initialCaches: {
        'zaty-media-v4': {
          '/media/science/u1/summary-l1.mp3': new Response('0123456789', {
            status: 200,
            headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': '10' },
          }),
        },
      },
    });

    const res = await harness.dispatchFetch(url, {
      headers: { range: 'bytes=99999-' },
    });
    expect(res.intercepted).toBe(true);
    expect(res.response?.status).toBe(416);
    expect(res.response?.headers.get('Content-Range')).toBe('bytes */10');
  });

  it('T2.5.2: suffix range (bytes=-4) and open-ended range (bytes=3-) return accurate 206 slices', async () => {
    const url = 'http://localhost/media/science/u1/summary-l2.mp3';
    const harness = createSwHarness({
      origin: 'http://localhost',
      onLine: false,
      initialCaches: {
        'zaty-media-v4': {
          '/media/science/u1/summary-l2.mp3': () =>
            new Response('ABCDEFGHIJ', {
              status: 200,
              headers: { 'Content-Type': 'audio/mpeg' },
            }),
        },
      },
    });

    const suffix = await harness.dispatchFetch(url, {
      headers: { range: 'bytes=-4' },
    });
    expect(suffix.response?.status).toBe(206);
    expect(suffix.response?.headers.get('Content-Range')).toBe('bytes 6-9/10');
    expect(await suffix.response?.text()).toBe('GHIJ');

    const openEnded = await harness.dispatchFetch(url, {
      headers: { range: 'bytes=3-' },
    });
    expect(openEnded.response?.status).toBe(206);
    expect(openEnded.response?.headers.get('Content-Range')).toBe('bytes 3-9/10');
    expect(await openEnded.response?.text()).toBe('DEFGHIJ');
  });

  it('T2.5.3: offline fetch for uncached media returns 503 while /api/grade, /api/sync, and analytics hosts are never intercepted', async () => {
    const harness = createSwHarness({
      origin: 'http://localhost',
      onLine: false,
    });

    const uncached = await harness.dispatchFetch('http://localhost/media/science/u1/not-cached.mp3');
    expect(uncached.intercepted).toBe(true);
    expect(uncached.response?.status).toBe(503);

    for (const bypassUrl of [
      'http://localhost/api/grade',
      'http://localhost/api/sync',
      'http://localhost/api/auth/me',
      'https://app.posthog.com/e/?ip=1',
      'https://o123.ingest.sentry.io/api/1/envelope/',
      'https://bam.nr-data.net/1/key',
    ]) {
      const skipped = await harness.dispatchFetch(bypassUrl);
      expect(skipped.intercepted).toBe(false);
    }
    expect(harness.fetchMock).not.toHaveBeenCalled();
  });

  it('T2.5.4: LRU eviction removes oldest entry when exceeding MAX_MEDIA_CACHE_ENTRIES (240)', async () => {
    const harness = createSwHarness({
      origin: 'http://localhost',
      fetchImpl: async (input) => {
        const u = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        return new Response(`bytes:${u}`, {
          status: 200,
          headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': '50' },
        });
      },
    });

    for (let i = 1; i <= 240; i += 1) {
      await harness.dispatchFetch(`http://localhost/media/science/u1/clip-${i}.mp3`);
    }

    harness.navigatorObj.onLine = false;
    await harness.dispatchFetch('http://localhost/media/science/u1/clip-1.mp3');

    harness.navigatorObj.onLine = true;
    await harness.dispatchFetch('http://localhost/media/science/u1/clip-241.mp3');

    const store = harness.storeMap.get('zaty-media-v4')!;
    expect(store.entries.size).toBe(240);
    expect(store.entries.has('/media/science/u1/clip-1.mp3')).toBe(true);
    expect(store.entries.has('/media/science/u1/clip-2.mp3')).toBe(false);
    expect(store.entries.has('/media/science/u1/clip-241.mp3')).toBe(true);
  });

  it('T2.5.5: resolveMediaUrl rejects unsafe data:text/html, data:image/svg+xml, javascript:, vbscript:, and empty strings', () => {
    expect(resolveMediaUrl('')).toBe('');
    expect(resolveMediaUrl('   ')).toBe('');
    expect(resolveMediaUrl('javascript:alert(1)')).toBe('');
    expect(resolveMediaUrl('vbscript:msgbox(1)')).toBe('');
    expect(resolveMediaUrl('data:text/html,<script>alert(1)</script>')).toBe('');
    expect(resolveMediaUrl('data:image/svg+xml,<svg onload=alert(1)/>')).toBe('');
    expect(resolveMediaUrl('data:image/png;base64;extra=1,abc')).toBe('');
    expect(resolveMediaUrl('data:image/png;bad param,abc')).toBe('');
  });
});
