import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  EN_U6_L1_FLASHCARDS,
  EN_U6_L2_FLASHCARDS,
  EN_U6_L3_FLASHCARDS,
} from './u6-flashcards';

// ---------------------------------------------------------------------------
// Unit 6 Lessons 1–3 Rubrics (Uncontracted canonical forms only)
// ---------------------------------------------------------------------------

export const EN_U6_L1_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u6-l1-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l1',
  sectionId: 'en-p3t1-u6-l1-s2',
  prompt: 'Ex 3 (1): What is the benefit of reading stories?',
  modelAnswer:
    'Reading stories improves how we think, builds empathy, sparks our imagination, teaches life skills, and helps us become wiser and more aware.',
  requiredConcepts: [
    'improve|improves|spark|sparks|build|builds|teach|teaches|become|understand|help|helps',
    'think|imagination|empathy|life skills|wiser|aware|world',
  ],
  acceptedFormulas: [
    'Reading stories improves the way we think and helps us understand the world around us.',
    'Stories build empathy, spark imagination, and teach important life skills.',
  ],
  commonMisconceptions: [
    'Saying stories are only for passing time without teaching thinking or life skills.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L1_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u6-l1-read-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l1',
  sectionId: 'en-p3t1-u6-l1-s2',
  prompt: 'Ex 3 (2): How do stories increase our awareness?',
  modelAnswer:
    'Stories introduce us to different points of view, cultures, and lifestyles, helping us notice problems and become more aware of the world.',
  requiredConcepts: [
    'introduce|introducing|show|showing|teach|explore|notice|aware',
    'points of view|point of view|cultures|lifestyles',
  ],
  acceptedFormulas: [
    'They introduce us to different points of view, cultures, and lifestyles.',
  ],
  commonMisconceptions: [
    'Claiming stories only repeat familiar routines from our own home.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L1_RUBRIC_Q5: QuestionRubric = {
  questionId: 'en-q-u6-l1-read-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l1',
  sectionId: 'en-p3t1-u6-l1-s2',
  prompt: 'Ex 3 (5): How does reading stories help people become more understanding of others?',
  modelAnswer:
    'Through stories, we enter the minds of characters, see their challenges, and develop empathy for other points of view.',
  requiredConcepts: [
    'enter|understand|share|see|develop|build',
    'empathy|minds|characters|points of view',
  ],
  acceptedFormulas: [
    'We enter the minds of characters and develop empathy.',
  ],
  commonMisconceptions: [
    'Ignoring how stepping into characters shoes builds empathy.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L2_RUBRIC_EX5_1: QuestionRubric = {
  questionId: 'en-q-u6-l2-ex5-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l2',
  sectionId: 'en-p3t1-u6-l2-s3',
  prompt: 'Ex 5 (1): Omar said that you ..... (look) really calm during the class debate today.',
  modelAnswer: 'looked',
  requiredConcepts: ['looked'],
  acceptedFormulas: [
    'looked',
    'Omar said that you looked really calm during the class debate today.',
  ],
  commonMisconceptions: [
    'Keeping present verb "look" after past reporting verb "said".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L2_RUBRIC_EX5_2: QuestionRubric = {
  questionId: 'en-q-u6-l2-ex5-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l2',
  sectionId: 'en-p3t1-u6-l2-s3',
  prompt: 'Ex 5 (2): Ali told Omar that, during the debate, someone strongly disagreed with ..... (me).',
  modelAnswer: 'him',
  requiredConcepts: ['him'],
  acceptedFormulas: [
    'him',
    'Ali told Omar that, during the debate, someone strongly disagreed with him.',
  ],
  commonMisconceptions: [
    'Keeping first-person pronoun "me" instead of shifting to "him" for Ali.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L2_RUBRIC_EX5_3: QuestionRubric = {
  questionId: 'en-q-u6-l2-ex5-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l2',
  sectionId: 'en-p3t1-u6-l2-s3',
  prompt: 'Ex 5 (3): Omar said he ..... (guess) he ..... (need) to read more.',
  modelAnswer: 'guessed / needed',
  requiredConcepts: ['guessed needed|guessed he needed|guessed that he needed|guessed and needed'],
  acceptedFormulas: [
    'guessed needed',
    'guessed / needed',
    'Omar said he guessed he needed to read more.',
  ],
  commonMisconceptions: [
    'Leaving "guess" or "need" in the present tense after "Omar said".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L2_RUBRIC_EX6_1: QuestionRubric = {
  questionId: 'en-q-u6-l2-ex6-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l2',
  sectionId: 'en-p3t1-u6-l2-s3',
  prompt: 'Ex 6 (1): Change into reported speech: Sara said, "I will visit my grandmother tomorrow."',
  modelAnswer: 'Sara said that she would visit her grandmother the following day.',
  requiredConcepts: [
    'sara said',
    'she would visit',
    'her grandmother',
    'the following day|the day after|the next day',
  ],
  acceptedFormulas: [
    'Sara said she would visit her grandmother the following day.',
    'Sara said that she would visit her grandmother the day after.',
  ],
  commonMisconceptions: [
    'Forgetting to backshift "will" to "would", "I/my" to "she/her", or "tomorrow" to "the following day".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L2_RUBRIC_EX6_2: QuestionRubric = {
  questionId: 'en-q-u6-l2-ex6-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l2',
  sectionId: 'en-p3t1-u6-l2-s3',
  prompt: 'Ex 6 (2): Change into reported speech: "I played football yesterday," said Omar.',
  modelAnswer: 'Omar said that he had played football the previous day.',
  requiredConcepts: [
    'omar said',
    'he had played|he played',
    'football',
    'the day before|the previous day',
  ],
  acceptedFormulas: [
    'Omar said he had played football the previous day.',
    'Omar said that he played football the day before.',
  ],
  commonMisconceptions: [
    'Keeping "I" or "yesterday" unchanged when reporting Omar’s statement.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L2_RUBRIC_EX6_3: QuestionRubric = {
  questionId: 'en-q-u6-l2-ex6-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l2',
  sectionId: 'en-p3t1-u6-l2-s3',
  prompt: 'Ex 6 (3): Change into reported speech: My friend said, "We are going to the park today."',
  modelAnswer: 'My friend said that they were going to the park that day.',
  requiredConcepts: ['friend said', 'they were going', 'to the park', 'that day'],
  acceptedFormulas: [
    'My friend said they were going to the park that day.',
  ],
  commonMisconceptions: [
    'Leaving "are going" or "today" unshifted in reported speech.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L2_RUBRIC_EX6_4: QuestionRubric = {
  questionId: 'en-q-u6-l2-ex6-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l2',
  sectionId: 'en-p3t1-u6-l2-s3',
  prompt: 'Ex 6 (4): Change into reported speech: Malak said, "I can help you with your project."',
  modelAnswer: 'Malak said that she could help me with my project.',
  requiredConcepts: [
    'malak said|malak told me|malak told him|malak told her|malak told us',
    'she could help me|she could help him|she could help her|she could help us',
    'my project|his project|her project|our project|the project',
  ],
  acceptedFormulas: [
    'Malak said she could help me with my project.',
    'Malak said that she could help her with her project.',
    'Malak said that she could help him with his project.',
  ],
  commonMisconceptions: [
    'Keeping "can" or "I/you/your" unshifted in reported speech.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L2_RUBRIC_EX7_1: QuestionRubric = {
  questionId: 'en-q-u6-l2-ex7-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l2',
  sectionId: 'en-p3t1-u6-l2-s3',
  prompt: 'Ex 7 (1): Find the mistake and correct it: "Ayman said Rodayna she could go shopping."',
  modelAnswer: 'Ayman told Rodayna that she could go shopping.',
  requiredConcepts: ['told rodayna|said to rodayna', 'she could go'],
  acceptedFormulas: [
    'Ayman told Rodayna she could go shopping.',
    'Ayman said to Rodayna that she could go shopping.',
  ],
  commonMisconceptions: [
    'Using "said" directly before an indirect listener object without "to" instead of "told".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L2_RUBRIC_EX7_2: QuestionRubric = {
  questionId: 'en-q-u6-l2-ex7-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l2',
  sectionId: 'en-p3t1-u6-l2-s3',
  prompt: 'Ex 7 (2): Find the verb mistake and correct it: "Dr. Salwa said I lived in Sohag two years before."',
  modelAnswer: 'Dr. Salwa said she had lived in Sohag two years before.',
  requiredConcepts: ['had lived'],
  acceptedFormulas: [
    'had lived',
    'Dr. Salwa said she had lived in Sohag two years before.',
    'Dr. Salwa said I had lived in Sohag two years before.',
  ],
  commonMisconceptions: [
    'Keeping simple past "lived" instead of Past Perfect "had lived" with "two years before".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L2_RUBRIC_EX7_3: QuestionRubric = {
  questionId: 'en-q-u6-l2-ex7-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l2',
  sectionId: 'en-p3t1-u6-l2-s3',
  prompt: 'Ex 7 (3): Find the mistake and correct it: "The students said they will go on a journey to Dahab in Sinai."',
  modelAnswer: 'The students said they would go on a journey to Dahab in Sinai.',
  requiredConcepts: ['would go'],
  acceptedFormulas: [
    'would go',
    'The students said they would go on a journey to Dahab in Sinai.',
  ],
  commonMisconceptions: [
    'Keeping future modal "will" instead of "would" after past reporting verb "said".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L2_RUBRIC_EX7_4: QuestionRubric = {
  questionId: 'en-q-u6-l2-ex7-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l2',
  sectionId: 'en-p3t1-u6-l2-s3',
  prompt: 'Ex 7 (4): Find the mistake and correct it: "Hana said that she is studying science then."',
  modelAnswer: 'Hana said that she was studying science then.',
  requiredConcepts: ['was studying'],
  acceptedFormulas: [
    'was studying',
    'Hana said that she was studying science then.',
  ],
  commonMisconceptions: [
    'Leaving present continuous "is studying" unshifted alongside "said" and "then".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L2_RUBRIC_NEG_1: QuestionRubric = {
  questionId: 'en-q-u6-l2-neg-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l2',
  sectionId: 'en-p3t1-u6-l2-s3',
  prompt: 'Negative Reported Speech Practice: Change into reported speech: Tarek said, "I did not finish the novel yesterday."',
  modelAnswer: 'Tarek said that he had not finished the novel the previous day.',
  requiredConcepts: [
    'tarek said',
    'he had not finished|he did not finish',
    'the day before|the previous day',
  ],
  acceptedFormulas: [
    'Tarek said he had not finished the novel the day before.',
    'Tarek said that he did not finish the novel the previous day.',
    "Tarek said he hadn't finished the novel the day before.",
  ],
  commonMisconceptions: [
    'Dropping the negation "not" or leaving "I" and "yesterday" unshifted.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L3_RUBRIC_READ: QuestionRubric = {
  questionId: 'en-q-u6-l3-read-q',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l3',
  sectionId: 'en-p3t1-u6-l3-s2',
  prompt: 'Reading Question (p. 90): How was the crow after she started to sing, and why?',
  modelAnswer:
    'She was sad and lost her cheese because when she opened her beak to sing, the cheese fell down and the clever fox caught it and ran away.',
  requiredConcepts: [
    'cheese fell|dropped|lost',
    'opened her beak|beak|sang|sing',
  ],
  forbiddenConcepts: ['shared'],
  acceptedFormulas: [
    'When she opened her beak to sing, the cheese fell down and the fox caught it and ran away.',
  ],
  commonMisconceptions: [
    'Saying the fox and the crow shared the cheese happily together.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L3_RUBRIC_EX3_SET: QuestionRubric = {
  questionId: 'en-q-u6-l3-ex3-setting',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l3',
  sectionId: 'en-p3t1-u6-l3-s2',
  prompt: 'Ex 3 (1): Write the story phrase from "The Clever Fox" that shows the setting.',
  modelAnswer: 'Once upon a time in a far away forest.',
  requiredConcepts: ['once upon a time', 'forest'],
  acceptedFormulas: [
    'Once upon a time in a far away forest, there was a clever fox who lived in the forest.',
    'Once upon a time in a far away forest.',
  ],
  commonMisconceptions: [
    'Confusing setting (place and time) with the conflict or characters.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L3_RUBRIC_EX3_CONFLICT: QuestionRubric = {
  questionId: 'en-q-u6-l3-ex3-conflict',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l3',
  sectionId: 'en-p3t1-u6-l3-s2',
  prompt: 'Ex 3 (3): Write the conflict (problem) in "The Clever Fox".',
  modelAnswer: 'The fox saw the crow with a piece of cheese in her beak and wanted the cheese very much.',
  requiredConcepts: ['fox', 'cheese', 'wanted'],
  acceptedFormulas: [
    'The fox wanted the cheese in the crow beak very much.',
  ],
  commonMisconceptions: [
    'Stating the ending (fox ran away) instead of the starting conflict.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L1_3_RUBRICS: Record<string, QuestionRubric> = {
  [EN_U6_L1_RUBRIC_Q1.questionId]: EN_U6_L1_RUBRIC_Q1,
  [EN_U6_L1_RUBRIC_Q2.questionId]: EN_U6_L1_RUBRIC_Q2,
  [EN_U6_L1_RUBRIC_Q5.questionId]: EN_U6_L1_RUBRIC_Q5,
  [EN_U6_L2_RUBRIC_EX5_1.questionId]: EN_U6_L2_RUBRIC_EX5_1,
  [EN_U6_L2_RUBRIC_EX5_2.questionId]: EN_U6_L2_RUBRIC_EX5_2,
  [EN_U6_L2_RUBRIC_EX5_3.questionId]: EN_U6_L2_RUBRIC_EX5_3,
  [EN_U6_L2_RUBRIC_EX6_1.questionId]: EN_U6_L2_RUBRIC_EX6_1,
  [EN_U6_L2_RUBRIC_EX6_2.questionId]: EN_U6_L2_RUBRIC_EX6_2,
  [EN_U6_L2_RUBRIC_EX6_3.questionId]: EN_U6_L2_RUBRIC_EX6_3,
  [EN_U6_L2_RUBRIC_EX6_4.questionId]: EN_U6_L2_RUBRIC_EX6_4,
  [EN_U6_L2_RUBRIC_EX7_1.questionId]: EN_U6_L2_RUBRIC_EX7_1,
  [EN_U6_L2_RUBRIC_EX7_2.questionId]: EN_U6_L2_RUBRIC_EX7_2,
  [EN_U6_L2_RUBRIC_EX7_3.questionId]: EN_U6_L2_RUBRIC_EX7_3,
  [EN_U6_L2_RUBRIC_EX7_4.questionId]: EN_U6_L2_RUBRIC_EX7_4,
  [EN_U6_L2_RUBRIC_NEG_1.questionId]: EN_U6_L2_RUBRIC_NEG_1,
  [EN_U6_L3_RUBRIC_READ.questionId]: EN_U6_L3_RUBRIC_READ,
  [EN_U6_L3_RUBRIC_EX3_SET.questionId]: EN_U6_L3_RUBRIC_EX3_SET,
  [EN_U6_L3_RUBRIC_EX3_CONFLICT.questionId]: EN_U6_L3_RUBRIC_EX3_CONFLICT,
};

// ---------------------------------------------------------------------------
// Lesson 1: Why Do We Like Stories? — The Power of Stories (pp. 85–87)
// ---------------------------------------------------------------------------

export const ENGLISH_U6_LESSON_1: LessonPack = {
  id: 'en-p3t1-u6-l1',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u6',
  order: 32,
  title: 'Lesson 1: Why Do We Like Stories? — The Power of Stories',
  subtitle: 'الوحدة السادسة: لماذا نحبّ القصص؟ كيف تشكّل القصص تفكيرنا وتنمّي وعينا وتعاطفنا (ص ٨٥–٨٧)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u6/cover-u6.jpg',
  summary:
    'يتعرّف المتعلم القوة التربوية والفكرية للقصص عبر نص "Stories shape our Thinking"، ويكتشف كيف تُنمّي القصص التعاطف والتفكير النقدي والوعي بوجهات النظر المتعددة.',
  objectives: [
    'يحدد الفوائد العقلية والوجدانية لقراءة القصص كما وردت في نص الدرس الأول.',
    'يشرح دور القصص في بناء التعاطف وفهم وجهات النظر المتنوعة وحل الصراعات.',
    'يتقن مفردات various وemotional وmoral وempathy وconflicts وcritically وspark وaware.',
  ],
  prevLessonId: undefined,
  nextLessonId: 'en-p3t1-u6-l2',
  mediaAssets: ['english/u6/cover-u6.jpg'],
  flashcards: EN_U6_L1_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u6-l1-s1',
      title: 'مدخل الوحدة السادسة وأهداف الدرس',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u6-l1-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Unit 6 · Lesson 1: The Power of Stories',
            subtitle: 'Why Do We Like Stories? — كتاب الوزارة ص ٨٥–٨٧',
            badge: 'الدرس ١ من ٧',
            durationMin: 30,
            body: 'هل قراءة القصص مجرد تسلية، أم أنها نافذة تجعلنا نرى مشكلات الحياة بعين جديدة؟ نبدأ رحلة الوحدة السادسة لاستكشاف أثر القصص في عقولنا وقلوبنا.',
          },
        },
        {
          id: 'en-t-u6-l1-s1-reflect',
          type: 'shortAnswer',
          trackProgress: false,
          data: {
            dir: 'auto',
            ungraded: true,
            reflectionKey: 'en-ref-u6-stories-opener',
            prompt:
              'سؤال تأمّلي (قبل بدء الوحدة): هل تظنّ أن قراءة القصص للتسلية فقط؟ تذكّر قصةً قرأتَها أو سمعتَها فساعدتْكَ على رؤية مشكلة بطريقة جديدة، واكتب باختصار الدرس الذي بقي في ذهنك (سنعود إلى إجابتك في نهاية الدرس السادس).',
            placeholder: 'اكتب رأيك المبدئي والقصة أو الدرس الذي أثّر فيك بالعربية أو بالإنجليزية...',
            hint: 'هذا التأمل الافتتاحي غير مُقَيَّم بدرجة؛ دوّنه لتقارنه بما ستكتسبه من مهارات السرد والنقد في الوحدة السادسة.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u6-l1-s2',
      title: 'Reading: Stories shape our Thinking (ص ٨٦–٨٧)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u6-l1-s2-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Stories shape our Thinking',
            body: 'Reading stories can greatly improve the way we think and understand the world around us. Through stories, we enter the minds of different characters, face their challenges, and see how they respond to difficult situations. This allows us to explore **various** types of problems—**emotional**, social, or even **moral**—without having to go through them ourselves.\n\nStories also introduce us to different **points of view**, cultures, and lifestyles. As we read, we begin to develop **empathy** and learn that problems can have more than one solution. Seeing how characters solve **conflicts** or make decisions helps us think about our own lives and think **critically** about our choices.\n\nMoreover, stories **spark** our imagination and make learning more enjoyable. We often remember lessons better when they are part of a story. That is why many of us love reading stories—they entertain us, teach us important life skills, and help us grow **mentally** and emotionally. In the end, reading stories is not just fun; it is also a powerful way to become wiser and more **aware** of the world.',
          },
        },
        {
          id: 'en-t-u6-l1-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 6 · Lesson 1 Official Glossary Flashcards',
            cards: EN_U6_L1_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u6-l1-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l1-read-1',
            localExactMode: 'english',
            prompt: 'Ex 3 (1): What is the benefit of reading stories?',
            placeholder: 'Mention how reading benefits our curiosity and judgment...',
            hint: 'Look at the first and last paragraphs for how reading shapes judgment, feelings, and curiosity.',
            modelAnswer: EN_U6_L1_RUBRIC_Q1.modelAnswer,
            localRequiredKeywords: EN_U6_L1_RUBRIC_Q1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l1-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l1-read-2',
            localExactMode: 'english',
            prompt: 'Ex 3 (2): How do stories increase our awareness?',
            placeholder: 'Explain what stories reveal to us...',
            hint: 'Check paragraph 2 for the varied perspectives, traditions, and ways of living we encounter.',
            modelAnswer: EN_U6_L1_RUBRIC_Q2.modelAnswer,
            localRequiredKeywords: EN_U6_L1_RUBRIC_Q2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l1-s2-q5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l1-read-5',
            localExactMode: 'english',
            prompt: 'Ex 3 (5): How does reading stories help people become more understanding of others?',
            placeholder: 'Describe how readers connect with fictional figures...',
            hint: 'Check paragraphs 1 and 2 for how readers connect emotionally inside fictional journeys.',
            modelAnswer: EN_U6_L1_RUBRIC_Q5.modelAnswer,
            localRequiredKeywords: EN_U6_L1_RUBRIC_Q5.requiredConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u6-l1-s3',
      title: 'Vocabulary & Comprehension Practice (Ex 4 & 5, ص ٨٧)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u6-l1-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4: Match each Lesson 1 word with its official definition (p. 87).',
            pairs: [
              { id: 'u6l1-m1', left: 'aware', right: 'knowing or noticing something' },
              { id: 'u6l1-m2', left: 'critically', right: 'in a careful and thoughtful way; not just accepting things' },
              { id: 'u6l1-m3', left: 'spark', right: 'to start or cause something to happen' },
              { id: 'u6l1-m4', left: 'moral', right: 'related to what is right or wrong in behavior' },
              { id: 'u6l1-m5', left: 'empathy', right: "the ability to understand and share someone else's feelings" },
              { id: 'u6l1-m6', left: 'various', right: 'different kinds or types; many and not the same' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ مفردات الدرس الأول الست كما وردت في تمرين ٤ ص ٨٧ والقاموس.',
              incorrect: 'راجع البطاقات التعليمية ثم أعد ربط كل كلمة بتعريفها الدقيق.',
            },
          },
        },
        // Inline MCQ key sequence starts: b, d
        {
          id: 'en-t-u6-l1-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L1 · Reading · ص ٨٦',
            question: 'How do stories let us explore emotional, social, or moral problems safely?',
            options: [
              { id: 'a', text: 'By avoiding any conflicts or hard choices in every book', isCorrect: false, feedback: 'غير صحيح؛ القصص تعرض تحديات وصراعات متنوعة لنتعلم من كيفية حلها.' },
              { id: 'b', text: 'By entering characters’ minds and seeing how they respond', isCorrect: true, feedback: 'صحيح تمامًا! نصّت الفقرة الأولى على أننا ندخل عقول الشخصيات ونرى استجابتها للمواقف الصعبة.' },
              { id: 'c', text: 'By forcing every reader to memorize long rule books', isCorrect: false, feedback: 'غير صحيح؛ القصة تجعل التعلم ممتعًا ولا تفرض حفظ قوائم جامدة.' },
              { id: 'd', text: 'By showing that every problem has only one rigid answer', isCorrect: false, feedback: 'غير صحيح؛ ذكرت الفقرة الثانية أننا نتعلم أن للمشكلات أكثر من حل ممكن.' },
            ],
            explanation: 'الفقرة الأولى من نص ص ٨٦: عبر القصص نعيش تحديات الشخصيات ونتأمل المشكلات دون أن نمر بها فعليًا.',
          },
        },
        {
          id: 'en-t-u6-l1-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L1 · Think-Pair-Share · ص ٨٧',
            question: 'According to the classroom dialogue on page 87, what do readers enjoy most about stories?',
            options: [
              { id: 'a', text: 'Counting the total number of printed pages in libraries', isCorrect: false, feedback: 'غير صحيح؛ المتعة الحقيقية في التعلم من التجارب لا عدّ الصفحات.' },
              { id: 'b', text: 'Skipping every conflict until the final page only', isCorrect: false, feedback: 'غير صحيح؛ متابعة القرارات والصراعات هي التي تبني التفكير النقدي.' },
              { id: 'c', text: 'Repeating old habits without exploring new lifestyles', isCorrect: false, feedback: 'غير صحيح؛ القصص تفتح أمامنا ثقافات وأساليب حياة جديدة ومتنوعة.' },
              { id: 'd', text: 'Learning from characters’ mistakes and discovering new ideas', isCorrect: true, feedback: 'ممتاز! هذه هي الإجابة الحرفية في نشاط Think-Pair-Share ص ٨٧.' },
            ],
            explanation: 'في حوار التحدث ص ٨٧: "I enjoy learning from characters’ mistakes and discovering new ideas."',
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 2: The Story That Helped Me — Reported Speech (Statements) (pp. 88–89, 106–107)
// ---------------------------------------------------------------------------

export const ENGLISH_U6_LESSON_2: LessonPack = {
  id: 'en-p3t1-u6-l2',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u6',
  order: 33,
  title: 'Lesson 2: The Story That Helped Me — Reported Speech',
  subtitle: 'حوار علي وعمر عن المناظرة الصفية (ص ٨٨، ١٠٦–١٠٧) · الكلام المنقول (Reported Statements) بالتدرج الكامل (ص ٨٩)',
  durationMin: 45,
  contentVersion: 1,
  coverImage: 'english/u6/cover-u6.jpg',
  summary:
    'يستمع المتعلم إلى حوار علي وعمر حول قصة ساعدته على التزام الهدوء في المناظرة، ثم ينتقل بالتدرج التأسيسي من قاعدة الكلام المنقول وجداول التحويل والمثال المستقل إلى تصحيح الأخطاء والتحويل الدقيق للأزمنة والضمائر والظروف.',
  objectives: [
    'يميز الحقائق والتفاصيل في حوار علي وعمر ومفردات honestly وunfair وstuck وdebate وrecommendations.',
    'يفرق بين استخدامي said (بدون مفعول شخصي مباشر) وtold + مفعول شخصي في الكلام المنقول.',
    'يحوّل الجمل الخبرية من المباشر إلى المنقول بتعديل الضمائر والأزمنة للخلف وظروف الزمان والمكان بدقة.',
  ],
  prevLessonId: 'en-p3t1-u6-l1',
  nextLessonId: 'en-p3t1-u6-l3',
  mediaAssets: [
    'english/u6/cover-u6.jpg',
    'english/u6/audio-u6-l2-ex2.mp3',
    'english/u6/audio-u6-l2-ex2.vtt',
  ],
  flashcards: EN_U6_L2_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u6-l2-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u6-l2-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 2: The Story That Helped Me',
            subtitle: 'Ali & Omar Debate Story · Reported Speech (Statements) — ص ٨٨–٨٩ و١٠٦–١٠٧',
            badge: 'الدرس ٢ من ٧',
            durationMin: 45,
            body: 'كيف تذكّر علي شخصيةً من قصة قرأها فبقِي هادئًا ومحترمًا في مناظرة حادة؟ وكيف ننقل كلام الآخرين بالإنجليزية دون اقتباس حرفي؟',
          },
        },
        {
          id: 'en-t-u6-l2-s1-obj',
          type: 'checklist',
          data: {
            heading: 'أهداف الدرس الثاني',
            items: [
              { id: 'u6l2-o1', text: 'فهم حوار علي وعمر حول المناظرة ومفردات debate وunfair وstuck وrecommendations.' },
              { id: 'u6l2-o2', text: 'إتقان الفرق بين said وtold + مفعول، وتحويل الضمائر حسب المتكلم والمخاطب.' },
              { id: 'u6l2-o3', text: 'تحويل الأزمنة للخلف وظروف الزمان والمكان (today -> that day / tomorrow -> the following day / yesterday -> the previous day).' },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u6-l2-s2',
      title: 'Listening Script: Ali & Omar — The Debate Story (ص ٨٨، ١٠٦–١٠٧)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u6-l2-s2-audio-ex2',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'Ex 2 — Omar & Ali: The Story That Helped in a Debate (0:58)',
            src: 'english/u6/audio-u6-l2-ex2.mp3',
            vttSrc: 'english/u6/audio-u6-l2-ex2.vtt',
            poster: 'english/u6/cover-u6.jpg',
            durationSec: 58,
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              'Omar: Hey Ali, you looked really calm during the class debate today. I thought you’d be nervous about speaking up.\n' +
              'Ali: Honestly, I was nervous at first. But I remembered a story I read last month that helped me.\n' +
              'Omar: Really? What was it?\n' +
              'Ali: It was a narrative story where the main character stayed calm and respectful even when people were being unfair. That stuck with me.\n' +
              'Omar: So how did that help you today?\n' +
              'Ali: Well, during the debate, someone strongly disagreed with me. Normally, I might get upset. But I took a deep breath and responded calmly.\n' +
              'Omar: That’s smart. So reading that story actually helped you in real life.\n' +
              'Ali: Exactly. It taught me that staying respectful and calm can make your argument stronger. Stories can really teach you more than you expect.\n' +
              'Omar: I guess I need to read more! Do you have any recommendations?',
          },
        },
        {
          id: 'en-t-u6-l2-s2-script',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'النص المكتوب لتسجيل الاستماع: حوار علي وعمر — للمراجعة بعد الاستماع',
            openMode: 'multiple',
            items: [
              {
                id: 'u6l2-aud-1',
                title: 'Ex 2 — Conversation between Omar and Ali (Audioscript pp. 106–107)',
                body: '**Omar:** Hey Ali, you looked really calm during the class debate today. I thought you’d be nervous about speaking up.\n\n**Ali:** **Honestly**, I was nervous at first. But I remembered a story I read last month that helped me.\n\n**Omar:** Really? What was it?\n\n**Ali:** It was a narrative story where the main character stayed calm and respectful even when people were being **unfair**. That **stuck** with me.\n\n**Omar:** So how did that help you today?\n\n**Ali:** Well, during the **debate**, someone strongly disagreed with me. Normally, I might get upset. But I took a deep breath and responded calmly.\n\n**Omar:** That’s smart. So reading that story actually helped you in real life.\n\n**Ali:** Exactly. It taught me that staying respectful and calm can make your argument stronger. Stories can really teach you more than you expect.\n\n**Omar:** I guess I need to read more! Do you have any **recommendations**?',
              },
            ],
          },
        },
        {
          id: 'en-t-u6-l2-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 6 · Lesson 2 Official Glossary Flashcards',
            cards: EN_U6_L2_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u6-l2-s2-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 2: Match each word from the listening conversation with its official Glossary meaning.',
            pairs: [
              { id: 'u6l2-m1', left: 'honestly', right: 'always telling the truth; acting sincerely' },
              { id: 'u6l2-m2', left: 'unfair', right: 'not treating people in an equal way' },
              { id: 'u6l2-m3', left: 'debate', right: 'a formal discussion with differing opinions' },
              { id: 'u6l2-m4', left: 'recommendations', right: 'suggestions that something is good or suitable' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! ربطتَ مفردات الاستماع الأربع بتعريفاتها الرسمية بدقة.',
              incorrect: 'راجع البطاقات التعليمية ثم أعد المطابقة.',
            },
          },
        },
        {
          id: 'en-t-u6-l2-s2-tf',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 3a (p. 88): Sort each statement about Ali and Omar into True (T) or False (F).',
            buckets: [
              { id: 'true', label: 'True (T)' },
              { id: 'false', label: 'False (F)' },
            ],
            items: [
              { id: 'u6l2-tf1', text: '1. Ali felt confident during the class debate from the beginning.', bucketId: 'false' },
              { id: 'u6l2-tf2', text: '2. Ali got angry when someone disagreed with him.', bucketId: 'false' },
              { id: 'u6l2-tf3', text: '3. The story Ali read affected how he reacted.', bucketId: 'true' },
              { id: 'u6l2-tf4', text: '4. The story was about a man who shouted to win arguments.', bucketId: 'false' },
              { id: 'u6l2-tf5', text: '5. Omar was interested in reading after the conversation.', bucketId: 'true' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! ميّزتَ جميع عبارات الصواب والخطأ الخمس وفق النص الصوتي بدقة.',
              incorrect: 'تذكّر: كان علي متوترًا في البداية لا واثقًا، ولم يغضب بل تنفس بعمق، والقصة كانت عن الهدوء والاحترام لا الصراخ.',
            },
          },
        },
        // Inline MCQ key sequence continues: b, d
        {
          id: 'en-t-u6-l2-s2-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L2 · Ex 3b (1) · ص ٨٨',
            question: 'Ex 3b (1): What helped Ali stay calm during the debate?',
            options: [
              { id: 'a', text: 'His teacher’s advice.', isCorrect: false, feedback: 'غير صحيح؛ لم يتلقَّ علي نصيحة مباشرة من المعلم في هذا الحوار.' },
              { id: 'b', text: 'A story he read.', isCorrect: true, feedback: 'ممتاز! تذكّر علي قصة قرأها الشهر الماضي ساعدته على الهدوء.' },
              { id: 'c', text: 'His friend’s support.', isCorrect: false, feedback: 'غير صحيح؛ لاحظ عمر هدوءه بعد المناظرة ولم يسانده خلال الموقف نفسه.' },
              { id: 'd', text: 'He practiced the speech at home.', isCorrect: false, feedback: 'غير صحيح؛ لم يذكر علي أنه تدرّب على خطاب مسبق في المنزل.' },
            ],
            explanation: 'نصّ حوار الاستماع (ص ١٠٦): "But I remembered a story I read last month that helped me."',
          },
        },
        {
          id: 'en-t-u6-l2-s2-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L2 · Ex 3b (2) · ص ٨٨',
            question: 'Ex 3b (2): What lesson did Ali learn from the story?',
            options: [
              { id: 'a', text: 'To ignore others.', isCorrect: false, feedback: 'غير صحيح؛ استمع علي للمعارض ولم يتجاهله بل ردّ عليه بهدوء.' },
              { id: 'b', text: 'To avoid speaking.', isCorrect: false, feedback: 'غير صحيح؛ شارك علي في المناظرة وتحدث أمام الفصل برباطة جأش.' },
              { id: 'c', text: 'To shout louder in arguments.', isCorrect: false, feedback: 'غير صحيح؛ الصراخ يُضعف الحجة بينما الهدوء والاحترام يقوّيانها.' },
              { id: 'd', text: 'To stay calm and respectful.', isCorrect: true, feedback: 'صحيح تمامًا! تعلّم أن البقاء هادئًا ومحترمًا يجعل حجتك أقوى.' },
            ],
            explanation: 'جاء في الحوار (ص ١٠٧): "It taught me that staying respectful and calm can make your argument stronger."',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u6-l2-s3',
      title: 'Language in Use: Reported Speech — Statements (ص ٨٩)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u6-l2-s3-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Tip — Reported Statements (p. 89)',
            body: 'When we report what someone said without quoting their exact words inside quotation marks, we use **reported speech**:\n\n- **1. Reporting Verbs:** Use **said (that)** when there is NO indirect listener right after the verb, or **told + listener (that)** (e.g., *told Omar*, *told me*, *said to Omar*).\n- **2. Pronouns:** Change pronouns to match who is speaking and who is listening (*"I"* -> *he / she*; *"we"* -> *they*; *"my"* -> *his / her*; *"you"* -> *me / him / her / us*).\n- **3. Tense Backshift:** Move present/future verbs one step back into the past after past reporting verbs (*said / told*): Present Simple -> Past Simple, Present Continuous -> Past Continuous, *will* -> *would*, *can* -> *could*, Past Simple -> Past Perfect (*had + p.p.*).\n- **4. Time & Place Words:** Shift words like *today -> that day*, *now -> then*, *here -> there*, *yesterday -> the day before / the previous day*, and *tomorrow -> the following day / the day after*.',
          },
        },
        {
          id: 'en-t-u6-l2-s3-tense-table',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Reported Speech: Reporting Verbs & Tense Backshifts',
            headers: ['Rule Focus', 'Direct Speech', 'Reported Speech'],
            rows: [
              ['No listener object', 'Nour said, "I am happy."', 'Nour said (that) she was happy.'],
              ['With listener object', 'Ali said to Omar, "You are right."', 'Ali told Omar (that) he was right.'],
              ['Present Simple -> Past Simple', 'He said, "I play tennis."', 'He said (that) he played tennis.'],
              ['Present Continuous -> Past Continuous', 'She said, "I am reading now."', 'She said (that) she was reading then.'],
              ['Future will -> would', 'He said, "I will help."', 'He said (that) he would help.'],
              ['Modal can -> could', 'She said, "I can draw."', 'She said (that) she could draw.'],
              ['Past Simple -> Past Perfect', 'He said, "I saw a fox."', 'He said (that) he had seen a fox.'],
            ],
            highlightColumn: 2,
          },
        },
        {
          id: 'en-t-u6-l2-s3-time-table',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Reported Speech: Time & Place Expressions (p. 89)',
            headers: ['Direct Expression', 'Reported Equivalent', 'Example in Reported Speech'],
            rows: [
              ['today', 'that day', 'She said she was busy that day.'],
              ['yesterday', 'the day before / the previous day', 'He said he arrived the previous day.'],
              ['tomorrow', 'the following day / the day after', 'They said they would travel the following day.'],
              ['now', 'then', 'Mona said she was writing a story then.'],
              ['here', 'there', 'Karim said his books were there.'],
            ],
            highlightColumn: 1,
          },
        },
        {
          id: 'en-t-u6-l2-s3-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مثال محلول مستقل: تحويل الكلام المباشر إلى منقول (خطوة بخطوة)',
            problem:
              'Direct A: Mona said, "I am writing a fable here today."  |  Direct B: Karim said to Tarek, "You can borrow my notebook tomorrow."',
            steps: [
              {
                id: 'u6l2-w1',
                label: 'الخطوة ١: اختر فعل الإبلاغ المناسب (said أم told + مفعول؟)',
                formula: 'Mona said (that)...  |  Karim told Tarek (that)...',
                justification: 'في الجملة A لا يوجد مستمع بعد said فتبقى said، أما في B فيوجد مخاطَب هو Tarek فنستخدم told Tarek (أو said to Tarek).',
              },
              {
                id: 'u6l2-w2',
                label: 'الخطوة ٢: غيّر الضمائر وفق المتكلم والمخاطب',
                formula: '"I" -> she  |  "You" -> he (Tarek)  |  "my" -> his (Karim)',
                justification: 'تتحدث منى عن نفسها فتتحول I إلى she، ويخاطب كريم طارقًا فتتحول you إلى he وmy إلى his.',
              },
              {
                id: 'u6l2-w3',
                label: 'الخطوة ٣: أرجع الزمن خطوة للخلف وحوّل ظروف الزمان والمكان',
                formula: 'am writing -> was writing, here -> there, today -> that day  |  can borrow -> could borrow, tomorrow -> the following day',
                justification: 'يتبع فعل الإبلاغ الماضي رجوعٌ في الأزمنة والظروف حسب الجدول الرسمي.',
              },
            ],
            finalAnswer:
              'Mona said that she was writing a fable there that day.  |  Karim told Tarek that he could borrow his notebook the following day.',
          },
        },
        {
          id: 'en-t-u6-l2-s3-order',
          type: 'orderFlowBuilder',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            prompt: 'Put the four steps for changing a direct statement into reported speech in logical order.',
            items: [
              { id: 'u6o-1', label: 'Choose "said (that)" or "told + listener (that)" and remove quotation marks.' },
              { id: 'u6o-2', label: 'Shift personal pronouns (I -> he/she, we -> they, my -> his/her).' },
              { id: 'u6o-3', label: 'Shift the tense or modal one step back into the past (will -> would, am -> was).' },
              { id: 'u6o-4', label: 'Update time and place words (today -> that day, tomorrow -> the following day).' },
            ],
            correctOrder: ['u6o-1', 'u6o-2', 'u6o-3', 'u6o-4'],
            feedback: {
              correct: 'ممتاز يا متعلم! رتّبت خطوات تحويل الجملة الخبرية إلى الكلام المنقول بنجاح.',
              incorrect: 'ابدأ بفعل الإبلاغ، ثم الضمائر، ثم الزمن، وأخيرًا ظروف الزمان والمكان.',
            },
          },
        },
        {
          id: 'en-t-u6-l2-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Sort each phrase into Direct Speech (Original) or Reported Speech (Shifted).',
            buckets: [
              { id: 'direct', label: 'Direct Speech' },
              { id: 'reported', label: 'Reported Speech' },
            ],
            items: [
              { id: 'u6s-1', text: 'I will finish my homework tomorrow.', bucketId: 'direct' },
              { id: 'u6s-2', text: 'She said that she would finish her homework the following day.', bucketId: 'reported' },
              { id: 'u6s-3', text: 'We are meeting here today.', bucketId: 'direct' },
              { id: 'u6s-4', text: 'They told me that they were meeting there that day.', bucketId: 'reported' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! ميّزتَ بوضوح بين الكلام المباشر والكلام المنقول.',
              incorrect: 'انظر إلى الأفعال (will vs would) والظروف (today vs that day) لتحديد المباشر من المنقول.',
            },
          },
        },
        {
          id: 'en-t-u6-l2-s3-bug',
          type: 'spotBug',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            title: 'Spot the Reported Speech Mistake!',
            prompt: 'Select the sentence that contains a reported speech grammar mistake:',
            items: [
              { id: 'u6b-1', text: 'Nour said that she enjoyed historical stories.', wrongFeedback: 'هذه الجملة صحيحة تمامًا: said + that + زمن ماضٍ.' },
              { id: 'u6b-2', text: 'Youssef told his sister that he could help her.', wrongFeedback: 'هذه الجملة صحيحة تمامًا: told + مفعول + could.' },
              { id: 'u6b-3', text: 'Heba said Salma that she was reading a fable then.', wrongFeedback: '' },
              { id: 'u6b-4', text: 'They said that they would visit the library the following day.', wrongFeedback: 'هذه الجملة صحيحة تمامًا: would + المصدر + the following day.' },
            ],
            bugItemId: 'u6b-3',
            fixedLine: 'Heba told Salma that she was reading a fable then.',
            fixExplanation: 'الفعل said لا يأخذ مفعولًا شخصيًا مباشرًا مثل Salma دون to؛ لذا نستخدم told Salma أو said to Salma.',
          },
        },
        // Inline MCQ key sequence continues: a, c, a (Ex 8 Q1..Q3 from p. 89)
        {
          id: 'en-t-u6-l2-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L2 · Ex 8 (1) · ص ٨٩',
            question: 'Ex 8 (1): Sama ..... Rody helped her understand the lessons.',
            options: [
              { id: 'a', text: 'said', isCorrect: true, feedback: 'ممتاز! Rody هنا فاعل لفعل helped في الجملة المنقولة "(that) Rody helped her"، لذا نستخدم said لا told.' },
              { id: 'b', text: 'told', isCorrect: false, feedback: 'غير صحيح؛ told تحتاج مفعولًا به ثم فاعلًا آخر للجملة، بينما Rody هنا هي فاعل helped مباشرة.' },
              { id: 'c', text: 'says', isCorrect: false, feedback: 'غير صحيح؛ الفعل helped في الزمن الماضي ويتطلب فعل إبلاغ ماضيًا في هذا السياق.' },
              { id: 'd', text: 'asks', isCorrect: false, feedback: 'غير صحيح؛ الجملة خبرية غير استفهامية والزمن ماضٍ.' },
            ],
            explanation: 'تنبيه نحوي مهم (ص ٨٩): الاسم Rody هو فاعل الفعل helped، والتقدير: Sama said (that) Rody helped her.',
          },
        },
        {
          id: 'en-t-u6-l2-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L2 · Ex 8 (2) · ص ٨٩',
            question: 'Ex 8 (2): Abdulrahman said his father would buy a bike for ..... .',
            options: [
              { id: 'a', text: 'he', isCorrect: false, feedback: 'غير صحيح؛ ضمير الفاعل he لا يأتي بعد حرف الجر for.' },
              { id: 'b', text: 'his', isCorrect: false, feedback: 'غير صحيح؛ صفة الملكية his تحتاج اسمًا بعدها ولا تقع مفعولًا منفردًا.' },
              { id: 'c', text: 'him', isCorrect: true, feedback: 'صحيح تمامًا! بعد حرف الجر for نستخدم ضمير المفعول به him العائد على عبد الرحمن.' },
              { id: 'd', text: 'himself', isCorrect: false, feedback: 'غير صحيح؛ الفاعل هو his father وليس عبد الرحمن نفسه.' },
            ],
            explanation: 'السؤال ٢ في Ex 8 (ص ٨٩): يقع الضمير بعد حرف الجر for في موضع المفعول العائد على عبد الرحمن (him).',
          },
        },
        {
          id: 'en-t-u6-l2-s3-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L2 · Ex 8 (3) · ص ٨٩',
            question: 'Ex 8 (3): "..... can help you, mom", said Ahmed.',
            options: [
              { id: 'a', text: 'I', isCorrect: true, feedback: 'أحسنت! وجود علامتي التنصيص يدل على الكلام المباشر، فيتحدث أحمد عن نفسه بضمير الفاعل I.' },
              { id: 'b', text: 'me', isCorrect: false, feedback: 'غير صحيح؛ me ضمير مفعول لا يقع فاعلًا قبل الفعل can.' },
              { id: 'c', text: 'my', isCorrect: false, feedback: 'غير صحيح؛ my صفة ملكية لا تحل محل الفاعل.' },
              { id: 'd', text: 'myself', isCorrect: false, feedback: 'غير صحيح؛ الضمير الانعكاسي لا يبدأ جملة العرض المباشر فاعلًا.' },
            ],
            explanation: 'السؤال ٣ في Ex 8 (ص ٨٩): الجملة موضوعة بين علامتي تنصيص فهي كلام مباشر يتطلب ضمير الفاعل I.',
          },
        },
        {
          id: 'en-t-u6-l2-s3-ex5-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l2-ex5-1',
            localExactMode: 'english',
            prompt: 'Ex 5 (1): Omar said that you ..... (look) really calm during the class debate today.',
            placeholder: 'Write the past verb form...',
            hint: 'Move the bracketed verb one tense back after the past reporting verb.',
            modelAnswer: EN_U6_L2_RUBRIC_EX5_1.modelAnswer,
            localRequiredKeywords: EN_U6_L2_RUBRIC_EX5_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l2-s3-ex5-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l2-ex5-2',
            localExactMode: 'english',
            prompt: 'Ex 5 (2): Ali told Omar that, during the debate, someone strongly disagreed with ..... (me).',
            placeholder: 'Write the shifted object pronoun...',
            hint: 'Replace the first-person object word with the third-person masculine object form referring to Ali.',
            modelAnswer: EN_U6_L2_RUBRIC_EX5_2.modelAnswer,
            localRequiredKeywords: EN_U6_L2_RUBRIC_EX5_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l2-s3-ex5-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l2-ex5-3',
            localExactMode: 'english',
            prompt: 'Ex 5 (3): Omar said he ..... (guess) he ..... (need) to read more.',
            placeholder: 'Write both past simple verbs separated by a space or slash...',
            hint: 'Both bracketed verbs require regular past endings after the past reporting verb.',
            modelAnswer: EN_U6_L2_RUBRIC_EX5_3.modelAnswer,
            localRequiredKeywords: EN_U6_L2_RUBRIC_EX5_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l2-s3-ex6-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l2-ex6-1',
            localExactMode: 'english',
            prompt: 'Ex 6 (1): Change into reported speech: Sara said, "I will visit my grandmother tomorrow."',
            placeholder: 'Write the full reported sentence...',
            hint: 'Shift the speaker pronouns, change the future modal to its past form, and update the final time word.',
            modelAnswer: EN_U6_L2_RUBRIC_EX6_1.modelAnswer,
            localRequiredKeywords: EN_U6_L2_RUBRIC_EX6_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l2-s3-ex6-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l2-ex6-2',
            localExactMode: 'english',
            prompt: 'Ex 6 (2): Change into reported speech: "I played football yesterday," said Omar.',
            placeholder: 'Write the full reported sentence...',
            hint: 'Change the first-person pronoun to masculine third person, shift the past verb, and update the time word.',
            modelAnswer: EN_U6_L2_RUBRIC_EX6_2.modelAnswer,
            localRequiredKeywords: EN_U6_L2_RUBRIC_EX6_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l2-s3-ex6-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l2-ex6-3',
            localExactMode: 'english',
            prompt: 'Ex 6 (3): Change into reported speech: My friend said, "We are going to the park today."',
            placeholder: 'Write the full reported sentence...',
            hint: 'Change the plural pronoun, shift present continuous to past continuous, and update the time expression.',
            modelAnswer: EN_U6_L2_RUBRIC_EX6_3.modelAnswer,
            localRequiredKeywords: EN_U6_L2_RUBRIC_EX6_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l2-s3-ex6-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l2-ex6-4',
            localExactMode: 'english',
            prompt: 'Ex 6 (4): Change into reported speech: Malak said, "I can help you with your project."',
            placeholder: 'Write the full reported sentence...',
            hint: 'Shift the speaker and listener pronouns plus the ability modal.',
            modelAnswer: EN_U6_L2_RUBRIC_EX6_4.modelAnswer,
            localRequiredKeywords: EN_U6_L2_RUBRIC_EX6_4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l2-s3-ex7-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l2-ex7-1',
            localExactMode: 'english',
            prompt: 'Ex 7 (1): Find the mistake and correct it: "Ayman said Rodayna she could go shopping."',
            placeholder: 'Rewrite the corrected sentence...',
            hint: 'Replace the reporting verb so it properly introduces the named listener.',
            modelAnswer: EN_U6_L2_RUBRIC_EX7_1.modelAnswer,
            localRequiredKeywords: EN_U6_L2_RUBRIC_EX7_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l2-s3-ex7-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l2-ex7-2',
            localExactMode: 'english',
            prompt: 'Ex 7 (2): Find the verb mistake and correct it: "Dr. Salwa said I lived in Sohag two years before."',
            placeholder: 'Write the Past Perfect verb form or full corrected sentence...',
            hint: 'Time-shifted past events marked by "before" require Past Perfect with an auxiliary.',
            modelAnswer: EN_U6_L2_RUBRIC_EX7_2.modelAnswer,
            localRequiredKeywords: EN_U6_L2_RUBRIC_EX7_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l2-s3-ex7-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l2-ex7-3',
            localExactMode: 'english',
            prompt: 'Ex 7 (3): Find the mistake and correct it: "The students said they will go on a journey to Dahab in Sinai."',
            placeholder: 'Write the corrected modal verb phrase or full sentence...',
            hint: 'Backshift the future auxiliary after the past reporting verb.',
            modelAnswer: EN_U6_L2_RUBRIC_EX7_3.modelAnswer,
            localRequiredKeywords: EN_U6_L2_RUBRIC_EX7_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l2-s3-ex7-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l2-ex7-4',
            localExactMode: 'english',
            prompt: 'Ex 7 (4): Find the mistake and correct it: "Hana said that she is studying science then."',
            placeholder: 'Write the corrected past continuous verb or full sentence...',
            hint: 'Shift the present auxiliary before the -ing verb so it agrees with "then".',
            modelAnswer: EN_U6_L2_RUBRIC_EX7_4.modelAnswer,
            localRequiredKeywords: EN_U6_L2_RUBRIC_EX7_4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l2-s3-neg-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l2-neg-1',
            localExactMode: 'english',
            prompt: 'Negative Reported Speech Practice: Change into reported speech: Tarek said, "I did not finish the novel yesterday."',
            placeholder: 'Write the full negative reported sentence...',
            hint: 'Keep the negative meaning, shift the speaker pronoun, use Past Perfect negative, and shift the time word.',
            modelAnswer: EN_U6_L2_RUBRIC_NEG_1.modelAnswer,
            localRequiredKeywords: EN_U6_L2_RUBRIC_NEG_1.requiredConcepts,
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 3: Elements of A Story — The Clever Fox (pp. 90–91)
// ---------------------------------------------------------------------------

export const ENGLISH_U6_LESSON_3: LessonPack = {
  id: 'en-p3t1-u6-l3',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u6',
  order: 34,
  title: 'Lesson 3: Elements of A Story — The Clever Fox',
  subtitle: 'أنواع القصص السبعة · عناصر القصة (Setting, Characters, Conflict, Climax, Solution) · فابلة «الثعلب الذكي» (ص ٩٠–٩١)',
  durationMin: 35,
  contentVersion: 1,
  coverImage: 'english/u6/cover-u6.jpg',
  summary:
    'يتعرّف المتعلم أنواع القصص السبعة وعناصر البناء القصصي (الزمان والمكان، الشخصيات، الصراع، الذروة، والحل)، ثم يحلل فابلة "The Clever Fox" ويرتب أحداثها في خريطة قصة واضحة.',
  objectives: [
    'يميز بين أنواع القصص السبعة: Fiction وNon-fiction وFolk stories وAdventure stories وComic stories وHistorical stories وFables.',
    'يحدد عناصر القصة الأساسية (Setting, Characters, Conflict, Climax, Solution) وخريطة القصة (Beginning, Middle, End).',
    'يستنتج المغزى الأخلاقي من فابلة "The Clever Fox" ويعيد سردها باستخدام روابط التسلسل.',
  ],
  prevLessonId: 'en-p3t1-u6-l2',
  nextLessonId: 'en-p3t1-u6-l4',
  mediaAssets: ['english/u6/cover-u6.jpg'],
  flashcards: EN_U6_L3_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u6-l3-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u6-l3-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 3: Elements of A Story',
            subtitle: 'Types of Stories · Story Elements · The Clever Fox (pp. 90–91)',
            badge: 'الدرس ٣ من ٧',
            durationMin: 35,
            body: 'ما الذي يجمع كل قصة مشوّقة؟ في هذا الدرس نتعرّف أنواع القصص السبعة وعناصرها، ثم نقرأ فابلة «الثعلب الذكي» ونحلّل بنيتها.',
          },
        },
        {
          id: 'en-t-u6-l3-s1-obj',
          type: 'checklist',
          data: {
            heading: 'أهداف الدرس الثالث',
            items: [
              { id: 'u6l3-o1', text: 'التمييز بين أنواع القصص السبعة: Fiction, Non-fiction, Folk, Adventure, Comic, Historical, Fables.' },
              { id: 'u6l3-o2', text: 'تحديد Setting وCharacters وConflict وClimax وSolution وخريطة Beginning / Middle / End.' },
              { id: 'u6l3-o3', text: 'قراءة فابلة "The Clever Fox" واستخلاص المغزى الأخلاقي منها.' },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u6-l3-s2',
      title: 'Story Types, Elements & Reading: The Clever Fox (ص ٩٠–٩١)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u6-l3-s2-tip1',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Tip (1) — Types of Stories (p. 90)',
            body: '- **Fiction:** Stories made up with imaginary characters.\n- **Non-fiction:** True stories based on real events and real characters.\n- **Folk stories:** Traditional stories that often contain lessons.\n- **Adventure stories:** Exciting journeys taken by brave characters.\n- **Comic stories:** Funny stories full of humor.\n- **Historical stories:** Stories based on real events from the past.\n- **Fables:** Short tales that teach a moral, often featuring talking animals.',
          },
        },
        {
          id: 'en-t-u6-l3-s2-tip2',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Tip (2) — Story Elements & Story Map (pp. 85, 91)',
            body: '1. **Setting:** Where and when the story happens.\n2. **Characters:** People or animals in a story.\n3. **Conflict:** The problem in the story.\n4. **Climax:** The exciting turning point of the conflict.\n5. **Solution:** How the problem ends.\n\n**Story Map Organizer:** **Beginning** (who, where, when) -> **Middle** (what happened / conflict & climax) -> **End** (how it ended / solution & moral).',
          },
        },
        {
          id: 'en-t-u6-l3-s2-story',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Reading Fable: The Clever Fox (p. 90)',
            body: 'Once upon a time in a far away forest, there was a clever fox who lived in the forest. One day, he saw a crow with a piece of cheese in her beak. The fox wanted the cheese very much.\n\nHe smiled and said, "Good morning, beautiful bird!" The crow looked down and listened.\n\n"Your voice must be as sweet as your looks," the fox continued. "Can you sing a song to help me feel happy?" The crow was happy and sang a song. As soon as she opened her beak, the cheese fell down. The fox quickly caught it and ran away.',
          },
        },
        {
          id: 'en-t-u6-l3-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 6 · Lesson 3 Official Glossary Flashcards',
            cards: EN_U6_L3_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u6-l3-s2-qread',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l3-read-q',
            localExactMode: 'english',
            prompt: 'Reading Question (p. 90): How was the crow after she started to sing, and why?',
            placeholder: 'Explain what happened to her snack right after her performance...',
            hint: 'Look at the final two sentences to explain what slipped during the bird’s performance.',
            modelAnswer: EN_U6_L3_RUBRIC_READ.modelAnswer,
            localRequiredKeywords: EN_U6_L3_RUBRIC_READ.requiredConcepts,
            localForbiddenKeywords: EN_U6_L3_RUBRIC_READ.forbiddenConcepts,
          },
        },
        {
          id: 'en-t-u6-l3-s2-qset',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l3-ex3-setting',
            localExactMode: 'english',
            prompt: 'Ex 3 (1): Write the story phrase from "The Clever Fox" that shows the setting.',
            placeholder: 'Quote the time and place opening...',
            hint: 'Check the very first sentence for where and when the fable takes place.',
            modelAnswer: EN_U6_L3_RUBRIC_EX3_SET.modelAnswer,
            localRequiredKeywords: EN_U6_L3_RUBRIC_EX3_SET.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l3-s2-qconf',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l3-ex3-conflict',
            localExactMode: 'english',
            prompt: 'Ex 3 (3): Write the conflict (problem) in "The Clever Fox".',
            placeholder: 'Explain what the fox desired from the crow...',
            hint: 'Look at sentences 2 and 3 to see what item sparked the fox’s wish.',
            modelAnswer: EN_U6_L3_RUBRIC_EX3_CONFLICT.modelAnswer,
            localRequiredKeywords: EN_U6_L3_RUBRIC_EX3_CONFLICT.requiredConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u6-l3-s3',
      title: 'Story Types & Elements Practice (ص ٩٠–٩١)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u6-l3-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Match each of the seven story types from Tip (1) with its official definition.',
            pairs: [
              { id: 'u6l3-m1', left: 'Fiction', right: 'Stories made up with imaginary characters' },
              { id: 'u6l3-m2', left: 'Non-fiction', right: 'True stories based on real events and real characters' },
              { id: 'u6l3-m3', left: 'Folk stories', right: 'Traditional stories that often contain lessons' },
              { id: 'u6l3-m4', left: 'Adventure stories', right: 'Exciting journeys taken by brave characters' },
              { id: 'u6l3-m5', left: 'Comic stories', right: 'Funny stories full of humor' },
              { id: 'u6l3-m6', left: 'Historical stories', right: 'Stories based on real events from the past' },
              { id: 'u6l3-m7', left: 'Fables', right: 'Short tales that teach a moral, often featuring talking animals' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! أتقنتَ أنواع القصص السبعة بتعريفاتها الرسمية كاملةً.',
              incorrect: 'راجع Tip (1) والبطاقات التعليمية ثم أعد المطابقة.',
            },
          },
        },
        {
          id: 'en-t-u6-l3-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 3: Sort each part of "The Clever Fox" into its matching Story Element.',
            buckets: [
              { id: 'setting', label: 'Setting' },
              { id: 'characters', label: 'Characters' },
              { id: 'conflict', label: 'Conflict' },
              { id: 'solution', label: 'Solution (Ending)' },
            ],
            items: [
              { id: 'u6l3-s1', text: 'Once upon a time in a far away forest', bucketId: 'setting' },
              { id: 'u6l3-s2', text: 'A clever fox and a crow', bucketId: 'characters' },
              { id: 'u6l3-s3', text: 'The fox wanted the cheese in the crow’s beak', bucketId: 'conflict' },
              { id: 'u6l3-s4', text: 'The fox flattered the crow, caught the falling cheese, and ran away', bucketId: 'solution' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! حلّلتَ عناصر القصة الأربعة في «الثعلب الذكي» بدقة.',
              incorrect: 'تذكّر: Setting الزمان والمكان، Characters الشخصيات، Conflict المشكلة، Solution نهاية الحدث.',
            },
          },
        },
        {
          id: 'en-t-u6-l3-s3-order',
          type: 'orderFlowBuilder',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            prompt: 'Ex 4: Retell "The Clever Fox" in chronological order using sequence adverbs.',
            items: [
              { id: 'u6l3-o1', label: 'First, a clever fox saw a crow holding cheese in a far away forest.' },
              { id: 'u6l3-o2', label: 'Next, the fox praised the crow’s looks and asked to hear her sweet voice.' },
              { id: 'u6l3-o3', label: 'Then, the pleased crow opened her beak to sing, and the cheese fell down.' },
              { id: 'u6l3-o4', label: 'Finally, the fox caught the cheese quickly and ran away.' },
            ],
            correctOrder: ['u6l3-o1', 'u6l3-o2', 'u6l3-o3', 'u6l3-o4'],
            feedback: {
              correct: 'رائع يا متعلم! أعدتَ سرد الفابلة بترتيب البداية والوسط والذروة والنهاية عبر ظروف التسلسل.',
              incorrect: 'رتّب الأحداث منطقيًا: رؤية الغراب بالجبنة -> مديح الثعلب -> الغناء وسقوط الجبنة -> التقاطها والفرار.',
            },
          },
        },
        // Inline MCQ key sequence continues: c, b
        {
          id: 'en-t-u6-l3-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L3 · The Clever Fox · ص ٩٠',
            question: 'What moral lesson does the fable "The Clever Fox" teach readers?',
            options: [
              { id: 'a', text: 'Never listen to songs near tall forest trees', isCorrect: false, feedback: 'غير صحيح؛ المشكلة لم تكن في الغناء بل في الانخداع بالإطراء الزائف.' },
              { id: 'b', text: 'Always share cheese only with passing foxes', isCorrect: false, feedback: 'غير صحيح؛ لم يعطِ الغراب الجبنة طواعيةً بل خُدع وفقدها.' },
              { id: 'c', text: 'Do not let false praise trick you into foolish choices', isCorrect: true, feedback: 'ممتاز! تحذر الفابلة من الانخداع بالمديح المبالغ فيه لمن يطمع في مصلحته.' },
              { id: 'd', text: 'Sing loudly whenever you hold food in your beak', isCorrect: false, feedback: 'غير صحيح؛ فتح المنقار للغناء هو ما أضاع الجبنة.' },
            ],
            explanation: 'المغزى الأخلاقي في فابلة «الثعلب الذكي»: الحذر من المديح المزيّف والتفكير قبل التصرّف.',
          },
        },
        {
          id: 'en-t-u6-l3-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L3 · Tip (1) · ص ٩٠',
            question: 'Which type of story teaches a moral and often features talking animals?',
            options: [
              { id: 'a', text: 'Non-fiction', isCorrect: false, feedback: 'غير صحيح؛ القصص الواقعية Non-fiction تستند إلى أحداث وشخصيات حقيقية.' },
              { id: 'b', text: 'Fables', isCorrect: true, feedback: 'صحيح تمامًا! Fables هي الحكايات القصيرة الهادفة التي تضم حيوانات متكلمة غالبًا.' },
              { id: 'c', text: 'Historical stories', isCorrect: false, feedback: 'غير صحيح؛ القصص التاريخية تبني أحداثها على وقائع حقيقية من الماضي.' },
              { id: 'd', text: 'Comic stories', isCorrect: false, feedback: 'غير صحيح؛ القصص الكوميدية تعتمد على الفكاهة والضحك لا الحيوانات المتكلمة تحديدًا.' },
            ],
            explanation: 'التعريف الرسمي في Tip (1) ص ٩٠ والقاموس: Fables قصص قصيرة تعلّم درسًا أخلاقيًا وتضم حيوانات متكلمة غالبًا.',
          },
        },
      ],
    },
  ],
};
