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
  modelAnswer?: string;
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

  const matchedConcepts: string[] = [];
  const missingConcepts: string[] = [];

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
    if (normalizedFormulaAnswer.includes(normToken)) {
      matchedConcepts.push(token);
    } else {
      missingConcepts.push(token);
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

  if (ratio >= 0.65) {
    status = 'correct';
    score = 1;
    feedback =
      'ممتاز يا متعلم! إجابتك تضمّنت العناصر العلمية الأساسية المطلوبة. قارن صياغتك بالإجابة النموذجية.';
  } else if (ratio >= 0.3) {
    status = 'partial';
    score = 0.5;
    feedback =
      'إجابة جزئية موفقة يا متعلم؛ ذكرت بعض الأفكار الصحيحة ويمكنك إكمال الباقي بمراجعة الإجابة النموذجية.';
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
