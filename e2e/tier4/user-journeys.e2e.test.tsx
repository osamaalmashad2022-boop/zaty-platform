import '@testing-library/jest-dom/vitest';
import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppShell } from '@/components/layout/AppShell';
import ExamPage from '@/app/exam/page';
import HomePage from '@/app/page';
import LessonPage from '@/app/lesson/[lessonId]/page';
import ProgressPage from '@/app/progress/page';
import ReviewPage from '@/app/review/page';
import StationQuizPage from '@/app/station/[stationId]/quiz/page';
import { LessonPlayerClient } from '@/app/_components/LessonPlayerClient';
import { StationClient } from '@/app/_components/StationClient';
import { getLessonById, getStationById } from '@/content';
import { ACTIVE_COURSE_STORAGE_KEY } from '@/content/catalog';
import { db } from '@/lib/storage/db';
import { getLearnerStats, recordLessonCompleted } from '@/lib/storage/progress';
import { syncProgressWithCloud } from '@/lib/sync/cloudSync';
import {
  createTempSqliteDb,
  installApiFetchBridge,
  type ApiFetchBridge,
  type TempDbContext,
} from '../helpers/dbHarness';
import {
  cleanupBrowserState,
  resetBrowserState,
  setNavigatorOnline,
} from '../helpers/domHarness';
import { installSkulptWorkerPolyfill } from '../helpers/skulptHarness';
import { createSwHarness, installBrowserSwBridge } from '../helpers/swHarness';

vi.mock('@sentry/nextjs', () => ({
  captureException: vi.fn(),
}));

