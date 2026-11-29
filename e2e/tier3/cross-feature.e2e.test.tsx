import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ExamPage from '@/app/exam/page';
import HomePage from '@/app/page';
import LessonPage from '@/app/lesson/[lessonId]/page';
import ProgressPage from '@/app/progress/page';
import ReviewPage from '@/app/review/page';
import sitemap from '@/app/sitemap';
import StationPage from '@/app/station/[stationId]/page';
import StationQuizPage from '@/app/station/[stationId]/quiz/page';
import { LessonPlayerClient } from '@/app/_components/LessonPlayerClient';
import { ProgressClient } from '@/app/_components/ProgressClient';
import { StationClient } from '@/app/_components/StationClient';
import { InteractiveSimBlock } from '@/components/blocks/InteractiveSimBlock';
import { SITE_URL } from '@/constants/seo';
import { CATALOG_TERMS, getLessonById, getStationById } from '@/content';
import { ACTIVE_COURSE_STORAGE_KEY } from '@/content/catalog';
import { db } from '@/lib/storage/db';
import { resolveMediaUrl } from '@/lib/storage/media';
import { recordLessonCompleted } from '@/lib/storage/progress';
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
import {
  cleanupBrowserState,
  resetBrowserState,
} from '../helpers/domHarness';
import { installSkulptWorkerPolyfill } from '../helpers/skulptHarness';
import { createSwHarness, installBrowserSwBridge } from '../helpers/swHarness';

vi.mock('@sentry/nextjs', () => ({
  captureException: vi.fn(),
}));

