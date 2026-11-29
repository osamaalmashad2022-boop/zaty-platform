// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as skulptRunner from '@/lib/python/skulptRunner';
import { CodeLabBlock } from '../CodeLabBlock';
import { CodeViewBlock } from '../CodeViewBlock';
import { ComparisonTabsBlock } from '../ComparisonTabsBlock';
import { FlipCardsBlock } from '../FlipCardsBlock';
import { MatchingPairsBlock } from '../MatchingPairsBlock';
import { OrderFlowBuilderBlock } from '../OrderFlowBuilderBlock';
import { QuizQuestionBlock } from '../QuizQuestionBlock';
import { SortingBucketsBlock } from '../SortingBucketsBlock';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

function renderNode(node: React.ReactNode) {
  act(() => {
    root.render(node);
  });
}

function findButton(pattern: RegExp | string): HTMLButtonElement {
  const buttons = Array.from(container.querySelectorAll('button'));
  const found = buttons.find((btn) => {
    const text = btn.textContent?.trim() ?? '';
    return typeof pattern === 'string' ? text === pattern : pattern.test(text);
  });
  if (!found) {
    throw new Error(`Button matching ${String(pattern)} not found`);
  }
  return found;
}

describe('Interactive blocks and Skulpt CodeLab', () => {
  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('shows immediate explanatory feedback and allows non-punitive retry in QuizQuestionBlock', () => {
    const onAttempt = vi.fn();
    const onComplete = vi.fn();

    renderNode(
      <QuizQuestionBlock
        blockId="q1"
        onAttempt={onAttempt}
        onComplete={onComplete}
        data={{
          question: 'المشكلة هي:',
          multiple: false,
          scored: false,
          options: [
            { id: 'o1', text: 'شاشة فاضية', isCorrect: false, feedback: 'افتكر: لازم هدف وعائق.' },
            { id: 'o2', text: 'هدف وعائق', isCorrect: true, feedback: 'بالظبط يا مبرمج!' },
          ],
        }}
      />
    );

    const radiogroup = container.querySelector('[role="radiogroup"]');
    expect(radiogroup).toBeTruthy();
    const headingId = container.querySelector('h3')?.id;
    expect(headingId).toBeTruthy();
    expect(radiogroup?.getAttribute('aria-labelledby')).toBe(headingId);

    const wrongRadio = findButton('شاشة فاضية');
    const rightRadio = findButton('هدف وعائق');
    expect(wrongRadio).toHaveAttribute('role', 'radio');
    expect(wrongRadio).toHaveAttribute('aria-checked', 'false');
    expect(wrongRadio).not.toHaveAttribute('aria-pressed');

    act(() => {
      wrongRadio.click();
    });
    expect(wrongRadio).toHaveAttribute('aria-checked', 'true');
    expect(container.textContent).toContain('افتكر: لازم هدف وعائق.');
    expect(onAttempt).toHaveBeenCalledWith({ isCorrect: false, attemptNumber: 1 });

    act(() => {
      rightRadio.click();
    });
    expect(rightRadio).toHaveAttribute('aria-checked', 'true');
    expect(wrongRadio).toHaveAttribute('aria-checked', 'false');
    expect(container.textContent).toContain('بالظبط يا مبرمج!');
    expect(onAttempt).toHaveBeenCalledWith({ isCorrect: true, attemptNumber: 2 });
    expect(onComplete).toHaveBeenCalledWith(true);
  });

  it('categorizes items via tap-to-bucket in SortingBucketsBlock', () => {
    const onComplete = vi.fn();
    renderNode(
      <SortingBucketsBlock
        onComplete={onComplete}
        data={{
          prompt: 'وزّع كل موقف',
          buckets: [
            { id: 'prob', label: 'فيها مشكلة' },
            { id: 'ok', label: 'من غير مشكلة' },
          ],
          items: [
            { id: 'i1', text: 'النت فاصل', bucketId: 'prob' },
            { id: 'i2', text: 'المية قدامك', bucketId: 'ok' },
          ],
          feedback: { correct: 'أحسنت التصنيف!', incorrect: 'راجع الفئات تاني' },
        }}
      />
    );

    act(() => {
      findButton('النت فاصل').click();
    });
    act(() => {
      findButton(/فيها مشكلة/).click();
    });
    act(() => {
      findButton('المية قدامك').click();
    });
    act(() => {
      findButton(/من غير مشكلة/).click();
    });
    // Empty bucket hint maintains >=4.5:1 contrast (no /70 opacity on text-[#3B5A58])
    const emptyHint = container.querySelector('p.text-center.text-xs');
    expect(emptyHint?.className ?? '').not.toContain('text-[#3B5A58]/70');
    act(() => {
      findButton('تحقق من التصنيف').click();
    });

    expect(container.textContent).toContain('أحسنت التصنيف!');
    expect(onComplete).toHaveBeenCalledWith(true);
  });

  it('pairs concepts via tap-to-match in MatchingPairsBlock', () => {
    const onComplete = vi.fn();
    renderNode(
      <MatchingPairsBlock
        onComplete={onComplete}
        data={{
          prompt: 'وصّل كل مفهوم',
          pairs: [
            { id: 'p1', left: 'التفكيك', right: 'تقسيم المشكلة' },
            { id: 'p2', left: 'التجريد', right: 'التركيز على المهم' },
          ],
          feedback: { correct: 'توصيل ممتاز!', incorrect: 'جرب تاني' },
        }}
      />
    );

    const leftBtn1 = findButton('التفكيك');
    const rightBtn1 = findButton('تقسيم المشكلة');
    expect(leftBtn1).toHaveAttribute('aria-pressed', 'false');

    act(() => {
      leftBtn1.click();
    });
    expect(leftBtn1).toHaveAttribute('aria-pressed', 'true');
    act(() => {
      rightBtn1.click();
    });
    expect(leftBtn1).toHaveAttribute('aria-pressed', 'false');
    expect(leftBtn1.getAttribute('aria-label')).toContain('تقسيم المشكلة');
    expect(container.querySelector('[role="status"][aria-live="polite"]')?.textContent).toContain(
      'تقسيم المشكلة',
    );
    act(() => {
      findButton('التجريد').click();
    });
    act(() => {
      findButton('التركيز على المهم').click();
    });
    act(() => {
      findButton('تحقق من التوصيل').click();
    });

    expect(container.textContent).toContain('توصيل ممتاز!');
    expect(onComplete).toHaveBeenCalledWith(true);
  });

  it('renders all 4 flowchart shapes in OrderFlowBuilderBlock and validates order', () => {
    renderNode(
      <OrderFlowBuilderBlock
        data={{
          mode: 'flowchart',
          prompt: 'رتّب خريطة التدفق',
          items: [
            { id: 'n1', label: 'البداية', shape: 'oval' },
            { id: 'n2', label: 'أدخل الدرجة', shape: 'parallelogram' },
            { id: 'n3', label: 'هل الدرجة >= 50؟', shape: 'diamond' },
            { id: 'n4', label: 'احسب المجموع', shape: 'rectangle' },
          ],
          correctOrder: ['n1', 'n2', 'n3', 'n4'],
          feedback: { correct: 'خريطة سليمة!', incorrect: 'راجع الترتيب' },
        }}
      />
    );

    expect(container.textContent).toContain('بيضاوي · بداية/نهاية');
    expect(container.textContent).toContain('متوازي أضلاع · إدخال/إخراج');
    expect(container.textContent).toContain('معيّن · قرار/شرط');
    expect(container.textContent).toContain('مستطيل · عملية');
  });

  it('runs CodeLabBlock inline input() prompt and check suite with Arabic error hints', async () => {
    vi.spyOn(skulptRunner, 'runPython').mockImplementation(async (_code, options) => {
      const name = options?.onInputRequest ? await options.onInputRequest('اسمك؟') : '';
      return {
        ok: true,
        stdout: `أهلاً ${name}\n`,
        durationMs: 12,
      };
    });

    vi.spyOn(skulptRunner, 'runCodeLabChecks').mockResolvedValueOnce({
      allPassed: true,
      passedCount: 1,
      totalCount: 1,
      results: [{ checkId: 'c1', label: 'اختبار الترحيب', passed: true, stdout: 'أهلاً عمر\n' }],
    });

    const onComplete = vi.fn();
    renderNode(
      <CodeLabBlock
        blockId="cl1"
        onComplete={onComplete}
        data={{
          mode: 'freeRun',
          prompt: 'اقرأ الاسم واطبعه',
          starterCode: 'name = input("اسمك؟")\nprint("أهلاً", name)',
          solutionCode: 'name = input("اسمك؟")\nprint("أهلاً", name)',
          checks: [{ id: 'c1', label: 'اختبار الترحيب', stdin: ['عمر'], contains: 'أهلاً' }],
          hint: 'استخدم input()',
        }}
      />
    );

    await act(async () => {
      findButton('شغّل الكود').click();
      await Promise.resolve();
    });

    expect(container.textContent).toContain('اسمك؟');
    const inlineInput = container.querySelector<HTMLInputElement>('input[type="text"]')!;
    expect(inlineInput).toBeTruthy();
    expect(inlineInput.id).toBeTruthy();
    const promptLabel = Array.from(container.querySelectorAll('label')).find((l) =>
      l.textContent?.includes('اسمك؟'),
    );
    expect(promptLabel).toHaveAttribute('for', inlineInput.id);
    expect(findButton('إرسال').className).toContain('focus-visible:ring-[#2EC4B6]');

    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      setter?.call(inlineInput, 'عمر');
      inlineInput.dispatchEvent(new Event('input', { bubbles: true }));
      findButton('إرسال').click();
      await Promise.resolve();
    });

    expect(container.textContent).toContain('أهلاً عمر');

    await act(async () => {
      findButton('تحقق من الحل').click();
      await Promise.resolve();
    });

    expect(onComplete).toHaveBeenCalledWith(true);
    expect(container.textContent).toContain('ممتاز يا مبرمج! كل الاختبارات نجحت.');
  });

  it('displays friendly Arabic error hints when CodeLabBlock check fails with Python error', async () => {
    vi.spyOn(skulptRunner, 'runCodeLabChecks').mockResolvedValueOnce({
      allPassed: false,
      passedCount: 0,
      totalCount: 1,
      results: [
        {
          checkId: 'c1',
          label: 'اختبار القسمة',
          passed: false,
          stdout: '',
          error: skulptRunner.formatPythonErrorAr('ZeroDivisionError: division by zero on line 1'),
          reasonAr: 'مينفعش نقسم على صفر! (ZeroDivisionError)',
        },
      ],
    });

    const onAttempt = vi.fn();
    renderNode(
      <CodeLabBlock
        blockId="cl2"
        onAttempt={onAttempt}
        data={{
          mode: 'fillLine',
          prompt: 'احسب ناتج القسمة',
          starterCode: 'print(10 / ___)',
          solutionCode: 'print(10 / 2)',
          checks: [{ id: 'c1', label: 'اختبار القسمة', stdin: [], expectedOutputRegex: '5' }],
          hint: 'لا تقسم على صفر',
        }}
      />
    );

    await act(async () => {
      findButton('تحقق من الحل').click();
      await Promise.resolve();
    });

    expect(container.textContent).toContain('مينفعش نقسم على صفر!');
    expect(container.textContent).toContain('ZeroDivisionError');
    expect(onAttempt).toHaveBeenCalledWith({
      isCorrect: false,
      attemptNumber: 1,
      errorKind: 'ZeroDivisionError',
    });
  });

  it('flips Mindsmith-style FlipCardsBlock items and marks complete when all cards are flipped', () => {
    const onComplete = vi.fn();
    renderNode(
      <FlipCardsBlock
        blockId="fc1"
        onComplete={onComplete}
        data={{
          heading: 'افهم الفرق بالقلب',
          cards: [
            {
              id: 'c1',
              frontLabel: 'الركن ١',
              frontTitle: 'التحليل',
              backBody: 'تقسيم المشكلة الكبيرة لأجزاء صغيرة.',
              backExample: 'تقسيم تحضير الفطار.',
            },
            {
              id: 'c2',
              frontLabel: 'الركن ٢',
              frontTitle: 'التجريد',
              backBody: 'التركيز على المهم فقط مثل خريطة المترو.',
            },
          ],
        }}
      />
    );

    expect(container.textContent).toContain('قلّبت 0 من 2');
    act(() => {
      findButton(/التحليل/).click();
    });
    expect(container.textContent).toContain('تقسيم المشكلة الكبيرة لأجزاء صغيرة.');
    expect(container.textContent).toContain('قلّبت 1 من 2');
    expect(onComplete).not.toHaveBeenCalled();

    act(() => {
      findButton(/التجريد/).click();
    });
    expect(container.textContent).toContain('قلّبت 2 من 2');
    expect(onComplete).toHaveBeenCalledWith(true);
  });

  it('switches ComparisonTabsBlock tabs and completes once all tabs are visited', () => {
    const onComplete = vi.fn();
    renderNode(
      <ComparisonTabsBlock
        blockId="ct1"
        onComplete={onComplete}
        data={{
          heading: 'اعمل ده vs تجنّبه',
          tabs: [
            {
              id: 'do',
              label: 'اعمل ده ✓',
              tone: 'emerald',
              body: 'حوّل input بـ int().',
            },
            {
              id: 'avoid',
              label: 'تجنّبه ✕',
              tone: 'coral',
              body: 'لا تجمع نص مع رقم.',
            },
          ],
        }}
      />
    );

    expect(container.textContent).toContain('استكشفت 1 من 2');
    expect(container.textContent).toContain('حوّل input بـ int().');
    act(() => {
      findButton(/تجنّبه/).click();
    });
    expect(container.textContent).toContain('استكشفت 2 من 2');
    expect(container.textContent).toContain('لا تجمع نص مع رقم.');
    expect(onComplete).toHaveBeenCalledWith(true);
  });

  it('wires ComparisonTabsBlock ARIA tab/tabpanel attributes, aria-live counter, and RTL keyboard arrow navigation', () => {
    renderNode(
      <ComparisonTabsBlock
        blockId="ct-a11y"
        data={{
          heading: 'مقارنة طرق الترتيب',
          tabs: [
            { id: 't1', label: 'الأول', body: 'محتوى الأول' },
            { id: 't2', label: 'الثاني', body: 'محتوى الثاني' },
            { id: 't3', label: 'الثالث', body: 'محتوى الثالث' },
          ],
        }}
      />,
    );

    const liveCounter = container.querySelector('[aria-live="polite"]');
    expect(liveCounter?.textContent).toContain('استكشفت 1 من 3');

    const tabs = Array.from(container.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    expect(tabs).toHaveLength(3);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('tabindex', '0');
    expect(tabs[1]).toHaveAttribute('tabindex', '-1');
    expect(tabs[2]).toHaveAttribute('tabindex', '-1');

    const initialPanel = container.querySelector('[role="tabpanel"]');
    expect(initialPanel).toHaveAttribute('tabindex', '0');
    expect(tabs[0].getAttribute('aria-controls')).toBe(initialPanel?.getAttribute('id'));
    expect(initialPanel?.getAttribute('aria-labelledby')).toBe(tabs[0].getAttribute('id'));

    // RTL: ArrowLeft advances to next tab (t1 -> t2 -> t3 -> wraps to t1)
    act(() => {
      tabs[0].focus();
      tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    });
    expect(document.activeElement).toBe(tabs[1]);
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(container.textContent).toContain('محتوى الثاني');

    act(() => {
      tabs[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    });
    expect(document.activeElement).toBe(tabs[2]);
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(container.textContent).toContain('محتوى الثالث');

    act(() => {
      tabs[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    });
    expect(document.activeElement).toBe(tabs[0]);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    // RTL: ArrowRight moves to previous tab (t1 -> wraps to t3)
    act(() => {
      tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    });
    expect(document.activeElement).toBe(tabs[2]);
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');

    act(() => {
      tabs[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    });
    expect(document.activeElement).toBe(tabs[0]);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('adds visible focus-visible rings on OrderFlowBuilderBlock and CodeLabBlock and aria-live="polite" on live outputs', async () => {
    renderNode(
      <OrderFlowBuilderBlock
        data={{
          mode: 'steps',
          prompt: 'رتب الخطوات',
          items: [
            { id: 's1', label: 'خطوة ١' },
            { id: 's2', label: 'خطوة ٢' },
          ],
          correctOrder: ['s1', 's2'],
          feedback: { correct: 'صحيح', incorrect: 'جرّب تاني' },
        }}
      />,
    );

    const rowBtn = findButton('خطوة ١');
    expect(rowBtn.className).toContain('focus-visible:ring-2');
    expect(rowBtn.className).not.toContain('focus:outline-none');

    const moveButtons = Array.from(
      container.querySelectorAll<HTMLButtonElement>('button[aria-label*="تحريك"]'),
    );
    expect(moveButtons.some((btn) => btn.getAttribute('aria-label')?.includes('خطوة'))).toBe(true);
    const enabledMoveBtn = moveButtons.find((btn) => !btn.disabled)!;
    act(() => {
      enabledMoveBtn.click();
    });
    expect(container.querySelector('p.sr-only[aria-live="polite"]')?.textContent).toContain(
      'تم نقل',
    );

    act(() => {
      findButton('تحقق من الترتيب').click();
    });
    const orderStatus = container.querySelector('[role="status"]');
    expect(orderStatus).toHaveAttribute('aria-live', 'polite');

    vi.spyOn(skulptRunner, 'runPython').mockResolvedValueOnce({
      ok: true,
      stdout: 'hello\n',
      durationMs: 5,
    });
    renderNode(
      <CodeLabBlock
        blockId="cl-a11y"
        data={{
          mode: 'freeRun',
          prompt: 'اطبع رسالة',
          starterCode: 'print("hello")',
          solutionCode: 'print("hello")',
          checks: [],
          hint: 'تلميح',
        }}
      />,
    );

    const textarea = container.querySelector('textarea')!;
    expect(textarea.className).toContain('focus-visible:ring-2');
    expect(textarea.className).not.toContain('focus:outline-none');

    await act(async () => {
      findButton('شغّل الكود').click();
      await Promise.resolve();
    });
    const pre = container.querySelector('pre');
    expect(pre).toHaveAttribute('aria-live', 'polite');
    expect(pre?.textContent).toContain('hello');
  });

  it('shuffles QuizQuestionBlock options deterministically without hydration mismatch and respects randomizeOptions: false', () => {
    const fourOptions = [
      { id: 'a', text: 'الخيار الأول', isCorrect: true, feedback: 'صح' },
      { id: 'b', text: 'الخيار الثاني', isCorrect: false, feedback: 'خطأ' },
      { id: 'c', text: 'الخيار الثالث', isCorrect: false, feedback: 'خطأ' },
      { id: 'd', text: 'الخيار الرابع', isCorrect: false, feedback: 'خطأ' },
    ];

    renderNode(
      <QuizQuestionBlock
        blockId="qq-det-1"
        data={{
          question: 'اختر الإجابة:',
          multiple: false,
          scored: true,
          options: fourOptions,
        }}
      />,
    );
    const firstOrder = Array.from(
      container.querySelectorAll('[role="radiogroup"] button'),
    ).map((b) => b.textContent?.trim());

    renderNode(
      <QuizQuestionBlock
        blockId="qq-det-1"
        data={{
          question: 'اختر الإجابة:',
          multiple: false,
          scored: true,
          options: fourOptions,
        }}
      />,
    );
    const secondOrder = Array.from(
      container.querySelectorAll('[role="radiogroup"] button'),
    ).map((b) => b.textContent?.trim());

    expect(secondOrder).toEqual(firstOrder);
    expect(firstOrder).not.toEqual(fourOptions.map((o) => o.text));

    // Preserves order when randomizeOptions: false
    renderNode(
      <QuizQuestionBlock
        blockId="qq-fixed"
        data={{
          question: 'سؤال ثابت:',
          multiple: false,
          scored: false,
          randomizeOptions: false,
          options: fourOptions,
        }}
      />,
    );
    const fixedOrder = Array.from(
      container.querySelectorAll('[role="radiogroup"] button'),
    ).map((b) => b.textContent?.trim());
    expect(fixedOrder).toEqual(fourOptions.map((o) => o.text));
  });

  it('forwards CodeLabBlock data.files to runPython and runCodeLabChecks even without hiddenPrefix, and cancels pending runs on card switch', async () => {
    const runSpy = vi.spyOn(skulptRunner, 'runPython').mockResolvedValueOnce({
      ok: true,
      stdout: 'hello from vfs\n',
      durationMs: 5,
    });
    const checkSpy = vi.spyOn(skulptRunner, 'runCodeLabChecks').mockResolvedValueOnce({
      allPassed: true,
      passedCount: 1,
      totalCount: 1,
      results: [{ checkId: 'c1', label: 'قراءة الملف', passed: true, stdout: 'hello from vfs\n' }],
    });

    const vfsFiles = { 'notes.txt': 'hello from vfs' };
    renderNode(
      <CodeLabBlock
        blockId="cl-vfs"
        data={{
          mode: 'freeRun',
          prompt: 'اقرأ الملف notes.txt واطبع محتواه',
          starterCode: 'with open("notes.txt") as f:\n    print(f.read())',
          solutionCode: 'with open("notes.txt") as f:\n    print(f.read())',
          files: vfsFiles,
          checks: [{ id: 'c1', label: 'قراءة الملف', stdin: [], contains: 'hello from vfs' }],
          hint: 'استخدم open()',
        }}
      />,
    );

    await act(async () => {
      findButton('شغّل الكود').click();
      await Promise.resolve();
    });

    expect(runSpy).toHaveBeenCalledWith(
      'with open("notes.txt") as f:\n    print(f.read())',
      expect.objectContaining({
        hiddenPrefix: undefined,
        files: vfsFiles,
      }),
    );

    await act(async () => {
      findButton('تحقق من الحل').click();
      await Promise.resolve();
    });

    expect(checkSpy).toHaveBeenCalledWith(
      'with open("notes.txt") as f:\n    print(f.read())',
      [{ id: 'c1', label: 'قراءة الملف', stdin: [], contains: 'hello from vfs' }],
      undefined,
      undefined,
      vfsFiles,
    );

    // Pending input() + AbortController cleanup on data switch
    let capturedAbortSignal: AbortSignal | undefined;
    let rejectFromInput = false;
    runSpy.mockImplementationOnce(async (_code, options) => {
      capturedAbortSignal = options?.signal;
      try {
        await options?.onInputRequest?.('أدخل اسم الملف:');
      } catch {
        rejectFromInput = true;
      }
      return { ok: false, stdout: '', durationMs: 0 };
    });

    await act(async () => {
      findButton('شغّل الكود').click();
      await Promise.resolve();
    });
    expect(container.textContent).toContain('أدخل اسم الملف:');
    expect(container.querySelector('input[type="text"]')).toBeTruthy();

    await act(async () => {
      renderNode(
        <CodeLabBlock
          blockId="cl-next"
          data={{
            mode: 'freeRun',
            prompt: 'بطاقة جديدة',
            starterCode: 'print("card 2")',
            solutionCode: 'print("card 2")',
            checks: [],
            hint: 'اطبع card 2',
          }}
        />,
      );
      await Promise.resolve();
    });

    expect(capturedAbortSignal?.aborted).toBe(true);
    expect(rejectFromInput).toBe(true);
    expect(container.querySelector('input[type="text"]')).toBeNull();
    expect(container.textContent).not.toContain('أدخل اسم الملف:');
    expect(findButton('شغّل الكود')).toBeTruthy();
  });

  it('recovers CodeViewBlock isRunning state and renders Arabic error fallback if runPython rejects', async () => {
    vi.spyOn(skulptRunner, 'runPython').mockRejectedValueOnce(new Error('Worker crashed'));

    renderNode(
      <CodeViewBlock
        data={{
          title: 'مثال قابل للتشغيل',
          code: 'print("مرحبًا")',
          runnable: true,
        }}
      />,
    );

    await act(async () => {
      findButton('جرّب تشغيل الكود').click();
      await Promise.resolve();
    });

    // isRunning must recover to false (button label returns from إيقاف to جرّب تشغيل الكود)
    const runBtnAfter = findButton('جرّب تشغيل الكود');
    expect(runBtnAfter).toBeTruthy();
    expect(runBtnAfter.className).toContain('focus-visible:ring-[#2EC4B6]');
    expect(findButton('نسخ').className).toContain('focus-visible:ring-[#2EC4B6]');
    expect(container.textContent).toContain('حدث خطأ غير متوقع أثناء تشغيل الكود');
    expect(container.textContent).toContain('Worker crashed');
  });

  it('clears isChecking and ignores stale evaluation when Reset is clicked during runCodeLabChecks', async () => {
    let resolveCheck!: (value: skulptRunner.CodeLabEvaluationResult) => void;
    vi.spyOn(skulptRunner, 'runCodeLabChecks').mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveCheck = resolve;
        }),
    );

    renderNode(
      <CodeLabBlock
        blockId="cl-reset-check"
        data={{
          mode: 'freeRun',
          prompt: 'اختبار إعادة الضبط أثناء الفحص',
          starterCode: 'print(1)',
          solutionCode: 'print(1)',
          checks: [{ id: 'c1', label: 'اختبار ١', stdin: [], contains: '1' }],
          hint: 'اطبع 1',
        }}
      />,
    );

    await act(async () => {
      findButton('تحقق من الحل').click();
      await Promise.resolve();
    });
    expect(findButton('جاري الفحص...')).toBeDisabled();
    expect(findButton('شغّل الكود')).toBeDisabled();

    act(() => {
      findButton('إعادة الكود الأصلي').click();
    });

    // isChecking must clear immediately on Reset so buttons recover
    expect(findButton('تحقق من الحل')).toBeEnabled();
    expect(findButton('شغّل الكود')).toBeEnabled();

    await act(async () => {
      resolveCheck({
        allPassed: true,
        passedCount: 1,
        totalCount: 1,
        results: [{ checkId: 'c1', label: 'اختبار ١', passed: true, stdout: '1\n' }],
      });
      await Promise.resolve();
    });

    expect(findButton('تحقق من الحل')).toBeEnabled();
    expect(container.textContent).not.toContain('ممتاز يا مبرمج! كل الاختبارات نجحت.');
  });

  it('clears CodeViewBlock copy timeout on unmount without stale state updates', async () => {
    vi.useFakeTimers();
    const originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    try {
      renderNode(
        <CodeViewBlock
          data={{
            title: 'نسخ آمن',
            code: 'x = 1',
          }}
        />,
      );

      await act(async () => {
        findButton('نسخ').click();
        await Promise.resolve();
      });
      expect(writeText).toHaveBeenCalledWith('x = 1');
      expect(findButton('تم النسخ')).toBeTruthy();

      act(() => {
        root.unmount();
      });
      await act(async () => {
        vi.advanceTimersByTime(2000);
      });
      expect(errorSpy).not.toHaveBeenCalled();
    } finally {
      if (originalClipboard) {
        Object.defineProperty(navigator, 'clipboard', originalClipboard);
      } else {
        delete (navigator as unknown as { clipboard?: unknown }).clipboard;
      }
      vi.useRealTimers();
      // Re-create root cleanly for afterEach unmount
      root = createRoot(container);
    }
  });
});
