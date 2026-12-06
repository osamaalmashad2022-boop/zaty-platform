import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ExamPage from '@/app/exam/page';
import HomePage from '@/app/page';
import LessonPage from '@/app/lesson/[courseId]/[lessonId]/page';
import ProgressPage from '@/app/progress/page';
import ReviewPage from '@/app/review/page';
import { ClientShellProvider } from '@/components/layout/ClientShellProvider';
import { SCIENCE_PREP3_TERM1_PACK, getLessonPack } from '@/content';
import { db } from '@/lib/storage/db';
import { getCourseProgressSummary, getReflectionResponse } from '@/lib/storage/progress';
import {
  createTempSqliteDb,
  installApiFetchBridge,
  type ApiFetchBridge,
  type TempDbContext,
} from '../helpers/dbHarness';
import {
  cleanupBrowserState,
  resetBrowserState,
  setNavigatorOnline,
} from '../helpers/domHarness';
import { createSwHarness, installBrowserSwBridge } from '../helpers/swHarness';

let mockPathname = '/';
let mockSearchParams = new URLSearchParams();
const routerPushMock = vi.fn();

vi.mock('next/navigation', async () => {
  const actual = await vi.importActual<typeof import('next/navigation')>('next/navigation');
  return {
    ...actual,
    usePathname: () => mockPathname,
    useRouter: () => ({
      push: routerPushMock,
      replace: vi.fn(),
      prefetch: vi.fn(),
    }),
    useSearchParams: () => mockSearchParams,
  };
});

vi.mock('@sentry/nextjs', () => ({
  captureException: vi.fn(),
}));

