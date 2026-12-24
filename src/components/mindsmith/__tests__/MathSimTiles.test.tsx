import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import {
  isValidDispersionLabData,
  isValidLineSlopeData,
  isValidQuadraticExplorerData,
  isValidTrigTriangleData,
  isValidWorkedExampleData,
  validateDispersionLabData,
  validateLessonTile,
  validateLineSlopeData,
  validateQuadraticExplorerData,
  validateTrigTriangleData,
  validateWorkedExampleData,
} from '@/content/validation';
import { VALID_BLOCK_TYPES, isTrackedTile } from '@/lib/storage/progress';
import type {
  InteractiveDispersionLabData,
  InteractiveLineSlopeData,
  InteractiveQuadraticExplorerData,
  InteractiveTrigTriangleData,
  LessonTile,
  WorkedExampleTileData,
} from '@/types/curriculum';
import { LessonTileRenderer } from '../LessonTileRenderer';
import { WorkedExampleTileView } from '../WorkedExampleTileView';
import {
  classifyLinePair,
  computeDispersionMetrics,
  computeQuadraticMetrics,
  computeTrigMetrics,
} from '../mathSimCalculators';

const BANNED_TERM_RE =
  /(?:\u0627\u0644)?\u0637\u0627\u0644\u0628(?:\u0629|\u0627\u062a)?|(?:\u0627\u0644)?\u0637\u0644\u0627\u0628|\u062a\u0644\u0645\u064a\u0630/;

const VALID_WORKED_EXAMPLE_DATA: WorkedExampleTileData = {
  title: 'تبسيط قوى الأسس الصحيحة',
  problem: 'أوجد قيمة المقدار $(2^3)^4 \\div 2^{10}$ في أبسط صورة.',
  given: ['الأساس مشترك وهو $2$', 'الأسس أعداد صحيحة موجبة'],
  steps: [
    {
      id: 'step-1',
      label: 'الخطوة ١: طبّق قانون قوة القوة',
      formula: '$(2^3)^4 = 2^{3 \\times 4} = 2^{12}$',
      justification: 'عند رفع قوة إلى أس آخر نحتفظ بالأساس ونضرب الأسّين.',
    },
    {
      id: 'step-2',
      label: 'الخطوة ٢: طبّق قانون قسمة القوى ذات الأساس المتساوي',
      formula: '$2^{12} \\div 2^{10} = 2^{12 - 10} = 2^2$',
      justification: 'عند قسمة قوتين لهما نفس الأساس نطرح أس المقسوم عليه من أس المقسوم.',
    },
    {
      id: 'step-3',
      label: 'الخطوة ٣: احسب الناتج العددي النهائي',
      justification: 'بضرب العدد $2$ في نفسه مرتين نحصل على الناتج النهائي.',
    },
  ],
  finalAnswer: '$2^2 = 4$',
  checkNote: 'تحقق: $(8)^4 = 4096$ و$2^{10} = 1024$، إذن $4096 \\div 1024 = 4$.',
};

