import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  EN_U5_L4_FLASHCARDS,
  EN_U5_L5_FLASHCARDS,
  EN_U5_L6_FLASHCARDS,
} from './u5-flashcards';

// ---------------------------------------------------------------------------
// Unit 5 Lessons 4–6 Rubrics (Uncontracted canonical forms only)
// ---------------------------------------------------------------------------

export const EN_U5_L4_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u5-l4-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l4',
  sectionId: 'en-p3t1-u5-l4-s2',
  prompt: 'Ex 5 (1): What changes happened at the school because of the garden?',
  modelAnswer:
    'Students threw less trash on the ground, showed more respect for the environment, and added art around the school.',
  requiredConcepts: [
    'less trash|more respect|respect for the environment|respect the environment|respected the environment|added art|more art|cleaner',
  ],
  forbiddenConcepts: ['more trash|less respect|no respect|no changes|not change'],
  acceptedFormulas: [
    'Students threw less trash on the ground and showed more respect for the environment.',
  ],
  commonMisconceptions: [
    'Saying only the plants changed while the students’ behavior stayed the same.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L4_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u5-l4-read-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l4',
  sectionId: 'en-p3t1-u5-l4-s2',
  prompt: 'Ex 5 (2): How did the project affect Nancy and Amal?',
  modelAnswer:
    'Nancy discovered a love for growing food and wanted to study agriculture, while Amal became one of the most dedicated gardeners and came early to water the plants.',
  requiredConcepts: ['agriculture|growing food', 'dedicated|early|water'],
  acceptedFormulas: [
    'Nancy wanted to study agriculture, and Amal became a dedicated gardener.',
  ],
  commonMisconceptions: [
    'Forgetting either Nancy’s interest in agriculture or Amal’s transformation from almost quitting to dedication.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L4_RUBRIC_Q3: QuestionRubric = {
  questionId: 'en-q-u5-l4-read-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l4',
  sectionId: 'en-p3t1-u5-l4-s2',
  prompt: 'Ex 5 (3): What did Zeina realize about honesty and leadership?',
  modelAnswer:
    'Zeina realized that being honest with others and with yourself helps people trust you and makes you a better leader.',
  requiredConcepts: ['honest|honesty', 'trust|leader'],
  acceptedFormulas: [
    'Being honest helps people trust you and makes you a better leader.',
  ],
  commonMisconceptions: [
    'Claiming leaders should hide mistakes and pretend to be perfect.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L4_RUBRIC_Q4: QuestionRubric = {
  questionId: 'en-q-u5-l4-read-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l4',
  sectionId: 'en-p3t1-u5-l4-s2',
  prompt: "Ex 5 (4): How did Zeina's limits help her become a better leader?",
  modelAnswer:
    'By talking honestly about her limits and not pretending to be perfect, she connected with her team and helped others trust her.',
  requiredConcepts: [
    'limits|weaknesses|boundaries',
    'honest|honestly|truth|trust|not pretend|not pretending|connected|connect',
  ],
  forbiddenConcepts: ['give up|gave up|quit|stopped leading|hide mistakes|hid mistakes'],
  acceptedFormulas: [
    'She talked honestly about her limits and did not pretend to be perfect.',
  ],
  commonMisconceptions: [
    'Saying Zeina’s limits made her give up on leading the team.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L5_RUBRIC_DLG1: QuestionRubric = {
  questionId: 'en-q-u5-l5-dlg-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l5',
  sectionId: 'en-p3t1-u5-l5-s2',
  prompt: 'Ex 2 (1): What is the first step in the design thinking process?',
  modelAnswer: 'The first step is to understand the users and what they need.',
  requiredConcepts: ['understand', 'users|needs|need|people'],
  acceptedFormulas: [
    'First, you must understand the users and what they need.',
  ],
  commonMisconceptions: [
    'Saying the first step is testing a finished product before understanding users.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L5_RUBRIC_DLG2: QuestionRubric = {
  questionId: 'en-q-u5-l5-dlg-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l5',
  sectionId: 'en-p3t1-u5-l5-s2',
  prompt: 'Ex 2 (2): Summarize the main steps of design thinking in the conversation.',
  modelAnswer:
    'First understand the users, then brainstorm ideas, next make a simple prototype, and finally test and keep improving it.',
  requiredConcepts: [
    'understand',
    'brainstorm|ideas',
    'prototype|model',
    'test|improve|improving',
  ],
  acceptedFormulas: [
    'First understand, then brainstorm, next make a prototype, and keep improving it.',
  ],
  commonMisconceptions: [
    'Omitting prototyping or iterative improvement after testing.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L5_RUBRIC_DLG3: QuestionRubric = {
  questionId: 'en-q-u5-l5-dlg-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l5',
  sectionId: 'en-p3t1-u5-l5-s2',
  prompt: 'Ex 2 (3): Why do you think being practical is important when designing something?',
  modelAnswer:
    'Being practical is important because a design must be useful and work effectively in real life to solve people’s problems.',
  requiredConcepts: [
    'useful|effective|effectively|work|works',
    'solve|solves|real|people|users|problems|problem',
  ],
  acceptedFormulas: [
    'Because a practical design is useful and solves real problems for people.',
  ],
  commonMisconceptions: [
    'Saying designs only need to look unusual even if nobody can use them.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L6_RUBRIC_HW1: QuestionRubric = {
  questionId: 'en-q-u5-l6-hw-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l6',
  sectionId: 'en-p3t1-u5-l6-s2',
  prompt: 'Model Review (1): ..... , our group wants to solve the problem of students forgetting their homework.',
  modelAnswer: 'First',
  requiredConcepts: ['first|firstly'],
  acceptedFormulas: ['First', 'Firstly'],
  commonMisconceptions: ['Starting the very first sentence with "Finally" or "Next".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L6_RUBRIC_HW2: QuestionRubric = {
  questionId: 'en-q-u5-l6-hw-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l6',
  sectionId: 'en-p3t1-u5-l6-s2',
  prompt: 'Model Review (2): ..... , we will test it by giving the chart to a group of students and ask them to use it for one week.',
  modelAnswer: 'Next',
  requiredConcepts: ['next|then|after that'],
  acceptedFormulas: ['Next', 'Then', 'After that'],
  commonMisconceptions: ['Using an opening adverb like "First" or a closing adverb like "Finally" in the middle step.'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L6_RUBRIC_HW3: QuestionRubric = {
  questionId: 'en-q-u5-l6-hw-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l6',
  sectionId: 'en-p3t1-u5-l6-s2',
  prompt: 'Model Review (3): ..... , we will ask for feedback from the students and teachers.',
  modelAnswer: 'Then',
  requiredConcepts: ['next|then|after that'],
  acceptedFormulas: ['Then', 'Next', 'After that'],
  commonMisconceptions: ['Using "First" or "Finally" before the last sentence of the review.'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L6_RUBRIC_HW4: QuestionRubric = {
  questionId: 'en-q-u5-l6-hw-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l6',
  sectionId: 'en-p3t1-u5-l6-s2',
  prompt: "Model Review (4): ..... , if they do not, we can change the design or add space for parents' notes.",
  modelAnswer: 'Finally',
  requiredConcepts: ['finally|lastly|in conclusion'],
  acceptedFormulas: ['Finally', 'Lastly', 'In conclusion'],
  commonMisconceptions: ['Using "First" or "Next" to introduce the final improvement step.'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L6_RUBRIC_REVIEW: QuestionRubric = {
  questionId: 'en-q-u5-l6-review',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l6',
  sectionId: 'en-p3t1-u5-l6-s2',
  prompt:
    "Your Task (Design Process Review, ~110 words): Write a review describing your group's design project and the steps you followed.",
  modelAnswer:
    'First, our group wanted to solve a real school problem because many students felt confused during morning breaks and forgot their club times. After talking closely with classmates, we defined our challenge clearly and started a quick design sprint. Next, we began to brainstorm many creative ideas—some crazy and others practical. We chose to build a colorful Welcome Buddy board and a simple cardboard prototype schedule for each classroom door. Then, we tested our prototype for one week and asked students and teachers for honest feedback. Finally, we improved the design by adding larger labels and brighter colors. Working together taught us that small ideas become great solutions!',
  requiredConcepts: [
    'problem|challenge|challenges|issue|confused|forget|forgetting',
    'define|defined|understand|classmates|students|closely|empathy',
    'brainstorm|idea|ideas|solution|solutions|crazy|practical|buddy',
    'prototype|model|design|chart|board|schedule|plan',
    'first|next|then|after that|finally',
    'test|tested|feedback|improve|improved|change|better',
  ],
  commonMisconceptions: [
    'Writing fewer than 85 words, omitting sequence adverbs, or skipping testing and improvement steps.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'essay',
};

export const EN_U5_L6_RUBRIC_AC_A1: QuestionRubric = {
  questionId: 'en-q-u5-l6-ac-a1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l6',
  sectionId: 'en-p3t1-u5-l6-s3',
  prompt: 'Assessment Corner A (1): In my point of ..... , Egypt is the best.',
  modelAnswer: 'view',
  requiredConcepts: ['view'],
  acceptedFormulas: ['view', 'In my point of view, Egypt is the best.'],
  commonMisconceptions: ['Choosing "define" or "practical" instead of "view".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L6_RUBRIC_AC_A2: QuestionRubric = {
  questionId: 'en-q-u5-l6-ac-a2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l6',
  sectionId: 'en-p3t1-u5-l6-s3',
  prompt: "Assessment Corner A (2): Ali's solutions were ..... . He could solve the problem.",
  modelAnswer: 'practical',
  requiredConcepts: ['practical'],
  acceptedFormulas: ['practical', "Ali's solutions were practical."],
  commonMisconceptions: ['Choosing "view" or "define" instead of the adjective "practical".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L6_RUBRIC_AC_A3: QuestionRubric = {
  questionId: 'en-q-u5-l6-ac-a3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l6',
  sectionId: 'en-p3t1-u5-l6-s3',
  prompt: 'Assessment Corner A (3): To ..... means to clearly state the problem you want to solve.',
  modelAnswer: 'define',
  requiredConcepts: ['define'],
  acceptedFormulas: [
    'define',
    'To define means to clearly state the problem you want to solve.',
  ],
  commonMisconceptions: ['Choosing "practical" or "view" instead of the verb "define".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L6_RUBRIC_AC_B_NEG: QuestionRubric = {
  questionId: 'en-q-u5-l6-ac-b-neg',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l6',
  sectionId: 'en-p3t1-u5-l6-s3',
  prompt:
    'B. Language (Follow-up): Write the negative imperative command warning someone not to pause or doubt themselves (verb: hesitate).',
  modelAnswer: 'Do not hesitate.',
  requiredConcepts: ['do not hesitate'],
  acceptedFormulas: [
    'Do not hesitate.',
    "Don't hesitate.",
    'Do not hesitate. Trust your abilities.',
    "Don't hesitate. Trust your abilities.",
  ],
  commonMisconceptions: [
    'Using "Aren\'t hesitate", "Isn\'t hesitate", "Doesn\'t hesitate", or positive "Hesitate".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U5_L6_RUBRIC_PARA_DESIGN: QuestionRubric = {
  questionId: 'en-q-u5-l6-para-design',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u5-l6',
  sectionId: 'en-p3t1-u5-l6-s3',
  prompt:
    'C. Writing (3): Write a paragraph of about (110) words about using the design thinking process to solve a problem. Using sequence adverbs.',
  modelAnswer:
    'Using the design thinking process helps teams solve everyday problems with creativity and care. First, designers practice empathy by talking to users and watching closely to understand their real needs. Next, they define the exact problem clearly so everyone shares one focus. Then, the group brainstorms many ideas without judging any suggestion, mixing crazy thoughts with practical solutions. After that, they build a simple prototype, such as a paper sketch or cardboard model, instead of wasting time on a perfect version early. Finally, designers test the prototype with real people, listen to honest feedback, and improve the design until it makes sense and truly helps others.',
  requiredConcepts: [
    'design thinking|design|problem|challenge|issue',
    'first|firstly',
    'next|then|after that',
    'finally|lastly|in conclusion',
    'prototype|model|brainstorm|brainstorms|brainstormed|ideas|solution|solutions|define|users|empathy',
    'test|testing|tested|feedback|improve|improved|practical|better',
  ],
  commonMisconceptions: [
    'Writing fewer than 85 words or omitting beginning, middle, and ending sequence adverbs.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'essay',
};

export const EN_U5_L4_6_RUBRICS: Record<string, QuestionRubric> = {
  [EN_U5_L4_RUBRIC_Q1.questionId]: EN_U5_L4_RUBRIC_Q1,
  [EN_U5_L4_RUBRIC_Q2.questionId]: EN_U5_L4_RUBRIC_Q2,
  [EN_U5_L4_RUBRIC_Q3.questionId]: EN_U5_L4_RUBRIC_Q3,
  [EN_U5_L4_RUBRIC_Q4.questionId]: EN_U5_L4_RUBRIC_Q4,
  [EN_U5_L5_RUBRIC_DLG1.questionId]: EN_U5_L5_RUBRIC_DLG1,
  [EN_U5_L5_RUBRIC_DLG2.questionId]: EN_U5_L5_RUBRIC_DLG2,
  [EN_U5_L5_RUBRIC_DLG3.questionId]: EN_U5_L5_RUBRIC_DLG3,
  [EN_U5_L6_RUBRIC_HW1.questionId]: EN_U5_L6_RUBRIC_HW1,
  [EN_U5_L6_RUBRIC_HW2.questionId]: EN_U5_L6_RUBRIC_HW2,
  [EN_U5_L6_RUBRIC_HW3.questionId]: EN_U5_L6_RUBRIC_HW3,
  [EN_U5_L6_RUBRIC_HW4.questionId]: EN_U5_L6_RUBRIC_HW4,
  [EN_U5_L6_RUBRIC_REVIEW.questionId]: EN_U5_L6_RUBRIC_REVIEW,
  [EN_U5_L6_RUBRIC_AC_A1.questionId]: EN_U5_L6_RUBRIC_AC_A1,
  [EN_U5_L6_RUBRIC_AC_A2.questionId]: EN_U5_L6_RUBRIC_AC_A2,
  [EN_U5_L6_RUBRIC_AC_A3.questionId]: EN_U5_L6_RUBRIC_AC_A3,
  [EN_U5_L6_RUBRIC_AC_B_NEG.questionId]: EN_U5_L6_RUBRIC_AC_B_NEG,
  [EN_U5_L6_RUBRIC_PARA_DESIGN.questionId]: EN_U5_L6_RUBRIC_PARA_DESIGN,
};

// ---------------------------------------------------------------------------
// Lesson 4: Story Time — Chapter Five: The Impact of Growth (pp. 78–79)
// ---------------------------------------------------------------------------

export const ENGLISH_U5_LESSON_4: LessonPack = {
  id: 'en-p3t1-u5-l4',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u5',
  order: 29,
  title: 'Lesson 4: Story Time — The Impact of Growth (Ch. 5)',
  subtitle: 'قصة حديقة المدرسة (الفصل الخامس: أثر النمو على الفريق والأمانة القيادية) (ص ٧٨–٧٩)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u5/cover-u5.jpg',
  summary:
    'يتابع المتعلم الفصل الخامس من قصة "The School Garden Project" في نهاية العام الدراسي، ليرى أثر الحديقة في سلوك المتعلمين وفي نانسي ونهى وأمل، وقيمة الصدق حول الحدود الشخصية في قيادة زينة.',
  objectives: [
    'يحدد الأثر البيئي والشخصي لمشروع الحديقة على المدرسة ونانسي ونهى وأمل.',
    'يشرح دور الصدق ومعرفة الحدود (Self-Awareness) في بناء الثقة حول القائد.',
    'يتقن مفردات agriculture وquit وdedicated وgrowth وhonestly وlimits وimpact وtrust.',
  ],
  prevLessonId: 'en-p3t1-u5-l3',
  nextLessonId: 'en-p3t1-u5-l5',
  mediaAssets: ['english/u5/cover-u5.jpg'],
  flashcards: EN_U5_L4_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u5-l4-s1',
      title: 'مدخل الفصل الخامس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u5-l4-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 4: Story Time — The School Garden Project',
            subtitle: 'Chapter Five: The Impact of Growth — ص ٧٨–٧٩',
            badge: 'الدرس ٤ من ٦',
            durationMin: 30,
            body: 'التغيّر الأكبر لم يحدث في التربة والنباتات فحسب، بل في نفوس أفراد الفريق! نكتشف في هذا الفصل كيف نضجت زينة ورفاقها بالعمل والأمانة.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u5-l4-s2',
      title: 'Reading: Chapter Five — The Impact of Growth (ص ٧٨–٧٩)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u5-l4-s2-story',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'The School Garden Project — Chapter Five: The Impact of Growth',
            body: 'At the end of the school year, Zeina looked around the garden and smiled. It started with just an idea. Now it was a real space—full of green plants, colors, and life. But the biggest change wasn’t in the garden. It was in the students.\n\nStudents were now more careful with the school. They threw less trash on the ground and showed more respect for the environment.\n\nNancy discovered a love for growing food and wanted to study **agriculture**. Noha’s signs and drawings made the garden beautiful and inspired others to add art around the school.\n\nAmal, who had almost **quit**, became one of the most **dedicated** gardeners. She even came early to water the plants.\n\nZeina realized something important: being honest with others—and with yourself—helps people **trust** you. She had always talked about her limits and didn’t pretend to be perfect. That made her a better leader.\n\nThe garden project had changed the way people treated their school and each other. It had helped students grow—not just as learners, but as people.',
          },
        },
        {
          id: 'en-t-u5-l4-s2-life-skill',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'callout',
            heading: 'Life Skill & Core Value — Self-Awareness & Personal Growth Through Honesty (p. 79)',
            body: '**Self-Awareness:** Zeina understood her strengths and weaknesses and used them wisely.\n\n**Personal Growth Through Honesty:** Being honest with others helped Zeina connect with her team. *"She had always been honest about her feelings and limits, which helped others trust her."*',
          },
        },
        {
          id: 'en-t-u5-l4-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Chapter Five Official Glossary Flashcards',
            cards: EN_U5_L4_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u5-l4-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l4-read-1',
            localExactMode: 'english',
            prompt: 'Ex 5 (1): What changes happened at the school because of the garden?',
            placeholder: 'Describe two positive school changes...',
            hint: 'Look at paragraphs 2 and 3 for changes in cleanliness, nature care, and creativity.',
            modelAnswer: EN_U5_L4_RUBRIC_Q1.modelAnswer,
            localRequiredKeywords: EN_U5_L4_RUBRIC_Q1.requiredConcepts,
            localForbiddenKeywords: EN_U5_L4_RUBRIC_Q1.forbiddenConcepts,
          },
        },
        {
          id: 'en-t-u5-l4-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l4-read-2',
            localExactMode: 'english',
            prompt: 'Ex 5 (2): How did the project affect Nancy and Amal?',
            placeholder: 'Mention both teammates...',
            hint: 'Check paragraphs 3 and 4 for the future career Nancy loved and how Amal changed her effort.',
            modelAnswer: EN_U5_L4_RUBRIC_Q2.modelAnswer,
            localRequiredKeywords: EN_U5_L4_RUBRIC_Q2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l4-s2-q3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l4-read-3',
            localExactMode: 'english',
            prompt: 'Ex 5 (3): What did Zeina realize about honesty and leadership?',
            placeholder: 'Summarize Zeina realization...',
            hint: 'Read paragraph 5 to explain what truth builds between teammates and their captain.',
            modelAnswer: EN_U5_L4_RUBRIC_Q3.modelAnswer,
            localRequiredKeywords: EN_U5_L4_RUBRIC_Q3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l4-s2-q4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l4-read-4',
            localExactMode: 'english',
            prompt: "Ex 5 (4): How did Zeina's limits help her become a better leader?",
            placeholder: 'Explain why talking openly helped...',
            hint: 'Read paragraph 5 for how talking openly about imperfections strengthened her bond with others.',
            modelAnswer: EN_U5_L4_RUBRIC_Q4.modelAnswer,
            localRequiredKeywords: EN_U5_L4_RUBRIC_Q4.requiredConcepts,
            localForbiddenKeywords: EN_U5_L4_RUBRIC_Q4.forbiddenConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u5-l4-s3',
      title: 'Vocabulary & Comprehension Practice (Ex 3 & 4, ص ٧٩)',
      kind: 'activity',
      tiles: [
        // Inline MCQ key sequence continues: c, b, d, a
        {
          id: 'en-t-u5-l4-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L4 · Ex 3 (1) · ص ٧٩',
            question: 'Farmers work in the field of ..... to grow food.',
            options: [
              { id: 'a', text: 'industry', isCorrect: false, feedback: 'غير صحيح؛ industry تعني الصناعة في المصانع وليست زراعة الغذاء.' },
              { id: 'b', text: 'trade', isCorrect: false, feedback: 'غير صحيح؛ trade تعني التجارة وتبادل السلع لا زراعة المحاصيل.' },
              { id: 'c', text: 'agriculture', isCorrect: true, feedback: 'ممتاز! agriculture تعني مجال الزراعة وإنتاج الغذاء كما في القاموس.' },
              { id: 'd', text: 'design', isCorrect: false, feedback: 'غير صحيح؛ design تعني التصميم وليست المجال الزراعي للمزارعين.' },
            ],
            explanation: 'السؤال الأول في Ex 3 (ص ٧٩): يعمل المزارعون في مجال الزراعة (agriculture) لإنتاج الغذاء.',
          },
        },
        {
          id: 'en-t-u5-l4-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L4 · Ex 3 (2) · ص ٧٩',
            question: "After a long day's work, he decided to ..... the job and find another one.",
            options: [
              { id: 'a', text: 'join', isCorrect: false, feedback: 'غير صحيح؛ join تعني الالتحاق بالعمل والانضمام إليه لا تركه.' },
              { id: 'b', text: 'quit', isCorrect: true, feedback: 'أحسنت! الفعل quit يعني ترك العمل أو التوقف عنه لصعوبته.' },
              { id: 'c', text: 'enjoy', isCorrect: false, feedback: 'غير صحيح؛ لو استمتع بالعمل لما قرر البحث عن عمل آخر.' },
              { id: 'd', text: 'build', isCorrect: false, feedback: 'غير صحيح؛ build تعني البناء ولا تناسب سياق الاستقالة من الوظيفة.' },
            ],
            explanation: 'السؤال الثاني في Ex 3 (ص ٧٩): quit تعني التوقف عن عمل ما والبحث عن بديل.',
          },
        },
        {
          id: 'en-t-u5-l4-s3-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L4 · Ex 3 (3) · ص ٧٩',
            question: 'She is ..... to her studies and does her homework on time.',
            options: [
              { id: 'a', text: 'lazy', isCorrect: false, feedback: 'غير صحيح؛ الكسول لا يؤدي واجباته بانتظام وفي وقتها.' },
              { id: 'b', text: 'late', isCorrect: false, feedback: 'غير صحيح؛ الجملة تؤكد التزامها بالموعد المحدد لأداء واجبها.' },
              { id: 'c', text: 'angry', isCorrect: false, feedback: 'غير صحيح؛ angry تصف الغضب ولا تصف الإخلاص في الدراسة.' },
              { id: 'd', text: 'dedicated', isCorrect: true, feedback: 'صحيح تمامًا! dedicated تعني مخلصة وملتزمة بشدة بمهمتها ودراستها.' },
            ],
            explanation: 'تعريف dedicated الرسمي: شديد الالتزام والتفاني في مهمة أو هدف.',
          },
        },
        {
          id: 'en-t-u5-l4-s3-mcq4',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L4 · Ex 3 (4) · ص ٧٩',
            question: 'I ..... my friends. I always ask them for advice.',
            options: [
              { id: 'a', text: 'trust', isCorrect: true, feedback: 'ممتاز! طلب النصيحة الدائم من الأصدقاء يدل على الثقة بهم (trust).' },
              { id: 'b', text: 'teach', isCorrect: false, feedback: 'غير صحيح؛ من يطلب النصيحة يستشير من يثق برأيهم لا يعلّمهم هنا.' },
              { id: 'c', text: 'copy', isCorrect: false, feedback: 'غير صحيح؛ copy تعني التقليد أو النسخ ولا تعبّر عن طلب المشورة.' },
              { id: 'd', text: 'blame', isCorrect: false, feedback: 'غير صحيح؛ blame تعني إلقاء اللوم وهو نقيض العلاقة القائمة على النصيحة.' },
            ],
            explanation: 'السؤال الرابع في Ex 3 (ص ٧٩): نثق بأصدقائنا (trust) حين نطلب منهم النصيحة.',
          },
        },
        {
          id: 'en-t-u5-l4-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4: Sort each Chapter Five statement into True (T) or False (F).',
            buckets: [
              { id: 'true', label: 'True (T)' },
              { id: 'false', label: 'False (F)' },
            ],
            items: [
              { id: 'u5l4-tf1', text: 'Zeina smiled because the garden was full of green plants and colors.', bucketId: 'true' },
              { id: 'u5l4-tf2', text: 'The biggest change happened only in the garden.', bucketId: 'false' },
              { id: 'u5l4-tf3', text: 'Students became more respectful to the environment.', bucketId: 'true' },
              { id: 'u5l4-tf4', text: 'Amal was not interested in the garden project at the end.', bucketId: 'false' },
              { id: 'u5l4-tf5', text: 'The garden project helped students grow not just as learners, but as people.', bucketId: 'true' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! صنّفتَ عبارات الصواب والخطأ الخمس وفق أحداث الفصل الخامس بدقة.',
              incorrect: 'تذكّر: التغيّر الأكبر كان في نفوس المتعلمين لا النباتات فقط، وأمل أصبحت من أكثرهم التزامًا.',
            },
          },
        },
        {
          id: 'en-t-u5-l4-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Match each character in Chapter Five to the personal growth they experienced.',
            pairs: [
              { id: 'u5l4-m1', left: 'Nancy', right: 'discovered a love for growing food and agriculture' },
              { id: 'u5l4-m2', left: 'Noha', right: 'inspired others to add signs and art around school' },
              { id: 'u5l4-m3', left: 'Amal', right: 'came early to water plants as a dedicated gardener' },
              { id: 'u5l4-m4', left: 'Zeina', right: 'earned team trust by being honest about her limits' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! ربطتَ أثر الحديقة بكل شخصية في الفصل الخامس بدقة.',
              incorrect: 'راجع الفقرات ٣–٥ من الفصل الخامس ثم أعد المطابقة.',
            },
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 5: Let's Talk — Amir & Magdy / Layla & Omar (pp. 80–81)
// ---------------------------------------------------------------------------

export const ENGLISH_U5_LESSON_5: LessonPack = {
  id: 'en-p3t1-u5-l5',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u5',
  order: 30,
  title: "Lesson 5: Let's Talk — Discussing Design Thinking",
  subtitle: 'حوار أمير ومجدي · لعب الأدوار ليلى وعمر عبر Learner A / B · مهارة تأكيد الفهم وإعادة الكلمات المفتاحية (ص ٨٠–٨١)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'english/u5/cover-u5.jpg',
  summary:
    'يتدرّب المتعلم على شرح خطوات التفكير التصميمي بالمحادثة الودودة عبر حوار أمير ومجدي ثم لعب الأدوار (Learner A / Learner B) في حوار ليلى وعمر وتطبيق نصيحتي الأسئلة التوضيحية وتكرار الكلمات المفتاحية.',
  objectives: [
    'يلخص خطوات التفكير التصميمي الأربع من حوار أمير ومجدي.',
    'يوظف الأسئلة التوضيحية وتكرار الكلمات المفتاحية لإظهار الإصغاء النشط أثناء الحوار.',
    'يتقن معاني مفردات come up with وmake sense وperfect وprocess.',
  ],
  prevLessonId: 'en-p3t1-u5-l4',
  nextLessonId: 'en-p3t1-u5-l6',
  mediaAssets: ['english/u5/cover-u5.jpg'],
  flashcards: EN_U5_L5_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u5-l5-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u5-l5-s1-hero',
          type: 'heroBanner',
          data: {
            title: "Lesson 5: Let's Talk — Learning About Design Thinking",
            subtitle: 'Amir & Magdy · Layla & Omar Role-Play · Active Listening Tips (pp. 80–81)',
            badge: 'الدرس ٥ من ٦',
            durationMin: 25,
            body: 'كيف تشرح فكرة التصميم لصديقك ببساطة، وكيف تُظهر له أنك تصغي إليه باهتمام؟ نتدرّب على ذلك عبر حوارَي الدرس الخامس ولعب الأدوار.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u5-l5-s2',
      title: 'Dialog 1: Amir & Magdy + Conversation Tip (ص ٨٠)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u5-l5-s2-dialog',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Learning About Design Thinking — Amir & Magdy',
            body: '**Amir:** Hi Magdy, do you know what design thinking is?\n**Magdy:** Not really. What is it?\n**Amir:** It is a way to solve problems by doing some steps. First, you must understand the users and what they need. This part might take some time, but it is important.\n**Magdy:** Okay, what comes next?\n**Amir:** Next, think of many ideas. Be creative and do not worry about being **perfect**.\n**Magdy:** Got it. Then?\n**Amir:** Then, you should make a simple model or drawing called a prototype.\n**Magdy:** Is it okay if it is not perfect?\n**Amir:** Yes! Design thinking is a **process** where you improve your prototype many times.\n**Magdy:** That **makes sense**. What happens after making the prototype?\n**Amir:** Finally, test it and ask people what they think. Then, fix it and make it better. Keep it **practical** and useful.\n**Magdy:** Thanks! So, first understand, then brainstorm, next make a prototype, and keep improving it.\n**Amir:** Exactly! If you do this, you might make something really great.',
          },
        },
        {
          id: 'en-t-u5-l5-s2-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Conversation Tip — Ask Questions to Keep the Talk Clear (p. 80)',
            body: 'Ask questions to keep the conversation clear and active. When you are learning something new, like design thinking, it is helpful to ask questions like **"What is next?"** or **"Is it okay if...?"** This shows you are interested and helps you understand better. It also keeps the talk flowing naturally.',
          },
        },
        {
          id: 'en-t-u5-l5-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 5 · Lesson 5 Official Glossary Flashcards',
            cards: EN_U5_L5_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u5-l5-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l5-dlg-1',
            localExactMode: 'english',
            prompt: 'Ex 2 (1): What is the first step in the design thinking process?',
            placeholder: 'State the opening design stage...',
            hint: 'Check Amir’s first explanation about knowing who will apply the product.',
            modelAnswer: EN_U5_L5_RUBRIC_DLG1.modelAnswer,
            localRequiredKeywords: EN_U5_L5_RUBRIC_DLG1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l5-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l5-dlg-2',
            localExactMode: 'english',
            prompt: 'Ex 2 (2): Summarize the main steps of design thinking in the conversation.',
            placeholder: 'List the four steps in order...',
            hint: 'Follow Magdy’s final summary line listing the four stages from start to finish.',
            modelAnswer: EN_U5_L5_RUBRIC_DLG2.modelAnswer,
            localRequiredKeywords: EN_U5_L5_RUBRIC_DLG2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l5-s2-q3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l5-dlg-3',
            localExactMode: 'english',
            prompt: 'Ex 2 (3): Why do you think being practical is important when designing something?',
            placeholder: 'Explain why practicality matters...',
            hint: 'Think about how designs must actually function well in daily life.',
            modelAnswer: EN_U5_L5_RUBRIC_DLG3.modelAnswer,
            localRequiredKeywords: EN_U5_L5_RUBRIC_DLG3.requiredConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u5-l5-s3',
      title: 'Role-Play (Layla & Omar) + Real Talk Tip + Vocabulary (ص ٨١)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u5-l5-s3-rp',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Role-Play: Layla & Omar (Take turns as Learner A / Learner B)',
            body: 'Two partners practice the conversation below and then switch roles as **Learner A** (Layla) and **Learner B** (Omar):\n\n**Learner A (Layla):** Do you know what **design thinking** is?\n**Learner B (Omar):** A little bit. It is about solving problems, right?\n**Learner A (Layla):** Yes! First, you need to **understand** the people who will use your idea.\n**Learner B (Omar):** Okay, and then?\n**Learner A (Layla):** Then you **brainstorm**, which means coming up with many creative ideas.\n**Learner B (Omar):** Sounds fun!\n**Learner A (Layla):** After that, build a simple **prototype** and test it.\n**Learner B (Omar):** And if it does not work?\n**Learner A (Layla):** That is okay. The process can be improved, so you try again till it gets better.\n**Learner B (Omar):** Got it! Keep it **practical** and useful.',
          },
        },
        {
          id: 'en-t-u5-l5-s3-realtalk',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Real Talk Tip — Repeat Key Words to Show Listening (p. 81)',
            body: 'Repeat key words to show you are listening and learning. When someone teaches you something new, repeating important words like **"prototype"** in your reply helps you understand and remember. It also shows interest and keeps the conversation flowing naturally.\n\n- **Learner A:** *"We start by building a prototype."*\n- **Learner B:** *"Oh, so the prototype is like a test model, right?"*',
          },
        },
        {
          id: 'en-t-u5-l5-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4: Match the words from column A with their meanings from column B.',
            pairs: [
              { id: 'u5l5-m1', left: 'come up with', right: 'to invent or think of an idea or plan' },
              { id: 'u5l5-m2', left: 'make sense', right: 'logically correct; easy to understand' },
              { id: 'u5l5-m3', left: 'perfect', right: 'as good as possible; ideal' },
              { id: 'u5l5-m4', left: 'process', right: 'a series of steps or actions taken to achieve something' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ مفردات الدرس الخامس الأربع بدقة تامة وفق ص ٨١.',
              incorrect: 'راجع البطاقات التعليمية وحوار أمير ومجدي ثم أعد المطابقة.',
            },
          },
        },
        // Inline MCQ key sequence continues: c, b
        {
          id: 'en-t-u5-l5-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L5 · Layla & Omar · ص ٨١',
            question: 'What should you do if a prototype does not work on the first try, according to Layla?',
            options: [
              { id: 'a', text: 'Quit the project and throw away the notes', isCorrect: false, feedback: 'غير صحيح؛ التصميم يعتمد على المحاولة المتكررة لا الاستسلام عند أول عقبة.' },
              { id: 'b', text: 'Stop asking people what they think', isCorrect: false, feedback: 'غير صحيح؛ الاستماع لآراء الناس هو الذي يكشف نقاط التحسين في النموذج.' },
              { id: 'c', text: 'Improve the process and try again till it gets better', isCorrect: true, feedback: 'ممتاز! أكدت ليلى أن العملية قابلة للتحسين وأننا نحاول مجددًا حتى تتحسن.' },
              { id: 'd', text: 'Wait until someone else builds a perfect product', isCorrect: false, feedback: 'غير صحيح؛ لا يصبح النموذج مثاليًا من المحاولة الأولى بل بالتعديل المستمر.' },
            ],
            explanation: 'ردّت ليلى في ص ٨١: "The process can be improved, so you try again till it gets better."',
          },
        },
        {
          id: 'en-t-u5-l5-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L5 · Conversation Tip · ص ٨٠',
            question: 'Which question shows active listening when learning a new step-by-step process?',
            options: [
              { id: 'a', text: 'Why are you talking so slowly today?', isCorrect: false, feedback: 'غير صحيح؛ هذا سؤال غير ودود ولا يساعد على متابعة الخطوات بوضوح.' },
              { id: 'b', text: 'Okay, what comes next after brainstorming?', isCorrect: true, feedback: 'صحيح تمامًا! طرح أسئلة مثل "What comes next?" يبقي الحوار نشطًا ومفهومًا.' },
              { id: 'c', text: 'I already know everything, so stop now.', isCorrect: false, feedback: 'غير صحيح؛ هذه العبارة توقف الحوار وتتناقض مع الإصغاء الفعّال.' },
              { id: 'd', text: 'Can we talk about football instead?', isCorrect: false, feedback: 'غير صحيح؛ تغيير الموضوع يفصل الحوار عن خطوات التصميم.' },
            ],
            explanation: 'تنص نصيحة Conversation Tip (ص ٨٠) على طرح أسئلة متابعة مثل "What comes next?" أو "Is it okay if...?".',
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 6: Try, Learn, and Improve + Assessment Corner (pp. 82–84)
// ---------------------------------------------------------------------------

export const ENGLISH_U5_LESSON_6: LessonPack = {
  id: 'en-p3t1-u5-l6',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u5',
  order: 31,
  title: 'Lesson 6: Try, Learn, and Improve & Assessment Corner',
  subtitle: 'كتابة مراجعة عملية حل المشكلة · نموذج Helping Students Remember Homework · ركن التقييم والتقييم الذاتي (ص ٨٢–٨٤)',
  durationMin: 40,
  contentVersion: 1,
  coverImage: 'english/u5/cover-u5.jpg',
  summary:
    'يتعلّم المتعلم كتابة مراجعة لعملية حل مشكلة باستخدام ظروف التسلسل ومفردات التفكير التصميمي عبر مثال مستقل ونموذج Helping Students Remember Homework، ثم ينجز ركن التقييم والتقييم الذاتي.',
  objectives: [
    'يكمل فراغات نموذج مراجعة لوحة تذكير الواجبات بظروف التسلسل المناسبة.',
    'يكتب مراجعة (~١١٠ كلمات) وفقرة ركن التقييم (~١١٠ كلمات) عن استخدام التفكير التصميمي لحل مشكلة بظروف التسلسل.',
    'يتقن أسئلة ركن التقييم A وB (view / practical / define وDon\'t hesitate / Save / died) بدقة.',
  ],
  prevLessonId: 'en-p3t1-u5-l5',
  nextLessonId: undefined,
  mediaAssets: [
    'english/u5/cover-u5.jpg',
    'english/u5/infographic-u5.png',
    'english/u5/video-u5.mp4',
    'english/u5/video-u5.vtt',
  ],
  flashcards: EN_U5_L6_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u5-l6-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u5-l6-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 6: Try, Learn, and Improve & Assessment Corner',
            subtitle: 'Writing a Design Process Review + Assessment Corner (pp. 82–84)',
            badge: 'الدرس ٦ من ٦',
            durationMin: 40,
            body: 'نختتم الوحدة الخامسة بتعلّم كتابة مراجعة متكاملة لعملية حل مشكلة بظروف التسلسل، ثم نحلّ ركن التقييم الشامل للوحدة ونراجع تأمّلنا الافتتاحي.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u5-l6-s2',
      title: 'Writing a Problem-Solving Process Review (ص ٨٢)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u5-l6-s2-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Before You Write — Target Language, Vocabulary & Review Guide (p. 82)',
            body: '**Target Language:**\n- ***First**, I tried to solve the problem, but it was difficult.*\n- ***Next**, I asked my friend for help.*\n- ***Finally**, I improved my skills and felt more confident.*\n\n**Target Vocabulary (try to include at least 6):**\n*challenges · define · prototype · solution · brainstorm · practical · buddy · sprint · closely · crazy · confused*\n\n**Writing about a problem-solving process:**\n- Start with the **problem**: explain what issues your group wants to solve.\n- State your **idea or solution**: use phrases like *"Our idea is to ..."* / *"We decided ..."*.\n- Explain how you will **test** the idea: *"We will test by ..."*.\n- Share the **feedback** collected from users.\n- Describe how you will **improve** it: *"If students like it, we will ... / If they do not like it, we can change ..."*',
          },
        },
        {
          id: 'en-t-u5-l6-s2-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مثال مستقل لهيكل المراجعة: تنظيم ركن القراءة في الفصل',
            problem:
              'Study the 4 steps of this independent design process review before completing the homework-chart gap-fill below.',
            steps: [
              {
                id: 'u5l6-w1',
                label: '1. Start with the Problem & Solution',
                formula:
                  'To begin with, our group noticed that storybooks on the back shelf were always mixed up. Our idea was to create color-coded book baskets.',
                justification: 'نبدأ بتحديد المشكلة الواقعية التي لاحظها الفريق ثم نعرض الحل العملي المقترح.',
              },
              {
                id: 'u5l6-w2',
                label: '2. Explain the Testing Plan',
                formula:
                  'After that, we tested the baskets with our class for five school days.',
                justification: 'نستخدم ظرف تسلسل وسطيًا ونشرح بوضوح مدة الاختبار وكيفية تطبيقه.',
              },
              {
                id: 'u5l6-w3',
                label: '3. Collect User Feedback',
                formula:
                  'Following this, we asked classmates and our teacher which labels were easiest to read.',
                justification: 'نجمع التغذية الراجعة الصادقة من المستخدمين الحقيقيين بعد التجربة.',
              },
              {
                id: 'u5l6-w4',
                label: '4. Improve Based on Feedback',
                formula:
                  'Lastly, because readers wanted bigger titles, we printed bold Arabic and English labels on every basket.',
                justification: 'نختم بظرف ختامي ونوضّح التطوير المبني على ملاحظات المستخدمين.',
              },
            ],
            finalAnswer: 'Problem & Idea -> Testing Plan -> User Feedback -> Improvement.',
          },
        },
        {
          id: 'en-t-u5-l6-s2-hw-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Read and Complete with Sequence Adverbs — Helping Students Remember Homework (p. 82)',
            body: '**(1) .....** , our group wants to solve the problem of students forgetting their homework. Our idea is to make a colorful homework reminder chart that students can keep in their desks.\n\n**(2) .....** , we will test it by giving the chart to a group of students and ask them to use it for one week. **(3) .....** , we will ask for feedback from the students and teachers. If students like it, we will print more charts.\n\n**(4) .....** , if they don’t, we can change the design or add space for parents’ notes.',
          },
        },
        {
          id: 'en-t-u5-l6-s2-hw-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l6-hw-1',
            localExactMode: 'english',
            prompt: 'Model Review Blank (1): ..... , our group wants to solve the problem of students forgetting their homework.',
            placeholder: 'Write the opening sequence adverb...',
            hint: 'Begin the review with an introductory transition word from Tip 1.',
            modelAnswer: EN_U5_L6_RUBRIC_HW1.modelAnswer,
            localRequiredKeywords: EN_U5_L6_RUBRIC_HW1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l6-s2-hw-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l6-hw-2',
            localExactMode: 'english',
            prompt: 'Model Review Blank (2): ..... , we will test it by giving the chart to a group of students and ask them to use it for one week.',
            placeholder: 'Write a middle sequence adverb...',
            hint: 'Use a continuation transition word for testing the chart.',
            modelAnswer: EN_U5_L6_RUBRIC_HW2.modelAnswer,
            localRequiredKeywords: EN_U5_L6_RUBRIC_HW2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l6-s2-hw-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l6-hw-3',
            localExactMode: 'english',
            prompt: 'Model Review Blank (3): ..... , we will ask for feedback from the students and teachers.',
            placeholder: 'Write a middle sequence adverb...',
            hint: 'Choose another continuation transition word before asking for comments.',
            modelAnswer: EN_U5_L6_RUBRIC_HW3.modelAnswer,
            localRequiredKeywords: EN_U5_L6_RUBRIC_HW3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l6-s2-hw-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l6-hw-4',
            localExactMode: 'english',
            prompt: "Model Review Blank (4): ..... , if they do not, we can change the design or add space for parents' notes.",
            placeholder: 'Write the closing sequence adverb...',
            hint: 'End the review with a concluding transition word from Tip 1.',
            modelAnswer: EN_U5_L6_RUBRIC_HW4.modelAnswer,
            localRequiredKeywords: EN_U5_L6_RUBRIC_HW4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l6-s2-hw-key',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'Check Complete Review — Helping Students Remember Homework (تحقق ذاتي بعد الإجابة)',
            openMode: 'single',
            items: [
              {
                id: 'u5l6-hw-full',
                title: 'اقرأ المراجعة كاملةً بعد إتمام ظروف التسلسل الأربعة',
                body: '**First**, our group wants to solve the problem of students forgetting their homework. Our idea is to make a colorful homework reminder chart that students can keep in their desks.\n\n**Next**, we will test it by giving the chart to a group of students and ask them to use it for one week. **Then**, we will ask for feedback from the students and teachers. If students like it, we will print more charts.\n\n**Finally**, if they don’t, we can change the design or add space for parents’ notes.',
              },
            ],
          },
        },
        // Inline MCQ key sequence continues: a
        {
          id: 'en-t-u5-l6-s2-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 5 · L6 · Writing Tips · ص ٨٢',
            question: 'What should a design process review explain right after testing a prototype with users?',
            options: [
              { id: 'a', text: 'The feedback collected and how the team can improve it', isCorrect: true, feedback: 'ممتاز! تنص إرشادات ص ٨٢ على ذكر التغذية الراجعة ثم توضيح كيفية تطوير التصميم.' },
              { id: 'b', text: 'The price of every pencil used in art class', isCorrect: false, feedback: 'غير صحيح؛ المراجعة تركز على التغذية الراجعة والتحسين وليس على أسعار الأقلام.' },
              { id: 'c', text: 'A completely unrelated story from last summer', isCorrect: false, feedback: 'غير صحيح؛ يجب أن تظل المراجعة مترابطة حول المشكلة والنموذج وتطويره.' },
              { id: 'd', text: 'Why nobody needs to listen to teachers or classmates', isCorrect: false, feedback: 'غير صحيح؛ آراء المستخدمين والمعلمين هي الأساس لتحسين النموذج الأولي.' },
            ],
            explanation: 'خطوات المراجعة في ص ٨٢: المشكلة -> الفكرة -> طريقة الاختبار -> التغذية الراجعة -> التحسين.',
          },
        },
        {
          id: 'en-t-u5-l6-s2-review-task',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l6-review',
            reflectionKey: 'en-ref-u5-l6-review',
            localExactMode: 'essayStructure',
            minWordCount: 85,
            prompt:
              "Your Task (Review, ~110 words): Write a review describing your group's design project and the steps you followed.",
            placeholder: 'Start with the problem -> Describe your idea -> Explain how you test and collect feedback -> Improve it...',
            hint: 'Follow the 4 parts in order using sequence transitions and at least six design terms from the box.',
            quickChips: ['First', 'Next', 'Then', 'Finally', 'define', 'brainstorm', 'prototype', 'practical', 'feedback'],
            modelAnswer: EN_U5_L6_RUBRIC_REVIEW.modelAnswer,
            localRequiredKeywords: EN_U5_L6_RUBRIC_REVIEW.requiredConcepts,
            localKeywords: [
              'sprint|challenges|solution|solutions|closely|buddy',
              'helpful|useful|creative|creativity|empathy|users',
            ],
          },
        },
        {
          id: 'en-t-u5-l6-s2-review-check',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'Self-Check Checklist — Design Project Review (~110 words)',
            items: [
              { id: 'u5l6-rc1', text: 'I started by explaining the real problem our group wanted to solve.' },
              { id: 'u5l6-rc2', text: 'I stated our idea and used at least 6 target words from Lesson 6.' },
              { id: 'u5l6-rc3', text: 'I used sequence adverbs (First, Next, Then, Finally) to organize the steps.' },
              { id: 'u5l6-rc4', text: 'I described testing, user feedback, and improvement in ~105–115 words.' },
            ],
          },
        },
        {
          id: 'en-t-u5-l6-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 5 · Final Glossary Cards (Define & Initiative)',
            cards: EN_U5_L6_FLASHCARDS.map((fc) => ({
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
      id: 'en-p3t1-u5-l6-s3',
      title: 'Assessment Corner (ص ٨٣)',
      kind: 'assessment',
      tiles: [
        {
          id: 'en-t-u5-l6-s3-a1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l6-ac-a1',
            localExactMode: 'english',
            prompt: 'A. Vocabulary (1.1) [define – practical – view]: In my point of ..... , Egypt is the best.',
            placeholder: 'Write one word from the box...',
            hint: 'Choose the noun from the box that completes the expression meaning opinion.',
            modelAnswer: EN_U5_L6_RUBRIC_AC_A1.modelAnswer,
            localRequiredKeywords: EN_U5_L6_RUBRIC_AC_A1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l6-s3-a2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l6-ac-a2',
            localExactMode: 'english',
            prompt: "A. Vocabulary (1.2) [define – practical – view]: Ali's solutions were ..... . He could solve the problem.",
            placeholder: 'Write one word from the box...',
            hint: 'Choose the adjective from the box meaning effective in real situations.',
            modelAnswer: EN_U5_L6_RUBRIC_AC_A2.modelAnswer,
            localRequiredKeywords: EN_U5_L6_RUBRIC_AC_A2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l6-s3-a3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l6-ac-a3',
            localExactMode: 'english',
            prompt: 'A. Vocabulary (1.3) [define – practical – view]: To ..... means to clearly state the problem you want to solve.',
            placeholder: 'Write one word from the box...',
            hint: 'Choose the verb from the box meaning to state an issue clearly.',
            modelAnswer: EN_U5_L6_RUBRIC_AC_A3.modelAnswer,
            localRequiredKeywords: EN_U5_L6_RUBRIC_AC_A3.requiredConcepts,
          },
        },
        // Inline MCQ key sequence finishes: d, b, c
        {
          id: 'en-t-u5-l6-s3-b1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner B (1) · ص ٨٣',
            question: 'B. Language (1): ..... hesitate. Trust your abilities.',
            options: [
              { id: 'a', text: 'Aren’t', isCorrect: false, feedback: 'غير صحيح؛ لا يسبق الفعلَ الأساسي hesitate فعلُ الكينونة المنفي Aren’t في صيغة الأمر.' },
              { id: 'b', text: 'Doesn’t', isCorrect: false, feedback: 'غير صحيح؛ Doesn’t صيغة مضارع للغائب المفرد وليست للأمر المخاطب.' },
              { id: 'c', text: 'Isn’t', isCorrect: false, feedback: 'غير صحيح؛ Isn’t لا تُستخدم لتكوين جملة أمر منفي قبل المصدر.' },
              { id: 'd', text: 'Don’t', isCorrect: true, feedback: 'ممتاز! نبدأ الأمر المنفي بـ Don’t / Do not متبوعة بالمصدر المجرد hesitate.' },
            ],
            explanation: 'السؤال الأول في Assessment Corner B (ص ٨٣): يتكون الأمر المنفي من Don’t / Do not + المصدر المجرد.',
          },
        },
        {
          id: 'en-t-u5-l6-s3-b2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner B (2) · ص ٨٣',
            question: 'B. Language (2): ..... your time and effort.',
            options: [
              { id: 'a', text: 'Saving', isCorrect: false, feedback: 'غير صحيح؛ لا تبدأ جملة الأمر المباشر بصيغة -ing.' },
              { id: 'b', text: 'Save', isCorrect: true, feedback: 'أحسنت! يبدأ الأمر الإيجابي دائمًا بالمصدر المجرد (Save).' },
              { id: 'c', text: 'Saves', isCorrect: false, feedback: 'غير صحيح؛ لا يأخذ فعل الأمر حرف -s مطلقًا.' },
              { id: 'd', text: 'To save', isCorrect: false, feedback: 'غير صحيح؛ لا نضع كلمة to قبل فعل الأمر الإيجابي.' },
            ],
            explanation: 'السؤال الثاني في Assessment Corner B (ص ٨٣): نستخدم المصدر المجرد Save لبداية جملة الأمر.',
          },
        },
        {
          id: 'en-t-u5-l6-s3-b3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner B (3) · ص ٨٣',
            question: 'B. Language (3): My grandpa ..... aged 82.',
            options: [
              { id: 'a', text: 'die', isCorrect: false, feedback: 'غير صحيح؛ الجملة تحكي حدثًا وقع وانتهى في الماضي عن الجد.' },
              { id: 'b', text: 'dies', isCorrect: false, feedback: 'غير صحيح؛ المضارع البسيط لا يناسب حدثًا منتهيًا عند عمر ٨٢ عامًا.' },
              { id: 'c', text: 'died', isCorrect: true, feedback: 'صحيح تمامًا! نستخدم الفعل الماضي البسيط (died) لحدث انتهى في الماضي.' },
              { id: 'd', text: 'dying', isCorrect: false, feedback: 'غير صحيح؛ صيغة -ing وحدها لا تكوّن فعل جملة مكتملًا هنا.' },
            ],
            explanation: 'السؤال الثالث في Assessment Corner B (ص ٨٣): الحدث منتهٍ في الماضي فنختار الماضي البسيط died.',
          },
        },
        {
          id: 'en-t-u5-l6-s3-b-neg',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l6-ac-b-neg',
            localExactMode: 'english',
            prompt:
              'B. Language (Follow-up): Write the negative imperative command warning someone not to pause or doubt themselves (verb: hesitate).',
            placeholder: 'Write the negative command...',
            hint: 'Start with the standard command negation helper followed by the base verb from the prompt.',
            modelAnswer: EN_U5_L6_RUBRIC_AC_B_NEG.modelAnswer,
            localRequiredKeywords: EN_U5_L6_RUBRIC_AC_B_NEG.requiredConcepts,
          },
        },
        {
          id: 'en-t-u5-l6-s3-para',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u5-l6-para-design',
            reflectionKey: 'en-ref-u5-l6-para-design',
            localExactMode: 'essayStructure',
            minWordCount: 85,
            prompt:
              'C. Writing (3): Write a paragraph of about (110) words about using the design thinking process to solve a problem. Using sequence adverbs.',
            placeholder: 'First, understand and state the problem -> Next, brainstorm -> Then, build a model -> Finally, test and improve...',
            hint: 'Describe a clear school or daily problem and guide readers step by step using sequence transitions.',
            quickChips: ['First', 'Next', 'Then', 'After that', 'Finally', 'design thinking', 'empathy', 'prototype', 'improve'],
            modelAnswer: EN_U5_L6_RUBRIC_PARA_DESIGN.modelAnswer,
            localRequiredKeywords: EN_U5_L6_RUBRIC_PARA_DESIGN.requiredConcepts,
            localKeywords: [
              'creativity|creative|point of view|practical|process',
              'real|people|users|needs|trust|honest',
            ],
          },
        },
        {
          id: 'en-t-u5-l6-s3-para-check',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'Self-Check Checklist — Design Thinking Process Paragraph (110 words)',
            items: [
              { id: 'u5l6-pc1', text: 'I explained how design thinking helps solve a real problem.' },
              { id: 'u5l6-pc2', text: 'I used sequence adverbs (First, Next, Then, After that, Finally).' },
              { id: 'u5l6-pc3', text: 'I included empathy, defining, brainstorming, prototyping, and testing.' },
              { id: 'u5l6-pc4', text: 'My paragraph is around 105–115 words (minimum accepted: 85 words).' },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u5-l6-s4',
      title: 'Self-Reflection & Closing Recall (ص ٨٤)',
      kind: 'closing',
      tiles: [
        {
          id: 'en-t-u5-l6-s4-info',
          type: 'imageTile',
          data: {
            src: 'english/u5/infographic-u5.png',
            alt: 'Design Thinking in Action Infographic: The 5 stages of Design Thinking, sequence adverbs and imperative commands toolkit, and 4-step process review writing guide',
            caption: 'Unit 5 Visual Guide: The 5 Stages of Design Thinking (Empathize, Define, Ideate, Prototype, Test), Sequence Adverbs & Imperatives, and Process Review Checklist.',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'en-t-u5-l6-s4-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'Whiteboard Explainer (100% English): Unit 5 — Design Thinking (7:58)',
            src: 'english/u5/video-u5.mp4',
            vttSrc: 'english/u5/video-u5.vtt',
            poster: 'english/u5/cover-u5.jpg',
            durationSec: 478,
            aspect: 'landscape',
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              "Welcome to Prep 3 Unit 5: Design Thinking — mastering the vocabulary, grammar, and mindset to solve real problems like a designer.\n\n" +
              "Section 1: The 5 stages of design thinking — Empathize, Define the problem, Ideate solutions, Build a simple prototype, and Test and improve with feedback.\n\n" +
              "Section 2: Sarah's 5-Day Design Sprint solved slow cafeteria queues in one week by defining on Sunday, ideating Monday, prototyping Tuesday–Wednesday, and testing Thursday.\n\n" +
              "Section 3: Sequence adverbs (First, Next, Then, After that, Finally) work alongside positive imperatives (base verb) and negative warnings (Don't / Never + base verb).\n\n" +
              "Section 4: Empathy & Welcome Buddy — Omar's team observed newcomer Karim and built a Welcome Buddy plan, map, and break-time corner.\n\n" +
              "Section 5: Story Chapter 5 (The Impact of Growth) and Section 6 (Writing a 4-step design process review signposted with sequence adverbs).",
          },
        },
        {
          id: 'en-t-u5-l6-s4-self',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'My Self-Reflection — Unit 5 (p. 84)',
            items: [
              { id: 'u5sr-1', text: 'Reading: I can find main ideas and explain the steps of design thinking after reading a text.' },
              { id: 'u5sr-2', text: 'Listening: I can understand main ideas and problem-solving steps in a design sprint blog.' },
              { id: 'u5sr-3', text: 'Speaking: I can share my solution ideas clearly and confidently using design thinking words.' },
              { id: 'u5sr-4', text: 'Writing: I can write a paragraph explaining the steps in a design process using target vocabulary.' },
              { id: 'u5sr-5', text: 'Life Skills & Core Values: I can use creativity, work well with others, and take initiative with my team.' },
            ],
          },
        },
        {
          id: 'en-t-u5-l6-s4-recall',
          type: 'reflectionRecall',
          data: {
            heading: 'العودة إلى إجابتك الافتتاحية في بداية الوحدة الخامسة',
            prompt: 'انظر إلى المشكلة اليومية التي اخترتها في الدرس الأول والحل الأولي الذي اقترحته:',
            reflectionKey: 'en-ref-u5-design-opener',
            emptyFallbackText:
              'لم تحفظ إجابة افتتاحية في الدرس الأول؛ يمكنك الآن تخيل مشكلة مدرسية صغيرة وتطبيق خطوات التفكير التصميمي الخمس عليها.',
            closingPrompt: 'بعد دراسة سباق التصميم في ٥ أيام ومبادرة Welcome Buddy، كيف ستختبر فكرتك مع مستخدم حقيقي وتحسّنها بناءً على رأيه؟',
          },
        },
      ],
    },
  ],
};
