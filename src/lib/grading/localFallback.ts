import type { GradeResponse, GradeStatus } from './types';

const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
};

export function normalizeArabicText(raw: string): string {
  if (typeof raw !== 'string') return '';
  let out = raw
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (ch) => String(ch.charCodeAt(0) - 0x06f0))
    .toLowerCase();

  out = out.replace(/[،؛؟.,!:"'()[\]{}]/g, ' ');
  return out.replace(/\s+/g, ' ').trim();
}

function mapSubscriptsAndDigits(raw: string): string {
  let mapped = '';
  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw[i];
    mapped += SUBSCRIPT_MAP[ch] ?? ch;
  }

  return mapped
    .replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (ch) => String(ch.charCodeAt(0) - 0x06f0));
}

export function normalizeChemicalToken(raw: string): string {
  if (typeof raw !== 'string') return '';
  return mapSubscriptsAndDigits(raw)
    .replace(/\((?:s|l|g|aq|v)\)/gi, '')
    .replace(/(?:-->|->|⟶|→|=>|=)/g, '->')
    .replace(/[↑↓Δ▲]/g, '')
    .replace(/\s+/g, '')
    .toLowerCase();
}

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
};

export function normalizeMathToken(raw: string): string {
  if (typeof raw !== 'string') return '';
  const withExponents = raw.replace(
    /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g,
    (run) => `^${Array.from(run, (ch) => SUPERSCRIPT_MAP[ch] ?? ch).join('')}`,
  );
  return mapSubscriptsAndDigits(withExponents)
    .replace(/\u066b/g, '.')
    .replace(/−/g, '-')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/\s+/g, '')
    .toLowerCase();
}

export interface LocalEvaluationInput {
  courseId?: string;
  answer: string;
  localKeywords?: string[];
  localFormulaTokens?: string[];
  localRequiredFormulaTokens?: string[];
  modelAnswer?: string;
}

