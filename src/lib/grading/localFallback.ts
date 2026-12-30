import type { LocalExactMode, QuestionRubric } from '@/types/curriculum';
import { isStrictDeterministicGradingPolicy } from './rubrics';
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

function cleanDigitsPunctuationAndSpace(raw: string): string {
  return raw
    .replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (ch) => String(ch.charCodeAt(0) - 0x06f0))
    .toLowerCase()
    .replace(/[،؛؟.,!:"'()[\]{}«»]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeArabicText(raw: string): string {
  if (typeof raw !== 'string') return '';
  const stripped = raw
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');
  return cleanDigitsPunctuationAndSpace(stripped);
}

/**
 * Preserves hamza/madda forms (أ إ آ ٱ ؤ ئ ء), ta marbuta (ة), and alef maqsura (ى)
 * while stripping harakat and tatweel.
 * Harakat MUST be stripped before NFC so combining hamza/madda marks (CCC=230)
 * remain adjacent to base alef/waw/ya instead of being blocked by vowels (CCC=27-33).
 */
export function normalizeArabicSpelling(raw: string): string {
  if (typeof raw !== 'string') return '';
  const normalized = raw
    .replace(/[\u064B-\u0652\u0656-\u065F\u0670\u0640]/g, '')
    .normalize('NFC');
  return cleanDigitsPunctuationAndSpace(normalized);
}

/**
 * Preserves all Arabic diacritics (harakat/shadda/tanwin), hamza forms, ة, and ى
 * while removing tatweel and canonicalizing combining-mark order via NFC.
 */
export function normalizeArabicHarakat(raw: string): string {
  if (typeof raw !== 'string') return '';
  const normalized = raw.replace(/\u0640/g, '').normalize('NFC');
  return cleanDigitsPunctuationAndSpace(normalized);
}

const ENGLISH_CONTRACTION_ENTRIES: ReadonlyArray<readonly [string, string]> = (
  [
    ["wouldn't", 'would not'],
    ["shouldn't", 'should not'],
    ["couldn't", 'could not'],
    ["mightn't", 'might not'],
    ["mustn't", 'must not'],
    ["needn't", 'need not'],
    ["doesn't", 'does not'],
    ["didn't", 'did not'],
    ["don't", 'do not'],
    ["aren't", 'are not'],
    ["isn't", 'is not'],
    ["wasn't", 'was not'],
    ["weren't", 'were not'],
    ["hasn't", 'has not'],
    ["haven't", 'have not'],
    ["hadn't", 'had not'],
    ["won't", 'will not'],
    ["can't", 'can not'],
    ['cannot', 'can not'],
    ["shan't", 'shall not'],
    ["could've", 'could have'],
    ["should've", 'should have'],
    ["would've", 'would have'],
    ["might've", 'might have'],
    ["must've", 'must have'],
    ["they're", 'they are'],
    ["they've", 'they have'],
    ["they'll", 'they will'],
    ["they'd", 'they would'],
    ["there's", 'there is'],
    ["there'll", 'there will'],
    ["that's", 'that is'],
    ["that'll", 'that will'],
    ["here's", 'here is'],
    ["what's", 'what is'],
    ["who's", 'who is'],
    ["where's", 'where is'],
    ["when's", 'when is'],
    ["how's", 'how is'],
    ["you're", 'you are'],
    ["you've", 'you have'],
    ["you'll", 'you will'],
    ["you'd", 'you would'],
    ["we're", 'we are'],
    ["we've", 'we have'],
    ["we'll", 'we will'],
    ["we'd", 'we would'],
    ["she's", 'she is'],
    ["she'll", 'she will'],
    ["she'd", 'she would'],
    ["he's", 'he is'],
    ["he'll", 'he will'],
    ["he'd", 'he would'],
    ["it's", 'it is'],
    ["it'll", 'it will'],
    ["it'd", 'it would'],
    ["i've", 'i have'],
    ["i'll", 'i will'],
    ["i'm", 'i am'],
    ["i'd", 'i would'],
    ["let's", 'let us'],
  ] as ReadonlyArray<readonly [string, string]>
)
  .slice()
  .sort((a, b) => b[0].length - a[0].length);

const ENGLISH_CONTRACTION_MAP = new Map<string, string>(
  ENGLISH_CONTRACTION_ENTRIES,
);
const ENGLISH_CONTRACTION_RE = new RegExp(
  `\\b(${ENGLISH_CONTRACTION_ENTRIES.map(([k]) => k).join('|')})\\b`,
  'g',
);

export function normalizeEnglishText(raw: string): string {
  if (typeof raw !== 'string') return '';
  const lower = raw
    .replace(/[\u2018\u2019\u02BC`]/g, "'")
    .replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (ch) => String(ch.charCodeAt(0) - 0x06f0))
    .toLowerCase();
  const expanded = lower.replace(
    ENGLISH_CONTRACTION_RE,
    (match) => ENGLISH_CONTRACTION_MAP.get(match) ?? match,
  );
  return expanded
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const ENGLISH_AMBIGUOUS_CONTRACTIONS: Readonly<Record<string, readonly [string, readonly string[]]>> = {
  "he's": ['he', ['is', 'has']],
  "she's": ['she', ['is', 'has']],
  "it's": ['it', ['is', 'has']],
  "that's": ['that', ['is', 'has']],
  "there's": ['there', ['is', 'has']],
  "here's": ['here', ['is', 'has']],
  "what's": ['what', ['is', 'has']],
  "who's": ['who', ['is', 'has']],
  "where's": ['where', ['is', 'has']],
  "when's": ['when', ['is', 'has']],
  "how's": ['how', ['is', 'has']],
  "i'd": ['i', ['would', 'had']],
  "you'd": ['you', ['would', 'had']],
  "he'd": ['he', ['would', 'had']],
  "she'd": ['she', ['would', 'had']],
  "it'd": ['it', ['would', 'had']],
  "we'd": ['we', ['would', 'had']],
  "they'd": ['they', ['would', 'had']],
  "that'd": ['that', ['would', 'had']],
  "there'd": ['there', ['would', 'had']],
};

const ENGLISH_AMBIGUOUS_KEYS = Object.keys(ENGLISH_AMBIGUOUS_CONTRACTIONS).sort(
  (a, b) => b.length - a.length,
);
const ENGLISH_AMBIGUOUS_RE = new RegExp(
  `\\b(${ENGLISH_AMBIGUOUS_KEYS.join('|')})\\b`,
  'g',
);

function tokenizeEnglishAnswerSlots(raw: string): ReadonlyArray<readonly string[]> {
  if (typeof raw !== 'string') return [];
  const lower = raw
    .replace(/[\u2018\u2019\u02BC`]/g, "'")
    .replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (ch) => String(ch.charCodeAt(0) - 0x06f0))
    .toLowerCase();

  // Preserve ambiguous contractions as slot pairs (e.g. she's -> ['she'], ['is', 'has'])
  // so learner contractions match canonical 'has'/'is' or 'had'/'would' targets without
  // accepting uncontracted wrong grammar like "She is lived".
  const slots: Array<readonly string[]> = [];
  let lastIndex = 0;
  ENGLISH_AMBIGUOUS_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = ENGLISH_AMBIGUOUS_RE.exec(lower)) !== null) {
    if (match.index > lastIndex) {
      const before = normalizeEnglishText(lower.slice(lastIndex, match.index));
      if (before) {
        for (const tok of before.split(' ')) {
          slots.push([tok]);
        }
      }
    }
    const [subject, verbAlts] = ENGLISH_AMBIGUOUS_CONTRACTIONS[match[1]];
    slots.push([subject], verbAlts);
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < lower.length) {
    const tail = normalizeEnglishText(lower.slice(lastIndex));
    if (tail) {
      for (const tok of tail.split(' ')) {
        slots.push([tok]);
      }
    }
  }
  return slots;
}

