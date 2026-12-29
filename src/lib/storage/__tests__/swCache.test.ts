import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { describe, expect, it, vi } from 'vitest';

const SHELL_CACHE = 'zaty-shell-v5';
const PAGES_CACHE = 'zaty-pages-v24';
const MEDIA_CACHE = 'zaty-media-v4';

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
  const postedMessages: unknown[] = [];

  const getOrCreateStore = (name: string): MockCacheStore => {
    let store = storeMap.get(name);
    if (!store) {
      const entries = new Map<string, Response | (() => Response)>();
      const toKey = (k: string | Request) => (typeof k === 'string' ? k : k.url);
      store = {
        entries,
        match: async (k) => {
          const rawKey = toKey(k);
          let hit = entries.get(rawKey);
          if (!hit && rawKey.startsWith(origin)) {
            hit = entries.get(rawKey.slice(origin.length));
          }
          if (!hit && rawKey.startsWith('/')) {
            hit = entries.get(`${origin}${rawKey}`);
          }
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
          entries.set(typeof req === 'string' ? req : new URL(r.url).pathname, res);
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

  const SwRequest = class extends Request {
    constructor(input: RequestInfo | URL, init?: RequestInit) {
      const resolved =
        typeof input === 'string' && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(input)
          ? new URL(input, origin).href
          : input;
      super(resolved, init);
    }
  };

  const ctx: Record<string, unknown> = {
    URL,
    Request: SwRequest,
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
    clients: {
      claim: vi.fn(),
      matchAll: vi.fn(async () => [
        {
          postMessage: (msg: unknown) => {
            postedMessages.push(msg);
          },
        },
      ]),
    },
  };
  ctx.self = ctx;

  const swPath = path.resolve(process.cwd(), 'public/sw.js');
  const swText = fs.readFileSync(swPath, 'utf8');
  vm.createContext(ctx);
  vm.runInContext(swText, ctx);

  async function dispatchInstall(): Promise<void> {
    const cb = listeners.get('install');
    if (!cb) throw new Error('No install listener');
    const pending: Array<Promise<unknown>> = [];
    cb({
      waitUntil: (p: Promise<unknown>) => pending.push(p),
    });
    await Promise.all(pending);
  }

  async function dispatchActivate(): Promise<void> {
    const cb = listeners.get('activate');
    if (!cb) throw new Error('No activate listener');
    const pending: Array<Promise<unknown>> = [];
    cb({
      waitUntil: (p: Promise<unknown>) => pending.push(p),
    });
    await Promise.all(pending);
  }

  async function dispatchMessage(
    data: unknown,
    source?: { postMessage: (msg: unknown) => void },
  ): Promise<void> {
    const cb = listeners.get('message');
    if (!cb) throw new Error('No message listener');
    const pending: Array<Promise<unknown>> = [];
    cb({
      data,
      source: source ?? {
        postMessage: (msg: unknown) => {
          postedMessages.push(msg);
        },
      },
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
    swText,
    storeMap,
    fetchMock,
    navigatorObj,
    dispatchInstall,
    dispatchActivate,
    dispatchMessage,
    dispatchFetch,
    postedMessages,
  };
}

describe('public/sw.js Phase 1 PWA Shell, Cache-on-demand Media & Range 206', () => {
  it('precaches Phase 1 Science routes and Skulpt without heavy .mp3/.mp4 or deleted legacy ICT assets', async () => {
    const harness = createSwHarness({
      fetchImpl: async () => new Response('precache-ok', { status: 200 }),
    });

    await harness.dispatchInstall();
    const shellStore = harness.storeMap.get(SHELL_CACHE);
    expect(shellStore).toBeDefined();

    const cachedUrls = Array.from(shellStore!.entries.keys());
    expect(cachedUrls).toEqual(
      expect.arrayContaining([
        '/',
        '/review',
        '/exam',
        '/progress',
        '/lesson/prep3-term1-science/sci-p3t1-u1-l1',
        '/lesson/prep3-term1-science/sci-p3t1-u1-l2',
        '/lesson/prep3-term1-science/sci-p3t1-u1-l3',
        '/lesson/prep3-term1-science/sci-p3t1-u2-l1',
        '/lesson/prep3-term1-science/sci-p3t1-u2-l2',
        '/lesson/prep3-term1-science/sci-p3t1-u2-l3',
        '/lesson/prep3-term1-ict/ict-p3t1-u1-l1',
        '/lesson/prep3-term1-ict/ict-p3t1-u1-l2',
        '/lesson/prep3-term1-ict/ict-p3t1-u1-l3',
        '/lesson/prep3-term1-ict/ict-p3t1-u1-l4',
        '/lesson/prep3-term1-ict/ict-p3t1-u1-l5',
        '/lesson/prep3-term1-ict/ict-p3t1-u2-l1',
        '/lesson/prep3-term1-ict/ict-p3t1-u2-l2',
        '/lesson/prep3-term1-ict/ict-p3t1-u2-l3',
        '/lesson/prep3-term1-ict/ict-p3t1-u2-l4',
        '/lesson/prep3-term1-social/soc-p3t1-u1-l1',
        '/lesson/prep3-term1-social/soc-p3t1-u1-l2',
        '/lesson/prep3-term1-social/soc-p3t1-u1-l3',
        '/lesson/prep3-term1-social/soc-p3t1-u2-l1',
        '/lesson/prep3-term1-social/soc-p3t1-u2-l2',
        '/lesson/prep3-term1-social/soc-p3t1-u2-l3',
        '/lesson/prep3-term1-social/soc-p3t1-u3-l1',
        '/lesson/prep3-term1-social/soc-p3t1-u3-l2',
        '/lesson/prep3-term1-social/soc-p3t1-u3-l3',
        '/lesson/prep3-term1-social/soc-p3t1-u4-l1',
        '/lesson/prep3-term1-social/soc-p3t1-u4-l2',
        '/lesson/prep3-term1-math/math-p3t1-u1-l1',
        '/lesson/prep3-term1-math/math-p3t1-u1-l2',
        '/lesson/prep3-term1-math/math-p3t1-u2-l1',
        '/lesson/prep3-term1-math/math-p3t1-u2-l2',
        '/lesson/prep3-term1-math/math-p3t1-u2-l3',
        '/lesson/prep3-term1-math/math-p3t1-u2-l4',
        '/lesson/prep3-term1-math/math-p3t1-u2-l5',
        '/lesson/prep3-term1-arabic/ar-p3t1-u1-l1',
        '/lesson/prep3-term1-arabic/ar-p3t1-u1-l2',
        '/lesson/prep3-term1-arabic/ar-p3t1-u1-l3',
        '/lesson/prep3-term1-arabic/ar-p3t1-u1-l4',
        '/lesson/prep3-term1-arabic/ar-p3t1-u2-l1',
        '/lesson/prep3-term1-arabic/ar-p3t1-u2-l2',
        '/lesson/prep3-term1-arabic/ar-p3t1-u2-l3',
        '/lesson/prep3-term1-arabic/ar-p3t1-u2-l4',
        '/lesson/prep3-term1-arabic/ar-p3t1-u3-l1',
        '/lesson/prep3-term1-arabic/ar-p3t1-u3-l2',
        '/lesson/prep3-term1-arabic/ar-p3t1-u3-l3',
        '/lesson/prep3-term1-arabic/ar-p3t1-u3-l4',
        '/lesson/prep3-term1-english/en-p3t1-start-l1',
        '/lesson/prep3-term1-english/en-p3t1-u1-l1',
        '/lesson/prep3-term1-english/en-p3t1-u1-l2',
        '/lesson/prep3-term1-english/en-p3t1-u2-l1',
        '/lesson/prep3-term1-english/en-p3t1-u2-l2',
        '/lesson/prep3-term1-english/en-p3t1-u3-l1',
        '/lesson/prep3-term1-english/en-p3t1-u3-l2',
        '/lesson/prep3-term1-english/en-p3t1-u4-l1',
        '/lesson/prep3-term1-english/en-p3t1-u4-l2',
        '/lesson/prep3-term1-english/en-p3t1-u5-l1',
        '/lesson/prep3-term1-english/en-p3t1-u5-l2',
        '/lesson/prep3-term1-english/en-p3t1-u6-l1',
        '/lesson/prep3-term1-english/en-p3t1-u6-l2',
        '/lesson/prep3-term1-english/en-p3t1-rev1-l1',
        '/lesson/prep3-term1-english/en-p3t1-rev2-l1',
        '/manifest.webmanifest',
        '/icon.svg',
        '/vendor/skulpt/skulpt.min.js',
        '/vendor/skulpt/skulpt-stdlib.js',
        '/workers/skulpt-worker.js',
      ]),
    );

    // Stay strictly below MAX_PAGES_CACHE_ENTRIES (260) and deduplicate PRECACHE_URLS
    expect(cachedUrls.length).toBeLessThan(260);
    expect(new Set(cachedUrls).size).toBe(cachedUrls.length);

    // Must never auto-precache heavy .mp3/.mp4 or removed legacy robot PNGs
    expect(cachedUrls.some((u) => /\.(mp3|mp4|webm)$/i.test(u))).toBe(false);
    expect(cachedUrls.some((u) => /robot-(puzzle|path|shield)\.png/i.test(u))).toBe(false);
  });

  it('cleans up legacy caches on activate while keeping zaty-shell-v5, zaty-pages-v24, and zaty-media-v4', async () => {
    const harness = createSwHarness({
      initialCaches: {
        'ict-prep3-media-v1': { '/media/old.mp4': new Response('old') },
        'ict-prep3-media-v2': { '/media/old2.mp4': new Response('old2') },
        'ict-prep3-shell-v2': { '/': new Response('old-shell') },
        'ict-prep3-pages-v3': { '/lesson/1.1': new Response('old-page') },
        'zaty-shell-v3': { '/': new Response('v3-shell') },
        'zaty-shell-v4': { '/': new Response('v4-shell') },
        'zaty-pages-v4': { '/review': new Response('v4-page') },
        'zaty-pages-v5': { '/exam': new Response('v5-page') },
        'zaty-pages-v6': { '/lesson/prep3-term1-ict/ict-p3t1-u1-l5': new Response('v6-page') },
        'zaty-pages-v7': { '/lesson/prep3-term1-ict/ict-p3t1-u2-l4': new Response('v7-page') },
        'zaty-pages-v8': { '/lesson/prep3-term1-social/soc-p3t1-u1-l3': new Response('v8-page') },
        'zaty-pages-v9': { '/lesson/prep3-term1-social/soc-p3t1-u2-l3': new Response('v9-page') },
        'zaty-pages-v10': { '/lesson/prep3-term1-social/soc-p3t1-u3-l3': new Response('v10-page') },
        'zaty-pages-v11': { '/lesson/prep3-term1-social/soc-p3t1-u4-l2': new Response('v11-page') },
        'zaty-pages-v12': { '/lesson/prep3-term1-math/math-p3t1-u1-l2': new Response('v12-page') },
        'zaty-pages-v13': { '/lesson/prep3-term1-math/math-p3t1-u2-l5': new Response('v13-page') },
        'zaty-pages-v14': { '/lesson/prep3-term1-math/math-p3t1-u3-l3': new Response('v14-page') },
        'zaty-pages-v15': { '/lesson/prep3-term1-math/math-p3t1-u3-l7': new Response('v15-page') },
        'zaty-pages-v16': { '/lesson/prep3-term1-math/math-p3t1-u1-l2': new Response('v16-page') },
        'zaty-pages-v17': { '/lesson/prep3-term1-math/math-p3t1-u2-l1': new Response('v17-page') },
        'zaty-pages-v18': { '/lesson/prep3-term1-math/math-p3t1-u3-l1': new Response('v18-page') },
        'zaty-pages-v19': { '/lesson/prep3-term1-math/math-p3t1-u4-l1': new Response('v19-page') },
        'zaty-pages-v20': { '/lesson/prep3-term1-math/math-p3t1-u3-l3': new Response('v20-page') },
        'zaty-pages-v21': { '/lesson/prep3-term1-math/math-p3t1-u4-l1': new Response('v21-page') },
        'zaty-pages-v22': { '/lesson/prep3-term1-social/soc-p3t1-u4-l2': new Response('v22-page') },
        'zaty-pages-v23': { '/lesson/prep3-term1-social/soc-p3t1-u4-l2': new Response('v23-page') },
        'zaty-media-v3': { '/media/science/u1/summary-l1.mp3': new Response('v3-audio') },
        [SHELL_CACHE]: { '/': new Response('new-shell') },
        [PAGES_CACHE]: { '/lesson/prep3-term1-science/sci-p3t1-u1-l1': new Response('new-page') },
        [MEDIA_CACHE]: { '/media/science/u1/summary-l1.mp3': new Response('new-audio') },
      },
    });

    await harness.dispatchActivate();
    expect(harness.storeMap.has('ict-prep3-media-v1')).toBe(false);
    expect(harness.storeMap.has('ict-prep3-media-v2')).toBe(false);
    expect(harness.storeMap.has('ict-prep3-shell-v2')).toBe(false);
    expect(harness.storeMap.has('ict-prep3-pages-v3')).toBe(false);
    expect(harness.storeMap.has('zaty-shell-v3')).toBe(false);
    expect(harness.storeMap.has('zaty-shell-v4')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v4')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v5')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v6')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v7')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v8')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v9')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v10')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v11')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v12')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v13')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v14')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v15')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v16')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v17')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v18')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v19')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v20')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v21')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v22')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v23')).toBe(false);
    expect(harness.storeMap.has('zaty-media-v3')).toBe(false);
    expect(harness.storeMap.has(SHELL_CACHE)).toBe(true);
    expect(harness.storeMap.has(PAGES_CACHE)).toBe(true);
    expect(harness.storeMap.has(MEDIA_CACHE)).toBe(true);
  });

  it('supports CACHE_COURSE_MEDIA and legacy CACHE_STATION_MEDIA for Science Phase 1 assets and skips duplicates', async () => {
    const r2AudioUrl = 'https://cdn-r2.zaty.example/science/u1/summary-l1.mp3';
    const localCoverUrl = '/media/science/u1/cover-l1.png';
    const localVttUrl = '/media/science/u1/summary-l1.vtt';

    const harness = createSwHarness({
      initialCaches: {
        [MEDIA_CACHE]: {
          [localCoverUrl]: new Response('CACHED_COVER', {
            status: 200,
            headers: { 'Content-Type': 'image/png', 'Content-Length': '12' },
          }),
        },
      },
      fetchImpl: async (input) => {
        const reqUrl = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (reqUrl === r2AudioUrl) {
          return new Response('MP3_BYTES_16____', {
            status: 200,
            headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': '16' },
          });
        }
        if (reqUrl.endsWith(localVttUrl)) {
          return new Response('WEBVTT\n\n00:00:00.000 --> 00:00:02.000\nمرحبًا يا متعلم', {
            status: 200,
            headers: { 'Content-Type': 'text/vtt' },
          });
        }
        return new Response('missing', { status: 404 });
      },
    });

    await harness.dispatchMessage({
      type: 'CACHE_COURSE_MEDIA',
      urls: [localCoverUrl, r2AudioUrl, r2AudioUrl],
    });
    await harness.dispatchMessage({
      type: 'CACHE_STATION_MEDIA',
      urls: [localVttUrl],
    });

    const fetchedUrls = harness.fetchMock.mock.calls.map(([arg]) =>
      typeof arg === 'string' ? arg : arg instanceof URL ? arg.href : arg.url,
    );
    expect(fetchedUrls).toEqual([r2AudioUrl, `https://zaty.example${localVttUrl}`]);

    const mediaStore = harness.storeMap.get(MEDIA_CACHE);
    expect(mediaStore?.entries.has(localCoverUrl)).toBe(true);
    expect(mediaStore?.entries.has(r2AudioUrl)).toBe(true);
    expect(mediaStore?.entries.has(localVttUrl)).toBe(true);

    // Offline playback serves cached R2 audio and local VTT cleanly
    harness.navigatorObj.onLine = false;
    const offlineAudio = await harness.dispatchFetch(r2AudioUrl, {
      headers: { range: 'bytes=0-8' },
    });
    expect(offlineAudio.intercepted).toBe(true);
    expect(offlineAudio.response?.status).toBe(206);
    expect(offlineAudio.response?.headers.get('Content-Range')).toBe('bytes 0-8/16');
    expect(await offlineAudio.response?.text()).toBe('MP3_BYTES');
  });

  it('caches and serves cross-origin R2 media URLs including online 206 background full-fetch', async () => {
    const r2AudioUrl = 'https://cdn-r2.zaty.example/science/u1/summary-l2.mp3';

    const harness = createSwHarness({
      fetchImpl: async (input) => {
        const reqUrl = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        const reqHeaders = input instanceof Request ? input.headers : new Headers();
        if (reqUrl === r2AudioUrl && reqHeaders.get('range')) {
          return new Response('audio', {
            status: 206,
            headers: {
              'Content-Type': 'audio/mpeg',
              'Content-Range': 'bytes 0-4/15',
            },
          });
        }
        if (reqUrl === r2AudioUrl) {
          return new Response('audio-full-data', {
            status: 200,
            headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': '15' },
          });
        }
        return new Response('not-found', { status: 404 });
      },
    });

    const onlineRangeRes = await harness.dispatchFetch(r2AudioUrl, {
      headers: { range: 'bytes=0-4' },
    });
    expect(onlineRangeRes.intercepted).toBe(true);
    expect(onlineRangeRes.response?.status).toBe(206);
    expect(harness.storeMap.get(MEDIA_CACHE)?.entries.has(r2AudioUrl)).toBe(true);

    harness.navigatorObj.onLine = false;
    const offlineRangeRes = await harness.dispatchFetch(r2AudioUrl, {
      headers: { range: 'bytes=6-9' },
    });
    expect(offlineRangeRes.response?.status).toBe(206);
    expect(offlineRangeRes.response?.headers.get('Content-Range')).toBe('bytes 6-9/15');
    expect(await offlineRangeRes.response?.text()).toBe('full');
  });

  it('streams bounded Range 206 slices, falls back to blob/arrayBuffer without Content-Length, and returns 416 for invalid ranges', async () => {
    const audioUrl = 'https://zaty.example/media/science/u1/summary-l1.mp3';
    const cancelMock = vi.fn(async () => undefined);
    let chunksPulled = 0;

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
          'Content-Type': 'audio/mpeg',
          'Content-Length': '50',
        },
      });
    };

    const harness = createSwHarness({
      onLine: false,
      initialCaches: {
        [MEDIA_CACHE]: {
          '/media/science/u1/summary-l1.mp3': createChunkedResponse,
          '/media/science/u1/summary-l3.mp3': new Response('HelloZatyAudio!', {
            status: 200,
            headers: { 'Content-Type': 'audio/mpeg' },
          }),
        },
      },
    });

    const partial = await harness.dispatchFetch(audioUrl, {
      headers: { range: 'bytes=5-14' },
    });
    expect(partial.response?.status).toBe(206);
    expect(partial.response?.headers.get('Content-Range')).toBe('bytes 5-14/50');
    expect(partial.response?.headers.get('Content-Length')).toBe('10');
    expect(await partial.response?.text()).toBe('56789ABCDE');
    expect(cancelMock).toHaveBeenCalled();
    expect(chunksPulled).toBeLessThan(5);

    const invalidRange = await harness.dispatchFetch(audioUrl, {
      headers: { range: 'bytes=99-120' },
    });
    expect(invalidRange.response?.status).toBe(416);
    expect(invalidRange.response?.headers.get('Content-Range')).toBe('bytes */50');

    // Suffix range fallback without Content-Length
    const suffix = await harness.dispatchFetch(
      'https://zaty.example/media/science/u1/summary-l3.mp3',
      { headers: { range: 'bytes=-6' } },
    );
    expect(suffix.response?.status).toBe(206);
    expect(suffix.response?.headers.get('Content-Range')).toBe('bytes 9-14/15');
    expect(await suffix.response?.text()).toBe('Audio!');
  });

  it('persists REGISTER_MEDIA_ORIGIN across SW restarts via meta cache', async () => {
    const cdnPoster = 'https://cdn-restart.zaty.example/science/u1/mindmap-l1.png';
    const harness1 = createSwHarness();
    await harness1.dispatchMessage({
      type: 'REGISTER_MEDIA_ORIGIN',
      url: 'https://cdn-restart.zaty.example/science/u1/summary-l1.mp3',
    });

    const shellEntries1 = Object.fromEntries(
      harness1.storeMap.get(SHELL_CACHE)?.entries.entries() ?? [],
    );
    expect(shellEntries1['/__seraj_media_origins__']).toBeDefined();

    const harness2 = createSwHarness({
      initialCaches: {
        [SHELL_CACHE]: shellEntries1,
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

    const onlineRes = await harness2.dispatchFetch(cdnPoster);
    expect(onlineRes.intercepted).toBe(true);
    expect(onlineRes.response?.status).toBe(200);
    expect(harness2.storeMap.get(MEDIA_CACHE)?.entries.has(cdnPoster)).toBe(true);

    harness2.navigatorObj.onLine = false;
    const offlineRes = await harness2.dispatchFetch(cdnPoster);
    expect(offlineRes.response?.status).toBe(200);
    expect(await offlineRes.response?.text()).toBe('CDN_PNG_OK');
  });

  it('enforces bounded LRU entry count (500) and byte cap (900 MiB) eviction', async () => {
    const entryHarness = createSwHarness({
      fetchImpl: async (input) => {
        const reqUrl = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        return new Response(`body:${reqUrl}`, {
          status: 200,
          headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': '100' },
        });
      },
    });

    for (let i = 1; i <= 500; i += 1) {
      await entryHarness.dispatchFetch(`https://zaty.example/media/science/u1/a${i}.mp3`);
    }

    // Touch a1 offline so a2 becomes least recently used
    entryHarness.navigatorObj.onLine = false;
    const hitA1 = await entryHarness.dispatchFetch('https://zaty.example/media/science/u1/a1.mp3');
    expect(hitA1.response?.status).toBe(200);

    // Fetch a501 online -> evicts a2 (not a1)
    entryHarness.navigatorObj.onLine = true;
    await entryHarness.dispatchFetch('https://zaty.example/media/science/u1/a501.mp3');

    const store = entryHarness.storeMap.get(MEDIA_CACHE)!;
    expect(store.entries.size).toBe(500);
    expect(store.entries.has('/media/science/u1/a1.mp3')).toBe(true);
    expect(store.entries.has('/media/science/u1/a2.mp3')).toBe(false);
    expect(store.entries.has('/media/science/u1/a501.mp3')).toBe(true);

    const threeFiftyMb = String(350 * 1024 * 1024);
    const byteHarness = createSwHarness({
      fetchImpl: async () =>
        new Response('stub', {
          status: 200,
          headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': threeFiftyMb },
        }),
    });

    await byteHarness.dispatchFetch('https://r2.zaty.example/big1.mp3');
    await byteHarness.dispatchFetch('https://r2.zaty.example/big2.mp3');
    await byteHarness.dispatchFetch('https://r2.zaty.example/big3.mp3');

    const byteStore = byteHarness.storeMap.get(MEDIA_CACHE)!;
    expect(byteStore.entries.has('https://r2.zaty.example/big1.mp3')).toBe(false);
    expect(byteStore.entries.has('https://r2.zaty.example/big2.mp3')).toBe(true);
    expect(byteStore.entries.has('https://r2.zaty.example/big3.mp3')).toBe(true);
  });

  it('stores Science (221 MB / 88 files) and ICT Unit 1 (96 MB / 45 files) simultaneously with zero evictions and reports CACHE_MEDIA_RESULT accurately', async () => {
    const sciSize = String(Math.ceil((221 * 1024 * 1024) / 88));
    const ictSize = String(Math.ceil((96 * 1024 * 1024) / 45));
    const sciUrls = Array.from({ length: 88 }, (_, i) => `https://r2.zaty.example/science/u1/f${i}.mp4`);
    const ictUrls = Array.from({ length: 45 }, (_, i) => `https://r2.zaty.example/ict/u1/f${i}.mp4`);

    const harness = createSwHarness({
      fetchImpl: async (input) => {
        const u = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (u.includes('/missing.mp3')) {
          return new Response('not found', { status: 404 });
        }
        if (u.includes('/boom.mp3')) {
          throw new Error('network error');
        }
        return new Response('ok', {
          status: 200,
          headers: {
            'Content-Type': 'video/mp4',
            'Content-Length': u.includes('/science/') ? sciSize : ictSize,
          },
        });
      },
    });

    await harness.dispatchMessage({
      type: 'CACHE_COURSE_MEDIA',
      requestId: 'req-sci',
      urls: sciUrls,
    });
    await harness.dispatchMessage({
      type: 'CACHE_COURSE_MEDIA',
      requestId: 'req-ict',
      urls: ictUrls,
    });

    const mediaStore = harness.storeMap.get(MEDIA_CACHE)!;
    expect(mediaStore.entries.size).toBe(133);
    expect(harness.postedMessages[0]).toMatchObject({
      type: 'CACHE_MEDIA_RESULT',
      requestId: 'req-sci',
      total: 88,
      cachedCount: 88,
      failedCount: 0,
      evictedCount: 0,
      status: 'complete',
    });
    expect(harness.postedMessages[1]).toMatchObject({
      type: 'CACHE_MEDIA_RESULT',
      requestId: 'req-ict',
      total: 45,
      cachedCount: 45,
      failedCount: 0,
      evictedCount: 0,
      status: 'complete',
    });

    await harness.dispatchMessage({
      type: 'CACHE_COURSE_MEDIA',
      requestId: 'req-partial',
      urls: [
        'https://r2.zaty.example/ict/u1/f0.mp4',
        'https://r2.zaty.example/ict/u1/missing.mp3',
        'https://r2.zaty.example/ict/u1/boom.mp3',
      ],
    });
    expect(harness.postedMessages[2]).toMatchObject({
      type: 'CACHE_MEDIA_RESULT',
      requestId: 'req-partial',
      total: 3,
      cachedCount: 1,
      failedCount: 2,
      status: 'partial',
      missingUrls: expect.arrayContaining([
        'https://r2.zaty.example/ict/u1/missing.mp3',
        'https://r2.zaty.example/ict/u1/boom.mp3',
      ]),
    });

    await harness.dispatchMessage({
      type: 'CACHE_COURSE_MEDIA',
      requestId: 'req-error',
      urls: ['https://r2.zaty.example/ict/u1/missing.mp3'],
    });
    expect(harness.postedMessages[3]).toMatchObject({
      type: 'CACHE_MEDIA_RESULT',
      requestId: 'req-error',
      total: 1,
      cachedCount: 0,
      failedCount: 1,
      status: 'error',
    });

    // Verify evictedCount is reported when byte cap is exceeded
    const fourHundredMb = String(400 * 1024 * 1024);
    const evictHarness = createSwHarness({
      fetchImpl: async () =>
        new Response('big', {
          status: 200,
          headers: { 'Content-Type': 'video/mp4', 'Content-Length': fourHundredMb },
        }),
    });
    await evictHarness.dispatchMessage({
      type: 'CACHE_COURSE_MEDIA',
      requestId: 'req-evict-1',
      urls: ['https://r2.zaty.example/ev1.mp4', 'https://r2.zaty.example/ev2.mp4'],
    });
    await evictHarness.dispatchMessage({
      type: 'CACHE_COURSE_MEDIA',
      requestId: 'req-evict-2',
      urls: ['https://r2.zaty.example/ev3.mp4'],
    });
    expect(evictHarness.postedMessages[1]).toMatchObject({
      type: 'CACHE_MEDIA_RESULT',
      requestId: 'req-evict-2',
      total: 1,
      cachedCount: 1,
      failedCount: 0,
      evictedCount: 1,
      status: 'complete',
    });

    // Verify bounded concurrency (<= 4 in-flight fetches) and accurate eviction count under batch load
    let activeFetches = 0;
    let maxActiveFetches = 0;
    const concHarness = createSwHarness({
      fetchImpl: async () => {
        activeFetches += 1;
        maxActiveFetches = Math.max(maxActiveFetches, activeFetches);
        await new Promise((r) => setTimeout(r, 5));
        activeFetches -= 1;
        return new Response('big', {
          status: 200,
          headers: { 'Content-Type': 'video/mp4', 'Content-Length': fourHundredMb },
        });
      },
    });
    const concUrls = Array.from({ length: 6 }, (_, i) => `https://r2.zaty.example/c${i}.mp4`);
    await concHarness.dispatchMessage({
      type: 'CACHE_COURSE_MEDIA',
      requestId: 'req-conc',
      urls: concUrls,
    });
    expect(maxActiveFetches).toBeLessThanOrEqual(4);
    const remainingKeys = Array.from(concHarness.storeMap.get(MEDIA_CACHE)!.entries.keys());
    expect(remainingKeys).toHaveLength(2);
    const expectedMissing = concUrls.filter((u) => !remainingKeys.includes(u));
    expect(expectedMissing).toHaveLength(4);
    expect(concHarness.postedMessages[0]).toMatchObject({
      type: 'CACHE_MEDIA_RESULT',
      requestId: 'req-conc',
      total: 6,
      cachedCount: 2,
      failedCount: 4,
      evictedCount: 4,
      status: 'partial',
    });
    expect(
      (concHarness.postedMessages[0] as { missingUrls: string[] }).missingUrls,
    ).toEqual(expect.arrayContaining(expectedMissing));
    expect(
      (concHarness.postedMessages[0] as { missingUrls: string[] }).missingUrls,
    ).toHaveLength(4);
  });

  it('never intercepts /api/ routes (including /api/grade) or third-party analytics/fonts hosts', async () => {
    const harness = createSwHarness();
    const skippedUrls = [
      'https://zaty.example/api/grade',
      'https://zaty.example/api/sync',
      'https://app.posthog.com/e/?ip=1',
      'https://o123.ingest.sentry.io/media/science/u1/summary-l1.mp3',
      'https://bam.nr-data.net/1/abc',
      'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic',
      'https://fonts.gstatic.com/s/ibmplexsansarabic/v1.woff2',
    ];

    for (const url of skippedUrls) {
      const res = await harness.dispatchFetch(url);
      expect(res.intercepted).toBe(false);
    }
    expect(harness.fetchMock).not.toHaveBeenCalled();
  });

  it('resolves offline navigate fallback chain and protects RSC flight requests from HTML fallback', async () => {
    const harness = createSwHarness({
      onLine: false,
      initialCaches: {
        [PAGES_CACHE]: {
          '/lesson/prep3-term1-science/sci-p3t1-u1-l1': new Response(
            '<html>Cached Science L1</html>',
            { status: 200, headers: { 'Content-Type': 'text/html' } },
          ),
        },
        [SHELL_CACHE]: {
          '/': new Response('<html>Cached Home Shell</html>', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
      },
    });

    const pageHit = await harness.dispatchFetch(
      'https://zaty.example/lesson/prep3-term1-science/sci-p3t1-u1-l1',
      { mode: 'navigate' },
    );
    expect(pageHit.response?.status).toBe(200);
    expect(await pageHit.response?.text()).toContain('Cached Science L1');

    const shellHit = await harness.dispatchFetch(
      'https://zaty.example/lesson/prep3-term1-science/sci-p3t1-u1-l2',
      { mode: 'navigate' },
    );
    expect(shellHit.response?.status).toBe(200);
    expect(await shellHit.response?.text()).toContain('Cached Home Shell');

    // RSC flight request must not receive cached HTML
    const rscMiss = await harness.dispatchFetch(
      'https://zaty.example/lesson/prep3-term1-science/sci-p3t1-u1-l1?_rsc=xyz',
      { headers: { RSC: '1' } },
    );
    expect(rscMiss.response?.status).toBe(503);

    // Offline 503 HTML fallback when no caches exist
    const emptyHarness = createSwHarness({ onLine: false });
    const offline503 = await emptyHarness.dispatchFetch(
      'https://zaty.example/lesson/prep3-term1-science/sci-p3t1-u1-l1',
      { mode: 'navigate' },
    );
    expect(offline503.response?.status).toBe(503);
    expect(await offline503.response?.text()).toContain('أنت بدون إنترنت حاليًا');
  });

  it('migrates compatible HTML and RSC entries from prior zaty-pages-v* caches on activate before deleting them', async () => {
    const harness = createSwHarness({
      onLine: false,
      initialCaches: {
        'ict-prep3-pages-v3': {
          '/legacy-route': new Response('legacy-html', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v9': {
          '/lesson/prep3-term1-science/sci-p3t1-u1-l2?_rsc=u1': new Response('rsc-from-v9', {
            status: 200,
            headers: { 'Content-Type': 'text/x-component' },
          }),
          '/lesson/prep3-term1-science/sci-p3t1-u1-l1': new Response('older-v9-html', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v10': {
          '/lesson/prep3-term1-science/sci-p3t1-u1-l2?_rsc=u1': new Response('rsc-from-v10', {
            status: 200,
            headers: { 'Content-Type': 'text/x-component' },
          }),
          '/lesson/prep3-term1-science/sci-p3t1-u1-l1': new Response('v10-html', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          '/lesson/prep3-term1-social/soc-p3t1-u3-l1': new Response('migrated-social-html', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          '/lesson/prep3-term1-ict/ict-p3t1-u1-l1?_rsc=bad': new Response('<html>wrong</html>', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          '/lesson/prep3-term1-ict/ict-p3t1-u1-l2': new Response('partial', { status: 206 }),
          '/api/grade': new Response('{"ok":true}', {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          }),
          '/_next/static/chunks/app.js': new Response('js', {
            status: 200,
            headers: { 'Content-Type': 'application/javascript' },
          }),
          'https://other.example/lesson/evil': new Response('evil', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v25': {
          '/lesson/future-rollback': new Response('future-v25', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        [PAGES_CACHE]: {
          '/lesson/prep3-term1-science/sci-p3t1-u1-l1': new Response('fresh-v11-html', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
      },
    });

    await harness.dispatchActivate();

    // All obsolete caches are deleted after migration
    expect(harness.storeMap.has('ict-prep3-pages-v3')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v9')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v10')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v11')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v12')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v13')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v14')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v15')).toBe(false);
    expect(harness.storeMap.has('zaty-pages-v25')).toBe(false);
    expect(harness.storeMap.has(PAGES_CACHE)).toBe(true);

    // Offline RSC fetch hits migrated v10 response (taking precedence over v9) instead of 503
    const migratedRsc = await harness.dispatchFetch(
      'https://zaty.example/lesson/prep3-term1-science/sci-p3t1-u1-l2?_rsc=u1',
      { headers: { RSC: '1' } },
    );
    expect(migratedRsc.response?.status).toBe(200);
    expect(await migratedRsc.response?.text()).toBe('rsc-from-v10');

    // Existing v11 entry is never overwritten by older caches
    const existingV11 = await harness.dispatchFetch(
      'https://zaty.example/lesson/prep3-term1-science/sci-p3t1-u1-l1',
      { mode: 'navigate' },
    );
    expect(existingV11.response?.status).toBe(200);
    expect(await existingV11.response?.text()).toBe('fresh-v11-html');

    // Migrated HTML page stays available offline
    const migratedPage = await harness.dispatchFetch(
      'https://zaty.example/lesson/prep3-term1-social/soc-p3t1-u3-l1',
      { mode: 'navigate' },
    );
    expect(migratedPage.response?.status).toBe(200);
    expect(await migratedPage.response?.text()).toBe('migrated-social-html');

    // Unsafe/incompatible entries are excluded from migration
    const pagesStore = harness.storeMap.get(PAGES_CACHE)!;
    expect(pagesStore.entries.has('https://zaty.example/legacy-route')).toBe(false);
    expect(pagesStore.entries.has('https://zaty.example/lesson/prep3-term1-ict/ict-p3t1-u1-l1?_rsc=bad')).toBe(false);
    expect(pagesStore.entries.has('https://zaty.example/lesson/prep3-term1-ict/ict-p3t1-u1-l2')).toBe(false);
    expect(pagesStore.entries.has('https://zaty.example/api/grade')).toBe(false);
    expect(pagesStore.entries.has('https://zaty.example/_next/static/chunks/app.js')).toBe(false);
    expect(pagesStore.entries.has('https://other.example/lesson/evil')).toBe(false);
    expect(pagesStore.entries.has('https://zaty.example/lesson/future-rollback')).toBe(false);
  });

  it('skips stale pre-update lesson entries during v13..v19 migration so refreshed SHELL_CACHE wins offline', async () => {
    const updatedU1Start = '/lesson/prep3-term1-math/math-p3t1-u1-l1';
    const updatedU1End = '/lesson/prep3-term1-math/math-p3t1-u1-l2';
    const updatedU2L1 = '/lesson/prep3-term1-math/math-p3t1-u2-l1';
    const updatedU2L2 = '/lesson/prep3-term1-math/math-p3t1-u2-l2';
    const updatedU2L3 = '/lesson/prep3-term1-math/math-p3t1-u2-l3';
    const updatedU2L4 = '/lesson/prep3-term1-math/math-p3t1-u2-l4';
    const updatedU2 = '/lesson/prep3-term1-math/math-p3t1-u2-l5';
    const updatedU3L1 = '/lesson/prep3-term1-math/math-p3t1-u3-l1';
    const updatedU3L2 = '/lesson/prep3-term1-math/math-p3t1-u3-l2';
    const updatedU3 = '/lesson/prep3-term1-math/math-p3t1-u3-l3';
    const updatedU3L4 = '/lesson/prep3-term1-math/math-p3t1-u3-l4';
    const updatedU3L5 = '/lesson/prep3-term1-math/math-p3t1-u3-l5';
    const updatedU3L6 = '/lesson/prep3-term1-math/math-p3t1-u3-l6';
    const updatedU3End = '/lesson/prep3-term1-math/math-p3t1-u3-l7';
    const updatedU4 = '/lesson/prep3-term1-math/math-p3t1-u4-l1';
    const harness = createSwHarness({
      onLine: false,
      initialCaches: {
        [SHELL_CACHE]: {
          [updatedU1Start]: new Response('refreshed-u1-l1-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU1End]: new Response('refreshed-u1-l2-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU2L1]: new Response('refreshed-u2-l1-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU2L2]: new Response('refreshed-u2-l2-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU2L3]: new Response('refreshed-u2-l3-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU2L4]: new Response('refreshed-u2-l4-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU2]: new Response('refreshed-u2-l5-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3L1]: new Response('refreshed-u3-l1-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3L2]: new Response('refreshed-u3-l2-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3]: new Response('refreshed-u3-l3-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3L4]: new Response('refreshed-u3-l4-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3L5]: new Response('refreshed-u3-l5-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3L6]: new Response('refreshed-u3-l6-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3End]: new Response('refreshed-u3-l7-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU4]: new Response('refreshed-u4-l1-shell', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v13': {
          [updatedU2]: new Response('stale-u2-l5-v13', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [`${updatedU2}?_rsc=u2`]: new Response('stale-u2-l5-rsc', {
            status: 200,
            headers: { 'Content-Type': 'text/x-component' },
          }),
          '/lesson/prep3-term1-science/sci-p3t1-u1-l1': new Response('unaffected-sci-u1-l1', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v14': {
          [updatedU3]: new Response('stale-u3-l3-v14', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v15': {
          [updatedU3End]: new Response('stale-u3-l7-v15', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v16': {
          [updatedU1Start]: new Response('stale-u1-l1-v16', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU1End]: new Response('stale-u1-l2-v16', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v17': {
          [updatedU2L1]: new Response('stale-u2-l1-v17', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU2L2]: new Response('stale-u2-l2-v17', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU2L3]: new Response('stale-u2-l3-v17', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU2L4]: new Response('stale-u2-l4-v17', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU2]: new Response('stale-u2-l5-v17', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v18': {
          [updatedU3L1]: new Response('stale-u3-l1-v18', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3L2]: new Response('stale-u3-l2-v18', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3]: new Response('stale-u3-l3-v18', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3L4]: new Response('stale-u3-l4-v18', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3L5]: new Response('stale-u3-l5-v18', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3L6]: new Response('stale-u3-l6-v18', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3End]: new Response('stale-u3-l7-v18', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v19': {
          [updatedU4]: new Response('stale-u4-l1-v19', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v20': {
          [updatedU3]: new Response('stale-u3-l3-v20', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3End]: new Response('stale-u3-l7-v20', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v21': {
          [updatedU1End]: new Response('stale-u1-l2-v21', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU2]: new Response('stale-u2-l5-v21', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU3End]: new Response('stale-u3-l7-v21', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          [updatedU4]: new Response('stale-u4-l1-v21', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v22': {
          '/lesson/prep3-term1-social/soc-p3t1-u1-l3': new Response('stale-soc-u1-v22', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          '/lesson/prep3-term1-social/soc-p3t1-u2-l3': new Response('stale-soc-u2-v22', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          '/lesson/prep3-term1-social/soc-p3t1-u3-l3': new Response('stale-soc-u3-v22', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          '/lesson/prep3-term1-social/soc-p3t1-u4-l2': new Response('stale-soc-u4-v22', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
      },
    });

    await harness.dispatchActivate();

    const pagesStore = harness.storeMap.get(PAGES_CACHE)!;
    expect(pagesStore.entries.has('https://zaty.example/lesson/prep3-term1-social/soc-p3t1-u1-l3')).toBe(false);
    expect(pagesStore.entries.has('https://zaty.example/lesson/prep3-term1-social/soc-p3t1-u2-l3')).toBe(false);
    expect(pagesStore.entries.has('https://zaty.example/lesson/prep3-term1-social/soc-p3t1-u3-l3')).toBe(false);
    expect(pagesStore.entries.has('https://zaty.example/lesson/prep3-term1-social/soc-p3t1-u4-l2')).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU1Start}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU1End}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU2L1}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU2L2}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU2L3}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU2L4}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU2}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU2}?_rsc=u2`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU3L1}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU3L2}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU3}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU3L4}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU3L5}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU3L6}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU3End}`)).toBe(false);
    expect(pagesStore.entries.has(`https://zaty.example${updatedU4}`)).toBe(false);
    expect(pagesStore.entries.has('https://zaty.example/lesson/prep3-term1-science/sci-p3t1-u1-l1')).toBe(true);

    const offlineNavU1Start = await harness.dispatchFetch(`https://zaty.example${updatedU1Start}`, {
      mode: 'navigate',
    });
    expect(offlineNavU1Start.response?.status).toBe(200);
    expect(await offlineNavU1Start.response?.text()).toBe('refreshed-u1-l1-shell');

    const offlineNavU1End = await harness.dispatchFetch(`https://zaty.example${updatedU1End}`, {
      mode: 'navigate',
    });
    expect(offlineNavU1End.response?.status).toBe(200);
    expect(await offlineNavU1End.response?.text()).toBe('refreshed-u1-l2-shell');

    for (const [route, expectedBody] of [
      [updatedU2L1, 'refreshed-u2-l1-shell'],
      [updatedU2L2, 'refreshed-u2-l2-shell'],
      [updatedU2L3, 'refreshed-u2-l3-shell'],
      [updatedU2L4, 'refreshed-u2-l4-shell'],
      [updatedU2, 'refreshed-u2-l5-shell'],
    ] as const) {
      const res = await harness.dispatchFetch(`https://zaty.example${route}`, { mode: 'navigate' });
      expect(res.response?.status).toBe(200);
      expect(await res.response?.text()).toBe(expectedBody);
    }

    for (const [route, expectedBody] of [
      [updatedU3L1, 'refreshed-u3-l1-shell'],
      [updatedU3L2, 'refreshed-u3-l2-shell'],
      [updatedU3, 'refreshed-u3-l3-shell'],
      [updatedU3L4, 'refreshed-u3-l4-shell'],
      [updatedU3L5, 'refreshed-u3-l5-shell'],
      [updatedU3L6, 'refreshed-u3-l6-shell'],
      [updatedU3End, 'refreshed-u3-l7-shell'],
      [updatedU4, 'refreshed-u4-l1-shell'],
    ] as const) {
      const res = await harness.dispatchFetch(`https://zaty.example${route}`, { mode: 'navigate' });
      expect(res.response?.status).toBe(200);
      expect(await res.response?.text()).toBe(expectedBody);
    }
  });

  it('caps migrated pages cache entries at 260 while keeping the newest entries', async () => {
    const oldEntries: Record<string, Response> = {};
    for (let i = 1; i <= 280; i += 1) {
      oldEntries[`/lesson/cap/item-${i}`] = new Response(`html-${i}`, {
        status: 200,
        headers: { 'Content-Type': 'text/html' },
      });
    }
    const harness = createSwHarness({
      initialCaches: {
        'zaty-pages-v10': oldEntries,
      },
    });

    await harness.dispatchActivate();

    const pagesStore = harness.storeMap.get(PAGES_CACHE)!;
    expect(harness.storeMap.has('zaty-pages-v10')).toBe(false);
    expect(pagesStore.entries.size).toBe(260);
    expect(pagesStore.entries.has('https://zaty.example/lesson/cap/item-280')).toBe(true);
    expect(pagesStore.entries.has('https://zaty.example/lesson/cap/item-21')).toBe(true);
    expect(pagesStore.entries.has('https://zaty.example/lesson/cap/item-20')).toBe(false);
    expect(pagesStore.entries.has('https://zaty.example/lesson/cap/item-1')).toBe(false);
  });

  it('preserves a source cache when put() fails so a later activation retries, excludes RSC-header-only HTML, and keeps 200-only RSC writes', async () => {
    const harness = createSwHarness({
      onLine: false,
      initialCaches: {
        'zaty-pages-v9': {
          '/lesson/from-v9': new Response('v9-ok', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
        },
        'zaty-pages-v10': {
          '/lesson/retry-me': new Response('v10-retry', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          }),
          '/lesson/retry-rsc?_rsc=m1': new Response('v10-retry-rsc', {
            status: 200,
            headers: { 'Content-Type': 'text/x-component' },
          }),
        },
        [PAGES_CACHE]: {},
      },
      fetchImpl: async () => new Response(null, { status: 204 }),
    });

    // Simulate quota error on first migration write for v10 entry
    const targetStore = harness.storeMap.get(PAGES_CACHE)!;
    const realPut = targetStore.put;
    let shouldFailRetryMe = true;
    targetStore.put = async (k, val) => {
      const keyStr = typeof k === 'string' ? k : k.url;
      if (
        shouldFailRetryMe &&
        (keyStr.includes('/lesson/retry-me') || keyStr.includes('/lesson/retry-rsc'))
      ) {
        throw new Error('QuotaExceededError');
      }
      return realPut(k, val);
    };

    // Add an RSC-header-only Request mapped to text/html in v9 (must be excluded)
    const v9Store = harness.storeMap.get('zaty-pages-v9')!;
    const realV9Keys = v9Store.keys;
    const rscHeaderOnlyReq = new Request('https://zaty.example/lesson/rsc-header-html', {
      headers: { RSC: '1' },
    });
    v9Store.entries.set(
      rscHeaderOnlyReq.url,
      new Response('<html>bad-rsc</html>', {
        status: 200,
        headers: { 'Content-Type': 'text/html' },
      }),
    );
    v9Store.keys = async () => [
      ...(await realV9Keys()).filter((item) => item.url !== rscHeaderOnlyReq.url),
      rscHeaderOnlyReq as unknown as { url: string },
    ];

    await harness.dispatchActivate();

    // v9 had no copy failure -> cleaned up, and RSC-header-only HTML was excluded
    expect(harness.storeMap.has('zaty-pages-v9')).toBe(false);
    expect(targetStore.entries.has('https://zaty.example/lesson/from-v9')).toBe(true);
    expect(targetStore.entries.has('https://zaty.example/lesson/rsc-header-html')).toBe(false);
    // v10 had a failed eligible copy -> preserved for retry
    expect(harness.storeMap.has('zaty-pages-v10')).toBe(true);

    // Immediately after failed activation (no second activate), retained v10 page & RSC remain readable offline
    const retainedPage = await harness.dispatchFetch('https://zaty.example/lesson/retry-me', {
      mode: 'navigate',
    });
    expect(retainedPage.response?.status).toBe(200);
    expect(await retainedPage.response?.text()).toBe('v10-retry');

    const retainedRsc = await harness.dispatchFetch(
      'https://zaty.example/lesson/retry-rsc?_rsc=m1',
      { headers: { RSC: '1' } },
    );
    expect(retainedRsc.response?.status).toBe(200);
    expect(await retainedRsc.response?.text()).toBe('v10-retry-rsc');

    // Retry activation after storage recovers -> migrates and cleans up v10
    shouldFailRetryMe = false;
    await harness.dispatchActivate();
    expect(harness.storeMap.has('zaty-pages-v10')).toBe(false);
    const migratedRetry = await harness.dispatchFetch('https://zaty.example/lesson/retry-me', {
      mode: 'navigate',
    });
    expect(migratedRetry.response?.status).toBe(200);
    expect(await migratedRetry.response?.text()).toBe('v10-retry');

    // Verify default/RSC runtime writer ignores non-200 (204) responses while returning them online
    const rscUrl = 'https://zaty.example/lesson/prep3-term1-science/sci-p3t1-u1-l1?_rsc=abc';
    targetStore.entries.set(
      rscUrl,
      new Response('cached-200-rsc', {
        status: 200,
        headers: { 'Content-Type': 'text/x-component' },
      }),
    );
    harness.navigatorObj.onLine = true;
    const online204 = await harness.dispatchFetch(rscUrl, { headers: { RSC: '1' } });
    expect(online204.response?.status).toBe(204);

    harness.navigatorObj.onLine = false;
    const offlineStill200 = await harness.dispatchFetch(rscUrl, { headers: { RSC: '1' } });
    expect(offlineStill200.response?.status).toBe(200);
    expect(await offlineStill200.response?.text()).toBe('cached-200-rsc');
  });
});
