import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SCIENCE_PREP3_TERM1_PACK } from '@/content';
import { db } from '@/lib/storage/db';
import {
  getCourseProgressSummary,
  recordLessonCompleted,
  recordSectionViewed,
} from '@/lib/storage/progress';
import { LibraryClient } from '../_components/LibraryClient';
import { MindsmithLessonPlayer } from '../_components/MindsmithLessonPlayer';

const routerPushMock = vi.fn();
const routerReplaceMock = vi.fn();
let mockPathname = '/';
let mockSearchParams = new URLSearchParams();

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({
    push: routerPushMock,
    replace: routerReplaceMock,
    prefetch: vi.fn(),
  }),
  useSearchParams: () => mockSearchParams,
}));

vi.mock('@sentry/nextjs', () => ({
  captureException: vi.fn(),
}));

describe('Phase 1 Mindsmith UI: LibraryClient & MindsmithLessonPlayer', () => {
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

  it('renders LibraryClient with dynamic Science & ICT Phase 2 topology, first-lesson CTA, and zero XP/badges/login UI', async () => {
    render(<LibraryClient coursePack={SCIENCE_PREP3_TERM1_PACK} />);

    // Greets new learner with first lesson CTA
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /ابدأ الدرس الأول/ })).toHaveAttribute(
        'href',
        '/lesson/prep3-term1-science/sci-p3t1-u1-l1',
      );
    });
    expect(screen.getByText(/مرحبًا بك يا متعلم/)).toBeInTheDocument();

    // Dynamic course topology in MindsmithLibrarySidebar
    expect(screen.getAllByText('العلوم (الترم الأول)').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('التكنولوجيا (ICT)').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('المرحلة ٢').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('الرياضيات').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('الدراسات الاجتماعية').length).toBeGreaterThanOrEqual(1);

    // Quiet tools navigation links
    expect(screen.getByRole('link', { name: /المراجعة بالبطاقات/ })).toHaveAttribute('href', '/review');
    expect(screen.getByRole('link', { name: /اختبار الوحدة/ })).toHaveAttribute('href', '/exam');
    expect(screen.getByRole('link', { name: /حفظ التقدم والأوفلاين/ })).toHaveAttribute('href', '/progress');

    // All 3 Science Unit 1 lessons link directly to /lesson/prep3-term1-science/[lessonId]
    expect(
      screen.getByRole('link', { name: /أنواع التفاعلات الكيميائية/ }),
    ).toHaveAttribute('href', '/lesson/prep3-term1-science/sci-p3t1-u1-l1');
    expect(
      screen.getByRole('link', { name: /تفاعلات الاحتراق والتلوث البيئي/ }),
    ).toHaveAttribute('href', '/lesson/prep3-term1-science/sci-p3t1-u1-l2');
    expect(
      screen.getByRole('link', { name: /التدخين ومخاطره/ }),
    ).toHaveAttribute('href', '/lesson/prep3-term1-science/sci-p3t1-u1-l3');

    // Phase 1 Exclusions: zero XP, streaks, badges, login, or activation UI
    expect(document.body.textContent).not.toMatch(/XP|تسجيل الدخول|إنشاء حساب|كود التفعيل|سلسلة الأيام/);
  });

  it('switches LibraryClient resume bar after progress and supports search, status filter, and grid/list toggle', async () => {
    const l2 = SCIENCE_PREP3_TERM1_PACK.units[0].lessons[1];
    await recordSectionViewed(
      'prep3-term1-science',
      l2.id,
      l2.sections[2].id,
      2,
      l2.sections.length,
    );
    await recordLessonCompleted(
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1',
      {},
      undefined,
      undefined,
      'prep3-term1-science',
    );

    render(<LibraryClient coursePack={SCIENCE_PREP3_TERM1_PACK} />);

    // Resume bar updates to lastVisited lesson & section
    await waitFor(() => {
      expect(screen.getByText(/آخر ما توقفت عنده:/)).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: /كمّل الدرس/ })).toHaveAttribute(
      'href',
      `/lesson/prep3-term1-science/${l2.id}?section=${l2.sections[2].id}`,
    );

    // Search filter
    const searchInput = screen.getByLabelText('ابحث عن درس أو مفهوم');
    fireEvent.change(searchInput, { target: { value: 'الاحتراق' } });
    expect(screen.getByRole('link', { name: /تفاعلات الاحتراق والتلوث البيئي/ })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /التدخين ومخاطره/ })).not.toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: 'مصطلح-غير-موجود' } });
    expect(screen.getByText(/لا توجد دروس مطابقة لبحثك الحالي/)).toBeInTheDocument();
    fireEvent.change(searchInput, { target: { value: '' } });

    // Status filter: completed vs in_progress
    fireEvent.click(screen.getByRole('button', { name: 'مكتمل' }));
    expect(screen.getByRole('link', { name: /أنواع التفاعلات الكيميائية/ })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /التدخين ومخاطره/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'قيد الدراسة' }));
    expect(screen.getByRole('link', { name: /تفاعلات الاحتراق والتلوث البيئي/ })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /أنواع التفاعلات الكيميائية/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'الكل' }));

    // View toggle: grid <-> list
    const listBtn = screen.getByRole('button', { name: 'عرض قائمة' });
    fireEvent.click(listBtn);
    expect(listBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('renders MindsmithLessonPlayer standalone with open section navigation, SVG progress rings, ?section= deep link, and zero section locking', async () => {
    const l1 = SCIENCE_PREP3_TERM1_PACK.units[0].lessons[0];
    mockPathname = `/lesson/prep3-term1-science/${l1.id}`;
    mockSearchParams = new URLSearchParams(`section=${l1.sections[3].id}`);

    render(<MindsmithLessonPlayer coursePack={SCIENCE_PREP3_TERM1_PACK} lesson={l1} />);

    // Deep-linked directly to section 4 (index 3) without unlocking prior sections
    await waitFor(() => {
      expect(screen.getByText(`القسم 4 من ${l1.sections.length}`)).toBeInTheDocument();
    });
    expect(
      screen.getByRole('heading', { level: 1, name: l1.sections[3].title }),
    ).toBeInTheDocument();

    // Back to library link exists; zero global bottom nav or login/XP UI
    expect(screen.getAllByRole('link', { name: /العودة للمكتبة|المكتبة/ })[0]).toHaveAttribute(
      'href',
      '/',
    );
    expect(document.body.textContent).not.toMatch(/XP|تسجيل الدخول|كود التفعيل/);

    // Every section in the sidebar is freely enabled (zero locking)
    const sectionButtons = screen
      .getByRole('navigation', { name: 'أقسام الدرس' })
      .querySelectorAll('button');
    expect(sectionButtons).toHaveLength(l1.sections.length);
    for (const btn of Array.from(sectionButtons)) {
      expect(btn).toBeEnabled();
    }

    // Jump openly to final section (section 8) and then back to section 1
    const lastSecBtn = sectionButtons[l1.sections.length - 1]!;
    fireEvent.click(lastSecBtn);
    await waitFor(() => {
      expect(
        screen.getByText(`القسم ${l1.sections.length} من ${l1.sections.length}`),
      ).toBeInTheDocument();
    });
    expect(routerReplaceMock).toHaveBeenCalledWith(
      `/lesson/prep3-term1-science/${l1.id}?section=${l1.sections[l1.sections.length - 1].id}`,
      { scroll: false },
    );

    // Search sections in sidebar
    const secFilter = screen.getByLabelText('ابحث في أقسام الدرس');
    fireEvent.change(secFilter, { target: { value: 'الأكسدة' } });
    const filteredBtns = screen
      .getByRole('navigation', { name: 'أقسام الدرس' })
      .querySelectorAll('button');
    expect(filteredBtns).toHaveLength(1);
    fireEvent.change(secFilter, { target: { value: '' } });

    // Jump to section 1 (reading/reflection -> 0 tracked tiles -> SVG ring hits 100%)
    const refreshedSectionButtons = screen
      .getByRole('navigation', { name: 'أقسام الدرس' })
      .querySelectorAll('button');
    fireEvent.click(refreshedSectionButtons[0]!);
    await waitFor(() => {
      expect(screen.getByText(`القسم 1 من ${l1.sections.length}`)).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(
        refreshedSectionButtons[0]?.querySelector('[aria-label="مكتمل ١٠٠٪"]'),
      ).toBeTruthy();
    });

    // Continue button advances to section 2
    fireEvent.click(screen.getByRole('button', { name: /^متابعة$/ }));
    await waitFor(() => {
      expect(screen.getByText(`القسم 2 من ${l1.sections.length}`)).toBeInTheDocument();
    });
  });

  it('completes Lesson 1 -> navigates to Lesson 2, and Lesson 3 final section shows /review & /exam completion banner', async () => {
    const l1 = SCIENCE_PREP3_TERM1_PACK.units[0].lessons[0];
    const l3 = SCIENCE_PREP3_TERM1_PACK.units[0].lessons[2];

    mockPathname = `/lesson/prep3-term1-science/${l1.id}`;
    mockSearchParams = new URLSearchParams(`section=${l1.sections[l1.sections.length - 1].id}`);

    const { unmount } = render(
      <MindsmithLessonPlayer coursePack={SCIENCE_PREP3_TERM1_PACK} lesson={l1} />,
    );

    const completeNextBtn = await screen.findByRole('button', {
      name: /إتمام الدرس والانتقال للتالي/,
    });
    fireEvent.click(completeNextBtn);

    await waitFor(() => {
      expect(routerPushMock).toHaveBeenCalledWith(
        '/lesson/prep3-term1-science/sci-p3t1-u1-l2',
      );
    });
    unmount();

    // Final lesson (L3) final section shows completion banner with /review & /exam links
    mockPathname = `/lesson/prep3-term1-science/${l3.id}`;
    mockSearchParams = new URLSearchParams(`section=${l3.sections[l3.sections.length - 1].id}`);
    render(<MindsmithLessonPlayer coursePack={SCIENCE_PREP3_TERM1_PACK} lesson={l3} />);

    const finishBtn = await screen.findByRole('button', { name: /^إتمام الدرس$/ });
    fireEvent.click(finishBtn);

    await waitFor(() => {
      expect(screen.getByText(/أحسنت يا متعلم! أتممت دروس الوحدة الأولى/)).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: /المراجعة بالبطاقات/ })).toHaveAttribute('href', '/review');
    expect(screen.getByRole('link', { name: /ابدأ اختبار الوحدة/ })).toHaveAttribute('href', '/exam');

    const summary = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK);
    expect(summary.lessons[l1.id].isCompleted).toBe(true);
    expect(summary.lessons[l3.id].isCompleted).toBe(true);
  });
});