const NEGATABLE_MODAL_TOKENS = new Set([
  'must',
  'should',
  'can',
  'could',
  'will',
  'would',
  'shall',
  'may',
  'might',
]);

const CLAUSE_BREAK_OR_SUBJECT_TOKENS = new Set([
  'and',
  'but',
  'or',
  'so',
  'because',
  'while',
  'although',
  'though',
  'since',
  'if',
  'unless',
  'until',
  'when',
  'where',
  'that',
  'which',
  'who',
  'then',
  'they',
  'he',
  'she',
  'we',
  'you',
  'it',
  'i',
  'students',
  'people',
  'teachers',
  'robots',
  'screens',
  'zeina',
  'ahmed',
]);

const LOCAL_NEGATORS_OR_CONTRASTS = new Set([
  'not',
  'never',
  'no',
  'neither',
  'nor',
  'without',
  'avoid',
  'avoids',
  'avoided',
  'avoiding',
  'prevent',
  'prevents',
  'prevented',
  'preventing',
  'stop',
  'stops',
  'stopped',
  'less',
  'rarely',
  'seldom',
]);

const INTRINSIC_NEGATIVE_STARTERS = new Set([
  'not',
  'no',
  'never',
  'none',
  'nothing',
  'neither',
  'nor',
  'cannot',
  'without',
]);

