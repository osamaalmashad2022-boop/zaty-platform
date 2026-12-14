import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ExamPage from '@/app/exam/page';
import HomePage from '@/app/page';
import LessonPage from '@/app/lesson/[courseId]/[lessonId]/page';
import ProgressPage from '@/app/progress/page';
import ReviewPage from '@/app/review/page';
import sitemap from '@/app/sitemap';
import { MindsmithLessonPlayer } from '@/app/_components/MindsmithLessonPlayer';
import { ProgressClient } from '@/app/_components/ProgressClient';
import { ClientShellProvider } from '@/components/layout/ClientShellProvider';
import { SITE_URL } from '@/constants/seo';
import {
  SCIENCE_PREP3_TERM1_PACK,
  getAllCoursePacks,
  getAllLessons,
  getLessonPack,
} from '@/content';
import { db } from '@/lib/storage/db';
import { resolveMediaUrl } from '@/lib/storage/media';
import {
  getCourseProgressSummary,
  recordLessonCompleted,
  saveReflectionResponse,
} from '@/lib/storage/progress';
import {
  deleteUserAccount,
  redeemActivationCode,
  registerWithEmail,
  syncProgressWithCloud,
} from '@/lib/sync/cloudSync';
import {
  createTempSqliteDb,
  installApiFetchBridge,
  type ApiFetchBridge,
  type TempDbContext,
} from '../helpers/dbHarness';
import { cleanupBrowserState, resetBrowserState } from '../helpers/domHarness';
import { createSwHarness, installBrowserSwBridge } from '../helpers/swHarness';

let mockPathname = '/';
let mockSearchParams = new URLSearchParams();

vi.mock('next/navigation', async () => {
  const actual = await vi.importActual<typeof import('next/navigation')>('next/navigation');
  return {
    ...actual,
    usePathname: () => mockPathname,
    useRouter: () => ({
      push: vi.fn(),
      replace: vi.fn(),
      prefetch: vi.fn(),
    }),
    useSearchParams: () => mockSearchParams,
  };
});

vi.mock('@sentry/nextjs', () => ({
  captureException: vi.fn(),
}));

