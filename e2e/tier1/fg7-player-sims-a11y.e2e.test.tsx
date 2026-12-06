import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MindsmithLessonPlayer } from '@/app/_components/MindsmithLessonPlayer';
import { FormulaText } from '@/components/math/FormulaText';
import {
  MediaPlayerTileView,
  StaircaseListTileView,
  TabsTileView,
} from '@/components/mindsmith/ContentTiles';
import {
  McqQuestionTileView,
  ShortAnswerTileView,
} from '@/components/mindsmith/InteractiveTiles';
import { ZatyEmblem } from '@/components/brand/ZatyEmblem';
import { getCoursePackById, getExamBankForCourse, getLessonPack } from '@/content';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';
import { cleanupBrowserState, resetBrowserState } from '../helpers/domHarness';

vi.mock('next/navigation', () => ({
  usePathname: () => '/lesson/prep3-term1-science/sci-p3t1-u1-l1',
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock('@sentry/nextjs', () => ({
  captureException: vi.fn(),
}));

describe('Tier 1 — FG7: Mindsmith Player, Interactive Tiles, RTL/KaTeX & A11y', () => {
  beforeEach(async () => {
    await resetBrowserState();
  });

  afterEach(async () => {
    await cleanupBrowserState();
    vi.restoreAllMocks();
  });

  it('T1.7.1: MindsmithLessonPlayer keeps all sections freely navigable with SVG rings and no locking', async () => {
    const pack = getCoursePackById('prep3-term1-science')!;
    const lesson1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')!;

    render(<MindsmithLessonPlayer coursePack={pack} lesson={lesson1} />);

    const nav = await screen.findByRole('navigation', { name: 'أقسام الدرس' });
    const buttons = nav.querySelectorAll('button');
    expect(buttons).toHaveLength(lesson1.sections.length);
    for (const btn of Array.from(buttons)) {
      expect(btn).toBeEnabled();
    }

    // Jump directly to Section 4 (Reactivity Series staircaseList) without completing Sections 1..3
    fireEvent.click(buttons[3]!);
    await waitFor(() => {
      expect(screen.getByText(`القسم 4 من ${lesson1.sections.length}`)).toBeInTheDocument();
    });
    expect(document.querySelectorAll('ol > li')).toHaveLength(17);
  });

  it('T1.7.2: FormulaText isolates all chemical equations strictly LTR inside RTL prose via bundled KaTeX', () => {
    const { container } = render(
      <div dir="rtl">
        <FormulaText
          text={
            'تفاعل الصوديوم:\n\n$$2\\text{Na}_{(s)} + 2\\text{H}_2\\text{O}_{(l)} \\rightarrow 2\\text{NaOH}_{(aq)} + \\text{H}_{2(g)}\\uparrow + \\text{heat}$$\n\nحيث يتصاعد غاز $\\text{H}_2$.'
          }
        />
      </div>,
    );

    const spans = container.querySelectorAll('.formula-ltr');
    expect(spans).toHaveLength(2);
    for (const span of Array.from(spans)) {
      expect(span).toHaveAttribute('dir', 'ltr');
      expect((span as HTMLElement).style.unicodeBidi).toBe('isolate');
      expect(span.querySelector('.katex')).not.toBeNull();
    }
  });

  it('T1.7.3: ShortAnswerTileView quick chemical chips insert symbols and /api/grade falls back locally on network failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new TypeError('Failed to fetch'));

    render(
      <ShortAnswerTileView
        tileId="l1-s2-sa"
        courseId="prep3-term1-science"
        lessonId="sci-p3t1-u1-l1"
        data={{
          prompt: 'أكمل: $2\\text{HgO} \\rightarrow$',
          quickChips: ['→', 'Δ', 'O₂'],
          questionId: 'sci-q-l1-s2-hgo',
          modelAnswer: '2Hg(l) + O2(g)↑',
          localKeywords: ['زئبق', 'اكسجين'],
          localFormulaTokens: ['2Hg', 'O2'],
        }}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'O₂' }));
    const textarea = screen.getByLabelText(/أكمل:/) as HTMLTextAreaElement;
    expect(textarea.value).toContain('O₂');

    fireEvent.change(textarea, { target: { value: '2Hg + O2 زئبق' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

    await waitFor(() => {
      expect(screen.getByText('تقييم محلي فوري')).toBeInTheDocument();
    });
    expect(
      screen.getByRole('button', { name: /اعرض الإجابة النموذجية/ }),
    ).toBeInTheDocument();
  });

  it('T1.7.4: StaircaseListTileView, McqQuestionTileView, TabsTileView & MediaPlayerTileView expose accessible roles & modals', () => {
    const l1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')!;
    const staircase = l1.sections[3].tiles.find((t) => t.type === 'staircaseList')!;
    if (staircase.type !== 'staircaseList') throw new Error('staircase missing');

    const { unmount: unmountStair } = render(<StaircaseListTileView data={staircase.data} />);
    expect(document.querySelectorAll('ol > li')).toHaveLength(17);
    expect(document.querySelector('li[data-reference="true"]')?.textContent).toContain('الهيدروجين');
    unmountStair();

    const mcq = l1.sections[1].tiles.find((t) => t.type === 'mcqQuestion')!;
    if (mcq.type !== 'mcqQuestion') throw new Error('mcq missing');
    const { unmount: unmountMcq } = render(
      <McqQuestionTileView tileId={mcq.id} data={mcq.data} />,
    );
    const radios = screen.getAllByRole('radio');
    expect(radios.length).toBeGreaterThanOrEqual(4);
    fireEvent.click(radios[0]!);
    expect(radios[0]).toHaveAttribute('aria-checked', 'true');
    unmountMcq();

    const tabsTile = l1.sections[1].tiles.find((t) => t.type === 'tabs')!;
    if (tabsTile.type !== 'tabs') throw new Error('tabs missing');
    const { unmount: unmountTabs } = render(<TabsTileView data={tabsTile.data} />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(tabs[1]!);
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    unmountTabs();

    const mediaTile = l1.sections[7].tiles.find((t) => t.type === 'mediaPlayer')!;
    if (mediaTile.type !== 'mediaPlayer') throw new Error('mediaPlayer missing');
    render(<MediaPlayerTileView data={mediaTile.data} />);
    fireEvent.click(screen.getByRole('button', { name: /النص المكتوب/ }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('T1.7.5: Exam shuffle is deterministic and ZatyEmblem renders unique gradient IDs across multiple instances', () => {
    const firstMcq = getExamBankForCourse('prep3-term1-science').find((q) => q.kind === 'mcq')!;
    if (firstMcq.kind !== 'mcq') throw new Error('expected mcq');
    const run1 = shuffleOptionsDeterministically(firstMcq.id, firstMcq.options);
    const run2 = shuffleOptionsDeterministically(firstMcq.id, firstMcq.options);
    expect(run1).toEqual(run2);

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
