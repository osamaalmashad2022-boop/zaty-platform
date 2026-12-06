import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MindsmithLessonPlayer } from '@/app/_components/MindsmithLessonPlayer';
import { ExamClient } from '@/app/_components/ExamClient';
import { FormulaText } from '@/components/math/FormulaText';
import { MediaPlayerTileView } from '@/components/mindsmith/ContentTiles';
import { ShortAnswerTileView } from '@/components/mindsmith/InteractiveTiles';
import { SCIENCE_PREP3_TERM1_PACK, getLessonPack } from '@/content';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';
import type { ExamQuestion } from '@/types/curriculum';
import { cleanupBrowserState, resetBrowserState, setNavigatorOnline } from '../helpers/domHarness';

vi.mock('next/navigation', () => ({
  usePathname: () => '/lesson/prep3-term1-science/sci-p3t1-u1-l1',
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

describe('Tier 2 — FG7 Edge: Zero Section Lockout, Offline ShortAnswer Reveal, Deterministic Shuffle & FormulaText Edge Cases', () => {
  beforeEach(async () => {
    await resetBrowserState();
  });

  afterEach(async () => {
    await cleanupBrowserState();
    vi.restoreAllMocks();
  });

  it('T2.7.1: MindsmithLessonPlayer Continue button is NEVER disabled on tracked sections (zero section locking)', async () => {
    const l1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')!;
    const s2 = l1.sections[1]; // has mcqQuestion + shortAnswer
    const s3 = l1.sections[2];

    render(
      <MindsmithLessonPlayer
        coursePack={SCIENCE_PREP3_TERM1_PACK}
        lesson={{ ...l1, sections: [s2, s3] }}
      />,
    );

    const continueBtn = await screen.findByRole('button', { name: /^متابعة$/ });
    expect(continueBtn).toBeEnabled();
    fireEvent.click(continueBtn);

    await waitFor(() => {
      expect(screen.getByText('القسم 2 من 2')).toBeInTheDocument();
    });
  });

  it('T2.7.2: ShortAnswerTileView unlocks modelAnswer immediately on 429/503 fallback and after 2 online incorrect attempts', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(
        new Response(
          JSON.stringify({
            ok: true,
            status: 'incorrect',
            score: 0,
            feedback: 'حاول ذكر العناصر الأساسية.',
            matchedConcepts: [],
            missingConcepts: ['CO'],
            provider: 'gemini',
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        ),
      );

    const { unmount } = render(
      <ShortAnswerTileView
        tileId="sa-2try"
        courseId="prep3-term1-science"
        lessonId="sci-p3t1-u1-l2"
        data={{
          prompt: 'علل خطورة CO:',
          questionId: 'sci-q-l2-s5-co-danger',
          modelAnswer: 'غاز سام عديم اللون والرائحة',
          localKeywords: ['سام'],
        }}
      />,
    );

    const input = screen.getByLabelText('علل خطورة CO:');
    fireEvent.change(input, { target: { value: 'محاولة ١' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));
    await waitFor(() => expect(screen.getByText('تحتاج إلى مراجعة بعض العناصر')).toBeInTheDocument());
    expect(screen.queryByRole('button', { name: /اعرض الإجابة النموذجية/ })).not.toBeInTheDocument();

    // 2nd attempt -> unlocks model answer without locking learner
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /اعرض الإجابة النموذجية/ })).toBeInTheDocument();
    });
    unmount();

    // Offline / 429 fallback unlocks reveal immediately on 1st attempt
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: false,
          fallbackRequired: true,
          reason: 'rate_limited',
          error: 'تم تجاوز الحد المؤقت للتصحيح الذكي',
        }),
        { status: 429, headers: { 'Content-Type': 'application/json' } },
      ),
    );
    setNavigatorOnline(true);

    render(
      <ShortAnswerTileView
        tileId="sa-429"
        courseId="prep3-term1-science"
        lessonId="sci-p3t1-u1-l2"
        data={{
          prompt: 'سؤال حد المعدل:',
          questionId: 'sci-q-l2-s5-co-danger',
          modelAnswer: 'غاز سام عديم اللون والرائحة',
          localKeywords: ['سام'],
        }}
      />,
    );

    fireEvent.change(screen.getByLabelText('سؤال حد المعدل:'), {
      target: { value: 'إجابة سريعة' },
    });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));
    await waitFor(() => {
      expect(screen.getByText(/تم تجاوز الحد المؤقت للتصحيح الذكي/)).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: /اعرض الإجابة النموذجية/ })).toBeInTheDocument();
  });

  it('T2.7.3: MediaPlayerTileView falls back gracefully to inline Arabic transcript when audio errors offline', () => {
    setNavigatorOnline(false);
    const { container } = render(
      <MediaPlayerTileView
        data={{
          kind: 'audio',
          title: 'ملخص احتياطي',
          src: 'science/u1/summary-l2.mp3',
          transcript: 'نص احتياطي كامل للدرس الثاني.',
          durationSec: 120,
        }}
      />,
    );

    const audio = container.querySelector('audio')!;
    expect(audio).toBeTruthy();
    expect(audio).toHaveAttribute('src', '/media/science/u1/summary-l2.mp3');
    fireEvent.error(audio);

    expect(
      screen.getByText(/الملف الصوتي غير محمّل بعد على جهازك في وضع عدم الاتصال/),
    ).toBeInTheDocument();
    expect(screen.getByText('نص احتياطي كامل للدرس الثاني.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /إعادة المحاولة/ })).toBeInTheDocument();
  });

  it('T2.7.4: FormulaText handles malformed/unclosed LaTeX and XSS strings safely without throwing', () => {
    const { container } = render(
      <FormulaText text={'معادلة غير مكتملة $\\frac{1}{ و <script>alert(1)</script> نص عادي'} />,
    );
    expect(container.querySelector('script')).toBeNull();
    expect(container.textContent).toContain('نص عادي');
  });

  it('T2.7.5: shuffleOptionsDeterministically does not mutate input and ExamClient supports multi-select MCQ', async () => {
    const input = [
      { id: 'a', text: '1' },
      { id: 'b', text: '2' },
      { id: 'c', text: '3' },
      { id: 'd', text: '4' },
    ];
    const snapshot = input.map((x) => ({ ...x }));
    expect(shuffleOptionsDeterministically('k1', input)).toEqual(
      shuffleOptionsDeterministically('k1', input),
    );
    expect(input).toEqual(snapshot);

    const multiItem: ExamQuestion = {
      id: 'sci-multi-edge',
      kind: 'mcq',
      multiple: true,
      lessonId: 'sci-p3t1-u1-l2',
      sectionId: 'sci-p3t1-u1-l2-s1',
      question: 'اختر جميع عناصر مثلث الاحتراق:',
      options: [
        { id: 'm1', text: 'الوقود', isCorrect: true, feedback: 'صحيح، الوقود عنصر أساسي في مثلث الاحتراق.' },
        { id: 'm2', text: 'الأكسجين', isCorrect: true, feedback: 'صحيح، الأكسجين ضروري للاحتراق.' },
        { id: 'm3', text: 'النيتروجين', isCorrect: false, feedback: 'النيتروجين غاز خامل نسبيًا لا يشتعل.' },
      ],
      explanation: 'عناصر مثلث الاحتراق الثلاثة هي الوقود والأكسجين ومصدر الحرارة.',
    };

    render(<ExamClient coursePack={SCIENCE_PREP3_TERM1_PACK} examBank={[multiItem]} />);
    fireEvent.click(screen.getByRole('button', { name: 'الوقود' }));
    fireEvent.click(screen.getByRole('button', { name: 'الأكسجين' }));
    fireEvent.click(screen.getByRole('button', { name: /تصحيح الاختبار الفوري/ }));

    await waitFor(() => {
      expect(screen.getByText(/حصلت على 1 من 1 \(100٪\)/)).toBeInTheDocument();
    });
  });
});
