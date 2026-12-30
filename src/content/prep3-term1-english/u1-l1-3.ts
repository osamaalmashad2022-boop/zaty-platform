import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  EN_U1_L1_FLASHCARDS,
  EN_U1_L2_FLASHCARDS,
  EN_U1_L3_FLASHCARDS,
} from './u1-flashcards';

// ---------------------------------------------------------------------------
// Unit 1 Lessons 1–3 Rubrics
// ---------------------------------------------------------------------------

export const EN_U1_L1_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u1-l1-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l1',
  sectionId: 'en-p3t1-u1-l1-s2',
  prompt: '1. How does Ahmed feel about social media?',
  modelAnswer: 'Sometimes he feels stressed from social media to change how he acts or dresses.',
  requiredConcepts: ['stressed'],
  forbiddenConcepts: ['not stressed|not feel stressed|not feels stressed|never stressed|never feel stressed|never feels stressed|no stress'],
  commonMisconceptions: [
    'Saying Ahmed loves copying everything on social media instead of noting he feels stressed by it.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L1_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u1-l1-read-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l1',
  sectionId: 'en-p3t1-u1-l1-s2',
  prompt: '2. What helps Ahmed stay confident?',
  modelAnswer: 'Self-discovery, reminding himself to be real, and having strength and self-respect.',
  requiredConcepts: ['self-discovery|be real|being real|stay real|staying real|self-respect|strength'],
  forbiddenConcepts: ['not confident|no confidence|lack confidence|popular builds|popularity builds|popular makes'],
  commonMisconceptions: [
    'Saying being popular or the loudest person in class builds his confidence.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L1_RUBRIC_GAP1: QuestionRubric = {
  questionId: 'en-q-u1-l1-gap-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l1',
  sectionId: 'en-p3t1-u1-l1-s3',
  prompt: 'Ex 5 (1): ..... helps you overcome life’s challenges.',
  modelAnswer: 'Strength',
  requiredConcepts: ['strength'],
  commonMisconceptions: [
    'Using "stressed" (a negative feeling) instead of the positive noun needed as subject.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L1_RUBRIC_GAP2: QuestionRubric = {
  questionId: 'en-q-u1-l1-gap-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l1',
  sectionId: 'en-p3t1-u1-l1-s3',
  prompt: 'Ex 5 (2): So much homework usually makes people feel ..... .',
  modelAnswer: 'stressed',
  requiredConcepts: ['stressed'],
  commonMisconceptions: [
    'Putting a noun like "confidence" after "feel" instead of an adjective describing pressure.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L2_RUBRIC_LEILA: QuestionRubric = {
  questionId: 'en-q-u1-l2-leila-id',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l2',
  sectionId: 'en-p3t1-u1-l2-s2',
  prompt: 'According to Leila, what does identity mean?',
  modelAnswer: 'Identity is not just your name or where you are from — it is your personality, values, and dreams.',
  requiredConcepts: ['personality|values|dreams'],
  forbiddenConcepts: ['not your personality|not personality|not about personality|not values|not your values|not dreams|not your dreams|no personality|never personality|neither personality'],
  commonMisconceptions: [
    'Limiting identity to a person’s name or address only.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L2_RUBRIC_MAGDI_1: QuestionRubric = {
  questionId: 'en-q-u1-l2-magdi-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l2',
  sectionId: 'en-p3t1-u1-l2-s2',
  prompt: 'Ex 5 (1): What did Dr. Magdi Yacoub enjoy reading about when he was young?',
  modelAnswer: 'He enjoyed reading about science and medicine.',
  requiredConcepts: ['science', 'medicine'],
  commonMisconceptions: [
    'Leaving out one of the two subjects mentioned in the audioscript.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L2_RUBRIC_MAGDI_2: QuestionRubric = {
  questionId: 'en-q-u1-l2-magdi-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l2',
  sectionId: 'en-p3t1-u1-l2-s2',
  prompt: 'Ex 5 (2): What was Dr. Magdi Yacoub’s true purpose in life?',
  modelAnswer: 'To save lives.',
  requiredConcepts: ['save|saving|saved', 'lives|life'],
  commonMisconceptions: [
    'Writing only "to read books" instead of his life purpose as a heart surgeon.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L2_RUBRIC_EX7_1: QuestionRubric = {
  questionId: 'en-q-u1-l2-ex7-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l2',
  sectionId: 'en-p3t1-u1-l2-s3',
  prompt: 'Ex 7 (1): My sister ..... (break) her phone again!',
  modelAnswer: 'has broken',
  requiredConcepts: ['has broken'],
  acceptedFormulas: ['My sister has broken her phone again!'],
  commonMisconceptions: [
    'Using "have" with singular "My sister" or using past simple "broke" instead of p.p. "broken".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L2_RUBRIC_EX7_2: QuestionRubric = {
  questionId: 'en-q-u1-l2-ex7-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l2',
  sectionId: 'en-p3t1-u1-l2-s3',
  prompt: 'Ex 7 (2): I ..... (not see) that movie yet.',
  modelAnswer: 'have not seen',
  requiredConcepts: ['have not seen'],
  acceptedFormulas: ['I have not seen that movie yet.'],
  commonMisconceptions: [
    'Using "saw" instead of the past participle "seen", or "has" with "I".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L2_RUBRIC_EX7_3: QuestionRubric = {
  questionId: 'en-q-u1-l2-ex7-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l2',
  sectionId: 'en-p3t1-u1-l2-s3',
  prompt: 'Ex 7 (3): We ..... (read) three chapters already.',
  modelAnswer: 'have read',
  requiredConcepts: ['have read'],
  acceptedFormulas: ['We have read three chapters already.'],
  commonMisconceptions: [
    'Writing "has" with plural "We" or adding "-ed" to the irregular verb "read".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L2_RUBRIC_EX7_5: QuestionRubric = {
  questionId: 'en-q-u1-l2-ex7-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l2',
  sectionId: 'en-p3t1-u1-l2-s3',
  prompt: 'Ex 7 (5): She ..... (study) English since she was a child.',
  modelAnswer: 'has studied',
  requiredConcepts: ['has studied'],
  acceptedFormulas: ['She has studied English since she was a child.'],
  commonMisconceptions: [
    'Using "have" instead of "has" or keeping "studied" in simple past without "has".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L2_RUBRIC_EX7_7: QuestionRubric = {
  questionId: 'en-q-u1-l2-ex7-7',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l2',
  sectionId: 'en-p3t1-u1-l2-s3',
  prompt: 'Ex 7 (7) Passive: The window has ..... (break).',
  modelAnswer: 'been broken',
  requiredConcepts: ['been broken'],
  acceptedFormulas: ['The window has been broken.'],
  commonMisconceptions: [
    'Omitting "been" in the Present Perfect Passive ("has broken" changes the window into the doer).',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L3_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u1-l3-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l3',
  sectionId: 'en-p3t1-u1-l3-s2',
  prompt: 'Ex 3b (2): What assignment did Ms. Hanan give the class?',
  modelAnswer: 'Create your Identity Map to show who you are — your dreams, values, and challenges.',
  requiredConcepts: ['identity map'],
  commonMisconceptions: [
    'Forgetting the exact name of the project ("Identity Map").',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L3_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u1-l3-read-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l3',
  sectionId: 'en-p3t1-u1-l3-s2',
  prompt: 'Ex 3b (3): How did Leila show that she liked Nour’s portrait?',
  modelAnswer: 'Even Leila, the girl in the front row, gave her a thumbs-up.',
  requiredConcepts: ['thumbs-up|thumbs up'],
  commonMisconceptions: [
    'Confusing Leila’s reaction with Ms. Hanan’s sentence after class.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L1_3_RUBRICS: Record<string, QuestionRubric> = {
  [EN_U1_L1_RUBRIC_Q1.questionId]: EN_U1_L1_RUBRIC_Q1,
  [EN_U1_L1_RUBRIC_Q2.questionId]: EN_U1_L1_RUBRIC_Q2,
  [EN_U1_L1_RUBRIC_GAP1.questionId]: EN_U1_L1_RUBRIC_GAP1,
  [EN_U1_L1_RUBRIC_GAP2.questionId]: EN_U1_L1_RUBRIC_GAP2,
  [EN_U1_L2_RUBRIC_LEILA.questionId]: EN_U1_L2_RUBRIC_LEILA,
  [EN_U1_L2_RUBRIC_MAGDI_1.questionId]: EN_U1_L2_RUBRIC_MAGDI_1,
  [EN_U1_L2_RUBRIC_MAGDI_2.questionId]: EN_U1_L2_RUBRIC_MAGDI_2,
  [EN_U1_L2_RUBRIC_EX7_1.questionId]: EN_U1_L2_RUBRIC_EX7_1,
  [EN_U1_L2_RUBRIC_EX7_2.questionId]: EN_U1_L2_RUBRIC_EX7_2,
  [EN_U1_L2_RUBRIC_EX7_3.questionId]: EN_U1_L2_RUBRIC_EX7_3,
  [EN_U1_L2_RUBRIC_EX7_5.questionId]: EN_U1_L2_RUBRIC_EX7_5,
  [EN_U1_L2_RUBRIC_EX7_7.questionId]: EN_U1_L2_RUBRIC_EX7_7,
  [EN_U1_L3_RUBRIC_Q1.questionId]: EN_U1_L3_RUBRIC_Q1,
  [EN_U1_L3_RUBRIC_Q2.questionId]: EN_U1_L3_RUBRIC_Q2,
};

// ---------------------------------------------------------------------------
// Lesson 1: Beyond My Looks (pp. 14–15)
// ---------------------------------------------------------------------------

export const ENGLISH_U1_LESSON_1: LessonPack = {
  id: 'en-p3t1-u1-l1',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u1',
  order: 1,
  title: 'Lesson 1: Beyond My Looks',
  subtitle: 'الوحدة الأولى: نص أحمد من الجيزة ومفردات الهوية الشخصية (ص ١٤–١٥)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u1/cover-u1.jpg',
  summary:
    'يقرأ المتعلم نص "Who I Am Beyond My Looks" لأحمد (١٥ عامًا من الجيزة)، ويتقن مفردات الهوية والقيم واكتشاف الذات واحترامها.',
  objectives: [
    'يحدد تفاصيل محددة من نص أحمد حول الهوية وضغط وسائل التواصل الاجتماعي.',
    'يصل مفردات الهوية (background, identity, self-discovery, value) بمعانيها الإنجليزية الدقيقة.',
    'يستخدم مفردات strength وconfidence وvalue وstressed في سياقها الصحيح.',
  ],
  prevLessonId: 'en-p3t1-start-l1',
  nextLessonId: 'en-p3t1-u1-l2',
  mediaAssets: ['english/u1/cover-u1.jpg'],
  flashcards: EN_U1_L1_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u1-l1-s1',
      title: 'مدخل الوحدة الأولى وأهداف الدرس',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u1-l1-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Unit 1 · Lesson 1: Beyond My Looks',
            subtitle: 'Personal Identity — كتاب الوزارة ص ١٣–١٥',
            badge: 'الدرس ١ من ٦',
            durationMin: 30,
            body: 'هل تحدّد هويتنا مظهرنا الخارجي أم قيمنا وما بداخلنا؟ نستكشف في هذا الدرس تجربة أحمد (١٥ عامًا) ونتعلم مفردات الهوية الشخصية.',
          },
        },
        {
          id: 'en-t-u1-l1-s1-reflect',
          type: 'shortAnswer',
          trackProgress: false,
          data: {
            dir: 'auto',
            ungraded: true,
            reflectionKey: 'en-ref-u1-identity-opener',
            prompt:
              'سؤال افتتاحي غير مُقيَّم: What is more important to you: how you look or what is inside you? Write one or two short sentences. (سنستدعي إجابتك في الدرس السادس!)',
            placeholder: 'I think what is inside you is more important because...',
            hint: 'عبّر عن رأيك الشخصي بحرية؛ سيُحفظ محليًا لمراجعته في ختام الوحدة.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u1-l1-s2',
      title: 'Reading: Who I Am Beyond My Looks (ص ١٤)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u1-l1-s2-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Who I Am Beyond My Looks',
            body: 'At school, many students think they must look or act a certain way to fit in. But I’ve learned that my **identity** isn’t about what others see – it’s about who I really am inside.\n\nI’m Ahmed, 15 years old, and I live in Giza. My **background** is simple: I come from a family that **values** hard work and kindness. These **beliefs** shape my character and help me know what’s right. I may not be the loudest person in class, but I believe listening is one of my **strengths**.\n\nSometimes, I feel **stressed** from social media to change how I act or dress. But I remind myself that being real is more important than being popular.\n\nThrough **self-discovery**, I’ve found more confidence. I now know that being **unique** doesn’t mean being strange – it means being real. And with **strength** and **self-respect**, I can grow into the person I want to be.',
          },
        },
        {
          id: 'en-t-u1-l1-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 1 · Lesson 1 Glossary Flashcards',
            cards: EN_U1_L1_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u1-l1-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l1-read-1',
            localExactMode: 'english',
            prompt: 'Ex 3 (1): How does Ahmed feel about social media?',
            placeholder: 'Write one short sentence from paragraph 3...',
            hint: 'Look at the feeling adjective right after "Sometimes, I feel ..." in paragraph 3.',
            modelAnswer: 'Sometimes he feels stressed from social media to change how he acts or dresses.',
            localRequiredKeywords: ['stressed'],
            localForbiddenKeywords: ['not stressed|not feel stressed|not feels stressed|never stressed|never feel stressed|never feels stressed|no stress'],
          },
        },
        {
          id: 'en-t-u1-l1-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l1-read-2',
            localExactMode: 'english',
            prompt: 'Ex 3 (2): What helps Ahmed stay confident?',
            placeholder: 'Mention what helped him grow more confident...',
            hint: 'Check the last paragraph for the phrase describing how he learned about himself.',
            modelAnswer: 'Self-discovery, reminding himself to be real, and having strength and self-respect.',
            localRequiredKeywords: ['self-discovery|be real|being real|stay real|staying real|self-respect|strength'],
            localForbiddenKeywords: ['not confident|no confidence|lack confidence|popular builds|popularity builds|popular makes'],
          },
        },
        {
          id: 'en-t-u1-l1-s2-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 1 · L1 · Ex 3 (3–4) · ص ١٥',
            question: 'Which two values come from Ahmed’s family background?',
            options: [
              { id: 'a', text: 'Being loud and being famous', isCorrect: false, feedback: 'غير صحيح؛ ذكر أحمد أنه ليس أعلى صوت في الفصل وأن الصدق أهم من الشهرة.' },
              { id: 'b', text: 'Hard work and kindness', isCorrect: true, feedback: 'صحيح تمامًا! قال أحمد: "I come from a family that values hard work and kindness".' },
              { id: 'c', text: 'Fashion and social media trends', isCorrect: false, feedback: 'غير صحيح؛ وسائل التواصل الاجتماعي كانت تسبب له توترًا لا قيمًا أسرية.' },
              { id: 'd', text: 'Competition and popularity', isCorrect: false, feedback: 'غير صحيح؛ أكّد أحمد أن كونه حقيقيًا أهم من أن يكون مشهورًا.' },
            ],
            explanation: 'تقدّر أسرة أحمد العمل الجاد واللطف (hard work and kindness)، وهي المبادئ التي تشكّل شخصيته.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u1-l1-s3',
      title: 'Vocabulary Practice: Ex 4 & Ex 5 (ص ١٥)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u1-l1-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4: Match each word from Column A with its meaning from Column B.',
            pairs: [
              { id: 'u1l1-m1', left: 'background', right: 'where someone comes from' },
              { id: 'u1l1-m2', left: 'identity', right: 'who a person is' },
              { id: 'u1l1-m3', left: 'self-discovery', right: 'learning more about who you are' },
              { id: 'u1l1-m4', left: 'value (v.)', right: 'have a high opinion of someone or something' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ جميع مفردات الهوية الأربع بدقة وفق ص ١٥.',
              incorrect: 'راجع بطاقات المفردات في القسم السابق ثم أعد المطابقة بين الكلمة وتعريفها.',
            },
          },
        },
        {
          id: 'en-t-u1-l1-s3-gap1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l1-gap-1',
            localExactMode: 'english',
            prompt: 'Ex 5 (1): Fill in the blank from [confidence, value, strength, stressed]: "..... helps you overcome life’s challenges."',
            placeholder: 'Write one word...',
            hint: 'You need a positive noun meaning the quality that helps you recover from difficulty.',
            modelAnswer: 'Strength',
            localRequiredKeywords: ['strength'],
          },
        },
        {
          id: 'en-t-u1-l1-s3-gap2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l1-gap-2',
            localExactMode: 'english',
            prompt: 'Ex 5 (2): Fill in the blank from [confidence, value, strength, stressed]: "So much homework usually makes people feel ..... ."',
            placeholder: 'Write one word...',
            hint: 'Choose the adjective describing a worried or nervous feeling.',
            modelAnswer: 'stressed',
            localRequiredKeywords: ['stressed'],
          },
        },
        {
          id: 'en-t-u1-l1-s3-gap3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 1 · L1 · Ex 5 (3–4) · ص ١٥',
            question: 'Choose the pair that correctly completes (3) "His ..... grew after scoring three goals." and (4) "People usually ..... scientists."',
            options: [
              { id: 'a', text: '(3) stressed — (4) strength', isCorrect: false, feedback: 'غير صحيح؛ لا يصح أن ينمو التوتر بعد إحراز ثلاثة أهداف، ولا يصح وضع اسم مكان الفعل في (4).' },
              { id: 'b', text: '(3) value — (4) confidence', isCorrect: false, feedback: 'غير صحيح؛ ترتيب المعنيين معكوس بالنسبة لموقع الفعل والاسم.' },
              { id: 'c', text: '(3) confidence — (4) value', isCorrect: true, feedback: 'أحسنت! تنمو الثقة بالنفس (confidence) بعد النجاح، ونقدّر (value) العلماء.' },
              { id: 'd', text: '(3) strength — (4) stressed', isCorrect: false, feedback: 'غير صحيح؛ كلمة stressed صفة لا تصلح فعلًا بعد "People usually".' },
            ],
            explanation: 'الجملة (3) تحتاج الاسم "confidence" (الثقة بالنفس)، والجملة (4) تحتاج الفعل "value" (يُقدّر).',
          },
        },
        {
          id: 'en-t-u1-l1-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Sort each phrase into Positive Identity Qualities vs. External Pressure:',
            buckets: [
              { id: 'positive', label: 'Positive Identity Qualities' },
              { id: 'pressure', label: 'External Pressure' },
            ],
            items: [
              { id: 'u1l1-s1', text: 'Self-respect and honesty', bucketId: 'positive' },
              { id: 'u1l1-s2', text: 'Being a good listener', bucketId: 'positive' },
              { id: 'u1l1-s3', text: 'Feeling stressed by social media', bucketId: 'pressure' },
              { id: 'u1l1-s4', text: 'Changing how you dress just to fit in', bucketId: 'pressure' },
            ],
            feedback: {
              correct: 'رائع يا متعلم! فرّقت بدقة بين صفات الهوية الإيجابية والضغوط الخارجية.',
              incorrect: 'تذكّر رسالة أحمد: القيم الداخلية تقوّي الشخصية، بينما التقليد يسبب التوتر.',
            },
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 2: Self-Discovery + Dr. Magdi Yacoub + Present Perfect (pp. 16–17)
// ---------------------------------------------------------------------------

export const ENGLISH_U1_LESSON_2: LessonPack = {
  id: 'en-p3t1-u1-l2',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u1',
  order: 2,
  title: 'Lesson 2: Self-Discovery',
  subtitle: 'مقابلة ليلى · د. مجدي يعقوب (١٩٣٥) · Present Perfect Active & Passive · since vs. for (ص ١٦–١٧)',
  durationMin: 45,
  contentVersion: 1,
  coverImage: 'english/u1/cover-u1.jpg',
  summary:
    'يستمع المتعلم إلى مقابلة ليلى من الإسكندرية وسيرة د. مجدي يعقوب، ثم يتقن قاعدة المضارع التام المبني للمعلوم والمجهول والفرق بين since وfor.',
  objectives: [
    'يستخلص الرسالة الرئيسة من مقابلة ليلى حول الفردانية والنمو الشخصي.',
    'يحدد دافع د. مجدي يعقوب (المولود عام ١٩٣٥) لدراسة الطب وهدفه في إنقاذ الأرواح.',
    'يميّز بين المضارع التام المبني للمعلوم (have/has + p.p.) والمبني للمجهول (have/has + been + p.p.).',
    'يستخدم since مع نقطة زمنية وfor مع مدة زمنية ويصحّح الأخطاء الشائعة.',
  ],
  prevLessonId: 'en-p3t1-u1-l1',
  nextLessonId: 'en-p3t1-u1-l3',
  mediaAssets: [
    'english/u1/cover-u1.jpg',
    'english/u1/audio-u1-l2-ex2.mp3',
    'english/u1/audio-u1-l2-ex2.vtt',
    'english/u1/audio-u1-l2-ex5.mp3',
    'english/u1/audio-u1-l2-ex5.vtt',
  ],
  flashcards: EN_U1_L2_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u1-l2-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u1-l2-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 2: Self-Discovery',
            subtitle: 'Listening Audioscripts (pp. 103–104) & Present Perfect Active/Passive (p. 17)',
            badge: 'الدرس ٢ من ٦',
            durationMin: 45,
            body: 'كيف تشكّل التجارب والقدوات هويتنا وغايتنا في الحياة؟ نطالع مقابلة ليلى وسيرة الجراح العالمي د. مجدي يعقوب، ثم نتدرب تدريجيًا على المضارع التام المبني للمعلوم والمجهول.',
          },
        },
        {
          id: 'en-t-u1-l2-s1-obj',
          type: 'checklist',
          data: {
            heading: 'أهداف الدرس الثاني',
            items: [
              { id: 'u1l2-o1', text: 'فهم مقابلة ليلى من الإسكندرية ومعاني individuality وgrowth وsupport.' },
              { id: 'u1l2-o2', text: 'معرفة قصة د. مجدي يعقوب (١٩٣٥) وغايته في إنقاذ حياة المرضى.' },
              { id: 'u1l2-o3', text: 'إتقان Present Perfect Active & Passive والتمييز بين since وfor.' },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u1-l2-s2',
      title: 'Listening Scripts: Leila & Dr. Magdi Yacoub (ص ١٦، ١٠٣–١٠٤)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u1-l2-s2-audio-ex2',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'Ex 2 — Self-Discovery: Interview with Leila (1:29)',
            src: 'english/u1/audio-u1-l2-ex2.mp3',
            vttSrc: 'english/u1/audio-u1-l2-ex2.vtt',
            poster: 'english/u1/cover-u1.jpg',
            durationSec: 89,
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              'Host: Today, we’re speaking with Leila, a 15-year-old student from Alexandria. Leila has been on a journey of self-discovery – learning what identity means to her. Welcome, Leila!\n' +
              'Leila: Hi! I’m happy to share.\n' +
              'Host: So, how would you describe your identity?\n' +
              'Leila: Well, I think identity is not just your name or where you’re from – it’s your personality, values, and your dreams. I come from a big Egyptian family that values traditions, but I also love reading, solving problems, and volunteering. That’s part of who I am.\n' +
              'Host: Have your beliefs changed over time?\n' +
              'Leila: Yes. When I was younger, I thought being quiet was a weakness. But now I see it as a strength – I’m a good listener and I think before I speak. That helps me build confidence.\n' +
              'Host: What influenced your growth the most?\n' +
              'Leila: Honestly, my teachers. One encouraged me to enter a science fair, and that made me believe in my ideas. I realized my voice matters.\n' +
              'Host: What does being real mean to you?\n' +
              'Leila: It means showing who I really am, even if I’m different. I’ve learned that individuality is something to celebrate.\n' +
              'Host: Any advice for other teens about exploring who they are?\n' +
              'Leila: Be patient with yourself. Identity isn’t fixed – it grows and your differences are your power.\n' +
              'Host: Thank you, Leila. That was inspiring.',
          },
        },
        {
          id: 'en-t-u1-l2-s2-audio-ex5',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'Ex 5 — Dr. Magdi Yacoub: Finding Purpose (0:43)',
            src: 'english/u1/audio-u1-l2-ex5.mp3',
            vttSrc: 'english/u1/audio-u1-l2-ex5.vtt',
            poster: 'english/u1/cover-u1.jpg',
            durationSec: 43,
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              'Dr. Magdi Yacoub was born in Egypt in 1935. When he was young, he enjoyed reading about science and medicine. When his father’s sister died from heart disease, Magdi felt very sad. He began to wonder how doctors could save people with heart problems.\n\n' +
              'This question stayed in his mind for years. He decided to study medicine and learn everything about the heart.\n\n' +
              'His search for answers led him to become a heart surgeon. By following his curiosity, Magdi discovered his true purpose: to save lives.\n\n' +
              'His story shows that sometimes our goal comes from a question or a problem we want to solve.',
          },
        },
        {
          id: 'en-t-u1-l2-s2-scripts',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'النص المكتوب لتسجيلَي الاستماع — للمراجعة بعد الاستماع',
            openMode: 'multiple',
            items: [
              {
                id: 'u1l2-aud-leila',
                title: 'Ex 2 — "Self-discovery" (Interview with Leila from Alexandria, p. 103)',
                body: '**Host:** Today, we’re speaking with Leila, a 15-year-old student from Alexandria. Leila has been on a journey of self-discovery – learning what identity means to her. Welcome, Leila!\n**Leila:** Hi! I’m happy to share.\n**Host:** So, how would you describe your identity?\n**Leila:** Well, I think identity is not just your name or where you’re from – it’s your **personality**, **values**, and your dreams. I come from a big Egyptian family that values traditions, but I also love reading, solving problems, and volunteering. That’s part of who I am.\n**Host:** Have your beliefs changed over time?\n**Leila:** Yes. When I was younger, I thought being quiet was a **weakness**. But now I see it as a **strength** – I’m a good listener and I think before I speak. That helps me build **confidence**.\n**Host:** What influenced your growth the most?\n**Leila:** Honestly, my teachers. One encouraged me to enter a science fair, and that made me believe in my ideas. I realized my voice matters.\n**Host:** What does being real mean to you?\n**Leila:** It means showing who I really am, even if I’m different. I’ve learned that **individuality** is something to celebrate.\n**Host:** Any advice for other teens about exploring who they are?\n**Leila:** Be patient with yourself. Identity isn’t fixed – it grows and your differences are your **power**.\n**Host:** Thank you, Leila. That was inspiring.',
              },
              {
                id: 'u1l2-aud-magdi',
                title: 'Ex 5 — Dr. Magdi Yacoub (pp. 103–104)',
                body: 'Dr. Magdi Yacoub was born in Egypt in **1935**. When he was young, he enjoyed reading about **science and medicine**. When his father’s sister died from heart disease, Magdi felt very sad. He began to wonder how doctors could save people with heart problems.\n\nThis question stayed in his mind for years. He decided to study medicine and learn everything about the heart.\n\nHis search for answers led him to become a **heart surgeon**. By following his curiosity, Magdi discovered his true purpose: **to save lives**.\n\nHis story shows that sometimes our goal comes from a question or a problem we want to solve.',
              },
            ],
          },
        },
        {
          id: 'en-t-u1-l2-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 1 · Lesson 2 Key Vocabulary',
            cards: EN_U1_L2_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u1-l2-s2-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 1 · L2 · Ex 4 (1) · ص ١٦',
            question: '1. Leila’s main message is ".....".',
            options: [
              { id: 'a', text: 'Be like others to succeed', isCorrect: false, feedback: 'غير صحيح؛ أكّدت ليلى أن التميز الحقيقي في إظهار حقيقتك لا في تقليد الآخرين.' },
              { id: 'b', text: 'Identity never changes', isCorrect: false, feedback: 'غير صحيح؛ قالت ليلى صراحة: "Identity isn’t fixed — it grows".' },
              { id: 'c', text: 'Individuality and growth are important', isCorrect: true, feedback: 'أحسنت! دعت ليلى للاحتفاء بالفردانية (individuality) وبأن الهوية تنمو باستمرار.' },
              { id: 'd', text: 'Science fairs are for everyone', isCorrect: false, feedback: 'غير صحيح؛ معرض العلوم كان مجرد مثال على دعم معلمها لها وليس رسالتها الرئيسة.' },
            ],
            explanation: 'تركّز مقابلة ليلى على الاحتفاء بالتفرّد (individuality) والنمو الشخصي لأن الهوية ليست ثابتة.',
          },
        },
        {
          id: 'en-t-u1-l2-s2-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 1 · L2 · Ex 4 (2) · ص ١٦',
            question: '2. ..... helped Leila gain confidence.',
            options: [
              { id: 'a', text: 'Winning a sports competition', isCorrect: false, feedback: 'غير صحيح؛ لم تذكر ليلى أي مسابقة رياضية في المقابلة.' },
              { id: 'b', text: 'Reading books', isCorrect: false, feedback: 'غير صحيح؛ القراءة إحدى هواياتها، لكنها نسبَت أكبر أثر في نموها إلى المعلمين.' },
              { id: 'c', text: 'Support from her teachers', isCorrect: true, feedback: 'صحيح تمامًا! شجّعها أحد معلميها على دخول معرض العلوم فآمنت بأفكارها.' },
              { id: 'd', text: 'Changing her school', isCorrect: false, feedback: 'غير صحيح؛ لم يرد أي ذكر لتغيير المدرسة في النص.' },
            ],
            explanation: 'أجابت ليلى عن أكثر ما أثّر في نموها بقولها: "Honestly, my teachers.".',
          },
        },
        {
          id: 'en-t-u1-l2-s2-leila-q',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l2-leila-id',
            localExactMode: 'english',
            prompt: 'Ex 3 (2): According to Leila, what does identity mean?',
            placeholder: 'Mention at least one of the three elements Leila named...',
            hint: 'Look at Leila’s first long reply after "not just your name or where you are from".',
            modelAnswer: 'Identity is not just your name or where you are from — it is your personality, values, and dreams.',
            localRequiredKeywords: ['personality|values|dreams'],
            localForbiddenKeywords: ['not your personality|not personality|not about personality|not values|not your values|not dreams|not your dreams|no personality|never personality|neither personality'],
          },
        },
        {
          id: 'en-t-u1-l2-s2-magdi-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l2-magdi-1',
            localExactMode: 'english',
            prompt: 'Ex 5 (1): What did Dr. Magdi Yacoub enjoy reading about when he was young?',
            placeholder: 'Write the two subjects...',
            hint: 'Check the second sentence of the biography (two linked school/medical fields).',
            modelAnswer: 'He enjoyed reading about science and medicine.',
            localRequiredKeywords: ['science', 'medicine'],
          },
        },
        {
          id: 'en-t-u1-l2-s2-magdi-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l2-magdi-2',
            localExactMode: 'english',
            prompt: 'Ex 5 (2): What was Dr. Magdi Yacoub’s true purpose in life?',
            placeholder: 'Write his two-word goal...',
            hint: 'Check the third paragraph right after the colon ("his true purpose: ...").',
            modelAnswer: 'To save lives.',
            localRequiredKeywords: ['save|saving|saved', 'lives|life'],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u1-l2-s3',
      title: 'Language in Use: Present Perfect Active & Passive + since / for (ص ١٧)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u1-l2-s3-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Grammar Tip — Present Perfect Active & Passive + since / for',
            body: '**Active:** `have / has + past participle (p.p.)` — experiences at an unspecified time, actions continuing until now, or recent actions.\n- Ex: *I have already done my homework.* / *She has finished her work.*\n\n**Passive:** `have / has + been + past participle (p.p.)` — when the receiver of the action is the subject.\n- Ex: *The homework has been done.* / *The Pyramids have been visited.*\n\n**Time Expressions:**\n- **since** + point of time (starting point): *I have spoken English **since 1992**.*\n- **for** + period of time (duration): *I have spoken English **for 20 years**.*',
          },
        },
        {
          id: 'en-t-u1-l2-s3-table',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Quick Comparison Table: Active vs. Passive & since vs. for',
            headers: ['Form / Marker', 'Rule', 'Textbook Example'],
            rows: [
              ['Active (+)', 'Subject + have/has + p.p.', 'She has finished her work.'],
              ['Active (−)', 'Subject + have/has + not + p.p. (... yet)', 'I have not seen that movie yet.'],
              ['Passive (+)', 'Object + have/has + been + p.p. (+ by ...)', 'The homework has been done.'],
              ['since', 'Exact starting point (year / clause / day)', 'since 1992 / since she was a child'],
              ['for', 'Total length / duration of time', 'for 20 years / for three days'],
            ],
            highlightColumn: 1,
          },
        },
        {
          id: 'en-t-u1-l2-s3-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مثال محلول: خطوات التحويل من المبني للمعلوم إلى المبني للمجهول في المضارع التام',
            problem: 'Convert to Present Perfect Passive: "Many tourists have visited the Pyramids."',
            steps: [
              {
                id: 'u1l2-w1',
                label: 'الخطوة ١: قدّم المفعول به ليصبح فاعلًا',
                formula: 'The Pyramids ...',
                justification: 'في المجهول نبدأ بما وقع عليه الفعل (وهنا جمع: The Pyramids).',
              },
              {
                id: 'u1l2-w2',
                label: 'الخطوة ٢: اختر have أو has حسب الفاعل الجديد + been',
                formula: 'The Pyramids have been ...',
                justification: 'لأن The Pyramids جمع نستخدم have ثم الكلمة الثابتة للمجهول been.',
              },
              {
                id: 'u1l2-w3',
                label: 'الخطوة ٣: أضف التصريف الثالث (+ by الفاعل عند الحاجة)',
                formula: 'The Pyramids have been visited by many tourists.',
                justification: 'اكتمل البناء للمجهول: have/has + been + p.p.',
              },
            ],
            finalAnswer: 'The Pyramids have been visited by many tourists.',
          },
        },
        {
          id: 'en-t-u1-l2-s3-order',
          type: 'orderFlowBuilder',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            prompt: 'Arrange the sentence blocks to form a correct Present Perfect Passive sentence:',
            items: [
              { id: 'pp-1', label: 'The museum' },
              { id: 'pp-2', label: 'has' },
              { id: 'pp-3', label: 'been' },
              { id: 'pp-4', label: 'visited' },
              { id: 'pp-5', label: 'by many tourists.' },
            ],
            correctOrder: ['pp-1', 'pp-2', 'pp-3', 'pp-4', 'pp-5'],
            feedback: {
              correct: 'ممتاز يا متعلم! طبّقتَ ترتيب المضارع التام المجهول بدقة: Object + has + been + p.p. + by agent.',
              incorrect: 'تذكّر: الفاعل المفرد (The museum) ثم has ثم been ثم التصريف الثالث ثم by...',
            },
          },
        },
        {
          id: 'en-t-u1-l2-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Sort each time expression into the correct bucket (since vs. for):',
            buckets: [
              { id: 'since', label: 'since (point of time)' },
              { id: 'for', label: 'for (period of time)' },
            ],
            items: [
              { id: 'sf-1', text: '1992', bucketId: 'since' },
              { id: 'sf-2', text: '20 years', bucketId: 'for' },
              { id: 'sf-3', text: 'I was six', bucketId: 'since' },
              { id: 'sf-4', text: 'three days', bucketId: 'for' },
              { id: 'sf-5', text: '2017', bucketId: 'since' },
              { id: 'sf-6', text: 'a long time', bucketId: 'for' },
            ],
            feedback: {
              correct: 'رائع! التفرقة بين نقطة البداية (since) وطول المدة (for) أصبحت واضحة.',
              incorrect: 'اسأل نفسك: هل التعبير يحدّد متى بدأ الحدث (since) أم كم استمر (for)؟',
            },
          },
        },
        {
          id: 'en-t-u1-l2-s3-bug',
          type: 'spotBug',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            title: 'Ex 8 — Spot the Grammar Mistake!',
            prompt: 'Select the sentence that contains a Present Perfect Passive mistake:',
            items: [
              { id: 'b1', text: 'The lesson has been explained clearly.', wrongFeedback: 'هذه الجملة صحيحة: الفاعل مفرد (The lesson) + has + been + p.p.' },
              { id: 'b2', text: 'Lunch has not cooked yet.', wrongFeedback: '' },
              { id: 'b3', text: 'The visitors have just left.', wrongFeedback: 'هذه الجملة صحيحة ومبنية للمعلوم لأن الزوار هم مَن غادروا.' },
              { id: 'b4', text: 'They have never been to Alexandria.', wrongFeedback: 'هذه الجملة صحيحة: have never been to + مكان.' },
            ],
            bugItemId: 'b2',
            fixedLine: 'Lunch has not been cooked yet.',
            fixExplanation: 'الغداء لا يطبخ نفسه، لذلك الجملة مبنية للمجهول ويلزم إضافة "been" قبل التصريف الثالث: "has not been cooked".',
          },
        },
        {
          id: 'en-t-u1-l2-s3-ex8-all',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'Ex 8 — Remaining Error Corrections from p. 17 (تحقق ذاتي)',
            openMode: 'single',
            items: [
              {
                id: 'ex8-key',
                title: 'See all 6 corrected sentences from Exercise 8',
                body: '1. The movie **have** been watched. -> The movie **has** been watched.\n2. He has never **saw** snow. -> He has never **seen** snow.\n3. Lunch **hasn’t cooked** yet. -> Lunch **hasn’t been cooked** yet.\n4. We **has** gone to the market. -> We **have** gone to the market.\n5. She **have** just finished her work. -> She **has** just finished her work.\n6. She **has supported** by her friends. -> She **has been supported** by her friends.',
              },
            ],
          },
        },
        {
          id: 'en-t-u1-l2-s3-ex6-1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 1 · L2 · Ex 6 (1 & 4) · ص ١٧',
            question: 'Ex 6 (1): I ..... English since I was six.',
            options: [
              { id: 'a', text: 'have studied', isCorrect: true, feedback: 'ممتاز! مع since + جملة ماضية نستخدم المضارع التام (have studied).' },
              { id: 'b', text: 'studied', isCorrect: false, feedback: 'غير صحيح؛ الماضي البسيط لا يربط الحدث الممتد حتى الحاضر مع since.' },
              { id: 'c', text: 'have been studied', isCorrect: false, feedback: 'غير صحيح؛ الفاعل I هو مَن يدرس، فالجملة مبنية للمعلوم لا للمجهول.' },
              { id: 'd', text: 'has studied', isCorrect: false, feedback: 'غير صحيح؛ الضمير I يأخذ have وليس has.' },
            ],
            explanation: 'وجود "since I was six" يدل على حدث بدأ في الماضي ومستمر حتى الآن، لذا نستخدم have studied.',
          },
        },
        {
          id: 'en-t-u1-l2-s3-ex6-2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 1 · L2 · Ex 6 (2 & 3) · ص ١٧',
            question: 'Ex 6 (2): The lesson ..... by the teacher.',
            options: [
              { id: 'a', text: 'has explained', isCorrect: false, feedback: 'غير صحيح؛ الدرس لا يشرح نفسه، بل يُشرح (مبني للمجهول).' },
              { id: 'b', text: 'has been explained', isCorrect: true, feedback: 'صحيح! التركيب المجهول للمفرد هو has + been + p.p.' },
              { id: 'c', text: 'have been explained', isCorrect: false, feedback: 'غير صحيح؛ الفاعل The lesson مفرد فيأخذ has لا have.' },
              { id: 'd', text: 'has explaining', isCorrect: false, feedback: 'غير صحيح؛ لا يأتي V-ing مباشرة بعد has في المضارع التام البسيط.' },
            ],
            explanation: 'بما أن "The lesson" مفعول به تلقّى الشرح، نستخدم المبني للمجهول: has been explained.',
          },
        },
        {
          id: 'en-t-u1-l2-s3-ex7-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l2-ex7-1',
            localExactMode: 'english',
            prompt: 'Ex 7 (1): Complete with the Present Perfect: My sister ..... (break) her phone again!',
            placeholder: 'Write auxiliary + past participle...',
            hint: 'Singular subject "My sister" + Present Perfect Active (use the 3rd form of break).',
            modelAnswer: 'has broken',
            localRequiredKeywords: ['has broken'],
          },
        },
        {
          id: 'en-t-u1-l2-s3-ex7-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l2-ex7-2',
            localExactMode: 'english',
            prompt: 'Ex 7 (2): Complete with the Present Perfect: I ..... (not see) that movie yet.',
            placeholder: 'Write the negative Present Perfect form...',
            hint: 'Use the plural auxiliary with "I" + negative + past participle of "see". Contractions are accepted.',
            modelAnswer: 'have not seen',
            localRequiredKeywords: ['have not seen'],
          },
        },
        {
          id: 'en-t-u1-l2-s3-ex7-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l2-ex7-3',
            localExactMode: 'english',
            prompt: 'Ex 7 (3): Complete with the Present Perfect: We ..... (read) three chapters already.',
            placeholder: 'Write auxiliary + past participle...',
            hint: 'Plural subject "We" + Present Perfect Active. Note that "read" keeps the same spelling in p.p.',
            modelAnswer: 'have read',
            localRequiredKeywords: ['have read'],
          },
        },
        {
          id: 'en-t-u1-l2-s3-ex7-5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l2-ex7-5',
            localExactMode: 'english',
            prompt: 'Ex 7 (5): Complete with the Present Perfect: She ..... (study) English since she was a child.',
            placeholder: 'Write auxiliary + past participle...',
            hint: 'Third-person singular "She" + Present Perfect Active. Remember consonant + y becomes -ied.',
            modelAnswer: 'has studied',
            localRequiredKeywords: ['has studied'],
          },
        },
        {
          id: 'en-t-u1-l2-s3-ex7-7',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l2-ex7-7',
            localExactMode: 'english',
            prompt: 'Ex 7 (7) Passive: Complete after "has": The window has ..... (break).',
            placeholder: 'Write the missing two passive words...',
            hint: 'The window cannot break itself — add the passive marker before the past participle of "break".',
            modelAnswer: 'been broken',
            localRequiredKeywords: ['been broken'],
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 3: The Mirror Moment (pp. 18–19)
// ---------------------------------------------------------------------------

export const ENGLISH_U1_LESSON_3: LessonPack = {
  id: 'en-p3t1-u1-l3',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u1',
  order: 3,
  title: 'Lesson 3: The Mirror Moment',
  subtitle: 'قصة نور وخريطة الهوية (Strong. Creative. Curious.) — ص ١٨–١٩',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u1/cover-u1.jpg',
  summary:
    'يتابع المتعلم قصة نور في بداية الصف التاسع وتحدي خريطة الهوية الذي طرحته المعلمة حنان، ويتقن مفردات adjusting وconfident وvalues وcurious.',
  objectives: [
    'يفهم أحداث قصة "The Mirror Moment" وتحول مشاعر نور نحو نفسها.',
    'يحدد موقف كل من المعلمة حنان وليلى من لوحة البورتريه الخاصة بنور.',
    'يستخدم مفردات curious وvalues وadjusting وconfident بدقة في السياق.',
  ],
  prevLessonId: 'en-p3t1-u1-l2',
  nextLessonId: 'en-p3t1-u1-l4',
  mediaAssets: ['english/u1/cover-u1.jpg'],
  flashcards: EN_U1_L3_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u1-l3-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u1-l3-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 3: The Mirror Moment',
            subtitle: 'Reading Story & Identity Vocabulary — ص ١٨–١٩',
            badge: 'الدرس ٣ من ٦',
            durationMin: 30,
            body: 'هل الأفضل أن نقلّد الآخرين لنندمج أم نُظهر اختلافنا بثقة؟ لنقرأ قصة نور ونتأمل كيف تحوّلت خريطة هويتها إلى مصدر قوة.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u1-l3-s2',
      title: 'Reading: The Mirror Moment (ص ١٨–١٩)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u1-l3-s2-story',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'The Mirror Moment',
            body: 'On the first day of Grade 9, Nour stood in front of the mirror, **adjusting** her blazer for the fifth time. Her curls didn’t sit right, and her glasses felt too big. “Why can’t I just fit in?” she thought.\n\nAt school, Nour stayed quiet, blending into the background. Unlike the **confident**, outgoing students around her, she kept to herself, finding comfort only in her sketchbook. She loved drawing faces—not perfect ones, but real ones. She saw beauty where others didn’t.\n\nThen one day, Ms. Hanan introduced a project: “Create your Identity Map. Show us who you are – your dreams, **values**, and challenges.”\n\nNour panicked. “Who am I?”\n\nThat night, going through her old sketches, something clicked. She began drawing again – this time, herself. The following week, while others shared colorful posters, Nour stood before the class with a board of hand-drawn portraits. At the center: her own face, glasses and curls included. Around it, she wrote: **Strong**. Creative. **Curious**.\n\nWhen she finished, the class clapped. Even Leila, the girl in the front row, gave her a thumbs-up.\n\nAfter class, Ms. Hanan said, “You didn’t just share who you are – you showed us that being different is your **strength**.” And Nour believed her.',
          },
        },
        {
          id: 'en-t-u1-l3-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 1 · Lesson 3 Glossary Flashcards',
            cards: EN_U1_L3_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u1-l3-s2-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 1 · L3 · Ex 3a (1) · ص ١٩',
            question: '1. Nour stood in front of the mirror because she was trying to ..... .',
            options: [
              { id: 'a', text: 'draw her face', isCorrect: false, feedback: 'غير صحيح؛ لم تبدأ برسم وجهها إلا لاحقًا بعد مشروع المعلمة حنان.' },
              { id: 'b', text: 'talk to herself', isCorrect: false, feedback: 'غير صحيح؛ فكّرت في نفسها لكنها كانت تعدّل سترتها وتتفحص مظهرها.' },
              { id: 'c', text: 'practice for a play', isCorrect: false, feedback: 'غير صحيح؛ لم يرد أي ذكر لمسرحية مدرسية في القصة.' },
              { id: 'd', text: 'have a look at herself', isCorrect: true, feedback: 'ممتاز! وقفت تعدّل سترتها وتنظر إلى شكلها في المرآة قبل أول يوم دراسي.' },
            ],
            explanation: 'في بداية الصف التاسع وقفت نور أمام المرآة لتفحّص مظهرها وتعديل سترتها (adjusting her blazer).',
          },
        },
        {
          id: 'en-t-u1-l3-s2-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 1 · L3 · Ex 3a (2) · ص ١٩',
            question: '2. Nour loved drawing ..... .',
            options: [
              { id: 'a', text: 'perfect faces', isCorrect: false, feedback: 'غير صحيح؛ نفى النص ذلك صراحة بعبارة "not perfect ones".' },
              { id: 'b', text: 'real faces', isCorrect: true, feedback: 'صحيح! كانت تحب رسم الوجوه الحقيقية (real ones) وترى الجمال حيث لا يراه الآخرون.' },
              { id: 'c', text: 'animals', isCorrect: false, feedback: 'غير صحيح؛ لم تذكر القصة رسم الحيوانات.' },
              { id: 'd', text: 'flowers', isCorrect: false, feedback: 'غير صحيح؛ موضوع رسوماتها في كراستها هو الوجوه الحقيقية.' },
            ],
            explanation: 'ورد بالنص: "She loved drawing faces—not perfect ones, but real ones.".',
          },
        },
        {
          id: 'en-t-u1-l3-s2-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 1 · L3 · Ex 3a (3) · ص ١٩',
            question: '3. When Ms. Hanan introduced the project, Nour felt ..... .',
            options: [
              { id: 'a', text: 'angry', isCorrect: false, feedback: 'غير صحيح؛ لم تشعر نور بالغضب تجاه المعلمة أو المشروع.' },
              { id: 'b', text: 'happy but ashamed', isCorrect: false, feedback: 'غير صحيح؛ لم تكن سعيدة في البداية بل أصيبت بالارتباك والقلق.' },
              { id: 'c', text: 'confused', isCorrect: true, feedback: 'أحسنت! ارتبكت وتحيّرت قائلة لنفسها: "Who am I?" (Nour panicked).' },
              { id: 'd', text: 'proud of herself', isCorrect: false, feedback: 'غير صحيح؛ جاءت الثقة والفخر بعد عرض المشروع وليس عند الإعلان عنه.' },
            ],
            explanation: 'عند سماع المشروع ارتبكت نور وتحيّرت (confused / panicked) متسائلة عمّا يمثّل هويتها.',
          },
        },
        {
          id: 'en-t-u1-l3-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l3-read-1',
            localExactMode: 'english',
            prompt: 'Ex 3b (2): What assignment did Ms. Hanan give the class?',
            placeholder: 'Write the name of the project...',
            hint: 'Check the exact two-word capitalized project title Ms. Hanan announced.',
            modelAnswer: 'Create your Identity Map to show who you are — your dreams, values, and challenges.',
            localRequiredKeywords: ['identity map'],
          },
        },
        {
          id: 'en-t-u1-l3-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l3-read-2',
            localExactMode: 'english',
            prompt: 'Ex 3b (3): How did Leila show that she liked Nour’s portrait?',
            placeholder: 'Describe Leila’s gesture...',
            hint: 'Check the sentence right after "the class clapped." for a positive hand gesture.',
            modelAnswer: 'Even Leila, the girl in the front row, gave her a thumbs-up.',
            localRequiredKeywords: ['thumbs-up|thumbs up'],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u1-l3-s3',
      title: 'Vocabulary Practice: Ex 4 & Ex 5 (ص ١٩)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u1-l3-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4: Match each word to its official meaning.',
            pairs: [
              { id: 'u1l3-m1', left: 'curious', right: 'interested in discovering new things' },
              { id: 'u1l3-m2', left: 'values', right: 'the beliefs and principles that guide how we live' },
              { id: 'u1l3-m3', left: 'adjusting', right: 'changing something a little to make it better' },
              { id: 'u1l3-m4', left: 'confident', right: 'feeling sure about your abilities, qualities or decisions' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! مطابقة دقيقة لجميع مفردات الدرس الثالث.',
              incorrect: 'راجع التعريفات في بطاقات المفردات وحاول مجددًا.',
            },
          },
        },
        {
          id: 'en-t-u1-l3-s3-mcq',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 1 · L3 · Ex 5 · ص ١٩',
            question: 'Choose the right words in order for Ex 5: (1) "The child was ..... about how the toys work." (2) "After failing, she stayed ..... ." (3) "Newcomers should ..... quickly."',
            options: [
              { id: 'a', text: 'adjust · curious · strong', isCorrect: false, feedback: 'غير صحيح؛ لا يصح وضع فعل (adjust) بعد "The child was ... about".' },
              { id: 'b', text: 'curious · strong · adjust', isCorrect: true, feedback: 'صحيح! curious عن معرفة الأشياء، strong بعد الفشل، وadjust بمعنى التكيّف.' },
              { id: 'c', text: 'strong · adjust · curious', isCorrect: false, feedback: 'غير صحيح؛ لا يصح وضع الفعل adjust بعد stayed بهذا المعنى.' },
              { id: 'd', text: 'curious · adjust · strong', isCorrect: false, feedback: 'غير صحيح؛ بعد should يلزم الفعل المصدر adjust وليس الصفة strong.' },
            ],
            explanation: 'الترتيب الصحيح وفق ص ١٩: curious (فضولي) -> strong (قوية) -> adjust (يتأقلم/يتكيّف).',
          },
        },
      ],
    },
  ],
};