describe('Tier 3 — Cross-Feature Pairwise Combinations (Phase 1 Science + Mindsmith)', () => {
  let dbCtx: TempDbContext;
  let apiBridge: ApiFetchBridge;

  beforeEach(async () => {
    mockPathname = '/';
    mockSearchParams = new URLSearchParams();
    await resetBrowserState();
    dbCtx = await createTempSqliteDb();
    apiBridge = installApiFetchBridge();
  });

  afterEach(async () => {
    apiBridge.restore();
    dbCtx.cleanup();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    await cleanupBrowserState();
  });

  it('CF1 (FG1 x FG3): Lesson player progress & smoking-stance reflection persist in Dexie and update LibraryClient & ProgressClient', async () => {
    const l1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')!;
    mockPathname = `/lesson/prep3-term1-science/${l1.id}`;

    const { unmount: unmountPlayer } = render(
      <MindsmithLessonPlayer coursePack={SCIENCE_PREP3_TERM1_PACK} lesson={l1} />,
    );

    // Save opening reflection in L1-S1
    const reflectionInput = await screen.findByLabelText(/وقفة تأمل قبل أن نبدأ الوحدة/);
    fireEvent.change(reflectionInput, { target: { value: 'سأرفض التدخين دائمًا' } });
    fireEvent.click(screen.getByRole('button', { name: /حفظ موقفي محليًا/ }));
    await waitFor(() => expect(screen.getByText(/تم حفظ موقفك محليًا/)).toBeInTheDocument());

    // Jump openly to L1-S4 (Reactivity Series) -> records section view in Dexie
    const secButtons = screen.getByRole('navigation', { name: 'أقسام الدرس' }).querySelectorAll('button');
    fireEvent.click(secButtons[3]!);
    await waitFor(() => expect(screen.getByText(`القسم 4 من ${l1.sections.length}`)).toBeInTheDocument());
    await waitFor(async () => {
      const summary = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK);
      expect(summary.lastVisited?.sectionId).toBe(l1.sections[3].id);
    });
    unmountPlayer();

    // LibraryClient shows resume bar pointing to L1-S4
    mockPathname = '/';
    const { unmount: unmountLib } = render(<HomePage />);
    await waitFor(() => {
      expect(screen.getByText(/آخر ما توقفت عنده:/)).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: /كمّل الدرس/ })).toHaveAttribute(
      'href',
      '/lesson/prep3-term1-science/sci-p3t1-u1-l1?section=sci-p3t1-u1-l1-s4',
    );
    unmountLib();

    // ProgressClient shows non-zero progress & exports SL1: containing reflection
    mockPathname = '/progress';
    render(<ProgressClient coursePack={SCIENCE_PREP3_TERM1_PACK} />);
    await waitFor(() => {
      expect(screen.queryByText('الإجمالي: 0٪')).not.toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /تصدير كود التقدّم/ }));
    const exportBox = (await screen.findByLabelText('كود النسخة الاحتياطية المصدر')) as HTMLTextAreaElement;
    expect(exportBox.value.startsWith('SL1:')).toBe(true);
  });

  it('CF2 (FG2 x FG3): Preserved backend cloudSync register -> syncProgressWithCloud -> redeemActivationCode -> deleteUserAccount works with Science events', async () => {
    await recordLessonCompleted(
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1',
      {},
      db,
      undefined,
      'prep3-term1-science',
    );

    const reg = await registerWithEmail({
      email: 'cf2-science@example.com',
      password: 'Password!2027',
      name: 'لينا',
      guardianConsent: true,
    });
    expect(reg.ok).toBe(true);
    expect(apiBridge.getCookie('sl_session')).toBeTruthy();

    const synced = await syncProgressWithCloud(db);
    expect(synced.ok).toBe(true);
    expect(synced.serverEventCount).toBe(1);

    const activated = await redeemActivationCode('ICT-2027-PRO');
    expect(activated.ok).toBe(true);
    expect(activated.tier).toBe('premium');

    const deleted = await deleteUserAccount({ clearLocal: true, dbOverride: db });
    expect(deleted.ok).toBe(true);
    expect(apiBridge.getCookie('sl_session')).toBeUndefined();
    expect(await db.learningEvents.count()).toBe(0);
  });

  it('CF3 (FG5 x FG1): ProgressClient caches Science media into zaty-media-v4 and sw.js serves cached .mp3 with Range 206 offline', async () => {
    const sw = createSwHarness({
      origin: window.location.origin,
      fetchImpl: async (input) => {
        const u = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (u.includes('summary-l1.mp3')) {
          return new Response('MP3_AUDIO_STREAM_0123456789', {
            status: 200,
            headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': '27' },
          });
        }
        return new Response('asset-ok', {
          status: 200,
          headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': '8' },
        });
      },
    });
    const restoreSw = installBrowserSwBridge(sw);
    apiBridge.restore();
    apiBridge = installApiFetchBridge({
      fallbackFetch: async () => new Response('ok', { status: 200 }),
    });

    try {
      render(<ProgressClient coursePack={SCIENCE_PREP3_TERM1_PACK} />);
      fireEvent.click(
        await screen.findByRole('button', { name: /تنزيل وسائط الكورس للمذاكرة بدون نت/ }),
      );
      await waitFor(() => {
        expect(screen.getByText(/تم إرسال طلب تنزيل الوسائط/)).toBeInTheDocument();
      });
      await sw.flushSwMessages();

      expect(
        sw.storeMap.get('zaty-media-v4')?.entries.has('/media/science/u1/summary-l1.mp3'),
      ).toBe(true);

      sw.navigatorObj.onLine = false;
      const offlineRange = await sw.dispatchFetch(
        `${window.location.origin}/media/science/u1/summary-l1.mp3`,
        { headers: { range: 'bytes=4-8' } },
      );
      expect(offlineRange.intercepted).toBe(true);
      expect(offlineRange.response?.status).toBe(206);
      expect(await offlineRange.response?.text()).toBe('AUDIO');
    } finally {
      restoreSw();
    }
  });

  it('CF4 (Grading x SQLite x UI): MindsmithLessonPlayer shortAnswer calls real POST /api/grade route, hits SQLite rate limit on 11th burst, and falls back locally', async () => {
    const dateNowSpy = vi
      .spyOn(Date, 'now')
      .mockReturnValue(Date.UTC(2026, 11, 6, 7, 10, 15));
    try {
      vi.stubEnv('GEMINI_API_KEY', 'test-gem-key');
      apiBridge.restore();
      apiBridge = installApiFetchBridge({
        fallbackFetch: async () =>
          new Response(
            JSON.stringify({
              candidates: [
                {
                  content: {
                    parts: [
                      {
                        text: JSON.stringify({
                          status: 'correct',
                          score: 1,
                          feedback: 'إجابة ممتازة يا متعلم!',
                          matchedConcepts: ['2Hg', 'O2'],
                          missingConcepts: [],
                        }),
                      },
                    ],
                  },
                },
              ],
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          ),
      });

      const l1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')!;
      mockPathname = `/lesson/prep3-term1-science/${l1.id}`;
      mockSearchParams = new URLSearchParams(`section=${l1.sections[1].id}`);

      render(<MindsmithLessonPlayer coursePack={SCIENCE_PREP3_TERM1_PACK} lesson={l1} />);
      const saInput = await screen.findByLabelText(/أكمل المعادلة/);
      fireEvent.change(saInput, { target: { value: '2Hg + O2 زئبق فضي' } });

      const checkBtn = screen.getByRole('button', { name: /تحقق من الإجابة/ });
      for (let i = 0; i < 10; i += 1) {
        fireEvent.click(checkBtn);
        await waitFor(() => {
          expect(screen.getByText('إجابة دقيقة ومكتملة')).toBeInTheDocument();
          expect(checkBtn).toBeEnabled();
          expect(
            apiBridge.getRequestLog().filter((r) => r.pathname === '/api/grade'),
          ).toHaveLength(i + 1);
        });
      }

      // 11th request within the same pinned minute -> 429 from SQLite -> UI automatically activates local-offline fallback!
      fireEvent.click(checkBtn);
      await waitFor(() => {
        expect(screen.getByText('تقييم محلي فوري')).toBeInTheDocument();
      });
      expect(screen.getByRole('button', { name: /اعرض الإجابة النموذجية/ })).toBeInTheDocument();
    } finally {
      dateNowSpy.mockRestore();
    }
  });

  it('CF5 (FG7 x FG3): LessonTile wrong attempts record frictionEvents in Dexie and surface in ProgressClient', async () => {
    const l1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')!;
    mockPathname = `/lesson/prep3-term1-science/${l1.id}`;
    mockSearchParams = new URLSearchParams(`section=${l1.sections[1].id}`);

    const { unmount } = render(
      <MindsmithLessonPlayer coursePack={SCIENCE_PREP3_TERM1_PACK} lesson={l1} />,
    );

    const radios = await screen.findAllByRole('radio');
    // Pick a wrong option (first check which one isn't correct by clicking and checking weakSpots, or click all wrong via text)
    const wrongBtn = radios.find((r) => r.textContent?.includes('النيتروجين')) ?? radios[0]!;
    fireEvent.click(wrongBtn);
    fireEvent.click(screen.getByRole('button', { name: /تأكد من إجابتك/ }));

    await waitFor(async () => {
      const summary = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK);
      expect(summary.weakSpots.length).toBeGreaterThanOrEqual(1);
    });
    unmount();

    mockPathname = '/progress';
    render(<ProgressClient coursePack={SCIENCE_PREP3_TERM1_PACK} />);
    await waitFor(() => {
      expect(screen.getByText(/محاولات غير صحيحة: 1/)).toBeInTheDocument();
    });
  });

  it('CF6 (L1 x L3 Reflection): sci-p3t1-u1-smoking-stance saved in Lesson 1 is recalled in Lesson 3 closing section', async () => {
    await saveReflectionResponse('sci-p3t1-u1-smoking-stance', 'قراري من البداية: لا للتدخين');
    const l3 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l3')!;
    mockPathname = `/lesson/prep3-term1-science/${l3.id}`;
    mockSearchParams = new URLSearchParams(`section=${l3.sections[l3.sections.length - 1].id}`);

    render(<MindsmithLessonPlayer coursePack={SCIENCE_PREP3_TERM1_PACK} lesson={l3} />);
    await waitFor(() => {
      expect(
        screen.getAllByText('قراري من البداية: لا للتدخين').length,
      ).toBeGreaterThanOrEqual(1);
    });
    fireEvent.click(screen.getByRole('button', { name: /^إتمام الدرس$/ }));
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /المراجعة بالبطاقات/ })).toHaveAttribute(
        'href',
        '/review?unit=sci-p3t1-u1',
      );
    });
    expect(screen.getByRole('link', { name: /ابدأ اختبار الوحدة/ })).toHaveAttribute(
      'href',
      '/exam?unit=sci-p3t1-u1',
    );
  });

  it('CF7 (FG4 x FG1): EVERY route emitted by sitemap() resolves cleanly with zero 404s', async () => {
    const entries = sitemap();
    const allLessons = getAllCoursePacks().flatMap((pack) => getAllLessons(pack.courseId));
    const expectedCount = 4 + allLessons.length;
    expect(entries).toHaveLength(expectedCount);

    let resolved = 0;
    for (const entry of entries) {
      const routePath = entry.url.replace(SITE_URL, '') || '/';
      if (routePath === '/') {
        expect(HomePage()).toBeTruthy();
        resolved += 1;
      } else if (routePath === '/exam') {
        expect(ExamPage()).toBeTruthy();
        resolved += 1;
      } else if (routePath === '/review') {
        expect(ReviewPage()).toBeTruthy();
        resolved += 1;
      } else if (routePath === '/progress') {
        expect(ProgressPage()).toBeTruthy();
        resolved += 1;
      } else if (/^\/lesson\/([^/]+)\/([^/]+)$/.test(routePath)) {
        const [, courseId, lessonId] = routePath.match(/^\/lesson\/([^/]+)\/([^/]+)$/)!;
        const el = await LessonPage({
          params: Promise.resolve({
            courseId: decodeURIComponent(courseId!),
            lessonId: decodeURIComponent(lessonId!),
          }),
        });
        expect(el).toBeTruthy();
        resolved += 1;
      } else {
        throw new Error(`Unhandled sitemap route: ${routePath}`);
      }
    }
    expect(resolved).toBe(expectedCount);
  });

  it('CF8 (FG5 x FG4): NEXT_PUBLIC_MEDIA_BASE_URL + ClientShellProvider REGISTER_MEDIA_ORIGIN caches R2 media offline without auth polling', async () => {
    vi.stubEnv('NEXT_PUBLIC_MEDIA_BASE_URL', 'https://r2-cdn.zaty.example');
    const resolvedCover = resolveMediaUrl('science/u1/cover-l1.png');
    expect(resolvedCover).toBe('https://r2-cdn.zaty.example/science/u1/cover-l1.png');

    const sw = createSwHarness({
      origin: window.location.origin,
      fetchImpl: async () =>
        new Response('R2_COVER_PNG', {
          status: 200,
          headers: { 'Content-Type': 'image/png', 'Content-Length': '12' },
        }),
    });
    const restoreSw = installBrowserSwBridge(sw);

    try {
      render(
        <ClientShellProvider>
          <div>محتوى العلوم</div>
        </ClientShellProvider>,
      );

      await sw.flushSwMessages();
      // ClientShellProvider must NEVER poll /api/auth/me
      expect(apiBridge.getRequestLog().some((r) => r.pathname === '/api/auth/me')).toBe(false);

      const onlineFetch = await sw.dispatchFetch(resolvedCover);
      expect(onlineFetch.intercepted).toBe(true);
      expect(onlineFetch.response?.status).toBe(200);

      sw.navigatorObj.onLine = false;
      const offlineFetch = await sw.dispatchFetch(resolvedCover);
      expect(offlineFetch.intercepted).toBe(true);
      expect(offlineFetch.response?.status).toBe(200);
      expect(await offlineFetch.response?.text()).toBe('R2_COVER_PNG');
    } finally {
      restoreSw();
    }
  });
});
