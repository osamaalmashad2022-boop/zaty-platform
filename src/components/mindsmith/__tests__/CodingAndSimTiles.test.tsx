import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import React from 'react';
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/storage/db';
import {
  getCourseProgressSummary,
  isTrackedTile,
  recordTileAttempt,
} from '@/lib/storage/progress';
import { terminateSkulptWorker } from '@/lib/python/skulptRunner';
import { createRealSkulptWorkerConstructor } from '@/lib/python/__tests__/skulptWorkerFixture';
import type { CoursePack, LessonTile } from '@/types/curriculum';
import {
  CodeViewTileView,
  PredictOutputTileView,
  SpotBugTileView,
} from '../CodingTiles';
import { CodeLabTileView } from '../CodeLabTileView';
import {
  InteractiveSimTileView,
  OrderFlowBuilderTileView,
} from '../FlowAndSimTiles';
import { LessonTileRenderer } from '../LessonTileRenderer';

describe('Orchid ICT Coding, Flowchart, and AI Simulation Tiles', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    await db.delete();
    await db.open();
    terminateSkulptWorker();
    vi.stubGlobal('Worker', createRealSkulptWorkerConstructor());
  });

  afterEach(() => {
    cleanup();
    terminateSkulptWorker();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    window.localStorage.clear();
  });

  it('CodeViewTileView renders highlighted LTR Python code, supports copy, and runs live via Skulpt', async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: writeTextMock },
    });

    render(
      <CodeViewTileView
        tileId="cv-1"
        data={{
          title: 'مثال المتغيرات والطباعة',
          code: 'name = "Zaty"\nprint("Hi", name)',
          highlightLines: [2],
          runnable: true,
          caption: 'نستخدم دالة `print()` لعرض المخرجات.',
        }}
      />,
    );

    const codeRegion = screen.getByRole('region', { name: 'شيفرة بايثون' });
    expect(codeRegion).toHaveAttribute('dir', 'ltr');

    fireEvent.click(screen.getByRole('button', { name: /نسخ/ }));
    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith('name = "Zaty"\nprint("Hi", name)');
      expect(screen.getByText('تم النسخ')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /جرّب تشغيل الكود/ }));
    await waitFor(() => {
      expect(screen.getByText('Hi Zaty', { selector: 'pre' })).toBeInTheDocument();
    });
  });

  it('PredictOutputTileView gates live Skulpt reveal on prediction selection and falls back gracefully without Worker', async () => {
    const onAttempt = vi.fn();
    const { unmount } = render(
      <PredictOutputTileView
        tileId="po-live"
        onAttempt={onAttempt}
        data={{
          prompt: 'توقّع مخرجات الكود الآتي قبل تشغيله:',
          code: 'x = 5\ny = 3\nprint(x + y)',
          runnable: true,
          options: [
            {
              id: 'o1',
              text: '53',
              isCorrect: false,
              feedback: 'الجمع العددي يحسب المجموع لا الدمج النصي.',
            },
            {
              id: 'o2',
              text: '8',
              isCorrect: true,
              feedback: 'ممتاز! المتغيران أعداد صحيحة.',
            },
          ],
          explanation: 'علامة + تجمع الأعداد الصحيحة `int`.',
        }}
      />,
    );

    const runBtn = screen.getByRole('button', { name: /شغّل الكود واكتشف الحقيقة/ });
    expect(runBtn).toBeDisabled();

    fireEvent.click(screen.getByRole('radio', { name: '8' }));
    expect(runBtn).toBeEnabled();
    fireEvent.click(runBtn);

    await waitFor(() => {
      expect(screen.getByText('توقّعك طابق الحقيقة تمامًا!')).toBeInTheDocument();
    });
    expect(screen.getByText('النتيجة الفعلية من بايثون')).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith('po-live', 'predictOutput', true, 1, undefined);
    unmount();

    // Without Worker -> graceful fallback to expectedOutput
    terminateSkulptWorker();
    vi.stubGlobal('Worker', undefined);
    const onFallbackAttempt = vi.fn();
    render(
      <PredictOutputTileView
        tileId="po-fallback"
        onAttempt={onFallbackAttempt}
        data={{
          prompt: 'توقّع المخرجات:',
          code: 'print("OK")',
          runnable: true,
          expectedOutput: 'OK',
          options: [
            { id: 'a', text: 'OK', isCorrect: true, feedback: 'سليم' },
            { id: 'b', text: 'Error', isCorrect: false, feedback: 'خاطئ' },
          ],
          explanation: 'يطبع OK مباشرة.',
        }}
      />,
    );

    fireEvent.click(screen.getByRole('radio', { name: 'Error' }));
    fireEvent.click(screen.getByRole('button', { name: /شغّل الكود واكتشف الحقيقة/ }));

    await waitFor(() => {
      expect(screen.getByText('النتيجة الفعلية')).toBeInTheDocument();
    });
    expect(screen.getByText('OK', { selector: 'pre' })).toBeInTheDocument();
    expect(onFallbackAttempt).toHaveBeenCalledWith(
      'po-fallback',
      'predictOutput',
      false,
      1,
      'prediction_mismatch',
    );
  });

  it('SpotBugTileView supports both code line debugging and conceptual step debugging', () => {
    const onCodeAttempt = vi.fn();
    const { unmount } = render(
      <SpotBugTileView
        tileId="sb-code"
        onAttempt={onCodeAttempt}
        data={{
          mode: 'code',
          prompt: 'اضغط على السطر الذي يحتوي على الخطأ البرمجي:',
          code: 'age = 15\nif age >= 14\n    print("Pass")',
          bugLine: 2,
          fixedLine: 'if age >= 14:',
          fixExplanation: 'تحتاج جملة الشرط `if` إلى النقطتين `:` في نهايتها.',
        }}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /فحص السطر 1/ }));
    expect(onCodeAttempt).toHaveBeenCalledWith('sb-code', 'spotBug', false, 1, 'wrong_bug_line');

    fireEvent.click(screen.getByRole('button', { name: /فحص السطر 2/ }));
    expect(screen.getByText('عين مبرمج! اكتشفت الخطأ بنجاح.')).toBeInTheDocument();
    expect(screen.getByText('الخطأ هنا!')).toBeInTheDocument();
    expect(onCodeAttempt).toHaveBeenLastCalledWith('sb-code', 'spotBug', true, 2);
    unmount();

    const onStepAttempt = vi.fn();
    render(
      <SpotBugTileView
        tileId="sb-steps"
        onAttempt={onStepAttempt}
        data={{
          mode: 'steps',
          prompt: 'اكتشف الخطوة المنطقية الخاطئة في خوارزمية حساب المتوسط:',
          items: [
            { id: 's1', text: 'إدخال الرقمين `a` و `b`', wrongFeedback: 'هذه خطوة إدخال سليمة.' },
            { id: 's2', text: 'حساب `avg = a + b / 2` بدون أقواس' },
            { id: 's3', text: 'طباعة الناتج', wrongFeedback: 'الطباعة في النهاية خطوة صحيحة.' },
          ],
          bugItemId: 's2',
          fixedLine: 'avg = (a + b) / 2',
          fixExplanation: 'الأقواس ضرورية لجمع العددين قبل القسمة على ٢.',
        }}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /إدخال الرقمين/ }));
    expect(screen.getByText('هذه خطوة إدخال سليمة.')).toBeInTheDocument();
    expect(onStepAttempt).toHaveBeenCalledWith('sb-steps', 'spotBug', false, 1, 'wrong_bug_step');

    fireEvent.click(screen.getByRole('button', { name: /حساب/ }));
    expect(screen.getByText('avg = (a + b) / 2')).toBeInTheDocument();
    expect(onStepAttempt).toHaveBeenLastCalledWith('sb-steps', 'spotBug', true, 2);
  });

  it('CodeLabTileView handles fillLine quickChips, progressive 3-level hints, scaffolded failure/solution reveal, and interactive stdin', async () => {
    const onFillAttempt = vi.fn();
    const { unmount: unmountFill } = render(
      <CodeLabTileView
        tileId="cl-fill"
        onAttempt={onFillAttempt}
        data={{
          mode: 'fillLine',
          prompt: 'أكمل الطباعة لحساب مساحة المستطيل `4 * 5`:',
          starterCode: 'w = 4\nh = 5\nprint(___)',
          quickChips: ['w * h', 'w + h'],
          hints: ['فكّر في معامل الضرب.', 'نضرب العرض في الطول.', 'اكتب `w * h` داخل القوسين.'],
          solutionCode: 'w = 4\nh = 5\nprint(w * h)',
          checks: [
            {
              id: 'area-20',
              label: 'طباعة المساحة 20',
              contains: '20',
              expectedOutputRegex: '^20$',
            },
          ],
          hint: 'تأكد من ضرب الطول في العرض.',
        }}
      />,
    );

    // Hint progression: 1 -> 2 -> 3
    fireEvent.click(screen.getByRole('button', { name: /عرض تلميح/ }));
    expect(screen.getByText(/فكّر في معامل الضرب/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /عرض التلميح التالي/ }));
    expect(screen.getByText(/نضرب العرض في الطول/)).toBeInTheDocument();

    // Quick chip replaces ___ directly
    fireEvent.click(screen.getByRole('button', { name: 'w * h' }));
    const editor = screen.getByLabelText('محرر كود Python') as HTMLTextAreaElement;
    expect(editor.value).toContain('print(w * h)');

    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => {
      expect(screen.getByText('ممتاز يا مبرمج! كل الاختبارات نجحت.')).toBeInTheDocument();
    });
    expect(onFillAttempt).toHaveBeenCalledWith('cl-fill', 'codeLab', true, 1, undefined);
    unmountFill();

    // Scaffolded failed attempt + solution reveal + FreeRun input() prompt
    const onScaffoldAttempt = vi.fn();
    render(
      <CodeLabTileView
        tileId="cl-scaffold"
        onAttempt={onScaffoldAttempt}
        data={{
          mode: 'scaffolded',
          prompt: 'استقبل اسم المتعلم واطبعه:',
          starterCode: 'name = input("Name:")\nprint("Hello", name)',
          solutionCode: 'name = input("Name:")\nprint("Hello", name)',
          hint: 'استخدم input ثم print.',
          checks: [
            {
              id: 'greet-check',
              label: 'ترحيب باسم سارة',
              stdin: ['Sara'],
              contains: 'Hello Sara',
            },
          ],
        }}
      />,
    );

    const scEditor = screen.getByLabelText('محرر كود Python') as HTMLTextAreaElement;
    fireEvent.change(scEditor, { target: { value: 'print("Wrong")' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));

    await waitFor(() => {
      expect(screen.getByText(/لم يطابق ✗/)).toBeInTheDocument();
    });
    expect(onScaffoldAttempt).toHaveBeenCalledWith(
      'cl-scaffold',
      'codeLab',
      false,
      1,
      'code_check_failed',
    );

    // Reveal solution button unlocked after failed attempt
    fireEvent.click(screen.getByRole('button', { name: /عرض الحل النموذجي للمساعدة/ }));
    expect(screen.getByText(/الحل النموذجي — اقرأه/)).toBeInTheDocument();

    // Test interactive stdin via Run button after restoring starterCode
    fireEvent.click(screen.getByRole('button', { name: /إعادة الكود الأصلي/ }));
    fireEvent.click(screen.getByRole('button', { name: /^شغّل الكود$/ }));
    const stdinInput = await screen.findByPlaceholderText('اكتب القيمة واضغط Enter...');
    fireEvent.change(stdinInput, { target: { value: 'Omar' } });
    fireEvent.submit(stdinInput.closest('form')!);

    await waitFor(() => {
      expect(screen.getByText(/Hello Omar/)).toBeInTheDocument();
    });
  });

  it('OrderFlowBuilderTileView shuffles away from answer and verifies flowchart reordering', () => {
    const onAttempt = vi.fn();
    render(
      <OrderFlowBuilderTileView
        tileId="of-1"
        onAttempt={onAttempt}
        data={{
          mode: 'flowchart',
          prompt: 'رتّب خطوات خريطة التدفق لقراءة درجة الحرارة وطباعتها:',
          items: [
            { id: 'start', label: 'Start', shape: 'oval' },
            { id: 'input', label: 'اقرأ temp', shape: 'parallelogram' },
            { id: 'print', label: 'اطبع temp', shape: 'parallelogram' },
            { id: 'end', label: 'End', shape: 'oval' },
          ],
          correctOrder: ['start', 'input', 'print', 'end'],
          feedback: {
            correct: 'ترتيب ممتاز لخريطة التدفق!',
            incorrect: 'راجع الترتيب المنطقي للبداية والنهاية.',
          },
        }}
      />,
    );

    // Checking initially must fail because shuffleAvoidingAnswer guarantees not solved at start
    fireEvent.click(screen.getByRole('button', { name: 'تحقق من الترتيب' }));
    expect(screen.getByText('راجع الترتيب المنطقي للبداية والنهاية.')).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith(
      'of-1',
      'orderFlowBuilder',
      false,
      1,
      'order_mismatch',
    );
  });

  it('InteractiveSimTileView executes linearModel, trapDetector, and multi-round gansArena accurately', () => {
    // 1. linearModel
    const onLinear = vi.fn();
    const { unmount: unmountLinear } = render(
      <InteractiveSimTileView
        tileId="sim-linear"
        onAttempt={onLinear}
        data={{
          mode: 'linearModel',
          prompt: 'اضبط النموذج الخطي للوصول إلى y = 50 عند x = 4:',
          initialX: 4,
          initialW: 5,
          initialB: 10,
          targetChallenge: {
            prompt: 'اجعل قيمة y تساوي 50 بتعديل w و b:',
            lockX: 4,
            targetY: 50,
            expectedW: 10,
            expectedB: 10,
            successFeedback: 'أحسنت! ضبطت الوزن والانحياز بدقة.',
          },
        }}
      />,
    );

    const wSlider = screen.getByRole('slider', { name: /الوزن \/ المعامل/ }) as HTMLInputElement;
    fireEvent.change(wSlider, { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: 'تحقق من النموذج' }));
    expect(screen.getByText('أحسنت! ضبطت الوزن والانحياز بدقة.')).toBeInTheDocument();
    expect(onLinear).toHaveBeenCalledWith('sim-linear', 'interactiveSim', true, 1, undefined);
    unmountLinear();

    // 2. trapDetector (only marks solved when ALL traps uncovered)
    const onTrap = vi.fn();
    const { unmount: unmountTrap } = render(
      <InteractiveSimTileView
        tileId="sim-trap"
        onAttempt={onTrap}
        data={{
          mode: 'trapDetector',
          prompt: 'افحص الرسالة وحدّد الفخين:',
          scene: 'privacyAlert',
          cardTitle: 'طلب صلاحية مشبوه',
          items: [
            { id: 'safe', label: 'تغيير اسم العرض', isTrap: false, clueAr: 'خيار طبيعي وآمن.' },
            { id: 't1', label: 'طلب كلمة المرور عبر رابط خارجي', isTrap: true, clueAr: 'تصيّد إلكتروني واضح!' },
            { id: 't2', label: 'استعجال فوري خلال ٦٠ ثانية', isTrap: true, clueAr: 'تكتيك ضغط نفسي.' },
          ],
        }}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /تغيير اسم العرض/ }));
    expect(onTrap).toHaveBeenCalledWith(
      'sim-trap',
      'interactiveSim',
      false,
      1,
      'false_positive_safe_item',
    );
    fireEvent.click(screen.getByRole('button', { name: /طلب كلمة المرور عبر رابط خارجي/ }));
    // Still 1 of 2 traps found -> should NOT mark solved yet!
    expect(onTrap).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /استعجال فوري خلال ٦٠ ثانية/ }));
    expect(onTrap).toHaveBeenLastCalledWith('sim-trap', 'interactiveSim', true, 3);
    expect(screen.getByText(/تم اكتشاف ٢ من ٢ فخاخ/)).toBeInTheDocument();
    unmountTrap();

    // 3. gansArena (only marks solved when ALL rounds are evaluated accurately)
    const onGans = vi.fn();
    render(
      <InteractiveSimTileView
        tileId="sim-gans"
        onAttempt={onGans}
        data={{
          mode: 'gansArena',
          prompt: 'تابع تطور المولّد أمام المحقّق:',
          rounds: [
            {
              id: 'r1',
              roundNumber: 1,
              generatorOutput: 'صورة فيها ٦ أصابع في اليد',
              flawCue: 'تفصيل تشريحي غير منطقي',
              realismScore: 30,
              fooledDiscriminator: false,
              feedbackCorrect: 'صحيح! العيوب الواضحة تجعل التزييف مكشوفًا.',
              feedbackWrong: 'راقب عدد الأصابع أولًا قبل الحكم.',
            },
            {
              id: 'r2',
              roundNumber: 2,
              generatorOutput: 'صورة بإضاءة طبيعية وتفاصيل دقيقة',
              flawCue: 'تناسق كامل في الظلال',
              realismScore: 95,
              fooledDiscriminator: true,
              feedbackCorrect: 'أحسنت! التنافس المستمر طوّر جودة المولّد.',
              feedbackWrong: 'في الجولة الثانية أتقن المولّد الإضاءة تمامًا.',
            },
          ],
        }}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'مزيّفة — كشفها المحقّق!' }));
    expect(onGans).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'الجولة التالية' }));
    fireEvent.click(screen.getByRole('button', { name: 'صورة متقنة — خدعت المحقّق' }));
    expect(onGans).toHaveBeenCalledWith('sim-gans', 'interactiveSim', true, 2);
  });

  it('tracks predictOutput, spotBug, orderFlowBuilder, codeLab, and interactiveSim in isTrackedTile & Dexie progress summary', async () => {
    const tiles: LessonTile[] = [
      { id: 't-cv', type: 'codeView', data: { code: 'print(1)' } },
      {
        id: 't-po',
        type: 'predictOutput',
        data: {
          prompt: 'p',
          options: [{ id: 'a', text: '1', isCorrect: true, feedback: 'f' }],
          explanation: 'e',
        },
      },
      {
        id: 't-sb',
        type: 'spotBug',
        data: {
          mode: 'code',
          prompt: 'p',
          code: 'x=1',
          bugLine: 1,
          fixedLine: 'x = 1',
          fixExplanation: 'f',
        },
      },
      {
        id: 't-of',
        type: 'orderFlowBuilder',
        data: {
          mode: 'steps',
          prompt: 'p',
          items: [{ id: 'a', label: 'A' }],
          correctOrder: ['a'],
          feedback: { correct: 'c', incorrect: 'i' },
        },
      },
      {
        id: 't-cl',
        type: 'codeLab',
        data: {
          mode: 'freeRun',
          prompt: 'p',
          starterCode: 'print(1)',
          solutionCode: 'print(1)',
          hint: 'h',
          checks: [],
        },
      },
      {
        id: 't-sim',
        type: 'interactiveSim',
        data: {
          mode: 'linearModel',
          prompt: 'p',
        },
      },
    ];

    expect(isTrackedTile(tiles[0])).toBe(false);
    expect(isTrackedTile(tiles[1])).toBe(true);
    expect(isTrackedTile(tiles[2])).toBe(true);
    expect(isTrackedTile(tiles[3])).toBe(true);
    expect(isTrackedTile(tiles[4])).toBe(true);
    expect(isTrackedTile(tiles[5])).toBe(true);

    // LessonTileRenderer dispatches all coding/sim types without crashing
    const dummyCourse: CoursePack = {
      id: 'prep3-term1-ict',
      courseId: 'prep3-term1-ict',
      title: 'تكنولوجيا المعلومات',
      grade: 'الصف الثالث الإعدادي',
      term: 'الفصل الدراسي الأول',
      units: [
        {
          id: 'ict-p3t1-u1',
          number: 1,
          title: 'مقدمة في بايثون',
          description: 'وحدة تجريبية',
          textbookPages: 'ص 4-10',
          lessons: [
            {
              id: 'ict-p3t1-u1-l1',
              courseId: 'prep3-term1-ict',
              unitId: 'ict-p3t1-u1',
              order: 1,
              title: 'الدرس الأول',
              coverImage: 'science/u1/cover-l1.png',
              durationMin: 10,
              contentVersion: 1,
              summary: 'ملخص تجريبي',
              objectives: ['هدف تجريبي'],
              flashcards: [],
              sections: [
                {
                  id: 'ict-p3t1-u1-l1-s1',
                  title: 'تطبيق بايثون',
                  kind: 'activity',
                  tiles,
                },
              ],
            },
          ],
          examBank: [],
        },
      ],
    };

    const { unmount } = render(
      <div>
        {tiles.map((t) => (
          <LessonTileRenderer
            key={t.id}
            tile={t}
            courseId="prep3-term1-ict"
            lessonId="ict-p3t1-u1-l1"
          />
        ))}
      </div>,
    );
    expect(screen.getByText('مثال Python')).toBeInTheDocument();
    expect(screen.getByText(/توقّع قبل التشغيل/)).toBeInTheDocument();
    unmount();

    await recordTileAttempt(
      'prep3-term1-ict',
      'ict-p3t1-u1-l1',
      'ict-p3t1-u1-l1-s1',
      't-cl',
      'codeLab',
      true,
      1,
    );

    const summary = await getCourseProgressSummary(dummyCourse);
    const secProg = summary.lessons['ict-p3t1-u1-l1']?.sections['ict-p3t1-u1-l1-s1'];
    expect(secProg?.totalTrackedTiles).toBe(5);
    expect(secProg?.completedTrackedTiles).toBe(1);
    // (0 visited + 1 completed) / (1 + 5 total) = 17%
    expect(secProg?.percent).toBe(17);
  });

  it('CodeViewTileView passes data.files to VFS and PredictOutputTileView renders terminal during interactive input() and skips onAttempt on stop', async () => {
    const { unmount } = render(
      <CodeViewTileView
        tileId="cv-files"
        data={{
          title: 'قراءة ملف',
          code: 'print(open("notes.txt", "r").read())',
          files: { 'notes.txt': 'seeded-from-tile' },
          runnable: true,
        }}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /جرّب تشغيل الكود/ }));
    await waitFor(() => {
      expect(screen.getByText(/seeded-from-tile/)).toBeInTheDocument();
    });
    unmount();

    const onAttempt = vi.fn();
    render(
      <PredictOutputTileView
        tileId="po-interactive"
        onAttempt={onAttempt}
        data={{
          prompt: 'توقّع مخرجات البرنامج التفاعلي:',
          code: 'name = input("Your name:")\nprint("Hi", name)',
          runnable: true,
          options: [
            { id: 'a', text: 'Hi Zaty', isCorrect: true, feedback: 'ممتاز' },
            { id: 'b', text: 'Error', isCorrect: false, feedback: 'خاطئ' },
          ],
          explanation: 'يطبع Hi ثم الاسم المدخل.',
        }}
      />,
    );

    fireEvent.click(screen.getByRole('radio', { name: 'Hi Zaty' }));
    fireEvent.click(screen.getByRole('button', { name: /شغّل الكود واكتشف الحقيقة/ }));

    // Terminal must become visible while waiting for interactive input() BEFORE reveal
    const stdinInput = await screen.findByPlaceholderText('اكتب القيمة واضغط Enter...');
    fireEvent.change(stdinInput, { target: { value: 'DraftBeforeStop' } });

    // Stopping before submission must NOT record an attempt or reveal answer
    fireEvent.click(screen.getByRole('button', { name: /إيقاف التشغيل/ }));
    await waitFor(() => {
      expect(screen.queryByPlaceholderText('اكتب القيمة واضغط Enter...')).not.toBeInTheDocument();
    });
    expect(onAttempt).not.toHaveBeenCalled();

    // Subsequent interactive run must start with an empty inputDraft and succeed
    fireEvent.click(screen.getByRole('button', { name: /شغّل الكود واكتشف الحقيقة/ }));
    const nextStdinInput = (await screen.findByPlaceholderText(
      'اكتب القيمة واضغط Enter...',
    )) as HTMLInputElement;
    expect(nextStdinInput.value).toBe('');

    fireEvent.change(nextStdinInput, { target: { value: 'Zaty' } });
    fireEvent.submit(nextStdinInput.closest('form')!);

    await waitFor(() => {
      expect(screen.getByText('توقّعك طابق الحقيقة تمامًا!')).toBeInTheDocument();
    });
    expect(screen.getByText('Hi Zaty', { selector: 'pre' })).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith('po-interactive', 'predictOutput', true, 1, undefined);
  });

  it('CodeLabTileView preserves Tab/Shift+Tab navigation, inline # TODO chips, solution gating, edit revision isolation, and unavailable Worker retry', async () => {
    const onAttempt = vi.fn();
    const { unmount } = render(
      <CodeLabTileView
        tileId="cl-fixes"
        onAttempt={onAttempt}
        data={{
          mode: 'fillLine',
          prompt: 'عدّل الكود:',
          starterCode: 'width = 4 # TODO\nprint(width * 2)',
          quickChips: ['# updated'],
          solutionCode: 'width = 4\nprint(width * 2)',
          hint: 'تأكد من القيمة.',
          checks: [{ id: 'c1', contains: '8', expectedOutputRegex: '^8$' }],
        }}
      />,
    );

    const editor = screen.getByLabelText('محرر كود Python') as HTMLTextAreaElement;

    // Tab and Shift+Tab must NOT be prevented so native keyboard focus navigation works
    const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    editor.dispatchEvent(tabEvent);
    expect(tabEvent.defaultPrevented).toBe(false);

    const shiftTabEvent = new KeyboardEvent('keydown', {
      key: 'Tab',
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    });
    editor.dispatchEvent(shiftTabEvent);
    expect(shiftTabEvent.defaultPrevented).toBe(false);

    // Inline # TODO preserves `width = 4 ` and replaces only the marker
    fireEvent.click(screen.getByRole('button', { name: '# updated' }));
    expect(editor.value).toBe('width = 4 # updated\nprint(width * 2)');

    // Passing check + clicking Run or Restore must NOT unlock the solution button
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => {
      expect(screen.getByText('ممتاز يا مبرمج! كل الاختبارات نجحت.')).toBeInTheDocument();
    });
    expect(screen.queryByRole('button', { name: /عرض الحل النموذجي للمساعدة/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^شغّل الكود$/ }));
    await waitFor(() => {
      expect(screen.getByText('8')).toBeInTheDocument();
    });
    expect(screen.queryByRole('button', { name: /عرض الحل النموذجي للمساعدة/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /إعادة الكود الأصلي/ }));
    expect(screen.queryByRole('button', { name: /عرض الحل النموذجي للمساعدة/ })).not.toBeInTheDocument();

    // Editing after check clears stale evaluation feedback; changing code clears terminal or feedback
    fireEvent.change(editor, { target: { value: 'width = 4\nprint(width * 2)' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => {
      expect(screen.getByText('ممتاز يا مبرمج! كل الاختبارات نجحت.')).toBeInTheDocument();
    });
    fireEvent.change(editor, { target: { value: 'print(999)' } });
    expect(screen.queryByText('ممتاز يا مبرمج! كل الاختبارات نجحت.')).not.toBeInTheDocument();
    unmount();

    // In-flight check completing after a later edit must NOT display stale feedback for the newer edit
    let resolveDelayedCheck!: (ev: MessageEvent) => void;
    class DelayedCheckWorker {
      private listeners = new Set<(ev: MessageEvent) => void>();
      addEventListener(type: string, cb: (ev: MessageEvent) => void) {
        if (type === 'message') this.listeners.add(cb);
      }
      removeEventListener(type: string, cb: (ev: MessageEvent) => void) {
        if (type === 'message') this.listeners.delete(cb);
      }
      postMessage(msg: { type: string; runId: string }) {
        if (msg.type === 'run') {
          resolveDelayedCheck = () => {
            for (const cb of this.listeners) {
              cb({
                data: {
                  type: 'result',
                  runId: msg.runId,
                  ok: true,
                  stdout: '10\n',
                  durationMs: 2,
                },
              } as MessageEvent);
            }
          };
        }
      }
      terminate() {}
    }

    terminateSkulptWorker();
    vi.stubGlobal('Worker', DelayedCheckWorker as unknown as typeof Worker);
    const onStaleAttempt = vi.fn();
    const { unmount: unmountStale } = render(
      <CodeLabTileView
        tileId="cl-stale"
        onAttempt={onStaleAttempt}
        data={{
          mode: 'freeRun',
          prompt: 'اطبع 10:',
          starterCode: 'print(10)',
          solutionCode: 'print(10)',
          hint: 'print(10)',
          checks: [{ id: 'c10', contains: '10' }],
        }}
      />,
    );

    const staleEditor = screen.getByLabelText('محرر كود Python') as HTMLTextAreaElement;
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    // Edit while check is still in flight
    fireEvent.change(staleEditor, { target: { value: 'print(999)' } });
    resolveDelayedCheck({} as MessageEvent);

    await waitFor(() => {
      expect(onStaleAttempt).toHaveBeenCalledWith('cl-stale', 'codeLab', true, 1, undefined);
    });
    expect(screen.queryByText('ممتاز يا مبرمج! كل الاختبارات نجحت.')).not.toBeInTheDocument();
    unmountStale();

    // Unavailable Worker -> retry message without incrementing attempts or calling onAttempt
    terminateSkulptWorker();
    vi.stubGlobal('Worker', undefined);
    const onUnavailableAttempt = vi.fn();
    render(
      <CodeLabTileView
        tileId="cl-unavail"
        onAttempt={onUnavailableAttempt}
        data={{
          mode: 'freeRun',
          prompt: 'اطبع 1:',
          starterCode: 'print(1)',
          solutionCode: 'print(1)',
          hint: 'print(1)',
          checks: [{ id: 'c1', contains: '1' }],
        }}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => {
      expect(screen.getByText(/تعذّر تشغيل مفسّر Python في المتصفح حاليًا/)).toBeInTheDocument();
    });
    expect(onUnavailableAttempt).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: /عرض الحل النموذجي للمساعدة/ })).not.toBeInTheDocument();
  });

  it('validates OrderFlowBuilder, TrapDetector (cardSubtitle + 0-trap guard), GansArena, SpotBug, and LinearModel step precision & slope', () => {
    // 1. OrderFlowBuilder rejects malformed length mismatch before grading
    const onMalformedOrder = vi.fn();
    const { unmount: unmountOrder } = render(
      <OrderFlowBuilderTileView
        tileId="of-bad"
        onAttempt={onMalformedOrder}
        data={{
          mode: 'steps',
          prompt: 'قائمة غير صالحة',
          items: [
            { id: 'a', label: 'A' },
            { id: 'b', label: 'B' },
          ],
          correctOrder: ['a', 'b', 'c'],
          feedback: { correct: 'c', incorrect: 'i' },
        }}
      />,
    );
    expect(screen.queryByRole('button', { name: 'تحقق من الترتيب' })).not.toBeInTheDocument();
    unmountOrder();

    // 2. LinearModel normalizes stepped floats (0.1 + 0.2 = 0.3) and keeps slope accurate when yEnd > maxY
    const onLinearFloat = vi.fn();
    const { unmount: unmountLinear } = render(
      <InteractiveSimTileView
        tileId="sim-float"
        onAttempt={onLinearFloat}
        data={{
          mode: 'linearModel',
          prompt: 'اضبط المعاملات العشرية:',
          initialX: 10,
          minX: 0,
          maxX: 12,
          initialW: 0.1,
          minW: 0,
          maxW: 2,
          stepW: 0.1,
          initialB: 0,
          minB: 0,
          maxB: 20,
          stepB: 0.2,
          maxY: 10,
          targetChallenge: {
            prompt: 'اضبط w = 0.3 و b = 0.6',
            lockX: 10,
            targetY: 3.6,
            expectedW: 0.3,
            expectedB: 0.6,
            tolerance: 0.05,
            successFeedback: 'ضبط عشري دقيق!',
          },
        }}
      />,
    );

    const plusW = screen.getByRole('button', { name: /زيادة الوزن/ });
    const plusB = screen.getByRole('button', { name: /زيادة الانحياز/ });
    fireEvent.click(plusW);
    fireEvent.click(plusW); // 0.1 -> 0.2 -> 0.3 (would be 0.30000000000000004 without normalization)
    fireEvent.click(plusB);
    fireEvent.click(plusB);
    fireEvent.click(plusB); // 0 -> 0.6 (0.2*3 = 0.6000000000000001 without normalization)
    fireEvent.click(screen.getByRole('button', { name: 'تحقق من النموذج' }));
    expect(screen.getByText('ضبط عشري دقيق!')).toBeInTheDocument();
    expect(onLinearFloat).toHaveBeenCalledWith('sim-float', 'interactiveSim', true, 1, undefined);

    // Verify graph line slope matches current circle even when yEnd > maxY
    const wRange = screen.getByRole('slider', { name: /الوزن/ });
    fireEvent.change(wRange, { target: { value: '1.5' } }); // yStart = 0.6, yEnd = 18.6 > maxY (10), predictedY = 15.6
    const svg = screen.getByRole('img', { name: /رسم بياني خطي/ });
    const lines = svg.querySelectorAll('line');
    const modelLine = lines[2]!;
    const circle = svg.querySelector('circle')!;
    const x1 = Number(modelLine.getAttribute('x1'));
    const y1 = Number(modelLine.getAttribute('y1'));
    const x2 = Number(modelLine.getAttribute('x2'));
    const y2 = Number(modelLine.getAttribute('y2'));
    const cx = Number(circle.getAttribute('cx'));
    const cy = Number(circle.getAttribute('cy'));
    const lineYAtCx = y1 + ((cx - x1) / (x2 - x1)) * (y2 - y1);
    expect(cy).toBeCloseTo(lineYAtCx, 5);
    // Gauge remains saturated at maxY (10)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '10');
    unmountLinear();

    // 3. TrapDetector renders cardSubtitle beneath cardTitle and rejects 0-trap cards
    const { unmount: unmountTrapSub } = render(
      <InteractiveSimTileView
        tileId="sim-trap-sub"
        data={{
          mode: 'trapDetector',
          prompt: 'افحص البطاقة:',
          cardTitle: 'عنوان البطاقة',
          cardSubtitle: 'وصف فرعي للبطاقة',
          items: [{ id: 't1', label: 'رابط مريب', isTrap: true, clueAr: 'تحقق من الرابط' }],
        }}
      />,
    );
    expect(screen.getByText('عنوان البطاقة')).toBeInTheDocument();
    expect(screen.getByText('وصف فرعي للبطاقة')).toBeInTheDocument();
    unmountTrapSub();

    // 4. Progress tracking excludes codeView (even with runtime override), 0-trap trapDetector, empty gansArena, malformed orderFlow, invalid spotBug
    const forcedCodeView = {
      id: 'bad-cv',
      type: 'codeView',
      trackProgress: true,
      data: { code: 'print(1)' },
    } as unknown as LessonTile;
    const allSafeTrap: LessonTile = {
      id: 'bad-trap',
      type: 'interactiveSim',
      data: {
        mode: 'trapDetector',
        prompt: 'p',
        cardTitle: 'c',
        items: [{ id: 's', label: 'safe', isTrap: false, clueAr: 'ok' }],
      },
    };
    const emptyGans = {
      id: 'bad-gans',
      type: 'interactiveSim',
      data: { mode: 'gansArena', prompt: 'p', rounds: [] },
    } as unknown as LessonTile;
    const badSpotBug: LessonTile = {
      id: 'bad-sb',
      type: 'spotBug',
      data: {
        mode: 'code',
        prompt: 'p',
        code: 'x = 1',
        bugLine: 5,
        fixedLine: 'x = 1',
        fixExplanation: 'e',
      },
    };

    expect(isTrackedTile(forcedCodeView)).toBe(false);
    expect(isTrackedTile(allSafeTrap)).toBe(false);
    expect(isTrackedTile(emptyGans)).toBe(false);
    expect(isTrackedTile(badSpotBug)).toBe(false);

    // Invalid SpotBug & 0-trap TrapDetector & empty GansArena render null safely
    const { container: badSbContainer, unmount: unmountBadSb } = render(
      <SpotBugTileView tileId="bad-sb-ui" data={badSpotBug.data} />,
    );
    expect(badSbContainer.innerHTML).toBe('');
    unmountBadSb();

    const { container: badTrapContainer, unmount: unmountBadTrap } = render(
      <InteractiveSimTileView tileId="bad-trap-ui" data={allSafeTrap.data} />,
    );
    expect(badTrapContainer.innerHTML).toBe('');
    unmountBadTrap();
  });

  it('CodeLabTileView clears terminal stdout on check start, shows in-progress state, aborts batch on reset, and keeps solution unlocked after genuine failure', async () => {
    const postedCheckCodes: string[] = [];
    let pendingWorkerResolve: ((ev: MessageEvent) => void) | null = null;
    let firstRunDone = false;

    class ControllableCheckWorker {
      private listeners = new Set<(ev: MessageEvent) => void>();
      terminated = false;
      addEventListener(type: string, cb: (ev: MessageEvent) => void) {
        if (type === 'message') this.listeners.add(cb);
      }
      removeEventListener(type: string, cb: (ev: MessageEvent) => void) {
        if (type === 'message') this.listeners.delete(cb);
      }
      postMessage(msg: { type: string; runId: string; code?: string }) {
        if (msg.type === 'run') {
          postedCheckCodes.push(msg.code ?? '');
          if (!firstRunDone) {
            firstRunDone = true;
            queueMicrotask(() => {
              for (const cb of this.listeners) {
                cb({
                  data: {
                    type: 'result',
                    runId: msg.runId,
                    ok: true,
                    stdout: 'PREVIOUS_RUN_STDOUT\n',
                    durationMs: 2,
                  },
                } as MessageEvent);
              }
            });
            return;
          }
          pendingWorkerResolve = () => {
            for (const cb of this.listeners) {
              cb({
                data: {
                  type: 'result',
                  runId: msg.runId,
                  ok: false,
                  stdout: '',
                  errorRaw: 'ValueError: wrong',
                  durationMs: 2,
                },
              } as MessageEvent);
            }
          };
        }
      }
      terminate() {
        this.terminated = true;
      }
    }

    terminateSkulptWorker();
    vi.stubGlobal('Worker', ControllableCheckWorker as unknown as typeof Worker);

    const onAttempt = vi.fn();
    render(
      <CodeLabTileView
        tileId="cl-batch-abort"
        onAttempt={onAttempt}
        data={{
          mode: 'freeRun',
          prompt: 'اطبع قيمة:',
          starterCode: 'print("PREVIOUS_RUN_STDOUT")',
          solutionCode: 'print("OK")',
          hint: 'اطبع OK',
          checks: [
            { id: 'chk-1', stdin: ['1'], contains: 'OK' },
            { id: 'chk-2', stdin: ['2'], contains: 'OK' },
          ],
        }}
      />,
    );

    // Run once to populate terminal stdout
    fireEvent.click(screen.getByRole('button', { name: /^شغّل الكود$/ }));
    await waitFor(() => {
      expect(screen.getByText('PREVIOUS_RUN_STDOUT')).toBeInTheDocument();
    });

    // Start check -> previous stdout must clear immediately and terminal shows in-progress indicator
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    expect(screen.queryByText('PREVIOUS_RUN_STDOUT')).not.toBeInTheDocument();
    expect(screen.getByText('قيد التشغيل...')).toBeInTheDocument();
    expect(postedCheckCodes).toHaveLength(2); // 1 Run + check #1 (check #2 not posted yet)

    // Reset mid-check -> aborts batch without submitting check #2 and without recording attempt
    fireEvent.click(screen.getByRole('button', { name: /إعادة الكود الأصلي/ }));
    expect(onAttempt).not.toHaveBeenCalled();

    // Now start a new check and let both checks finish with failure -> unlocks solution
    firstRunDone = true;
    const editor = screen.getByLabelText('محرر كود Python') as HTMLTextAreaElement;
    fireEvent.change(editor, { target: { value: 'print("WRONG")' } });
    fireEvent.click(screen.getByRole('button', { name: /تحقق من الحل/ }));
    await waitFor(() => {
      expect(pendingWorkerResolve).not.toBeNull();
    });
    pendingWorkerResolve!({} as MessageEvent);
    await waitFor(() => {
      expect(postedCheckCodes).toHaveLength(4);
    });
    pendingWorkerResolve!({} as MessageEvent);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /عرض الحل النموذجي للمساعدة/ })).toBeInTheDocument();
    });

    // Clearing evalResult via Restore after a genuine failure keeps solution accessible
    fireEvent.click(screen.getByRole('button', { name: /إعادة الكود الأصلي/ }));
    expect(screen.getByRole('button', { name: /عرض الحل النموذجي للمساعدة/ })).toBeInTheDocument();
  });
});
