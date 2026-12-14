import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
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

function createRealSkulptWorkerConstructor() {
  const workerPath = path.resolve(process.cwd(), 'public/workers/skulpt-worker.js');
  const skulptMinPath = path.resolve(process.cwd(), 'public/vendor/skulpt/skulpt.min.js');
  const skulptStdlibPath = path.resolve(process.cwd(), 'public/vendor/skulpt/skulpt-stdlib.js');

  const workerSrc = fs.readFileSync(workerPath, 'utf8');
  const skulptMinSrc = fs.readFileSync(skulptMinPath, 'utf8');
  const skulptStdlibSrc = fs.readFileSync(skulptStdlibPath, 'utf8');

  return class RealSkulptWorker {
    private messageListeners = new Set<(event: MessageEvent) => void>();
    private errorListeners = new Set<(event: ErrorEvent) => void>();
    private terminated = false;
    private ctx: Record<string, unknown>;

    constructor() {
      const dispatchMessage = (data: unknown) => {
        if (this.terminated) return;
        const event = { data } as MessageEvent;
        for (const listener of Array.from(this.messageListeners)) {
          listener(event);
        }
      };

      const ctx: Record<string, unknown> = {
        console,
        setTimeout,
        clearTimeout,
        setInterval,
        clearInterval,
        Date,
        Promise,
        Error,
        Math,
        RegExp,
        Array,
        Object,
        String,
        Number,
        Boolean,
        JSON,
        Map,
        Set,
        Uint8Array,
        MessageChannel,
        importScripts: (...urls: string[]) => {
          for (const url of urls) {
            if (url.endsWith('skulpt.min.js')) {
              vm.runInContext(skulptMinSrc, ctx);
            } else if (url.endsWith('skulpt-stdlib.js')) {
              vm.runInContext(skulptStdlibSrc, ctx);
            }
          }
        },
        postMessage: (msg: unknown) => {
          queueMicrotask(() => dispatchMessage(msg));
        },
      };
      ctx.global = ctx;
      ctx.self = ctx;

      vm.createContext(ctx);
      vm.runInContext(workerSrc, ctx);
      this.ctx = ctx;
    }

    addEventListener(type: string, listener: (event: never) => void) {
      if (type === 'message') {
        this.messageListeners.add(listener as (event: MessageEvent) => void);
      } else if (type === 'error') {
        this.errorListeners.add(listener as (event: ErrorEvent) => void);
      }
    }

    removeEventListener(type: string, listener: (event: never) => void) {
      if (type === 'message') {
        this.messageListeners.delete(listener as (event: MessageEvent) => void);
      } else if (type === 'error') {
        this.errorListeners.delete(listener as (event: ErrorEvent) => void);
      }
    }

    postMessage(data: unknown) {
      if (this.terminated) return;
      const handler = this.ctx.onmessage as ((ev: { data: unknown }) => void) | undefined;
      queueMicrotask(() => {
        if (!this.terminated && handler) {
          handler({ data });
        }
      });
    }

    terminate() {
      this.terminated = true;
      this.messageListeners.clear();
      this.errorListeners.clear();
    }
  };
}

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
      expect(screen.getByText(/Hi Zaty/)).toBeInTheDocument();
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
});
