'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type React from 'react';
import {
  runCodeLabChecks,
  runPython,
  type CodeLabEvaluationResult,
  type PythonErrorInfo,
  type PythonRunOptions,
  type PythonRunResult,
} from '@/lib/python/skulptRunner';
import type { CodeLabCheck } from '@/types/curriculum';
import type { PendingPythonInput } from './PythonTerminal';

export interface SkulptRunFeedback {
  stdout: string;
  ok: boolean;
  error?: PythonErrorInfo;
}

/**
 * Shared offline Skulpt Python execution hook with AbortController cancellation,
 * interactive stdin handling, generation-safe stale async guards, and automated checks.
 */
export function useSkulptRunner() {
  const [isRunning, setIsRunning] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [stdout, setStdout] = useState('');
  const [hasActivity, setHasActivity] = useState(false);
  const [runError, setRunError] = useState<PythonErrorInfo | null>(null);
  const [pendingInput, setPendingInput] = useState<PendingPythonInput | null>(null);

  const isMountedRef = useRef(true);
  const abortRef = useRef<AbortController | null>(null);
  const pendingInputRef = useRef<PendingPythonInput | null>(null);
  const runGenerationRef = useRef(0);

  const stop = useCallback(() => {
    runGenerationRef.current += 1;
    pendingInputRef.current?.reject(new Error('Cancelled by learner'));
    pendingInputRef.current = null;
    abortRef.current?.abort();
    abortRef.current = null;
    if (isMountedRef.current) {
      setPendingInput(null);
      setIsRunning(false);
      setIsChecking(false);
    }
  }, []);

  const reset = useCallback(() => {
    stop();
    if (isMountedRef.current) {
      setIsChecking(false);
      setStdout('');
      setHasActivity(false);
      setRunError(null);
    }
  }, [stop]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      runGenerationRef.current += 1;
      abortRef.current?.abort();
      pendingInputRef.current?.reject(new Error('Unmounted'));
      pendingInputRef.current = null;
    };
  }, []);

  const run = useCallback(
    async (
      code: string,
      options?: Omit<PythonRunOptions, 'signal' | 'onStdout' | 'onInputRequest'>,
      fallbackMessageAr = 'حدث خطأ غير متوقع أثناء تشغيل الكود. جرّب مرة أخرى.',
      fallbackHintAr = 'أعد المحاولة مرة أخرى.',
    ): Promise<PythonRunResult | null> => {
      if (isRunning || isChecking) return null;

      const runGeneration = ++runGenerationRef.current;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      pendingInputRef.current?.reject(new Error('Superseded'));
      pendingInputRef.current = null;
      setPendingInput(null);
      setIsRunning(true);
      setHasActivity(true);
      setStdout('');
      setRunError(null);

      try {
        const result = await runPython(code, {
          ...options,
          signal: controller.signal,
          onStdout: (_chunk, fullStdout) => {
            if (
              isMountedRef.current &&
              runGenerationRef.current === runGeneration &&
              abortRef.current === controller
            ) {
              setStdout(fullStdout);
            }
          },
          onInputRequest: (prompt) =>
            new Promise<string>((resolve, reject) => {
              if (
                runGenerationRef.current !== runGeneration ||
                abortRef.current !== controller
              ) {
                reject(new Error('Cancelled'));
                return;
              }
              const entry: PendingPythonInput = { prompt, resolve, reject };
              pendingInputRef.current = entry;
              setPendingInput(entry);
            }),
        });

        if (
          !isMountedRef.current ||
          runGenerationRef.current !== runGeneration ||
          abortRef.current !== controller
        ) {
          return null;
        }

        setStdout(result.stdout);
        if (!result.ok && result.error) {
          setRunError(result.error);
        }
        return result;
      } catch (err) {
        if (
          !isMountedRef.current ||
          runGenerationRef.current !== runGeneration ||
          abortRef.current !== controller
        ) {
          return null;
        }
        const rawMessage = err instanceof Error ? err.message : 'Unexpected run error';
        setRunError({
          errorType: 'RuntimeError',
          rawMessage,
          friendlyMessageAr: fallbackMessageAr,
          hintAr: fallbackHintAr,
        });
        return null;
      } finally {
        if (
          isMountedRef.current &&
          runGenerationRef.current === runGeneration &&
          abortRef.current === controller
        ) {
          abortRef.current = null;
          pendingInputRef.current = null;
          setPendingInput(null);
          setIsRunning(false);
        }
      }
    },
    [isChecking, isRunning],
  );

  const runChecks = useCallback(
    async (
      code: string,
      checks: CodeLabCheck[],
      options?: { hiddenPrefix?: string; execLimitMs?: number; files?: Record<string, string> },
    ): Promise<CodeLabEvaluationResult | null> => {
      if (isRunning || isChecking) return null;
      const runGeneration = ++runGenerationRef.current;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsChecking(true);
      setHasActivity(true);
      setStdout('');
      setRunError(null);

      try {
        const evaluation = await runCodeLabChecks(
          code,
          checks,
          options?.hiddenPrefix,
          options?.execLimitMs,
          options?.files,
          controller.signal,
        );

        if (
          !isMountedRef.current ||
          runGenerationRef.current !== runGeneration ||
          abortRef.current !== controller ||
          controller.signal.aborted
        ) {
          return null;
        }

        const firstFailedWithError = evaluation.results.find((r) => !r.passed && r.error);
        if (firstFailedWithError?.error) {
          setRunError(firstFailedWithError.error);
        }
        if (!evaluation.unavailable) {
          const latestOutput = evaluation.results[0]?.stdout;
          if (latestOutput !== undefined) {
            setStdout(latestOutput);
          }
        }
        return evaluation;
      } catch (err) {
        if (
          !isMountedRef.current ||
          runGenerationRef.current !== runGeneration ||
          abortRef.current !== controller ||
          controller.signal.aborted
        ) {
          return null;
        }
        const rawMessage = err instanceof Error ? err.message : 'Unexpected evaluation error';
        setRunError({
          errorType: 'RuntimeError',
          rawMessage,
          friendlyMessageAr: 'حدث خطأ غير متوقع أثناء فحص الحل. جرّب مرة أخرى.',
          hintAr: 'تأكد من كتابة الكود بشكل صحيح ثم اضغط "تحقق من الحل" من جديد.',
        });
        return {
          allPassed: false,
          unavailable: true,
          passedCount: 0,
          totalCount: Math.max(1, checks.length),
          results: [
            {
              checkId: 'unexpected-error',
              passed: false,
              stdout: '',
              reasonAr: 'تعذّر إكمال فحص الحل مؤقتًا. جرّب الضغط على "تحقق من الحل" مرة أخرى.',
            },
          ],
        };
      } finally {
        if (
          isMountedRef.current &&
          runGenerationRef.current === runGeneration &&
          abortRef.current === controller
        ) {
          abortRef.current = null;
          setIsChecking(false);
        }
      }
    },
    [isChecking, isRunning],
  );

  const submitInput = useCallback((value: string) => {
    if (!pendingInputRef.current) return;
    const { resolve } = pendingInputRef.current;
    pendingInputRef.current = null;
    setPendingInput(null);
    resolve(value);
  }, []);

  const cancelInput = useCallback(() => {
    if (!pendingInputRef.current) return;
    const { reject } = pendingInputRef.current;
    pendingInputRef.current = null;
    setPendingInput(null);
    reject(new Error('Cancelled by learner'));
  }, []);

  return {
    isRunning,
    isChecking,
    stdout,
    hasActivity,
    runError,
    pendingInput,
    run,
    runChecks,
    stop,
    reset,
    submitInput,
    cancelInput,
  };
}

