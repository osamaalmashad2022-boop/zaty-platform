'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, Code2, Copy, Play, Square } from 'lucide-react';
import type { CodeViewData } from '@/types/curriculum';
import { runPython, type PythonErrorInfo } from '@/lib/python/skulptRunner';
import { PythonCodeLines } from './pythonHighlight';
import { PythonTerminal, type PendingPythonInput } from './PythonTerminal';

export interface CodeViewBlockProps {
  data: CodeViewData;
  onInteract?: () => void;
  className?: string;
}

export function CodeViewBlock({ data, onInteract, className = '' }: CodeViewBlockProps) {
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [stdout, setStdout] = useState('');
  const [runError, setRunError] = useState<PythonErrorInfo | null>(null);
  const [pendingInput, setPendingInput] = useState<PendingPythonInput | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const pendingInputRef = useRef<PendingPythonInput | null>(null);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyGenerationRef = useRef(0);
  const isMountedRef = useRef(true);
  const runGenerationRef = useRef(0);

  const dataSignature = JSON.stringify({
    code: data.code,
    hiddenPrefix: data.hiddenPrefix ?? null,
    files: data.files ?? null,
    runnable: Boolean(data.runnable),
  });

  useEffect(() => {
    runGenerationRef.current += 1;
    copyGenerationRef.current += 1;
    if (copyTimeoutRef.current !== null) {
      clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = null;
    }
    pendingInputRef.current?.reject(new Error('Reset'));
    pendingInputRef.current = null;
    abortRef.current?.abort();
    abortRef.current = null;
    setCopied(false);
    setIsRunning(false);
    setHasRun(false);
    setStdout('');
    setRunError(null);
    setPendingInput(null);
  }, [dataSignature]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      runGenerationRef.current += 1;
      copyGenerationRef.current += 1;
      if (copyTimeoutRef.current !== null) {
        clearTimeout(copyTimeoutRef.current);
        copyTimeoutRef.current = null;
      }
      abortRef.current?.abort();
      pendingInputRef.current?.reject(new Error('Unmounted'));
      pendingInputRef.current = null;
    };
  }, []);

  const handleCopy = async () => {
    onInteract?.();
    const copyGeneration = copyGenerationRef.current + 1;
    copyGenerationRef.current = copyGeneration;
    if (copyTimeoutRef.current !== null) {
      clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = null;
    }
    try {
      await navigator.clipboard.writeText(data.code);
      if (!isMountedRef.current || copyGenerationRef.current !== copyGeneration) return;
      setCopied(true);
      copyTimeoutRef.current = setTimeout(() => {
        copyTimeoutRef.current = null;
        if (isMountedRef.current && copyGenerationRef.current === copyGeneration) {
          setCopied(false);
        }
      }, 1800);
    } catch {
      if (isMountedRef.current && copyGenerationRef.current === copyGeneration) {
        setCopied(false);
      }
    }
  };

  const handleStop = () => {
    pendingInputRef.current?.reject(new Error('Cancelled'));
    pendingInputRef.current = null;
    setPendingInput(null);
    abortRef.current?.abort();
    setIsRunning(false);
  };

  const handleRunExample = async () => {
    onInteract?.();
    const runGeneration = runGenerationRef.current;
    pendingInputRef.current?.reject(new Error('Cancelled'));
    pendingInputRef.current = null;
    setPendingInput(null);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsRunning(true);
    setHasRun(true);
    setStdout('');
    setRunError(null);

    try {
      const result = await runPython(data.code, {
        hiddenPrefix: data.hiddenPrefix,
        files: data.files,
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
              !isMountedRef.current ||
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
        return;
      }
      setStdout(result.stdout);
      if (!result.ok && result.error) {
        setRunError(result.error);
      }
    } catch (err) {
      if (
        !isMountedRef.current ||
        runGenerationRef.current !== runGeneration ||
        abortRef.current !== controller
      ) {
        return;
      }
      const rawMessage = err instanceof Error ? err.message : 'Unexpected run error';
      setRunError({
        errorType: 'RuntimeError',
        rawMessage,
        friendlyMessageAr: 'حدث خطأ غير متوقع أثناء تشغيل الكود. جرّب مرة أخرى.',
        hintAr: 'جرّب الضغط على "جرّب تشغيل الكود" مرة أخرى.',
      });
    } finally {
      if (
        isMountedRef.current &&
        runGenerationRef.current === runGeneration &&
        abortRef.current === controller
      ) {
        pendingInputRef.current = null;
        setPendingInput(null);
        setIsRunning(false);
      }
    }
  };

  const handleSubmitInput = (value: string) => {
    if (!pendingInputRef.current) return;
    const { resolve } = pendingInputRef.current;
    pendingInputRef.current = null;
    setPendingInput(null);
    resolve(value);
  };

  const handleCancelInput = () => {
    if (!pendingInputRef.current) return;
    const { reject } = pendingInputRef.current;
    pendingInputRef.current = null;
    setPendingInput(null);
    reject(new Error('Cancelled'));
  };

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-[#FFFFFF] p-4 sm:p-5 shadow-[0_4px_6px_-1px_rgb(0_0_0/0.08),0_2px_4px_-2px_rgb(0_0_0/0.08)] space-y-3 ${className}`}
    >
      <div
        data-surface="dark"
        className="overflow-hidden rounded-xl border border-[#1E4745] bg-[#0F2929]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E4745] bg-[#163A3A] px-4 py-2.5">
          <div className="flex items-center gap-2 text-white">
            <Code2 className="h-4 w-4 text-[#2EC4B6]" aria-hidden="true" />
            <span className="text-sm font-bold">{data.title || 'مثال Python'}</span>
          </div>

          <div className="flex items-center gap-2">
            {data.runnable && (
              <button
                type="button"
                onClick={isRunning ? handleStop : handleRunExample}
                className={`inline-flex min-h-[48px] items-center gap-1.5 rounded-lg px-3.5 text-xs sm:text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-[#2EC4B6] focus-visible:ring-2 focus-visible:ring-[#2EC4B6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#163A3A] ${
                  isRunning
                    ? 'bg-[#B91C3C] text-white'
                    : 'bg-[#006E5A] text-white hover:bg-[#007a66]'
                }`}
              >
                {isRunning ? (
                  <>
                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>إيقاف</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>جرّب تشغيل الكود</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 text-xs sm:text-sm font-bold text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#2EC4B6] focus-visible:ring-2 focus-visible:ring-[#2EC4B6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#163A3A]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#8CE9C8]" aria-hidden="true" />
                  <span>تم النسخ</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>نسخ</span>
                </>
              )}
            </button>
          </div>
        </div>

        <PythonCodeLines code={data.code} highlightLines={data.highlightLines} />
      </div>

      {hasRun && (
        <PythonTerminal
          title="مخرجات التشغيل"
          stdout={stdout}
          isRunning={isRunning}
          runError={runError}
          pendingInput={pendingInput}
          onSubmitInput={handleSubmitInput}
          onCancelInput={handleCancelInput}
          emptyOutputLabel="انتهى التشغيل بدون مخرجات نصية."
        />
      )}

      {data.caption && (
        <p className="text-sm leading-relaxed text-[#3B5A58]">{data.caption}</p>
      )}
    </section>
  );
}
