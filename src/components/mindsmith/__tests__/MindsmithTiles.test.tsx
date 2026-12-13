import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SCIENCE_PREP3_TERM1_PACK } from '@/content';
import { db } from '@/lib/storage/db';
import { getReflectionResponse, saveReflectionResponse } from '@/lib/storage/progress';
import {
  ImageTileView,
  MediaPlayerTileView,
  StaircaseListTileView,
} from '../ContentTiles';
import {
  MatchingPairsTileView,
  McqQuestionTileView,
  ReflectionRecallTileView,
  ShortAnswerTileView,
  SortingBucketsTileView,
} from '../InteractiveTiles';
import { SectionProgressRing } from '../SectionProgressRing';

describe('Mindsmith Interactive & Content Tiles', () => {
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

  it('ShortAnswerTileView inserts quick chemical chips, grades online via /api/grade, and falls back offline/on error without lockout', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: true,
          status: 'partial',
          score: 0.5,
          feedback: 'ذكرت الزئبق الفضي؛ أضف غاز الأكسجين.',
          matchedConcepts: ['2Hg'],
          missingConcepts: ['O2'],
          provider: 'gemini',
          modelAnswer: '2Hg(l) + O2(g)↑',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    const onAttempt = vi.fn();
    const { unmount } = render(
      <ShortAnswerTileView
        tileId="l1-s2-sa"
        courseId="prep3-term1-science"
        lessonId="sci-p3t1-u1-l1"
        onAttempt={onAttempt}
        data={{
          prompt: 'أكمل معادلة انحلال $\\text{HgO}$:',
          quickChips: ['→', 'Δ', 'O₂'],
          questionId: 'sci-q-l1-s2-hgo',
          modelAnswer: '2Hg(l) + O2(g)↑',
          localKeywords: ['زئبق', 'اكسجين'],
          localFormulaTokens: ['2Hg', 'O2'],
        }}
      />,
    );

    const textarea = screen.getByLabelText(/أكمل معادلة انحلال/) as HTMLTextAreaElement;
    fireEvent.click(screen.getByRole('button', { name: 'O₂' }));
    expect(textarea.value).toContain('O₂');

    fireEvent.change(textarea, { target: { value: '2Hg' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

    await waitFor(() => {
      expect(screen.getByText('إجابة جزئية موفقة')).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/grade',
      expect.objectContaining({ method: 'POST' }),
    );
    expect(onAttempt).toHaveBeenCalledWith('l1-s2-sa', 'shortAnswer', true, 1, undefined);

    // Model answer reveal button available immediately on partial
    fireEvent.click(screen.getByRole('button', { name: /اعرض الإجابة النموذجية/ }));
    expect(screen.getByText('الإجابة النموذجية:')).toBeInTheDocument();
    unmount();

    // Offline fallback without network request or lockout (even on incorrect answer)
    fetchSpy.mockClear();
    Object.defineProperty(window.navigator, 'onLine', {
      configurable: true,
      get: () => false,
    });

    render(
      <ShortAnswerTileView
        tileId="l1-s2-sa"
        courseId="prep3-term1-science"
        lessonId="sci-p3t1-u1-l1"
        data={{
          prompt: 'سؤال أوفلاين',
          questionId: 'sci-q-l1-s2-hgo',
          modelAnswer: '2Hg(l) + O2(g)↑',
          localKeywords: ['زئبق', 'اكسجين'],
          localFormulaTokens: ['2Hg', 'O2'],
        }}
      />,
    );

    fireEvent.change(screen.getByLabelText('سؤال أوفلاين'), {
      target: { value: 'إجابة خاطئة' },
    });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

    await waitFor(() => {
      expect(screen.getByText('تقييم محلي فوري')).toBeInTheDocument();
    });
    expect(fetchSpy).not.toHaveBeenCalled();
    // Zero-lockout: reveal button is still unlocked offline
    expect(
      screen.getByRole('button', { name: /اعرض الإجابة النموذجية/ }),
    ).toBeInTheDocument();
  });

  it('ShortAnswerTileView renders KaTeX LTR-isolated data.modelAnswer when /api/grade returns plain-text modelAnswer', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          ok: true,
          status: 'correct',
          score: 1,
          feedback: 'إجابة صحيحة!',
          matchedConcepts: ['2Hg', 'O2'],
          missingConcepts: [],
          provider: 'gemini',
          modelAnswer: '2Hg + O2 plain text answer',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    render(
      <ShortAnswerTileView
        tileId="l1-s2-sa-latex"
        courseId="prep3-term1-science"
        lessonId="sci-p3t1-u1-l1"
        data={{
          prompt: 'اكتب معادلة انحلال $\\text{HgO}$:',
          questionId: 'sci-q-l1-s2-hgo',
          modelAnswer: 'معادلة الانحلال: $2\\text{HgO} \\xrightarrow{\\Delta} 2\\text{Hg} + \\text{O}_2\\uparrow$',
          localKeywords: ['زئبق', 'اكسجين'],
          localFormulaTokens: ['2Hg', 'O2'],
        }}
      />,
    );

    fireEvent.change(screen.getByLabelText(/اكتب معادلة انحلال/), {
      target: { value: '2Hg + O2' },
    });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الإجابة/ }));

    await waitFor(() => {
      expect(screen.getByText('إجابة دقيقة ومكتملة')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /اعرض الإجابة النموذجية/ }));

    const modelHeading = screen.getByText('الإجابة النموذجية:');
    const modelBox = modelHeading.parentElement!;
    expect(modelBox.textContent).toContain('معادلة الانحلال:');
    expect(modelBox.textContent).not.toContain('plain text answer');
    expect(modelBox.querySelector('.formula-ltr[dir="ltr"]')).toBeInTheDocument();
    expect(modelBox.querySelector('.katex')).toBeInTheDocument();
    expect(modelBox.querySelector('.formula-ltr[dir="ltr"] .katex')).toBeInTheDocument();
  });

  it('ShortAnswerTileView (ungraded reflection) saves locally without calling /api/grade and ReflectionRecallTileView recalls it in L3', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const { unmount } = render(
      <ShortAnswerTileView
        tileId="l1-s1-reflection"
        courseId="prep3-term1-science"
        lessonId="sci-p3t1-u1-l1"
        data={{
          prompt: 'لو اقترح عليك صديق تجربة التدخين، ماذا ستقول له؟',
          ungraded: true,
          reflectionKey: 'sci-p3t1-u1-smoking-stance',
        }}
      />,
    );

    fireEvent.change(screen.getByLabelText(/لو اقترح عليك صديق تجربة التدخين/), {
      target: { value: 'سأرفض لأنني أحافظ على صحتي' },
    });
    fireEvent.click(screen.getByRole('button', { name: /حفظ موقفي محليًا/ }));

    await waitFor(() => {
      expect(screen.getByText(/تم حفظ موقفك محليًا بنجاح/)).toBeInTheDocument();
    });
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(await getReflectionResponse('sci-p3t1-u1-smoking-stance')).toBe(
      'سأرفض لأنني أحافظ على صحتي',
    );
    unmount();

    // Recall in Lesson 3 closing
    render(
      <ReflectionRecallTileView
        data={{
          heading: 'موقفك من البداية إلى الختام',
          prompt: 'قارن موقفك قبل الوحدة وبعدها',
          reflectionKey: 'sci-p3t1-u1-smoking-stance',
          emptyFallbackText: 'لم تسجل موقفك بعد',
          closingPrompt: 'أضف سببًا علميًا مما درسته:',
        }}
      />,
    );

    await waitFor(() => {
      expect(
        screen.getAllByText('سأرفض لأنني أحافظ على صحتي').length,
      ).toBeGreaterThanOrEqual(1);
    });

    // Update recalled stance
    fireEvent.change(screen.getByLabelText('تحديث موقفك العلمي'), {
      target: { value: 'أرفض التدخين بسبب القطران وأول أكسيد الكربون' },
    });
    fireEvent.click(screen.getByRole('button', { name: /تحديث الموقف/ }));
    await waitFor(() => {
      expect(screen.getByText(/تم حفظ تأملك بنجاح/)).toBeInTheDocument();
    });
    expect(await getReflectionResponse('sci-p3t1-u1-smoking-stance')).toBe(
      'أرفض التدخين بسبب القطران وأول أكسيد الكربون',
    );
  });

  it('ReflectionRecallTileView displays emptyFallbackText and Lesson 1 link when stance is absent', async () => {
    await saveReflectionResponse('other-key', 'ignore');
    render(
      <ReflectionRecallTileView
        data={{
          heading: 'وقفة الختام',
          prompt: 'قارن موقفك',
          reflectionKey: 'sci-p3t1-u1-smoking-stance',
          emptyFallbackText: 'لم تسجل موقفًا في بداية الدرس الأول بعد.',
        }}
      />,
    );

    await waitFor(() => {
      expect(
        screen.getByText('لم تسجل موقفًا في بداية الدرس الأول بعد.'),
      ).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: /زيارة افتتاح الدرس الأول/ })).toHaveAttribute(
      'href',
      '/lesson/prep3-term1-science/sci-p3t1-u1-l1?section=sci-p3t1-u1-l1-s1',
    );
  });

  it('StaircaseListTileView renders all 17 reactivity series elements and highlights H as reference', () => {
    const l1s4 = SCIENCE_PREP3_TERM1_PACK.units[0].lessons[0].sections[3];
    const staircaseTile = l1s4.tiles.find((t) => t.type === 'staircaseList');
    expect(staircaseTile?.type).toBe('staircaseList');
    if (staircaseTile?.type !== 'staircaseList') return;

    const { container } = render(<StaircaseListTileView data={staircaseTile.data} />);
    const items = container.querySelectorAll('ol > li');
    expect(items).toHaveLength(17);
    const refItems = container.querySelectorAll('li[data-reference="true"]');
    expect(refItems).toHaveLength(1);
    expect(refItems[0]?.textContent).toContain('الهيدروجين');
  });

  it('McqQuestionTileView, SortingBucketsTileView, and MatchingPairsTileView handle diagnostic feedback and retry', () => {
    const onAttempt = vi.fn();
    const { unmount: unmountMcq } = render(
      <McqQuestionTileView
        tileId="t-mcq"
        onAttempt={onAttempt}
        data={{
          question: 'ما ناتج تسخين $\\text{HgO}$؟',
          randomizeOptions: false,
          options: [
            { id: 'a', text: 'زئبق وأكسجين', isCorrect: true, feedback: 'إجابة صحيحة تمامًا!' },
            { id: 'b', text: 'نحاس وهيدروجين', isCorrect: false, feedback: 'راجع تفاعل الانحلال الحراري.' },
          ],
          explanation: 'يتفكك أكسيد الزئبق الأحمر إلى زئبق فضي وغاز الأكسجين.',
        }}
      />,
    );

    fireEvent.click(screen.getByRole('radio', { name: 'نحاس وهيدروجين' }));
    fireEvent.click(screen.getByRole('button', { name: /تأكد من إجابتك/ }));
    expect(screen.getByText('راجع تفاعل الانحلال الحراري.')).toBeInTheDocument();
    expect(screen.getByText(/التفسير العلمي:/)).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith('t-mcq', 'mcqQuestion', false, 1, 'mcq_wrong');

    fireEvent.click(screen.getByRole('button', { name: /حاول مرة أخرى/ }));
    fireEvent.click(screen.getByRole('radio', { name: 'زئبق وأكسجين' }));
    fireEvent.click(screen.getByRole('button', { name: /تأكد من إجابتك/ }));
    expect(screen.getByText('إجابة صحيحة تمامًا!')).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith('t-mcq', 'mcqQuestion', true, 2, undefined);
    unmountMcq();

    const { unmount: unmountSort } = render(
      <SortingBucketsTileView
        tileId="t-sort"
        onAttempt={onAttempt}
        data={{
          prompt: 'صنّف الفلزات:',
          buckets: [
            { id: 'above', label: 'يسبق H' },
            { id: 'below', label: 'يلي H' },
          ],
          items: [
            { id: 'i1', text: 'الصوديوم', bucketId: 'above' },
            { id: 'i2', text: 'النحاس', bucketId: 'below' },
          ],
          feedback: { correct: 'تصنيف صحيح!', incorrect: 'حاول مراجعة الترتيب.' },
        }}
      />,
    );

    const aboveBtns = screen.getAllByRole('button', { name: 'يسبق H' });
    const belowBtns = screen.getAllByRole('button', { name: 'يلي H' });
    // Exact name matches only the 2 item bucket buttons (header bucket includes item count)
    expect(aboveBtns).toHaveLength(2);
    expect(belowBtns).toHaveLength(2);
    fireEvent.click(aboveBtns[0]!);
    fireEvent.click(belowBtns[1]!);
    fireEvent.click(screen.getByRole('button', { name: /تحقق من التصنيف/ }));
    expect(screen.getByRole('status')).toBeInTheDocument();
    unmountSort();

    render(
      <MatchingPairsTileView
        tileId="t-match"
        onAttempt={onAttempt}
        data={{
          prompt: 'صل الكاشف:',
          pairs: [
            { id: 'p1', left: 'ماء الجير', right: 'CO₂' },
            { id: 'p2', left: 'CoCl₂', right: 'H₂O' },
          ],
          feedback: { correct: 'مطابقة ممتازة!', incorrect: 'بعض الأزواج غير متطابقة.' },
        }}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /CO₂/ }));
    fireEvent.click(screen.getByRole('button', { name: /H₂O/ }));
    fireEvent.click(screen.getByRole('button', { name: /تحقق من المطابقة/ }));
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('MediaPlayerTileView opens transcript modal, ImageTileView opens lightbox (Esc closes), and SectionProgressRing renders 0/50/100%', () => {
    const { unmount: unmountMedia } = render(
      <MediaPlayerTileView
        data={{
          kind: 'audio',
          title: 'ملخص الدرس الأول',
          src: 'science/u1/summary-l1.mp3',
          vttSrc: 'science/u1/summary-l1.vtt',
          transcript: 'نص الملخص الصوتي الكامل.',
          durationSec: 95,
        }}
      />,
    );

    expect(screen.getByText('المدة التقريبية: 1:35')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /النص المكتوب/ }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('نص الملخص الصوتي الكامل.')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    unmountMedia();

    const { unmount: unmountImg } = render(
      <ImageTileView
        data={{
          src: 'science/u1/mindmap-l1.png',
          alt: 'خريطة الدرس الأول',
          caption: 'تفاعلات الدرس الأول',
          zoomable: true,
        }}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /تكبير الصورة: خريطة الدرس الأول/ }));
    expect(screen.getByRole('dialog', { name: 'خريطة الدرس الأول' })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    unmountImg();

    render(
      <div>
        <SectionProgressRing percent={0} />
        <SectionProgressRing percent={50} isActive />
        <SectionProgressRing percent={100} />
      </div>,
    );
    expect(screen.getByLabelText('نسبة التقدم 0٪')).toBeInTheDocument();
    expect(screen.getByLabelText('نسبة التقدم 50٪')).toHaveTextContent('50');
    expect(screen.getByLabelText('مكتمل ١٠٠٪')).toBeInTheDocument();
  });

  it('MediaPlayerTileView uses direct src on <audio> without <source>, ignores MEDIA_ERR_ABORTED (code 1), falls back on error code 2 or offline, and recovers via إعادة المحاولة', () => {
    const { container } = render(
      <MediaPlayerTileView
        data={{
          kind: 'audio',
          title: 'ملخص تفاعلات الوحدة',
          src: 'science/u1/summary-l1.mp3',
          vttSrc: 'science/u1/summary-l1.vtt',
          transcript: 'نص الملخص الصوتي.',
          durationSec: 60,
        }}
      />,
    );

    const audio = container.querySelector('audio')!;
    expect(audio).toBeTruthy();
    expect(audio).toHaveAttribute('src', '/media/science/u1/summary-l1.mp3');
    expect(audio).toHaveAttribute('crossorigin', 'anonymous');
    expect(audio.querySelectorAll('source')).toHaveLength(0);

    // 1. MEDIA_ERR_ABORTED (code 1) must be ignored without entering fallback
    Object.defineProperty(audio, 'error', {
      configurable: true,
      get: () => ({ code: 1 }),
    });
    fireEvent.error(audio);
    expect(container.querySelector('audio')).toBeTruthy();
    expect(
      screen.queryByText(/الملف الصوتي غير محمّل بعد على جهازك/),
    ).not.toBeInTheDocument();

    // 2. Genuine network/media error (code 2) enters fallback with transcript + retry button
    Object.defineProperty(audio, 'error', {
      configurable: true,
      get: () => ({ code: 2 }),
    });
    fireEvent.error(audio);
    expect(
      screen.getByText(/الملف الصوتي غير محمّل بعد على جهازك/),
    ).toBeInTheDocument();
    expect(container.querySelector('audio')).toBeNull();

    // 3. Clicking «إعادة المحاولة» restores the <audio> player cleanly
    fireEvent.click(screen.getByRole('button', { name: /إعادة المحاولة/ }));
    const retriedAudio = container.querySelector('audio')!;
    expect(retriedAudio).toBeTruthy();
    expect(retriedAudio).toHaveAttribute('src', '/media/science/u1/summary-l1.mp3');

    // 4. Also enters fallback when offline without explicit MediaError object
    Object.defineProperty(window.navigator, 'onLine', {
      configurable: true,
      get: () => false,
    });
    fireEvent.error(retriedAudio);
    expect(
      screen.getByText(/الملف الصوتي غير محمّل بعد على جهازك/),
    ).toBeInTheDocument();
  });

  it('ImageTileView renders interactive mind-map branches, switches to poster view, and MediaLightbox zooms up to 300%', () => {
    render(
      <ImageTileView
        data={{
          src: 'science/u2/mindmap-l2.png',
          alt: 'خريطة الدرس الثاني التفاعلية',
          caption: 'ملخص قانون أوم والمقاومات',
          zoomable: true,
          kind: 'mindmap',
          branches: [
            {
              id: 'b1',
              title: 'قانون أوم',
              badge: 'V = I × R',
              tone: 'emerald',
              summary: 'علاقة طردية عند ثبوت الحرارة',
              points: ['نضبط الريوستات عند أكبر قيمة أولًا.'],
              formulas: ['$V = I \\times R$'],
            },
            {
              id: 'b2',
              title: 'القدرة الكهربية',
              tone: 'coral',
              summary: 'معدل استهلاك الطاقة بالثانية',
              points: ['وحدة القياس الوات ($\\text{W}$).'],
            },
            {
              id: 'b3',
              title: 'الأمان الكهربي',
              tone: 'teal',
              summary: 'خمس قواعد لحماية المنزل',
              points: ['لا تستخدم كهرباء المنزل في التجارب.'],
            },
          ],
        }}
      />,
    );

    // First two branches start expanded; third starts collapsed
    expect(screen.getByText('نضبط الريوستات عند أكبر قيمة أولًا.')).toBeInTheDocument();
    expect(screen.queryByText('لا تستخدم كهرباء المنزل في التجارب.')).not.toBeInTheDocument();

    // Expand all branches cleanly
    fireEvent.click(screen.getByRole('button', { name: 'توسيع كل الفروع' }));
    expect(screen.getByText('لا تستخدم كهرباء المنزل في التجارب.')).toBeInTheDocument();

    // Switch to full poster view & open Pan/Zoom Lightbox
    fireEvent.click(screen.getByRole('button', { name: /اللوحة الكاملة/ }));
    fireEvent.click(screen.getAllByRole('button', { name: /تكبير الصورة: خريطة الدرس الثاني التفاعلية/ })[0]);

    expect(screen.getByRole('dialog', { name: 'خريطة الدرس الثاني التفاعلية' })).toBeInTheDocument();
    expect(screen.getByLabelText('نسبة التكبير الحالية')).toHaveTextContent('ملائمة');

    fireEvent.click(screen.getByRole('button', { name: 'تكبير الصورة' }));
    expect(screen.getByLabelText('نسبة التكبير الحالية')).toHaveTextContent('160٪');

    fireEvent.click(screen.getByRole('button', { name: 'قراءة مريحة' }));
    expect(screen.getByLabelText('نسبة التكبير الحالية')).toHaveTextContent('175٪');

    fireEvent.click(screen.getByRole('button', { name: 'إعادة الضبط لملائمة الشاشة' }));
    expect(screen.getByLabelText('نسبة التكبير الحالية')).toHaveTextContent('ملائمة');
  });
});