/**
 * Returns roving tabindex (0 on selected option or first option when unselected)
 * matching WAI-ARIA radiogroup keyboard accessibility guidelines.
 */
export function getRovingRadioTabIndex<T extends { id: string }>(
  optionId: string,
  selectedId: string | null,
  options: readonly T[],
): number {
  if (selectedId === optionId) return 0;
  if (selectedId === null && options[0]?.id === optionId) return 0;
  return -1;
}

/**
 * Moves focus and updates selection inside a radiogroup on ArrowUp/ArrowDown/ArrowLeft/ArrowRight/Home/End.
 */
export function handleRadioGroupKeyDown<T extends { id: string }>(
  e: React.KeyboardEvent<HTMLButtonElement>,
  currentIndex: number,
  options: readonly T[],
  refs: Array<HTMLButtonElement | null>,
  onSelect: (id: string) => void,
  disabled = false,
): void {
  if (disabled || options.length === 0) return;

  let nextIdx: number | null = null;
  if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
    nextIdx = (currentIndex + 1) % options.length;
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
    nextIdx = (currentIndex - 1 + options.length) % options.length;
  } else if (e.key === 'Home') {
    nextIdx = 0;
  } else if (e.key === 'End') {
    nextIdx = options.length - 1;
  }

  if (nextIdx === null) return;
  e.preventDefault();
  const nextOption = options[nextIdx];
  if (!nextOption) return;
  onSelect(nextOption.id);
  refs[nextIdx]?.focus();
}
