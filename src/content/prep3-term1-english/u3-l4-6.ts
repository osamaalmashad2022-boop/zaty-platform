import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  EN_U3_L4_FLASHCARDS,
  EN_U3_REV_FLASHCARDS,
} from './u3-flashcards';

// ---------------------------------------------------------------------------
// Unit 3 Lessons 4–6 Rubrics (Uncontracted canonical forms only)
// ---------------------------------------------------------------------------

export const EN_U3_L4_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u3-l4-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l4',
  sectionId: 'en-p3t1-u3-l4-s2',
  prompt: 'Ex 5 (2): How did Zeina try to get money for the project?',
  modelAnswer: 'She showed initiative by asking the local community for donations and was honest about how the money would be used.',
  requiredConcepts: ['donations|donation'],
  commonMisconceptions: [
    'Saying Zeina borrowed money from a bank or sold garden vegetables first.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L4_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u3-l4-read-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l4',
  sectionId: 'en-p3t1-u3-l4-s2',
  prompt: 'Ex 5 (5): How did the team solve the plant problem after the rain?',
  modelAnswer: 'They researched which plants grow best in their climate and built a better watering system.',
  requiredConcepts: ['climate|plants', 'watering system|better watering'],
  commonMisconceptions: [
    'Saying the team quit the project or waited silently for summer.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L5_RUBRIC_RP1: QuestionRubric = {
  questionId: 'en-q-u3-l5-rp-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l5',
  sectionId: 'en-p3t1-u3-l5-s3',
  prompt: 'Role-Play (Learner B): Smart robots ..... (customize) to help in homes and schools.',
  modelAnswer: 'will be customized',
  requiredConcepts: ['will be customized|will be customised'],
  acceptedFormulas: [
    'will be customized',
    'will be customised',
    'Yes! I think smart robots will be customized to help in homes and schools.',
  ],
  commonMisconceptions: [
    'Writing active "will customize" when smart robots receive the action.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L5_RUBRIC_RP2: QuestionRubric = {
  questionId: 'en-q-u3-l5-rp-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l5',
  sectionId: 'en-p3t1-u3-l5-s3',
  prompt: 'Role-Play (Learner B): Also, AI ..... (control) by people to keep us safe and helpful.',
  modelAnswer: 'will be controlled',
  requiredConcepts: ['will be controlled'],
  acceptedFormulas: [
    'will be controlled',
    'AI will be controlled by people to keep us safe and helpful.',
  ],
  commonMisconceptions: [
    'Writing "will control" or single-l "controled" instead of passive "will be controlled".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L6_RUBRIC_MAIL_BLANK1: QuestionRubric = {
  questionId: 'en-q-u3-l6-mail-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l6',
  sectionId: 'en-p3t1-u3-l6-s2',
  prompt: 'Model Email (Nader -> Sandy): Cars will ..... (drive) by computers.',
  modelAnswer: 'be driven',
  requiredConcepts: ['be driven'],
  acceptedFormulas: [
    'be driven',
    'Cars will be driven by computers.',
  ],
  commonMisconceptions: [
    'Using past simple "drove" or omitting "be" before "driven".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L6_RUBRIC_MAIL_BLANK2: QuestionRubric = {
  questionId: 'en-q-u3-l6-mail-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l6',
  sectionId: 'en-p3t1-u3-l6-s2',
  prompt: 'Model Email (Nader -> Sandy): New medicines will ..... (discover) by AI.',
  modelAnswer: 'be discovered',
  requiredConcepts: ['be discovered'],
  acceptedFormulas: [
    'be discovered',
    'New medicines will be discovered by AI.',
  ],
  commonMisconceptions: [
    'Leaving "discover" in base form or omitting "be".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L6_RUBRIC_MAIL_BLANK3: QuestionRubric = {
  questionId: 'en-q-u3-l6-mail-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l6',
  sectionId: 'en-p3t1-u3-l6-s2',
  prompt: 'Model Email (Nader -> Sandy): Information will ..... (protect) by special programs.',
  modelAnswer: 'be protected',
  requiredConcepts: ['be protected'],
  acceptedFormulas: [
    'be protected',
    'Information will be protected by special programs.',
  ],
  commonMisconceptions: [
    'Writing "be protect" without the past participle ending -ed.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L6_RUBRIC_MAIL_BLANK4: QuestionRubric = {
  questionId: 'en-q-u3-l6-mail-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l6',
  sectionId: 'en-p3t1-u3-l6-s2',
  prompt: 'Model Email (Nader -> Sandy): Rules will ..... (create), so AI is used safely.',
  modelAnswer: 'be created',
  requiredConcepts: ['be created'],
  acceptedFormulas: [
    'be created',
    'Rules will be created, so AI is used safely.',
  ],
  commonMisconceptions: [
    'Writing "created" without the passive auxiliary "be".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L6_RUBRIC_EMAIL_SANDY: QuestionRubric = {
  questionId: 'en-q-u3-l6-email-sandy',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l6',
  sectionId: 'en-p3t1-u3-l6-s2',
  prompt:
    'Writing Task (Email, 90–110 words): Write an email to your friend Sandy about the benefits of AI in the future.',
  modelAnswer:
    'Hi Sandy, How are you? I am happy to write this email to share some exciting ideas about Artificial Intelligence in the future. Many daily tasks will be done by smart robots and helpful programs. In hospitals, new medicines will be discovered faster, and doctors will be assisted during difficult surgeries. At school, lessons will be customized for every learner, and homework will be checked instantly with clear feedback. Deliveries will be made by drones, and personal information will be protected carefully. Still, AI will be controlled by humans and human creativity to keep everyone safe. What do you think about these future changes? Write back soon! Yours, Nader',
  requiredConcepts: [
    'hi|dear|hello',
    'sandy',
    'ai|artificial intelligence|robot|robots',
    'will be',
    'hospitals|hospital|schools|school|medicine|medicines|tasks|task|drones|surgeries|surgery|cars|car|smart|education|healthcare',
    'write back|talk to you|best wishes|regards|yours|your friend',
  ],
  commonMisconceptions: [
    'Omitting the email greeting/closing, writing fewer than 85 words, or forgetting Future Simple Passive sentences.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'essay',
};

export const EN_U3_L6_RUBRIC_B1: QuestionRubric = {
  questionId: 'en-q-u3-l6-lang-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l6',
  sectionId: 'en-p3t1-u3-l6-s3',
  prompt: 'Assessment Corner B2 (1): Driverless cars will ..... (use) everywhere.',
  modelAnswer: 'be used',
  requiredConcepts: ['be used'],
  acceptedFormulas: [
    'be used',
    'Driverless cars will be used everywhere.',
  ],
  commonMisconceptions: [
    'Writing active "use" when driverless cars are the receiver of the action.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L6_RUBRIC_B2: QuestionRubric = {
  questionId: 'en-q-u3-l6-lang-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l6',
  sectionId: 'en-p3t1-u3-l6-s3',
  prompt: 'Assessment Corner B2 (2): Nader will ..... (traveled) to London next week.',
  modelAnswer: 'travel',
  requiredConcepts: ['^travel|will travel'],
  acceptedFormulas: [
    'travel',
    'Nader will travel to London next week.',
  ],
  commonMisconceptions: [
    'Keeping past tense "traveled" after "will" in an active sentence.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L6_RUBRIC_B3: QuestionRubric = {
  questionId: 'en-q-u3-l6-lang-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l6',
  sectionId: 'en-p3t1-u3-l6-s3',
  prompt: 'Assessment Corner B2 (3): Robots will ..... (being) developed to do important tasks.',
  modelAnswer: 'be',
  requiredConcepts: ['be'],
  acceptedFormulas: [
    'be',
    'Robots will be developed to do important tasks.',
  ],
  commonMisconceptions: [
    'Using "being" instead of base auxiliary "be" right after "will".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L6_RUBRIC_B4: QuestionRubric = {
  questionId: 'en-q-u3-l6-lang-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l6',
  sectionId: 'en-p3t1-u3-l6-s3',
  prompt: 'Assessment Corner B2 (4): How do you think new technology will be ..... (improve)?',
  modelAnswer: 'improved',
  requiredConcepts: ['improved'],
  acceptedFormulas: [
    'improved',
    'How do you think new technology will be improved?',
  ],
  commonMisconceptions: [
    'Leaving the verb in base form "improve" after "will be".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U3_L6_RUBRIC_PARA_AI: QuestionRubric = {
  questionId: 'en-q-u3-l6-para-ai',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u3-l6',
  sectionId: 'en-p3t1-u3-l6-s3',
  prompt: 'Assessment Corner C (3): Write a paragraph of about (110) words about AI benefits.',
  modelAnswer:
    'Artificial Intelligence is bringing amazing benefits to our daily lives and will shape a brighter future. In healthcare, smart machines will be used to diagnose diseases early and assist doctors during delicate surgeries. In education, lessons will be customized to match every learner so that everyone receives instant feedback and builds stronger confidence. At home and in business, repeated tasks will be completed quickly by advanced programs, reducing human errors and saving valuable time. Self-driving cars and smart energy plans will also help protect our climate. However, because AI lacks true emotions, it will always be guided by humans and creativity to serve people safely.',
  requiredConcepts: [
    'ai|artificial intelligence',
    'healthcare|medicine|doctors|hospitals|education|school|schools|tasks|business|climate',
  ],
  commonMisconceptions: [
    'Writing fewer than 85 words or ignoring specific benefits across healthcare, education, and daily life.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'essay',
};

export const EN_U3_L4_6_RUBRICS: Record<string, QuestionRubric> = {
  [EN_U3_L4_RUBRIC_Q1.questionId]: EN_U3_L4_RUBRIC_Q1,
  [EN_U3_L4_RUBRIC_Q2.questionId]: EN_U3_L4_RUBRIC_Q2,
  [EN_U3_L5_RUBRIC_RP1.questionId]: EN_U3_L5_RUBRIC_RP1,
  [EN_U3_L5_RUBRIC_RP2.questionId]: EN_U3_L5_RUBRIC_RP2,
  [EN_U3_L6_RUBRIC_MAIL_BLANK1.questionId]: EN_U3_L6_RUBRIC_MAIL_BLANK1,
  [EN_U3_L6_RUBRIC_MAIL_BLANK2.questionId]: EN_U3_L6_RUBRIC_MAIL_BLANK2,
  [EN_U3_L6_RUBRIC_MAIL_BLANK3.questionId]: EN_U3_L6_RUBRIC_MAIL_BLANK3,
  [EN_U3_L6_RUBRIC_MAIL_BLANK4.questionId]: EN_U3_L6_RUBRIC_MAIL_BLANK4,
  [EN_U3_L6_RUBRIC_EMAIL_SANDY.questionId]: EN_U3_L6_RUBRIC_EMAIL_SANDY,
  [EN_U3_L6_RUBRIC_B1.questionId]: EN_U3_L6_RUBRIC_B1,
  [EN_U3_L6_RUBRIC_B2.questionId]: EN_U3_L6_RUBRIC_B2,
  [EN_U3_L6_RUBRIC_B3.questionId]: EN_U3_L6_RUBRIC_B3,
  [EN_U3_L6_RUBRIC_B4.questionId]: EN_U3_L6_RUBRIC_B4,
  [EN_U3_L6_RUBRIC_PARA_AI.questionId]: EN_U3_L6_RUBRIC_PARA_AI,
};

// ---------------------------------------------------------------------------
// Lesson 4: Story Time — Chapter Three: Facing Problems with Determination (pp. 48–49)
// ---------------------------------------------------------------------------

export const ENGLISH_U3_LESSON_4: LessonPack = {
  id: 'en-p3t1-u3-l4',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u3',
  order: 16,
  title: 'Lesson 4: Story Time — Facing Problems (Ch. 3)',
  subtitle: 'قصة حديقة المدرسة (الفصل الثالث: التبرعات والأمطار والإصرار) (ص ٤٨–٤٩)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u3/cover-u3.jpg',
  summary:
    'يتابع المتعلم الفصل الثالث من قصة "The School Garden Project" مع زينة وأمل والفريق في مواجهة نقص المال ثم تلف النباتات بعد أسبوعين من الأمطار بالبحث ونظام الري المحسّن.',
  objectives: [
    'يتتبع المشكلتين الرئيستين اللتين واجهتا الفريق في الفصل الثالث وكيف تغلّب عليهما.',
    'يقارن بين رد فعل أمل ورد فعل زينة بعد هطول الأمطار لمدة أسبوعين.',
    'يستخدم مفردات initiative وdonations وhonestly وquit وdisappointed وclimate بدقة.',
  ],
  prevLessonId: 'en-p3t1-u3-l3',
  nextLessonId: 'en-p3t1-u3-l5',
  mediaAssets: ['english/u3/cover-u3.jpg'],
  flashcards: EN_U3_L4_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u3-l4-s1',
      title: 'مدخل الفصل الثالث وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u3-l4-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 4: Story Time — The School Garden Project',
            subtitle: 'Chapter Three: Facing Problems with Determination — ص ٤٨–٤٩',
            badge: 'الدرس ٤ من ٧',
            durationMin: 30,
            body: 'حين لا تسير الخطط كما نريد، هل نستسلم أم نغيّر الخطة؟ نشاهد في الفصل الثالث كيف حوّل الفريق الأمطار الغزيرة وخسارة النباتات إلى فرصة للتعلّم.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u3-l4-s2',
      title: 'Reading: Chapter Three — Facing Problems with Determination (ص ٤٨–٤٩)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u3-l4-s2-story',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'The School Garden Project — Chapter Three: Facing Problems with Determination',
            body: 'The project started, but it wasn’t easy. First, they needed money to buy seeds, tools, and soil. Zeina showed **initiative** by asking the local community for **donations**. She was always **honest** about how the money would be used.\n\nThen, it rained for two weeks, and some of their first plants died. Amal was upset.\n\n“This is too hard,” she said. “Maybe we should just **quit**.”\n\nZeina felt **disappointed**, too. But instead of giving up, she showed determination.\n\n“I understand you’re frustrated,” she said kindly. “But we’re doing something good for the school. We can’t stop now.”\n\nThe team worked together to solve the problems. They decided to change their plan. They researched which plants grow best in their **climate** and how to protect them from too much rain.\n\nThey also built a better watering system and learned how to care for different kinds of plants.\n\nSlowly, the garden started to look better again. The team felt proud because they had solved the problems together.',
          },
        },
        {
          id: 'en-t-u3-l4-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Chapter Three Glossary Flashcards',
            cards: EN_U3_L4_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u3-l4-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l4-read-1',
            localExactMode: 'english',
            prompt: 'Ex 5 (2): How did Zeina try to get money for the project?',
            placeholder: 'Write one sentence from paragraph 1...',
            hint: 'Check paragraph 1: whom did Zeina ask for support, and what quality did she show about how funds would be spent?',
            modelAnswer: EN_U3_L4_RUBRIC_Q1.modelAnswer,
            localRequiredKeywords: EN_U3_L4_RUBRIC_Q1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l4-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l4-read-2',
            localExactMode: 'english',
            prompt: 'Ex 5 (5): How did the team solve the plant problem after the rain?',
            placeholder: 'Mention both actions they took...',
            hint: 'Read paragraphs 6 and 7: they studied suitable greenery for the local weather and upgraded how they gave water.',
            modelAnswer: EN_U3_L4_RUBRIC_Q2.modelAnswer,
            localRequiredKeywords: EN_U3_L4_RUBRIC_Q2.requiredConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u3-l4-s3',
      title: 'Vocabulary & Comprehension Practice (Ex 3–4, ص ٤٩)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u3-l4-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 3: Match the words in column A with their meanings in column B.',
            pairs: [
              { id: 'u3l4-m1', left: 'initiative', right: 'taking action without waiting for others' },
              { id: 'u3l4-m2', left: 'donations', right: 'money or gifts given to help a project' },
              { id: 'u3l4-m3', left: 'quit', right: "to stop doing something because it's too hard" },
              { id: 'u3l4-m4', left: 'climate', right: 'the usual weather in a place' },
              { id: 'u3l4-m5', left: 'disappointed', right: "feeling sad when something doesn't work out" },
            ],
            feedback: {
              correct: 'رائع يا متعلم! طابقتَ مفردات الفصل الثالث الخمس بدقة تامة.',
              incorrect: 'راجع بطاقات مفردات الفصل الثالث ثم أعد المطابقة.',
            },
          },
        },
        {
          id: 'en-t-u3-l4-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 3 · L4 · Ex 4 (1) · ص ٤٩',
            question: 'When the project ran into trouble, Zeina showed ..... .',
            options: [
              { id: 'a', text: 'donation', isCorrect: false, feedback: 'غير صحيح؛ donation تعني التبرعات المالية وليست سلوك المبادرة الشخصية.' },
              { id: 'b', text: 'climate', isCorrect: false, feedback: 'غير صحيح؛ climate تعني الطقس المعتاد في المنطقة ولا تناسب السياق.' },
              { id: 'c', text: 'initiative', isCorrect: true, feedback: 'ممتاز! بادرت زينة بالعمل وحل المشكلات دون انتظار الآخرين.' },
              { id: 'd', text: 'sadness', isCorrect: false, feedback: 'غير صحيح؛ رغم خيبة أملها، لم تكتفِ بالحزن بل واصلت بإصرار.' },
            ],
            explanation: 'النص ص ٤٨ ينص حرفيًا: "Zeina showed initiative by asking the local community for donations."',
          },
        },
        {
          id: 'en-t-u3-l4-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 3 · L4 · Ex 4 (2) · ص ٤٩',
            question: 'Some members wanted to ..... , but Zeina encouraged them to go on.',
            options: [
              { id: 'a', text: 'quit', isCorrect: true, feedback: 'أحسنت! قالت أمل: "Maybe we should just quit" لكن زينة شجّعتها على الاستمرار.' },
              { id: 'b', text: 'compose', isCorrect: false, feedback: 'غير صحيح؛ compose تعني تأليف الموسيقى أو الشعر ولا علاقة لها بالاستسلام.' },
              { id: 'c', text: 'create', isCorrect: false, feedback: 'غير صحيح؛ إنشاء المشروع هو ما أرادوا إكماله لا ما أرادوا فعله عند الإحباط.' },
              { id: 'd', text: 'innovate', isCorrect: false, feedback: 'غير صحيح؛ innovate تعني الابتكار والتطوير وهي عكس فكرة التوقف.' },
            ],
            explanation: 'معنى الفعل quit في القاموس (ص ١١٠): التوقف عن العمل لصعوبته، وهو ما خالفته زينة بعزيمتها.',
          },
        },
        {
          id: 'en-t-u3-l4-s3-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 3 · L4 · Ex 4 (3) · ص ٤٩',
            question: 'The students considered which plants suit their ..... best.',
            options: [
              { id: 'a', text: 'behavior', isCorrect: false, feedback: 'غير صحيح؛ behavior تعني السلوك ولا تحدّد أنواع النباتات المناسبة للبيئة.' },
              { id: 'b', text: 'emotion', isCorrect: false, feedback: 'غير صحيح؛ emotion تعني المشاعر الداخلية وليست عاملًا مناخيًا للزراعة.' },
              { id: 'c', text: 'limit', isCorrect: false, feedback: 'غير صحيح؛ limit تعني الحد أو القيد ولا تناسب المعنى الزراعي هنا.' },
              { id: 'd', text: 'climate', isCorrect: true, feedback: 'صحيح تمامًا! بحث الفريق عن النباتات الأنسب لمناخهم المحلي.' },
            ],
            explanation: 'وردت الجملة في ص ٤٨: "They researched which plants grow best in their climate".',
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 5: Let's Talk — Eman & Ali, Fluency vs Accuracy (pp. 50–51)
// ---------------------------------------------------------------------------

export const ENGLISH_U3_LESSON_5: LessonPack = {
  id: 'en-p3t1-u3-l5',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u3',
  order: 17,
  title: "Lesson 5: Let's Talk — Talking About AI",
  subtitle: 'حوار إيمان وعلي · الأسئلة المفتوحة · الطلاقة والدقة (Fluency vs Accuracy) · Role-Play (Learner A / B)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'english/u3/cover-u3.jpg',
  summary:
    'يتدرّب المتعلم على التحدث عن مستقبل الذكاء الاصطناعي من خلال حوار إيمان وعلي، وطرح الأسئلة المفتوحة (how, why, what)، والتمييز بين Fluency وAccuracy في لعب الأدوار (Learner A / Learner B).',
  objectives: [
    'يستخلص اتفاق إيمان وعلي حول حدود AI وضرورة تحكم البشر فيه بأمان.',
    'يستخدم الأسئلة المفتوحة لتطوير الحوار بدلًا من أسئلة Yes/No.',
    'يميّز بين Fluency وAccuracy ويطبّق المستقبل البسيط المبني للمعلوم والمجهول في لعب الأدوار.',
  ],
  prevLessonId: 'en-p3t1-u3-l4',
  nextLessonId: 'en-p3t1-u3-l6',
  mediaAssets: ['english/u3/cover-u3.jpg'],
  flashcards: [],
  sections: [
    {
      id: 'en-p3t1-u3-l5-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u3-l5-s1-hero',
          type: 'heroBanner',
          data: {
            title: "Lesson 5: Let's Talk — Talking About AI",
            subtitle: 'Eman & Ali · Open-Ended Questions · Fluency vs. Accuracy (pp. 50–51)',
            badge: 'الدرس ٥ من ٧',
            durationMin: 25,
            body: 'كيف تفتح حوارًا شيّقًا حول التكنولوجيا دون الاكتفاء بإجابات Yes / No؟ وما الفرق بين التحدث بطلاقة والتحدث بدقة نحوية؟',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u3-l5-s2',
      title: 'Dialog: Eman & Ali + Open-Ended Questions (ص ٥٠)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u3-l5-s2-dialog',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Talking About AI — Eman & Ali',
            body: '**Eman:** Hi Ali, have you heard about how AI is becoming really advanced these days?\n**Ali:** Yes! I think robots with AI will be able to do many new things in the future. They will be customized to help people in different ways.\n**Eman:** That’s so exciting! But do you think AI will ever understand emotions like humans do?\n**Ali:** Hmm, I’m not sure. I heard that AI has limits, and understanding feelings is one of them. But maybe in the future, AI will be improved to recognize emotions better.\n**Eman:** Wow, the future sounds amazing. With all this innovation, I believe many jobs will be changed by AI.\n**Ali:** True. AI will be used in schools, hospitals, and even at home to make life easier.\n**Eman:** I hope people will always remember to use AI carefully and not to forget its limits.\n**Ali:** Definitely! Even though AI is powerful, it will be controlled by humans to keep everyone safe.\n**Eman:** I can’t wait to see what kind of robots will be created next!\n**Ali:** Me too! The future with AI will be interesting for sure.',
          },
        },
        {
          id: 'en-t-u3-l5-s2-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Conversation Tip — Ask Open-Ended Questions',
            body: 'Instead of just **“yes”** or **“no”** answers, try questions that begin with **how**, **why**, or **what**.\n\n- *“**How** do you think AI will help us in the future?”*\n- *“**Why** is it important to understand emotions?”*\n\nThese questions help people share more ideas and keep the conversation interesting.',
          },
        },
        {
          id: 'en-t-u3-l5-s2-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Sort each question into Open-Ended (how/why/what) vs. Closed (Yes/No).',
            buckets: [
              { id: 'open', label: 'Open-Ended Question' },
              { id: 'closed', label: 'Closed (Yes / No) Question' },
            ],
            items: [
              { id: 'u3l5-q1', text: 'How do you think AI will help us in the future?', bucketId: 'open' },
              { id: 'u3l5-q2', text: 'Do you think AI will replace teachers?', bucketId: 'closed' },
              { id: 'u3l5-q3', text: 'Why is it important to understand emotions?', bucketId: 'open' },
              { id: 'u3l5-q4', text: 'Will robots work in hospitals tomorrow?', bucketId: 'closed' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! فرّقتَ بدقة بين الأسئلة المفتوحة والأسئلة المغلقة.',
              incorrect: 'الأسئلة التي تبدأ بـ How / Why / What مفتوحة، أما Do / Will فتنتج Yes أو No فقط.',
            },
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u3-l5-s3',
      title: 'Role-Play: AI and the Future + Real-Talk Tip (ص ٥١)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u3-l5-s3-tip',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Real-Talk Tip — Fluency vs. Accuracy (p. 51)',
            headers: ['Speaking Focus', 'Main Goal', 'When It Helps Most'],
            rows: [
              ['Fluency', 'Focus on flow and ease of communication', 'Sharing ideas naturally without stopping often'],
              ['Accuracy', 'Focus on correct grammar, vocabulary, and structure', 'Checking passive verbs like will be customized'],
            ],
            highlightColumn: 0,
          },
        },
        {
          id: 'en-t-u3-l5-s3-rp',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Role-Play Script — AI and the Future (Learner A / Learner B)',
            body: '**Learner A:** Have you thought about how AI **(1) will change** (*change*) our lives in the future?\n**Learner B:** Yes! I think smart robots **(2) .....** (*customize*) to help in homes and schools.\n**Learner A:** That’s cool! AI **(3) will be** (*be*) more advanced soon and do many jobs.\n**Learner B:** Do you think AI **(4) will learn** (*learn*) to understand feelings like people?\n**Learner A:** I don’t know. AI still has some limits, but because of new ideas, it **(5) will be improved** (*improve*) a lot.\n**Learner B:** Yes. Also, AI **(6) .....** (*control*) by people to keep us safe and helpful.\n**Learner A:** I think people and technology **(7) will grow** (*grow*) closer with AI.\n**Learner B:** Me too! AI **(8) will create** (*create*) many new chances for everyone.',
          },
        },
        {
          id: 'en-t-u3-l5-s3-rp1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l5-rp-1',
            localExactMode: 'english',
            prompt: 'Role-Play Line (2) — Learner B: Smart robots ..... (customize) to help in homes and schools.',
            placeholder: 'Write the 3-word future passive verb...',
            hint: 'Robots are the receivers here. Use future modal + passive auxiliary + -ed participle of the bracketed verb.',
            modelAnswer: EN_U3_L5_RUBRIC_RP1.modelAnswer,
            localRequiredKeywords: EN_U3_L5_RUBRIC_RP1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l5-s3-rp2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l5-rp-2',
            localExactMode: 'english',
            prompt: 'Role-Play Line (6) — Learner B: Also, AI ..... (control) by people to keep us safe and helpful.',
            placeholder: 'Write the 3-word future passive verb...',
            hint: 'Watch the double consonant ("ll" + -ed) in the passive past participle after modal + auxiliary.',
            modelAnswer: EN_U3_L5_RUBRIC_RP2.modelAnswer,
            localRequiredKeywords: EN_U3_L5_RUBRIC_RP2.requiredConcepts,
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 6: Smart Robots — Email to Sandy + Assessment Corner (pp. 52–54)
// ---------------------------------------------------------------------------

export const ENGLISH_U3_LESSON_6: LessonPack = {
  id: 'en-p3t1-u3-l6',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u3',
  order: 18,
  title: 'Lesson 6: Smart Robots & Assessment Corner',
  subtitle: 'بريد نادر الإلكتروني إلى ساندي (٩٠–١١٠ كلمة) · ركن التقييم (ص ٥٣) · التقييم الذاتي',
  durationMin: 40,
  contentVersion: 1,
  coverImage: 'english/u3/cover-u3.jpg',
  summary:
    'يدرس المتعلم نموذج بريد نادر الإلكتروني إلى ساندي حول مستقبل الذكاء الاصطناعي، ويكتب بريدًا إلكترونيًا مشابهًا (٩٠–١١٠ كلمة) ثم ينجز ركن التقييم الكامل (ص ٥٣) ويراجع تأمّله الافتتاحي.',
  objectives: [
    'يكمل الجمل المبنية للمجهول في نموذج البريد الإلكتروني (driven, discovered, protected, created).',
    'يكتب بريدًا إلكترونيًا متكاملًا إلى ساندي حول فوائد الذكاء الاصطناعي مستقبلًا باستخدام will be + p.p.',
    'يجيب عن ركن التقييم A وB وC (فقرة ١١٠ كلمة عن فوائد AI) بدقة تامة.',
  ],
  prevLessonId: 'en-p3t1-u3-l5',
  nextLessonId: 'en-p3t1-rev1-l1',
  mediaAssets: [
    'english/u3/cover-u3.jpg',
    'english/u3/infographic-u3.png',
    'english/u3/video-u3.mp4',
    'english/u3/video-u3.vtt',
  ],
  flashcards: EN_U3_REV_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u3-l6-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u3-l6-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 6: Smart Robots & Assessment Corner',
            subtitle: 'Model Email: Nader to Sandy + Assessment Corner (pp. 52–54)',
            badge: 'الدرس ٦ من ٧',
            durationMin: 40,
            body: 'نجمع كل ما تعلمناه في الوحدة الثالثة: نكتب بريدًا إلكترونيًا واضحًا إلى صديقنا ساندي عن فوائد الذكاء الاصطناعي في المستقبل، ونُنجز ركن التقييم الكامل.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u3-l6-s2',
      title: 'Before You Write: Nader’s Email to Sandy (ص ٥٢)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u3-l6-s2-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Helpful Hints & Target Language for Your Email (p. 52)',
            body: '**Target Language:**\n- *In the future robots **will be used** in many fields of life.*\n- *Schoolwork **will be checked** by teacher robots.*\n\n**Target Vocabulary (try to include at least 6):**\n*Artificial Intelligence · robots · care · check · programs · instant · surgeries · assist · creativity · humans · technology*\n\n**Helpful Hints:**\n- Start your email with: `Hi [friend’s name],`\n- Say why you are writing.\n- Use short and simple sentences.\n- Finish with a closing phrase like: `Write back soon!` or `Talk to you later!`',
          },
        },
        {
          id: 'en-t-u3-l6-s2-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'Model Email Structure — Example: Smart Schools in the Future (Omar to Karim)',
            problem: 'Study the 4 parts of this example email before completing Nader’s email to Sandy below.',
            steps: [
              {
                id: 'u3l6-w1',
                label: '1. Header & Greeting',
                formula: 'To: Karim | From: Omar | Subject: Smart Schools Tomorrow — Hi Karim, How are you?',
                justification: 'يبدأ البريد الإلكتروني ببيانات المرسل والمستقبل والعنوان وتحية ودية قصيرة.',
              },
              {
                id: 'u3l6-w2',
                label: '2. Reason for Writing',
                formula: 'I am happy to write this email to share what I read about future classrooms.',
                justification: 'يوضح الكاتب سبب الرسالة مباشرة في جملة واضحة.',
              },
              {
                id: 'u3l6-w3',
                label: '3. Future Simple Passive Details',
                formula: 'Digital lessons will be shared online, and homework will be checked faster. Smart boards will be used in every room.',
                justification: 'يوظّف الكاتب صيغة will be + p.p. لعرض توقعات المستقبل بوضوح دون تكرار الفاعل.',
              },
              {
                id: 'u3l6-w4',
                label: '4. Balanced Opinion & Closing',
                formula: 'Clear safety rules will be followed so learners stay focused. What do you think? Write back soon! Yours, Omar',
                justification: 'يوازن بين الفوائد والضوابط البشرية ثم يختم بسؤال مفتوح وخاتمة ودية.',
              },
            ],
            finalAnswer: 'Greeting + Purpose + Passive Future Benefits + Safe Human Control + Friendly Closing (90–110 words).',
          },
        },
        {
          id: 'en-t-u3-l6-s2-m1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l6-mail-1',
            localExactMode: 'english',
            prompt: 'Complete Nader’s email (1): Cars will ..... (drive) by computers.',
            placeholder: 'Write the missing two words...',
            hint: 'Use the passive auxiliary plus the irregular past participle of the bracketed verb.',
            modelAnswer: EN_U3_L6_RUBRIC_MAIL_BLANK1.modelAnswer,
            localRequiredKeywords: EN_U3_L6_RUBRIC_MAIL_BLANK1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l6-s2-m2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l6-mail-2',
            localExactMode: 'english',
            prompt: 'Complete Nader’s email (2): New medicines will ..... (discover) by AI.',
            placeholder: 'Write the missing two words...',
            hint: 'Add the passive auxiliary before the -ed past participle of the verb in brackets.',
            modelAnswer: EN_U3_L6_RUBRIC_MAIL_BLANK2.modelAnswer,
            localRequiredKeywords: EN_U3_L6_RUBRIC_MAIL_BLANK2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l6-s2-m3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l6-mail-3',
            localExactMode: 'english',
            prompt: 'Complete Nader’s email (3): Information will ..... (protect) by special programs.',
            placeholder: 'Write the missing two words...',
            hint: 'Place the passive auxiliary before the regular -ed past participle.',
            modelAnswer: EN_U3_L6_RUBRIC_MAIL_BLANK3.modelAnswer,
            localRequiredKeywords: EN_U3_L6_RUBRIC_MAIL_BLANK3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l6-s2-m4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l6-mail-4',
            localExactMode: 'english',
            prompt: 'Complete Nader’s email (4): Rules will ..... (create), so AI is used safely.',
            placeholder: 'Write the missing two words...',
            hint: 'Use the passive auxiliary plus the -d past participle of the verb ending in -e.',
            modelAnswer: EN_U3_L6_RUBRIC_MAIL_BLANK4.modelAnswer,
            localRequiredKeywords: EN_U3_L6_RUBRIC_MAIL_BLANK4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l6-s2-nader-key',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'Check Complete Model Email — Nader to Sandy (Subject: The Future use of AI)',
            openMode: 'single',
            items: [
              {
                id: 'u3l6-nader-full',
                title: 'تحقق ذاتي: اقرأ بريد نادر كاملًا إلى ساندي بعد إتمام الفراغات الأربعة',
                body: '**To:** Sandy  |  **From:** Nader  |  **Subject:** The Future use of AI\n\nHi Sandy,\nHow are you?\nI’m pleased to write this email to you. I’ve discovered some interesting facts about the use of Artificial Intelligence (**AI**) in the future. In the future, many things will be done by AI: Cars will **be driven** by computers. Deliveries will be made by drones. New medicines will **be discovered** by AI, and information will **be protected** by special programs. Some people are worried, as they think mistakes will be made if humans are not involved. Rules will **be created**, so AI is used safely.\nI think AI will be used to help us, but it must be controlled by humans’ creativity.\nWhat do you think?\nBest wishes,\nYours,\n*Nader*',
              },
            ],
          },
        },
        {
          id: 'en-t-u3-l6-s2-email-task',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l6-email-sandy',
            reflectionKey: 'en-ref-u3-l6-email-sandy',
            localExactMode: 'essayStructure',
            minWordCount: 85,
            prompt:
              'Your Task (Email, 90–110 words): Write an email to your friend Sandy about the benefits of AI in the future.',
            placeholder: 'Hi Sandy, ... (use Future Simple Passive and close with Write back soon!)',
            hint: 'Start with a friendly greeting to Sandy, state why you are writing, add at least two Future Simple Passive benefits, mention human control, and finish with a warm closing (aim for 90–110 words).',
            quickChips: ['Hi Sandy,', 'will be used', 'will be assisted', 'will be customized', 'will be protected', 'creativity', 'humans', 'Write back soon!'],
            modelAnswer: EN_U3_L6_RUBRIC_EMAIL_SANDY.modelAnswer,
            localRequiredKeywords: EN_U3_L6_RUBRIC_EMAIL_SANDY.requiredConcepts,
            localKeywords: [
              'humans|creativity|safe|safely|control|controlled',
              'future|faster|easier|help|helpful|assist|assisted',
            ],
          },
        },
        {
          id: 'en-t-u3-l6-s2-email-check',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'Self-Check Checklist — Email to Sandy (90–110 words)',
            items: [
              { id: 'u3l6-ec1', text: 'I started my email with a friendly greeting ("Hi Sandy,") and explained why I am writing.' },
              { id: 'u3l6-ec2', text: 'I used at least two accurate Future Simple Passive sentences (will be + p.p.).' },
              { id: 'u3l6-ec3', text: 'I included at least 6 target vocabulary words from Lesson 6.' },
              { id: 'u3l6-ec4', text: 'I finished with a friendly closing ("Write back soon!" / "Best wishes,") and wrote 90–110 words.' },
            ],
          },
        },
        {
          id: 'en-t-u3-l6-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 3 · Additional Glossary Flashcards (Modern & Smart)',
            cards: EN_U3_REV_FLASHCARDS.map((fc) => ({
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
      id: 'en-p3t1-u3-l6-s3',
      title: 'Assessment Corner (ص ٥٣)',
      kind: 'assessment',
      tiles: [
        {
          id: 'en-t-u3-l6-s3-a1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner A (1) · ص ٥٣',
            question: '1. The word ..... means the point where something stops or cannot go further.',
            options: [
              { id: 'a', text: 'advanced', isCorrect: false, feedback: 'غير صحيح؛ advanced تعني متطورًا وحديثًا جدًا وليس حدًا أو قيدًا.' },
              { id: 'b', text: 'limits', isCorrect: true, feedback: 'ممتاز! هذا هو التعريف الحرفي لكلمة limits في القاموس ص ١١٠.' },
              { id: 'c', text: 'tasks', isCorrect: false, feedback: 'غير صحيح؛ tasks تعني المهام والأعمال المطلوب إنجازها.' },
              { id: 'd', text: 'feelings', isCorrect: false, feedback: 'غير صحيح؛ feelings تعني المشاعر الداخلية كالفرح أو الحزن.' },
            ],
            explanation: 'التعريف الرسمي لكلمة limits (ص ١١٠): "The point where something stops or cannot go further."',
          },
        },
        {
          id: 'en-t-u3-l6-s3-a2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner A (2) · ص ٥٣',
            question: '2. Robots can’t truly understand ..... .',
            options: [
              { id: 'a', text: 'technology', isCorrect: false, feedback: 'غير صحيح؛ الروبوتات نفسها جزء من التكنولوجيا وليست عاجزة عنها.' },
              { id: 'b', text: 'orders', isCorrect: false, feedback: 'غير صحيح؛ بل تنفّذ الروبوتات البسيطة الأوامر الأساسية بسهولة.' },
              { id: 'c', text: 'emotions', isCorrect: true, feedback: 'صحيح! ذكرت الوحدة أن الروبوتات لا تفهم المشاعر الإنسانية الحقيقية.' },
              { id: 'd', text: 'music', isCorrect: false, feedback: 'غير صحيح؛ يمكن لبعض برامج الذكاء الاصطناعي تحليل الموسيقى وتأليفها.' },
            ],
            explanation: 'من أبرز حدود الروبوتات المذكورة في ص ٤٢ وص ٥٣ عدم قدرتها على فهم المشاعر (emotions).',
          },
        },
        {
          id: 'en-t-u3-l6-s3-a3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner A (3) · ص ٥٣',
            question: '3. AI can ..... music and write poetry.',
            options: [
              { id: 'a', text: 'do', isCorrect: false, feedback: 'غير صحيح؛ الفعل do لا يُستخدم لتأليف الموسيقى والقصائد.' },
              { id: 'b', text: 'compose', isCorrect: true, feedback: 'أحسنت! compose تعني تأليف وإنتاج الموسيقى أو الشعر وفق ص ١٠٨.' },
              { id: 'c', text: 'imagine', isCorrect: false, feedback: 'غير صحيح؛ الخيار المطابق لتعريف تأليف الموسيقى في القاموس هو compose.' },
              { id: 'd', text: 'feel', isCorrect: false, feedback: 'غير صحيح؛ الذكاء الاصطناعي لا يمتلك مشاعر داخلية.' },
            ],
            explanation: 'تعريف compose الرسمي (ص ١٠٨): "To create or produce, such as music or poetry"، لذا يناسب تأليف الموسيقى.',
          },
        },
        {
          id: 'en-t-u3-l6-s3-b1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l6-lang-1',
            localExactMode: 'english',
            prompt: 'B. Language (1): Driverless cars will ..... (use) everywhere.',
            placeholder: 'Write the missing two words...',
            hint: 'Cars receive the action. Put the passive auxiliary plus the -d past participle right after "will".',
            modelAnswer: EN_U3_L6_RUBRIC_B1.modelAnswer,
            localRequiredKeywords: EN_U3_L6_RUBRIC_B1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l6-s3-b2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l6-lang-2',
            localExactMode: 'english',
            prompt: 'B. Language (2): Nader will ..... (traveled) to London next week.',
            placeholder: 'Write the correct verb form...',
            hint: 'Watch the subject: Nader performs this future action himself (active voice = modal + bare base form).',
            modelAnswer: EN_U3_L6_RUBRIC_B2.modelAnswer,
            localRequiredKeywords: EN_U3_L6_RUBRIC_B2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l6-s3-b3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l6-lang-3',
            localExactMode: 'english',
            prompt: 'B. Language (3): Robots will ..... (being) developed to do important tasks.',
            placeholder: 'Write the single missing auxiliary...',
            hint: 'After the future modal, replace the -ing form with its bare base auxiliary.',
            modelAnswer: EN_U3_L6_RUBRIC_B3.modelAnswer,
            localRequiredKeywords: EN_U3_L6_RUBRIC_B3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l6-s3-b4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l6-lang-4',
            localExactMode: 'english',
            prompt: 'B. Language (4): How do you think new technology will be ..... (improve)?',
            placeholder: 'Write the correct participle...',
            hint: 'Both "will" and the auxiliary are already given! Supply only the regular -d past participle.',
            modelAnswer: EN_U3_L6_RUBRIC_B4.modelAnswer,
            localRequiredKeywords: EN_U3_L6_RUBRIC_B4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u3-l6-s3-para',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u3-l6-para-ai',
            reflectionKey: 'en-ref-u3-l6-para-ai',
            localExactMode: 'essayStructure',
            minWordCount: 85,
            prompt: 'C. Writing (3): Write a paragraph of about (110) words about AI benefits.',
            placeholder: 'Topic sentence -> Healthcare/Education/Daily life benefits -> Human limits -> Closing...',
            hint: 'Include a clear topic sentence, give concrete benefits in healthcare, education, and daily life using Future Simple Passive, and close by emphasizing human guidance.',
            quickChips: ['Artificial Intelligence', 'will be used', 'healthcare', 'education', 'instant feedback', 'human errors', 'humans'],
            modelAnswer: EN_U3_L6_RUBRIC_PARA_AI.modelAnswer,
            localRequiredKeywords: EN_U3_L6_RUBRIC_PARA_AI.requiredConcepts,
            localKeywords: [
              'will be',
              'benefits|helpful|smart|faster|easier|efficient',
              'humans|emotions|limits|creativity|safe|safely',
            ],
          },
        },
        {
          id: 'en-t-u3-l6-s3-para-check',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'Self-Check Checklist — AI Benefits Paragraph (110 words)',
            items: [
              { id: 'u3l6-pc1', text: 'I wrote a clear topic sentence introducing AI benefits.' },
              { id: 'u3l6-pc2', text: 'I gave real examples from healthcare, education, and daily life.' },
              { id: 'u3l6-pc3', text: 'I used Future Simple Passive (will be + p.p.) and mentioned human limits/control.' },
              { id: 'u3l6-pc4', text: 'My paragraph is around 110 words (minimum accepted: 85 words).' },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u3-l6-s4',
      title: 'Self-Reflection & Closing Recall (ص ٥٤)',
      kind: 'closing',
      tiles: [
        {
          id: 'en-t-u3-l6-s4-info',
          type: 'imageTile',
          data: {
            src: 'english/u3/infographic-u3.png',
            alt: 'AI Horizons Infographic: Robot vs. AI, real-world AI benefits and limits, Future Simple Passive transformation steps, irregular participles, and email writing structure',
            caption: 'Unit 3 Visual Guide: Robot vs. AI Brain, Real-World Benefits & Limits, Future Simple Passive (will be + p.p.), and Formal Email Structure.',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'en-t-u3-l6-s4-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'Whiteboard Explainer (100% English): Unit 3 & Review 1 — Artificial Intelligence (8:13)',
            src: 'english/u3/video-u3.mp4',
            vttSrc: 'english/u3/video-u3.vtt',
            poster: 'english/u3/cover-u3.jpg',
            durationSec: 493,
            aspect: 'landscape',
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              "Welcome to today's explainer for Prep 3 Unit 3 and Review 1: AI & Human Resilience — what machines do best versus what humans do best.\n\n" +
              "Section 1: AI & Human Emotions. A robot is a physical machine following orders, while AI is the brain inside that learns using step-by-step algorithms. AI acts like a virtual artist or composer by spotting patterns, yet lacks real human feelings and care.\n\n" +
              "Section 2: Grammar — Future Simple Passive: object + will be / will not be + past participle (+ by agent), keeping the focus on the action and outcome.\n\n" +
              "Section 3: Story Chapter 3 — Facing Problems Together. When heavy rain destroyed new seedlings, Zeina modeled determination, securing local donations and building a better watering system.\n\n" +
              "Section 4: Writing a 90–110-word email to a friend in 4 steps using future simple passive alongside human rules for safe AI.\n\n" +
              "Section 5: Review 1 — Egypt Meets Tomorrow (New Administrative Capital, solar farms, and young innovators) plus the prefix 'dis-' (disappointed, disagree, dislike).",
          },
        },
        {
          id: 'en-t-u3-l6-s4-self',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'My Self-Reflection — Unit 3 (p. 54)',
            items: [
              { id: 'u3sr-1', text: 'Listening: I can find the main idea and specific details about AI in audio texts.' },
              { id: 'u3sr-2', text: 'Speaking: I can express expectations and share opinions about AI’s impact on jobs and education.' },
              { id: 'u3sr-3', text: 'Reading: I can understand new AI words from context and compare robots with humans.' },
              { id: 'u3sr-4', text: 'Writing & Language: I can write an email/paragraph about AI benefits using will be + p.p.' },
              { id: 'u3sr-5', text: 'Life Skills & Values: I can show determination, suggest solutions, and work with friends to solve problems.' },
            ],
          },
        },
        {
          id: 'en-t-u3-l6-s4-recall',
          type: 'reflectionRecall',
          data: {
            heading: 'العودة إلى إجابتك الافتتاحية في بداية الوحدة الثالثة',
            prompt: 'انظر إلى ما كتبته في الدرس الأول حول تفضيلك بين مساعدة الروبوت ومعلمك البشري:',
            reflectionKey: 'en-ref-u3-ai-opener',
            emptyFallbackText:
              'لم تحفظ إجابة افتتاحية في الدرس الأول؛ ويمكنك الآن صياغة جملة إنجليزية تلخّص كيف يعمل الإنسان والذكاء الاصطناعي معًا.',
            closingPrompt: 'بعد قراءة قصة سارة ونادر وحوار إيمان وعلي، كيف توازن اليوم بين فوائد الذكاء الاصطناعي ودور المعلم الإنسان؟',
          },
        },
      ],
    },
  ],
};