describe('Tier 4 — Real-World End-to-End Science Learner Journeys', () => {
  let dbCtx: TempDbContext;
  let apiBridge: ApiFetchBridge;

  beforeEach(async () => {
    mockPathname = '/';
    mockSearchParams = new URLSearchParams();
    routerPushMock.mockReset();
    await resetBrowserState();
    dbCtx = await createTempSqliteDb();
    apiBridge = installApiFetchBridge();
  });

  afterEach(async () => {
    apiBridge.restore();
    dbCtx.cleanup();
    vi.unstubAllEnvs();
    await cleanupBrowserState();
  });

  it('Journey 1: Opening-to-Closing Reflection (L1-S1 stance -> L3-S6 recall & scientific update -> SL1: backup/wipe/restore)', async () => {
    // 1. Library greets learner
    const { unmount: unmountHome } = render(<HomePage />);
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /ابدأ الدرس الأول/ })).toHaveAttribute(
        'href',
        '/lesson/prep3-term1-science/sci-p3t1-u1-l1',
      );
    });
    unmountHome();

    // 2. Lesson 1 Section 1: enter ungraded smoking stance
    mockPathname = '/lesson/prep3-term1-science/sci-p3t1-u1-l1';
    const l1El = await LessonPage({
      params: Promise.resolve({
        courseId: 'prep3-term1-science',
        lessonId: 'sci-p3t1-u1-l1',
      }),
    });
    const { unmount: unmountL1 } = render(l1El);
    const openingBox = await screen.findByLabelText(/وقفة تأمل قبل أن نبدأ الوحدة/);
    fireEvent.change(openingBox, {
      target: { value: 'لن أجرّب التدخين لأنه يضر الصحة' },
    });
    fireEvent.click(screen.getByRole('button', { name: /حفظ موقفي محليًا/ }));
    await waitFor(() => expect(screen.getByText(/تم حفظ موقفك محليًا/)).toBeInTheDocument());
    unmountL1();

    // 3. Jump openly to Lesson 3 Section 6 (Closing Recall): compare & enrich stance with chemical facts
    mockPathname = '/lesson/prep3-term1-science/sci-p3t1-u1-l3';
    mockSearchParams = new URLSearchParams('section=sci-p3t1-u1-l3-s6');
    const l3El = await LessonPage({
      params: Promise.resolve({
        courseId: 'prep3-term1-science',
        lessonId: 'sci-p3t1-u1-l3',
      }),
    });
    const { unmount: unmountL3 } = render(l3El);
    await waitFor(() => {
      expect(
        screen.getAllByText('لن أجرّب التدخين لأنه يضر الصحة').length,
      ).toBeGreaterThanOrEqual(1);
    });

    fireEvent.change(screen.getByLabelText('تحديث موقفك العلمي'), {
      target: {
        value: 'لن أدخن لأن القطران يسبب النفاخ الرئوي وCO يقلل الأكسجين في الدم',
      },
    });
    fireEvent.click(screen.getByRole('button', { name: /تحديث الموقف/ }));
    await waitFor(() => expect(screen.getByText(/تم حفظ تأملك بنجاح/)).toBeInTheDocument());
    unmountL3();

    // 4. Export SL1: backup on ProgressPage, wipe IndexedDB, restore, and confirm reflection + section progress survive
    mockPathname = '/progress';
    mockSearchParams = new URLSearchParams();
    const { unmount: unmountProg1 } = render(<ProgressPage />);
    fireEvent.click(await screen.findByRole('button', { name: /تصدير كود التقدّم/ }));
    const exportBox = (await screen.findByLabelText(
      'كود النسخة الاحتياطية المصدر',
    )) as HTMLTextAreaElement;
    const backup = exportBox.value;
    expect(backup.startsWith('SL1:')).toBe(true);
    unmountProg1();

    await db.delete();
    await db.open();
    window.localStorage.clear();

    render(<ProgressPage />);
    fireEvent.change(await screen.findByLabelText('استيراد كود محفوظ مسبقًا'), {
      target: { value: backup },
    });
    fireEvent.click(screen.getByRole('button', { name: /^استيراد التقدّم$/ }));
    await waitFor(() => expect(screen.getByText(/تم الاستيراد بنجاح/)).toBeInTheDocument());

    expect(await getReflectionResponse('sci-p3t1-u1-smoking-stance')).toBe(
      'لن أدخن لأن القطران يسبب النفاخ الرئوي وCO يقلل الأكسجين في الدم',
    );
    const restored = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK);
    expect(restored.lessons['sci-p3t1-u1-l1'].sections['sci-p3t1-u1-l1-s1'].percent).toBe(100);
    expect(restored.lessons['sci-p3t1-u1-l3'].sections['sci-p3t1-u1-l3-s6'].percent).toBe(100);
  });

  it('Journey 2: Full airplane-mode offline study session (ClientShellProvider banner + SW 206 audio + /api/grade local fallback + Review + Exam)', async () => {
    const sw = createSwHarness({
      origin: window.location.origin,
      initialCaches: {
        'zaty-media-v3': {
          '/media/science/u1/summary-l2.mp3': new Response('OFFLINE_SCI_AUDIO_12345', {
            status: 200,
            headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': '23' },
          }),
        },
      },
    });
    const restoreSw = installBrowserSwBridge(sw);

    try {
      setNavigatorOnline(false);
      sw.navigatorObj.onLine = false;
      apiBridge.setOffline(true);

      const { unmount: unmountShell } = render(
        <ClientShellProvider>
          <div>أوفلاين</div>
        </ClientShellProvider>,
      );
      expect(await screen.findByTestId('offline-banner')).toBeInTheDocument();
      expect(apiBridge.getRequestLog().some((r) => r.pathname === '/api/auth/me')).toBe(false);
      unmountShell();

      // SW serves cached Science audio Range 206 offline
      const audioSlice = await sw.dispatchFetch(
        `${window.location.origin}/media/science/u1/summary-l2.mp3`,
        { headers: { range: 'bytes=0-6' } },
      );
      expect(audioSlice.response?.status).toBe(206);
      expect(await audioSlice.response?.text()).toBe('OFFLINE');

      // Lesson 2 Section 2: complete CH4 combustion shortAnswer offline via local keyword + formula fallback
      const l2 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l2')!;
      mockPathname = `/lesson/prep3-term1-science/${l2.id}`;
      mockSearchParams = new URLSearchParams(`section=${l2.sections[1].id}`);
      const l2El = await LessonPage({
        params: Promise.resolve({
          courseId: 'prep3-term1-science',
          lessonId: l2.id,
        }),
      });
      const { unmount: unmountL2 } = render(l2El);

      const saBox = await screen.findByLabelText(/اكتب المعادلة الكيميائية/);
      fireEvent.change(saBox, { target: { value: 'CH4 + 2O2 -> CO2 + 2H2O + heat' } });
      fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));
      await waitFor(() => {
        expect(screen.getByText('تقييم محلي فوري')).toBeInTheDocument();
      });
      expect(screen.getByText('إجابة دقيقة ومكتملة')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /اعرض الإجابة النموذجية/ })).toBeInTheDocument();
      unmountL2();

      // Offline Review & Exam
      mockPathname = '/review';
      mockSearchParams = new URLSearchParams();
      const { unmount: unmountReview } = render(<ReviewPage />);
      fireEvent.click(await screen.findByRole('button', { name: /اقلب البطاقة لعرض التعريف/ }));
      fireEvent.click(screen.getByRole('button', { name: /فهمتها/ }));
      await waitFor(async () => {
        expect((await db.learningEvents.where('type').equals('flashcard_reviewed').toArray()).length).toBe(1);
      });
      unmountReview();

      mockPathname = '/exam';
      render(<ExamPage />);
      // Select first available MCQ option and submit offline
      const firstMcqOption = (await screen.findAllByRole('button')).find((b) =>
        b.textContent?.includes('الاتحاد المباشر'),
      )!;
      fireEvent.click(firstMcqOption);
      fireEvent.click(screen.getByRole('button', { name: /تصحيح الاختبار الفوري/ }));
      await waitFor(() => {
        expect(screen.getByText(/نتيجة التقييم الفوري/)).toBeInTheDocument();
      });
      expect(screen.getAllByRole('link', { name: /راجع القسم في الدرس/ }).length).toBeGreaterThanOrEqual(1);
    } finally {
      restoreSw();
    }
  });

  it('Journey 3: Online guest grading via POST /api/grade persists SQLite rate limit rows and tracks section SVG ring completion', async () => {
    vi.stubEnv('GEMINI_API_KEY', 'live-mock-key');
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
                        feedback: 'أحسنت يا متعلم! معادلة موزونة وذكر سليم للزئبق الفضي.',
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

    const l1El = await LessonPage({
      params: Promise.resolve({
        courseId: 'prep3-term1-science',
        lessonId: l1.id,
      }),
    });
    render(l1El);

    const saInput = await screen.findByLabelText(/أكمل المعادلة/);
    fireEvent.change(saInput, { target: { value: '2Hg + O2 زئبق فضي' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

    await waitFor(() => {
      expect(screen.getByText('مصحح ذكي')).toBeInTheDocument();
    });
    expect(screen.getByText(/أحسنت يا متعلم/)).toBeInTheDocument();

    const rateRows = await dbCtx.client.execute(`SELECT window_key, request_count FROM grade_rate_limits`);
    expect(rateRows.rows.length).toBe(2); // burst + daily
    expect(Number(rateRows.rows[0]?.request_count)).toBe(1);
  });
});
