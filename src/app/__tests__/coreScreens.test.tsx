import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import * as Sentry from '@sentry/nextjs';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/storage/db';
import * as progressStorage from '@/lib/storage/progress';
import * as skulptRunner from '@/lib/python/skulptRunner';
import type { LessonPack, StationPack, UnitPack } from '@/types/curriculum';
import { HomeClient } from '../_components/HomeClient';
import { LessonPlayerClient } from '../_components/LessonPlayerClient';
import { StationClient } from '../_components/StationClient';

vi.mock('@sentry/nextjs', () => ({
  captureException: vi.fn(),
}));

const SAMPLE_LESSON: LessonPack = {
  id: '1.1',
  stationId: 'station-1',
  unitId: 'unit-1',
  order: 1,
  title: 'يعني إيه مشكلة؟',
  durationMin: 8,
  contentVersion: 1,
  access: 'free',
  status: 'ready',
  objectives: ['تعريف المشكلة'],
  summary: 'المشكلة = هدف + عائق.',
  additionalSources: [
    { id: 'sum-1', type: 'summary', title: 'ملخص سريع', content: 'خلاصة الدرس من NotebookLM' },
  ],
  sources: [
    { id: 'src-1', kind: 'textbook', label: 'كتاب الوزارة', detail: 'الدرس الأول', pages: '5–7' },
  ],
  nextStep: { kind: 'lesson', targetId: '1.2', label: 'الدرس الجاي: خطوات حل المشكلة' },
  cards: [
    {
      id: 'c1',
      title: 'تحقق سريع',
      requireInteraction: true,
      blocks: [
        {
          id: 'q1',
          type: 'quizQuestion',
          data: {
            question: 'المشكلة هي:',
            multiple: false,
            scored: false,
            options: [
              { id: 'o1', text: 'هدف وعائق', isCorrect: true, feedback: 'صح يا مبرمج!' },
              { id: 'o2', text: 'لا شيء', isCorrect: false, feedback: 'حاول تاني' },
            ],
          },
        },
      ],
    },
    {
      id: 'c2',
      title: 'الختام',
      role: 'summary',
      blocks: [
        { id: 'r1', type: 'richText', data: { body: 'المشكلة = هدف + عائق.' } },
      ],
    },
  ],
};

const SAMPLE_LESSON_2: LessonPack = {
  ...SAMPLE_LESSON,
  id: '1.2',
  order: 2,
  title: 'خطوات حل المشكلة',
  nextStep: { kind: 'stationQuiz', targetId: 'station-1', label: 'اختبار المحطة' },
};

const SAMPLE_STATION: StationPack = {
  id: 'station-1',
  unitId: 'unit-1',
  number: 1,
  title: 'التفكير الحاسوبي وحل المشكلات',
  description: 'الأساس البرمجي',
  textbookPages: '5–17',
  access: 'free',
  status: 'ready',
  objectives: ['التفكير الحاسوبي'],
  lessons: [SAMPLE_LESSON, SAMPLE_LESSON_2],
  quizBank: [],
  flashcards: [],
  mediaAssets: ['/media/video-1-1.mp4'],
};

const SAMPLE_UNITS: UnitPack[] = [
  {
    id: 'unit-1',
    number: 1,
    title: 'الذكاء الاصطناعي ولغات البرمجة',
    description: 'أساسيات التفكير والبرمجة',
    textbookPages: '4–63',
    stations: [SAMPLE_STATION],
  },
];

