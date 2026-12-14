'use client';

import React from 'react';

export type TokenType =
  | 'keyword'
  | 'builtin'
  | 'string'
  | 'number'
  | 'comment'
  | 'operator'
  | 'plain';

export interface PythonToken {
  type: TokenType;
  value: string;
}

const PYTHON_KEYWORDS = new Set([
  'False',
  'None',
  'True',
  'and',
  'as',
  'assert',
  'async',
  'await',
  'break',
  'class',
  'continue',
  'def',
  'del',
  'elif',
  'else',
  'except',
  'finally',
  'for',
  'from',
  'global',
  'if',
  'import',
  'in',
  'is',
  'lambda',
  'nonlocal',
  'not',
  'or',
  'pass',
  'raise',
  'return',
  'try',
  'while',
  'with',
  'yield',
]);

const PYTHON_BUILTINS = new Set([
  'abs',
  'all',
  'any',
  'bool',
  'dict',
  'enumerate',
  'float',
  'int',
  'isinstance',
  'len',
  'list',
  'max',
  'min',
  'open',
  'print',
  'range',
  'round',
  'set',
  'sorted',
  'str',
  'sum',
  'tuple',
  'type',
  'zip',
  'input',
]);

export const TOKEN_CLASSES: Record<TokenType, string> = {
  keyword: 'text-[#6EE7B7] font-semibold',
  builtin: 'text-[#7DD3FC]',
  string: 'text-[#FDE68A]',
  number: 'text-[#FCA5A5]',
  comment: 'text-[#7FA39E] italic',
  operator: 'text-[#99F6E4]',
  plain: 'text-[#F4F9FC]',
};

/**
 * Safari-safe character scanner tokenizing a single line of Python source
 * without any regex lookbehind assertions.
 */
export function tokenizePythonLine(line: string): PythonToken[] {
  const tokens: PythonToken[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // Line comment
    if (ch === '#') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }

    // String literal ('...' or "...") with optional string prefix (f/r/b/u)
    const isPrefixedQuote =
      (ch === 'f' || ch === 'F' || ch === 'r' || ch === 'R' || ch === 'b' || ch === 'B' || ch === 'u' || ch === 'U') &&
      (line[i + 1] === '"' || line[i + 1] === "'");

    if (ch === '"' || ch === "'" || isPrefixedQuote) {
      const quoteStart = isPrefixedQuote ? i + 1 : i;
      const quote = line[quoteStart];
      let j = quoteStart + 1;
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      tokens.push({ type: 'string', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Number literal
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[0-9._]/.test(line[j])) {
        j += 1;
      }
      tokens.push({ type: 'number', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier / keyword / builtin
    if (/[A-Za-z_]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) {
        j += 1;
      }
      const ident = line.slice(i, j);
      const type: TokenType = PYTHON_KEYWORDS.has(ident)
        ? 'keyword'
        : PYTHON_BUILTINS.has(ident)
          ? 'builtin'
          : 'plain';
      tokens.push({ type, value: ident });
      i = j;
      continue;
    }

    // Operators & punctuation
    if ('+-*/%=<>!&|^~()[]:,.' .includes(ch)) {
      tokens.push({ type: 'operator', value: ch });
      i += 1;
      continue;
    }

    // Whitespace or any other character
    let j = i + 1;
    while (
      j < line.length &&
      line[j] !== '#' &&
      line[j] !== '"' &&
      line[j] !== "'" &&
      !/[0-9A-Za-z_+\-*/%=<>!&|^~()[\]:,.]/.test(line[j])
    ) {
      j += 1;
    }
    tokens.push({ type: 'plain', value: line.slice(i, j) });
    i = j;
  }

  return tokens;
}

export interface PythonCodeLinesProps {
  code: string;
  highlightLines?: number[];
  showLineNumbers?: boolean;
  ariaLabel?: string;
}

/**
 * Renders highlighted Python code in a strict LTR isolated container
 * compatible with RTL Orchid cards.
 */
export function PythonCodeLines({
  code,
  highlightLines = [],
  showLineNumbers = true,
  ariaLabel = 'شيفرة بايثون',
}: PythonCodeLinesProps) {
  const lines = code.replace(/\r\n/g, '\n').split('\n');
  const highlightSet = new Set(highlightLines);

  return (
    <div
      dir="ltr"
      style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
      className="overflow-x-auto bg-[#0F2929] py-2 font-mono text-sm leading-6 text-[#F4F9FC]"
      role="region"
      aria-label={ariaLabel}
    >
      <div className="min-w-full">
        {lines.map((line, idx) => {
          const lineNum = idx + 1;
          const highlighted = highlightSet.has(lineNum);
          const tokens = tokenizePythonLine(line);

          return (
            <div
              key={lineNum}
              data-highlighted={highlighted ? 'true' : undefined}
              className={`flex items-start px-3.5 py-0.5 ${
                highlighted
                  ? 'bg-[#006E5A]/30 border-l-4 border-[#2EC4B6]'
                  : 'border-l-4 border-transparent'
              }`}
            >
              {showLineNumbers && (
                <span
                  aria-hidden="true"
                  className="mr-3 w-6 shrink-0 select-none text-right font-mono text-xs leading-6 text-[#7FA39E]"
                >
                  {lineNum}
                </span>
              )}
              <code className="flex-1 whitespace-pre font-mono">
                {tokens.length === 0 ? (
                  '\u00A0'
                ) : (
                  tokens.map((tok, tokIdx) => (
                    <span key={tokIdx} className={TOKEN_CLASSES[tok.type]}>
                      {tok.value}
                    </span>
                  ))
                )}
              </code>
            </div>
          );
        })}
      </div>
    </div>
  );
}
