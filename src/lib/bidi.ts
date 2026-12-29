import type { TextDirection } from '@/types/curriculum';

export type { TextDirection };
export type ResolvedTextDirection = 'rtl' | 'ltr';

const LATIN_LETTER_RE = /[A-Za-z]/g;
const ARABIC_LETTER_RE =
  /[\u0621-\u063F\u0641-\u064A\u0671-\u06D3\u06FA-\u06FF\u0750-\u077F\u08A0-\u08FF]/g;

/**
 * Safari-safe scanner that removes LaTeX math ($...$, $$...$$) and Markdown
 * code spans/fences before counting scripts, preventing LaTeX commands from
 * tipping Arabic prose to LTR. Contains zero regex lookbehinds.
 */
function stripMathAndCode(input: string): string {
  if (!input) return '';
  let out = '';
  let i = 0;
  const len = input.length;

  while (i < len) {
    const ch = input[i];

    // Escaped dollar sign \$
    if (ch === '\\' && i + 1 < len && input[i + 1] === '$') {
      i += 2;
      continue;
    }

    // Fenced code block ```...```
    if (ch === '`' && input.slice(i, i + 3) === '```') {
      const endIdx = input.indexOf('```', i + 3);
      if (endIdx !== -1) {
        out += ' ';
        i = endIdx + 3;
        continue;
      }
    }

    // Inline code `...`
    if (ch === '`') {
      const endIdx = input.indexOf('`', i + 1);
      if (endIdx > i + 1 && !input.slice(i + 1, endIdx).includes('\n')) {
        out += ' ';
        i = endIdx + 1;
        continue;
      }
    }

    // Display math $$...$$
    if (ch === '$' && i + 1 < len && input[i + 1] === '$') {
      const endIdx = input.indexOf('$$', i + 2);
      if (endIdx !== -1) {
        out += ' ';
        i = endIdx + 2;
        continue;
      }
    }

    // Inline math $...$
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
        out += ' ';
        i = foundEnd + 1;
        continue;
      }
    }

    out += ch;
    i += 1;
  }

  return out;
}

/**
 * Resolves BiDi direction deterministically using explicit override or
 * Latin-vs-Arabic letter counting (falls back to 'rtl' for empty/tied text).
 */
export function resolveTextDir(
  explicit?: TextDirection,
  sampleText?: string,
): ResolvedTextDirection {
  if (explicit === 'ltr') return 'ltr';
  if (explicit === 'rtl') return 'rtl';

  const cleaned = stripMathAndCode(sampleText ?? '');
  if (!cleaned) return 'rtl';

  const latinCount = cleaned.match(LATIN_LETTER_RE)?.length ?? 0;
  const arabicCount = cleaned.match(ARABIC_LETTER_RE)?.length ?? 0;

  return latinCount > arabicCount ? 'ltr' : 'rtl';
}

/**
 * Tile-level BiDi resolver: omitting `dir` preserves the RTL default for
 * existing Arabic subjects (Science, ICT, Math, Social Studies).
 */
export function resolveTileDir(
  explicit?: TextDirection,
  sampleText?: string,
): ResolvedTextDirection {
  if (!explicit) return 'rtl';
  return resolveTextDir(explicit, sampleText);
}

export function getTextAlignClass(
  dir: ResolvedTextDirection,
): 'text-left' | 'text-right' {
  return dir === 'ltr' ? 'text-left' : 'text-right';
}
