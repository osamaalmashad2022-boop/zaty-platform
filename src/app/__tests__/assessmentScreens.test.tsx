import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SCIENCE_PREP3_TERM1_PACK } from '@/content';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';
import { db } from '@/lib/storage/db';
import {
  getCourseProgressSummary,
  getReflectionResponse,
  recordSectionViewed,
  recordTileAttempt,
  saveReflectionResponse,
} from '@/lib/storage/progress';
import type { ExamQuestion, FlashcardItem } from '@/types/curriculum';
import { ExamClient } from '../_components/ExamClient';
import { ProgressClient } from '../_components/ProgressClient';
import { ReviewClient } from '../_components/ReviewClient';

let mockPathname = '/review';

vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
}));

const SAMPLE_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-l1-01',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s2',
    termAr: 'الانحلال الحراري ($\\text{HgO}$)',
    termEn: 'Thermal Decomposition',
    definition: 'تفكك مركب بالحرارة مثل $2\\text{HgO} \\xrightarrow{\\Delta} 2\\text{Hg} + \\text{O}_2$',
    example: 'يتحول أكسيد الزئبق الأحمر إلى زئبق فضي وغاز الأكسجين',
  },
  {
    id: 'fc-l2-01',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l2',
    sectionId: 'sci-p3t1-u1-l2-s1',
    termAr: 'مثلث الاحتراق',
    termEn: 'Fire Triangle',
    definition: 'الوقود والأكسجين ($\\text{O}_2$) ومصدر الحرارة اللازمة للاشتعال',
  },
];

const SAMPLE_EXAM_BANK: ExamQuestion[] = [
  {
    id: 'exam-test-mcq',
    kind: 'mcq',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s2',
    sourceTag: 'كتاب الوزارة ص ٥',
    question: 'ما الغاز المتصاعد عند تسخين أكسيد الزئبق الأحمر ($\\text{HgO}$)؟',
    explanation: 'ينحل أكسيد الزئبق الأحمر بالحرارة إلى زئبق فضي وغاز الأكسجين الذي يزيد توهج الشظية.',
    options: [
      { id: 'a', text: 'غاز الأكسجين $\\text{O}_2$', isCorrect: true, feedback: 'إجابة صحيحة! ينحل HgO إلى Hg وO2.' },
      { id: 'b', text: 'غاز الهيدروجين $\\text{H}_2$', isCorrect: false, feedback: 'أكسيد الزئبق لا يحتوي على هيدروجين أصلًا.' },
      { id: 'c', text: 'غاز ثاني أكسيد الكربون $\\text{CO}_2$', isCorrect: false, feedback: 'ثاني أكسيد الكربون ينتج من انحلال الكربونات وليس أكسيد الزئبق.' },
      { id: 'd', text: 'غاز النيتروجين $\\text{N}_2$', isCorrect: false, feedback: 'لا يوجد نيتروجين في أكسيد الزئبق الأحمر.' },
    ],
  },
  {
    id: 'exam-test-match',
    kind: 'matching',
    lessonId: 'sci-p3t1-u1-l2',
    sectionId: 'sci-p3t1-u1-l2-s3',
    sourceTag: 'كتاب الوزارة ص ١٩',
    prompt: 'صل الكاشف بناتج الكشف المناسب:',
    explanation: 'يكشف ماء الجير الرائق عن CO2 بتكوين راسب أبيض من CaCO3، وتتحول ورقة CoCl2 للوردي مع H2O.',
    pairs: [
      { id: 'p1', left: 'ماء الجير الرائق', right: 'يتعكّر مع $\\text{CO}_2$' },
      { id: 'p2', left: 'ورقة $\\text{CoCl}_2$ اللامائية', right: 'تتحول للوردي مع $\\text{H}_2\\text{O}$' },
    ],
  },
  {
    id: 'exam-test-sort',
    kind: 'sorting',
    lessonId: 'sci-p3t1-u1-l3',
    sectionId: 'sci-p3t1-u1-l3-s1',
    sourceTag: 'كتاب الوزارة ص ٢٦',
    prompt: 'صنّف المواد التالية حسب مجموعتها في التبغ:',
    explanation: 'النيكوتين مركب قلوي طبيعي يسبب الإدمان، بينما البولونيوم-٢١٠ عنصر مشع يضر الحمض النووي.',
    buckets: [
      { id: 'b-alk', label: 'مركب قلوي' },
      { id: 'b-rad', label: 'عنصر مشع' },
    ],
    items: [
      { id: 'i1', text: 'النيكوتين', bucketId: 'b-alk' },
      { id: 'i2', text: 'البولونيوم-٢١٠', bucketId: 'b-rad' },
    ],
  },
];

