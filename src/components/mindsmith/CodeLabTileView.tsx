'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Eye,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  XCircle,
} from 'lucide-react';
import type { CodeLabTileData } from '@/types/curriculum';
import type { CodeLabEvaluationResult } from '@/lib/python/skulptRunner';
import { FormulaText } from '@/components/math/FormulaText';
import { toArabicDigits } from '@/app/_components/unitUtils';
import type { TileAttemptHandler } from './InteractiveTiles';
import { PythonCodeLines } from './pythonHighlight';
import { PythonTerminal } from './PythonTerminal';
import { useSkulptRunner } from './useSkulptRunner';

const FILL_MARKER_REGEX = /___|#\s*أكمل|#\s*TODO/i;
const COMMENT_MARKER_REGEX = /#\s*(?:أكمل|TODO).*$/i;

const MOBILE_PYTHON_SNIPPETS: Array<{ label: string; insert: string }> = [
  { label: 'print()', insert: 'print()' },
  { label: '""', insert: '""' },
  { label: '=', insert: ' = ' },
  { label: 'input()', insert: 'input()' },
  { label: ':', insert: ':' },
  { label: '()', insert: '()' },
  { label: '[]', insert: '[]' },
  { label: 'if', insert: 'if :' },
  { label: 'for', insert: 'for  in :' },
  { label: 'Tab', insert: '    ' },
];

export interface CodeLabTileViewProps {
  tileId: string;
  data: CodeLabTileData;
  onAttempt?: TileAttemptHandler;
  className?: string;
}

/**
 * Progressive Python sandbox supporting Worked-Example Fading (`fillLine`,
 * `scaffolded`, and `freeRun`), mobile quick chips, 3-level progressive hints,
 * and automated offline Skulpt verification.
 */