const EXCLUSIVITY_QUALIFIERS = new Set(['alone', 'only', 'just']);

function isLocallyNegatedOrContrasted(
  answerSlots: ReadonlyArray<readonly string[]>,
  start: number,
): boolean {
  if (start >= 2) {
    const prev2 = answerSlots[start - 2];
    const prev1 = answerSlots[start - 1];
    if (
      (prev2.includes('instead') && prev1.includes('of')) ||
      (prev2.includes('rather') && prev1.includes('than')) ||
      (prev2.includes('other') && prev1.includes('than')) ||
      (prev2.includes('apart') && prev1.includes('from'))
    ) {
      return true;
    }
  }

  for (let k = start - 1; k >= Math.max(0, start - 3); k -= 1) {
    const slot = answerSlots[k];
    if (slot.some((t) => CLAUSE_BREAK_OR_SUBJECT_TOKENS.has(t))) {
      break;
    }
    if (slot.some((t) => LOCAL_NEGATORS_OR_CONTRASTS.has(t))) {
      return true;
    }
  }
  return false;
}

function hasOuterFalsityWrapper(
  answerSlots: ReadonlyArray<readonly string[]>,
  start: number,
): boolean {
  const windowStart = Math.max(0, start - 8);
  for (let k = start - 1; k >= windowStart; k -= 1) {
    const cur = answerSlots[k];
    if (cur.includes('but') || cur.includes('and')) {
      break;
    }
    if (cur.includes('untrue') || cur.includes('false') || cur.includes('disagree')) {
      return true;
    }
    if (k > windowStart) {
      const prev = answerSlots[k - 1];
      if (
        (prev.includes('not') || prev.includes('never')) &&
        (cur.includes('true') || cur.includes('correct') || cur.includes('think') || cur.includes('say'))
      ) {
        return true;
      }
      if (prev.includes('wrong') && (cur.includes('to') || cur.includes('that'))) {
        return true;
      }
    }
  }
  return false;
}

function isForbiddenMatchNegatedOrQualified(
  answerSlots: ReadonlyArray<readonly string[]>,
  start: number,
  targetTokens: readonly string[],
): boolean {
  const firstToken = targetTokens[0] ?? '';
  if (INTRINSIC_NEGATIVE_STARTERS.has(firstToken)) {
    const afterSlot = answerSlots[start + targetTokens.length];
    if (afterSlot?.some((t) => EXCLUSIVITY_QUALIFIERS.has(t))) {
      return true;
    }
    return hasOuterFalsityWrapper(answerSlots, start);
  }
  return isLocallyNegatedOrContrasted(answerSlots, start);
}

function matchesEnglishTokenSlots(
  answerSlots: ReadonlyArray<readonly string[]>,
  phrase: string,
  options?: { isForbidden?: boolean },
): boolean {
  const anchoredStart = phrase.startsWith('^');
  const requireUnnegated = phrase.startsWith('+');
  const cleanPhrase =
    anchoredStart || requireUnnegated ? phrase.slice(1) : phrase;
  if (!cleanPhrase) return false;
  const targetTokens = cleanPhrase.split(' ');
  if (answerSlots.length < targetTokens.length) return false;
  const maxStart = anchoredStart ? 0 : answerSlots.length - targetTokens.length;
  for (let start = 0; start <= maxStart; start += 1) {
    let allMatched = true;
    for (let j = 0; j < targetTokens.length; j += 1) {
      if (!answerSlots[start + j].includes(targetTokens[j])) {
        allMatched = false;
        break;
      }
    }
    if (allMatched) {
      const lastTargetToken = targetTokens[targetTokens.length - 1];
      const nextSlot = answerSlots[start + targetTokens.length];
      if (
        NEGATABLE_MODAL_TOKENS.has(lastTargetToken) &&
        nextSlot?.includes('not')
      ) {
        continue;
      }
      if (requireUnnegated && isLocallyNegatedOrContrasted(answerSlots, start)) {
        continue;
      }
      if (
        options?.isForbidden &&
        isForbiddenMatchNegatedOrQualified(answerSlots, start, targetTokens)
      ) {
        continue;
      }
      return true;
    }
  }
  return false;
}