describe('Phase 1 Support Views: ReviewClient, ExamClient & ProgressClient', () => {
  beforeEach(async () => {
    mockPathname = '/review';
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

  it('ReviewClient prioritizes "لسه محتاج مراجعة" cards, renders KaTeX formulas in RTL-isolated spans, and filters by lesson', async () => {
    render(
      <ReviewClient coursePack={SCIENCE_PREP3_TERM1_PACK} flashcards={SAMPLE_FLASHCARDS} />,
    );

    const allFilter = screen.getByRole('button', { name: /الكل \(2\)/ });
    const l1Filter = screen.getByRole('button', { name: /الدرس 1/ });
    expect(allFilter).toHaveAttribute('aria-pressed', 'true');
    expect(l1Filter).toHaveAttribute('aria-pressed', 'false');

    // Card 1: fc-l1-01 -> KaTeX LTR container inside termAr and definition
    const flipBtn = screen.getByRole('button', { name: /اقلب البطاقة لعرض التعريف/ });
    expect(flipBtn.querySelector('.formula-ltr')).toHaveAttribute('dir', 'ltr');
    expect(flipBtn.querySelector('.katex')).not.toBeNull();

    // Flip and mark "لسه محتاج مراجعة"
    fireEvent.click(flipBtn);
    expect(flipBtn).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: /لسه محتاج مراجعة/ }));

    // Card 2: fc-l2-01 -> mark "فهمتها"
    await waitFor(() => {
      expect(screen.getByText('مثلث الاحتراق')).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /اقلب البطاقة لعرض التعريف/ }));
    fireEvent.click(screen.getByRole('button', { name: /فهمتها/ }));

    // Next round orders review_again (fc-l1-01) FIRST ahead of known (fc-l2-01)
    await waitFor(() => {
      expect(screen.getByText('محتاج مراجعة: 1')).toBeInTheDocument();
      expect(screen.getByText('مُتقَنة: 1')).toBeInTheDocument();
      expect(screen.getByText('Thermal Decomposition')).toBeInTheDocument();
    });

    // Direct link to lesson section
    expect(screen.getByRole('link', { name: /راجع القسم في الدرس/ })).toHaveAttribute(
      'href',
      '/lesson/prep3-term1-science/sci-p3t1-u1-l1?section=sci-p3t1-u1-l1-s2',
    );

    // Filter to Lesson 3 (0 cards -> graceful empty state)
    fireEvent.click(screen.getByRole('button', { name: /الدرس 3/ }));
    expect(screen.getByText(/لا توجد بطاقات متاحة لهذا التصفية حاليًا/)).toBeInTheDocument();
  });

  it('ExamClient grades mcq/matching/sorting offline deterministically, shows diagnostic section links, and records quiz_submitted', async () => {
    mockPathname = '/exam';
    render(
      <ExamClient coursePack={SCIENCE_PREP3_TERM1_PACK} examBank={SAMPLE_EXAM_BANK} />,
    );

    // Deterministic MCQ shuffle matches shuffleOptionsDeterministically
    const expectedMcqOrder = shuffleOptionsDeterministically(
      SAMPLE_EXAM_BANK[0].id,
      (SAMPLE_EXAM_BANK[0] as Extract<ExamQuestion, { kind: 'mcq' }>).options,
    );
    expect(expectedMcqOrder).toHaveLength(4);

    // Answer Q1 (MCQ) RIGHT, leave Q2 (Matching) WRONG, answer Q3 (Sorting) RIGHT
    fireEvent.click(screen.getByRole('button', { name: /غاز الأكسجين/ }));

    // Q3 sorting buttons (2 items x 2 buckets)
    const alkButtons = screen.getAllByRole('button', { name: 'مركب قلوي' });
    const radButtons = screen.getAllByRole('button', { name: 'عنصر مشع' });
    // Order of items is deterministic from shuffleOptionsDeterministically('exam-test-sort', items)
    const sortedSortItems = shuffleOptionsDeterministically(
      'exam-test-sort',
      (SAMPLE_EXAM_BANK[2] as Extract<ExamQuestion, { kind: 'sorting' }>).items,
    );
    sortedSortItems.forEach((item, idx) => {
      if (item.bucketId === 'b-alk') {
        fireEvent.click(alkButtons[idx]!);
      } else {
        fireEvent.click(radButtons[idx]!);
      }
    });

    fireEvent.click(screen.getByRole('button', { name: /تصحيح الاختبار الفوري/ }));

    await waitFor(() => {
      expect(screen.getByText(/حصلت على 2 من 3 \(67٪\)/)).toBeInTheDocument();
    });

    // Wrong question (Q2 matching) provides diagnostic explanation & direct section link
    expect(screen.getByText(/يكشف ماء الجير الرائق عن CO2/)).toBeInTheDocument();
    const reviewLink = screen.getByRole('link', { name: /راجع القسم في الدرس/ });
    expect(reviewLink).toHaveAttribute(
      'href',
      '/lesson/prep3-term1-science/sci-p3t1-u1-l2?section=sci-p3t1-u1-l2-s3',
    );

    // Dexie recorded quiz_submitted
    await waitFor(async () => {
      const quizEvents = await db.learningEvents.where('type').equals('quiz_submitted').toArray();
      expect(quizEvents).toHaveLength(1);
    });

    // Reset works cleanly
    fireEvent.click(screen.getByRole('button', { name: /إعادة الاختبار/ }));
    expect(screen.queryByText(/نتيجة التقييم الفوري/)).not.toBeInTheDocument();
  });

  it('ProgressClient shows completion stats, SL1: export/import with reflections, CACHE_COURSE_MEDIA trigger, and zero login/activation forms', async () => {
    mockPathname = '/progress';
    const postMessageMock = vi.fn();
    Object.defineProperty(window.navigator, 'serviceWorker', {
      configurable: true,
      value: {
        controller: { postMessage: postMessageMock },
        ready: Promise.resolve({ active: { postMessage: postMessageMock } }),
      },
    });
    Object.defineProperty(window.navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });

    // Seed some progress, weak spot, and smoking stance reflection
    await recordSectionViewed(
      'prep3-term1-science',
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1-s1',
      0,
      8,
    );
    await recordTileAttempt(
      'prep3-term1-science',
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l1-s2',
      'l1-s2-mcq',
      'mcqQuestion',
      false,
      1,
      'mcq_wrong',
    );
    await saveReflectionResponse('sci-p3t1-u1-smoking-stance', 'سأرفض التدخين لحماية رئتي');

    render(<ProgressClient coursePack={SCIENCE_PREP3_TERM1_PACK} />);

    // Displays weak spot and section rings
    await waitFor(() => {
      expect(screen.getByText(/محاولات غير صحيحة: 1 من أصل 1/)).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: /راجع القسم$/ })).toHaveAttribute(
      'href',
      '/lesson/prep3-term1-science/sci-p3t1-u1-l1?section=sci-p3t1-u1-l1-s2',
    );

    // Zero login/activation forms or XP/badges
    expect(document.body.textContent).not.toMatch(/تسجيل الدخول|كلمة المرور|كود التفعيل|XP|شارات/);
    expect(screen.queryByRole('textbox', { name: /البريد الإلكتروني/ })).not.toBeInTheDocument();

    // Cache-on-demand trigger sends CACHE_COURSE_MEDIA to SW
    fireEvent.click(
      screen.getByRole('button', { name: /تنزيل وسائط الوحدة للمذاكرة بدون نت/ }),
    );
    await waitFor(() => {
      expect(postMessageMock).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'CACHE_COURSE_MEDIA',
          urls: expect.arrayContaining(['/media/science/u1/summary-l1.mp3']),
        }),
      );
    });
    expect(
      screen.getByText(/تم إرسال طلب تنزيل الوسائط في الخلفية بنجاح/),
    ).toBeInTheDocument();

    // Export SL1: backup
    fireEvent.click(screen.getByRole('button', { name: /تصدير كود التقدّم/ }));
    const exportBox = (await screen.findByLabelText(
      'كود النسخة الاحتياطية المصدر',
    )) as HTMLTextAreaElement;
    const exportedCode = exportBox.value;
    expect(exportedCode.startsWith('SL1:')).toBe(true);

    // Clear local progress via UI confirmation
    fireEvent.click(screen.getByRole('button', { name: /مسح السجل المحلي/ }));
    fireEvent.click(screen.getByRole('button', { name: /تأكيد المسح النهائي/ }));
    await waitFor(() => {
      expect(screen.getByText(/تم مسح السجل المحلي من هذا الجهاز بنجاح/)).toBeInTheDocument();
    });
    expect(await getReflectionResponse('sci-p3t1-u1-smoking-stance')).toBeNull();

    // Import SL1: backup back and verify restoration
    const importBox = screen.getByLabelText('استيراد كود محفوظ مسبقًا');
    fireEvent.change(importBox, { target: { value: exportedCode } });
    fireEvent.click(screen.getByRole('button', { name: /^استيراد التقدّم$/ }));

    await waitFor(() => {
      expect(screen.getByText(/تم الاستيراد بنجاح/)).toBeInTheDocument();
    });
    expect(await getReflectionResponse('sci-p3t1-u1-smoking-stance')).toBe(
      'سأرفض التدخين لحماية رئتي',
    );
    const restoredSummary = await getCourseProgressSummary(SCIENCE_PREP3_TERM1_PACK);
    expect(restoredSummary.weakSpots).toHaveLength(1);
  });
});
