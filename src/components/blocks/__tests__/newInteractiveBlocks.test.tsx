// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import fs from 'node:fs';
import path from 'node:path';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as skulptRunner from '@/lib/python/skulptRunner';
import { CodeLabBlock } from '../CodeLabBlock';
import { CodeViewBlock } from '../CodeViewBlock';
import { HeroHookBlock } from '../HeroHookBlock';
import { InteractiveSimBlock } from '../InteractiveSimBlock';
import { MediaPlayerBlock } from '../MediaPlayerBlock';
import { PredictOutputBlock } from '../PredictOutputBlock';
import { QuizQuestionBlock } from '../QuizQuestionBlock';
import { SpotBugBlock } from '../SpotBugBlock';
import { AdditionalSourcesSheet } from '@/components/lesson/AdditionalSourcesSheet';

describe('New anti-boredom interactive blocks and upgrades', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders HeroHookBlock starterChallenge with 1-tap feedback and stays backwards compatible when omitted', () => {
    const { unmount } = render(
      <HeroHookBlock
        data={{
          title: 'درس تمهيدي',
          durationMin: 6,
          goal: 'تفهم الفكرة',
          hook: 'سؤال يومي بسيط',
        }}
      />,
    );
    expect(screen.queryByText(/تحدي البداية السريع/)).not.toBeInTheDocument();
    unmount();

    const onAttempt = vi.fn();
    const onComplete = vi.fn();
    render(
      <HeroHookBlock
        blockId="hero-1"
        onAttempt={onAttempt}
        onComplete={onComplete}
        data={{
          title: 'تخمين المخرجات',
          durationMin: 7,
          goal: 'تتوقع ناتج input()',
          hook: 'لو أدخلت 5 و 3 في جمع نصي، إيه الناتج؟',
          starterChallenge: {
            prompt: 'تخمينك السريع:',
            options: [
              { id: 'a', text: '8', isCorrect: false, feedback: 'input() بترجع نص مش رقم!' },
              { id: 'b', text: '53', isCorrect: true, feedback: 'ممتاز! دمج النصوص بيلزقهم جنب بعض.' },
            ],
            revealNote: 'علشان تجمع كأرقام لازم تحوّل بـ int().',
          },
        }}
      />,
    );

    expect(screen.getByText(/تحدي البداية السريع/)).toBeInTheDocument();
    const heroOpt53 = screen.getByRole('radio', { name: '53' });
    expect(heroOpt53).toHaveAttribute('aria-checked', 'false');
    expect(heroOpt53).not.toHaveAttribute('aria-pressed');
    fireEvent.click(heroOpt53);
    expect(heroOpt53).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText(/ممتاز! دمج النصوص بيلزقهم جنب بعض\./)).toBeInTheDocument();
    expect(screen.getByText(/علشان تجمع كأرقام لازم تحوّل بـ int\(\)\./)).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith({ isCorrect: true, attemptNumber: 1, isUngraded: true });
    expect(onComplete).toHaveBeenCalledWith(true);
  });

  it('enforces predict-before-run in PredictOutputBlock and runs Skulpt to reveal truth', async () => {
    const runSpy = vi.spyOn(skulptRunner, 'runPython').mockResolvedValueOnce({
      ok: true,
      stdout: '53\n',
      durationMs: 10,
    });

    const onAttempt = vi.fn();
    const onComplete = vi.fn();

    render(
      <PredictOutputBlock
        blockId="po-1"
        onAttempt={onAttempt}
        onComplete={onComplete}
        data={{
          title: 'توقّع قبل التشغيل',
          prompt: 'لو أدخلنا 5 ثم 3، هيطبع إيه؟',
          code: 'a = input()\nb = input()\nprint(a + b)',
          stdin: ['5', '3'],
          options: [
            { id: 'o1', text: '8', isCorrect: false, feedback: 'ده لو كان في int() حول input().' },
            { id: 'o2', text: '53', isCorrect: true, feedback: 'صحيح! الجمع بين نصين بيدمجهم.' },
          ],
          explanation: 'دالة input() ترجع نص دائمًا ما لم نحوله بـ int().',
        }}
      />,
    );

    const runBtn = screen.getByRole('button', { name: /شغّل الكود واكتشف الحقيقة/ });
    expect(runBtn).toBeDisabled();

    const opt8 = screen.getByRole('radio', { name: '8' });
    expect(opt8).toHaveAttribute('aria-checked', 'false');
    expect(opt8).not.toHaveAttribute('aria-pressed');
    fireEvent.click(opt8);
    expect(opt8).toHaveAttribute('aria-checked', 'true');
    expect(runBtn).toBeEnabled();
    expect(onComplete).not.toHaveBeenCalled();

    fireEvent.click(runBtn);

    await waitFor(() => expect(runSpy).toHaveBeenCalledTimes(1));
    expect(screen.getByText('النتيجة الفعلية من بايثون')).toBeInTheDocument();
    expect(document.querySelector('pre')).toHaveTextContent('53');
    expect(screen.getByText(/ده لو كان في int\(\) حول input\(\)\./)).toBeInTheDocument();
    expect(screen.getByText(/دالة input\(\) ترجع نص دائمًا/)).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith({ isCorrect: false, attemptNumber: 1 });
    expect(onComplete).toHaveBeenCalledWith(false);
  });

  it('supports non-runnable scenario mode in PredictOutputBlock cleanly', () => {
    const onComplete = vi.fn();
    render(
      <PredictOutputBlock
        onComplete={onComplete}
        data={{
          prompt: 'إيه المتوقع في خطوات التحليل؟',
          scenario: 'عندك مشكلة كبيرة في جدول المدرسة.',
          runnable: false,
          expectedOutput: 'تقسيم المشكلة لـ 3 خطوات صغيرة',
          options: [
            { id: 'p1', text: 'كتابة الكود فورًا', isCorrect: false, feedback: 'التسرع يسبب أخطاء.' },
            { id: 'p2', text: 'تقسيمها لأجزاء', isCorrect: true, feedback: 'ده التفكيك الصحيح!' },
          ],
          explanation: 'التفكيك يبدأ بتقسيم المشكلة قبل كتابة أي سطر.',
        }}
      />,
    );

    fireEvent.click(screen.getByRole('radio', { name: 'تقسيمها لأجزاء' }));
    fireEvent.click(screen.getByRole('button', { name: /اكشف الإجابة والتفسير/ }));
    expect(screen.getByText('تقسيم المشكلة لـ 3 خطوات صغيرة')).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledWith(true);
  });

  it('lets learners tap lines directly in SpotBugBlock (code and steps modes) with diagnostic feedback', () => {
    const onAttempt = vi.fn();
    const onComplete = vi.fn();

    const { unmount } = render(
      <SpotBugBlock
        blockId="sb-code"
        onAttempt={onAttempt}
        onComplete={onComplete}
        data={{
          mode: 'code',
          prompt: 'اضغط على السطر اللي فيه خطأ في الفهرسة:',
          codeLines: [
            'name = "Zaty"',
            'print(name[1])  # نريد الحرف الأول',
          ],
          lineFeedback: {
            1: 'تعريف النص سليم 100%.',
          },
          bugLine: 2,
          fixedLine: 'print(name[0])',
          fixExplanation: 'الفهرسة في بايثون تبدأ من 0 وليس 1.',
        }}
      />,
    );

    const line1Btn = screen.getByRole('button', { name: /فحص السطر 1/ });
    expect(line1Btn.className).toContain('focus-visible:ring-[#2EC4B6]');
    fireEvent.click(line1Btn);
    expect(line1Btn.className).not.toContain('opacity-70');
    expect(screen.getByText('تعريف النص سليم 100%.')).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith({
      isCorrect: false,
      attemptNumber: 1,
      errorKind: 'wrong_bug_line',
    });
    expect(onComplete).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /فحص السطر 2/ }));
    expect(screen.getByText('الخطأ هنا!')).toBeInTheDocument();
    expect(screen.getByText(/الفهرسة في بايثون تبدأ من 0/)).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledWith(true);
    unmount();

    const onStepComplete = vi.fn();
    render(
      <SpotBugBlock
        blockId="sb-steps"
        onComplete={onStepComplete}
        data={{
          mode: 'steps',
          prompt: 'أي خطوة ترتيبها غلط؟',
          items: [
            { id: 's1', text: 'إدخال البطاقة', wrongFeedback: 'البداية بالإدخال منطقية.' },
            { id: 's2', text: 'طباعة التذكرة قبل الدفع' },
          ],
          bugItemId: 's2',
          fixedLine: 'الدفع أولًا ثم طباعة التذكرة',
          fixExplanation: 'لازم نتحقق من الدفع قبل إصدار التذكرة.',
        }}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /إدخال البطاقة/ }));
    expect(screen.getByText('البداية بالإدخال منطقية.')).toBeInTheDocument();
    expect(onStepComplete).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /طباعة التذكرة قبل الدفع/ }));
    expect(screen.getByText('الدفع أولًا ثم طباعة التذكرة')).toBeInTheDocument();
    expect(onStepComplete).toHaveBeenCalledWith(true);
  });

  it('runs all 3 InteractiveSimBlock modes: linearModel, trapDetector, and gansArena', () => {
    // 1. linearModel
    const onLinearComplete = vi.fn();
    const { unmount: unmountLinear } = render(
      <InteractiveSimBlock
        onComplete={onLinearComplete}
        data={{
          mode: 'linearModel',
          prompt: 'اضبط النموذج ليصل إلى الدرجة المستهدفة:',
          initialX: 4,
          initialW: 10,
          initialB: 10,
          stepB: 5,
          targetChallenge: {
            prompt: 'اجعل الدرجة المتوقعة = 60',
            targetY: 60,
            lockX: 4,
            successFeedback: 'برافو! المعادلة حققت 60 بالظبط.',
          },
        }}
      />,
    );

    // Initially y = 10 * 4 + 10 = 50 -> check should fail
    fireEvent.click(screen.getByRole('button', { name: 'تحقق من النموذج' }));
    expect(screen.getByText(/لسه أقل من الهدف \(60\)/)).toBeInTheDocument();
    expect(onLinearComplete).not.toHaveBeenCalled();

    // Increase bias (b) by +5 twice -> 10 -> 15 -> 20 => y = 10*4 + 20 = 60
    const incB = screen.getByRole('button', { name: /زيادة الانحياز/ });
    fireEvent.click(incB);
    fireEvent.click(incB);
    fireEvent.click(screen.getByRole('button', { name: 'تحقق من النموذج' }));
    expect(screen.getByText('برافو! المعادلة حققت 60 بالظبط.')).toBeInTheDocument();
    expect(onLinearComplete).toHaveBeenCalledWith(true);
    unmountLinear();

    // 2. trapDetector
    const onTrapAttempt = vi.fn();
    const onTrapComplete = vi.fn();
    const { unmount: unmountTrap } = render(
      <InteractiveSimBlock
        onAttempt={onTrapAttempt}
        onComplete={onTrapComplete}
        data={{
          mode: 'trapDetector',
          scene: 'gamePopup',
          prompt: 'اضغط على العناصر المخادعة في النافذة:',
          cardTitle: 'عرض أسطوري!',
          items: [
            { id: 't1', label: 'باقي 30 ثانية وينتهي العرض!', isTrap: true, clueAr: 'ده استعجال كاذب (FOMO).', trapTag: 'FOMO' },
            { id: 't2', label: 'الوضع التدريبي المجاني', isTrap: false, clueAr: 'ده وضع آمن للتجربة.' },
            { id: 't3', label: 'صندوق مفاجآت غامض', isTrap: true, clueAr: 'مكافأة عشوائية للإدمان.', trapTag: 'Loot Box' },
          ],
        }}
      />,
    );

    expect(screen.getByText('كشفت 0 من 2 فخ')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /الوضع التدريبي المجاني/ }));
    expect(screen.getByText('ده وضع آمن للتجربة.')).toBeInTheDocument();
    expect(onTrapAttempt).toHaveBeenCalledWith({
      isCorrect: false,
      attemptNumber: 1,
      errorKind: 'false_positive_safe_item',
    });
    expect(onTrapComplete).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /باقي 30 ثانية/ }));
    expect(screen.getByText('كشفت 1 من 2 فخ')).toBeInTheDocument();
    expect(onTrapComplete).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /صندوق مفاجآت غامض/ }));
    expect(screen.getByText('كشفت 2 من 2 فخ')).toBeInTheDocument();
    expect(onTrapComplete).toHaveBeenCalledWith(true);
    unmountTrap();

    // 3. gansArena
    const onGanComplete = vi.fn();
    render(
      <InteractiveSimBlock
        onComplete={onGanComplete}
        data={{
          mode: 'gansArena',
          prompt: 'تقمص دور المحقق وكافح التزييف:',
          rounds: [
            {
              id: 'r1',
              roundNumber: 1,
              generatorOutput: 'صورة فيها 6 أصابع في اليد',
              realismScore: 30,
              fooledDiscriminator: false,
              feedbackCorrect: 'دقيق! العيب التشريحي كشفها.',
              feedbackWrong: 'ركز في الأصابع!',
            },
            {
              id: 'r2',
              roundNumber: 2,
              generatorOutput: 'بورتريه واقعي بإضاءة متناسقة',
              realismScore: 92,
              fooledDiscriminator: true,
              feedbackCorrect: 'صح! كده المولّد اتعلم يخدع المحقق.',
              feedbackWrong: 'المولّد تطور جدًا في الجولة دي.',
            },
          ],
        }}
      />,
    );

    expect(screen.getByText('الجولة 1 من 2')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /مكشوف — فيه عيب واضح/ }));
    expect(screen.getByText('دقيق! العيب التشريحي كشفها.')).toBeInTheDocument();
    expect(onGanComplete).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'الجولة التالية' }));
    expect(screen.getByText('الجولة 2 من 2')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /مقنع — خدع المحقّق!/ }));
    expect(screen.getByText('صح! كده المولّد اتعلم يخدع المحقق.')).toBeInTheDocument();
    expect(onGanComplete).toHaveBeenCalledWith(true);
  });

  it('validates (w, b) in LinearModelSim when expectedW and expectedB are defined without leaking or calling onComplete on failure', () => {
    const onComplete = vi.fn();
    render(
      <InteractiveSimBlock
        onComplete={onComplete}
        data={{
          mode: 'linearModel',
          prompt: 'اكتشف w و b من الجدول:',
          initialX: 2,
          initialW: 10,
          initialB: 20,
          stepW: 5,
          stepB: 5,
          targetChallenge: {
            prompt: 'حقق الدرجة 40 بالوزن والانحياز الصحيحين',
            targetY: 40,
            lockX: 2,
            expectedW: 5,
            expectedB: 30,
            tolerance: 0,
            successFeedback: 'ممتاز! اكتشفت الوزن 5 والانحياز 30.',
          },
        }}
      />,
    );

    // At w=10, b=20, x=2 -> y = 40 (matches targetY!) yet w != 5 and b != 30 -> must FAIL
    fireEvent.click(screen.getByRole('button', { name: 'تحقق من النموذج' }));
    expect(screen.getByText(/الناتج y وصل للهدف، لكن قيمتي الوزن w والانحياز b لا تطابقان/)).toBeInTheDocument();
    expect(onComplete).not.toHaveBeenCalled();

    // Adjust w from 10 -> 5 and b from 20 -> 30
    fireEvent.click(screen.getByRole('button', { name: /تقليل الوزن/ }));
    const incB = screen.getByRole('button', { name: /زيادة الانحياز/ });
    fireEvent.click(incB);
    fireEvent.click(incB);

    fireEvent.click(screen.getByRole('button', { name: 'تحقق من النموذج' }));
    expect(screen.getByText('ممتاز! اكتشفت الوزن 5 والانحياز 30.')).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledWith(true);
  });

  it('hides GansArenaSim visualHint until vote submission, calls onComplete(false) on wrong round, and supports retry', () => {
    const onComplete = vi.fn();
    render(
      <InteractiveSimBlock
        onComplete={onComplete}
        data={{
          mode: 'gansArena',
          prompt: 'اختبر واقعية المخرج:',
          rounds: [
            {
              id: 'r1',
              roundNumber: 1,
              generatorOutput: 'صورة رقم ١',
              visualHint: 'تلميح سري بعد التصويت فقط',
              realismScore: 40,
              fooledDiscriminator: false,
              feedbackCorrect: 'إجابة صحيحة',
              feedbackWrong: 'إجابة خاطئة',
            },
          ],
        }}
      />,
    );

    // visualHint must NOT appear before voting
    expect(screen.queryByText('تلميح سري بعد التصويت فقط')).not.toBeInTheDocument();

    // Vote wrong (fooled = true when fooledDiscriminator = false)
    fireEvent.click(screen.getByRole('button', { name: /مقنع — خدع المحقّق!/ }));
    expect(screen.getByText('تلميح سري بعد التصويت فقط')).toBeInTheDocument();
    expect(screen.getByText('إجابة خاطئة')).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledWith(false);

    // Retry button resets round and lets learner succeed
    const retryBtn = screen.getByRole('button', { name: /إعادة المحاولة/ });
    fireEvent.click(retryBtn);
    expect(screen.queryByText('تلميح سري بعد التصويت فقط')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /مكشوف — فيه عيب واضح/ }));
    expect(screen.getByText('إجابة صحيحة')).toBeInTheDocument();
    expect(onComplete).toHaveBeenLastCalledWith(true);
  });

  it('upgrades CodeLabBlock with Arabic fill markers, cascading hints, and quickChips insertion', () => {
    render(
      <CodeLabBlock
        data={{
          mode: 'fillLine',
          prompt: 'أكمل الشرط التالي:',
          starterCode: 'score = 75\nif ___:\n    # اطبع النتيجة\n    print("ناجح")',
          solutionCode: 'score = 75\nif score >= 50:\n    print("ناجح")',
          checks: [],
          hint: 'قارن score بالرقم 50',
          hints: [
            'حدد أولًا متى يعتبر المتعلم ناجحًا.',
            'استخدم معامل المقارنة >= مع المتغير score.',
            'اكتب score >= 50 مكان ___',
          ],
          quickChips: ['score >= 50', 'score < 50'],
        }}
      />,
    );

    // Fill marker helper & line location shown cleanly
    expect(screen.getByText(/موضع الإكمال في الكود: سطر 2 ، سطر 3/)).toBeInTheDocument();

    // Cascading 3-level hint flow
    fireEvent.click(screen.getByRole('button', { name: 'تلميح ١ من ٣' }));
    expect(screen.getByText(/حدد أولًا متى يعتبر المتعلم ناجحًا\./)).toBeInTheDocument();
    expect(screen.queryByText(/استخدم معامل المقارنة >=/)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'تلميح ٢ من ٣' }));
    expect(screen.getByText(/استخدم معامل المقارنة >=/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'تلميح ٣ من ٣' }));
    expect(screen.getByText(/اكتب score >= 50 مكان ___/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'إخفاء التلميحات' })).toBeInTheDocument();

    // Quick chip replaces ___ directly without requiring textarea focus
    fireEvent.click(screen.getByRole('button', { name: 'score >= 50' }));
    const editor = screen.getByLabelText('محرر كود Python') as HTMLTextAreaElement;
    expect(editor.value).toContain('if score >= 50:');
    expect(editor.value).not.toContain('___');
  });

  it('matches Arabic fill markers like # اكتب and TODO even when ___ is absent', () => {
    render(
      <CodeLabBlock
        data={{
          mode: 'fillLine',
          prompt: 'أكمل الكود',
          starterCode: '# اكتب كود الترحيب هنا\nprint("hi")',
          solutionCode: 'print("hi")',
          checks: [],
          hint: 'اطبع رسالة',
        }}
      />,
    );

    expect(screen.getByText(/موضع الإكمال في الكود: سطر 1/)).toBeInTheDocument();
  });

  it('replaces multiple sequential ___ placeholders via quickChips even when textarea stays focused (iOS Safari)', async () => {
    render(
      <CodeLabBlock
        data={{
          mode: 'fillLine',
          prompt: 'أكمل الطباعة وإنهاء الحلقة:',
          starterCode: 'while True:\n    try:\n        age = int(input())\n        ___\n        ___\n    except ValueError:\n        pass',
          solutionCode: 'while True:\n    try:\n        age = int(input())\n        print("Your age is:", age)\n        break\n    except ValueError:\n        pass',
          checks: [],
          hint: 'اطبع العمر ثم break',
          quickChips: ['print("Your age is:", age)', 'break', 'continue'],
        }}
      />,
    );

    const editor = screen.getByLabelText('محرر كود Python') as HTMLTextAreaElement;
    // Simulate focused textarea on iOS Safari where tapping a button does not blur the editor
    editor.focus();
    editor.setSelectionRange(0, 0);

    fireEvent.click(screen.getByRole('button', { name: 'print("Your age is:", age)' }));
    await waitFor(() => {
      expect(editor.value).toContain('        print("Your age is:", age)\n        ___');
    });

    // Wait a frame (like rAF) and ensure editor remains focused before second chip tap
    await new Promise((resolve) => setTimeout(resolve, 20));
    editor.focus();

    fireEvent.click(screen.getByRole('button', { name: 'break' }));
    await waitFor(() => {
      expect(editor.value).toContain('        print("Your age is:", age)\n        break');
    });
    expect(editor.value).not.toContain('___');
  });

  it('never contains forbidden word "طالب" in any new block component', () => {
    const files = [
      'HeroHookBlock.tsx',
      'PredictOutputBlock.tsx',
      'SpotBugBlock.tsx',
      'InteractiveSimBlock.tsx',
      'CodeLabBlock.tsx',
      'FlipCardsBlock.tsx',
    ];
    for (const file of files) {
      const content = fs.readFileSync(
        path.resolve(process.cwd(), 'src/components/blocks', file),
        'utf8',
      );
      expect(content, `Forbidden word found in ${file}`).not.toMatch(/(?:ال)?طالب/);
    }
  });

  it('strips WebVTT header metadata in MediaPlayerBlock transcript fallback and resets state when src/vttSrc changes', async () => {
    const vttCaption21 = `\uFEFFWEBVTT\nKind: captions\nLanguage: ar\n\n1\n00:00:00.000 --> 00:00:06.240\nخريطة التدفق تبدأ بالشكل البيضاوي.\n\nNOTE تعليق داخلي لا يجب ظهوره\nسطر ملاحظة\n\n2\n00:00:06.750 --> 00:00:12.110\nثم ننتقل إلى المعين لاتخاذ القرار.`;
    const vttCaption101 = `WEBVTT - Zaty Platform Station 10 Lesson 10.1 Python Dictionaries Key Value\n\n00:00:00.000 --> 00:00:07.025\nتخيل عندك درج مقسم ببطاقات مكتوب عليها الاسم.`;

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      const body = url.includes('caption-10-1') ? vttCaption101 : vttCaption21;
      return new Response(body, { status: 200 });
    });

    const { rerender } = render(
      <MediaPlayerBlock
        data={{
          kind: 'video',
          title: 'فيديو خرائط التدفق',
          src: 'video-2-1.mp4',
          vttSrc: 'caption-2-1.vtt',
          durationSec: 45,
          aspect: 'portrait',
        }}
      />,
    );

    const firstVideo = document.querySelector('video')!;
    expect(firstVideo.className).toContain('aspect-[9/16]');
    expect(screen.getByText('00:45')).toBeInTheDocument();

    fireEvent.play(firstVideo);
    Object.defineProperty(firstVideo, 'currentTime', { value: 18, writable: true, configurable: true });
    fireEvent.timeUpdate(firstVideo);
    fireEvent.error(firstVideo);

    await waitFor(() => {
      expect(screen.getByText(/خريطة التدفق تبدأ بالشكل البيضاوي\./)).toBeInTheDocument();
    });
    expect(screen.getByText(/ثم ننتقل إلى المعين لاتخاذ القرار\./)).toBeInTheDocument();
    expect(screen.queryByText(/WEBVTT/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Kind:/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Language:/)).not.toBeInTheDocument();
    expect(screen.queryByText(/تعليق داخلي/)).not.toBeInTheDocument();

    // Switch to a second video source with different src, vttSrc, duration, and landscape aspect
    rerender(
      <MediaPlayerBlock
        data={{
          kind: 'video',
          title: 'فيديو القواميس',
          src: 'video-10-1.mp4',
          vttSrc: 'caption-10-1.vtt',
          durationSec: 80,
        }}
      />,
    );

    // Playback, error, portrait, duration, and transcript states must reset cleanly
    const secondVideo = document.querySelector('video');
    expect(secondVideo).toBeInTheDocument();
    expect(secondVideo?.getAttribute('src')).toBe('/media/video-10-1.mp4');
    expect(secondVideo?.className).toContain('aspect-video');
    expect(screen.getByText('01:20')).toBeInTheDocument();
    expect(screen.queryByText(/خريطة التدفق تبدأ بالشكل البيضاوي\./)).not.toBeInTheDocument();
    expect(screen.queryByText(/الملف الصوتي أو المرئي غير متاح حاليًا/)).not.toBeInTheDocument();

    fireEvent.error(secondVideo!);

    await waitFor(() => {
      expect(screen.getByText(/تخيل عندك درج مقسم ببطاقات مكتوب عليها الاسم\./)).toBeInTheDocument();
    });
    expect(screen.queryByText(/WEBVTT/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Zaty Platform/)).not.toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('resets MediaPlayerBlock state when switching audio sources inside AdditionalSourcesSheet', () => {
    render(
      <AdditionalSourcesSheet
        open={true}
        onClose={() => {}}
        sources={[
          {
            id: 'aud-1',
            type: 'audio',
            title: 'ملخص صوتي ١',
            src: 'audio-1.mp3',
            durationSec: 65,
            transcript: 'تفريغ الملخص الصوتي الأول',
          },
          {
            id: 'aud-2',
            type: 'audio',
            title: 'ملخص صوتي ٢',
            src: 'audio-2.mp3',
            durationSec: 90,
            transcript: 'تفريغ الملخص الصوتي الثاني',
          },
        ]}
      />,
    );

    // Simulate playing + seeking, then trigger error on first audio source
    const audioSpeed1x = screen.getByRole('button', { name: '1x' });
    expect(audioSpeed1x).toHaveAttribute('aria-pressed', 'true');
    const audioTranscriptBtn = screen.getByRole('button', { name: /عرض التفريغ النصي الكامل/ });
    expect(audioTranscriptBtn).toHaveAttribute('aria-expanded', 'false');
    const audio1 = document.querySelector('audio')!;
    fireEvent.play(audio1);
    Object.defineProperty(audio1, 'currentTime', { value: 35, writable: true, configurable: true });
    fireEvent.timeUpdate(audio1);
    expect(screen.getByText('00:35')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'إيقاف مؤقت' })).toBeInTheDocument();

    fireEvent.error(audio1);
    expect(screen.getByText('تفريغ الملخص الصوتي الأول')).toBeInTheDocument();
    expect(screen.getByText(/الملف الصوتي أو المرئي غير متاح حاليًا/)).toBeInTheDocument();

    // Switch to second audio source tab
    fireEvent.click(screen.getByRole('button', { name: 'ملخص صوتي ٢' }));
    expect(document.querySelector('audio')?.getAttribute('src')).toBe('/media/audio-2.mp3');
    expect(screen.getByRole('button', { name: 'تشغيل الصوت' })).toBeInTheDocument();
    expect(screen.queryByText('00:35')).not.toBeInTheDocument();
    expect(screen.getByText('00:00')).toBeInTheDocument();
    expect(screen.getAllByText('01:30')).toHaveLength(2);
    expect(screen.queryByText('تفريغ الملخص الصوتي الأول')).not.toBeInTheDocument();
    expect(screen.queryByText('تفريغ الملخص الصوتي الثاني')).not.toBeInTheDocument();
    expect(screen.queryByText(/الملف الصوتي أو المرئي غير متاح حاليًا/)).not.toBeInTheDocument();
  });

  it('forwards hiddenPrefix and files from CodeViewBlock to runPython and resets on data change', async () => {
    const runSpy = vi.spyOn(skulptRunner, 'runPython').mockResolvedValueOnce({
      ok: true,
      stdout: 'Python Files\nRead Mode\n',
      durationMs: 12,
    });

    const initialCode = 'f = open("notes.txt", "r")\nprint(f.read())\nf.close()';
    const initialPrefix =
      'with open("notes.txt", "w") as _seed:\n    _seed.write("Python Files\\nRead Mode")';
    const initialFiles = { 'notes.txt': 'Python Files\nRead Mode' };

    const { rerender } = render(
      <CodeViewBlock
        data={{
          title: 'مثال قراءة ملف',
          code: initialCode,
          hiddenPrefix: initialPrefix,
          files: initialFiles,
          runnable: true,
        }}
      />,
    );

    expect(screen.queryByText(/_seed/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'جرّب تشغيل الكود' }));

    await waitFor(() => expect(runSpy).toHaveBeenCalledTimes(1));
    expect(runSpy).toHaveBeenCalledWith(
      initialCode,
      expect.objectContaining({
        hiddenPrefix: initialPrefix,
        files: initialFiles,
      }),
    );
    expect(screen.getByText('مخرجات التشغيل')).toBeInTheDocument();
    expect(document.querySelector('pre')).toHaveTextContent('Python Files');

    rerender(
      <CodeViewBlock
        data={{
          title: 'مثال قراءة ملف محدث',
          code: initialCode,
          hiddenPrefix: 'with open("notes.txt", "w") as _seed:\n    _seed.write("Updated")',
          files: { 'notes.txt': 'Updated' },
          runnable: true,
        }}
      />,
    );

    expect(screen.queryByText('مخرجات التشغيل')).not.toBeInTheDocument();
  });

  it('forwards hiddenPrefix and files from PredictOutputBlock to runPython and resets on data change', async () => {
    const runSpy = vi.spyOn(skulptRunner, 'runPython').mockResolvedValueOnce({
      ok: true,
      stdout: 'Line 1\n',
      durationMs: 10,
    });

    const initialCode = 'f = open("story.txt", "r")\nprint(f.readline())\nf.close()';
    const initialPrefix =
      'with open("story.txt", "w") as _seed:\n    _seed.write("Line 1\\nLine 2\\n")';
    const initialFiles = { 'story.txt': 'Line 1\nLine 2\n' };
    const options = [
      {
        id: 'p1',
        text: 'Line 1 فقط',
        isCorrect: true,
        feedback: 'صحيح! دالة readline() تقرأ السطر الأول فقط.',
      },
      {
        id: 'p2',
        text: 'Line 1 ثم Line 2',
        isCorrect: false,
        feedback: 'قراءة كل الملف دفعة واحدة تتم عبر read() وليس readline().',
      },
    ];

    const { rerender } = render(
      <PredictOutputBlock
        data={{
          title: 'توقّع قراءة سطر',
          prompt: 'ماذا سيطبع الكود؟',
          code: initialCode,
          hiddenPrefix: initialPrefix,
          files: initialFiles,
          runnable: true,
          expectedOutput: 'Line 1',
          options,
          explanation: 'دالة readline() تقرأ سطرًا واحدًا فقط في كل استدعاء.',
        }}
      />,
    );

    expect(screen.queryByText(/_seed/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'Line 1 فقط' }));
    fireEvent.click(screen.getByRole('button', { name: /شغّل الكود واكتشف الحقيقة/ }));

    await waitFor(() => expect(runSpy).toHaveBeenCalledTimes(1));
    expect(runSpy).toHaveBeenCalledWith(
      initialCode,
      expect.objectContaining({
        hiddenPrefix: initialPrefix,
        files: initialFiles,
      }),
    );
    expect(screen.getByText('النتيجة الفعلية من بايثون')).toBeInTheDocument();

    rerender(
      <PredictOutputBlock
        data={{
          title: 'توقّع قراءة سطر',
          prompt: 'ماذا سيطبع الكود؟',
          code: initialCode,
          hiddenPrefix: 'with open("story.txt", "w") as _seed:\n    _seed.write("New Line\\n")',
          files: { 'story.txt': 'New Line\n' },
          runnable: true,
          expectedOutput: 'New Line',
          options,
          explanation: 'دالة readline() تقرأ سطرًا واحدًا فقط في كل استدعاء.',
        }}
      />,
    );

    expect(screen.queryByText('النتيجة الفعلية من بايثون')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /شغّل الكود واكتشف الحقيقة/ })).toBeDisabled();
  });

  it('prevents LinearModelSim target marker clipping at 100% and avoids aria-label on role-less div', () => {
    const { container } = render(
      <InteractiveSimBlock
        data={{
          mode: 'linearModel',
          prompt: 'هدف 100٪',
          initialX: 1,
          initialW: 50,
          initialB: 0,
          maxY: 100,
          targetChallenge: {
            prompt: 'الوصول للحد الأقصى',
            targetY: 100,
            lockX: 1,
            successFeedback: 'تم الوصول',
          },
        }}
      />,
    );

    const progress = screen.getByRole('progressbar');
    expect(progress).toHaveAttribute('aria-valuemax', '100');
    const targetMarker = progress.querySelector('div[aria-hidden="true"]') as HTMLElement | null;
    expect(targetMarker).toBeTruthy();
    expect(targetMarker?.getAttribute('aria-label')).toBeNull();
    expect(targetMarker?.style.right).toContain('calc(100% - 4px)');
    expect(container.querySelector('div[aria-label]:not([role])')).toBeNull();
  });

  it('guards CodeViewBlock against stale clipboard completions across code switches', async () => {
    let resolveClipboard!: () => void;
    const writeTextSpy = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveClipboard = resolve;
        }),
    );
    const originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: writeTextSpy },
    });

    try {
      const { rerender } = render(
        <CodeViewBlock
          data={{
            title: 'مثال ١',
            code: 'print("A")',
          }}
        />,
      );

      fireEvent.click(screen.getByRole('button', { name: /نسخ/ }));
      expect(writeTextSpy).toHaveBeenCalledWith('print("A")');

      // Switch example before the first clipboard write settles
      rerender(
        <CodeViewBlock
          data={{
            title: 'مثال ٢',
            code: 'print("B")',
          }}
        />,
      );

      resolveClipboard();
      await Promise.resolve();
      await Promise.resolve();

      expect(screen.queryByText('تم النسخ ✓')).not.toBeInTheDocument();
    } finally {
      if (originalClipboard) {
        Object.defineProperty(navigator, 'clipboard', originalClipboard);
      } else {
        delete (navigator as unknown as { clipboard?: unknown }).clipboard;
      }
    }
  });

  it('keeps MediaPlayerBlock playback state intact on metadata-only updates', () => {
    const { rerender } = render(
      <MediaPlayerBlock
        data={{
          kind: 'audio',
          title: 'ملخص ١',
          src: 'audio-meta.mp3',
          durationSec: 60,
          transcript: 'النص الأول',
        }}
      />,
    );

    const audioEl = document.querySelector('audio')!;
    fireEvent.play(audioEl);
    Object.defineProperty(audioEl, 'currentTime', {
      value: 24,
      writable: true,
      configurable: true,
    });
    fireEvent.timeUpdate(audioEl);
    expect(screen.getByRole('button', { name: 'إيقاف مؤقت' })).toBeInTheDocument();
    expect(screen.getByText('00:24')).toBeInTheDocument();

    // Update transcript & aspect without changing src/vtt/kind
    rerender(
      <MediaPlayerBlock
        data={{
          kind: 'audio',
          title: 'ملخص ١ (محدّث)',
          src: 'audio-meta.mp3',
          durationSec: 60,
          transcript: 'النص المحدث أثناء التشغيل',
        }}
      />,
    );

    expect(screen.getByRole('button', { name: 'إيقاف مؤقت' })).toBeInTheDocument();
    expect(screen.getByText('00:24')).toBeInTheDocument();
  });

  it('clamps InteractiveSimBlock aria-valuenow to [0, maxY] while preserving aria-valuetext', () => {
    render(
      <InteractiveSimBlock
        data={{
          mode: 'linearModel',
          prompt: 'اختبار حدود المؤشر',
          initialX: 10,
          initialW: 20,
          initialB: 50,
          minW: 0,
          maxW: 20,
          minB: -20,
          maxB: 50,
          maxY: 100,
        }}
      />,
    );

    const progress = screen.getByRole('progressbar');
    expect(progress).toHaveAttribute('aria-valuenow', '100');
    expect(progress).toHaveAttribute('aria-valuemax', '100');
    expect(progress.getAttribute('aria-valuetext')).toContain('250');

    const sliders = screen.getAllByRole('slider');
    // w=0, b=-20 => predictedY = -20 (below 0)
    fireEvent.change(sliders[1]!, { target: { value: '0' } });
    fireEvent.change(sliders[2]!, { target: { value: '-20' } });
    expect(progress).toHaveAttribute('aria-valuenow', '0');
    expect(progress.getAttribute('aria-valuetext')).toContain('-20');
  });

  it('supports arrow-key navigation with single roving tabIndex on HeroHook, PredictOutput, and single-choice QuizQuestion radiogroups', () => {
    const { unmount: unmountHero } = render(
      <HeroHookBlock
        data={{
          title: 'تحدي البداية',
          durationMin: 5,
          goal: 'الهدف',
          hook: 'المقدمة',
          starterChallenge: {
            prompt: 'اختر التوقع:',
            options: [
              { id: 'h1', text: 'خيار أول', isCorrect: false, feedback: 'فكر تاني' },
              { id: 'h2', text: 'خيار ثاني', isCorrect: true, feedback: 'ممتاز' },
            ],
          },
        }}
      />,
    );

    const heroRadios = screen.getAllByRole('radio');
    expect(heroRadios[0]).toHaveAttribute('tabindex', '0');
    expect(heroRadios[1]).toHaveAttribute('tabindex', '-1');
    heroRadios[0]!.focus();
    fireEvent.keyDown(heroRadios[0]!, { key: 'ArrowDown' });
    expect(heroRadios[1]).toHaveAttribute('aria-checked', 'true');
    expect(heroRadios[1]).toHaveAttribute('tabindex', '0');
    expect(heroRadios[0]).toHaveAttribute('tabindex', '-1');
    expect(document.activeElement).toBe(heroRadios[1]);
    unmountHero();

    const { unmount: unmountPredict } = render(
      <PredictOutputBlock
        data={{
          prompt: 'ماذا يطبع؟',
          code: 'print(1)',
          runnable: false,
          expectedOutput: '1',
          options: [
            { id: 'po1', text: '1', isCorrect: true, feedback: 'صحيح' },
            { id: 'po2', text: '2', isCorrect: false, feedback: 'خطأ' },
          ],
          explanation: 'يطبع 1',
        }}
      />,
    );
    const predictRadios = screen.getAllByRole('radio');
    expect(predictRadios[0]).toHaveAttribute('tabindex', '0');
    expect(predictRadios[1]).toHaveAttribute('tabindex', '-1');
    predictRadios[0]!.focus();
    fireEvent.keyDown(predictRadios[0]!, { key: 'ArrowDown' });
    expect(predictRadios[1]).toHaveAttribute('aria-checked', 'true');
    expect(predictRadios[1]).toHaveAttribute('tabindex', '0');
    expect(document.activeElement).toBe(predictRadios[1]);
    unmountPredict();

    const { unmount: unmountSingleQuiz } = render(
      <QuizQuestionBlock
        blockId="quiz-roving"
        data={{
          question: 'سؤال أحادي:',
          multiple: false,
          randomizeOptions: false,
          scored: false,
          options: [
            { id: 'q1', text: 'إجابة أ', isCorrect: true, feedback: 'صح' },
            { id: 'q2', text: 'إجابة ب', isCorrect: false, feedback: 'خطأ' },
          ],
        }}
      />,
    );
    const quizRadios = screen.getAllByRole('radio');
    expect(quizRadios[0]).toHaveAttribute('tabindex', '0');
    expect(quizRadios[1]).toHaveAttribute('tabindex', '-1');
    quizRadios[0]!.focus();
    fireEvent.keyDown(quizRadios[0]!, { key: 'ArrowDown' });
    expect(quizRadios[1]).toHaveAttribute('aria-checked', 'true');
    expect(quizRadios[1]).toHaveAttribute('tabindex', '0');
    expect(document.activeElement).toBe(quizRadios[1]);
    unmountSingleQuiz();

    render(
      <QuizQuestionBlock
        blockId="quiz-multi"
        data={{
          question: 'سؤال متعدد:',
          multiple: true,
          randomizeOptions: false,
          scored: false,
          options: [
            { id: 'm1', text: 'اختيار 1', isCorrect: true, feedback: 'صح' },
            { id: 'm2', text: 'اختيار 2', isCorrect: true, feedback: 'صح' },
          ],
        }}
      />,
    );
    expect(screen.queryAllByRole('radio')).toHaveLength(0);
    expect(screen.getByRole('button', { name: 'اختيار 1' })).toHaveAttribute('aria-pressed', 'false');
  });
});
