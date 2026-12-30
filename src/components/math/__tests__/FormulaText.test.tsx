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

  it('renders *italic* markdown cleanly (including nested **bold** and ***wrapper** forms) without breaking multiplication spaces', () => {
    const { container } = render(
      <div dir="ltr">
        <FormulaText
          text={
            '- *If they **had scored** one more goal, they **wouldn’t have lost** the match.*\n- ***First**, I tried to solve it.*\n- *(Note: `could have + p.p.` helps here.)*\n- Keep multiplication literal: 3 * 4 * 5 = 60'
          }
        />
      </div>,
    );

    const italics = container.querySelectorAll('em');
    expect(italics).toHaveLength(3);
    expect(italics[0]?.textContent).toBe(
      'If they had scored one more goal, they wouldn’t have lost the match.',
    );
    expect(italics[0]?.querySelectorAll('strong')).toHaveLength(2);
    expect(italics[1]?.textContent).toBe('First, I tried to solve it.');
    expect(italics[1]?.querySelector('strong')?.textContent).toBe('First');
    expect(italics[2]?.querySelector('code')?.textContent).toBe('could have + p.p.');
    expect(container.textContent).toContain('3 * 4 * 5 = 60');
  });

  it('preserves **one****two**, renders *outer **bold *inner*** end*, and scales linearly on unmatched asterisks', () => {
    const { container } = render(
      <div dir="ltr">
        <FormulaText text="**one****two** and *outer **bold *inner*** end*" />
      </div>,
    );

    const strongs = Array.from(container.querySelectorAll('strong')).map((el) => el.textContent);
    expect(strongs).toEqual(['one', 'two', 'bold inner']);
    expect(container.textContent).toContain('one');
    expect(container.textContent).toContain('two');
    expect(container.textContent).not.toContain('*');

    const outerItalic = container.querySelector('div > p > em') ?? container.querySelector('em');
    expect(outerItalic?.textContent).toBe('outer bold inner end');
    expect(outerItalic?.querySelector('em')?.textContent).toBe('inner');

    const t0 = performance.now();
    const unmatched = tokenizeFormulaText('*a '.repeat(6000));
    const elapsedMs = performance.now() - t0;
    expect(unmatched).toEqual([{ kind: 'text', value: '*a '.repeat(6000) }]);
    expect(elapsedMs).toBeLessThan(25);
  });
});