describe('workedExample Tile Validation & Rendering', () => {
  afterEach(() => {
    cleanup();
  });

  it('validates valid workedExample data and registers it as display-only', () => {
    const tile: LessonTile = {
      id: 'we-1',
      type: 'workedExample',
      data: VALID_WORKED_EXAMPLE_DATA,
    };

    expect(validateWorkedExampleData(VALID_WORKED_EXAMPLE_DATA)).toEqual([]);
    expect(isValidWorkedExampleData(VALID_WORKED_EXAMPLE_DATA)).toBe(true);
    expect(validateLessonTile(tile)).toEqual([]);
    expect(VALID_BLOCK_TYPES.has('workedExample')).toBe(true);
    expect(isTrackedTile(tile)).toBe(false);
  });

  it('rejects empty steps, duplicate step ids, empty fields, and trackProgress overrides', () => {
    const emptySteps = {
      ...VALID_WORKED_EXAMPLE_DATA,
      steps: [],
    } as unknown as WorkedExampleTileData;
    expect(validateWorkedExampleData(emptySteps).length).toBeGreaterThan(0);
    expect(isValidWorkedExampleData(emptySteps)).toBe(false);

    const duplicateIds: WorkedExampleTileData = {
      ...VALID_WORKED_EXAMPLE_DATA,
      steps: [
        { id: 'dup', label: 'خطوة ١', justification: 'تبرير أول' },
        { id: 'dup', label: 'خطوة ٢', justification: 'تبرير ثانٍ' },
      ],
    };
    expect(validateWorkedExampleData(duplicateIds).some((e) => e.includes('dup'))).toBe(true);

    const blankStepFields: WorkedExampleTileData = {
      ...VALID_WORKED_EXAMPLE_DATA,
      steps: [{ id: 's1', label: '   ', justification: '' }],
    };
    expect(validateWorkedExampleData(blankStepFields).length).toBeGreaterThanOrEqual(2);

    const emptyProblem: WorkedExampleTileData = {
      ...VALID_WORKED_EXAMPLE_DATA,
      problem: '   ',
    };
    expect(validateWorkedExampleData(emptyProblem).length).toBeGreaterThan(0);

    const emptyFinalAnswer: WorkedExampleTileData = {
      ...VALID_WORKED_EXAMPLE_DATA,
      finalAnswer: '',
    };
    expect(validateWorkedExampleData(emptyFinalAnswer).length).toBeGreaterThan(0);

    const badTrackProgressTrue = {
      id: 'we-bad-true',
      type: 'workedExample',
      trackProgress: true,
      data: VALID_WORKED_EXAMPLE_DATA,
    } as unknown as LessonTile;
    expect(
      validateLessonTile(badTrackProgressTrue).some((e) => e.includes('trackProgress')),
    ).toBe(true);

    const badTrackProgressFalse = {
      id: 'we-bad-false',
      type: 'workedExample',
      trackProgress: false,
      data: VALID_WORKED_EXAMPLE_DATA,
    } as unknown as LessonTile;
    expect(
      validateLessonTile(badTrackProgressFalse).some((e) => e.includes('trackProgress')),
    ).toBe(true);
  });

  it('renders problem, given items, numbered Arabic steps, RTL-isolated KaTeX formulas, justifications, and final answer badge with zero banned terms', () => {
    const { container } = render(
      <WorkedExampleTileView data={VALID_WORKED_EXAMPLE_DATA} />,
    );

    expect(screen.getByText('مثال محلول')).toBeInTheDocument();
    expect(screen.getByText('تبسيط قوى الأسس الصحيحة')).toBeInTheDocument();
    expect(screen.getByText('المسألة')).toBeInTheDocument();
    expect(screen.getByText('المعطيات')).toBeInTheDocument();
    expect(screen.getByText('الأسس أعداد صحيحة موجبة')).toBeInTheDocument();

    const stepList = screen.getByRole('list', { name: 'خطوات الحل' });
    const stepItems = within(stepList).getAllByRole('listitem');
    expect(stepItems).toHaveLength(3);
    expect(stepItems[0]).toHaveTextContent('١');
    expect(stepItems[0]).toHaveTextContent('الخطوة ١: طبّق قانون قوة القوة');
    expect(stepItems[0]).toHaveTextContent(
      'عند رفع قوة إلى أس آخر نحتفظ بالأساس ونضرب الأسّين.',
    );
    expect(stepItems[1]).toHaveTextContent('٢');
    expect(stepItems[2]).toHaveTextContent('٣');

    // KaTeX formulas are isolated as LTR inside the RTL container
    const formulaNodes = container.querySelectorAll('.formula-ltr');
    expect(formulaNodes.length).toBeGreaterThanOrEqual(4);
    for (const node of formulaNodes) {
      expect(node).toHaveAttribute('dir', 'ltr');
    }

    // Dedicated LTR wrapper on step formula containers
    const stepFormulaBoxes = container.querySelectorAll('[data-testid="worked-example-formula"]');
    expect(stepFormulaBoxes).toHaveLength(2);
    for (const box of stepFormulaBoxes) {
      expect(box).toHaveAttribute('dir', 'ltr');
    }

    // Final answer badge & verification note
    const finalBadge = screen.getByTestId('worked-example-final-answer');
    expect(finalBadge).toHaveTextContent('الإجابة النهائية:');
    expect(finalBadge.querySelector('.katex')).not.toBeNull();
    expect(screen.getByText('التحقق من الحل:')).toBeInTheDocument();

    // Terminology invariant: zero banned terms
    expect(container.textContent ?? '').not.toMatch(BANNED_TERM_RE);
  });

  it('omits optional sections cleanly and dispatches through LessonTileRenderer', () => {
    const minimalTile: LessonTile = {
      id: 'we-min',
      type: 'workedExample',
      data: {
        problem: 'احسب قيمة $x$ إذا كانت $x + 3 = 7$.',
        steps: [
          {
            id: 's1',
            label: 'اطرح $3$ من الطرفين',
            justification: 'للحفاظ على توازن المعادلة وعزل المجهول.',
          },
        ],
        finalAnswer: '$x = 4$',
      },
    };

    const { container } = render(
      <LessonTileRenderer
        tile={minimalTile}
        courseId="prep3-term1-math"
        lessonId="math-p3t1-u1-l1"
      />,
    );

    expect(screen.getByText('مثال محلول')).toBeInTheDocument();
    expect(screen.queryByText('المعطيات')).not.toBeInTheDocument();
    expect(screen.queryByText('التحقق من الحل:')).not.toBeInTheDocument();
    expect(container.querySelectorAll('[data-testid="worked-example-formula"]')).toHaveLength(0);
    expect(screen.getByText('للحفاظ على توازن المعادلة وعزل المجهول.')).toBeInTheDocument();
    expect(screen.getByTestId('worked-example-final-answer').querySelector('.katex')).not.toBeNull();
    expect(container.textContent ?? '').not.toMatch(BANNED_TERM_RE);
  });
});

