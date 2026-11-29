import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LessonPlayerClient } from '@/app/_components/LessonPlayerClient';
import { StationQuizClient } from '@/app/_components/StationQuizClient';
import { ComparisonTabsBlock } from '@/components/blocks/ComparisonTabsBlock';
import { InteractiveSimBlock } from '@/components/blocks/InteractiveSimBlock';
import { PredictOutputBlock } from '@/components/blocks/PredictOutputBlock';
import { QuizQuestionBlock } from '@/components/blocks/QuizQuestionBlock';
import { ZatyEmblem } from '@/components/brand/ZatyEmblem';
import { getLessonById, getStationQuizItems } from '@/content';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';
import type { LessonPack } from '@/types/curriculum';
import { cleanupBrowserState, resetBrowserState } from '../helpers/domHarness';
import { installSkulptWorkerPolyfill } from '../helpers/skulptHarness';

vi.mock('@sentry/nextjs', () => ({
  captureException: vi.fn(),
}));

describe('Tier 1 — FG7: LessonPlayer requireInteraction, InteractiveSims, Quiz Shuffle & A11y', () => {
  let restoreWorker: (() => void) | null = null;

  beforeEach(async () => {
    await resetBrowserState();
    restoreWorker = installSkulptWorkerPolyfill();
  });

  afterEach(async () => {
    restoreWorker?.();
    restoreWorker = null;
    await cleanupBrowserState();
  });

  it('T1.7.1: LessonPlayerClient blocks Next on heroHook with starterChallenge and requireInteraction: true until role="radio" option is clicked; QuizQuestionBlock & PredictOutputBlock expose role="radio" + aria-checked', async () => {
    const lesson11 = getLessonById('1.1')!;
    const heroCard = lesson11.cards[0]!;
    expect(heroCard.blocks[0]?.type).toBe('heroHook');
    if (heroCard.blocks[0]?.type !== 'heroHook' || !heroCard.blocks[0].data.starterChallenge) {
      throw new Error('Lesson 1.1 heroHook starterChallenge missing');
    }

    const gatedHeroLesson: LessonPack = {
      ...lesson11,
      cards: [
        { ...heroCard, requireInteraction: true },
        lesson11.cards[lesson11.cards.length - 1]!,
      ],
    };

    const { unmount } = render(
      <LessonPlayerClient lesson={gatedHeroLesson} stationTitle="المحطة 1" />,
    );

    const nextBtn = await screen.findByRole('button', { name: /التالي/ });
    expect(nextBtn).toBeDisabled();

    const firstOptionText = heroCard.blocks[0].data.starterChallenge.options[0]!.text;
    const heroRadio = screen.getByRole('radio', { name: firstOptionText });
    expect(heroRadio).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(heroRadio);
    expect(heroRadio).toHaveAttribute('aria-checked', 'true');
    expect(nextBtn).toBeEnabled();
    unmount();

    const lesson111 = getLessonById('11.1')!;
    const quizBlock = lesson111.cards
      .flatMap((c) => c.blocks)
      .find((b) => b.type === 'quizQuestion');
    if (!quizBlock || quizBlock.type !== 'quizQuestion') {
      throw new Error('Lesson 11.1 quizQuestion missing');
    }
    const { unmount: unmountQuiz } = render(
      <QuizQuestionBlock blockId={quizBlock.id} data={quizBlock.data} />,
    );
    const quizRadios = screen.getAllByRole('radio');
    expect(quizRadios.length).toBe(quizBlock.data.options.length);
    expect(quizRadios[0]).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(quizRadios[0]!);
    expect(quizRadios[0]).toHaveAttribute('aria-checked', 'true');
    unmountQuiz();

    const predictBlock = lesson111.cards
      .flatMap((c) => c.blocks)
      .find((b) => b.type === 'predictOutput');
    if (!predictBlock || predictBlock.type !== 'predictOutput') {
      throw new Error('Lesson 11.1 predictOutput missing');
    }
    render(<PredictOutputBlock data={predictBlock.data} />);
    const predictRadios = screen.getAllByRole('radio');
    expect(predictRadios.length).toBe(predictBlock.data.options.length);
    expect(predictRadios[0]).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(predictRadios[0]!);
    expect(predictRadios[0]).toHaveAttribute('aria-checked', 'true');
  });

  it('T1.7.2: CodeLabBlock failing check keeps Next locked in LessonPlayerClient; passing solution unlocks Next via real Skulpt worker', async () => {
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

    // Starter code has `___` -> SyntaxError -> stays locked
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => {
      expect(screen.getByText(/لم يطابق ✗/)).toBeInTheDocument();
    });
    expect(nextBtn).toBeDisabled();

    // Replace ___ with read() and check -> passes real Skulpt VFS & unlocks Next
    const editor = screen.getByLabelText('محرر كود Python');
    fireEvent.change(editor, {
      target: {
        value: 'f = open("notes.txt", "r")\ncontent = f.read()\nprint(content)\nf.close()',
      },
    });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));

    await waitFor(() => {
      expect(screen.getByText(/كل الاختبارات نجحت/)).toBeInTheDocument();
    });
    expect(nextBtn).toBeEnabled();
  });

  it('T1.7.3: LinearModelSim (6.2-sim) rejects wrong (w, b) even when predicted y equals 40, and passes only when w=5, b=30, y=40', () => {
    const lesson62 = getLessonById('6.2')!;
    const simBlock = lesson62.cards
      .flatMap((c) => c.blocks)
      .find((b) => b.type === 'interactiveSim' && b.id === '6.2-sim');
    if (simBlock?.type !== 'interactiveSim' || simBlock.data.mode !== 'linearModel') {
      throw new Error('6.2-sim not found');
    }

    const onComplete = vi.fn();
    render(<InteractiveSimBlock data={simBlock.data} onComplete={onComplete} />);

    const sliders = screen.getAllByRole('slider');
    const wSlider = sliders[0]!;
    const bSlider = sliders[1]!;

    // At lockX = 2: w=15, b=10 gives y = 40 (matches targetY=40, but wrong w/b!)
    fireEvent.change(wSlider, { target: { value: '15' } });
    fireEvent.change(bSlider, { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من النموذج/ }));

    expect(screen.getByText(/لا تطابقان معطيات التحدي المطلوبة/)).toBeInTheDocument();
    expect(onComplete).not.toHaveBeenCalledWith(true);

    // Correct parameters: w=5, b=30 -> y=40
    fireEvent.change(wSlider, { target: { value: '5' } });
    fireEvent.change(bSlider, { target: { value: '30' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من النموذج/ }));

    expect(onComplete).toHaveBeenCalledWith(true);
  });

  it('T1.7.4: GansArenaSim (9.1-gans-arena) hides visualHint before vote, reveals it after vote, and completes on accurate 3-round play', () => {
    const lesson91 = getLessonById('9.1')!;
    const ganBlock = lesson91.cards
      .flatMap((c) => c.blocks)
      .find((b) => b.type === 'interactiveSim' && b.id === '9.1-gans-arena');
    if (ganBlock?.type !== 'interactiveSim' || ganBlock.data.mode !== 'gansArena') {
      throw new Error('9.1-gans-arena not found');
    }

    const onComplete = vi.fn();
    render(<InteractiveSimBlock data={ganBlock.data} onComplete={onComplete} />);

    // Round 1: visualHint must NOT be visible before voting
    const r1Hint = ganBlock.data.rounds[0]!.visualHint!;
    expect(screen.queryByText(r1Hint)).not.toBeInTheDocument();

    // Vote round 1 (fooledDiscriminator: false)
    fireEvent.click(screen.getByRole('button', { name: /مكشوف — فيه عيب واضح/ }));
    expect(screen.getByText(r1Hint)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /الجولة التالية/ }));

    // Vote round 2 (fooledDiscriminator: false)
    expect(screen.queryByText(ganBlock.data.rounds[1]!.visualHint!)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /مكشوف — فيه عيب واضح/ }));
    fireEvent.click(screen.getByRole('button', { name: /الجولة التالية/ }));

    // Vote round 3 (fooledDiscriminator: true)
    fireEvent.click(screen.getByRole('button', { name: /مقنع — خدع المحقّق/ }));
    expect(onComplete).toHaveBeenCalledWith(true);
  });

  it('T1.7.5: Quiz shuffle is deterministic, ComparisonTabsBlock supports aria-controls + RTL keyboard nav, and ZatyEmblem produces unique SVG IDs', () => {
    const s10Quiz = getStationQuizItems('station-10');
    const firstMcq = s10Quiz.find((q) => q.kind === 'mcq')!;
    render(
      <StationQuizClient
        stationId="station-10"
        stationTitle="المحطة 10"
        courseId="prep3-term2-ict"
        items={[firstMcq]}
      />,
    );
    const expectedOrder = shuffleOptionsDeterministically(firstMcq.id, firstMcq.options).map(
      (o) => o.text,
    );
    const article = screen.getByText(firstMcq.question).closest('article')!;
    const renderedOrder = Array.from(article.querySelectorAll('button')).map((b) =>
      b.textContent?.trim(),
    );
    expect(renderedOrder).toEqual(expectedOrder);

    // ComparisonTabsBlock RTL keyboard navigation + aria-controls
    render(
      <ComparisonTabsBlock
        data={{
          heading: 'مقارنة',
          tabs: [
            { id: 't1', label: 'الأول', body: 'محتوى 1' },
            { id: 't2', label: 'الثاني', body: 'محتوى 2' },
          ],
        }}
      />,
    );
    const tab1 = screen.getByRole('tab', { name: 'الأول' });
    const tab2 = screen.getByRole('tab', { name: 'الثاني' });
    expect(tab1).toHaveAttribute('aria-controls', screen.getByRole('tabpanel').id);
    fireEvent.keyDown(tab1, { key: 'ArrowLeft' });
    expect(tab2).toHaveAttribute('aria-selected', 'true');

    // ZatyEmblem unique IDs across two instances
    const { container } = render(
      <div>
        <ZatyEmblem />
        <ZatyEmblem />
      </div>,
    );
    const gradIds = Array.from(container.querySelectorAll('linearGradient')).map((g) => g.id);
    expect(gradIds.length).toBe(6);
    expect(new Set(gradIds).size).toBe(6);
  });
});
