import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LessonPlayerClient } from '@/app/_components/LessonPlayerClient';
import { StationQuizClient } from '@/app/_components/StationQuizClient';
import { ComparisonTabsBlock } from '@/components/blocks/ComparisonTabsBlock';
import { InteractiveSimBlock } from '@/components/blocks/InteractiveSimBlock';
import { getLessonById, getStationById } from '@/content';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';
import type { QuizItem } from '@/types/curriculum';
import { cleanupBrowserState, resetBrowserState } from '../helpers/domHarness';

describe('Tier 2 — FG7 Edge: requireInteraction, Sim Rejections, RTL Tabs & Deterministic Shuffle', () => {
  beforeEach(async () => {
    await resetBrowserState();
  });

  afterEach(async () => {
    await cleanupBrowserState();
  });

  it('T2.7.1: all 8 flagged cards (2.4-c8, 6.2-c7, 9.1-c2, 9.2-c6, 11.3-c2, 12.2-c2, 12.3-c2, 13.2-c2) never deadlock requireInteraction with non-completing blocks', () => {
    const flagged = [
      ['2.4', '2.4-c8'],
      ['6.2', '6.2-c7'],
      ['9.1', '9.1-c2'],
      ['9.2', '9.2-c6'],
      ['11.3', '11.3-c2'],
      ['12.2', '12.2-c2'],
      ['12.3', '12.3-c2'],
      ['13.2', '13.2-c2'],
    ] as const;

    for (const [lessonId, cardId] of flagged) {
      const lesson = getLessonById(lessonId)!;
      const station = getStationById(lesson.stationId)!;
      const card = lesson.cards.find((c) => c.id === cardId)!;
      expect(card, `Card ${lessonId}/${cardId} not found`).toBeDefined();
      expect(
        Boolean(card.requireInteraction),
        `${lessonId}/${cardId} must not require interaction`,
      ).toBe(false);

      const nextDummyCard = {
        id: `${cardId}-next-sentinel`,
        title: 'التالي',
        role: 'summary' as const,
        blocks: [{ id: `${cardId}-end`, type: 'richText' as const, data: { body: 'تم' } }],
      };

      const { unmount } = render(
        <LessonPlayerClient
          lesson={{ ...lesson, cards: [card, nextDummyCard] }}
          stationTitle={station.title}
          courseId={Number(lessonId.split('.')[0]) >= 10 ? 'prep3-term2-ict' : 'prep3-term1'}
        />,
      );
      const nextButton = screen.getByRole('button', { name: /^التالي$/ });
      expect(nextButton, `${lessonId}/${cardId} Next button deadlocked`).toBeEnabled();
      fireEvent.click(nextButton);
      expect(screen.getByText(/البطاقة 2 من 2/)).toBeInTheDocument();
      unmount();
    }
  });

  it('T2.7.2: LinearModelSim displays targeted (w, b) mismatch message when y equals targetY with wrong w/b', () => {
    const lesson62 = getLessonById('6.2')!;
    const simBlock = lesson62.cards
      .flatMap((c) => c.blocks)
      .find((b) => b.type === 'interactiveSim' && b.id === '6.2-sim');
    if (simBlock?.type !== 'interactiveSim' || simBlock.data.mode !== 'linearModel') {
      throw new Error('6.2-sim missing');
    }

    const onAttempt = vi.fn();
    const onComplete = vi.fn();
    render(<InteractiveSimBlock data={simBlock.data} onAttempt={onAttempt} onComplete={onComplete} />);

    const [wSlider, bSlider] = screen.getAllByRole('slider');
    // w=10, b=20 at lockX=2 -> y=40 (targetY=40) but expectedW=5, expectedB=30
    fireEvent.change(wSlider!, { target: { value: '10' } });
    fireEvent.change(bSlider!, { target: { value: '20' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من النموذج/ }));

    expect(screen.getByText(/الناتج y وصل للهدف، لكن قيمتي الوزن w والانحياز b/)).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith({ isCorrect: false, attemptNumber: 1 });
    expect(onComplete).not.toHaveBeenCalledWith(true);
  });

  it('T2.7.3: GansArenaSim with 1 wrong vote out of 3 blocks completion and offers reset button إعادة المحاولة', () => {
    const lesson91 = getLessonById('9.1')!;
    const ganBlock = lesson91.cards
      .flatMap((c) => c.blocks)
      .find((b) => b.type === 'interactiveSim' && b.id === '9.1-gans-arena');
    if (ganBlock?.type !== 'interactiveSim' || ganBlock.data.mode !== 'gansArena') {
      throw new Error('9.1-gans-arena missing');
    }

    const onComplete = vi.fn();
    render(<InteractiveSimBlock data={ganBlock.data} onComplete={onComplete} />);

    // Round 1: intentionally WRONG vote (true instead of false)
    fireEvent.click(screen.getByRole('button', { name: /مقنع — خدع المحقّق/ }));
    fireEvent.click(screen.getByRole('button', { name: /الجولة التالية/ }));

    // Round 2: right vote (false)
    fireEvent.click(screen.getByRole('button', { name: /مكشوف — فيه عيب واضح/ }));
    fireEvent.click(screen.getByRole('button', { name: /الجولة التالية/ }));

    // Round 3: right vote (true)
    fireEvent.click(screen.getByRole('button', { name: /مقنع — خدع المحقّق/ }));

    expect(onComplete).toHaveBeenLastCalledWith(false);
    expect(screen.getByText(/حققت 2 من 3/)).toBeInTheDocument();
    const retryBtn = screen.getByRole('button', { name: /إعادة المحاولة/ });
    expect(retryBtn).toBeInTheDocument();

    fireEvent.click(retryBtn);
    expect(screen.queryByText(/حققت 2 من 3/)).not.toBeInTheDocument();
  });

  it('T2.7.4: ComparisonTabsBlock wraps around on RTL ArrowLeft/ArrowRight and jumps via Home/End', () => {
    render(
      <ComparisonTabsBlock
        data={{
          heading: 'اختبار التبويب',
          tabs: [
            { id: 't1', label: 'تبويب 1', body: 'نص 1' },
            { id: 't2', label: 'تبويب 2', body: 'نص 2' },
            { id: 't3', label: 'تبويب 3', body: 'نص 3' },
          ],
        }}
      />,
    );

    const t1 = screen.getByRole('tab', { name: 'تبويب 1' });
    const t2 = screen.getByRole('tab', { name: 'تبويب 2' });
    const t3 = screen.getByRole('tab', { name: 'تبويب 3' });

    // ArrowRight from first tab wraps to last tab in RTL
    fireEvent.keyDown(t1, { key: 'ArrowRight' });
    expect(t3).toHaveAttribute('aria-selected', 'true');

    // ArrowLeft from last tab wraps to first tab in RTL
    fireEvent.keyDown(t3, { key: 'ArrowLeft' });
    expect(t1).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(t1, { key: 'End' });
    expect(t3).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(t3, { key: 'Home' });
    expect(t1).toHaveAttribute('aria-selected', 'true');
    expect(t2).toHaveAttribute('aria-selected', 'false');
  });

  it('T2.7.5: shuffleOptionsDeterministically does not mutate input array and returns identical deterministic order per itemId', () => {
    const input = [
      { id: 'a', text: '1' },
      { id: 'b', text: '2' },
      { id: 'c', text: '3' },
      { id: 'd', text: '4' },
    ];
    const snapshot = input.map((x) => ({ ...x }));

    const run1 = shuffleOptionsDeterministically('stable-item-42', input);
    const run2 = shuffleOptionsDeterministically('stable-item-42', input);

    expect(input).toEqual(snapshot);
    expect(run1).toEqual(run2);
    expect(run1.map((x) => x.id).sort()).toEqual(['a', 'b', 'c', 'd']);
  });

  it('T2.7.6: LessonPlayerClient STRICT_PASS_BLOCK_TYPES gates Next on interactiveSim (linearModel 6.2-sim and gansArena 9.1-gans-arena) until passed', async () => {
    const lesson62 = getLessonById('6.2')!;
    const simCard62 = lesson62.cards.find((c) => c.id === '6.2-c3')!;
    const summaryCard62 = lesson62.cards[lesson62.cards.length - 1]!;

    const { unmount } = render(
      <LessonPlayerClient
        lesson={{ ...lesson62, cards: [simCard62, summaryCard62] }}
        stationTitle="المحطة 6"
        courseId="prep3-term1"
      />,
    );

    const nextBtn62 = await screen.findByRole('button', { name: /التالي/ });
    expect(nextBtn62).toBeDisabled();

    // Failing linearModel attempt keeps Next locked
    const [wSlider, bSlider] = screen.getAllByRole('slider');
    fireEvent.change(wSlider!, { target: { value: '15' } });
    fireEvent.change(bSlider!, { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من النموذج/ }));
    expect(screen.getByText(/لا تطابقان معطيات التحدي المطلوبة/)).toBeInTheDocument();
    expect(nextBtn62).toBeDisabled();

    // Passing (w=5, b=30) unlocks Next
    fireEvent.change(wSlider!, { target: { value: '5' } });
    fireEvent.change(bSlider!, { target: { value: '30' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من النموذج/ }));
    expect(nextBtn62).toBeEnabled();

    // Subsequent failing experiment after passing must not re-lock Next
    fireEvent.change(wSlider!, { target: { value: '15' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من النموذج/ }));
    expect(nextBtn62).toBeEnabled();
    unmount();

    // gansArena: onComplete(false) must keep Next locked due to STRICT_PASS_BLOCK_TYPES
    const lesson91 = getLessonById('9.1')!;
    const ganCard91 = lesson91.cards.find((c) => c.id === '9.1-c3')!;
    const summaryCard91 = lesson91.cards[lesson91.cards.length - 1]!;

    render(
      <LessonPlayerClient
        lesson={{ ...lesson91, cards: [ganCard91, summaryCard91] }}
        stationTitle="المحطة 9"
        courseId="prep3-term1"
      />,
    );

    const nextBtn91 = await screen.findByRole('button', { name: /التالي/ });
    expect(nextBtn91).toBeDisabled();

    // Round 1 wrong vote -> Round 2 & 3 right -> 2/3 -> onComplete(false) -> stays locked!
    fireEvent.click(screen.getByRole('button', { name: /مقنع — خدع المحقّق/ }));
    fireEvent.click(screen.getByRole('button', { name: /الجولة التالية/ }));
    fireEvent.click(screen.getByRole('button', { name: /مكشوف — فيه عيب واضح/ }));
    fireEvent.click(screen.getByRole('button', { name: /الجولة التالية/ }));
    fireEvent.click(screen.getByRole('button', { name: /مقنع — خدع المحقّق/ }));
    expect(screen.getByText(/حققت 2 من 3/)).toBeInTheDocument();
    expect(nextBtn91).toBeDisabled();

    // Retry and pass all 3 rounds -> unlocks Next
    fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
    fireEvent.click(screen.getByRole('button', { name: /مكشوف — فيه عيب واضح/ }));
    fireEvent.click(screen.getByRole('button', { name: /الجولة التالية/ }));
    fireEvent.click(screen.getByRole('button', { name: /مكشوف — فيه عيب واضح/ }));
    fireEvent.click(screen.getByRole('button', { name: /الجولة التالية/ }));
    fireEvent.click(screen.getByRole('button', { name: /مقنع — خدع المحقّق/ }));
    expect(nextBtn91).toBeEnabled();
  });

  it('T2.7.7: StationQuizClient supports multiple: true toggle selection, partial-selection failure, and exact multi-answer pass', async () => {
    const multiItem: QuizItem = {
      id: 'multi-edge-q1',
      stationId: 'station-10',
      microLessonId: '10.1',
      kind: 'mcq',
      multiple: true,
      question: 'اختر جميع المكونات الصحيحة لتعريف Class في بايثون:',
      options: [
        { id: 'm1', text: 'الكلمة المفتاحية class', isCorrect: true, feedback: 'صحيح، تبدأ بكلمة class' },
        { id: 'm2', text: 'النقطتان : في نهاية السطر', isCorrect: true, feedback: 'صحيح، تنتهي بنقطتين' },
        { id: 'm3', text: 'الكلمة المفتاحية switch', isCorrect: false, feedback: 'خطأ، switch ليست لتعريف Class' },
        { id: 'm4', text: 'الفاصلة المنقوطة ; إلزامية', isCorrect: false, feedback: 'خطأ، بايثون لا تلزم ;' },
      ],
      explanation: 'تعريف Class في بايثون يستخدم كلمة class وينتهي بنقطتين :.',
    };

    render(
      <StationQuizClient
        stationId="station-10"
        stationTitle="المحطة 10"
        courseId="prep3-term2-ict"
        items={[multiItem]}
      />,
    );

    // Partial selection (only 1 of 2 correct answers) -> fails
    const opt1 = screen.getByRole('button', { name: 'الكلمة المفتاحية class' });
    fireEvent.click(opt1);
    expect(opt1).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: /تسليم الاختبار/ }));
    await waitFor(() => {
      expect(screen.getByText(/نتيجتك: 0 من 1/)).toBeInTheDocument();
    });

    // Retry -> toggle 3 options then untoggle wrong option -> exact 2/2 match passes
    fireEvent.click(screen.getByRole('button', { name: /إعادة الاختبار/ }));
    const rOpt1 = screen.getByRole('button', { name: 'الكلمة المفتاحية class' });
    const rOpt2 = screen.getByRole('button', { name: 'النقطتان : في نهاية السطر' });
    const rOpt3 = screen.getByRole('button', { name: 'الكلمة المفتاحية switch' });

    fireEvent.click(rOpt1);
    fireEvent.click(rOpt2);
    fireEvent.click(rOpt3);
    expect(rOpt3).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(rOpt3); // deselect distractor
    expect(rOpt3).toHaveAttribute('aria-pressed', 'false');
    expect(rOpt1).toHaveAttribute('aria-pressed', 'true');
    expect(rOpt2).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: /تسليم الاختبار/ }));
    await waitFor(() => {
      expect(screen.getByText(/نتيجتك: 1 من 1/)).toBeInTheDocument();
    });
    expect(screen.getByText(/علامة كاملة ١٠٠٪/)).toBeInTheDocument();
  });
});