function expectNoNaNDeep(value: unknown) {
  if (typeof value === 'number') {
    expect(Number.isNaN(value)).toBe(false);
    expect(Number.isFinite(value)).toBe(true);
  } else if (Array.isArray(value)) {
    for (const item of value) {
      expectNoNaNDeep(item);
    }
  } else if (value && typeof value === 'object') {
    for (const v of Object.values(value)) {
      expectNoNaNDeep(v);
    }
  }
}

describe('mathSimCalculators', () => {
  describe('computeQuadraticMetrics', () => {
    it('handles degenerate a = 0 without NaN or division by zero', () => {
      const res = computeQuadraticMetrics(0, 2, 1);
      expect(res.isDegenerate).toBe(true);
      expect(res.extremumKind).toBe('none');
      expect(res.extremumValue).toBeNull();
      expect(res.roots).toEqual([]);
      expect(res.vertex).toEqual({ x: 2, y: 1 });
      expect(res.axisX).toBe(2);
      expect(res.samples.length).toBeGreaterThan(0);
      expect(res.samples.every((p) => p.y === 1)).toBe(true);
      expectNoNaNDeep(res);

      // Tiny |a| below 1e-9 is treated as degenerate
      expect(computeQuadraticMetrics(1e-10, 0, 3).isDegenerate).toBe(true);
      // Non-finite input stays safe
      expect(computeQuadraticMetrics(Number.NaN, 0, 0).isDegenerate).toBe(true);
      expectNoNaNDeep(computeQuadraticMetrics(Number.NaN, 0, 0));
    });

    it('computes vertex, minimum extremum, and sorted roots for a > 0', () => {
      const res = computeQuadraticMetrics(1, 2, -1);
      expect(res.isDegenerate).toBe(false);
      expect(res.vertex).toEqual({ x: 2, y: -1 });
      expect(res.axisX).toBe(2);
      expect(res.extremumKind).toBe('min');
      expect(res.extremumValue).toBe(-1);
      expect(res.roots).toEqual([1, 3]);
      expect(res.samples.length).toBeGreaterThan(10);
      expectNoNaNDeep(res);
    });

    it('computes maximum extremum, no real roots, and repeated single root', () => {
      const noRoots = computeQuadraticMetrics(-1, 0, -2);
      expect(noRoots.extremumKind).toBe('max');
      expect(noRoots.extremumValue).toBe(-2);
      expect(noRoots.roots).toEqual([]);

      const singleRoot = computeQuadraticMetrics(2, -3, 0);
      expect(singleRoot.extremumKind).toBe('min');
      expect(singleRoot.roots).toEqual([-3]);
    });
  });

  describe('computeTrigMetrics', () => {
    it('computes special angles 30/45/60 with exact radical labels', () => {
      const t30 = computeTrigMetrics(30, 10);
      expect(t30.angleDeg).toBe(30);
      expect(t30.sin).toBeCloseTo(0.5, 6);
      expect(t30.cos).toBeCloseTo(Math.sqrt(3) / 2, 6);
      expect(t30.tan).toBeCloseTo(1 / Math.sqrt(3), 6);
      expect(t30.exactLabels).toEqual({
        sin: '1/2',
        cos: '√3/2',
        tan: '1/√3',
      });
      expect(t30.hypotenuse).toBeGreaterThan(t30.adjacent);
      expect(t30.hypotenuse).toBeGreaterThan(t30.opposite);

      const t45 = computeTrigMetrics(45, 7);
      expect(t45.exactLabels).toEqual({
        sin: '1/√2',
        cos: '1/√2',
        tan: '1',
      });
      expect(t45.opposite).toBeCloseTo(7, 6);

      const t60 = computeTrigMetrics(60, 5);
      expect(t60.exactLabels).toEqual({
        sin: '√3/2',
        cos: '1/2',
        tan: '√3',
      });
    });

    it('clamps angles to acute bounds (1..89) and guards non-positive adjacent', () => {
      const low = computeTrigMetrics(0, 10);
      expect(low.angleDeg).toBe(1);
      expect(low.hypotenuse).toBeGreaterThan(low.adjacent);
      expect(low.hypotenuse).toBeGreaterThan(low.opposite);
      expectNoNaNDeep(low);

      const high = computeTrigMetrics(90, 10);
      expect(high.angleDeg).toBe(89);
      expect(high.hypotenuse).toBeGreaterThan(high.adjacent);
      expect(high.hypotenuse).toBeGreaterThan(high.opposite);
      expectNoNaNDeep(high);

      const neg = computeTrigMetrics(-15, -4);
      expect(neg.angleDeg).toBe(1);
      expect(neg.adjacent).toBeGreaterThan(0);
      expect(neg.hypotenuse).toBeGreaterThan(neg.adjacent);
      expectNoNaNDeep(neg);

      const nanAngle = computeTrigMetrics(Number.NaN, 0);
      expect(nanAngle.angleDeg).toBeGreaterThan(0);
      expect(nanAngle.angleDeg).toBeLessThan(90);
      expect(nanAngle.adjacent).toBeGreaterThan(0);
      expectNoNaNDeep(nanAngle);
    });
  });

  describe('classifyLinePair', () => {
    it('classifies perpendicular, parallel, coincident, intersecting, and vertical slopes accurately', () => {
      expect(classifyLinePair(0.5, 1, -2, 3)).toBe('perpendicular');
      expect(classifyLinePair(2, 1, 2, -4)).toBe('parallel');
      expect(classifyLinePair(2, 1, 2, 1)).toBe('coincident');
      expect(classifyLinePair(1, 0, -0.5, 2)).toBe('intersecting');

      // Floating-point precision & custom epsilon
      expect(classifyLinePair(0.3, 0, -10 / 3, 0)).toBe('perpendicular');
      expect(classifyLinePair(0.3, 0, -3.33, 0)).toBe('intersecting');
      expect(classifyLinePair(0.3, 0, -3.33, 0, 1e-2)).toBe('perpendicular');

      // Horizontal vs vertical / vertical vs vertical
      expect(classifyLinePair(0, 1, Number.POSITIVE_INFINITY, 3)).toBe('perpendicular');
      expect(classifyLinePair(Number.NEGATIVE_INFINITY, 2, 0, -5)).toBe('perpendicular');
      expect(classifyLinePair(Number.POSITIVE_INFINITY, 2, Number.POSITIVE_INFINITY, 5)).toBe(
        'parallel',
      );
      expect(classifyLinePair(Number.POSITIVE_INFINITY, 2, Number.POSITIVE_INFINITY, 2)).toBe(
        'coincident',
      );
      expect(classifyLinePair(Number.POSITIVE_INFINITY, 2, 1, 3)).toBe('intersecting');
    });
  });

  describe('computeDispersionMetrics', () => {
    it('computes PDF p. 106 Q12 grouped midpoint mean and population sigma cleanly', () => {
      const res = computeDispersionMetrics({
        kind: 'grouped',
        groups: [
          { lower: 50, upper: 60, freq: 4 },
          { lower: 60, upper: 70, freq: 10 },
          { lower: 70, upper: 80, freq: 14 },
          { lower: 80, upper: 90, freq: 12 },
          { lower: 90, upper: 100, freq: 6 },
          { lower: 100, upper: 110, freq: 4 },
        ],
      });

      expect(res.valid).toBe(true);
      expect(res.error).toBeUndefined();
      expect(res.n).toBe(50);
      // Midpoints: 55*4 + 65*10 + 75*14 + 85*12 + 95*6 + 105*4 = 3930; 3930 / 50 = 78.6
      expect(res.mean).toBeCloseTo(78.6, 6);
      // Population variance: 9152 / 50 = 183.04; sigma = sqrt(183.04) ≈ 13.529228
      expect(res.variance).toBeCloseTo(183.04, 6);
      expect(res.stdDev).toBeCloseTo(Math.sqrt(183.04), 6);
      expect(res.range).toBe(60);
      expect(res.bins).toHaveLength(6);
      expect(res.bins.map((b) => b.midpoint)).toEqual([55, 65, 75, 85, 95, 105]);
      expect(res.rows).toHaveLength(6);
      expect(res.rows.reduce((sum, r) => sum + r.freqDiffSq, 0)).toBeCloseTo(9152, 6);
      expectNoNaNDeep(res);
    });

    it('computes raw and discrete datasets using population variance', () => {
      // Textbook-style raw dataset: [8, 9, 7, 6, 5] -> mean = 7, var = 10/5 = 2, sigma = sqrt(2)
      const raw = computeDispersionMetrics({ kind: 'raw', values: [8, 9, 7, 6, 5] });
      expect(raw.valid).toBe(true);
      expect(raw.n).toBe(5);
      expect(raw.mean).toBeCloseTo(7, 6);
      expect(raw.median).toBe(7);
      expect(raw.mode).toBeNull();
      expect(raw.range).toBe(4);
      expect(raw.q1).toBe(5.5);
      expect(raw.q3).toBe(8.5);
      expect(raw.iqr).toBe(3);
      expect(raw.variance).toBeCloseTo(2, 6);
      expect(raw.stdDev).toBeCloseTo(Math.SQRT2, 6);

      const discrete = computeDispersionMetrics({
        kind: 'discrete',
        entries: [
          { value: 2, freq: 1 },
          { value: 4, freq: 3 },
          { value: 6, freq: 1 },
        ],
      });
      expect(discrete.valid).toBe(true);
      expect(discrete.n).toBe(5);
      expect(discrete.mean).toBeCloseTo(4, 6);
      expect(discrete.median).toBe(4);
      expect(discrete.mode).toBe(4);
      expect(discrete.range).toBe(4);
      // Deviations: (-2)^2*1 + 0^2*3 + 2^2*1 = 8; var = 8/5 = 1.6
      expect(discrete.variance).toBeCloseTo(1.6, 6);
      expect(discrete.stdDev).toBeCloseTo(Math.sqrt(1.6), 6);
    });

    it('returns stdDev = 0 for single-value datasets and safe errors for invalid inputs', () => {
      const single = computeDispersionMetrics({ kind: 'raw', values: [42] });
      expect(single.valid).toBe(true);
      expect(single.mean).toBe(42);
      expect(single.stdDev).toBe(0);
      expect(single.variance).toBe(0);
      expect(single.range).toBe(0);
      expect(single.iqr).toBe(0);

      const invalidCases = [
        computeDispersionMetrics({ kind: 'grouped', groups: [] }),
        computeDispersionMetrics({
          kind: 'grouped',
          groups: [{ lower: 10, upper: 20, freq: 0 }],
        }),
        computeDispersionMetrics({
          kind: 'grouped',
          groups: [{ lower: 30, upper: 20, freq: 5 }],
        }),
        computeDispersionMetrics({
          kind: 'grouped',
          groups: [{ lower: 20, upper: 20, freq: 5 }],
        }),
        computeDispersionMetrics({ kind: 'raw', values: [] }),
        computeDispersionMetrics({ kind: 'raw', values: [1, Number.NaN, 3] }),
        computeDispersionMetrics({
          kind: 'discrete',
          entries: [{ value: 5, freq: -1 }],
        }),
        computeDispersionMetrics({
          kind: 'discrete',
          entries: [{ value: 5, freq: 0 }],
        }),
      ];

      for (const invalid of invalidCases) {
        expect(invalid.valid).toBe(false);
        expect(invalid.error).toBeTruthy();
        expect(invalid.error ?? '').not.toMatch(BANNED_TERM_RE);
        expectNoNaNDeep({
          n: invalid.n,
          mean: invalid.mean,
          median: invalid.median,
          range: invalid.range,
          q1: invalid.q1,
          q3: invalid.q3,
          iqr: invalid.iqr,
          variance: invalid.variance,
          stdDev: invalid.stdDev,
        });
      }
    });
  });
});

