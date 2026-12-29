'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Bug,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Eye,
  Lock,
  Play,
  Sparkles,
  Square,
  XCircle,
} from 'lucide-react';
import type {
  CodeViewTileData,
  PredictOutputTileData,
  SpotBugTileData,
} from '@/types/curriculum';
import { getSpotBugCodeLines, isValidSpotBugData } from '@/content/validation';
import type { PythonRunResult } from '@/lib/python/skulptRunner';
import { InlineFormulaText } from '@/components/math/FormulaText';
import { getTextAlignClass, resolveTileDir } from '@/lib/bidi';
import { toArabicDigits } from '@/app/_components/unitUtils';
import type { TileAttemptHandler } from './InteractiveTiles';
import { PythonCodeLines, TOKEN_CLASSES, tokenizePythonLine } from './pythonHighlight';
import { PythonTerminal } from './PythonTerminal';
import {
  getRovingRadioTabIndex,
  handleRadioGroupKeyDown,
  useSkulptRunner,
} from './useSkulptRunner';

export interface CodeViewTileViewProps {
  tileId?: string;
  data: CodeViewTileData;
  className?: string;
}

/**
 * Displays syntax-highlighted Python examples with one-click copy
 * and optional offline Skulpt live execution.
 */
export function CodeViewTileView({ data, className = '' }: CodeViewTileViewProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const skulpt = useSkulptRunner();

  const filesSignature = JSON.stringify(data.files ?? null);

  useEffect(() => {
    skulpt.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.code, data.hiddenPrefix, filesSignature]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(data.code);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access denied in restricted browser context
    }
  };

  const handleRunExample = async () => {
    if (!data.runnable) return;
    await skulpt.run(
      data.code,
      { hiddenPrefix: data.hiddenPrefix, files: data.files },
      'حدث خطأ غير متوقع أثناء تشغيل الكود. جرّب مرة أخرى.',
      'جرّب الضغط على "جرّب تشغيل الكود" مرة أخرى.',
    );
  };

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-white p-4 sm:p-5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-3 ${className}`}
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
                onClick={skulpt.isRunning ? skulpt.stop : () => void handleRunExample()}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 text-xs sm:text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4B6] ${
                  skulpt.isRunning
                    ? 'bg-[#B91C3C] text-white'
                    : 'bg-[#006E5A] text-white hover:bg-[#007a66]'
                }`}
              >
                {skulpt.isRunning ? (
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
              onClick={() => void handleCopy()}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 text-xs sm:text-sm font-bold text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4B6]"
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

      {skulpt.hasActivity && (
        <PythonTerminal
          title="مخرجات التشغيل"
          stdout={skulpt.stdout}
          isRunning={skulpt.isRunning}
          runError={skulpt.runError}
          pendingInput={skulpt.pendingInput}
          onSubmitInput={skulpt.submitInput}
          onCancelInput={skulpt.cancelInput}
          emptyOutputLabel="انتهى التشغيل بدون مخرجات نصية."
        />
      )}

      {data.caption && (
        <p className="text-sm leading-relaxed text-[#3B5A58]">
          <InlineFormulaText text={data.caption} />
        </p>
      )}
    </section>
  );
}

export interface PredictOutputTileViewProps {
  tileId: string;
  data: PredictOutputTileData;
  onAttempt?: TileAttemptHandler;
  className?: string;
}

function isCancelledRunResult(res: PythonRunResult | null): boolean {
  if (!res || res.ok) return false;
  const raw = res.error?.rawMessage ?? '';
  return (
    raw === 'Cancelled by learner' ||
    raw === 'Worker terminated' ||
    raw.includes('Input cancelled by learner')
  );
}

/**
 * PRIMM Predict-Before-Run tile: requires selecting a prediction before
 * running the Python code live (or revealing expected output) and recording the attempt.
 */
