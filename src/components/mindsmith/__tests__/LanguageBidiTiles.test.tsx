import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FormulaText, InlineFormulaText } from '@/components/math/FormulaText';
import { resolveTextDir } from '@/lib/bidi';
import { db } from '@/lib/storage/db';
import { getReflectionResponse, saveReflectionResponse } from '@/lib/storage/progress';
import type { CoursePack, ExamQuestion, FlashcardItem } from '@/types/curriculum';
import { ExamClient } from '@/app/_components/ExamClient';
import { ReviewClient } from '@/app/_components/ReviewClient';
import {
  AccordionTileView,
  FlashcardsTileView,
  MediaPlayerTileView,
  RichTextTileView,
} from '../ContentTiles';
import { SpotBugTileView } from '../CodingTiles';
import { OrderFlowBuilderTileView } from '../FlowAndSimTiles';
import { HeroBannerTileView } from '../HeroBannerTileView';
import {
  McqQuestionTileView,
  ShortAnswerTileView,
  SortingBucketsTileView,
} from '../InteractiveTiles';
import { WorkedExampleTileView } from '../WorkedExampleTileView';

vi.mock('next/navigation', () => ({
  usePathname: () => '/exam',
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
}));

describe('Language BiDi, Poetry Verse & Multi-Language Media Captions', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    await db.delete();
    await db.open();
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    vi.restoreAllMocks();
    Object.defineProperty(window.navigator, 'onLine', {
      configurable: true,
      get: () => true,
    });
  });

  it('resolveTextDir handles explicit ltr/rtl and auto script counting deterministically', () => {
    expect(resolveTextDir('ltr', 'مرحبًا يا متعلم')).toBe('ltr');
    expect(resolveTextDir('rtl', 'Who am I? Honestly!')).toBe('rtl');
    expect(resolveTextDir('auto', 'Who am I? Honestly!')).toBe('ltr');
    expect(resolveTextDir('auto', 'مرحبًا يا متعلم')).toBe('rtl');
    // Short English word inside Arabic hint stays RTL; short Arabic hint beside longer English stays LTR
    expect(resolveTextDir('auto', 'معنى كلمة go في الجملة')).toBe('rtl');
    expect(resolveTextDir('auto', 'honest (صادق)')).toBe('ltr');
    // LaTeX commands must not tip Arabic text to LTR
    expect(
      resolveTextDir('auto', 'تفاعل $2\\text{HgO} \\xrightarrow{\\Delta} 2\\text{Hg} + \\text{O}_2$'),
    ).toBe('rtl');
    // Empty/neutral fallback is RTL
    expect(resolveTextDir('auto', '')).toBe('rtl');
    expect(resolveTextDir('auto', '12345 !!!')).toBe('rtl');
  });

  it('FormulaText and InlineFormulaText honor dir="ltr" and per-paragraph dir="auto" with unicodeBidi isolate', () => {
    const { container } = render(
      <div dir="rtl">
        <InlineFormulaText text="Hello world" dir="ltr" className="en-inline" />
        <FormulaText
          dir="auto"
          text={'Who am I? Honestly!\n\nمرحبًا يا متعلم في درس اليوم.'}
        />
      </div>,
    );

    const inlineEl = container.querySelector('.en-inline') as HTMLElement;
    expect(inlineEl).toHaveAttribute('dir', 'ltr');
    expect(inlineEl.style.unicodeBidi).toBe('isolate');

    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs[0]).toHaveAttribute('dir', 'ltr');
    expect(paragraphs[0]).toHaveClass('text-left');
    expect(paragraphs[0].style.unicodeBidi).toBe('isolate');
    expect(paragraphs[1]).toHaveAttribute('dir', 'rtl');
    expect(paragraphs[1]).toHaveClass('text-right');
    expect(paragraphs[1].style.unicodeBidi).toBe('isolate');
  });

  it('RichTextTileView renders dir="ltr" with text-left and variant="poetry" with right/left hemistich spans', () => {
    const { unmount, container: ltrContainer } = render(
      <RichTextTileView
        data={{
          heading: 'Personal Identity',
          body: 'I am proud of who I am and my heritage.',
          variant: 'callout',
          dir: 'ltr',
        }}
      />,
    );

    const article = ltrContainer.querySelector('article')!;
    expect(article).toHaveAttribute('dir', 'ltr');
    expect(article).toHaveClass('text-left');
    const prose = article.querySelector('[data-testid="richtext-prose"]')!;
    expect(prose).toHaveAttribute('dir', 'ltr');
    expect(prose).toHaveClass('text-left');
    unmount();

    const { container: poetryContainer } = render(
      <RichTextTileView
        data={{
          heading: 'من نص خلال كريمة',
          variant: 'poetry',
          body: 'إني لتطربني الخلال كريمة ∴ طرب الغريب بأوبة وتلاقي\nوتهزني ذكرى المروءة والندى ∴ بين الشمائل هزة المشتاق\n— حافظ إبراهيم',
        }}
      />,
    );

    const verses = poetryContainer.querySelectorAll('[data-poetry-verse="true"]');
    expect(verses).toHaveLength(2);

    const firstSadr = verses[0].querySelector('[data-hemistich="sadr"]');
    const firstAjz = verses[0].querySelector('[data-hemistich="ajz"]');
    expect(firstSadr).toHaveTextContent('إني لتطربني الخلال كريمة');
    expect(firstAjz).toHaveTextContent('طرب الغريب بأوبة وتلاقي');
    expect(poetryContainer.textContent).toContain('— حافظ إبراهيم');
  });

  it('McqQuestionTileView with dir="ltr" renders question and options LTR/text-left while keeping Arabic chrome RTL', () => {
    const { container } = render(
      <McqQuestionTileView
        tileId="en-mcq-1"
        data={{
          dir: 'ltr',
          question: 'Choose the synonym of "honest":',
          randomizeOptions: false,
          options: [
            { id: 'a', text: 'truthful', isCorrect: true, feedback: 'Correct! Honest means truthful.' },
            { id: 'b', text: 'lazy', isCorrect: false, feedback: 'Not quite — try again.' },
          ],
          explanation: 'كلمة honest تعني صادق، ومرادفها الإنجليزي truthful.',
        }}
      />,
    );

    const section = container.querySelector('section')!;
    expect(section).toHaveAttribute('dir', 'rtl');

    const questionHeading = screen.getByRole('heading', { name: /Choose the synonym/ });
    expect(questionHeading).toHaveAttribute('dir', 'ltr');
    expect(questionHeading).toHaveClass('text-left');

    const optionA = screen.getByRole('radio', { name: 'truthful' });
    const optionB = screen.getByRole('radio', { name: 'lazy' });
    expect(optionA).toHaveAttribute('dir', 'ltr');
    expect(optionA).toHaveClass('text-left');
    expect(optionB).toHaveAttribute('dir', 'ltr');
    expect(optionB).toHaveClass('text-left');

    fireEvent.click(optionA);
    const submitBtn = screen.getByRole('button', { name: 'تأكد من إجابتك' });
    expect(submitBtn.closest('[dir]')).toHaveAttribute('dir', 'rtl');
    fireEvent.click(submitBtn);

    const feedbackBox = screen.getByRole('status');
    expect(feedbackBox).toHaveAttribute('dir', 'rtl');
    expect(feedbackBox).toHaveTextContent('التفسير العلمي:');
  });

  it('ShortAnswerTileView with dir="ltr" sets textarea and prompt LTR while keeping Arabic submit button RTL', () => {
    const { container } = render(
      <ShortAnswerTileView
        tileId="en-sa-1"
        courseId="prep3-term1-english"
        lessonId="en-p3t1-u1-l1"
        data={{
          dir: 'ltr',
          prompt: 'Write one sentence describing your strengths:',
          placeholder: 'Type your answer here...',
          modelAnswer: 'I am confident and honest.',
        }}
      />,
    );

    const section = container.querySelector('section')!;
    expect(section).toHaveAttribute('dir', 'rtl');
    const promptEl = screen.getByRole('heading', { name: /Write one sentence/ });
    expect(promptEl).toHaveAttribute('dir', 'ltr');
    expect(promptEl).toHaveClass('text-left');

    const textarea = screen.getByLabelText(/Write one sentence/);
    expect(textarea).toHaveAttribute('dir', 'ltr');
    expect(textarea).toHaveClass('text-left');
  });

  it('MediaPlayerTileView sets srcLang and label from captionLang/captionLabel and preserves ar default', () => {
    const { container, unmount } = render(
      <MediaPlayerTileView
        data={{
          kind: 'video',
          title: 'Unit 1 Listening',
          src: 'english/u1/l1.mp4',
          vttSrc: 'english/u1/l1.vtt',
          transcript: 'Hello everyone, welcome to Unit 1.',
          durationSec: 45,
          captionLang: 'en',
          captionLabel: 'English Captions',
          dir: 'ltr',
        }}
      />,
    );

    const enTrack = container.querySelector('track')!;
    expect(enTrack).toHaveAttribute('srcLang', 'en');
    expect(enTrack).toHaveAttribute('label', 'English Captions');

    // Opening TranscriptModal preserves LTR BiDi direction for title and transcript body
    fireEvent.click(screen.getByRole('button', { name: /النص المكتوب/ }));
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('dir', 'rtl');
    const modalTitle = within(dialog).getByText('Unit 1 Listening');
    expect(modalTitle).toHaveAttribute('dir', 'ltr');
    expect(modalTitle.style.unicodeBidi).toBe('isolate');
    const transcriptPara = within(dialog).getByText('Hello everyone, welcome to Unit 1.');
    const transcriptBody = transcriptPara.closest('[dir]')!;
    expect(transcriptBody).toHaveAttribute('dir', 'ltr');
    expect(transcriptBody).toHaveClass('text-left');
    fireEvent.keyDown(window, { key: 'Escape' });
    unmount();

    const { container: defaultContainer } = render(
      <MediaPlayerTileView
        data={{
          kind: 'video',
          title: 'ملخص عربي',
          src: 'science/u1/l1.mp4',
          vttSrc: 'science/u1/l1.vtt',
          transcript: 'ملخص الدرس.',
          durationSec: 30,
        }}
      />,
    );

    const arTrack = defaultContainer.querySelector('track')!;
    expect(arTrack).toHaveAttribute('srcLang', 'ar');
    expect(arTrack).toHaveAttribute('label', 'الترجمة العربية');
  });

  it('HeroBanner, WorkedExample, OrderFlowBuilder, and SpotBug respect dir="ltr" and default to RTL', () => {
    const { unmount: unmountHero } = render(
      <HeroBannerTileView
        data={{
          dir: 'ltr',
          title: 'Unit 1: Personal Identity',
          subtitle: 'Who am I?',
          durationMin: 10,
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Unit 1: Personal Identity' })).toHaveAttribute('dir', 'ltr');
    unmountHero();

    const { unmount: unmountWe } = render(
      <WorkedExampleTileView
        data={{
          dir: 'ltr',
          title: 'Sentence Structure',
          problem: 'Change into passive voice.',
          steps: [
            { id: 's1', label: 'Find the object', justification: 'Move the object to subject position.' },
          ],
          finalAnswer: 'The book was read by Ali.',
        }}
      />,
    );
    expect(screen.getByText('Change into passive voice.').closest('[dir]')).toHaveAttribute('dir', 'ltr');
    unmountWe();

    const { unmount: unmountOrder } = render(
      <OrderFlowBuilderTileView
        tileId="en-order-1"
        data={{
          dir: 'ltr',
          mode: 'steps',
          prompt: 'Order the paragraph sentences:',
          items: [
            { id: 'i1', label: 'First, introduce yourself.' },
            { id: 'i2', label: 'Next, share a strength.' },
          ],
          correctOrder: ['i1', 'i2'],
          feedback: { correct: 'أحسنت!', incorrect: 'حاول مرة أخرى.' },
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Order the paragraph sentences:' })).toHaveAttribute('dir', 'ltr');
    unmountOrder();

    const { container: spotContainer } = render(
      <SpotBugTileView
        tileId="en-spot-1"
        data={{
          dir: 'ltr',
          mode: 'steps',
          prompt: 'Spot the grammar mistake:',
          items: [
            { id: 'a', text: 'She goes to school.' },
            { id: 'b', text: 'He go to school every day.' },
          ],
          bugItemId: 'b',
          fixedLine: 'He goes to school every day.',
          fixExplanation: 'Use goes with third-person singular he.',
        }}
      />,
    );
    const spotPrompt = screen.getByText('Spot the grammar mistake:').closest('p')!;
    expect(spotPrompt).toHaveAttribute('dir', 'ltr');
    expect(spotPrompt).toHaveClass('text-left');
    expect(screen.getByRole('button', { name: /She goes to school\./ })).toHaveAttribute('dir', 'ltr');
    expect(spotContainer.querySelector('section')).toHaveAttribute('dir', 'rtl');
  });

  it('omitting dir preserves RTL defaults across text and interactive tiles', () => {
    const { container: richContainer } = render(
      <RichTextTileView data={{ body: 'Even with English words like Hello, default stays RTL.' }} />,
    );
    expect(richContainer.querySelector('article')).toHaveAttribute('dir', 'rtl');
    expect(richContainer.querySelector('[data-testid="richtext-prose"]')).toHaveAttribute('dir', 'rtl');

    render(
      <McqQuestionTileView
        tileId="rtl-default-mcq"
        data={{
          question: 'What is H₂O?',
          randomizeOptions: false,
          options: [{ id: 'a', text: 'Water', isCorrect: true, feedback: 'نعم' }],
          explanation: 'ماء نقي.',
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'What is H₂O?' })).toHaveAttribute('dir', 'rtl');
    expect(screen.getByRole('radio', { name: 'Water' })).toHaveAttribute('dir', 'rtl');
  });

  it('ExamClient respects q.dir="ltr" on MCQ question and options while keeping Arabic chrome RTL', () => {
    const coursePack: CoursePack = {
      id: 'pack-en',
      courseId: 'prep3-term1-english',
      title: 'English Prep 3',
      grade: 'الصف الثالث الإعدادي',
      term: 'الترم الأول',
      units: [
        {
          id: 'en-u1',
          number: 1,
          title: 'Personal Identity',
          description: 'Unit 1',
          lessons: [
            {
              id: 'en-u1-l1',
              courseId: 'prep3-term1-english',
              unitId: 'en-u1',
              order: 1,
              title: 'Who am I?',
              durationMin: 10,
              contentVersion: 1,
              coverImage: '',
              summary: 'Summary',
              objectives: [],
              sections: [],
              flashcards: [],
            },
          ],
          examBank: [],
        },
      ],
    };

    const examBank: ExamQuestion[] = [
      {
        id: 'en-exam-q1',
        kind: 'mcq',
        dir: 'ltr',
        lessonId: 'en-u1-l1',
        sectionId: 's1',
        question: 'Choose the correct word:',
        options: [
          { id: 'a', text: 'confident', isCorrect: true, feedback: 'Great!' },
          { id: 'b', text: 'afraid', isCorrect: false, feedback: 'Try again.' },
        ],
        explanation: 'المقصود هنا واثق بالنفس.',
      },
    ];

    render(<ExamClient coursePack={coursePack} examBank={examBank} />);

    const qHeading = screen.getByRole('heading', { name: 'Choose the correct word:' });
    expect(qHeading).toHaveAttribute('dir', 'ltr');
    expect(qHeading).toHaveClass('text-left');

    const optBtn = screen.getByRole('button', { name: 'confident' });
    expect(optBtn).toHaveAttribute('dir', 'ltr');
    expect(optBtn).toHaveClass('text-left');
  });

  it('FlashcardsTileView and ReviewClient keep Arabic example label RTL while isolating LTR example text', () => {
    const { unmount } = render(
      <FlashcardsTileView
        data={{
          dir: 'ltr',
          heading: 'Vocabulary Cards',
          cards: [
            {
              id: 'c1',
              front: 'heritage',
              back: 'Traditions and culture passed down through generations.',
              example: 'I am proud of my heritage.',
            },
          ],
        }}
      />,
    );

    const tileExampleText = screen.getByText('I am proud of my heritage.');
    expect(tileExampleText).toHaveAttribute('dir', 'ltr');
    expect(tileExampleText.style.unicodeBidi).toBe('isolate');
    const tileExampleBox = tileExampleText.parentElement!;
    expect(tileExampleBox).toHaveAttribute('dir', 'rtl');
    expect(tileExampleBox).toHaveClass('text-right');
    expect(tileExampleBox.querySelector('span')?.textContent).toBe('مثال: ');
    expect(tileExampleBox.querySelector('span')).not.toHaveAttribute('dir');
    unmount();

    const coursePack: CoursePack = {
      id: 'pack-en-fc',
      courseId: 'prep3-term1-english',
      title: 'English Prep 3',
      grade: 'الصف الثالث الإعدادي',
      term: 'الترم الأول',
      units: [
        {
          id: 'en-u1',
          number: 1,
          title: 'Personal Identity',
          description: 'Unit 1',
          lessons: [
            {
              id: 'en-u1-l1',
              courseId: 'prep3-term1-english',
              unitId: 'en-u1',
              order: 1,
              title: 'Who am I?',
              durationMin: 10,
              contentVersion: 1,
              coverImage: '',
              summary: 'Summary',
              objectives: [],
              sections: [],
              flashcards: [],
            },
          ],
          examBank: [],
        },
      ],
    };

    const flashcards: FlashcardItem[] = [
      {
        id: 'en-fc-1',
        courseId: 'prep3-term1-english',
        unitId: 'en-u1',
        lessonId: 'en-u1-l1',
        termAr: 'confident',
        termEn: 'adjective',
        definition: 'Feeling sure about your own abilities.',
        example: 'She felt confident before the presentation.',
      },
    ];

    render(<ReviewClient coursePack={coursePack} flashcards={flashcards} />);

    const reviewExampleText = screen.getByText('She felt confident before the presentation.');
    expect(reviewExampleText).toHaveAttribute('dir', 'ltr');
    expect(reviewExampleText.style.unicodeBidi).toBe('isolate');
    const reviewExampleBox = reviewExampleText.parentElement!;
    expect(reviewExampleBox).toHaveAttribute('dir', 'rtl');
    expect(reviewExampleBox).toHaveClass('text-right');
    expect(reviewExampleBox.querySelector('span')?.textContent).toBe('مثال / معادلة: ');
    expect(reviewExampleBox.querySelector('span')).not.toHaveAttribute('dir');
  });

  it('SortingBucketsTileView applies dir="ltr" to per-item bucket selector buttons', () => {
    render(
      <SortingBucketsTileView
        tileId="en-sort-1"
        data={{
          dir: 'ltr',
          prompt: 'Sort the adjectives:',
          buckets: [
            { id: 'pos', label: 'Positive' },
            { id: 'neg', label: 'Negative' },
          ],
          items: [
            { id: 'i1', text: 'honest', bucketId: 'pos' },
            { id: 'i2', text: 'lazy', bucketId: 'neg' },
          ],
          feedback: { correct: 'ممتاز!', incorrect: 'حاول مرة أخرى.' },
        }}
      />,
    );

    const posButtons = screen.getAllByRole('button', { name: 'Positive' });
    const negButtons = screen.getAllByRole('button', { name: 'Negative' });
    expect(posButtons).toHaveLength(2);
    expect(negButtons).toHaveLength(2);
    for (const btn of [...posButtons, ...negButtons]) {
      expect(btn).toHaveAttribute('dir', 'ltr');
    }
  });

  it('ShortAnswerTileView loads and persists drafts via IndexedDB for graded essays and forwards localExactMode and minWordCount', async () => {
    const reflectionKey = 'en-p3t1-u1-l3-essay-draft';
    await saveReflectionResponse(
      reflectionKey,
      'My identity includes honesty and',
    );

    Object.defineProperty(window.navigator, 'onLine', {
      configurable: true,
      get: () => false,
    });

    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    render(
      <ShortAnswerTileView
        tileId="en-essay-1"
        courseId="prep3-term1-english"
        lessonId="en-p3t1-u1-l3"
        data={{
          dir: 'ltr',
          prompt: 'Write a short paragraph about your personal identity:',
          questionId: 'en-q-u1-l3-identity-essay',
          reflectionKey,
          ungraded: false,
          localExactMode: 'essayStructure',
          minWordCount: 5,
          localKeywords: ['honesty', 'respect'],
          modelAnswer: 'My identity is built on honesty, respect, and hard work.',
        }}
      />,
    );

    const textarea = screen.getByLabelText(
      /Write a short paragraph about your personal identity/,
    ) as HTMLTextAreaElement;

    // Restores saved draft even though ungraded is false
    await waitFor(() => {
      expect(textarea.value).toBe('My identity includes honesty and');
    });

    // Save Draft button persists edited text
    fireEvent.change(textarea, {
      target: { value: 'honesty only' },
    });
    const saveDraftBtn = screen.getByRole('button', { name: /حفظ المسودة/ });
    fireEvent.click(saveDraftBtn);

    await waitFor(async () => {
      expect(await getReflectionResponse(reflectionKey)).toBe('honesty only');
    });

    // Submit with fewer than minWordCount (5) words: forwards localExactMode & minWordCount to local evaluator and persists
    fireEvent.change(textarea, {
      target: { value: 'My identity values honesty' },
    });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

    await waitFor(() => {
      expect(screen.getByText('إجابة جزئية موفقة')).toBeInTheDocument();
    });
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.getByText(/4 من أصل 5 كلمة/)).toBeInTheDocument();
    await waitFor(async () => {
      expect(await getReflectionResponse(reflectionKey)).toBe(
        'My identity values honesty',
      );
    });
  });

  it('ShortAnswerTileView evaluates arabicSpelling and arabicHarakat strictly locally without calling /api/grade even when online', async () => {
    Object.defineProperty(window.navigator, 'onLine', {
      configurable: true,
      get: () => true,
    });
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const { unmount } = render(
      <ShortAnswerTileView
        tileId="ar-spell-1"
        courseId="prep3-term1-arabic"
        lessonId="ar-p3t1-u1-l1"
        data={{
          prompt: 'اكتب كلمة (هدى) بالألف اللينة الصحيحة:',
          questionId: 'ar-q-spelling-huda',
          localExactMode: 'arabicSpelling',
          localRequiredKeywords: ['هدى'],
          modelAnswer: 'هدى',
        }}
      />,
    );

    const spellInput = screen.getByLabelText(/اكتب كلمة \(هدى\)/);
    fireEvent.change(spellInput, { target: { value: 'هدا' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

    await waitFor(() => {
      expect(screen.getByText('تحتاج إلى مراجعة بعض العناصر')).toBeInTheDocument();
    });
    expect(fetchSpy).not.toHaveBeenCalled();
    // Deterministic online local evaluation must not display an offline WifiOff banner
    expect(screen.queryByText(/بدون إنترنت/)).not.toBeInTheDocument();

    fireEvent.change(spellInput, { target: { value: 'هدى' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

    await waitFor(() => {
      expect(screen.getByText('إجابة دقيقة ومكتملة')).toBeInTheDocument();
    });
    expect(fetchSpy).not.toHaveBeenCalled();
    unmount();

    render(
      <ShortAnswerTileView
        tileId="ar-harakat-1"
        courseId="prep3-term1-arabic"
        lessonId="ar-p3t1-u2-l1"
        data={{
          prompt: 'اضبط اسم الفاعل (محسن) بالشكل الصحيح:',
          questionId: 'ar-q-harakat-muhsin',
          localExactMode: 'arabicHarakat',
          localRequiredKeywords: ['مُحْسِن'],
          modelAnswer: 'مُحْسِن',
        }}
      />,
    );

    const harakatInput = screen.getByLabelText(/اضبط اسم الفاعل/);
    fireEvent.change(harakatInput, { target: { value: 'مُحْسَن' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

    await waitFor(() => {
      expect(screen.getByText('تحتاج إلى مراجعة بعض العناصر')).toBeInTheDocument();
    });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('ShortAnswerTileView with dir="ltr" applies LTR to quickChips, default placeholder, and BiDi-safe feedback', async () => {
    render(
      <ShortAnswerTileView
        tileId="en-sa-bidi-chips"
        courseId="prep3-term1-english"
        lessonId="en-p3t1-u1-l2"
        data={{
          dir: 'ltr',
          prompt: 'Complete the sentence using present perfect:',
          quickChips: ['has lived', 'since', 'for'],
          localExactMode: 'english',
          localRequiredKeywords: ['has lived', 'since'],
          modelAnswer: 'She has lived here since 2020.',
        }}
      />,
    );

    const chipHasLived = screen.getByRole('button', { name: 'has lived' });
    const chipSince = screen.getByRole('button', { name: 'since' });
    expect(chipHasLived).toHaveAttribute('dir', 'ltr');
    expect(chipSince).toHaveAttribute('dir', 'ltr');
    expect(chipHasLived.parentElement).toHaveAttribute('dir', 'ltr');

    const textarea = screen.getByLabelText(/Complete the sentence/);
    expect(textarea).toHaveAttribute('dir', 'ltr');
    expect(textarea).toHaveClass('text-left');
    expect(textarea).toHaveAttribute('placeholder', 'Write your answer here...');

    fireEvent.change(textarea, { target: { value: 'She has lived here' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

    await waitFor(() => {
      expect(screen.getByText('إجابة جزئية موفقة')).toBeInTheDocument();
    });
    const feedbackStatus = screen.getByRole('status');
    expect(feedbackStatus).toHaveAttribute('dir', 'rtl');
    const feedbackPara = within(feedbackStatus).getByText(/محاولة جيدة يا متعلم/).closest('p')!;
    expect(feedbackPara).toHaveAttribute('dir', 'rtl');
    expect(feedbackPara).toHaveClass('text-right');
    const matchedChipText = within(feedbackStatus).getByText('has lived');
    expect(matchedChipText).toHaveAttribute('dir', 'ltr');
    expect(matchedChipText.style.unicodeBidi).toBe('isolate');
    const missingChipText = within(feedbackStatus).getByText('since');
    expect(missingChipText).toHaveAttribute('dir', 'ltr');
    expect(missingChipText.style.unicodeBidi).toBe('isolate');
  });

  it('ShortAnswerTileView grades both strict local and online /api/grade when saveReflectionResponse rejects without unhandled rejections', async () => {
    const unhandledRejections: unknown[] = [];
    const onUnhandled = (reason: unknown) => {
      unhandledRejections.push(reason);
    };
    process.on('unhandledRejection', onUnhandled);

    try {
      vi.spyOn(db.preferences, 'put').mockRejectedValue(
        new Error('QuotaExceededError'),
      );

      // 1. Strict local mode with invalid reflectionKey (throws before IndexedDB) and failing put
      const onStrictAttempt = vi.fn();
      const { unmount } = render(
        <ShortAnswerTileView
          tileId="ar-spell-reject"
          courseId="prep3-term1-arabic"
          lessonId="ar-p3t1-u1-l1"
          onAttempt={onStrictAttempt}
          data={{
            prompt: 'اكتب كلمة (هدى):',
            questionId: 'ar-q-spelling-huda',
            reflectionKey: 'invalid key with spaces',
            localExactMode: 'arabicSpelling',
            localRequiredKeywords: ['هدى'],
            modelAnswer: 'هدى',
          }}
        />,
      );

      const strictInput = screen.getByLabelText(/اكتب كلمة \(هدى\)/);
      fireEvent.change(strictInput, { target: { value: 'هدى' } });
      fireEvent.blur(strictInput);
      fireEvent.click(screen.getByRole('button', { name: /حفظ المسودة/ }));
      fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

      await waitFor(() => {
        expect(screen.getByText('إجابة دقيقة ومكتملة')).toBeInTheDocument();
      });
      expect(onStrictAttempt).toHaveBeenCalledWith(
        'ar-spell-reject',
        'shortAnswer',
        true,
        1,
        undefined,
      );
      unmount();

      // 2. Online /api/grade with valid reflectionKey when db.preferences.put rejects
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: true,
            status: 'correct',
            score: 1,
            feedback: 'ممتاز يا متعلم!',
            matchedConcepts: ['honesty'],
            missingConcepts: [],
            provider: 'gemini',
            modelAnswer: 'Honesty matters.',
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        ),
      );
      const onOnlineAttempt = vi.fn();

      render(
        <ShortAnswerTileView
          tileId="en-online-reject"
          courseId="prep3-term1-english"
          lessonId="en-p3t1-u1-l3"
          onAttempt={onOnlineAttempt}
          data={{
            dir: 'ltr',
            prompt: 'Explain why honesty matters:',
            questionId: 'en-q-u1-l3-honesty',
            reflectionKey: 'en-p3t1-u1-l3-honesty-draft',
            localExactMode: 'essayStructure',
          }}
        />,
      );

      const onlineInput = screen.getByLabelText(/Explain why honesty matters/);
      fireEvent.change(onlineInput, {
        target: { value: 'Honesty builds trust among learners.' },
      });
      fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

      await waitFor(() => {
        expect(screen.getByText('إجابة دقيقة ومكتملة')).toBeInTheDocument();
      });
      expect(fetchSpy).toHaveBeenCalledTimes(1);
      expect(onOnlineAttempt).toHaveBeenCalledWith(
        'en-online-reject',
        'shortAnswer',
        true,
        1,
        undefined,
      );

      // Flush microtasks to verify no unhandled rejection occurred
      await new Promise((resolve) => setTimeout(resolve, 20));
      expect(unhandledRejections).toEqual([]);
      expect(screen.queryByText('تم حفظ المسودة محليًا.')).not.toBeInTheDocument();
    } finally {
      process.off('unhandledRejection', onUnhandled);
    }
  });

  it('ShortAnswerTileView does not mark draft saved when a stale onBlur save resolves after quickChip insertion or edit', async () => {
    let resolvePut!: (key: string) => void;
    const deferredPut = new Promise<string>((resolve) => {
      resolvePut = resolve;
    });
    vi.spyOn(db.preferences, 'put').mockImplementationOnce(() => deferredPut as never);

    render(
      <ShortAnswerTileView
        tileId="en-chip-race"
        courseId="prep3-term1-english"
        lessonId="en-p3t1-u1-l2"
        data={{
          dir: 'ltr',
          prompt: 'Complete with a quick chip:',
          quickChips: ['since'],
          reflectionKey: 'en-p3t1-u1-l2-race-draft',
          questionId: 'en-q-u1-l2-race',
        }}
      />,
    );

    const textarea = screen.getByLabelText(/Complete with a quick chip/) as HTMLTextAreaElement;
    fireEvent.change(textarea, { target: { value: 'She has lived here ' } });
    // Clicking a quickChip fires blur before click in the browser
    fireEvent.blur(textarea);
    fireEvent.click(screen.getByRole('button', { name: 'since' }));

    expect(textarea.value).toContain('since');
    expect(screen.queryByText('تم حفظ المسودة محليًا.')).not.toBeInTheDocument();

    // Now the stale onBlur write finishes after the chip insertion
    resolvePut('done');
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(screen.queryByText('تم حفظ المسودة محليًا.')).not.toBeInTheDocument();
  });

  it('ShortAnswerTileView evaluates strict arabicSpelling synchronously before async reflectionKey persistence settles', async () => {
    let resolvePut!: (key: string) => void;
    const deferredPut = new Promise<string>((resolve) => {
      resolvePut = resolve;
    });
    vi.spyOn(db.preferences, 'put').mockImplementationOnce(() => deferredPut as never);

    const onAttempt = vi.fn();
    render(
      <ShortAnswerTileView
        tileId="ar-sync-strict"
        courseId="prep3-term1-arabic"
        lessonId="ar-p3t1-u1-l1"
        onAttempt={onAttempt}
        data={{
          prompt: 'اكتب كلمة (هدى) بدقة:',
          questionId: 'ar-q-spelling-huda',
          reflectionKey: 'ar-p3t1-u1-l1-huda-draft',
          localExactMode: 'arabicSpelling',
          localRequiredKeywords: ['هدى'],
          modelAnswer: 'هدى',
        }}
      />,
    );

    const input = screen.getByLabelText(/اكتب كلمة \(هدى\) بدقة/);
    fireEvent.change(input, { target: { value: 'هدى' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

    // Grade result and onAttempt must be immediate even while db.preferences.put is still pending
    expect(screen.getByText('إجابة دقيقة ومكتملة')).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith(
      'ar-sync-strict',
      'shortAnswer',
      true,
      1,
      undefined,
    );
    expect(screen.queryByText('تم حفظ المسودة محليًا.')).not.toBeInTheDocument();

    resolvePut('done');
    await waitFor(() => {
      expect(screen.getByText('تم حفظ المسودة محليًا.')).toBeInTheDocument();
    });
  });

  it('WorkedExampleTileView renders formulaMode="prose" without KaTeX display math and isolates mixed fields when dir="auto"', () => {
    const { container } = render(
      <WorkedExampleTileView
        data={{
          dir: 'auto',
          formulaMode: 'prose',
          title: 'مثال محلول: تحليل أجزاء الفقرة الوصفية',
          problem: 'Analyze the model paragraph "What I Stand For" and its people’s lives example.',
          given: [
            'Target length: ~110 words',
            'تُكتب الفقرة في أربعة أجزاء مترابطة',
          ],
          steps: [
            {
              id: 'p1',
              label: 'الخطوة ١: جملة الموضوع والبرهان',
              formula: 'Many experiences have taught me that being brave and kind makes a difference in people’s lives.',
              justification: 'تقدّم هذه الجملة دليلًا عمليًا على القيم التي يؤمن بها المتعلم.',
            },
          ],
          finalAnswer: 'Topic Sentence -> Explanation -> Evidence/Example -> Ending Sentence',
        }}
      />,
    );

    // Zero KaTeX display-math wrappers for prose formula
    const formulaBox = container.querySelector('[data-testid="worked-example-formula"]') as HTMLElement;
    expect(formulaBox).not.toBeNull();
    expect(formulaBox.querySelector('.katex-display')).toBeNull();
    expect(formulaBox.querySelector('.katex')).toBeNull();
    expect(formulaBox).toHaveAttribute('dir', 'ltr');
    expect(formulaBox).toHaveClass('text-left');
    expect(formulaBox.textContent).toContain('people’s lives');

    // Mixed per-field BiDi resolution
    expect(screen.getByRole('heading', { name: /مثال محلول: تحليل أجزاء الفقرة الوصفية/ })).toHaveAttribute('dir', 'rtl');
    expect(screen.getByText(/Analyze the model paragraph/).closest('[dir]')).toHaveAttribute('dir', 'ltr');
    expect(screen.getByText('Target length: ~110 words').closest('li')).toHaveAttribute('dir', 'ltr');
    expect(screen.getByText('تُكتب الفقرة في أربعة أجزاء مترابطة').closest('li')).toHaveAttribute('dir', 'rtl');
    expect(screen.getByText('الخطوة ١: جملة الموضوع والبرهان').closest('p')).toHaveAttribute('dir', 'rtl');

    const justificationEl = screen.getByText(/تقدّم هذه الجملة دليلًا عمليًا/).closest('p')!;
    expect(justificationEl).toHaveAttribute('dir', 'rtl');
    expect(justificationEl).toHaveClass('border-r-2', 'text-right');

    expect(screen.getByText(/Topic Sentence -> Explanation/).closest('[dir]')).toHaveAttribute('dir', 'ltr');
  });

  it('AccordionTileView and FlashcardsTileView resolve heading, title, body, front, back, and example directions independently with dir="auto"', () => {
    const { container: accContainer, unmount } = render(
      <AccordionTileView
        data={{
          dir: 'auto',
          openMode: 'multiple',
          heading: 'نصوص الاستماع الرسمية للوحدة الأولى',
          items: [
            {
              id: 'en-item',
              title: 'Ex 2 — Interview with Leila from Alexandria',
              body: 'Identity is your personality, values, and dreams.',
            },
            {
              id: 'ar-item',
              title: 'ملخص عربي سريع للنص',
              body: 'تتحدث ليلى عن الفردانية والنمو الشخصي ودعم معلميها.',
            },
          ],
        }}
      />,
    );

    expect(accContainer.querySelector('section')).toHaveAttribute('dir', 'rtl');
    expect(screen.getByRole('heading', { name: 'نصوص الاستماع الرسمية للوحدة الأولى' })).toHaveAttribute('dir', 'rtl');
    expect(screen.getByRole('button', { name: /Ex 2 — Interview with Leila/ })).toHaveAttribute('dir', 'ltr');
    expect(screen.getByText('Identity is your personality, values, and dreams.').closest('[dir]')).toHaveAttribute('dir', 'ltr');

    // Open Arabic item and verify RTL title + body
    const arBtn = screen.getByRole('button', { name: 'ملخص عربي سريع للنص' });
    expect(arBtn).toHaveAttribute('dir', 'rtl');
    fireEvent.click(arBtn);
    expect(screen.getByText('تتحدث ليلى عن الفردانية والنمو الشخصي ودعم معلميها.').closest('[dir]')).toHaveAttribute('dir', 'rtl');
    unmount();

    render(
      <FlashcardsTileView
        data={{
          dir: 'auto',
          heading: 'بطاقات المفردات المزدوجة',
          cards: [
            {
              id: 'fc-auto-1',
              front: 'identity',
              back: 'الهوية الشخصية — من يكون الإنسان بقيمه وخلفيته',
              example: 'My identity is shaped by my values.',
            },
          ],
        }}
      />,
    );

    expect(screen.getByText('identity').closest('p')).toHaveAttribute('dir', 'ltr');
    expect(screen.getByText(/الهوية الشخصية/).closest('[dir]')).toHaveAttribute('dir', 'rtl');
    expect(screen.getByText(/الهوية الشخصية/).closest('[dir]')).toHaveClass('text-right');
    expect(screen.getByText('My identity is shaped by my values.')).toHaveAttribute('dir', 'ltr');
  });

  it('WorkedExampleTileView honors explicit formulaMode="math" on multi-letter word formulas instead of overriding with prose', () => {
    const { container } = render(
      <WorkedExampleTileView
        data={{
          dir: 'auto',
          formulaMode: 'math',
          title: 'مثال: قانون السرعة المتوسطة',
          problem: 'Calculate average speed using the word formula.',
          steps: [
            {
              id: 'm1',
              label: 'الخطوة ١: تطبيق القانون',
              formula: '\\text{Average Speed} = \\frac{\\text{Total Distance}}{\\text{Total Time}}',
              justification: 'نطبق صيغة المسافة الكلية على الزمن الكلي.',
            },
            {
              id: 'm2',
              label: 'الخطوة ٢: صيغة نصية بكلمات متعددة',
              formula: 'average speed equals distance over time',
              justification: 'يجب أن تُعرض بصيغة KaTeX عند تحديد formulaMode="math" صراحةً.',
            },
          ],
          finalAnswer: 'v = d / t',
        }}
      />,
    );

    const boxes = container.querySelectorAll('[data-testid="worked-example-formula"]');
    expect(boxes).toHaveLength(2);
    for (const box of Array.from(boxes)) {
      expect(box).toHaveAttribute('dir', 'ltr');
      expect(box.querySelector('.katex-display')).not.toBeNull();
    }
  });

  it('ShortAnswerTileView inserts spaces around quickChips, preserves explicit dir="rtl" hints, adds live status to draft notice, and isolates mixed concept chips', async () => {
    const { unmount } = render(
      <ShortAnswerTileView
        tileId="en-chip-space-a11y"
        courseId="prep3-term1-english"
        lessonId="en-p3t1-u5-l6"
        data={{
          dir: 'rtl',
          prompt: 'اكتب خطوات التصميم مع إدراج الكلمات:',
          hint: 'ابدأ بكلمة First ثم prototype لتوضيح الخطوة.',
          quickChips: ['First', 'prototype'],
          reflectionKey: 'en-chip-space-draft',
          localExactMode: 'default',
          localKeywords: ['First', 'إبداع'],
          modelAnswer: 'First prototype إبداع',
        }}
      />,
    );

    // Explicit dir='rtl' hint must stay RTL even with Latin tokens
    fireEvent.click(screen.getByRole('button', { name: /عرض تلميح/ }));
    const hintBox = screen.getByText(/تلميح:/).closest('div')!;
    expect(hintBox.querySelector('[dir="ltr"]')).toBeNull();

    // Consecutive quickChips inside textarea insert separating spaces cleanly
    const textarea = screen.getByLabelText(/اكتب خطوات التصميم/) as HTMLTextAreaElement;
    fireEvent.click(screen.getByRole('button', { name: 'First' }));
    fireEvent.click(screen.getByRole('button', { name: 'prototype' }));
    expect(textarea.value).toBe('First prototype');

    // Save draft triggers accessible role="status" aria-live="polite" notice
    fireEvent.click(screen.getByRole('button', { name: /حفظ المسودة/ }));
    await waitFor(() => {
      const draftNotice = screen.getByText('تم حفظ المسودة محليًا.').closest('p')!;
      expect(draftNotice).toHaveAttribute('role', 'status');
      expect(draftNotice).toHaveAttribute('aria-live', 'polite');
    });

    // Mixed concept chips resolve per-concept BiDi direction ('First' -> ltr, 'إبداع' -> rtl)
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));
    await waitFor(() => {
      expect(screen.getByText('إجابة جزئية موفقة')).toBeInTheDocument();
    });
    const firstConceptEl = screen.getByText('First', { selector: 'span' });
    const arabicConceptEl = screen.getByText('إبداع', { selector: 'span' });
    expect(firstConceptEl).toHaveAttribute('dir', 'ltr');
    expect(arabicConceptEl).toHaveAttribute('dir', 'rtl');
    unmount();
  });

  it('ShortAnswerTileView clears graded draft when edited empty and withholds saved badge if storage rejects write', async () => {
    await saveReflectionResponse('en-clear-graded-key', 'initial persisted draft');

    // 1. Editing a graded draft and clearing to empty deletes the stored draft on blur
    const { unmount: unmountClear } = render(
      <ShortAnswerTileView
        tileId="en-clear-graded"
        courseId="prep3-term1-english"
        lessonId="en-p3t1-u1-l6"
        data={{
          dir: 'ltr',
          prompt: 'Write your graded paragraph:',
          questionId: 'en-q-clear-graded',
          reflectionKey: 'en-clear-graded-key',
          modelAnswer: 'Model paragraph.',
        }}
      />,
    );

    const clearTextarea = screen.getByLabelText(/Write your graded paragraph/) as HTMLTextAreaElement;
    await waitFor(() => {
      expect(clearTextarea.value).toBe('initial persisted draft');
    });
    fireEvent.change(clearTextarea, { target: { value: '' } });
    fireEvent.blur(clearTextarea);
    await waitFor(async () => {
      expect(await getReflectionResponse('en-clear-graded-key')).toBeNull();
    });
    expect(screen.queryByText('تم حفظ المسودة محليًا.')).not.toBeInTheDocument();
    unmountClear();

    // 2. When IndexedDB is unavailable and localStorage.setItem throws, saveReflectionResponse returns false & badge stays hidden
    vi.spyOn(window.Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    const prevIdb = window.indexedDB;
    Object.defineProperty(window, 'indexedDB', {
      configurable: true,
      value: undefined,
    });
    try {
      const ok = await saveReflectionResponse('en-readonly-key', 'should not persist');
      expect(ok).toBe(false);

      const { unmount: unmountReadonly } = render(
        <ShortAnswerTileView
          tileId="en-readonly-draft"
          courseId="prep3-term1-arabic"
          lessonId="ar-p3t1-u1-l2"
          data={{
            prompt: 'اكتب مسودة لن تحفظ:',
            reflectionKey: 'en-readonly-key',
            localExactMode: 'arabicSpelling',
            localRequiredKeywords: ['هدى'],
            modelAnswer: 'هدى',
          }}
        />,
      );
      const roInput = screen.getByLabelText(/اكتب مسودة لن تحفظ/);
      fireEvent.change(roInput, { target: { value: 'هدى' } });
      fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));
      await waitFor(() => {
        expect(screen.getByText('إجابة دقيقة ومكتملة')).toBeInTheDocument();
      });
      expect(screen.queryByText('تم حفظ المسودة محليًا.')).not.toBeInTheDocument();
      unmountReadonly();
    } finally {
      Object.defineProperty(window, 'indexedDB', {
        configurable: true,
        value: prevIdb,
      });
    }
  });
});
