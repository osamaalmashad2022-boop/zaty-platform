import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import HomePage from '@/app/page';
import LessonPage from '@/app/lesson/[courseId]/[lessonId]/page';
import ExamPage from '@/app/exam/page';
import ReviewPage from '@/app/review/page';
import ProgressPage from '@/app/progress/page';
import {
  COURSE_CATALOG,
  getAllLessons,
  getCourseMediaAssets,
  getExamBankForCourse,
  getFlashcardsForCourse,
} from '@/content';
import { cleanupBrowserState, resetBrowserState } from '../helpers/domHarness';
import {
  createTempSqliteDb,
  installApiFetchBridge,
  type ApiFetchBridge,
  type TempDbContext,
} from '../helpers/dbHarness';

let mockPathname = '/';
let mockSearchParams = new URLSearchParams();

vi.mock('next/navigation', async () => {
  const actual = await vi.importActual<typeof import('next/navigation')>('next/navigation');
  return {
    ...actual,
    usePathname: () => mockPathname,
    useRouter: () => ({
      push: vi.fn(),
      replace: vi.fn(),
      prefetch: vi.fn(),
    }),
    useSearchParams: () => mockSearchParams,
  };
});

vi.mock('@sentry/nextjs', () => ({
  captureException: vi.fn(),
}));

const DIACRITICS_TATWEEL_RE = /[\u064B-\u065F\u0670\u0640]/g;
const BANNED_PROCLITIC_SRC =
  '(?:[\u0648\u0641]?(?:[\u0628\u0643\u0644]\u0627\u0644|\u0644\u0644|\u0627\u0644|[\u0628\u0643\u0644])?)';
const BANNED_PRON_SRC =
  '(?:\u0647\u0645\u0627|\u0647\u0645|\u0647\u0646|\u0643\u0645\u0627|\u0643\u0645|\u0643\u0646|\u0646\u0627|\u0647\u0627|\u0647|\u0643|\u064a)';
const BANNED_TA_PRON_SRC = `\u062a${BANNED_PRON_SRC}`;
const BANNED_END_SRC = `(?:\u062a\u0627\u0646|\u062a\u064a\u0646|\u0627\u062a|\u0627\u0646|\u064a\u0646|\u0648\u0646|\u0648|\u0629|\u0627)?${BANNED_PRON_SRC}?`;
const BANNED_TERM_RE = new RegExp(
  `(?:^|[^\u0621-\u064A])${BANNED_PROCLITIC_SRC}(?:\u0637\u0627\u0644\u0628(?:${BANNED_TA_PRON_SRC}|${BANNED_END_SRC})|\u0637\u0644\u0627\u0628${BANNED_PRON_SRC}?|\u062a\u0644\u0645\u064a\u0630(?:${BANNED_TA_PRON_SRC}|${BANNED_END_SRC})|\u062a\u0644\u0627\u0645\u064a\u0630${BANNED_PRON_SRC}?|\u062a\u0644\u0627\u0645\u0630(?:\u0629|${BANNED_TA_PRON_SRC}))(?:$|[^\u0621-\u064A])`,
);
const BANNED_TERM_EXEMPT_PATRONYMIC_RE =
  /\u0639\u0644\u064a\s+\u0628\u0646\s+(?:\u0623|\u0627)\u0628\u064a\s+\u0637\u0627\u0644\u0628/g;
const EXCLUDED_UI_RE = /XP|تسجيل الدخول|إنشاء حساب|كود التفعيل|سلسلة الأيام/;

function normalizeForBannedTermCheck(text: string): string {
  return text.replace(DIACRITICS_TATWEEL_RE, '').replace(BANNED_TERM_EXEMPT_PATRONYMIC_RE, '');
}

function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getSpacedBodyText(): string {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const parts: string[] = [];
  let current = walker.nextNode();
  while (current) {
    if (current.textContent) parts.push(current.textContent);
    current = walker.nextNode();
  }
  return parts.join(' ');
}

interface CourseRouteE2eSpec {
  courseId:
    | 'prep3-term1-math'
    | 'prep3-term1-social'
    | 'prep3-term1-arabic'
    | 'prep3-term1-english';
  mediaPrefix: 'math' | 'social' | 'arabic' | 'english';
  expectedLessonCount: number;
  expectedExamCount: number;
  expectedFlashcardCount: number;
  expectedMediaCount: number;
  unitHeadings: string[];
  requireKatexOnLessons?: boolean;
  forbidDollarSign?: boolean;
  requireMediaOnEveryLesson?: boolean;
  expectedCaptionLang?: 'ar' | 'en';
  expectedInfographicCount?: number;
  expectedAudioCount?: number;
  expectedVideoCount?: number;
}