describe('Core learner journey screens', () => {
  beforeEach(async () => {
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

  it('greets new learner with first-lesson CTA and switches to resume CTA after progress', async () => {
    const { container, unmount } = render(<HomeClient units={SAMPLE_UNITS} />);
    await waitFor(() =>
      expect(screen.getByRole('link', { name: /ابدأ الدرس الأول/ })).toHaveAttribute(
        'href',
        '/lesson/1.1',
      ),
    );
    expect(screen.getByText(/أنجز درسًا واحدًا اليوم/)).toBeInTheDocument();
    expect(screen.getByText(/التفكير الحاسوبي وحل المشكلات/)).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/(?:ال)?طالب/);
    unmount();

    await progressStorage.recordLessonCompleted('1.1', 'station-1', { xpAwarded: 50 });
    render(<HomeClient units={SAMPLE_UNITS} />);
    await waitFor(() =>
      expect(
        screen.getByRole('link', { name: /كمّل من مكان ما وقفت/ }),
      ).toHaveAttribute('href', '/lesson/1.2'),
    );
  });

  it('locks lesson 2 sequentially and unlocks both lesson 2 and quiz via early challenge', async () => {
    render(<StationClient station={SAMPLE_STATION} unitTitle="الوحدة 1" />);
    await waitFor(() =>
      expect(screen.getByText(/يُفتح بعد الدرس السابق/)).toBeInTheDocument(),
    );
    expect(
      screen.getByRole('button', { name: /تنزيل وسائط المحطة للمذاكرة بدون نت/ }),
    ).toBeInTheDocument();

    const earlyBtn = screen.getByRole('button', {
      name: /تحدَّ المحطة للفتح المبكر/,
    });
    fireEvent.click(earlyBtn);

    await waitFor(() =>
      expect(
        screen.getByRole('link', { name: /ابدأ اختبار نهاية المحطة/ }),
      ).toHaveAttribute('href', '/station/station-1/quiz'),
    );
    expect(screen.queryByText(/يُفتح بعد الدرس السابق/)).not.toBeInTheDocument();
  });

  it('gates interactive cards until attempted, opens Sources/NotebookLM, and awards +50 XP', async () => {
    render(
      <LessonPlayerClient
        lesson={SAMPLE_LESSON}
        stationTitle="المحطة 1: التفكير الحاسوبي"
      />,
    );

    const nextBtn = await screen.findByRole('button', { name: /التالي/ });
    expect(nextBtn).toBeDisabled();

    // Open SourcesDrawer -> focus moves inside dialog, Escape restores focus to trigger
    const sourcesTrigger = screen.getByRole('button', { name: /المصادر/ });
    sourcesTrigger.focus();
    fireEvent.click(sourcesTrigger);
    expect(screen.getByRole('dialog', { name: /المصادر والمراجع/ })).toBeInTheDocument();
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: /إغلاق لوحة المصادر/ }),
    );
    expect(screen.getByText(/كتاب الوزارة/)).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: /المصادر والمراجع/ })).not.toBeInTheDocument();
    expect(document.activeElement).toBe(sourcesTrigger);

    // Attempt quiz question -> Next unlocks
    fireEvent.click(screen.getByRole('radio', { name: 'هدف وعائق' }));
    expect(nextBtn).toBeEnabled();

    fireEvent.click(nextBtn);
    expect(screen.getByText(/البطاقة 2 من 2/)).toBeInTheDocument();
    expect(document.activeElement).toBe(screen.getByRole('heading', { level: 1, name: 'الختام' }));

    // Open NotebookLM AdditionalSourcesSheet on last card -> focus enters & restores on Escape
    const extraTrigger = screen.getByRole('button', { name: /ملخص سريع/ });
    extraTrigger.focus();
    fireEvent.click(extraTrigger);
    expect(
      screen.getByRole('dialog', { name: /مصادر إضافية من NotebookLM/ }),
    ).toBeInTheDocument();
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: /إغلاق المصادر الإضافية/ }),
    );
    expect(screen.getByText(/خلاصة الدرس من NotebookLM/)).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(
      screen.queryByRole('dialog', { name: /مصادر إضافية من NotebookLM/ }),
    ).not.toBeInTheDocument();
    expect(document.activeElement).toBe(extraTrigger);

    // Finish lesson -> +50 XP & nextStep CTA
    fireEvent.click(screen.getByRole('button', { name: /إنهاء الدرس/ }));
    await waitFor(() => expect(screen.getByText(/\+50 XP/)).toBeInTheDocument());
    expect(
      screen.getByRole('link', { name: /الدرس الجاي/ }),
    ).toHaveAttribute('href', '/lesson/1.2');
  });

  it('reserves fixed layout slots before Dexie/auth hydration (CLS-safe) and displays subtle cloud tier status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          authenticated: true,
          user: {
            id: 'u-1',
            email: 'salma@example.com',
            name: 'سلمى',
            tier: 'premium',
            guardianConsentAt: 1700000000000,
            createdAt: 1700000000000,
          },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    const { container } = render(<HomeClient units={SAMPLE_UNITS} />);

    // Before Dexie resolves, reserved fixed-height slots are already mounted
    expect(screen.getByTestId('home-stats-slot')).toBeInTheDocument();
    expect(screen.getByTestId('home-goal-slot')).toHaveClass('min-h-[82px]');
    expect(screen.getByTestId('home-cta-slot')).toHaveClass(
      'min-h-[92px]',
      'sm:min-h-[56px]',
    );
    expect(screen.getByTestId('home-account-slot')).toBeInTheDocument();
    expect(screen.getByTestId('home-backup-banner')).toHaveClass('min-h-[104px]');
    expect(screen.queryByText(/جاري تحميل التقدم/)).not.toBeInTheDocument();

    // After hydration resolves, same slots remain mounted with resolved CTA & premium status
    await waitFor(() =>
      expect(screen.getByRole('link', { name: /ابدأ الدرس الأول/ })).toBeInTheDocument(),
    );
    await waitFor(() =>
      expect(screen.getByTestId('home-account-slot')).toHaveTextContent(
        'النسخة الكاملة ★',
      ),
    );
    expect(screen.getByTestId('home-backup-banner')).toHaveTextContent(
      'حسابك مرتبط بالمزامنة السحابية',
    );
    expect(container.textContent).not.toMatch(/(?:ال)?طالب/);
  });

  it('omits stale awaiting-pack badges for ready stations while gracefully rendering non-ready stages', async () => {
    const { unmount } = render(<HomeClient units={SAMPLE_UNITS} />);
    await waitFor(() =>
      expect(screen.getByRole('link', { name: /ابدأ الدرس الأول/ })).toBeInTheDocument(),
    );
    expect(
      screen.queryByText(/بانتظار الحزمة|مسودة هيكلية|محتوى مبدئي/),
    ).not.toBeInTheDocument();
    unmount();

    const { unmount: unmountStation } = render(
      <StationClient station={SAMPLE_STATION} unitTitle="الوحدة 1" />,
    );
    await waitFor(() =>
      expect(screen.getByText(/الدروس المصغّرة/)).toBeInTheDocument(),
    );
    expect(
      screen.queryByText(/بانتظار الحزمة|مسودة هيكلية|محتوى مبدئي/),
    ).not.toBeInTheDocument();
    unmountStation();

    const awaitingStation: StationPack = {
      ...SAMPLE_STATION,
      id: 'station-6',
      number: 6,
      status: 'awaiting_pack',
      lessons: [{ ...SAMPLE_LESSON, id: '6.1', status: 'draft' }],
    };
    render(<StationClient station={awaitingStation} unitTitle="الوحدة 2" />);
    await waitFor(() =>
      expect(screen.getByText('بانتظار الحزمة')).toBeInTheDocument(),
    );
    expect(screen.getByText('محتوى مبدئي')).toBeInTheDocument();
  });

  it('displays the Zaty (ذاتي) quick grade/term/subject switcher and filters courses cleanly', async () => {
    const { container } = render(<HomeClient units={SAMPLE_UNITS} />);
    await waitFor(() =>
      expect(screen.getByTestId('course-switcher-bar')).toBeInTheDocument(),
    );
    expect(screen.getByText(/منصة ذاتي \(Zaty\)/)).toBeInTheDocument();

    const toggleBtn = screen.getByTestId('toggle-course-catalog-btn');
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');

    const panel = screen.getByTestId('course-catalog-panel');
    expect(panel).toBeInTheDocument();
    expect(screen.getByTestId('catalog-course-prep3-term1')).toHaveTextContent(
      'متاح الآن ✓',
    );
    expect(
      screen.getByTestId('catalog-course-prep3-term1-science'),
    ).toHaveTextContent('قريبًا في ذاتي');

    const prep1Btn = screen.getByRole('button', { name: 'أولى إعدادي' });
    expect(prep1Btn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(prep1Btn);
    expect(prep1Btn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByTestId('catalog-course-prep1-term1-ict')).toBeInTheDocument();
    expect(
      screen.queryByTestId('catalog-course-prep3-term1-science'),
    ).not.toBeInTheDocument();

    const sec1Btn = screen.getByRole('button', { name: 'أولى ثانوي' });
    fireEvent.click(sec1Btn);
    expect(sec1Btn).toHaveAttribute('aria-pressed', 'true');
    expect(prep1Btn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByTestId('catalog-course-sec1-term1-ict')).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/(?:ال)?طالب/);

    // Primary hero CTA must appear above course-switcher-bar so learner starts immediately
    const ctaSlot = screen.getByTestId('home-cta-slot');
    const switcherBar = screen.getByTestId('course-switcher-bar');
    expect(
      ctaSlot.compareDocumentPosition(switcherBar) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('waits for full completion on flipCards and hero starterChallenge rather than unlocking on passive tap', async () => {
    const gatedLesson: LessonPack = {
      ...SAMPLE_LESSON,
      id: '1.3',
      cards: [
        {
          id: 'hero-c',
          title: 'تحدي البداية',
          requireInteraction: true,
          blocks: [
            {
              id: 'h1',
              type: 'heroHook',
              data: {
                title: 'درس التحدي',
                durationMin: 6,
                goal: 'هدف',
                hook: 'موقف',
                starterChallenge: {
                  prompt: 'توقعك السريع؟',
                  options: [
                    { id: 'hc1', text: 'خيار صحيح', isCorrect: true, feedback: 'رائع!' },
                    { id: 'hc2', text: 'خيار خطأ', isCorrect: false, feedback: 'ركز تاني!' },
                  ],
                },
              },
            },
          ],
        },
        {
          id: 'flip-c',
          title: 'اقلب كل البطاقات',
          requireInteraction: true,
          blocks: [
            {
              id: 'fc-gated',
              type: 'flipCards',
              data: {
                cards: [
                  { id: 'f1', frontTitle: 'البطاقة الأولى', backBody: 'شرح 1' },
                  { id: 'f2', frontTitle: 'البطاقة الثانية', backBody: 'شرح 2' },
                ],
              },
            },
          ],
        },
        {
          id: 'end-c',
          title: 'الختام',
          role: 'summary',
          blocks: [{ id: 'end-r', type: 'richText', data: { body: 'نهاية.' } }],
        },
      ],
    };

    render(
      <LessonPlayerClient
        lesson={gatedLesson}
        stationTitle="المحطة 1: التفكير الحاسوبي"
      />,
    );

    const nextBtn = await screen.findByRole('button', { name: /التالي/ });
    expect(nextBtn).toBeDisabled();

    fireEvent.click(screen.getByRole('radio', { name: 'خيار صحيح' }));
    expect(nextBtn).toBeEnabled();

    fireEvent.click(nextBtn);
    expect(screen.getByText(/البطاقة 2 من 3/)).toBeInTheDocument();

    const nextBtnCard2 = screen.getByRole('button', { name: /التالي/ });
    expect(nextBtnCard2).toBeDisabled();

    // Flipping only card 1 of 2 must NOT unlock Next prematurely
    fireEvent.click(screen.getByRole('button', { name: /البطاقة الأولى/ }));
    expect(nextBtnCard2).toBeDisabled();

    // Flipping card 2 of 2 completes FlipCardsBlock and unlocks Next
    fireEvent.click(screen.getByRole('button', { name: /البطاقة الثانية/ }));
    expect(nextBtnCard2).toBeEnabled();
  });

  it('does not unlock codeLab requireInteraction card on passive Run, only on Check Solution', async () => {
    vi.spyOn(skulptRunner, 'runPython').mockResolvedValueOnce({
      ok: true,
      stdout: '10\n',
      durationMs: 5,
    });
    vi.spyOn(skulptRunner, 'runCodeLabChecks').mockResolvedValueOnce({
      allPassed: true,
      passedCount: 1,
      totalCount: 1,
      results: [{ checkId: 'c1', passed: true, stdout: '10\n' }],
    });

    const codeLesson: LessonPack = {
      ...SAMPLE_LESSON,
      id: '1.4',
      cards: [
        {
          id: 'code-c',
          title: 'جرّب الكود',
          requireInteraction: true,
          blocks: [
            {
              id: 'cl-gated',
              type: 'codeLab',
              data: {
                mode: 'fillLine',
                prompt: 'اطبع 10',
                starterCode: 'print(___)',
                solutionCode: 'print(10)',
                checks: [{ id: 'c1', stdin: [], contains: '10' }],
                hint: 'اكتب 10',
              },
            },
          ],
        },
        {
          id: 'end-c2',
          title: 'الختام',
          role: 'summary',
          blocks: [{ id: 'end-r2', type: 'richText', data: { body: 'نهاية.' } }],
        },
      ],
    };

    render(
      <LessonPlayerClient
        lesson={codeLesson}
        stationTitle="المحطة 1: التفكير الحاسوبي"
      />,
    );

    const nextBtn = await screen.findByRole('button', { name: /التالي/ });
    expect(nextBtn).toBeDisabled();

    // Clicking "شغّل الكود" is passive exploration -> must remain locked
    fireEvent.click(screen.getByRole('button', { name: /شغّل الكود/ }));
    await waitFor(() => expect(screen.getByText('10')).toBeInTheDocument());
    expect(nextBtn).toBeDisabled();

    // Clicking "تحقق من الحل" triggers onComplete -> unlocks Next
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => expect(nextBtn).toBeEnabled());
  });

  it('completes lesson gracefully with a friendly warning when local storage throws', async () => {
    const storageError = new Error('QuotaExceededError: IndexedDB unavailable');
    vi.spyOn(progressStorage, 'recordLessonCompleted').mockRejectedValueOnce(storageError);
    const captureSpy = vi.mocked(Sentry.captureException);
    captureSpy.mockClear();

    const singleCardLesson: LessonPack = {
      ...SAMPLE_LESSON,
      id: '1.5',
      cards: [
        {
          id: 'only-card',
          title: 'الختام',
          role: 'summary',
          blocks: [{ id: 'r-only', type: 'richText', data: { body: 'ملخص الدرس.' } }],
        },
      ],
    };

    render(
      <LessonPlayerClient
        lesson={singleCardLesson}
        stationTitle="المحطة 1: التفكير الحاسوبي"
      />,
    );

    const finishBtn = await screen.findByRole('button', { name: /إنهاء الدرس/ });
    fireEvent.click(finishBtn);

    await waitFor(() =>
      expect(screen.getByText(/أنهيت الدرس 1\.5/)).toBeInTheDocument(),
    );
    expect(
      screen.getByText('تعذّر حفظ التقدم محليًا في المتصفح، لكنك أنهيت الدرس بنجاح!'),
    ).toBeInTheDocument();
    expect(captureSpy).toHaveBeenCalledWith(storageError);
    expect(screen.getByRole('link', { name: /الدرس الجاي/ })).toHaveAttribute(
      'href',
      '/lesson/1.2',
    );
  });

  it('recovers CodeLabBlock checking state instead of locking up if runCodeLabChecks rejects', async () => {
    vi.spyOn(skulptRunner, 'runCodeLabChecks').mockRejectedValueOnce(
      new Error('Unexpected worker crash'),
    );

    const codeLesson: LessonPack = {
      ...SAMPLE_LESSON,
      id: '1.6',
      cards: [
        {
          id: 'code-c-err',
          title: 'جرّب الكود',
          blocks: [
            {
              id: 'cl-err',
              type: 'codeLab',
              data: {
                mode: 'fillLine',
                prompt: 'اطبع 10',
                starterCode: 'print(10)',
                solutionCode: 'print(10)',
                checks: [{ id: 'c1', stdin: [], contains: '10' }],
                hint: 'اكتب 10',
              },
            },
          ],
        },
      ],
    };

    render(
      <LessonPlayerClient
        lesson={codeLesson}
        stationTitle="المحطة 1: التفكير الحاسوبي"
      />,
    );

    const checkBtn = await screen.findByRole('button', { name: /تحقق من الحل/ });
    fireEvent.click(checkBtn);

    await waitFor(() =>
      expect(
        screen.getByText(/حدث خطأ غير متوقع أثناء فحص الحل/),
      ).toBeInTheDocument(),
    );
    expect(screen.getByRole('button', { name: /تحقق من الحل/ })).toBeEnabled();
  });

  it('switches between courses dynamically and displays the corresponding term units', async () => {
    const term1Units: UnitPack[] = [
      {
        id: 'unit-1',
        number: 1,
        title: 'الترم الأول - الوحدة 1',
        description: 'وحدة الترم الأول',
        textbookPages: '1–20',
        stations: [
          {
            id: 'station-1',
            unitId: 'unit-1',
            number: 1,
            title: 'محطة الترم الأول',
            description: 'محطة 1',
            textbookPages: '1–10',
            access: 'free',
            status: 'ready',
            objectives: ['هدف 1'],
            lessons: [SAMPLE_LESSON],
            quizBank: [],
            flashcards: [],
            mediaAssets: [],
          },
        ],
      },
    ];

    const term2Units: UnitPack[] = [
      {
        id: 'unit-3',
        number: 3,
        title: 'الترم الثاني - الوحدة 3',
        description: 'وحدة الترم الثاني',
        textbookPages: '1–30',
        stations: [
          {
            id: 'station-10',
            unitId: 'unit-3',
            number: 10,
            title: 'محطة الترم الثاني',
            description: 'محطة 10',
            textbookPages: '1–15',
            access: 'free',
            status: 'ready',
            objectives: ['هدف 10'],
            lessons: [
              {
                ...SAMPLE_LESSON,
                id: '10.1',
                stationId: 'station-10',
                unitId: 'unit-3',
                title: 'درس الترم الثاني',
              },
            ],
            quizBank: [],
            flashcards: [],
            mediaAssets: [],
          },
        ],
      },
    ];

    const unitsByCourse = {
      'prep3-term1': term1Units,
      'prep3-term2': term2Units,
      'prep3-term2-ict': term2Units,
    };

    render(
      <HomeClient units={term1Units} unitsByCourse={unitsByCourse} />,
    );

    // Initial state: Term 1 units are visible
    expect(screen.getByText('الترم الأول - الوحدة 1')).toBeInTheDocument();
    expect(screen.queryByText('الترم الثاني - الوحدة 3')).not.toBeInTheDocument();

    // Open catalog panel
    fireEvent.click(screen.getByRole('button', { name: /تغيير الصف أو المادة/ }));
    const term2Card = await screen.findByTestId('catalog-course-prep3-term2-ict');
    expect(term2Card).toBeInTheDocument();

    // Select Term 2
    const selectBtn = term2Card.querySelector('button');
    expect(selectBtn).toBeInTheDocument();
    fireEvent.click(selectBtn!);

    // Should now show Term 2 units and header
    await waitFor(() => {
      expect(screen.getByText('الترم الثاني - الوحدة 3')).toBeInTheDocument();
    });
    expect(screen.queryByText('الترم الأول - الوحدة 1')).not.toBeInTheDocument();
    expect(screen.getByText(/المسار المرئي للترم الثاني/)).toBeInTheDocument();
  });

  it('keeps codeLab requireInteraction card locked when checks fail and unlocks only when allPassed is true', async () => {
    const checksSpy = vi
      .spyOn(skulptRunner, 'runCodeLabChecks')
      .mockResolvedValueOnce({
        allPassed: false,
        passedCount: 0,
        totalCount: 1,
        results: [{ checkId: 'c1', passed: false, stdout: '5\n' }],
      })
      .mockResolvedValueOnce({
        allPassed: true,
        passedCount: 1,
        totalCount: 1,
        results: [{ checkId: 'c1', passed: true, stdout: '10\n' }],
      });

    const codeLesson: LessonPack = {
      ...SAMPLE_LESSON,
      id: '1.7',
      cards: [
        {
          id: 'code-fail-pass',
          title: 'تحدي الكود',
          requireInteraction: true,
          blocks: [
            {
              id: 'cl-strict',
              type: 'codeLab',
              data: {
                mode: 'fillLine',
                prompt: 'اطبع 10',
                starterCode: 'print(5)',
                solutionCode: 'print(10)',
                checks: [{ id: 'c1', stdin: [], contains: '10' }],
                hint: 'اكتب 10',
              },
            },
          ],
        },
        {
          id: 'code-end',
          title: 'الختام',
          role: 'summary',
          blocks: [{ id: 'end-r', type: 'richText', data: { body: 'نهاية.' } }],
        },
      ],
    };

    render(
      <LessonPlayerClient
        lesson={codeLesson}
        stationTitle="المحطة 1: التفكير الحاسوبي"
      />,
    );

    const nextBtn = await screen.findByRole('button', { name: /التالي/ });
    expect(nextBtn).toBeDisabled();

    // First check fails -> card must stay locked
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => expect(checksSpy).toHaveBeenCalledTimes(1));
    expect(nextBtn).toBeDisabled();

    // Second check passes -> card unlocks
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => expect(nextBtn).toBeEnabled());
  });

  it('supports heroHook requireInteraction without deadlocking heroHook-only or wrong predictOutput cards', async () => {
    const mixedLesson: LessonPack = {
      ...SAMPLE_LESSON,
      id: '1.8',
      cards: [
        {
          id: 'hero-no-challenge',
          title: 'مقدمة بدون سؤال',
          requireInteraction: true,
          blocks: [
            {
              id: 'h-plain',
              type: 'heroHook',
              data: {
                title: 'مقدمة',
                durationMin: 4,
                goal: 'هدف',
                hook: 'تمهيد سريع',
              },
            },
          ],
        },
        {
          id: 'hero-with-challenge',
          title: 'تحدي البداية',
          requireInteraction: true,
          blocks: [
            {
              id: 'h-chall',
              type: 'heroHook',
              data: {
                title: 'تحدي',
                durationMin: 5,
                goal: 'هدف',
                hook: 'موقف',
                starterChallenge: {
                  prompt: 'ما توقعك؟',
                  options: [
                    { id: 'o1', text: 'توقع صحيح', isCorrect: true, feedback: 'ممتاز' },
                    { id: 'o2', text: 'توقع آخر', isCorrect: false, feedback: 'ملاحظة' },
                  ],
                },
              },
            },
          ],
        },
        {
          id: 'predict-card',
          title: 'توقع المخرجات',
          requireInteraction: true,
          blocks: [
            {
              id: 'po-1',
              type: 'predictOutput',
              data: {
                prompt: 'ماذا يطبع الكود؟',
                code: 'print(2 + 2)',
                runnable: false,
                options: [
                  { id: 'po-a', text: '4', isCorrect: true, feedback: 'صحيح' },
                  { id: 'po-b', text: '5', isCorrect: false, feedback: 'الناتج 4' },
                ],
                explanation: '2 + 2 = 4',
              },
            },
          ],
        },
        {
          id: 'end-c',
          title: 'النهاية',
          role: 'summary',
          blocks: [{ id: 'end-b', type: 'richText', data: { body: 'تم.' } }],
        },
      ],
    };

    render(
      <LessonPlayerClient
        lesson={mixedLesson}
        stationTitle="المحطة 1: التفكير الحاسوبي"
      />,
    );

    // Card 1: heroHook without starterChallenge must NOT deadlock requireInteraction
    const card1Next = await screen.findByRole('button', { name: /التالي/ });
    expect(card1Next).toBeEnabled();
    fireEvent.click(card1Next);

    // Card 2: heroHook with starterChallenge starts disabled and unlocks on click
    const card2Next = await screen.findByRole('button', { name: /التالي/ });
    expect(card2Next).toBeDisabled();
    fireEvent.click(screen.getByRole('radio', { name: 'توقع صحيح' }));
    expect(card2Next).toBeEnabled();
    fireEvent.click(card2Next);

    // Card 3: predictOutput starts disabled, unlocks even on wrong prediction (no deadlock)
    const card3Next = await screen.findByRole('button', { name: /التالي/ });
    expect(card3Next).toBeDisabled();
    fireEvent.click(screen.getByRole('radio', { name: '5' }));
    fireEvent.click(screen.getByRole('button', { name: /اكشف الإجابة والتفسير/ }));
    await waitFor(() => expect(card3Next).toBeEnabled());
  });

  it('scopes Term 2 StationClient, uses ict-prep3-media-v2 + SW media messaging, and removes Term 1 book copy', async () => {
    const cachePutSpy = vi.fn().mockResolvedValue(undefined);
    const cacheMatchSpy = vi.fn().mockResolvedValue(undefined);
    const cachesOpenSpy = vi.fn().mockResolvedValue({
      match: cacheMatchSpy,
      put: cachePutSpy,
    });
    const originalCaches = window.caches;
    Object.defineProperty(window, 'caches', {
      configurable: true,
      value: { open: cachesOpenSpy },
    });

    const postMessageSpy = vi.fn();
    const originalServiceWorker = window.navigator.serviceWorker;
    Object.defineProperty(window.navigator, 'serviceWorker', {
      configurable: true,
      value: {
        controller: { postMessage: postMessageSpy },
      },
    });

    vi.spyOn(globalThis, 'fetch').mockImplementation(
      async () => new Response('ok', { status: 200 }),
    );

    const mediaUrls = [
      '/media/infographic-10-1.png',
      'https://cdn.example.com/media/video-10-1.mp4',
    ];

    const term2Station10: StationPack = {
      ...SAMPLE_STATION,
      id: 'station-10',
      unitId: 'unit-3',
      number: 10,
      title: 'البرمجة النصية وقواعد البيانات',
      textbookPages: '',
      lessons: [
        {
          ...SAMPLE_LESSON,
          id: '10.1',
          stationId: 'station-10',
          unitId: 'unit-3',
          title: 'بناء الكلاسات في بايثون',
          cards: [],
          additionalSources: [],
          sources: [],
        },
        {
          ...SAMPLE_LESSON_2,
          id: '10.2',
          stationId: 'station-10',
          unitId: 'unit-3',
          title: 'تهيئة الكائنات',
          cards: [],
          additionalSources: [],
          sources: [],
        },
      ],
      quizBank: [],
      flashcards: [],
      mediaAssets: [],
    };

    try {
      const { container } = render(
        <StationClient
          station={term2Station10}
          unitTitle="الوحدة الثالثة"
          courseId="prep3-term2-ict"
          quizCount={16}
          mediaUrls={mediaUrls}
        />,
      );

      await waitFor(() =>
        expect(cachesOpenSpy).toHaveBeenCalledWith('ict-prep3-media-v2'),
      );
      expect(cachesOpenSpy).not.toHaveBeenCalledWith('ict-prep3-media-v1');
      expect(postMessageSpy).toHaveBeenCalledWith({
        type: 'REGISTER_MEDIA_ORIGIN',
        url: 'https://cdn.example.com/media/video-10-1.mp4',
      });

      expect(screen.getByText(/16 سؤالًا تدريبيًا/)).toBeInTheDocument();
      expect(container.textContent).not.toMatch(/أسئلة الكتاب|رسميًا/);

      // Early challenge records station_unlocked under prep3-term2-ict and shows Term 2 quiz description
      fireEvent.click(
        screen.getByRole('button', { name: /تحدَّ المحطة للفتح المبكر/ }),
      );
      await waitFor(() =>
        expect(screen.getByText(/بنك أسئلة المحطة كاملًا/)).toBeInTheDocument(),
      );
      const events = await db.learningEvents.toArray();
      expect(
        events.some(
          (e) =>
            e.type === 'station_unlocked' &&
            e.stationId === 'station-10' &&
            e.courseId === 'prep3-term2-ict',
        ),
      ).toBe(true);

      // Download station media -> uses ict-prep3-media-v2, matching SW keys, and posts CACHE_STATION_MEDIA
      fireEvent.click(
        screen.getByRole('button', { name: /تنزيل وسائط المحطة للمذاكرة بدون نت/ }),
      );
      await waitFor(() =>
        expect(screen.getByText(/تم تنزيل وسائط المحطة/)).toBeInTheDocument(),
      );
      expect(cachePutSpy).toHaveBeenCalledWith(
        '/media/infographic-10-1.png',
        expect.any(Response),
      );
      expect(cachePutSpy).toHaveBeenCalledWith(
        'https://cdn.example.com/media/video-10-1.mp4',
        expect.any(Response),
      );
      expect(postMessageSpy).toHaveBeenCalledWith({
        type: 'CACHE_STATION_MEDIA',
        urls: mediaUrls,
      });
    } finally {
      Object.defineProperty(window, 'caches', {
        configurable: true,
        value: originalCaches,
      });
      Object.defineProperty(window.navigator, 'serviceWorker', {
        configurable: true,
        value: originalServiceWorker,
      });
    }
  });

  it('records Term 2 LessonPlayerClient events under prep3-term2-ict even when localStorage active course is prep3-term1', async () => {
    window.localStorage.setItem('zaty_active_course_id', 'prep3-term1');

    const term2Lesson: LessonPack = {
      ...SAMPLE_LESSON,
      id: '10.1',
      stationId: 'station-10',
      unitId: 'unit-3',
      title: 'مقدمة الكائنات',
      cards: [
        {
          id: 't2-only',
          title: 'ملخص',
          role: 'summary',
          blocks: [{ id: 't2-r', type: 'richText', data: { body: 'درس ترم 2.' } }],
        },
      ],
      nextStep: { kind: 'lesson', targetId: '10.2', label: 'الدرس التالي' },
    };

    render(
      <LessonPlayerClient
        lesson={term2Lesson}
        stationTitle="المحطة 10: OOP"
      />,
    );

    const finishBtn = await screen.findByRole('button', { name: /إنهاء الدرس/ });
    fireEvent.click(finishBtn);
    await waitFor(() => expect(screen.getByText(/\+50 XP/)).toBeInTheDocument());

    const events = await db.learningEvents.toArray();
    expect(
      events.some(
        (e) =>
          e.type === 'lesson_completed' &&
          e.lessonId === '10.1' &&
          e.courseId === 'prep3-term2-ict',
      ),
    ).toBe(true);
  });

  it('completes StationClient media download even when navigator.serviceWorker.ready never resolves', async () => {
    const cachePutSpy = vi.fn().mockResolvedValue(undefined);
    const cacheMatchSpy = vi.fn().mockResolvedValue(undefined);
    const originalCaches = window.caches;
    const originalServiceWorker = window.navigator.serviceWorker;

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = typeof input === 'string' ? input : input instanceof Request ? input.url : String(input);
      if (url.includes('/api/auth/me')) {
        return new Response(
          JSON.stringify({ ok: true, authenticated: false, user: null }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }
      return new Response('asset-bytes', { status: 200 });
    });

    Object.defineProperty(window, 'caches', {
      configurable: true,
      value: {
        open: vi.fn().mockResolvedValue({
          match: cacheMatchSpy,
          put: cachePutSpy,
        }),
      },
    });
    Object.defineProperty(window.navigator, 'serviceWorker', {
      configurable: true,
      value: {
        controller: null,
        ready: new Promise(() => {}),
      },
    });

    try {
      render(
        <StationClient
          station={{
            id: 'station-1',
            unitId: 'unit-1',
            number: 1,
            title: 'محطة بلا SW',
            description: 'وصف',
            textbookPages: '1–5',
            access: 'free',
            status: 'ready',
            objectives: [],
            lessons: [
              { id: '1.1', title: 'درس 1', subtitle: 'فرعي', durationMin: 5, status: 'ready' },
            ],
          }}
          courseId="prep3-term1"
          quizCount={0}
          mediaUrls={['/media/infographic-1-1.png']}
        />,
      );

      fireEvent.click(
        screen.getByRole('button', { name: /تنزيل وسائط المحطة للمذاكرة بدون نت/ }),
      );

      await waitFor(
        () => expect(screen.getByText(/تم تنزيل وسائط المحطة/)).toBeInTheDocument(),
        { timeout: 1500 },
      );
      expect(cachePutSpy).toHaveBeenCalledWith(
        '/media/infographic-1-1.png',
        expect.any(Response),
      );
    } finally {
      Object.defineProperty(window, 'caches', {
        configurable: true,
        value: originalCaches,
      });
      Object.defineProperty(window.navigator, 'serviceWorker', {
        configurable: true,
        value: originalServiceWorker,
      });
    }
  });
});
