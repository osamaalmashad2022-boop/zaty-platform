import '@testing-library/jest-dom/vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import {
  FormulaText,
  InlineFormulaText,
  tokenizeFormulaText,
} from '../FormulaText';

describe('FormulaText & InlineFormulaText (Offline KaTeX + RTL Isolation + Safari-safe)', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders inline $...$ and display $$...$$ locally via KaTeX inside <span dir="ltr"> with unicodeBidi: isolate', () => {
    const { container } = render(
      <div dir="rtl">
        <FormulaText
          text={
            'عند تسخين المغنسيوم في الهواء:\n\n$$2\\text{Mg}_{(s)} + \\text{O}_{2(g)} \\xrightarrow{\\Delta} 2\\text{MgO}_{(s)}$$\n\nوينتج مسحوق أبيض من $\\text{MgO}$ بسرعة.'
          }
        />
      </div>,
    );

    const formulaSpans = container.querySelectorAll('.formula-ltr');
    expect(formulaSpans.length).toBe(2);

    // Display equation
    const displaySpan = formulaSpans[0] as HTMLElement;
    expect(displaySpan).toHaveAttribute('dir', 'ltr');
    expect(displaySpan.style.direction).toBe('ltr');
    expect(displaySpan.style.unicodeBidi).toBe('isolate');
    expect(displaySpan.querySelector('.katex-display')).not.toBeNull();

    // Inline equation
    const inlineSpan = formulaSpans[1] as HTMLElement;
    expect(inlineSpan).toHaveAttribute('dir', 'ltr');
    expect(inlineSpan.style.direction).toBe('ltr');
    expect(inlineSpan.style.unicodeBidi).toBe('isolate');
    expect(inlineSpan.querySelector('.katex')).not.toBeNull();
    expect(inlineSpan.querySelector('.katex-display')).toBeNull();
  });

  it('renders bold **...** (including formulas inside bold), inline code, escaped \\$, and bullets without breaking RTL', () => {
    const { container } = render(
      <div dir="rtl">
        <FormulaText
          text={
            '**دلائل التفاعل** مع غاز $\\text{CO}_2$:\n- تكوّن راسب **أبيض ($\\text{CaCO}_3$)**.\n• استخدام رمز `HCl` بتكلفة \\$5 فقط.'
          }
        />
      </div>,
    );

    expect(screen.getByText('دلائل التفاعل').tagName).toBe('STRONG');
    const listItems = container.querySelectorAll('li');
    expect(listItems).toHaveLength(2);

    const codeEl = container.querySelector('code');
    expect(codeEl).toHaveAttribute('dir', 'ltr');
    expect(codeEl?.style.unicodeBidi).toBe('isolate');
    expect(codeEl?.textContent).toBe('HCl');

    expect(container.textContent).toContain('$5');
    expect(container.querySelectorAll('.katex').length).toBe(2);
  });

  it('tokenizes cleanly in InlineFormulaText without lookbehinds (Safari-safe)', () => {
    const tokens = tokenizeFormulaText(
      'سعر \\$10 و معادلة $2\\text{HgO} \\xrightarrow{\\Delta} 2\\text{Hg} + \\text{O}_2$ و **مهم**',
    );
    expect(tokens.map((t) => t.kind)).toEqual(['text', 'inlineMath', 'text', 'bold']);

    const { container } = render(
      <InlineFormulaText text="تفاعل $\\text{Zn}$ مع $\\text{CuSO}_4$" />,
    );
    expect(container.querySelectorAll('.formula-ltr')).toHaveLength(2);

    // Verify FormulaText.tsx source contains zero regex lookbehinds
    const src = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/math/FormulaText.tsx'),
      'utf8',
    );
    expect(src.includes('(' + '?<=')).toBe(false);
    expect(src.includes('(' + '?<!')).toBe(false);
  });
});
