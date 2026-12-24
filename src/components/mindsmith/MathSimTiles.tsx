'use client';

import React, { useEffect, useId, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  GitCompareArrows,
  RotateCcw,
  SlidersHorizontal,
  Triangle,
  XCircle,
} from 'lucide-react';
import { InlineFormulaText } from '@/components/math/FormulaText';
import {
  isValidDispersionLabData,
  isValidLineSlopeData,
  isValidQuadraticExplorerData,
  isValidTrigTriangleData,
} from '@/content/validation';
import type {
  DispersionDatasetMode,
  DispersionDiscreteEntry,
  DispersionGroupedEntry,
  InteractiveDispersionLabData,
  InteractiveLineSlopeData,
  InteractiveQuadraticExplorerData,
  InteractiveTrigTriangleData,
} from '@/types/curriculum';
import type { TileAttemptHandler } from './InteractiveTiles';
import {
  classifyLinePair,
  computeDispersionMetrics,
  computeQuadraticMetrics,
  computeTrigMetrics,
  type DispersionInput,
  type LinePairRelation,
} from './mathSimCalculators';

interface SimBaseProps {
  tileId: string;
  onAttempt?: TileAttemptHandler;
  className?: string;
}

const ARABIC_DIGIT_MAP: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

function normalizeAsciiDigits(input: string): string {
  return input
    .replace(/[٠-٩]/g, (ch) => ARABIC_DIGIT_MAP[ch] ?? ch)
    .replace(/−/g, '-')
    .replace(/،/g, ',');
}

function getDecimalPrecision(value: number): number {
  if (!Number.isFinite(value) || value === 0) return 0;
  const str = Math.abs(value).toString().toLowerCase();
  if (str.includes('e-')) {
    const [mantissa, expPart] = str.split('e-');
    const exp = Number.parseInt(expPart ?? '0', 10);
    const fracLen = mantissa?.split('.')[1]?.length ?? 0;
    return Math.min(10, Math.max(0, exp + fracLen));
  }
  const dotIdx = str.indexOf('.');
  return dotIdx >= 0 ? Math.min(10, str.length - dotIdx - 1) : 0;
}

function getStepPrecision(step: number): number {
  if (!Number.isFinite(step) || step <= 0) return 0;
  return getDecimalPrecision(step);
}

function normalizeToStepPrecision(
  value: number,
  step: number,
  min?: number,
  max?: number,
): number {
  if (!Number.isFinite(value)) return value;
  const precision =
    min !== undefined && Number.isFinite(min)
      ? Math.max(getStepPrecision(step), getDecimalPrecision(min))
      : getStepPrecision(step);
  let snapped = value;
  if (
    min !== undefined &&
    Number.isFinite(min) &&
    Number.isFinite(step) &&
    step > 0
  ) {
    snapped = min + Math.round((value - min) / step) * step;
  }
  if (min !== undefined && Number.isFinite(min)) {
    snapped = Math.max(min, snapped);
  }
  if (max !== undefined && Number.isFinite(max)) {
    snapped = Math.min(max, snapped);
  }
  const rounded = Number(snapped.toFixed(precision));
  if (min !== undefined && Number.isFinite(min) && rounded < min) return min;
  if (max !== undefined && Number.isFinite(max) && rounded > max) return max;
  return rounded === 0 ? 0 : rounded;
}

function pickFractionalStep(values: Array<number | undefined>): number {
  let maxPrec = 0;
  let allHalfOrInt = true;
  for (const val of values) {
    if (val === undefined || !Number.isFinite(val)) continue;
    const prec = getDecimalPrecision(val);
    if (prec > maxPrec) maxPrec = prec;
    const scaled = Math.abs(val * 2);
    if (Math.abs(scaled - Math.round(scaled)) > 1e-9) {
      allHalfOrInt = false;
    }
  }
  if (maxPrec === 0) return 1;
  if (allHalfOrInt) return 0.5;
  return Math.pow(10, -Math.min(maxPrec, 4));
}

function formatCoefficient(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const cleaned = Math.abs(value) < 1e-12 ? 0 : value;
  if (cleaned === 0) return '0';
  const fixed = Number(cleaned.toFixed(6));
  if (fixed !== 0) {
    return fixed.toString();
  }
  return cleaned.toPrecision(3);
}

function formatNum(value: number | null | undefined, decimals = 2): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return '—';
  }
  const cleaned = Math.abs(value) < 1e-12 ? 0 : value;
  return Number(cleaned.toFixed(decimals)).toString();
}

function parseNonNegativeInt(
  raw: string,
): { ok: true; value: number } | { ok: false } {
  const normalized = normalizeAsciiDigits(raw).trim();
  if (!/^\d+$/.test(normalized)) {
    return { ok: false };
  }
  const parsed = Number.parseInt(normalized, 10);
  if (!Number.isSafeInteger(parsed) || parsed < 0) {
    return { ok: false };
  }
  return { ok: true, value: parsed };
}

function parseFiniteNumber(
  raw: string,
): { ok: true; value: number } | { ok: false } {
  const normalized = normalizeAsciiDigits(raw).trim();
  if (normalized.length === 0) {
    return { ok: false };
  }
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    return { ok: false };
  }
  return { ok: true, value: parsed };
}

function parseRawValues(
  raw: string,
): { ok: true; values: number[] } | { ok: false; error: string } {
  const normalized = normalizeAsciiDigits(raw).trim();
  if (!normalized) {
    return { ok: false, error: 'أدخل قيمة واحدة على الأقل مفصولة بفاصلة أو مسافة.' };
  }
  const tokens = normalized.split(/[\s,]+/).filter(Boolean);
  const values: number[] = [];
  for (const token of tokens) {
    const parsed = Number(token);
    if (!Number.isFinite(parsed)) {
      return { ok: false, error: 'تأكد من أن جميع القيم المدخلة أعداد حقيقية صالحة.' };
    }
    values.push(parsed);
  }
  return { ok: true, values };
}

