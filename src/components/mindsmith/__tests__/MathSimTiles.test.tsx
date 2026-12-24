import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import {
  isValidWorkedExampleData,
  validateLessonTile,
  validateWorkedExampleData,
} from '@/content/validation';
import { VALID_BLOCK_TYPES, isTrackedTile } from '@/lib/storage/progress';
import type { LessonTile, WorkedExampleTileData } from '@/types/curriculum';
import { LessonTileRenderer } from '../LessonTileRenderer';
import { WorkedExampleTileView } from '../WorkedExampleTileView';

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
