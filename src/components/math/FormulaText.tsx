'use client';

import React from 'react';
import katex from 'katex';
import { getTextAlignClass, resolveTextDir, type TextDirection } from '@/lib/bidi';

export type InlineToken =
  | { kind: 'text'; value: string }
  | { kind: 'inlineMath'; value: string }
  | { kind: 'displayMath'; value: string }
  | { kind: 'bold'; value: string }
  | { kind: 'italic'; value: string }
  | { kind: 'code'; value: string };

/**
 * Safari-safe character scanner for $$...$$, $...$, **...**, *...*, and `...`.
 * Contains ZERO regex lookbehinds.
 */
function hasUnclosedSingleItalic(
  input: string,
  start: number,
  end: number,
): boolean {
  let open = false;
  let k = start;
  while (k < end) {
    const c = input[k];
    if (c === '\\' && k + 1 < end) {
      k += 2;
      continue;
    }
    if (c === '$') {
      if (k + 1 < end && input[k + 1] === '$') {
        const dEnd = input.indexOf('$$', k + 2);
        if (dEnd !== -1 && dEnd < end) {
          k = dEnd + 2;
          continue;
        }
      } else {
        const mEnd = input.indexOf('$', k + 1);
        if (mEnd > k + 1 && mEnd < end && !input.slice(k + 1, mEnd).includes('\n')) {
          k = mEnd + 1;
          continue;
        }
      }
    }
    if (c === '`') {
      const cEnd = input.indexOf('`', k + 1);
      if (cEnd > k + 1 && cEnd < end && !input.slice(k + 1, cEnd).includes('\n')) {
        k = cEnd + 1;
        continue;
      }
    }
    if (c === '*') {
      if (!open) {
        if (k + 1 < end && input[k + 1] !== '*' && !/\s/.test(input[k + 1])) {
          open = true;
        }
      } else if (k > start && !/\s/.test(input[k - 1])) {
        open = false;
      }
    }
    k += 1;
  }
  return open;
}

function findClosingBoldIdx(
  input: string,
  contentStart: number,
  sameLineOnly = false,
): number {
  const idx = input.indexOf('**', contentStart);
  if (idx <= contentStart) return -1;
  if (sameLineOnly && input.slice(contentStart, idx).includes('\n')) return -1;
  let starRunEnd = idx + 2;
  while (starRunEnd < input.length && input[starRunEnd] === '*') {
    starRunEnd += 1;
  }
  if (
    starRunEnd - idx === 3 &&
    !/\s/.test(input[idx - 1]) &&
    hasUnclosedSingleItalic(input, contentStart, idx)
  ) {
    return idx + 1;
  }
  return idx;
}

