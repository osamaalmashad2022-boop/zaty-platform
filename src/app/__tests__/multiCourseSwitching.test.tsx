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
import { SCIENCE_PREP3_TERM1_PACK, getExamBankForCourse, getFlashcardsForCourse } from '@/content';
import { ACTIVE_COURSE_STORAGE_KEY, COURSE_CATALOG, getStoredActiveCourseId } from '@/content/catalog';
import { db } from '@/lib/storage/db';
import type { CourseBundle, CourseManifest, CoursePack } from '@/types/curriculum';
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

function buildSyntheticIctBundle(): CourseBundle {
  const coursePack: CoursePack = {
    id: 'prep3-term1-ict',
    courseId: 'prep3-term1-ict',
    title: 'تكنولوجيا المعلومات والذكاء الاصطناعي',
    grade: 'الصف الثالث الإعدادي',
    term: 'الفصل الدراسي الأول',
    units: [
      {
        id: 'ict-p3t1-u1',
        number: 1,
        title: 'أساسيات بايثون',
        description: 'خرائط التدفق والمتغيرات والشروط في بايثون.',
        textbookPages: 'ص 4-35',
        lessons: [
          {
            id: 'ict-p3t1-u1-l1',
            courseId: 'prep3-term1-ict',
            unitId: 'ict-p3t1-u1',
            order: 1,
            title: 'بناء الخوارزميات وخرائط التدفق',
            subtitle: 'تحويل المشكلات اليومية إلى خطوات منطقية',
            coverImage: 'science/u1/cover-l1.png',
            durationMin: 12,
            contentVersion: 1,
            summary: 'تحويل المشكلات إلى خطوات مرتبة',
            objectives: ['تمييز أشكال خرائط التدفق'],
            flashcards: [],
            sections: [
              {
                id: 'ict-p3t1-u1-l1-s1',
                title: 'تعريف الخوارزمية',
                kind: 'activity',
                tiles: [
                  {
                    id: 'ict-t1',
                    type: 'codeView',
                    data: { title: 'طباعة أول برنامج', code: 'print("Welcome ICT")' },
                  },
                  {
                    id: 'ict-t2',
                    type: 'orderFlowBuilder',
                    data: {
                      mode: 'steps',
                      prompt: 'رتّب خطوات الحل:',
                      items: [
                        { id: 'a', label: 'Start' },
                        { id: 'b', label: 'End' },
                      ],
                      correctOrder: ['a', 'b'],
                      feedback: { correct: 'أحسنت', incorrect: 'جرّب مرة أخرى' },
                    },
                  },
                ],
              },
            ],
          },
        ],
        examBank: [],
      },
    ],
  };

  return {
    coursePack,
    flashcards: [
      {
        id: 'ict-fc-1',
        courseId: 'prep3-term1-ict',
        unitId: 'ict-p3t1-u1',
        lessonId: 'ict-p3t1-u1-l1',
        sectionId: 'ict-p3t1-u1-l1-s1',
        termAr: 'الخوارزمية',
        termEn: 'Algorithm',
        definition: 'مجموعة خطوات منطقية مرتبة ومحددة لحل مشكلة معينة.',
      },
    ],
    examBank: [
      {
        id: 'ict-q-1',
        kind: 'mcq',
        lessonId: 'ict-p3t1-u1-l1',
        sectionId: 'ict-p3t1-u1-l1-s1',
        question: 'ما الشكل الهندسي المستخدم لبداية ونهاية خريطة التدفق؟',
        options: [
          {
            id: 'opt1',
            text: 'الشكل البيضاوي',
            isCorrect: true,
            feedback: 'صحيح! Start و End دائماً بالشكل البيضاوي.',
          },
          {
            id: 'opt2',
            text: 'المستطيل',
            isCorrect: false,
            feedback: 'المستطيل للعمليات الحسابية فقط.',
          },
        ],
        explanation: 'الشكل البيضاوي يرمز إلى Start و End.',
      },
    ],
  };
}

function buildTestCatalog(): CourseManifest[] {
  return COURSE_CATALOG.map((manifest) =>
    manifest.id === 'prep3-term1-ict'
      ? { ...manifest, status: 'available', badgeText: 'تجريبي' }
      : manifest,
  );
}

