import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { describe, expect, it, vi } from 'vitest';

interface MockCacheStore {
  entries: Map<string, Response | (() => Response)>;
  match: (key: string | Request) => Promise<Response | undefined>;
  put: (key: string | Request, value: Response) => Promise<void>;
  delete: (key: string | Request) => Promise<boolean>;
  keys: () => Promise<Array<{ url: string }>>;
  add: (req: string | Request) => Promise<void>;
}

function createSwHarness(options?: {
  origin?: string;
  onLine?: boolean;
  fetchImpl?: (input: RequestInfo | URL) => Promise<Response>;
  initialCaches?: Record<string, Record<string, Response | (() => Response)>>;
}) {
  const origin = options?.origin ?? 'https://zaty.example';
  const listeners = new Map<string, (event: unknown) => void>();
  const storeMap = new Map<string, MockCacheStore>();

  const getOrCreateStore = (name: string): MockCacheStore => {
    let store = storeMap.get(name);
    if (!store) {
      const entries = new Map<string, Response | (() => Response)>();
      const toKey = (k: string | Request) => (typeof k === 'string' ? k : k.url);
      store = {
        entries,
        match: async (k) => {
          const hit = entries.get(toKey(k));
          if (!hit) return undefined;
          return typeof hit === 'function' ? hit() : hit.clone();
        },
        put: async (k, val) => {
          entries.set(toKey(k), val);
        },
        delete: async (k) => entries.delete(toKey(k)),
        keys: async () =>
          Array.from(entries.keys()).map((k) => ({
            url: new URL(k, origin).href,
          })),
        add: async (req) => {
          const r = typeof req === 'string' ? new Request(new URL(req, origin).href) : req;
          const res = await fetchMock(r);
          entries.set(typeof req === 'string' ? req : r.url, res);
        },
      };
      storeMap.set(name, store);
    }
    return store;
  };

  if (options?.initialCaches) {
    for (const [cacheName, items] of Object.entries(options.initialCaches)) {
      const store = getOrCreateStore(cacheName);
      for (const [key, res] of Object.entries(items)) {
        store.entries.set(key, res);
      }
    }
  }

  const fetchMock = vi.fn(
    options?.fetchImpl ??
      (async () => new Response('ok', { status: 200 })),
  );

  const navigatorObj = { onLine: options?.onLine ?? true };

  const ctx: Record<string, unknown> = {
    URL,
    Request,
    Response,
    Headers,
    Blob,
    ReadableStream,
    Uint8Array,
    TextEncoder,
    TextDecoder,
    Set,
    Map,
    Promise,
    Number,
    String,
    Array,
    Object,
    Math,
    parseInt,
    location: { origin },
    navigator: navigatorObj,
    caches: {
      open: async (name: string) => getOrCreateStore(name),
      keys: async () => Array.from(storeMap.keys()),
      delete: async (name: string) => storeMap.delete(name),
    },
    fetch: fetchMock,
    addEventListener: (type: string, cb: (event: unknown) => void) => {
      listeners.set(type, cb);
    },
    skipWaiting: vi.fn(),
    clients: { claim: vi.fn() },
  };
  ctx.self = ctx;

  const swPath = path.resolve(process.cwd(), 'public/sw.js');
  const swText = fs.readFileSync(swPath, 'utf8');
  vm.createContext(ctx);
  vm.runInContext(swText, ctx);

  async function dispatchActivate(): Promise<void> {
    const cb = listeners.get('activate');
    if (!cb) throw new Error('No activate listener');
    const pending: Array<Promise<unknown>> = [];
    cb({
      waitUntil: (p: Promise<unknown>) => pending.push(p),
    });
    await Promise.all(pending);
  }

  async function dispatchMessage(data: unknown): Promise<void> {
    const cb = listeners.get('message');
    if (!cb) throw new Error('No message listener');
    const pending: Array<Promise<unknown>> = [];
    cb({
      data,
      waitUntil: (p: Promise<unknown>) => pending.push(p),
    });
    await Promise.all(pending);
  }

  async function dispatchFetch(
    url: string,
    init?: { method?: string; headers?: Record<string, string>; mode?: RequestMode },
  ): Promise<{ intercepted: boolean; response?: Response }> {
    const cb = listeners.get('fetch');
    if (!cb) throw new Error('No fetch listener');
    let respondedWith: Promise<Response> | null = null;
    const pending: Array<Promise<unknown>> = [];
    const req = new Request(url, {
      method: init?.method ?? 'GET',
      mode: init?.mode === 'navigate' ? 'cors' : (init?.mode ?? 'cors'),
      headers: init?.headers,
    });
    if (init?.mode === 'navigate') {
      Object.defineProperty(req, 'mode', {
        configurable: true,
        get: () => 'navigate',
      });
    }
    cb({
      request: req,
      respondWith: (p: Promise<Response>) => {
        respondedWith = p;
      },
      waitUntil: (p: Promise<unknown>) => {
        pending.push(p);
      },
    });
    if (!respondedWith) {
      return { intercepted: false };
    }
    const response = await respondedWith;
    await Promise.all(pending);
    return { intercepted: true, response };
  }

  return {
    storeMap,
    fetchMock,
    navigatorObj,
    dispatchActivate,
    dispatchMessage,
    dispatchFetch,
  };
}