function findClosingItalicIdx(input: string, openStarIdx: number): number {
  const len = input.length;
  const isTripleOpen =
    openStarIdx + 2 < len &&
    input[openStarIdx + 1] === '*' &&
    input[openStarIdx + 2] === '*';

  if (isTripleOpen) {
    if (openStarIdx + 3 >= len || /\s/.test(input[openStarIdx + 3])) return -1;
  } else if (
    openStarIdx + 1 >= len ||
    input[openStarIdx + 1] === '*' ||
    /\s/.test(input[openStarIdx + 1])
  ) {
    return -1;
  }

  let noSameLineBold = false;
  let j = openStarIdx + 1;
  while (j < len) {
    const cur = input[j];
    if (cur === '\n') return -1;
    if (cur === '\\' && j + 1 < len) {
      j += 2;
      continue;
    }
    if (cur === '$') {
      if (j + 1 < len && input[j + 1] === '$') {
        const endDisplay = input.indexOf('$$', j + 2);
        if (endDisplay !== -1 && !input.slice(j + 2, endDisplay).includes('\n')) {
          j = endDisplay + 2;
          continue;
        }
      } else {
        let k = j + 1;
        let mathEnd = -1;
        while (k < len && input[k] !== '\n') {
          if (input[k] === '\\' && k + 1 < len) {
            k += 2;
            continue;
          }
          if (input[k] === '$') {
            mathEnd = k;
            break;
          }
          k += 1;
        }
        if (mathEnd > j + 1) {
          j = mathEnd + 1;
          continue;
        }
      }
    }
    if (cur === '`') {
      const codeEnd = input.indexOf('`', j + 1);
      if (codeEnd > j + 1 && !input.slice(j + 1, codeEnd).includes('\n')) {
        j = codeEnd + 1;
        continue;
      }
    }
    if (cur === '*') {
      if (j + 1 < len && input[j + 1] === '*') {
        if (!noSameLineBold) {
          const boldEnd = findClosingBoldIdx(input, j + 2, true);
          if (boldEnd > j + 2 && !/\s/.test(input[j + 2])) {
            j = boldEnd + 2;
            continue;
          }
          if (boldEnd === -1) {
            noSameLineBold = true;
          }
        }
        while (j < len && input[j] === '*') {
          j += 1;
        }
        continue;
      }
      if (j > openStarIdx + 1 && !/\s/.test(input[j - 1])) {
        return j;
      }
    }
    j += 1;
  }
  return -1;
}
export function tokenizeFormulaText(input: string): InlineToken[] {
  if (!input) return [];
  const tokens: InlineToken[] = [];
  let i = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf) {
      tokens.push({ kind: 'text', value: textBuf });
      textBuf = '';
    }
  };

  const len = input.length;
  let noItalicBeforeLineEnd = -1;
  let noBoldRemaining = false;

  while (i < len) {
    const ch = input[i];

    // Escaped dollar sign \$ -> literal $
    if (ch === '\\' && i + 1 < len && input[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    // Display math: $$ ... $$
    if (ch === '$' && i + 1 < len && input[i + 1] === '$') {
      const endIdx = input.indexOf('$$', i + 2);
      if (endIdx !== -1) {
        const latex = input.slice(i + 2, endIdx).trim();
        if (latex) {
          flushText();
          tokens.push({ kind: 'displayMath', value: latex });
          i = endIdx + 2;
          continue;
        }
      }
    }

    // Inline math: $ ... $
    if (ch === '$') {
      let j = i + 1;
      let foundEnd = -1;
      while (j < len) {
        if (input[j] === '\\' && j + 1 < len) {
          j += 2;
          continue;
        }
        if (input[j] === '$') {
          foundEnd = j;
          break;
        }
        if (input[j] === '\n') {
          break;
        }
        j += 1;
      }
      if (foundEnd > i + 1) {
        const latex = input.slice(i + 1, foundEnd).trim();
        if (latex) {
          flushText();
          tokens.push({ kind: 'inlineMath', value: latex });
          i = foundEnd + 1;
          continue;
        }
      }
    }

    // Italic: * ... * (including triple-star wrappers like ***First**, ...* and nested **bold**)
    if (ch === '*' && i >= noItalicBeforeLineEnd) {
      const italicEnd = findClosingItalicIdx(input, i);
      if (italicEnd > i + 1) {
        const inner = input.slice(i + 1, italicEnd);
        flushText();
        tokens.push({ kind: 'italic', value: inner });
        i = italicEnd + 1;
        continue;
      }
      if (
        (i + 2 < len && input[i + 1] === '*' && input[i + 2] === '*' && !/\s/.test(input[i + 3] ?? ' ')) ||
        (i + 1 < len && input[i + 1] !== '*' && !/\s/.test(input[i + 1]))
      ) {
        const nextNl = input.indexOf('\n', i + 1);
        noItalicBeforeLineEnd = nextNl === -1 ? len : nextNl;
      }
    }

    // Bold: ** ... **
    if (ch === '*' && i + 1 < len && input[i + 1] === '*' && !noBoldRemaining) {
      const endIdx = findClosingBoldIdx(input, i + 2);
      if (endIdx > i + 2) {
        const inner = input.slice(i + 2, endIdx);
        flushText();
        tokens.push({ kind: 'bold', value: inner });
        i = endIdx + 2;
        continue;
      }
      if (endIdx === -1) {
        noBoldRemaining = true;
      }
    }

    // Inline code: ` ... `
    if (ch === '`') {
      const endIdx = input.indexOf('`', i + 1);
      if (endIdx > i + 1 && !input.slice(i + 1, endIdx).includes('\n')) {
        const codeVal = input.slice(i + 1, endIdx);
        flushText();
        tokens.push({ kind: 'code', value: codeVal });
        i = endIdx + 1;
        continue;
      }
    }

    textBuf += ch;
    i += 1;
  }

  flushText();
  return tokens;
}

function renderKatexHtml(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      throwOnError: false,
      displayMode,
      strict: false,
      output: 'htmlAndMathml',
    });
  } catch {
    return latex;
  }
}