async function verifyCourseRoutesEndToEnd(spec: CourseRouteE2eSpec): Promise<void> {
  const requireMediaOnEveryLesson = spec.requireMediaOnEveryLesson ?? true;
  const lessons = getAllLessons(spec.courseId);
  expect(lessons).toHaveLength(spec.expectedLessonCount);
  expect(getCourseMediaAssets(spec.courseId)).toHaveLength(spec.expectedMediaCount);

  mockPathname = '/';
  mockSearchParams = new URLSearchParams(`course=${spec.courseId}`);
  const homeRendered = render(<HomePage />);
  await waitFor(() => {
    expect(screen.getByRole('link', { name: /ابدأ الدرس الأول/ })).toHaveAttribute(
      'href',
      `/lesson/${spec.courseId}/${lessons[0]!.id}`,
    );
  });
  for (const unitTitle of spec.unitHeadings) {
    expect(
      screen.getByRole('heading', { level: 2, name: new RegExp(escapeRegex(unitTitle)) }),
    ).toBeInTheDocument();
  }
  for (const lesson of lessons) {
    const lessonHref = `/lesson/${spec.courseId}/${lesson.id}`;
    const lessonLinks = Array.from(
      homeRendered.container.querySelectorAll(`a[href="${lessonHref}"]`),
    );
    expect(
      lessonLinks.some((a) => a.textContent?.includes(lesson.title)),
      `Missing card link for ${lessonHref} (${lesson.title})`,
    ).toBe(true);
  }
  if (!requireMediaOnEveryLesson) {
    const coverImgs = homeRendered.container.querySelectorAll(
      `img[src^="/media/${spec.mediaPrefix}/"]`,
    );
    expect(coverImgs.length).toBe(lessons.length);
  }
  expect(homeRendered.container.querySelectorAll('img[src=""]').length).toBe(0);
  expect(document.body.textContent).not.toMatch(EXCLUDED_UI_RE);
  expect(normalizeForBannedTermCheck(getSpacedBodyText())).not.toMatch(BANNED_TERM_RE);
  homeRendered.unmount();

  let seenInfographics = 0;
  let seenAudioPlayers = 0;
  let seenVideoPlayers = 0;

  mockSearchParams = new URLSearchParams();
  for (const lesson of lessons) {
    mockPathname = `/lesson/${spec.courseId}/${lesson.id}`;
    const el = await LessonPage({
      params: Promise.resolve({
        courseId: spec.courseId,
        lessonId: lesson.id,
      }),
    });
    const assertMountedSectionClean = () => {
      const spacedText = getSpacedBodyText();
      if (spec.forbidDollarSign) {
        expect(spacedText).not.toContain('$');
      }
      expect(spacedText).not.toMatch(/Export\s+[ABC]\b|Mindsmith/i);
      expect(normalizeForBannedTermCheck(spacedText)).not.toMatch(BANNED_TERM_RE);
      expect(document.body.textContent).not.toMatch(EXCLUDED_UI_RE);
    };

    const lessonRendered = render(el);
    await waitFor(() => {
      expect(screen.getByText(`القسم 1 من ${lesson.sections.length}`)).toBeInTheDocument();
    });
    expect(
      screen.getAllByRole('link', { name: /العودة للمكتبة|المكتبة/ })[0],
    ).toHaveAttribute('href', `/?course=${spec.courseId}`);
    expect(lessonRendered.container.querySelectorAll('img[src=""]').length).toBe(0);
    assertMountedSectionClean();

    // Jump to core instruction section when KaTeX is required, then to final reviewMap section
    const nav = await screen.findByRole('navigation', { name: 'أقسام الدرس' });
    const sectionBtns = nav.querySelectorAll('button');
    expect(sectionBtns).toHaveLength(lesson.sections.length);
    if (spec.requireKatexOnLessons && sectionBtns.length > 1) {
      fireEvent.click(sectionBtns[1]!);
      await waitFor(() => {
        expect(
          screen.getByText(`القسم 2 من ${lesson.sections.length}`),
        ).toBeInTheDocument();
      });
      expect(
        lessonRendered.container.querySelectorAll('.katex').length,
        `Missing rendered KaTeX in ${lesson.id} section 2`,
      ).toBeGreaterThan(0);
      assertMountedSectionClean();
    }

    if (requireMediaOnEveryLesson) {
      fireEvent.click(sectionBtns[sectionBtns.length - 1]!);
      await waitFor(() => {
        expect(
          screen.getByText(`القسم ${lesson.sections.length} من ${lesson.sections.length}`),
        ).toBeInTheDocument();
      });
      const infographicImg = lessonRendered.container.querySelector(
        `img[src^="/media/${spec.mediaPrefix}/"][src$=".png"]`,
      );
      expect(infographicImg, `Missing infographic image in ${lesson.id}`).not.toBeNull();
      const audioEl = lessonRendered.container.querySelector(
        `audio[src^="/media/${spec.mediaPrefix}/"][src$=".mp3"]`,
      );
      expect(audioEl, `Missing audio summary in ${lesson.id}`).not.toBeNull();
      const trackEl = lessonRendered.container.querySelector(
        `track[src^="/media/${spec.mediaPrefix}/"][src$=".vtt"]`,
      );
      expect(trackEl, `Missing VTT track in ${lesson.id}`).not.toBeNull();
      assertMountedSectionClean();
    } else {
      for (let si = 0; si < lesson.sections.length; si += 1) {
        const sec = lesson.sections[si]!;
        const hasMediaOrImg = sec.tiles.some(
          (t) => t.type === 'imageTile' || t.type === 'mediaPlayer',
        );
        if (!hasMediaOrImg) continue;
        if (si > 0) {
          fireEvent.click(sectionBtns[si]!);
          await waitFor(() => {
            expect(
              screen.getByText(`القسم ${si + 1} من ${lesson.sections.length}`),
            ).toBeInTheDocument();
          });
        }
        for (const tile of sec.tiles) {
          if (tile.type === 'imageTile') {
            const imgEl = lessonRendered.container.querySelector(
              `img[src="/media/${tile.data.src}"]`,
            );
            expect(imgEl, `Missing infographic ${tile.data.src} in ${lesson.id}`).not.toBeNull();
            seenInfographics += 1;
          } else if (tile.type === 'mediaPlayer') {
            if (tile.data.kind === 'audio') {
              const audioEl = lessonRendered.container.querySelector(
                `audio[src="/media/${tile.data.src}"]`,
              );
              expect(audioEl, `Missing audio ${tile.data.src} in ${lesson.id}`).not.toBeNull();
              seenAudioPlayers += 1;
            } else {
              const videoEl = lessonRendered.container.querySelector(
                `video[src="/media/${tile.data.src}"]`,
              );
              expect(videoEl, `Missing video ${tile.data.src} in ${lesson.id}`).not.toBeNull();
              seenVideoPlayers += 1;
            }
            if (tile.data.vttSrc) {
              const trackEl = lessonRendered.container.querySelector(
                `track[src="/media/${tile.data.vttSrc}"]`,
              );
              expect(trackEl, `Missing track ${tile.data.vttSrc} in ${lesson.id}`).not.toBeNull();
              if (spec.expectedCaptionLang) {
                expect(trackEl).toHaveAttribute('srclang', spec.expectedCaptionLang);
              }
            }
          }
        }
        assertMountedSectionClean();
      }
    }

    lessonRendered.unmount();
  }

  if (spec.expectedInfographicCount !== undefined) {
    expect(seenInfographics).toBe(spec.expectedInfographicCount);
  }
  if (spec.expectedAudioCount !== undefined) {
    expect(seenAudioPlayers).toBe(spec.expectedAudioCount);
  }
  if (spec.expectedVideoCount !== undefined) {
    expect(seenVideoPlayers).toBe(spec.expectedVideoCount);
  }

  const examBank = getExamBankForCourse(spec.courseId);
  expect(examBank).toHaveLength(spec.expectedExamCount);
  mockPathname = '/exam';
  mockSearchParams = new URLSearchParams(`course=${spec.courseId}`);
  const examRendered = render(<ExamPage />);
  await waitFor(() => {
    expect(
      screen.getByRole('heading', { level: 1, name: /الاختبار الشامل للمنهج/ }),
    ).toBeInTheDocument();
  });
  expect(
    screen.getByText(new RegExp(`${spec.expectedExamCount} سؤالًا موضوعيًا`)),
  ).toBeInTheDocument();
  expect(document.body.textContent).not.toMatch(EXCLUDED_UI_RE);
  expect(normalizeForBannedTermCheck(getSpacedBodyText())).not.toMatch(BANNED_TERM_RE);
  examRendered.unmount();

  const flashcards = getFlashcardsForCourse(spec.courseId);
  expect(flashcards).toHaveLength(spec.expectedFlashcardCount);
  mockPathname = '/review';
  mockSearchParams = new URLSearchParams(`course=${spec.courseId}`);
  const reviewRendered = render(<ReviewPage />);
  await waitFor(() => {
    expect(
      screen.getByRole('heading', { level: 1, name: /المراجعة بالبطاقات/ }),
    ).toBeInTheDocument();
  });
  expect(
    screen.getByRole('button', { name: `الكل (${spec.expectedFlashcardCount})` }),
  ).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /^الوحدة ١ \(/ })).toBeInTheDocument();
  const escapedFirstLessonTitle = escapeRegex(lessons[0]!.title);
  expect(
    screen.getByRole('button', {
      name: new RegExp(`و1 · د${lessons[0]!.order}: ${escapedFirstLessonTitle}`),
    }),
  ).toBeInTheDocument();
  expect(document.body.textContent).not.toMatch(EXCLUDED_UI_RE);
  expect(normalizeForBannedTermCheck(getSpacedBodyText())).not.toMatch(BANNED_TERM_RE);
  reviewRendered.unmount();

  mockPathname = '/progress';
  mockSearchParams = new URLSearchParams(`course=${spec.courseId}`);
  const progressRendered = render(<ProgressPage />);
  await waitFor(() => {
    expect(
      screen.getByRole('heading', { level: 1, name: /حفظ التقدم والأوفلاين/ }),
    ).toBeInTheDocument();
  });
  expect(
    screen.getByText(new RegExp(`\\(${spec.expectedMediaCount} ملفًا\\)`)),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: /تنزيل وسائط الكورس للمذاكرة بدون نت/ }),
  ).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /تنزيل وسائط الوحدة ١/ })).toBeInTheDocument();
  expect(document.body.textContent).not.toMatch(EXCLUDED_UI_RE);
  expect(normalizeForBannedTermCheck(getSpacedBodyText())).not.toMatch(BANNED_TERM_RE);
  progressRendered.unmount();
}

