import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ACTIVE_COURSE_STORAGE_KEY } from '@/content/catalog';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';
import { db } from '@/lib/storage/db';
import * as progressStorage from '@/lib/storage/progress';
import { deriveLearnerStats, recordActivityAttempt, recordLessonCompleted } from '@/lib/storage/progress';
import type { FlashcardItem, QuizItem } from '@/types/curriculum';
import { ExamClient } from '../_components/ExamClient';
import { ProgressClient } from '../_components/ProgressClient';
import { ReviewClient } from '../_components/ReviewClient';
import { StationQuizClient } from '../_components/StationQuizClient';

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 'q-1-3',
    stationId: 'station-1',
    microLessonId: '1.3',
    kind: 'mcq',
    question: 'ما ناتج 7 % 2؟',
    options: [
      { id: 'a', text: '1', isCorrect: true, feedback: 'صحيح' },
      { id: 'b', text: '0', isCorrect: false, feedback: 'باقي القسمة 1' },
    ],
    explanation: 'العدد 7 فردي وباقي قسمته على 2 هو 1.',
    sourceTag: 'كتاب الوزارة ص 8',
  },
];

const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-1',
    stationId: 'station-1',
    microLessonId: '1.1',
    termEn: 'Algorithm',
    termAr: 'الخوارزمية',
    definition: 'خطوات مرتبة للحل',
  },
  {
    id: 'fc-2',
    stationId: 'station-1',
    microLessonId: '1.1',
    termEn: 'Abstraction',
    termAr: 'التجريد',
    definition: 'التركيز على المهم',
  },
];

