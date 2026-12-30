// Service Worker for Zaty (ذاتي) Multi-Subject PWA (Mindsmith Orchid RTL)
// Strategy:
// 1. Precache core app shell, Science & ICT Units 1–2 routes, and offline Skulpt Python engine.
// 2. Cache-on-demand for heavy media (/media/*.mp4, *.mp3, *.vtt, and cross-origin R2 media URLs)
//    with bounded LRU + byte-cap eviction — NO auto-download on install.
// 3. RFC 7233 HTTP Range Request (206 Partial Content) support from Cache Storage using
//    bounded-memory ReadableStream slicing (with Blob/ArrayBuffer fallback) for Safari iOS & Chrome seeking.

const SHELL_CACHE = 'zaty-shell-v5';
const PAGES_CACHE = 'zaty-pages-v24';
const MEDIA_CACHE = 'zaty-media-v4';

const MAX_MEDIA_CACHE_ENTRIES = 500;
const MAX_MEDIA_CACHE_BYTES = 900 * 1024 * 1024;
const MAX_PAGES_CACHE_ENTRIES = 260;
const PAGES_CACHE_PREFIX_RE = /^zaty-pages-v(\d+)$/;
const MIN_MIGRATABLE_PAGES_CACHE_VERSION = {
  '/lesson/prep3-term1-math/math-p3t1-u1-l1': 17,
  '/lesson/prep3-term1-math/math-p3t1-u1-l2': 22,
  '/lesson/prep3-term1-math/math-p3t1-u2-l1': 18,
  '/lesson/prep3-term1-math/math-p3t1-u2-l2': 18,
  '/lesson/prep3-term1-math/math-p3t1-u2-l3': 18,
  '/lesson/prep3-term1-math/math-p3t1-u2-l4': 18,
  '/lesson/prep3-term1-math/math-p3t1-u2-l5': 22,
  '/lesson/prep3-term1-math/math-p3t1-u3-l1': 19,
  '/lesson/prep3-term1-math/math-p3t1-u3-l2': 19,
  '/lesson/prep3-term1-math/math-p3t1-u3-l3': 21,
  '/lesson/prep3-term1-math/math-p3t1-u3-l4': 19,
  '/lesson/prep3-term1-math/math-p3t1-u3-l5': 19,
  '/lesson/prep3-term1-math/math-p3t1-u3-l6': 19,
  '/lesson/prep3-term1-math/math-p3t1-u3-l7': 22,
  '/lesson/prep3-term1-math/math-p3t1-u4-l1': 22,
  '/lesson/prep3-term1-social/soc-p3t1-u1-l3': 23,
  '/lesson/prep3-term1-social/soc-p3t1-u2-l3': 23,
  '/lesson/prep3-term1-social/soc-p3t1-u3-l3': 23,
  '/lesson/prep3-term1-social/soc-p3t1-u4-l2': 23,
};

function isRouteStaleForSourceCacheVersion(pathname, sourceVersion) {
  const minVersion = Object.hasOwn(MIN_MIGRATABLE_PAGES_CACHE_VERSION, pathname)
    ? MIN_MIGRATABLE_PAGES_CACHE_VERSION[pathname]
    : 0;
  return sourceVersion < minVersion;
}

const PRECACHE_URLS = [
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
  '/lesson/prep3-term1-science/sci-p3t1-u3-l1',
  '/lesson/prep3-term1-science/sci-p3t1-u3-l2',
  '/lesson/prep3-term1-science/sci-p3t1-u4-l1',
  '/lesson/prep3-term1-science/sci-p3t1-u4-l2',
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
  '/lesson/prep3-term1-math/math-p3t1-u3-l1',
  '/lesson/prep3-term1-math/math-p3t1-u3-l2',
  '/lesson/prep3-term1-math/math-p3t1-u3-l3',
  '/lesson/prep3-term1-math/math-p3t1-u3-l4',
  '/lesson/prep3-term1-math/math-p3t1-u3-l5',
  '/lesson/prep3-term1-math/math-p3t1-u3-l6',
  '/lesson/prep3-term1-math/math-p3t1-u3-l7',
  '/lesson/prep3-term1-math/math-p3t1-u4-l1',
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
];

const MEDIA_ORIGINS_META_KEY = '/__seraj_media_origins__';

const inFlightMediaCaches = new Map();
const allowedMediaOrigins = new Set();
let originsLoaded = false;
let originsLoadPromise = null;
const mediaAccessOrder = new Map();
const mediaStorageKeys = new Map();
let mediaOrderSeeded = false;
let mediaSeedPromise = null;
let mediaCacheMutationQueue = Promise.resolve();

function isAnalyticsOrThirdPartyHost(hostname) {
  return /(?:^|\.)(?:posthog\.com|sentry\.io|newrelic\.com|nr-data\.net|googleapis\.com|gstatic\.com)$/i.test(
    hostname || ''
  );
}

function isMediaAsset(pathname) {
  return /\.(mp4|webm|mp3|wav|ogg|m4a|vtt)$/i.test(pathname);
}