const MATH_TOKEN_LEFT_CHAR_RE = /[a-z0-9_^]/;
const MATH_TOKEN_UNARY_MINUS_LEFT_BLOCK_RE = /[a-z0-9_)\]]/;
const MATH_TOKEN_RIGHT_CHAR_RE = /[a-z0-9^/*+\-(]/;

function includesMathFormulaToken(haystack: string, needle: string): boolean {
  if (!needle) return false;
  const startsWithMinus = needle[0] === '-';
  const checkLeft = startsWithMinus || MATH_TOKEN_LEFT_CHAR_RE.test(needle[0]);
  const checkRight = MATH_TOKEN_RIGHT_CHAR_RE.test(needle[needle.length - 1]);

  let fromIndex = 0;
  while (fromIndex <= haystack.length - needle.length) {
    const idx = haystack.indexOf(needle, fromIndex);
    if (idx === -1) return false;
    const prev = idx > 0 ? haystack[idx - 1] : '';
    const nextIdx = idx + needle.length;
    const next = nextIdx < haystack.length ? haystack[nextIdx] : '';
    const leftBlocked = startsWithMinus
      ? MATH_TOKEN_UNARY_MINUS_LEFT_BLOCK_RE.test(prev)
      : MATH_TOKEN_LEFT_CHAR_RE.test(prev);
    const leftOk = !checkLeft || !leftBlocked;
    const afterNext = nextIdx + 1 < haystack.length ? haystack[nextIdx + 1] : '';
    const rightBlockedByDecimal = next === '.' && /[0-9]/.test(afterNext);
    const rightOk =
      !checkRight || (!MATH_TOKEN_RIGHT_CHAR_RE.test(next) && !rightBlockedByDecimal);
    if (leftOk && rightOk) return true;
    fromIndex = idx + 1;
  }
  return false;
}

export function evaluateShortAnswerLocally(
  input: LocalEvaluationInput,
): GradeResponse {
  const normalizeToken =
    input.courseId === 'prep3-term1-math'
      ? normalizeMathToken
      : normalizeChemicalToken;
  const normalizedAnswer = normalizeArabicText(input.answer);
  const normalizedFormulaAnswer = normalizeToken(input.answer);

  const keywords = (input.localKeywords ?? [])
    .map((k) => k.trim())
    .filter(Boolean);
  const formulaTokens = (input.localFormulaTokens ?? [])
    .map((f) => f.trim())
    .filter(Boolean);
  const requiredFormulaTokens = (input.localRequiredFormulaTokens ?? [])
    .map((f) => f.trim())
    .filter(Boolean);

  const matchedConcepts: string[] = [];
  const missingConcepts: string[] = [];
  const requiredNormSet = new Set(
    requiredFormulaTokens.map((t) => normalizeToken(t)).filter(Boolean),
  );
  const seenFormulaNorms = new Set<string>();
  let missingRequired = false;

  for (const kw of keywords) {
    const normKw = normalizeArabicText(kw);
    if (!normKw) continue;
    if (normalizedAnswer.includes(normKw)) {
      matchedConcepts.push(kw);
    } else {
      missingConcepts.push(kw);
    }
  }

  for (const token of formulaTokens) {
    const normToken = normalizeToken(token);
    if (!normToken) continue;
    seenFormulaNorms.add(normToken);
    const matched =
      input.courseId === 'prep3-term1-math'
        ? includesMathFormulaToken(normalizedFormulaAnswer, normToken)
        : normalizedFormulaAnswer.includes(normToken);
    if (matched) {
      matchedConcepts.push(token);
    } else {
      missingConcepts.push(token);
      if (requiredNormSet.has(normToken)) {
        missingRequired = true;
      }
    }
  }

  for (const reqToken of requiredFormulaTokens) {
    const normReq = normalizeToken(reqToken);
    if (!normReq || seenFormulaNorms.has(normReq)) continue;
    seenFormulaNorms.add(normReq);
    const matched =
      input.courseId === 'prep3-term1-math'
        ? includesMathFormulaToken(normalizedFormulaAnswer, normReq)
        : normalizedFormulaAnswer.includes(normReq);
    if (matched) {
      matchedConcepts.push(reqToken);
    } else {
      missingConcepts.push(reqToken);
      missingRequired = true;
    }
  }

  const totalTargets = matchedConcepts.length + missingConcepts.length;
  const ratio =
    totalTargets > 0
      ? matchedConcepts.length / totalTargets
      : normalizedAnswer.length >= 4
        ? 0.5
        : 0;

  let status: GradeStatus;
  let score: 1 | 0.5 | 0;
  let feedback: string;

  if (ratio >= 0.65 && !missingRequired) {
    status = 'correct';
    score = 1;
    feedback =
      'ممتاز يا متعلم! إجابتك تضمّنت العناصر العلمية الأساسية المطلوبة. قارن صياغتك بالإجابة النموذجية.';
  } else if (ratio >= 0.3) {
    status = 'partial';
    score = 0.5;
    feedback = missingRequired
      ? 'إجابة جزئية موفقة يا متعلم؛ خطواتك صحيحة لكن تأكّد من الناتج النهائي المطلوب في الإجابة النموذجية.'
      : 'إجابة جزئية موفقة يا متعلم؛ ذكرت بعض الأفكار الصحيحة ويمكنك إكمال الباقي بمراجعة الإجابة النموذجية.';
  } else {
    status = 'incorrect';
    score = 0;
    feedback =
      'يمكنك الاطلاع على الإجابة النموذجية ومقارنتها بإجابتك للتأكد من المفاهيم والمعادلات المطلوبة.';
  }

  return {
    ok: true,
    status,
    score,
    feedback,
    matchedConcepts,
    missingConcepts,
    provider: 'local-offline',
    ...(input.modelAnswer ? { modelAnswer: input.modelAnswer } : {}),
  };
}