describe('Tier 3 — Cross-Feature Pairwise Combinations (8 pairs)', () => {
  let dbCtx: TempDbContext;
  let apiBridge: ApiFetchBridge;
  let restoreWorker: (() => void) | null = null;

  beforeEach(async () => {
    await resetBrowserState();
    dbCtx = await createTempSqliteDb();
    apiBridge = installApiFetchBridge();
  });

  afterEach(async () => {
    restoreWorker?.();
    restoreWorker = null;
    apiBridge.restore();
    dbCtx.cleanup();
    vi.unstubAllEnvs();
    await cleanupBrowserState();
  });

  it('CF1 (FG1 x FG3): switching active course via sl-course-changed re-scopes ExamClient, ReviewClient, and ProgressClient with isolated IndexedDB stats', async () => {
    await recordLessonCompleted('1.1', 'station-1', { xpAwarded: 50 }, db, undefined, 'prep3-term1');
    await recordLessonCompleted(
      '10.1',
      'station-10',
      { xpAwarded: 75 },
      db,
      undefined,
      'prep3-term2-ict',
    );

    const { unmount: unmountExam } = render(<ExamPage />);
    expect(await screen.findByText(/المحطة 1:/)).toBeInTheDocument();
    expect(screen.queryByText(/المحطة 10:/)).not.toBeInTheDocument();

    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'prep3-term2-ict');
    window.dispatchEvent(new CustomEvent('sl-course-changed', { detail: 'prep3-term2-ict' }));

    await waitFor(() => {
      expect(screen.getByText(/المحطة 10:/)).toBeInTheDocument();
    });
    expect(screen.queryByText(/المحطة 1:/)).not.toBeInTheDocument();
    unmountExam();

    const { unmount: unmountReview } = render(<ReviewPage />);
    await waitFor(() => {
      expect(screen.getByText(/المحطة 10 \(/)).toBeInTheDocument();
    });
    unmountReview();

    render(<ProgressPage />);
    await waitFor(() => {
      expect(screen.getByText('75 XP')).toBeInTheDocument();
    });
    expect(screen.getByText('ختام الترم الثاني')).toBeInTheDocument();
  });

  it('CF2 (FG2 x FG3): cloudSync register -> syncProgressWithCloud -> redeemActivationCode(ICT-2027-PRO) -> deleteUserAccount against real SQLite + Dexie', async () => {
    await recordLessonCompleted(
      '11.1',
      'station-11',
      { xpAwarded: 50 },
      db,
      undefined,
      'prep3-term2-ict',
    );

    const reg = await registerWithEmail({
      email: 'cf2-learner@example.com',
      password: 'Password!2026',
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

  it('CF3 (FG5 x FG1): StationClient caches station media into ict-prep3-media-v2 and sw.js serves cached .mp4 with Range 206 offline', async () => {
    const station1 = getStationById('station-1')!;
    const mediaUrls = ['/media/video-1-1.mp4', '/media/caption-1-1.vtt'];
    const sw = createSwHarness({
      origin: window.location.origin,
      fetchImpl: async (input) => {
        const u = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (u.includes('video-1-1.mp4')) {
          return new Response('MP4_BINARY_STREAM_0123456789', {
            status: 200,
            headers: { 'Content-Type': 'video/mp4', 'Content-Length': '27' },
          });
        }
        return new Response('WEBVTT\n\n00:00:00.000 --> 00:00:03.000\nأهلاً', {
          status: 200,
          headers: { 'Content-Type': 'text/vtt' },
        });
      },
    });
    const restoreSw = installBrowserSwBridge(sw);
    apiBridge.restore();
    apiBridge = installApiFetchBridge({
      fallbackFetch: async (input) => {
        const u = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        if (u.includes('video-1-1.mp4')) {
          return new Response('MP4_BINARY_STREAM_0123456789', {
            status: 200,
            headers: { 'Content-Type': 'video/mp4', 'Content-Length': '27' },
          });
        }
        return new Response('WEBVTT\n\n00:00:00.000 --> 00:00:03.000\nأهلاً', {
          status: 200,
          headers: { 'Content-Type': 'text/vtt' },
        });
      },
    });

    try {
      render(
        <StationClient
          station={{
            id: station1.id,
            unitId: station1.unitId,
            number: station1.number,
            title: station1.title,
            description: station1.description,
            textbookPages: station1.textbookPages,
            access: station1.access,
            status: station1.status,
            objectives: station1.objectives,
            mediaAssets: mediaUrls,
            lessons: station1.lessons.map((l) => ({
              id: l.id,
              title: l.title,
              durationMin: l.durationMin,
              status: l.status,
            })),
          }}
          courseId="prep3-term1"
          quizCount={station1.quizBank.length}
          mediaUrls={mediaUrls}
        />,
      );

      fireEvent.click(
        await screen.findByRole('button', { name: /تنزيل وسائط المحطة للمذاكرة بدون نت/ }),
      );
      await waitFor(() => {
        expect(screen.getByText(/تم تنزيل وسائط المحطة/)).toBeInTheDocument();
      });
      await sw.flushSwMessages();

      expect(sw.storeMap.get('ict-prep3-media-v2')?.entries.has('/media/video-1-1.mp4')).toBe(
        true,
      );

      sw.navigatorObj.onLine = false;
      const offlineRange = await sw.dispatchFetch(`${window.location.origin}/media/video-1-1.mp4`, {
        headers: { range: 'bytes=4-9' },
      });
      expect(offlineRange.intercepted).toBe(true);
      expect(offlineRange.response?.status).toBe(206);
      expect(await offlineRange.response?.text()).toBe('BINARY');
    } finally {
      restoreSw();
    }
  });

  it('CF4 (FG6 x FG7): LessonPlayerClient executes Station 11 fillLine codeLab against real Skulpt VFS, gating Next on pass', async () => {
    restoreWorker = installSkulptWorkerPolyfill();
    const lesson111 = getLessonById('11.1')!;
    const fillCard = lesson111.cards.find((c) => c.id === '11.1-c6')!;
    const summaryCard = lesson111.cards[lesson111.cards.length - 1]!;

    render(
      <LessonPlayerClient
        lesson={{ ...lesson111, cards: [fillCard, summaryCard] }}
        stationTitle="المحطة 11"
        courseId="prep3-term2-ict"
      />,
    );

    const nextBtn = await screen.findByRole('button', { name: /التالي/ });
    expect(nextBtn).toBeDisabled();

    // Wrong code using readline() instead of read() -> fails check -> stays locked
    const editor = screen.getByLabelText('محرر كود Python');
    fireEvent.change(editor, {
      target: {
        value: 'f = open("notes.txt", "r")\ncontent = f.readline()\nprint(content)\nf.close()',
      },
    });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => {
      expect(screen.getByText(/لم يطابق ✗/)).toBeInTheDocument();
    });
    expect(nextBtn).toBeDisabled();

    // Correct solution with read() -> passes Skulpt VFS & unlocks Next
    fireEvent.change(editor, {
      target: {
        value: 'f = open("notes.txt", "r")\ncontent = f.read()\nprint(content)\nf.close()',
      },
    });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => {
      expect(nextBtn).toBeEnabled();
    });
  });

  it('CF5 (FG7 x FG3): LessonPlayerClient interactive friction events persist to Dexie and surface in ProgressClient with SL1 export', async () => {
    const lesson62 = getLessonById('6.2')!;
    const simCard = lesson62.cards.find((c) => c.id === '6.2-c3')!;
    const qCard = lesson62.cards.find((c) => c.id === '6.2-c4')!;

    const { unmount } = render(
      <LessonPlayerClient
        lesson={{ ...lesson62, cards: [simCard, qCard] }}
        stationTitle="المحطة 6"
        courseId="prep3-term1"
      />,
    );

    // Wrong attempt on 6.2-sim (w=15, b=10 -> y=40 but wrong w/b)
    const [wSlider, bSlider] = await screen.findAllByRole('slider');
    fireEvent.change(wSlider!, { target: { value: '15' } });
    fireEvent.change(bSlider!, { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من النموذج/ }));

    await waitFor(async () => {
      expect(await db.frictionEvents.count()).toBeGreaterThanOrEqual(1);
    });
    unmount();

    const stations = CATALOG_TERMS[0]!.units.flatMap((u) =>
      u.stations.map((s) => ({
        id: s.id,
        unitId: s.unitId,
        number: s.number,
        title: s.title,
        termId: 'prep3-term1',
        packId: 'prep3-term1',
        lessons: s.lessons.map((l) => ({ id: l.id, title: l.title })),
      })),
    );
    render(<ProgressClient stations={stations} />);
    await waitFor(() => {
      expect(screen.getByText('نقاط تحتاج لمراجعة سريعة')).toBeInTheDocument();
      expect(screen.getByText(/1 محاولات إضافية/)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /نسخ كود التقدم/ }));
    const exportBox = (await screen.findByLabelText(/كود التقدم الاحتياطي/)) as HTMLTextAreaElement;
    expect(exportBox.value.startsWith('SL1:')).toBe(true);
  });

  it('CF6 (FG7 x FG8): renders InteractiveSimBlock across Term 1 AI sims (6.2-sim & 9.1-gans-arena) enforcing anti-spoiler & (w, b) contracts', () => {
    const lesson91 = getLessonById('9.1')!;
    const ganBlock = lesson91.cards
      .flatMap((c) => c.blocks)
      .find((b) => b.type === 'interactiveSim' && b.id === '9.1-gans-arena')!;
    if (ganBlock.type !== 'interactiveSim' || ganBlock.data.mode !== 'gansArena') {
      throw new Error('9.1-gans-arena missing');
    }
    const onGanComplete = vi.fn();
    const { unmount } = render(
      <InteractiveSimBlock data={ganBlock.data} onComplete={onGanComplete} />,
    );
    expect(screen.queryByText(ganBlock.data.rounds[0]!.visualHint!)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /مكشوف — فيه عيب واضح/ }));
    expect(screen.getByText(ganBlock.data.rounds[0]!.visualHint!)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /الجولة التالية/ }));
    fireEvent.click(screen.getByRole('button', { name: /مكشوف — فيه عيب واضح/ }));
    fireEvent.click(screen.getByRole('button', { name: /الجولة التالية/ }));
    fireEvent.click(screen.getByRole('button', { name: /مقنع — خدع المحقّق/ }));
    expect(onGanComplete).toHaveBeenCalledWith(true);
    unmount();

    const lesson62 = getLessonById('6.2')!;
    const simBlock = lesson62.cards
      .flatMap((c) => c.blocks)
      .find((b) => b.type === 'interactiveSim' && b.id === '6.2-sim')!;
    if (simBlock.type !== 'interactiveSim' || simBlock.data.mode !== 'linearModel') {
      throw new Error('6.2-sim missing');
    }
    const onSimComplete = vi.fn();
    const { unmount: unmount62 } = render(
      <InteractiveSimBlock data={simBlock.data} onComplete={onSimComplete} />,
    );
    const [wSlider, bSlider] = screen.getAllByRole('slider');
    fireEvent.change(wSlider!, { target: { value: '15' } });
    fireEvent.change(bSlider!, { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من النموذج/ }));
    expect(screen.getByText(/لا تطابقان معطيات التحدي المطلوبة/)).toBeInTheDocument();
    expect(onSimComplete).not.toHaveBeenCalledWith(true);

    fireEvent.change(wSlider!, { target: { value: '5' } });
    fireEvent.change(bSlider!, { target: { value: '30' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من النموذج/ }));
    expect(onSimComplete).toHaveBeenCalledWith(true);
    unmount62();

    // Verify all remaining Term 1 AI sims (6.1, 6.3, 7.1, 7.2, 8.1, 9.2, 9.3) render cleanly
    for (const lessonId of ['6.1', '6.3', '7.1', '7.2', '8.1', '9.2', '9.3']) {
      const lesson = getLessonById(lessonId)!;
      const sims = lesson.cards.flatMap((c) => c.blocks).filter((b) => b.type === 'interactiveSim');
      expect(sims.length).toBeGreaterThanOrEqual(1);
      for (const s of sims) {
        if (s.type !== 'interactiveSim') continue;
        const { unmount: unmountSim } = render(<InteractiveSimBlock data={s.data} />);
        unmountSim();
      }
    }
  });

  it('CF7 (FG4 x FG1): EVERY route emitted by sitemap() (all 15 stations, 15 quizzes, 47 lessons, and 4 static routes) resolves with zero 404s', async () => {
    const entries = sitemap();
    expect(entries.length).toBe(81);

    let resolvedCount = 0;
    for (const entry of entries) {
      const routePath = entry.url.replace(SITE_URL, '') || '/';

      if (routePath === '/') {
        expect(HomePage()).toBeTruthy();
        resolvedCount += 1;
      } else if (routePath === '/exam') {
        expect(ExamPage()).toBeTruthy();
        resolvedCount += 1;
      } else if (routePath === '/review') {
        expect(ReviewPage()).toBeTruthy();
        resolvedCount += 1;
      } else if (routePath === '/progress') {
        expect(ProgressPage()).toBeTruthy();
        resolvedCount += 1;
      } else if (/^\/station\/([^/]+)\/quiz$/.test(routePath)) {
        const stationId = decodeURIComponent(
          routePath.match(/^\/station\/([^/]+)\/quiz$/)![1]!,
        );
        const quizEl = await StationQuizPage({ params: Promise.resolve({ stationId }) });
        expect(quizEl, `Quiz route failed for ${stationId}`).toBeTruthy();
        resolvedCount += 1;
      } else if (/^\/station\/([^/]+)$/.test(routePath)) {
        const stationId = decodeURIComponent(routePath.match(/^\/station\/([^/]+)$/)![1]!);
        const stationEl = await StationPage({ params: Promise.resolve({ stationId }) });
        expect(stationEl, `Station route failed for ${stationId}`).toBeTruthy();
        resolvedCount += 1;
      } else if (/^\/lesson\/([^/]+)$/.test(routePath)) {
        const lessonId = decodeURIComponent(routePath.match(/^\/lesson\/([^/]+)$/)![1]!);
        const lessonEl = await LessonPage({ params: Promise.resolve({ lessonId }) });
        expect(lessonEl, `Lesson route failed for ${lessonId}`).toBeTruthy();
        resolvedCount += 1;
      } else {
        throw new Error(`Unhandled sitemap route: ${routePath}`);
      }
    }

    expect(resolvedCount).toBe(81);
  });

  it('CF8 (FG5 x FG4): NEXT_PUBLIC_MEDIA_BASE_URL R2 resolution + StationClient REGISTER_MEDIA_ORIGIN lets sw.js cache and serve cross-origin media offline', async () => {
    vi.stubEnv('NEXT_PUBLIC_MEDIA_BASE_URL', 'https://r2-cdn.zaty.example');
    const resolvedPoster = resolveMediaUrl('/media/infographic-12-1.png');
    expect(resolvedPoster).toBe('https://r2-cdn.zaty.example/infographic-12-1.png');

    const sw = createSwHarness({
      origin: window.location.origin,
      fetchImpl: async () =>
        new Response('R2_PNG_CONTENT', {
          status: 200,
          headers: { 'Content-Type': 'image/png', 'Content-Length': '14' },
        }),
    });
    const restoreSw = installBrowserSwBridge(sw);

    try {
      const station12 = getStationById('station-12')!;
      render(
        <StationClient
          station={{
            id: station12.id,
            unitId: station12.unitId,
            number: station12.number,
            title: station12.title,
            description: station12.description,
            textbookPages: station12.textbookPages,
            access: station12.access,
            status: station12.status,
            objectives: station12.objectives,
            mediaAssets: [resolvedPoster],
            lessons: station12.lessons.map((l) => ({
              id: l.id,
              title: l.title,
              durationMin: l.durationMin,
              status: l.status,
            })),
          }}
          courseId="prep3-term2-ict"
          quizCount={station12.quizBank.length}
          mediaUrls={[resolvedPoster]}
        />,
      );

      // StationClient registers cross-origin URL with sw.js on mount, allowing sw fetch interception
      await sw.flushSwMessages();
      const onlineFetch = await sw.dispatchFetch(resolvedPoster);
      expect(onlineFetch.intercepted).toBe(true);
      expect(onlineFetch.response?.status).toBe(200);

      sw.navigatorObj.onLine = false;
      const offlineFetch = await sw.dispatchFetch(resolvedPoster);
      expect(offlineFetch.intercepted).toBe(true);
      expect(offlineFetch.response?.status).toBe(200);
      expect(await offlineFetch.response?.text()).toBe('R2_PNG_CONTENT');
    } finally {
      restoreSw();
    }
  });
});
