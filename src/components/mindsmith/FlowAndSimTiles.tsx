'use client';

import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Bot,
  CheckCircle2,
  Gamepad2,
  ListOrdered,
  Newspaper,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Swords,
  Workflow,
  XCircle,
} from 'lucide-react';
import type {
  FlowchartShape,
  GansArenaRound,
  InteractiveGansArenaData,
  InteractiveLinearModelData,
  InteractiveSimTileData,
  InteractiveTrapDetectorData,
  OrderFlowBuilderTileData,
  OrderFlowItem,
  TrapDetectorScene,
} from '@/types/curriculum';
import {
  isValidGansArenaData,
  isValidOrderFlowData,
  isValidTrapDetectorData,
} from '@/content/validation';
import { InlineFormulaText } from '@/components/math/FormulaText';
import { getTextAlignClass, resolveTileDir } from '@/lib/bidi';
import { toArabicDigits } from '@/app/_components/unitUtils';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';
import type { TileAttemptHandler } from './InteractiveTiles';
import {
  DispersionLabView,
  LineSlopeExplorerView,
  QuadraticExplorerView,
  TrigRightTriangleView,
} from './MathSimTiles';

const SHAPE_LABELS: Record<FlowchartShape, string> = {
  oval: 'بداية / نهاية (شكل بيضاوي)',
  parallelogram: 'إدخال / إخراج (متوازي أضلاع)',
  rectangle: 'عملية حسابية أو معالجة (مستطيل)',
  diamond: 'قرار / شرط (معيّن)',
};

function isOrderMatching(
  items: readonly OrderFlowItem[],
  correctOrder: readonly string[],
): boolean {
  if (items.length === 0 || items.length !== correctOrder.length) return false;
  return items.every((item, idx) => item.id === correctOrder[idx]);
}

function shuffleAvoidingAnswer(
  seed: string,
  items: OrderFlowItem[],
  correctOrder: string[],
): OrderFlowItem[] {
  if (items.length <= 1) return [...items];
  const shuffled = shuffleOptionsDeterministically(seed, items);
  if (!isOrderMatching(shuffled, correctOrder)) return shuffled;
  return [shuffled[1], shuffled[0], ...shuffled.slice(2)];
}

function FlowchartNodeVisual({
  shape,
  label,
  status,
}: {
  shape: FlowchartShape;
  label: string;
  status: 'neutral' | 'selected' | 'correct' | 'wrong';
}) {
  const palette =
    status === 'correct'
      ? 'border-[#006E5A] bg-[#E5F1EE] text-[#163A3A]'
      : status === 'wrong'
        ? 'border-[#B91C3C] bg-[#FBEAEC] text-[#163A3A]'
        : status === 'selected'
          ? 'border-[#006E5A] bg-[#E5F1EE] text-[#163A3A] ring-2 ring-[#006E5A]/30'
          : 'border-[#E2ECE9] bg-white text-[#163A3A] hover:border-[#006E5A]';

  if (shape === 'oval') {
    return (
      <div
        className={`mx-auto flex min-h-[48px] max-w-xs items-center justify-center rounded-full border-2 px-5 py-2 text-center text-sm sm:text-base font-bold transition-colors ${palette}`}
      >
        <InlineFormulaText text={label} />
      </div>
    );
  }

  if (shape === 'parallelogram') {
    return (
      <div
        className={`mx-auto flex min-h-[48px] max-w-sm items-center justify-center rounded-lg border-2 px-5 py-2 text-center text-sm sm:text-base font-bold transition-colors ${palette}`}
        style={{ transform: 'skewX(-12deg)' }}
      >
        <span style={{ transform: 'skewX(12deg)' }}>
          <InlineFormulaText text={label} />
        </span>
      </div>
    );
  }

  if (shape === 'diamond') {
    return (
      <div
        className={`mx-auto flex min-h-[48px] max-w-sm items-center justify-center rounded-xl border-2 px-5 py-2 text-center text-sm sm:text-base font-bold transition-colors ${palette}`}
        style={{
          clipPath: 'polygon(12% 0%, 88% 0%, 100% 50%, 88% 100%, 12% 100%, 0% 50%)',
        }}
      >
        <span className="px-2">
          <InlineFormulaText text={label} />
        </span>
      </div>
    );
  }

  return (
    <div
      className={`mx-auto flex min-h-[48px] max-w-md items-center justify-center rounded-lg border-2 px-4 py-2 text-center text-sm sm:text-base font-bold transition-colors ${palette}`}
    >
      <InlineFormulaText text={label} />
    </div>
  );
}

export interface OrderFlowBuilderTileViewProps {
  tileId: string;
  data: OrderFlowBuilderTileData;
  onAttempt?: TileAttemptHandler;
  className?: string;
}

/**
 * Sequential steps or flowchart node ordering tile supporting click-to-swap
 * and keyboard/screen-reader friendly Up/Down reorder buttons.
 */
