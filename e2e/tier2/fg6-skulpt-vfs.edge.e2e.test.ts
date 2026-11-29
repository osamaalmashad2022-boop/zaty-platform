import { afterEach, describe, expect, it, vi } from 'vitest';
import { formatPythonErrorAr } from '@/lib/python/skulptRunner';
import { createSkulptWorkerHarness } from '../helpers/skulptHarness';

describe('Tier 2 — FG6 Edge: Skulpt VFS Corner Cases, Error Boundaries & Run Isolation', () => {
  const worker = createSkulptWorkerHarness();

  afterEach(() => {
    vi.useRealTimers();
  });

  it('T2.6.1: reading a nonexistent file raises FileNotFoundError translated to Arabic', async () => {
    const res = await worker.runSkulptWorker('open("no-such-file.txt", "r")');
    expect(res.ok).toBe(false);
    const formatted = formatPythonErrorAr(res.errorRaw ?? '');
    expect(formatted.errorType).toBe('FileNotFoundError');
    expect(formatted.friendlyMessageAr).toContain('الملف المطلوب مش موجود');
  });

  it('T2.6.2: open("w") truncates existing content and invalid mode "x" raises ValueError', async () => {
    const truncRes = await worker.runSkulptWorker(
      [
        'with open("data.txt", "w") as f:',
        '    f.write("NEW")',
        'print(open("data.txt", "r").read())',
      ].join('\n'),
      { files: { 'data.txt': 'OLD_VERY_LONG_CONTENT' } },
    );
    expect(truncRes.ok).toBe(true);
    expect(truncRes.stdout.trim()).toBe('NEW');

    const badMode = await worker.runSkulptWorker('open("data.txt", "z")');
    expect(badMode.ok).toBe(false);
    expect(formatPythonErrorAr(badMode.errorRaw ?? '').errorType).toBe('ValueError');
  });

  it('T2.6.3: non-string write(123) raises TypeError; KeyError and AttributeError never misclassify embedded error names', async () => {
    const badWrite = await worker.runSkulptWorker(
      'with open("f.txt", "w") as f:\n    f.write(123)',
    );
    expect(badWrite.ok).toBe(false);
    expect(formatPythonErrorAr(badWrite.errorRaw ?? '').errorType).toBe('TypeError');

    const keyTrick = formatPythonErrorAr('KeyError: ValueError on line 2');
    expect(keyTrick.errorType).toBe('KeyError');

    const attrTrick = formatPythonErrorAr(
      "AttributeError: 'dict' object has no attribute 'KeyError' on line 3",
    );
    expect(attrTrick.errorType).toBe('AttributeError');
    expect(attrTrick.line).toBe(3);
  });

  it('T2.6.4: infinite while True loop triggers 3s TimeLimitError while slow interactive input() succeeds with fake timers', async () => {
    const timeoutRes = await worker.runSkulptWorker('while True:\n    pass', {
      execLimitMs: 250,
    });
    expect(timeoutRes.ok).toBe(false);
    const errCustom = formatPythonErrorAr(timeoutRes.errorRaw ?? '', 0, 250);
    expect(errCustom.errorType).toBe('TimeLimitError');
    expect(errCustom.friendlyMessageAr).toContain('0.25 ثانية');

    const errDefault = formatPythonErrorAr(timeoutRes.errorRaw ?? '');
    expect(errDefault.errorType).toBe('TimeLimitError');
    expect(errDefault.friendlyMessageAr).toContain('٣ ثوانٍ');

    vi.useFakeTimers();
    const timedWorker = createSkulptWorkerHarness();
    const slowInputPromise = timedWorker.runSkulptWorker(
      'v = input("Prompt:")\nprint("HI", v)',
      {
        execLimitMs: 250,
        onInput: () => new Promise((resolve) => setTimeout(() => resolve('سراج'), 400)),
      },
    );
    await vi.advanceTimersByTimeAsync(450);
    const slowInputRes = await slowInputPromise;
    expect(slowInputRes.ok).toBe(true);
    expect(slowInputRes.stdout.trim()).toBe('HI سراج');
  });

  it('T2.6.5: per-run VFS isolation prevents files written in Run 1 from leaking into Run 2', async () => {
    const run1 = await worker.runSkulptWorker(
      'with open("ephemeral.txt", "w") as f:\n    f.write("secret")\nprint("WROTE")',
    );
    expect(run1.ok).toBe(true);
    expect(run1.stdout.trim()).toBe('WROTE');

    const run2 = await worker.runSkulptWorker('print(open("ephemeral.txt", "r").read())');
    expect(run2.ok).toBe(false);
    expect(formatPythonErrorAr(run2.errorRaw ?? '').errorType).toBe('FileNotFoundError');
  });
});
