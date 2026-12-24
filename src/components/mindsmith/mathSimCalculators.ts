import type {
  DispersionDiscreteEntry,
  DispersionGroupedEntry,
} from '@/types/curriculum';

const QUADRATIC_EPS = 1e-9;
const LINE_RELATION_EPS = 1e-6;
const SPECIAL_ANGLE_EPS = 1e-9;
const QUADRATIC_SAMPLE_COUNT = 41;

function cleanZero(value: number): number {
  return Math.abs(value) < 1e-12 ? 0 : value;
}

export function getDecimalPrecision(value: number): number {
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

export function pickFractionalStep(values: Array<number | undefined>): number {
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
  return Math.pow(10, -Math.min(maxPrec, 10));
}

export interface QuadraticSamplePoint {
  x: number;
  y: number;
}

export interface QuadraticMetrics {
  isDegenerate: boolean;
  vertex: { x: number; y: number };
  axisX: number;
  extremumKind: 'min' | 'max' | 'none';
  extremumValue: number | null;
  roots: number[];
  samples: QuadraticSamplePoint[];
}

/**
 * Computes vertex-form quadratic metrics for f(x) = a(x - h)^2 + k.
 * Treats |a| < 1e-9 (or non-finite parameters) as degenerate to avoid division by zero.
 */
export function computeQuadraticMetrics(
  a: number,
  h: number,
  k: number,
): QuadraticMetrics {
  if (!Number.isFinite(a) || !Number.isFinite(h) || !Number.isFinite(k)) {
    return {
      isDegenerate: true,
      vertex: { x: 0, y: 0 },
      axisX: 0,
      extremumKind: 'none',
      extremumValue: null,
      roots: [],
      samples: [],
    };
  }

  const safeH = cleanZero(h);
  const safeK = cleanZero(k);

  if (Math.abs(a) < QUADRATIC_EPS) {
    const xStart = safeH - 5;
    const step = 10 / (QUADRATIC_SAMPLE_COUNT - 1);
    const samples: QuadraticSamplePoint[] = Array.from(
      { length: QUADRATIC_SAMPLE_COUNT },
      (_, idx) => ({
        x: cleanZero(xStart + idx * step),
        y: safeK,
      }),
    );

    return {
      isDegenerate: true,
      vertex: { x: safeH, y: safeK },
      axisX: safeH,
      extremumKind: 'none',
      extremumValue: null,
      roots: [],
      samples,
    };
  }

  const rhs = -safeK / a;
  let roots: number[] = [];
  if (rhs < 0) {
    roots = [];
  } else if (Math.abs(rhs) < QUADRATIC_EPS) {
    roots = [safeH];
  } else {
    const delta = Math.sqrt(rhs);
    roots = [cleanZero(safeH - delta), cleanZero(safeH + delta)];
  }

  const halfSpan = Math.max(5, rhs > 0 ? Math.ceil(Math.sqrt(rhs)) + 2 : 5);
  const xStart = safeH - halfSpan;
  const step = (2 * halfSpan) / (QUADRATIC_SAMPLE_COUNT - 1);
  const samples: QuadraticSamplePoint[] = Array.from(
    { length: QUADRATIC_SAMPLE_COUNT },
    (_, idx) => {
      const x = cleanZero(xStart + idx * step);
      const dx = x - safeH;
      return {
        x,
        y: cleanZero(a * dx * dx + safeK),
      };
    },
  );

  return {
    isDegenerate: false,
    vertex: { x: safeH, y: safeK },
    axisX: safeH,
    extremumKind: a > 0 ? 'min' : 'max',
    extremumValue: safeK,
    roots,
    samples,
  };
}

export interface TrigExactLabels {
  sin: string;
  cos: string;
  tan: string;
}

export interface TrigMetrics {
  angleDeg: number;
  opposite: number;
  adjacent: number;
  hypotenuse: number;
  sin: number;
  cos: number;
  tan: number;
  exactLabels?: TrigExactLabels;
}

function getSpecialTrigLabels(angleDeg: number): TrigExactLabels | undefined {
  if (Math.abs(angleDeg - 30) <= SPECIAL_ANGLE_EPS) {
    return { sin: '1/2', cos: '√3/2', tan: '1/√3' };
  }
  if (Math.abs(angleDeg - 45) <= SPECIAL_ANGLE_EPS) {
    return { sin: '1/√2', cos: '1/√2', tan: '1' };
  }
  if (Math.abs(angleDeg - 60) <= SPECIAL_ANGLE_EPS) {
    return { sin: '√3/2', cos: '1/2', tan: '√3' };
  }
  return undefined;
}

/**
 * Computes right-triangle side lengths and trigonometric ratios.
 * Clamps acute angle to [1, 89] degrees and guards non-positive/non-finite adjacent lengths.
 */
export function computeTrigMetrics(angleDeg: number, adjacent: number): TrigMetrics {
  const safeAngle = Number.isFinite(angleDeg)
    ? Math.min(89, Math.max(1, angleDeg))
    : 45;
  const safeAdjacent = Number.isFinite(adjacent) && adjacent > 0 ? adjacent : 1;

  const rad = (safeAngle * Math.PI) / 180;
  const sin = Math.sin(rad);
  const cos = Math.cos(rad);
  const tan = Math.tan(rad);
  const opposite = safeAdjacent * tan;
  const hypotenuse = safeAdjacent / cos;
  const exactLabels = getSpecialTrigLabels(safeAngle);

  return {
    angleDeg: safeAngle,
    opposite,
    adjacent: safeAdjacent,
    hypotenuse,
    sin,
    cos,
    tan,
    ...(exactLabels ? { exactLabels } : {}),
  };
}

export type LinePairRelation =
  | 'coincident'
  | 'parallel'
  | 'perpendicular'
  | 'intersecting';

/**
 * Classifies the relationship between y = m1*x + c1 and y = m2*x + c2.
 * Supports vertical lines encoded as ±Infinity slopes (with c representing x-intercept).
 */
export function classifyLinePair(
  m1: number,
  c1: number,
  m2: number,
  c2: number,
  eps: number = LINE_RELATION_EPS,
): LinePairRelation {
  if (
    Number.isNaN(m1) ||
    Number.isNaN(c1) ||
    Number.isNaN(m2) ||
    Number.isNaN(c2) ||
    !Number.isFinite(eps) ||
    eps < 0
  ) {
    return 'intersecting';
  }

  const isVertical1 = !Number.isFinite(m1);
  const isVertical2 = !Number.isFinite(m2);

  if (isVertical1 && isVertical2) {
    return Math.abs(c1 - c2) <= eps ? 'coincident' : 'parallel';
  }
  if (isVertical1) {
    return Math.abs(m2) <= eps ? 'perpendicular' : 'intersecting';
  }
  if (isVertical2) {
    return Math.abs(m1) <= eps ? 'perpendicular' : 'intersecting';
  }

  if (Math.abs(m1 - m2) <= eps) {
    return Math.abs(c1 - c2) <= eps ? 'coincident' : 'parallel';
  }
  if (Math.abs(m1 * m2 + 1) <= eps) {
    return 'perpendicular';
  }
  return 'intersecting';
}

export type DispersionInput =
  | { kind: 'raw'; values: number[] }
  | { kind: 'discrete'; entries: DispersionDiscreteEntry[] }
  | { kind: 'grouped'; groups: DispersionGroupedEntry[] };

export interface DispersionRow {
  label: string;
  x: number;
  freq: number;
  fx: number;
  diff: number;
  diffSq: number;
  freqDiffSq: number;
}

export interface DispersionBin {
  label: string;
  lower?: number;
  upper?: number;
  midpoint: number;
  freq: number;
}

export interface DispersionMetrics {
  valid: boolean;
  error?: string;
  n: number;
  mean: number;
  median: number;
  mode: number | null;
  range: number;
  q1: number;
  q3: number;
  iqr: number;
  variance: number;
  stdDev: number;
  rows: DispersionRow[];
  bins: DispersionBin[];
}

function invalidDispersion(error: string): DispersionMetrics {
  return {
    valid: false,
    error,
    n: 0,
    mean: 0,
    median: 0,
    mode: null,
    range: 0,
    q1: 0,
    q3: 0,
    iqr: 0,
    variance: 0,
    stdDev: 0,
    rows: [],
    bins: [],
  };
}

interface NormalizedBucket {
  label: string;
  x: number;
  freq: number;
  lower?: number;
  upper?: number;
}

function computeWeightedMedian(
  activeBuckets: readonly NormalizedBucket[],
  startRank: number,
  endRank: number,
): number {
  const valueAtRank = (targetRank: number): number => {
    let cumulative = 0;
    for (const bucket of activeBuckets) {
      cumulative += bucket.freq;
      if (cumulative >= targetRank) {
        return bucket.x;
      }
    }
    return activeBuckets[activeBuckets.length - 1].x;
  };

  const len = endRank - startRank + 1;
  if (len % 2 === 1) {
    return valueAtRank(startRank + (len - 1) / 2);
  }
  const left = valueAtRank(startRank + len / 2 - 1);
  const right = valueAtRank(startRank + len / 2);
  return (left + right) / 2;
}

/**
 * Computes dispersion metrics using population variance σ^2 = Σ f(x - x̄)^2 / Σ f,
 * matching the Egyptian Prep 3 curriculum textbook (p. 98 / PDF p. 103).
 */
export function computeDispersionMetrics(input: DispersionInput): DispersionMetrics {
  if (!input || typeof input !== 'object') {
    return invalidDispersion('بيانات التوزيع غير صالحة.');
  }

  let buckets: NormalizedBucket[] = [];

  if (input.kind === 'raw') {
    if (!Array.isArray(input.values) || input.values.length === 0) {
      return invalidDispersion('أدخل قيمة واحدة على الأقل لحساب مقاييس التشتت.');
    }
    const counts = new Map<number, number>();
    for (const rawVal of input.values) {
      if (typeof rawVal !== 'number' || !Number.isFinite(rawVal)) {
        return invalidDispersion('يجب أن تكون جميع القيم أعدادًا حقيقية منتهية.');
      }
      const val = cleanZero(rawVal);
      counts.set(val, (counts.get(val) ?? 0) + 1);
    }
    buckets = Array.from(counts.entries())
      .sort(([a], [b]) => a - b)
      .map(([x, freq]) => ({ label: String(x), x, freq }));
  } else if (input.kind === 'discrete') {
    if (!Array.isArray(input.entries) || input.entries.length === 0) {
      return invalidDispersion('أضف صفًا واحدًا على الأقل في جدول القيم والتكرارات.');
    }
    const counts = new Map<number, number>();
    for (const entry of input.entries) {
      if (
        !entry ||
        typeof entry.value !== 'number' ||
        !Number.isFinite(entry.value) ||
        typeof entry.freq !== 'number' ||
        !Number.isFinite(entry.freq) ||
        !Number.isInteger(entry.freq) ||
        entry.freq < 0
      ) {
        return invalidDispersion('تحقق من أن كل قيمة منتهية وكل تكرار عدد صحيح غير سالب.');
      }
      const val = cleanZero(entry.value);
      counts.set(val, (counts.get(val) ?? 0) + entry.freq);
    }
    buckets = Array.from(counts.entries())
      .sort(([a], [b]) => a - b)
      .map(([x, freq]) => ({ label: String(x), x, freq }));
  } else if (input.kind === 'grouped') {
    if (!Array.isArray(input.groups) || input.groups.length === 0) {
      return invalidDispersion('أضف مجموعة واحدة على الأقل لحساب التشتت للتوزيع التكراري.');
    }
    const parsed: NormalizedBucket[] = [];
    for (const group of input.groups) {
      if (
        !group ||
        typeof group.lower !== 'number' ||
        !Number.isFinite(group.lower) ||
        typeof group.upper !== 'number' ||
        !Number.isFinite(group.upper) ||
        typeof group.freq !== 'number' ||
        !Number.isFinite(group.freq) ||
        !Number.isInteger(group.freq) ||
        group.freq < 0
      ) {
        return invalidDispersion('تحقق من حدود المجموعات والتكرارات (قيم منتهية وتكرارات أعداد صحيحة غير سالبة).');
      }
      if (group.upper <= group.lower) {
        return invalidDispersion('يجب أن يكون الحد الأعلى لكل مجموعة أكبر من حدها الأدنى.');
      }
      parsed.push({
        label: `${group.lower}–${group.upper}`,
        lower: group.lower,
        upper: group.upper,
        x: (group.lower + group.upper) / 2,
        freq: group.freq,
      });
    }
    buckets = parsed.sort(
      (a, b) => (a.lower ?? a.x) - (b.lower ?? b.x) || (a.upper ?? a.x) - (b.upper ?? b.x),
    );
  } else {
    return invalidDispersion('نوع مجموعة البيانات غير مدعوم.');
  }

  const n = buckets.reduce((sum, b) => sum + b.freq, 0);
  if (!Number.isFinite(n) || n <= 0) {
    return invalidDispersion('مجموع التكرارات يجب أن يكون أكبر من صفر.');
  }

  const activeBuckets = buckets.filter((b) => b.freq > 0);
  const sumFx = buckets.reduce((sum, b) => sum + b.freq * b.x, 0);
  const mean = sumFx / n;

  const rows: DispersionRow[] = buckets.map((b) => {
    const fx = b.freq * b.x;
    const diff = b.x - mean;
    const diffSq = diff * diff;
    const freqDiffSq = b.freq * diffSq;
    return {
      label: b.label,
      x: b.x,
      freq: b.freq,
      fx,
      diff,
      diffSq,
      freqDiffSq,
    };
  });

  const bins: DispersionBin[] = buckets.map((b) => ({
    label: b.label,
    ...(b.lower !== undefined ? { lower: b.lower } : {}),
    ...(b.upper !== undefined ? { upper: b.upper } : {}),
    midpoint: b.x,
    freq: b.freq,
  }));

  const variance = rows.reduce((sum, r) => sum + r.freqDiffSq, 0) / n;
  const stdDev = Math.sqrt(Math.max(0, variance));

  const range =
    input.kind === 'grouped'
      ? Math.max(...activeBuckets.map((b) => b.upper ?? b.x)) -
        Math.min(...activeBuckets.map((b) => b.lower ?? b.x))
      : activeBuckets[activeBuckets.length - 1].x - activeBuckets[0].x;

  let maxFreq = -1;
  let maxFreqCount = 0;
  let modeBucket = activeBuckets[0];
  for (const bucket of activeBuckets) {
    if (bucket.freq > maxFreq) {
      maxFreq = bucket.freq;
      maxFreqCount = 1;
      modeBucket = bucket;
    } else if (bucket.freq === maxFreq) {
      maxFreqCount += 1;
    }
  }
  const mode = maxFreqCount === 1 ? modeBucket.x : null;

  const median = computeWeightedMedian(activeBuckets, 1, n);
  let q1 = activeBuckets[0].x;
  let q3 = activeBuckets[activeBuckets.length - 1].x;
  if (n === 1) {
    q1 = median;
    q3 = median;
  } else if (n % 2 === 0) {
    const half = Math.floor(n / 2);
    q1 = computeWeightedMedian(activeBuckets, 1, half);
    q3 = computeWeightedMedian(activeBuckets, half + 1, n);
  } else {
    const lowerEnd = Math.floor((n - 1) / 2);
    const upperStart = Math.floor((n + 3) / 2);
    q1 = computeWeightedMedian(activeBuckets, 1, lowerEnd);
    q3 = computeWeightedMedian(activeBuckets, upperStart, n);
  }
  const iqr = q3 - q1;

  if (
    !Number.isFinite(mean) ||
    !Number.isFinite(variance) ||
    !Number.isFinite(stdDev) ||
    !Number.isFinite(median) ||
    !Number.isFinite(range) ||
    !Number.isFinite(q1) ||
    !Number.isFinite(q3) ||
    !Number.isFinite(iqr)
  ) {
    return invalidDispersion('تجاوزت القيم المدخلة الحد العددي المسموح للحساب الدقيق.');
  }

  return {
    valid: true,
    n,
    mean,
    median,
    mode,
    range,
    q1,
    q3,
    iqr,
    variance,
    stdDev,
    rows,
    bins,
  };
}