export function OrderFlowBuilderTileView({
  tileId,
  data,
  onAttempt,
  className = '',
}: OrderFlowBuilderTileViewProps) {
  const dataSignature = JSON.stringify({
    tileId,
    mode: data.mode,
    prompt: data.prompt,
    items: data.items.map((i) => i.id),
    correctOrder: data.correctOrder,
  });

  const [orderedItems, setOrderedItems] = useState<OrderFlowItem[]>(() =>
    shuffleAvoidingAnswer(dataSignature, data.items, data.correctOrder),
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [shuffleCount, setShuffleCount] = useState(0);
  const [moveAnnouncement, setMoveAnnouncement] = useState('');

  useEffect(() => {
    setOrderedItems(shuffleAvoidingAnswer(dataSignature, data.items, data.correctOrder));
    setSelectedIndex(null);
    setChecked(false);
    setAttemptCount(0);
    setShuffleCount(0);
    setMoveAnnouncement('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataSignature]);

  const swapPositions = (indexA: number, indexB: number) => {
    if (
      indexA < 0 ||
      indexB < 0 ||
      indexA >= orderedItems.length ||
      indexB >= orderedItems.length ||
      indexA === indexB
    ) {
      return;
    }
    const movedLabel = orderedItems[indexA]?.label ?? `العنصر ${indexA + 1}`;
    setOrderedItems((prev) => {
      const next = [...prev];
      [next[indexA], next[indexB]] = [next[indexB], next[indexA]];
      return next;
    });
    setSelectedIndex(null);
    setChecked(false);
    setMoveAnnouncement(
      `تم نقل «${movedLabel}» إلى الموضع ${toArabicDigits(indexB + 1)} من ${toArabicDigits(orderedItems.length)}.`,
    );
  };

  const handleRowTap = (idx: number) => {
    if (selectedIndex === null) {
      setSelectedIndex(idx);
      return;
    }
    if (selectedIndex === idx) {
      setSelectedIndex(null);
      return;
    }
    swapPositions(selectedIndex, idx);
  };

  const handleCheck = () => {
    if (!isValidOrderFlowData(data)) return;
    const nextAttempt = attemptCount + 1;
    const isCorrect = isOrderMatching(orderedItems, data.correctOrder);
    setAttemptCount(nextAttempt);
    setChecked(true);
    onAttempt?.(
      tileId,
      'orderFlowBuilder',
      isCorrect,
      nextAttempt,
      isCorrect ? undefined : 'order_mismatch',
    );
  };

  const handleReset = () => {
    const nextCount = shuffleCount + 1;
    setShuffleCount(nextCount);
    setOrderedItems(
      shuffleAvoidingAnswer(`${dataSignature}:${nextCount}`, data.items, data.correctOrder),
    );
    setSelectedIndex(null);
    setChecked(false);
    setMoveAnnouncement('تمت إعادة خلط العناصر.');
  };

  if (!isValidOrderFlowData(data)) {
    return null;
  }

  const isAllCorrect = checked && isOrderMatching(orderedItems, data.correctOrder);
  const contentDir = resolveTileDir(
    data.dir,
    [data.prompt, ...data.items.map((item) => item.label)].join(' '),
  );
  const contentAlign = getTextAlignClass(contentDir);

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-5 ${className}`}
    >
      <div className="space-y-1.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1EE] px-3 py-1 text-xs font-bold text-[#006E5A]">
          {data.mode === 'flowchart' ? (
            <>
              <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
              <span>بناء خريطة التدفق Flowchart</span>
            </>
          ) : (
            <>
              <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
              <span>رتّب الخطوات</span>
            </>
          )}
        </span>

        <h3
          dir={contentDir}
          className={`text-lg sm:text-xl font-bold text-[#163A3A] leading-relaxed ${contentAlign}`}
        >
          <InlineFormulaText text={data.prompt} />
        </h3>

        <p className="text-sm text-[#3B5A58]">
          {selectedIndex !== null
            ? 'اضغط على خطوة ثانية لتبديل مكانها مع الخطوة المحددة، أو استخدم أسهم ↑ ↓.'
            : 'رتّب العناصر بأسهم ↑ ↓ أو اضغط على خطوتين لتبديل مكانهما.'}
        </p>
      </div>

      <ol className="space-y-2">
        {orderedItems.map((item, idx) => {
          const isSelected = selectedIndex === idx;
          const isPositionCorrect = checked && item.id === data.correctOrder[idx];
          const isPositionWrong = checked && item.id !== data.correctOrder[idx];
          const status: 'neutral' | 'selected' | 'correct' | 'wrong' = isPositionCorrect
            ? 'correct'
            : isPositionWrong
              ? 'wrong'
              : isSelected
                ? 'selected'
                : 'neutral';

          const shape = item.shape ?? 'rectangle';

          return (
            <li key={item.id} className="space-y-1.5">
              <div
                className={`flex items-center gap-2 rounded-xl border p-2.5 transition-colors ${
                  status === 'correct'
                    ? 'border-[#006E5A] bg-[#E5F1EE]/50'
                    : status === 'wrong'
                      ? 'border-[#B91C3C] bg-[#FBEAEC]/50'
                      : status === 'selected'
                        ? 'border-[#006E5A] bg-[#E5F1EE]/60'
                        : 'border-[#E2ECE9] bg-[#F6FAF9]'
                }`}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border border-[#E2ECE9] text-sm font-bold text-[#163A3A]">
                  {toArabicDigits(idx + 1)}
                </span>

                <button
                  type="button"
                  dir={contentDir}
                  onClick={() => handleRowTap(idx)}
                  aria-pressed={isSelected}
                  className={`flex-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A] ${contentAlign}`}
                >
                  {data.mode === 'flowchart' ? (
                    <div className="space-y-1">
                      <FlowchartNodeVisual
                        shape={shape}
                        label={item.label}
                        status={status}
                      />
                      <span dir="rtl" className="block text-center text-[11px] font-medium text-[#3B5A58]">
                        {SHAPE_LABELS[shape]}
                      </span>
                    </div>
                  ) : (
                    <div className="min-h-[48px] flex items-center px-2 py-1 text-[16px] font-medium text-[#163A3A]">
                      <InlineFormulaText text={item.label} />
                    </div>
                  )}
                </button>

                <div className="flex shrink-0 flex-col gap-1">
                  <button
                    type="button"
                    aria-label={`تحريك «${item.label}» لأعلى من الموضع ${idx + 1} إلى ${idx}`}
                    disabled={idx === 0}
                    onClick={() => swapPositions(idx, idx - 1)}
                    className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2ECE9] bg-white text-[#163A3A] hover:border-[#006E5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A] disabled:opacity-35"
                  >
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`تحريك «${item.label}» لأسفل من الموضع ${idx + 1} إلى ${idx + 2}`}
                    disabled={idx === orderedItems.length - 1}
                    onClick={() => swapPositions(idx, idx + 1)}
                    className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2ECE9] bg-white text-[#163A3A] hover:border-[#006E5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A] disabled:opacity-35"
                  >
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {data.mode === 'flowchart' && idx < orderedItems.length - 1 && (
                <div className="flex justify-center" aria-hidden="true">
                  <ArrowDown className="h-4 w-4 text-[#006E5A]" />
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <p className="sr-only" role="status" aria-live="polite">
        {moveAnnouncement}
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCheck}
          className="min-h-[48px] flex-1 rounded-lg bg-[#006E5A] px-5 text-base font-bold text-white hover:bg-[#007a66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A]"
        >
          تحقق من الترتيب
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] px-4 text-sm font-bold text-[#163A3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>خلط تاني</span>
        </button>
      </div>

      {checked && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border p-4 ${
            isAllCorrect
              ? 'border-[#006E5A]/40 bg-[#E5F1EE]'
              : 'border-[#B91C3C]/40 bg-[#FBEAEC]'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {isAllCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#006E5A]" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C3C]" aria-hidden="true" />
            )}
            <div className="space-y-1">
              <p className="text-sm sm:text-base font-bold text-[#163A3A]">
                {isAllCorrect ? data.feedback.correct : data.feedback.incorrect}
              </p>
              {!isAllCorrect && (
                <p className="text-xs sm:text-sm text-[#3B5A58]">
                  الخطوات الخضراء في مكانها الصح، والمرجانية محتاجة تعديل. جرّب التعديل واضغط «تحقق» مرة أخرى!
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Interactive Simulations: Linear Model, Trap Detector, GANs Arena
// ---------------------------------------------------------------------------

interface SimComponentBaseProps {
  tileId: string;
  onAttempt?: TileAttemptHandler;
  className?: string;
}

function getStepPrecision(step: number): number {
  if (!Number.isFinite(step) || step <= 0) return 0;
  const str = step.toString().toLowerCase();
  if (str.includes('e-')) {
    const [mantissa, expPart] = str.split('e-');
    const exp = Number.parseInt(expPart ?? '0', 10);
    const fracLen = mantissa?.split('.')[1]?.length ?? 0;
    return Math.min(10, Math.max(0, exp + fracLen));
  }
  const dotIdx = str.indexOf('.');
  return dotIdx >= 0 ? Math.min(10, str.length - dotIdx - 1) : 0;
}

function normalizeToStepPrecision(value: number, step: number): number {
  if (!Number.isFinite(value)) return value;
  return Number(value.toFixed(getStepPrecision(step)));
}

function SliderControl({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (val: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#E2ECE9] bg-[#F6FAF9] p-3 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-bold text-[#163A3A]">
          {label}
        </label>
        <span className="rounded-md bg-white border border-[#E2ECE9] px-2.5 py-0.5 font-mono text-sm font-bold text-[#006E5A] tabular-nums">
          {value}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`تقليل ${label}`}
          disabled={value <= min}
          onClick={() => onChange(normalizeToStepPrecision(Math.max(min, value - step), step))}
          className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#E2ECE9] bg-white text-lg font-bold text-[#163A3A] hover:border-[#006E5A] disabled:opacity-40"
        >
          -
        </button>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(normalizeToStepPrecision(Number(e.target.value), step))}
          className="h-3 flex-1 cursor-pointer accent-[#006E5A]"
        />
        <button
          type="button"
          aria-label={`زيادة ${label}`}
          disabled={value >= max}
          onClick={() => onChange(normalizeToStepPrecision(Math.min(max, value + step), step))}
          className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#E2ECE9] bg-white text-lg font-bold text-[#163A3A] hover:border-[#006E5A] disabled:opacity-40"
        >
          +
        </button>
      </div>
    </div>
  );
}

function LinearModelSim({
  tileId,
  data,
  onAttempt,
  className = '',
}: { data: InteractiveLinearModelData } & SimComponentBaseProps) {
  const minX = data.minX ?? 0;
  const maxX = data.maxX ?? 12;
  const stepX = data.stepX ?? 1;
  const minW = data.minW ?? 0;
  const maxW = data.maxW ?? 20;
  const stepW = data.stepW ?? 1;
  const minB = data.minB ?? 0;
  const maxB = data.maxB ?? 100;
  const stepB = data.stepB ?? 5;
  const maxY = data.maxY ?? 100;

  const [x, setX] = useState(data.initialX ?? 4);
  const [w, setW] = useState(data.initialW ?? 10);
  const [b, setB] = useState(data.initialB ?? 20);
  const [attemptCount, setAttemptCount] = useState(0);
  const [explored, setExplored] = useState(false);
  const [checkedStatus, setCheckedStatus] = useState<{
    passed: boolean;
    message: string;
  } | null>(null);

  const lockX = data.targetChallenge?.lockX;
  const effectiveX = lockX !== undefined ? lockX : x;
  const predictedY = Number((w * effectiveX + b).toFixed(2));
  const clampedGaugeValue = Math.max(0, Math.min(maxY, predictedY));
  const fillPct = maxY > 0 ? (clampedGaugeValue / maxY) * 100 : 0;
  const targetY = data.targetChallenge?.targetY;
  const targetPct =
    targetY !== undefined && maxY > 0
      ? Math.max(0, Math.min(100, (targetY / maxY) * 100))
      : null;

  const handleParamChange = (setter: (val: number) => void, val: number) => {
    setter(val);
    setCheckedStatus(null);
    if (!data.targetChallenge && !explored) {
      setExplored(true);
      onAttempt?.(tileId, 'interactiveSim', true, 1);
    }
  };

  const handleCheckTarget = () => {
    if (!data.targetChallenge) return;
    const tolerance = data.targetChallenge.tolerance ?? 0;
    const expectedW = data.targetChallenge.expectedW;
    const expectedB = data.targetChallenge.expectedB;
    const normalizedW = normalizeToStepPrecision(w, stepW);
    const normalizedB = normalizeToStepPrecision(b, stepB);
    const yMatches = Math.abs(predictedY - data.targetChallenge.targetY) <= tolerance;
    const wMatches =
      expectedW === undefined || normalizedW === normalizeToStepPrecision(expectedW, stepW);
    const bMatches =
      expectedB === undefined || normalizedB === normalizeToStepPrecision(expectedB, stepB);
    const passed = yMatches && wMatches && bMatches;
    const nextAttempt = attemptCount + 1;
    setAttemptCount(nextAttempt);

    const diffMsg = !yMatches
      ? predictedY < data.targetChallenge.targetY
        ? `الناتج الحالي (${predictedY}) أقل من الهدف (${data.targetChallenge.targetY}) — زوّد الوزن w أو الانحياز b!`
        : `الناتج الحالي (${predictedY}) أعلى من الهدف (${data.targetChallenge.targetY}) — قلّل القيم قليلًا!`
      : 'الناتج y وصل للهدف، لكن قيمتي الوزن w والانحياز b لا تطابقان معطيات التحدي المطلوبة — راجع القيم وجرّب مرة أخرى!';

    setCheckedStatus({
      passed,
      message: passed ? data.targetChallenge.successFeedback : diffMsg,
    });

    onAttempt?.(
      tileId,
      'interactiveSim',
      passed,
      nextAttempt,
      passed ? undefined : 'linear_target_mismatch',
    );
  };

  const yStart = w * minX + b;
  const yEnd = w * maxX + b;
  const chartMinY = Math.min(0, yStart, yEnd, predictedY, targetY ?? 0);
  const chartMaxY = Math.max(maxY > 0 ? maxY : 0, yStart, yEnd, predictedY, targetY ?? 0);
  const chartSpanY = chartMaxY - chartMinY || 1;
  const toSvgY = (val: number) => 72 - ((val - chartMinY) / chartSpanY) * 60;
  const currentSvgX = maxX > minX ? 16 + ((effectiveX - minX) / (maxX - minX)) * 208 : 120;
  const currentSvgY = toSvgY(predictedY);

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1EE] px-3 py-1 text-xs font-bold text-[#006E5A]">
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>مختبر الانحدار الخطي · y = wx + b</span>
        </span>
        {explored && !data.targetChallenge && (
          <span className="text-xs font-bold text-[#006E5A]">تمت التجربة ✓</span>
        )}
      </div>

      {data.title && (
        <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">{data.title}</h3>
      )}

      <p className="text-base font-bold leading-relaxed text-[#163A3A]">
        <InlineFormulaText text={data.prompt} />
      </p>

      <div className="rounded-xl border border-[#006E5A]/25 bg-[#F6FAF9] p-4 space-y-3">
        <div
          dir="ltr"
          style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
          className="rounded-lg bg-[#0F2929] px-4 py-2.5 text-center font-mono text-sm sm:text-base font-bold text-[#8CE9C8]"
        >
          y = {w} × {effectiveX} + ({b}) ={' '}
          <span className="text-[#FCD34D]">{predictedY}</span>
        </div>

        <div className="flex items-center justify-between text-sm font-bold text-[#163A3A]">
          <span>{data.yLabel || 'القيمة المتوقعة (y)'}</span>
          <span className="tabular-nums text-[#006E5A]">
            {predictedY} {data.unitSuffix || 'وحدة'}
          </span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={clampedGaugeValue}
          aria-valuemin={0}
          aria-valuemax={maxY}
          aria-valuetext={`${predictedY} ${data.unitSuffix || 'وحدة'}`}
          aria-label={
            targetY !== undefined
              ? `${data.yLabel || 'القيمة المتوقعة (y)'} (الهدف ${targetY})`
              : data.yLabel || 'القيمة المتوقعة (y)'
          }
          className="relative h-5 w-full overflow-hidden rounded-full bg-[#E2ECE9]"
        >
          <div
            className="h-full rounded-full bg-[#006E5A] transition-all duration-150"
            style={{ width: `${fillPct}%` }}
          />
          {targetPct !== null && (
            <div
              aria-hidden="true"
              className="absolute inset-y-0 w-1 bg-[#B91C3C]"
              style={{ right: `calc(${targetPct}% - ${(targetPct / 100) * 4}px)` }}
            />
          )}
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-white p-2">
          <svg
            viewBox="0 0 240 84"
            className="h-20 w-full"
            role="img"
            aria-label={`رسم بياني خطي للنموذج y = ${w}x + ${b}`}
          >
            <line x1="16" y1={toSvgY(0)} x2="224" y2={toSvgY(0)} stroke="#E2ECE9" strokeWidth="1.5" />
            <line x1="16" y1="12" x2="16" y2="72" stroke="#E2ECE9" strokeWidth="1.5" />
            <line
              x1="16"
              y1={toSvgY(yStart)}
              x2="224"
              y2={toSvgY(yEnd)}
              stroke="#006E5A"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {targetY !== undefined && (
              <line
                x1="16"
                y1={toSvgY(targetY)}
                x2="224"
                y2={toSvgY(targetY)}
                stroke="#B91C3C"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            )}
            <circle cx={currentSvgX} cy={currentSvgY} r="5" fill="#B91C3C" />
          </svg>
        </div>
      </div>

      <div className="space-y-3">
        {lockX === undefined ? (
          <SliderControl
            id={`${tileId}-sim-x`}
            label={data.xLabel || 'قيمة المدخل (x)'}
            value={effectiveX}
            min={minX}
            max={maxX}
            step={stepX}
            onChange={(val) => handleParamChange(setX, val)}
          />
        ) : (
          <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] px-3.5 py-2.5 text-sm font-bold text-[#163A3A]">
            {data.xLabel || 'قيمة الإدخال المثبتة (x)'}:{' '}
            <span dir="ltr" className="font-mono text-[#006E5A]">
              {lockX}
            </span>
          </div>
        )}

        <SliderControl
          id={`${tileId}-sim-w`}
          label={data.wLabel || 'الوزن / المعامل (w)'}
          value={w}
          min={minW}
          max={maxW}
          step={stepW}
          onChange={(val) => handleParamChange(setW, val)}
        />

        <SliderControl
          id={`${tileId}-sim-b`}
          label={data.bLabel || 'الانحياز / نقطة البداية (b)'}
          value={b}
          min={minB}
          max={maxB}
          step={stepB}
          onChange={(val) => handleParamChange(setB, val)}
        />
      </div>

      {data.targetChallenge && (
        <div className="space-y-3 rounded-xl border border-[#006E5A]/30 bg-[#E5F1EE]/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm sm:text-base font-bold text-[#163A3A]">
              <InlineFormulaText text={data.targetChallenge.prompt} />
            </p>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#B91C3C] border border-[#B91C3C]/30 tabular-nums">
              الهدف: {data.targetChallenge.targetY}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCheckTarget}
            className="min-h-[48px] w-full rounded-lg bg-[#006E5A] px-4 text-base font-bold text-white hover:bg-[#007a66]"
          >
            تحقق من النموذج
          </button>

          {checkedStatus && (
            <div
              role="status"
              aria-live="polite"
              className={`flex items-start gap-2 rounded-lg border p-3 text-sm font-bold ${
                checkedStatus.passed
                  ? 'border-[#006E5A]/40 bg-white text-[#006E5A]'
                  : 'border-[#B91C3C]/40 bg-[#FBEAEC] text-[#B91C3C]'
              }`}
            >
              {checkedStatus.passed ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              )}
              <span>{checkedStatus.message}</span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

const SCENE_META: Record<
  TrapDetectorScene,
  { badge: string; Icon: React.ComponentType<{ className?: string }>; frameClass: string }
> = {
  gamePopup: {
    badge: 'رسالة داخل لعبة',
    Icon: Gamepad2,
    frameClass: 'border-[#163A3A]/30 bg-[#F6FAF9]',
  },
  aiChat: {
    badge: 'محادثة مع ذكاء اصطناعي',
    Icon: Bot,
    frameClass: 'border-[#006E5A]/30 bg-[#F6FAF9]',
  },
  newsPost: {
    badge: 'منشور على السوشيال ميديا',
    Icon: Newspaper,
    frameClass: 'border-[#E2ECE9] bg-[#F6FAF9]',
  },
  privacyAlert: {
    badge: 'إشعار صلاحيات وتطبيق',
    Icon: ShieldAlert,
    frameClass: 'border-[#B91C3C]/25 bg-[#F6FAF9]',
  },
};

function TrapDetectorSim({
  tileId,
  data,
  onAttempt,
  className = '',
}: { data: InteractiveTrapDetectorData } & SimComponentBaseProps) {
  const [inspectedIds, setInspectedIds] = useState<string[]>([]);
  const [lastClue, setLastClue] = useState<{
    isTrap: boolean;
    clueAr: string;
    tag?: string;
  } | null>(null);
  const [attemptCount, setAttemptCount] = useState(0);

  const traps = data.items.filter((i) => i.isTrap);
  const sig = JSON.stringify({
    tileId,
    cardTitle: data.cardTitle,
    items: data.items.map((i) => i.id),
  });

  useEffect(() => {
    setInspectedIds([]);
    setLastClue(null);
    setAttemptCount(0);
  }, [sig]);

  const foundTrapsCount = traps.filter((t) => inspectedIds.includes(t.id)).length;
  const allTrapsFound = traps.length > 0 && foundTrapsCount >= traps.length;
  const sceneInfo = SCENE_META[data.scene ?? 'privacyAlert'];
  const SceneIcon = sceneInfo.Icon;

  const handleTapItem = (itemId: string) => {
    if (!isValidTrapDetectorData(data)) return;
    const item = data.items.find((i) => i.id === itemId);
    if (!item) return;

    setLastClue({
      isTrap: item.isTrap,
      clueAr: item.clueAr,
      tag: item.trapTag,
    });

    if (inspectedIds.includes(itemId)) return;

    const nextInspected = [...inspectedIds, itemId];
    const nextAttempt = attemptCount + 1;
    setInspectedIds(nextInspected);
    setAttemptCount(nextAttempt);

    const nextFoundTraps = traps.filter((t) => nextInspected.includes(t.id)).length;
    const allSolvedNow = traps.length > 0 && nextFoundTraps >= traps.length;

    if (!item.isTrap) {
      onAttempt?.(
        tileId,
        'interactiveSim',
        false,
        nextAttempt,
        'false_positive_safe_item',
      );
    } else if (allSolvedNow) {
      onAttempt?.(tileId, 'interactiveSim', true, nextAttempt);
    }
  };

  if (!isValidTrapDetectorData(data)) {
    return null;
  }

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBEAEC] px-3 py-1 text-xs font-bold text-[#B91C3C]">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>صائد الفخاخ · Trap Detector</span>
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold tabular-nums ${
            allTrapsFound
              ? 'bg-[#E5F1EE] text-[#006E5A]'
              : 'border border-[#E2ECE9] bg-[#F6FAF9] text-[#163A3A]'
          }`}
        >
          تم اكتشاف {toArabicDigits(foundTrapsCount)} من {toArabicDigits(traps.length)} فخاخ
        </span>
      </div>

      {data.title && (
        <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">{data.title}</h3>
      )}

      <p className="text-base font-bold leading-relaxed text-[#163A3A]">
        <InlineFormulaText text={data.prompt} />
      </p>

      <div className={`rounded-2xl border-2 p-4 space-y-3 ${sceneInfo.frameClass}`}>
        <div className="flex items-center justify-between gap-2 border-b border-[#E2ECE9] pb-2.5">
          <div className="flex items-center gap-2 text-[#163A3A]">
            <SceneIcon className="h-5 w-5 shrink-0 text-[#006E5A]" aria-hidden="true" />
            <div className="min-w-0">
              <span className="block text-sm sm:text-base font-bold">{data.cardTitle}</span>
              {data.cardSubtitle && (
                <span className="block text-xs text-[#3B5A58]">
                  <InlineFormulaText text={data.cardSubtitle} />
                </span>
              )}
            </div>
          </div>
          <span className="rounded-md bg-white border border-[#E2ECE9] px-2.5 py-0.5 text-[11px] font-bold text-[#3B5A58]">
            {sceneInfo.badge}
          </span>
        </div>

        {data.cardBody && (
          <p className="rounded-xl bg-white p-3 text-sm leading-relaxed text-[#163A3A] border border-[#E2ECE9]">
            <InlineFormulaText text={data.cardBody} />
          </p>
        )}

        <div className="space-y-2" role="group" aria-label="عناصر البطاقة القابلة للفحص">
          {data.items.map((item) => {
            const wasInspected = inspectedIds.includes(item.id);
            let classes = 'border-[#E2ECE9] bg-white text-[#163A3A] hover:border-[#006E5A]';
            if (wasInspected) {
              classes = item.isTrap
                ? 'border-[#B91C3C] bg-[#FBEAEC] text-[#163A3A]'
                : 'border-[#006E5A]/40 bg-[#E5F1EE]/60 text-[#163A3A]';
            }

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={wasInspected}
                onClick={() => handleTapItem(item.id)}
                className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-2.5 text-right transition-colors ${classes}`}
              >
                <div className="flex-1 space-y-0.5">
                  <span className="block text-[15px] font-bold">
                    <InlineFormulaText text={item.label} />
                  </span>
                  {item.detail && (
                    <span className="block text-xs text-[#3B5A58]">
                      <InlineFormulaText text={item.detail} />
                    </span>
                  )}
                </div>

                {wasInspected && (
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      item.isTrap
                        ? 'bg-[#B91C3C] text-white'
                        : 'bg-[#006E5A] text-white'
                    }`}
                  >
                    {item.isTrap ? item.trapTag || 'فخ مكشوف ✓' : 'آمن ✓'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {lastClue && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
            lastClue.isTrap
              ? 'border-[#006E5A]/40 bg-[#E5F1EE] text-[#163A3A]'
              : 'border-[#E2ECE9] bg-[#F6FAF9] text-[#163A3A]'
          }`}
        >
          {lastClue.isTrap ? (
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#006E5A]" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3B5A58]" aria-hidden="true" />
          )}
          <div className="space-y-0.5">
            {lastClue.tag && (
              <p className="text-xs font-bold text-[#B91C3C]">{lastClue.tag}</p>
            )}
            <p className="font-medium leading-relaxed">
              <InlineFormulaText text={lastClue.clueAr} />
            </p>
          </div>
        </div>
      )}

      {allTrapsFound && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 rounded-xl border border-[#006E5A] bg-[#E5F1EE] p-4 text-sm sm:text-base font-bold text-[#163A3A]"
        >
          <Sparkles className="h-5 w-5 shrink-0 text-[#006E5A]" aria-hidden="true" />
          <span>
            <InlineFormulaText
              text={
                data.completionNote ||
                'عمل رائع! كشفت كل الفخاخ المخادعة وحميت بياناتك بوعي.'
              }
            />
          </span>
        </div>
      )}
    </section>
  );
}

function GansArenaSim({
  tileId,
  data,
  onAttempt,
  className = '',
}: { data: InteractiveGansArenaData } & SimComponentBaseProps) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedFooled, setPickedFooled] = useState<boolean | null>(null);
  const [attemptCount, setAttemptCount] = useState(0);
  const [roundResults, setRoundResults] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);

  const rounds = data.rounds;
  const sig = JSON.stringify({
    tileId,
    prompt: data.prompt,
    rounds: rounds.map((r) => r.id),
  });

  useEffect(() => {
    setRoundIdx(0);
    setPickedFooled(null);
    setAttemptCount(0);
    setRoundResults([]);
    setFinished(false);
  }, [sig]);

  if ((rounds as readonly GansArenaRound[]).length === 0 || !isValidGansArenaData(data)) {
    return null;
  }

  const currentRound = rounds[Math.min(roundIdx, rounds.length - 1)];
  const isChoiceCorrect =
    pickedFooled !== null && pickedFooled === currentRound.fooledDiscriminator;
  const correctRoundsCount = roundResults.filter(Boolean).length;
  const allRoundsCorrect =
    finished &&
    roundResults.length === rounds.length &&
    roundResults.every(Boolean);

  const handleVote = (fooled: boolean) => {
    if (pickedFooled !== null || finished) return;
    const isCorrect = fooled === currentRound.fooledDiscriminator;
    const nextAttempt = attemptCount + 1;
    const nextResults = [...roundResults, isCorrect];

    setPickedFooled(fooled);
    setAttemptCount(nextAttempt);
    setRoundResults(nextResults);

    const isLast = roundIdx === rounds.length - 1;
    if (isLast) {
      setFinished(true);
    }

    if (!isCorrect) {
      onAttempt?.(
        tileId,
        'interactiveSim',
        false,
        nextAttempt,
        'gan_classification_miss',
      );
    } else if (isLast && nextResults.every(Boolean)) {
      onAttempt?.(tileId, 'interactiveSim', true, nextAttempt);
    }
  };

  const handleNextRound = () => {
    if (roundIdx < rounds.length - 1) {
      setRoundIdx((i) => i + 1);
      setPickedFooled(null);
    }
  };

  const handleReset = () => {
    setRoundIdx(0);
    setPickedFooled(null);
    setRoundResults([]);
    setFinished(false);
  };

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1EE] px-3 py-1 text-xs font-bold text-[#006E5A]">
          <Swords className="h-3.5 w-3.5" aria-hidden="true" />
          <span>حلبة GANs · المولّد ضد المحقّق</span>
        </span>
        <span className="rounded-full border border-[#E2ECE9] bg-[#F6FAF9] px-3 py-1 text-xs font-bold text-[#163A3A] tabular-nums">
          الجولة {toArabicDigits(roundIdx + 1)} من {toArabicDigits(rounds.length)}
        </span>
      </div>

      {data.title && (
        <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">{data.title}</h3>
      )}

      <p className="text-base font-bold leading-relaxed text-[#163A3A]">
        <InlineFormulaText text={data.prompt} />
      </p>

      <div className="rounded-xl border border-[#E2ECE9] bg-[#F6FAF9] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#3B5A58]">
          <span>{data.generatorLabel || 'مخرج المولّد (Generator Output)'}</span>
          <span className="rounded bg-white border border-[#E2ECE9] px-2 py-0.5 text-[#006E5A] tabular-nums">
            درجة الواقعية: {toArabicDigits(currentRound.realismScore)}٪
          </span>
        </div>

        <div className="rounded-xl border border-[#006E5A]/25 bg-white p-4 space-y-2">
          <p className="text-base font-bold text-[#163A3A]">
            <InlineFormulaText text={currentRound.generatorOutput} />
          </p>
          {currentRound.visualHint && (
            <p className="text-xs sm:text-sm text-[#3B5A58] leading-relaxed">
              {currentRound.visualHint}
            </p>
          )}
          {currentRound.flawCue && (
            <p className="text-xs sm:text-sm text-[#3B5A58] leading-relaxed">
              <strong>مؤشر الفحص:</strong> <InlineFormulaText text={currentRound.flawCue} />
            </p>
          )}
        </div>

        <p className="text-sm font-bold text-[#163A3A]">
          توقّع حكم {data.discriminatorLabel || 'المحقّق (Discriminator)'}: هل هذه العينة مزيّفة مكشوفة أم متقنة خدعته؟
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={pickedFooled !== null}
            onClick={() => handleVote(true)}
            className={`min-h-[48px] rounded-lg border-2 px-4 py-2.5 text-sm sm:text-base font-bold transition-colors ${
              pickedFooled === true
                ? currentRound.fooledDiscriminator
                  ? 'border-[#006E5A] bg-[#E5F1EE] text-[#163A3A]'
                  : 'border-[#B91C3C] bg-[#FBEAEC] text-[#163A3A]'
                : 'border-[#E2ECE9] bg-white text-[#163A3A] hover:border-[#006E5A]'
            }`}
          >
            صورة متقنة — خدعت المحقّق
          </button>

          <button
            type="button"
            disabled={pickedFooled !== null}
            onClick={() => handleVote(false)}
            className={`min-h-[48px] rounded-lg border-2 px-4 py-2.5 text-sm sm:text-base font-bold transition-colors ${
              pickedFooled === false
                ? !currentRound.fooledDiscriminator
                  ? 'border-[#006E5A] bg-[#E5F1EE] text-[#163A3A]'
                  : 'border-[#B91C3C] bg-[#FBEAEC] text-[#163A3A]'
                : 'border-[#E2ECE9] bg-white text-[#163A3A] hover:border-[#B91C3C]'
            }`}
          >
            مزيّفة — كشفها المحقّق!
          </button>
        </div>
      </div>

      {pickedFooled !== null && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border p-4 space-y-3 ${
            isChoiceCorrect
              ? 'border-[#006E5A]/40 bg-[#E5F1EE]'
              : 'border-[#B91C3C]/40 bg-[#FBEAEC]'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {isChoiceCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#006E5A]" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C3C]" aria-hidden="true" />
            )}
            <div className="space-y-1">
              <p className="text-sm sm:text-base font-bold text-[#163A3A]">
                {currentRound.fooledDiscriminator
                  ? 'حكم المحقّق: اعتبر العينة واقعية'
                  : 'حكم المحقّق: رصد التزييف بنجاح'}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#3B5A58]">
                <InlineFormulaText
                  text={isChoiceCorrect ? currentRound.feedbackCorrect : currentRound.feedbackWrong}
                />
              </p>
            </div>
          </div>

          {roundIdx < rounds.length - 1 ? (
            <button
              type="button"
              onClick={handleNextRound}
              className="min-h-[48px] w-full rounded-lg bg-[#006E5A] px-4 text-sm sm:text-base font-bold text-white hover:bg-[#007a66]"
            >
              الجولة التالية
            </button>
          ) : allRoundsCorrect ? (
            <div className="rounded-lg bg-white/80 border border-[#006E5A]/30 px-3.5 py-2.5 text-sm font-bold text-[#006E5A]">
              {data.completionNote ||
                'اكتملت الجولات! شايف إزاي المنافسة بين المولّد والمحقّق وصلت النتيجة للواقعية؟'}
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="rounded-lg bg-white/85 border border-[#B91C3C]/30 px-3.5 py-2.5 text-sm font-bold text-[#B91C3C]">
                حققت {toArabicDigits(correctRoundsCount)} من {toArabicDigits(rounds.length)} — راجع الملاحظات وأعد المحاولة لتقييم كل الجولات بدقة!
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#B91C3C] px-4 text-sm sm:text-base font-bold text-white hover:bg-[#9F1239]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>إعادة المحاولة</span>
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export interface InteractiveSimTileViewProps {
  tileId: string;
  data: InteractiveSimTileData;
  onAttempt?: TileAttemptHandler;
  className?: string;
}

/**
 * Discriminated dispatcher for AI/Cybersecurity and Math simulation tiles
 * (`linearModel`, `trapDetector`, `gansArena`, `quadraticExplorer`,
 * `trigRightTriangle`, `lineSlopeExplorer`, `dispersionLab`).
 */
export function InteractiveSimTileView({
  data,
  ...props
}: InteractiveSimTileViewProps) {
  switch (data.mode) {
    case 'linearModel':
      return <LinearModelSim data={data} {...props} />;
    case 'trapDetector':
      return <TrapDetectorSim data={data} {...props} />;
    case 'gansArena':
      return <GansArenaSim data={data} {...props} />;
    case 'quadraticExplorer':
      return <QuadraticExplorerView data={data} {...props} />;
    case 'trigRightTriangle':
      return <TrigRightTriangleView data={data} {...props} />;
    case 'lineSlopeExplorer':
      return <LineSlopeExplorerView data={data} {...props} />;
    case 'dispersionLab':
      return <DispersionLabView data={data} {...props} />;
  }
}
