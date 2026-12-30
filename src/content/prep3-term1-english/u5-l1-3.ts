import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  EN_U5_L1_FLASHCARDS,
  EN_U5_L2_FLASHCARDS,
  EN_U5_L3_FLASHCARDS,
} from './u5-flashcards';

// ---------------------------------------------------------------------------
// Unit 5 Lessons 1–3 Rubrics (Uncontracted canonical forms only)
// ---------------------------------------------------------------------------

export const EN_U5_L1_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u5-l1-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l1',
  sectionId: 'en-p3t1-u5-l1-s2',
  prompt: 'Ex 3 (1): What can designers create?',
  modelAnswer:
    'Designers create useful, easy-to-understand, and fun things such as buildings, phone apps, and daily schedules.',
  requiredConcepts: [
    'buildings|apps|app|schedules|schedule|easy to understand',
    'useful|fun|create|make',
  ],
  acceptedFormulas: [
    'Designers create buildings, phone apps, and daily schedules.',
    'They create things that are useful, easy to understand, and fun to use.',
  ],
  commonMisconceptions: [
    'Claiming designers only draw pictures or decorate clothes without solving real needs.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L1_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u5-l1-read-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l1',
  sectionId: 'en-p3t1-u5-l1-s2',
  prompt: 'Ex 3 (2): What is a "prototype"?',
  modelAnswer: 'A prototype is a simple model of a design used for testing.',
  requiredConcepts: ['simple model|model'],
  acceptedFormulas: [
    'A simple model of a design.',
    'A prototype is a simple model of a design used for testing.',
  ],
  commonMisconceptions: [
    'Confusing a prototype with the final expensive factory product.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L1_RUBRIC_Q3: QuestionRubric = {
  questionId: 'en-q-u5-l1-read-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l1',
  sectionId: 'en-p3t1-u5-l1-s2',
  prompt: 'Ex 3 (4): Besides style, what is important when designing a school backpack?',
  modelAnswer:
    'Comfort, weight, space, and safety are important when designing a school backpack.',
  requiredConcepts: ['comfort|weight|space|safety'],
  acceptedFormulas: [
    'Comfort, weight, space, and safety.',
    'Comfort, weight, space, and safety are important when designing a backpack.',
  ],
  commonMisconceptions: [
    'Saying only color and fashion matter when designing a school backpack.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L1_RUBRIC_EX5_1: QuestionRubric = {
  questionId: 'en-q-u5-l1-ex5-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l1',
  sectionId: 'en-p3t1-u5-l1-s3',
  prompt: 'Ex 5 (1): I value a strong ..... with my family.',
  modelAnswer: 'relationship',
  requiredConcepts: ['relationship'],
  acceptedFormulas: ['relationship', 'I value a strong relationship with my family.'],
  commonMisconceptions: ['Writing "schedule" or "comfort" instead of "relationship".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L1_RUBRIC_EX5_2: QuestionRubric = {
  questionId: 'en-q-u5-l1-ex5-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l1',
  sectionId: 'en-p3t1-u5-l1-s3',
  prompt: 'Ex 5 (2): We need to check the train ..... before we leave.',
  modelAnswer: 'schedule',
  requiredConcepts: ['schedule'],
  acceptedFormulas: ['schedule', 'We need to check the train schedule before we leave.'],
  commonMisconceptions: ['Writing "stylish" or "relationship" instead of "schedule".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L1_RUBRIC_EX5_3: QuestionRubric = {
  questionId: 'en-q-u5-l1-ex5-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l1',
  sectionId: 'en-p3t1-u5-l1-s3',
  prompt: 'Ex 5 (3): The old chair offered surprising ..... .',
  modelAnswer: 'comfort',
  requiredConcepts: ['comfort'],
  acceptedFormulas: ['comfort', 'The old chair offered surprising comfort.'],
  commonMisconceptions: ['Writing "schedule" instead of the noun "comfort".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L1_RUBRIC_EX5_4: QuestionRubric = {
  questionId: 'en-q-u5-l1-ex5-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l1',
  sectionId: 'en-p3t1-u5-l1-s3',
  prompt: 'Ex 5 (4): Her new outfit was very ..... and comfortable.',
  modelAnswer: 'stylish',
  requiredConcepts: ['stylish'],
  acceptedFormulas: ['stylish', 'Her new outfit was very stylish and comfortable.'],
  commonMisconceptions: ['Writing the noun "comfort" instead of the adjective "stylish".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L2_RUBRIC_EX3_1: QuestionRubric = {
  questionId: 'en-q-u5-l2-ex3-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l2',
  sectionId: 'en-p3t1-u5-l2-s2',
  prompt: 'Ex 3a (1): What was the main problem in Sarah’s design sprint?',
  modelAnswer:
    'The main problem was how to help students eat healthier lunches at school because healthy food takes too long to get.',
  requiredConcepts: ['healthy|healthier', 'lunch|lunches|food|long'],
  acceptedFormulas: [
    'Healthy food takes too long to get at school.',
    'How to help students eat healthier lunches at school.',
  ],
  commonMisconceptions: [
    'Saying students did not have any lunch break at school.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L2_RUBRIC_EX3_2: QuestionRubric = {
  questionId: 'en-q-u5-l2-ex3-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l2',
  sectionId: 'en-p3t1-u5-l2-s2',
  prompt: 'Ex 3a (2): Which solution did students prefer?',
  modelAnswer: 'They preferred the healthy food express line.',
  requiredConcepts: ['express line'],
  acceptedFormulas: [
    'express line',
    'a healthy food express line',
    'They preferred the healthy food express line.',
  ],
  commonMisconceptions: [
    'Saying learners preferred the mobile app or the robot chef.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L2_RUBRIC_EX3_3: QuestionRubric = {
  questionId: 'en-q-u5-l2-ex3-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l2',
  sectionId: 'en-p3t1-u5-l2-s2',
  prompt: 'Ex 3a (3): What was the crazy idea mentioned in the text?',
  modelAnswer: 'The crazy idea was a robot chef.',
  requiredConcepts: ['robot chef'],
  acceptedFormulas: ['a robot chef', 'The crazy idea was a robot chef.'],
  commonMisconceptions: [
    'Calling the healthy food express line or the cafeteria layout a crazy idea.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L2_RUBRIC_EX7_1: QuestionRubric = {
  questionId: 'en-q-u5-l2-ex7-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l2',
  sectionId: 'en-p3t1-u5-l2-s3',
  prompt: 'Ex 7 (1): ..... open the window. It is very cold outside.',
  modelAnswer: 'Do not',
  requiredConcepts: ['do not'],
  acceptedFormulas: [
    'Do not',
    "Don't",
    'Do not open the window.',
    "Don't open the window.",
  ],
  commonMisconceptions: [
    'Choosing "Isn\'t", "Aren\'t", "Haven\'t", or affirmative "Do" before a base verb command.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L2_RUBRIC_EX7_2: QuestionRubric = {
  questionId: 'en-q-u5-l2-ex7-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l2',
  sectionId: 'en-p3t1-u5-l2-s3',
  prompt: 'Ex 7 (2): Never ..... smoking. It is harmful.',
  modelAnswer: 'try',
  requiredConcepts: ['^try|never try'],
  acceptedFormulas: ['try', 'Never try smoking.'],
  commonMisconceptions: [
    'Using "tries", "trying", or "tried" instead of the base verb after "Never".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L2_RUBRIC_EX7_3: QuestionRubric = {
  questionId: 'en-q-u5-l2-ex7-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l2',
  sectionId: 'en-p3t1-u5-l2-s3',
  prompt: 'Ex 7 (3): Do not ..... afraid of cats. They are cute.',
  modelAnswer: 'be',
  requiredConcepts: ['^be|do not be'],
  acceptedFormulas: ['be', 'Do not be afraid of cats.', "Don't be afraid of cats."],
  commonMisconceptions: [
    'Using "is", "being", or "been" instead of the base verb "be" in a negative imperative.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L2_RUBRIC_EX8_1: QuestionRubric = {
  questionId: 'en-q-u5-l2-ex8-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l2',
  sectionId: 'en-p3t1-u5-l2-s3',
  prompt: 'Ex 8 (1): Correct the mistake: "Then, brainstorm the ideas. Next, test the prototypes."',
  modelAnswer: 'First, brainstorm the ideas. Next, test the prototypes.',
  requiredConcepts: ['first|firstly'],
  acceptedFormulas: [
    'First',
    'Firstly',
    'First, brainstorm the ideas. Next, test the prototypes.',
    'Firstly, brainstorm the ideas. Next, test the prototypes.',
  ],
  commonMisconceptions: [
    'Starting a sequence of steps with "Then" instead of "First" or "Firstly".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L2_RUBRIC_EX8_2: QuestionRubric = {
  questionId: 'en-q-u5-l2-ex8-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l2',
  sectionId: 'en-p3t1-u5-l2-s3',
  prompt: 'Ex 8 (2): Correct the mistake and rewrite starting with "Please, ...": "Please, to modify your prototypes."',
  modelAnswer: 'Please, modify your prototypes.',
  requiredConcepts: ['please modify'],
  acceptedFormulas: [
    'Please, modify your prototypes.',
    'Please modify your prototypes.',
  ],
  commonMisconceptions: [
    'Keeping "to" before the base verb "modify" in an imperative sentence.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L2_RUBRIC_EX8_3: QuestionRubric = {
  questionId: 'en-q-u5-l2-ex8-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l2',
  sectionId: 'en-p3t1-u5-l2-s3',
  prompt: 'Ex 8 (3): Correct the mistake: "Did not explore ideas from only one person or point of view."',
  modelAnswer: 'Do not explore ideas from only one person or point of view.',
  requiredConcepts: ['do not explore'],
  acceptedFormulas: [
    'Do not explore ideas from only one person or point of view.',
    "Don't explore ideas from only one person or point of view.",
  ],
  commonMisconceptions: [
    'Using past auxiliary "Did not" instead of present negative imperative "Do not" / "Don\'t".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L2_RUBRIC_EX8_4: QuestionRubric = {
  questionId: 'en-q-u5-l2-ex8-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l2',
  sectionId: 'en-p3t1-u5-l2-s3',
  prompt: 'Ex 8 (4): Correct the mistake: "In end, hard work leads to true success."',
  modelAnswer: 'Finally, hard work leads to true success.',
  requiredConcepts: ['finally|lastly|in conclusion|in the end'],
  acceptedFormulas: [
    'Finally, hard work leads to true success.',
    'Lastly, hard work leads to true success.',
    'In conclusion, hard work leads to true success.',
    'In the end, hard work leads to true success.',
  ],
  commonMisconceptions: [
    'Omitting "the" in "In the end" or failing to use a valid ending adverb like "Finally" or "In conclusion".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L2_RUBRIC_EX8_5: QuestionRubric = {
  questionId: 'en-q-u5-l2-ex8-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l2',
  sectionId: 'en-p3t1-u5-l2-s3',
  prompt: 'Ex 8 (5): Correct the mistake: "Eman, listens carefully to what I say."',
  modelAnswer: 'Eman, listen carefully to what I say.',
  requiredConcepts: ['eman listen'],
  acceptedFormulas: [
    'Eman, listen carefully.',
    'Eman, listen to your teacher.',
    'Eman, listen carefully to what I say.',
  ],
  commonMisconceptions: [
    'Adding "-s" to an imperative verb when addressing a single person by name.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L2_RUBRIC_EX8_6: QuestionRubric = {
  questionId: 'en-q-u5-l2-ex8-6',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l2',
  sectionId: 'en-p3t1-u5-l2-s3',
  prompt: 'Ex 8 (6): Correct the mistake: "Dessert is bad for me. Please, ever offer me any."',
  modelAnswer: 'Please, never offer me any.',
  requiredConcepts: ['never'],
  acceptedFormulas: [
    'never',
    'Please, never offer me any.',
    'Dessert is bad for me. Please, never offer me any.',
  ],
  commonMisconceptions: [
    'Leaving "ever" instead of "never" in a strong prohibition.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L3_RUBRIC_Q5: QuestionRubric = {
  questionId: 'en-q-u5-l3-read-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l3',
  sectionId: 'en-p3t1-u5-l3-s2',
  prompt: 'Ex (b) 5: What did Omar do to understand Karim better?',
  modelAnswer: 'He spent a day with Karim and watched him closely.',
  requiredConcepts: ['spent a day|spend a day|watched|watch'],
  acceptedFormulas: [
    'He spent a day with Karim.',
    'He spent a day with Karim and watched him closely.',
  ],
  commonMisconceptions: [
    'Saying Omar immediately started building a school map without observing Karim first.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L3_RUBRIC_Q6: QuestionRubric = {
  questionId: 'en-q-u5-l3-read-6',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l3',
  sectionId: 'en-p3t1-u5-l3-s2',
  prompt: 'Ex (b) 6: What ideas did Omar and his group create to help new students feel welcomed?',
  modelAnswer:
    'They created a Welcome Buddy plan, a school map for new students, and a break-time corner for newcomers.',
  requiredConcepts: ['welcome buddy|buddy|school map|map|corner'],
  acceptedFormulas: [
    'They created a Welcome Buddy plan, a school map, and a break-time corner.',
  ],
  commonMisconceptions: [
    'Ignoring the concrete designs Omar’s group made after observing Karim.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L1_3_RUBRICS: Record<string, QuestionRubric> = {
  [EN_U5_L1_RUBRIC_Q1.questionId]: EN_U5_L1_RUBRIC_Q1,
  [EN_U5_L1_RUBRIC_Q2.questionId]: EN_U5_L1_RUBRIC_Q2,
  [EN_U5_L1_RUBRIC_Q3.questionId]: EN_U5_L1_RUBRIC_Q3,
  [EN_U5_L1_RUBRIC_EX5_1.questionId]: EN_U5_L1_RUBRIC_EX5_1,
  [EN_U5_L1_RUBRIC_EX5_2.questionId]: EN_U5_L1_RUBRIC_EX5_2,
  [EN_U5_L1_RUBRIC_EX5_3.questionId]: EN_U5_L1_RUBRIC_EX5_3,
  [EN_U5_L1_RUBRIC_EX5_4.questionId]: EN_U5_L1_RUBRIC_EX5_4,
  [EN_U5_L2_RUBRIC_EX3_1.questionId]: EN_U5_L2_RUBRIC_EX3_1,
  [EN_U5_L2_RUBRIC_EX3_2.questionId]: EN_U5_L2_RUBRIC_EX3_2,
  [EN_U5_L2_RUBRIC_EX3_3.questionId]: EN_U5_L2_RUBRIC_EX3_3,
  [EN_U5_L2_RUBRIC_EX7_1.questionId]: EN_U5_L2_RUBRIC_EX7_1,
  [EN_U5_L2_RUBRIC_EX7_2.questionId]: EN_U5_L2_RUBRIC_EX7_2,
  [EN_U5_L2_RUBRIC_EX7_3.questionId]: EN_U5_L2_RUBRIC_EX7_3,
  [EN_U5_L2_RUBRIC_EX8_1.questionId]: EN_U5_L2_RUBRIC_EX8_1,
  [EN_U5_L2_RUBRIC_EX8_2.questionId]: EN_U5_L2_RUBRIC_EX8_2,
  [EN_U5_L2_RUBRIC_EX8_3.questionId]: EN_U5_L2_RUBRIC_EX8_3,
  [EN_U5_L2_RUBRIC_EX8_4.questionId]: EN_U5_L2_RUBRIC_EX8_4,
  [EN_U5_L2_RUBRIC_EX8_5.questionId]: EN_U5_L2_RUBRIC_EX8_5,
  [EN_U5_L2_RUBRIC_EX8_6.questionId]: EN_U5_L2_RUBRIC_EX8_6,
  [EN_U5_L3_RUBRIC_Q5.questionId]: EN_U5_L3_RUBRIC_Q5,
  [EN_U5_L3_RUBRIC_Q6.questionId]: EN_U5_L3_RUBRIC_Q6,
};

// ---------------------------------------------------------------------------
// Lesson 1: Think Like a Designer (pp. 72–74)
// ---------------------------------------------------------------------------

export const ENGLISH_U5_LESSON_1: LessonPack = {
  id: 'en-p3t1-u5-l1',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u5',
  order: 26,
  title: 'Lesson 1: Think Like a Designer',
  subtitle: 'الوحدة الخامسة: التفكير التصميمي وبناء النماذج الأولية وحل المشكلات اليومية (ص ٧٢–٧٤)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u5/cover-u5.jpg',
  summary:
    'يتعرّف المتعلم مفهوم التفكير التصميمي ودور المصممين في حل المشكلات اليومية مثل تصميم حقيبة المدرسة بالتركيز على الراحة والوزن والمساحة والأمان وبناء النماذج الأولية.',
  objectives: [
    'يشرح دور المصممين بوصفهم حلالين للمشكلات ومهارات الإبداع والاستماع والفضول المعرفي.',
    'يوضح أهمية اختبار النماذج الأولية (prototypes) والنظر من وجهات نظر متنوعة.',
    'يتقن مفردات stylish وcreativity وpoint of view وprototype وschedule وsolution.',
  ],
  prevLessonId: undefined,
  nextLessonId: 'en-p3t1-u5-l2',
  mediaAssets: ['english/u5/cover-u5.jpg'],
  flashcards: EN_U5_L1_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u5-l1-s1',
      title: 'مدخل الوحدة الخامسة وأهداف الدرس',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u5-l1-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Unit 5 · Lesson 1: Think Like a Designer',
            subtitle: 'Design Thinking, Prototypes & Problem Solving — كتاب الوزارة ص ٧٢–٧٤',
            badge: 'الدرس ١ من ٦',
            durationMin: 30,
            body: 'التصميم ليس مجرد رسم أشكال جميلة! في هذا الدرس نستكشف كيف يفكّر المصممون في احتياجات الناس ويختبرون نماذج أولية بسيطة لصنع حلول عملية.',
          },
        },
        {
          id: 'en-t-u5-l1-s1-reflect',
          type: 'shortAnswer',
          trackProgress: false,
          data: {
            dir: 'auto',
            ungraded: true,
            reflectionKey: 'en-ref-u5-design-opener',
            prompt:
              'سؤال تأمّلي (قبل قراءة الوحدة): تخيّل غرضًا تستخدمه يوميًا (مثل حقيبتك المدرسية أو جدولك اليومي أو مقصف المدرسة). ما المشكلة التي لاحظتَها فيه، وما التحسين البسيط الذي تقترحه لو كنتَ مصممًا؟ (سنعود إلى إجابتك في نهاية الدرس السادس)',
            placeholder: 'اكتب فكرتك المبدئية بالعربية أو بالإنجليزية في سطر أو سطرين...',
            hint: 'لا توجد إجابة خاطئة هنا؛ احتفظ بملاحظتك لتطوّرها بعد تعلّم خطوات التفكير التصميمي الخمس.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u5-l1-s2',
      title: 'Reading: Think Like a Designer (ص ٧٣)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u5-l1-s2-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Think Like a Designer',
            body: 'Designers are everyday **problem-solvers**. They create things that are useful, easy to understand, and fun to use. Whether it is a building, a phone app, or a daily **schedule**, a designer asks important questions like: "Who will use it?" "What do they need?" "How can I make it better?"\n\nGreat designers do not just draw pictures or make **stylish** objects; they explore ideas from different **points of view** and test simple models called **prototypes**. **Creativity**, listening, and curiosity are important skills in design. Designers think about the function of things and how people interact with them.\n\nFor example, designing a school backpack is not just about style. It is about comfort, weight, space, and safety. In the same way, a designer for life might help people organize their time or solve their problems.\n\nDesign thinking means caring about people and imagining better **solutions**. Anyone can be a designer—all you need is a creative mind and a need to improve the world around you.',
          },
        },
        {
          id: 'en-t-u5-l1-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 5 · Lesson 1 Official Glossary Flashcards',
            cards: EN_U5_L1_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u5-l1-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l1-read-1',
            localExactMode: 'english',
            prompt: 'Ex 3 (1): What can designers create?',
            placeholder: 'Name items designers produce from paragraph 1...',
            hint: 'Look at the first paragraph for concrete objects and mobile tools mentioned as creations.',
            modelAnswer: EN_U5_L1_RUBRIC_Q1.modelAnswer,
            localRequiredKeywords: EN_U5_L1_RUBRIC_Q1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l1-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l1-read-2',
            localExactMode: 'english',
            prompt: 'Ex 3 (2): What is a "prototype"?',
            placeholder: 'Define the early test version...',
            hint: 'Check paragraph 2 for the short definition explaining what designers test.',
            modelAnswer: EN_U5_L1_RUBRIC_Q2.modelAnswer,
            localRequiredKeywords: EN_U5_L1_RUBRIC_Q2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l1-s2-q3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l1-read-3',
            localExactMode: 'english',
            prompt: 'Ex 3 (4): Besides style, what is important when designing a school backpack?',
            placeholder: 'List four practical features...',
            hint: 'Read paragraph 3 for four functional qualities beyond appearance.',
            modelAnswer: EN_U5_L1_RUBRIC_Q3.modelAnswer,
            localRequiredKeywords: EN_U5_L1_RUBRIC_Q3.requiredConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u5-l1-s3',
      title: 'Vocabulary & Comprehension Checks (Ex 4–6, ص ٧٤)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u5-l1-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4: Write and match each word from Lesson 1 to its official definition.',
            pairs: [
              { id: 'u5l1-m1', left: 'stylish', right: 'attractive in a fashionable way' },
              { id: 'u5l1-m2', left: 'creativity', right: 'ability to make new ideas' },
              { id: 'u5l1-m3', left: 'point of view', right: 'a way of looking at something' },
              { id: 'u5l1-m4', left: 'prototype', right: 'a simple model of a design' },
              { id: 'u5l1-m5', left: 'schedule', right: 'a list of planned activities' },
              { id: 'u5l1-m6', left: 'solution', right: 'a way to solve a problem' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ جميع مفردات الدرس الأول الست كما وردت في ص ٧٤.',
              incorrect: 'راجع البطاقات التعليمية والكلمات البارزة في النص ثم أعد المحاولة.',
            },
          },
        },
        {
          id: 'en-t-u5-l1-s3-ex5-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l1-ex5-1',
            localExactMode: 'english',
            prompt: 'Ex 5 (1) [stylish – comfort – relationship – schedule]: I value a strong ..... with my family.',
            placeholder: 'Write one word from the box...',
            hint: 'Pick the noun from the list meaning a close family bond.',
            modelAnswer: EN_U5_L1_RUBRIC_EX5_1.modelAnswer,
            localRequiredKeywords: EN_U5_L1_RUBRIC_EX5_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l1-s3-ex5-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l1-ex5-2',
            localExactMode: 'english',
            prompt: 'Ex 5 (2) [stylish – comfort – relationship – schedule]: We need to check the train ..... before we leave.',
            placeholder: 'Write one word from the box...',
            hint: 'Pick the noun from the list meaning a departure timetable.',
            modelAnswer: EN_U5_L1_RUBRIC_EX5_2.modelAnswer,
            localRequiredKeywords: EN_U5_L1_RUBRIC_EX5_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l1-s3-ex5-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l1-ex5-3',
            localExactMode: 'english',
            prompt: 'Ex 5 (3) [stylish – comfort – relationship – schedule]: The old chair offered surprising ..... .',
            placeholder: 'Write one word from the box...',
            hint: 'Pick the noun from the list meaning physical ease when sitting.',
            modelAnswer: EN_U5_L1_RUBRIC_EX5_3.modelAnswer,
            localRequiredKeywords: EN_U5_L1_RUBRIC_EX5_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l1-s3-ex5-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l1-ex5-4',
            localExactMode: 'english',
            prompt: 'Ex 5 (4) [stylish – comfort – relationship – schedule]: Her new outfit was very ..... and comfortable.',
            placeholder: 'Write one word from the box...',
            hint: 'Pick the adjective from the list meaning fashionable and attractive.',
            modelAnswer: EN_U5_L1_RUBRIC_EX5_4.modelAnswer,
            localRequiredKeywords: EN_U5_L1_RUBRIC_EX5_4.requiredConcepts,
          },
        },
        // Inline MCQ key sequence starts: b, d
        {
          id: 'en-t-u5-l1-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L1 · Ex 3 (3) · ص ٧٣–٧٤',
            question: 'How do great designers explore ideas according to Lesson 1?',
            options: [
              { id: 'a', text: 'By copying old designs without asking questions', isCorrect: false, feedback: 'غير صحيح؛ يطرح المصممون أسئلة مهمة ويجربون أفكارًا جديدة بدل التقليد.' },
              { id: 'b', text: 'By exploring different points of view and testing prototypes', isCorrect: true, feedback: 'ممتاز! نصّت الفقرة الثانية على استكشاف وجهات نظر متنوعة واختبار نماذج أولية.' },
              { id: 'c', text: 'By focusing only on bright colors and expensive materials', isCorrect: false, feedback: 'غير صحيح؛ لا يقتصر التصميم على الشكل والمظهر بل يشمل الوظيفة وسهولة الاستخدام.' },
              { id: 'd', text: 'By working alone without listening to users', isCorrect: false, feedback: 'غير صحيح؛ الاستماع والفضول وفهم حاجات المستخدمين من أهم مهارات التصميم.' },
            ],
            explanation: 'ورد في ص ٧٣: يستكشف المصممون الأفكار من وجهات نظر متعددة ويختبرون نماذج أولية بسيطة.',
          },
        },
        {
          id: 'en-t-u5-l1-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L1 · Ex 6 · ص ٧٤',
            question: 'According to the classroom dialogue in Lesson 1, what does design thinking mean?',
            options: [
              { id: 'a', text: 'Drawing large architectural buildings on big charts', isCorrect: false, feedback: 'غير صحيح؛ التصميم المعماري مجرد مثال واحد ولا يعرّف التفكير التصميمي كله.' },
              { id: 'b', text: 'Buying fashionable items from crowded shopping malls', isCorrect: false, feedback: 'غير صحيح؛ الشراء لا يرتبط بالتفكير التصميمي الذي يعالج المشكلات اليومية.' },
              { id: 'c', text: 'Memorizing long pages of weekly train timetables', isCorrect: false, feedback: 'غير صحيح؛ حفظ المواعيد لا يعكس جوهر التفكير الإبداعي المتمحور حول الإنسان.' },
              { id: 'd', text: 'Caring about people and imagining better solutions', isCorrect: true, feedback: 'صحيح تمامًا! هذه هي العبارة الحرفية في خاتمة النص ونشاط Think-Pair-Share ص ٧٤.' },
            ],
            explanation: 'خاتمة النص ونشاط المحادثة (ص ٧٣–٧٤): التفكير التصميمي يعني الاهتمام بالناس وتخيل حلول أفضل.',
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 2: Dream It, Build It + Sequence Adverbs & Imperatives (pp. 75–76, 106)
// ---------------------------------------------------------------------------

export const ENGLISH_U5_LESSON_2: LessonPack = {
  id: 'en-p3t1-u5-l2',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u5',
  order: 27,
  title: 'Lesson 2: Dream It, Build It — Sequence Adverbs & Imperatives',
  subtitle: 'مدونة سارة لسباق التصميم في ٥ أيام (ص ١٠٦) · ظروف التسلسل (First, Next, Then, Finally) · صيغة الأمر الإيجابية والمنفية (ص ٧٥–٧٦)',
  durationMin: 45,
  contentVersion: 1,
  coverImage: 'english/u5/cover-u5.jpg',
  summary:
    'يتابع المتعلم مدونة سارة حول سباق التصميم ذي الأيام الخمسة لحل مشكلة بطء الغداء الصحي بالمدرسة، ثم يتدرج من القاعدة والجدول والمثال المستقل إلى ترتيب الخطوات وتصحيح أخطاء ظروف التسلسل وصيغة الأمر.',
  objectives: [
    'يحدد خطوات سباق التصميم الخمسي في مدونة سارة ومفردات practical وsprint وcrazy وideation.',
    'يرتب مراحل التصميم باستخدام ظروف التسلسل (First/Firstly, Next/Then/After that, Finally/Lastly/In conclusion).',
    'يكوّن جمل الأمر الإيجابية والمنفية (base verb / Don\'t + base verb / Never + base verb) ويصحح أخطاءها بدقة.',
  ],
  prevLessonId: 'en-p3t1-u5-l1',
  nextLessonId: 'en-p3t1-u5-l3',
  mediaAssets: [
    'english/u5/cover-u5.jpg',
    'english/u5/audio-u5-l2-ex2.mp3',
    'english/u5/audio-u5-l2-ex2.vtt',
  ],
  flashcards: EN_U5_L2_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u5-l2-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u5-l2-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 2: Dream It, Build It',
            subtitle: '5-Day Design Sprint · Sequence Adverbs & Imperatives — ص ٧٥–٧٦ و١٠٦',
            badge: 'الدرس ٢ من ٦',
            durationMin: 45,
            body: 'هل يمكن لفريق حل مشكلة حقيقية في خمسة أيام فقط؟ نستمع إلى تجربة سارة في سباق التصميم، ثم نتدرّب على تنظيم الخطوات بظروف التسلسل وتوجيه التعليمات بصيغة الأمر.',
          },
        },
        {
          id: 'en-t-u5-l2-s1-obj',
          type: 'checklist',
          data: {
            heading: 'أهداف الدرس الثاني',
            items: [
              { id: 'u5l2-o1', text: 'فهم مدونة سارة عن سباق التصميم في ٥ أيام (الأحد إلى الخميس) ومفردات sprint وideation وpractical وcrazy.' },
              { id: 'u5l2-o2', text: 'تنظيم أي خطوات عملية باستخدام ظروف التسلسل (First / Next / Then / After that / Finally).' },
              { id: 'u5l2-o3', text: 'إتقان صيغة الأمر الإيجابية بالمصدر المجرد، والمنفية بـ Don\'t / Do not أو Never.' },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u5-l2-s2',
      title: "Listening Script: Sarah's 5-Day Design Sprint Blog (ص ٧٥، ١٠٦)",
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u5-l2-s2-audio-ex2',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: "Ex 2 — Sarah's 5-Day Design Sprint Blog (1:02)",
            src: 'english/u5/audio-u5-l2-ex2.mp3',
            vttSrc: 'english/u5/audio-u5-l2-ex2.vtt',
            poster: 'english/u5/cover-u5.jpg',
            durationSec: 62,
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              'Hi, everyone! I’m Sarah, and I just finished an amazing design sprint. A design sprint is when a team solves a big problem in just five days. It sounds impossible, right? But it works!\n\n' +
              'On Sunday, we defined our problem and our challenge was: How might we help students eat healthier lunches at school? We interviewed 20 students and found that healthy food takes too long to get.\n\n' +
              'Monday was ideation day. We brainstormed over 50 ideas! Some were crazy, like a robot chef, but others were practical, like a healthy food express line.\n\n' +
              'On Tuesday and Wednesday, we built prototypes. We created a simple app design and a new cafeteria layout. Nothing fancy, just enough to test our ideas.\n\n' +
              'Finally, on Thursday, we tested with real students. They loved the express line idea but weren’t interested in the app. Now we know what to build next! The best part about design thinking was when we solved a real problem in just five days by putting students first.',
          },
        },
        {
          id: 'en-t-u5-l2-s2-script',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'النص المكتوب لتسجيل الاستماع — للمراجعة بعد الاستماع',
            openMode: 'multiple',
            items: [
              {
                id: 'u5l2-aud-1',
                title: "Ex 2 — Sarah's 5-Day Design Sprint Blog (p. 106)",
                body: '“Hi, everyone! I’m Sarah, and I just finished an amazing design sprint. A design sprint is when a team solves a big problem in just five days. It sounds impossible, right? But it works!\n\nOn **Sunday**, we defined our problem and our challenge was: How might we help students eat healthier lunches at school? We interviewed 20 students and found that healthy food takes too long to get.\n\n**Monday** was ideation day. We brainstormed over 50 ideas! Some were crazy, like a robot chef, but others were practical, like a healthy food express line.\n\nOn **Tuesday and Wednesday**, we built prototypes. We created a simple app design and a new cafeteria layout. Nothing fancy, just enough to test our ideas.\n\nFinally, on **Thursday**, we tested with real students. They loved the express line idea but weren’t interested in the app. Now we know what to build next!\n\nThe best part about design thinking was when we solved a real problem in just five days by putting students first.”',
              },
            ],
          },
        },
        {
          id: 'en-t-u5-l2-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 5 · Lesson 2 Official Glossary Flashcards',
            cards: EN_U5_L2_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u5-l2-s2-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 2: Match the words in column A to their meanings in column B.',
            pairs: [
              { id: 'u5l2-m1', left: 'practical', right: 'effective or suitable' },
              { id: 'u5l2-m2', left: 'sprint', right: 'a process of solving complex problems' },
              { id: 'u5l2-m3', left: 'crazy', right: 'very unusual' },
              { id: 'u5l2-m4', left: 'ideation', right: 'brainstorming or coming up with ideas' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ مفردات مدونة سارة الأربع بدقة تامة وفق ص ٧٥.',
              incorrect: 'راجع البطاقات التعليمية ونص الاستماع ثم أعد المطابقة.',
            },
          },
        },
        {
          id: 'en-t-u5-l2-s2-ex3-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l2-ex3-1',
            localExactMode: 'english',
            prompt: "Ex 3a (1): What was the main problem in Sarah's design sprint?",
            placeholder: 'Summarize the school challenge...',
            hint: 'Listen to Sunday in the blog to explain what took too much time in the cafeteria.',
            modelAnswer: EN_U5_L2_RUBRIC_EX3_1.modelAnswer,
            localRequiredKeywords: EN_U5_L2_RUBRIC_EX3_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l2-s2-ex3-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l2-ex3-2',
            localExactMode: 'english',
            prompt: 'Ex 3a (2): Which solution did students prefer?',
            placeholder: 'Name the winning canteen solution...',
            hint: 'Check Thursday for the fast cafeteria queue idea learners preferred over the app.',
            modelAnswer: EN_U5_L2_RUBRIC_EX3_2.modelAnswer,
            localRequiredKeywords: EN_U5_L2_RUBRIC_EX3_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l2-s2-ex3-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l2-ex3-3',
            localExactMode: 'english',
            prompt: 'Ex 3a (3): What was the crazy idea mentioned in the text?',
            placeholder: 'Name the unusual kitchen idea...',
            hint: 'Check Monday for the wild automated cook mentioned as an example.',
            modelAnswer: EN_U5_L2_RUBRIC_EX3_3.modelAnswer,
            localRequiredKeywords: EN_U5_L2_RUBRIC_EX3_3.requiredConcepts,
          },
        },
        // Inline MCQ key sequence continues: a, c
        {
          id: 'en-t-u5-l2-s2-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L2 · Ex 3b (1) · ص ٧٥، ١٠٦',
            question: 'True or False from Sarah’s blog: "Students brainstormed over 50 ideas on Monday."',
            options: [
              { id: 'a', text: 'True — They brainstormed over 50 ideas on Monday', isCorrect: true, feedback: 'ممتاز! قالت سارة حرفيًا: "Monday was ideation day. We brainstormed over 50 ideas!"' },
              { id: 'b', text: 'False — They only wrote two ideas on Tuesday', isCorrect: false, feedback: 'غير صحيح؛ يوم الثلاثاء كان لبناء النماذج الأولية بعد توليد أكثر من ٥٠ فكرة الإثنين.' },
              { id: 'c', text: 'False — They skipped ideation and copied an app', isCorrect: false, feedback: 'غير صحيح؛ خصّصوا يوم الإثنين كاملًا للعصف الذهني وتوليد الأفكار المتنوعة.' },
              { id: 'd', text: 'False — Only the teacher gave one final idea', isCorrect: false, feedback: 'غير صحيح؛ شارك الفريق كله في طرح أفكار غريبة وعملية تجاوزت ٥٠ فكرة.' },
            ],
            explanation: 'جاء في نص الاستماع (ص ١٠٦): "Monday was ideation day. We brainstormed over 50 ideas!"',
          },
        },
        {
          id: 'en-t-u5-l2-s2-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L2 · Ex 3b (2–3) · ص ٧٥، ١٠٦',
            question: 'Which statement accurately matches the end of Sarah’s 5-day Design Sprint?',
            options: [
              { id: 'a', text: 'They never tested any prototype with learners', isCorrect: false, feedback: 'غير صحيح؛ اختبروا النماذج مع المتعلمين يوم الخميس كما ورد في النص.' },
              { id: 'b', text: 'Solving real problems in five days is impossible', isCorrect: false, feedback: 'غير صحيح؛ أثبتت سارة أن حل مشكلة حقيقية في ٥ أيام ممكن عندما نضع المستخدمين أولًا.' },
              { id: 'c', text: 'Real learners tested and loved the express line', isCorrect: true, feedback: 'صحيح تمامًا! اختبروا النماذج الخميس واكتشفوا أن المستخدمين أحبّوا المسار السريع.' },
              { id: 'd', text: 'Learners rejected healthy lunches and chose snacks', isCorrect: false, feedback: 'غير صحيح؛ أرادوا الطعام الصحي لكن المشكلة كانت طول وقت الحصول عليه.' },
            ],
            explanation: 'أكّدت سارة يوم الخميس (ص ١٠٦) نجاح الاختبار العملي مع المستخدمين وإمكانية حل المشكلات الواقعية.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u5-l2-s3',
      title: 'Language in Use: Sequence Adverbs & Imperatives (ص ٧٥–٧٦)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u5-l2-s3-tip1',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Tip (1) — Sequence Adverbs (p. 75)',
            body: 'Sequence adverbs help us organize the steps in a process clearly:\n- **First,** / **Firstly,** -> To begin with\n- **Next,** / **Then,** / **After that,** -> Following this\n- **Finally,** / **Lastly,** / **In conclusion,** -> To end',
          },
        },
        {
          id: 'en-t-u5-l2-s3-tip2',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Tip (2) — Imperatives (p. 76)',
            body: 'Imperatives are commands or instructions we give to others:\n- **Positive Imperatives** (tell someone to do something): Use the **base verb** (without *to*, *-s*, *-ed*, or *-ing*). Example: ***Brainstorm** as many ideas as possible.*\n- **Negative Imperatives** (tell someone NOT to do something): Use **Don’t / Do not + base verb**. Example: ***Don’t judge** ideas during brainstorming.*\n- **Strong Prohibition**: Use **Never + base verb** instead of *Don’t*. Example: ***Never waste** your time.*',
          },
        },
        {
          id: 'en-t-u5-l2-s3-seq-table',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Sequence Adverbs Summary Table (p. 75)',
            headers: ['Stage', 'Sequence Adverbs', 'Meaning', 'Example'],
            rows: [
              ['Beginning', 'First, / Firstly,', 'To begin with', 'First, listen carefully to users.'],
              ['Middle', 'Next, / Then, / After that,', 'Following this', 'Next, sketch a quick paper model.'],
              ['Ending', 'Finally, / Lastly, / In conclusion,', 'To end', 'Finally, improve your final model.'],
            ],
            highlightColumn: 1,
          },
        },
        {
          id: 'en-t-u5-l2-s3-imp-table',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Imperatives Summary Table (p. 76)',
            headers: ['Imperative Type', 'Structure Rule', 'Function', 'Example'],
            rows: [
              ['Positive Imperative', 'Base verb (+ object)', 'Give an instruction or request', 'Brainstorm as many ideas as possible.'],
              ['Negative Imperative', 'Do not / Don’t + base verb', 'Tell someone not to do something', 'Don’t judge ideas during brainstorming.'],
              ['Strong Prohibition', 'Never + base verb', 'Give a powerful warning or rule', 'Never waste your time.'],
            ],
            highlightColumn: 1,
          },
        },
        {
          id: 'en-t-u5-l2-s3-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مثال محلول مستقل: ترتيب الخطوات وتصحيح جملة الأمر',
            problem:
              'Case A (Ordering steps to make a paper bookmark): "Draw the pattern. / Cut the cardboard. / Fold the corner."  |  Case B (Fix the command mistake): "No forget to check your ruler before cutting."',
            steps: [
              {
                id: 'u5l2-w1',
                label: 'الخطوة ١: رتّب المراحل الثلاث بظروف تسلسل واضحة (بداية -> وسط -> نهاية)',
                formula: 'First, draw the pattern. Next, cut the cardboard. Finally, fold the corner.',
                justification: 'نبدأ بـ First أو Firstly، ونتابع في المنتصف بـ Next أو Then، ونختم بـ Finally.',
              },
              {
                id: 'u5l2-w2',
                label: 'الخطوة ٢: افحص أداة النهي والفعل في الحالة B',
                formula: 'No forget -> Do not forget / Never forget',
                justification: 'لا نستخدم كلمة "No" قبل الفعل في الأمر المنفي؛ نستخدم Do not / Don\'t أو Never متبوعة بالمصدر المجرد.',
              },
              {
                id: 'u5l2-w3',
                label: 'الخطوة ٣: أعد كتابة الجملة بصيغة الأمر الصحيحة',
                formula: 'Do not forget to check your ruler before cutting.',
                justification: 'ظل الفعل الرئيسي (forget) في المصدر المجرد مباشرة بعد Do not.',
              },
            ],
            finalAnswer:
              'First, draw the pattern. Next, cut the cardboard. Finally, fold the corner.  |  Do not forget to check your ruler before cutting.',
          },
        },
        {
          id: 'en-t-u5-l2-s3-order',
          type: 'orderFlowBuilder',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            prompt: 'Ex 6: Put the five design thinking steps in logical order using sequence adverbs.',
            items: [
              { id: 'u5o-1', label: 'First, identify the problem by talking to users.' },
              { id: 'u5o-2', label: 'Next, define the problem clearly.' },
              { id: 'u5o-3', label: 'Then, brainstorm many different solutions.' },
              { id: 'u5o-4', label: 'After that, build a simple prototype to test.' },
              { id: 'u5o-5', label: 'Finally, test the prototype with real users.' },
            ],
            correctOrder: ['u5o-1', 'u5o-2', 'u5o-3', 'u5o-4', 'u5o-5'],
            feedback: {
              correct: 'ممتاز يا متعلم! رتّبت مراحل التفكير التصميمي الخمس بدقة: فهم المستخدم -> تعريف المشكلة -> العصف الذهني -> بناء النموذج -> الاختبار.',
              incorrect: 'تذكّر التسلسل المنطقي: نبدأ بفهم المستخدم وتحديد المشكلة، ثم العصف الذهني، ثم بناء النموذج، وأخيرًا الاختبار.',
            },
          },
        },
        {
          id: 'en-t-u5-l2-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Sort each phrase or sentence into Sequence Adverbs, Positive Imperatives, or Negative Prohibitions.',
            buckets: [
              { id: 'seq', label: 'Sequence Adverbs' },
              { id: 'pos', label: 'Positive Imperatives' },
              { id: 'neg', label: 'Negative Imperatives / Prohibitions' },
            ],
            items: [
              { id: 'u5s-1', text: 'First, / Next, / Finally,', bucketId: 'seq' },
              { id: 'u5s-2', text: 'Sketch a clear model.', bucketId: 'pos' },
              { id: 'u5s-3', text: 'Don’t rush your teamwork.', bucketId: 'neg' },
              { id: 'u5s-4', text: 'Never ignore user feedback.', bucketId: 'neg' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! ميّزتَ بوضوح بين ظروف التسلسل وصيغ الأمر الإيجابية والمنفية.',
              incorrect: 'تذكّر: First/Next/Finally لترتيب الخطوات، والمصدر المجرد للأمر الإيجابي، وDon’t/Never للمنع.',
            },
          },
        },
        {
          id: 'en-t-u5-l2-s3-bug',
          type: 'spotBug',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            title: 'Spot the Imperative Mistake!',
            prompt: 'Select the sentence that contains an imperative grammar mistake:',
            items: [
              { id: 'u5b-1', text: 'First, ask users what challenges they face.', wrongFeedback: 'هذه الجملة صحيحة تمامًا: ظرف تسلسل + فعل أمر مجرد (ask).' },
              { id: 'u5b-2', text: 'Never give up when a prototype fails.', wrongFeedback: 'هذه الجملة صحيحة تمامًا: Never + المصدر المجرد (give up).' },
              { id: 'u5b-3', text: 'Didn’t forget to write down every good idea.', wrongFeedback: '' },
              { id: 'u5b-4', text: 'Please, keep your design notes neat and clear.', wrongFeedback: 'هذه الجملة صحيحة تمامًا: Please + المصدر المجرد (keep).' },
            ],
            bugItemId: 'u5b-3',
            fixedLine: 'Do not forget to write down every good idea.',
            fixExplanation: 'نستخدم في الأمر المنفي "Do not" أو "Don’t" قبل المصدر المجرد، ولا نستخدم الفعل المساعد الماضي "Didn’t".',
          },
        },
        // Inline MCQ key sequence continues: d, a
        {
          id: 'en-t-u5-l2-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L2 · Tip (1) · ص ٧٥',
            question: '....., test your prototype with real users before presenting the final design.',
            options: [
              { id: 'a', text: 'Firstly', isCorrect: false, feedback: 'غير صحيح؛ Firstly تأتي لافتتاح الخطوة الأولى وليس قبل عرض التصميم النهائي.' },
              { id: 'b', text: 'At start', isCorrect: false, feedback: 'غير صحيح؛ هذه الصياغة غير دقيقة ولا تعبّر عن مرحلة الختام.' },
              { id: 'c', text: 'Begin with', isCorrect: false, feedback: 'غير صحيح؛ التعبير الصحيح للبداية To begin with، كما أن الجملة تصف الخطوة الأخيرة.' },
              { id: 'd', text: 'Finally', isCorrect: true, feedback: 'ممتاز! نستخدم Finally للاختبار الأخير قبل عرض التصميم النهائي.' },
            ],
            explanation: 'اختبار النموذج قبل العرض النهائي خطوة ختامية، لذا تناسبه كلمة Finally.',
          },
        },
        {
          id: 'en-t-u5-l2-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L2 · Tip (2) · ص ٧٦',
            question: '..... loud music while others are trying to study in the library.',
            options: [
              { id: 'a', text: 'Do not play', isCorrect: true, feedback: 'أحسنت! الأمر المنفي الصحيح يتكون من Do not + المصدر المجرد (play).' },
              { id: 'b', text: 'Not playing', isCorrect: false, feedback: 'غير صحيح؛ صيغة -ing المسبوقة بـ Not لا تشكل جملة أمر صحيحة.' },
              { id: 'c', text: 'Do not to play', isCorrect: false, feedback: 'غير صحيح؛ لا نضع كلمة to بين Do not والفعل الأساسي.' },
              { id: 'd', text: 'Does not play', isCorrect: false, feedback: 'غير صحيح؛ لا نستخدم Does not في جملة الأمر المخاطَب أبدًا.' },
            ],
            explanation: 'القاعدة في Tip (2) ص ٧٦: يتكوّن الأمر المنفي من Do not / Don’t + المصدر المجرد بلا to.',
          },
        },
        {
          id: 'en-t-u5-l2-s3-ex7-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l2-ex7-1',
            localExactMode: 'english',
            prompt: 'Ex 7 (1): ..... open the window. It is very cold outside.',
            placeholder: 'Write the negative imperative auxiliary...',
            hint: 'Use the standard command negation phrase before the base verb.',
            modelAnswer: EN_U5_L2_RUBRIC_EX7_1.modelAnswer,
            localRequiredKeywords: EN_U5_L2_RUBRIC_EX7_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l2-s3-ex7-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l2-ex7-2',
            localExactMode: 'english',
            prompt: 'Ex 7 (2): Never ..... smoking. It is harmful.',
            placeholder: 'Write the verb form...',
            hint: 'After a strong prohibition word, keep the base form of the verb (without -s, -ing, or -ed).',
            modelAnswer: EN_U5_L2_RUBRIC_EX7_2.modelAnswer,
            localRequiredKeywords: EN_U5_L2_RUBRIC_EX7_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l2-s3-ex7-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l2-ex7-3',
            localExactMode: 'english',
            prompt: 'Ex 7 (3): Do not ..... afraid of cats. They are cute.',
            placeholder: 'Write the verb form...',
            hint: 'After a negative command starter, use the plain infinitive linking verb.',
            modelAnswer: EN_U5_L2_RUBRIC_EX7_3.modelAnswer,
            localRequiredKeywords: EN_U5_L2_RUBRIC_EX7_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l2-s3-ex8-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l2-ex8-1',
            localExactMode: 'english',
            prompt: 'Ex 8 (1): Find and correct the mistake: "Then, brainstorm the ideas. Next, test the prototypes."',
            placeholder: 'Write the corrected sentence...',
            hint: 'Replace the middle transition word at the start with an opening sequence adverb.',
            modelAnswer: EN_U5_L2_RUBRIC_EX8_1.modelAnswer,
            localRequiredKeywords: EN_U5_L2_RUBRIC_EX8_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l2-s3-ex8-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l2-ex8-2',
            localExactMode: 'english',
            prompt: 'Ex 8 (2): Correct the mistake and rewrite starting with "Please, ...": "Please, to modify your prototypes."',
            placeholder: 'Rewrite the sentence starting with Please...',
            hint: 'Remove the infinitive marker before the main verb so it stays a direct command.',
            modelAnswer: EN_U5_L2_RUBRIC_EX8_2.modelAnswer,
            localRequiredKeywords: EN_U5_L2_RUBRIC_EX8_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l2-s3-ex8-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l2-ex8-3',
            localExactMode: 'english',
            prompt: 'Ex 8 (3): Correct the mistake: "Did not explore ideas from only one person or point of view."',
            placeholder: 'Write the corrected negative command...',
            hint: 'Change the past-tense negative helper at the beginning into a present negative command.',
            modelAnswer: EN_U5_L2_RUBRIC_EX8_3.modelAnswer,
            localRequiredKeywords: EN_U5_L2_RUBRIC_EX8_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l2-s3-ex8-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l2-ex8-4',
            localExactMode: 'english',
            prompt: 'Ex 8 (4): Correct the mistake: "In end, hard work leads to true success."',
            placeholder: 'Write the corrected closing sentence...',
            hint: 'Replace the broken phrase at the start with a standard closing sequence expression from Tip 1.',
            modelAnswer: EN_U5_L2_RUBRIC_EX8_4.modelAnswer,
            localRequiredKeywords: EN_U5_L2_RUBRIC_EX8_4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l2-s3-ex8-5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l2-ex8-5',
            localExactMode: 'english',
            prompt: 'Ex 8 (5): Correct the mistake: "Eman, listens carefully to what I say."',
            placeholder: 'Write the corrected sentence...',
            hint: 'Remove the third-person ending from the verb to form a direct command.',
            modelAnswer: EN_U5_L2_RUBRIC_EX8_5.modelAnswer,
            localRequiredKeywords: EN_U5_L2_RUBRIC_EX8_5.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l2-s3-ex8-6',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l2-ex8-6',
            localExactMode: 'english',
            prompt: 'Ex 8 (6): Correct the mistake: "Dessert is bad for me. Please, ever offer me any."',
            placeholder: 'Write the corrected prohibition sentence...',
            hint: 'Replace the positive adverb before offer with the strong prohibition word from Tip 2.',
            modelAnswer: EN_U5_L2_RUBRIC_EX8_6.modelAnswer,
            localRequiredKeywords: EN_U5_L2_RUBRIC_EX8_6.requiredConcepts,
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 3: See through Their Eyes (p. 77)
// ---------------------------------------------------------------------------

export const ENGLISH_U5_LESSON_3: LessonPack = {
  id: 'en-p3t1-u5-l3',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u5',
  order: 28,
  title: 'Lesson 3: See through Their Eyes',
  subtitle: 'قصة عمر وكريم وتصميم مبادرة «Welcome Buddy» انطلاقًا من التعاطف الإنساني (ص ٧٧)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'english/u5/cover-u5.jpg',
  summary:
    'يقرأ المتعلم قصة عمر الذي طلب منه معلمه أن «يرى بعيون الآخرين» قبل ابتكار حل، فقضى يومًا مع الزميل الجديد كريم وصمم مبادرة Welcome Buddy وخريطة المدرسة وركن الفسحة.',
  objectives: [
    'يشرح أهمية التعاطف وملاحظة المستخدمين الحقيقيين بوصفها أولى خطوات التصميم الناجح.',
    'يحدد الحلول الثلاثة التي صممها فريق عمر لمساعدة المنضمين الجدد للمدرسة.',
    'يتقن مفردات buddy وempathy وconfused من القاموس الرسمي.',
  ],
  prevLessonId: 'en-p3t1-u5-l2',
  nextLessonId: 'en-p3t1-u5-l4',
  mediaAssets: ['english/u5/cover-u5.jpg'],
  flashcards: EN_U5_L3_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u5-l3-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u5-l3-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 3: See through Their Eyes',
            subtitle: 'Empathy & the "Welcome Buddy" Design — ص ٧٧',
            badge: 'الدرس ٣ من ٦',
            durationMin: 25,
            body: 'التصميم الجيد يبدأ بالبشر ومشاعرهم الحقيقية! نتعرّف كيف فهم عمر مشاعر الزميل الجديد كريم ليصنع مع فريقه تجربة ترحيبية مريحة للجميع.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u5-l3-s2',
      title: 'Reading & Comprehension: See through Their Eyes (ص ٧٧)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u5-l3-s2-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'See through Their Eyes',
            body: 'Omar loved designing things. One day, his teacher gave the class a challenge: “How can we make life easier for new students at school?” Omar had a few ideas, but his teacher stopped him. “First, see through their eyes,” she said. “You need to understand how they feel.”\n\nSo Omar spent a day with a new student named Karim. He watched Karim closely. Karim didn’t talk much. He looked **confused** and nervous. He didn’t know where to sit or what to do during the break. Omar felt sorry. He remembered how hard it was when he was new.\n\nLater, Omar and his group wrote down everything they noticed. Then they brainstormed ideas. They created a “Welcome **Buddy**” plan, a school map for new students, and a break-time corner for newcomers.\n\nWhen they tested the idea, the new students smiled and felt more relaxed. Omar learned something important: **Good design starts with real people—and real feelings.**',
          },
        },
        {
          id: 'en-t-u5-l3-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 5 · Lesson 3 Official Glossary Flashcards',
            cards: EN_U5_L3_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        // Inline MCQ key sequence continues: b, c, a, d
        {
          id: 'en-t-u5-l3-s2-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L3 · Ex (a) 1 · ص ٧٧',
            question: '1. What was Omar’s challenge?',
            options: [
              { id: 'a', text: 'To make the break time longer', isCorrect: false, feedback: 'غير صحيح؛ لم يكن التحدي إطالة مدة الفسحة بل تسهيل اندماج المنضمين الجدد.' },
              { id: 'b', text: 'To help new students feel welcome', isCorrect: true, feedback: 'ممتاز! هذا هو التحدي الذي طرحته المعلمة: كيف نجعل الحياة أسهل للملتحقين الجدد.' },
              { id: 'c', text: 'To draw a school map', isCorrect: false, feedback: 'غير صحيح؛ رسم خريطة المدرسة كان أحد الحلول الناتجة عن العصف الذهني لا التحدي نفسه.' },
              { id: 'd', text: 'To ask new students questions', isCorrect: false, feedback: 'غير صحيح؛ التحدي الأوسع هو تيسير حياتهم وإشعارهم بالترحيب والاطمئنان.' },
            ],
            explanation: 'بدأت القصة (ص ٧٧) بسؤال المعلمة: "How can we make life easier for new students at school?"',
          },
        },
        {
          id: 'en-t-u5-l3-s2-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L3 · Ex (a) 2 · ص ٧٧',
            question: '2. What did Omar do first?',
            options: [
              { id: 'a', text: 'He started designing solutions.', isCorrect: false, feedback: 'غير صحيح؛ أوقفته المعلمة قبل أن يبدأ بتصميم الحلول ليلاحظ مشاعر المستخدمين أولًا.' },
              { id: 'b', text: 'He asked the teacher.', isCorrect: false, feedback: 'غير صحيح؛ المعلمة هي التي وجّهته لقضاء يوم مع زميل جديد لفهم مشاعره.' },
              { id: 'c', text: 'He spent time with a new student.', isCorrect: true, feedback: 'أحسنت! قضى عمر يومًا كاملًا مع كريم وراقبه عن قرب ليفهم تجربته.' },
              { id: 'd', text: 'He started talking to his friends.', isCorrect: false, feedback: 'غير صحيح؛ اجتمع بمجموعته لاحقًا لتدوين الملاحظات وتوليد الأفكار بعد مرافقة كريم.' },
            ],
            explanation: 'نصّ النص (ص ٧٧): "So Omar spent a day with a new student named Karim."',
          },
        },
        {
          id: 'en-t-u5-l3-s2-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L3 · Ex (a) 3 · ص ٧٧',
            question: '3. How did Karim feel?',
            options: [
              { id: 'a', text: 'Nervous and confused', isCorrect: true, feedback: 'صحيح تمامًا! وردت الصفتان حرفيًا في النص: "He looked confused and nervous."' },
              { id: 'b', text: 'Confident', isCorrect: false, feedback: 'غير صحيح؛ لم يكن كريم واثقًا في يومه الأول بل احتاج إلى دليل ومساعدة.' },
              { id: 'c', text: 'Excited', isCorrect: false, feedback: 'غير صحيح؛ لم يشعر بالحماس بل بالارتباك والقلق لأنه لم يعرف أين يجلس.' },
              { id: 'd', text: 'Angry and curious', isCorrect: false, feedback: 'غير صحيح؛ لم يذكر النص أنه غاضب بل مرتبك ومتوتر.' },
            ],
            explanation: 'تصف الفقرة الثانية مشاعر كريم بوضوح: "He looked confused and nervous."',
          },
        },
        {
          id: 'en-t-u5-l3-s2-mcq4',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L3 · Ex (a) 4 · ص ٧٧',
            question: '4. What did Omar learn at the end?',
            options: [
              { id: 'a', text: 'Design is hard for some people.', isCorrect: false, feedback: 'غير صحيح؛ لم تركز الخاتمة على صعوبة التصميم بل على نقطة بدايته الإنسانية.' },
              { id: 'b', text: 'People do not want help.', isCorrect: false, feedback: 'غير صحيح؛ ابتسم المنضمون الجدد وارتاحوا عندما وجدوا دعمًا وديًا.' },
              { id: 'c', text: 'We cannot design solutions.', isCorrect: false, feedback: 'غير صحيح؛ استطاع الفريق تصميم ثلاثة حلول عملية ناجحة.' },
              { id: 'd', text: 'Good design starts with real people.', isCorrect: true, feedback: 'ممتاز! هذا هو الدرس الذهبي في السطر الأخير: "Good design starts with real people—and real feelings."' },
            ],
            explanation: 'تعلم عمر في النهاية (ص ٧٧) أن التصميم الجيد يبدأ من البشر الحقيقيين ومشاعرهم.',
          },
        },
        {
          id: 'en-t-u5-l3-s2-q5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l3-read-5',
            localExactMode: 'english',
            prompt: 'Ex (b) 5: What did Omar do to understand Karim better?',
            placeholder: 'Describe what Omar did...',
            hint: 'Check paragraph 2 for how Omar observed the newcomer closely all day.',
            modelAnswer: EN_U5_L3_RUBRIC_Q5.modelAnswer,
            localRequiredKeywords: EN_U5_L3_RUBRIC_Q5.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l3-s2-q6',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l3-read-6',
            localExactMode: 'english',
            prompt: 'Ex (b) 6: What ideas did Omar and his group create to help new students feel welcomed?',
            placeholder: 'Mention at least one welcoming idea...',
            hint: 'Look at paragraph 3 for the three practical newcomer supports designed by the group.',
            modelAnswer: EN_U5_L3_RUBRIC_Q6.modelAnswer,
            localRequiredKeywords: EN_U5_L3_RUBRIC_Q6.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l3-s2-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Match each action from Omar’s story to its Design Thinking stage.',
            buckets: [
              { id: 'empathize', label: 'Empathize & Define' },
              { id: 'create', label: 'Ideate & Prototype' },
              { id: 'test', label: 'Test' },
            ],
            items: [
              { id: 'u5l3-s1', text: 'Spent a day watching Karim and noting where he felt confused', bucketId: 'empathize' },
              { id: 'u5l3-s2', text: 'Brainstormed ideas and created the Welcome Buddy plan and school map', bucketId: 'create' },
              { id: 'u5l3-s3', text: 'Built a break-time corner for newcomers', bucketId: 'create' },
              { id: 'u5l3-s4', text: 'Tried the plan with new learners and saw them smile and relax', bucketId: 'test' },
            ],
            feedback: {
              correct: 'رائع يا متعلم! ربطتَ أحداث القصة بمراحل التفكير التصميمي بدقة.',
              incorrect: 'ابدأ بمراقبة كريم وفهم شعوره (التعاطف والتعريف)، ثم ابتكار الخطة والخريطة، ثم اختبارها.',
            },
          },
        },
      ],
    },
  ],
};
