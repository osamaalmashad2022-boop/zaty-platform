import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  EN_U4_L4_FLASHCARDS,
  EN_U4_L6_FLASHCARDS,
} from './u4-flashcards';

// ---------------------------------------------------------------------------
// Unit 4 Lessons 4–6 Rubrics (Uncontracted canonical forms only)
// ---------------------------------------------------------------------------

export const EN_U4_L4_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u4-l4-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l4',
  sectionId: 'en-p3t1-u4-l4-s2',
  prompt: 'Ex 5 (1): What positive changes happened in the garden after three months?',
  modelAnswer:
    'The garden looked amazing, students ate lunch outside near fresh tomatoes and flowers, and the cafeteria began using its vegetables.',
  requiredConcepts: [
    'looked amazing|eat lunch|ate lunch|had lunch|lunch outside|fresh tomatoes|fresh flowers|fresh vegetables|using its vegetables|used its vegetables|used fresh vegetables|grew vegetables|growing vegetables|spend time',
  ],
  forbiddenConcepts: ['stayed empty|remained empty|cafeteria did not use|cafeteria could not use|did not use its vegetables|not use its vegetables|did not use vegetables|not use vegetables|no vegetables'],
  commonMisconceptions: [
    'Saying the garden stayed empty or closed after three months.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L4_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u4-l4-read-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l4',
  sectionId: 'en-p3t1-u4-l4-s2',
  prompt: 'Ex 5 (2): What did Zeina learn about being a leader?',
  modelAnswer:
    'She learned that being a leader does not mean having all answers, but being responsible for both successes and mistakes without blaming anyone.',
  requiredConcepts: [
    'responsible|responsibility',
    'successes|mistakes|answers|blame|solutions',
  ],
  commonMisconceptions: [
    'Claiming a leader must know every answer alone and blame teammates for errors.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L4_RUBRIC_Q3: QuestionRubric = {
  questionId: 'en-q-u4-l4-read-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l4',
  sectionId: 'en-p3t1-u4-l4-s2',
  prompt: 'Ex 5 (3): How did the students help the environment?',
  modelAnswer:
    'They used eco-friendly methods with no harmful chemicals and only natural fertilizers to help the soil and reduce trash.',
  requiredConcepts: [
    'eco-friendly|eco friendly|no harmful chemicals|without harmful chemicals|not use harmful chemicals|natural fertilizers|natural fertilizer|help the soil|protect the soil|reduce trash|less trash',
  ],
  forbiddenConcepts: [
    'used harmful chemicals|using harmful chemicals|with harmful chemicals|chemical fertilizers|sprayed chemicals',
  ],
  commonMisconceptions: [
    'Saying the team sprayed chemical fertilizers to make plants grow faster.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L5_RUBRIC_DLG1: QuestionRubric = {
  questionId: 'en-q-u4-l5-dlg-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l5',
  sectionId: 'en-p3t1-u4-l5-s2',
  prompt: 'Ex 2 (1): How does the son feel about using screens for studying?',
  modelAnswer: 'He thinks screens help him stay focused when he studies.',
  requiredConcepts: ['focused|focus', 'study|studies|studying|learn'],
  commonMisconceptions: [
    'Saying the son hates using screens for studying.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L5_RUBRIC_DLG2: QuestionRubric = {
  questionId: 'en-q-u4-l5-dlg-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l5',
  sectionId: 'en-p3t1-u4-l5-s2',
  prompt: 'Ex 2 (2): What problems can screens cause, according to the mother?',
  modelAnswer:
    'Screens can be a big distraction and make you feel tired or distracted if you are not careful.',
  requiredConcepts: ['distraction|distracted|distract|tired'],
  commonMisconceptions: [
    'Claiming the mother said screens never cause any problems.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L5_RUBRIC_PREP1: QuestionRubric = {
  questionId: 'en-q-u4-l5-prep-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l5',
  sectionId: 'en-p3t1-u4-l5-s3',
  prompt: 'Ex 4 (1): Turn the lights ..... when you do not need them.',
  modelAnswer: 'off',
  requiredConcepts: ['off'],
  acceptedFormulas: ['off', 'Turn the lights off when you do not need them.'],
  commonMisconceptions: ['Writing "on" which means switching the lights on instead of saving energy.'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L5_RUBRIC_PREP2: QuestionRubric = {
  questionId: 'en-q-u4-l5-prep-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l5',
  sectionId: 'en-p3t1-u4-l5-s3',
  prompt: 'Ex 4 (2): I bought a good jacket. I picked it ..... from a famous website.',
  modelAnswer: 'up',
  requiredConcepts: ['up'],
  acceptedFormulas: ['up', 'I picked it up from a famous website.'],
  commonMisconceptions: ['Writing "away" or "off" instead of the phrasal verb "pick up".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L5_RUBRIC_PREP3: QuestionRubric = {
  questionId: 'en-q-u4-l5-prep-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l5',
  sectionId: 'en-p3t1-u4-l5-s3',
  prompt: 'Ex 4 (3): Joury keeps her phone ..... when she is studying.',
  modelAnswer: 'away',
  requiredConcepts: ['away'],
  acceptedFormulas: ['away', 'Joury keeps her phone away when she is studying.'],
  commonMisconceptions: ['Writing "on" instead of "away" (out of reach while studying).'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L5_RUBRIC_CONN1: QuestionRubric = {
  questionId: 'en-q-u4-l5-conn-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l5',
  sectionId: 'en-p3t1-u4-l5-s3',
  prompt: 'Ex 5 (1): My mobile distracts me, ..... I can not control my time on it.',
  modelAnswer: 'and',
  requiredConcepts: ['and|so'],
  acceptedFormulas: [
    'and',
    'so',
    'My mobile distracts me, and I can not control my time on it.',
  ],
  commonMisconceptions: [
    'Using "but" even though both clauses describe negative related issues rather than a contrast.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L5_RUBRIC_CONN2: QuestionRubric = {
  questionId: 'en-q-u4-l5-conn-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l5',
  sectionId: 'en-p3t1-u4-l5-s3',
  prompt: 'Ex 5 (2): My eyes started to hurt, ..... I have to spend less time on screens.',
  modelAnswer: 'so',
  requiredConcepts: ['so'],
  acceptedFormulas: [
    'so',
    'My eyes started to hurt, so I have to spend less time on screens.',
  ],
  commonMisconceptions: ['Writing "because" before a result instead of "so".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L5_RUBRIC_CONN3: QuestionRubric = {
  questionId: 'en-q-u4-l5-conn-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l5',
  sectionId: 'en-p3t1-u4-l5-s3',
  prompt: 'Ex 5 (3): You are always tired ..... you do not get enough sleep.',
  modelAnswer: 'because',
  requiredConcepts: ['because'],
  acceptedFormulas: [
    'because',
    'You are always tired because you do not get enough sleep.',
  ],
  commonMisconceptions: ['Writing "so" before a reason instead of "because".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L6_RUBRIC_GEM1: QuestionRubric = {
  questionId: 'en-q-u4-l6-gem-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l6',
  sectionId: 'en-p3t1-u4-l6-s2',
  prompt: 'Model Blog Post (1): I recently learned about the Grand ..... Museum.',
  modelAnswer: 'Egyptian',
  requiredConcepts: ['egyptian'],
  acceptedFormulas: ['Egyptian', 'Grand Egyptian Museum'],
  commonMisconceptions: ['Forgetting to capitalize the proper adjective "Egyptian".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L6_RUBRIC_GEM2: QuestionRubric = {
  questionId: 'en-q-u4-l6-gem-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l6',
  sectionId: 'en-p3t1-u4-l6-s2',
  prompt: 'Model Blog Post (2): I spend a lot of time ....., but I rarely use it to learn about Egypt’s culture.',
  modelAnswer: 'online',
  requiredConcepts: ['online'],
  acceptedFormulas: ['online', 'I spend a lot of time online.'],
  commonMisconceptions: ['Writing "connected" instead of "online".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L6_RUBRIC_GEM3: QuestionRubric = {
  questionId: 'en-q-u4-l6-gem-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l6',
  sectionId: 'en-p3t1-u4-l6-s2',
  prompt: 'Model Blog Post (3): My new ..... is to reduce my screen time.',
  modelAnswer: 'goal',
  requiredConcepts: ['goal'],
  acceptedFormulas: ['goal', 'My new goal is to reduce my screen time.'],
  commonMisconceptions: ['Writing "citizen" instead of "goal".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L6_RUBRIC_GEM4: QuestionRubric = {
  questionId: 'en-q-u4-l6-gem-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l6',
  sectionId: 'en-p3t1-u4-l6-s2',
  prompt: 'Model Blog Post (4): Learning about our past can help me feel more ..... to my country.',
  modelAnswer: 'connected',
  requiredConcepts: ['connected'],
  acceptedFormulas: ['connected', 'feel more connected to my country'],
  commonMisconceptions: ['Writing "online" instead of "connected".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L6_RUBRIC_GEM5: QuestionRubric = {
  questionId: 'en-q-u4-l6-gem-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l6',
  sectionId: 'en-p3t1-u4-l6-s2',
  prompt: 'Model Blog Post (5): This habit can prepare me to be a better ..... of Egypt.',
  modelAnswer: 'citizen',
  requiredConcepts: ['citizen'],
  acceptedFormulas: ['citizen', 'a better citizen of Egypt'],
  commonMisconceptions: ['Writing "goal" instead of "citizen".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L6_RUBRIC_BLOG: QuestionRubric = {
  questionId: 'en-q-u4-l6-blog',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l6',
  sectionId: 'en-p3t1-u4-l6-s2',
  prompt:
    'Writing Task (Blog Post, ~110 words): Write a blog post titled "How can you improve your screen time habits?"',
  modelAnswer:
    'Small Changes, Better Screen Time! Last weekend, I checked my phone report and felt shocked because I spent six hours online every day. I realize I must change my habits and stay in control of my time. My new goal is to reduce entertainment screen time to one hour after school and turn off social media notifications while studying. Before bedtime, I should read a book or explore the Grand Egyptian Museum online to learn about our history instead of endless scrolling. This smart plan helps me feel more connected to Egypt, sleep better, and avoid tired eyes or stress. Start with one small change today — plan, read, and balance your screen time!',
  requiredConcepts: [
    'screen time|screens|phone',
    'plan|goal|limit|reduce|control|balance|schedule',
    'should|must|can|will',
    'notifications|breaks|bedtime|meals|sleep|study|studying|focus|focused',
    'read|reading|outside|sports|walk|friends|journal|museum|history|egyptian|useful',
  ],
  commonMisconceptions: [
    'Writing fewer than 85 words, omitting a title or call to action, or forgetting modal verbs and concrete screen-time steps.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'essay',
};

export const EN_U4_L6_RUBRIC_AC_A2_1: QuestionRubric = {
  questionId: 'en-q-u4-l6-ac-a2-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l6',
  sectionId: 'en-p3t1-u4-l6-s3',
  prompt: 'Assessment Corner A2 (1): Too much ..... time can affect sleep and mood.',
  modelAnswer: 'screen',
  requiredConcepts: ['screen'],
  acceptedFormulas: ['screen', 'Too much screen time can affect sleep and mood.'],
  commonMisconceptions: ['Choosing "future" or "healthy" instead of "screen".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L6_RUBRIC_AC_A2_2: QuestionRubric = {
  questionId: 'en-q-u4-l6-ac-a2-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l6',
  sectionId: 'en-p3t1-u4-l6-s3',
  prompt: 'Assessment Corner A2 (2): Staying ..... during class helps us learn more.',
  modelAnswer: 'focused',
  requiredConcepts: ['focused'],
  acceptedFormulas: ['focused', 'Staying focused during class helps us learn more.'],
  commonMisconceptions: ['Choosing "screen" instead of "focused".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L6_RUBRIC_AC_A2_3: QuestionRubric = {
  questionId: 'en-q-u4-l6-ac-a2-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l6',
  sectionId: 'en-p3t1-u4-l6-s3',
  prompt: 'Assessment Corner A2 (3): Good habits make our minds and bodies ..... .',
  modelAnswer: 'healthy',
  requiredConcepts: ['healthy'],
  acceptedFormulas: ['healthy', 'Good habits make our minds and bodies healthy.'],
  commonMisconceptions: ['Choosing "future" instead of the adjective "healthy".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L6_RUBRIC_AC_A2_4: QuestionRubric = {
  questionId: 'en-q-u4-l6-ac-a2-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l6',
  sectionId: 'en-p3t1-u4-l6-s3',
  prompt: 'Assessment Corner A2 (4): Young people are the ..... of Egypt.',
  modelAnswer: 'future',
  requiredConcepts: ['future'],
  acceptedFormulas: ['future', 'Young people are the future of Egypt.'],
  commonMisconceptions: ['Choosing "screen" or "healthy" instead of "future".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L6_RUBRIC_PARA_HABITS: QuestionRubric = {
  questionId: 'en-q-u4-l6-para-habits',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l6',
  sectionId: 'en-p3t1-u4-l6-s3',
  prompt: 'Assessment Corner C (4): Write a paragraph of about (110) words about "Screen Time Habits".',
  modelAnswer:
    'Healthy screen time habits help teenagers protect both their bodies and minds every day. Today, many young people use phones, tablets, and laptops for homework and entertainment. However, experts advise that we should not spend more than two hours daily on fun activities like gaming or scrolling through social media. Too much screen time causes tired eyes, headaches, trouble sleeping, and extra stress. To stay focused and in control, we must avoid screens during meals and before bedtime, and turn off distracting notifications when we study. On the other hand, useful screen time supports learning when balanced with reading, sports, and face-to-face time with family and friends.',
  requiredConcepts: [
    'screen time|screens|phones|phone',
    'two hours|limit|balance|balanced|control|reduce',
    'should|must|can|should not|must not',
    'sleep|sleeping|meals|bedtime|headaches|eyes|stress|stressed|notifications|focused',
    'reading|sports|physical|exercise|friends|family|face-to-face|outside|healthy',
  ],
  commonMisconceptions: [
    'Writing fewer than 85 words or ignoring both negative side effects and balanced healthy habits.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'essay',
};

export const EN_U4_L4_6_RUBRICS: Record<string, QuestionRubric> = {
  [EN_U4_L4_RUBRIC_Q1.questionId]: EN_U4_L4_RUBRIC_Q1,
  [EN_U4_L4_RUBRIC_Q2.questionId]: EN_U4_L4_RUBRIC_Q2,
  [EN_U4_L4_RUBRIC_Q3.questionId]: EN_U4_L4_RUBRIC_Q3,
  [EN_U4_L5_RUBRIC_DLG1.questionId]: EN_U4_L5_RUBRIC_DLG1,
  [EN_U4_L5_RUBRIC_DLG2.questionId]: EN_U4_L5_RUBRIC_DLG2,
  [EN_U4_L5_RUBRIC_PREP1.questionId]: EN_U4_L5_RUBRIC_PREP1,
  [EN_U4_L5_RUBRIC_PREP2.questionId]: EN_U4_L5_RUBRIC_PREP2,
  [EN_U4_L5_RUBRIC_PREP3.questionId]: EN_U4_L5_RUBRIC_PREP3,
  [EN_U4_L5_RUBRIC_CONN1.questionId]: EN_U4_L5_RUBRIC_CONN1,
  [EN_U4_L5_RUBRIC_CONN2.questionId]: EN_U4_L5_RUBRIC_CONN2,
  [EN_U4_L5_RUBRIC_CONN3.questionId]: EN_U4_L5_RUBRIC_CONN3,
  [EN_U4_L6_RUBRIC_GEM1.questionId]: EN_U4_L6_RUBRIC_GEM1,
  [EN_U4_L6_RUBRIC_GEM2.questionId]: EN_U4_L6_RUBRIC_GEM2,
  [EN_U4_L6_RUBRIC_GEM3.questionId]: EN_U4_L6_RUBRIC_GEM3,
  [EN_U4_L6_RUBRIC_GEM4.questionId]: EN_U4_L6_RUBRIC_GEM4,
  [EN_U4_L6_RUBRIC_GEM5.questionId]: EN_U4_L6_RUBRIC_GEM5,
  [EN_U4_L6_RUBRIC_BLOG.questionId]: EN_U4_L6_RUBRIC_BLOG,
  [EN_U4_L6_RUBRIC_AC_A2_1.questionId]: EN_U4_L6_RUBRIC_AC_A2_1,
  [EN_U4_L6_RUBRIC_AC_A2_2.questionId]: EN_U4_L6_RUBRIC_AC_A2_2,
  [EN_U4_L6_RUBRIC_AC_A2_3.questionId]: EN_U4_L6_RUBRIC_AC_A2_3,
  [EN_U4_L6_RUBRIC_AC_A2_4.questionId]: EN_U4_L6_RUBRIC_AC_A2_4,
  [EN_U4_L6_RUBRIC_PARA_HABITS.questionId]: EN_U4_L6_RUBRIC_PARA_HABITS,
};

// ---------------------------------------------------------------------------
// Lesson 4: Story Time — Chapter Four: Growing Success (pp. 65–66)
// ---------------------------------------------------------------------------

export const ENGLISH_U4_LESSON_4: LessonPack = {
  id: 'en-p3t1-u4-l4',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u4',
  order: 23,
  title: 'Lesson 4: Story Time — Growing Success (Ch. 4)',
  subtitle: 'قصة حديقة المدرسة (الفصل الرابع: القيادة المسؤولة والزراعة الصديقة للبيئة) (ص ٦٥–٦٦)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u4/cover-u4.jpg',
  summary:
    'يتابع المتعلم الفصل الرابع من قصة "The School Garden Project" بعد مرور ثلاثة أشهر من العمل الجاد، ويكتشف معنى القيادة دون إلقاء اللوم والمسؤولية العالمية باستخدام الأسمدة الطبيعية.',
  objectives: [
    'يحدد التغيّرات الإيجابية في الحديقة بعد ثلاثة أشهر من العمل.',
    'يشرح معنى القيادة الحقيقية كما تعلّمتها زينة، وأهمية الأسمدة الطبيعية الصديقة للبيئة.',
    'يطابق تعريفات مفردات leader وeco-friendly وglobal responsibility وblame وnatural fertilizers.',
  ],
  prevLessonId: 'en-p3t1-u4-l3',
  nextLessonId: 'en-p3t1-u4-l5',
  mediaAssets: ['english/u4/cover-u4.jpg'],
  flashcards: EN_U4_L4_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u4-l4-s1',
      title: 'مدخل الفصل الرابع وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u4-l4-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 4: Story Time — The School Garden Project',
            subtitle: 'Chapter Four: Growing Success — ص ٦٥–٦٦',
            badge: 'الدرس ٤ من ٦',
            durationMin: 30,
            body: 'بعد ثلاثة أشهر من الإصرار والتعاون، أزهرت الحديقة أخيرًا! كيف تصرّفت زينة كقائدة حقيقية، وكيف حمى الفريق التربة بأساليب صديقة للبيئة؟',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u4-l4-s2',
      title: 'Reading: Chapter Four — Growing Success (ص ٦٥)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u4-l4-s2-story',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'The School Garden Project — Chapter Four: Growing Success',
            body: 'After **three months** of hard work, the garden finally looked amazing. Students started eating lunch outside, surrounded by fresh tomatoes, lettuce, and colorful flowers. The cafeteria began using some of the garden vegetables, which made everyone feel **proud**.\n\nZeina learned something new about being a **leader**. It didn’t mean she always had the answers. It meant being responsible for both the successes and the mistakes. When some plants didn’t grow well, Zeina didn’t **blame** anyone. Instead, she worked with the team to find solutions.\n\nThe students also learned about **global responsibility**. They used **eco-friendly methods**: no harmful chemicals, only **natural fertilizers**. This also helped the soil and reduced trash.\n\nStudents from other classes started visiting the garden. Some asked how they could help. Others just wanted to enjoy the beautiful garden.\n\nThe garden had changed the school—and it had changed the students. They were no longer just classmates. They were a team with a **shared purpose**.',
          },
        },
        {
          id: 'en-t-u4-l4-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Chapter Four Official Glossary Flashcards',
            cards: EN_U4_L4_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u4-l4-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l4-read-1',
            localExactMode: 'english',
            prompt: 'Ex 5 (1): What positive changes happened in the garden after three months?',
            placeholder: 'Write one clear sentence from paragraph 1...',
            hint: 'Check paragraph 1 of Chapter Four for how classmates and the dining hall began using the space.',
            modelAnswer: EN_U4_L4_RUBRIC_Q1.modelAnswer,
            localRequiredKeywords: EN_U4_L4_RUBRIC_Q1.requiredConcepts,
            localForbiddenKeywords: EN_U4_L4_RUBRIC_Q1.forbiddenConcepts,
          },
        },
        {
          id: 'en-t-u4-l4-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l4-read-2',
            localExactMode: 'english',
            prompt: 'Ex 5 (2): What did Zeina learn about being a leader?',
            placeholder: 'Describe what leadership truly meant to Zeina...',
            hint: 'Read paragraph 2 carefully: explain what real guidance requires when things go wrong.',
            modelAnswer: EN_U4_L4_RUBRIC_Q2.modelAnswer,
            localRequiredKeywords: EN_U4_L4_RUBRIC_Q2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l4-s2-q3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l4-read-3',
            localExactMode: 'english',
            prompt: 'Ex 5 (3): How did the students help the environment?',
            placeholder: 'Explain the gardening approach they used...',
            hint: 'Read paragraph 3 for how the team cared for the earth and kept pollutants away.',
            modelAnswer: EN_U4_L4_RUBRIC_Q3.modelAnswer,
            localRequiredKeywords: EN_U4_L4_RUBRIC_Q3.requiredConcepts,
            localForbiddenKeywords: EN_U4_L4_RUBRIC_Q3.forbiddenConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u4-l4-s3',
      title: 'Vocabulary & Comprehension Practice (Ex 3, 4 & 6, ص ٦٦)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u4-l4-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 3: Match the words from column A with their suitable meanings from column B.',
            pairs: [
              { id: 'u4l4-m1', left: 'leader', right: 'a person who guides or is in charge of a group' },
              { id: 'u4l4-m2', left: 'eco-friendly', right: 'not harmful to nature' },
              { id: 'u4l4-m3', left: 'global responsibility', right: 'caring for the Earth and future generations' },
              { id: 'u4l4-m4', left: 'blame', right: 'to say that someone is responsible for a mistake' },
              { id: 'u4l4-m5', left: 'natural fertilizers', right: 'materials used to help plants grow' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ مفردات الفصل الرابع الخمس بدقة تامة وفق ص ٦٦.',
              incorrect: 'راجع بطاقات مفردات الفصل الرابع ثم أعد المطابقة.',
            },
          },
        },
        // Inline MCQ key sequence continues: d, a, c, b, a, c, d
        {
          id: 'en-t-u4-l4-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L4 · Ex 4 (1) · ص ٦٦',
            question: 'The students used ..... methods, only natural fertilizers.',
            options: [
              { id: 'a', text: 'chemical', isCorrect: false, feedback: 'غير صحيح؛ امتنع الفريق عن المواد الكيميائية الضارة بالتربة تمامًا.' },
              { id: 'b', text: 'harmful', isCorrect: false, feedback: 'غير صحيح؛ هدفهم كان حماية الأرض لا استخدام أساليب ضارة بالبيئة.' },
              { id: 'c', text: 'hard', isCorrect: false, feedback: 'غير صحيح؛ hard لا تصف الأساليب الزراعية الصديقة للطبيعة هنا.' },
              { id: 'd', text: 'eco-friendly', isCorrect: true, feedback: 'ممتاز! استخدموا أساليب صديقة للبيئة دون مواد كيميائية ضارة.' },
            ],
            explanation: 'ينص الفصل الرابع (ص ٦٥) على أن الفريق استخدم أساليب صديقة للبيئة (eco-friendly methods) فقط.',
          },
        },
        {
          id: 'en-t-u4-l4-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L4 · Ex 4 (2) · ص ٦٦',
            question: 'The students were no longer just classmates, they were ..... .',
            options: [
              { id: 'a', text: 'a team', isCorrect: true, feedback: 'أحسنت! نصّت الخاتمة: "They were a team with a shared purpose."' },
              { id: 'b', text: 'teachers', isCorrect: false, feedback: 'غير صحيح؛ لم يصبحوا معلمين بل فريقًا واحدًا ذا هدف مشترك.' },
              { id: 'c', text: 'a game', isCorrect: false, feedback: 'غير صحيح؛ الحديقة مشروع حقيقي هادف وليست مجرد لعبة.' },
              { id: 'd', text: 'tourists', isCorrect: false, feedback: 'غير صحيح؛ جاء الزوار من الفصول الأخرى، لكن الفريق ظلّ أصحاب المشروع.' },
            ],
            explanation: 'في السطر الأخير (ص ٦٥) تحوّلوا من مجرد زملاء فصل إلى فريق (a team) يجمعه هدف مشترك.',
          },
        },
        {
          id: 'en-t-u4-l4-s3-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L4 · Ex 4 (3) · ص ٦٦',
            question: 'Zeina learned something new about being a ..... .',
            options: [
              { id: 'a', text: 'gardener', isCorrect: false, feedback: 'غير صحيح؛ التركيز في الفقرة الثانية كان على مفهوم القيادة لا البستنة وحدها.' },
              { id: 'b', text: 'visitor', isCorrect: false, feedback: 'غير صحيح؛ زينة صاحبة المبادرة وليست زائرة من فصل آخر.' },
              { id: 'c', text: 'leader', isCorrect: true, feedback: 'صحيح تمامًا! تعلّمت زينة أن تكون قائدة مسؤولة دون لوم الآخرين.' },
              { id: 'd', text: 'painter', isCorrect: false, feedback: 'غير صحيح؛ الرسم يرتبط بنهى في الفصل الثاني وليس موضوع هذه الجملة.' },
            ],
            explanation: 'بدأت الفقرة الثانية من الفصل الرابع بجملة: "Zeina learned something new about being a leader."',
          },
        },
        {
          id: 'en-t-u4-l4-s3-mcq4',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L4 · Ex 4 (4) · ص ٦٦',
            question: 'Leadership means being ..... for both successes and mistakes.',
            options: [
              { id: 'a', text: 'a runner', isCorrect: false, feedback: 'غير صحيح؛ لا علاقة للعدّاء أو الرياضة بمعنى المسؤولية القيادية.' },
              { id: 'b', text: 'responsible', isCorrect: true, feedback: 'ممتاز! هذا هو المعنى الدقيق للقيادة كما ورد في الفصل الرابع ص ٦٥.' },
              { id: 'c', text: 'an athlete', isCorrect: false, feedback: 'غير صحيح؛ الكلمة لا تناسب سياق تحمّل تبعات النجاح والخطأ.' },
              { id: 'd', text: 'a sports person', isCorrect: false, feedback: 'غير صحيح؛ المقصود صفة معنوية هي تحمّل المسؤولية (responsible).' },
            ],
            explanation: 'عرّف النص القيادة بأنها تحمّل المسؤولية (being responsible) عن النجاحات والأخطاء معًا.',
          },
        },
        {
          id: 'en-t-u4-l4-s3-mcq5',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L4 · Ex 6 (1) · ص ٦٦',
            question: 'The Egyptians are ..... of their glorious past.',
            options: [
              { id: 'a', text: 'proud', isCorrect: true, feedback: 'أحسنت! الصفة التي تتبعها حرف الجر of بمعنى فخور بـ هي proud.' },
              { id: 'b', text: 'natural', isCorrect: false, feedback: 'غير صحيح؛ natural تعني طبيعيًا ولا تأتي مع of لوصف الاعتزاز بالتاريخ.' },
              { id: 'c', text: 'eco-friendly', isCorrect: false, feedback: 'غير صحيح؛ eco-friendly تعني صديقًا للبيئة ولا تناسب معنى الفخر.' },
              { id: 'd', text: 'fertile', isCorrect: false, feedback: 'غير صحيح؛ fertile تصف التربة الخصبة ولا تصف مشاعر الناس.' },
            ],
            explanation: 'هذا هو السؤال الأول من Ex 6 (ص ٦٦): "proud of" تعني فخورًا بـ.',
          },
        },
        {
          id: 'en-t-u4-l4-s3-mcq6',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L4 · Ex 6 (2) · ص ٦٦',
            question: 'Using solar energy is ..... .',
            options: [
              { id: 'a', text: 'friendly', isCorrect: false, feedback: 'غير صحيح؛ friendly وحدها تصف لطف الأشخاص لا حماية البيئة.' },
              { id: 'b', text: 'unfriendly', isCorrect: false, feedback: 'غير صحيح؛ الطاقة الشمسية نظيفة ومفيدة وليست معادية للبيئة.' },
              { id: 'c', text: 'eco-friendly', isCorrect: true, feedback: 'صحيح تمامًا! الطاقة الشمسية لا تضر بالطبيعة فهي eco-friendly.' },
              { id: 'd', text: 'harmful', isCorrect: false, feedback: 'غير صحيح؛ الطاقة الشمسية مصدر متجدد نظيف يقلل التلوث.' },
            ],
            explanation: 'تعريف eco-friendly في القاموس: غير ضار بالطبيعة، وهو ما ينطبق على الطاقة الشمسية.',
          },
        },
        {
          id: 'en-t-u4-l4-s3-mcq7',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L4 · Ex 6 (3) · ص ٦٦',
            question: 'Sama faces problems and ..... solutions.',
            options: [
              { id: 'a', text: 'solves', isCorrect: false, feedback: 'غير صحيح؛ الفعل solves يأتي مع problems وليس مع كلمة solutions.' },
              { id: 'b', text: 'resolves', isCorrect: false, feedback: 'غير صحيح؛ resolves يُستخدم للمشكلات والنزاعات لا للحلول.' },
              { id: 'c', text: 'takes', isCorrect: false, feedback: 'غير صحيح؛ المتلازمة اللفظية المعتمدة مع solutions في النص هي finds.' },
              { id: 'd', text: 'finds', isCorrect: true, feedback: 'ممتاز! المتلازمة الصحيحة هي find solutions (كما فعلت زينة مع فريقها).' },
            ],
            explanation: 'ورد التعبير في ص ٦٥: "worked with the team to find solutions."',
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 5: Let's Talk — Mother & Son / Nader & Gamal (pp. 67–68)
// ---------------------------------------------------------------------------

export const ENGLISH_U4_LESSON_5: LessonPack = {
  id: 'en-p3t1-u4-l5',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u4',
  order: 24,
  title: "Lesson 5: Let's Talk — Screen Time Balance",
  subtitle: 'حوار الأم والابن · لعب الأدوار (Nader & Gamal عبر Learner A / B) · حروف الجر والروابط (ص ٦٧–٦٨)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'english/u4/cover-u4.jpg',
  summary:
    'يدرس المتعلم حوار الأم والابن حول تحقيق التوازن في وقت الشاشات، ويمارس لعب الأدوار الوديّ (Learner A / Learner B) باستخدام الأفعال الناقصة وحروف الجر المركّبة والروابط.',
  objectives: [
    'يفهم نصائح الأم للابن حول استخدام الشاشات أثناء الوجبات وقبل النوم وإغلاق الإشعارات.',
    'يستخدم الأفعال الناقصة (should, could, must) لتقديم نصائح ودودة ومهذبة.',
    'يوظف حروف الجر (off, up, away) والروابط (and, so, because) بدقة في الجمل.',
  ],
  prevLessonId: 'en-p3t1-u4-l4',
  nextLessonId: 'en-p3t1-u4-l6',
  mediaAssets: ['english/u4/cover-u4.jpg'],
  flashcards: [],
  sections: [
    {
      id: 'en-p3t1-u4-l5-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u4-l5-s1-hero',
          type: 'heroBanner',
          data: {
            title: "Lesson 5: Let's Talk — Talking About Screen Time",
            subtitle: 'Mother & Son · Nader & Gamal Role-Play · Prepositions & Connectors (pp. 67–68)',
            badge: 'الدرس ٥ من ٦',
            durationMin: 25,
            body: 'كيف تقدّم نصيحة عن وقت الشاشات بأسلوب هادئ وودود دون جدال؟ نتعلّم ذلك عبر حوار الأم وابنها، وحوار لعب الأدوار (Learner A / Learner B).',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u4-l5-s2',
      title: 'Dialog: Mother & Son + Conversation Tip (ص ٦٧)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u4-l5-s2-dialog',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Talking About Screen Time — Mother & Son',
            body: '**Mother:** I think you should try to find a good balance between screen time for entertainment and other activities.\n**Son:** But mom, screens help me stay focused when I study.\n**Mother:** I see, but experts say screens can also be a big distraction if you’re not careful.\n**Son:** So, how can I make my screen time more useful?\n**Mother:** You could set specific times for studying and breaks. Also, you must avoid using screens during meals or before bedtime.\n**Son:** I understand. I should also turn off notifications because they might distract me.\n**Mother:** Exactly! And remember, you need to balance your screen time with outdoor activities and reading.\n**Son:** I see. If I follow this, I will feel better and get more done.\n**Mother:** Yes, and you will also enjoy your entertainment time more without feeling tired or distracted.',
          },
        },
        {
          id: 'en-t-u4-l5-s2-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Conversation Tip — Use Connectors Clearly (p. 67)',
            body: 'Words like **“but,” “so,” “also,”** and **“because”** help you explain your thoughts better and make conversations easier to follow.\n\n- *“I like screens **because** they help me learn.”*\n- *“Screens can be fun, **but** they can also be distracting.”*',
          },
        },
        {
          id: 'en-t-u4-l5-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l5-dlg-1',
            localExactMode: 'english',
            prompt: 'Ex 2 (1): How does the son feel about using screens for studying?',
            placeholder: 'Write one clear sentence from the dialog...',
            hint: "Check the son's very first reply to his mother on how devices affect his schoolwork.",
            modelAnswer: EN_U4_L5_RUBRIC_DLG1.modelAnswer,
            localRequiredKeywords: EN_U4_L5_RUBRIC_DLG1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l5-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l5-dlg-2',
            localExactMode: 'english',
            prompt: 'Ex 2 (2): What problems can screens cause, according to the mother?',
            placeholder: 'Write one clear sentence from the mother lines...',
            hint: "Read the mother's warning replies about what happens when teens are careless with devices.",
            modelAnswer: EN_U4_L5_RUBRIC_DLG2.modelAnswer,
            localRequiredKeywords: EN_U4_L5_RUBRIC_DLG2.requiredConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u4-l5-s3',
      title: 'Role-Play (Nader & Gamal) + Prepositions & Connectors (ص ٦٨)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u4-l5-s3-tip',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Real Talk Tip — Friendly Advice with Modal Verbs (p. 68)',
            headers: ['Modal Verb', 'Tone & Purpose', 'Friendly Example'],
            rows: [
              ['should', 'Kind, polite suggestion', 'You should take breaks from the screen.'],
              ['could', 'Gentle option or idea', 'You could set a timer for game time.'],
              ['must', 'Important safety/health rule', 'You must avoid screens before bedtime.'],
            ],
            highlightColumn: 0,
          },
        },
        {
          id: 'en-t-u4-l5-s3-rp',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Role-Play: Nader & Gamal (Take turns as Learner A / Learner B)',
            body: 'Two learners swap roles as **Learner A** (Nader) and **Learner B** (Gamal) using a friendly tone:\n\n**Learner A (Nader):** Hey Gamal, you should try to find a good balance with your screen time. Do you know that too much screen can be a big distraction?\n**Learner B (Gamal):** But Nader, my games help me stay focused when I’m learning!\n**Learner A (Nader):** That’s true, but sometimes screens might not be very useful if you don’t manage them well.\n**Learner B (Gamal):** So, what could I do to use my screen time better?\n**Learner A (Nader):** You could set a timer for game time and study time. Also, you must avoid screens before bedtime to get good sleep.\n**Learner B (Gamal):** Okay! I guess I should turn off those annoying notifications because they may distract me.\n**Learner A (Nader):** Exactly! If you find the right balance, you’ll have more fun and still get your work done.',
          },
        },
        {
          id: 'en-t-u4-l5-s3-prep1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l5-prep-1',
            localExactMode: 'english',
            prompt: 'Ex 4 (1) [on – away – off – up]: Turn the lights ..... when you do not need them.',
            placeholder: 'Write one preposition...',
            hint: 'Choose the preposition from the box that means switching electrical power down.',
            modelAnswer: EN_U4_L5_RUBRIC_PREP1.modelAnswer,
            localRequiredKeywords: EN_U4_L5_RUBRIC_PREP1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l5-s3-prep2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l5-prep-2',
            localExactMode: 'english',
            prompt: 'Ex 4 (2) [on – away – off – up]: I bought a good jacket. I picked it ..... from a famous website.',
            placeholder: 'Write one preposition...',
            hint: "Choose the preposition that pairs with 'picked' to mean collecting or buying something.",
            modelAnswer: EN_U4_L5_RUBRIC_PREP2.modelAnswer,
            localRequiredKeywords: EN_U4_L5_RUBRIC_PREP2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l5-s3-prep3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l5-prep-3',
            localExactMode: 'english',
            prompt: 'Ex 4 (3) [on – away – off – up]: Joury keeps her phone ..... when she is studying.',
            placeholder: 'Write one preposition...',
            hint: 'Choose the preposition meaning at a distance or out of reach.',
            modelAnswer: EN_U4_L5_RUBRIC_PREP3.modelAnswer,
            localRequiredKeywords: EN_U4_L5_RUBRIC_PREP3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l5-s3-conn1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l5-conn-1',
            localExactMode: 'english',
            prompt: 'Ex 5 (1) [and – so – because – but]: My mobile distracts me, ..... I can not control my time on it.',
            placeholder: 'Write one connector...',
            hint: 'Pick the word that joins two related device problems cleanly.',
            modelAnswer: EN_U4_L5_RUBRIC_CONN1.modelAnswer,
            localRequiredKeywords: EN_U4_L5_RUBRIC_CONN1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l5-s3-conn2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l5-conn-2',
            localExactMode: 'english',
            prompt: 'Ex 5 (2) [and – so – because – but]: My eyes started to hurt, ..... I have to spend less time on screens.',
            placeholder: 'Write one connector...',
            hint: 'Pick the result word linking eye pain to spending less time online.',
            modelAnswer: EN_U4_L5_RUBRIC_CONN2.modelAnswer,
            localRequiredKeywords: EN_U4_L5_RUBRIC_CONN2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l5-s3-conn3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l5-conn-3',
            localExactMode: 'english',
            prompt: 'Ex 5 (3) [and – so – because – but]: You are always tired ..... you do not get enough sleep.',
            placeholder: 'Write one connector...',
            hint: 'Pick the reason word explaining why someone always feels fatigued.',
            modelAnswer: EN_U4_L5_RUBRIC_CONN3.modelAnswer,
            localRequiredKeywords: EN_U4_L5_RUBRIC_CONN3.requiredConcepts,
          },
        },
        // Inline MCQ key sequence continues: b, d
        {
          id: 'en-t-u4-l5-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L5 · Role-Play · ص ٦٨',
            question: 'Which advice did Nader give Gamal to improve his sleep quality?',
            options: [
              { id: 'a', text: 'Play extra games right after midnight', isCorrect: false, feedback: 'غير صحيح؛ السهر أمام الألعاب يزيد التوتر ويعيق النوم المريح.' },
              { id: 'b', text: 'Avoid screens before bedtime', isCorrect: true, feedback: 'ممتاز! نصح نادر بتجنّب الشاشات قبل موعد النوم للحصول على نوم جيد.' },
              { id: 'c', text: 'Turn all notification sounds higher', isCorrect: false, feedback: 'غير صحيح؛ اقترح جمال إغلاق الإشعارات المزعجة لا رفع صوتها.' },
              { id: 'd', text: 'Never use a timer when gaming', isCorrect: false, feedback: 'غير صحيح؛ على العكس، اقترح نادر ضبط مؤقّت لوقت اللعب والمذاكرة.' },
            ],
            explanation: 'قال نادر ص ٦٨: "you must avoid screens before bedtime to get good sleep."',
          },
        },
        {
          id: 'en-t-u4-l5-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L5 · Connectors · ص ٦٧–٦٨',
            question: 'Which connector correctly shows a contrast between two opposite ideas?',
            options: [
              { id: 'a', text: 'so', isCorrect: false, feedback: 'غير صحيح؛ so تُستخدم لبيان النتيجة المترتبة على سبب سابق.' },
              { id: 'b', text: 'because', isCorrect: false, feedback: 'غير صحيح؛ because تُستخدم لذكر السبب والتعليل لا التناقض.' },
              { id: 'c', text: 'and', isCorrect: false, feedback: 'غير صحيح؛ and تُستخدم للإضافة وجمع الأفكار المتوافقة.' },
              { id: 'd', text: 'but', isCorrect: true, feedback: 'صحيح تمامًا! تُستخدم but للربط بين فكرتين متقابلتين أو متناقضتين.' },
            ],
            explanation: 'كما في Conversation Tip (ص ٦٧): "Screens can be fun, but they can also be distracting."',
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 6: Small Change — Blog Post + Assessment Corner (pp. 69–71)
// ---------------------------------------------------------------------------

export const ENGLISH_U4_LESSON_6: LessonPack = {
  id: 'en-p3t1-u4-l6',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u4',
  order: 25,
  title: 'Lesson 6: Small Change & Assessment Corner',
  subtitle: 'تدوينة المتحف المصري الكبير · كتابة تدوينة عن تطوير عادات الشاشات · ركن التقييم (ص ٦٩–٧١)',
  durationMin: 40,
  contentVersion: 1,
  coverImage: 'english/u4/cover-u4.jpg',
  summary:
    'يدرس المتعلم عناصر التدوينة عبر مثال مستقل ثم يُكمل تدوينة المتحف المصري الكبير، ويكتب تدوينته الخاصة عن تطوير عادات استخدام الشاشات، ثم ينجز ركن التقييم والتقييم الذاتي.',
  objectives: [
    'يكمل فراغات نموذج التدوينة عن المتحف المصري الكبير (Egyptian, online, goal, connected, citizen).',
    'يكتب تدوينة متكاملة (~١١٠ كلمات) بعنوان تطوير عادات الشاشات تتضمن عنوانًا وتفاصيل ودعوة للعمل.',
    'يجيب عن ركن التقييم A وB وC (فقرة ١١٠ كلمات عن Screen Time Habits) بدقة.',
  ],
  prevLessonId: 'en-p3t1-u4-l5',
  nextLessonId: undefined,
  mediaAssets: [
    'english/u4/cover-u4.jpg',
    'english/u4/infographic-u4.png',
    'english/u4/video-u4.mp4',
    'english/u4/video-u4.vtt',
  ],
  flashcards: EN_U4_L6_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u4-l6-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u4-l6-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 6: Small Change & Assessment Corner',
            subtitle: 'Grand Egyptian Museum Blog Post + Assessment Corner (pp. 69–71)',
            badge: 'الدرس ٦ من ٦',
            durationMin: 40,
            body: 'تغيير صغير واحد يصنع فرقًا كبيرًا! نتعلم كتابة تدوينة مؤثرة (Blog Post) تربط بين تقليل وقت الشاشات واستكشاف ثقافتنا المصرية، ثم نُنجز ركن التقييم الكامل.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u4-l6-s2',
      title: 'Writing a Blog Post: Small Change (ص ٦٩)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u4-l6-s2-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Before You Write — Target Language, Vocabulary & Blog Post Hints (p. 69)',
            body: '**Target Language:**\n- *You **should** try harder to achieve your goals.*\n- *You **must** focus on your dream to be successful.*\n- *You **can** use technological tools wisely.*\n\n**Target Vocabulary (try to include at least 6):**\n*screen time · develop · smart · waste · scrolling · reduce · plan · change · control · useful*\n\n**To write a blog post:**\n- Start with a **title** that gets people interested.\n- Give **details** about the topic.\n- Mention or include **images** related to the topic.\n- End with a **call to action**.',
          },
        },
        {
          id: 'en-t-u4-l6-s2-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مثال مستقل لهيكل التدوينة: نزهة نهاية الأسبوع بدلًا من التصفّح المتواصل',
            problem: 'Study the 4 parts of this independent blog post before completing the Museum gap-fill below.',
            steps: [
              {
                id: 'u4l6-w1',
                label: '1. Catchy Title',
                formula: 'A Weekend Walk Instead of Endless Scrolling!',
                justification: 'عنوان قصير وجاذب يلخّص الفكرة الأساسية من النظرة الأولى.',
              },
              {
                id: 'u4l6-w2',
                label: '2. Personal Detail & Problem',
                formula: 'Every Friday, I noticed I wasted hours watching random clips on my sofa and felt exhausted.',
                justification: 'يعرض الكاتب تجربته الشخصية بصدق ليشعر القارئ بالارتباط بالموضوع.',
              },
              {
                id: 'u4l6-w3',
                label: '3. Action Plan with Modals',
                formula: 'Now I leave my phone in my room and walk in the park for forty minutes. We should enjoy real sunlight and calm air.',
                justification: 'يقدّم خطوات عملية واضحة موظفًا الأفعال الناقصة مثل should وcan.',
              },
              {
                id: 'u4l6-w4',
                label: '4. Call to Action',
                formula: 'Take one screen-free walk this Friday and share your favorite spot below!',
                justification: 'تنتهي التدوينة بدعوة واضحة للقارئ ليجرّب الفكرة فورًا.',
              },
            ],
            finalAnswer: 'Title + Personal Detail + Smart Plan with Modals + Call to Action.',
          },
        },
        {
          id: 'en-t-u4-l6-s2-gem-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Read and Complete the Blog Post — Word Bank: [goal – online – citizen – connected – Egyptian]',
            body: 'I recently learned about the Grand **(1) .....** Museum, and it made me think about how important our history is. I spend a lot of time **(2) .....**, but I rarely use it to learn about Egypt’s culture. I want to change that. My new **(3) .....** is to reduce my screen time and use some of it to explore Egyptian history and museums like this one. Learning about our past can help me feel more **(4) .....** to my country. If young people know their history, they can help protect it. This habit can prepare me to be a better **(5) .....** of Egypt. Make history part of your life—read, visit, and share it.',
          },
        },
        {
          id: 'en-t-u4-l6-s2-gem-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l6-gem-1',
            localExactMode: 'english',
            prompt: 'Blog Post Blank (1): the Grand ..... Museum',
            placeholder: 'Write one word from the bank...',
            hint: "Choose the nationality adjective from the word bank for Egypt's famous museum.",
            modelAnswer: EN_U4_L6_RUBRIC_GEM1.modelAnswer,
            localRequiredKeywords: EN_U4_L6_RUBRIC_GEM1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l6-s2-gem-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l6-gem-2',
            localExactMode: 'english',
            prompt: 'Blog Post Blank (2): I spend a lot of time ....., but I rarely use it to learn about Egypt’s culture.',
            placeholder: 'Write one word from the bank...',
            hint: 'Choose the word from the bank meaning connected to the internet.',
            modelAnswer: EN_U4_L6_RUBRIC_GEM2.modelAnswer,
            localRequiredKeywords: EN_U4_L6_RUBRIC_GEM2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l6-s2-gem-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l6-gem-3',
            localExactMode: 'english',
            prompt: 'Blog Post Blank (3): My new ..... is to reduce my screen time.',
            placeholder: 'Write one word from the bank...',
            hint: 'Choose the noun from the bank meaning an aim or target you want to achieve.',
            modelAnswer: EN_U4_L6_RUBRIC_GEM3.modelAnswer,
            localRequiredKeywords: EN_U4_L6_RUBRIC_GEM3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l6-s2-gem-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l6-gem-4',
            localExactMode: 'english',
            prompt: 'Blog Post Blank (4): Learning about our past can help me feel more ..... to my country.',
            placeholder: 'Write one word from the bank...',
            hint: 'Choose the adjective from the bank meaning closely linked to your homeland.',
            modelAnswer: EN_U4_L6_RUBRIC_GEM4.modelAnswer,
            localRequiredKeywords: EN_U4_L6_RUBRIC_GEM4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l6-s2-gem-5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l6-gem-5',
            localExactMode: 'english',
            prompt: 'Blog Post Blank (5): This habit can prepare me to be a better ..... of Egypt.',
            placeholder: 'Write one word from the bank...',
            hint: 'Choose the noun from the bank for a member who belongs to a country.',
            modelAnswer: EN_U4_L6_RUBRIC_GEM5.modelAnswer,
            localRequiredKeywords: EN_U4_L6_RUBRIC_GEM5.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l6-s2-gem-key',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'Check Complete Blog Post — Grand Egyptian Museum (تحقق ذاتي بعد الإجابة)',
            openMode: 'single',
            items: [
              {
                id: 'u4l6-gem-full',
                title: 'اقرأ التدوينة كاملةً بعد إتمام الفراغات الخمسة',
                body: 'I recently learned about the Grand **Egyptian** Museum, and it made me think about how important our history is. I spend a lot of time **online**, but I rarely use it to learn about Egypt’s culture. I want to change that. My new **goal** is to reduce my screen time and use some of it to explore Egyptian history and museums like this one. Learning about our past can help me feel more **connected** to my country. If young people know their history, they can help protect it. This habit can prepare me to be a better **citizen** of Egypt. Make history part of your life—read, visit, and share it.',
              },
            ],
          },
        },
        {
          id: 'en-t-u4-l6-s2-blog-task',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l6-blog',
            reflectionKey: 'en-ref-u4-l6-blog',
            localExactMode: 'essayStructure',
            minWordCount: 85,
            prompt:
              'Your Task (Blog Post, ~110 words): Write a blog post on "How can you improve your screen time habits?"',
            placeholder: 'Catchy title -> Daily habit issue -> Concrete steps with modals -> Call to action...',
            hint: 'Follow the four parts: an engaging title, the daily usage issue, concrete advice using modal verbs and cultural examples from this lesson, and a clear closing appeal.',
            quickChips: ['screen time', 'should', 'must', 'goal', 'notifications', 'scrolling', 'Grand Egyptian Museum', 'balance'],
            modelAnswer: EN_U4_L6_RUBRIC_BLOG.modelAnswer,
            localRequiredKeywords: EN_U4_L6_RUBRIC_BLOG.requiredConcepts,
            localKeywords: [
              'change|changes|habit|habits|improve|smart|develop',
              'stress|stressed|tired|eyes|healthy|health|energy|connected|citizen|relaxed',
            ],
          },
        },
        {
          id: 'en-t-u4-l6-s2-blog-check',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'Self-Check Checklist — Screen Time Blog Post (~110 words)',
            items: [
              { id: 'u4l6-bc1', text: 'I started with a catchy title that grabs the reader’s attention.' },
              { id: 'u4l6-bc2', text: 'I used at least 6 target words from Lesson 6 and modal verbs (should / must / can).' },
              { id: 'u4l6-bc3', text: 'I gave practical steps (time limit, notifications off, reading or exploring Egyptian culture).' },
              { id: 'u4l6-bc4', text: 'I ended with a clear call to action and wrote around 105–115 words.' },
            ],
          },
        },
        {
          id: 'en-t-u4-l6-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 4 · Final Glossary Card (Limits)',
            cards: EN_U4_L6_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u4-l6-s3',
      title: 'Assessment Corner (ص ٧٠)',
      kind: 'assessment',
      tiles: [
        {
          id: 'en-t-u4-l6-s3-a1-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'A. Vocabulary (1): Match the words in column A with their suitable meanings from column B.',
            pairs: [
              { id: 'u4ac-m1', left: 'balance', right: 'to keep things in the right amount' },
              { id: 'u4ac-m2', left: 'modern', right: 'advanced' },
              { id: 'u4ac-m3', left: 'distraction', right: 'something that takes attention away' },
              { id: 'u4ac-m4', left: 'smart', right: 'using or doing wisely' },
              { id: 'u4ac-m5', left: 'useful', right: 'helpful' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ مفردات ركن التقييم الخمس بدقة تامة.',
              incorrect: 'راجع بطاقات مفردات الدرسين الأول والثاني ثم أعد المطابقة.',
            },
          },
        },
        {
          id: 'en-t-u4-l6-s3-a2-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l6-ac-a2-1',
            localExactMode: 'english',
            prompt: 'A. Vocabulary (2.1) [focused – screen – future – healthy]: Too much ..... time can affect sleep and mood.',
            placeholder: 'Write one word from the box...',
            hint: "Pick the noun from the box that pairs with 'time' for digital viewing.",
            modelAnswer: EN_U4_L6_RUBRIC_AC_A2_1.modelAnswer,
            localRequiredKeywords: EN_U4_L6_RUBRIC_AC_A2_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l6-s3-a2-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l6-ac-a2-2',
            localExactMode: 'english',
            prompt: 'A. Vocabulary (2.2) [focused – screen – future – healthy]: Staying ..... during class helps us learn more.',
            placeholder: 'Write one word from the box...',
            hint: 'Pick the adjective from the box meaning paying close attention.',
            modelAnswer: EN_U4_L6_RUBRIC_AC_A2_2.modelAnswer,
            localRequiredKeywords: EN_U4_L6_RUBRIC_AC_A2_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l6-s3-a2-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l6-ac-a2-3',
            localExactMode: 'english',
            prompt: 'A. Vocabulary (2.3) [focused – screen – future – healthy]: Good habits make our minds and bodies ..... .',
            placeholder: 'Write one word from the box...',
            hint: 'Pick the adjective from the box describing strong minds and bodies.',
            modelAnswer: EN_U4_L6_RUBRIC_AC_A2_3.modelAnswer,
            localRequiredKeywords: EN_U4_L6_RUBRIC_AC_A2_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l6-s3-a2-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l6-ac-a2-4',
            localExactMode: 'english',
            prompt: 'A. Vocabulary (2.4) [focused – screen – future – healthy]: Young people are the ..... of Egypt.',
            placeholder: 'Write one word from the box...',
            hint: 'Pick the noun from the box meaning the time ahead.',
            modelAnswer: EN_U4_L6_RUBRIC_AC_A2_4.modelAnswer,
            localRequiredKeywords: EN_U4_L6_RUBRIC_AC_A2_4.requiredConcepts,
          },
        },
        // Inline MCQ key sequence finishes: a, c, b
        {
          id: 'en-t-u4-l6-s3-b1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner B (1) · ص ٧٠',
            question: 'B. Language (1): A: Excuse me. I want to use your eraser. — B: Of course, you ..... use it.',
            options: [
              { id: 'a', text: 'can', isCorrect: true, feedback: 'ممتاز! نستخدم can لإعطاء الإذن بعد عبارة Of course.' },
              { id: 'b', text: 'can not', isCorrect: false, feedback: 'غير صحيح؛ تتعارض صيغة المنع مع موافقة المتحدث (Of course).' },
              { id: 'c', text: 'must not', isCorrect: false, feedback: 'غير صحيح؛ must not تفيد التحريم ولا تناسب إعطاء الإذن الودي.' },
              { id: 'd', text: 'should not', isCorrect: false, feedback: 'غير صحيح؛ لا تعطي should not معنى السماح باستخدام الممحاة.' },
            ],
            explanation: 'تعبّر عبارة "Of course" عن السماح، لذا نختار فعل الإذن: can.',
          },
        },
        {
          id: 'en-t-u4-l6-s3-b2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner B (2) · ص ٧٠',
            question: 'B. Language (2): Students ..... come to school on time.',
            options: [
              { id: 'a', text: 'must not', isCorrect: false, feedback: 'غير صحيح؛ الحضور في الموعد واجب وليس أمرًا ممنوعًا.' },
              { id: 'b', text: 'can not', isCorrect: false, feedback: 'غير صحيح؛ صيغة المنع تناقض قواعد الانضباط المدرسي.' },
              { id: 'c', text: 'must', isCorrect: true, feedback: 'أحسنت! الحضور إلى المدرسة في الموعد التزام وقاعدة أساسية (must).' },
              { id: 'd', text: 'should not', isCorrect: false, feedback: 'غير صحيح؛ لا ينبغي نفي الالتزام بالحضور المبكر إلى المدرسة.' },
            ],
            explanation: 'القواعد المدرسية الإلزامية نعبّر عنها بالفعل الناقص: must + base verb.',
          },
        },
        {
          id: 'en-t-u4-l6-s3-b3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner B (3) · ص ٧٠',
            question: 'B. Language (3): You should not ..... noise.',
            options: [
              { id: 'a', text: 'making', isCorrect: false, feedback: 'غير صحيح؛ لا يأتي الفعل مضافًا إليه -ing بعد الأفعال الناقصة.' },
              { id: 'b', text: 'make', isCorrect: true, feedback: 'صحيح تمامًا! يأتي المصدر المجرد (make) مباشرة بعد should not.' },
              { id: 'c', text: 'made', isCorrect: false, feedback: 'غير صحيح؛ لا نضع التصريف الماضي بعد الفعل الناقص.' },
              { id: 'd', text: 'makes', isCorrect: false, feedback: 'غير صحيح؛ لا يُضاف -s للفعل بعد الأفعال الناقصة مطلقًا.' },
            ],
            explanation: 'القاعدة الثابتة: modal verb (should / must / can) + base verb (make).',
          },
        },
        {
          id: 'en-t-u4-l6-s3-para',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l6-para-habits',
            reflectionKey: 'en-ref-u4-l6-para-habits',
            localExactMode: 'essayStructure',
            minWordCount: 85,
            prompt: 'C. Writing (4): Write a paragraph of about (110) words about "Screen Time Habits".',
            placeholder: 'Topic sentence -> Helpful vs. harmful digital use -> Side effects & modal advice -> Closing...',
            hint: 'Include a topic sentence, contrast helpful vs. entertainment device use, mention negative side effects and practical modal advice, and close with an overall summary.',
            quickChips: ['screen time', 'two hours', 'should not', 'must', 'notifications', 'bedtime', 'face-to-face', 'healthy'],
            modelAnswer: EN_U4_L6_RUBRIC_PARA_HABITS.modelAnswer,
            localRequiredKeywords: EN_U4_L6_RUBRIC_PARA_HABITS.requiredConcepts,
            localKeywords: [
              'useful|entertainment|scrolling|gaming|homework',
              'balance|balanced|focus|focused|control|limits',
            ],
          },
        },
        {
          id: 'en-t-u4-l6-s3-para-check',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'Self-Check Checklist — Screen Time Habits Paragraph (110 words)',
            items: [
              { id: 'u4l6-pc1', text: 'I wrote a clear topic sentence introducing screen time habits.' },
              { id: 'u4l6-pc2', text: 'I mentioned the two-hour entertainment guideline and side effects.' },
              { id: 'u4l6-pc3', text: 'I used modal verbs (must / should / can) and balanced healthy activities.' },
              { id: 'u4l6-pc4', text: 'My paragraph is around 105–115 words (minimum accepted: 85 words).' },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u4-l6-s4',
      title: 'Self-Reflection & Closing Recall (ص ٧١)',
      kind: 'closing',
      tiles: [
        {
          id: 'en-t-u4-l6-s4-info',
          type: 'imageTile',
          data: {
            src: 'english/u4/infographic-u4.png',
            alt: 'Mastering Unit 4 Infographic: Screen time awareness and 2-hour limit, modal verbs mastery, contrast connectors, and 4-step blog post structure',
            caption: 'Unit 4 Visual Guide: Screen Time Health Limits, Modal Verbs (must/must not/should/can), Contrast Connectors, and Blog Post Structure.',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'en-t-u4-l6-s4-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'Whiteboard Explainer (100% English): Unit 4 — Screen Time & Smart Habits (7:28)',
            src: 'english/u4/video-u4.mp4',
            vttSrc: 'english/u4/video-u4.vtt',
            poster: 'english/u4/cover-u4.jpg',
            durationSec: 448,
            aspect: 'landscape',
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              "Welcome to today's Unit 4 explainer on daily routines, digital lives, and building smart habits for Egypt's bright future.\n\n" +
              "Section 1: The Screen Time Dilemma. Distinguish useful screen time (school work, learning skills) from entertainment screen time, and keep entertainment screen time under 2 hours a day to avoid tired eyes, headaches, and stress.\n\n" +
              "Section 2: Egypt's Smart Future. Mega-projects like the New Administrative Capital, the Monorail, and the Green River need focused, healthy young citizens.\n\n" +
              "Section 3: Grammar — Modals (must, must not, should, can) + base verb, and contrast connectors (although, even though, while, on one hand... on the other hand).\n\n" +
              "Section 4: Story Chapter 4 — Growing Success. Zeina's garden bloomed with natural fertilizers and responsible teamwork.\n\n" +
              "Section 5: Write a 110-word blog post in 4 steps using modals and a strong call to action — like exploring the Grand Egyptian Museum online.",
          },
        },
        {
          id: 'en-t-u4-l6-s4-self',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'My Self-Reflection — Unit 4 (p. 71)',
            items: [
              { id: 'u4sr-1', text: 'Reading: I can find main ideas and explain why screen time can be helpful or harmful.' },
              { id: 'u4sr-2', text: 'Listening: I can understand conversations about managing screen time and smart habits.' },
              { id: 'u4sr-3', text: 'Speaking: I can share opinions and friendly advice for managing daily screen time.' },
              { id: 'u4sr-4', text: 'Writing: I can write a blog post about my screen time habits, goals, and unit vocabulary.' },
              { id: 'u4sr-5', text: 'Language: I can use modals (must, can, must not, should) and connectors (although, while).' },
            ],
          },
        },
        {
          id: 'en-t-u4-l6-s4-recall',
          type: 'reflectionRecall',
          data: {
            heading: 'العودة إلى إجابتك الافتتاحية في بداية الوحدة الرابعة',
            prompt: 'انظر إلى ما كتبته في الدرس الأول حول عدد ساعات الشاشة وتوازنك اليومي:',
            reflectionKey: 'en-ref-u4-screen-opener',
            emptyFallbackText:
              'لم تحفظ إجابة افتتاحية في الدرس الأول؛ يمكنك الآن كتابة جملة إنجليزية تلخّص هدفك الجديد لإدارة وقت الشاشات.',
            closingPrompt: 'بعد دراسة توصية الساعتين وخطة الساعة الواحدة وتدوينة المتحف المصري الكبير، ما التغيير الصغير الذي ستبدأ به هذا الأسبوع؟',
          },
        },
      ],
    },
  ],
};
