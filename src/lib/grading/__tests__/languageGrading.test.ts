// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { QuestionRubric } from '@/types/curriculum';
import {
  GRADE_MAX_ANSWER_LENGTH,
  evaluateShortAnswerLocally,
  evaluateStrictRubricLocally,
  gradeWithProviders,
  isStrictDeterministicGradingPolicy,
  isStrictDeterministicRubric,
  normalizeArabicHarakat,
  normalizeArabicSpelling,
  normalizeEnglishText,
} from '@/lib/grading';

const BANNED_LEARNER_RE = /(?:\u0637\u0627\u0644\u0628|\u0637\u0644\u0627\u0628|\u0637\u0627\u0644\u0628\u0629|\u0637\u0627\u0644\u0628\u0627\u062a|\u062a\u0644\u0645\u064a\u0630)/;

describe('Language grading modes & strict parity helpers', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('sets GRADE_MAX_ANSWER_LENGTH to 2500', () => {
    expect(GRADE_MAX_ANSWER_LENGTH).toBe(2500);
  });

  it('exposes shared strict deterministic policy helpers', () => {
    const baseRubric: QuestionRubric = {
      questionId: 'ar-test-strict',
      courseId: 'prep3-term1-arabic',
      lessonId: 'ar-p3t1-u1-l1',
      sectionId: 's1',
      prompt: 'اكتب الكلمة صحيحة إملائيًا.',
      modelAnswer: 'هدى',
      requiredConcepts: ['هدى'],
      gradeLevel: 'prep3',
    };

    expect(isStrictDeterministicGradingPolicy('strictSpelling')).toBe(true);
    expect(isStrictDeterministicGradingPolicy('strictHarakat')).toBe(true);
    expect(isStrictDeterministicGradingPolicy('semantic')).toBe(false);
    expect(isStrictDeterministicGradingPolicy('englishGrammar')).toBe(false);
    expect(isStrictDeterministicGradingPolicy('essay')).toBe(false);
    expect(isStrictDeterministicGradingPolicy(undefined)).toBe(false);

    expect(isStrictDeterministicRubric(baseRubric)).toBe(false);
    expect(
      isStrictDeterministicRubric({ ...baseRubric, gradingPolicy: 'strictSpelling' }),
    ).toBe(true);
    expect(
      isStrictDeterministicRubric({ ...baseRubric, gradingPolicy: 'strictHarakat' }),
    ).toBe(true);
  });

  it('enforces exact Arabic spelling (hamza, alef maqsura, ta marbuta) in arabicSpelling mode', () => {
    expect(normalizeArabicSpelling('هدى')).toBe('هدى');
    expect(normalizeArabicSpelling('هدا')).toBe('هدا');
    expect(normalizeArabicSpelling('أَكْرَمَ')).toBe('أكرم');
    expect(normalizeArabicSpelling('تبدأ')).not.toBe(normalizeArabicSpelling('تبدء'));
    expect(normalizeArabicSpelling('مدرسة')).not.toBe(normalizeArabicSpelling('مدرسه'));

    // 'هدى' matches 'هدى', rejects 'هدا'
    const hudaMatch = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-arabic',
      localExactMode: 'arabicSpelling',
      answer: 'هدى',
      localRequiredKeywords: ['هدى'],
      modelAnswer: 'هدى',
    });
    expect(hudaMatch.status).toBe('correct');
    expect(hudaMatch.score).toBe(1);
    expect(hudaMatch.feedback).not.toMatch(BANNED_LEARNER_RE);

    const hudaReject = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-arabic',
      localExactMode: 'arabicSpelling',
      answer: 'هدا',
      localRequiredKeywords: ['هدى'],
      modelAnswer: 'هدى',
    });
    expect(hudaReject.status).toBe('incorrect');
    expect(hudaReject.score).toBe(0);
    expect(hudaReject.feedback).not.toMatch(BANNED_LEARNER_RE);

    // 'أكرم' rejects 'اكرم'
    const akramReject = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-arabic',
      localExactMode: 'arabicSpelling',
      answer: 'اكرم',
      localRequiredKeywords: ['أكرم'],
      modelAnswer: 'أكرم',
    });
    expect(akramReject.status).toBe('incorrect');
    expect(akramReject.score).toBe(0);

    // 'تبدأ' rejects 'تبدء'
    const tabdaReject = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-arabic',
      localExactMode: 'arabicSpelling',
      answer: 'تبدء',
      localRequiredKeywords: ['تبدأ'],
      modelAnswer: 'تبدأ',
    });
    expect(tabdaReject.status).toBe('incorrect');
    expect(tabdaReject.score).toBe(0);

    // Prevents accidental substring matches inside another Arabic word
    const substringReject = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-arabic',
      localExactMode: 'arabicSpelling',
      answer: 'هداية',
      localRequiredKeywords: ['هدا'],
      modelAnswer: 'هدا',
    });
    expect(substringReject.status).toBe('incorrect');
    expect(substringReject.score).toBe(0);

    // I4: Decomposed alef + fatha (U+064E) + combining hamza above (U+0654) must compose to 'أ'
    const decomposedAkram = '\u0627\u064E\u0654\u0643\u0652\u0631\u064E\u0645';
    expect(normalizeArabicSpelling(decomposedAkram)).toBe('أكرم');
    expect(normalizeArabicSpelling('\u0627\u0650\u0655\u0643\u0631\u0627\u0645')).toBe('إكرام');
    expect(normalizeArabicSpelling('\u0627\u064E\u0653\u0645\u0627\u0644')).toBe('آمال');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-arabic',
        localExactMode: 'arabicSpelling',
        answer: decomposedAkram,
        localRequiredKeywords: ['أكرم'],
        modelAnswer: 'أكرم',
      }).status,
    ).toBe('correct');
  });

  it('preserves Arabic diacritics in arabicHarakat mode and matches canonical shadda+vowel order', () => {
    expect(normalizeArabicHarakat('مُحْسِن')).not.toBe(normalizeArabicHarakat('مُحْسَن'));
    expect(normalizeArabicHarakat('مُـحْسِن')).toBe(normalizeArabicHarakat('مُحْسِن'));
    // Canonical order: shadda (\u0651) + fatha (\u064E) === fatha + shadda
    expect(normalizeArabicHarakat('مُحَ\u0651د')).toBe(
      normalizeArabicHarakat('مُح\u0651\u064Eد'),
    );

    const exact = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-arabic',
      localExactMode: 'arabicHarakat',
      answer: 'مُحْسِن',
      localRequiredKeywords: ['مُحْسِن'],
      modelAnswer: 'مُحْسِن',
    });
    expect(exact.status).toBe('correct');
    expect(exact.score).toBe(1);
    expect(exact.feedback).not.toMatch(BANNED_LEARNER_RE);

    const wrongVowel = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-arabic',
      localExactMode: 'arabicHarakat',
      answer: 'مُحْسَن',
      localRequiredKeywords: ['مُحْسِن'],
      modelAnswer: 'مُحْسِن',
    });
    expect(wrongVowel.status).toBe('incorrect');
    expect(wrongVowel.score).toBe(0);
    expect(wrongVowel.feedback).not.toMatch(BANNED_LEARNER_RE);
  });

  it('normalizes English contractions, case, and punctuation in english mode', () => {
    expect(normalizeEnglishText("I've lived in Cairo since 2017.")).toBe(
      normalizeEnglishText('I have lived in Cairo since 2017'),
    );
    expect(normalizeEnglishText("She doesn't know they're coming!")).toBe(
      'she does not know they are coming',
    );
    expect(normalizeEnglishText("I can't go")).toBe(
      normalizeEnglishText('I cannot go'),
    );

    const match = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: "I've lived in Cairo since 2017.",
      localRequiredKeywords: ['I have lived in Cairo since 2017'],
      modelAnswer: 'I have lived in Cairo since 2017.',
    });
    expect(match.status).toBe('correct');
    expect(match.score).toBe(1);
    expect(match.feedback).not.toMatch(BANNED_LEARNER_RE);

    // Whole-word matching prevents 'in' from matching 'since'
    const boundaryReject = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: 'since 2017',
      localRequiredKeywords: ['in'],
      modelAnswer: 'in Cairo',
    });
    expect(boundaryReject.status).toBe('incorrect');
    expect(boundaryReject.score).toBe(0);

    // I3: Ambiguous 's (is/has) and 'd (would/had) contractions match valid canonical targets
    // WITHOUT accepting uncontracted wrong grammar ("She is lived", "I would lived", etc.)
    const shesHasMatch = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: "She's lived in Cairo since 2017.",
      localRequiredKeywords: ['She has lived in Cairo since 2017'],
      modelAnswer: 'She has lived in Cairo since 2017.',
    });
    expect(shesHasMatch.status).toBe('correct');
    expect(shesHasMatch.score).toBe(1);

    const sheIsLivedReject = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: 'She is lived in Cairo since 2017.',
      localRequiredKeywords: ['She has lived in Cairo since 2017'],
      modelAnswer: 'She has lived in Cairo since 2017.',
    });
    expect(sheIsLivedReject.status).toBe('incorrect');
    expect(sheIsLivedReject.score).toBe(0);

    const shesIsMatch = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: "She's happy today.",
      localRequiredKeywords: ['She is happy'],
      modelAnswer: 'She is happy today.',
    });
    expect(shesIsMatch.status).toBe('correct');

    const sheHasHappyReject = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: 'She has happy today.',
      localRequiredKeywords: ['She is happy'],
      modelAnswer: 'She is happy today.',
    });
    expect(sheHasHappyReject.status).toBe('incorrect');

    const idHadMatch = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: "I'd lived in Giza before 2015.",
      localRequiredKeywords: ['I had lived in Giza before 2015'],
      modelAnswer: 'I had lived in Giza before 2015.',
    });
    expect(idHadMatch.status).toBe('correct');

    const iWouldLivedReject = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: 'I would lived in Giza before 2015.',
      localRequiredKeywords: ['I had lived in Giza before 2015'],
      modelAnswer: 'I had lived in Giza before 2015.',
    });
    expect(iWouldLivedReject.status).toBe('incorrect');

    const idWouldMatch = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: "I'd go by train.",
      localRequiredKeywords: ['I would go by train'],
      modelAnswer: 'I would go by train.',
    });
    expect(idWouldMatch.status).toBe('correct');

    const iHadGoReject = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: 'I had go by train.',
      localRequiredKeywords: ['I would go by train'],
      modelAnswer: 'I would go by train.',
    });
    expect(iHadGoReject.status).toBe('incorrect');

    // Start-anchored ^ openers match Yes/No questions while rejecting Wh-prefixed misconceptions
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        localExactMode: 'english',
        answer: 'Is it important?',
        localRequiredKeywords: ['^is it|^does it', 'important'],
      }).status,
    ).toBe('correct');
    expect(
      evaluateShortAnswerLocally({
        courseId: 'prep3-term1-english',
        localExactMode: 'english',
        answer: 'Why is it important?',
        localRequiredKeywords: ['^is it|^does it', 'important'],
      }).status,
    ).not.toBe('correct');
  });

  it('evaluates essayStructure using minWordCount and keywords with constructive feedback', () => {
    const ninetyFiveWords = [
      'My', 'personal', 'identity', 'shapes', 'how', 'I', 'see', 'the', 'world', 'every',
      'single', 'day.', 'I', 'try', 'to', 'follow', 'strong', 'values', 'such', 'as',
      'honesty,', 'kindness,', 'and', 'respect', 'when', 'I', 'talk', 'with', 'my', 'family',
      'and', 'friends.', 'When', 'I', 'make', 'good', 'choices', 'at', 'school', 'and',
      'at', 'home,', 'I', 'feel', 'more', 'confident', 'about', 'my', 'future.', 'Learning',
      'new', 'skills', 'helps', 'me', 'grow', 'stronger', 'and', 'understand', 'other', 'people',
      'better.', 'Sometimes', 'life', 'brings', 'difficult', 'challenges,', 'yet', 'staying',
      'true', 'to', 'myself', 'keeps', 'me', 'calm', 'and', 'focused.', 'I', 'believe',
      'every', 'young', 'person', 'can', 'build', 'a', 'bright', 'path', 'through', 'patience,',
      'effort,', 'and', 'clear', 'goals', 'that', 'inspire', 'everyone.',
    ].join(' ');
    expect(ninetyFiveWords.split(/\s+/).length).toBe(95);

    const strongEssay = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'essayStructure',
      minWordCount: 90,
      answer: ninetyFiveWords,
      localKeywords: ['identity', 'values', 'confident'],
      modelAnswer: 'Sample 90-word paragraph about identity, values, and confidence.',
    });
    expect(strongEssay.status).toBe('correct');
    expect(strongEssay.score).toBe(1);
    expect(strongEssay.matchedConcepts).toEqual(['identity', 'values', 'confident']);
    expect(strongEssay.feedback).toContain('95');
    expect(strongEssay.feedback).not.toMatch(BANNED_LEARNER_RE);

    const thirtyWords =
      'I like spending time with my family and playing football every weekend because it makes me happy and healthy when we meet at the park near our quiet neighborhood home.';
    expect(thirtyWords.split(/\s+/).length).toBe(30);

    const weakEssay = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'essayStructure',
      minWordCount: 90,
      answer: thirtyWords,
      localKeywords: ['identity', 'values', 'confident'],
      modelAnswer: 'Sample 90-word paragraph about identity, values, and confidence.',
    });
    expect(weakEssay.status).toBe('incorrect');
    expect(weakEssay.score).toBe(0);
    expect(weakEssay.feedback).toContain('30');
    expect(weakEssay.feedback).toContain('90');
    expect(weakEssay.missingConcepts).toEqual(['identity', 'values', 'confident']);
    expect(weakEssay.feedback).not.toMatch(BANNED_LEARNER_RE);

    // I2: Zero-keyword off-topic essays (45 words or full 90 words) MUST score 'incorrect' (0)
    const fortyFiveUnrelated = Array.from({ length: 45 }, () => 'football').join(' ');
    const offTopic45 = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'essayStructure',
      minWordCount: 90,
      answer: fortyFiveUnrelated,
      localKeywords: ['identity', 'values', 'confident'],
      modelAnswer: 'Sample 90-word paragraph about identity, values, and confidence.',
    });
    expect(offTopic45.status).toBe('incorrect');
    expect(offTopic45.score).toBe(0);
    expect(offTopic45.feedback).toContain('45');
    expect(offTopic45.feedback).toContain('90');

    const ninetyUnrelated = Array.from({ length: 90 }, () => 'weather').join(' ');
    const offTopic90 = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'essayStructure',
      minWordCount: 90,
      answer: ninetyUnrelated,
      localKeywords: ['identity', 'values', 'confident'],
      modelAnswer: 'Sample 90-word paragraph about identity, values, and confidence.',
    });
    expect(offTopic90.status).toBe('incorrect');
    expect(offTopic90.score).toBe(0);
    expect(offTopic90.feedback).not.toContain('مزيد من التوسيع');
    expect(offTopic90.feedback).toContain('الأفكار المطلوبة');

    // Arabic 170-word essayStructure check with Arabic prefixes (والهوية، بالقيم، الثقة)
    const arabicFiller = 'نسعى دائمًا إلى العمل الجاد والتعاون المثمر لبناء مجتمع واعٍ ومستقر. ';
    const arabicEssay175 =
      'إن التمسك والهوية الوطنية والالتزام بالقيم الأصيلة يمنحنا الثقة بالنفس. ' +
      arabicFiller.repeat(16);
    const arabicEssayResult = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-arabic',
      localExactMode: 'essayStructure',
      minWordCount: 170,
      answer: arabicEssay175,
      localKeywords: ['الهوية', 'القيم', 'الثقة'],
      modelAnswer: 'مقال عربي متكامل.',
    });
    expect(arabicEssayResult.status).toBe('correct');
    expect(arabicEssayResult.score).toBe(1);
    expect(arabicEssayResult.matchedConcepts).toEqual(['الهوية', 'القيم', 'الثقة']);
    expect(arabicEssayResult.feedback).not.toMatch(BANNED_LEARNER_RE);

    // Contractions inside essayStructure also honor ambiguous 's / 'd matching
    const contractionEssay = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'essayStructure',
      minWordCount: 10,
      answer: "She's lived in Cairo since 2017 and loves her city very much.",
      localKeywords: ['she has lived'],
      modelAnswer: 'She has lived in Cairo since 2017.',
    });
    expect(contractionEssay.status).toBe('correct');
    expect(contractionEssay.score).toBe(1);

    // Keyword-stuffed short essay cannot bypass minWordCount to get 'correct'
    const shortWithKeywords =
      'My identity and values make me feel confident about life today and tomorrow always.';
    const stuffedEssay = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'essayStructure',
      minWordCount: 90,
      answer: shortWithKeywords,
      localKeywords: ['identity', 'values', 'confident'],
      modelAnswer: 'Sample 90-word paragraph.',
    });
    expect(stuffedEssay.status).toBe('partial');
    expect(stuffedEssay.score).toBe(0.5);
    expect(stuffedEssay.feedback).toContain('90');
  });

  it('delegates strictSpelling and strictHarakat rubrics cleanly via evaluateStrictRubricLocally and returns null for AI policies', () => {
    const spellingRubric: QuestionRubric = {
      questionId: 'ar-q-spelling',
      courseId: 'prep3-term1-arabic',
      lessonId: 'ar-p3t1-u1-l1',
      sectionId: 's1',
      prompt: 'اختر الرسم الإملائي الصحيح لكلمة (هدى).',
      modelAnswer: 'هدى',
      requiredConcepts: ['هدى'],
      gradeLevel: 'prep3',
      gradingPolicy: 'strictSpelling',
    };
    const harakatRubric: QuestionRubric = {
      ...spellingRubric,
      questionId: 'ar-q-harakat',
      modelAnswer: 'مُحْسِن',
      requiredConcepts: ['مُحْسِن'],
      gradingPolicy: 'strictHarakat',
    };

    expect(evaluateStrictRubricLocally(spellingRubric, 'هدى')?.status).toBe('correct');
    expect(evaluateStrictRubricLocally(spellingRubric, 'هدا')?.status).toBe('incorrect');
    expect(evaluateStrictRubricLocally(harakatRubric, 'مُحْسِن')?.status).toBe('correct');
    expect(evaluateStrictRubricLocally(harakatRubric, 'مُحْسَن')?.status).toBe('incorrect');

    // I1: acceptedFormulas act as genuine OR-alternatives, never additive required concepts
    const harakatWithAlternatives: QuestionRubric = {
      ...harakatRubric,
      questionId: 'ar-q-harakat-alts',
      acceptedFormulas: ['مُحْسِنٌ', 'مُحْسِنًا', 'مُحْسِنٍ'],
    };
    for (const accepted of ['مُحْسِن', 'مُحْسِنٌ', 'مُحْسِنًا', 'مُحْسِنٍ']) {
      const res = evaluateStrictRubricLocally(harakatWithAlternatives, accepted);
      expect(res?.status, `Expected ${accepted} to be correct`).toBe('correct');
      expect(res?.score).toBe(1);
    }
    expect(evaluateStrictRubricLocally(harakatWithAlternatives, 'مُحْسَن')?.status).toBe('incorrect');

    // Multi-concept strict rubric: full acceptedFormula passes, partial single word fails
    const multiConceptStrict: QuestionRubric = {
      ...harakatRubric,
      questionId: 'ar-q-harakat-multi',
      modelAnswer: 'مُحْسِن، مُكْرِم',
      requiredConcepts: ['مُحْسِن', 'مُكْرِم'],
      acceptedFormulas: ['مُحْسِنٌ ومُكْرِمٌ'],
    };
    expect(evaluateStrictRubricLocally(multiConceptStrict, 'مُحْسِن، مُكْرِم')?.status).toBe('correct');
    expect(evaluateStrictRubricLocally(multiConceptStrict, 'مُحْسِنٌ ومُكْرِمٌ')?.status).toBe('correct');
    expect(evaluateStrictRubricLocally(multiConceptStrict, 'مُحْسِن')?.status).toBe('partial');
    expect(evaluateStrictRubricLocally(multiConceptStrict, 'مُحْسِنٌ')?.status).toBe('incorrect');

    for (const policy of [undefined, 'semantic', 'englishGrammar', 'essay'] as const) {
      expect(
        evaluateStrictRubricLocally(
          { ...spellingRubric, gradingPolicy: policy },
          'هدى',
        ),
      ).toBeNull();
    }
  });

  it('uses Arabic/English subject labels, policy-specific prompts, and 2500-char limit in providers.ts', async () => {
    vi.stubEnv('GEMINI_API_KEY', 'test-gemini-key');
    const capturedRequests: Array<{ system: string; input: string }> = [];

    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
        const body = JSON.parse(String(init?.body)) as {
          system_instruction?: string;
          input?: string;
        };
        capturedRequests.push({
          system: body.system_instruction ?? '',
          input: body.input ?? '',
        });
        return new Response(
          JSON.stringify({
            steps: [
              {
                type: 'model_output',
                content: [
                  {
                    type: 'text',
                    text: JSON.stringify({
                      status: 'correct',
                      score: 1,
                      feedback: 'إجابة رائعة يا متعلم!',
                      matchedConcepts: [],
                      missingConcepts: [],
                    }),
                  },
                ],
              },
            ],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }),
    );

    const englishGrammarRubric: QuestionRubric = {
      questionId: 'en-q-grammar',
      courseId: 'prep3-term1-english',
      lessonId: 'en-p3t1-u1-l1',
      sectionId: 's1',
      prompt: 'Rewrite using present perfect.',
      modelAnswer: 'I have lived in Cairo since 2017.',
      requiredConcepts: ['have lived', 'since'],
      gradeLevel: 'prep3',
      gradingPolicy: 'englishGrammar',
    };
    await gradeWithProviders(englishGrammarRubric, "I've lived in Cairo since 2017.");

    const longArabicEssay = 'كَتَبْتُ مَقَالًا عَنْ الْهُوِيَّةِ وَالْقِيَمِ. '.repeat(50).trim();
    expect(longArabicEssay.length).toBeGreaterThan(2000);
    expect(longArabicEssay.length).toBeLessThanOrEqual(2500);

    const arabicEssayRubric: QuestionRubric = {
      questionId: 'ar-q-essay',
      courseId: 'prep3-term1-arabic',
      lessonId: 'ar-p3t1-u1-l2',
      sectionId: 's2',
      prompt: 'اكتب مقالًا إقناعيًا.',
      modelAnswer: 'مقال متكامل العناصر.',
      requiredConcepts: ['مقدمة', 'حجج', 'خاتمة'],
      gradeLevel: 'prep3',
      gradingPolicy: 'essay',
    };
    await gradeWithProviders(arabicEssayRubric, longArabicEssay);

    expect(capturedRequests[0].system).toContain('اللغة الإنجليزية');
    expect(capturedRequests[0].system).toMatch(/القواعد|الزمن|grammar|tense/i);

    expect(capturedRequests[1].system).toContain('اللغة العربية');
    expect(capturedRequests[1].system).toMatch(/تنظيم|الترابط|البناء|المقال|essay/i);
    // Entire >2000-char essay must remain intact (not sliced at 1500)
    expect(capturedRequests[1].input).toContain(longArabicEssay);
  });

  it('strips Arabic guillemets («»), guards non-finite minWordCount, and sanitizes all banned learner variants in LLM output', async () => {
    expect(normalizeArabicSpelling('«رأي»')).toBe('رأي');
    const guillemetSpell = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-arabic',
      localExactMode: 'arabicSpelling',
      answer: '«رأي»',
      localRequiredKeywords: ['رأي'],
      modelAnswer: 'رأي',
    });
    expect(guillemetSpell.status).toBe('correct');
    expect(guillemetSpell.score).toBe(1);

    const nonFiniteEssay = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'essayStructure',
      minWordCount: Number.POSITIVE_INFINITY,
      answer: 'Design thinking helps teams define problems and brainstorm practical ideas together.',
      localKeywords: ['design thinking', 'brainstorm'],
      modelAnswer: 'Design thinking helps teams brainstorm ideas.',
    });
    expect(nonFiniteEssay.status).toBe('correct');

    vi.stubEnv('GEMINI_API_KEY', 'test-gemini-key');
    vi.stubGlobal(
      'fetch',
      vi.fn(async () =>
        new Response(
          JSON.stringify({
            steps: [
              {
                type: 'model_output',
                content: [
                  {
                    type: 'text',
                    text: JSON.stringify({
                      status: 'correct',
                      score: 1,
                      feedback:
                        'أحسنت يا \u062a\u0644\u0645\u064a\u0630، ويا \u062a\u0644\u0645\u064a\u0630\u0629، وكذلك \u0627\u0644\u062a\u0644\u0627\u0645\u064a\u0630 جميعًا!',
                      matchedConcepts: [],
                      missingConcepts: [],
                    }),
                  },
                ],
              },
            ],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        ),
      ),
    );

    const rubric: QuestionRubric = {
      questionId: 'ar-q-sanitize-test',
      courseId: 'prep3-term1-arabic',
      lessonId: 'ar-p3t1-u1-l1',
      sectionId: 's1',
      prompt: 'اشرح الفكرة.',
      modelAnswer: 'شرح واضح.',
      requiredConcepts: ['شرح'],
      gradeLevel: 'prep3',
      gradingPolicy: 'semantic',
    };
    const graded = await gradeWithProviders(rubric, 'شرح واضح للفكرة.');
    expect(graded.ok).toBe(true);
    if (graded.ok) {
      expect(graded.result.feedback).not.toMatch(BANNED_LEARNER_RE);
      expect(graded.result.feedback).toContain('متعلم');
      expect(graded.result.feedback).toContain('متعلمة');
      expect(graded.result.feedback).toContain('المتعلمين');
    }
  });

  it('handles CodeRabbit PR #59 regressions: tatweel before NFC, essay apostrophes, ordered slots, distractor rejection, and pre-escape slicing', async () => {
    // #12: tatweel between shadda and fatha normalizes identically to direct harakat
    expect(normalizeArabicHarakat('بَنّـَاء')).toBe(normalizeArabicHarakat('بَنَّاء'));
    const tatweelShadda = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-arabic',
      localExactMode: 'arabicHarakat',
      answer: 'بَنّـَاء مِعْوَان حَذِر',
      localRequiredKeywords: ['بَنَّاء|بَنَّاءٌ', 'مِعْوَان|مِعْوَانٌ', 'حَذِر|حَذِرٌ'],
      modelAnswer: 'بَنَّاء مِعْوَان حَذِر',
    });
    expect(tatweelShadda.status).toBe('correct');

    // #13: straight & curly apostrophes count contractions as 1 word identically
    const straightRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'essayStructure',
      minWordCount: 45,
      answer: "I'm ".repeat(45).trim(),
      localKeywords: ['I am'],
      modelAnswer: 'I am here.',
    });
    const curlyRes = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'essayStructure',
      minWordCount: 45,
      answer: 'I’m '.repeat(45).trim(),
      localKeywords: ['I am'],
      modelAnswer: 'I am here.',
    });
    const straightShort = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'essayStructure',
      minWordCount: 46,
      answer: "I'm ".repeat(45).trim(),
      localKeywords: ['I am'],
      modelAnswer: 'I am here.',
    });
    expect(straightRes.status).toBe('correct');
    expect(curlyRes.status).toBe('correct');
    expect(straightShort.status).not.toBe('correct');

    // #14: preserveOrder validates blank sequence without rejecting incomplete ordered subsets
    const orderedRubric: QuestionRubric = {
      questionId: 'ar-q-ordered',
      courseId: 'prep3-term1-arabic',
      lessonId: 'ar-p3t1-u1-l2',
      sectionId: 's4',
      prompt: 'Fill blanks in order.',
      modelAnswer: 'يحيا يحيى إلى على',
      requiredConcepts: ['يحيا', 'يحيى', 'إلى', 'على'],
      gradeLevel: 'prep3',
      gradingPolicy: 'strictSpelling',
      preserveOrder: true,
    };
    expect(evaluateStrictRubricLocally(orderedRubric, 'يحيا يحيى إلى على')?.status).toBe('correct');
    expect(evaluateStrictRubricLocally(orderedRubric, 'يحيى يحيا على إلى')?.status).toBe('incorrect');
    expect(evaluateStrictRubricLocally(orderedRubric, 'يحيا يحيى إلى')?.status).toBe('partial');

    // #15: distractor chips stuffed alongside valid strict tokens cannot score 'correct'
    const stuffed = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-arabic',
      localExactMode: 'arabicHarakat',
      answer: 'مُحْسِن مُحْسَن مُسْتَجِيب مُسْتَجَاب',
      localRequiredKeywords: ['مُحْسِن|مُحْسِنٌ', 'مُسْتَجِيب|مُسْتَجِيبٌ'],
      modelAnswer: 'مُحْسِن مُسْتَجِيب',
    });
    expect(stuffed.status).toBe('partial');
    expect(stuffed.score).toBe(0.5);

    // #16: sanitizeLearnerAnswerForPrompt bounds BEFORE escaping angle brackets so conclusions stay intact
    let capturedPrompt = '';
    vi.stubEnv('GEMINI_API_KEY', 'test-gemini-key');
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
        const body = JSON.parse(String(init?.body ?? '{}')) as { input?: string };
        capturedPrompt = body.input ?? '';
        return new Response(
          JSON.stringify({
            steps: [
              {
                type: 'model_output',
                content: [
                  {
                    type: 'text',
                    text: JSON.stringify({
                      status: 'correct',
                      score: 1,
                      feedback: 'ممتاز يا متعلم!',
                      matchedConcepts: ['answer'],
                      missingConcepts: [],
                    }),
                  },
                ],
              },
            ],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }),
    );

    const angleAnswer = `${'x < 10; '.repeat(300)} FINAL CONCLUSION`;
    expect(angleAnswer.length).toBeLessThanOrEqual(GRADE_MAX_ANSWER_LENGTH);
    await gradeWithProviders(
      {
        questionId: 'sci-angle-test',
        courseId: 'prep3-term1-science',
        lessonId: 'sci-p3t1-u1-l1',
        sectionId: 's1',
        prompt: 'Explain inequality.',
        modelAnswer: 'Explain.',
        requiredConcepts: ['x'],
        gradeLevel: 'prep3',
        gradingPolicy: 'semantic',
      },
      angleAnswer,
    );
    expect(capturedPrompt).toContain('FINAL CONCLUSION');
    expect(capturedPrompt).toContain('&lt;');

    // #17: localForbiddenKeywords rejects contradictory negation even when required keyword appears
    const contradicted = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: 'He does not feel stressed.',
      localRequiredKeywords: ['stressed'],
      localForbiddenKeywords: ['not stressed|not feel stressed|never stressed|no stress'],
      modelAnswer: 'Sometimes he feels stressed.',
    });
    expect(contradicted.status).toBe('incorrect');
    expect(contradicted.score).toBe(0);
    expect(contradicted.feedback).not.toMatch(BANNED_LEARNER_RE);

    const affirmative = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: 'Sometimes he feels stressed.',
      localRequiredKeywords: ['stressed'],
      localForbiddenKeywords: ['not stressed|not feel stressed|never stressed|no stress'],
      modelAnswer: 'Sometimes he feels stressed.',
    });
    expect(affirmative.status).toBe('correct');
    expect(affirmative.score).toBe(1);

    // #18: forbidden matcher skips locally negated/contrasted claims while still catching unrelated "not" clauses
    const negatedForbidden = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: 'They used natural fertilizers and never used harmful chemicals.',
      localRequiredKeywords: ['natural fertilizers'],
      localForbiddenKeywords: ['used harmful chemicals'],
      modelAnswer: 'They used natural fertilizers with no harmful chemicals.',
    });
    expect(negatedForbidden.status).toBe('correct');
    expect(negatedForbidden.score).toBe(1);

    const contrastedForbidden = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: 'Students showed more respect and did not throw more trash.',
      localRequiredKeywords: ['more respect'],
      localForbiddenKeywords: ['more trash'],
      modelAnswer: 'Students threw less trash and showed more respect.',
    });
    expect(contrastedForbidden.status).toBe('correct');
    expect(contrastedForbidden.score).toBe(1);

    const unrelatedNotStillRejected = evaluateShortAnswerLocally({
      courseId: 'prep3-term1-english',
      localExactMode: 'english',
      answer: 'Students did not complain, they threw more trash.',
      localRequiredKeywords: ['students'],
      localForbiddenKeywords: ['more trash'],
      modelAnswer: 'Students threw less trash.',
    });
    expect(unrelatedNotStillRejected.status).toBe('incorrect');
    expect(unrelatedNotStillRejected.score).toBe(0);
  });
});
