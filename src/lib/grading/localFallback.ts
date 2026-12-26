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
  localRequiredKeywords?: string[];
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

function parseTokenAlternatives(
  rawSpec: string,
  normalizeFn: (val: string) => string,
): { display: string; norms: string[] } | null {
  const rawAlts = rawSpec
    .split('|')
    .map((part) => part.trim())
    .filter(Boolean);
  if (rawAlts.length === 0) return null;
  const norms = Array.from(
    new Set(rawAlts.map((alt) => normalizeFn(alt)).filter(Boolean)),
  );
  if (norms.length === 0) return null;
  return { display: rawAlts[0], norms };
}

export function evaluateShortAnswerLocally(
  input: LocalEvaluationInput,
): GradeResponse {
  const isMathCourse = input.courseId === 'prep3-term1-math';
  const normalizeToken = isMathCourse
    ? normalizeMathToken
    : normalizeChemicalToken;
  const normalizedAnswer = normalizeArabicText(input.answer);
  const normalizedFormulaAnswer = normalizeToken(input.answer);

  const keywordSpecs = (input.localKeywords ?? [])
    .map((k) => parseTokenAlternatives(k, normalizeArabicText))
    .filter((spec): spec is NonNullable<typeof spec> => spec !== null);
  const requiredKeywordSpecs = (input.localRequiredKeywords ?? [])
    .map((k) => parseTokenAlternatives(k, normalizeArabicText))
    .filter((spec): spec is NonNullable<typeof spec> => spec !== null);
  const formulaSpecs = (input.localFormulaTokens ?? [])
    .map((f) => parseTokenAlternatives(f, normalizeToken))
    .filter((spec): spec is NonNullable<typeof spec> => spec !== null);
  const requiredFormulaSpecs = (input.localRequiredFormulaTokens ?? [])
    .map((f) => parseTokenAlternatives(f, normalizeToken))
    .filter((spec): spec is NonNullable<typeof spec> => spec !== null);

  const matchedConcepts: string[] = [];
  const missingConcepts: string[] = [];
  let missingRequired = false;

  const evaluateSpecs = (
    primarySpecs: Array<{ display: string; norms: string[] }>,
    requiredSpecs: Array<{ display: string; norms: string[] }>,
    matcher: (norms: string[]) => boolean,
  ) => {
    const requiredKeys = new Set(
      requiredSpecs.map((spec) => spec.norms.join('|')),
    );
    const seenKeys = new Set<string>();
    const entries = [
      ...primarySpecs.map((spec) => ({ spec, forceRequired: false })),
      ...requiredSpecs.map((spec) => ({ spec, forceRequired: true })),
    ];

    for (const { spec, forceRequired } of entries) {
      const key = spec.norms.join('|');
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);
      if (matcher(spec.norms)) {
        matchedConcepts.push(spec.display);
      } else {
        missingConcepts.push(spec.display);
        if (forceRequired || requiredKeys.has(key)) {
          missingRequired = true;
        }
      }
    }
  };

  evaluateSpecs(keywordSpecs, requiredKeywordSpecs, (norms) =>
    norms.some((normKw) => normalizedAnswer.includes(normKw)),
  );
  evaluateSpecs(formulaSpecs, requiredFormulaSpecs, (norms) =>
    norms.some((normToken) =>
      isMathCourse
        ? includesMathFormulaToken(normalizedFormulaAnswer, normToken)
        : normalizedFormulaAnswer.includes(normToken),
    ),
  );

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
