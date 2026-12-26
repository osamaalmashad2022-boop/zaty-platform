import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { COURSE_CATALOG, SCIENCE_PREP3_TERM1_PACK } from '@/content';
import { db } from '@/lib/storage/db';
import {
  getCourseProgressSummary,
  recordLessonCompleted,
  recordSectionViewed,
} from '@/lib/storage/progress';
import type { CoursePack, LessonPack, UnitPack } from '@/types/curriculum';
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

function buildTwoUnitCoursePack(): CoursePack {
  const u1 = SCIENCE_PREP3_TERM1_PACK.units[0]!;
  const u2Lessons: LessonPack[] = [
    {
      ...u1.lessons[0]!,
      id: 'sci-p3t1-u2-l1',
      unitId: 'sci-p3t1-u2',
      order: 1,
      title: 'التيار الكهربي والأعمدة الكهربية',
      subtitle: 'شدة التيار وفرق الجهد والمقاومة الكهربية',
      prevLessonId: undefined,
      nextLessonId: 'sci-p3t1-u2-l2',
      sections: [
        {
          ...u1.lessons[0]!.sections[0]!,
          id: 'sci-p3t1-u2-l1-s1',
          title: 'التيار الكهربي',
        },
      ],
    },
    {
      ...u1.lessons[2]!,
      id: 'sci-p3t1-u2-l3',
      unitId: 'sci-p3t1-u2',
      order: 3,
      title: 'التأثيرات المغناطيسية للتيار الكهربي',
      subtitle: 'المغناطيس الكهربي والمحرك والدينامو',
      prevLessonId: 'sci-p3t1-u2-l2',
      nextLessonId: undefined,
      sections: [
        {
          ...u1.lessons[2]!.sections[0]!,
          id: 'sci-p3t1-u2-l3-s1',
          title: 'تجربة أورستد والمغناطيس الكهربي',
        },
      ],
    },
  ];
  const u2: UnitPack = {
    id: 'sci-p3t1-u2',
    number: 2,
    title: 'الكهربية والمغناطيسية',
    description: 'التيار الكهربي، قانون أوم، الطاقة الكهربائية، والمغناطيسية.',
    textbookPages: 'ص ٣٤–٦٨',
    lessons: u2Lessons,
    examBank: [],
    mediaAssets: ['science/u2/cover-l1.png'],
  };
  return {
    ...SCIENCE_PREP3_TERM1_PACK,
    units: [u1, u2],
  };
}