function MathSlider({
  id,
  label,
  value,
  min,
  max,
  step,
  disabled = false,
  unit = '',
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  disabled?: boolean;
  unit?: string;
  onChange: (val: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[#E2ECE9] bg-[#F6FAF9] p-3 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-bold text-[#163A3A]">
          {label}
        </label>
        <span
          dir="ltr"
          style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
          className="rounded-md border border-[#E2ECE9] bg-white px-2.5 py-0.5 font-mono text-sm font-bold text-[#006E5A] tabular-nums"
        >
          {formatNum(value, Math.max(getStepPrecision(step), getDecimalPrecision(min)))}
          {unit}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`تقليل ${label}`}
          disabled={disabled || value <= min}
          onClick={() =>
            onChange(normalizeToStepPrecision(value - step, step, min, max))
          }
          className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#E2ECE9] bg-white text-lg font-bold text-[#163A3A] hover:border-[#006E5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A] disabled:opacity-40"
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
          disabled={disabled}
          aria-label={label}
          onChange={(e) =>
            onChange(normalizeToStepPrecision(Number(e.target.value), step, min, max))
          }
          className="h-3 flex-1 cursor-pointer accent-[#006E5A] disabled:cursor-not-allowed disabled:opacity-45"
        />
        <button
          type="button"
          aria-label={`زيادة ${label}`}
          disabled={disabled || value >= max}
          onClick={() =>
            onChange(normalizeToStepPrecision(value + step, step, min, max))
          }
          className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#E2ECE9] bg-white text-lg font-bold text-[#163A3A] hover:border-[#006E5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A] disabled:opacity-40"
        >
          +
        </button>
      </div>
    </div>
  );
}

function ChallengeFeedbackBanner({
  status,
}: {
  status: { passed: boolean; message: string };
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-start gap-2 rounded-lg border p-3 text-sm font-bold ${
        status.passed
          ? 'border-[#006E5A]/40 bg-white text-[#006E5A]'
          : 'border-[#B91C3C]/40 bg-[#FBEAEC] text-[#B91C3C]'
      }`}
    >
      {status.passed ? (
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      ) : (
        <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      )}
      <span>
        <InlineFormulaText text={status.message} />
      </span>
    </div>
  );
}

function ResetButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] px-3 py-1.5 text-xs font-bold text-[#163A3A] hover:border-[#006E5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A]"
    >
      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
      <span>إعادة الضبط</span>
    </button>
  );
}

function formatQuadraticEquation(a: number, h: number, k: number): string {
  const safeA = formatCoefficient(a);
  if (Math.abs(a) < 1e-9) {
    return `f(x) = ${formatCoefficient(k)}`;
  }
  const shiftPart =
    Math.abs(h) < 1e-12
      ? 'x²'
      : h > 0
        ? `(x - ${formatCoefficient(h)})²`
        : `(x + ${formatCoefficient(Math.abs(h))})²`;
  const aPart =
    Math.abs(a - 1) < 1e-12
      ? ''
      : Math.abs(a + 1) < 1e-12
        ? '-'
        : `${safeA}`;
  const kPart =
    Math.abs(k) < 1e-12
      ? ''
      : k > 0
        ? ` + ${formatCoefficient(k)}`
        : ` - ${formatCoefficient(Math.abs(k))}`;
  return `f(x) = ${aPart}${shiftPart}${kPart}`;
}

/**
 * Interactive vertex-form quadratic explorer: f(x) = a(x - h)^2 + k.
 */
export function QuadraticExplorerView({
  tileId,
  data,
  onAttempt,
  className = '',
}: { data: InteractiveQuadraticExplorerData } & SimBaseProps) {
  const clipId = `quad-clip-${useId().replace(/:/g, '')}`;
  const minA = data.minA ?? -3;
  const maxA = data.maxA ?? 3;
  const stepA = data.stepA ?? 0.5;
  const minH = data.minH ?? -5;
  const maxH = data.maxH ?? 5;
  const stepH = data.stepH ?? 1;
  const minK = data.minK ?? -5;
  const maxK = data.maxK ?? 5;
  const stepK = data.stepK ?? 1;

  const initA = data.initialA ?? 1;
  const initH = data.initialH ?? 0;
  const initK = data.initialK ?? 0;
  const signature = `${tileId}:${initA}:${initH}:${initK}`;

  const [a, setA] = useState(initA);
  const [h, setH] = useState(initH);
  const [k, setK] = useState(initK);
  const [attemptCount, setAttemptCount] = useState(0);
  const [explored, setExplored] = useState(false);
  const [checkedStatus, setCheckedStatus] = useState<{
    passed: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    setA(initA);
    setH(initH);
    setK(initK);
    setAttemptCount(0);
    setExplored(false);
    setCheckedStatus(null);
  }, [signature, initA, initH, initK]);

  if (!isValidQuadraticExplorerData(data)) {
    return null;
  }

  const metrics = computeQuadraticMetrics(a, h, k);

  const handleParamChange = (setter: (v: number) => void, val: number) => {
    setter(val);
    setCheckedStatus(null);
    if (!data.targetChallenge && !explored) {
      setExplored(true);
      onAttempt?.(tileId, 'interactiveSim', true, 1);
    }
  };

  const handleReset = () => {
    setA(initA);
    setH(initH);
    setK(initK);
    setCheckedStatus(null);
  };

  const handleCheck = () => {
    if (!data.targetChallenge) return;
    const ch = data.targetChallenge;
    const tolerance = ch.tolerance ?? 0.05;
    const aOk = ch.expectedA === undefined || Math.abs(a - ch.expectedA) <= tolerance;
    const hOk = ch.expectedH === undefined || Math.abs(h - ch.expectedH) <= tolerance;
    const kOk = ch.expectedK === undefined || Math.abs(k - ch.expectedK) <= tolerance;
    const passed = aOk && hOk && kOk;
    const nextAttempt = attemptCount + 1;
    setAttemptCount(nextAttempt);

    setCheckedStatus({
      passed,
      message: passed
        ? ch.successFeedback
        : 'القيم الحالية لا تطابق شروط التحدي بعد — عدّل المعاملات a و h و k وجرّب مرة أخرى.',
    });
    onAttempt?.(
      tileId,
      'interactiveSim',
      passed,
      nextAttempt,
      passed ? undefined : 'quadratic_target_mismatch',
    );
  };

  // SVG viewport mapping
  const svgW = 320;
  const svgH = 220;
  const pad = 26;
  const plotW = svgW - pad * 2;
  const plotH = svgH - pad * 2;

  const xSpan = Math.max(6, Math.abs(h) + 5);
  const ySpan = Math.max(6, Math.abs(k) + 5);
  const toSvgX = (x: number) => pad + ((x + xSpan) / (2 * xSpan)) * plotW;
  const toSvgY = (y: number) => pad + ((ySpan - y) / (2 * ySpan)) * plotH;

  const curvePoints = metrics.samples
    .filter((pt) => Number.isFinite(pt.x) && Number.isFinite(pt.y))
    .map((pt) => {
      const clampedY = Math.max(-ySpan * 1.5, Math.min(ySpan * 1.5, pt.y));
      return `${toSvgX(pt.x).toFixed(2)},${toSvgY(clampedY).toFixed(2)}`;
    })
    .join(' ');

  const originX = toSvgX(0);
  const originY = toSvgY(0);
  const axisLineX = toSvgX(metrics.axisX);
  const vertexSvgX = toSvgX(metrics.vertex.x);
  const vertexSvgY = toSvgY(metrics.vertex.y);
  const equationStr = formatQuadraticEquation(a, h, k);

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1EE] px-3 py-1 text-xs font-bold text-[#006E5A]">
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>مختبر الدالة التربيعية</span>
        </span>
        <div className="flex items-center gap-2">
          {explored && !data.targetChallenge && (
            <span className="text-xs font-bold text-[#006E5A]">تمت التجربة ✓</span>
          )}
          <ResetButton onClick={handleReset} />
        </div>
      </div>

      {data.title && (
        <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">
          <InlineFormulaText text={data.title} />
        </h3>
      )}

      <p className="text-base font-bold leading-relaxed text-[#163A3A]">
        <InlineFormulaText text={data.prompt} />
      </p>

      <div
        dir="ltr"
        style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
        className="rounded-lg bg-[#163A3A] px-4 py-2.5 text-center font-mono text-sm sm:text-base font-bold text-[#E5F1EE]"
      >
        {equationStr}
      </div>

      {metrics.isDegenerate && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-xl border border-[#B91C3C]/40 bg-[#FBEAEC] p-3.5 text-sm font-bold text-[#B91C3C]"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            تنبيه: عندما تكون <span dir="ltr" className="font-mono">a = 0</span> تصبح المعادلة معادلة خطية (ثابتة) وليست دالة تربيعية، لذلك لا يوجد رأس منحنى أو قيمة عظمى أو صغرى أو جذور تربيعية.
          </span>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-2.5 text-center">
          <p className="text-xs font-bold text-[#3B5A58]">رأس المنحنى</p>
          <p
            data-testid="quadratic-vertex"
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="mt-1 font-mono text-sm font-bold text-[#163A3A] tabular-nums"
          >
            {metrics.isDegenerate
              ? '—'
              : `(${formatNum(metrics.vertex.x)}, ${formatNum(metrics.vertex.y)})`}
          </p>
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-2.5 text-center">
          <p className="text-xs font-bold text-[#3B5A58]">محور التماثل</p>
          <p
            data-testid="quadratic-axis"
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="mt-1 font-mono text-sm font-bold text-[#006E5A] tabular-nums"
          >
            {metrics.isDegenerate ? '—' : `x = ${formatNum(metrics.axisX)}`}
          </p>
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-2.5 text-center">
          <p className="text-xs font-bold text-[#3B5A58]">
            {metrics.extremumKind === 'min'
              ? 'القيمة الصغرى'
              : metrics.extremumKind === 'max'
                ? 'القيمة العظمى'
                : 'القيمة القصوى'}
          </p>
          <p
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="mt-1 font-mono text-sm font-bold text-[#163A3A] tabular-nums"
          >
            {metrics.extremumValue === null ? '—' : formatNum(metrics.extremumValue)}
          </p>
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-2.5 text-center">
          <p className="text-xs font-bold text-[#3B5A58]">الجذور الحقيقية</p>
          <p
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="mt-1 font-mono text-xs sm:text-sm font-bold text-[#009179] tabular-nums"
          >
            {metrics.isDegenerate
              ? '—'
              : metrics.roots.length === 0
                ? 'لا توجد'
                : metrics.roots.map((r) => formatNum(r)).join(' , ')}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-[#E2ECE9] bg-white p-2.5" dir="ltr">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="h-56 w-full"
          role="img"
          aria-label={`رسم بياني للدالة ${equationStr}`}
        >
          <title>{`رسم بياني للدالة ${equationStr}`}</title>
          <defs>
            <clipPath id={clipId}>
              <rect x={pad} y={pad} width={plotW} height={plotH} />
            </clipPath>
          </defs>

          <rect
            x={pad}
            y={pad}
            width={plotW}
            height={plotH}
            fill="#F6FAF9"
            stroke="#E2ECE9"
            strokeWidth="1"
          />

          {/* Subtle grid */}
          {[-0.5, 0.5].map((ratio) => (
            <g key={ratio}>
              <line
                x1={toSvgX(ratio * xSpan)}
                y1={pad}
                x2={toSvgX(ratio * xSpan)}
                y2={svgH - pad}
                stroke="#E2ECE9"
                strokeWidth="1"
              />
              <line
                x1={pad}
                y1={toSvgY(ratio * ySpan)}
                x2={svgW - pad}
                y2={toSvgY(ratio * ySpan)}
                stroke="#E2ECE9"
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Axes */}
          <line x1={pad} y1={originY} x2={svgW - pad} y2={originY} stroke="#163A3A" strokeWidth="1.5" />
          <line x1={originX} y1={pad} x2={originX} y2={svgH - pad} stroke="#163A3A" strokeWidth="1.5" />
          <text x={svgW - pad + 6} y={originY + 4} fontSize="11" fill="#163A3A" fontFamily="monospace">
            x
          </text>
          <text x={originX - 4} y={pad - 8} fontSize="11" fill="#163A3A" fontFamily="monospace">
            y
          </text>

          <g clipPath={`url(#${clipId})`}>
            {!metrics.isDegenerate && (
              <line
                x1={axisLineX}
                y1={pad}
                x2={axisLineX}
                y2={svgH - pad}
                stroke="#009179"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            )}

            {metrics.isDegenerate ? (
              <line
                data-testid="quadratic-degenerate-line"
                x1={toSvgX(-xSpan)}
                y1={toSvgY(k)}
                x2={toSvgX(xSpan)}
                y2={toSvgY(k)}
                stroke="#B91C3C"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            ) : (
              curvePoints && (
                <polyline
                  fill="none"
                  stroke="#006E5A"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={curvePoints}
                />
              )
            )}

            {!metrics.isDegenerate &&
              metrics.roots.map((rootX, idx) => (
                <circle
                  key={`root-${idx}`}
                  cx={toSvgX(rootX)}
                  cy={originY}
                  r="4.5"
                  fill="#009179"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
              ))}

            {!metrics.isDegenerate && (
              <circle
                cx={vertexSvgX}
                cy={vertexSvgY}
                r="5.5"
                fill="#B91C3C"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            )}
          </g>
        </svg>
      </div>

      <div className="space-y-3">
        <MathSlider
          id={`${tileId}-quad-a`}
          label="معامل الفتحة (a)"
          value={a}
          min={minA}
          max={maxA}
          step={stepA}
          onChange={(val) => handleParamChange(setA, val)}
        />
        <MathSlider
          id={`${tileId}-quad-h`}
          label="الإزاحة الأفقية (h)"
          value={h}
          min={minH}
          max={maxH}
          step={stepH}
          onChange={(val) => handleParamChange(setH, val)}
        />
        <MathSlider
          id={`${tileId}-quad-k`}
          label="الإزاحة الرأسية (k)"
          value={k}
          min={minK}
          max={maxK}
          step={stepK}
          onChange={(val) => handleParamChange(setK, val)}
        />
      </div>

      {data.targetChallenge && (
        <div className="space-y-3 rounded-xl border border-[#006E5A]/30 bg-[#E5F1EE]/60 p-4">
          <p className="text-sm sm:text-base font-bold text-[#163A3A]">
            <InlineFormulaText text={data.targetChallenge.prompt} />
          </p>
          <button
            type="button"
            onClick={handleCheck}
            className="min-h-[48px] w-full rounded-lg bg-[#006E5A] px-4 text-base font-bold text-white hover:bg-[#007a66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A]"
          >
            تحقق من المنحنى
          </button>
          {checkedStatus && <ChallengeFeedbackBanner status={checkedStatus} />}
        </div>
      )}
    </section>
  );
}

/**
 * Interactive right-triangle trigonometric ratio explorer with exact special-angle labels.
 */
export function TrigRightTriangleView({
  tileId,
  data,
  onAttempt,
  className = '',
}: { data: InteractiveTrigTriangleData } & SimBaseProps) {
  const initAngle = Number.isFinite(data.initialAngleDeg)
    ? Math.min(89, Math.max(1, data.initialAngleDeg))
    : 45;
  const initAdj =
    Number.isFinite(data.initialAdjacent) && data.initialAdjacent > 0
      ? data.initialAdjacent
      : 1;
  const minAdj = initAdj < 1 ? initAdj : 1;
  const maxAdj = Math.max(20, Math.ceil(initAdj * 2));
  const angleStep = pickFractionalStep([
    initAngle,
    data.targetChallenge?.expectedAngleDeg,
  ]);
  const adjStep = pickFractionalStep([initAdj]);
  const signature = `${tileId}:${initAngle}:${initAdj}`;

  const [angleDeg, setAngleDeg] = useState(initAngle);
  const [adjacent, setAdjacent] = useState(initAdj);
  const [attemptCount, setAttemptCount] = useState(0);
  const [explored, setExplored] = useState(false);
  const [checkedStatus, setCheckedStatus] = useState<{
    passed: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    setAngleDeg(initAngle);
    setAdjacent(initAdj);
    setAttemptCount(0);
    setExplored(false);
    setCheckedStatus(null);
  }, [signature, initAngle, initAdj]);

  if (!isValidTrigTriangleData(data)) {
    return null;
  }

  const metrics = computeTrigMetrics(angleDeg, adjacent);
  const showPresets = data.showSpecialPresets !== false;

  const markExplored = () => {
    setCheckedStatus(null);
    if (!data.targetChallenge && !explored) {
      setExplored(true);
      onAttempt?.(tileId, 'interactiveSim', true, 1);
    }
  };

  const handleReset = () => {
    setAngleDeg(initAngle);
    setAdjacent(initAdj);
    setCheckedStatus(null);
  };

  const handleCheck = () => {
    if (!data.targetChallenge) return;
    const ch = data.targetChallenge;
    const tolerance = ch.tolerance ?? 0.02;
    const angleOk =
      ch.expectedAngleDeg === undefined ||
      Math.abs(metrics.angleDeg - ch.expectedAngleDeg) <= tolerance;
    const sinOk =
      ch.expectedSin === undefined ||
      Math.abs(metrics.sin - ch.expectedSin) <= tolerance;
    const tanOk =
      ch.expectedTan === undefined ||
      Math.abs(metrics.tan - ch.expectedTan) <= tolerance;
    const passed = angleOk && sinOk && tanOk;
    const nextAttempt = attemptCount + 1;
    setAttemptCount(nextAttempt);

    setCheckedStatus({
      passed,
      message: passed
        ? ch.successFeedback
        : 'القيمة الحالية لا تحقق الهدف المطلوب — غيّر الزاوية θ أو اختر إحدى الزوايا الخاصة وجرّب مرة أخرى.',
    });
    onAttempt?.(
      tileId,
      'interactiveSim',
      passed,
      nextAttempt,
      passed ? undefined : 'trig_target_mismatch',
    );
  };

  // Scale right triangle to fit inside SVG viewport using one shared pxPerUnit factor
  const maxDrawW = 190;
  const maxDrawH = 135;
  const pxPerUnit = Math.min(
    maxDrawW / metrics.adjacent,
    maxDrawH / Math.max(metrics.opposite, 0.001),
  );
  const drawAdj = metrics.adjacent * pxPerUnit;
  const drawOpp = metrics.opposite * pxPerUnit;
  const xA = 56 + (maxDrawW - drawAdj) / 2;
  const yA = 174;
  const xC = xA + drawAdj;
  const yC = yA;
  const xB = xC;
  const yB = yC - drawOpp;
  const markerSize = Math.max(0, Math.min(14, drawAdj * 0.25, drawOpp * 0.35));
  const arcRadius = Math.max(0, Math.min(28, drawAdj * 0.35, drawOpp * 0.35));
  const arcEndX = xA + arcRadius * metrics.cos;
  const arcEndY = yA - arcRadius * metrics.sin;
  const placeAngleLabelLeft = xA + arcRadius + 6 + 38 > xC;

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1EE] px-3 py-1 text-xs font-bold text-[#006E5A]">
          <Triangle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>مختبر النسب المثلثية للمثلث القائم</span>
        </span>
        <div className="flex items-center gap-2">
          {explored && !data.targetChallenge && (
            <span className="text-xs font-bold text-[#006E5A]">تمت التجربة ✓</span>
          )}
          <ResetButton onClick={handleReset} />
        </div>
      </div>

      {data.title && (
        <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">
          <InlineFormulaText text={data.title} />
        </h3>
      )}

      <p className="text-base font-bold leading-relaxed text-[#163A3A]">
        <InlineFormulaText text={data.prompt} />
      </p>

      {showPresets && (
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="الزوايا الخاصة">
          <span className="text-xs font-bold text-[#3B5A58]">الزوايا الخاصة:</span>
          {[30, 45, 60].map((preset) => {
            const active = Math.abs(metrics.angleDeg - preset) < 1e-6;
            return (
              <button
                key={preset}
                type="button"
                aria-pressed={active}
                aria-label={`تعيين الزاوية ${preset}°`}
                onClick={() => {
                  setAngleDeg(preset);
                  markExplored();
                }}
                dir="ltr"
                className={`min-h-[40px] rounded-lg border px-3.5 py-1.5 font-mono text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A] ${
                  active
                    ? 'border-[#006E5A] bg-[#006E5A] text-white'
                    : 'border-[#E2ECE9] bg-[#F6FAF9] text-[#163A3A] hover:border-[#006E5A]'
                }`}
              >
                {preset}°
              </button>
            );
          })}
        </div>
      )}

      <div className="rounded-xl border border-[#E2ECE9] bg-white p-2.5" dir="ltr">
        <svg
          viewBox="0 0 320 220"
          className="h-56 w-full"
          role="img"
          aria-label={`مثلث قائم الزاوية عند زاوية حادة ${metrics.angleDeg} درجة`}
        >
          <title>{`مثلث قائم الزاوية: θ = ${metrics.angleDeg}°`}</title>

          <rect x="0" y="0" width="320" height="220" fill="#F6FAF9" rx="8" />

          {/* Filled triangle */}
          <polygon
            points={`${xA.toFixed(2)},${yA.toFixed(2)} ${xC.toFixed(2)},${yC.toFixed(2)} ${xB.toFixed(2)},${yB.toFixed(2)}`}
            fill="#E5F1EE"
            stroke="none"
          />

          {/* Right angle marker */}
          <polyline
            fill="none"
            stroke="#163A3A"
            strokeWidth="1.5"
            points={`${(xC - markerSize).toFixed(1)},${yC.toFixed(1)} ${(xC - markerSize).toFixed(1)},${(yC - markerSize).toFixed(1)} ${xC.toFixed(1)},${(yC - markerSize).toFixed(1)}`}
          />

          {/* Acute angle arc */}
          <path
            d={`M ${(xA + arcRadius).toFixed(1)} ${yA.toFixed(1)} A ${arcRadius.toFixed(1)} ${arcRadius.toFixed(1)} 0 0 0 ${arcEndX.toFixed(1)} ${arcEndY.toFixed(1)}`}
            fill="none"
            stroke="#006E5A"
            strokeWidth="2"
          />

          {/* Edges */}
          <line x1={xA} y1={yA} x2={xC} y2={yC} stroke="#163A3A" strokeWidth="2.8" />
          <line x1={xC} y1={yC} x2={xB} y2={yB} stroke="#009179" strokeWidth="2.8" />
          <line x1={xA} y1={yA} x2={xB} y2={yB} stroke="#B91C3C" strokeWidth="2.8" />

          {/* Labels */}
          <text
            x={(xA + xC) / 2}
            y={yA + 20}
            textAnchor="middle"
            fontSize="12"
            fontWeight="bold"
            fill="#163A3A"
            fontFamily="monospace"
          >
            {formatNum(metrics.adjacent)}
          </text>
          <text
            x={xC + 10}
            y={(yB + yC) / 2 + 4}
            textAnchor="start"
            fontSize="12"
            fontWeight="bold"
            fill="#009179"
            fontFamily="monospace"
          >
            {formatNum(metrics.opposite)}
          </text>
          <text
            x={(xA + xB) / 2 - 12}
            y={(yA + yB) / 2 - 8}
            textAnchor="end"
            fontSize="12"
            fontWeight="bold"
            fill="#B91C3C"
            fontFamily="monospace"
          >
            {formatNum(metrics.hypotenuse)}
          </text>
          <text
            x={placeAngleLabelLeft ? xA - 8 : xA + arcRadius + 6}
            y={yA - 6}
            textAnchor={placeAngleLabelLeft ? 'end' : 'start'}
            fontSize="11"
            fontWeight="bold"
            fill="#006E5A"
            fontFamily="monospace"
          >
            θ={metrics.angleDeg}°
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-2.5 text-center space-y-1">
          <p className="text-xs font-bold text-[#3B5A58]">جا θ (sin)</p>
          {metrics.exactLabels && (
            <p
              data-testid="trig-sin-exact"
              dir="ltr"
              style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              className="font-mono text-sm font-bold text-[#006E5A]"
            >
              {metrics.exactLabels.sin}
            </p>
          )}
          <p
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="font-mono text-xs text-[#163A3A] tabular-nums"
          >
            {formatNum(metrics.sin, 4)}
          </p>
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-2.5 text-center space-y-1">
          <p className="text-xs font-bold text-[#3B5A58]">جتا θ (cos)</p>
          {metrics.exactLabels && (
            <p
              data-testid="trig-cos-exact"
              dir="ltr"
              style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              className="font-mono text-sm font-bold text-[#006E5A]"
            >
              {metrics.exactLabels.cos}
            </p>
          )}
          <p
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="font-mono text-xs text-[#163A3A] tabular-nums"
          >
            {formatNum(metrics.cos, 4)}
          </p>
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-2.5 text-center space-y-1">
          <p className="text-xs font-bold text-[#3B5A58]">ظا θ (tan)</p>
          {metrics.exactLabels && (
            <p
              data-testid="trig-tan-exact"
              dir="ltr"
              style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              className="font-mono text-sm font-bold text-[#006E5A]"
            >
              {metrics.exactLabels.tan}
            </p>
          )}
          <p
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="font-mono text-xs text-[#163A3A] tabular-nums"
          >
            {formatNum(metrics.tan, 4)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
        <div className="rounded-lg border border-[#E2ECE9] bg-white px-2 py-2">
          <span className="block font-bold text-[#163A3A]">المجاور</span>
          <span dir="ltr" className="font-mono text-[#3B5A58] tabular-nums">
            {formatNum(metrics.adjacent)}
          </span>
        </div>
        <div className="rounded-lg border border-[#E2ECE9] bg-white px-2 py-2">
          <span className="block font-bold text-[#009179]">المقابل</span>
          <span dir="ltr" className="font-mono text-[#3B5A58] tabular-nums">
            {formatNum(metrics.opposite)}
          </span>
        </div>
        <div className="rounded-lg border border-[#E2ECE9] bg-white px-2 py-2">
          <span className="block font-bold text-[#B91C3C]">الوتر</span>
          <span dir="ltr" className="font-mono text-[#3B5A58] tabular-nums">
            {formatNum(metrics.hypotenuse)}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <MathSlider
          id={`${tileId}-trig-angle`}
          label="الزاوية الحادة (θ)"
          value={metrics.angleDeg}
          min={1}
          max={89}
          step={angleStep}
          unit="°"
          onChange={(val) => {
            setAngleDeg(val);
            markExplored();
          }}
        />
        <MathSlider
          id={`${tileId}-trig-adj`}
          label="طول الضلع المجاور"
          value={metrics.adjacent}
          min={minAdj}
          max={maxAdj}
          step={adjStep}
          onChange={(val) => {
            setAdjacent(val);
            markExplored();
          }}
        />
      </div>

      {data.targetChallenge && (
        <div className="space-y-3 rounded-xl border border-[#006E5A]/30 bg-[#E5F1EE]/60 p-4">
          <p className="text-sm sm:text-base font-bold text-[#163A3A]">
            <InlineFormulaText text={data.targetChallenge.prompt} />
          </p>
          <button
            type="button"
            onClick={handleCheck}
            className="min-h-[48px] w-full rounded-lg bg-[#006E5A] px-4 text-base font-bold text-white hover:bg-[#007a66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A]"
          >
            تحقق من المثلث
          </button>
          {checkedStatus && <ChallengeFeedbackBanner status={checkedStatus} />}
        </div>
      )}
    </section>
  );
}

const RELATION_META: Record<
  LinePairRelation,
  { label: string; badgeClass: string }
> = {
  parallel: {
    label: 'متوازيان',
    badgeClass: 'border-[#006E5A]/40 bg-[#E5F1EE] text-[#006E5A]',
  },
  perpendicular: {
    label: 'متعامدان',
    badgeClass: 'border-[#B91C3C]/40 bg-[#FBEAEC] text-[#B91C3C]',
  },
  coincident: {
    label: 'متطابقان',
    badgeClass: 'border-[#009179]/40 bg-[#E5F1EE] text-[#163A3A]',
  },
  intersecting: {
    label: 'متقاطعان',
    badgeClass: 'border-[#E2ECE9] bg-[#F6FAF9] text-[#3B5A58]',
  },
};

function formatLineEquation(
  name: string,
  m: number,
  c: number,
  isVertical: boolean,
): string {
  if (isVertical) {
    return `${name}: x = ${formatCoefficient(c)}`;
  }
  const cPart =
    Math.abs(c) < 1e-12
      ? ''
      : c > 0
        ? ` + ${formatCoefficient(c)}`
        : ` - ${formatCoefficient(Math.abs(c))}`;
  return `${name}: y = ${formatCoefficient(m)}x${cPart}`;
}

/**
 * Interactive line slope & parallelism/perpendicularity explorer.
 */
export function LineSlopeExplorerView({
  tileId,
  data,
  onAttempt,
  className = '',
}: { data: InteractiveLineSlopeData } & SimBaseProps) {
  const clipId = `line-clip-${useId().replace(/:/g, '')}`;
  const minM = data.minM ?? -5;
  const maxM = data.maxM ?? 5;
  const stepM = data.stepM ?? 0.5;
  const minC = data.minC ?? -5;
  const maxC = data.maxC ?? 5;
  const stepC = data.stepC ?? 1;

  const signature = `${tileId}:${data.initialM1}:${data.initialC1}:${data.initialM2}:${data.initialC2}`;
  const [m1, setM1] = useState(data.initialM1);
  const [c1, setC1] = useState(data.initialC1);
  const [m2, setM2] = useState(data.initialM2);
  const [c2, setC2] = useState(data.initialC2);
  const [isVertical1, setIsVertical1] = useState(false);
  const [isVertical2, setIsVertical2] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [explored, setExplored] = useState(false);
  const [checkedStatus, setCheckedStatus] = useState<{
    passed: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    setM1(data.initialM1);
    setC1(data.initialC1);
    setM2(data.initialM2);
    setC2(data.initialC2);
    setIsVertical1(false);
    setIsVertical2(false);
    setAttemptCount(0);
    setExplored(false);
    setCheckedStatus(null);
  }, [signature, data.initialM1, data.initialC1, data.initialM2, data.initialC2]);

  if (!isValidLineSlopeData(data)) {
    return null;
  }

  const effectiveM1 = isVertical1 ? Number.POSITIVE_INFINITY : m1;
  const effectiveM2 = isVertical2 ? Number.POSITIVE_INFINITY : m2;
  const relation = classifyLinePair(effectiveM1, c1, effectiveM2, c2);
  const relationMeta = RELATION_META[relation];

  const markExplored = () => {
    setCheckedStatus(null);
    if (!data.targetChallenge && !explored) {
      setExplored(true);
      onAttempt?.(tileId, 'interactiveSim', true, 1);
    }
  };

  const handleReset = () => {
    setM1(data.initialM1);
    setC1(data.initialC1);
    setM2(data.initialM2);
    setC2(data.initialC2);
    setIsVertical1(false);
    setIsVertical2(false);
    setCheckedStatus(null);
  };

  const handleCheck = () => {
    if (!data.targetChallenge) return;
    const ch = data.targetChallenge;
    const tolerance = ch.tolerance ?? 0.01;
    const relOk = ch.relation === undefined || relation === ch.relation;
    const m2Ok =
      ch.expectedM2 === undefined ||
      (!isVertical2 && Math.abs(m2 - ch.expectedM2) <= tolerance);
    const c2Ok =
      ch.expectedC2 === undefined || Math.abs(c2 - ch.expectedC2) <= tolerance;
    const passed = relOk && m2Ok && c2Ok;
    const nextAttempt = attemptCount + 1;
    setAttemptCount(nextAttempt);

    setCheckedStatus({
      passed,
      message: passed
        ? ch.successFeedback
        : `العلاقة الحالية هي «${relationMeta.label}» ولا تحقق شرط التحدي بعد — عدّل ميل أو جزء مقطوع المستقيم الثاني.`,
    });
    onAttempt?.(
      tileId,
      'interactiveSim',
      passed,
      nextAttempt,
      passed ? undefined : 'line_slope_target_mismatch',
    );
  };

  // SVG coordinate plane with equal coordinate-unit scale so slopes 1 and -1 render at 90°
  const svgW = 320;
  const svgH = 220;
  const pad = 26;
  const plotW = svgW - pad * 2;
  const plotH = svgH - pad * 2;
  const span = Math.max(8, Math.abs(c1) + 3, Math.abs(c2) + 3);
  const unitSpan = 2 * span;
  const pxPerUnit = Math.min(plotW / unitSpan, plotH / unitSpan);
  const centerX = pad + plotW / 2;
  const centerY = pad + plotH / 2;
  const toSvgX = (x: number) => centerX + x * pxPerUnit;
  const toSvgY = (y: number) => centerY - y * pxPerUnit;
  const xVisibleHalf = plotW / (2 * pxPerUnit);
  const originX = toSvgX(0);
  const originY = toSvgY(0);

  const lineEndpoints = (m: number, c: number, isVert: boolean) => {
    if (isVert) {
      return {
        x1: toSvgX(c),
        y1: pad,
        x2: toSvgX(c),
        y2: svgH - pad,
      };
    }
    return {
      x1: toSvgX(-xVisibleHalf),
      y1: toSvgY(m * -xVisibleHalf + c),
      x2: toSvgX(xVisibleHalf),
      y2: toSvgY(m * xVisibleHalf + c),
    };
  };

  const p1 = lineEndpoints(m1, c1, isVertical1);
  const p2 = lineEndpoints(m2, c2, isVertical2);

  let intersection: { x: number; y: number } | null = null;
  if (relation === 'intersecting' || relation === 'perpendicular') {
    if (isVertical1 && !isVertical2) {
      intersection = { x: c1, y: m2 * c1 + c2 };
    } else if (!isVertical1 && isVertical2) {
      intersection = { x: c2, y: m1 * c2 + c1 };
    } else if (!isVertical1 && !isVertical2 && Math.abs(m1 - m2) > 1e-9) {
      const ix = (c2 - c1) / (m1 - m2);
      intersection = { x: ix, y: m1 * ix + c1 };
    }
  }

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1EE] px-3 py-1 text-xs font-bold text-[#006E5A]">
          <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
          <span>مختبر ميل المستقيمين</span>
        </span>
        <div className="flex items-center gap-2">
          {explored && !data.targetChallenge && (
            <span className="text-xs font-bold text-[#006E5A]">تمت التجربة ✓</span>
          )}
          <ResetButton onClick={handleReset} />
        </div>
      </div>

      {data.title && (
        <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">
          <InlineFormulaText text={data.title} />
        </h3>
      )}

      <p className="text-base font-bold leading-relaxed text-[#163A3A]">
        <InlineFormulaText text={data.prompt} />
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2ECE9] bg-[#F6FAF9] p-3.5">
        <div className="space-y-1 text-sm font-mono font-bold" dir="ltr">
          <p className="text-[#006E5A]">
            {formatLineEquation('L1', m1, c1, isVertical1)}
          </p>
          <p className="text-[#B91C3C]">
            {formatLineEquation('L2', m2, c2, isVertical2)}
          </p>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <span
            data-testid="line-relation-badge"
            className={`rounded-full border px-3.5 py-1 text-sm font-bold ${relationMeta.badgeClass}`}
          >
            {relationMeta.label}
          </span>
          <span
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="font-mono text-xs font-bold text-[#3B5A58]"
          >
            {isVertical1 || isVertical2
              ? 'ميل غير معرّف (رأسي)'
              : `m1 × m2 = ${formatNum(m1 * m2, 3)}`}
          </span>
        </div>
      </div>

      <p className="rounded-lg border border-[#E2ECE9] bg-[#E5F1EE]/45 px-3 py-2 text-xs leading-relaxed text-[#3B5A58]">
        ملاحظة دقة: الكسور الدقيقة مثل{' '}
        <span dir="ltr" className="font-mono font-bold">
          0.5
        </span>{' '}
        و{' '}
        <span dir="ltr" className="font-mono font-bold">
          -2
        </span>{' '}
        تحقق شرط التعامد بدقة، بينما الكسور العشرية المقرّبة مثل{' '}
        <span dir="ltr" className="font-mono font-bold">
          0.3
        </span>{' '}
        و{' '}
        <span dir="ltr" className="font-mono font-bold">
          -3.33
        </span>{' '}
        تختلف قليلًا عن الكسر الدقيق{' '}
        <span dir="ltr" className="font-mono font-bold">
          -10/3
        </span>
        .
      </p>

      <div className="rounded-xl border border-[#E2ECE9] bg-white p-2.5" dir="ltr">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="h-56 w-full"
          role="img"
          aria-label={`مستقيمان في المستوى الإحداثي: ${relationMeta.label}`}
        >
          <title>{`مستقيمان في المستوى الإحداثي — ${relationMeta.label}`}</title>
          <defs>
            <clipPath id={clipId}>
              <rect x={pad} y={pad} width={plotW} height={plotH} />
            </clipPath>
          </defs>

          <rect
            x={pad}
            y={pad}
            width={plotW}
            height={plotH}
            fill="#F6FAF9"
            stroke="#E2ECE9"
            strokeWidth="1"
          />

          {[-0.5, 0.5].map((ratio) => (
            <g key={ratio}>
              <line
                x1={toSvgX(ratio * span)}
                y1={pad}
                x2={toSvgX(ratio * span)}
                y2={svgH - pad}
                stroke="#E2ECE9"
                strokeWidth="1"
              />
              <line
                x1={pad}
                y1={toSvgY(ratio * span)}
                x2={svgW - pad}
                y2={toSvgY(ratio * span)}
                stroke="#E2ECE9"
                strokeWidth="1"
              />
            </g>
          ))}

          <line x1={pad} y1={originY} x2={svgW - pad} y2={originY} stroke="#163A3A" strokeWidth="1.5" />
          <line x1={originX} y1={pad} x2={originX} y2={svgH - pad} stroke="#163A3A" strokeWidth="1.5" />
          <text x={svgW - pad + 6} y={originY + 4} fontSize="11" fill="#163A3A" fontFamily="monospace">
            x
          </text>
          <text x={originX - 4} y={pad - 8} fontSize="11" fill="#163A3A" fontFamily="monospace">
            y
          </text>

          <g clipPath={`url(#${clipId})`}>
            <line
              data-testid="line-l1"
              x1={p1.x1}
              y1={p1.y1}
              x2={p1.x2}
              y2={p1.y2}
              stroke="#006E5A"
              strokeWidth="2.8"
            />
            <line
              data-testid="line-l2"
              x1={p2.x1}
              y1={p2.y1}
              x2={p2.x2}
              y2={p2.y2}
              stroke="#B91C3C"
              strokeWidth="2.5"
              strokeDasharray={relation === 'coincident' ? '6 4' : undefined}
            />
            {intersection &&
              Number.isFinite(intersection.x) &&
              Number.isFinite(intersection.y) && (
                <circle
                  cx={toSvgX(intersection.x)}
                  cy={toSvgY(intersection.y)}
                  r="4.5"
                  fill="#163A3A"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
              )}
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-2.5 rounded-xl border border-[#006E5A]/25 bg-white p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#006E5A]">المستقيم الأول (L1)</span>
            <button
              type="button"
              aria-label="جعل المستقيم الأول رأسيًا"
              aria-pressed={isVertical1}
              onClick={() => {
                setIsVertical1((prev) => !prev);
                markExplored();
              }}
              className={`rounded-md border px-2 py-1 text-[11px] font-bold transition-colors ${
                isVertical1
                  ? 'border-[#006E5A] bg-[#006E5A] text-white'
                  : 'border-[#E2ECE9] bg-[#F6FAF9] text-[#3B5A58]'
              }`}
            >
              رأسي
            </button>
          </div>
          <MathSlider
            id={`${tileId}-line-m1`}
            label="ميل المستقيم الأول (m1)"
            value={m1}
            min={minM}
            max={maxM}
            step={stepM}
            disabled={isVertical1}
            onChange={(val) => {
              setM1(val);
              markExplored();
            }}
          />
          <MathSlider
            id={`${tileId}-line-c1`}
            label={
              isVertical1
                ? 'التقاطع مع محور x للمستقيم الأول'
                : 'الجزء المقطوع للمستقيم الأول (c1)'
            }
            value={c1}
            min={minC}
            max={maxC}
            step={stepC}
            onChange={(val) => {
              setC1(val);
              markExplored();
            }}
          />
        </div>

        <div className="space-y-2.5 rounded-xl border border-[#B91C3C]/25 bg-white p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#B91C3C]">المستقيم الثاني (L2)</span>
            <button
              type="button"
              aria-label="جعل المستقيم الثاني رأسيًا"
              aria-pressed={isVertical2}
              onClick={() => {
                setIsVertical2((prev) => !prev);
                markExplored();
              }}
              className={`rounded-md border px-2 py-1 text-[11px] font-bold transition-colors ${
                isVertical2
                  ? 'border-[#B91C3C] bg-[#B91C3C] text-white'
                  : 'border-[#E2ECE9] bg-[#F6FAF9] text-[#3B5A58]'
              }`}
            >
              رأسي
            </button>
          </div>
          <MathSlider
            id={`${tileId}-line-m2`}
            label="ميل المستقيم الثاني (m2)"
            value={m2}
            min={minM}
            max={maxM}
            step={stepM}
            disabled={isVertical2}
            onChange={(val) => {
              setM2(val);
              markExplored();
            }}
          />
          <MathSlider
            id={`${tileId}-line-c2`}
            label={
              isVertical2
                ? 'التقاطع مع محور x للمستقيم الثاني'
                : 'الجزء المقطوع للمستقيم الثاني (c2)'
            }
            value={c2}
            min={minC}
            max={maxC}
            step={stepC}
            onChange={(val) => {
              setC2(val);
              markExplored();
            }}
          />
        </div>
      </div>

      {data.targetChallenge && (
        <div className="space-y-3 rounded-xl border border-[#006E5A]/30 bg-[#E5F1EE]/60 p-4">
          <p className="text-sm sm:text-base font-bold text-[#163A3A]">
            <InlineFormulaText text={data.targetChallenge.prompt} />
          </p>
          <button
            type="button"
            onClick={handleCheck}
            className="min-h-[48px] w-full rounded-lg bg-[#006E5A] px-4 text-base font-bold text-white hover:bg-[#007a66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A]"
          >
            تحقق من المستقيمين
          </button>
          {checkedStatus && <ChallengeFeedbackBanner status={checkedStatus} />}
        </div>
      )}
    </section>
  );
}

