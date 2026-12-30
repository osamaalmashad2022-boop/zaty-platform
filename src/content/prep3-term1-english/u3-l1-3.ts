import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  EN_U3_L1_FLASHCARDS,
  EN_U3_L2_FLASHCARDS,
  EN_U3_L3_FLASHCARDS,
} from './u3-flashcards';

// ---------------------------------------------------------------------------
// Unit 3 Lessons 1–3 Rubrics (Uncontracted canonical forms only)
// ---------------------------------------------------------------------------

export const EN_U3_L1_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u3-l1-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l1',
  sectionId: 'en-p3t1-u3-l1-s2',
  prompt: 'Ex 3 (1): What is the difference between a robot and AI?',
  modelAnswer: 'A robot is a machine that can move and do tasks, while AI is the brain inside it that learns and makes decisions.',
  requiredConcepts: ['machine', 'brain|learn|learns|decision|decisions'],
  commonMisconceptions: [
    'Saying that robots and Artificial Intelligence are exactly the same thing.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L1_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u3-l1-read-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l1',
  sectionId: 'en-p3t1-u3-l1-s2',
  prompt: 'Ex 3 (3): What are two limits of robots and AI mentioned in the text?',
  modelAnswer: 'They cannot truly understand emotions, and they often need humans to help or program them.',
  requiredConcepts: [
    // Any two of: no true emotions (A), needs humans (B), expensive (C).
    'can not truly understand emotions|can not understand emotions|can not truly understand feelings|can not understand feelings|do not have emotions|do not have feelings|lack emotions|no emotions|no real emotions|not truly understand emotions|unable to understand emotions|+need humans|+need human|+program them|+programmed by humans|+depend on humans|+need human help',
    'can not truly understand emotions|can not understand emotions|can not truly understand feelings|can not understand feelings|do not have emotions|do not have feelings|lack emotions|no emotions|no real emotions|not truly understand emotions|unable to understand emotions|expensive|high cost',
    '+need humans|+need human|+program them|+programmed by humans|+depend on humans|+need human help|expensive|high cost',
  ],
  commonMisconceptions: [
    'Claiming AI feels deep emotions or never needs any human guidance.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L2_RUBRIC_EX6_1: QuestionRubric = {
  questionId: 'en-q-u3-l2-ex6-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l2',
  sectionId: 'en-p3t1-u3-l2-s3',
  prompt: 'Ex 6 (1): The exam papers will ..... (check) by the teacher.',
  modelAnswer: 'be checked',
  requiredConcepts: ['be checked'],
  acceptedFormulas: [
    'be checked',
    'The exam papers will be checked by the teacher.',
  ],
  commonMisconceptions: [
    'Writing "checked" without "be", or leaving the verb in base form "check".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L2_RUBRIC_EX6_2: QuestionRubric = {
  questionId: 'en-q-u3-l2-ex6-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l2',
  sectionId: 'en-p3t1-u3-l2-s3',
  prompt: 'Ex 6 (2): Our essays will ..... (return) next week.',
  modelAnswer: 'be returned',
  requiredConcepts: ['be returned'],
  acceptedFormulas: [
    'be returned',
    'Our essays will be returned next week.',
  ],
  commonMisconceptions: [
    'Omitting "be" before "returned" or writing "returning".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L2_RUBRIC_EX6_3: QuestionRubric = {
  questionId: 'en-q-u3-l2-ex6-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l2',
  sectionId: 'en-p3t1-u3-l2-s3',
  prompt: 'Ex 6 (3): We will ..... (used) driverless cars.',
  modelAnswer: 'use',
  requiredConcepts: ['^use|will use'],
  acceptedFormulas: [
    'use',
    'We will use driverless cars.',
  ],
  commonMisconceptions: [
    'Keeping past participle "used" after "will" in an active sentence.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L2_RUBRIC_EX6_4: QuestionRubric = {
  questionId: 'en-q-u3-l2-ex6-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l2',
  sectionId: 'en-p3t1-u3-l2-s3',
  prompt: 'Ex 6 (4): The homework ..... (will correct).',
  modelAnswer: 'will be corrected',
  requiredConcepts: ['will be corrected'],
  acceptedFormulas: [
    'will be corrected',
    'The homework will be corrected.',
  ],
  commonMisconceptions: [
    'Writing active "will correct" when the subject "homework" receives the action.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L2_RUBRIC_EX6_5: QuestionRubric = {
  questionId: 'en-q-u3-l2-ex6-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l2',
  sectionId: 'en-p3t1-u3-l2-s3',
  prompt: 'Ex 6 (5): Father ..... (fix) his car tomorrow.',
  modelAnswer: 'will fix',
  requiredConcepts: ['will fix'],
  acceptedFormulas: [
    'will fix',
    'Father will fix his car tomorrow.',
  ],
  commonMisconceptions: [
    'Using passive "will be fixed" when Father actively performs the action.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L2_RUBRIC_EX7_2: QuestionRubric = {
  questionId: 'en-q-u3-l2-ex7-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l2',
  sectionId: 'en-p3t1-u3-l2-s3',
  prompt: 'Ex 7 (2): Form a Future Simple Passive sentence: all students / invite / to / the event',
  modelAnswer: 'All students will be invited to the event.',
  requiredConcepts: ['all students', 'will be invited', 'event'],
  acceptedFormulas: [
    'All students will be invited to the event.',
  ],
  commonMisconceptions: [
    'Writing "will invite" instead of passive "will be invited".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L2_RUBRIC_EX7_3: QuestionRubric = {
  questionId: 'en-q-u3-l2-ex7-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l2',
  sectionId: 'en-p3t1-u3-l2-s3',
  prompt: 'Ex 7 (3): Form a Future Simple Passive sentence: room / be cleaned / my sister',
  modelAnswer: 'The room will be cleaned by my sister.',
  requiredConcepts: ['room', 'will be cleaned', 'by my sister'],
  acceptedFormulas: [
    'The room will be cleaned by my sister.',
  ],
  commonMisconceptions: [
    'Omitting "by" before the agent "my sister" or forgetting "will" before "be cleaned".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L2_RUBRIC_EX7_4: QuestionRubric = {
  questionId: 'en-q-u3-l2-ex7-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l2',
  sectionId: 'en-p3t1-u3-l2-s3',
  prompt: 'Ex 7 (4): Form a Future Simple Passive sentence: lunch / serve / at 1 p.m',
  modelAnswer: 'Lunch will be served at 1 p.m.',
  requiredConcepts: ['lunch', 'will be served', '1|1pm|one'],
  acceptedFormulas: [
    'Lunch will be served at 1 p.m.',
    'Lunch will be served at 1 pm.',
  ],
  commonMisconceptions: [
    'Using "will serve" instead of passive "will be served".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L3_RUBRIC_Q4: QuestionRubric = {
  questionId: 'en-q-u3-l3-read-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l3',
  sectionId: 'en-p3t1-u3-l3-s2',
  prompt: 'Ex 3b (4): Why were the students confused at the start of the story?',
  modelAnswer: 'They were confused because a shiny robot stood at the front instead of their real teacher.',
  requiredConcepts: ['robot', 'teacher'],
  commonMisconceptions: [
    'Claiming they were confused because the homework was too long.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L3_RUBRIC_Q6: QuestionRubric = {
  questionId: 'en-q-u3-l3-read-6',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l3',
  sectionId: 'en-p3t1-u3-l3-s2',
  prompt: 'Ex 3b (6): According to the story, what can technology NOT replace?',
  modelAnswer: 'Technology cannot replace the care and connection of a real human teacher.',
  requiredConcepts: ['care|smile|emotions|feelings', 'connection|teacher|human'],
  commonMisconceptions: [
    'Writing that robots can replace all human feelings and teacher care.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L1_3_RUBRICS: Record<string, QuestionRubric> = {
  [EN_U3_L1_RUBRIC_Q1.questionId]: EN_U3_L1_RUBRIC_Q1,
  [EN_U3_L1_RUBRIC_Q2.questionId]: EN_U3_L1_RUBRIC_Q2,
  [EN_U3_L2_RUBRIC_EX6_1.questionId]: EN_U3_L2_RUBRIC_EX6_1,
  [EN_U3_L2_RUBRIC_EX6_2.questionId]: EN_U3_L2_RUBRIC_EX6_2,
  [EN_U3_L2_RUBRIC_EX6_3.questionId]: EN_U3_L2_RUBRIC_EX6_3,
  [EN_U3_L2_RUBRIC_EX6_4.questionId]: EN_U3_L2_RUBRIC_EX6_4,
  [EN_U3_L2_RUBRIC_EX6_5.questionId]: EN_U3_L2_RUBRIC_EX6_5,
  [EN_U3_L2_RUBRIC_EX7_2.questionId]: EN_U3_L2_RUBRIC_EX7_2,
  [EN_U3_L2_RUBRIC_EX7_3.questionId]: EN_U3_L2_RUBRIC_EX7_3,
  [EN_U3_L2_RUBRIC_EX7_4.questionId]: EN_U3_L2_RUBRIC_EX7_4,
  [EN_U3_L3_RUBRIC_Q4.questionId]: EN_U3_L3_RUBRIC_Q4,
  [EN_U3_L3_RUBRIC_Q6.questionId]: EN_U3_L3_RUBRIC_Q6,
};

// ---------------------------------------------------------------------------
// Lesson 1: Artificial Intelligence (pp. 41–43)
// ---------------------------------------------------------------------------

export const ENGLISH_U3_LESSON_1: LessonPack = {
  id: 'en-p3t1-u3-l1',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u3',
  order: 13,
  title: 'Lesson 1: Artificial Intelligence',
  subtitle: 'الوحدة الثالثة: الفرق بين الروبوت والذكاء الاصطناعي وتطبيقاته وحدوده (ص ٤١–٤٣)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u3/cover-u3.jpg',
  summary:
    'يقرأ المتعلم النص التأسيسي للوحدة الثالثة حول الفرق بين الروبوت والذكاء الاصطناعي، واستخداماته في المنازل والمستشفيات والمدارس وحدوده الإنسانية، ويتقن ٨ مفردات رسمية.',
  objectives: [
    'يميّز بين الروبوت (الآلة) والذكاء الاصطناعي (العقل البرمجي داخل الآلة).',
    'يستخلص تطبيقات الذكاء الاصطناعي اليومية وحدوده الرئيسة من النص.',
    'يطابق تعريفات مفردات robot وtasks وadvanced وbehavior وlimits وemotions وhumans بدقة.',
  ],
  prevLessonId: undefined,
  nextLessonId: 'en-p3t1-u3-l2',
  mediaAssets: ['english/u3/cover-u3.jpg'],
  flashcards: EN_U3_L1_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u3-l1-s1',
      title: 'مدخل الوحدة الثالثة وأهداف الدرس',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u3-l1-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Unit 3 · Lesson 1: Artificial Intelligence',
            subtitle: 'Robots vs. AI, Real-Life Uses, and Limits — كتاب الوزارة ص ٤١–٤٣',
            badge: 'الدرس ١ من ٧',
            durationMin: 30,
            body: 'هل كل روبوت ذكي؟ وهل كل ذكاء اصطناعي داخل روبوت؟ في هذا الدرس نكتشف حقيقة الذكاء الاصطناعي، أين يساعدنا اليوم، وما الذي لا يستطيع فعله أبدًا.',
          },
        },
        {
          id: 'en-t-u3-l1-s1-reflect',
          type: 'shortAnswer',
          trackProgress: false,
          data: {
            dir: 'auto',
            ungraded: true,
            reflectionKey: 'en-ref-u3-ai-opener',
            prompt:
              'سؤال تأمّلي (قبل قراءة الوحدة): هل تفضّل أن يساعدك روبوت في أداء واجبك المنزلي أم تفضّل الاعتماد على معلمك البشري؟ ولماذا؟ (سنعود إلى رأيك في الدرس السادس)',
            placeholder: 'اكتب جملة أو جملتين بالعربية أو بالإنجليزية تعبّر فيهما عن رأيك...',
            hint: 'لا توجد إجابة خاطئة هنا؛ احفظ رأيك المبدئي لتقارنه بما ستتعلمه بنهاية الوحدة الثالثة.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u3-l1-s2',
      title: 'Reading: Artificial Intelligence (ص ٤٢)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u3-l1-s2-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Artificial Intelligence (AI)',
            body: 'Many people think robots and **Artificial Intelligence** (AI) are the same, but they are different. A **robot** is a machine that can move and do **tasks**. Some robots are very simple, like a machine in a factory that puts bottles in a box. Other robots are more **advanced**, like robot dogs that can walk, run, and even play with people.\n\nAI is the “brain” that can go inside a robot. AI allows the robot to make decisions, learn from actions, and change its **behavior**. For example, a robot vacuum cleaner with AI can learn the shape of your room and clean it better each time. Without AI, the robot can only follow basic orders.\n\nSome robots with AI are used in hospitals. They can bring medicine to patients or help during surgery. In schools, robots can help students learn new languages or solve math problems.\n\nStill, robots and AI have **limits**. They can’t truly understand **emotions**, and they often need **humans** to help or program them. Also, making smart robots can be very expensive.\n\nAs technology improves, we will see more robots in our daily lives. But it’s important to know: not all AI is in robots, and not all robots are smart.',
          },
        },
        {
          id: 'en-t-u3-l1-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 3 · Lesson 1 Official Glossary Flashcards',
            cards: EN_U3_L1_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u3-l1-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l1-read-1',
            localExactMode: 'english',
            prompt: 'Ex 3 (1): What is the difference between a robot and AI?',
            placeholder: 'Write one clear sentence comparing both...',
            hint: 'Look at paragraphs 1 and 2: one is a moving physical device, and the other is the thinking part inside it.',
            modelAnswer: EN_U3_L1_RUBRIC_Q1.modelAnswer,
            localRequiredKeywords: EN_U3_L1_RUBRIC_Q1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l1-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l1-read-2',
            localExactMode: 'english',
            prompt: 'Ex 3 (3): What are two limits of robots and AI mentioned in the text?',
            placeholder: 'Mention two drawbacks from paragraph 4...',
            hint: 'Read paragraph 4 carefully: it names what smart technology is missing inside, whom it depends on, and its cost.',
            modelAnswer: EN_U3_L1_RUBRIC_Q2.modelAnswer,
            localRequiredKeywords: EN_U3_L1_RUBRIC_Q2.requiredConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u3-l1-s3',
      title: 'Vocabulary & Critical Thinking (Ex 4–5, ص ٤٣)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u3-l1-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4: Match each bold word from the text to its official definition.',
            pairs: [
              { id: 'u3l1-m1', left: 'emotions', right: 'feelings like happiness, sadness, anger, or fear' },
              { id: 'u3l1-m2', left: 'behavior', right: 'the way someone or something acts or responds' },
              { id: 'u3l1-m3', left: 'advanced', right: 'very modern, developed, or complex; not basic' },
              { id: 'u3l1-m4', left: 'limits', right: 'the point where something stops or cannot go further' },
              { id: 'u3l1-m5', left: 'tasks', right: 'jobs or actions that need to be done' },
              { id: 'u3l1-m6', left: 'humans', right: 'people; men, women, and children' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ جميع مفردات الدرس الأول الست كما وردت في ص ٤٣.',
              incorrect: 'راجع البطاقات التعليمية أو الكلمات البارزة في النص ثم أعد المطابقة.',
            },
          },
        },
        {
          id: 'en-t-u3-l1-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Classify each example from Lesson 1 into Simple Robot (no AI) or AI-Powered Robot.',
            buckets: [
              { id: 'simple', label: 'Simple Robot (basic orders)' },
              { id: 'ai-robot', label: 'AI-Powered Robot (learns / decides)' },
            ],
            items: [
              { id: 'u3l1-s1', text: 'A factory machine that puts bottles in a box', bucketId: 'simple' },
              { id: 'u3l1-s2', text: 'A vacuum cleaner that learns the shape of your room', bucketId: 'ai-robot' },
              { id: 'u3l1-s3', text: 'A robot dog that walks, runs, and plays with people', bucketId: 'ai-robot' },
              { id: 'u3l1-s4', text: 'A medical robot helping doctors during surgery', bucketId: 'ai-robot' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! ميّزت بوضوح بين الآلة البسيطة والروبوت المزوّد بالذكاء الاصطناعي.',
              incorrect: 'تذكّر: الروبوت البسيط ينفّذ أوامر ثابتة فقط، بينما روبوت AI يتعلّم ويتكيّف.',
            },
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 2: AI Technology + Future Simple Passive (pp. 44–45, 104–105)
// ---------------------------------------------------------------------------

export const ENGLISH_U3_LESSON_2: LessonPack = {
  id: 'en-p3t1-u3-l2',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u3',
  order: 14,
  title: 'Lesson 2: AI Technology & Future Simple Passive',
  subtitle: 'حوار أدهم ولينا · مستقبل التكنولوجيا (ص ١٠٤–١٠٥) · المبني للمجهول في المستقبل (will be + p.p.)',
  durationMin: 45,
  contentVersion: 1,
  coverImage: 'english/u3/cover-u3.jpg',
  summary:
    'يطالع المتعلم نصَّي الاستماع (حوار أدهم ولينا و«مستقبل التكنولوجيا»)، ثم يتقن قاعدة Future Simple Passive (will be + p.p.) بالتدرج من القاعدة والمثال المحلول إلى التصحيح والكتابة.',
  objectives: [
    'يحدد كيف تنشئ برامج الذكاء الاصطناعي الصور والموسيقى والقصائد عبر الخوارزميات.',
    'يستخلص فوائد الذكاء الاصطناعي في الطب والتعليم والأعمال والنقل وتقليل الأخطاء البشرية.',
    'يكوّن جمل Future Simple Passive ويصحح الأخطاء الشائعة فيها بدقة.',
  ],
  prevLessonId: 'en-p3t1-u3-l1',
  nextLessonId: 'en-p3t1-u3-l3',
  mediaAssets: [
    'english/u3/cover-u3.jpg',
    'english/u3/audio-u3-l2-ex2.mp3',
    'english/u3/audio-u3-l2-ex2.vtt',
    'english/u3/audio-u3-l2-ex4.mp3',
    'english/u3/audio-u3-l2-ex4.vtt',
  ],
  flashcards: EN_U3_L2_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u3-l2-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u3-l2-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 2: AI Technology & Future Simple Passive',
            subtitle: 'Adham & Lina + The future of technology (pp. 104–105) · Grammar Tip (p. 45)',
            badge: 'الدرس ٢ من ٧',
            durationMin: 45,
            body: 'كيف يبدع الذكاء الاصطناعي صورًا وموسيقى عبر الخوارزميات؟ وكيف نعبّر عمّا «سَيُفعَل» في المستقبل بصيغة will be + p.p.؟',
          },
        },
        {
          id: 'en-t-u3-l2-s1-obj',
          type: 'checklist',
          data: {
            heading: 'أهداف الدرس الثاني',
            items: [
              { id: 'u3l2-o1', text: 'فهم حوار أدهم ولينا ومعاني innovation وcompose وcreative وalgorithm وvirtual.' },
              { id: 'u3l2-o2', text: 'استيعاب نص "The future of technology" ومجالات استخدام الذكاء الاصطناعي اليوم وغدًا.' },
              { id: 'u3l2-o3', text: 'إتقان صيغة المستقبل البسيط المبني للمجهول (will be + p.p.) في تمارين 6 و7 و8.' },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u3-l2-s2',
      title: 'Listening Scripts: Adham & Lina + Future of Technology (ص ٤٤، ١٠٤–١٠٥)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u3-l2-s2-audio-ex2',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'Ex 2 — Adham & Lina: Can AI Be Creative? (1:32)',
            src: 'english/u3/audio-u3-l2-ex2.mp3',
            vttSrc: 'english/u3/audio-u3-l2-ex2.vtt',
            poster: 'english/u3/cover-u3.jpg',
            durationSec: 92,
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              'Lina: Hey Adham, I read something interesting today. It said that AI can make art and music. Isn’t that something only humans can do?\n' +
              'Adham: Yeah, a lot of people think that. But with all the new innovation in technology, AI can actually create pictures, songs, and even stories!\n' +
              'Lina: Really? How does that work?\n' +
              'Adham: Well, there are AI programs. For example, you type something like “a cat flying in space,” and it makes a picture! It uses a special algorithm to turn words into images.\n' +
              'Lina: Wow! That sounds fun. Can it make music too?\n' +
              'Adham: Yes! Some AI can compose music or even write poems. Some writers use AI to get ideas or write the first draft of a story.\n' +
              'Lina: But can AI really be creative? Doesn’t it just copy things?\n' +
              'Adham: Good question. AI learns by studying thousands of human-made songs, books, and art. Then it finds patterns and makes something new. It’s like a virtual artist.\n' +
              'Lina: Can AI feel emotions like a human artist?\n' +
              'Adham: No. AI is just a tool, not a replacement. But it’s an exciting way to help humans be even more creative.',
          },
        },
        {
          id: 'en-t-u3-l2-s2-audio-ex4',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'Ex 4 — The Future of Technology (0:37)',
            src: 'english/u3/audio-u3-l2-ex4.mp3',
            vttSrc: 'english/u3/audio-u3-l2-ex4.vtt',
            poster: 'english/u3/cover-u3.jpg',
            durationSec: 37,
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              'Artificial Intelligence is transforming our world, offering incredible benefits across many fields. Today, AI powers healthcare, such as diagnosing diseases; education, such as personalized learning; and business, such as automating tasks. It enhances transportation with self-driving cars and improves customer service. It also reduces human errors.\n\n' +
              'In the future, AI could solve global challenges like climate change and energy efficiency. AI will continue making life smarter and more efficient.',
          },
        },
        {
          id: 'en-t-u3-l2-s2-scripts',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'النص المكتوب لتسجيلَي الاستماع — للمراجعة بعد الاستماع',
            openMode: 'multiple',
            items: [
              {
                id: 'u3l2-aud-1',
                title: 'Ex 2 — Conversation between Adham and Lina (pp. 104–105)',
                body: '**Lina:** Hey Adham, I read something interesting today. It said that AI can make art and music. Isn’t that something only humans can do?\n**Adham:** Yeah, a lot of people think that. But with all the new **innovation** in technology, AI can actually create pictures, songs, and even stories!\n**Lina:** Really? How does that work?\n**Adham:** Well, there are AI programs. For example, you type something like “a cat flying in space,” and it makes a picture! It uses a special **algorithm** to turn words into images.\n**Lina:** Wow! That sounds fun. Can it make music too?\n**Adham:** Yes! Some AI can **compose** music or even write **poems**. Some writers use AI to get ideas or write the first draft of a story.\n**Lina:** But can AI really be *creative*? Doesn’t it just copy things?\n**Adham:** Good question. AI learns by studying thousands of human-made songs, books, and art. Then it finds patterns and makes something new. It’s like a **virtual** artist.\n**Lina:** Can AI feel emotions like a human artist?\n**Adham:** No. AI is just a tool, not a replacement. But it’s an exciting way to help humans be even more creative.',
              },
              {
                id: 'u3l2-aud-2',
                title: 'Ex 4 — The future of technology (p. 105)',
                body: 'Artificial Intelligence is transforming our world, offering incredible benefits across many fields. Today, AI powers healthcare, such as diagnosing diseases; education, such as personalized learning; and business, such as automating tasks. It enhances transportation with self-driving cars and improves customer service. It also **reduces human errors**.\n\nIn the future, AI could solve global challenges like **climate change** and energy efficiency. AI will continue making life smarter and more efficient.',
              },
            ],
          },
        },
        {
          id: 'en-t-u3-l2-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 3 · Lesson 2 Key Vocabulary',
            cards: EN_U3_L2_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u3-l2-s2-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 2: Match each word from Adham and Lina’s conversation to its synonym.',
            pairs: [
              { id: 'u3l2-m1', left: 'innovation', right: 'invention and improvement' },
              { id: 'u3l2-m2', left: 'compose', right: 'create or produce' },
              { id: 'u3l2-m3', left: 'creative', right: 'producing or using unusual ideas' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ مرادفات الكلمات الثلاث بدقة وفق ص ٤٤.',
              incorrect: 'ارجع إلى بطاقات المفردات وحوار أدهم ولينا ثم أعد المطابقة.',
            },
          },
        },
        {
          id: 'en-t-u3-l2-s2-tf',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 3: Sort each statement about Adham and Lina’s talk into True (T) or False (F).',
            buckets: [
              { id: 'true', label: 'True (T)' },
              { id: 'false', label: 'False (F)' },
            ],
            items: [
              { id: 'u3l2-tf1', text: 'Lina read about how to make an advertisement.', bucketId: 'false' },
              { id: 'u3l2-tf2', text: 'AI can actually create pictures, songs, and even stories.', bucketId: 'true' },
              { id: 'u3l2-tf3', text: 'AI is just a tool, not a replacement.', bucketId: 'true' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! قرأتَ تفاصيل حوار أدهم ولينا بتركيز عالٍ.',
              incorrect: 'تحقّق من بداية الحوار: قرأت لينا عن إنشاء الفن والموسيقى وليس عن إعلان تجاري.',
            },
          },
        },
        {
          id: 'en-t-u3-l2-s2-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 3 · L2 · Ex 4 (1) · ص ٤٤',
            question: 'Ex 4 (1): What is one benefit of AI mentioned in the article?',
            options: [
              { id: 'a', text: 'It gets tired quickly.', isCorrect: false, feedback: 'غير صحيح؛ هذه صفة بشرية ولم يرد في النص أن الذكاء الاصطناعي يتعب سريعًا.' },
              { id: 'b', text: 'It reduces human errors.', isCorrect: true, feedback: 'ممتاز! وردت العبارة حرفيًا في نص الاستماع ص ١٠٥: "It also reduces human errors".' },
              { id: 'c', text: 'It replaces students at school.', isCorrect: false, feedback: 'غير صحيح؛ يدعم AI التعلّم الشخصي ولا يحلّ محل المتعلمين في المدارس.' },
              { id: 'd', text: 'It works only at night.', isCorrect: false, feedback: 'غير صحيح؛ لم يُذكر في النص أن الذكاء الاصطناعي يعمل ليلًا فقط.' },
            ],
            explanation: 'ينص المقال المسموع (ص ١٠٥) على أن من أبرز فوائد الذكاء الاصطناعي تقليل الأخطاء البشرية.',
          },
        },
        {
          id: 'en-t-u3-l2-s2-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 3 · L2 · Ex 4 (2) · ص ٤٤',
            question: 'Ex 4 (2): Where is AI used today?',
            options: [
              { id: 'a', text: 'In schools only.', isCorrect: false, feedback: 'غير صحيح؛ التعليم أحد المجالات فقط وليس المجال الوحيد المذكور.' },
              { id: 'b', text: 'In games only.', isCorrect: false, feedback: 'غير صحيح؛ لم يقصر النص استخدام AI على الألعاب الإلكترونية.' },
              { id: 'c', text: 'In factories only.', isCorrect: false, feedback: 'غير صحيح؛ تتجاوز تطبيقات الذكاء الاصطناعي حدود المصانع بكثير.' },
              { id: 'd', text: 'In many fields like medicine, transportation, and education.', isCorrect: true, feedback: 'صحيح تمامًا! عدّد النص الطب والتعليم والأعمال والنقل وخدمة العملاء.' },
            ],
            explanation: 'ذكر النص أن الذكاء الاصطناعي يخدم الطب والتعليم والأعمال والنقل وخدمة العملاء اليوم.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u3-l2-s3',
      title: 'Language in Use: The Future Simple Passive (ص ٤٥)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u3-l2-s3-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Grammar Tip — The Future Simple Passive (will be + p.p.)',
            body: 'We use the **Future Simple Passive** to describe actions that **will be done** in the future when the focus is on the **action or receiver**, not who does it.\n\n**Active -> Passive:**\n- *We **will finish** this project next Friday.* **(Active)**\n- *This project **will be finished** next Friday.* **(Passive)**\n\n**Structure:** `Object (new subject) + will be + past participle (p.p.) (+ by agent)`',
          },
        },
        {
          id: 'en-t-u3-l2-s3-table',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Future Simple Active vs. Passive Structure',
            headers: ['Form', 'Active Voice', 'Passive Voice'],
            rows: [
              ['Affirmative', 'Subject + will + base verb', 'Object + will be + p.p.'],
              ['Negative', 'Subject + will not + base verb', 'Object + will not be + p.p.'],
              ['Question', 'Will + subject + base verb?', 'Will + object + be + p.p.?'],
              ['Example', 'We will finish this project.', 'This project will be finished.'],
            ],
            highlightColumn: 2,
          },
        },
        {
          id: 'en-t-u3-l2-s3-pp-table',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Key Irregular Past Participles in Unit 3 & Review 1',
            headers: ['Base Verb', 'Past Participle (p.p.)', 'Passive Example'],
            rows: [
              ['send', 'sent', 'The letter will be sent next week.'],
              ['drive', 'driven', 'Cars will be driven by computers.'],
              ['build', 'built', 'The new library will be built next year.'],
              ['write', 'written', 'Many books have been written.'],
              ['teach', 'taught', 'You will be taught so much by Friday.'],
              ['make', 'made', 'Deliveries will be made by drones.'],
            ],
            highlightColumn: 1,
          },
        },
        {
          id: 'en-t-u3-l2-s3-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مثال محلول: كيف نحوّل جملة مستقبلية من المبني للمعلوم إلى المبني للمجهول؟',
            problem: 'Active sentence: "The engineer will solve the problem." Rewrite in the Future Simple Passive.',
            steps: [
              {
                id: 'u3l2-w1',
                label: 'الخطوة ١: انقل المفعول به ليصبح فاعل الجملة الجديدة',
                formula: 'The problem',
                justification: 'في المبني للمجهول نبدأ بالشيء الذي يقع عليه الفعل (the problem) وليس بالمنفّذ.',
              },
              {
                id: 'u3l2-w2',
                label: 'الخطوة ٢: أضف الصيغة الثابتة will be + التصريف الثالث للفعل',
                formula: 'The problem will be solved',
                justification: 'لا ننسَ الفعل المساعد be بين will والتصريف الثالث (solved).',
              },
              {
                id: 'u3l2-w3',
                label: 'الخطوة ٣: أضف الفاعل الأصلي بعد حرف الجر by عند الحاجة',
                formula: 'The problem will be solved by the engineer.',
                justification: 'نذكر المنفّذ بعد by إذا كان مهمًا لتوضيح المعنى.',
              },
            ],
            finalAnswer: 'The problem will be solved by the engineer.',
          },
        },
        {
          id: 'en-t-u3-l2-s3-order',
          type: 'orderFlowBuilder',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            prompt: 'Ex 7 (1): Arrange the blocks to form a correct Future Simple Passive sentence.',
            items: [
              { id: 'fp-1', label: 'The problem' },
              { id: 'fp-2', label: 'will' },
              { id: 'fp-3', label: 'be solved' },
              { id: 'fp-4', label: 'by' },
              { id: 'fp-5', label: 'the engineer.' },
            ],
            correctOrder: ['fp-1', 'fp-2', 'fp-3', 'fp-4', 'fp-5'],
            feedback: {
              correct: 'ممتاز يا متعلم! الترتيب الصحيح للمبني للمجهول: Object + will + be + p.p. + by agent.',
              incorrect: 'ابدأ بالمفعول "The problem"، ثم will، ثم be solved، ثم by the engineer.',
            },
          },
        },
        {
          id: 'en-t-u3-l2-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Sort each sentence into Active Future or Passive Future.',
            buckets: [
              { id: 'active', label: 'Active (will + base verb)' },
              { id: 'passive', label: 'Passive (will be + p.p.)' },
            ],
            items: [
              { id: 'fps-1', text: 'We will finish this project next Friday.', bucketId: 'active' },
              { id: 'fps-2', text: 'This project will be finished next Friday.', bucketId: 'passive' },
              { id: 'fps-3', text: 'Our essays will be returned next week.', bucketId: 'passive' },
              { id: 'fps-4', text: 'Father will fix his car tomorrow.', bucketId: 'active' },
            ],
            feedback: {
              correct: 'رائع يا متعلم! ميّزتَ بوضوح بين المعلوم والمجهول في زمن المستقبل.',
              incorrect: 'ابحث عن التركيب "will be + p.p." لتحديد الجمل المبنية للمجهول.',
            },
          },
        },
        {
          id: 'en-t-u3-l2-s3-bug',
          type: 'spotBug',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            title: 'Ex 8 — Spot the Future Simple Passive Mistake!',
            prompt: 'Select the sentence that contains a Future Simple Passive mistake:',
            items: [
              { id: 'fpb-1', text: 'The room will be cleaned by my sister.', wrongFeedback: 'هذه الجملة صحيحة تمامًا: will be + cleaned.' },
              { id: 'fpb-2', text: 'The test will corrected by the teacher.', wrongFeedback: '' },
              { id: 'fpb-3', text: 'Lunch will be served at 1 p.m.', wrongFeedback: 'هذه الجملة صحيحة تمامًا: will be + served.' },
              { id: 'fpb-4', text: 'All students will be invited to the event.', wrongFeedback: 'هذه الجملة صحيحة تمامًا: will be + invited.' },
            ],
            bugItemId: 'fpb-2',
            fixedLine: 'The test will be corrected by the teacher.',
            fixExplanation: 'ينقص الفعل المساعد "be" بين "will" والتصريف الثالث "corrected" في صيغة المبني للمجهول.',
          },
        },
        {
          id: 'en-t-u3-l2-s3-mcq-check',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 3 · L2 · Ex 8 (2) · ص ٤٥',
            question: 'Choose the right passive correction: "The letter will be ..... next week."',
            options: [
              { id: 'a', text: 'sent', isCorrect: true, feedback: 'ممتاز! التصريف الثالث الشاذ للفعل send هو sent.' },
              { id: 'b', text: 'sending', isCorrect: false, feedback: 'غير صحيح؛ لا نضع صيغة -ing في المبني للمجهول المستقبلي.' },
              { id: 'c', text: 'send', isCorrect: false, feedback: 'غير صحيح؛ send هي صيغة المصدر ولا تصلح بعد will be.' },
              { id: 'd', text: 'sended', isCorrect: false, feedback: 'غير صحيح؛ الفعل send فعل شاذ ولا يأخذ اللاحقة -ed.' },
            ],
            explanation: 'بعد "will be" يجب اختيار التصريف الثالث للفعل، والتصريف الثالث من send هو sent.',
          },
        },
        {
          id: 'en-t-u3-l2-s3-ex8-key',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'Ex 8 — All 3 Error Corrections from p. 45 (تحقق ذاتي)',
            openMode: 'single',
            items: [
              {
                id: 'u3-ex8-key',
                title: 'See all 3 corrected sentences from Exercise 8',
                body: '1. The test will **corrected** by the teacher. -> The test will **be corrected** by the teacher.\n2. The letter will be **send** next week. -> The letter will be **sent** next week.\n3. The report will be **preparing** by the manager. -> The report will be **prepared** by the manager.',
              },
            ],
          },
        },
        {
          id: 'en-t-u3-l2-s3-ex6-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l2-ex6-1',
            localExactMode: 'english',
            prompt: 'Ex 6 (1): The exam papers will ..... (check) by the teacher.',
            placeholder: 'Write the missing two words...',
            hint: 'After the modal "will" in passive voice, add the auxiliary base form plus the past participle of the bracketed verb.',
            modelAnswer: EN_U3_L2_RUBRIC_EX6_1.modelAnswer,
            localRequiredKeywords: EN_U3_L2_RUBRIC_EX6_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l2-s3-ex6-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l2-ex6-2',
            localExactMode: 'english',
            prompt: 'Ex 6 (2): Our essays will ..... (return) next week.',
            placeholder: 'Write the missing two words...',
            hint: 'Essays receive the action! Place the passive auxiliary before the -ed past participle.',
            modelAnswer: EN_U3_L2_RUBRIC_EX6_2.modelAnswer,
            localRequiredKeywords: EN_U3_L2_RUBRIC_EX6_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l2-s3-ex6-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l2-ex6-3',
            localExactMode: 'english',
            prompt: 'Ex 6 (3): We will ..... (used) driverless cars.',
            placeholder: 'Write the correct verb form...',
            hint: 'Watch out! "We" is the doer (active voice). After "will", keep only the bare base form.',
            modelAnswer: EN_U3_L2_RUBRIC_EX6_3.modelAnswer,
            localRequiredKeywords: EN_U3_L2_RUBRIC_EX6_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l2-s3-ex6-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l2-ex6-4',
            localExactMode: 'english',
            prompt: 'Ex 6 (4): The homework ..... (will correct).',
            placeholder: 'Write the full passive verb phrase...',
            hint: 'Homework does not mark itself. Rewrite using modal + passive auxiliary + -ed participle.',
            modelAnswer: EN_U3_L2_RUBRIC_EX6_4.modelAnswer,
            localRequiredKeywords: EN_U3_L2_RUBRIC_EX6_4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l2-s3-ex6-5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l2-ex6-5',
            localExactMode: 'english',
            prompt: 'Ex 6 (5): Father ..... (fix) his car tomorrow.',
            placeholder: 'Write the active future verb phrase...',
            hint: 'Look at the subject: Father actively repairs the car tomorrow (active future = modal + base verb).',
            modelAnswer: EN_U3_L2_RUBRIC_EX6_5.modelAnswer,
            localRequiredKeywords: EN_U3_L2_RUBRIC_EX6_5.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l2-s3-ex7-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l2-ex7-2',
            localExactMode: 'english',
            prompt: 'Ex 7 (2): Form a Future Simple Passive sentence: all students / invite / to / the event',
            placeholder: 'Type the complete passive sentence...',
            hint: 'Start with the receiver of the invitation, then apply modal + passive auxiliary + -ed participle before the preposition phrase.',
            modelAnswer: EN_U3_L2_RUBRIC_EX7_2.modelAnswer,
            localRequiredKeywords: EN_U3_L2_RUBRIC_EX7_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l2-s3-ex7-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l2-ex7-3',
            localExactMode: 'english',
            prompt: 'Ex 7 (3): Form a Future Simple Passive sentence: room / be cleaned / my sister',
            placeholder: 'Type the complete passive sentence...',
            hint: 'Add "The" before the object, insert the future modal before the passive verb phrase, and use "by" before the agent.',
            modelAnswer: EN_U3_L2_RUBRIC_EX7_3.modelAnswer,
            localRequiredKeywords: EN_U3_L2_RUBRIC_EX7_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l2-s3-ex7-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l2-ex7-4',
            localExactMode: 'english',
            prompt: 'Ex 7 (4): Form a Future Simple Passive sentence: lunch / serve / at 1 p.m',
            placeholder: 'Type the complete passive sentence...',
            hint: 'Start with the meal as subject, add modal + passive auxiliary + past participle, and finish with the time phrase.',
            modelAnswer: EN_U3_L2_RUBRIC_EX7_4.modelAnswer,
            localRequiredKeywords: EN_U3_L2_RUBRIC_EX7_4.requiredConcepts,
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 3: A Robot Teacher (pp. 46–47)
// ---------------------------------------------------------------------------

export const ENGLISH_U3_LESSON_3: LessonPack = {
  id: 'en-p3t1-u3-l3',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u3',
  order: 15,
  title: 'Lesson 3: A Robot Teacher',
  subtitle: 'قصة سارة ونادر مع المعلم الروبوت وقيمة التواصل الإنساني (ص ٤٦–٤٧)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u3/cover-u3.jpg',
  summary:
    'يقرأ المتعلم قصة "A Robot Teacher" مع سارة ونادر، ويستنتج لماذا لا تستطيع التكنولوجيا استبدال رعاية المعلم الحقيقي وتواصله الإنساني، ويتقن مفردات shiny وconfused وcustomize وinstantly وnotice وconnection.',
  objectives: [
    'يحدد الفكرة الرئيسة والتفاصيل الخاصة بدروس سارة ونادر مع المعلم الروبوت.',
    'يوازن بين مزايا المعلم الروبوت (التخصيص والتصحيح الفوري) ومزايا المعلم البشري.',
    'يطابق مفردات الدرس الثالث الخمس بمعانيها الرسمية.',
  ],
  prevLessonId: 'en-p3t1-u3-l2',
  nextLessonId: 'en-p3t1-u3-l4',
  mediaAssets: ['english/u3/cover-u3.jpg'],
  flashcards: EN_U3_L3_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u3-l3-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u3-l3-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 3: A Robot Teacher',
            subtitle: 'Sara & Nader’s Classroom Week — كتاب الوزارة ص ٤٦–٤٧',
            badge: 'الدرس ٣ من ٧',
            durationMin: 30,
            body: 'ماذا لو دخلتَ الفصل في صباح ممطر فوجدتَ روبوتًا لامعًا بدلًا من معلمك؟ نتعرّف في قصة سارة ونادر ما يبرع فيه الروبوت وما يظل حكرًا على المعلم الإنسان.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u3-l3-s2',
      title: 'Reading: A Robot Teacher (ص ٤٦–٤٧)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u3-l3-s2-story',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'A Robot Teacher',
            body: 'One rainy morning, Sara walked into her classroom and saw something **surprising**. Her teacher wasn’t there. Instead, a **shiny** robot stood at the front of the room.\n\n“Good morning, students,” it said. “I am a robot teacher. I will be your AI teacher this week.”\n\nThe students were **confused**. The robot teacher explained, “I will help each of you learn in a special way. At the end of the week, your lessons will be **customized** just for you.”\n\nThe robot teacher knew what each student needed. It gave Sara extra grammar practice. Nader was given fun math games. All homework was checked **instantly**, and no one had to wait long for **feedback**.\n\n“You will be taught so much by Friday,” the robot teacher said.\n\nBut after a few days, Sara missed her real teacher. The robot teacher was helpful, but it didn’t smile or **notice** when students felt tired or sad.\n\nBy the time their human teacher returned, everyone had improved. But they had also learned something important: technology can help, but it cannot replace the care and **connection** of a real teacher.\n\nIn the future, AI will be used in many classrooms—but it will not replace real teachers completely.',
          },
        },
        {
          id: 'en-t-u3-l3-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 3 · Lesson 3 Vocabulary Flashcards',
            cards: EN_U3_L3_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u3-l3-s2-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 3 · L3 · Ex 3a (1) · ص ٤٧',
            question: '1. Sara saw something ..... in the classroom.',
            options: [
              { id: 'a', text: 'ordinary', isCorrect: false, feedback: 'غير صحيح؛ ordinary تعني عاديًا ومألوفًا بينما وجود الروبوت كان مفاجئًا.' },
              { id: 'b', text: 'dangerous', isCorrect: false, feedback: 'غير صحيح؛ لم يشكّل الروبوت أي خطر على المتعلمين في الفصل.' },
              { id: 'c', text: 'surprising', isCorrect: true, feedback: 'ممتاز! وردت الجملة حرفيًا في السطر الأول: "saw something surprising".' },
              { id: 'd', text: 'normal', isCorrect: false, feedback: 'غير صحيح؛ normal تعكس المعنى المقصود لأن المشهد لم يكن معتادًا.' },
            ],
            explanation: 'تبدأ القصة ص ٤٦ بمفاجأة سارة عند رؤية روبوت لامع بدلًا من معلمتها المعتادة.',
          },
        },
        {
          id: 'en-t-u3-l3-s2-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 3 · L3 · Ex 3a (2) · ص ٤٧',
            question: '2. Sara and her classmates ..... their real teacher.',
            options: [
              { id: 'a', text: 'congratulated', isCorrect: false, feedback: 'غير صحيح؛ لم يرد أي خبر تهنئة في أحداث القصة.' },
              { id: 'b', text: 'lost', isCorrect: false, feedback: 'غير صحيح؛ المعلمة كانت غائبة لبضعة أيام ثم عادت بالفعل.' },
              { id: 'c', text: 'hated', isCorrect: false, feedback: 'غير صحيح؛ القصة تؤكد تقديرهم لمعلمتهم وحبهم لتواصلها الإنساني.' },
              { id: 'd', text: 'missed', isCorrect: true, feedback: 'صحيح تمامًا! افتقدت سارة معلمتها الحقيقية رغم فائدة الروبوت.' },
            ],
            explanation: 'نصّت القصة ص ٤٦: "But after a few days, Sara missed her real teacher."',
          },
        },
        {
          id: 'en-t-u3-l3-s2-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 3 · L3 · Ex 3a (3) · ص ٤٧',
            question: '3. We understand from the story that AI can’t ..... humans.',
            options: [
              { id: 'a', text: 'replace', isCorrect: true, feedback: 'رائع! الخاتمة تنص صراحة على أن AI لن يحلّ محل المعلمين الحقيقيين بالكامل.' },
              { id: 'b', text: 'help', isCorrect: false, feedback: 'غير صحيح؛ ساعد الروبوت سارة ونادر بتدريبات مخصّصة وتصحيح فوري.' },
              { id: 'c', text: 'benefit', isCorrect: false, feedback: 'غير صحيح؛ القصة نفسها تؤكد أن الذكاء الاصطناعي يفيد البشر في التعلّم.' },
              { id: 'd', text: 'wait', isCorrect: false, feedback: 'غير صحيح؛ كلمة wait لا تؤدي معنى الفكرة الرئيسة لخاتمة القصة.' },
            ],
            explanation: 'الرسالة المركزية للقصة ص ٤٦: "technology can help, but it cannot replace the care and connection of a real teacher."',
          },
        },
        {
          id: 'en-t-u3-l3-s2-q4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l3-read-4',
            localExactMode: 'english',
            prompt: 'Ex 3b (4): Why were the students confused at the start of the story?',
            placeholder: 'Write one short sentence explaining why...',
            hint: 'Check paragraph 1: who stood at the front of the classroom instead of the usual person?',
            modelAnswer: EN_U3_L3_RUBRIC_Q4.modelAnswer,
            localRequiredKeywords: EN_U3_L3_RUBRIC_Q4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l3-s2-q6',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l3-read-6',
            localExactMode: 'english',
            prompt: 'Ex 3b (6): According to the story, what can technology NOT replace?',
            placeholder: 'Mention the two personal qualities from the ending...',
            hint: 'Re-read the second-to-last paragraph: it names two warm personal qualities that a real educator brings.',
            modelAnswer: EN_U3_L3_RUBRIC_Q6.modelAnswer,
            localRequiredKeywords: EN_U3_L3_RUBRIC_Q6.requiredConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u3-l3-s3',
      title: 'Vocabulary Matching & Sorting (Ex 3, ص ٤٧)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u3-l3-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 3: Match the words in column A to their meanings in column B.',
            pairs: [
              { id: 'u3l3-m1', left: 'customize', right: 'to change something to make it the way you want' },
              { id: 'u3l3-m2', left: 'connection', right: 'a link between people, things or ideas' },
              { id: 'u3l3-m3', left: 'instantly', right: 'without any delay' },
              { id: 'u3l3-m4', left: 'confused', right: 'feeling unsure or puzzled' },
              { id: 'u3l3-m5', left: 'notice', right: 'to see or become aware of something' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! مطابقة دقيقة لجميع مفردات الدرس الثالث الخمس وفق ص ٤٧.',
              incorrect: 'ارجع إلى بطاقات الفلاش كارد للدرس الثالث ثم أعد المحاولة.',
            },
          },
        },
        {
          id: 'en-t-u3-l3-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Sort each classroom detail into Robot Teacher Strength vs. Human Teacher Strength.',
            buckets: [
              { id: 'robot', label: 'Robot Teacher' },
              { id: 'human', label: 'Real Human Teacher' },
            ],
            items: [
              { id: 'u3l3-s1', text: 'Checks all homework instantly', bucketId: 'robot' },
              { id: 'u3l3-s2', text: 'Smiles warmly when greeting the class', bucketId: 'human' },
              { id: 'u3l3-s3', text: 'Notices when a learner feels tired or sad', bucketId: 'human' },
              { id: 'u3l3-s4', text: 'Customizes grammar practice and math games quickly', bucketId: 'robot' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! لخّصتَ بدقة التكامل بين سرعة التكنولوجيا ودفء المعلم الإنسان.',
              incorrect: 'فكّر: ما الذي يحتاج إلى تعاطف وابتسامة إنسانية حقيقية، وما الذي يتميز بالسرعة البرمجية؟',
            },
          },
        },
      ],
    },
  ],
};
