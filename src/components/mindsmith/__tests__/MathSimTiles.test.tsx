import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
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
import {
  NON_TRACKABLE_DISPLAY_BLOCK_TYPES,
  TRACKABLE_BLOCK_TYPES,
  VALID_BLOCK_TYPES,
  isTrackedTile,
} from '@/lib/storage/progress';
import type {
  InteractiveDispersionLabData,
  InteractiveLineSlopeData,
  InteractiveQuadraticExplorerData,
  InteractiveTrigTriangleData,
  LessonTile,
  WorkedExampleTileData,
} from '@/types/curriculum';
import { LessonTileRenderer } from '../LessonTileRenderer';
import { InteractiveSimTileView } from '../FlowAndSimTiles';
import {
  DispersionLabView,
  LineSlopeExplorerView,
  QuadraticExplorerView,
  TrigRightTriangleView,
} from '../MathSimTiles';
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
    expect(NON_TRACKABLE_DISPLAY_BLOCK_TYPES.has('workedExample')).toBe(true);
    expect(TRACKABLE_BLOCK_TYPES.has('workedExample')).toBe(false);
    expect(TRACKABLE_BLOCK_TYPES.has('heroHook')).toBe(true);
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

  it('validates optional title/given/checkNote fields and trims step.id before duplicate detection', () => {
    const trimmedDup: WorkedExampleTileData = {
      ...VALID_WORKED_EXAMPLE_DATA,
      steps: [
        { id: ' s1 ', label: 'خطوة ١', justification: 'تبرير أول' },
        { id: 's1', label: 'خطوة ٢', justification: 'تبرير ثانٍ' },
      ],
    };
    expect(validateWorkedExampleData(trimmedDup).some((e) => e.includes('s1'))).toBe(true);

    const blankTitle: WorkedExampleTileData = {
      ...VALID_WORKED_EXAMPLE_DATA,
      title: '   ',
    };
    expect(validateWorkedExampleData(blankTitle).some((e) => e.includes('title'))).toBe(true);

    const badGivenType = {
      ...VALID_WORKED_EXAMPLE_DATA,
      given: 'not-an-array',
    } as unknown as WorkedExampleTileData;
    expect(validateWorkedExampleData(badGivenType).some((e) => e.includes('given'))).toBe(true);

    const badGivenItem = {
      ...VALID_WORKED_EXAMPLE_DATA,
      given: ['valid', 123],
    } as unknown as WorkedExampleTileData;
    expect(validateWorkedExampleData(badGivenItem).some((e) => e.includes('given'))).toBe(true);

    const badCheckNote = {
      ...VALID_WORKED_EXAMPLE_DATA,
      checkNote: 42,
    } as unknown as WorkedExampleTileData;
    expect(validateWorkedExampleData(badCheckNote).some((e) => e.includes('checkNote'))).toBe(true);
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

  it('renders bare LaTeX step formulas with KaTeX instead of raw markup', () => {
    const bareFormulaData: WorkedExampleTileData = {
      title: 'تبسيط كسر أسي',
      problem: 'بسّط المقدار $\\frac{2^5}{2^2}$.',
      steps: [
        {
          id: 'bare-1',
          label: 'طبّق قاعدة القسمة',
          formula: '\\frac{2^5}{2^2} = 2^{5-2} = 2^3 = 8',
          justification: 'عند القسمة لنفس الأساس نطرح الأسّين.',
        },
      ],
      finalAnswer: '$8$',
    };

    const { container } = render(<WorkedExampleTileView data={bareFormulaData} />);
    const formulaBox = container.querySelector('[data-testid="worked-example-formula"]');
    expect(formulaBox).not.toBeNull();
    expect(formulaBox?.querySelector('.katex-display .katex-html')).not.toBeNull();
    expect(formulaBox?.querySelector('.katex-html')?.textContent ?? '').not.toContain('\\frac');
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

      // Small negative rhs (-5e-10) must NOT be treated as a repeated root
      const tinyNegativeRhs = computeQuadraticMetrics(1e9, 0, 0.5);
      expect(tinyNegativeRhs.roots).toEqual([]);

      // Exact zero k still produces the repeated root at h
      const exactZeroK = computeQuadraticMetrics(1e9, 2, 0);
      expect(exactZeroK.roots).toEqual([2]);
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

    it('returns mode: null symmetrically for bimodal ties, preserves unique and single-bucket modes, and rejects non-integer freq', () => {
      expect(computeDispersionMetrics({ kind: 'raw', values: [1, 1, 2, 2, 3] }).mode).toBeNull();
      expect(computeDispersionMetrics({ kind: 'raw', values: [1, 2, 2, 3, 3] }).mode).toBeNull();
      expect(computeDispersionMetrics({ kind: 'raw', values: [1, 2, 2, 3] }).mode).toBe(2);
      expect(computeDispersionMetrics({ kind: 'raw', values: [5, 5, 5] }).mode).toBe(5);

      const nonIntDiscrete = computeDispersionMetrics({
        kind: 'discrete',
        entries: [{ value: 10, freq: 2.5 }],
      });
      expect(nonIntDiscrete.valid).toBe(false);
      expect(nonIntDiscrete.error).toBeTruthy();

      const nonIntGrouped = computeDispersionMetrics({
        kind: 'grouped',
        groups: [{ lower: 10, upper: 20, freq: 2.5 }],
      });
      expect(nonIntGrouped.valid).toBe(false);
      expect(nonIntGrouped.error).toBeTruthy();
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
        computeDispersionMetrics({ kind: 'raw', values: [1e308, 1e308] }),
        computeDispersionMetrics({ kind: 'raw', values: [-1e308, 1e308] }),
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
      validateDispersionLabData({
        ...validDispersion,
        datasetMode: 'discrete',
        initialDiscrete: [{ value: 10, freq: 2.5 }],
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateDispersionLabData({
        ...validDispersion,
        datasetMode: 'grouped',
        initialGrouped: [{ lower: 10, upper: 20, freq: 2.5 }],
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateLessonTile({
        id: 'sim-d-bad',
        type: 'interactiveSim',
        data: { ...validDispersion, initialGrouped: [] },
      }).length,
    ).toBeGreaterThan(0);

    // Effective defaults checked for quadratic bounds/initial values
    expect(
      validateQuadraticExplorerData({
        mode: 'quadraticExplorer',
        prompt: 'اختبار.',
        minA: 4,
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateQuadraticExplorerData({
        mode: 'quadraticExplorer',
        prompt: 'اختبار.',
        minA: 4,
        maxA: 6,
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateQuadraticExplorerData({
        mode: 'quadraticExplorer',
        prompt: 'اختبار.',
        minA: 4,
        maxA: 6,
        initialA: 5,
      }),
    ).toEqual([]);

    // Feedback-only no-op targetChallenges rejected across all 4 sims
    const noopChallenge = { prompt: 'هدف', successFeedback: 'ممتاز' };
    expect(
      validateQuadraticExplorerData({
        mode: 'quadraticExplorer',
        prompt: 'اختبار.',
        targetChallenge: noopChallenge,
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateTrigTriangleData({
        mode: 'trigRightTriangle',
        prompt: 'اختبار.',
        initialAngleDeg: 30,
        initialAdjacent: 5,
        targetChallenge: noopChallenge,
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateLineSlopeData({
        mode: 'lineSlopeExplorer',
        prompt: 'اختبار.',
        initialM1: 1,
        initialC1: 0,
        initialM2: 1,
        initialC2: 1,
        targetChallenge: noopChallenge,
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateDispersionLabData({
        mode: 'dispersionLab',
        prompt: 'اختبار.',
        datasetMode: 'raw',
        initialRaw: [1, 2, 3],
        targetChallenge: noopChallenge,
      }).length,
    ).toBeGreaterThan(0);

    // Reachability of expected values against effective bounds & tolerance
    expect(
      validateQuadraticExplorerData({
        mode: 'quadraticExplorer',
        prompt: 'اختبار.',
        targetChallenge: {
          prompt: 'اجعل a = 3',
          expectedA: 3,
          successFeedback: 'ممتاز',
        },
      }),
    ).toEqual([]);
    expect(
      validateQuadraticExplorerData({
        mode: 'quadraticExplorer',
        prompt: 'اختبار.',
        targetChallenge: {
          prompt: 'اجعل a = 4',
          expectedA: 4,
          successFeedback: 'ممتاز',
        },
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateLineSlopeData({
        mode: 'lineSlopeExplorer',
        prompt: 'اختبار.',
        initialM1: 1,
        initialC1: 0,
        initialM2: 0,
        initialC2: 0,
        targetChallenge: {
          prompt: 'اجعل m2 = 6',
          expectedM2: 6,
          successFeedback: 'ممتاز',
        },
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateTrigTriangleData({
        mode: 'trigRightTriangle',
        prompt: 'اختبار.',
        initialAngleDeg: 30,
        initialAdjacent: 5,
        targetChallenge: {
          prompt: 'اضبط الزاوية على 0.5°',
          expectedAngleDeg: 0.5,
          tolerance: 0.02,
          successFeedback: 'ممتاز',
        },
      }).length,
    ).toBeGreaterThan(0);
    // Discrete angle grid reachability for expectedSin / expectedTan & >1e-4 precision
    expect(
      validateTrigTriangleData({
        mode: 'trigRightTriangle',
        prompt: 'اختبار شبكة الجيب.',
        initialAngleDeg: 30,
        initialAdjacent: 5,
        targetChallenge: {
          prompt: 'اجعل جا(θ) = 0.52 بدقة عالية',
          expectedSin: 0.52,
          tolerance: 0.001,
          successFeedback: 'ممتاز',
        },
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateTrigTriangleData({
        mode: 'trigRightTriangle',
        prompt: 'اختبار شبكة الظل.',
        initialAngleDeg: 45,
        initialAdjacent: 5,
        targetChallenge: {
          prompt: 'اجعل ظا(θ) = 1.02 بدقة عالية',
          expectedTan: 1.02,
          tolerance: 0.001,
          successFeedback: 'ممتاز',
        },
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateTrigTriangleData({
        mode: 'trigRightTriangle',
        prompt: 'اختبار دقة 5 منازل عشرية.',
        initialAngleDeg: 30,
        initialAdjacent: 5,
        targetChallenge: {
          prompt: 'اضبط الزاوية على 30.12345°',
          expectedAngleDeg: 30.12345,
          tolerance: 0.000001,
          successFeedback: 'ممتاز',
        },
      }),
    ).toEqual([]);
    expect(
      validateTrigTriangleData({
        mode: 'trigRightTriangle',
        prompt: 'اختبار exact sin(30°) مع سماحية 0.',
        initialAngleDeg: 30,
        initialAdjacent: 5,
        targetChallenge: {
          prompt: 'اجعل جا(θ) = 0.5',
          expectedSin: 0.5,
          tolerance: 0,
          successFeedback: 'ممتاز',
        },
      }),
    ).toEqual([]);
    expect(
      validateTrigTriangleData({
        mode: 'trigRightTriangle',
        prompt: 'اختبار.',
        initialAngleDeg: 30.5,
        initialAdjacent: 2.5,
        targetChallenge: {
          prompt: 'اضبط الزاوية على 30.5°',
          expectedAngleDeg: 30.5,
          tolerance: 0.02,
          successFeedback: 'ممتاز',
        },
      }),
    ).toEqual([]);

    // Non-active optional datasets in dispersionLab are validated too
    expect(
      validateDispersionLabData({
        mode: 'dispersionLab',
        prompt: 'اختبار.',
        datasetMode: 'raw',
        initialRaw: [1, 2, 3],
        initialDiscrete: [null] as unknown as InteractiveDispersionLabData['initialDiscrete'],
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateDispersionLabData({
        mode: 'dispersionLab',
        prompt: 'اختبار.',
        datasetMode: 'raw',
        initialRaw: [1, 2, 3],
        initialGrouped: [{ lower: 20, upper: 10, freq: 2 }],
      }).length,
    ).toBeGreaterThan(0);
    expect(
      validateDispersionLabData({
        mode: 'dispersionLab',
        prompt: 'اختبار.',
        datasetMode: 'grouped',
        initialGrouped: [{ lower: 10, upper: 20, freq: 2 }],
        initialRaw: [Number.NaN],
      }).length,
    ).toBeGreaterThan(0);
  });
});

describe('MathSimTiles React/SVG components & dispatch wiring', () => {
  afterEach(() => {
    cleanup();
  });

  it('QuadraticExplorerView handles a=0 degenerate linear notice, updates vertex/axis on h/k change, resets, and triggers onAttempt', () => {
    const onAttempt = vi.fn();
    const { container } = render(
      <QuadraticExplorerView
        tileId="quad-1"
        onAttempt={onAttempt}
        data={{
          mode: 'quadraticExplorer',
          title: 'مختبر القطع المكافئ',
          prompt: 'عدّل معاملات الدالة التربيعية.',
          initialA: 1,
          initialH: 0,
          initialK: 0,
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
            prompt: 'اضبط الرأس عند (2, -1) واجعل a = 1.',
            expectedA: 1,
            expectedH: 2,
            expectedK: -1,
            tolerance: 0.05,
            successFeedback: 'ممتاز! وصلت للرأس المطلوب.',
          },
        }}
      />,
    );

    const svg = screen.getByRole('img', { name: /رسم بياني للدالة/ });
    expect(svg.querySelector('title')).not.toBeNull();
    expect(container.textContent ?? '').not.toMatch(BANNED_TERM_RE);

    const sliderA = screen.getByRole('slider', { name: /معامل الفتحة/ });
    const sliderH = screen.getByRole('slider', { name: /الإزاحة الأفقية/ });
    const sliderK = screen.getByRole('slider', { name: /الإزاحة الرأسية/ });

    // Degenerate case: a = 0 -> linear notice, zero NaN/Infinity
    fireEvent.change(sliderA, { target: { value: '0' } });
    expect(screen.getByText(/معادلة خطية/)).toBeInTheDocument();
    expect(screen.getByText(/ليست دالة تربيعية/)).toBeInTheDocument();
    expect(container.textContent ?? '').not.toMatch(/NaN|Infinity/);

    // Restore a = 1, set h = 2, k = -1 -> vertex (2, -1), axis x = 2
    fireEvent.change(sliderA, { target: { value: '1' } });
    fireEvent.change(sliderH, { target: { value: '2' } });
    fireEvent.change(sliderK, { target: { value: '-1' } });
    expect(screen.queryByText(/ليست دالة تربيعية/)).not.toBeInTheDocument();
    expect(screen.getByTestId('quadratic-vertex')).toHaveTextContent('(2, -1)');
    expect(screen.getByTestId('quadratic-axis')).toHaveTextContent('x = 2');

    // Check target challenge -> passes and calls onAttempt
    fireEvent.click(screen.getByRole('button', { name: /تحقق/ }));
    expect(screen.getByText('ممتاز! وصلت للرأس المطلوب.')).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith('quad-1', 'interactiveSim', true, 1, undefined);

    // Reset restores initial values (0, 0)
    fireEvent.click(screen.getByRole('button', { name: /إعادة الضبط/ }));
    expect(screen.getByTestId('quadratic-vertex')).toHaveTextContent('(0, 0)');
  });

  it('TrigRightTriangleView switches to 30° preset with exact labels, updates SVG, and exposes accessible slider', () => {
    const onAttempt = vi.fn();
    const { container } = render(
      <TrigRightTriangleView
        tileId="trig-1"
        onAttempt={onAttempt}
        data={{
          mode: 'trigRightTriangle',
          prompt: 'استكشف النسب المثلثية للزاوية الحادة.',
          initialAngleDeg: 45,
          initialAdjacent: 10,
          showSpecialPresets: true,
          targetChallenge: {
            prompt: 'اضبط الزاوية على 30°.',
            expectedAngleDeg: 30,
            expectedSin: 0.5,
            tolerance: 0.02,
            successFeedback: 'رائع! جيب الزاوية 30 هو نصف.',
          },
        }}
      />,
    );

    const svg = screen.getByRole('img', { name: /مثلث قائم الزاوية/ });
    expect(svg.querySelector('title')).not.toBeNull();
    const initialPath = svg.querySelector('polygon')?.getAttribute('points');

    const angleSlider = screen.getByRole('slider', { name: /الزاوية/ });
    expect(angleSlider).toHaveAttribute('min', '1');
    expect(angleSlider).toHaveAttribute('max', '89');

    fireEvent.click(screen.getByRole('button', { name: /30°/ }));
    expect(screen.getByTestId('trig-sin-exact')).toHaveTextContent('1/2');
    expect(screen.getByTestId('trig-cos-exact')).toHaveTextContent('√3/2');
    expect(screen.getByTestId('trig-tan-exact')).toHaveTextContent('1/√3');
    const updatedPath = svg.querySelector('polygon')?.getAttribute('points');
    expect(updatedPath).not.toBe(initialPath);

    fireEvent.click(screen.getByRole('button', { name: /تحقق/ }));
    expect(screen.getByText('رائع! جيب الزاوية 30 هو نصف.')).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith('trig-1', 'interactiveSim', true, 1, undefined);
    expect(container.textContent ?? '').not.toMatch(/NaN|Infinity/);
    expect(container.textContent ?? '').not.toMatch(BANNED_TERM_RE);
  });

  it('LineSlopeExplorerView classifies parallel, perpendicular, coincident, and intersecting pairs with decimal precision note', () => {
    const onAttempt = vi.fn();
    const { container } = render(
      <LineSlopeExplorerView
        tileId="line-1"
        onAttempt={onAttempt}
        data={{
          mode: 'lineSlopeExplorer',
          prompt: 'قارن ميل المستقيمين.',
          initialM1: 0.5,
          initialC1: 1,
          initialM2: 1,
          initialC2: -2,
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
            successFeedback: 'أحسنت! المستقيمان متعامدان.',
          },
        }}
      />,
    );

    const svg = screen.getByRole('img', { name: /مستقيمان في المستوى الإحداثي/ });
    expect(svg.querySelector('title')).not.toBeNull();
    expect(screen.getByTestId('line-relation-badge')).toHaveTextContent('متقاطعان');

    const sliderM2 = screen.getByRole('slider', { name: /ميل المستقيم الثاني/ });
    const sliderC2 = screen.getByRole('slider', { name: /الجزء المقطوع للمستقيم الثاني/ });

    // Match m1 (0.5) with different c2 -> متوازيان
    fireEvent.change(sliderM2, { target: { value: '0.5' } });
    expect(screen.getByTestId('line-relation-badge')).toHaveTextContent('متوازيان');

    // Match both m1 and c1 -> متطابقان
    fireEvent.change(sliderC2, { target: { value: '1' } });
    expect(screen.getByTestId('line-relation-badge')).toHaveTextContent('متطابقان');

    // Adjust to -1/m1 = -2 -> متعامدان
    fireEvent.change(sliderM2, { target: { value: '-2' } });
    expect(screen.getByTestId('line-relation-badge')).toHaveTextContent('متعامدان');
    expect(screen.getByText(/0\.3/)).toBeInTheDocument();
    expect(screen.getByText(/-3\.33/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /تحقق/ }));
    expect(screen.getByText('أحسنت! المستقيمان متعامدان.')).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith('line-1', 'interactiveSim', true, 1, undefined);

    // Vertical vs horizontal edge case: m1 = 0 and L2 vertical -> متعامدان
    const sliderM1 = screen.getByRole('slider', { name: /ميل المستقيم الأول/ });
    fireEvent.change(sliderM1, { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: /جعل المستقيم الثاني رأسيًا/ }));
    expect(screen.getByTestId('line-relation-badge')).toHaveTextContent('متعامدان');
    expect(container.textContent ?? '').not.toMatch(/NaN|Infinity/);
    expect(container.textContent ?? '').not.toMatch(BANNED_TERM_RE);
  });

  it('DispersionLabView renders grouped table, recalculates stats and histogram bars, validates integer frequencies, and handles zero total frequency cleanly', () => {
    const { container } = render(
      <DispersionLabView
        tileId="disp-1"
        data={{
          mode: 'dispersionLab',
          prompt: 'حلل توزيع الدرجات في المجموعات.',
          datasetMode: 'grouped',
          initialGrouped: [
            { lower: 10, upper: 20, freq: 2 },
            { lower: 20, upper: 30, freq: 2 },
          ],
          unitLabel: 'درجة',
        }}
      />,
    );

    expect(screen.getByText('المجموعات')).toBeInTheDocument();
    expect(screen.getByTestId('dispersion-mean')).toHaveTextContent('20');
    expect(screen.getByTestId('dispersion-stddev')).toHaveTextContent('5');

    const svg = screen.getByRole('img', { name: /مدرج تكراري/ });
    expect(svg.querySelector('title')).not.toBeNull();
    const initialBars = svg.querySelectorAll('[data-testid="dispersion-bar"]');
    expect(initialBars).toHaveLength(2);
    const bar0InitialHeight = Number(initialBars[0].getAttribute('height'));

    const freq0 = screen.getByLabelText('تكرار المجموعة 1');
    const freq1 = screen.getByLabelText('تكرار المجموعة 2');
    expect(freq0).toHaveAttribute('min', '0');
    expect(freq0).toHaveAttribute('step', '1');

    // Update freq0 from 2 to 6 -> mean = (15*6 + 25*2)/8 = 140/8 = 17.5
    fireEvent.change(freq0, { target: { value: '6' } });
    expect(screen.getByTestId('dispersion-mean')).toHaveTextContent('17.5');
    // stdDev = sqrt((6*6.25 + 2*56.25)/8) = sqrt(150/8) = sqrt(18.75) ≈ 4.33
    expect(screen.getByTestId('dispersion-stddev')).toHaveTextContent('4.33');
    const updatedBars = svg.querySelectorAll('[data-testid="dispersion-bar"]');
    expect(Number(updatedBars[0].getAttribute('height'))).toBeGreaterThanOrEqual(
      bar0InitialHeight,
    );
    expect(Number(updatedBars[1].getAttribute('height'))).toBeLessThan(
      Number(updatedBars[0].getAttribute('height')),
    );

    // Reject fractional frequency with Arabic validation notice
    fireEvent.change(freq0, { target: { value: '2.5' } });
    expect(screen.getByText(/عددًا صحيحًا غير سالب/)).toBeInTheDocument();
    expect(container.textContent ?? '').not.toMatch(/NaN|Infinity/);

    // Zero total frequency shows Arabic error message cleanly
    fireEvent.change(freq0, { target: { value: '0' } });
    fireEvent.change(freq1, { target: { value: '0' } });
    expect(screen.getByText(/مجموع التكرارات يجب أن يكون أكبر من صفر/)).toBeInTheDocument();

    // Inverted bounds show clear Arabic error message without NaN
    fireEvent.change(freq0, { target: { value: '2' } });
    const upper0 = screen.getByLabelText('الحد الأعلى للمجموعة 1');
    fireEvent.change(upper0, { target: { value: '5' } });
    expect(screen.getByText(/الحد الأعلى لكل مجموعة أكبر من حدها الأدنى/)).toBeInTheDocument();
    expect(container.textContent ?? '').not.toMatch(/NaN|Infinity/);
    expect(container.textContent ?? '').not.toMatch(BANNED_TERM_RE);
  });

  it('InteractiveSimTileView dispatches all 4 math sim modes and validates them cleanly', () => {
    const tiles: LessonTile[] = [
      {
        id: 'dispatch-q',
        type: 'interactiveSim',
        data: {
          mode: 'quadraticExplorer',
          prompt: 'اختبار الدالة التربيعية.',
          initialA: 1,
          initialH: 1,
          initialK: -4,
        },
      },
      {
        id: 'dispatch-t',
        type: 'interactiveSim',
        data: {
          mode: 'trigRightTriangle',
          prompt: 'اختبار المثلث القائم.',
          initialAngleDeg: 60,
          initialAdjacent: 8,
        },
      },
      {
        id: 'dispatch-l',
        type: 'interactiveSim',
        data: {
          mode: 'lineSlopeExplorer',
          prompt: 'اختبار ميل المستقيم.',
          initialM1: 2,
          initialC1: 0,
          initialM2: 2,
          initialC2: 3,
        },
      },
      {
        id: 'dispatch-d',
        type: 'interactiveSim',
        data: {
          mode: 'dispersionLab',
          prompt: 'اختبار مختبر التشتت.',
          datasetMode: 'raw',
          initialRaw: [5, 7, 9],
        },
      },
    ];

    for (const tile of tiles) {
      expect(validateLessonTile(tile)).toEqual([]);
      if (tile.type !== 'interactiveSim') continue;
      const { unmount } = render(
        <InteractiveSimTileView tileId={tile.id} data={tile.data} />,
      );
      expect(screen.getByText(tile.data.prompt)).toBeInTheDocument();
      unmount();
    }
  });

  it('ChallengeFeedbackBanner renders inline KaTeX formulas in successFeedback', () => {
    render(
      <QuadraticExplorerView
        tileId="quad-katex-fb"
        data={{
          mode: 'quadraticExplorer',
          prompt: 'تحقق من صيغة الرأس.',
          initialA: 1,
          initialH: 2,
          initialK: -1,
          targetChallenge: {
            prompt: 'تأكد من الرأس.',
            expectedA: 1,
            expectedH: 2,
            expectedK: -1,
            successFeedback: 'ممتاز! الرأس هو $(2, -1)$ ومحور التماثل $x = 2$.',
          },
        }}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /تحقق/ }));
    const statusBanner = screen.getByRole('status');
    expect(statusBanner.querySelectorAll('.katex').length).toBeGreaterThanOrEqual(2);
  });

  it('preserves slider min-offset stepping (minH=0.05, maxH=0.15, stepH=0.1 reaches 0.15)', () => {
    render(
      <QuadraticExplorerView
        tileId="quad-offset"
        data={{
          mode: 'quadraticExplorer',
          prompt: 'اختبر خطوة الإزاحة.',
          minH: 0.05,
          maxH: 0.15,
          stepH: 0.1,
          initialH: 0.05,
        }}
      />,
    );

    expect(screen.getByTestId('quadratic-vertex')).toHaveTextContent('(0.05, 0)');
    fireEvent.click(screen.getByRole('button', { name: 'زيادة الإزاحة الأفقية (h)' }));
    expect(screen.getByTestId('quadratic-vertex')).toHaveTextContent('(0.15, 0)');
    fireEvent.click(screen.getByRole('button', { name: 'تقليل الإزاحة الأفقية (h)' }));
    expect(screen.getByTestId('quadratic-vertex')).toHaveTextContent('(0.05, 0)');
    const sliderH = screen.getByRole('slider', { name: /الإزاحة الأفقية/ });
    fireEvent.change(sliderH, { target: { value: '0.15' } });
    expect(screen.getByTestId('quadratic-vertex')).toHaveTextContent('(0.15, 0)');
  });

  it('preserves small non-zero coefficients (0.001) in equation formatters', () => {
    const { unmount } = render(
      <QuadraticExplorerView
        tileId="quad-tiny-a"
        data={{
          mode: 'quadraticExplorer',
          prompt: 'معامل صغير جدًا.',
          minA: 0.001,
          maxA: 0.005,
          stepA: 0.001,
          initialA: 0.001,
          initialH: 0,
          initialK: 0,
        }}
      />,
    );
    expect(screen.getByText('f(x) = 0.001x²')).toBeInTheDocument();
    unmount();

    render(
      <LineSlopeExplorerView
        tileId="line-tiny-m"
        data={{
          mode: 'lineSlopeExplorer',
          prompt: 'ميل صغير جدًا.',
          minM: -0.005,
          maxM: 0.005,
          stepM: 0.001,
          initialM1: 0.001,
          initialC1: 0,
          initialM2: -0.001,
          initialC2: 0,
        }}
      />,
    );
    expect(screen.getByText('L1: y = 0.001x')).toBeInTheDocument();
    expect(screen.getByText('L2: y = -0.001x')).toBeInTheDocument();
  });

  it('renders degenerate quadratic line (a=0, h=5, k=0) across the full SVG viewport width', () => {
    render(
      <QuadraticExplorerView
        tileId="quad-degen-span"
        data={{
          mode: 'quadraticExplorer',
          prompt: 'حالة a=0.',
          initialA: 0,
          initialH: 5,
          initialK: 0,
        }}
      />,
    );
    const svg = screen.getByRole('img', { name: /رسم بياني للدالة/ });
    const line = svg.querySelector('[data-testid="quadratic-degenerate-line"]');
    expect(line).not.toBeNull();
    // Viewport plot rect runs from x=pad (26) to x=svgW-pad (294)
    expect(Number(line?.getAttribute('x1'))).toBeCloseTo(26, 2);
    expect(Number(line?.getAttribute('x2'))).toBeCloseTo(294, 2);
  });

  it('preserves fractional initialAngleDeg=30.5 and initialAdjacent=2.5 on mount, reset, and target challenge', () => {
    const onAttempt = vi.fn();
    render(
      <TrigRightTriangleView
        tileId="trig-frac"
        onAttempt={onAttempt}
        data={{
          mode: 'trigRightTriangle',
          prompt: 'قيم عشرية للزاوية والضلع.',
          initialAngleDeg: 30.5,
          initialAdjacent: 2.5,
          targetChallenge: {
            prompt: 'تحقق من الزاوية 30.5°.',
            expectedAngleDeg: 30.5,
            tolerance: 0.02,
            successFeedback: 'ممتاز! 30.5° مطابقة بدقة.',
          },
        }}
      />,
    );

    const angleSlider = screen.getByRole('slider', { name: /الزاوية/ }) as HTMLInputElement;
    const adjSlider = screen.getByRole('slider', { name: /طول الضلع المجاور/ }) as HTMLInputElement;
    expect(Number(angleSlider.value)).toBeCloseTo(30.5, 4);
    expect(Number(adjSlider.value)).toBeCloseTo(2.5, 4);

    // Passing challenge directly on initial fractional angle
    fireEvent.click(screen.getByRole('button', { name: /تحقق/ }));
    expect(screen.getByText('ممتاز! 30.5° مطابقة بدقة.')).toBeInTheDocument();
    expect(onAttempt).toHaveBeenCalledWith('trig-frac', 'interactiveSim', true, 1, undefined);

    // Change then reset -> decimals preserved
    fireEvent.click(screen.getByRole('button', { name: /60°/ }));
    expect(Number(angleSlider.value)).toBe(60);
    fireEvent.click(screen.getByRole('button', { name: /إعادة الضبط/ }));
    expect(Number(angleSlider.value)).toBeCloseTo(30.5, 4);
    expect(Number(adjSlider.value)).toBeCloseTo(2.5, 4);
  });

  it('scales both right-triangle legs with one shared pxPerUnit factor at 89°', () => {
    render(
      <TrigRightTriangleView
        tileId="trig-89"
        data={{
          mode: 'trigRightTriangle',
          prompt: 'دقة المثلث عند 89°.',
          initialAngleDeg: 89,
          initialAdjacent: 10,
        }}
      />,
    );

    const svg = screen.getByRole('img', { name: /مثلث قائم الزاوية/ });
    const pts = (svg.querySelector('polygon')?.getAttribute('points') ?? '')
      .trim()
      .split(/\s+/)
      .map((pair) => pair.split(',').map(Number));
    expect(pts).toHaveLength(3);
    const [pA, pC, pB] = pts;
    const adjPx = Math.abs(pC[0] - pA[0]);
    const oppPx = Math.abs(pC[1] - pB[1]);
    const expectedRatio = 1 / Math.tan((89 * Math.PI) / 180);
    expect(adjPx / oppPx).toBeCloseTo(expectedRatio, 3);
  });

  it('renders perpendicular lines with slopes 1 and -1 at 90° on screen (dot product ≈ 0)', () => {
    render(
      <LineSlopeExplorerView
        tileId="line-ortho"
        data={{
          mode: 'lineSlopeExplorer',
          prompt: 'تعامد حقيقي.',
          initialM1: 1,
          initialC1: 0,
          initialM2: -1,
          initialC2: 0,
        }}
      />,
    );

    const svg = screen.getByRole('img', { name: /مستقيمان في المستوى الإحداثي/ });
    const l1 = svg.querySelector('[data-testid="line-l1"]');
    const l2 = svg.querySelector('[data-testid="line-l2"]');
    expect(l1).not.toBeNull();
    expect(l2).not.toBeNull();

    const v1x = Number(l1!.getAttribute('x2')) - Number(l1!.getAttribute('x1'));
    const v1y = Number(l1!.getAttribute('y2')) - Number(l1!.getAttribute('y1'));
    const v2x = Number(l2!.getAttribute('x2')) - Number(l2!.getAttribute('x1'));
    const v2y = Number(l2!.getAttribute('y2')) - Number(l2!.getAttribute('y1'));
    const dot = v1x * v2x + v1y * v2y;
    expect(dot).toBeCloseTo(0, 6);
  });

  it('preserves negative fractional slider min-offset precision and readout', () => {
    render(
      <QuadraticExplorerView
        tileId="quad-neg-offset"
        data={{
          mode: 'quadraticExplorer',
          prompt: 'اختبر خطوة الإزاحة السالبة.',
          minH: -0.35,
          maxH: 0.35,
          stepH: 0.1,
          initialH: -0.35,
        }}
      />,
    );

    const sliderH = screen.getByRole('slider', { name: /الإزاحة الأفقية/ });
    const sliderCard = sliderH.closest('div')?.parentElement as HTMLElement;
    expect(sliderCard).not.toBeNull();
    expect(sliderCard.querySelector('span')?.textContent).toBe('-0.35');
    expect(screen.getByTestId('quadratic-vertex')).toHaveTextContent('(-0.35, 0)');
    fireEvent.click(screen.getByRole('button', { name: 'زيادة الإزاحة الأفقية (h)' }));
    expect(sliderCard.querySelector('span')?.textContent).toBe('-0.25');
    expect(screen.getByTestId('quadratic-vertex')).toHaveTextContent('(-0.25, 0)');
    fireEvent.change(sliderH, { target: { value: '0.05' } });
    expect(sliderCard.querySelector('span')?.textContent).toBe('0.05');
    expect(screen.getByTestId('quadratic-vertex')).toHaveTextContent('(0.05, 0)');
  });

  it('places θ label left of vertex A at 70° so it does not cross the opposite leg', () => {
    render(
      <TrigRightTriangleView
        tileId="trig-70"
        data={{
          mode: 'trigRightTriangle',
          prompt: 'موضع تسمية الزاوية عند 70°.',
          initialAngleDeg: 70,
          initialAdjacent: 10,
        }}
      />,
    );

    const svg = screen.getByRole('img', { name: /مثلث قائم الزاوية/ });
    const thetaLabel = Array.from(svg.querySelectorAll('text')).find((el) =>
      el.textContent?.includes('θ=70°'),
    );
    expect(thetaLabel).toBeDefined();
    expect(thetaLabel?.getAttribute('text-anchor')).toBe('end');
  });
});