export function CodeLabTileView({
  tileId,
  data,
  onAttempt,
  className = '',
}: CodeLabTileViewProps) {
  const [code, setCode] = useState(data.starterCode);
  const [codeRevision, setCodeRevision] = useState(0);
  const [evalState, setEvalState] = useState<{
    revision: number;
    result: CodeLabEvaluationResult;
  } | null>(null);
  const [checkRetryMessage, setCheckRetryMessage] = useState<string | null>(null);
  const [hintsExpanded, setHintsExpanded] = useState(false);
  const [revealedHintCount, setRevealedHintCount] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [hasFailedCheck, setHasFailedCheck] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const codeRevisionRef = useRef(0);
  const attemptCountRef = useRef(0);
  const skulpt = useSkulptRunner();

  const dataSignature = JSON.stringify({
    tileId,
    mode: data.mode,
    prompt: data.prompt,
    starterCode: data.starterCode,
    hiddenPrefix: data.hiddenPrefix ?? null,
    files: data.files ?? null,
    checks: data.checks.map((c) => c.id),
    hints: data.hints ?? [],
    quickChips: data.quickChips ?? [],
  });

  useEffect(() => {
    skulpt.reset();
    const nextRevision = codeRevisionRef.current + 1;
    codeRevisionRef.current = nextRevision;
    setCodeRevision(nextRevision);
    attemptCountRef.current = 0;
    setCode(data.starterCode);
    setEvalState(null);
    setCheckRetryMessage(null);
    setHintsExpanded(false);
    setRevealedHintCount(0);
    setShowSolution(false);
    setAttemptCount(0);
    setHasFailedCheck(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataSignature]);

  const lineCount = Math.max(4, code.replace(/\r\n/g, '\n').split('\n').length);
  const effectiveHints =
    data.hints && data.hints.length > 0 ? data.hints : data.hint ? [data.hint] : [];
  const hasMultiHints = effectiveHints.length > 1;
  const hasMoreHints = revealedHintCount < effectiveHints.length;

  const hintButtonLabel = (() => {
    if (effectiveHints.length === 0) return '';
    if (!hasMultiHints) {
      return hintsExpanded ? 'إخفاء التلميح' : 'تلميح';
    }
    if (revealedHintCount === 0) {
      return `عرض تلميح (${toArabicDigits(1)}/${toArabicDigits(effectiveHints.length)})`;
    }
    if (hasMoreHints) {
      return `عرض التلميح التالي (${toArabicDigits(revealedHintCount)}/${toArabicDigits(effectiveHints.length)})`;
    }
    return hintsExpanded ? 'إخفاء التلميحات' : 'إظهار التلميحات';
  })();

  const handleHintClick = () => {
    if (effectiveHints.length === 0) return;
    if (!hasMultiHints) {
      if (!hintsExpanded && revealedHintCount === 0) {
        setRevealedHintCount(1);
      }
      setHintsExpanded((prev) => !prev);
      return;
    }
    if (revealedHintCount === 0 || hasMoreHints) {
      setRevealedHintCount((prev) => Math.min(effectiveHints.length, prev + 1));
      setHintsExpanded(true);
      return;
    }
    setHintsExpanded((prev) => !prev);
  };

  const applyCodeEdit = (nextCodeOrUpdater: string | ((prev: string) => string)) => {
    const nextRevision = codeRevisionRef.current + 1;
    codeRevisionRef.current = nextRevision;
    setCodeRevision(nextRevision);
    setCode(nextCodeOrUpdater);
    setEvalState(null);
    setCheckRetryMessage(null);
  };

  const insertAtCursorOrEnd = (text: string, focusEditor = false) => {
    const textarea = textareaRef.current;
    if (!textarea) {
      applyCodeEdit(
        (prev) => `${prev}${prev.endsWith('\n') || prev.length === 0 ? '' : '\n'}${text}`,
      );
      return;
    }

    const start = textarea.selectionStart ?? code.length;
    const end = textarea.selectionEnd ?? code.length;
    const updated = `${code.slice(0, start)}${text}${code.slice(end)}`;
    applyCodeEdit(updated);

    if (focusEditor || (typeof document !== 'undefined' && document.activeElement === textarea)) {
      const nextCursor = start + text.length;
      if (focusEditor) textarea.focus();
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => {
          textarea.setSelectionRange(nextCursor, nextCursor);
        });
      }
    }
  };

  const insertQuickChip = (chip: string) => {
    if (code.includes('___')) {
      applyCodeEdit(code.replace('___', chip));
      return;
    }

    const lines = code.replace(/\r\n/g, '\n').split('\n');
    const todoIndex = lines.findIndex((line) => COMMENT_MARKER_REGEX.test(line));
    if (todoIndex >= 0) {
      const targetLine = lines[todoIndex]!;
      const match = COMMENT_MARKER_REGEX.exec(targetLine);
      if (match && match.index !== undefined) {
        const beforeMarker = targetLine.slice(0, match.index);
        if (beforeMarker.trim().length === 0) {
          const indent = targetLine.match(/^\s*/)?.[0] ?? '';
          lines[todoIndex] = `${indent}${chip}`;
        } else {
          lines[todoIndex] = `${beforeMarker}${chip}`;
        }
        applyCodeEdit(lines.join('\n'));
        return;
      }
    }

    insertAtCursorOrEnd(chip, false);
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key === ']') {
      e.preventDefault();
      insertAtCursorOrEnd('    ', true);
    }
  };

  const handleRun = async () => {
    setEvalState(null);
    setCheckRetryMessage(null);
    await skulpt.run(
      code,
      {
        hiddenPrefix: data.hiddenPrefix,
        files: data.files,
      },
      'حدث خطأ غير متوقع أثناء تشغيل الكود. جرّب مرة أخرى.',
      'أعد تشغيل الكود أو اضغط "إعادة الكود الأصلي" ثم جرّب مرة أخرى.',
    );
  };

  const handleCheckSolution = async () => {
    const submittedCode = code;
    const submittedRevision = codeRevisionRef.current;
    setEvalState(null);
    setCheckRetryMessage(null);

    const evaluation = await skulpt.runChecks(submittedCode, data.checks, {
      hiddenPrefix: data.hiddenPrefix,
      files: data.files,
    });
    if (!evaluation) return;

    if (evaluation.unavailable) {
      if (codeRevisionRef.current === submittedRevision) {
        setCheckRetryMessage(
          'تعذّر تشغيل مفسّر Python في المتصفح حاليًا. أعد المحاولة بعد لحظة دون احتساب محاولة.',
        );
      }
      return;
    }

    const nextAttempt = attemptCountRef.current + 1;
    attemptCountRef.current = nextAttempt;
    setAttemptCount(nextAttempt);
    setHasFailedCheck(!evaluation.allPassed);
    if (evaluation.allPassed) {
      setShowSolution(false);
    }

    if (codeRevisionRef.current === submittedRevision) {
      setEvalState({ revision: submittedRevision, result: evaluation });
    }

    const firstFailedWithError = evaluation.results.find((r) => !r.passed && r.error);
    onAttempt?.(
      tileId,
      'codeLab',
      evaluation.allPassed,
      nextAttempt,
      evaluation.allPassed
        ? undefined
        : (firstFailedWithError?.error?.errorType ?? 'code_check_failed'),
    );
  };

  const handleReset = () => {
    skulpt.reset();
    const nextRevision = codeRevisionRef.current + 1;
    codeRevisionRef.current = nextRevision;
    setCodeRevision(nextRevision);
    setCode(data.starterCode);
    setEvalState(null);
    setCheckRetryMessage(null);
  };

  const evalResult =
    evalState && evalState.revision === codeRevision ? evalState.result : null;

  const isGuidedFillMode = data.mode === 'fillLine' || data.mode === 'scaffolded';
  const hasFillMarker = FILL_MARKER_REGEX.test(data.starterCode);
  const fillLineNumbers = data.starterCode
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line, idx) => (FILL_MARKER_REGEX.test(line) ? idx + 1 : null))
    .filter((n): n is number => n !== null);

  const modeBadgeLabel =
    data.mode === 'fillLine'
      ? 'أكمل السطر الناقص في Python'
      : data.mode === 'scaffolded'
        ? 'تحدّي التجميع الموجّه · Python'
        : 'اكتب وشغّل Python مباشرة';

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1EE] px-3 py-1 text-xs font-bold text-[#006E5A]">
          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{modeBadgeLabel}</span>
        </span>

        {effectiveHints.length > 0 && (
          <button
            type="button"
            onClick={handleHintClick}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] px-3.5 text-xs sm:text-sm font-bold text-[#163A3A] hover:border-[#006E5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A]"
          >
            <Lightbulb className="h-4 w-4 text-[#006E5A]" aria-hidden="true" />
            <span>{hintButtonLabel}</span>
          </button>
        )}
      </div>

      {data.title && (
        <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">{data.title}</h3>
      )}

      <div className="text-[15px] sm:text-base leading-relaxed text-[#163A3A]">
        <FormulaText text={data.prompt} />
      </div>

      {isGuidedFillMode && hasFillMarker && (
        <div className="rounded-lg border border-[#006E5A]/30 bg-[#E5F1EE]/75 px-3.5 py-2.5 text-sm font-medium text-[#163A3A] space-y-1">
          <p>
            ابحث عن علامة{' '}
            <code
              dir="ltr"
              className="mx-0.5 inline-block rounded border border-[#F59E0B]/60 bg-[#FEF3C7] px-1.5 py-0.5 font-mono font-bold text-[#92400E]"
            >
              ___
            </code>{' '}
            أو تعليق الإكمال داخل الكود واستبدله بالإجابة الصحيحة.
          </p>
          {fillLineNumbers.length > 0 && (
            <p className="text-xs font-bold text-[#006E5A]">
              موضع الإكمال في الكود:{' '}
              {fillLineNumbers.map((n) => `سطر ${toArabicDigits(n)}`).join(' ، ')}
            </p>
          )}
        </div>
      )}

      {hintsExpanded && revealedHintCount > 0 && (
        <div
          aria-live="polite"
          className="rounded-xl border border-[#006E5A]/35 bg-[#E5F1EE] p-4 space-y-2.5 text-sm sm:text-base text-[#163A3A]"
        >
          <p className="font-bold text-[#006E5A]">
            {hasMultiHints
              ? `التلميحات المتدرجة (${toArabicDigits(revealedHintCount)} من ${toArabicDigits(effectiveHints.length)}):`
              : 'تلميح سريع:'}
          </p>
          {hasMultiHints ? (
            <ol className="space-y-2">
              {effectiveHints.slice(0, revealedHintCount).map((hintText, idx) => (
                <li
                  key={idx}
                  className="rounded-lg border border-[#006E5A]/20 bg-white/85 px-3.5 py-2.5"
                >
                  <span className="mb-1 block text-xs font-bold text-[#006E5A]">
                    المستوى {toArabicDigits(idx + 1)}
                  </span>
                  <FormulaText text={hintText} />
                </li>
              ))}
            </ol>
          ) : (
            <FormulaText text={effectiveHints[0]} />
          )}
        </div>
      )}

      {data.quickChips && data.quickChips.length > 0 && (
        <div className="rounded-xl border border-[#E2ECE9] bg-[#F6FAF9] p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#006E5A]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>اضغط لإدراج كود جاهز بدون كتابة يدوية:</span>
          </div>
          <div
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="رقائق الإدخال السريع للكود"
          >
            {data.quickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => insertQuickChip(chip)}
                className="min-h-[44px] rounded-lg border-2 border-[#006E5A]/35 bg-white px-3.5 py-2 font-mono text-xs sm:text-sm font-bold text-[#163A3A] hover:border-[#006E5A] hover:bg-[#E5F1EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A]"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-[#1E4745] bg-[#0F2929]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E4745] bg-[#163A3A] px-3.5 py-2">
          <span
            className="font-mono text-xs font-semibold text-[#8CE9C8]"
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
          >
            main.py · Python 3 (Offline)
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-white/10 px-3 text-xs font-bold text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4B6]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>إعادة الكود الأصلي</span>
          </button>
        </div>

        <div
          dir="ltr"
          style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
          className="flex items-center gap-1.5 overflow-x-auto border-b border-[#1E4745] bg-[#123333] px-3 py-2"
          aria-label="أزرار رموز بايثون السريعة"
        >
          {MOBILE_PYTHON_SNIPPETS.map((item) => (
            <button
              key={item.label}
              type="button"
              title={item.label === 'Tab' ? 'إدراج مسافة بادئة (Ctrl+])' : undefined}
              onClick={() => insertAtCursorOrEnd(item.insert, true)}
              className="min-h-[40px] min-w-[44px] shrink-0 rounded-md border border-[#2EC4B6]/30 bg-[#0F2929] px-2.5 font-mono text-xs font-bold text-[#8CE9C8] hover:bg-[#1E4745] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4B6]"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          dir="ltr"
          style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
          className="flex items-stretch"
        >
          <div
            aria-hidden="true"
            className="select-none border-r border-[#1E4745] bg-[#0B2020] px-3 py-3 text-right font-mono text-xs leading-6 text-[#6E928E]"
          >
            {Array.from({ length: lineCount }, (_, idx) => (
              <div key={idx}>{idx + 1}</div>
            ))}
          </div>
          <textarea
            ref={textareaRef}
            dir="ltr"
            aria-label="محرر كود Python"
            aria-keyshortcuts="Control+]"
            value={code}
            onChange={(e) => applyCodeEdit(e.target.value)}
            onKeyDown={handleEditorKeyDown}
            rows={Math.min(16, Math.max(5, lineCount + 1))}
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            className="w-full resize-y bg-[#0F2929] p-3 font-mono text-sm leading-6 text-[#F4F9FC] placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2EC4B6]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={skulpt.isRunning ? skulpt.stop : () => void handleRun()}
          disabled={skulpt.isChecking}
          className={`inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg px-4 text-base font-bold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A] disabled:opacity-40 ${
            skulpt.isRunning
              ? 'bg-[#B91C3C] hover:bg-[#9F1239]'
              : 'bg-[#163A3A] hover:bg-[#1f4d4d]'
          }`}
        >
          {skulpt.isRunning ? (
            <>
              <Square className="h-4 w-4" aria-hidden="true" />
              <span>إيقاف التشغيل</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>شغّل الكود</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => void handleCheckSolution()}
          disabled={skulpt.isRunning || skulpt.isChecking}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#006E5A] px-4 text-base font-bold text-white hover:bg-[#007a66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A] disabled:opacity-40"
        >
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <span>{skulpt.isChecking ? 'جاري الفحص...' : 'تحقق من الحل'}</span>
        </button>
      </div>

      {skulpt.hasActivity && (
        <PythonTerminal
          stdout={skulpt.stdout}
          isRunning={skulpt.isRunning || skulpt.isChecking}
          runError={skulpt.runError}
          pendingInput={skulpt.pendingInput}
          onSubmitInput={skulpt.submitInput}
          onCancelInput={skulpt.cancelInput}
        />
      )}

      {checkRetryMessage && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-[#F59E0B]/50 bg-[#FEF3C7] p-4 text-sm font-bold text-[#92400E]"
        >
          {checkRetryMessage}
        </div>
      )}

      {evalResult && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border p-4 space-y-3 ${
            evalResult.allPassed
              ? 'border-[#006E5A]/40 bg-[#E5F1EE]'
              : 'border-[#B91C3C]/40 bg-[#FBEAEC]'
          }`}
        >
          <div className="flex items-center gap-2">
            {evalResult.allPassed ? (
              <CheckCircle2 className="h-5 w-5 text-[#006E5A]" aria-hidden="true" />
            ) : (
              <XCircle className="h-5 w-5 text-[#B91C3C]" aria-hidden="true" />
            )}
            <p className="text-base font-bold text-[#163A3A]">
              {evalResult.allPassed
                ? 'ممتاز يا مبرمج! كل الاختبارات نجحت.'
                : `نجح ${toArabicDigits(evalResult.passedCount)} من ${toArabicDigits(evalResult.totalCount)} اختبار — عدّل الكود وجرّب مرة أخرى!`}
            </p>
          </div>

          <ul className="space-y-2">
            {evalResult.results.map((res, idx) => (
              <li
                key={res.checkId}
                className={`rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#163A3A] ${
                  res.passed ? 'border-[#006E5A]/30' : 'border-[#B91C3C]/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-bold">
                  <span>{res.label || `اختبار ${toArabicDigits(idx + 1)}`}</span>
                  <span className={res.passed ? 'text-[#006E5A]' : 'text-[#B91C3C]'}>
                    {res.passed ? 'نجح ✓' : 'لم يطابق ✗'}
                  </span>
                </div>
                {res.reasonAr && (
                  <p className="mt-1 text-xs sm:text-sm text-[#3B5A58]">{res.reasonAr}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {hasFailedCheck && data.solutionCode && (
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setShowSolution((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] px-4 text-sm font-bold text-[#163A3A] hover:border-[#006E5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A]"
          >
            <Eye className="h-4 w-4 text-[#006E5A]" aria-hidden="true" />
            <span>{showSolution ? 'إخفاء الحل النموذجي' : 'عرض الحل النموذجي للمساعدة'}</span>
          </button>

          {showSolution && (
            <div className="overflow-hidden rounded-xl border border-[#1E4745] bg-[#0F2929]">
              <div className="border-b border-[#1E4745] bg-[#163A3A] px-4 py-2 text-xs font-bold text-[#8CE9C8]">
                الحل النموذجي — اقرأه وافهمه وبعدين جربه بنفسك
              </div>
              <PythonCodeLines code={data.solutionCode} />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