describe('Multi-Course Switching Architecture (Phase 1 Science <-> CourseBundle #2)', () => {
  const scienceBundle: CourseBundle = {
    coursePack: SCIENCE_PREP3_TERM1_PACK,
    flashcards: getFlashcardsForCourse(SCIENCE_PREP3_TERM1_PACK.courseId),
    examBank: getExamBankForCourse(SCIENCE_PREP3_TERM1_PACK.courseId),
  };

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
    const ictBundle = buildSyntheticIctBundle();
    const testCatalog = buildTestCatalog();

    // 1. Default root URL starts on Science, and clicking available ICT in sidebar switches immediately
    const { unmount } = render(
      <LibraryClient
        coursePack={scienceBundle.coursePack}
        courseBundles={[scienceBundle, ictBundle]}
        catalogCourses={testCatalog}
      />,
    );

    expect(screen.getByRole('link', { name: /أنواع التفاعلات الكيميائية/ })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /التكنولوجيا \(ICT\)/ }));

    await waitFor(() => {
      expect(screen.getByRole('link', { name: /بناء الخوارزميات وخرائط التدفق/ })).toBeInTheDocument();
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
    expect(document.body.textContent).not.toMatch(/طالب|طلاب/);

    // Unmount and remount without clearing localStorage -> ICT selection is restored with testCatalog
    unmount();
    const { unmount: unmountRestored } = render(
      <LibraryClient
        coursePack={scienceBundle.coursePack}
        courseBundles={[scienceBundle, ictBundle]}
        catalogCourses={testCatalog}
      />,
    );
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /بناء الخوارزميات وخرائط التدفق/ })).toBeInTheDocument();
    });
    unmountRestored();

    // Default catalog preserves coming_soon restriction for ICT even when stored in localStorage
    expect(getStoredActiveCourseId()).toBe('prep3-term1-science');
    expect(getStoredActiveCourseId(testCatalog)).toBe('prep3-term1-ict');
  });

  it('resolves ReviewClient, ExamClient, ProgressClient, and MindsmithLessonPlayer for non-default course via ?course=', async () => {
    const ictBundle = buildSyntheticIctBundle();
    const testCatalog = buildTestCatalog();
    mockSearchParams = new URLSearchParams('course=prep3-term1-ict');

    // ReviewClient shows ICT flashcards instead of Science
    mockPathname = '/review';
    const { unmount: unmountReview } = render(
      <ReviewClient
        coursePack={scienceBundle.coursePack}
        flashcards={scienceBundle.flashcards}
        courseBundles={[scienceBundle, ictBundle]}
        catalogCourses={testCatalog}
      />,
    );
    expect(screen.getByText('الخوارزمية')).toBeInTheDocument();
    expect(screen.queryByText(/المعادلة الكيميائية/)).not.toBeInTheDocument();
    unmountReview();

    // ExamClient shows ICT exam questions and submits cleanly under ICT unit scope
    mockPathname = '/exam';
    const { unmount: unmountExam } = render(
      <ExamClient
        coursePack={scienceBundle.coursePack}
        examBank={scienceBundle.examBank}
        courseBundles={[scienceBundle, ictBundle]}
        catalogCourses={testCatalog}
      />,
    );
    expect(screen.getByText(/ما الشكل الهندسي المستخدم لبداية ونهاية خريطة التدفق؟/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /الشكل البيضاوي/ }));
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
        courseBundles={[scienceBundle, ictBundle]}
        catalogCourses={testCatalog}
      />,
    );
    expect(screen.getByText(/أساسيات بايثون/)).toBeInTheDocument();
    unmountProg();

    // MindsmithLessonPlayer preserves course scope in both library links & completion review/exam CTAs
    const ictLesson = ictBundle.coursePack.units[0]!.lessons[0]!;
    mockPathname = `/lesson/prep3-term1-ict/${ictLesson.id}`;
    render(<MindsmithLessonPlayer coursePack={ictBundle.coursePack} lesson={ictLesson} />);
    expect(screen.getByRole('link', { name: /العودة للمكتبة/ })).toHaveAttribute(
      'href',
      '/?course=prep3-term1-ict',
    );
    expect(screen.getByRole('link', { name: /^المكتبة$/ })).toHaveAttribute(
      'href',
      '/?course=prep3-term1-ict',
    );
    expect(screen.getByText('طباعة أول برنامج')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /إتمام الدرس/ }));
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /المراجعة بالبطاقات/ })).toHaveAttribute(
        'href',
        '/review?course=prep3-term1-ict&unit=ict-p3t1-u1',
      );
      expect(screen.getByRole('link', { name: /ابدأ اختبار الوحدة/ })).toHaveAttribute(
        'href',
        '/exam?course=prep3-term1-ict&unit=ict-p3t1-u1',
      );
    });
  });

  it('resolves ?unit= owning bundle before stored course in ReviewClient and ExamClient while keeping explicit ?course= precedence', async () => {
    const ictBundle = buildSyntheticIctBundle();
    const testCatalog = buildTestCatalog();
    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'prep3-term1-ict');

    // 1. /review?unit=sci-p3t1-u1 (no ?course=) resolves Science even though localStorage saved ICT
    mockPathname = '/review';
    mockSearchParams = new URLSearchParams('unit=sci-p3t1-u1');
    const { unmount: unmountReviewUnit } = render(
      <ReviewClient
        coursePack={scienceBundle.coursePack}
        flashcards={scienceBundle.flashcards}
        courseBundles={[scienceBundle, ictBundle]}
        catalogCourses={testCatalog}
      />,
    );
    await waitFor(() => {
      expect(screen.queryByText('الخوارزمية')).not.toBeInTheDocument();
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
        courseBundles={[scienceBundle, ictBundle]}
        catalogCourses={testCatalog}
      />,
    );
    await waitFor(() => {
      expect(
        screen.queryByText(/ما الشكل الهندسي المستخدم لبداية ونهاية خريطة التدفق؟/),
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
        courseBundles={[scienceBundle, ictBundle]}
        catalogCourses={testCatalog}
      />,
    );
    await waitFor(() => {
      expect(screen.getByText('الخوارزمية')).toBeInTheDocument();
    });
    unmountExplicit();

    // 4. URLs without ?unit= or ?course= restore saved ICT course from localStorage
    mockSearchParams = new URLSearchParams();
    render(
      <ExamClient
        coursePack={scienceBundle.coursePack}
        examBank={scienceBundle.examBank}
        courseBundles={[scienceBundle, ictBundle]}
        catalogCourses={testCatalog}
      />,
    );
    await waitFor(() => {
      expect(
        screen.getByText(/ما الشكل الهندسي المستخدم لبداية ونهاية خريطة التدفق؟/),
      ).toBeInTheDocument();
    });
  });
});