describe('public/sw.js PWA Media Cache, R2 Cross-Origin & Bounded Eviction', () => {
  it('cleans up legacy ict-prep3-media-v1 on activate while keeping ict-prep3-media-v2', async () => {
    const harness = createSwHarness({
      initialCaches: {
        'ict-prep3-media-v1': { '/media/old.mp4': new Response('old') },
        'ict-prep3-media-v2': { '/media/new.mp4': new Response('new') },
      },
    });

    await harness.dispatchActivate();
    expect(harness.storeMap.has('ict-prep3-media-v1')).toBe(false);
    expect(harness.storeMap.has('ict-prep3-media-v2')).toBe(true);
  });

  it('caches and serves cross-origin R2 media URLs without stripping origin, including online 206 background full-fetch', async () => {
    const r2VideoUrl = 'https://cdn-r2.seraj.example/video-11-1.mp4';
    const r2AudioUrl = 'https://cdn-r2.seraj.example/audio-11-1.mp3';

    const harness = createSwHarness({
      fetchImpl: async (input) => {
        const reqUrl = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        const reqHeaders = input instanceof Request ? input.headers : new Headers();
        if (reqUrl === r2AudioUrl) {
          return new Response('audio-full-bytes', {
            status: 200,
            headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': '16' },
          });
        }
        if (reqUrl === r2VideoUrl && reqHeaders.get('range')) {
          return new Response('video', {
            status: 206,
            headers: {
              'Content-Type': 'video/mp4',
              'Content-Range': 'bytes 0-4/15',
            },
          });
        }
        if (reqUrl === r2VideoUrl) {
          return new Response('video-full-data', {
            status: 200,
            headers: { 'Content-Type': 'video/mp4', 'Content-Length': '15' },
          });
        }
        return new Response('not-found', { status: 404 });
      },
    });

    // 1. Online 200 cross-origin audio caches under full URL
    const audioRes = await harness.dispatchFetch(r2AudioUrl);
    expect(audioRes.intercepted).toBe(true);
    expect(audioRes.response?.status).toBe(200);
    const mediaStore = harness.storeMap.get('ict-prep3-media-v2');
    expect(mediaStore?.entries.has(r2AudioUrl)).toBe(true);
    expect(mediaStore?.entries.has('/audio-11-1.mp3')).toBe(false);

    // 2. Online 206 cross-origin video warms cache by fetching full URL (preserving origin!)
    const videoRangeRes = await harness.dispatchFetch(r2VideoUrl, {
      headers: { range: 'bytes=0-4' },
    });
    expect(videoRangeRes.intercepted).toBe(true);
    expect(videoRangeRes.response?.status).toBe(206);
    expect(mediaStore?.entries.has(r2VideoUrl)).toBe(true);

    const fetchedUrls = harness.fetchMock.mock.calls.map(([arg]) =>
      typeof arg === 'string' ? arg : arg instanceof URL ? arg.href : arg.url,
    );
    expect(fetchedUrls).toEqual([r2AudioUrl, r2VideoUrl, r2VideoUrl]);

    // 3. Offline playback serves the cached cross-origin R2 video with Range 206
    harness.navigatorObj.onLine = false;
    const offlineRangeRes = await harness.dispatchFetch(r2VideoUrl, {
      headers: { range: 'bytes=6-9' },
    });
    expect(offlineRangeRes.intercepted).toBe(true);
    expect(offlineRangeRes.response?.status).toBe(206);
    expect(offlineRangeRes.response?.headers.get('Content-Range')).toBe('bytes 6-9/15');
    expect(await offlineRangeRes.response?.text()).toBe('full');
  });

  it('caches cross-origin images via CACHE_STATION_MEDIA and serves them offline', async () => {
    const posterUrl = 'https://cdn-r2.seraj.example/infographic-11-1.png';
    const harness = createSwHarness({
      fetchImpl: async (input) => {
        const reqUrl = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (reqUrl === posterUrl) {
          return new Response('PNG_BYTES', {
            status: 200,
            headers: { 'Content-Type': 'image/png', 'Content-Length': '9' },
          });
        }
        return new Response('missing', { status: 404 });
      },
    });

    await harness.dispatchMessage({
      type: 'CACHE_STATION_MEDIA',
      urls: [posterUrl],
    });

    const mediaStore = harness.storeMap.get('ict-prep3-media-v2');
    expect(mediaStore?.entries.has(posterUrl)).toBe(true);

    harness.navigatorObj.onLine = false;
    const offlinePoster = await harness.dispatchFetch(posterUrl);
    expect(offlinePoster.intercepted).toBe(true);
    expect(offlinePoster.response?.status).toBe(200);
    expect(await offlinePoster.response?.text()).toBe('PNG_BYTES');
  });

  it('streams bounded Range 206 slices and cancels reader early, returning 416 for invalid ranges', async () => {
    const videoUrl = 'https://zaty.example/media/video-1-1.mp4';
    const cancelMock = vi.fn(async () => undefined);
    let chunksPulled = 0;

    // 5 chunks of 10 bytes = 50 bytes total; request bytes 5-14 should cancel early before pulling all 5 chunks
    const createChunkedResponse = () => {
      chunksPulled = 0;
      const chunkedBody = new ReadableStream({
        pull(controller) {
          chunksPulled += 1;
          if (chunksPulled === 1) {
            controller.enqueue(new TextEncoder().encode('0123456789'));
          } else if (chunksPulled === 2) {
            controller.enqueue(new TextEncoder().encode('ABCDEFGHIJ'));
          } else if (chunksPulled <= 5) {
            controller.enqueue(new TextEncoder().encode('abcdefghij'));
          } else {
            controller.close();
          }
        },
        cancel: cancelMock,
      });

      return new Response(chunkedBody, {
        status: 200,
        headers: {
          'Content-Type': 'video/mp4',
          'Content-Length': '50',
        },
      });
    };

    const harness = createSwHarness({
      onLine: false,
      initialCaches: {
        'ict-prep3-media-v2': {
          '/media/video-1-1.mp4': createChunkedResponse,
        },
      },
    });

    const partial = await harness.dispatchFetch(videoUrl, {
      headers: { range: 'bytes=5-14' },
    });
    expect(partial.intercepted).toBe(true);
    expect(partial.response?.status).toBe(206);
    expect(partial.response?.headers.get('Content-Range')).toBe('bytes 5-14/50');
    expect(partial.response?.headers.get('Content-Length')).toBe('10');
    expect(await partial.response?.text()).toBe('56789ABCDE');
    expect(cancelMock).toHaveBeenCalled();
    expect(chunksPulled).toBeLessThan(5);

    // Out-of-bounds range -> 416
    const invalidRange = await harness.dispatchFetch(videoUrl, {
      headers: { range: 'bytes=99-120' },
    });
    expect(invalidRange.response?.status).toBe(416);
    expect(invalidRange.response?.headers.get('Content-Range')).toBe('bytes */50');
  });

  it('falls back cleanly to blob/arrayBuffer slicing when Content-Length is omitted', async () => {
    const audioUrl = 'https://zaty.example/media/podcast-1.mp3';
    const harness = createSwHarness({
      onLine: false,
      initialCaches: {
        'ict-prep3-media-v2': {
          '/media/podcast-1.mp3': new Response('HelloSerajAudio', {
            status: 200,
            headers: { 'Content-Type': 'audio/mpeg' },
          }),
        },
      },
    });

    const suffix = await harness.dispatchFetch(audioUrl, {
      headers: { range: 'bytes=-5' },
    });
    expect(suffix.response?.status).toBe(206);
    expect(suffix.response?.headers.get('Content-Range')).toBe('bytes 10-14/15');
    expect(await suffix.response?.text()).toBe('Audio');
  });

  it('falls back to 200 full response for malformed or multi-range Range headers', async () => {
    const streamVideoUrl = 'https://zaty.example/media/video-range-fallback.mp4';
    const blobAudioUrl = 'https://zaty.example/media/audio-range-fallback.mp3';

    const harness = createSwHarness({
      onLine: false,
      initialCaches: {
        'ict-prep3-media-v2': {
          '/media/video-range-fallback.mp4': () =>
            new Response('0123456789abcdefghij', {
              status: 200,
              headers: { 'Content-Type': 'video/mp4', 'Content-Length': '20' },
            }),
          '/media/audio-range-fallback.mp3': () =>
            new Response('HelloSerajAudio', {
              status: 200,
              headers: { 'Content-Type': 'audio/mpeg' },
            }),
        },
      },
    });

    for (const badRange of ['bytes=0-abc', 'bytes=0-1, 4-5']) {
      const streamRes = await harness.dispatchFetch(streamVideoUrl, {
        headers: { range: badRange },
      });
      expect(streamRes.intercepted).toBe(true);
      expect(streamRes.response?.status).toBe(200);
      expect(streamRes.response?.headers.get('Content-Range')).toBeNull();
      expect(await streamRes.response?.text()).toBe('0123456789abcdefghij');

      const blobRes = await harness.dispatchFetch(blobAudioUrl, {
        headers: { range: badRange },
      });
      expect(blobRes.intercepted).toBe(true);
      expect(blobRes.response?.status).toBe(200);
      expect(blobRes.response?.headers.get('Content-Range')).toBeNull();
      expect(await blobRes.response?.text()).toBe('HelloSerajAudio');
    }
  });

  it('enforces bounded LRU entry count (24) and byte cap (120 MiB) eviction', async () => {
    // 1. Entry cap (24): touch entry 1 so entry 2 becomes oldest and gets evicted when 25th arrives
    const entryHarness = createSwHarness({
      fetchImpl: async (input) => {
        const reqUrl = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        return new Response(`body:${reqUrl}`, {
          status: 200,
          headers: { 'Content-Type': 'video/mp4', 'Content-Length': '100' },
        });
      },
    });

    for (let i = 1; i <= 24; i += 1) {
      await entryHarness.dispatchFetch(`https://zaty.example/media/v${i}.mp4`);
    }

    // Touch v1 offline so v2 becomes least recently used
    entryHarness.navigatorObj.onLine = false;
    const hitV1 = await entryHarness.dispatchFetch('https://zaty.example/media/v1.mp4');
    expect(hitV1.response?.status).toBe(200);

    // Fetch v25 online -> should evict v2 (not v1!)
    entryHarness.navigatorObj.onLine = true;
    await entryHarness.dispatchFetch('https://zaty.example/media/v25.mp4');

    const store = entryHarness.storeMap.get('ict-prep3-media-v2')!;
    expect(store.entries.size).toBe(24);
    expect(store.entries.has('/media/v1.mp4')).toBe(true);
    expect(store.entries.has('/media/v2.mp4')).toBe(false);
    expect(store.entries.has('/media/v25.mp4')).toBe(true);

    // 2. Byte cap (120 MiB): three 50 MiB entries = 150 MiB -> oldest gets evicted leaving <= 120 MiB
    const fiftyMb = String(50 * 1024 * 1024);
    const byteHarness = createSwHarness({
      fetchImpl: async () =>
        new Response('stub', {
          status: 200,
          headers: { 'Content-Type': 'video/mp4', 'Content-Length': fiftyMb },
        }),
    });

    await byteHarness.dispatchFetch('https://r2.seraj.example/big1.mp4');
    await byteHarness.dispatchFetch('https://r2.seraj.example/big2.mp4');
    await byteHarness.dispatchFetch('https://r2.seraj.example/big3.mp4');

    const byteStore = byteHarness.storeMap.get('ict-prep3-media-v2')!;
    expect(byteStore.entries.has('https://r2.seraj.example/big1.mp4')).toBe(false);
    expect(byteStore.entries.has('https://r2.seraj.example/big2.mp4')).toBe(true);
    expect(byteStore.entries.has('https://r2.seraj.example/big3.mp4')).toBe(true);
  });

  it('never intercepts /api/ routes or third-party analytics/fonts hosts even on .mp4 paths', async () => {
    const harness = createSwHarness({
      fetchImpl: async () =>
        new Response('control-video', {
          status: 200,
          headers: { 'Content-Type': 'video/mp4', 'Content-Length': '13' },
        }),
    });
    const skippedUrls = [
      'https://zaty.example/api/sync',
      'https://app.posthog.com/e/?ip=1',
      'https://o123.ingest.sentry.io/media/video-1-1.mp4',
      'https://bam.nr-data.net/1/abc',
      'https://fonts.googleapis.com/css2?family=Cairo',
      'https://fonts.gstatic.com/s/cairo/v1.woff2',
    ];

    for (const url of skippedUrls) {
      const res = await harness.dispatchFetch(url);
      expect(res.intercepted).toBe(false);
    }
    expect(harness.fetchMock).not.toHaveBeenCalled();

    const controlRes = await harness.dispatchFetch('https://zaty.example/media/video-1-1.mp4');
    expect(controlRes.intercepted).toBe(true);
    expect(controlRes.response?.status).toBe(200);
  });

  it('skips duplicate network fetches in CACHE_STATION_MEDIA when URLs are already in MEDIA_CACHE', async () => {
    const cachedLocal = '/media/video-1-1.mp4';
    const cachedRemote = 'https://cdn-r2.seraj.example/infographic-1-1.png';
    const uncachedLocal = '/media/caption-1-1.vtt';

    const harness = createSwHarness({
      initialCaches: {
        'ict-prep3-media-v2': {
          [cachedLocal]: new Response('cached-video', {
            status: 200,
            headers: { 'Content-Type': 'video/mp4', 'Content-Length': '12' },
          }),
          [cachedRemote]: new Response('cached-png', {
            status: 200,
            headers: { 'Content-Type': 'image/png', 'Content-Length': '10' },
          }),
        },
      },
      fetchImpl: async (input) => {
        const u = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (u.endsWith(uncachedLocal)) {
          return new Response('WEBVTT\n\n00:00:00.000 --> 00:00:02.000\nأهلا', {
            status: 200,
            headers: { 'Content-Type': 'text/vtt' },
          });
        }
        return new Response('unexpected', { status: 500 });
      },
    });

    await harness.dispatchMessage({
      type: 'CACHE_STATION_MEDIA',
      urls: [cachedLocal, cachedRemote, uncachedLocal, uncachedLocal],
    });

    const fetchedUrls = harness.fetchMock.mock.calls.map(([arg]) =>
      typeof arg === 'string' ? arg : arg instanceof URL ? arg.href : arg.url,
    );
    expect(fetchedUrls).toEqual(['https://zaty.example/media/caption-1-1.vtt']);
    expect(harness.storeMap.get('ict-prep3-media-v2')?.entries.has(uncachedLocal)).toBe(true);
  });

  it('serves same-origin /media/*.png cached in MEDIA_CACHE offline and cache-first online while keeping SHELL_CACHE precache working', async () => {
    const harness = createSwHarness({
      onLine: true,
      initialCaches: {
        'ict-prep3-media-v2': {
          '/media/infographic-10-1.png': () =>
            new Response('MEDIA_PNG_BYTES', {
              status: 200,
              headers: { 'Content-Type': 'image/png', 'Content-Length': '15' },
            }),
        },
        'ict-prep3-shell-v2': {
          '/media/robot-puzzle.png': () =>
            new Response('SHELL_ROBOT_PNG', {
              status: 200,
              headers: { 'Content-Type': 'image/png', 'Content-Length': '15' },
            }),
        },
      },
    });

    // Online: serves /media/infographic-10-1.png from MEDIA_CACHE without hitting network
    const onlineImg = await harness.dispatchFetch('https://zaty.example/media/infographic-10-1.png');
    expect(onlineImg.intercepted).toBe(true);
    expect(onlineImg.response?.status).toBe(200);
    expect(await onlineImg.response?.text()).toBe('MEDIA_PNG_BYTES');
    expect(harness.fetchMock).not.toHaveBeenCalled();

    // Offline: serves both MEDIA_CACHE station PNG and SHELL_CACHE precached robot PNG
    harness.navigatorObj.onLine = false;
    const offlineMediaImg = await harness.dispatchFetch('https://zaty.example/media/infographic-10-1.png');
    expect(offlineMediaImg.response?.status).toBe(200);
    expect(await offlineMediaImg.response?.text()).toBe('MEDIA_PNG_BYTES');

    const offlineRobotImg = await harness.dispatchFetch('https://zaty.example/media/robot-puzzle.png');
    expect(offlineRobotImg.response?.status).toBe(200);
    expect(await offlineRobotImg.response?.text()).toBe('SHELL_ROBOT_PNG');
  });

  it('persists allowedMediaOrigins across SW restarts via meta cache', async () => {
    const cdnPoster = 'https://cdn-restart.seraj.example/infographic-12-1.png';
    const harness1 = createSwHarness();
    await harness1.dispatchMessage({
      type: 'REGISTER_MEDIA_ORIGIN',
      url: 'https://cdn-restart.seraj.example/video-12-1.mp4',
    });

    const shellEntries1 = Object.fromEntries(
      harness1.storeMap.get('ict-prep3-shell-v2')?.entries.entries() ?? [],
    );
    expect(shellEntries1['/__seraj_media_origins__']).toBeDefined();

    // Simulate fresh SW worker startup sharing persisted Cache Storage
    const harness2 = createSwHarness({
      initialCaches: {
        'ict-prep3-shell-v2': shellEntries1,
      },
      fetchImpl: async (input) => {
        const u = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (u === cdnPoster) {
          return new Response('CDN_PNG_OK', {
            status: 200,
            headers: { 'Content-Type': 'image/png', 'Content-Length': '10' },
          });
        }
        return new Response('missing', { status: 404 });
      },
    });

    // Online fetch after restart recognizes persisted origin and caches image in MEDIA_CACHE
    const onlineRes = await harness2.dispatchFetch(cdnPoster);
    expect(onlineRes.intercepted).toBe(true);
    expect(onlineRes.response?.status).toBe(200);
    expect(harness2.storeMap.get('ict-prep3-media-v2')?.entries.has(cdnPoster)).toBe(true);

    // Offline fetch serves persisted origin's cached image cleanly
    harness2.navigatorObj.onLine = false;
    const offlineRes = await harness2.dispatchFetch(cdnPoster);
    expect(offlineRes.response?.status).toBe(200);
    expect(await offlineRes.response?.text()).toBe('CDN_PNG_OK');
  });

  it('serves pre-cached station media cache-first while online without re-fetching over network', async () => {
    const videoUrl = 'https://zaty.example/media/saved-lesson.mp4';
    const harness = createSwHarness({
      onLine: true,
      initialCaches: {
        'ict-prep3-media-v2': {
          '/media/saved-lesson.mp4': () =>
            new Response('0123456789', {
              status: 200,
              headers: { 'Content-Type': 'video/mp4', 'Content-Length': '10' },
            }),
        },
      },
    });

    const fullRes = await harness.dispatchFetch(videoUrl);
    expect(fullRes.response?.status).toBe(200);
    expect(await fullRes.response?.text()).toBe('0123456789');

    const rangeRes = await harness.dispatchFetch(videoUrl, {
      headers: { range: 'bytes=2-5' },
    });
    expect(rangeRes.response?.status).toBe(206);
    expect(await rangeRes.response?.text()).toBe('2345');
    expect(harness.fetchMock).not.toHaveBeenCalled();
  });

  it('deduplicates concurrent 206 background full-fetches via inFlightMediaCaches', async () => {
    const videoUrl = 'https://cdn-r2.seraj.example/concurrent-video.mp4';
    let fullFetchCount = 0;
    let rangeFetchCount = 0;

    const harness = createSwHarness({
      onLine: true,
      fetchImpl: async (input) => {
        const headers = input instanceof Request ? input.headers : new Headers();
        if (headers.get('range')) {
          rangeFetchCount += 1;
          return new Response('PART', {
            status: 206,
            headers: { 'Content-Type': 'video/mp4', 'Content-Range': 'bytes 0-3/12' },
          });
        }
        fullFetchCount += 1;
        await new Promise((resolve) => setTimeout(resolve, 20));
        return new Response('0123456789AB', {
          status: 200,
          headers: { 'Content-Type': 'video/mp4', 'Content-Length': '12' },
        });
      },
    });

    const [res1, res2] = await Promise.all([
      harness.dispatchFetch(videoUrl, { headers: { range: 'bytes=0-3' } }),
      harness.dispatchFetch(videoUrl, { headers: { range: 'bytes=4-7' } }),
    ]);

    expect(res1.response?.status).toBe(206);
    expect(res2.response?.status).toBe(206);
    expect(rangeFetchCount).toBe(2);
    expect(fullFetchCount).toBe(1);
    expect(harness.storeMap.get('ict-prep3-media-v2')?.entries.has(videoUrl)).toBe(true);
  });

  it('resolves offline navigate fallback chain: PAGES_CACHE -> SHELL_CACHE -> Arabic 503 HTML', async () => {
    const harness = createSwHarness({
      onLine: false,
      initialCaches: {
        'ict-prep3-pages-v3': {
          '/lesson/1.1': new Response('<html>Cached Lesson 1.1</html>', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'ict-prep3-shell-v2': {
          '/': new Response('<html>Cached Home Shell</html>', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
      },
    });

    // 1. Exact page in PAGES_CACHE
    const pageHit = await harness.dispatchFetch('https://zaty.example/lesson/1.1', {
      mode: 'navigate',
    });
    expect(pageHit.response?.status).toBe(200);
    expect(await pageHit.response?.text()).toContain('Cached Lesson 1.1');

    // 2. Page missing in PAGES_CACHE -> falls back to SHELL_CACHE '/'
    const shellHit = await harness.dispatchFetch('https://zaty.example/lesson/1.2', {
      mode: 'navigate',
    });
    expect(shellHit.response?.status).toBe(200);
    expect(await shellHit.response?.text()).toContain('Cached Home Shell');

    // 3. Neither cache has entry -> Arabic 503 HTML (also when online fetch rejects)
    const emptyHarness = createSwHarness({
      onLine: true,
      fetchImpl: async () => {
        throw new TypeError('Network unreachable');
      },
    });
    const fallback503 = await emptyHarness.dispatchFetch('https://zaty.example/lesson/1.3', {
      mode: 'navigate',
    });
    expect(fallback503.response?.status).toBe(503);
    expect(await fallback503.response?.text()).toContain('أنت بدون إنترنت حاليًا');
  });

  it('returns 503 cleanly for uncached cross-origin image failures without rejecting unhandled', async () => {
    const externalImg = 'https://other-cdn.example/poster.png';
    const offlineHarness = createSwHarness({ onLine: false });
    const offlineRes = await offlineHarness.dispatchFetch(externalImg);
    expect(offlineRes.intercepted).toBe(true);
    expect(offlineRes.response?.status).toBe(503);

    const failingOnlineHarness = createSwHarness({
      onLine: true,
      fetchImpl: async () => {
        throw new TypeError('Failed to fetch');
      },
    });
    const failedRes = await failingOnlineHarness.dispatchFetch(externalImg);
    expect(failedRes.intercepted).toBe(true);
    expect(failedRes.response?.status).toBe(503);
  });

  it('never returns cached HTML pathname fallback for offline RSC flight requests', async () => {
    const harness = createSwHarness({
      onLine: false,
      initialCaches: {
        'ict-prep3-pages-v3': {
          '/lesson/1.1': new Response('<html>Cached HTML</html>', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
      },
    });

    const rscMiss = await harness.dispatchFetch('https://zaty.example/lesson/1.1?_rsc=abc', {
      headers: { RSC: '1' },
    });
    expect(rscMiss.intercepted).toBe(true);
    expect(rscMiss.response?.status).toBe(503);

    const htmlHit = await harness.dispatchFetch('https://zaty.example/lesson/1.1?_rsc=abc');
    expect(htmlHit.intercepted).toBe(true);
    expect(htmlHit.response?.status).toBe(200);
  });
});
