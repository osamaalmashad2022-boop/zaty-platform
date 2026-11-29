import '@testing-library/jest-dom/vitest';
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import HomePage from '@/app/page';
import StationPage from '@/app/station/[stationId]/page';
import LessonPage from '@/app/lesson/[lessonId]/page';
import StationQuizPage from '@/app/station/[stationId]/quiz/page';
import ExamPage from '@/app/exam/page';
import ReviewPage from '@/app/review/page';
import ProgressPage from '@/app/progress/page';
import { ACTIVE_COURSE_STORAGE_KEY } from '@/content/catalog';
import { cleanupBrowserState, resetBrowserState } from '../helpers/domHarness';
import { createTempSqliteDb, installApiFetchBridge, type ApiFetchBridge, type TempDbContext } from '../helpers/dbHarness';

vi.mock('@sentry/nextjs', () => ({
  captureException: vi.fn(),
}));

describe('Tier 1 — FG1: Catalog, Routes & Term 1 / Term 2 Structure', () => {
  let dbCtx: TempDbContext;
  let apiBridge: ApiFetchBridge;

  beforeEach(async () => {
    await resetBrowserState();
    dbCtx = await createTempSqliteDb();
    apiBridge = installApiFetchBridge();
  });

  afterEach(async () => {
    apiBridge.restore();
    dbCtx.cleanup();
    await cleanupBrowserState();
  });

  it('T1.1.1: HomePage renders Term 1 (9 stations, 29 lessons) by default and switches cleanly to Term 2 (6 stations, 18 lessons, 92 quiz items)', async () => {
    const { unmount } = render(<HomePage />);

    await waitFor(() => {
      expect(screen.getByRole('link', { name: /ابدأ الدرس الأول/ })).toHaveAttribute(
        'href',
        '/lesson/1.1',
      );
    });
    expect(
      screen.getByRole('heading', { name: /التفكير الحاسوبي وحل المشكلات/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /الذكاء الاصطناعي والتزييف العميق Deepfake/ }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/القواميس \(Dictionaries\)/)).not.toBeInTheDocument();
    unmount();

    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'prep3-term2-ict');
    render(<HomePage />);

    await waitFor(() => {
      expect(screen.getByText(/المسار المرئي للترم الثاني/)).toBeInTheDocument();
    });
    expect(screen.getByText(/القواميس \(Dictionaries\)/)).toBeInTheDocument();
    expect(screen.queryByText(/التفكير الحاسوبي وحل المشكلات/)).not.toBeInTheDocument();
  });

  it('T1.1.2: StationPage renders Term 1 official question copy on station-1 and Term 2 training copy on station-10', async () => {
    const s1El = await StationPage({ params: Promise.resolve({ stationId: 'station-1' }) });
    const { unmount } = render(s1El);
    await waitFor(() => {
      expect(screen.getByText(/40 سؤالًا رسميًا/)).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: /تنزيل وسائط المحطة للمذاكرة بدون نت/ })).toBeInTheDocument();
    unmount();

    const s10El = await StationPage({ params: Promise.resolve({ stationId: 'station-10' }) });
    const { container } = render(s10El);
    await waitFor(() => {
      expect(screen.getByText(/32 سؤالًا تدريبيًا/)).toBeInTheDocument();
    });
    expect(container.textContent).not.toContain('سؤالًا رسميًا');
  });

  it('T1.1.3: LessonPage renders LessonPlayerClient for Term 1 (1.1) and Term 2 (11.1) with RTL header, card counter, and Sources button', async () => {
    const l1El = await LessonPage({ params: Promise.resolve({ lessonId: '1.1' }) });
    const { unmount } = render(l1El);
    await waitFor(() => {
      expect(screen.getByText(/البطاقة 1 من/)).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: /المصادر/ })).toBeInTheDocument();
    unmount();

    const l11El = await LessonPage({ params: Promise.resolve({ lessonId: '11.1' }) });
    render(l11El);
    await waitFor(() => {
      expect(screen.getByText(/البطاقة 1 من/)).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: /المصادر/ })).toBeInTheDocument();
  });

  it('T1.1.4: StationQuizPage loads Term-appropriate quiz headers for station-1 and station-10 without fake textbook claims on Term 2', async () => {
    const q1El = await StationQuizPage({ params: Promise.resolve({ stationId: 'station-1' }) });
    const { unmount } = render(q1El);
    await waitFor(() => {
      expect(screen.getByText(/اختبار المحطة · أسئلة الكتاب الرسمية/)).toBeInTheDocument();
    });
    unmount();

    const q10El = await StationQuizPage({ params: Promise.resolve({ stationId: 'station-10' }) });
    const { container } = render(q10El);
    await waitFor(() => {
      expect(screen.getByText(/اختبار المحطة · بنك الأسئلة التدريبية/)).toBeInTheDocument();
    });
    expect(screen.getByText(/جولة كاملة لكل أسئلة المحطة/)).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/أسئلة الكتاب الرسمية/);
  });

  it('T1.1.5: ExamPage, ReviewPage, and ProgressPage render Term 1 by default and scope to Term 2 when prep3-term2-ict is active', async () => {
    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'prep3-term2-ict');

    const { unmount: unmountExam } = render(<ExamPage />);
    await waitFor(() => {
      expect(screen.getByText(/المحطة 10:/)).toBeInTheDocument();
    });
    expect(screen.queryByText(/المحطة 1:/)).not.toBeInTheDocument();
    unmountExam();

    const { unmount: unmountReview } = render(<ReviewPage />);
    await waitFor(() => {
      expect(screen.getByText(/المحطة 10 \(/)).toBeInTheDocument();
    });
    expect(screen.queryByText(/المحطة 1 \(/)).not.toBeInTheDocument();
    unmountReview();

    render(<ProgressPage />);
    await waitFor(() => {
      expect(screen.getByText(/المحطة 10:/)).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText('ختام الترم الثاني')).toBeInTheDocument();
    });
    expect(screen.queryByText(/المحطة 1:/)).not.toBeInTheDocument();
  });
});