describe('math interactiveSim validation contracts', () => {
  const validQuad: InteractiveQuadraticExplorerData = {
    mode: 'quadraticExplorer',
    prompt: 'استكشف رأس المنحنى ومحور التماثل للدالة التربيعية.',
    initialA: 1,
    initialH: 2,
    initialK: -1,
    minA: -3,
    maxA: 3,
    stepA: 0.5,
    minH: -5,
    maxH: 5,
    stepH: 1,
    minK: -5,
    maxK: 5,
    stepK: 1,
    targetChallenge: {
      prompt: 'اضبط المنحنى ليكون رأسه (2, -1).',
      expectedH: 2,
      expectedK: -1,
      tolerance: 0.1,
      successFeedback: 'أحسنت! ضبطت الرأس بدقة.',
    },
  };

  const validTrig: InteractiveTrigTriangleData = {
    mode: 'trigRightTriangle',
    prompt: 'قارن النسب المثلثية عند الزوايا الخاصة.',
    initialAngleDeg: 30,
    initialAdjacent: 10,
    showSpecialPresets: true,
    targetChallenge: {
      prompt: 'اضبط الزاوية بحيث sin(θ) = 0.5.',
      expectedAngleDeg: 30,
      expectedSin: 0.5,
      tolerance: 0.02,
      successFeedback: 'ممتاز! جيب الزاوية 30 يساوي 1/2.',
    },
  };

  const validLine: InteractiveLineSlopeData = {
    mode: 'lineSlopeExplorer',
    prompt: 'استكشف العلاقة بين ميلي مستقيمين.',
    initialM1: 0.5,
    initialC1: 1,
    initialM2: -2,
    initialC2: 3,
    minM: -5,
    maxM: 5,
    stepM: 0.5,
    minC: -5,
    maxC: 5,
    stepC: 1,
    targetChallenge: {
      prompt: 'اجعل المستقيمين متعامدين.',
      relation: 'perpendicular',
      expectedM2: -2,
      tolerance: 0.01,
      successFeedback: 'رائع! حاصل ضرب الميلين يساوي -1.',
    },
  };

  const validDispersion: InteractiveDispersionLabData = {
    mode: 'dispersionLab',
    prompt: 'احسب الوسط الحسابي والانحراف المعياري للمجموعات.',
    datasetMode: 'grouped',
    initialGrouped: [
      { lower: 50, upper: 60, freq: 4 },
      { lower: 60, upper: 70, freq: 10 },
    ],
    unitLabel: 'درجة',
    targetChallenge: {
      prompt: 'تحقق من الانحراف المعياري.',
      expectedMean: 62.14,
      expectedStdDev: 4.52,
      tolerance: 0.1,
      successFeedback: 'أحسنت!',
    },
  };

  it('accepts valid payloads through standalone validators and validateLessonTile', () => {
    expect(validateQuadraticExplorerData(validQuad)).toEqual([]);
    expect(isValidQuadraticExplorerData(validQuad)).toBe(true);
    expect(validateTrigTriangleData(validTrig)).toEqual([]);
    expect(isValidTrigTriangleData(validTrig)).toBe(true);
    expect(validateLineSlopeData(validLine)).toEqual([]);
    expect(isValidLineSlopeData(validLine)).toBe(true);
    expect(validateDispersionLabData(validDispersion)).toEqual([]);
    expect(isValidDispersionLabData(validDispersion)).toBe(true);

    const tiles: LessonTile[] = [
      { id: 'sim-q', type: 'interactiveSim', data: validQuad },
      { id: 'sim-t', type: 'interactiveSim', data: validTrig },
      { id: 'sim-l', type: 'interactiveSim', data: validLine },
      { id: 'sim-d', type: 'interactiveSim', data: validDispersion },
    ];
    for (const tile of tiles) {
      expect(validateLessonTile(tile)).toEqual([]);
    }
  });

  it('rejects bad ranges, non-finite numbers, invalid trig bounds, empty datasets, and invalid datasetMode', () => {
    // Quadratic bad range & non-finite
    expect(validateQuadraticExplorerData({ ...validQuad, minA: 5, maxA: 2 }).length).toBeGreaterThan(
      0,
    );
    expect(validateQuadraticExplorerData({ ...validQuad, stepH: 0 }).length).toBeGreaterThan(0);
    expect(
      validateQuadraticExplorerData({ ...validQuad, initialK: Number.NaN }).length,
    ).toBeGreaterThan(0);
    expect(validateQuadraticExplorerData({ ...validQuad, initialA: 9 }).length).toBeGreaterThan(0);

    // Trig invalid angle/adjacent
    expect(validateTrigTriangleData({ ...validTrig, initialAngleDeg: 0 }).length).toBeGreaterThan(0);
    expect(validateTrigTriangleData({ ...validTrig, initialAngleDeg: 90 }).length).toBeGreaterThan(
      0,
    );
    expect(validateTrigTriangleData({ ...validTrig, initialAdjacent: 0 }).length).toBeGreaterThan(0);
    expect(
      validateTrigTriangleData({ ...validTrig, initialAdjacent: Number.POSITIVE_INFINITY }).length,
    ).toBeGreaterThan(0);

    // Line bad range & non-finite
    expect(validateLineSlopeData({ ...validLine, minM: 2, maxM: 2 }).length).toBeGreaterThan(0);
    expect(validateLineSlopeData({ ...validLine, stepC: -1 }).length).toBeGreaterThan(0);
    expect(
      validateLineSlopeData({ ...validLine, initialM2: Number.POSITIVE_INFINITY }).length,
    ).toBeGreaterThan(0);
    expect(validateLineSlopeData({ ...validLine, initialC1: 10 }).length).toBeGreaterThan(0);

    // Dispersion empty / bad datasetMode / inverted bounds / zero total freq
    expect(
      validateDispersionLabData({
        ...validDispersion,
        datasetMode: 'bogus' as InteractiveDispersionLabData['datasetMode'],
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateDispersionLabData({
        ...validDispersion,
        datasetMode: 'raw',
        initialRaw: [],
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateDispersionLabData({
        ...validDispersion,
        datasetMode: 'discrete',
        initialDiscrete: [{ value: 1, freq: 0 }],
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateDispersionLabData({
        ...validDispersion,
        initialGrouped: [{ lower: 60, upper: 50, freq: 4 }],
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateLessonTile({
        id: 'sim-d-bad',
        type: 'interactiveSim',
        data: { ...validDispersion, initialGrouped: [] },
      }).length,
    ).toBeGreaterThan(0);
  });
});