describe('Phase 1 & Unit 2 Mindsmith UI: LibraryClient & MindsmithLessonPlayer', () => {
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
    expect(screen.getByRole('link', { name: /التكنولوجيا \(ICT\)/ })).toHaveAttribute(
      'href',
      '/?course=prep3-term1-ict',
    );
    expect(screen.queryByText('المرحلة ٢')).not.toBeInTheDocument();
    expect(COURSE_CATALOG.find((c) => c.id === 'prep3-term1-ict')?.badgeText).toBe(
      'المنهج كامل',
    );
    expect(screen.getAllByText('الرياضيات').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('link', { name: /الرياضيات/ })).toHaveAttribute(
      'href',
      '/?course=prep3-term1-math',
    );
    expect(COURSE_CATALOG.find((c) => c.id === 'prep3-term1-math')?.badgeText).toBe(
      'الوحدتان ١–٢',
    );
    expect(screen.getAllByText('الدراسات الاجتماعية').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('link', { name: /الدراسات الاجتماعية/ })).toHaveAttribute(
      'href',
      '/?course=prep3-term1-social',
    );
    expect(COURSE_CATALOG.find((c) => c.id === 'prep3-term1-social')?.badgeText).toBe(
      'المنهج كامل',
    );

    // Quiet tools navigation links
    expect(screen.getByRole('link', { name: /المراجعة بالبطاقات/ })).toHaveAttribute('href', '/review');
    expect(screen.getByRole('link', { name: /اختبار الوحدة/ })).toHaveAttribute('href', '/exam');
    expect(screen.getByRole('link', { name: /حفظ التقدم والأوفلاين/ })).toHaveAttribute('href', '/progress');

    // Unit quick links
    expect(screen.getByRole('link', { name: /بطاقات الوحدة ١/ })).toHaveAttribute(
      'href',
      '/review?unit=sci-p3t1-u1',
    );
    expect(screen.getByRole('link', { name: /تقييم الوحدة ١/ })).toHaveAttribute(
      'href',
      '/exam?unit=sci-p3t1-u1',
    );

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

  it('supports multi-unit pills, search across all units, not_started/in_progress/completed status filter, and grid/list toggle', async () => {
    const multiPack = buildTwoUnitCoursePack();
    const l2 = multiPack.units[0]!.lessons[1]!;
    await recordSectionViewed(
      'prep3-term1-science',
      l2.id,
      l2.sections[2]!.id,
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

    render(<LibraryClient coursePack={multiPack} />);

    // Resume bar updates to lastVisited lesson & section
    await waitFor(() => {
      expect(screen.getByText(/آخر ما توقفت عنده:/)).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: /كمّل الدرس/ })).toHaveAttribute(
      'href',
      `/lesson/prep3-term1-science/${l2.id}?section=${l2.sections[2]!.id}`,
    );

    // Both units render under "كل الوحدات"
    expect(screen.getByRole('heading', { name: /الوحدة ١: التفاعلات الكيميائية/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /الوحدة ٢: الكهربية والمغناطيسية/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /بطاقات الوحدة ٢/ })).toHaveAttribute(
      'href',
      '/review?unit=sci-p3t1-u2',
    );
    expect(screen.getByRole('link', { name: /تقييم الوحدة ٢/ })).toHaveAttribute(
      'href',
      '/exam?unit=sci-p3t1-u2',
    );

    // Unit pill filters cleanly to Unit 2 and back to all
    fireEvent.click(screen.getByRole('button', { name: /الوحدة ٢: الكهربية والمغناطيسية/ }));
    expect(screen.queryByRole('heading', { name: /الوحدة ١:/ })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /التيار الكهربي والأعمدة الكهربية/ })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'كل الوحدات' }));

    // Search filter across all units
    const searchInput = screen.getByLabelText('ابحث عن درس أو مفهوم');
    fireEvent.change(searchInput, { target: { value: 'الاحتراق' } });
    expect(screen.getByRole('link', { name: /تفاعلات الاحتراق والتلوث البيئي/ })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /التدخين ومخاطره/ })).not.toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: 'مصطلح-غير-موجود' } });
    expect(screen.getByText(/لا توجد دروس مطابقة لبحثك الحالي/)).toBeInTheDocument();
    fireEvent.change(searchInput, { target: { value: '' } });

    // Status filter: completed vs in_progress vs not_started
    fireEvent.click(screen.getByRole('button', { name: 'مكتمل' }));
    expect(screen.getByRole('link', { name: /أنواع التفاعلات الكيميائية/ })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /التدخين ومخاطره/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'قيد الدراسة' }));
    expect(screen.getByRole('link', { name: /تفاعلات الاحتراق والتلوث البيئي/ })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /أنواع التفاعلات الكيميائية/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'لم يبدأ' }));
    expect(screen.getByRole('link', { name: /التدخين ومخاطره/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /التيار الكهربي والأعمدة الكهربية/ })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /أنواع التفاعلات الكيميائية/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'الكل' }));

    // View toggle: grid <-> list
    const listBtn = screen.getByRole('button', { name: 'عرض قائمة' });
    fireEvent.click(listBtn);
    expect(listBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('renders Orchid fallback banner without broken img tags when lesson coverImage is empty', async () => {
    const firstUnit = SCIENCE_PREP3_TERM1_PACK.units[0]!;
    const pack: CoursePack = {
      ...SCIENCE_PREP3_TERM1_PACK,
      units: [
        {
          ...firstUnit,
          lessons: firstUnit.lessons.map((lesson, idx) =>
            idx === 0 ? { ...lesson, coverImage: '' } : lesson,
          ),
        },
        ...SCIENCE_PREP3_TERM1_PACK.units.slice(1),
      ],
    };

    const { container } = render(<LibraryClient coursePack={pack} />);

    const totalLessons = pack.units.reduce((sum, unit) => sum + unit.lessons.length, 0);

    await waitFor(() => {
      expect(screen.getByText('و١ · الدرس 1')).toBeInTheDocument();
    });
    expect(container.querySelectorAll('img[src=""]').length).toBe(0);
    expect(container.querySelectorAll('img').length).toBe(totalLessons - 1);
  });

  it('renders MindsmithLessonPlayer standalone with unit badge, open section navigation, SVG progress rings, and ?section= deep link', async () => {
    const l1 = SCIENCE_PREP3_TERM1_PACK.units[0]!.lessons[0]!;
    mockPathname = `/lesson/prep3-term1-science/${l1.id}`;
    mockSearchParams = new URLSearchParams(`section=${l1.sections[3]!.id}`);

    render(<MindsmithLessonPlayer coursePack={SCIENCE_PREP3_TERM1_PACK} lesson={l1} />);

    // Deep-linked directly to section 4 (index 3) without unlocking prior sections
    await waitFor(() => {
      expect(screen.getByText(`القسم 4 من ${l1.sections.length}`)).toBeInTheDocument();
    });
    expect(screen.getAllByText(/الوحدة 1 · الدرس 1/).length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole('heading', { level: 1, name: l1.sections[3]!.title }),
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

    // Jump openly to final section and then back to section 1
    const lastSecBtn = sectionButtons[l1.sections.length - 1]!;
    fireEvent.click(lastSecBtn);
    await waitFor(() => {
      expect(
        screen.getByText(`القسم ${l1.sections.length} من ${l1.sections.length}`),
      ).toBeInTheDocument();
    });
    expect(routerReplaceMock).toHaveBeenCalledWith(
      `/lesson/prep3-term1-science/${l1.id}?section=${l1.sections[l1.sections.length - 1]!.id}`,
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

  it('completes Lesson 1 -> Lesson 2, Unit 1 L3 -> shows Unit 2 CTA & /review?unit & /exam?unit, and Unit 2 L3 -> shows Unit 2 completion banner', async () => {
    const multiPack = buildTwoUnitCoursePack();
    const l1 = multiPack.units[0]!.lessons[0]!;
    const u1l3 = multiPack.units[0]!.lessons[2]!;
    const u2l3 = multiPack.units[1]!.lessons[1]!;

    mockPathname = `/lesson/prep3-term1-science/${l1.id}`;
    mockSearchParams = new URLSearchParams(`section=${l1.sections[l1.sections.length - 1]!.id}`);

    const { unmount } = render(
      <MindsmithLessonPlayer coursePack={multiPack} lesson={l1} />,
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

    // End of Unit 1 (L3): shows Unit 1 completion banner + Unit 2 CTA
    mockPathname = `/lesson/prep3-term1-science/${u1l3.id}`;
    mockSearchParams = new URLSearchParams(`section=${u1l3.sections[u1l3.sections.length - 1]!.id}`);
    const { unmount: unmountU1L3 } = render(
      <MindsmithLessonPlayer coursePack={multiPack} lesson={u1l3} />,
    );

    const finishU1Btn = await screen.findByRole('button', { name: /^إتمام الدرس$/ });
    fireEvent.click(finishU1Btn);

    await waitFor(() => {
      expect(screen.getByText(/أحسنت يا متعلم! أتممت دروس الوحدة الأولى/)).toBeInTheDocument();
    });
    expect(
      screen.getByRole('link', { name: /ابدأ الوحدة الثانية: الكهربية والمغناطيسية/ }),
    ).toHaveAttribute('href', '/lesson/prep3-term1-science/sci-p3t1-u2-l1');
    expect(screen.getByRole('link', { name: /المراجعة بالبطاقات/ })).toHaveAttribute(
      'href',
      '/review?unit=sci-p3t1-u1',
    );
    expect(screen.getByRole('link', { name: /ابدأ اختبار الوحدة/ })).toHaveAttribute(
      'href',
      '/exam?unit=sci-p3t1-u1',
    );
    unmountU1L3();

    // End of Unit 2 (L3): shows Unit 2 completion banner + /review?unit=sci-p3t1-u2 + /exam?unit=sci-p3t1-u2 + /exam
    mockPathname = `/lesson/prep3-term1-science/${u2l3.id}`;
    mockSearchParams = new URLSearchParams(`section=${u2l3.sections[u2l3.sections.length - 1]!.id}`);
    render(<MindsmithLessonPlayer coursePack={multiPack} lesson={u2l3} />);

    const finishU2Btn = await screen.findByRole('button', { name: /^إتمام الدرس$/ });
    fireEvent.click(finishU2Btn);

    await waitFor(() => {
      expect(screen.getByText(/أحسنت يا متعلم! أتممت دروس الوحدة الثانية/)).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: /المراجعة بالبطاقات/ })).toHaveAttribute(
      'href',
      '/review?unit=sci-p3t1-u2',
    );
    expect(screen.getByRole('link', { name: /ابدأ اختبار الوحدة/ })).toHaveAttribute(
      'href',
      '/exam?unit=sci-p3t1-u2',
    );
    expect(screen.getByRole('link', { name: /الاختبار الشامل للوحدتين/ })).toHaveAttribute(
      'href',
      '/exam',
    );

    const summary = await getCourseProgressSummary(multiPack);
    expect(summary.lessons[l1.id]!.isCompleted).toBe(true);
    expect(summary.lessons[u1l3.id]!.isCompleted).toBe(true);
    expect(summary.lessons[u2l3.id]!.isCompleted).toBe(true);
  });
});
