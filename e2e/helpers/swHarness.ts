import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { vi } from 'vitest';

export interface SwCacheStore {
  entries: Map<string, Response | (() => Response)>;
  match: (key: string | Request) => Promise<Response | undefined>;
  put: (key: string | Request, value: Response) => Promise<void>;
  delete: (key: string | Request) => Promise<boolean>;
  keys: () => Promise<Array<{ url: string }>>;
  add: (req: string | Request) => Promise<void>;
  addAll: (reqs: Array<string | Request>) => Promise<void>;
}

export interface SwHarness {
  origin: string;
  storeMap: Map<string, SwCacheStore>;
  cachesApi: CacheStorage;
  fetchMock: ReturnType<typeof vi.fn>;
  navigatorObj: { onLine: boolean };
  dispatchInstall: () => Promise<void>;
  dispatchActivate: () => Promise<void>;
  dispatchMessage: (
    data: unknown,
    options?: { source?: { postMessage: (msg: unknown) => void } },
  ) => Promise<void>;
  postedMessages: unknown[];
  flushSwMessages: () => Promise<void>;
  dispatchFetch: (
    url: string,
    init?: { method?: string; headers?: Record<string, string>; mode?: RequestMode },
  ) => Promise<{ intercepted: boolean; response?: Response }>;
}

export function createSwHarness(options?: {
  origin?: string;
  onLine?: boolean;
  fetchImpl?: (input: RequestInfo | URL) => Promise<Response>;
  initialCaches?: Record<string, Record<string, Response | (() => Response)>>;
}): SwHarness {
  const origin = options?.origin ?? 'http://localhost';
  const listeners = new Map<string, (event: unknown) => void>();
  const storeMap = new Map<string, SwCacheStore>();
  const pendingMessages = new Set<Promise<void>>();
  const postedMessages: unknown[] = [];

  const fetchMock = vi.fn(
    options?.fetchImpl ??
      (async () => new Response('ok', { status: 200 })),
  );

  const getOrCreateStore = (name: string): SwCacheStore => {
    let store = storeMap.get(name);
    if (!store) {
      const entries = new Map<string, Response | (() => Response)>();
      const toKey = (k: string | Request) => {
        if (typeof k !== 'string') return k.url;
        if (k.startsWith('/') && !k.startsWith('//')) return k;
        return k;
      };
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
          const r =
            typeof req === 'string'
              ? new Request(new URL(req, origin).href)
              : req;
          const res = await fetchMock(r);
          entries.set(typeof req === 'string' ? req : r.url, res);
        },
        addAll: async (reqs) => {
          for (const req of reqs) {
            await store!.add(req);
          }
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

  const navigatorObj = { onLine: options?.onLine ?? true };

  const cachesApi = {
    open: async (name: string) => getOrCreateStore(name) as unknown as Cache,
    keys: async () => Array.from(storeMap.keys()),
    delete: async (name: string) => storeMap.delete(name),
    has: async (name: string) => storeMap.has(name),
    match: async (req: RequestInfo | URL) => {
      const key = typeof req === 'string' ? req : req instanceof URL ? req.href : req.url;
      for (const store of storeMap.values()) {
        const hit = await store.match(key);
        if (hit) return hit;
      }
      return undefined;
    },
  } as unknown as CacheStorage;

  const SwRequest = class extends Request {
    constructor(input: RequestInfo | URL, init?: RequestInit) {
      const resolvedInput =
        typeof input === 'string' && !/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(input)
          ? new URL(input, origin).href
          : input;
      super(resolvedInput, init);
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
    caches: cachesApi,
    fetch: fetchMock,
    addEventListener: (type: string, cb: (event: unknown) => void) => {
      listeners.set(type, cb);
    },
    skipWaiting: vi.fn(async () => undefined),
    clients: {
      claim: vi.fn(async () => undefined),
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
    options?: { source?: { postMessage: (msg: unknown) => void } },
  ): Promise<void> {
    const cb = listeners.get('message');
    if (!cb) throw new Error('No message listener');
    const pending: Array<Promise<unknown>> = [];
    const source = options?.source ?? {
      postMessage: (msg: unknown) => {
        postedMessages.push(msg);
      },
    };
    const work = (async () => {
      cb({
        data,
        source,
        waitUntil: (p: Promise<unknown>) => pending.push(p),
      });
      await Promise.all(pending);
    })();
    pendingMessages.add(work);
    try {
      await work;
    } finally {
      pendingMessages.delete(work);
    }
  }

  async function flushSwMessages(): Promise<void> {
    while (pendingMessages.size > 0) {
      await Promise.allSettled(Array.from(pendingMessages));
    }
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
    origin,
    storeMap,
    cachesApi,
    fetchMock,
    navigatorObj,
    dispatchInstall,
    dispatchActivate,
    dispatchMessage,
    flushSwMessages,
    dispatchFetch,
    postedMessages,
  };
}

export function installBrowserSwBridge(harness: SwHarness): () => void {
  const prevCaches = (window as unknown as { caches?: CacheStorage }).caches;
  const prevSwDescriptor = Object.getOwnPropertyDescriptor(
    window.navigator,
    'serviceWorker',
  );

  Object.defineProperty(window, 'caches', {
    configurable: true,
    writable: true,
    value: harness.cachesApi,
  });

  const messageListeners = new Set<(event: MessageEvent) => void>();

  const controller = {
    postMessage: (msg: unknown) => {
      void harness.dispatchMessage(msg, {
        source: {
          postMessage: (reply: unknown) => {
            harness.postedMessages.push(reply);
            const ev = { data: reply } as MessageEvent;
            for (const listener of Array.from(messageListeners)) {
              listener(ev);
            }
          },
        },
      });
    },
  };

  const swMock = {
    controller,
    ready: Promise.resolve({ active: controller }),
    register: vi.fn(async () => ({ active: controller })),
    addEventListener: (type: string, cb: (event: MessageEvent) => void) => {
      if (type === 'message') messageListeners.add(cb);
    },
    removeEventListener: (type: string, cb: (event: MessageEvent) => void) => {
      if (type === 'message') messageListeners.delete(cb);
    },
  };

  Object.defineProperty(window.navigator, 'serviceWorker', {
    configurable: true,
    value: swMock,
  });

  return () => {
    if (prevCaches !== undefined) {
      Object.defineProperty(window, 'caches', {
        configurable: true,
        writable: true,
        value: prevCaches,
      });
    } else {
      delete (window as unknown as { caches?: unknown }).caches;
    }

    if (prevSwDescriptor) {
      Object.defineProperty(window.navigator, 'serviceWorker', prevSwDescriptor);
    } else {
      delete (window.navigator as unknown as { serviceWorker?: unknown }).serviceWorker;
    }
  };
}
