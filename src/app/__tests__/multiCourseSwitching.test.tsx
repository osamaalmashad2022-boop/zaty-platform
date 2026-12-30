import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import React from 'react';
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ICT_PREP3_TERM1_PACK,
  SCIENCE_PREP3_TERM1_PACK,
} from '@/content';
import {
  getAllCourseBundles,
  getCourseBundleById,
  getExamCourseBundles,
  getLessonShellCoursePack,
  getReviewCourseBundles,
  getShellCourseBundles,
} from '@/content/bundles';
import {
  getCourseProgressSummary,
  recordSectionViewed,
  recordTileAttempt,
} from '@/lib/storage/progress';
import {
  ACTIVE_COURSE_STORAGE_KEY,
  COURSE_CATALOG,
  getStoredActiveCourseId,
} from '@/content/catalog';
import { db } from '@/lib/storage/db';
import type { CourseBundle } from '@/types/curriculum';
import { LibraryClient } from '../_components/LibraryClient';
import { ReviewClient } from '../_components/ReviewClient';
import { ExamClient } from '../_components/ExamClient';
import { ProgressClient } from '../_components/ProgressClient';
import { MindsmithLessonPlayer } from '../_components/MindsmithLessonPlayer';
import { buildCourseScopedHref } from '../_components/unitUtils';

let mockPathname = '/';
let mockSearchParams = new URLSearchParams();
const routerPushMock = vi.fn();
const routerReplaceMock = vi.fn();

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({
    push: routerPushMock,
    replace: routerReplaceMock,
    prefetch: vi.fn(),
  }),
  useSearchParams: () => mockSearchParams,
}));

