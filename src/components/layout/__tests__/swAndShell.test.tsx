import '@testing-library/jest-dom/vitest';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { StationClient } from '@/app/_components/StationClient';
import type { IctDatabase } from '@/lib/storage/db';
import {
  fetchCurrentUser,
  fetchWithTimeoutAndRetry,
  logoutUser,
  syncProgressWithCloud,
} from '@/lib/sync/cloudSync';
import type { StationPack } from '@/types/curriculum';
import { AppShell } from '../AppShell';
import { parseByteRange } from '../rangeSlice';

const mockUsePathname = vi.fn(() => '/');

vi.mock('next/navigation', () => ({
  usePathname: () => mockUsePathname(),
}));

describe('Safari iOS Range media slicing and RTL AppShell', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: true, authenticated: false, user: null }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
  });

  afterEach(() => {
    cleanup();
    mockUsePathname.mockReturnValue('/');
    vi.useRealTimers();
    vi.restoreAllMocks();
  });
  it('computes valid inclusive byte slices for Range headers', () => {
    expect(parseByteRange('bytes=0-99', 1000)).toEqual({ start: 0, end: 99 });
    expect(parseByteRange('bytes=500-', 1000)).toEqual({ start: 500, end: 999 });
    expect(parseByteRange('bytes=-100', 1000)).toEqual({ start: 900, end: 999 });
    expect(parseByteRange('bytes=1200-1500', 1000)).toBeNull();
  });

  it('renders RTL navigation links and never uses forbidden wording', () => {
    const { container } = render(
      <AppShell title="تعلّم ICT">
        <div>محتوى الدرس</div>
      </AppShell>,
    );

    expect(screen.getAllByRole('link', { name: /الرئيسية/ })[0]).toHaveAttribute('href', '/');
    expect(screen.getAllByRole('link', { name: /المراجعة/ })[0]).toHaveAttribute('href', '/review');
    expect(screen.getAllByRole('link', { name: /الامتحان/ })[0]).toHaveAttribute('href', '/exam');
    expect(screen.getAllByRole('link', { name: /تقدمي/ })[0]).toHaveAttribute('href', '/progress');
    expect(container.textContent).not.toMatch(/(?:ال)?طالب/);
  });

  it('sets aria-current="page" on active desktop and mobile nav links across routes and hides decorative nav icons', () => {
    const cases: Array<{ path: string; activeHref: string }> = [
      { path: '/', activeHref: '/' },
      { path: '/station/station-1', activeHref: '/' },
      { path: '/review', activeHref: '/review' },
      { path: '/exam', activeHref: '/exam' },
      { path: '/progress', activeHref: '/progress' },
    ];

    for (const { path: routePath, activeHref } of cases) {
      mockUsePathname.mockReturnValue(routePath);
      const { container, unmount } = render(
        <AppShell>
          <div>محتوى</div>
        </AppShell>,
      );

      const navs = Array.from(container.querySelectorAll('nav'));
      expect(navs).toHaveLength(2);
      for (const nav of navs) {
        const links = Array.from(nav.querySelectorAll('a'));
        expect(links).toHaveLength(4);
        for (const link of links) {
          const href = link.getAttribute('href');
          if (href === activeHref) {
            expect(link).toHaveAttribute('aria-current', 'page');
          } else {
            expect(link).not.toHaveAttribute('aria-current');
          }
          const iconSvg = link.querySelector('svg');
          expect(iconSvg).toHaveAttribute('aria-hidden', 'true');
        }
      }
      unmount();
    }
  });

  it('includes 206 Partial Content Range handling and offline media fallback in public/sw.js', () => {
    const swPath = path.resolve(process.cwd(), 'public/sw.js');
    const swText = fs.readFileSync(swPath, 'utf8');
    expect(swText).toContain('status: 206');
    expect(swText).toContain('Content-Range');
    expect(swText).toContain('Accept-Ranges');
    expect(swText).toContain('/vendor/skulpt/skulpt.min.js');
  });

  it('excludes /api/ routes from Service Worker caching in public/sw.js', () => {
    const swPath = path.resolve(process.cwd(), 'public/sw.js');
    const swText = fs.readFileSync(swPath, 'utf8');
    expect(swText).toContain("startsWith('/api/')");

    const listeners = new Map<string, (event: unknown) => void>();
    const cachesOpen = vi.fn();
    const fetchMock = vi.fn(() => Promise.resolve(new Response('ok', { status: 200 })));

    const ctx: Record<string, unknown> = {
      URL,
      Request,
      Response,
      Headers,
      Set,
      Promise,
      Number,
      String,
      Array,
      Math,
      parseInt,
      location: { origin: 'https://zaty.example' },
      navigator: { onLine: true },
      caches: { open: cachesOpen, keys: vi.fn(), delete: vi.fn() },
      fetch: fetchMock,
      addEventListener: (type: string, cb: (event: unknown) => void) => {
        listeners.set(type, cb);
      },
      skipWaiting: vi.fn(),
      clients: { claim: vi.fn() },
    };
    ctx.self = ctx;

    vm.createContext(ctx);
    vm.runInContext(swText, ctx);

    const onFetch = listeners.get('fetch');
    expect(onFetch).toBeTypeOf('function');

    for (const apiUrl of [
      'https://zaty.example/api/auth/me',
      'https://zaty.example/api/sync',
      'https://zaty.example/api',
    ]) {
      const respondWith = vi.fn();
      onFetch!({
        request: { method: 'GET', url: apiUrl, mode: 'cors', headers: new Headers() },
        respondWith,
        waitUntil: vi.fn(),
      });
      expect(respondWith).not.toHaveBeenCalled();
    }
    expect(cachesOpen).not.toHaveBeenCalled();
  });
});

