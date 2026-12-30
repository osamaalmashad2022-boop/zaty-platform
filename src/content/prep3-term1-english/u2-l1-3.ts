import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  EN_U2_L1_FLASHCARDS,
  EN_U2_L2_FLASHCARDS,
  EN_U2_L3_FLASHCARDS,
} from './u2-flashcards';

// ---------------------------------------------------------------------------
// Unit 2 Lessons 1–3 Rubrics (Uncontracted canonical forms only)
// ---------------------------------------------------------------------------

export const EN_U2_L1_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u2-l1-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l1',
  sectionId: 'en-p3t1-u2-l1-s2',
  prompt: 'Ex 3 (2): What does strong communication create?',
  modelAnswer: 'Strong communication creates stronger relationships.',
  requiredConcepts: ['stronger relationships|strong relationships'],
  commonMisconceptions: [
    'Writing that communication creates distance or conflict instead of stronger relationships.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L1_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u2-l1-read-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l1',
  sectionId: 'en-p3t1-u2-l1-s2',
  prompt: 'Ex 3 (4): What can cause conflict or distance between people?',
  modelAnswer: 'Miscommunication or misunderstood messages can lead to conflict or distance.',
  requiredConcepts: ['miscommunication|misunderstood|misunderstanding|misunderstandings'],
  forbiddenConcepts: ['do not cause conflict|does not cause conflict|not cause conflict|not lead to conflict|never cause conflict|not cause distance|never cause distance|nothing causes conflict'],
  commonMisconceptions: [
    'Naming calm discussion or active listening as the cause of conflict.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L1_RUBRIC_GAP1: QuestionRubric = {
  questionId: 'en-q-u2-l1-gap-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l1',
  sectionId: 'en-p3t1-u2-l1-s3',
  prompt: 'Ex 4 (3): I have three ..... : two brothers and a sister.',
  modelAnswer: 'siblings',
  requiredConcepts: ['siblings'],
  acceptedFormulas: ['siblings', 'I have three siblings: two brothers and a sister.'],
  commonMisconceptions: [
    'Using "bond" or "respectful" instead of the plural noun meaning brothers and sisters.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L1_RUBRIC_GAP2: QuestionRubric = {
  questionId: 'en-q-u2-l1-gap-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l1',
  sectionId: 'en-p3t1-u2-l1-s3',
  prompt: 'Ex 4 (7): To ..... is to find a solution to a problem or conflict.',
  modelAnswer: 'resolve',
  requiredConcepts: ['resolve'],
  acceptedFormulas: ['resolve', 'To resolve is to find a solution to a problem or conflict.'],
  commonMisconceptions: [
    'Confusing "resolve" (solve a conflict) with "communicate" (share thoughts or ideas).',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L2_RUBRIC_EX7_1: QuestionRubric = {
  questionId: 'en-q-u2-l2-ex7-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l2',
  sectionId: 'en-p3t1-u2-l2-s3',
  prompt: 'Ex 7 (1): If I had brought my umbrella, I ..... (not/get) wet.',
  modelAnswer: 'would not have gotten',
  requiredConcepts: ['would not have gotten|would not have got'],
  acceptedFormulas: [
    'would not have gotten',
    'would not have got',
    "If I had brought my umbrella, I wouldn't have gotten wet.",
    'If I had brought my umbrella, I would not have got wet.',
  ],
  commonMisconceptions: [
    'Writing "would not get" (Second Conditional) or omitting "have" after "would not".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L2_RUBRIC_EX7_2: QuestionRubric = {
  questionId: 'en-q-u2-l2-ex7-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l2',
  sectionId: 'en-p3t1-u2-l2-s3',
  prompt: 'Ex 7 (2): If Ahmed ..... (study) more, he would have passed the exam.',
  modelAnswer: 'had studied',
  requiredConcepts: ['had studied'],
  acceptedFormulas: [
    'had studied',
    'If Ahmed had studied more, he would have passed the exam.',
  ],
  commonMisconceptions: [
    'Using "studied" (past simple) or "has studied" (present perfect) in the Third Conditional If-clause.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L2_RUBRIC_EX7_3: QuestionRubric = {
  questionId: 'en-q-u2-l2-ex7-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l2',
  sectionId: 'en-p3t1-u2-l2-s3',
  prompt: 'Ex 7 (3): If we had left earlier, we ..... (catch) the bus.',
  modelAnswer: 'would have caught',
  requiredConcepts: ['would have caught'],
  acceptedFormulas: [
    'would have caught',
    'If we had left earlier, we would have caught the bus.',
  ],
  commonMisconceptions: [
    'Keeping base form "catch" instead of the irregular past participle "caught".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L2_RUBRIC_EX7_4: QuestionRubric = {
  questionId: 'en-q-u2-l2-ex7-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l2',
  sectionId: 'en-p3t1-u2-l2-s3',
  prompt: 'Ex 7 (4): If it had rained, we ..... (not / go) out.',
  modelAnswer: 'would not have gone',
  requiredConcepts: ['would not have gone'],
  acceptedFormulas: [
    'would not have gone',
    "we wouldn't have gone out.",
    'If it had rained, we would not have gone out.',
  ],
  commonMisconceptions: [
    'Using "went" (past simple) instead of the past participle "gone", or writing "won\'t have".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L3_RUBRIC_Q4: QuestionRubric = {
  questionId: 'en-q-u2-l3-read-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l3',
  sectionId: 'en-p3t1-u2-l3-s2',
  prompt: 'Ex 3b (4): How did the silence at dinner feel to Omar?',
  modelAnswer: 'It felt strange, heavy, and awkward.',
  requiredConcepts: ['awkward|heavy|strange'],
  commonMisconceptions: [
    'Describing the silence as cheerful or relaxing instead of heavy and awkward.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L3_RUBRIC_Q5: QuestionRubric = {
  questionId: 'en-q-u2-l3-read-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l3',
  sectionId: 'en-p3t1-u2-l3-s2',
  prompt: 'Ex 3b (5): What was Omar’s small act of communication?',
  modelAnswer: 'He spoke honestly and said he missed how they used to talk together.',
  requiredConcepts: [
    'honest|honestly|spoke|said|told',
    'miss|missed|missing|used to talk|strangers',
  ],
  acceptedFormulas: [
    'He said he missed how they used to talk.',
    'He honestly told them they felt like strangers.',
  ],
  commonMisconceptions: [
    'Claiming Omar shouted, left the table, wrote a long letter, or stayed silent.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L1_3_RUBRICS: Record<string, QuestionRubric> = {
  [EN_U2_L1_RUBRIC_Q1.questionId]: EN_U2_L1_RUBRIC_Q1,
  [EN_U2_L1_RUBRIC_Q2.questionId]: EN_U2_L1_RUBRIC_Q2,
  [EN_U2_L1_RUBRIC_GAP1.questionId]: EN_U2_L1_RUBRIC_GAP1,
  [EN_U2_L1_RUBRIC_GAP2.questionId]: EN_U2_L1_RUBRIC_GAP2,
  [EN_U2_L2_RUBRIC_EX7_1.questionId]: EN_U2_L2_RUBRIC_EX7_1,
  [EN_U2_L2_RUBRIC_EX7_2.questionId]: EN_U2_L2_RUBRIC_EX7_2,
  [EN_U2_L2_RUBRIC_EX7_3.questionId]: EN_U2_L2_RUBRIC_EX7_3,
  [EN_U2_L2_RUBRIC_EX7_4.questionId]: EN_U2_L2_RUBRIC_EX7_4,
  [EN_U2_L3_RUBRIC_Q4.questionId]: EN_U2_L3_RUBRIC_Q4,
  [EN_U2_L3_RUBRIC_Q5.questionId]: EN_U2_L3_RUBRIC_Q5,
};

// ---------------------------------------------------------------------------
// Lesson 1: Stay Connected (pp. 28–29)
// ---------------------------------------------------------------------------

export const ENGLISH_U2_LESSON_1: LessonPack = {
  id: 'en-p3t1-u2-l1',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u2',
  order: 7,
  title: 'Lesson 1: Stay Connected',
  subtitle: 'الوحدة الثانية: التواصل الفعّال مع الأسرة والأصدقاء ومفردات العلاقات (ص ٢٧–٢٩)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u2/cover-u2.jpg',
  summary:
    'يقرأ المتعلم نص "Stay Connected" حول عناصر التواصل الفعّال (الكلمات والنبرة ولغة الجسد)، ويتقن مفردات siblings وbond وresolve وmisunderstanding وrespectful وsupportive.',
  objectives: [
    'يستخلص الفكرة الرئيسة وتفاصيل نص التواصل الفعّال في العلاقات اليومية.',
    'يميّز بين ما يبني العلاقات القوية وما يسبّب الخلاف أو التباعد.',
    'يستخدم مفردات الوحدة الثانية الأساسية بدقة في المطابقة وإكمال الفراغات.',
  ],
  prevLessonId: undefined,
  nextLessonId: 'en-p3t1-u2-l2',
  mediaAssets: ['english/u2/cover-u2.jpg'],
  flashcards: EN_U2_L1_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u2-l1-s1',
      title: 'مدخل الوحدة الثانية وأهداف الدرس',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u2-l1-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Unit 2 · Lesson 1: Stay Connected',
            subtitle: 'Communication with Family and Friends — كتاب الوزارة ص ٢٧–٢٩',
            badge: 'الدرس ١ من ٦',
            durationMin: 30,
            body: 'كيف تحافظ الكلمات الطيبة والاستماع النشط على قوة علاقتنا بوالدينا وإخوتنا وأصدقائنا؟ نبدأ رحلة الوحدة الثانية بمفاتيح التواصل الفعّال.',
          },
        },
        {
          id: 'en-t-u2-l1-s1-reflect',
          type: 'shortAnswer',
          trackProgress: false,
          data: {
            dir: 'auto',
            ungraded: true,
            reflectionKey: 'en-ref-u2-comm-opener',
            prompt:
              'سؤال افتتاحي غير مُقيَّم: Which is better for you when you have a problem: a text message or a face-to-face talk? Why? (سنستدعي إجابتك في الدرس السادس!)',
            placeholder: 'I think a face-to-face talk / text message is better because...',
            hint: 'عبّر عن رأيك الشخصي بحرية؛ تُحفظ إجابتك محليًا لمراجعتها في ختام الوحدة الثانية.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u2-l1-s2',
      title: 'Reading: Stay Connected (ص ٢٨–٢٩)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u2-l1-s2-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Stay Connected',
            body: 'Good **communication** is the key to strong relationships. Whether it’s with your parents, **siblings**, or friends, the way you talk and listen affects your **connection** with others. Communication isn’t only about words — it includes your tone of voice, facial expressions, and body language. Even a simple smile or a text message can show someone you care.\n\nIn today’s fast world, many young people find it hard to make time for meaningful conversations. Social media and texting make it easy to stay in touch, but sometimes messages are **misunderstood**. Miscommunication can lead to conflict or distance between people.\n\nHaving open and **respectful** conversations helps to solve problems and build trust. If you’re feeling stressed or upset, talking to a friend or a family member can help. It’s important to listen carefully and try to understand the other person’s point of view. Being honest and **supportive** also helps to strengthen the **bond** between people.\n\nSometimes, conflicts happen even in close relationships. The best way to **resolve** them is through calm, honest discussion. When people feel heard and respected, they are more likely to forgive and move forward. Communication is not just about speaking – it’s about listening and caring, too.\n\nTo sum up, strong communication creates stronger relationships. Taking time to connect with others through kind words, active listening, and thoughtful messages helps you feel closer and more supported in your daily life.',
          },
        },
        {
          id: 'en-t-u2-l1-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 2 · Lesson 1 Glossary Flashcards',
            cards: EN_U2_L1_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u2-l1-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l1-read-1',
            localExactMode: 'english',
            prompt: 'Ex 3 (2): What does strong communication create?',
            placeholder: 'Check the first sentence of the final paragraph...',
            hint: 'Look at the verb "creates" in the closing summary paragraph.',
            modelAnswer: 'Strong communication creates stronger relationships.',
            localRequiredKeywords: ['stronger relationships|strong relationships'],
          },
        },
        {
          id: 'en-t-u2-l1-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l1-read-2',
            localExactMode: 'english',
            prompt: 'Ex 3 (4): What can cause conflict or distance between people?',
            placeholder: 'Write the communication problem mentioned in paragraph 2...',
            hint: 'Check paragraph 2 for the noun describing messages interpreted incorrectly.',
            modelAnswer: 'Miscommunication or misunderstood messages can lead to conflict or distance.',
            localRequiredKeywords: ['miscommunication|misunderstood|misunderstanding|misunderstandings'],
            localForbiddenKeywords: ['do not cause conflict|does not cause conflict|not cause conflict|not lead to conflict|never cause conflict|not cause distance|never cause distance|nothing causes conflict'],
          },
        },
        {
          id: 'en-t-u2-l1-s2-mcq',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 2 · L1 · Ex 3 (5) · ص ٢٨–٢٩',
            question: 'According to the passage, what is the best way to solve conflicts in close relationships?',
            options: [
              { id: 'a', text: 'Through fast texting alone', isCorrect: false, feedback: 'غير صحيح؛ ذكر النص أن الرسائل النصية قد يُساء فهمها وتزيد التباعد.' },
              { id: 'b', text: 'Through ignoring the problem', isCorrect: false, feedback: 'غير صحيح؛ تجاهل الخلاف لا يبني الثقة ولا يساعد على التسامح.' },
              { id: 'c', text: 'Through calm, honest discussion', isCorrect: true, feedback: 'ممتاز! نصّت الفقرة الرابعة على أن الحوار الهادئ الصادق هو أفضل حل للخلافات.' },
              { id: 'd', text: 'Through speaking loudly first', isCorrect: false, feedback: 'غير صحيح؛ أكّد النص أهمية الاستماع الجيد واحترام وجهة نظر الآخر.' },
            ],
            explanation: 'توصي الفقرة الرابعة من النص بـ "calm, honest discussion" لحل الخلافات حتى يشعر كل طرف بأن صوته مسموع ومُحترَم.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u2-l1-s3',
      title: 'Vocabulary Practice: Ex 4 & Ex 5 (ص ٢٩)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u2-l1-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4 (1, 2, 4, 5, 6): Match each communication term with its textbook meaning.',
            pairs: [
              { id: 'u2l1-m1', left: 'Misunderstanding', right: 'failure to understand correctly' },
              { id: 'u2l1-m2', left: 'bond', right: 'a strong connection between people' },
              { id: 'u2l1-m3', left: 'respectful', right: 'showing care and regard for others' },
              { id: 'u2l1-m4', left: 'supportive', right: 'giving help or encouragement' },
              { id: 'u2l1-m5', left: 'communicate', right: 'to share thoughts, feelings, or ideas' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ جميع مفردات التواصل الخمس بدقة وفق ص ٢٩.',
              incorrect: 'راجع بطاقات المفردات في القسم السابق ثم أعد المطابقة بين الكلمة وتعريفها.',
            },
          },
        },
        {
          id: 'en-t-u2-l1-s3-gap1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l1-gap-1',
            localExactMode: 'english',
            prompt: 'Ex 4 (3): Fill in the blank from [communicate, Misunderstanding, bond, supportive, resolve, siblings, respectful]: "I have three ..... : two brothers and a sister."',
            placeholder: 'Write one plural noun...',
            hint: 'Choose the family word referring to brothers and sisters together.',
            modelAnswer: 'siblings',
            localRequiredKeywords: ['siblings'],
          },
        },
        {
          id: 'en-t-u2-l1-s3-gap2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l1-gap-2',
            localExactMode: 'english',
            prompt: 'Ex 4 (7): Fill in the blank from [communicate, Misunderstanding, bond, supportive, resolve, siblings, respectful]: "To ..... is to find a solution to a problem or conflict."',
            placeholder: 'Write one base verb...',
            hint: 'Look for the verb starting with "re-" that means settling a problem or conflict.',
            modelAnswer: 'resolve',
            localRequiredKeywords: ['resolve'],
          },
        },
        {
          id: 'en-t-u2-l1-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Sort each habit into Strong Communication vs. Miscommunication Risk:',
            buckets: [
              { id: 'strong', label: 'Strong Communication' },
              { id: 'risk', label: 'Miscommunication Risk' },
            ],
            items: [
              { id: 'u2l1-s1', text: 'Active listening and kind words', bucketId: 'strong' },
              { id: 'u2l1-s2', text: 'Calm, honest face-to-face discussion', bucketId: 'strong' },
              { id: 'u2l1-s3', text: 'Misunderstood text messages with no tone', bucketId: 'risk' },
              { id: 'u2l1-s4', text: 'No time for meaningful conversations', bucketId: 'risk' },
            ],
            feedback: {
              correct: 'رائع يا متعلم! فرّقت بدقة بين عادات التواصل القوي ومسببات سوء الفهم.',
              incorrect: 'تذكّر ما جاء في النص: الكلمات اللطيفة والاستماع النشط يبنيان الثقة.',
            },
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 2: Communication, Challenges and Solutions + Third Conditional (pp. 30–31)
// ---------------------------------------------------------------------------

export const ENGLISH_U2_LESSON_2: LessonPack = {
  id: 'en-p3t1-u2-l2',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u2',
  order: 8,
  title: 'Lesson 2: Communication Challenges & Third Conditional',
  subtitle: 'مقابلة مريم (ص ١٠٤) · قاعدة الشرطية الثالثة (If + had + p.p., would have + p.p.) (ص ٣٠–٣١)',
  durationMin: 45,
  contentVersion: 1,
  coverImage: 'english/u2/cover-u2.jpg',
  summary:
    'يستمع المتعلم إلى مقابلة مريم حول تواصلها مع أسرتها وأصدقائها، ثم يتقن قاعدة Third Conditional تدريجيًا من القاعدة والمثال المحلول إلى التصحيح والكتابة.',
  objectives: [
    'يحدد كيف تحل مريم المشكلات الجدية مع أصدقائها وقيمها في التواصل.',
    'يكوّن جمل الشرطية الثالثة (If + Past Perfect, would have + p.p.) للتعبير عن الندم والفرص الضائعة والأعذار.',
    'يصحح أخطاء الزمن والتصريف الثالث الشائعة في جمل الشرطية الثالثة.',
  ],
  prevLessonId: 'en-p3t1-u2-l1',
  nextLessonId: 'en-p3t1-u2-l3',
  mediaAssets: [
    'english/u2/cover-u2.jpg',
    'english/u2/audio-u2-l2-ex2.mp3',
    'english/u2/audio-u2-l2-ex2.vtt',
  ],
  flashcards: EN_U2_L2_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u2-l2-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u2-l2-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 2: Challenges, Solutions & Third Conditional',
            subtitle: 'Mariam’s Listening Script (p. 104) & Grammar Tip (p. 31)',
            badge: 'الدرس ٢ من ٦',
            durationMin: 45,
            body: 'نتخيّل أحيانًا ماذا كان سيحدث لو تصرّفنا بطريقة مختلفة في الماضي! في هذا الدرس نستمع لتجربة مريم ونتعلّم أسلوب الندم والاحتمالات الماضية: Third Conditional.',
          },
        },
        {
          id: 'en-t-u2-l2-s1-obj',
          type: 'checklist',
          data: {
            heading: 'أهداف الدرس الثاني',
            items: [
              { id: 'u2l2-o1', text: 'فهم مقابلة مريم ومعاني face-to-face وcalm وmisunderstanding.' },
              { id: 'u2l2-o2', text: 'إتقان صيغة Third Conditional: If + had + p.p., would have + p.p.' },
              { id: 'u2l2-o3', text: 'التدرج من الترتيب والتصنيف وتصحيح الخطأ إلى إكمال الجمل كتابيًا.' },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u2-l2-s2',
      title: 'Listening Script: Mariam’s Interview (ص ٣٠، ١٠٤)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u2-l2-s2-audio-ex2',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'Ex 2 — Interview with Mariam: Family & Friends Communication (1:09)',
            src: 'english/u2/audio-u2-l2-ex2.mp3',
            vttSrc: 'english/u2/audio-u2-l2-ex2.vtt',
            poster: 'english/u2/cover-u2.jpg',
            durationSec: 69,
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              'Host: Hi everyone! Today, we’re joined by Mariam, a 15-year-old student who’s here to talk about communication with family and friends. Welcome, Mariam!\n' +
              'Mariam: Hi! Thanks for having me.\n' +
              'Host: So let’s start with your family. How do you usually communicate with your parents?\n' +
              'Mariam: We mostly talk at dinner or in the car. I try to be honest with them, even when it’s hard. I think that helps us become closer. I’ve learned that listening is just as important as talking.\n' +
              'Host: Great point. And what about your friends?\n' +
              'Mariam: We text a lot, but when something’s serious, I always prefer to talk face-to-face. Last year, I had a misunderstanding with a friend over a group project. We kept messaging, and it got worse. But when we finally talked in person, it was easier to understand each other and solve the problem.\n' +
              'Host: Sounds like you’ve learned some great lessons.\n' +
              'Mariam: Yeah, I think communication is really about respect, whether with family or friends. Listening, being honest, and staying calm really help.\n' +
              'Host: Thank you, Mariam! That’s great advice for all of us.',
          },
        },
        {
          id: 'en-t-u2-l2-s2-script',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'نص الاستماع الرسمي: مقابلة مريم — للمراجعة بعد الاستماع',
            openMode: 'multiple',
            items: [
              {
                id: 'u2l2-aud-mariam',
                title: 'Ex 2 — Audio Script: Interview with Mariam (p. 104)',
                body: '**Host:** Hi everyone! Today, we’re joined by Mariam, a 15-year-old student who’s here to talk about communication with family and friends. Welcome, Mariam!\n**Mariam:** Hi! Thanks for having me.\n**Host:** So let’s start with your family. How do you usually communicate with your parents?\n**Mariam:** We mostly talk at dinner or in the car. I try to be honest with them, even when it’s hard. I think that helps us become closer. I’ve learned that listening is just as important as talking.\n**Host:** Great point. And what about your friends?\n**Mariam:** We text a lot, but when something’s serious, I always prefer to talk **face-to-face**. Last year, I had a **misunderstanding** with a friend over a **group project**. We kept messaging, and it got worse. But when we finally talked in person, it was easier to understand each other and solve the problem.\n**Host:** Sounds like you’ve learned some great lessons.\n**Mariam:** Yeah, I think communication is really about **respect**, whether with family or friends. Listening, being honest, and staying **calm** really help.\n**Host:** Thank you, Mariam! That’s great advice for all of us.',
              },
            ],
          },
        },
        {
          id: 'en-t-u2-l2-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 2 · Lesson 2 Key Vocabulary',
            cards: EN_U2_L2_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u2-l2-s2-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 2 · L2 · Ex 3 (1) · ص ٣٠',
            question: '1. What caused the misunderstanding with Mariam’s friend over the group project?',
            options: [
              { id: 'a', text: 'They had different opinions.', isCorrect: false, feedback: 'غير صحيح؛ لم تذكر مريم أن اختلاف الآراء هو السبب، بل طريقة التواصل.' },
              { id: 'b', text: "They didn't talk face-to-face.", isCorrect: true, feedback: 'ممتاز! استمرّتا في إرسال الرسائل النصية فازداد الأمر سوءًا حتى تحدّثتا وجهًا لوجه.' },
              { id: 'c', text: 'They forgot to turn in a project.', isCorrect: false, feedback: 'غير صحيح؛ لم يرد في الحوار أنهما نسيتا تسليم المشروع.' },
              { id: 'd', text: 'They were both late.', isCorrect: false, feedback: 'غير صحيح؛ التأخر لم يُذكر إطلاقًا في مقابلة مريم.' },
            ],
            explanation: 'وضّحت مريم أنهما استمرّتا في المراسلة النصية ("We kept messaging, and it got worse") قبل أن تتحادثا وجهًا لوجه.',
          },
        },
        {
          id: 'en-t-u2-l2-s2-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 2 · L2 · Ex 3 (2) · ص ٣٠',
            question: '2. What helps communication in Mariam’s opinion?',
            options: [
              { id: 'a', text: 'Speaking loudly', isCorrect: false, feedback: 'غير صحيح؛ لم توصِ مريم برفع الصوت بل بالهدوء والاستماع.' },
              { id: 'b', text: 'Arguing to win', isCorrect: false, feedback: 'غير صحيح؛ الجدال للفوز يضعف الاحترام ولا يحل سوء الفهم.' },
              { id: 'c', text: 'Listening, being honest, and staying calm', isCorrect: true, feedback: 'صحيح تمامًا! هذه هي النصيحة الختامية الحرفية التي قدّمتها مريم.' },
              { id: 'd', text: 'Avoiding serious topics', isCorrect: false, feedback: 'غير صحيح؛ أوصت مريم بمناقشة الموضوعات الجدية وجهًا لوجه لا تجنبها.' },
            ],
            explanation: 'اختتمت مريم المقابلة بقولها: "Listening, being honest, and staying calm really help."',
          },
        },
        {
          id: 'en-t-u2-l2-s2-tf',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4: Sort each statement about Mariam into True (T) or False (F).',
            buckets: [
              { id: 'true', label: 'True (T)' },
              { id: 'false', label: 'False (F)' },
            ],
            items: [
              { id: 'u2l2-tf1', text: 'Mariam prefers texting when she has serious problems with friends.', bucketId: 'false' },
              { id: 'u2l2-tf2', text: 'She talks to her parents mostly during dinner or car rides.', bucketId: 'true' },
              { id: 'u2l2-tf3', text: 'Mariam believes listening is not as important as talking.', bucketId: 'false' },
              { id: 'u2l2-tf4', text: 'Mariam says respect is important in communication.', bucketId: 'true' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! التزمتَ بكل تفاصيل مقابلة مريم بدقة.',
              incorrect: 'راجع نص الاستماع: مريم تفضّل اللقاء المباشر للمشكلات الجدية وترى الاستماع مهمًا مثل الكلام.',
            },
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u2-l2-s3',
      title: 'Language in Use: The Third Conditional (ص ٣١)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u2-l2-s3-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Grammar Tip — The Third Conditional (Unreal Past Situations)',
            body: 'We use the **Third Conditional** to talk about **unreal situations in the past** — things that did NOT happen, and their imaginary results.\n\n**Form:**\n`If + past perfect (had + p.p.), would have + past participle (p.p.)`\n*(Note: `could have + p.p.` is also used in Unit 2 writing for past possibilities, and the `if`-clause can come second with no comma.)*\n\n**Uses & Textbook Examples:**\n- **Imaginary past result:** *If they **had scored** one more goal, they **wouldn\'t have lost** the match.*\n- **Regret / missed chances:** *If I **had gone**, I **would have met** her.*\n- **Excuses:** *If he **had told** me, I **would have helped**.*',
          },
        },
        {
          id: 'en-t-u2-l2-s3-table',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Third Conditional Structure (Note: omit the comma when "if" comes second)',
            headers: ['Clause / Order', 'Affirmative Form', 'Negative Form', 'Example'],
            rows: [
              ['If-clause (Condition)', 'If + subject + had + p.p.', 'If + subject + had not + p.p.', 'If Ahmed had studied more,'],
              ['Main clause (Result)', 'subject + would have + p.p.', 'subject + would not have + p.p.', 'he would have passed the exam.'],
              ['Reversed order (no comma)', 'Main clause + if + had + p.p.', 'Main clause (−) + if + had not + p.p.', 'They would have won if they had practiced more.'],
            ],
            highlightColumn: 1,
          },
        },
        {
          id: 'en-t-u2-l2-s3-pp-table',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Key Irregular Past Participles in Unit 2',
            headers: ['Base Verb', 'Past Participle (p.p.)', 'Third Conditional Example'],
            rows: [
              ['catch', 'caught', 'we would have caught the bus.'],
              ['go', 'gone', 'we would not have gone out.'],
              ['get', 'gotten / got', 'I would not have gotten wet.'],
              ['know', 'known', 'If she had known about the test,'],
              ['bring', 'brought', 'If we had brought a map,'],
              ['do', 'done', 'If I had done my homework,'],
              ['win', 'won', 'They would have won the game.'],
            ],
            highlightColumn: 1,
          },
        },
        {
          id: 'en-t-u2-l2-s3-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مثال محلول: كيف نحوّل موقفًا ماضيًا حقيقيًا إلى جملة شرطية ثالثة (Third Conditional)؟',
            problem: 'Real past fact: "He did not drive carefully, so he had an accident." Rewrite as a Third Conditional sentence.',
            steps: [
              {
                id: 'u2l2-w1',
                label: 'الخطوة ١: حدّد السبب في الماضي واعكس معناه بصيغة Past Perfect',
                formula: 'If he had driven carefully,',
                justification: 'السبب الحقيقي كان نفيًا (did not drive)، ففي الشرطية الثالثة يصبح مثبتًا: had + p.p. (driven).',
              },
              {
                id: 'u2l2-w2',
                label: 'الخطوة ٢: صِغ النتيجة المتخيَّلة باستخدام would have + p.p.',
                formula: 'he would have avoided the accident.',
                justification: 'في جواب الشرط نستخدم would have + التصريف الثالث (avoided) وليس المصدر.',
              },
              {
                id: 'u2l2-w3',
                label: 'الخطوة ٣: تحقّق من الترقيم وعدم تكرار will أو won’t',
                formula: 'If he had driven carefully, he would have avoided the accident.',
                justification: 'توضع فاصلة بعد جملة If إذا جاءت في البداية، ولا نستخدم will/won\'t إطلاقًا في الشرطية الثالثة.',
              },
            ],
            finalAnswer: 'If he had driven carefully, he would have avoided the accident.',
          },
        },
        {
          id: 'en-t-u2-l2-s3-order',
          type: 'orderFlowBuilder',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            prompt: 'Arrange the blocks to form a correct Third Conditional sentence:',
            items: [
              { id: 'tc-1', label: 'If he' },
              { id: 'tc-2', label: 'had told me,' },
              { id: 'tc-3', label: 'I' },
              { id: 'tc-4', label: 'would have' },
              { id: 'tc-5', label: 'helped.' },
            ],
            correctOrder: ['tc-1', 'tc-2', 'tc-3', 'tc-4', 'tc-5'],
            feedback: {
              correct: 'ممتاز يا متعلم! رتّبتَ جملة الشرطية الثالثة بدقة: If + had + p.p., subject + would have + p.p.',
              incorrect: 'ابدأ بـ "If he" ثم الماضي التام "had told me," ثم جواب الشرط "I would have helped.".',
            },
          },
        },
        {
          id: 'en-t-u2-l2-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Sort each clause into the Condition (If-clause) or the Result clause:',
            buckets: [
              { id: 'condition', label: 'If-clause (had + p.p.)' },
              { id: 'result', label: 'Result clause (would / could have + p.p.)' },
            ],
            items: [
              { id: 'tcs-1', text: 'If they had scored one more goal,', bucketId: 'condition' },
              { id: 'tcs-2', text: 'we could have avoided any misunderstanding.', bucketId: 'result' },
              { id: 'tcs-3', text: 'If we had brought the map,', bucketId: 'condition' },
              { id: 'tcs-4', text: 'she would have met her friend.', bucketId: 'result' },
            ],
            feedback: {
              correct: 'رائع يا متعلم! ميّزت بوضوح بين جملة الشرط (had + p.p.) وجملة النتيجة (would/could have + p.p.).',
              incorrect: 'انتبه: جملة الشرط تبدأ بـ If وتحتوي had + p.p.، أما النتيجة فتحتوي would/could have + p.p.',
            },
          },
        },
        {
          id: 'en-t-u2-l2-s3-bug',
          type: 'spotBug',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            title: 'Ex 6 — Spot the Third Conditional Mistake!',
            prompt: 'Select the sentence that contains a Third Conditional grammar mistake:',
            items: [
              { id: 'tcb-1', text: 'If they had scored one more goal, they would not have lost.', wrongFeedback: 'هذه الجملة صحيحة: If + had scored، ثم would not have lost.' },
              { id: 'tcb-2', text: 'If she had left early, she would have catch the train.', wrongFeedback: '' },
              { id: 'tcb-3', text: 'If I had gone, I would have met her.', wrongFeedback: 'هذه الجملة صحيحة: had gone + would have met.' },
              { id: 'tcb-4', text: 'If we had brought the map, we would not have gotten lost.', wrongFeedback: 'هذه الجملة صحيحة: had brought + would not have gotten.' },
            ],
            bugItemId: 'tcb-2',
            fixedLine: 'If she had left early, she would have caught the train.',
            fixExplanation: 'بعد "would have" يجب استخدام التصريف الثالث للفعل (p.p.)، والتصريف الثالث من "catch" هو "caught" وليس المصدر.',
          },
        },
        {
          id: 'en-t-u2-l2-s3-ex6-key',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'Ex 6 — All 3 Error Corrections from p. 31 (تحقق ذاتي)',
            openMode: 'single',
            items: [
              {
                id: 'u2-ex6-key',
                title: 'See all 3 corrected sentences from Exercise 6',
                body: '1. If I **have** studied hard, I’d have passed the exam. -> If I **had** studied hard, I’d have passed the exam.\n2. If she had left early, she would have **catch** the train. -> If she had left early, she would have **caught** the train.\n3. If we had brought the map, we **won’t** have gotten lost. -> If we had brought the map, we **wouldn’t** have gotten lost.',
              },
            ],
          },
        },
        {
          id: 'en-t-u2-l2-s3-ex9-1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 2 · L2 · Ex 9 (1) · ص ٣١',
            question: 'Ex 9 (1): If he had driven carefully, he ..... the accident.',
            options: [
              { id: 'a', text: 'would avoid', isCorrect: false, feedback: 'غير صحيح؛ هذه صيغة الشرطية الثانية بينما جملة الشرط ماضٍ تام (had driven).' },
              { id: 'b', text: 'would have avoided', isCorrect: true, feedback: 'ممتاز! مع had driven في الشرط نستخدم would have + p.p. في النتيجة.' },
              { id: 'c', text: 'had avoided', isCorrect: false, feedback: 'غير صحيح؛ الماضي التام يأتي في جملة الشرط بعد If وليس في جملة النتيجة.' },
              { id: 'd', text: 'will avoid', isCorrect: false, feedback: 'غير صحيح؛ will تناسب الشرطية الأولى في المستقبل وليس الماضي المتخيَّل.' },
            ],
            explanation: 'جملة الشرط "had driven" تحدّد الحالة الثالثة، لذا يلزم في النتيجة "would have avoided".',
          },
        },
        {
          id: 'en-t-u2-l2-s3-ex9-2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 2 · L2 · Ex 9 (2) · ص ٣١',
            question: 'Ex 9 (2): If we had gone to the museum, we ..... the new exhibition.',
            options: [
              { id: 'a', text: 'would see', isCorrect: false, feedback: 'غير صحيح؛ ينقصها have والتصريف الثالث لمطابقة الحالة الثالثة.' },
              { id: 'b', text: 'saw', isCorrect: false, feedback: 'غير صحيح؛ الماضي البسيط لا يصلح جوابًا لجملة شرط ماضٍ تام.' },
              { id: 'c', text: 'would have seen', isCorrect: true, feedback: 'صحيح تمامًا! would have + التصريف الثالث من see وهو seen.' },
              { id: 'd', text: 'see', isCorrect: false, feedback: 'غير صحيح؛ المضارع البسيط لا يعبّر عن نتيجة متخيَّلة في الماضي.' },
            ],
            explanation: 'في Third Conditional: If + had gone -> would have seen (التصريف الثالث من see).',
          },
        },
        {
          id: 'en-t-u2-l2-s3-ex9-3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 2 · L2 · Ex 9 (3) · ص ٣١',
            question: "Ex 9 (3): If she ..... the instructions, she wouldn't have done it incorrectly.",
            options: [
              { id: 'a', text: 'had read', isCorrect: true, feedback: 'أحسنت! جواب الشرط wouldn\'t have done يوجب ماضيًا تامًا بعد If.' },
              { id: 'b', text: "hadn't done", isCorrect: false, feedback: 'غير صحيح؛ الفعل do لا يناسب المفعول به "the instructions" كما يفسد المعنى.' },
              { id: 'c', text: 'reads', isCorrect: false, feedback: 'غير صحيح؛ المضارع البسيط reads يخص الحالة الشرطية الأولى لا الثالثة.' },
              { id: 'd', text: 'read', isCorrect: false, feedback: 'غير صحيح؛ الماضي البسيط بمفرده لا يكفي مع wouldn\'t have done.' },
            ],
            explanation: 'وجود "wouldn\'t have done" يفرض استخدام Past Perfect بعد If، أي "had read".',
          },
        },
        {
          id: 'en-t-u2-l2-s3-ex7-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l2-ex7-1',
            localExactMode: 'english',
            prompt: 'Ex 7 (1): If I had brought my umbrella, I ..... (not/get) wet.',
            placeholder: 'Write the negative result verb phrase...',
            hint: 'Use the negative Third Conditional result form + past participle of "get" (contractions are accepted).',
            modelAnswer: 'would not have gotten',
            localRequiredKeywords: ['would not have gotten|would not have got'],
          },
        },
        {
          id: 'en-t-u2-l2-s3-ex7-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l2-ex7-2',
            localExactMode: 'english',
            prompt: 'Ex 7 (2): If Ahmed ..... (study) more, he would have passed the exam.',
            placeholder: 'Write the Past Perfect verb phrase...',
            hint: 'This is the If-clause: use the Past Perfect auxiliary + past participle of "study" (change y to ied).',
            modelAnswer: 'had studied',
            localRequiredKeywords: ['had studied'],
          },
        },
        {
          id: 'en-t-u2-l2-s3-ex7-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l2-ex7-3',
            localExactMode: 'english',
            prompt: 'Ex 7 (3): If we had left earlier, we ..... (catch) the bus.',
            placeholder: 'Write the result verb phrase...',
            hint: 'Result clause: modal + have + irregular past participle of "catch".',
            modelAnswer: 'would have caught',
            localRequiredKeywords: ['would have caught'],
          },
        },
        {
          id: 'en-t-u2-l2-s3-ex7-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l2-ex7-4',
            localExactMode: 'english',
            prompt: 'Ex 7 (4): If it had rained, we ..... (not / go) out.',
            placeholder: 'Write the negative result verb phrase...',
            hint: 'Negative result clause: negative modal + have + irregular past participle of "go" (contractions are accepted).',
            modelAnswer: 'would not have gone',
            localRequiredKeywords: ['would not have gone'],
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 3: The Silent Dinner (pp. 32–33)
// ---------------------------------------------------------------------------

export const ENGLISH_U2_LESSON_3: LessonPack = {
  id: 'en-p3t1-u2-l3',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u2',
  order: 9,
  title: 'Lesson 3: The Silent Dinner',
  subtitle: 'قصة عمر وكسر الصمت العائلي على العشاء ومفردات إعادة التواصل (ص ٣٢–٣٣)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u2/cover-u2.jpg',
  summary:
    'يقرأ المتعلم قصة "The Silent Dinner" لعمر ووالديه وكيف كسرت كلمات صادقة قصيرة حاجز الصمت والتوتر، ويتقن مفردات silence وawkward وdistraction وfrustrated وgesture وmeaningful وreconnect.',
  objectives: [
    'يفهم سبب تباعد عمر عن والديه وكيف بدأت الأسرة في التحدث مجددًا.',
    'يستدل على مشاعر عمر ووالديه من سياق القصة.',
    'يصل مفردات الدرس الست بتعريفاتها الرسمية بدقة.',
  ],
  prevLessonId: 'en-p3t1-u2-l2',
  nextLessonId: 'en-p3t1-u2-l4',
  mediaAssets: ['english/u2/cover-u2.jpg'],
  flashcards: EN_U2_L3_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u2-l3-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u2-l3-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 3: The Silent Dinner',
            subtitle: 'Reading Story & Reconnecting Vocabulary — ص ٣٢–٣٣',
            badge: 'الدرس ٣ من ٦',
            durationMin: 30,
            body: 'هل يمكن لجملة صادقة واحدة أن تعيد الضحك إلى مائدة العشاء؟ لنقرأ قصة عمر وكيف تغلبت أسرته على الصمت المحرج ومشتتات الهاتف.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u2-l3-s2',
      title: 'Reading: The Silent Dinner (ص ٣٢–٣٣)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u2-l3-s2-story',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'The Silent Dinner',
            body: 'Omar sat at the dinner table, pushing his food around with a fork. His parents were sitting across from him, quietly eating. The room was filled with **silence**—that strange, heavy kind of silence that made everything feel **awkward**.\n\nIt wasn’t always like this. A year ago, Omar and his parents used to laugh together at dinner. But lately, things had changed. Due to school stress, phone **distractions**, and arguments over small things, communication had almost disappeared. Everyone seemed **frustrated**, but no one said why.\n\nThat night, Omar decided to try something different. Instead of eating quietly, he spoke.\n\n“I miss how we used to talk,” he said, looking at his plate. “I feel like we’ve all been strangers lately.”\n\nHis words surprised his parents. His mother put down her fork. “You’re right,” she said softly. “We all have been too busy or tired to talk.”\n\nHis father nodded his head. “Let’s fix that.”\n\nIt wasn’t a long conversation, no big speeches, just a few honest words and a **meaningful gesture**. At that moment, the silence broke. It was the start of something better.\n\nThat small act of communication helped them **reconnect**—not through shouting or long messages, but by simply choosing to speak and listen. And from that night on, their dinners slowly became filled with laughter again.',
          },
        },
        {
          id: 'en-t-u2-l3-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 2 · Lesson 3 Glossary Flashcards',
            cards: EN_U2_L3_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u2-l3-s2-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 2 · L3 · Ex 3a (1) · ص ٣٣',
            question: '1. What is the best title of the passage?',
            options: [
              { id: 'a', text: 'Food traditions', isCorrect: false, feedback: 'غير صحيح؛ الطعام مجرّد خلفية لمشهد العشاء وليس الفكرة الرئيسة للقصة.' },
              { id: 'b', text: 'Family discipline', isCorrect: false, feedback: 'غير صحيح؛ القصة لا تدور حول القواعد الصارمة بل حول إعادة الدفء والحوار.' },
              { id: 'c', text: 'Reconnecting', isCorrect: true, feedback: 'ممتاز! محور القصة هو إعادة التواصل (reconnecting) بين عمر ووالديه.' },
              { id: 'd', text: 'School stress', isCorrect: false, feedback: 'غير صحيح؛ ضغط المدرسة كان أحد الأسباب الفرعية وليس العنوان الأنسب للقصة.' },
            ],
            explanation: 'تنتهي القصة بنجاح الأسرة في استعادة التواصل والضحك معًا، لذا العنوان الأنسب هو "Reconnecting".',
          },
        },
        {
          id: 'en-t-u2-l3-s2-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 2 · L3 · Ex 3a (2) · ص ٣٣',
            question: '2. Why did Omar and his parents become distant?',
            options: [
              { id: 'a', text: 'They were spending too much money.', isCorrect: false, feedback: 'غير صحيح؛ لم يرد أي ذكر للمال أو الإنفاق في قصة العشاء الصامت.' },
              { id: 'b', text: 'They moved to a new house.', isCorrect: false, feedback: 'غير صحيح؛ لم تنتقل الأسرة إلى منزل جديد في أحداث القصة.' },
              { id: 'c', text: 'They were busy and distracted.', isCorrect: true, feedback: 'صحيح! ذكرت القصة ضغط المدرسة ومشتتات الهاتف والتعب والانشغال.' },
              { id: 'd', text: "They didn't enjoy meals anymore.", isCorrect: false, feedback: 'غير صحيح؛ لم تكن المشكلة في الطعام بل في غياب الحديث والتواصل.' },
            ],
            explanation: 'أشارت الفقرة الثانية والأم إلى الانشغال والتعب ومشتتات الهاتف وضغط الدراسة كأسباب رئيسة للتباعد.',
          },
        },
        {
          id: 'en-t-u2-l3-s2-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 2 · L3 · Ex 3a (3) · ص ٣٣',
            question: "3. What helped Omar's family start talking again?",
            options: [
              { id: 'a', text: 'A big family meeting', isCorrect: false, feedback: 'غير صحيح؛ نفى النص ذلك صراحة بعبارة "no big speeches".' },
              { id: 'b', text: 'An honest and simple sentence', isCorrect: true, feedback: 'أحسنت! بضع كلمات صادقة وبسيطة من عمر كسرت الصمت المحرج تمامًا.' },
              { id: 'c', text: 'A written letter', isCorrect: false, feedback: 'غير صحيح؛ تحدّث عمر مباشرة على المائدة ولم يكتب رسالة.' },
              { id: 'd', text: 'A holiday trip', isCorrect: false, feedback: 'غير صحيح؛ لم تسافر الأسرة في رحلة لحل المشكلة.' },
            ],
            explanation: 'نجح عمر بكلماته البسيطة الصادقة: "I miss how we used to talk" في إعادة الدفء إلى الأسرة.',
          },
        },
        {
          id: 'en-t-u2-l3-s2-q4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l3-read-4',
            localExactMode: 'english',
            prompt: 'Ex 3b (4): How did the silence at dinner feel to Omar?',
            placeholder: 'Use one adjective from the first paragraph...',
            hint: 'Check the last sentence of paragraph 1 for how the silence felt.',
            modelAnswer: 'It felt strange, heavy, and awkward.',
            localRequiredKeywords: ['awkward|heavy|strange'],
          },
        },
        {
          id: 'en-t-u2-l3-s2-q5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l3-read-5',
            localExactMode: 'english',
            prompt: 'Ex 3b (5): What was Omar’s small act of communication?',
            placeholder: 'Summarize Omar’s words to his parents...',
            hint: 'Look at the quoted lines from Omar while staring down at his plate.',
            modelAnswer: 'He spoke honestly and said he missed how they used to talk together.',
            localRequiredKeywords: [
              'honest|honestly|spoke|said|told',
              'miss|missed|missing|used to talk|strangers',
            ],
          },
        },
        {
          id: 'en-t-u2-l3-s2-q6',
          type: 'shortAnswer',
          trackProgress: false,
          data: {
            dir: 'ltr',
            ungraded: true,
            prompt: 'Ex 3b (6) Reflection: What lesson do you think this story teaches us about communication?',
            placeholder: 'I learned that small honest words can...',
            hint: 'Think about how simple honesty and listening compare to long arguments or silence.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u2-l3-s3',
      title: 'Vocabulary Practice: Ex 4 (ص ٣٣)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u2-l3-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4: Match each word from the box with its definition.',
            pairs: [
              { id: 'u2l3-m1', left: 'gesture', right: 'a movement or action that shows emotion' },
              { id: 'u2l3-m2', left: 'frustrated', right: 'feeling annoyed or upset' },
              { id: 'u2l3-m3', left: 'meaningful', right: 'having a purpose or deep importance' },
              { id: 'u2l3-m4', left: 'silence', right: 'the absence of sound' },
              { id: 'u2l3-m5', left: 'reconnect', right: 'to build a relationship again after distance' },
              { id: 'u2l3-m6', left: 'distraction', right: 'something that stops you from paying attention' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ جميع مفردات الدرس الثالث الست بدقة.',
              incorrect: 'راجع بطاقات المفردات في القسم السابق ثم أعد المطابقة.',
            },
          },
        },
      ],
    },
  ],
};