describe('Assessment, Flashcards, Exam, and Progress views', () => {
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

  it('renders wrong-answer explanation and "راجع الدرس اللي فيه النقطة دي" link to /lesson/[microLessonId]', async () => {
    render(
      <StationQuizClient
        stationId="station-1"
        stationTitle="المحطة 1"
        items={QUIZ_ITEMS}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: '0' }));
    fireEvent.click(screen.getByRole('button', { name: /تسليم الاختبار/ }));

    await waitFor(() =>
      expect(screen.getByText(/العدد 7 فردي/)).toBeInTheDocument(),
    );
    expect(
      screen.getByRole('link', { name: /راجع الدرس اللي فيه النقطة دي/ }),
    ).toHaveAttribute('href', '/lesson/1.3');
  });

  it('prioritizes "راجعها تاني ↻" flashcards first in the next round and keeps flipped content accessible', async () => {
    render(
      <ReviewClient
        flashcards={[
          {
            ...FLASHCARDS[0]!,
            example: 'خطوات تحضير الشاي',
            code: 'print("step 1")',
          },
          FLASHCARDS[1]!,
        ]}
        stations={[{ id: 'station-1', number: 1, title: 'المحطة 1' }]}
      />,
    );

    const allFilterBtn = screen.getByRole('button', { name: /كل المحطات/ });
    const st1FilterBtn = screen.getByRole('button', { name: /المحطة 1 \(2\)/ });
    expect(allFilterBtn).toHaveAttribute('aria-pressed', 'true');
    expect(st1FilterBtn).toHaveAttribute('aria-pressed', 'false');

    // Card 1: Algorithm -> flip -> accessible name/content exposes definition, example, and code
    const flipCard1 = screen.getByRole('button', { name: /اقلب البطاقة.*Algorithm/ });
    expect(flipCard1).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(flipCard1);
    expect(flipCard1).toHaveAttribute('aria-pressed', 'true');
    expect(flipCard1).toHaveTextContent('خطوات مرتبة للحل');
    expect(flipCard1).toHaveTextContent('خطوات تحضير الشاي');
    expect(flipCard1).toHaveTextContent('print("step 1")');
    expect(flipCard1).not.toHaveAttribute('aria-label');
    fireEvent.click(screen.getByRole('button', { name: /راجعها تاني/ }));

    // Card 2: Abstraction -> mark known
    fireEvent.click(screen.getByRole('button', { name: /اقلب البطاقة.*Abstraction/ }));
    fireEvent.click(screen.getByRole('button', { name: /عارفها/ }));

    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: /بدء جولة مراجعة جديدة/ }),
      ).toBeInTheDocument(),
    );
    fireEvent.click(
      screen.getByRole('button', { name: /بدء جولة مراجعة جديدة/ }),
    );
    expect(screen.getByText('Algorithm')).toBeInTheDocument();
  });

  it('runs timed mixed Exam Mode and generates strongest/weakest station report', async () => {
    const pool: QuizItem[] = [
      QUIZ_ITEMS[0],
      {
        id: 'q-2-1',
        stationId: 'station-2',
        microLessonId: '2.1',
        kind: 'mcq',
        question: 'ما رمز البداية والنهاية؟',
        options: [
          { id: 'x', text: 'الشكل البيضاوي', isCorrect: true, feedback: 'صحيح' },
          { id: 'y', text: 'المربع', isCorrect: false, feedback: 'خطأ' },
        ],
        explanation: 'الشكل البيضاوي للبداية والنهاية.',
        sourceTag: 'كتاب الوزارة ص 19',
      },
    ];

    render(
      <ExamClient
        stations={[
          {
            id: 'station-1',
            number: 1,
            title: 'التفكير الحاسوبي',
            lessons: [{ id: '1.3', title: 'العمليات الحسابية' }],
          },
          {
            id: 'station-2',
            number: 2,
            title: 'خوارزميات الذكاء الاصطناعي',
            lessons: [{ id: '2.1', title: 'خرائط التدفق' }],
          },
        ]}
        quizPool={pool}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /ابدأ الامتحان/ }));
    const toggleTimer = screen.getByRole('button', { name: /إخفاء المؤقت/ });
    expect(toggleTimer).toBeInTheDocument();
    fireEvent.click(toggleTimer);
    expect(
      screen.getByRole('button', { name: /إظهار المؤقت/ }),
    ).toBeInTheDocument();

    // Answer q-1-3 wrong ('0') and q-2-1 right ('الشكل البيضاوي')
    fireEvent.click(screen.getByRole('button', { name: '0' }));
    fireEvent.click(screen.getByRole('button', { name: 'الشكل البيضاوي' }));
    fireEvent.click(screen.getByRole('button', { name: /تسليم الامتحان/ }));

    await waitFor(() =>
      expect(screen.getByText(/تقرير نتيجة الامتحان/)).toBeInTheDocument(),
    );
    expect(screen.getByText('أقوى محطة')).toBeInTheDocument();
    expect(screen.getByText('أضعف محطة')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /راجع الدرس/ })).toHaveAttribute(
      'href',
      '/lesson/1.3',
    );
  });

  it('displays 6 badges and exports/imports SL1 progress backup codes', async () => {
    await recordLessonCompleted('1.1', 'station-1', { xpAwarded: 50 });

    render(
      <ProgressClient
        stations={[
          {
            id: 'station-1',
            unitId: 'unit-1',
            number: 1,
            title: 'التفكير الحاسوبي',
            lessons: [{ id: '1.1', title: 'يعني إيه مشكلة؟' }],
          },
        ]}
      />,
    );

    await waitFor(() =>
      expect(screen.getByText('بداية المبرمج')).toBeInTheDocument(),
    );
    expect(screen.getByText('ختام الترم الأول')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /نسخ كود التقدم/ }));
    const exportBox = (await screen.findByLabelText(
      /كود التقدم الاحتياطي/,
    )) as HTMLTextAreaElement;
    expect(exportBox.value.startsWith('SL1:')).toBe(true);

    const importBox = screen.getByLabelText(/استعادة التقدم من كود محفوظ/);
    fireEvent.change(importBox, { target: { value: exportBox.value } });
    fireEvent.click(screen.getByRole('button', { name: /استعادة التقدم/ }));

    await waitFor(() =>
      expect(screen.getByText(/تمت استعادة/)).toBeInTheDocument(),
    );
  });

  it('enforces Law 151/2020 guardian consent on signup and shows local OAuth setup notices', async () => {
    let registerCalls = 0;
    let lastRegisterBody: Record<string, unknown> | null = null;

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.endsWith('/api/auth/me')) {
        return new Response(
          JSON.stringify({ ok: true, authenticated: false, user: null }),
          { status: 200 },
        );
      }
      if (url.endsWith('/api/auth/oauth/google')) {
        return new Response(
          JSON.stringify({
            ok: false,
            configured: false,
            provider: 'google',
            message: 'تسجيل الدخول عبر Google يتطلب إعداد مفاتيح OAuth محليًا.',
          }),
          { status: 501 },
        );
      }
      if (url.endsWith('/api/auth/oauth/facebook')) {
        return new Response(
          JSON.stringify({
            ok: false,
            configured: false,
            provider: 'facebook',
            message: 'تسجيل الدخول عبر Facebook يتطلب إعداد مفاتيح OAuth محليًا.',
          }),
          { status: 501 },
        );
      }
      if (url.endsWith('/api/auth/register')) {
        registerCalls += 1;
        lastRegisterBody = JSON.parse(String(init?.body ?? '{}'));
        return new Response(
          JSON.stringify({
            ok: true,
            user: {
              id: 'u-new',
              email: 'youssef@example.com',
              name: 'يوسف',
              tier: 'free',
              guardianConsentAt: 1700000000000,
              createdAt: 1700000000000,
            },
          }),
          { status: 201 },
        );
      }
      if (url.endsWith('/api/sync')) {
        return new Response(
          JSON.stringify({
            ok: true,
            user: {
              id: 'u-new',
              email: 'youssef@example.com',
              name: 'يوسف',
              tier: 'free',
              guardianConsentAt: 1700000000000,
              createdAt: 1700000000000,
            },
            syncedAt: 1700000001000,
            learningEvents: [],
            frictionEvents: [],
            flashcardStates: [],
          }),
          { status: 200 },
        );
      }
      return new Response(JSON.stringify({ ok: false }), { status: 404 });
    });

    const { container } = render(
      <ProgressClient
        stations={[
          {
            id: 'station-1',
            unitId: 'unit-1',
            number: 1,
            title: 'التفكير الحاسوبي',
            lessons: [{ id: '1.1', title: 'يعني إيه مشكلة؟' }],
          },
        ]}
      />,
    );

    expect(
      await screen.findByText('حسابك والمزامنة السحابية (v2)'),
    ).toBeInTheDocument();
    expect(screen.getByText('تفعيل النسخة الكاملة (v3)')).toBeInTheDocument();

    // Verify auth tablist/tabpanel ARIA wiring, roving focus, and autoComplete
    const loginTab = await screen.findByRole('tab', { name: /تسجيل الدخول/ });
    const registerTab = screen.getByRole('tab', { name: /إنشاء حساب جديد/ });
    const tabpanel = screen.getByRole('tabpanel');
    expect(loginTab).toHaveAttribute('aria-selected', 'true');
    expect(loginTab).toHaveAttribute('tabindex', '0');
    expect(registerTab).toHaveAttribute('tabindex', '-1');
    expect(loginTab.getAttribute('aria-controls')).toBe(tabpanel.id);
    expect(tabpanel.getAttribute('aria-labelledby')).toBe(loginTab.id);
    expect(screen.getByLabelText(/البريد الإلكتروني/)).toHaveAttribute('autocomplete', 'email');
    expect(screen.getByLabelText(/كلمة المرور/)).toHaveAttribute(
      'autocomplete',
      'current-password',
    );

    // OAuth setup notice for Google & Facebook
    fireEvent.click(
      await screen.findByRole('button', { name: /تسجيل الدخول عبر Google/ }),
    );
    await waitFor(() =>
      expect(
        screen.getByText(/تسجيل الدخول عبر Google يتطلب إعداد مفاتيح OAuth محليًا/),
      ).toBeInTheDocument(),
    );

    fireEvent.click(
      screen.getByRole('button', { name: /تسجيل الدخول عبر Facebook/ }),
    );
    await waitFor(() =>
      expect(
        screen.getByText(/تسجيل الدخول عبر Facebook يتطلب إعداد مفاتيح OAuth محليًا/),
      ).toBeInTheDocument(),
    );

    // Switch to signup tab via keyboard ArrowLeft (RTL)
    loginTab.focus();
    fireEvent.keyDown(loginTab, { key: 'ArrowLeft' });
    expect(document.activeElement).toBe(registerTab);
    expect(registerTab).toHaveAttribute('aria-selected', 'true');
    expect(tabpanel.getAttribute('aria-labelledby')).toBe(registerTab.id);
    expect(screen.getByLabelText(/كلمة المرور/)).toHaveAttribute(
      'autocomplete',
      'new-password',
    );
    fireEvent.change(screen.getByLabelText(/اسم المتعلم/), {
      target: { value: 'يوسف' },
    });
    fireEvent.change(screen.getByLabelText(/البريد الإلكتروني/), {
      target: { value: 'youssef@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/كلمة المرور/), {
      target: { value: 'secret123' },
    });

    // Submitting without guardian consent must be blocked client-side
    fireEvent.click(screen.getByRole('button', { name: /^إنشاء حساب جديد$/ }));
    await waitFor(() =>
      expect(
        screen.getByText(/يجب الإقرار بموافقة ولي الأمر وفق قانون حماية البيانات الشخصية/),
      ).toBeInTheDocument(),
    );
    expect(registerCalls).toBe(0);

    // Check mandatory Law 151/2020 guardian consent and submit
    const consentCheckbox = screen.getByRole('checkbox', {
      name: /أقر بموافقة ولي الأمر على إنشاء الحساب وحفظ تقدمي التعليمي وفق قانون حماية البيانات الشخصية 151 لسنة 2020/,
    });
    fireEvent.click(consentCheckbox);
    fireEvent.click(screen.getByRole('button', { name: /^إنشاء حساب جديد$/ }));

    await waitFor(() =>
      expect(screen.getByText('youssef@example.com')).toBeInTheDocument(),
    );
    expect(registerCalls).toBe(1);
    expect(lastRegisterBody).toMatchObject({
      email: 'youssef@example.com',
      guardianConsent: true,
    });
    expect(screen.getByTestId('account-tier-badge')).toHaveTextContent(
      'الباقة المجانية',
    );
    expect(container.textContent).not.toMatch(/(?:ال)?طالب/);
  });

  it('syncs cloud progress, redeems ICT-2027-PRO to premium, and deletes account after confirmation', async () => {
    await recordLessonCompleted('1.1', 'station-1', { xpAwarded: 50 });
    let deleteCalled = false;

    const freeUser = {
      id: 'u-2',
      email: 'adam@example.com',
      name: 'آدم',
      tier: 'free',
      guardianConsentAt: 1700000000000,
      createdAt: 1700000000000,
    };

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.endsWith('/api/auth/me')) {
        return new Response(
          JSON.stringify({ ok: true, authenticated: true, user: freeUser }),
          { status: 200 },
        );
      }
      if (url.endsWith('/api/sync')) {
        return new Response(
          JSON.stringify({
            ok: true,
            user: freeUser,
            syncedAt: 1700000002000,
            learningEvents: [
              {
                eventId: 'srv-1-2',
                type: 'lesson_completed',
                lessonId: '1.2',
                stationId: 'station-1',
                payloadJson: JSON.stringify({ xpAwarded: 50 }),
                cairoDate: '2026-11-16',
                createdAt: 1700000002000,
              },
            ],
            frictionEvents: [],
            flashcardStates: [],
          }),
          { status: 200 },
        );
      }
      if (url.endsWith('/api/activate')) {
        const body = JSON.parse(String(init?.body ?? '{}')) as { code?: string };
        if (body.code === 'ICT-2027-PRO') {
          return new Response(
            JSON.stringify({
              ok: true,
              tier: 'premium',
              user: { ...freeUser, tier: 'premium' },
              message: 'تم تفعيل النسخة الكاملة بنجاح!',
            }),
            { status: 200 },
          );
        }
        return new Response(
          JSON.stringify({ ok: false, error: 'كود غير صالح' }),
          { status: 400 },
        );
      }
      if (url.endsWith('/api/auth/delete-account')) {
        deleteCalled = true;
        return new Response(
          JSON.stringify({
            ok: true,
            message: 'تم حذف حسابك وجميع بياناتك نهائيًا.',
          }),
          { status: 200 },
        );
      }
      return new Response(JSON.stringify({ ok: false }), { status: 404 });
    });

    render(
      <ProgressClient
        stations={[
          {
            id: 'station-1',
            unitId: 'unit-1',
            number: 1,
            title: 'التفكير الحاسوبي',
            lessons: [
              { id: '1.1', title: 'يعني إيه مشكلة؟' },
              { id: '1.2', title: 'خطوات حل المشكلة' },
            ],
          },
        ]}
      />,
    );

    expect(await screen.findByText('adam@example.com')).toBeInTheDocument();
    expect(screen.getByTestId('account-tier-badge')).toHaveTextContent(
      'الباقة المجانية',
    );

    // Sync progress -> imports server event 1.2 -> refreshes stats to 100 XP (2 / 2)
    fireEvent.click(screen.getByRole('button', { name: /مزامنة التقدم الآن/ }));
    await waitFor(() =>
      expect(screen.getByText(/تمت مزامنة التقدم مع السحابة بنجاح/)).toBeInTheDocument(),
    );
    expect(screen.getByText('100 XP')).toBeInTheDocument();

    // Activate ICT-2027-PRO -> upgrades badge to النسخة الكاملة ★
    fireEvent.change(screen.getByLabelText(/كود التفعيل/), {
      target: { value: 'ICT-2027-PRO' },
    });
    fireEvent.click(screen.getByRole('button', { name: /تفعيل الكود/ }));
    await waitFor(() =>
      expect(screen.getByText('تم تفعيل النسخة الكاملة بنجاح!')).toBeInTheDocument(),
    );
    expect(screen.getByTestId('account-tier-badge')).toHaveTextContent(
      'النسخة الكاملة ★',
    );

    // Delete account requires confirmation step before issuing DELETE; Escape cancels & restores focus
    const deleteTrigger = screen.getByRole('button', {
      name: /حذف الحساب وجميع بياناتي نهائيًا/,
    });
    deleteTrigger.focus();
    fireEvent.click(deleteTrigger);
    expect(deleteCalled).toBe(false);
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'إلغاء' }));

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(document.activeElement).toBe(deleteTrigger);

    fireEvent.click(deleteTrigger);
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /تأكيد الحذف النهائي/ }));
    await waitFor(() => expect(deleteCalled).toBe(true));
    await waitFor(() =>
      expect(screen.getByRole('tab', { name: /تسجيل الدخول/ })).toBeInTheDocument(),
    );
    expect(screen.getByText('0 XP')).toBeInTheDocument();
  });

  it('scopes ExamClient, ReviewClient, and ProgressClient to active course and term', async () => {
    // 1. ExamClient scoping test
    const mixedStations = [
      {
        id: 'station-1',
        number: 1,
        title: 'محطة ترم 1',
        termId: 'prep3-term1',
        packId: 'prep3-term1',
        lessons: [{ id: '1.1', title: 'درس 1' }],
      },
      {
        id: 'station-10',
        number: 10,
        title: 'محطة ترم 2',
        termId: 'prep3-term2',
        packId: 'prep3-term2',
        lessons: [{ id: '10.1', title: 'درس 10' }],
      },
    ];

    const mixedQuizPool: QuizItem[] = [
      {
        id: 'q-term1',
        stationId: 'station-1',
        microLessonId: '1.1',
        kind: 'mcq',
        question: 'سؤال ترم 1',
        options: [{ id: 'a', text: 'صح', isCorrect: true, feedback: 'صحيح' }],
        explanation: 'تفسير ترم 1',
        sourceTag: 'كتاب 1',
      },
      {
        id: 'q-term2',
        stationId: 'station-10',
        microLessonId: '10.1',
        kind: 'mcq',
        question: 'سؤال ترم 2',
        options: [{ id: 'b', text: 'صح', isCorrect: true, feedback: 'صحيح' }],
        explanation: 'تفسير ترم 2',
        sourceTag: 'كتاب 2',
      },
    ];

    // Default course is prep3-term1
    const { unmount: unmountExam } = render(
      <ExamClient stations={mixedStations} quizPool={mixedQuizPool} />,
    );

    // Only Term 1 station should appear in setup
    expect(screen.getByText(/المحطة 1: محطة ترم 1/)).toBeInTheDocument();
    expect(screen.queryByText(/المحطة 10: محطة ترم 2/)).not.toBeInTheDocument();
    unmountExam();

    // 2. ReviewClient scoping test
    const mixedFlashcards: FlashcardItem[] = [
      {
        id: 'fc-term1',
        stationId: 'station-1',
        microLessonId: '1.1',
        termEn: 'Input',
        termAr: 'مدخلات',
        definition: 'تعريف ترم 1',
      },
      {
        id: 'fc-term2',
        stationId: 'station-10',
        microLessonId: '10.1',
        termEn: 'Class',
        termAr: 'فئة',
        definition: 'تعريف ترم 2',
      },
    ];

    const { unmount: unmountReview } = render(
      <ReviewClient
        flashcards={mixedFlashcards}
        stations={[
          { id: 'station-1', number: 1, title: 'محطة 1', termId: 'prep3-term1' },
          { id: 'station-10', number: 10, title: 'محطة 10', termId: 'prep3-term2' },
        ]}
      />,
    );

    // Only Term 1 flashcard in pool
    expect(screen.getByText('كل المحطات (1)')).toBeInTheDocument();
    expect(screen.getByText(/المحطة 1 \(1\)/)).toBeInTheDocument();
    expect(screen.queryByText(/المحطة 10/)).not.toBeInTheDocument();
    unmountReview();

    // 3. ProgressClient scoping test
    render(
      <ProgressClient
        stations={[
          {
            id: 'station-1',
            unitId: 'unit-1',
            number: 1,
            title: 'محطة 1',
            termId: 'prep3-term1',
            packId: 'prep3-term1',
            lessons: [{ id: '1.1', title: 'درس 1' }],
          },
          {
            id: 'station-10',
            unitId: 'unit-3',
            number: 10,
            title: 'محطة 10',
            termId: 'prep3-term2',
            packId: 'prep3-term2',
            lessons: [{ id: '10.1', title: 'درس 10' }],
          },
        ]}
      />,
    );

    // Only Term 1 station should appear in per-station list
    expect(screen.getByText(/المحطة 1: محطة 1/)).toBeInTheDocument();
    expect(screen.queryByText(/المحطة 10: محطة 10/)).not.toBeInTheDocument();
  });

  it('renders Term 2 StationQuizClient copy, shuffles MCQ options deterministically, preserves trueFalse order, and records prep3-term2-ict', async () => {
    const mcqItem: QuizItem = {
      id: 's10-mcq-shuffle-check',
      stationId: 'station-10',
      microLessonId: '10.1',
      kind: 'mcq',
      question: 'ما هي الدالة البنائية في بايثون؟',
      options: [
        { id: 'opt-1', text: '__init__', isCorrect: true, feedback: 'صحيح' },
        { id: 'opt-2', text: '__main__', isCorrect: false, feedback: 'خطأ' },
        { id: 'opt-3', text: '__str__', isCorrect: false, feedback: 'خطأ' },
        { id: 'opt-4', text: '__len__', isCorrect: false, feedback: 'خطأ' },
      ],
      explanation: 'الدالة __init__ تُستدعى عند إنشاء كائن.',
    };
    const tfItem: QuizItem = {
      id: 's10-tf-order-check',
      stationId: 'station-10',
      microLessonId: '10.2',
      kind: 'trueFalse',
      question: 'الفئة Class تُستخدم كقالب لإنشاء الكائنات.',
      options: [
        { id: 'tf-true', text: 'صواب', isCorrect: true, feedback: 'صحيح' },
        { id: 'tf-false', text: 'خطأ', isCorrect: false, feedback: 'خطأ' },
      ],
      explanation: 'نعم، الـ Class قالب للكائنات.',
    };
    const extraItems: QuizItem[] = Array.from({ length: 9 }, (_, i) => ({
      id: `s10-extra-${i + 1}`,
      stationId: 'station-10',
      microLessonId: `10.${(i % 3) + 1}`,
      kind: 'mcq' as const,
      question: `سؤال إضافي ${i + 1}`,
      options: [
        { id: `e${i}-a`, text: `خيار أ ${i}`, isCorrect: true, feedback: 'صح' },
        { id: `e${i}-b`, text: `خيار ب ${i}`, isCorrect: false, feedback: 'خطأ' },
      ],
      explanation: 'تفسير',
    }));

    const term2Items: QuizItem[] = [mcqItem, tfItem, ...extraItems];

    const { container } = render(
      <StationQuizClient
        stationId="station-10"
        stationTitle="المحطة 10: OOP"
        courseId="prep3-term2-ict"
        items={term2Items}
      />,
    );

    // Term 2 copy must not mention "أسئلة الكتاب"
    expect(screen.getByText(/بنك الأسئلة التدريبية/)).toBeInTheDocument();
    expect(screen.getByText(/لكل أسئلة المحطة/)).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/أسئلة الكتاب الرسمية|أسئلة الكتاب/);

    // Verify deterministic shuffle order on mcqItem
    const expectedMcqOrder = shuffleOptionsDeterministically(
      mcqItem.id,
      mcqItem.options,
    ).map((o) => o.text);
    const mcqArticle = screen
      .getByText('ما هي الدالة البنائية في بايثون؟')
      .closest('article');
    expect(mcqArticle).not.toBeNull();
    const mcqButtons = Array.from(mcqArticle!.querySelectorAll('button')).map((b) =>
      b.textContent?.trim(),
    );
    expect(mcqButtons).toEqual(expectedMcqOrder);

    // Verify trueFalse preserves canonical order
    const tfArticle = screen
      .getByText('الفئة Class تُستخدم كقالب لإنشاء الكائنات.')
      .closest('article');
    expect(tfArticle).not.toBeNull();
    const tfButtons = Array.from(tfArticle!.querySelectorAll('button')).map((b) =>
      b.textContent?.trim(),
    );
    expect(tfButtons).toEqual(['صواب', 'خطأ']);

    // Answer first item correctly and submit
    fireEvent.click(screen.getByRole('button', { name: '__init__' }));
    fireEvent.click(screen.getByRole('button', { name: /تسليم الاختبار/ }));

    await waitFor(() =>
      expect(screen.getByText(/نتيجتك:/)).toBeInTheDocument(),
    );

    const events = await db.learningEvents.toArray();
    expect(
      events.some(
        (e) =>
          e.type === 'quiz_submitted' &&
          e.stationId === 'station-10' &&
          e.courseId === 'prep3-term2-ict',
      ),
    ).toBe(true);
  });

  it('hydrates Term 2 active course safely and scopes ExamClient, ReviewClient (with sl-course-changed reset), and ProgressClient badges/BLOCK_TYPE_LABELS', async () => {
    window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, 'prep3-term2-ict');

    const mixedStations = [
      {
        id: 'station-1',
        unitId: 'unit-1',
        number: 1,
        title: 'محطة ترم 1',
        termId: 'prep3-term1',
        packId: 'prep3-term1',
        lessons: [{ id: '1.1', title: 'درس 1' }],
      },
      {
        id: 'station-10',
        unitId: 'unit-3',
        number: 10,
        title: 'محطة ترم 2',
        termId: 'prep3-term2',
        packId: 'prep3-term2',
        lessons: [{ id: '10.1', title: 'درس 10' }],
      },
    ];

    const term2ExamItem: QuizItem = {
      id: 'q-term2-exam-shuffle',
      stationId: 'station-10',
      microLessonId: '10.1',
      kind: 'mcq',
      question: 'سؤال امتحان ترم 2',
      options: [
        { id: 't2-a', text: 'إجابة صحيحة ترم 2', isCorrect: true, feedback: 'صح' },
        { id: 't2-b', text: 'خيار ثاني', isCorrect: false, feedback: 'خطأ' },
        { id: 't2-c', text: 'خيار ثالث', isCorrect: false, feedback: 'خطأ' },
        { id: 't2-d', text: 'خيار رابع', isCorrect: false, feedback: 'خطأ' },
      ],
      explanation: 'تفسير ترم 2',
    };

    const mixedQuizPool: QuizItem[] = [
      {
        id: 'q-term1',
        stationId: 'station-1',
        microLessonId: '1.1',
        kind: 'mcq',
        question: 'سؤال ترم 1',
        options: [{ id: 'a', text: 'صح', isCorrect: true, feedback: 'صحيح' }],
        explanation: 'تفسير ترم 1',
      },
      term2ExamItem,
    ];

    // 1. ExamClient with Term 2 stored active course (SSR-safe mount -> Term 2)
    const { unmount: unmountExam } = render(
      <ExamClient stations={mixedStations} quizPool={mixedQuizPool} />,
    );

    await waitFor(() =>
      expect(screen.getByText(/المحطة 10: محطة ترم 2/)).toBeInTheDocument(),
    );
    expect(screen.getByText(/الفصل الدراسي الثاني/)).toBeInTheDocument();
    expect(screen.queryByText(/المحطة 1: محطة ترم 1/)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /ابدأ الامتحان/ }));
    const expectedExamOrder = shuffleOptionsDeterministically(
      term2ExamItem.id,
      term2ExamItem.options,
    ).map((o) => o.text);
    const examArticle = screen.getByText('سؤال امتحان ترم 2').closest('article');
    expect(
      Array.from(examArticle!.querySelectorAll('button')).map((b) =>
        b.textContent?.trim(),
      ),
    ).toEqual(expectedExamOrder);

    fireEvent.click(screen.getByRole('button', { name: 'إجابة صحيحة ترم 2' }));
    fireEvent.click(screen.getByRole('button', { name: /تسليم الامتحان/ }));

    await waitFor(() =>
      expect(screen.getByText(/تقرير نتيجة الامتحان/)).toBeInTheDocument(),
    );
    let events = await db.learningEvents.toArray();
    expect(
      events.some(
        (e) =>
          e.type === 'quiz_submitted' &&
          e.lessonId === 'exam' &&
          e.courseId === 'prep3-term2-ict',
      ),
    ).toBe(true);
    unmountExam();

    // 2. ReviewClient Term 2 + sl-course-changed queue rebuild after prior interaction
    const mixedFlashcards: FlashcardItem[] = [
      {
        id: 'fc-term1',
        stationId: 'station-1',
        microLessonId: '1.1',
        termEn: 'Input',
        termAr: 'مدخلات',
        definition: 'تعريف ترم 1',
      },
      {
        id: 'fc-term2',
        stationId: 'station-10',
        microLessonId: '10.1',
        termEn: 'Class',
        termAr: 'فئة',
        definition: 'تعريف ترم 2',
      },
    ];

    const { unmount: unmountReview } = render(
      <ReviewClient
        flashcards={mixedFlashcards}
        stations={[
          { id: 'station-1', number: 1, title: 'محطة 1', termId: 'prep3-term1' },
          { id: 'station-10', number: 10, title: 'محطة 10', termId: 'prep3-term2' },
        ]}
      />,
    );

    await waitFor(() =>
      expect(screen.getByText('المحطة 10 (1)')).toBeInTheDocument(),
    );
    expect(screen.getByText('Class')).toBeInTheDocument();
    expect(screen.queryByText(/المحطة 1 \(1\)/)).not.toBeInTheDocument();

    // Interact (filter station-10 and mark known) -> records under prep3-term2-ict
    fireEvent.click(screen.getByRole('button', { name: 'المحطة 10 (1)' }));
    fireEvent.click(screen.getByRole('button', { name: /عارفها/ }));

    await waitFor(async () => {
      events = await db.learningEvents.toArray();
      expect(
        events.some(
          (e) =>
            e.type === 'flashcard_reviewed' &&
            e.lessonId === '10.1' &&
            e.courseId === 'prep3-term2-ict',
        ),
      ).toBe(true);
    });

    // Dispatch sl-course-changed back to prep3-term1 after interaction -> queue must rebuild cleanly
    window.dispatchEvent(
      new CustomEvent('sl-course-changed', { detail: 'prep3-term1' }),
    );
    await waitFor(() =>
      expect(screen.getByText('Input')).toBeInTheDocument(),
    );
    expect(screen.getByText('المحطة 1 (1)')).toBeInTheDocument();
    unmountReview();

    // 3. ProgressClient Term 2 badges & BLOCK_TYPE_LABELS
    await recordLessonCompleted('10.1', 'station-10', { xpAwarded: 50 }, undefined, undefined, 'prep3-term2-ict');
    await recordActivityAttempt('10.1', 'station-10', {
      blockId: 'po-10',
      blockType: 'predictOutput',
      isCorrect: false,
      attemptNumber: 1,
    }, undefined, undefined, 'prep3-term2-ict');
    await recordActivityAttempt('10.1', 'station-10', {
      blockId: 'sb-10',
      blockType: 'spotBug',
      isCorrect: false,
      attemptNumber: 1,
    }, undefined, undefined, 'prep3-term2-ict');
    await recordActivityAttempt('10.1', 'station-10', {
      blockId: 'sim-10',
      blockType: 'interactiveSim',
      isCorrect: false,
      attemptNumber: 1,
    }, undefined, undefined, 'prep3-term2-ict');

    render(<ProgressClient stations={mixedStations} />);

    await waitFor(() =>
      expect(screen.getByText('بطل الوحدة الثالثة')).toBeInTheDocument(),
    );
    expect(screen.getByText('ختام الترم الثاني')).toBeInTheDocument();
    expect(screen.getByText(/المحطة 10: محطة ترم 2/)).toBeInTheDocument();
    expect(screen.queryByText(/المحطة 1: محطة ترم 1/)).not.toBeInTheDocument();
    expect(screen.getByText(/توقع المخرجات/)).toBeInTheDocument();
    expect(screen.getByText(/اكتشف الخطأ/)).toBeInTheDocument();
    expect(screen.getByText(/محاكاة تفاعلية/)).toBeInTheDocument();
    expect(screen.queryByText(/نشاط تفاعلي/)).not.toBeInTheDocument();
  });

  it('reports fallback copy instructions when navigator.clipboard.writeText rejects and exposes aria-pressed on Exam/StationQuiz toggles', async () => {
    const originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: vi.fn().mockRejectedValue(new Error('Clipboard denied')),
      },
    });

    try {
      const { unmount } = render(
        <ProgressClient
          stations={[
            {
              id: 'station-1',
              unitId: 'unit-1',
              number: 1,
              title: 'التفكير الحاسوبي',
              lessons: [{ id: '1.1', title: 'يعني إيه مشكلة؟' }],
            },
          ]}
        />,
      );

      fireEvent.click(screen.getByRole('button', { name: /نسخ كود التقدم/ }));
      await waitFor(() =>
        expect(
          screen.getByText('تم إنشاء كود التقدم الاحتياطي ✓ انسخه من الصندوق بالأسفل'),
        ).toBeInTheDocument(),
      );
      expect(
        screen.queryByText(/تم إنشاء ونسخ كود التقدم الاحتياطي/),
      ).not.toBeInTheDocument();
      unmount();
    } finally {
      if (originalClipboard) {
        Object.defineProperty(navigator, 'clipboard', originalClipboard);
      } else {
        delete (navigator as unknown as { clipboard?: unknown }).clipboard;
      }
    }

    const manyItems: QuizItem[] = Array.from({ length: 12 }, (_, idx) => ({
      ...QUIZ_ITEMS[0]!,
      id: `q-mode-${idx}`,
      question: `سؤال ${idx + 1}`,
    }));
    const { unmount: unmountQuiz } = render(
      <StationQuizClient
        stationId="station-1"
        stationTitle="المحطة 1"
        items={manyItems}
      />,
    );
    const quickBtn = screen.getByRole('button', { name: /جولة سريعة/ });
    const fullBtn = screen.getByRole('button', { name: /جولة كاملة/ });
    expect(quickBtn).toHaveAttribute('aria-pressed', 'true');
    expect(fullBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(fullBtn);
    expect(fullBtn).toHaveAttribute('aria-pressed', 'true');
    unmountQuiz();

    render(
      <ExamClient
        stations={[
          {
            id: 'station-1',
            number: 1,
            title: 'التفكير الحاسوبي',
            lessons: [{ id: '1.3', title: 'العمليات الحسابية' }],
          },
        ]}
        quizPool={QUIZ_ITEMS}
      />,
    );
    expect(screen.getByRole('button', { name: '15 أسئلة' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: '10 أسئلة' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByRole('button', { name: '15 د' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('preserves a ReviewClient card rating made before the switched course stats resolve', async () => {
    let resolveTerm2Stats!: (stats: ReturnType<typeof deriveLearnerStats>) => void;
    vi.spyOn(progressStorage, 'getLearnerStats').mockImplementation(
      async (_db, options) => {
        if (options?.courseId === 'prep3-term2-ict') {
          return new Promise((resolve) => {
            resolveTerm2Stats = resolve;
          });
        }
        return deriveLearnerStats([], []);
      },
    );

    const mixedCards: FlashcardItem[] = [
      {
        id: 'fc-t1',
        stationId: 'station-1',
        microLessonId: '1.1',
        termEn: 'Print',
        termAr: 'طباعة',
        definition: 'إخراج النص',
      },
      {
        id: 'fc-t2',
        stationId: 'station-10',
        microLessonId: '10.1',
        termEn: 'Dict',
        termAr: 'قاموس',
        definition: 'مفتاح وقيمة',
      },
    ];

    render(
      <ReviewClient
        flashcards={mixedCards}
        stations={[
          { id: 'station-1', number: 1, title: 'محطة 1', termId: 'prep3-term1' },
          { id: 'station-10', number: 10, title: 'محطة 10', termId: 'prep3-term2' },
        ]}
      />,
    );

    await waitFor(() => expect(screen.getByText('Print')).toBeInTheDocument());

    // Switch course to Term 2 while Term 2 getLearnerStats is still pending
    window.dispatchEvent(
      new CustomEvent('sl-course-changed', { detail: 'prep3-term2-ict' }),
    );
    await waitFor(() => expect(screen.getByText('Dict')).toBeInTheDocument());

    // Learner taps "راجعها تاني" BEFORE Term 2 stats resolve
    fireEvent.click(screen.getByRole('button', { name: /راجعها تاني/ }));
    await waitFor(() => expect(screen.getByText(/انتهت جولة المراجعة!/)).toBeInTheDocument());

    // Now stale stored stats arrive saying 'known' -> must NOT overwrite local 'review_again'
    const baseStats = deriveLearnerStats([], []);
    baseStats.flashcardStates['fc-t2'] = {
      cardId: 'fc-t2',
      status: 'known',
      reviewCount: 1,
      lastReviewedAt: 1000,
    };
    resolveTerm2Stats(baseStats);
    await Promise.resolve();
    await Promise.resolve();

    expect(screen.getByText(/1 بطاقة في أولوية المراجعة/)).toBeInTheDocument();

    // Reset round ("بدء جولة مراجعة جديدة"): 'review_again' badge stays prioritized
    fireEvent.click(screen.getByRole('button', { name: /بدء جولة مراجعة جديدة/ }));
    expect(screen.getByText('في أولوية المراجعة')).toBeInTheDocument();
  });
});