function isMediaOrStaticImage(pathname) {
  return isMediaAsset(pathname) || /\.(png|jpg|jpeg|webp|gif|svg)$/i.test(pathname);
}

function isStaticAsset(pathname) {
  return (
    pathname.startsWith('/_next/static/') ||
    pathname.startsWith('/vendor/') ||
    pathname.startsWith('/workers/') ||
    pathname.startsWith('/media/') ||
    /\.(woff2|woff|ttf|png|jpg|jpeg|svg|webp|ico|css|js)$/i.test(pathname)
  );
}

function getMediaCacheKey(url) {
  return url.origin === self.location.origin ? url.pathname : url.href;
}

function registerMediaOrigin(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return { parsed: null, added: false };
  try {
    const parsed = new URL(rawUrl, self.location.origin);
    let added = false;
    if (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      parsed.origin !== self.location.origin &&
      !isAnalyticsOrThirdPartyHost(parsed.hostname) &&
      !allowedMediaOrigins.has(parsed.origin)
    ) {
      allowedMediaOrigins.add(parsed.origin);
      added = true;
    }
    return { parsed, added };
  } catch {
    return { parsed: null, added: false };
  }
}

async function ensureAllowedMediaOriginsLoaded() {
  if (originsLoaded) return;
  if (originsLoadPromise) {
    await originsLoadPromise;
    return;
  }
  originsLoadPromise = (async () => {
    try {
      const shellCache = await caches.open(SHELL_CACHE);
      const metaRes = await shellCache.match(MEDIA_ORIGINS_META_KEY);
      if (metaRes) {
        const saved = await metaRes.json();
        if (Array.isArray(saved)) {
          for (const origin of saved) {
            registerMediaOrigin(origin);
          }
        }
      }
    } catch {
      // Ignore cache read failures when restoring media origins
    } finally {
      originsLoaded = true;
      originsLoadPromise = null;
    }
  })();
  await originsLoadPromise;
}

async function persistAllowedMediaOrigins() {
  await ensureAllowedMediaOriginsLoaded();
  if (allowedMediaOrigins.size === 0) return;
  try {
    const shellCache = await caches.open(SHELL_CACHE);
    await shellCache.put(
      MEDIA_ORIGINS_META_KEY,
      new Response(JSON.stringify(Array.from(allowedMediaOrigins)), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );
  } catch {
    // Ignore cache write failures when persisting media origins
  }
}

function getResponseByteSize(response) {
  if (!response || !response.headers || typeof response.headers.get !== 'function') {
    return 0;
  }
  const rawLen = response.headers.get('Content-Length');
  if (!rawLen) return 0;
  const parsed = Number.parseInt(rawLen, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

async function measureResponseByteSize(response) {
  const known = getResponseByteSize(response);
  if (known > 0) return known;
  if (
    !response ||
    !response.body ||
    typeof response.clone !== 'function' ||
    typeof response.body.getReader !== 'function'
  ) {
    return 0;
  }
  let cloned;
  let reader = null;
  try {
    cloned = response.clone();
    reader = cloned.body.getReader();
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        total += value.byteLength || 0;
        if (total > MAX_MEDIA_CACHE_BYTES) {
          await reader.cancel().catch(() => undefined);
          return total;
        }
      }
    }
    return total;
  } catch {
    if (reader && typeof reader.cancel === 'function') {
      await reader.cancel().catch(() => undefined);
    }
    return MAX_MEDIA_CACHE_BYTES + 1;
  }
}

async function ensureMediaAccessOrderSeeded(mediaCache) {
  if (mediaOrderSeeded) return;
  if (mediaSeedPromise) {
    await mediaSeedPromise;
    return;
  }
  mediaSeedPromise = (async () => {
    try {
      let originsAdded = false;
      if (typeof mediaCache.keys === 'function') {
        const keys = await mediaCache.keys();
        for (const entry of keys) {
          const rawKey = typeof entry === 'string' ? entry : entry && entry.url ? entry.url : '';
          if (!rawKey) continue;
          const { parsed, added } = registerMediaOrigin(rawKey);
          if (added) originsAdded = true;
          const normalizedKey = parsed ? getMediaCacheKey(parsed) : rawKey;
          let size = 0;
          if (typeof mediaCache.match === 'function') {
            const matched = await mediaCache.match(entry).catch(() => null);
            size = getResponseByteSize(matched);
          }
          if (!mediaAccessOrder.has(normalizedKey)) {
            mediaAccessOrder.set(normalizedKey, size);
            mediaStorageKeys.set(normalizedKey, rawKey);
          }
        }
      }
      if (originsAdded) {
        await persistAllowedMediaOrigins();
      }
      mediaOrderSeeded = true;
    } catch {
      mediaOrderSeeded = true;
    } finally {
      mediaSeedPromise = null;
    }
  })();
  await mediaSeedPromise;
}

async function touchMediaAccess(mediaCache, cacheKey, response) {
  await ensureMediaAccessOrderSeeded(mediaCache);
  const existingSize = mediaAccessOrder.get(cacheKey);
  const existingStorageKey = mediaStorageKeys.get(cacheKey) || cacheKey;
  const byteSize =
    typeof existingSize === 'number' && existingSize > 0
      ? existingSize
      : getResponseByteSize(response);
  mediaAccessOrder.delete(cacheKey);
  mediaAccessOrder.set(cacheKey, byteSize);
  mediaStorageKeys.set(cacheKey, existingStorageKey);
}

function getCurrentMediaBytes() {
  let total = 0;
  for (const size of mediaAccessOrder.values()) {
    total += size;
  }
  return total;
}

async function putInMediaCache(mediaCache, cacheKey, response) {
  const byteSize = await measureResponseByteSize(response);
  if (byteSize > MAX_MEDIA_CACHE_BYTES) {
    if (response && response.body && typeof response.body.cancel === 'function') {
      await response.body.cancel().catch(() => undefined);
    }
    return { stored: false, evictedCount: 0 };
  }

  let result = { stored: false, evictedCount: 0 };
  const runMutation = async () => {
    await ensureMediaAccessOrderSeeded(mediaCache);
    await mediaCache.put(cacheKey, response);
    mediaAccessOrder.delete(cacheKey);
    mediaAccessOrder.set(cacheKey, byteSize);
    mediaStorageKeys.set(cacheKey, cacheKey);

    let evictedCount = 0;
    while (
      mediaAccessOrder.size > 1 &&
      (mediaAccessOrder.size > MAX_MEDIA_CACHE_ENTRIES || getCurrentMediaBytes() > MAX_MEDIA_CACHE_BYTES)
    ) {
      const oldestKey = mediaAccessOrder.keys().next().value;
      if (!oldestKey || oldestKey === cacheKey) break;
      const storageKey = mediaStorageKeys.get(oldestKey) || oldestKey;
      if (typeof mediaCache.delete === 'function') {
        let deleted = false;
        try {
          deleted = (await mediaCache.delete(storageKey)) !== false;
        } catch {
          deleted = false;
        }
        if (!deleted) {
          break;
        }
      }
      mediaAccessOrder.delete(oldestKey);
      mediaStorageKeys.delete(oldestKey);
      evictedCount += 1;
    }
    result = { stored: true, evictedCount };
  };

  const nextTask = mediaCacheMutationQueue.then(runMutation, runMutation);
  mediaCacheMutationQueue = nextTask.catch(() => undefined);
  await nextTask;
  return result;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(async (cache) => {
      // Bound precache concurrency so SW install never bursts 100+ parallel requests at Workers
      let nextIdx = 0;
      const concurrency = Math.min(2, PRECACHE_URLS.length);
      const worker = async () => {
        while (nextIdx < PRECACHE_URLS.length) {
          const url = PRECACHE_URLS[nextIdx];
          nextIdx += 1;
          await cache.add(new Request(url, { cache: 'reload' })).catch(() => undefined);
        }
      };
      await Promise.all(Array.from({ length: concurrency }, () => worker()));
    }).then(() => self.skipWaiting())
  );
});