describe('Multi-Course Switching Architecture (Science <-> live ICT CourseBundle)', () => {
  function getBundles(): {
    scienceBundle: CourseBundle;
    ictBundle: CourseBundle;
    allBundles: CourseBundle[];
  } {
    const scienceBundle = getCourseBundleById('prep3-term1-science')!;
    const ictBundle = getCourseBundleById('prep3-term1-ict')!;
    return {
      scienceBundle,
      ictBundle,
      allBundles: getAllCourseBundles(),
    };
  }

  beforeEach(async () => {
    mockPathname = '/';
    mockSearchParams = new URLSearchParams();
    routerPushMock.mockReset();
    routerReplaceMock.mockReset();
    window.localStorage.clear();
    await db.delete();
    await db.open();
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('buildCourseScopedHref keeps Phase 1 Science links concise while scoping non-default courses via ?course=', () => {
    expect(buildCourseScopedHref('/review', 'prep3-term1-science', { unit: 'sci-p3t1-u1' })).toBe(
      '/review?unit=sci-p3t1-u1',
    );
    expect(buildCourseScopedHref('/review', 'prep3-term1-science')).toBe('/review');
    expect(buildCourseScopedHref('/', 'prep3-term1-ict')).toBe('/?course=prep3-term1-ict');
    expect(buildCourseScopedHref('/exam', 'prep3-term1-ict', { unit: 'ict-p3t1-u1' })).toBe(
      '/exam?course=prep3-term1-ict&unit=ict-p3t1-u1',
    );
  });

  it('switches cleanly between Science and ICT in LibraryClient via ?course= and sidebar click without stale links or «طالب» text', async () => {
    const { scienceBundle, ictBundle, allBundles } = getBundles();
    expect(ictBundle.coursePack).toBe(ICT_PREP3_TERM1_PACK);

    // 1. Default root URL starts on Science, and clicking available ICT in sidebar switches immediately
    const { unmount } = render(
      <LibraryClient
        coursePack={scienceBundle.coursePack}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );

    expect(screen.getByRole('link', { name: /أنواع التفاعلات الكيميائية/ })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /التكنولوجيا \(ICT\)/ }));

    await waitFor(() => {
      expect(screen.getByRole('link', { name: /التفكير الحاسوبي وحل المشكلات/ })).toBeInTheDocument();
    });
    expect(window.localStorage.getItem(ACTIVE_COURSE_STORAGE_KEY)).toBe('prep3-term1-ict');

    // Course-scoped quiet tool & unit links update automatically
    expect(screen.getByRole('link', { name: /المراجعة بالبطاقات/ })).toHaveAttribute(
      'href',
      '/review?course=prep3-term1-ict',
    );
    expect(screen.getByRole('link', { name: /بطاقات الوحدة ١/ })).toHaveAttribute(
      'href',
      '/review?course=prep3-term1-ict&unit=ict-p3t1-u1',
    );
    expect(screen.getByRole('link', { name: /تقييم الوحدة ١/ })).toHaveAttribute(
      'href',
      '/exam?course=prep3-term1-ict&unit=ict-p3t1-u1',
    );
    expect(document.body.textContent).not.toMatch(/طالب|طلاب|طالبة|طالبات/);

    // Unmount and remount without clearing localStorage -> ICT selection is restored with real COURSE_CATALOG
    unmount();
    const { unmount: unmountRestored } = render(
      <LibraryClient
        coursePack={scienceBundle.coursePack}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /التفكير الحاسوبي وحل المشكلات/ })).toBeInTheDocument();
    });
    unmountRestored();

    // Live ICT & Math courses restore on default catalog, while a coming_soon course falls back to Science
    expect(getStoredActiveCourseId()).toBe('prep3-term1-ict');
    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'prep3-term1-math');
    expect(getStoredActiveCourseId()).toBe('prep3-term1-math');
    const catalogWithComingSoon = [
      ...COURSE_CATALOG,
      {
        ...COURSE_CATALOG[0]!,
        id: 'prep3-term1-arabic-soon',
        subjectId: 'arabic' as const,
        subjectName: 'اللغة العربية',
        status: 'coming_soon' as const,
        badgeText: 'قريبًا',
        unitsCount: 0,
        lessonsCount: 0,
        quizCount: 0,
        packId: undefined,
      },
    ];
    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'prep3-term1-arabic-soon');
    expect(getStoredActiveCourseId(catalogWithComingSoon)).toBe('prep3-term1-science');
  });

  it('resolves ReviewClient, ExamClient, ProgressClient, and MindsmithLessonPlayer for non-default course via ?course=', async () => {
    const { scienceBundle, ictBundle, allBundles } = getBundles();
    mockSearchParams = new URLSearchParams('course=prep3-term1-ict');

    // ReviewClient shows ICT flashcards instead of Science
    mockPathname = '/review';
    const { unmount: unmountReview } = render(
      <ReviewClient
        coursePack={scienceBundle.coursePack}
        flashcards={scienceBundle.flashcards}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );
    expect(screen.getByText('التفكير الحاسوبي')).toBeInTheDocument();
    expect(screen.queryByText(/المعادلة الكيميائية/)).not.toBeInTheDocument();
    unmountReview();

    // ExamClient shows ICT exam questions and submits cleanly under ICT unit scope
    mockPathname = '/exam';
    const { unmount: unmountExam } = render(
      <ExamClient
        coursePack={scienceBundle.coursePack}
        examBank={scienceBundle.examBank}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );
    expect(
      screen.getByText(/ما المصطلح العلمي في التفكير الحاسوبي الذي يعبّر عن التركيز على المعلومات المهمة/),
    ).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: 'التجريد (Abstraction)' })[0]!);
    fireEvent.click(screen.getByRole('button', { name: /تصحيح الاختبار الفوري/ }));
    await waitFor(() => {
      expect(screen.getByText('إجابة صحيحة')).toBeInTheDocument();
    });
    unmountExam();

    // ProgressClient shows ICT unit & lessons
    mockPathname = '/progress';
    const { unmount: unmountProg } = render(
      <ProgressClient
        coursePack={scienceBundle.coursePack}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );
    expect(screen.getByText(/الذكاء الاصطناعي ولغات البرمجة/)).toBeInTheDocument();
    unmountProg();

    // MindsmithLessonPlayer preserves course scope in both library links & completion review/exam CTAs
    const ictLastLesson = ictBundle.coursePack.units[1]!.lessons[3]!;
    const lastSectionId = ictLastLesson.sections[ictLastLesson.sections.length - 1]!.id;
    mockPathname = `/lesson/prep3-term1-ict/${ictLastLesson.id}`;
    mockSearchParams = new URLSearchParams(`section=${lastSectionId}`);
    render(<MindsmithLessonPlayer coursePack={ictBundle.coursePack} lesson={ictLastLesson} />);
    expect(screen.getByRole('link', { name: /العودة للمكتبة/ })).toHaveAttribute(
      'href',
      '/?course=prep3-term1-ict',
    );
    expect(screen.getByRole('link', { name: /^المكتبة$/ })).toHaveAttribute(
      'href',
      '/?course=prep3-term1-ict',
    );

    fireEvent.click(screen.getByRole('button', { name: /إتمام الدرس/ }));
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /المراجعة بالبطاقات/ })).toHaveAttribute(
        'href',
        '/review?course=prep3-term1-ict&unit=ict-p3t1-u2',
      );
      expect(screen.getByRole('link', { name: /ابدأ اختبار الوحدة/ })).toHaveAttribute(
        'href',
        '/exam?course=prep3-term1-ict&unit=ict-p3t1-u2',
      );
    });
  });

  it('resolves ?unit= owning bundle before stored course in ReviewClient and ExamClient while keeping explicit ?course= precedence', async () => {
    const { scienceBundle, allBundles } = getBundles();
    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'prep3-term1-ict');

    // 1. /review?unit=sci-p3t1-u1 (no ?course=) resolves Science even though localStorage saved ICT
    mockPathname = '/review';
    mockSearchParams = new URLSearchParams('unit=sci-p3t1-u1');
    const { unmount: unmountReviewUnit } = render(
      <ReviewClient
        coursePack={scienceBundle.coursePack}
        flashcards={scienceBundle.flashcards}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );
    await waitFor(() => {
      expect(screen.queryByText('التفكير الحاسوبي')).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: /الوحدة ١ \(/ })).toHaveAttribute(
        'aria-pressed',
        'true',
      );
    });
    unmountReviewUnit();

    // 2. /exam?unit=sci-p3t1-u2 (no ?course=) resolves Science Unit 2 even though localStorage saved ICT
    mockPathname = '/exam';
    mockSearchParams = new URLSearchParams('unit=sci-p3t1-u2');
    const { unmount: unmountExamUnit } = render(
      <ExamClient
        coursePack={scienceBundle.coursePack}
        examBank={scienceBundle.examBank}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );
    await waitFor(() => {
      expect(
        screen.queryByText(/ما المصطلح العلمي في التفكير الحاسوبي الذي يعبّر عن التركيز على المعلومات المهمة/),
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole('heading', { level: 1, name: /اختبار الوحدة الثانية الشامل/ }),
      ).toBeInTheDocument();
    });
    unmountExamUnit();

    // 3. Explicit ?course= takes precedence over ?unit=
    mockPathname = '/review';
    mockSearchParams = new URLSearchParams('course=prep3-term1-ict&unit=sci-p3t1-u1');
    const { unmount: unmountExplicit } = render(
      <ReviewClient
        coursePack={scienceBundle.coursePack}
        flashcards={scienceBundle.flashcards}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );
    await waitFor(() => {
      expect(screen.getByText('التفكير الحاسوبي')).toBeInTheDocument();
    });
    unmountExplicit();

    // 4. URLs without ?unit= or ?course= restore saved ICT course from localStorage
    mockSearchParams = new URLSearchParams();
    render(
      <ExamClient
        coursePack={scienceBundle.coursePack}
        examBank={scienceBundle.examBank}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );
    await waitFor(() => {
      expect(
        screen.getByText(/ما المصطلح العلمي في التفكير الحاسوبي الذي يعبّر عن التركيز على المعلومات المهمة/),
      ).toBeInTheDocument();
    });
  });

  it('renders accurate Arabic unit-count wording for 3-unit Arabic (الوحدات الثلاث) and 6-unit English (الوحدات الست) in LibraryClient and ExamClient', async () => {
    const arabicBundle = getCourseBundleById('prep3-term1-arabic')!;
    const englishBundle = getCourseBundleById('prep3-term1-english')!;
    const allBundles = getAllCourseBundles();

    // 1. Arabic (3 units) -> الوحدات الثلاث
    mockPathname = '/';
    mockSearchParams = new URLSearchParams('course=prep3-term1-arabic');
    const { unmount: unmountArLib } = render(
      <LibraryClient
        coursePack={arabicBundle.coursePack}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );
    expect(screen.getByText(/الوحدات الثلاث جاهزة بدون إنترنت/)).toBeInTheDocument();
    unmountArLib();

    mockPathname = '/exam';
    const { unmount: unmountArExam } = render(
      <ExamClient
        coursePack={arabicBundle.coursePack}
        examBank={arabicBundle.examBank}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );
    expect(screen.getByText(/يغطي جميع دروس الوحدات الثلاث/)).toBeInTheDocument();
    unmountArExam();

    // 2. English (6 units) -> الوحدات الست
    mockPathname = '/';
    mockSearchParams = new URLSearchParams('course=prep3-term1-english');
    const { unmount: unmountEnLib } = render(
      <LibraryClient
        coursePack={englishBundle.coursePack}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );
    expect(screen.getByText(/الوحدات الست جاهزة بدون إنترنت/)).toBeInTheDocument();
    unmountEnLib();

    mockPathname = '/exam';
    render(
      <ExamClient
        coursePack={englishBundle.coursePack}
        examBank={englishBundle.examBank}
        courseBundles={allBundles}
        catalogCourses={COURSE_CATALOG}
      />,
    );
    expect(screen.getByText(/يغطي جميع دروس الوحدات الست/)).toBeInTheDocument();
  });

  it('produces identical progress summaries from slimmed SSR bundle projections without serializing lesson tiles', async () => {
    const fullEnglish = getCourseBundleById('prep3-term1-english')!;
    const shellBundles = getShellCourseBundles();
    const reviewBundles = getReviewCourseBundles();
    const examBundles = getExamCourseBundles();
    const lessonShell = getLessonShellCoursePack('prep3-term1-english')!;

    expect(shellBundles.map((b) => b.coursePack.courseId)).toEqual(
      getAllCourseBundles().map((b) => b.coursePack.courseId),
    );
    expect(reviewBundles.find((b) => b.coursePack.courseId === 'prep3-term1-english')?.flashcards).toEqual(
      fullEnglish.flashcards,
    );
    expect(examBundles.find((b) => b.coursePack.courseId === 'prep3-term1-english')?.examBank).toEqual(
      fullEnglish.examBank,
    );

    const shellEnglish = shellBundles.find(
      (b) => b.coursePack.courseId === 'prep3-term1-english',
    )!.coursePack;
    for (const unit of shellEnglish.units) {
      expect(unit.examBank).toEqual([]);
      for (const lesson of unit.lessons) {
        expect(lesson.flashcards).toEqual([]);
        for (const section of lesson.sections) {
          expect(section.tiles).toEqual([]);
          expect(Array.isArray(section.trackedTileIds)).toBe(true);
        }
      }
    }

    const sampleLesson = fullEnglish.coursePack.units[1]!.lessons[0]!;
    const sampleSection = sampleLesson.sections[0]!;
    await recordSectionViewed(
      'prep3-term1-english',
      sampleLesson.id,
      sampleSection.id,
      0,
      sampleLesson.sections.length,
    );
    await recordTileAttempt(
      'prep3-term1-english',
      sampleLesson.id,
      sampleSection.id,
      `${sampleLesson.id}-test-tile`,
      'shortAnswer',
      true,
      1,
    );

    const fullSummary = await getCourseProgressSummary(fullEnglish.coursePack);
    const shellSummary = await getCourseProgressSummary(shellEnglish);
    const lessonShellSummary = await getCourseProgressSummary(lessonShell);

    expect(shellSummary).toEqual(fullSummary);
    expect(lessonShellSummary).toEqual(fullSummary);
  });
});