const DEFAULT_RAW = [5, 6, 7, 8, 9];
const DEFAULT_DISCRETE: DispersionDiscreteEntry[] = [
  { value: 2, freq: 1 },
  { value: 4, freq: 3 },
  { value: 6, freq: 1 },
];
const DEFAULT_GROUPED: DispersionGroupedEntry[] = [
  { lower: 10, upper: 20, freq: 4 },
  { lower: 20, upper: 30, freq: 6 },
];

const DATASET_MODE_LABELS: Record<DispersionDatasetMode, string> = {
  raw: 'قيم مفردة',
  discrete: 'جدول بسيط',
  grouped: 'جدول المجموعات',
};

/**
 * Interactive dispersion laboratory supporting raw, discrete, and grouped distributions.
 * Enforces non-negative integer frequencies so weighted median/quartile calculations remain exact.
 */
export function DispersionLabView({
  tileId,
  data,
  onAttempt,
  className = '',
}: { data: InteractiveDispersionLabData } & SimBaseProps) {
  const initialRawList =
    data.initialRaw && data.initialRaw.length > 0 ? data.initialRaw : DEFAULT_RAW;
  const initialDiscreteList =
    data.initialDiscrete && data.initialDiscrete.length > 0
      ? data.initialDiscrete
      : DEFAULT_DISCRETE;
  const initialGroupedList =
    data.initialGrouped && data.initialGrouped.length > 0
      ? data.initialGrouped
      : DEFAULT_GROUPED;

  const signature = JSON.stringify({
    tileId,
    datasetMode: data.datasetMode,
    raw: initialRawList,
    discrete: initialDiscreteList,
    grouped: initialGroupedList,
  });

  const [datasetMode, setDatasetMode] = useState<DispersionDatasetMode>(
    data.datasetMode,
  );
  const [rawDraft, setRawDraft] = useState(() => initialRawList.join(', '));
  const [discreteDrafts, setDiscreteDrafts] = useState(() =>
    initialDiscreteList.map((e) => ({
      value: String(e.value),
      freq: String(e.freq),
    })),
  );
  const [groupedDrafts, setGroupedDrafts] = useState(() =>
    initialGroupedList.map((g) => ({
      lower: String(g.lower),
      upper: String(g.upper),
      freq: String(g.freq),
    })),
  );
  const [attemptCount, setAttemptCount] = useState(0);
  const [explored, setExplored] = useState(false);
  const [checkedStatus, setCheckedStatus] = useState<{
    passed: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    setDatasetMode(data.datasetMode);
    setRawDraft(initialRawList.join(', '));
    setDiscreteDrafts(
      initialDiscreteList.map((e) => ({
        value: String(e.value),
        freq: String(e.freq),
      })),
    );
    setGroupedDrafts(
      initialGroupedList.map((g) => ({
        lower: String(g.lower),
        upper: String(g.upper),
        freq: String(g.freq),
      })),
    );
    setAttemptCount(0);
    setExplored(false);
    setCheckedStatus(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);

  const parsedState = useMemo((): {
    input: DispersionInput | null;
    error: string | null;
  } => {
    if (datasetMode === 'raw') {
      const res = parseRawValues(rawDraft);
      if (!res.ok) return { input: null, error: res.error };
      return { input: { kind: 'raw', values: res.values }, error: null };
    }
    if (datasetMode === 'discrete') {
      const entries: DispersionDiscreteEntry[] = [];
      for (const row of discreteDrafts) {
        const val = parseFiniteNumber(row.value);
        if (!val.ok) {
          return { input: null, error: 'يجب أن تكون كل قيمة في الجدول عددًا حقيقيًا صالحًا.' };
        }
        const freq = parseNonNegativeInt(row.freq);
        if (!freq.ok) {
          return {
            input: null,
            error: 'يجب أن يكون التكرار عددًا صحيحًا غير سالب (0 أو أكثر).',
          };
        }
        entries.push({ value: val.value, freq: freq.value });
      }
      return { input: { kind: 'discrete', entries }, error: null };
    }
    const groups: DispersionGroupedEntry[] = [];
    for (const row of groupedDrafts) {
      const lower = parseFiniteNumber(row.lower);
      const upper = parseFiniteNumber(row.upper);
      if (!lower.ok || !upper.ok) {
        return {
          input: null,
          error: 'يجب أن تكون حدود المجموعات أعدادًا حقيقية صالحة.',
        };
      }
      const freq = parseNonNegativeInt(row.freq);
      if (!freq.ok) {
        return {
          input: null,
          error: 'يجب أن يكون التكرار عددًا صحيحًا غير سالب (0 أو أكثر).',
        };
      }
      groups.push({ lower: lower.value, upper: upper.value, freq: freq.value });
    }
    return { input: { kind: 'grouped', groups }, error: null };
  }, [datasetMode, rawDraft, discreteDrafts, groupedDrafts]);

  const metrics = useMemo(() => {
    if (!parsedState.input) {
      return null;
    }
    return computeDispersionMetrics(parsedState.input);
  }, [parsedState.input]);

  if (!isValidDispersionLabData(data)) {
    return null;
  }

  const displayError =
    parsedState.error ?? (metrics && !metrics.valid ? metrics.error ?? null : null);

  const markExplored = () => {
    setCheckedStatus(null);
    if (!data.targetChallenge && !explored) {
      setExplored(true);
      onAttempt?.(tileId, 'interactiveSim', true, 1);
    }
  };

  const handleReset = () => {
    setDatasetMode(data.datasetMode);
    setRawDraft(initialRawList.join(', '));
    setDiscreteDrafts(
      initialDiscreteList.map((e) => ({
        value: String(e.value),
        freq: String(e.freq),
      })),
    );
    setGroupedDrafts(
      initialGroupedList.map((g) => ({
        lower: String(g.lower),
        upper: String(g.upper),
        freq: String(g.freq),
      })),
    );
    setCheckedStatus(null);
  };

  const handleCheck = () => {
    if (!data.targetChallenge) return;
    const ch = data.targetChallenge;
    const nextAttempt = attemptCount + 1;
    setAttemptCount(nextAttempt);

    if (!metrics || !metrics.valid) {
      setCheckedStatus({
        passed: false,
        message: displayError ?? 'تحقق من صحة البيانات والتكرارات قبل الفحص.',
      });
      onAttempt?.(
        tileId,
        'interactiveSim',
        false,
        nextAttempt,
        'dispersion_target_mismatch',
      );
      return;
    }

    const tolerance = ch.tolerance ?? 0.05;
    const meanOk =
      ch.expectedMean === undefined ||
      Math.abs(metrics.mean - ch.expectedMean) <= tolerance;
    const stdOk =
      ch.expectedStdDev === undefined ||
      Math.abs(metrics.stdDev - ch.expectedStdDev) <= tolerance;
    const passed = meanOk && stdOk;

    setCheckedStatus({
      passed,
      message: passed
        ? ch.successFeedback
        : 'القيم الحالية لم تصل بعد للوسط الحسابي أو الانحراف المعياري المطلوب.',
    });
    onAttempt?.(
      tileId,
      'interactiveSim',
      passed,
      nextAttempt,
      passed ? undefined : 'dispersion_target_mismatch',
    );
  };

  // SVG Histogram layout
  const svgW = 360;
  const svgH = 200;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 22;
  const padBottom = 38;
  const chartW = svgW - padLeft - padRight;
  const chartH = svgH - padTop - padBottom;
  const bins = metrics && metrics.valid ? metrics.bins : [];
  const maxFreq = bins.reduce((m, b) => Math.max(m, b.freq), 1);
  const slotW = bins.length > 0 ? chartW / bins.length : chartW;
  const barW = Math.max(12, Math.min(48, slotW * 0.72));

  return (
    <section
      dir="rtl"
      className={`rounded-xl border border-[#E2ECE9] bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F1EE] px-3 py-1 text-xs font-bold text-[#006E5A]">
          <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>مختبر التشتت والانحراف المعياري</span>
        </span>
        <div className="flex items-center gap-2">
          {explored && !data.targetChallenge && (
            <span className="text-xs font-bold text-[#006E5A]">تمت التجربة ✓</span>
          )}
          <ResetButton onClick={handleReset} />
        </div>
      </div>

      {data.title && (
        <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">
          <InlineFormulaText text={data.title} />
        </h3>
      )}

      <p className="text-base font-bold leading-relaxed text-[#163A3A]">
        <InlineFormulaText text={data.prompt} />
      </p>

      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="نوع التوزيع الإحصائي"
      >
        {(['raw', 'discrete', 'grouped'] as DispersionDatasetMode[]).map((mode) => {
          const active = datasetMode === mode;
          return (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setDatasetMode(mode);
                markExplored();
              }}
              className={`min-h-[40px] rounded-lg border px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A] ${
                active
                  ? 'border-[#006E5A] bg-[#006E5A] text-white'
                  : 'border-[#E2ECE9] bg-[#F6FAF9] text-[#163A3A] hover:border-[#006E5A]'
              }`}
            >
              {DATASET_MODE_LABELS[mode]}
            </button>
          );
        })}
      </div>

      {/* Editable data input section */}
      {datasetMode === 'raw' && (
        <div className="rounded-xl border border-[#E2ECE9] bg-[#F6FAF9] p-3.5 space-y-2">
          <label
            htmlFor={`${tileId}-raw-values`}
            className="block text-sm font-bold text-[#163A3A]"
          >
            القيم المفردة {data.unitLabel ? `(${data.unitLabel})` : ''}
          </label>
          <input
            id={`${tileId}-raw-values`}
            type="text"
            dir="ltr"
            aria-label="أدخل القيم المفصولة بفواصل"
            value={rawDraft}
            onChange={(e) => {
              setRawDraft(e.target.value);
              markExplored();
            }}
            className="min-h-[44px] w-full rounded-lg border border-[#E2ECE9] bg-white px-3 py-2 font-mono text-sm text-[#163A3A] focus:border-[#006E5A] focus:outline-none focus:ring-2 focus:ring-[#006E5A]/25"
          />
          <p className="text-xs text-[#3B5A58]">افصل بين القيم بفاصلة أو مسافة.</p>
        </div>
      )}

      {datasetMode === 'discrete' && (
        <div className="overflow-x-auto rounded-xl border border-[#E2ECE9]">
          <table className="w-full text-sm">
            <thead className="bg-[#F6FAF9] text-[#163A3A]">
              <tr>
                <th className="px-3 py-2.5 text-right font-bold">القيمة (x)</th>
                <th className="px-3 py-2.5 text-right font-bold">التكرار (f)</th>
                <th className="px-3 py-2.5 text-center font-bold" dir="ltr">
                  f × x
                </th>
                <th className="px-3 py-2.5 text-center font-bold" dir="ltr">
                  f(x - x̄)²
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2ECE9] bg-white">
              {discreteDrafts.map((row, idx) => {
                const valParsed = parseFiniteNumber(row.value);
                const freqParsed = parseNonNegativeInt(row.freq);
                const rowFx =
                  valParsed.ok && freqParsed.ok ? valParsed.value * freqParsed.value : null;
                const rowFreqDiffSq =
                  metrics?.valid && valParsed.ok && freqParsed.ok
                    ? freqParsed.value * (valParsed.value - metrics.mean) ** 2
                    : null;
                return (
                  <tr key={`disc-${idx}`}>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        dir="ltr"
                        aria-label={`قيمة الصف ${idx + 1}`}
                        value={row.value}
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          setDiscreteDrafts((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, value: nextVal } : item,
                            ),
                          );
                          markExplored();
                        }}
                        className="min-h-[40px] w-24 rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] px-2 font-mono text-sm text-[#163A3A]"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        dir="ltr"
                        min={0}
                        step={1}
                        inputMode="numeric"
                        aria-label={`تكرار الصف ${idx + 1}`}
                        value={row.freq}
                        onChange={(e) => {
                          const nextFreq = e.target.value;
                          setDiscreteDrafts((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, freq: nextFreq } : item,
                            ),
                          );
                          markExplored();
                        }}
                        className="min-h-[40px] w-20 rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] px-2 font-mono text-sm text-[#163A3A]"
                      />
                    </td>
                    <td
                      dir="ltr"
                      className="px-3 py-2 text-center font-mono text-xs text-[#3B5A58] tabular-nums"
                    >
                      {formatNum(rowFx)}
                    </td>
                    <td
                      dir="ltr"
                      className="px-3 py-2 text-center font-mono text-xs text-[#3B5A58] tabular-nums"
                    >
                      {formatNum(rowFreqDiffSq)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {datasetMode === 'grouped' && (
        <div className="space-y-2">
          <h4 className="text-sm font-bold text-[#163A3A]">المجموعات</h4>
          <div className="overflow-x-auto rounded-xl border border-[#E2ECE9]">
            <table className="w-full text-sm">
              <caption className="sr-only">جدول التوزيع التكراري للمجموعات</caption>
              <thead className="bg-[#F6FAF9] text-[#163A3A]">
                <tr>
                  <th className="px-2.5 py-2.5 text-right font-bold">الحد الأدنى</th>
                  <th className="px-2.5 py-2.5 text-right font-bold">الحد الأعلى</th>
                  <th className="px-2.5 py-2.5 text-center font-bold">المركز (x)</th>
                  <th className="px-2.5 py-2.5 text-right font-bold">التكرار (f)</th>
                  <th className="px-2.5 py-2.5 text-center font-bold" dir="ltr">
                    f × x
                  </th>
                  <th className="px-2.5 py-2.5 text-center font-bold" dir="ltr">
                    f(x - x̄)²
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2ECE9] bg-white">
                {groupedDrafts.map((row, idx) => {
                  const lowerParsed = parseFiniteNumber(row.lower);
                  const upperParsed = parseFiniteNumber(row.upper);
                  const midpoint =
                    lowerParsed.ok && upperParsed.ok && upperParsed.value > lowerParsed.value
                      ? (lowerParsed.value + upperParsed.value) / 2
                      : null;
                  const freqParsed = parseNonNegativeInt(row.freq);
                  const rowFx =
                    midpoint !== null && freqParsed.ok ? midpoint * freqParsed.value : null;
                  const rowFreqDiffSq =
                    metrics?.valid && midpoint !== null && freqParsed.ok
                      ? freqParsed.value * (midpoint - metrics.mean) ** 2
                      : null;
                  return (
                    <tr key={`grp-${idx}`}>
                      <td className="px-2.5 py-2">
                        <input
                          type="number"
                          dir="ltr"
                          aria-label={`الحد الأدنى للمجموعة ${idx + 1}`}
                          value={row.lower}
                          onChange={(e) => {
                            const nextVal = e.target.value;
                            setGroupedDrafts((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, lower: nextVal } : item,
                              ),
                            );
                            markExplored();
                          }}
                          className="min-h-[40px] w-20 rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] px-2 font-mono text-sm text-[#163A3A]"
                        />
                      </td>
                      <td className="px-2.5 py-2">
                        <input
                          type="number"
                          dir="ltr"
                          aria-label={`الحد الأعلى للمجموعة ${idx + 1}`}
                          value={row.upper}
                          onChange={(e) => {
                            const nextVal = e.target.value;
                            setGroupedDrafts((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, upper: nextVal } : item,
                              ),
                            );
                            markExplored();
                          }}
                          className="min-h-[40px] w-20 rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] px-2 font-mono text-sm text-[#163A3A]"
                        />
                      </td>
                      <td
                        dir="ltr"
                        className="px-2.5 py-2 text-center font-mono text-xs font-bold text-[#006E5A] tabular-nums"
                      >
                        {formatNum(midpoint)}
                      </td>
                      <td className="px-2.5 py-2">
                        <input
                          type="number"
                          dir="ltr"
                          min={0}
                          step={1}
                          inputMode="numeric"
                          aria-label={`تكرار المجموعة ${idx + 1}`}
                          value={row.freq}
                          onChange={(e) => {
                            const nextFreq = e.target.value;
                            setGroupedDrafts((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, freq: nextFreq } : item,
                              ),
                            );
                            markExplored();
                          }}
                          className="min-h-[40px] w-20 rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] px-2 font-mono text-sm text-[#163A3A]"
                        />
                      </td>
                      <td
                        dir="ltr"
                        className="px-2.5 py-2 text-center font-mono text-xs text-[#3B5A58] tabular-nums"
                      >
                        {formatNum(rowFx)}
                      </td>
                      <td
                        dir="ltr"
                        className="px-2.5 py-2 text-center font-mono text-xs text-[#3B5A58] tabular-nums"
                      >
                        {formatNum(rowFreqDiffSq)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {displayError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[#B91C3C]/40 bg-[#FBEAEC] p-3.5 text-sm font-bold text-[#B91C3C]"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{displayError}</span>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-2.5 text-center">
          <p className="text-xs font-bold text-[#3B5A58]">الوسط الحسابي</p>
          <p
            data-testid="dispersion-mean"
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="mt-1 font-mono text-sm font-bold text-[#006E5A] tabular-nums"
          >
            {metrics?.valid ? formatNum(metrics.mean) : '—'}
          </p>
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-2.5 text-center">
          <p className="text-xs font-bold text-[#3B5A58]">الانحراف المعياري</p>
          <p
            data-testid="dispersion-stddev"
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="mt-1 font-mono text-sm font-bold text-[#B91C3C] tabular-nums"
          >
            {metrics?.valid ? formatNum(metrics.stdDev) : '—'}
          </p>
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-2.5 text-center">
          <p className="text-xs font-bold text-[#3B5A58]">التباين (σ²)</p>
          <p
            data-testid="dispersion-variance"
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="mt-1 font-mono text-sm font-bold text-[#163A3A] tabular-nums"
          >
            {metrics?.valid ? formatNum(metrics.variance) : '—'}
          </p>
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-2.5 text-center">
          <p className="text-xs font-bold text-[#3B5A58]">المدى</p>
          <p
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="mt-1 font-mono text-sm font-bold text-[#163A3A] tabular-nums"
          >
            {metrics?.valid ? formatNum(metrics.range) : '—'}
          </p>
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-white p-2 text-center">
          <p className="text-[11px] font-bold text-[#3B5A58]">الوسيط</p>
          <p dir="ltr" className="font-mono text-xs font-bold text-[#163A3A] tabular-nums">
            {metrics?.valid ? formatNum(metrics.median) : '—'}
          </p>
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-white p-2 text-center">
          <p className="text-[11px] font-bold text-[#3B5A58]">المنوال</p>
          <p dir="ltr" className="font-mono text-xs font-bold text-[#163A3A] tabular-nums">
            {metrics?.valid
              ? metrics.mode === null
                ? 'لا يوجد'
                : formatNum(metrics.mode)
              : '—'}
          </p>
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-white p-2 text-center">
          <p className="text-[11px] font-bold text-[#3B5A58]">المدى الربيعي (IQR)</p>
          <p dir="ltr" className="font-mono text-xs font-bold text-[#163A3A] tabular-nums">
            {metrics?.valid ? formatNum(metrics.iqr) : '—'}
          </p>
        </div>

        <div className="rounded-lg border border-[#E2ECE9] bg-white p-2 text-center">
          <p className="text-[11px] font-bold text-[#3B5A58]">مجموع التكرارات (n)</p>
          <p dir="ltr" className="font-mono text-xs font-bold text-[#006E5A] tabular-nums">
            {metrics?.valid ? metrics.n : '—'}
          </p>
        </div>
      </div>

      {/* SVG Histogram */}
      <div className="rounded-xl border border-[#E2ECE9] bg-white p-2.5" dir="ltr">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="h-52 w-full"
          role="img"
          aria-label={
            metrics?.valid
              ? `مدرج تكراري يوضح توزيع ${metrics.n} مشاهدة`
              : 'مدرج تكراري غير متاح حاليًا بسبب خطأ في البيانات'
          }
        >
          <title>مدرج تكراري لتوزيع البيانات والتكرارات</title>
          <rect
            x={padLeft}
            y={padTop}
            width={chartW}
            height={chartH}
            fill="#F6FAF9"
            stroke="#E2ECE9"
            strokeWidth="1"
          />
          <line
            x1={padLeft}
            y1={padTop + chartH}
            x2={padLeft + chartW}
            y2={padTop + chartH}
            stroke="#163A3A"
            strokeWidth="1.5"
          />
          <line
            x1={padLeft}
            y1={padTop}
            x2={padLeft}
            y2={padTop + chartH}
            stroke="#163A3A"
            strokeWidth="1.5"
          />

          {bins.length > 0 ? (
            bins.map((bin, idx) => {
              const height = Math.max(0, (bin.freq / maxFreq) * (chartH - 12));
              const centerX = padLeft + slotW * idx + slotW / 2;
              const rectX = centerX - barW / 2;
              const rectY = padTop + chartH - height;
              return (
                <g key={`bin-${bin.label}-${idx}`}>
                  <rect
                    data-testid="dispersion-bar"
                    x={rectX}
                    y={rectY}
                    width={barW}
                    height={height}
                    rx="3"
                    fill="#006E5A"
                    opacity="0.9"
                  />
                  <text
                    x={centerX}
                    y={Math.max(padTop + 10, rectY - 5)}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="bold"
                    fill="#163A3A"
                    fontFamily="monospace"
                  >
                    {bin.freq}
                  </text>
                  <text
                    x={centerX}
                    y={padTop + chartH + 16}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#3B5A58"
                    fontFamily="monospace"
                  >
                    {bin.label}
                  </text>
                </g>
              );
            })
          ) : (
            <text
              x={padLeft + chartW / 2}
              y={padTop + chartH / 2}
              textAnchor="middle"
              fontSize="12"
              fill="#B91C3C"
            >
              لا توجد بيانات صالحة للرسم
            </text>
          )}
        </svg>
      </div>

      {data.targetChallenge && (
        <div className="space-y-3 rounded-xl border border-[#006E5A]/30 bg-[#E5F1EE]/60 p-4">
          <p className="text-sm sm:text-base font-bold text-[#163A3A]">
            <InlineFormulaText text={data.targetChallenge.prompt} />
          </p>
          <button
            type="button"
            onClick={handleCheck}
            className="min-h-[48px] w-full rounded-lg bg-[#006E5A] px-4 text-base font-bold text-white hover:bg-[#007a66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006E5A]"
          >
            تحقق من النتائج
          </button>
          {checkedStatus && <ChallengeFeedbackBanner status={checkedStatus} />}
        </div>
      )}
    </section>
  );
}