function parsePagesCacheVersion(cacheName) {
  const match = PAGES_CACHE_PREFIX_RE.exec(String(cacheName || ''));
  if (!match) return null;
  const version = Number.parseInt(match[1], 10);
  return Number.isFinite(version) ? version : null;
}

async function migratePreviousPagesCache(allKeys) {
  const failedSourceCaches = new Set();
  const currentVersion = parsePagesCacheVersion(PAGES_CACHE);
  if (currentVersion === null || !Array.isArray(allKeys)) return failedSourceCaches;

  const priorCaches = allKeys
    .map((name) => ({ name, version: parsePagesCacheVersion(name) }))
    .filter((item) => item.version !== null && item.version < currentVersion)
    .sort((a, b) => b.version - a.version);

  if (priorCaches.length === 0) return failedSourceCaches;

  let targetCache;
  try {
    targetCache = await caches.open(PAGES_CACHE);
  } catch {
    for (const { name } of priorCaches) failedSourceCaches.add(name);
    return failedSourceCaches;
  }
  if (
    typeof targetCache.match !== 'function' ||
    typeof targetCache.put !== 'function'
  ) {
    for (const { name } of priorCaches) failedSourceCaches.add(name);
    return failedSourceCaches;
  }

  let entryCount = 0;
  if (typeof targetCache.keys === 'function') {
    try {
      const existingKeys = await targetCache.keys();
      entryCount = Array.isArray(existingKeys) ? existingKeys.length : 0;
    } catch {
      entryCount = 0;
    }
  }

  for (const { name, version } of priorCaches) {
    if (entryCount >= MAX_PAGES_CACHE_ENTRIES) break;
    try {
      const oldCache = await caches.open(name);
      if (
        typeof oldCache.keys !== 'function' ||
        typeof oldCache.match !== 'function'
      ) {
        failedSourceCaches.add(name);
        continue;
      }
      const oldKeys = await oldCache.keys();
      // Copy newest entries first (cache.keys() is oldest-first insertion order)
      for (const entry of Array.from(oldKeys).reverse()) {
        if (entryCount >= MAX_PAGES_CACHE_ENTRIES) break;
        try {
          const rawUrl =
            typeof entry === 'string'
              ? entry
              : entry && entry.url
                ? entry.url
                : '';
          if (!rawUrl) continue;

          const parsed = new URL(rawUrl, self.location.origin);
          if (
            (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') ||
            parsed.origin !== self.location.origin ||
            parsed.pathname === '/api' ||
            parsed.pathname.startsWith('/api/') ||
            isStaticAsset(parsed.pathname) ||
            isRouteStaleForSourceCacheVersion(parsed.pathname, version)
          ) {
            continue;
          }

          const already = await targetCache.match(entry);
          if (already) continue;

          const cached = await oldCache.match(entry);
          if (!cached || !cached.ok || cached.status !== 200) continue;

          const contentType =
            cached.headers && typeof cached.headers.get === 'function'
              ? (cached.headers.get('Content-Type') || '').toLowerCase()
              : '';
          const isRscRequest =
            parsed.searchParams.has('_rsc') ||
            Boolean(
              entry &&
                entry.headers &&
                typeof entry.headers.get === 'function' &&
                entry.headers.get('RSC')
            );
          if (isRscRequest && contentType.includes('text/html')) {
            continue;
          }

          const putKey =
            typeof entry === 'string' ||
            (typeof Request === 'function' && entry instanceof Request)
              ? entry
              : rawUrl;
          await targetCache.put(putKey, cached);
          entryCount += 1;
        } catch {
          // Keep the source cache so a later activation can retry failed eligible copies
          failedSourceCaches.add(name);
        }
      }
    } catch {
      failedSourceCaches.add(name);
    }
  }

  return failedSourceCaches;
}

self.addEventListener('activate', (event) => {
  const allowed = new Set([SHELL_CACHE, PAGES_CACHE, MEDIA_CACHE]);
  event.waitUntil(
    caches.keys()
      .then(async (keys) => {
        let failedSourceCaches = new Set();
        try {
          failedSourceCaches = await migratePreviousPagesCache(keys);
        } catch {
          const currentVersion = parsePagesCacheVersion(PAGES_CACHE);
          failedSourceCaches = new Set(
            keys.filter((key) => {
              const version = parsePagesCacheVersion(key);
              return (
                currentVersion !== null &&
                version !== null &&
                version < currentVersion
              );
            })
          );
        }
        await Promise.all(
          keys.map((key) => {
            if (!allowed.has(key) && !failedSourceCaches.has(key)) {
              return caches.delete(key);
            }
            return Promise.resolve(false);
          })
        );
      })
      .then(() => ensureAllowedMediaOriginsLoaded())
      .then(() => caches.open(MEDIA_CACHE).then((c) => ensureMediaAccessOrderSeeded(c)).catch(() => undefined))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (event.data.type === 'REGISTER_MEDIA_ORIGIN') {
    let added = false;
    if (typeof event.data.origin === 'string') {
      added = registerMediaOrigin(event.data.origin).added || added;
    }
    if (typeof event.data.url === 'string') {
      added = registerMediaOrigin(event.data.url).added || added;
    }
    if (added) {
      const persistPromise = persistAllowedMediaOrigins();
      if (typeof event.waitUntil === 'function') {
        event.waitUntil(persistPromise);
      } else {
        void persistPromise;
      }
    }
    return;
  }
  if (
    (event.data.type === 'CACHE_COURSE_MEDIA' ||
      event.data.type === 'CACHE_STATION_MEDIA') &&
    Array.isArray(event.data.urls)
  ) {
    const urls = event.data.urls;
    const requestId = typeof event.data.requestId === 'string' ? event.data.requestId : null;
    const cacheWork = caches.open(MEDIA_CACHE).then(async (cache) => {
      let originsAdded = false;
      const uniqueTasks = new Map();
      const missingUrls = [];
      let cachedCount = 0;
      let failedCount = 0;
      let evictedCount = 0;

      for (const rawUrl of urls) {
        const { parsed, added } = registerMediaOrigin(rawUrl);
        if (added) originsAdded = true;
        if (!parsed) {
          failedCount += 1;
          if (typeof rawUrl === 'string' && rawUrl.trim()) {
            missingUrls.push(rawUrl);
          }
          continue;
        }
        const cacheKey = getMediaCacheKey(parsed);
        if (!uniqueTasks.has(cacheKey)) {
          uniqueTasks.set(cacheKey, { parsed, cacheKey });
        }
      }
      if (originsAdded) {
        await persistAllowedMediaOrigins();
      }

      const tasks = Array.from(uniqueTasks.values());
      const total = tasks.length + failedCount;
      const succeededTasks = [];
      let nextIdx = 0;
      const concurrency = Math.min(4, tasks.length);

      const worker = async () => {
        while (nextIdx < tasks.length) {
          const currentIdx = nextIdx;
          nextIdx += 1;
          const { parsed, cacheKey } = tasks[currentIdx];
          try {
            const already = await cache.match(cacheKey);
            if (already) {
              await touchMediaAccess(cache, cacheKey, already);
              succeededTasks.push({ parsed, cacheKey });
              cachedCount += 1;
              continue;
            }
            const existingInFlight = inFlightMediaCaches.get(cacheKey);
            if (existingInFlight) {
              const sharedOutcome = await existingInFlight;
              if (sharedOutcome && sharedOutcome.stored) {
                succeededTasks.push({ parsed, cacheKey });
                cachedCount += 1;
              } else {
                failedCount += 1;
                missingUrls.push(parsed.href);
              }
              continue;
            }
            const taskPromise = (async () => {
              try {
                const res = await fetch(new Request(parsed.href));
                if (res.ok && res.status === 200) {
                  return await putInMediaCache(cache, cacheKey, res);
                }
                return { stored: false, evictedCount: 0 };
              } catch {
                return { stored: false, evictedCount: 0 };
              } finally {
                inFlightMediaCaches.delete(cacheKey);
              }
            })();
            inFlightMediaCaches.set(cacheKey, taskPromise);
            const outcome = await taskPromise;
            if (outcome.stored) {
              succeededTasks.push({ parsed, cacheKey });
              cachedCount += 1;
              evictedCount += outcome.evictedCount;
            } else {
              failedCount += 1;
              missingUrls.push(parsed.href);
            }
          } catch {
            failedCount += 1;
            missingUrls.push(parsed.href);
          }
        }
      };

      await Promise.all(Array.from({ length: concurrency }, () => worker()));

      for (const { parsed, cacheKey } of succeededTasks) {
        const stillCached = await cache.match(cacheKey);
        if (!stillCached) {
          cachedCount -= 1;
          failedCount += 1;
          missingUrls.push(parsed.href);
        }
      }

      let status = 'complete';
      if (total > 0 && failedCount > 0) {
        status = cachedCount > 0 ? 'partial' : 'error';
      }

      const reply = {
        type: 'CACHE_MEDIA_RESULT',
        requestId,
        total,
        cachedCount,
        failedCount,
        missingUrls,
        evictedCount,
        status,
      };

      if (event.source && typeof event.source.postMessage === 'function') {
        event.source.postMessage(reply);
      } else if (self.clients && typeof self.clients.matchAll === 'function') {
        const clientList = await self.clients.matchAll({
          type: 'window',
          includeUncontrolled: true,
        });
        for (const client of clientList) {
          if (client && typeof client.postMessage === 'function') {
            client.postMessage(reply);
          }
        }
      }
    });
    if (typeof event.waitUntil === 'function') {
      event.waitUntil(cacheWork);
    } else {
      void cacheWork;
    }
  }
});

function guessContentType(pathname) {
  if (/\.mp4$/i.test(pathname)) return 'video/mp4';
  if (/\.webm$/i.test(pathname)) return 'video/webm';
  if (/\.mp3$/i.test(pathname)) return 'audio/mpeg';
  if (/\.ogg$/i.test(pathname)) return 'audio/ogg';
  if (/\.m4a$/i.test(pathname)) return 'audio/mp4';
  if (/\.wav$/i.test(pathname)) return 'audio/wav';
  if (/\.vtt$/i.test(pathname)) return 'text/vtt; charset=utf-8';
  if (/\.png$/i.test(pathname)) return 'image/png';
  if (/\.webp$/i.test(pathname)) return 'image/webp';
  if (/\.(jpg|jpeg)$/i.test(pathname)) return 'image/jpeg';
  return 'application/octet-stream';
}

function buildRangeNotSatisfiableResponse(totalLength) {
  return new Response(null, {
    status: 416,
    statusText: 'Range Not Satisfiable',
    headers: {
      'Content-Range': `bytes */${totalLength}`,
    },
  });
}

function parseBoundedRange(rawStart, rawEnd, totalLength) {
  if (totalLength === 0 || (!rawStart && !rawEnd)) {
    return null;
  }

  let start = rawStart ? parseInt(rawStart, 10) : 0;
  let end = rawEnd ? parseInt(rawEnd, 10) : totalLength - 1;

  if (!rawStart && rawEnd) {
    // Suffix byte range: bytes=-500
    const suffixLength = parseInt(rawEnd, 10);
    if (Number.isNaN(suffixLength) || suffixLength <= 0) {
      return null;
    }
    start = Math.max(0, totalLength - suffixLength);
    end = totalLength - 1;
  }

  if (Number.isNaN(start) || Number.isNaN(end) || start < 0 || start >= totalLength || start > end) {
    return null;
  }

  end = Math.min(end, totalLength - 1);
  return { start, end };
}

async function createRangeResponse(cachedResponse, rangeHeader, pathname) {
  try {
    const match = /^bytes=(\d*)-(\d*)$/i.exec(String(rangeHeader || '').trim());
    if (!match) {
      return cachedResponse;
    }

    const [, rawStart, rawEnd] = match;
    const contentType = cachedResponse.headers.get('Content-Type') || guessContentType(pathname);

    // Bounded-memory streaming path when Content-Length is known, body stream is available, and response is unencoded
    const rawContentLength = cachedResponse.headers.get('Content-Length');
    const knownLength = rawContentLength ? Number.parseInt(rawContentLength, 10) : NaN;
    const contentEncoding = (cachedResponse.headers.get('Content-Encoding') || '').trim();
    if (
      rawStart &&
      !contentEncoding &&
      Number.isFinite(knownLength) &&
      knownLength >= 0 &&
      cachedResponse.body &&
      typeof cachedResponse.body.getReader === 'function' &&
      typeof ReadableStream === 'function'
    ) {
      const bounds = parseBoundedRange(rawStart, rawEnd, knownLength);
      if (!bounds) {
        if (typeof cachedResponse.body.cancel === 'function') {
          cachedResponse.body.cancel().catch(() => undefined);
        }
        return buildRangeNotSatisfiableResponse(knownLength);
      }

      const { start, end } = bounds;
      const sliceLength = end - start + 1;
      let offset = 0;
      let reader = null;
      let finished = false;

      const stream = new ReadableStream({
        start() {
          reader = cachedResponse.body.getReader();
        },
        async pull(controller) {
          if (finished) return;
          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) {
                finished = true;
                controller.close();
                return;
              }
              const chunk = value instanceof Uint8Array ? value : new Uint8Array(value);
              const chunkStart = offset;
              const chunkEnd = offset + chunk.byteLength - 1;
              offset += chunk.byteLength;

              if (chunkEnd < start) {
                continue;
              }
              if (chunkStart > end) {
                finished = true;
                reader.cancel().catch(() => undefined);
                controller.close();
                return;
              }

              const sliceStart = Math.max(0, start - chunkStart);
              const sliceEnd = Math.min(chunk.byteLength, end - chunkStart + 1);
              if (sliceEnd > sliceStart) {
                controller.enqueue(chunk.subarray(sliceStart, sliceEnd));
              }

              if (chunkEnd >= end) {
                finished = true;
                reader.cancel().catch(() => undefined);
                controller.close();
                return;
              }
              return;
            }
          } catch (err) {
            finished = true;
            controller.error(err);
          }
        },
        cancel() {
          finished = true;
          if (reader) {
            return reader.cancel().catch(() => undefined);
          }
          return undefined;
        },
      });

      return new Response(stream, {
        status: 206,
        statusText: 'Partial Content',
        headers: new Headers({
          'Content-Type': contentType,
          'Content-Range': `bytes ${start}-${end}/${knownLength}`,
          'Content-Length': String(sliceLength),
          'Accept-Ranges': 'bytes',
        }),
      });
    }

    // Fallback: Blob.slice() -> ArrayBuffer (materializes only the sliced range)
    if (typeof cachedResponse.blob === 'function') {
      const blob = await cachedResponse.blob();
      const totalLength = blob.size;
      const bounds = parseBoundedRange(rawStart, rawEnd, totalLength);
      if (!bounds) {
        return buildRangeNotSatisfiableResponse(totalLength);
      }
      const { start, end } = bounds;
      const slicedBlob = blob.slice(start, end + 1);
      const slicedBuffer = await slicedBlob.arrayBuffer();
      return new Response(slicedBuffer, {
        status: 206,
        statusText: 'Partial Content',
        headers: new Headers({
          'Content-Type': contentType,
          'Content-Range': `bytes ${start}-${end}/${totalLength}`,
          'Content-Length': String(slicedBuffer.byteLength),
          'Accept-Ranges': 'bytes',
        }),
      });
    }

    const arrayBuffer = await cachedResponse.arrayBuffer();
    const totalLength = arrayBuffer.byteLength;
    const bounds = parseBoundedRange(rawStart, rawEnd, totalLength);
    if (!bounds) {
      return buildRangeNotSatisfiableResponse(totalLength);
    }
    const { start, end } = bounds;
    const sliced = arrayBuffer.slice(start, end + 1);
    return new Response(sliced, {
      status: 206,
      statusText: 'Partial Content',
      headers: new Headers({
        'Content-Type': contentType,
        'Content-Range': `bytes ${start}-${end}/${totalLength}`,
        'Content-Length': String(sliced.byteLength),
        'Accept-Ranges': 'bytes',
      }),
    });
  } catch {
    return null;
  }
}