describe('Tier 1 — FG1: Dynamic Multi-Subject Catalog, Science & ICT Unit 1 Routes & Mindsmith Shell', () => {
  let dbCtx: TempDbContext;
  let apiBridge: ApiFetchBridge;

  beforeEach(async () => {
    mockPathname = '/';
    mockSearchParams = new URLSearchParams();
    await resetBrowserState();
    dbCtx = await createTempSqliteDb();
    apiBridge = installApiFetchBridge();
  });

  afterEach(async () => {
    apiBridge.restore();
    dbCtx.cleanup();
    await cleanupBrowserState();
  });

  it('T1.1.1: HomePage renders Science Unit 1 (3 lessons) and live ICT Unit 1 catalog topology without XP/login UI', async () => {
    render(<HomePage />);

    await waitFor(() => {
      expect(screen.getByRole('link', { name: /ابدأ الدرس الأول/ })).toHaveAttribute(
        'href',
        '/lesson/prep3-term1-science/sci-p3t1-u1-l1',
      );
    });

    // Dynamic course manifest checks
    expect(COURSE_CATALOG).toHaveLength(6);
    expect(COURSE_CATALOG.find((c) => c.id === 'prep3-term1-science')?.status).toBe('available');
    expect(COURSE_CATALOG.find((c) => c.id === 'prep3-term1-ict')).toMatchObject({
      status: 'available',
      badgeText: 'المنهج كامل',
      unitsCount: 2,
      lessonsCount: 9,
      quizCount: 72,
      packId: 'prep3-term1-ict',
    });

    expect(screen.getAllByText('العلوم (الترم الأول)').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('التكنولوجيا (ICT)').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('link', { name: /التكنولوجيا \(ICT\)/ })).toHaveAttribute(
      'href',
      '/?course=prep3-term1-ict',
    );
    expect(screen.queryByText('المرحلة ٢')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /الرياضيات/ })).toHaveAttribute(
      'href',
      '/?course=prep3-term1-math',
    );
    expect(COURSE_CATALOG.find((c) => c.id === 'prep3-term1-math')).toMatchObject({
      status: 'available',
      badgeText: 'المنهج كامل',
      unitsCount: 4,
      lessonsCount: 15,
      quizCount: 114,
      packId: 'prep3-term1-math',
    });
    expect(screen.getByRole('link', { name: /الدراسات الاجتماعية/ })).toHaveAttribute(
      'href',
      '/?course=prep3-term1-social',
    );
    expect(COURSE_CATALOG.find((c) => c.id === 'prep3-term1-social')).toMatchObject({
      status: 'available',
      badgeText: 'المنهج كامل',
      unitsCount: 4,
      lessonsCount: 11,
      quizCount: 120,
      packId: 'prep3-term1-social',
    });
    expect(screen.getByRole('link', { name: /اللغة العربية/ })).toHaveAttribute(
      'href',
      '/?course=prep3-term1-arabic',
    );
    expect(COURSE_CATALOG.find((c) => c.id === 'prep3-term1-arabic')).toMatchObject({
      status: 'available',
      badgeText: 'المنهج كامل',
      unitsCount: 3,
      lessonsCount: 12,
      quizCount: 90,
      packId: 'prep3-term1-arabic',
    });
    expect(screen.getByRole('link', { name: /اللغة الإنجليزية/ })).toHaveAttribute(
      'href',
      '/?course=prep3-term1-english',
    );
    expect(COURSE_CATALOG.find((c) => c.id === 'prep3-term1-english')).toMatchObject({
      status: 'available',
      badgeText: 'المنهج كامل',
      unitsCount: 6,
      lessonsCount: 39,
      quizCount: 180,
      packId: 'prep3-term1-english',
    });
    expect(screen.getByRole('heading', { name: /التفاعلات الكيميائية وآثارها البيئية/ })).toBeInTheDocument();

    for (const lesson of getAllLessons('prep3-term1-science')) {
      expect(
        screen.getByRole('link', { name: new RegExp(lesson.title) }),
      ).toHaveAttribute('href', `/lesson/prep3-term1-science/${lesson.id}`);
    }

    expect(document.body.textContent).not.toMatch(/XP|تسجيل الدخول|كود التفعيل|سلسلة الأيام/);
  });

  it('T1.1.2: LessonPage renders standalone MindsmithLessonPlayer for all Science lessons with open navigation', async () => {
    const lessons = getAllLessons('prep3-term1-science');
    expect(lessons.length).toBeGreaterThanOrEqual(3);

    for (const lesson of lessons) {
      mockPathname = `/lesson/prep3-term1-science/${lesson.id}`;
      const el = await LessonPage({
        params: Promise.resolve({
          courseId: 'prep3-term1-science',
          lessonId: lesson.id,
        }),
      });
      const { unmount } = render(el);
      await waitFor(() => {
        expect(screen.getByText(`القسم 1 من ${lesson.sections.length}`)).toBeInTheDocument();
      });
      expect(screen.getAllByRole('link', { name: /العودة للمكتبة|المكتبة/ })[0]).toHaveAttribute(
        'href',
        '/',
      );
      unmount();
    }
  });

  it('T1.1.3: ExamPage, ReviewPage, and ProgressPage render multi-unit Science pools cleanly in RTL without login or XP UI', async () => {
    const expectedExamCount = getExamBankForCourse('prep3-term1-science').length;
    mockPathname = '/exam';
    const { unmount: unmountExam } = render(<ExamPage />);
    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: /اختبار الوحدة الأولى الشامل|الاختبار الشامل للوحدتين|الاختبار الشامل للمنهج/,
        }),
      ).toBeInTheDocument();
    });
    expect(screen.getByText(new RegExp(`${expectedExamCount} سؤالًا موضوعيًا`))).toBeInTheDocument();
    unmountExam();

    mockPathname = '/review';
    const { unmount: unmountReview } = render(<ReviewPage />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /المراجعة بالبطاقات/ })).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: /الكل \(/ })).toBeInTheDocument();
    unmountReview();

    mockPathname = '/progress';
    render(<ProgressPage />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /حفظ التقدم والأوفلاين/ })).toBeInTheDocument();
    });
    expect(
      screen.getByRole('button', { name: /تنزيل وسائط الكورس للمذاكرة بدون نت/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /تنزيل وسائط الوحدة ١/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /تصدير كود التقدّم/ })).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/تسجيل الدخول|إنشاء حساب|كود التفعيل/);
  });

  it('T1.1.4: ICT Units 1–2 lessons (9 lessons), HomePage, ExamPage, and ReviewPage render cleanly via ?course=prep3-term1-ict with zero broken images or banned/XP UI', async () => {
    mockPathname = '/';
    mockSearchParams = new URLSearchParams('course=prep3-term1-ict');
    const homeRendered = render(<HomePage />);
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /ابدأ الدرس الأول/ })).toHaveAttribute(
        'href',
        '/lesson/prep3-term1-ict/ict-p3t1-u1-l1',
      );
    });
    expect(
      screen.getByRole('heading', { name: /الذكاء الاصطناعي ولغات البرمجة/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /الذكاء الاصطناعي والأمن السيبراني/ }),
    ).toBeInTheDocument();
    expect(homeRendered.container.querySelectorAll('img[src=""]').length).toBe(0);

    const ictLessons = getAllLessons('prep3-term1-ict');
    expect(ictLessons).toHaveLength(9);
    for (const lesson of ictLessons) {
      const escapedTitle = escapeRegex(lesson.title);
      expect(
        screen.getByRole('link', { name: new RegExp(escapedTitle) }),
      ).toHaveAttribute('href', `/lesson/prep3-term1-ict/${lesson.id}`);
    }
    expect(document.body.textContent).not.toMatch(EXCLUDED_UI_RE);
    expect(normalizeForBannedTermCheck(getSpacedBodyText())).not.toMatch(BANNED_TERM_RE);
    homeRendered.unmount();

    mockSearchParams = new URLSearchParams();
    for (const lesson of ictLessons) {
      mockPathname = `/lesson/prep3-term1-ict/${lesson.id}`;
      const el = await LessonPage({
        params: Promise.resolve({
          courseId: 'prep3-term1-ict',
          lessonId: lesson.id,
        }),
      });
      const lessonRendered = render(el);
      await waitFor(() => {
        expect(screen.getByText(`القسم 1 من ${lesson.sections.length}`)).toBeInTheDocument();
      });
      expect(
        screen.getAllByRole('link', { name: /العودة للمكتبة|المكتبة/ })[0],
      ).toHaveAttribute('href', '/?course=prep3-term1-ict');
      expect(lessonRendered.container.querySelectorAll('img[src=""]').length).toBe(0);
      expect(document.body.textContent).not.toMatch(EXCLUDED_UI_RE);
      expect(normalizeForBannedTermCheck(getSpacedBodyText())).not.toMatch(BANNED_TERM_RE);
      lessonRendered.unmount();
    }

    const expectedIctExamCount = getExamBankForCourse('prep3-term1-ict').length;
    expect(expectedIctExamCount).toBe(72);
    mockPathname = '/exam';
    mockSearchParams = new URLSearchParams('course=prep3-term1-ict');
    const examRendered = render(<ExamPage />);
    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: /اختبار الوحدة الأولى الشامل|الاختبار الشامل للوحدتين|الاختبار الشامل للمنهج/,
        }),
      ).toBeInTheDocument();
    });
    expect(
      screen.getByText(new RegExp(`${expectedIctExamCount} سؤالًا موضوعيًا`)),
    ).toBeInTheDocument();
    expect(examRendered.container.querySelectorAll('img[src=""]').length).toBe(0);
    expect(document.body.textContent).not.toMatch(EXCLUDED_UI_RE);
    expect(normalizeForBannedTermCheck(getSpacedBodyText())).not.toMatch(BANNED_TERM_RE);
    examRendered.unmount();

    const expectedFlashcardCount = getFlashcardsForCourse('prep3-term1-ict').length;
    mockPathname = '/review';
    mockSearchParams = new URLSearchParams('course=prep3-term1-ict');
    const reviewRendered = render(<ReviewPage />);
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 1, name: /المراجعة بالبطاقات/ }),
      ).toBeInTheDocument();
    });
    expect(
      screen.getByRole('button', { name: `الكل (${expectedFlashcardCount})` }),
    ).toBeInTheDocument();
    expect(screen.getByText('التفكير الحاسوبي')).toBeInTheDocument();
    expect(reviewRendered.container.querySelectorAll('img[src=""]').length).toBe(0);
    expect(document.body.textContent).not.toMatch(EXCLUDED_UI_RE);
    expect(normalizeForBannedTermCheck(getSpacedBodyText())).not.toMatch(BANNED_TERM_RE);
    reviewRendered.unmount();
  });

  it('T1.1.5: Math Units 1–4 (15 lessons with NotebookLM infographic, audio/VTT & 4 unit explainer videos), HomePage, ExamPage, ReviewPage, and ProgressPage render cleanly via ?course=prep3-term1-math', async () => {
    await verifyCourseRoutesEndToEnd({
      courseId: 'prep3-term1-math',
      mediaPrefix: 'math',
      expectedLessonCount: 15,
      expectedExamCount: 114,
      expectedFlashcardCount: 106,
      expectedMediaCount: 109,
      unitHeadings: [
        'الأعداد والعمليات عليها',
        'الجبر',
        'الهندسة',
        'الإحصاء',
      ],
      requireKatexOnLessons: true,
    });
  }, 30000);

  it('T1.1.6: Social Studies Units 1–4 (11 lessons with NotebookLM infographic, audio/VTT & 4 unit explainer videos), HomePage, ExamPage, ReviewPage, and ProgressPage render cleanly via ?course=prep3-term1-social', async () => {
    await verifyCourseRoutesEndToEnd({
      courseId: 'prep3-term1-social',
      mediaPrefix: 'social',
      expectedLessonCount: 11,
      expectedExamCount: 120,
      expectedFlashcardCount: 114,
      expectedMediaCount: 84,
      unitHeadings: [
        'الملامح الطبيعية والحضارية لقارات العالم الجديد',
        'مصر في عصر «محمد علي» وخلفائه',
        'النُّظُم البيئية والتغير المناخي',
        'الحركة الوطنية في مواجهة الاحتلال البريطاني',
      ],
      forbidDollarSign: true,
    });
  }, 30000);

  it('T1.1.7: Arabic Units 1–3 (12 lessons with covers, L1/L4 audio+VTT, L2/L3 infographics & L4 explainer videos), HomePage, ExamPage, ReviewPage, and ProgressPage render cleanly via ?course=prep3-term1-arabic', async () => {
    await verifyCourseRoutesEndToEnd({
      courseId: 'prep3-term1-arabic',
      mediaPrefix: 'arabic',
      expectedLessonCount: 12,
      expectedExamCount: 90,
      expectedFlashcardCount: 98,
      expectedMediaCount: 42,
      unitHeadings: [
        'قِيَمٌ تَحْمِي شَبَابَنَا',
        'نَحْوَ تَفْكِيرٍ سَلِيمٍ',
        'أَنَا وَالْمُسْتَقْبَلُ',
      ],
      forbidDollarSign: true,
      requireMediaOnEveryLesson: false,
      expectedCaptionLang: 'ar',
      expectedInfographicCount: 6,
      expectedAudioCount: 9,
      expectedVideoCount: 3,
    });
  }, 30000);

  it('T1.1.8: English Units 1–6 (39 lessons incl. Start Smart & Review 1–2 with unit covers, listening audio+VTT, L6 infographics & explainer videos), HomePage, ExamPage, ReviewPage, and ProgressPage render cleanly via ?course=prep3-term1-english', async () => {
    await verifyCourseRoutesEndToEnd({
      courseId: 'prep3-term1-english',
      mediaPrefix: 'english',
      expectedLessonCount: 39,
      expectedExamCount: 180,
      expectedFlashcardCount: 175,
      expectedMediaCount: 46,
      unitHeadings: [
        'Personal Identity (مع Start Smart)',
        'Communication with Family and Friends',
        'Artificial Intelligence + Review 1',
        'Screen Time',
        'Design Thinking',
        'Why Do We Like Stories? + Review 2',
      ],
      forbidDollarSign: true,
      requireMediaOnEveryLesson: false,
      expectedCaptionLang: 'en',
      expectedInfographicCount: 6,
      expectedAudioCount: 11,
      expectedVideoCount: 6,
    });
  }, 60000);
});