describe('Tier 4 — Real-World End-to-End User Journeys (5 Scenarios)', () => {
  let dbCtx: TempDbContext;
  let apiBridge: ApiFetchBridge;
  let restoreWorker: (() => void) | null = null;

  beforeEach(async () => {
    await resetBrowserState();
    dbCtx = await createTempSqliteDb();
    apiBridge = installApiFetchBridge();
  });

  afterEach(async () => {
    restoreWorker?.();
    restoreWorker = null;
    apiBridge.restore();
    dbCtx.cleanup();
    vi.unstubAllEnvs();
    await cleanupBrowserState();
  });

  it('Journey 1: Term 1 new learner onboarding -> Station offline cache -> Lesson 1.1 completion -> Station 1 quiz -> badges & SL1 backup restore', async () => {
    // 1. HomePage greets new learner with first lesson CTA
    const { unmount: unmountHome } = render(<HomePage />);
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /ابدأ الدرس الأول/ })).toHaveAttribute(
        'href',
        '/lesson/1.1',
      );
    });
    unmountHome();

    // 2. Station 1 caches offline media into ict-prep3-media-v2
    const s1 = getStationById('station-1')!;
    const sw = createSwHarness({
      origin: window.location.origin,
      fetchImpl: async () =>
        new Response('media-ok', {
          status: 200,
          headers: { 'Content-Type': 'video/mp4', 'Content-Length': '8' },
        }),
    });
    const restoreSw = installBrowserSwBridge(sw);
    try {
      apiBridge.restore();
      apiBridge = installApiFetchBridge({
        fallbackFetch: async () =>
          new Response('media-ok', {
            status: 200,
            headers: { 'Content-Type': 'video/mp4', 'Content-Length': '8' },
          }),
      });

      const { unmount: unmountStation } = render(
        <StationClient
          station={{
            id: s1.id,
            unitId: s1.unitId,
            number: s1.number,
            title: s1.title,
            description: s1.description,
            textbookPages: s1.textbookPages,
            access: s1.access,
            status: s1.status,
            objectives: s1.objectives,
            mediaAssets: ['/media/video-1-1.mp4'],
            lessons: s1.lessons.map((l) => ({
              id: l.id,
              title: l.title,
              durationMin: l.durationMin,
              status: l.status,
            })),
          }}
          courseId="prep3-term1"
          quizCount={s1.quizBank.length}
          mediaUrls={['/media/video-1-1.mp4']}
        />,
      );
      try {
        fireEvent.click(
          await screen.findByRole('button', { name: /تنزيل وسائط المحطة للمذاكرة بدون نت/ }),
        );
        await waitFor(() => {
          expect(screen.getByText(/تم تنزيل وسائط المحطة/)).toBeInTheDocument();
        });
        await sw.flushSwMessages();
      } finally {
        unmountStation();
      }
    } finally {
      restoreSw();
    }

    // 3. Complete Lesson 1.1 hero + summary cards via LessonPlayerClient
    const l11 = getLessonById('1.1')!;
    const heroCard = l11.cards[0]!;
    const summaryCard = l11.cards[l11.cards.length - 1]!;
    const { unmount: unmountLesson } = render(
      <LessonPlayerClient
        lesson={{ ...l11, cards: [heroCard, summaryCard] }}
        stationTitle="المحطة 1"
        courseId="prep3-term1"
      />,
    );
    const nextBtn = await screen.findByRole('button', { name: /التالي/ });
    if (heroCard.blocks[0]?.type === 'heroHook' && heroCard.blocks[0].data.starterChallenge) {
      fireEvent.click(
        screen.getByRole('radio', { name: heroCard.blocks[0].data.starterChallenge.options[0]!.text }),
      );
    }
    fireEvent.click(nextBtn);
    fireEvent.click(screen.getByRole('button', { name: /إنهاء الدرس/ }));
    await waitFor(() => expect(screen.getByText(/\+50 XP/)).toBeInTheDocument());
    unmountLesson();

    // 4. Submit Station 1 Quiz
    const quizEl = await StationQuizPage({ params: Promise.resolve({ stationId: 'station-1' }) });
    const { unmount: unmountQuiz } = render(quizEl);
    fireEvent.click(screen.getByRole('button', { name: /تسليم الاختبار/ }));
    await waitFor(() => expect(screen.getByText(/نتيجتك:/)).toBeInTheDocument());
    unmountQuiz();

    // 5. Verify badges & SL1 export/import round-trip on ProgressPage
    const { unmount: unmountProgress } = render(<ProgressPage />);
    await waitFor(() => expect(screen.getByText('بداية المبرمج')).toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: /نسخ كود التقدم/ }));
    const exportBox = (await screen.findByLabelText(/كود التقدم الاحتياطي/)) as HTMLTextAreaElement;
    const backup = exportBox.value;
    expect(backup.startsWith('SL1:')).toBe(true);
    unmountProgress();

    await db.delete();
    await db.open();
    render(<ProgressPage />);
    const importBox = await screen.findByLabelText(/استعادة التقدم من كود محفوظ/);
    fireEvent.change(importBox, { target: { value: backup } });
    fireEvent.click(screen.getByRole('button', { name: /استعادة التقدم/ }));
    await waitFor(() => expect(screen.getByText(/تمت استعادة/)).toBeInTheDocument());
    expect((await getLearnerStats(db, { courseId: 'prep3-term1' })).completedLessonIds).toContain(
      '1.1',
    );
  });

  it('Journey 2: Term 2 Station 11 VFS open() lab (fail -> friction -> pass) -> register with consent -> SQLite sync -> fresh device restore', async () => {
    restoreWorker = installSkulptWorkerPolyfill();
    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'prep3-term2-ict');

    // 1. Play 11.1 fillLine card: intentional fail then real Skulpt VFS pass
    const l111 = getLessonById('11.1')!;
    const fillCard = l111.cards.find((c) => c.id === '11.1-c6')!;
    const summaryCard = l111.cards[l111.cards.length - 1]!;
    const { unmount: unmountLesson } = render(
      <LessonPlayerClient
        lesson={{ ...l111, cards: [fillCard, summaryCard] }}
        stationTitle="المحطة 11"
        courseId="prep3-term2-ict"
      />,
    );

    const nextBtn = await screen.findByRole('button', { name: /التالي/ });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => expect(screen.getByText(/لم يطابق ✗/)).toBeInTheDocument());
    expect(nextBtn).toBeDisabled();

    fireEvent.change(screen.getByLabelText('محرر كود Python'), {
      target: {
        value: 'f = open("notes.txt", "r")\ncontent = f.read()\nprint(content)\nf.close()',
      },
    });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => expect(nextBtn).toBeEnabled());
    fireEvent.click(nextBtn);
    fireEvent.click(screen.getByRole('button', { name: /إنهاء الدرس/ }));
    await waitFor(() => expect(screen.getByText(/\+50 XP/)).toBeInTheDocument());
    unmountLesson();

    // 2. Register on ProgressPage (with Law 151/2020 consent) -> automatically syncs Term 2 progress to SQLite
    const { unmount: unmountProg1 } = render(<ProgressPage />);
    fireEvent.click(await screen.findByRole('tab', { name: /إنشاء حساب جديد/ }));
    fireEvent.change(screen.getByLabelText(/اسم المتعلم/), { target: { value: 'ياسين' } });
    fireEvent.change(screen.getByLabelText(/البريد الإلكتروني/), {
      target: { value: 'yassin-t2@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/كلمة المرور/), { target: { value: 'Pass#111' } });
    fireEvent.click(screen.getByRole('checkbox', { name: /أقر بموافقة ولي الأمر/ }));
    fireEvent.click(screen.getByRole('button', { name: /^إنشاء حساب جديد$/ }));

    await waitFor(() => expect(screen.getByText('yassin-t2@example.com')).toBeInTheDocument());
    await waitFor(async () => {
      const syncedLesson = await dbCtx.client.execute({
        sql: `SELECT le.lesson_id, le.course_id FROM learning_events le JOIN users u ON u.id = le.user_id WHERE u.email = 'yassin-t2@example.com' AND le.type = 'lesson_completed'`,
      });
      const syncedFriction = await dbCtx.client.execute({
        sql: `SELECT fe.lesson_id, fe.block_id FROM friction_events fe JOIN users u ON u.id = fe.user_id WHERE u.email = 'yassin-t2@example.com'`,
      });
      expect(syncedLesson.rows.some((r) => String(r.lesson_id) === '11.1' && String(r.course_id) === 'prep3-term2-ict')).toBe(true);
      expect(syncedFriction.rows.some((r) => String(r.lesson_id) === '11.1' && String(r.block_id) === '11.1-fill')).toBe(true);
    });
    unmountProg1();

    // 3. Wipe local Dexie (fresh device) while keeping cookie session -> sync restores Term 2 lesson + friction
    await db.delete();
    await db.open();
    const restored = await syncProgressWithCloud(db);
    expect(restored.ok).toBe(true);
    const t2Stats = await getLearnerStats(db, { courseId: 'prep3-term2-ict' });
    expect(t2Stats.completedLessonIds).toContain('11.1');
    expect(t2Stats.weakSpots.length).toBeGreaterThanOrEqual(1);
    expect(t2Stats.weakSpots[0]!.totalAttempts).toBeGreaterThanOrEqual(1);
  });

  it('Journey 3: Cross-term Exam & Spaced Repetition Review isolate Term 1 and Term 2 pools, remediation links, and flashcard_state', async () => {
    // 1. Complete Term 1 exam and verify remediation link points to Term 1 lesson
    const { unmount: unmountExam } = render(<ExamPage />);
    fireEvent.click(await screen.findByRole('button', { name: /ابدأ الامتحان/ }));
    fireEvent.click(screen.getByRole('button', { name: /تسليم الامتحان/ }));
    await waitFor(() => expect(screen.getByText(/تقرير نتيجة الامتحان/)).toBeInTheDocument());
    const reviewLinks = screen.getAllByRole('link', { name: /راجع الدرس/ });
    expect(reviewLinks.length).toBeGreaterThan(0);
    expect(reviewLinks[0]!.getAttribute('href')).toMatch(/^\/lesson\/[1-9]\./);
    unmountExam();

    // 2. Review Term 1 card, then switch dynamically via sl-course-changed to Term 2
    render(<ReviewPage />);
    const firstFlipBtn = await screen.findByRole('button', { name: /اقلب البطاقة/ });
    fireEvent.click(firstFlipBtn);
    fireEvent.click(screen.getByRole('button', { name: /راجعها تاني/ }));

    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'prep3-term2-ict');
    window.dispatchEvent(new CustomEvent('sl-course-changed', { detail: 'prep3-term2-ict' }));

    await waitFor(() => {
      expect(screen.getByText(/المحطة 10 \(/)).toBeInTheDocument();
    });
    expect(screen.queryByText(/المحطة 1 \(/)).not.toBeInTheDocument();

    const term2Flip = await screen.findByRole('button', { name: /اقلب البطاقة/ });
    fireEvent.click(term2Flip);
    fireEvent.click(screen.getByRole('button', { name: /عارفها/ }));

    await waitFor(async () => {
      const events = await db.learningEvents.where('type').equals('flashcard_reviewed').toArray();
      expect(events.some((e) => e.courseId === 'prep3-term1')).toBe(true);
      expect(events.some((e) => e.courseId === 'prep3-term2-ict')).toBe(true);
    });
  });

  it('Journey 4: Multi-user shared device lifecycle (Student A premium + sync -> logout -> Student B free + sync -> Student A login & delete without touching B)', async () => {
    // Student A registers, finishes 1.1, activates ICT-2027-PRO, syncs, logs out
    await recordLessonCompleted('1.1', 'station-1', { xpAwarded: 50 }, db, undefined, 'prep3-term1');
    const { unmount: unmountA } = render(<ProgressPage />);
    fireEvent.click(await screen.findByRole('tab', { name: /إنشاء حساب جديد/ }));
    fireEvent.change(screen.getByLabelText(/اسم المتعلم/), { target: { value: 'الطالب أ' } });
    fireEvent.change(screen.getByLabelText(/البريد الإلكتروني/), {
      target: { value: 'student-a@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/كلمة المرور/), { target: { value: 'PassA!123' } });
    fireEvent.click(screen.getByRole('checkbox', { name: /أقر بموافقة ولي الأمر/ }));
    fireEvent.click(screen.getByRole('button', { name: /^إنشاء حساب جديد$/ }));
    await waitFor(() => expect(screen.getByText('student-a@example.com')).toBeInTheDocument());

    fireEvent.change(screen.getByLabelText(/كود التفعيل/), { target: { value: 'ICT-2027-PRO' } });
    fireEvent.click(screen.getByRole('button', { name: /تفعيل الكود/ }));
    await waitFor(() => expect(screen.getByTestId('account-tier-badge')).toHaveTextContent('النسخة الكاملة ★'));

    fireEvent.click(screen.getByRole('button', { name: /مزامنة التقدم الآن/ }));
    await waitFor(() => expect(screen.getByText(/تمت مزامنة التقدم/)).toBeInTheDocument());

    fireEvent.click(screen.getByRole('button', { name: /تسجيل الخروج/ }));
    await waitFor(() => expect(screen.getByRole('tab', { name: /تسجيل الدخول/ })).toBeInTheDocument());
    unmountA();

    // Clear local Dexie to simulate Student B on same browser/SQLite
    await db.delete();
    await db.open();
    await recordLessonCompleted(
      '10.1',
      'station-10',
      { xpAwarded: 50 },
      db,
      undefined,
      'prep3-term2-ict',
    );

    const { unmount: unmountB } = render(<ProgressPage />);
    fireEvent.click(await screen.findByRole('tab', { name: /إنشاء حساب جديد/ }));
    fireEvent.change(screen.getByLabelText(/اسم المتعلم/), { target: { value: 'متعلم ب' } });
    fireEvent.change(screen.getByLabelText(/البريد الإلكتروني/), {
      target: { value: 'student-b@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/كلمة المرور/), { target: { value: 'PassB!123' } });
    fireEvent.click(screen.getByRole('checkbox', { name: /أقر بموافقة ولي الأمر/ }));
    fireEvent.click(screen.getByRole('button', { name: /^إنشاء حساب جديد$/ }));
    await waitFor(() => expect(screen.getByText('student-b@example.com')).toBeInTheDocument());
    expect(screen.getByTestId('account-tier-badge')).toHaveTextContent('الباقة المجانية');
    fireEvent.click(screen.getByRole('button', { name: /مزامنة التقدم الآن/ }));
    await waitFor(() => expect(screen.getByText(/تمت مزامنة التقدم/)).toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: /تسجيل الخروج/ }));
    await waitFor(() => expect(screen.getByRole('tab', { name: /تسجيل الدخول/ })).toBeInTheDocument());
    unmountB();

    // Student A logs back in, sees premium tier pill in AppShell, and deletes account
    await db.delete();
    await db.open();
    const { unmount: unmountA2 } = render(
      <AppShell>
        <ProgressPage />
      </AppShell>,
    );
    fireEvent.change(await screen.findByLabelText(/البريد الإلكتروني/), {
      target: { value: 'student-a@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/كلمة المرور/), { target: { value: 'PassA!123' } });
    fireEvent.click(screen.getByRole('button', { name: /^تسجيل الدخول$/ }));

    await waitFor(() => expect(screen.getByText('student-a@example.com')).toBeInTheDocument());
    await waitFor(() =>
      expect(screen.getByText(/تم تسجيل الدخول ومزامنة تقدمك/)).toBeInTheDocument(),
    );
    await waitFor(() =>
      expect(screen.getByTestId('shell-tier-pill')).toHaveTextContent('النسخة الكاملة ★'),
    );

    fireEvent.click(screen.getByRole('button', { name: /حذف الحساب وجميع بياناتي نهائيًا/ }));
    const confirmDeleteBtn = await screen.findByRole('button', { name: /تأكيد الحذف النهائي/ });
    fireEvent.click(confirmDeleteBtn);
    await waitFor(
      () => expect(screen.getByRole('tab', { name: /تسجيل الدخول/ })).toBeInTheDocument(),
      { timeout: 5000 },
    );
    unmountA2();

    // Student A's account and progress are absent while Student B's SQLite data remains intact
    const aUsers = await dbCtx.client.execute({
      sql: `SELECT COUNT(*) AS cnt FROM users WHERE email = 'student-a@example.com'`,
    });
    expect(Number(aUsers.rows[0]?.cnt)).toBe(0);
    const aProgress = await dbCtx.client.execute({
      sql: `SELECT COUNT(*) AS cnt FROM learning_events WHERE course_id = 'prep3-term1'`,
    });
    expect(Number(aProgress.rows[0]?.cnt)).toBe(0);

    const bRows = await dbCtx.client.execute({
      sql: `SELECT le.lesson_id, le.course_id, le.type FROM learning_events le JOIN users u ON u.id = le.user_id WHERE u.email = 'student-b@example.com'`,
    });
    expect(bRows.rows).toHaveLength(1);
    expect(String(bRows.rows[0]?.lesson_id)).toBe('10.1');
    expect(String(bRows.rows[0]?.course_id)).toBe('prep3-term2-ict');
    expect(String(bRows.rows[0]?.type)).toBe('lesson_completed');
  });

  it('Journey 5: Full airplane-mode offline study session (SW v2 206 media + offline Skulpt Python + AppShell banner) then online sync & telemetry', async () => {
    restoreWorker = installSkulptWorkerPolyfill();
    const sw = createSwHarness({
      origin: window.location.origin,
      initialCaches: {
        'ict-prep3-media-v2': {
          '/media/video-11-1.mp4': new Response('OFFLINE_VIDEO_BYTES_12345', {
            status: 200,
            headers: { 'Content-Type': 'video/mp4', 'Content-Length': '25' },
          }),
        },
      },
    });
    const restoreSw = installBrowserSwBridge(sw);

    try {
      // 1. Drop network -> AppShell displays offline banner & SW serves cached Range 206
      setNavigatorOnline(false);
      sw.navigatorObj.onLine = false;
      apiBridge.setOffline(true);

      const { unmount: unmountShell } = render(
        <AppShell>
          <div>محتوى غير متصل</div>
        </AppShell>,
      );
      expect(await screen.findByRole('status')).toHaveTextContent('بدون نت');
      unmountShell();

      const offlineMedia = await sw.dispatchFetch(
        `${window.location.origin}/media/video-11-1.mp4`,
        { headers: { range: 'bytes=0-6' } },
      );
      expect(offlineMedia.response?.status).toBe(206);
      expect(await offlineMedia.response?.text()).toBe('OFFLINE');

      // 2. Render Lesson 11.1 in LessonPlayerClient completely offline & execute real Skulpt Python through the UI
      const l111El = await LessonPage({ params: Promise.resolve({ lessonId: '11.1' }) });
      const { unmount: unmountLesson } = render(l111El);

      // Card 1 (11.1-c1 heroHook): select radio option -> Next
      expect(await screen.findByText(/البطاقة 1 من 11/)).toBeInTheDocument();
      fireEvent.click(screen.getAllByRole('radio')[0]!);
      fireEvent.click(screen.getByRole('button', { name: /التالي/ }));

      // Card 2 (11.1-c2 mediaPlayer + infographic): Next
      expect(await screen.findByText(/البطاقة 2 من 11/)).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: /التالي/ }));

      // Card 3 (11.1-c2b comparisonTabs): visit second tab -> Next
      expect(await screen.findByText(/البطاقة 3 من 11/)).toBeInTheDocument();
      const tabs = screen.getAllByRole('tab');
      fireEvent.click(tabs[1]!);
      fireEvent.click(screen.getByRole('button', { name: /التالي/ }));

      // Card 4 (11.1-c3 codeView): Next
      expect(await screen.findByText(/البطاقة 4 من 11/)).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: /التالي/ }));

      // Card 5 (11.1-c4 predictOutput): choose prediction & run live Skulpt -> Next
      expect(await screen.findByText(/البطاقة 5 من 11/)).toBeInTheDocument();
      fireEvent.click(screen.getAllByRole('radio')[0]!);
      fireEvent.click(screen.getByRole('button', { name: /شغّل الكود واكتشف الحقيقة/ }));
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /التالي/ })).toBeEnabled();
      });
      fireEvent.click(screen.getByRole('button', { name: /التالي/ }));

      // Card 6 (11.1-c5 spotBug): tap line 2 -> Next
      expect(await screen.findByText(/البطاقة 6 من 11/)).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: /فحص السطر 2/ }));
      fireEvent.click(screen.getByRole('button', { name: /التالي/ }));

      // Card 7 (11.1-c6 codeLab fillLine 11.1-fill): fail once (real friction) then pass via Skulpt VFS
      expect(await screen.findByText(/البطاقة 7 من 11/)).toBeInTheDocument();
      const nextCard7 = screen.getByRole('button', { name: /التالي/ });
      expect(nextCard7).toBeDisabled();

      fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
      await waitFor(() => {
        expect(screen.getByText(/لم يطابق ✗/)).toBeInTheDocument();
      });
      expect(nextCard7).toBeDisabled();

      fireEvent.change(screen.getByLabelText('محرر كود Python'), {
        target: {
          value: 'f = open("notes.txt", "r")\ncontent = f.read()\nprint(content)\nf.close()',
        },
      });
      fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
      await waitFor(() => {
        expect(screen.getByText(/كل الاختبارات نجحت/)).toBeInTheDocument();
      });
      expect(nextCard7).toBeEnabled();
      fireEvent.click(nextCard7);

      // Card 8 (11.1-c6s orderFlowBuilder scaffolded 11.1-scaffold): verify order -> Next
      expect(await screen.findByText(/البطاقة 8 من 11/)).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: /تحقق من الترتيب/ }));
      fireEvent.click(screen.getByRole('button', { name: /التالي/ }));

      // Card 9 (11.1-c6b codeLab freeRun 11.1-codelab): run code offline then verify solution via Skulpt VFS
      expect(await screen.findByText(/البطاقة 9 من 11/)).toBeInTheDocument();
      const nextCard9 = screen.getByRole('button', { name: /التالي/ });
      expect(nextCard9).toBeDisabled();

      fireEvent.change(screen.getByLabelText('محرر كود Python'), {
        target: {
          value: 'f = open("scores.txt", "r")\nfirst_line = f.readline()\nprint(first_line)\nf.close()',
        },
      });
      fireEvent.click(screen.getByRole('button', { name: /شغّل الكود/ }));
      await waitFor(() => {
        expect(screen.getByText(/Math: 95/)).toBeInTheDocument();
      });
      expect(nextCard9).toBeDisabled();

      fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
      await waitFor(() => {
        expect(screen.getByText(/كل الاختبارات نجحت/)).toBeInTheDocument();
      });
      expect(nextCard9).toBeEnabled();
      fireEvent.click(nextCard9);

      // Card 10 (11.1-c7 quizQuestion): select answer -> Next
      expect(await screen.findByText(/البطاقة 10 من 11/)).toBeInTheDocument();
      fireEvent.click(screen.getAllByRole('radio')[0]!);
      fireEvent.click(screen.getByRole('button', { name: /التالي/ }));

      // Card 11 (11.1-c8 summary): finish lesson offline -> awards +50 XP & saves to Dexie
      expect(await screen.findByText(/البطاقة 11 من 11/)).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: /إنهاء الدرس/ }));
      await waitFor(() => expect(screen.getByText(/\+50 XP/)).toBeInTheDocument());
      unmountLesson();

      // Confirm real offline Dexie records exist BEFORE network comes back
      const offlineEvents = await db.learningEvents.toArray();
      const offlineFriction = await db.frictionEvents.toArray();
      expect(
        offlineEvents.some(
          (e) =>
            e.type === 'lesson_completed' &&
            e.lessonId === '11.1' &&
            e.courseId === 'prep3-term2-ict',
        ),
      ).toBe(true);
      expect(
        offlineFriction.some(
          (f) =>
            f.lessonId === '11.1' &&
            f.blockId === '11.1-fill' &&
            f.isCorrect === false &&
            f.courseId === 'prep3-term2-ict',
        ),
      ).toBe(true);
      expect(
        offlineFriction.some(
          (f) =>
            f.lessonId === '11.1' &&
            f.blockId === '11.1-codelab' &&
            f.isCorrect === true &&
            f.courseId === 'prep3-term2-ict',
        ),
      ).toBe(true);

      // 3. Network returns -> register + sync queued offline events + telemetry preserves prep3-term2-ict
      setNavigatorOnline(true);
      sw.navigatorObj.onLine = true;
      apiBridge.setOffline(false);

      const regRes = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'offline-sync@example.com',
          password: 'Password!2026',
          guardianConsent: true,
        }),
      });
      expect(regRes.status).toBe(201);

      const syncRes = await syncProgressWithCloud(db);
      expect(syncRes.ok).toBe(true);
      expect(syncRes.serverEventCount).toBe(offlineEvents.length);

      const syncedCompletion = await dbCtx.client.execute({
        sql: `SELECT COUNT(*) AS cnt FROM learning_events WHERE lesson_id = '11.1' AND type = 'lesson_completed' AND course_id = 'prep3-term2-ict'`,
      });
      expect(Number(syncedCompletion.rows[0]?.cnt)).toBe(1);

      const syncedFriction = await dbCtx.client.execute({
        sql: `SELECT COUNT(*) AS cnt FROM friction_events WHERE lesson_id = '11.1' AND block_id = '11.1-fill' AND is_correct = 0`,
      });
      expect(Number(syncedFriction.rows[0]?.cnt)).toBe(1);

      const telRes = await fetch('/api/telemetry/friction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: 'prep3-term2',
          lessonId: '11.1',
          blockId: '11.1-codelab',
          blockType: 'codeLab',
          isCorrect: true,
          attempts: 1,
          wrongCount: 0,
        }),
      });
      expect(telRes.status).toBe(200);

      const telRows = await dbCtx.client.execute({
        sql: `SELECT course_id FROM anonymous_friction_stats WHERE lesson_id = '11.1' AND block_id = '11.1-codelab'`,
      });
      expect(String(telRows.rows[0]?.course_id)).toBe('prep3-term2-ict');
    } finally {
      restoreSw();
    }
  });
});