async function serveFromMediaCache(mediaCache, request, cacheKey, pathname) {
  const cached = await mediaCache.match(cacheKey);
  if (!cached) return null;

  await touchMediaAccess(mediaCache, cacheKey, cached);

  const rangeHeader = request.headers.get('range');
  if (rangeHeader) {
    const ranged = await createRangeResponse(cached, rangeHeader, pathname);
    if (ranged) return ranged;
    return cached;
  }
  return cached;
}

async function handleMediaRequest(request, url, event) {
  const mediaCache = await caches.open(MEDIA_CACHE);
  const cacheKey = getMediaCacheKey(url);
  const cachedHit = await serveFromMediaCache(mediaCache, request, cacheKey, url.pathname);
  if (cachedHit) {
    return cachedHit;
  }

  const isOnline = !self.navigator || self.navigator.onLine !== false;
  if (!isOnline) {
    return new Response('Media unavailable offline', {
      status: 503,
      statusText: 'Service Unavailable',
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const ensureFullMediaCached = () => {
    let bgPromise = inFlightMediaCaches.get(cacheKey);
    if (!bgPromise) {
      // Cache API does not allow storing 206 responses directly.
      // Fetch full 200 resource once (preserving cross-origin URL) and share across concurrent callers.
      bgPromise = (async () => {
        try {
          const existing = await mediaCache.match(cacheKey);
          if (existing) return { stored: true, evictedCount: 0 };
          const fullRes = await fetch(new Request(url.href));
          if (fullRes.ok && fullRes.status === 200) {
            return await putInMediaCache(mediaCache, cacheKey, fullRes);
          }
          return { stored: false, evictedCount: 0 };
        } catch {
          // Ignore background cache warming failures
          return { stored: false, evictedCount: 0 };
        } finally {
          inFlightMediaCaches.delete(cacheKey);
        }
      })();
      inFlightMediaCaches.set(cacheKey, bgPromise);
    }
    if (event && typeof event.waitUntil === 'function') {
      event.waitUntil(bgPromise);
    }
    return bgPromise;
  };

  // Not yet cached & online:
  // For Range requests, download full 200 once via inFlightMediaCaches and serve independent 206 streams
  // from MEDIA_CACHE so Chromium does not abort concurrent Range preloads (MEDIA_ELEMENT_ERROR code 4).
  try {
    const rangeHeader =
      request.headers && typeof request.headers.get === 'function'
        ? request.headers.get('range')
        : null;

    if (rangeHeader) {
      const bgPromise = ensureFullMediaCached();
      try {
        await bgPromise;
      } catch {
        // Ignore shared cache warming errors and fall back to network Range fetch
      }
      const cachedNow = await serveFromMediaCache(mediaCache, request, cacheKey, url.pathname);
      if (cachedNow) {
        return cachedNow;
      }
      return await fetch(request);
    }

    const networkResponse = await fetch(request);

    if (networkResponse.ok) {
      if (networkResponse.status === 200) {
        if (event && typeof event.waitUntil === 'function') {
          event.waitUntil(putInMediaCache(mediaCache, cacheKey, networkResponse.clone()));
        } else {
          void putInMediaCache(mediaCache, cacheKey, networkResponse.clone());
        }
      } else if (networkResponse.status === 206) {
        ensureFullMediaCached();
      }
    }

    return networkResponse;
  } catch {
    const cachedFallback = await serveFromMediaCache(mediaCache, request, cacheKey, url.pathname);
    if (cachedFallback) return cachedFallback;
    // Offline & not cached: return 503 so MediaPlayerBlock switches cleanly to Arabic transcript fallback
    return new Response('Media unavailable offline', {
      status: 503,
      statusText: 'Service Unavailable',
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}

async function matchPagesCacheWithFallback(
  request,
  pathname,
  allowPathnameFallback,
  isRscRequest = false
) {
  const pagesCache = await caches.open(PAGES_CACHE);
  const directHit =
    (await pagesCache.match(request)) ||
    (allowPathnameFallback ? await pagesCache.match(pathname) : null);
  if (directHit) return directHit;

  const currentVersion = parsePagesCacheVersion(PAGES_CACHE);
  if (currentVersion === null || typeof caches.keys !== 'function') {
    return null;
  }

  let allKeys;
  try {
    allKeys = await caches.keys();
  } catch {
    return null;
  }

  const priorCaches = allKeys
    .map((name) => ({ name, version: parsePagesCacheVersion(name) }))
    .filter((item) => item.version !== null && item.version < currentVersion)
    .sort((a, b) => b.version - a.version);

  for (const { name, version } of priorCaches) {
    if (isRouteStaleForSourceCacheVersion(pathname, version)) continue;
    try {
      const oldCache = await caches.open(name);
      if (typeof oldCache.match !== 'function') continue;
      const candidate =
        (await oldCache.match(request)) ||
        (allowPathnameFallback ? await oldCache.match(pathname) : null);
      if (!candidate || !candidate.ok || candidate.status !== 200) continue;
      if (isRscRequest) {
        const contentType =
          candidate.headers && typeof candidate.headers.get === 'function'
            ? (candidate.headers.get('Content-Type') || '').toLowerCase()
            : '';
        if (contentType.includes('text/html')) continue;
      }
      return candidate;
    } catch {
      // Skip unreadable retained cache and continue checking older caches
    }
  }

  return null;
}

async function serveOfflineNavigationFallback(request, url) {
  const cachedPage = await matchPagesCacheWithFallback(
    request,
    url.pathname,
    true,
    false
  );
  if (cachedPage) return cachedPage;
  const shellCache = await caches.open(SHELL_CACHE);
  const cachedHome =
    (await shellCache.match(request)) ||
    (await shellCache.match(url.pathname)) ||
    (await shellCache.match('/'));
  if (cachedHome) return cachedHome;
  return new Response(
    '<html lang="ar" dir="rtl"><body style="font-family:sans-serif;background:#F6FAF9;color:#163A3A;padding:2rem;text-align:center;"><h1>أنت بدون إنترنت حاليًا</h1><p>ارجع للصفحة الرئيسية لمتابعة الدروس المحفوظة.</p></body></html>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Never intercept or cache API routes (auth/session/sync) or third-party analytics/fonts
  if (url.pathname === '/api' || url.pathname.startsWith('/api/')) return;
  if (isAnalyticsOrThirdPartyHost(url.hostname)) return;

  const isOnline = !self.navigator || self.navigator.onLine !== false;

  // Cross-origin requests: handle R2 / external media assets without dropping origin
  if (url.origin !== self.location.origin) {
    if (isMediaOrStaticImage(url.pathname)) {
      event.respondWith(
        (async () => {
          await ensureAllowedMediaOriginsLoaded();
          if (
            isMediaAsset(url.pathname) ||
            allowedMediaOrigins.has(url.origin)
          ) {
            return handleMediaRequest(request, url, event);
          }

          const mediaCache = await caches.open(MEDIA_CACHE);
          const cacheKey = getMediaCacheKey(url);
          const cached = await serveFromMediaCache(mediaCache, request, cacheKey, url.pathname);
          if (cached) {
            const { added } = registerMediaOrigin(url.origin);
            if (added) {
              event.waitUntil(persistAllowedMediaOrigins());
            }
            return cached;
          }

          if (!isOnline) {
            return new Response('Media unavailable offline', {
              status: 503,
              statusText: 'Service Unavailable',
              headers: { 'Content-Type': 'text/plain; charset=utf-8' },
            });
          }

          try {
            return await fetch(request);
          } catch {
            const fallback = await serveFromMediaCache(mediaCache, request, cacheKey, url.pathname);
            if (fallback) return fallback;
            return new Response('Media unavailable offline', {
              status: 503,
              statusText: 'Service Unavailable',
              headers: { 'Content-Type': 'text/plain; charset=utf-8' },
            });
          }
        })()
      );
    }
    return;
  }

  // 1. Same-origin Media files (.mp4, .mp3, .vtt) -> Cache-on-demand + Range Request support
  if (isMediaAsset(url.pathname)) {
    event.respondWith(handleMediaRequest(request, url, event));
    return;
  }

  // 2. Navigation / HTML routes -> Network-first, fall back to cached page or home shell
  if (request.mode === 'navigate') {
    if (!isOnline) {
      event.respondWith(serveOfflineNavigationFallback(request, url));
      return;
    }
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok && response.status === 200) {
            const copy = response.clone();
            event.waitUntil(
              caches.open(PAGES_CACHE).then((cache) => cache.put(request, copy))
            );
          }
          return response;
        })
        .catch(() => serveOfflineNavigationFallback(request, url))
    );
    return;
  }

  // 3. Static shell / scripts / fonts / images -> MEDIA_CACHE (for course images) then SHELL_CACHE
  if (isStaticAsset(url.pathname)) {
    event.respondWith(
      (async () => {
        if (url.pathname.startsWith('/media/') || isMediaOrStaticImage(url.pathname)) {
          const mediaCache = await caches.open(MEDIA_CACHE);
          const mediaHit = await serveFromMediaCache(
            mediaCache,
            request,
            getMediaCacheKey(url),
            url.pathname
          );
          if (mediaHit) {
            return mediaHit;
          }
        }

        const shellCache = await caches.open(SHELL_CACHE);
        const cached =
          (await shellCache.match(request)) ||
          (await shellCache.match(url.pathname));
        if (cached) {
          // Refresh non-immutable assets quietly in background when online
          if (isOnline && !url.pathname.startsWith('/_next/static/')) {
            event.waitUntil(
              fetch(request)
                .then((res) => (res.ok && res.status === 200 ? shellCache.put(request, res) : undefined))
                .catch(() => undefined)
            );
          }
          return cached;
        }
        if (!isOnline) {
          return new Response('', { status: 504 });
        }
        try {
          const networkResponse = await fetch(request);
          if (networkResponse.ok && networkResponse.status === 200) {
            event.waitUntil(shellCache.put(request, networkResponse.clone()));
          }
          return networkResponse;
        } catch {
          return new Response('', { status: 504 });
        }
      })()
    );
    return;
  }

  // 4. Default (e.g. RSC flight requests / JSON) -> Network-first with cache fallback
  const hasRscHeader = Boolean(
    request.headers &&
    typeof request.headers.get === 'function' &&
    request.headers.get('RSC')
  );
  const isRscRequest = hasRscHeader || url.searchParams.has('_rsc');
  if (!isOnline) {
    event.respondWith(
      matchPagesCacheWithFallback(
        request,
        url.pathname,
        !hasRscHeader,
        isRscRequest
      ).then((cached) => cached || new Response('', { status: 503 }))
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok && response.status === 200) {
          const copy = response.clone();
          event.waitUntil(
            caches.open(PAGES_CACHE).then((cache) => cache.put(request, copy))
          );
        }
        return response;
      })
      .catch(async () => {
        const cached = await matchPagesCacheWithFallback(
          request,
          url.pathname,
          !hasRscHeader,
          isRscRequest
        );
        return cached || new Response('', { status: 503 });
      })
  );
});