const SAMPLE_STATION_PACK: StationPack = {
  id: 'station-10',
  unitId: 'unit-3',
  number: 10,
  title: 'البرمجة النصية وقواعد البيانات',
  description: 'وصف المحطة',
  textbookPages: '',
  access: 'free',
  status: 'ready',
  objectives: ['هدف ١'],
  lessons: [
    {
      id: '10.1',
      stationId: 'station-10',
      unitId: 'unit-3',
      order: 1,
      title: 'الدرس الأول',
      durationMin: 6,
      contentVersion: 1,
      access: 'free',
      status: 'ready',
      objectives: [],
      summary: 'ملخص',
      additionalSources: [],
      sources: [],
      nextStep: { kind: 'lesson', targetId: '10.2', label: 'التالي' },
      cards: [],
    },
    {
      id: '10.2',
      stationId: 'station-10',
      unitId: 'unit-3',
      order: 2,
      title: 'الدرس الثاني المقفل',
      durationMin: 6,
      contentVersion: 1,
      access: 'free',
      status: 'ready',
      objectives: [],
      summary: 'ملخص',
      additionalSources: [],
      sources: [],
      nextStep: { kind: 'stationQuiz', targetId: 'station-10', label: 'الاختبار' },
      cards: [],
    },
  ],
  quizBank: [],
  flashcards: [],
  mediaAssets: [],
};

describe('StationClient offline download validation and ARIA cleanup', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('reports error (never done 0 ملفات) when all media requests return non-200 or fail, handles partial failure, skips already cached files, and omits aria-disabled on locked div', async () => {
    const entries = new Map<string, Response>();
    const cachePutSpy = vi.fn(async (key: string, res: Response) => {
      entries.set(key, res);
    });
    const cacheMatchSpy = vi.fn(async (key: string) => entries.get(key));
    const cachesOpenSpy = vi.fn().mockResolvedValue({
      match: cacheMatchSpy,
      put: cachePutSpy,
    });
    const originalCaches = window.caches;
    Object.defineProperty(window, 'caches', {
      configurable: true,
      value: { open: cachesOpenSpy },
    });

    const postMessageSpy = vi.fn();
    const originalServiceWorker = window.navigator.serviceWorker;
    Object.defineProperty(window.navigator, 'serviceWorker', {
      configurable: true,
      value: {
        controller: { postMessage: postMessageSpy },
      },
    });

    try {
      // 1. All requests return non-200 (404 / 206) -> error status, never done (0 ملفات), no CACHE_STATION_MEDIA
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
        const u = typeof input === 'string' ? input : input instanceof Request ? input.url : input.toString();
        if (u.endsWith('.mp4')) {
          return new Response('partial', { status: 206 });
        }
        return new Response('missing', { status: 404 });
      });

      const mediaUrls = ['/media/video-10-1.mp4', '/media/infographic-10-1.png'];
      const { container, unmount } = render(
        <StationClient
          station={SAMPLE_STATION_PACK}
          courseId="prep3-term2-ict"
          mediaUrls={mediaUrls}
        />,
      );

      // Verify locked sequential lesson div does NOT have invalid aria-disabled
      expect(screen.getByText('الدرس الثاني المقفل')).toBeInTheDocument();
      expect(container.querySelector('div[aria-disabled]')).toBeNull();

      fireEvent.click(
        screen.getByRole('button', { name: /تنزيل وسائط المحطة للمذاكرة بدون نت/ }),
      );

      await waitFor(() => {
        expect(screen.getByRole('status')).toHaveTextContent(/تعذّر تنزيل الوسائط/);
      });
      expect(screen.queryByText(/0 ملفات/)).not.toBeInTheDocument();
      expect(cachePutSpy).not.toHaveBeenCalled();
      expect(postMessageSpy).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: 'CACHE_STATION_MEDIA' }),
      );
      unmount();

      // 2. Partial failure (one 200, one 500) -> caches only valid file, posts only valid URL, shows partial status
      fetchSpy.mockImplementation(async (input) => {
        const u = typeof input === 'string' ? input : input instanceof Request ? input.url : input.toString();
        if (u.endsWith('.png')) {
          return new Response('png-ok', { status: 200 });
        }
        return new Response('server error', { status: 500 });
      });

      const view2 = render(
        <StationClient
          station={SAMPLE_STATION_PACK}
          courseId="prep3-term2-ict"
          mediaUrls={mediaUrls}
        />,
      );

      fireEvent.click(
        screen.getByRole('button', { name: /تنزيل وسائط المحطة للمذاكرة بدون نت/ }),
      );

      await waitFor(() => {
        expect(screen.getByRole('status')).toHaveTextContent(
          /تم حفظ 1 من 2 ملفات، وتعذّر تنزيل 1 ملفات/,
        );
      });
      expect(cachePutSpy).toHaveBeenCalledTimes(1);
      expect(cachePutSpy).toHaveBeenCalledWith(
        '/media/infographic-10-1.png',
        expect.any(Response),
      );
      expect(postMessageSpy).toHaveBeenCalledWith({
        type: 'CACHE_STATION_MEDIA',
        urls: ['/media/infographic-10-1.png'],
      });
      view2.unmount();

      // 3. Already cached file skips fetch on subsequent download
      fetchSpy.mockClear();
      fetchSpy.mockImplementation(async () => new Response('mp4-ok', { status: 200 }));
      render(
        <StationClient
          station={SAMPLE_STATION_PACK}
          courseId="prep3-term2-ict"
          mediaUrls={mediaUrls}
        />,
      );

      fireEvent.click(
        screen.getByRole('button', { name: /تنزيل وسائط المحطة للمذاكرة بدون نت/ }),
      );

      await waitFor(() => {
        expect(screen.getByRole('status')).toHaveTextContent(/تم تنزيل وسائط المحطة \(2 ملفات\)/);
      });
      expect(fetchSpy).toHaveBeenCalledTimes(1);
    } finally {
      Object.defineProperty(window, 'caches', {
        configurable: true,
        value: originalCaches,
      });
      Object.defineProperty(window.navigator, 'serviceWorker', {
        configurable: true,
        value: originalServiceWorker,
      });
    }
  });
});

