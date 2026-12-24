import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ExamClient } from '@/app/_components/ExamClient';
import { LibraryClient } from '@/app/_components/LibraryClient';
import { ReviewClient } from '@/app/_components/ReviewClient';
import LessonPage from '@/app/lesson/[courseId]/[lessonId]/page';
import { SCIENCE_PREP3_TERM1_PACK, getCourseManifest, getCoursePackById, getLessonPack } from '@/content';
import { ACTIVE_COURSE_STORAGE_KEY, COURSE_CATALOG, getStoredActiveCourseId } from '@/content/catalog';
import { db } from '@/lib/storage/db';
import { cleanupBrowserState, resetBrowserState } from '../helpers/domHarness';

vi.mock('next/navigation', async () => {
  const actual = await vi.importActual<typeof import('next/navigation')>('next/navigation');
  return {
    ...actual,
    usePathname: () => '/',
    useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
    useSearchParams: () => new URLSearchParams(),
  };
});

describe('Tier 2 — FG1 Edge: Catalog Fallbacks, Route 404 Boundaries & Empty Assessment States', () => {
  beforeEach(async () => {
    await resetBrowserState();
  });

  afterEach(async () => {
    await cleanupBrowserState();
  });

  it('T2.1.1: LessonPage throws Next notFound() on unknown courseId or unknown lessonId', async () => {
    await expect(
      LessonPage({
        params: Promise.resolve({
          courseId: 'nonexistent-course',
          lessonId: 'sci-p3t1-u1-l1',
        }),
      }),
    ).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');

    await expect(
      LessonPage({
        params: Promise.resolve({
          courseId: 'prep3-term1-science',
          lessonId: 'sci-p3t1-u1-l99',
        }),
      }),
    ).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
  });

  it('T2.1.2: getCoursePackById rejects prototype keys and getStoredActiveCourseId falls back safely on corrupt storage', () => {
    expect(getCoursePackById('__proto__')).toBeUndefined();
    expect(getCoursePackById('constructor')).toBeUndefined();
    expect(getCoursePackById('')).toBeUndefined();

    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'prep3-term1-math');
    expect(getStoredActiveCourseId()).toBe('prep3-term1-math');
    const comingSoonCatalog = [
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
    // coming_soon course cannot become active -> falls back to prep3-term1-science
    expect(getStoredActiveCourseId(comingSoonCatalog)).toBe('prep3-term1-science');
    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'prep3-term1-ict');
    expect(getStoredActiveCourseId()).toBe('prep3-term1-ict');
    expect(getCourseManifest('unknown-id').id).toBe('prep3-term1-science');
  });

  it('T2.1.3: ExamClient disables submit when 0 questions answered, supports multi-item scoring & records quiz_submitted', async () => {
    render(
      <ExamClient
        coursePack={SCIENCE_PREP3_TERM1_PACK}
        examBank={[
          {
            id: 'edge-q1',
            kind: 'mcq',
            lessonId: 'sci-p3t1-u1-l1',
            sectionId: 'sci-p3t1-u1-l1-s2',
            question: 'سؤال وحيد',
            options: [
              { id: 'a', text: 'إجابة أ', isCorrect: true, feedback: 'إجابة صحيحة تمامًا وممتازة' },
              { id: 'b', text: 'إجابة ب', isCorrect: false, feedback: 'إجابة غير دقيقة حاول مرة أخرى' },
            ],
            explanation: 'تفسير واضح ومكتمل للسؤال الوحيد في الاختبار التجريبي.',
          },
        ]}
      />,
    );

    const submitBtn = screen.getByRole('button', { name: /تصحيح الاختبار الفوري/ });
    expect(submitBtn).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'إجابة أ' }));
    expect(submitBtn).toBeEnabled();
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/حصلت على 1 من 1 \(100٪\)/)).toBeInTheDocument();
    });
    await waitFor(async () => {
      const events = await db.learningEvents.where('type').equals('quiz_submitted').toArray();
      expect(events).toHaveLength(1);
      expect(events[0]?.courseId).toBe('prep3-term1-science');
    });
  });

  it('T2.1.4: ReviewClient handles empty flashcard pool gracefully', async () => {
    render(<ReviewClient coursePack={SCIENCE_PREP3_TERM1_PACK} flashcards={[]} />);
    expect(await screen.findByText('الكل (0)')).toBeInTheDocument();
    expect(screen.getByText('لا توجد بطاقات متاحة لهذا التصفية حاليًا.')).toBeInTheDocument();
  });

  it('T2.1.5: LibraryClient handles empty search results and resets cleanly', async () => {
    render(<LibraryClient coursePack={SCIENCE_PREP3_TERM1_PACK} />);
    const search = await screen.findByLabelText('ابحث عن درس أو مفهوم');
    fireEvent.change(search, { target: { value: 'zzzz-no-match' } });
    expect(screen.getByText(/لا توجد دروس مطابقة لبحثك الحالي/)).toBeInTheDocument();
    fireEvent.change(search, { target: { value: '' } });
    expect(screen.getByRole('link', { name: /أنواع التفاعلات الكيميائية/ })).toBeInTheDocument();

    expect(getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')?.sections.length).toBe(8);
  });
});