function renderInlineTokens(tokens: InlineToken[], keyPrefix: string): React.ReactNode[] {
  return tokens.map((tok, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (tok.kind) {
      case 'text':
        return <React.Fragment key={key}>{tok.value}</React.Fragment>;
      case 'displayMath': {
        const html = renderKatexHtml(tok.value, true);
        return (
          <span
            key={key}
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="formula-ltr block my-2.5 overflow-x-auto text-center"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      case 'inlineMath': {
        const html = renderKatexHtml(tok.value, false);
        return (
          <span
            key={key}
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="formula-ltr inline-block align-middle mx-0.5"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      case 'bold': {
        const innerTokens = tokenizeFormulaText(tok.value);
        return (
          <strong key={key} className="font-bold text-[#163A3A]">
            {renderInlineTokens(innerTokens, `${key}-b`)}
          </strong>
        );
      }
      case 'italic': {
        const innerTokens = tokenizeFormulaText(tok.value);
        return (
          <em key={key} className="italic">
            {renderInlineTokens(innerTokens, `${key}-i`)}
          </em>
        );
      }
      case 'code':
        return (
          <code
            key={key}
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className="font-mono text-[0.9em] px-1.5 py-0.5 mx-0.5 rounded bg-[#E5F1EE] text-[#163A3A] inline-block"
          >
            {tok.value}
          </code>
        );
    }
  });
}

export interface InlineFormulaTextProps {
  text: string;
  className?: string;
  dir?: TextDirection;
}

export function InlineFormulaText({ text, className = '', dir }: InlineFormulaTextProps) {
  const safeText = text ?? '';
  const tokens = tokenizeFormulaText(safeText);
  const resolvedDir = dir ? resolveTextDir(dir, safeText) : undefined;
  return (
    <span
      dir={resolvedDir}
      style={resolvedDir ? { direction: resolvedDir, unicodeBidi: 'isolate' } : undefined}
      className={className}
    >
      {renderInlineTokens(tokens, 'inline')}
    </span>
  );
}

export interface FormulaTextProps {
  text: string;
  className?: string;
  dir?: TextDirection;
}

/**
 * Offline KaTeX & RTL-isolated FormulaText renderer.
 * Supports $$...$$, $...$, **bold**, `code`, bullet lists (- / •), and paragraph breaks.
 */
export function FormulaText({ text, className = '', dir }: FormulaTextProps) {
  if (!text) return null;

  const isAuto = dir === 'auto';
  const explicitBlockDir = dir && dir !== 'auto' ? dir : undefined;

  // Split into blocks by double newline while preserving single newlines inside blocks
  const blocks = text.split(/\n{2,}/);

  return (
    <div
      dir={explicitBlockDir}
      style={
        explicitBlockDir
          ? { direction: explicitBlockDir, unicodeBidi: 'isolate' }
          : undefined
      }
      className={`space-y-3 ${explicitBlockDir ? getTextAlignClass(explicitBlockDir) : ''} ${className}`}
    >
      {blocks.map((block, blockIdx) => {
        const lines = block.split('\n').map((l) => l.trimEnd());
        const nonEmptyLines = lines.filter((l) => l.trim().length > 0);
        if (nonEmptyLines.length === 0) return null;

        // Check if block has bullet lines mixed with a lead-in line or pure bullet list
        const elements: React.ReactNode[] = [];
        let bulletBuffer: string[] = [];
        let paraBuffer: string[] = [];

        const flushBullets = (suffix: number) => {
          if (bulletBuffer.length === 0) return;
          const bulletText = bulletBuffer.join(' ');
          const listDir = isAuto ? resolveTextDir('auto', bulletText) : explicitBlockDir;
          elements.push(
            <ul
              key={`ul-${blockIdx}-${suffix}`}
              dir={listDir}
              style={
                listDir
                  ? { direction: listDir, unicodeBidi: 'isolate' }
                  : undefined
              }
              className={`space-y-1.5 list-disc marker:text-[#009179] ${
                listDir === 'ltr' ? 'pl-5 text-left' : listDir === 'rtl' ? 'pr-5 text-right' : 'pr-5'
              }`}
            >
              {bulletBuffer.map((item, itemIdx) => (
                <li key={`li-${blockIdx}-${suffix}-${itemIdx}`} className="leading-[1.75]">
                  {renderInlineTokens(tokenizeFormulaText(item), `li-${blockIdx}-${suffix}-${itemIdx}`)}
                </li>
              ))}
            </ul>,
          );
          bulletBuffer = [];
        };

        const flushPara = (suffix: number) => {
          if (paraBuffer.length === 0) return;
          const joined = paraBuffer.join('\n');
          const paraDir = isAuto ? resolveTextDir('auto', joined) : undefined;
          elements.push(
            <p
              key={`p-${blockIdx}-${suffix}`}
              dir={paraDir}
              style={
                paraDir
                  ? { direction: paraDir, unicodeBidi: 'isolate' }
                  : undefined
              }
              className={`leading-[1.75] whitespace-pre-line ${
                paraDir ? getTextAlignClass(paraDir) : ''
              }`}
            >
              {renderInlineTokens(tokenizeFormulaText(joined), `p-${blockIdx}-${suffix}`)}
            </p>,
          );
          paraBuffer = [];
        };

        nonEmptyLines.forEach((line, lineIdx) => {
          const trimmed = line.trim();
          const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('• ');
          if (isBullet) {
            flushPara(lineIdx);
            bulletBuffer.push(trimmed.slice(2).trim());
          } else {
            flushBullets(lineIdx);
            paraBuffer.push(line);
          }
        });

        flushBullets(nonEmptyLines.length + 1);
        flushPara(nonEmptyLines.length + 2);

        return <React.Fragment key={`blk-${blockIdx}`}>{elements}</React.Fragment>;
      })}
    </div>
  );
}