const ARABIC_CHAR_RE = /[\u0600-\u06FF]/;
const WORD_TOKEN_HAS_ALNUM_RE = /[\p{L}\p{N}]/u;

function includesSpaceBounded(haystack: string, needle: string): boolean {
  if (!needle) return false;
  return ` ${haystack} `.includes(` ${needle} `);
}

function countEssayWords(raw: string): number {
  if (typeof raw !== 'string') return 0;
  const cleaned = raw
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[\u2018\u2019\u02BC`]/g, "'")
    .replace(/[،؛؟.,!:"\u201C\u201D()[\]{}«»—–/\\|]/g, ' ')
    .trim();
  if (!cleaned) return 0;
  return cleaned
    .split(/\s+/)
    .map((token) => token.replace(/^'+|'+$/g, ''))
    .filter((token) => WORD_TOKEN_HAS_ALNUM_RE.test(token)).length;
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
  localForbiddenKeywords?: string[];
  localFormulaTokens?: string[];
  localRequiredFormulaTokens?: string[];
  modelAnswer?: string;
  localExactMode?: LocalExactMode;
  minWordCount?: number;
  preserveOrder?: boolean;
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
  return { display: rawAlts[0].replace(/^[+^]/, ''), norms };
}

function matchOrderedSpecIndices(
  specs: ReadonlyArray<{ display: string; norms: string[] }>,
  tokens: readonly string[],
): Set<number> {
  const n = specs.length;
  const m = tokens.length;
  const matched = new Set<number>();
  if (n === 0 || m === 0) return matched;
  if (m === n) {
    for (let i = 0; i < n; i += 1) {
      if (specs[i]!.norms.includes(tokens[i]!)) {
        matched.add(i);
      }
    }
    return matched;
  }

  const dp: number[][] = Array.from({ length: n + 1 }, () =>
    Array<number>(m + 1).fill(0),
  );
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      if (specs[i]!.norms.includes(tokens[j]!)) {
        dp[i]![j] = 1 + dp[i + 1]![j + 1]!;
      } else {
        dp[i]![j] = Math.max(dp[i + 1]![j]!, dp[i]![j + 1]!);
      }
    }
  }
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (
      specs[i]!.norms.includes(tokens[j]!) &&
      dp[i]![j] === 1 + dp[i + 1]![j + 1]!
    ) {
      matched.add(i);
      i += 1;
      j += 1;
    } else if (dp[i + 1]![j]! >= dp[i]![j + 1]!) {
      i += 1;
    } else {
      j += 1;
    }
  }
  return matched;
}

function buildModeFeedback(params: {
  mode: LocalExactMode;
  status: GradeStatus;
  missingRequired: boolean;
  hitForbidden?: boolean;
  hasUnexpectedStrictToken?: boolean;
  wordCount: number;
  minWords: number;
  missingConcepts: string[];
}): string {
  const {
    mode,
    status,
    missingRequired,
    hitForbidden,
    hasUnexpectedStrictToken,
    wordCount,
    minWords,
    missingConcepts,
  } = params;

  if (mode === 'arabicSpelling') {
    if (status === 'correct') {
      return 'ممتاز يا متعلم! كتبت الكلمات بصورة إملائية صحيحة مطابقة للقواعد المطلوبة.';
    }
    if (status === 'partial') {
      return hasUnexpectedStrictToken && !missingRequired
        ? 'إجابة جزئية يا متعلم؛ تضمّنت إجابتك كلمات إضافية أو رسومًا إملائية خاطئة إلى جانب الصواب — احذف المشتّتات وأبقِ الكلمات الصحيحة فقط.'
        : 'إجابة جزئية يا متعلم؛ بعض الكلمات صحيحة إملائيًا، لكن راجع مواضع الهمزات أو الألف اللينة أو التاء المربوطة في الإجابة النموذجية.';
    }
    return 'انتبه يا متعلم إلى الرسم الإملائي الدقيق (الهمزات، الألف اللينة، التاء المربوطة) وقارن إجابتك بالإجابة النموذجية.';
  }

  if (mode === 'arabicHarakat') {
    if (status === 'correct') {
      return 'أحسنت يا متعلم! الضبط بالشكل صحيح ومطابق للقاعدة الصرفية أو النحوية المطلوبة.';
    }
    if (status === 'partial') {
      return hasUnexpectedStrictToken && !missingRequired
        ? 'إجابة جزئية يا متعلم؛ تضمّنت إجابتك كلمات أو تشكيلات غير صحيحة إلى جانب الصواب — احذف المشتّتات وأبقِ الصيغ الصحيحة فقط.'
        : 'إجابة جزئية يا متعلم؛ جزء من الضبط صحيح، لكن راجع التشكيل المطلوب في الإجابة النموذجية.';
    }
    return 'انتبه يا متعلم إلى الضبط الدقيق بالشكل (الحركات والشدّة)، وقارن تشكيل إجابتك بالإجابة النموذجية.';
  }

  if (mode === 'english') {
    if (status === 'correct') {
      return 'ممتاز يا متعلم! إجابتك الإنجليزية صحيحة ومطابقة للصيغة المطلوبة. قارنها بالإجابة النموذجية.';
    }
    if (hitForbidden) {
      return 'انتبه يا متعلم؛ تضمّنت إجابتك نفيًا أو معنىً معاكسًا للمطلوب — راجع النص والإجابة النموذجية.';
    }
    if (status === 'partial') {
      return 'محاولة جيدة يا متعلم؛ حققت جزءًا من المطلوب، راجع الزمن أو الصياغة في الإجابة النموذجية.';
    }
    return 'راجع الصياغة الإنجليزية المطلوبة وقارن إجابتك بالإجابة النموذجية.';
  }

  if (mode === 'essayStructure') {
    if (status === 'correct') {
      const lengthNote =
        minWords > 0 ? ` (الحد المطلوب: ${minWords} كلمة)` : '';
      return `ممتاز يا متعلم! كتبت ${wordCount} كلمة${lengthNote} وغطيت العناصر الأساسية المطلوبة. قارن صياغتك بالإجابة النموذجية.`;
    }
    if (hitForbidden) {
      return 'انتبه يا متعلم؛ تضمّنت إجابتك نفيًا أو معنىً معاكسًا للمطلوب — راجع النص والإجابة النموذجية.';
    }
    const hints: string[] = [];
    if (minWords > 0 && wordCount < minWords) {
      hints.push(
        `عدد الكلمات الحالي ${wordCount} من أصل ${minWords} كلمة مطلوبة؛ أضف ${minWords - wordCount} كلمة لتكتمل الفكرة.`,
      );
    } else if (minWords === 0 && wordCount < 4) {
      hints.push('إجابتك قصيرة جدًا؛ حاول توسيع الفكرة في جمل واضحة.');
    }
    if (missingConcepts.length > 0) {
      hints.push(`عناصر ناقصة: ${missingConcepts.slice(0, 3).join('، ')}.`);
    }
    const prefix =
      status === 'partial'
        ? 'محاولة جيدة يا متعلم؛ '
        : missingConcepts.length > 0 && (minWords === 0 || wordCount >= minWords)
          ? 'انتبه يا متعلم؛ لم تتضمّن إجابتك الأفكار المطلوبة. '
          : 'تحتاج إجابتك إلى مزيد من التوسيع يا متعلم؛ ';
    return `${prefix}${hints.join(' ')} يمكنك مقارنة نصك بالإجابة النموذجية.`.trim();
  }

  if (status === 'correct') {
    return 'ممتاز يا متعلم! إجابتك تضمّنت العناصر العلمية الأساسية المطلوبة. قارن صياغتك بالإجابة النموذجية.';
  }
  if (status === 'partial') {
    return missingRequired
      ? 'إجابة جزئية موفقة يا متعلم؛ خطواتك صحيحة لكن تأكّد من الناتج النهائي المطلوب في الإجابة النموذجية.'
      : 'إجابة جزئية موفقة يا متعلم؛ ذكرت بعض الأفكار الصحيحة ويمكنك إكمال الباقي بمراجعة الإجابة النموذجية.';
  }
  if (status === 'incorrect' && hitForbidden) {
    return 'انتبه يا متعلم؛ تضمّنت إجابتك نفيًا أو معنىً معاكسًا للمطلوب — راجع النص والإجابة النموذجية.';
  }
  return 'يمكنك الاطلاع على الإجابة النموذجية ومقارنتها بإجابتك للتأكد من المفاهيم والمعادلات المطلوبة.';
}

export function evaluateShortAnswerLocally(
  input: LocalEvaluationInput,
): GradeResponse {
  const mode: LocalExactMode = input.localExactMode ?? 'default';
  const isMathCourse = input.courseId === 'prep3-term1-math';
  const normalizeToken = isMathCourse
    ? normalizeMathToken
    : normalizeChemicalToken;

  const normalizeEnglishKeyword = (val: string): string => {
    const trimmed = val.trim();
    if (trimmed.startsWith('^') || trimmed.startsWith('+')) {
      const normalized = normalizeEnglishText(trimmed.slice(1));
      return normalized ? `${trimmed[0]}${normalized}` : '';
    }
    return normalizeEnglishText(trimmed);
  };

  const normalizeKeyword =
    mode === 'arabicSpelling'
      ? normalizeArabicSpelling
      : mode === 'arabicHarakat'
        ? normalizeArabicHarakat
        : mode === 'english'
          ? normalizeEnglishKeyword
          : normalizeArabicText;

  const normalizedAnswer =
    mode === 'english'
      ? normalizeEnglishText(input.answer)
      : normalizeKeyword(input.answer);
  const normalizedArabicEssayAnswer =
    mode === 'essayStructure' ? normalizeArabicText(input.answer) : '';
  const englishAnswerSlots =
    mode === 'english' || mode === 'essayStructure'
      ? tokenizeEnglishAnswerSlots(input.answer)
      : [];
  const normalizedFormulaAnswer = normalizeToken(input.answer);
  const useSpaceBoundedMatch =
    mode === 'arabicSpelling' || mode === 'arabicHarakat';

  const keywordNormalizer =
    mode === 'essayStructure'
      ? (val: string) =>
          ARABIC_CHAR_RE.test(val)
            ? normalizeArabicText(val)
            : normalizeEnglishKeyword(val)
      : normalizeKeyword;

  const keywordSpecs = (input.localKeywords ?? [])
    .map((k) => parseTokenAlternatives(k, keywordNormalizer))
    .filter((spec): spec is NonNullable<typeof spec> => spec !== null);
  const requiredKeywordSpecs = (input.localRequiredKeywords ?? [])
    .map((k) => parseTokenAlternatives(k, keywordNormalizer))
    .filter((spec): spec is NonNullable<typeof spec> => spec !== null);
  const forbiddenKeywordSpecs = (input.localForbiddenKeywords ?? [])
    .map((k) => parseTokenAlternatives(k, keywordNormalizer))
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
  let hasUnexpectedStrictToken = false;

  const uniqueKeywordSpecs: Array<{
    spec: { display: string; norms: string[] };
    forceRequired: boolean;
  }> = [];
  {
    const requiredKeys = new Set(
      requiredKeywordSpecs.map((spec) => spec.norms.join('|')),
    );
    const seenKeys = new Set<string>();
    for (const entry of [
      ...keywordSpecs.map((spec) => ({ spec, forceRequired: false })),
      ...requiredKeywordSpecs.map((spec) => ({ spec, forceRequired: true })),
    ]) {
      const key = entry.spec.norms.join('|');
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);
      uniqueKeywordSpecs.push({
        spec: entry.spec,
        forceRequired: entry.forceRequired || requiredKeys.has(key),
      });
    }
  }

  const matchesKeywordSpec = (
    spec: {
      display: string;
      norms: string[];
    },
    isForbidden = false,
  ): boolean =>
    spec.norms.some((normKw) => {
      if (useSpaceBoundedMatch) {
        return includesSpaceBounded(normalizedAnswer, normKw);
      }
      if (mode === 'essayStructure') {
        return ARABIC_CHAR_RE.test(normKw)
          ? normalizedArabicEssayAnswer.includes(normKw)
          : matchesEnglishTokenSlots(englishAnswerSlots, normKw, { isForbidden });
      }
      if (mode === 'english') {
        return matchesEnglishTokenSlots(englishAnswerSlots, normKw, { isForbidden });
      }
      return normalizedAnswer.includes(normKw);
    });

  if (useSpaceBoundedMatch && uniqueKeywordSpecs.length > 0) {
    const strictAnswerTokens = normalizedAnswer
      .split(' ')
      .filter((tok) => tok && !/^\d+$/.test(tok));
    const allowedStrictTokens = new Set<string>();
    let maxAllowedStrictTokens = 0;
    for (const { spec } of uniqueKeywordSpecs) {
      let maxSpecLen = 1;
      for (const norm of spec.norms) {
        const parts = norm.split(' ').filter(Boolean);
        for (const p of parts) allowedStrictTokens.add(p);
        if (parts.length > maxSpecLen) maxSpecLen = parts.length;
      }
      maxAllowedStrictTokens += maxSpecLen;
    }

    hasUnexpectedStrictToken =
      strictAnswerTokens.some((tok) => !allowedStrictTokens.has(tok)) ||
      strictAnswerTokens.length > maxAllowedStrictTokens;

    if (input.preserveOrder) {
      const matchedIndices = matchOrderedSpecIndices(
        uniqueKeywordSpecs.map((entry) => entry.spec),
        strictAnswerTokens,
      );
      uniqueKeywordSpecs.forEach(({ spec, forceRequired }, idx) => {
        if (matchedIndices.has(idx)) {
          matchedConcepts.push(spec.display);
        } else {
          missingConcepts.push(spec.display);
          if (forceRequired) missingRequired = true;
        }
      });
    } else {
      for (const { spec, forceRequired } of uniqueKeywordSpecs) {
        if (matchesKeywordSpec(spec)) {
          matchedConcepts.push(spec.display);
        } else {
          missingConcepts.push(spec.display);
          if (forceRequired) missingRequired = true;
        }
      }
    }
  } else {
    for (const { spec, forceRequired } of uniqueKeywordSpecs) {
      if (matchesKeywordSpec(spec)) {
        matchedConcepts.push(spec.display);
      } else {
        missingConcepts.push(spec.display);
        if (forceRequired) missingRequired = true;
      }
    }
  }

  const hitForbidden = forbiddenKeywordSpecs.some((spec) =>
    matchesKeywordSpec(spec, true),
  );

  {
    const requiredFormulaKeys = new Set(
      requiredFormulaSpecs.map((spec) => spec.norms.join('|')),
    );
    const seenFormulaKeys = new Set<string>();
    for (const { spec, forceRequired } of [
      ...formulaSpecs.map((spec) => ({ spec, forceRequired: false })),
      ...requiredFormulaSpecs.map((spec) => ({ spec, forceRequired: true })),
    ]) {
      const key = spec.norms.join('|');
      if (seenFormulaKeys.has(key)) continue;
      seenFormulaKeys.add(key);
      if (
        spec.norms.some((normToken) =>
          isMathCourse
            ? includesMathFormulaToken(normalizedFormulaAnswer, normToken)
            : normalizedFormulaAnswer.includes(normToken),
        )
      ) {
        matchedConcepts.push(spec.display);
      } else {
        missingConcepts.push(spec.display);
        if (forceRequired || requiredFormulaKeys.has(key)) {
          missingRequired = true;
        }
      }
    }
  }

  const totalTargets = matchedConcepts.length + missingConcepts.length;
  const wordCount = mode === 'essayStructure' ? countEssayWords(input.answer) : 0;
  const minWords =
    typeof input.minWordCount === 'number' &&
    Number.isFinite(input.minWordCount) &&
    input.minWordCount > 0
      ? Math.trunc(input.minWordCount)
      : 0;

  let status: GradeStatus;
  let score: 1 | 0.5 | 0;

  if (mode === 'essayStructure') {
    const lengthRatio =
      minWords > 0
        ? Math.min(1, wordCount / minWords)
        : wordCount >= 4
          ? 1
          : 0;
    const keywordRatio =
      totalTargets > 0 ? matchedConcepts.length / totalTargets : lengthRatio;
    const blended = 0.4 * lengthRatio + 0.6 * keywordRatio;
    const meetsMinLength = minWords === 0 || wordCount >= minWords;
    const hasAnyConcept = totalTargets === 0 || matchedConcepts.length > 0;

    if (hitForbidden || !hasAnyConcept) {
      status = 'incorrect';
      score = 0;
    } else if (blended >= 0.65 && !missingRequired && meetsMinLength) {
      status = 'correct';
      score = 1;
    } else if (blended >= 0.3 || lengthRatio >= 0.5) {
      status = 'partial';
      score = 0.5;
    } else {
      status = 'incorrect';
      score = 0;
    }
  } else {
    const ratio =
      totalTargets > 0
        ? matchedConcepts.length / totalTargets
        : normalizedAnswer.length >= 4
          ? 0.5
          : 0;

    if (hitForbidden) {
      status = 'incorrect';
      score = 0;
    } else if (ratio >= 0.65 && !missingRequired && !hasUnexpectedStrictToken) {
      status = 'correct';
      score = 1;
    } else if (
      ratio >= 0.3 ||
      (hasUnexpectedStrictToken && matchedConcepts.length > 0)
    ) {
      status = 'partial';
      score = 0.5;
    } else {
      status = 'incorrect';
      score = 0;
    }
  }

  const feedback = buildModeFeedback({
    mode,
    status,
    missingRequired,
    hitForbidden,
    hasUnexpectedStrictToken,
    wordCount,
    minWords,
    missingConcepts,
  });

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

/**
 * Runs deterministic client/server-shared evaluation for strict Arabic spelling
 * or harakat rubrics, returning null for rubrics that require AI grading.
 */
export function evaluateStrictRubricLocally(
  rubric: QuestionRubric,
  answer: string,
): GradeResponse | null {
  if (!isStrictDeterministicGradingPolicy(rubric.gradingPolicy)) {
    return null;
  }

  const localExactMode: LocalExactMode =
    rubric.gradingPolicy === 'strictSpelling'
      ? 'arabicSpelling'
      : 'arabicHarakat';
  const strictNormalize =
    localExactMode === 'arabicSpelling'
      ? normalizeArabicSpelling
      : normalizeArabicHarakat;

  const requiredConcepts = rubric.requiredConcepts
    .map((concept) => concept.trim())
    .filter(Boolean);
  const acceptedForms = (rubric.acceptedFormulas ?? [])
    .flatMap((entry) => entry.split('|'))
    .map((form) => form.trim())
    .filter(Boolean);

  // Treat rubric.acceptedFormulas as genuine OR-alternatives, never additive concepts:
  // - Single/empty requiredConcepts: fold acceptedForms into OR alternatives on that concept.
  // - Multi-concept requiredConcepts: accept an exact full-answer match against any acceptedForm,
  //   otherwise score strictly against requiredConcepts without inflating totalTargets.
  if (requiredConcepts.length <= 1) {
    const combinedAlternatives = [...requiredConcepts, ...acceptedForms];
    return evaluateShortAnswerLocally({
      courseId: rubric.courseId,
      answer,
      localExactMode,
      preserveOrder: rubric.preserveOrder,
      localRequiredKeywords:
        combinedAlternatives.length > 0
          ? [combinedAlternatives.join('|')]
          : undefined,
      modelAnswer: rubric.modelAnswer,
    });
  }

  const normalizedAnswer = strictNormalize(answer);
  const matchedFullAcceptedForm = acceptedForms.find((form) => {
    const normForm = strictNormalize(form);
    return normForm.length > 0 && normalizedAnswer === normForm;
  });
  if (matchedFullAcceptedForm) {
    return evaluateShortAnswerLocally({
      courseId: rubric.courseId,
      answer,
      localExactMode,
      localRequiredKeywords: [matchedFullAcceptedForm],
      modelAnswer: rubric.modelAnswer,
    });
  }

  return evaluateShortAnswerLocally({
    courseId: rubric.courseId,
    answer,
    localExactMode,
    preserveOrder: rubric.preserveOrder,
    localRequiredKeywords: requiredConcepts,
    modelAnswer: rubric.modelAnswer,
  });
}
