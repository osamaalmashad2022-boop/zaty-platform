import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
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
import { EN_U1_L6_RUBRIC_ESSAY } from '@/content/prep3-term1-english/u1-l4-6';
import { db } from '@/lib/storage/db';
import { getReflectionResponse } from '@/lib/storage/progress';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';
import {
  createTempSqliteDb,
  installApiFetchBridge,
  type ApiFetchBridge,
  type TempDbContext,
} from '../helpers/dbHarness';
import { cleanupBrowserState, resetBrowserState, setNavigatorOnline } from '../helpers/domHarness';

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

  it('T1.7.6: Math MindsmithLessonPlayer runs all 4 interactive sims, workedExample KaTeX, audio transcript dialog, and Dexie attempts', async () => {
    const mathPack = getCoursePackById('prep3-term1-math')!;
    const BANNED_RE = /(?:\u0627\u0644)?\u0637\u0627\u0644\u0628(?:\u0629|\u0627\u062a)?|(?:\u0627\u0644)?\u0637\u0644\u0627\u0628/;

    // 1. Unit 2 L1: workedExample KaTeX + quadraticExplorer challenge -> Dexie activity_attempt
    const u2l1 = getLessonPack('prep3-term1-math', 'math-p3t1-u2-l1')!;
    const p1 = render(<MindsmithLessonPlayer coursePack={mathPack} lesson={u2l1} />);
    const nav1 = await screen.findByRole('navigation', { name: 'أقسام الدرس' });
    fireEvent.click(nav1.querySelectorAll('button')[1]!);
    await waitFor(() => expect(screen.getByText(`القسم 2 من ${u2l1.sections.length}`)).toBeInTheDocument());
    expect(p1.container.querySelectorAll('.formula-ltr .katex').length).toBeGreaterThan(0);

    fireEvent.change(screen.getByRole('slider', { name: /معامل الفتحة/ }), { target: { value: '-2' } });
    fireEvent.change(screen.getByRole('slider', { name: /الإزاحة الأفقية/ }), { target: { value: '-1' } });
    fireEvent.change(screen.getByRole('slider', { name: /الإزاحة الرأسية/ }), { target: { value: '5' } });
    expect(screen.getByTestId('quadratic-vertex')).toHaveTextContent('(-1, 5)');
    fireEvent.click(screen.getByRole('button', { name: /تحقق/ }));
    expect(await screen.findByText(/ممتاز!/)).toBeInTheDocument();
    await waitFor(async () => {
      const events = await db.learningEvents.where('type').equals('activity_attempt').toArray();
      expect(
        events.some((e) => {
          const payload = JSON.parse(e.payloadJson) as { blockId?: string; isCorrect?: boolean };
          return (
            e.courseId === 'prep3-term1-math' &&
            payload.blockId === 'math-t-u2-l1-s2-sim' &&
            payload.isCorrect === true
          );
        }),
      ).toBe(true);
    });
    expect(document.body.textContent).not.toMatch(BANNED_RE);
    p1.unmount();

    // 2. Unit 3 L4: trigRightTriangle preset 30° -> sin = 1/2 & challenge pass
    const u3l4 = getLessonPack('prep3-term1-math', 'math-p3t1-u3-l4')!;
    const p2 = render(<MindsmithLessonPlayer coursePack={mathPack} lesson={u3l4} />);
    const nav2 = await screen.findByRole('navigation', { name: 'أقسام الدرس' });
    fireEvent.click(nav2.querySelectorAll('button')[1]!);
    await waitFor(() => expect(screen.getByText(`القسم 2 من ${u3l4.sections.length}`)).toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: /30°/ }));
    expect(screen.getByTestId('trig-sin-exact')).toHaveTextContent('1/2');
    fireEvent.click(screen.getByRole('button', { name: /تحقق/ }));
    expect(await screen.findByText(/رائع يا متعلم!/)).toBeInTheDocument();
    p2.unmount();

    // 3. Unit 3 L6: lineSlopeExplorer m2 = -2 perpendicular check
    const u3l6 = getLessonPack('prep3-term1-math', 'math-p3t1-u3-l6')!;
    const p3 = render(<MindsmithLessonPlayer coursePack={mathPack} lesson={u3l6} />);
    const nav3 = await screen.findByRole('navigation', { name: 'أقسام الدرس' });
    fireEvent.click(nav3.querySelectorAll('button')[1]!);
    await waitFor(() => expect(screen.getByText(`القسم 2 من ${u3l6.sections.length}`)).toBeInTheDocument());
    fireEvent.change(screen.getByRole('slider', { name: /ميل المستقيم الثاني/ }), { target: { value: '-2' } });
    expect(screen.getByTestId('line-relation-badge')).toHaveTextContent('متعامدان');
    fireEvent.click(screen.getByRole('button', { name: /تحقق/ }));
    expect(await screen.findByText(/ممتاز يا متعلم!/)).toBeInTheDocument();
    p3.unmount();

    // 4. Unit 4 L1: dispersionLab (raw + grouped) & final reviewMap infographic + audio transcript dialog
    const u4l1 = getLessonPack('prep3-term1-math', 'math-p3t1-u4-l1')!;
    const p4 = render(<MindsmithLessonPlayer coursePack={mathPack} lesson={u4l1} />);
    const nav4 = await screen.findByRole('navigation', { name: 'أقسام الدرس' });
    const btns4 = nav4.querySelectorAll('button');
    fireEvent.click(btns4[1]!);
    await waitFor(() => expect(screen.getByText(`القسم 2 من ${u4l1.sections.length}`)).toBeInTheDocument());
    const means = screen.getAllByTestId('dispersion-mean');
    expect(means[0]).toHaveTextContent('15');
    expect(means[1]).toHaveTextContent('78.6');
    fireEvent.click(screen.getAllByRole('button', { name: /تحقق/ })[0]!);
    expect(await screen.findByText(/رائع يا متعلم!/)).toBeInTheDocument();

    fireEvent.click(btns4[btns4.length - 1]!);
    await waitFor(() => expect(screen.getByText(`القسم ${u4l1.sections.length} من ${u4l1.sections.length}`)).toBeInTheDocument());
    expect(p4.container.querySelector('img[src="/media/math/u4/infographic-u4-l1.png"]')).not.toBeNull();
    expect(p4.container.querySelector('audio[src="/media/math/u4/summary-u4-l1.mp3"]')).not.toBeNull();
    expect(p4.container.querySelector('video[src="/media/math/u4/video-u4.mp4"]')).not.toBeNull();
    expect(p4.container.querySelector('track[src="/media/math/u4/video-u4.vtt"]')).not.toBeNull();
    fireEvent.click(screen.getAllByRole('button', { name: /النص المكتوب/ })[0]!);
    const dialog = screen.getByRole('dialog');
    expect(dialog.textContent).toContain('خداع المتوسطات');
    expect(document.body.textContent ?? '').not.toMatch(/NaN|Infinity/);
    expect(document.body.textContent ?? '').not.toMatch(BANNED_RE);
    p4.unmount();
  });

  it('T1.7.7: Arabic player renders ∴ poetry hemistichs, poem/eval audio & video transcript dialogs, strictSpelling/strictHarakat offline & /api/grade rejection/acceptance, and Dexie activity_attempt', async () => {
    const arPack = getCoursePackById('prep3-term1-arabic')!;
    const u1l4 = getLessonPack('prep3-term1-arabic', 'ar-p3t1-u1-l4')!;
    const arView = render(<MindsmithLessonPlayer coursePack={arPack} lesson={u1l4} />);
    const nav = await screen.findByRole('navigation', { name: 'أقسام الدرس' });
    const btns = nav.querySelectorAll('button');

    // 1. Section 2: 7-verse ∴ poetry hemistich DOM rendering + poem audio & transcript dialog
    fireEvent.click(btns[1]!);
    await waitFor(() => expect(screen.getByText(`القسم 2 من ${u1l4.sections.length}`)).toBeInTheDocument());
    expect(arView.container.querySelectorAll('[data-poetry-verse="true"]')).toHaveLength(7);
    expect(arView.container.querySelectorAll('[data-hemistich="sadr"]')).toHaveLength(7);
    expect(arView.container.querySelectorAll('[data-hemistich="ajz"]')).toHaveLength(7);
    expect(arView.container.querySelector('audio[src="/media/arabic/u1/poem-u1-l4.mp3"]')).not.toBeNull();
    expect(arView.container.querySelector('track[src="/media/arabic/u1/poem-u1-l4.vtt"]')).toHaveAttribute('srclang', 'ar');

    fireEvent.click(screen.getByRole('button', { name: /النص المكتوب/ }));
    expect(screen.getByRole('dialog').textContent).toContain('أَتَنْظِمُ لِلشَّبَابِ تَحِيَّةً');
    fireEvent.click(screen.getByRole('button', { name: /إغلاق النص المكتوب/ }));

    // 2. Section 4: Evaluation listening audio & transcript dialog
    fireEvent.click(btns[3]!);
    await waitFor(() => expect(screen.getByText(`القسم 4 من ${u1l4.sections.length}`)).toBeInTheDocument());
    expect(arView.container.querySelector('audio[src="/media/arabic/u1/eval-u1-l4.mp3"]')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /النص المكتوب/ }));
    expect(screen.getByRole('dialog').textContent).toContain('الْحِوَارُ الْهَادِئُ');
    fireEvent.click(screen.getByRole('button', { name: /إغلاق النص المكتوب/ }));

    // 3. Section 5: Unit explainer video + transcript dialog + offline strictSpelling shortAnswer -> Dexie attempt
    fireEvent.click(btns[4]!);
    await waitFor(() => expect(screen.getByText(`القسم 5 من ${u1l4.sections.length}`)).toBeInTheDocument());
    expect(arView.container.querySelector('video[src="/media/arabic/u1/video-u1.mp4"]')).not.toBeNull();
    expect(arView.container.querySelector('track[src="/media/arabic/u1/video-u1.vtt"]')).toHaveAttribute('srclang', 'ar');
    fireEvent.click(screen.getByRole('button', { name: /النص المكتوب/ }));
    expect(screen.getByRole('dialog').textContent).toContain('محمد رشوان');
    fireEvent.click(screen.getByRole('button', { name: /إغلاق النص المكتوب/ }));

    setNavigatorOnline(false);
    const spellBox = screen.getByLabelText(/مراجعة إملائية شاملة/) as HTMLTextAreaElement;
    const spellSection = within(spellBox.closest('section')!);
    // Wrong alif layina spellings (هدي/هدا instead of هدى) must NOT pass strictSpelling
    fireEvent.change(spellBox, { target: { value: 'هدي دعى فتا كندى مصطفا إلا مهمى موسا' } });
    fireEvent.click(spellSection.getByRole('button', { name: /تحقق من الإجابة/ }));
    await waitFor(() => {
      expect(spellSection.getByText('تحتاج إلى مراجعة بعض العناصر')).toBeInTheDocument();
    });

    fireEvent.change(spellBox, { target: { value: 'هدا دعا فتى كندا مصطفى إلى مهما موسى' } });
    fireEvent.click(spellSection.getByRole('button', { name: /تحقق من الإجابة/ }));
    await waitFor(() => {
      expect(spellSection.getByText('إجابة جزئية موفقة')).toBeInTheDocument();
    });

    // Exact textbook spelling passes locally and writes Dexie activity_attempt
    fireEvent.change(spellBox, { target: { value: 'هدى دعا فتى كندا مصطفى إلى مهما موسى' } });
    fireEvent.click(spellSection.getByRole('button', { name: /تحقق من الإجابة/ }));
    await waitFor(() => {
      expect(spellSection.getByText('إجابة دقيقة ومكتملة')).toBeInTheDocument();
    });
    await waitFor(async () => {
      const events = await db.learningEvents.where('type').equals('activity_attempt').toArray();
      expect(
        events.some((e) => {
          const payload = JSON.parse(e.payloadJson) as {
            blockId?: string;
            isCorrect?: boolean;
            attemptNumber?: number;
          };
          return (
            e.courseId === 'prep3-term1-arabic' &&
            payload.blockId === 'ar-t-u1-l4-s5-spell' &&
            payload.isCorrect === true &&
            payload.attemptNumber === 3
          );
        }),
      ).toBe(true);
    });
    arView.unmount();

    // 4. Online /api/grade deterministic strictSpelling (rejecting هدي/هدا) & strictHarakat verification
    setNavigatorOnline(true);
    const dbCtx: TempDbContext = await createTempSqliteDb();
    const apiBridge: ApiFetchBridge = installApiFetchBridge();
    try {
      for (const badAnswer of ['دعا هدي سجايا موسى', 'دعا هدا سجايا موسى']) {
        const res = await fetch('/api/grade', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            courseId: 'prep3-term1-arabic',
            lessonId: 'ar-p3t1-u1-l2',
            questionId: 'ar-q-u1-l2-alif-layina-1',
            answer: badAnswer,
          }),
        });
        expect(res.status).toBe(200);
        const body = (await res.json()) as { status: string; score: number; missingConcepts: string[] };
        expect(body.status).not.toBe('correct');
        expect(body.score).toBeLessThan(1);
        expect(body.missingConcepts).toContain('هدى');
      }

      const goodSpellRes = await fetch('/api/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: 'prep3-term1-arabic',
          lessonId: 'ar-p3t1-u1-l2',
          questionId: 'ar-q-u1-l2-alif-layina-1',
          answer: 'دعا هدى سجايا موسى',
        }),
      });
      const goodSpellBody = (await goodSpellRes.json()) as { status: string; score: number };
      expect(goodSpellBody.status).toBe('correct');
      expect(goodSpellBody.score).toBe(1);

      const badHarakatRes = await fetch('/api/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: 'prep3-term1-arabic',
          lessonId: 'ar-p3t1-u1-l2',
          questionId: 'ar-q-u1-l2-fael-harakat',
          answer: 'مُحْسَن مُسْتَجَاب',
        }),
      });
      const badHarakatBody = (await badHarakatRes.json()) as { status: string; score: number };
      expect(badHarakatBody.status).toBe('incorrect');
      expect(badHarakatBody.score).toBe(0);

      const goodHarakatRes = await fetch('/api/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: 'prep3-term1-arabic',
          lessonId: 'ar-p3t1-u1-l2',
          questionId: 'ar-q-u1-l2-fael-harakat',
          answer: 'مُحْسِن مُسْتَجِيب',
        }),
      });
      const goodHarakatBody = (await goodHarakatRes.json()) as { status: string; score: number };
      expect(goodHarakatBody.status).toBe('correct');
      expect(goodHarakatBody.score).toBe(1);
    } finally {
      apiBridge.restore();
      dbCtx.cleanup();
    }
  });

  it('T1.7.8: English player isolates dir="ltr" text-left inside dir="rtl" wrapper, binds English Captions <track>, and verifies offline minWordCount + online essay /api/grade', async () => {
    const enPack = getCoursePackById('prep3-term1-english')!;

    // 1. en-p3t1-u1-l2: BiDi isolation in dir="rtl" wrapper + listening audio + English Captions <track>
    const u1l2 = getLessonPack('prep3-term1-english', 'en-p3t1-u1-l2')!;
    const p1 = render(
      <div dir="rtl">
        <MindsmithLessonPlayer coursePack={enPack} lesson={u1l2} />
      </div>,
    );
    const nav1 = await screen.findByRole('navigation', { name: 'أقسام الدرس' });
    fireEvent.click(nav1.querySelectorAll('button')[1]!);
    await waitFor(() => expect(screen.getByText(`القسم 2 من ${u1l2.sections.length}`)).toBeInTheDocument());

    expect(p1.container.querySelector('audio[src="/media/english/u1/audio-u1-l2-ex2.mp3"]')).not.toBeNull();
    const trackU1Ex2 = p1.container.querySelector('track[src="/media/english/u1/audio-u1-l2-ex2.vtt"]');
    expect(trackU1Ex2).toHaveAttribute('srclang', 'en');
    expect(trackU1Ex2).toHaveAttribute('label', 'English Captions');
    expect(p1.container.querySelector('audio[src="/media/english/u1/audio-u1-l2-ex5.mp3"]')).not.toBeNull();

    const mcqHeading1 = screen.getByRole('heading', { level: 3, name: /Leila’s main message/ });
    expect(mcqHeading1).toHaveAttribute('dir', 'ltr');
    expect(mcqHeading1.className).toContain('text-left');
    const radio1 = screen.getByRole('radio', { name: /Individuality and growth are important/ });
    expect(radio1).toHaveAttribute('dir', 'ltr');
    expect(radio1.className).toContain('text-left');
    p1.unmount();

    // 2. en-p3t1-u2-l2: BiDi isolation on Unit 2 listening & Third Conditional MCQs
    const u2l2 = getLessonPack('prep3-term1-english', 'en-p3t1-u2-l2')!;
    const p2 = render(
      <div dir="rtl">
        <MindsmithLessonPlayer coursePack={enPack} lesson={u2l2} />
      </div>,
    );
    const nav2 = await screen.findByRole('navigation', { name: 'أقسام الدرس' });
    const btns2 = nav2.querySelectorAll('button');
    fireEvent.click(btns2[1]!);
    await waitFor(() => expect(screen.getByText(`القسم 2 من ${u2l2.sections.length}`)).toBeInTheDocument());
    expect(p2.container.querySelector('audio[src="/media/english/u2/audio-u2-l2-ex2.mp3"]')).not.toBeNull();
    const trackU2 = p2.container.querySelector('track[src="/media/english/u2/audio-u2-l2-ex2.vtt"]');
    expect(trackU2).toHaveAttribute('srclang', 'en');
    expect(trackU2).toHaveAttribute('label', 'English Captions');

    const mcqHeading2 = screen.getByRole('heading', { level: 3, name: /What caused the misunderstanding/ });
    expect(mcqHeading2).toHaveAttribute('dir', 'ltr');
    expect(mcqHeading2.className).toContain('text-left');
    p2.unmount();

    // 3. en-p3t1-u1-l6: explainer video + <track> English Captions + essayStructure offline minWordCount & online /api/grade
    const u1l6 = getLessonPack('prep3-term1-english', 'en-p3t1-u1-l6')!;
    const p3 = render(
      <div dir="rtl">
        <MindsmithLessonPlayer coursePack={enPack} lesson={u1l6} />
      </div>,
    );
    let dbCtx: TempDbContext | undefined;
    let apiBridge: ApiFetchBridge | undefined;

    try {
      const nav3 = await screen.findByRole('navigation', { name: 'أقسام الدرس' });
      const btns3 = nav3.querySelectorAll('button');

      fireEvent.click(btns3[3]!);
      await waitFor(() => expect(screen.getByText(`القسم 4 من ${u1l6.sections.length}`)).toBeInTheDocument());
      expect(p3.container.querySelector('img[src="/media/english/u1/infographic-u1.png"]')).not.toBeNull();
      expect(p3.container.querySelector('video[src="/media/english/u1/video-u1.mp4"]')).not.toBeNull();
      const videoTrack = p3.container.querySelector('track[src="/media/english/u1/video-u1.vtt"]');
      expect(videoTrack).toHaveAttribute('srclang', 'en');
      expect(videoTrack).toHaveAttribute('label', 'English Captions');

      fireEvent.click(btns3[2]!);
      await waitFor(() => expect(screen.getByText(`القسم 3 من ${u1l6.sections.length}`)).toBeInTheDocument());

      const essayBox = screen.getByLabelText(/C\. Writing: Write a descriptive paragraph/) as HTMLTextAreaElement;
      expect(essayBox).toHaveAttribute('dir', 'ltr');
      const essaySection = within(essayBox.closest('section')!);

      // Offline minWordCount (< 85 words) fails completion with word-count feedback
      setNavigatorOnline(false);
      fireEvent.change(essayBox, {
        target: { value: 'I stand for kindness and honesty because these values have helped me.' },
      });
      fireEvent.click(essaySection.getByRole('button', { name: /تحقق من الإجابة/ }));
      await waitFor(() => {
        expect(essaySection.getByText('تقييم محلي فوري')).toBeInTheDocument();
      });
      expect(essaySection.getByText(/من أصل 85 كلمة مطلوبة/)).toBeInTheDocument();
      expect(essaySection.queryByText('إجابة دقيقة ومكتملة')).not.toBeInTheDocument();

      // Online essay /api/grade + IndexedDB draft & Dexie activity_attempt persistence
      setNavigatorOnline(true);
      vi.stubEnv('GEMINI_API_KEY', 'test-en-key');
      dbCtx = await createTempSqliteDb();
      apiBridge = installApiFetchBridge({
        fallbackFetch: async () =>
          new Response(
            JSON.stringify({
              candidates: [
                {
                  content: {
                    parts: [
                      {
                        text: JSON.stringify({
                          status: 'correct',
                          score: 1,
                          feedback: 'Well-structured descriptive paragraph with clear evidence!',
                          matchedConcepts: ['Topic Sentence', 'Present Perfect Active and Passive'],
                          missingConcepts: [],
                        }),
                      },
                    ],
                  },
                },
              ],
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          ),
      });

      fireEvent.change(essayBox, { target: { value: EN_U1_L6_RUBRIC_ESSAY.modelAnswer } });
      fireEvent.click(essaySection.getByRole('button', { name: /تحقق من الإجابة/ }));

      await waitFor(() => {
        expect(essaySection.getByText('مصحح ذكي')).toBeInTheDocument();
      });
      expect(
        essaySection.getByText('Well-structured descriptive paragraph with clear evidence!'),
      ).toBeInTheDocument();
      expect(apiBridge.getRequestLog().some((r) => r.pathname === '/api/grade')).toBe(true);
      expect(await getReflectionResponse('en-ref-u1-l6-essay-values')).toBe(
        EN_U1_L6_RUBRIC_ESSAY.modelAnswer,
      );
      await waitFor(async () => {
        const events = await db.learningEvents.where('type').equals('activity_attempt').toArray();
        expect(
          events.some((e) => {
            const payload = JSON.parse(e.payloadJson) as { blockId?: string; isCorrect?: boolean };
            return (
              e.courseId === 'prep3-term1-english' &&
              payload.blockId === 'en-t-u1-l6-s3-essay' &&
              payload.isCorrect === true
            );
          }),
        ).toBe(true);
      });
    } finally {
      vi.unstubAllEnvs();
      apiBridge?.restore();
      dbCtx?.cleanup();
      p3.unmount();
    }
  });
});