export function PredictOutputTileView({
  tileId,
  data,
  onAttempt,
  className = '',
}: PredictOutputTileViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [hasRunLive, setHasRunLive] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);

  const radioRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stoppedByUserRef = useRef(false);
  const revealSeqRef = useRef(0);
  const skulpt = useSkulptRunner();

  const dataSignature = JSON.stringify({
    tileId,
    prompt: data.prompt,
    code: data.code ?? '',
    hiddenPrefix: data.hiddenPrefix ?? null,
    files: data.files ?? null,
    options: data.options.map((o) => o.id),
  });

  useEffect(() => {
    revealSeqRef.current += 1;
    skulpt.reset();
    stoppedByUserRef.current = false;
    setSelectedId(null);
    setRevealed(false);
    setHasRunLive(false);
    setAttemptCount(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataSignature]);

  const canRunLive = Boolean(data.runnable && data.code);
  const selectedOption = data.options.find((o) => o.id === selectedId) ?? null;

  const handleSelectPrediction = (optionId: string) => {
    if (revealed || skulpt.isRunning) return;
    setSelectedId(optionId);
  };

  const handleStopRun = () => {
    stoppedByUserRef.current = true;
    revealSeqRef.current += 1;
    skulpt.stop();
  };

  const handleRevealOrRun = async () => {
    if (!selectedOption || revealed || skulpt.isRunning) return;
    stoppedByUserRef.current = false;
    const runSeq = ++revealSeqRef.current;

    if (canRunLive && data.code) {
      const res = await skulpt.run(data.code, {
        hiddenPrefix: data.hiddenPrefix,
        files: data.files,
        stdinQueue: data.stdin,
      });

      if (
        !res ||
        stoppedByUserRef.current ||
        revealSeqRef.current !== runSeq ||
        isCancelledRunResult(res)
      ) {
        return;
      }

      if (
        !res.ok &&
        (res.unavailable || res.error?.rawMessage.includes('Web Workers')) &&
        data.expectedOutput !== undefined
      ) {
        setHasRunLive(false);
      } else {
        setHasRunLive(true);
      }
    }

    const nextAttempt = attemptCount + 1;
    setAttemptCount(nextAttempt);
    setRevealed(true);
    onAttempt?.(
      tileId,
      'predictOutput',
      selectedOption.isCorrect,
      nextAttempt,
      selectedOption.isCorrect ? undefined : 'prediction_mismatch',
    );
  };

  const isPredictionCorrect = Boolean(revealed && selectedOption?.isCorrect);

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1EE] px-3 py-1 text-xs font-bold text-[#006E5A]">
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>توقّع قبل التشغيل · PRIMM</span>
        </span>
        {!revealed && (
          <span className="text-xs font-semibold text-[#3B5A58]">
            {selectedId ? 'جاهز لاكتشاف النتيجة' : 'اختر توقعك أولًا'}
          </span>
        )}
      </div>

      {data.title && (
        <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">{data.title}</h3>
      )}

      <p className="text-base sm:text-lg font-bold leading-relaxed text-[#163A3A]">
        <InlineFormulaText text={data.prompt} />
      </p>

      {data.scenario && (
        <div className="rounded-xl border border-[#E2ECE9] bg-[#F6FAF9] p-3.5 text-sm leading-relaxed text-[#163A3A]">
          <InlineFormulaText text={data.scenario} />
        </div>
      )}

      {data.code && (
        <div className="overflow-hidden rounded-xl border border-[#1E4745] bg-[#0F2929]">
          <div className="border-b border-[#1E4745] bg-[#163A3A] px-4 py-2 text-xs font-bold text-[#8CE9C8]">
            اقرأ الكود كأنك المفسّر وتوقّع المخرجات
          </div>
          <PythonCodeLines code={data.code} />
        </div>
      )}

      <div className="space-y-2.5" role="radiogroup" aria-label="اختيارات التوقع">
        {data.options.map((option, idx) => {
          const isSelected = selectedId === option.id;
          let classes = 'border-[#E2ECE9] bg-[#F6FAF9] text-[#163A3A] hover:border-[#006E5A]';

          if (revealed) {
            if (option.isCorrect) {
              classes = 'border-[#006E5A] bg-[#E5F1EE] text-[#163A3A]';
            } else if (isSelected && !option.isCorrect) {
              classes = 'border-[#B91C3C] bg-[#FBEAEC] text-[#163A3A]';
            }
          } else if (isSelected) {
            classes = 'border-[#006E5A] bg-[#E5F1EE]/80 text-[#163A3A] ring-2 ring-[#006E5A]/25';
          }

          return (
            <button
              key={option.id}
              ref={(el) => {
                radioRefs.current[idx] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              tabIndex={getRovingRadioTabIndex(option.id, selectedId, data.options)}
              disabled={revealed || skulpt.isRunning}
              onClick={() => handleSelectPrediction(option.id)}
              onKeyDown={(e) =>
                handleRadioGroupKeyDown(
                  e,
                  idx,
                  data.options,
                  radioRefs.current,
                  handleSelectPrediction,
                  revealed || skulpt.isRunning,
                )
              }
              className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-lg border-2 px-4 py-3 text-right transition-colors ${classes}`}
            >
              <span
                dir="auto"
                className="flex-1 text-[15px] sm:text-base font-medium leading-relaxed"
              >
                <InlineFormulaText text={option.text} />
              </span>

              {revealed && option.isCorrect && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#006E5A]" aria-hidden="true" />
              )}
              {revealed && isSelected && !option.isCorrect && (
                <XCircle className="h-5 w-5 shrink-0 text-[#B91C3C]" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {!revealed && (
        <button
          type="button"
          onClick={skulpt.isRunning ? handleStopRun : () => void handleRevealOrRun()}
          disabled={!selectedId && !skulpt.isRunning}
          className={`flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg px-5 text-base font-bold text-white transition-colors ${
            skulpt.isRunning
              ? 'bg-[#B91C3C] hover:bg-[#9F1239]'
              : 'bg-[#006E5A] hover:bg-[#007a66]'
          } disabled:cursor-not-allowed disabled:opacity-45`}
        >
          {skulpt.isRunning ? (
            <>
              <Square className="h-4 w-4" aria-hidden="true" />
              <span>إيقاف التشغيل</span>
            </>
          ) : !selectedId ? (
            <>
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>
                {canRunLive ? 'شغّل الكود واكتشف الحقيقة' : 'اكشف الإجابة والتفسير'}
              </span>
            </>
          ) : (
            <>
              {canRunLive ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {canRunLive ? 'شغّل الكود واكتشف الحقيقة' : 'اكشف الإجابة والتفسير'}
              </span>
            </>
          )}
        </button>
      )}

      {(hasRunLive || skulpt.isRunning || Boolean(skulpt.pendingInput)) && (
        <PythonTerminal
          title="النتيجة الفعلية من بايثون"
          stdout={skulpt.stdout}
          isRunning={skulpt.isRunning}
          runError={skulpt.runError}
          pendingInput={skulpt.pendingInput}
          onSubmitInput={skulpt.submitInput}
          onCancelInput={skulpt.cancelInput}
          emptyOutputLabel="انتهى التشغيل بدون مخرجات نصية."
        />
      )}

      {revealed && !hasRunLive && data.expectedOutput !== undefined && (
        <div className="overflow-hidden rounded-xl border border-[#1E4745] bg-[#0F2929] text-white">
          <div className="border-b border-[#1E4745] bg-[#163A3A] px-4 py-2 text-xs font-bold text-[#8CE9C8]">
            النتيجة الفعلية
          </div>
          <pre
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="whitespace-pre-wrap p-4 font-mono text-sm leading-relaxed text-[#F4F9FC]"
          >
            {data.expectedOutput}
          </pre>
        </div>
      )}

      {revealed && selectedOption && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border p-4 space-y-2 ${
            isPredictionCorrect
              ? 'border-[#006E5A]/40 bg-[#E5F1EE]'
              : 'border-[#B91C3C]/40 bg-[#FBEAEC]'
          }`}
        >
          <div className="flex items-center gap-2">
            {isPredictionCorrect ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#006E5A]" aria-hidden="true" />
            ) : (
              <XCircle className="h-5 w-5 shrink-0 text-[#B91C3C]" aria-hidden="true" />
            )}
            <p className="text-sm sm:text-base font-bold text-[#163A3A]">
              {isPredictionCorrect
                ? 'توقّعك طابق الحقيقة تمامًا!'
                : 'مفاجأة حلوة! كده اكتشفت القاعدة عمليًا:'}
            </p>
          </div>

          {selectedOption.feedback && (
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#163A3A]">
              <InlineFormulaText text={selectedOption.feedback} />
            </p>
          )}

          <p className="text-xs sm:text-sm leading-relaxed text-[#3B5A58]">
            <InlineFormulaText text={data.explanation} />
          </p>
        </div>
      )}
    </section>
  );
}

export interface SpotBugTileViewProps {
  tileId: string;
  data: SpotBugTileData;
  onAttempt?: TileAttemptHandler;
  className?: string;
}

/**
 * Interactive debugging tile where the learner taps directly on the buggy Python line
 * or flawed reasoning step to reveal diagnostic feedback and the corrected version.
 */
export function SpotBugTileView({
  tileId,
  data,
  onAttempt,
  className = '',
}: SpotBugTileViewProps) {
  const [foundBug, setFoundBug] = useState(false);
  const [tappedCleanIds, setTappedCleanIds] = useState<string[]>([]);
  const [diagnosticMsg, setDiagnosticMsg] = useState<string | null>(null);
  const [attemptCount, setAttemptCount] = useState(0);

  const dataSignature = JSON.stringify({
    tileId,
    mode: data.mode,
    prompt: data.prompt,
    code: data.mode === 'code' ? data.code : '',
    bugLine: data.mode === 'code' ? data.bugLine : null,
    bugItemId: data.mode === 'steps' ? data.bugItemId : null,
  });

  useEffect(() => {
    setFoundBug(false);
    setTappedCleanIds([]);
    setDiagnosticMsg(null);
    setAttemptCount(0);
  }, [dataSignature]);

  if (!isValidSpotBugData(data)) {
    return null;
  }

  const lines = data.mode === 'code' ? getSpotBugCodeLines(data) : [];
  const items = data.mode === 'steps' ? data.items : [];
  const contentDir = resolveTileDir(
    data.dir,
    data.prompt || (data.mode === 'steps' ? items.map((i) => i.text).join(' ') : ''),
  );
  const contentAlign = getTextAlignClass(contentDir);

  const handleInspectTarget = (targetKey: string, isBug: boolean, customFeedback?: string) => {
    if (foundBug || !isValidSpotBugData(data)) return;
    const nextAttempt = attemptCount + 1;
    setAttemptCount(nextAttempt);

    if (isBug) {
      setFoundBug(true);
      setDiagnosticMsg(null);
      onAttempt?.(tileId, 'spotBug', true, nextAttempt);
      return;
    }

    if (!tappedCleanIds.includes(targetKey)) {
      setTappedCleanIds((prev) => [...prev, targetKey]);
    }
    setDiagnosticMsg(
      customFeedback ??
        data.cleanLineFeedback ??
        (data.mode === 'code'
          ? 'السطر ده سليم ومش هو اللي فيه الخطأ — بص في باقي الأسطر!'
          : 'الخطوة دي منطقية وسليمة — دوّر على الخطوة اللي فيها الفخ!'),
    );
    onAttempt?.(
      tileId,
      'spotBug',
      false,
      nextAttempt,
      data.mode === 'code' ? 'wrong_bug_line' : 'wrong_bug_step',
    );
  };

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBEAEC] px-3 py-1 text-xs font-bold text-[#B91C3C]">
          <Bug className="h-3.5 w-3.5" aria-hidden="true" />
          <span>اكتشف الفخ · Spot the Bug</span>
        </span>
        <span className="text-xs font-semibold text-[#3B5A58]">
          {foundBug ? 'تم صيد الخطأ ✓' : 'اضغط مباشرة على السطر الخاطئ'}
        </span>
      </div>

      {data.title && (
        <h3
          dir={contentDir}
          className={`text-lg sm:text-xl font-bold text-[#163A3A] ${contentAlign}`}
        >
          {data.title}
        </h3>
      )}

      <p
        dir={contentDir}
        className={`text-base sm:text-lg font-bold leading-relaxed text-[#163A3A] ${contentAlign}`}
      >
        <InlineFormulaText text={data.prompt} />
      </p>

      {data.mode === 'code' ? (
        <div
          dir="ltr"
          style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
          data-surface="dark"
          className="overflow-hidden rounded-xl border border-[#1E4745] bg-[#0F2929]"
          role="group"
          aria-label="أسطر الكود القابلة للفحص"
        >
          <div className="flex items-center justify-between border-b border-[#1E4745] bg-[#163A3A] px-4 py-2 text-xs font-bold text-[#8CE9C8]">
            <span>buggy_code.py</span>
            <span dir="rtl">اضغط على السطر اللي فيه الخطأ</span>
          </div>

          <div className="divide-y divide-[#1E4745]/60 py-1">
            {lines.map((line, index) => {
              const lineNumber = index + 1;
              const isBugLine = data.bugLine === lineNumber;
              const isCheckedClean = tappedCleanIds.includes(String(lineNumber));
              const isFoundHere = foundBug && isBugLine;
              const tokens = tokenizePythonLine(line);

              return (
                <button
                  key={lineNumber}
                  type="button"
                  disabled={foundBug}
                  aria-label={`فحص السطر ${lineNumber}: ${line.trim() || 'سطر فارغ'}`}
                  onClick={() =>
                    handleInspectTarget(
                      String(lineNumber),
                      isBugLine,
                      data.lineFeedback?.[lineNumber],
                    )
                  }
                  className={`flex min-h-[48px] w-full items-center gap-3 px-4 py-2 text-left font-mono text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2EC4B6] ${
                    isFoundHere
                      ? 'bg-[#B91C3C]/25 ring-1 ring-inset ring-[#B91C3C]'
                      : isCheckedClean
                        ? 'bg-[#123332]'
                        : 'hover:bg-[#1E4745]/60'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                      isFoundHere
                        ? 'bg-[#B91C3C] text-white'
                        : isCheckedClean
                          ? 'bg-[#006E5A]/40 text-[#8CE9C8]'
                          : 'bg-[#0B2020] text-[#89A8A4]'
                    }`}
                  >
                    {lineNumber}
                  </span>

                  <code className="flex-1 whitespace-pre-wrap break-words font-mono">
                    {tokens.length === 0
                      ? '\u00A0'
                      : tokens.map((token, idx) => (
                          <span key={idx} className={TOKEN_CLASSES[token.type]}>
                            {token.value}
                          </span>
                        ))}
                  </code>

                  {isFoundHere && (
                    <span
                      dir="rtl"
                      className="shrink-0 rounded-full bg-[#B91C3C] px-2.5 py-0.5 text-[11px] font-sans font-bold text-white"
                    >
                      الخطأ هنا!
                    </span>
                  )}
                  {isCheckedClean && !isFoundHere && (
                    <span
                      dir="rtl"
                      className="shrink-0 text-[11px] font-sans font-semibold text-[#8CE9C8]"
                    >
                      سليم ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <ol className="space-y-2.5" aria-label="خطوات قابلة للفحص">
          {items.map((item, idx) => {
            const isBugItem = data.bugItemId === item.id;
            const isCheckedClean = tappedCleanIds.includes(item.id);
            const isFoundHere = foundBug && isBugItem;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  dir={contentDir}
                  disabled={foundBug}
                  onClick={() => handleInspectTarget(item.id, isBugItem, item.wrongFeedback)}
                  className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 transition-colors ${contentAlign} ${
                    isFoundHere
                      ? 'border-[#B91C3C] bg-[#FBEAEC] text-[#163A3A]'
                      : isCheckedClean
                        ? 'border-[#006E5A]/30 bg-[#E5F1EE]/40 text-[#3B5A58]'
                        : 'border-[#E2ECE9] bg-[#F6FAF9] text-[#163A3A] hover:border-[#006E5A]'
                  }`}
                >
                  <span className="flex items-center gap-3 flex-1">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        isFoundHere
                          ? 'bg-[#B91C3C] text-white'
                          : isCheckedClean
                            ? 'bg-[#006E5A] text-white'
                            : 'bg-white border border-[#E2ECE9] text-[#163A3A]'
                      }`}
                    >
                      {toArabicDigits(idx + 1)}
                    </span>
                    <span className="text-[15px] sm:text-base font-medium leading-relaxed">
                      <InlineFormulaText text={item.text} />
                    </span>
                  </span>

                  {isFoundHere && (
                    <span className="shrink-0 rounded-full bg-[#B91C3C] px-2.5 py-0.5 text-xs font-bold text-white">
                      الخطأ هنا!
                    </span>
                  )}
                  {isCheckedClean && !isFoundHere && (
                    <span className="shrink-0 text-xs font-bold text-[#006E5A]">سليم ✓</span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      )}

      {diagnosticMsg && !foundBug && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-xl border border-[#B91C3C]/35 bg-[#FBEAEC] p-3.5 text-sm font-medium text-[#163A3A]"
        >
          <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C3C]" aria-hidden="true" />
          <p className="leading-relaxed">
            <InlineFormulaText text={diagnosticMsg} />
          </p>
        </div>
      )}

      {foundBug && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-[#006E5A]/40 bg-[#E5F1EE] p-4 sm:p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-[#006E5A]">
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="text-base font-bold text-[#163A3A]">
              عين مبرمج! اكتشفت الخطأ بنجاح.
            </p>
          </div>

          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006E5A]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>التصحيح الصحيح:</span>
            </p>
            {data.mode === 'code' ? (
              <div className="overflow-hidden rounded-xl border border-[#1E4745] bg-[#0F2929]">
                <PythonCodeLines code={data.fixedLine} showLineNumbers={false} />
              </div>
            ) : (
              <div
                dir={contentDir}
                className={`rounded-lg border border-[#006E5A]/30 bg-white px-3.5 py-2.5 text-sm sm:text-base font-bold text-[#163A3A] ${contentAlign}`}
              >
                <InlineFormulaText text={data.fixedLine} />
              </div>
            )}
          </div>

          <p className="text-sm leading-relaxed text-[#163A3A]">
            <InlineFormulaText text={data.fixExplanation} />
          </p>
        </div>
      )}
    </section>
  );
}