describe('cloudSync timeouts, bounded retries, logout errors & IDB failure handling', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('retries 5xx and 429 (honoring capped Retry-After) up to maxRetries and does not retry 401/400', async () => {
    vi.useFakeTimers();

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('bad gateway', { status: 502 }))
      .mockResolvedValueOnce(
        new Response('rate limited', {
          status: 429,
          headers: { 'Retry-After': '120' }, // must cap safely at 5000ms
        }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            user: {
              id: 'u-retry',
              email: 'retry@example.com',
              name: 'مريم',
              tier: 'free',
              guardianConsentAt: 1700000000000,
              createdAt: 1700000000000,
            },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        ),
      );
    vi.stubGlobal('fetch', fetchMock);

    const userPromise = fetchCurrentUser();
    await vi.runAllTimersAsync();
    const user = await userPromise;

    expect(user?.email).toBe('retry@example.com');
    expect(fetchMock).toHaveBeenCalledTimes(3);

    // Exhausted 5xx retries stops at 3 attempts (initial + 2 retries)
    fetchMock.mockReset();
    fetchMock.mockResolvedValue(new Response('unavailable', { status: 503 }));
    const failPromise = fetchCurrentUser();
    await vi.runAllTimersAsync();
    const failUser = await failPromise;
    expect(failUser).toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(3);

    // 401 Unauthorized must NOT retry
    fetchMock.mockReset();
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: false, error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    const emptyDb = {
      learningEvents: { orderBy: () => ({ toArray: async () => [] }) },
      frictionEvents: { orderBy: () => ({ toArray: async () => [] }) },
    } as unknown as IctDatabase;
    const unauthRes = await syncProgressWithCloud(emptyDb);
    expect(unauthRes.ok).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('aborts hung fetch requests via AbortController timeout', async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn((_input: RequestInfo | URL, init?: RequestInit) => {
      return new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          reject(new DOMException('The operation was aborted', 'AbortError'));
        });
      });
    });
    vi.stubGlobal('fetch', fetchMock);

    const reqPromise = fetchWithTimeoutAndRetry(
      '/api/auth/me',
      { method: 'GET' },
      { timeoutMs: 100, maxRetries: 1, baseDelayMs: 50 },
    );
    const expectation = expect(reqPromise).rejects.toThrow(/aborted/i);
    await vi.runAllTimersAsync();
    await expectation;
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('catches IndexedDB read failures inside syncProgressWithCloud and parses logoutUser server JSON errors', async () => {
    const brokenDb = {
      learningEvents: {
        orderBy: () => ({
          toArray: async () => {
            throw new Error('QuotaExceededError: IndexedDB unavailable');
          },
        }),
      },
      frictionEvents: {
        orderBy: () => ({ toArray: async () => [] }),
      },
    } as unknown as IctDatabase;

    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const syncRes = await syncProgressWithCloud(brokenDb);
    expect(syncRes.ok).toBe(false);
    expect(syncRes.user).toBeNull();
    expect(syncRes.error).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();

    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: false, error: 'تعذّر إنهاء الجلسة مؤقتًا' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    const logoutRes = await logoutUser();
    expect(logoutRes).toEqual({
      ok: false,
      error: 'تعذّر إنهاء الجلسة مؤقتًا',
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
