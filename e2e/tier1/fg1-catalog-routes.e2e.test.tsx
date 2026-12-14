import '@testing-library/jest-dom/vitest';
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import HomePage from '@/app/page';
import LessonPage from '@/app/lesson/[courseId]/[lessonId]/page';
import ExamPage from '@/app/exam/page';
import ReviewPage from '@/app/review/page';
import ProgressPage from '@/app/progress/page';
import { COURSE_CATALOG, getAllLessons, getExamBankForCourse } from '@/content';
import { cleanupBrowserState, resetBrowserState } from '../helpers/domHarness';
import {
  createTempSqliteDb,
  installApiFetchBridge,
  type ApiFetchBridge,
  type TempDbContext,
} from '../helpers/dbHarness';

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

describe('Tier 1 — FG1: Dynamic Multi-Subject Catalog, Phase 1 Science Routes & Mindsmith Shell', () => {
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
    await cleanupBrowserState();
  });

  it('T1.1.1: HomePage renders Phase 1 Science Unit 1 (3 lessons) and dynamic ICT Phase 2 catalog topology without XP/login UI', async () => {
    render(<HomePage />);

    await waitFor(() => {
      expect(screen.getByRole('link', { name: /ابدأ الدرس الأول/ })).toHaveAttribute(
        'href',
        '/lesson/prep3-term1-science/sci-p3t1-u1-l1',
      );
    });

    // Dynamic course manifest checks
    expect(COURSE_CATALOG.find((c) => c.id === 'prep3-term1-science')?.status).toBe('available');
    expect(COURSE_CATALOG.find((c) => c.id === 'prep3-term1-ict')).toMatchObject({
      status: 'coming_soon',
      badgeText: 'المرحلة ٢',
    });

    expect(screen.getAllByText('العلوم (الترم الأول)').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('التكنولوجيا (ICT)').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('المرحلة ٢').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('heading', { name: /التفاعلات الكيميائية وآثارها البيئية/ })).toBeInTheDocument();

    for (const lesson of getAllLessons('prep3-term1-science')) {
      expect(
        screen.getByRole('link', { name: new RegExp(lesson.title) }),
      ).toHaveAttribute('href', `/lesson/prep3-term1-science/${lesson.id}`);
    }

    expect(document.body.textContent).not.toMatch(/XP|تسجيل الدخول|كود التفعيل|سلسلة الأيام/);
  });

  it('T1.1.2: LessonPage renders standalone MindsmithLessonPlayer for all Science lessons with open navigation', async () => {
    const lessons = getAllLessons('prep3-term1-science');
    expect(lessons.length).toBeGreaterThanOrEqual(3);

    for (const lesson of lessons) {
      mockPathname = `/lesson/prep3-term1-science/${lesson.id}`;
      const el = await LessonPage({
        params: Promise.resolve({
          courseId: 'prep3-term1-science',
          lessonId: lesson.id,
        }),
      });
      const { unmount } = render(el);
      await waitFor(() => {
        expect(screen.getByText(`القسم 1 من ${lesson.sections.length}`)).toBeInTheDocument();
      });
      expect(screen.getAllByRole('link', { name: /العودة للمكتبة|المكتبة/ })[0]).toHaveAttribute(
        'href',
        '/',
      );
      unmount();
    }
  });

  it('T1.1.3: ExamPage, ReviewPage, and ProgressPage render multi-unit Science pools cleanly in RTL without login or XP UI', async () => {
    const expectedExamCount = getExamBankForCourse('prep3-term1-science').length;
    mockPathname = '/exam';
    const { unmount: unmountExam } = render(<ExamPage />);
    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: /اختبار الوحدة الأولى الشامل|الاختبار الشامل للوحدتين|الاختبار الشامل للمنهج/,
        }),
      ).toBeInTheDocument();
    });
    expect(screen.getByText(new RegExp(`${expectedExamCount} سؤالًا موضوعيًا`))).toBeInTheDocument();
    unmountExam();

    mockPathname = '/review';
    const { unmount: unmountReview } = render(<ReviewPage />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /المراجعة بالبطاقات/ })).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: /الكل \(/ })).toBeInTheDocument();
    unmountReview();

    mockPathname = '/progress';
    render(<ProgressPage />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /حفظ التقدم والأوفلاين/ })).toBeInTheDocument();
    });
    expect(
      screen.getByRole('button', { name: /تنزيل وسائط الكورس للمذاكرة بدون نت/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /تنزيل وسائط الوحدة ١/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /تصدير كود التقدّم/ })).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/تسجيل الدخول|إنشاء حساب|كود التفعيل/);
  });
});
