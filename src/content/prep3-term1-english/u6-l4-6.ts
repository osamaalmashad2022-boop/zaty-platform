import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { EN_U6_L4_FLASHCARDS, EN_U6_L6_FLASHCARDS } from './u6-flashcards';

// ---------------------------------------------------------------------------
// Unit 6 Lessons 4–6 Rubrics (Uncontracted canonical forms only)
// ---------------------------------------------------------------------------

export const EN_U6_L4_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u6-l4-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l4',
  sectionId: 'en-p3t1-u6-l4-s2',
  prompt: 'Ex 5 (1): What new role did Zeina take on at school?',
  modelAnswer: 'She was chosen president of the student council.',
  requiredConcepts: ['president', 'student council|council'],
  acceptedFormulas: [
    'Zeina was chosen president of the student council.',
    'She became president of the student council.',
  ],
  commonMisconceptions: [
    'Saying Zeina left the school or stayed out of school leadership.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L4_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u6-l4-read-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l4',
  sectionId: 'en-p3t1-u6-l4-s2',
  prompt: 'Ex 5 (2): How did Zeina describe "real" leadership?',
  modelAnswer:
    'Being a real leader meant helping others and being honest when things were hard, not doing everything alone.',
  requiredConcepts: ['helping others|help others', 'honest'],
  acceptedFormulas: [
    'It meant helping others and being honest when things were hard.',
  ],
  commonMisconceptions: [
    'Saying a real leader works completely alone without asking anyone for help.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L4_RUBRIC_Q3: QuestionRubric = {
  questionId: 'en-q-u6-l4-read-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l4',
  sectionId: 'en-p3t1-u6-l4-s2',
  prompt: "Ex 5 (3): What was Zeina's new goal for the school?",
  modelAnswer:
    'She wanted to help students believe they could change their school and maybe the world.',
  requiredConcepts: ['believe', 'change'],
  acceptedFormulas: [
    'She wanted to help students believe they could change their school.',
  ],
  commonMisconceptions: [
    'Limiting Zeina’s ambition in Chapter Six only to buying extra seeds.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L4_RUBRIC_Q4: QuestionRubric = {
  questionId: 'en-q-u6-l4-read-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l4',
  sectionId: 'en-p3t1-u6-l4-s2',
  prompt: 'Ex 5 (4): How did the garden continue to grow?',
  modelAnswer:
    'Students added more plants, painted benches, and created quiet spaces for reading.',
  requiredConcepts: ['more plants|plants', 'painted benches|benches|quiet spaces|reading'],
  acceptedFormulas: [
    'Students added more plants, painted benches, and created quiet spaces for reading.',
  ],
  commonMisconceptions: [
    'Saying students added swings and playground toys to the garden.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L5_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u6-l5-dlg-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l5',
  sectionId: 'en-p3t1-u6-l5-s2',
  prompt: "Ex 2 (1): What did Sarah's teacher say about why we enjoy stories?",
  modelAnswer: 'Her teacher said that stories help us see the world from various points of view.',
  requiredConcepts: ['various points of view|different points of view|points of view'],
  acceptedFormulas: [
    'She said that stories help us see the world from various points of view.',
  ],
  commonMisconceptions: [
    'Saying stories only repeat one narrow opinion.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L5_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u6-l5-dlg-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l5',
  sectionId: 'en-p3t1-u6-l5-s2',
  prompt: 'Ex 2 (2): In your opinion, how can stories help us understand different points of view?',
  modelAnswer:
    'Stories let us understand someone else point of view even if we have never lived like them.',
  requiredConcepts: ['understand|see', 'never lived|experiences|empathy|characters|life'],
  acceptedFormulas: [
    'Stories let us understand how others think and feel even if we have never lived like them.',
  ],
  commonMisconceptions: [
    'Claiming readers can only understand people with the exact same life.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L5_RUBRIC_Q3: QuestionRubric = {
  questionId: 'en-q-u6-l5-dlg-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l5',
  sectionId: 'en-p3t1-u6-l5-s2',
  prompt: 'Ex 2 (3): Do you think that conflicts and solutions are important in a story? Why or why not?',
  modelAnswer:
    'Yes, because conflicts and solutions make the story interesting and teach us how to think critically and solve difficult situations.',
  requiredConcepts: [
    'yes|useful|helpful|interesting|exciting|teach|helps|help|make|drive|keep',
    'solve|think critically|difficult situations|learn|choices|character|characters',
  ],
  acceptedFormulas: [
    'Yes, they teach us how characters deal with difficult situations and think critically.',
  ],
  commonMisconceptions: [
    'Saying stories are better when nothing goes wrong and there is no problem to solve.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_DOG1: QuestionRubric = {
  questionId: 'en-q-u6-l6-dog-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s2',
  prompt: 'The Dog and his Shadow (1): One sunny afternoon, a hungry dog was lucky to find a tasty ..... .',
  modelAnswer: 'bone',
  requiredConcepts: ['bone'],
  acceptedFormulas: ['bone'],
  commonMisconceptions: ['Putting "bridge" or "stream" into the food blank.'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_DOG2: QuestionRubric = {
  questionId: 'en-q-u6-l6-dog-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s2',
  prompt: 'The Dog and his Shadow (2): He proudly carried it in his ..... , tail wagging.',
  modelAnswer: 'mouth',
  requiredConcepts: ['mouth'],
  acceptedFormulas: ['mouth'],
  commonMisconceptions: ['Confusing "mouth" with "bridge" or "greedy".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_DOG3: QuestionRubric = {
  questionId: 'en-q-u6-l6-dog-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s2',
  prompt: 'The Dog and his Shadow (3): ... as he was walking across a wooden ..... over a sparkling water.',
  modelAnswer: 'bridge',
  requiredConcepts: ['bridge'],
  acceptedFormulas: ['bridge'],
  commonMisconceptions: ['Swapping "bridge" and "stream" in sentences 3 and 4.'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_DOG4: QuestionRubric = {
  questionId: 'en-q-u6-l6-dog-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s2',
  prompt: 'The Dog and his Shadow (4): ... walking across a wooden bridge over a sparkling ..... .',
  modelAnswer: 'stream',
  requiredConcepts: ['stream'],
  acceptedFormulas: ['stream'],
  commonMisconceptions: ['Putting "bridge" after "sparkling" instead of "stream".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_DOG5: QuestionRubric = {
  questionId: 'en-q-u6-l6-dog-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s2',
  prompt: 'The Dog and his Shadow (5): Being ..... , he wanted the other bone.',
  modelAnswer: 'greedy',
  requiredConcepts: ['greedy'],
  acceptedFormulas: ['greedy'],
  commonMisconceptions: ['Putting the past verb "barked" after "Being" instead of the adjective "greedy".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_DOG6: QuestionRubric = {
  questionId: 'en-q-u6-l6-dog-6',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s2',
  prompt: 'The Dog and his Shadow (6): He ..... to frighten the other dog.',
  modelAnswer: 'barked',
  requiredConcepts: ['barked'],
  acceptedFormulas: ['barked'],
  commonMisconceptions: ['Using an adjective instead of the past action verb "barked".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_STORY: QuestionRubric = {
  questionId: 'en-q-u6-l6-story',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s2',
  prompt:
    'Your Task (Narrative Story, ~110 words): Write your own short story with a clear beginning, middle, and ending, sequence words, and a moral.',
  modelAnswer:
    'The Kind Word in the Rain. Once upon a time, there was a quiet boy named Kareem who felt nervous before his school reading competition. First, he practiced every afternoon, yet one day, something strange happened when two older students teased him about his accent. Kareem felt upset and wanted to walk away. Then, his friend Tariq smiled and told Kareem that true courage meant staying calm and believing in his own point of view. After that, Kareem took a deep breath, stood on the stage, and read with clear confidence. Finally, everything changed when the hall clapped warmly. Kareem learned a valuable moral: always stay aware, respond calmly to conflict, and never quit.',
  requiredConcepts: [
    'once upon a time|one day|first|yesterday|morning|afternoon',
    'then|after that|next|suddenly|conflict|problem|challenge|happened',
    'finally|in the end|lastly|solved|resolved|learned|moral|lesson',
    'calm|aware|various|respond|courage|honest|point of view|critically|empathy',
  ],
  commonMisconceptions: [
    'Writing fewer than 85 words, omitting sequence adverbs, or ending without a clear resolution or moral.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'essay',
};

export const EN_U6_L6_RUBRIC_AC_A1: QuestionRubric = {
  questionId: 'en-q-u6-l6-ac-a1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s3',
  prompt: 'Assessment Corner A (1): The story ..... his interest in studying history.',
  modelAnswer: 'sparked',
  requiredConcepts: ['sparked'],
  acceptedFormulas: ['sparked', 'The story sparked his interest in studying history.'],
  commonMisconceptions: ['Choosing "responded" instead of "sparked" before "his interest".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_AC_A2: QuestionRubric = {
  questionId: 'en-q-u6-l6-ac-a2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s3',
  prompt: 'Assessment Corner A (2): I called Salma, but she ..... nervously.',
  modelAnswer: 'responded',
  requiredConcepts: ['responded'],
  acceptedFormulas: ['responded', 'I called Salma, but she responded nervously.'],
  commonMisconceptions: ['Choosing "sparked" instead of "responded".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_AC_A3: QuestionRubric = {
  questionId: 'en-q-u6-l6-ac-a3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s3',
  prompt: 'Assessment Corner A (3): Young people should be ..... of how technology is important.',
  modelAnswer: 'aware',
  requiredConcepts: ['aware'],
  acceptedFormulas: ['aware', 'Young people should be aware of how technology is important.'],
  commonMisconceptions: ['Using a plural noun instead of the adjective "aware" before "of".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_AC_A4: QuestionRubric = {
  questionId: 'en-q-u6-l6-ac-a4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s3',
  prompt: 'Assessment Corner A (4): My dad advised me to avoid ..... with my classmates.',
  modelAnswer: 'conflicts',
  requiredConcepts: ['conflicts'],
  acceptedFormulas: ['conflicts', 'My dad advised me to avoid conflicts with my classmates.'],
  commonMisconceptions: ['Using an adjective or past verb instead of the plural noun "conflicts".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_AC_B1: QuestionRubric = {
  questionId: 'en-q-u6-l6-ac-b1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s3',
  prompt: 'Assessment Corner B (1): Once upon a time, there ..... (be) a brave knight.',
  modelAnswer: 'was',
  requiredConcepts: ['was'],
  acceptedFormulas: ['was', 'Once upon a time, there was a brave knight.'],
  commonMisconceptions: ['Using "were" or "is" for a singular past noun ("a brave knight").'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_AC_B2: QuestionRubric = {
  questionId: 'en-q-u6-l6-ac-b2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s3',
  prompt: 'Assessment Corner B (2): Every night, he ..... (check) the castle walls.',
  modelAnswer: 'checked',
  requiredConcepts: ['checked'],
  acceptedFormulas: ['checked', 'Every night, he checked the castle walls.'],
  commonMisconceptions: ['Leaving "check" in the present tense inside a past narrative.'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_AC_B3: QuestionRubric = {
  questionId: 'en-q-u6-l6-ac-b3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s3',
  prompt: 'Assessment Corner B (3): One day, he ..... (see) a dragon flying over the hills.',
  modelAnswer: 'saw',
  requiredConcepts: ['saw'],
  acceptedFormulas: ['saw', 'One day, he saw a dragon flying over the hills.'],
  commonMisconceptions: ['Writing regular "seed" or present "see" instead of irregular past "saw".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L6_RUBRIC_AC_B_REP: QuestionRubric = {
  questionId: 'en-q-u6-l6-ac-b-rep',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u6-l6',
  sectionId: 'en-p3t1-u6-l6-s3',
  prompt: 'B. Language (Reported Speech Check): Rewrite in reported speech: Laila said, "Stories teach children important morals."',
  modelAnswer: 'Laila said that stories taught children important morals.',
  requiredConcepts: ['laila said', 'stories taught', 'children', 'morals'],
  acceptedFormulas: [
    'Laila said stories taught children important morals.',
    'Laila said that stories taught children important morals.',
  ],
  commonMisconceptions: [
    'Forgetting to backshift "teach" to "taught" after "Laila said".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U6_L4_6_RUBRICS: Record<string, QuestionRubric> = {
  [EN_U6_L4_RUBRIC_Q1.questionId]: EN_U6_L4_RUBRIC_Q1,
  [EN_U6_L4_RUBRIC_Q2.questionId]: EN_U6_L4_RUBRIC_Q2,
  [EN_U6_L4_RUBRIC_Q3.questionId]: EN_U6_L4_RUBRIC_Q3,
  [EN_U6_L4_RUBRIC_Q4.questionId]: EN_U6_L4_RUBRIC_Q4,
  [EN_U6_L5_RUBRIC_Q1.questionId]: EN_U6_L5_RUBRIC_Q1,
  [EN_U6_L5_RUBRIC_Q2.questionId]: EN_U6_L5_RUBRIC_Q2,
  [EN_U6_L5_RUBRIC_Q3.questionId]: EN_U6_L5_RUBRIC_Q3,
  [EN_U6_L6_RUBRIC_DOG1.questionId]: EN_U6_L6_RUBRIC_DOG1,
  [EN_U6_L6_RUBRIC_DOG2.questionId]: EN_U6_L6_RUBRIC_DOG2,
  [EN_U6_L6_RUBRIC_DOG3.questionId]: EN_U6_L6_RUBRIC_DOG3,
  [EN_U6_L6_RUBRIC_DOG4.questionId]: EN_U6_L6_RUBRIC_DOG4,
  [EN_U6_L6_RUBRIC_DOG5.questionId]: EN_U6_L6_RUBRIC_DOG5,
  [EN_U6_L6_RUBRIC_DOG6.questionId]: EN_U6_L6_RUBRIC_DOG6,
  [EN_U6_L6_RUBRIC_STORY.questionId]: EN_U6_L6_RUBRIC_STORY,
  [EN_U6_L6_RUBRIC_AC_A1.questionId]: EN_U6_L6_RUBRIC_AC_A1,
  [EN_U6_L6_RUBRIC_AC_A2.questionId]: EN_U6_L6_RUBRIC_AC_A2,
  [EN_U6_L6_RUBRIC_AC_A3.questionId]: EN_U6_L6_RUBRIC_AC_A3,
  [EN_U6_L6_RUBRIC_AC_A4.questionId]: EN_U6_L6_RUBRIC_AC_A4,
  [EN_U6_L6_RUBRIC_AC_B1.questionId]: EN_U6_L6_RUBRIC_AC_B1,
  [EN_U6_L6_RUBRIC_AC_B2.questionId]: EN_U6_L6_RUBRIC_AC_B2,
  [EN_U6_L6_RUBRIC_AC_B3.questionId]: EN_U6_L6_RUBRIC_AC_B3,
  [EN_U6_L6_RUBRIC_AC_B_REP.questionId]: EN_U6_L6_RUBRIC_AC_B_REP,
};

// ---------------------------------------------------------------------------
// Lesson 4: Story Time — Chapter Six: Looking Forward (pp. 92–93)
// ---------------------------------------------------------------------------

export const ENGLISH_U6_LESSON_4: LessonPack = {
  id: 'en-p3t1-u6-l4',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u6',
  order: 35,
  title: 'Lesson 4: Story Time — Looking Forward (Ch. 6)',
  subtitle: 'قصة حديقة المدرسة (الفصل السادس والأخير: زينة رئيسةً لمجلس المتعلمين، والطموح والرمز) (ص ٩٢–٩٣)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u6/cover-u6.jpg',
  summary:
    'يختتم المتعلم فصول قصة "The School Garden Project" مع تولي زينة رئاسة مجلس المتعلمين، وتوسّع الحديقة لتصبح رمزًا للتعاون والنمو الإنساني، مرسّخًا أن الأفكار الصغيرة تصنع تغييرات كبيرة.',
  objectives: [
    'يحدد الدور القيادي الجديد لزينة وكيف وصفت القيادة الحقيقية في الفصل السادس.',
    'يشرح الدلالة الرمزية للحديقة في المدرسة وكيف يرتبط النمو بالناس كما بالنباتات.',
    'يتقن مفردات ambition وspecial وsymbol وcourage من الفصل الأخير.',
  ],
  prevLessonId: 'en-p3t1-u6-l3',
  nextLessonId: 'en-p3t1-u6-l5',
  mediaAssets: ['english/u6/cover-u6.jpg'],
  flashcards: EN_U6_L4_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u6-l4-s1',
      title: 'مدخل الفصل السادس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u6-l4-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 4: Story Time — The School Garden Project',
            subtitle: 'Chapter Six: Looking Forward — ص ٩٢–٩٣',
            badge: 'الدرس ٤ من ٧',
            durationMin: 30,
            body: 'نصل اليوم إلى الفصل الختامي من رحلة حديقة المدرسة! كيف انتقل أثر مشروع زينة إلى المدرسة كلها، وما الرسالة الباقية بعد العام الأول؟',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u6-l4-s2',
      title: 'Reading: Chapter Six — Looking Forward (ص ٩٢–٩٣)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u6-l4-s2-story',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'The School Garden Project — Chapter Six: Looking Forward',
            body: 'The next year, Zeina was chosen president of the student council. She learned a lot from the garden project, especially about being a real leader. It did not mean doing everything alone. It meant **helping** others and being **honest** when things were hard.\n\nNow, her **ambition** was bigger than just a garden. She wanted to help students believe they could change their school—and maybe the world.\n\n“Everyone has something **special** to offer,” she told new students. “When we work together with respect and **determination**, we can solve any problem.”\n\nThe garden continued to grow. Students added more plants, painted benches, and created quiet spaces for reading. It became a **symbol** of what students could do together.\n\nZeina had learned that growth does not happen only in plants. It also happens in people—especially when they show **courage** to try something new and **strength** when things go wrong.\n\nShe knew she still had more to learn. But she also knew something very important: Small ideas can lead to big changes—when people believe in them.',
          },
        },
        {
          id: 'en-t-u6-l4-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Chapter Six Official Glossary Flashcards',
            cards: EN_U6_L4_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u6-l4-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l4-read-1',
            localExactMode: 'english',
            prompt: 'Ex 5 (1): What new role did Zeina take on at school?',
            placeholder: 'State the title she was chosen for...',
            hint: 'Read the opening sentence of Chapter Six carefully.',
            modelAnswer: EN_U6_L4_RUBRIC_Q1.modelAnswer,
            localRequiredKeywords: EN_U6_L4_RUBRIC_Q1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l4-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l4-read-2',
            localExactMode: 'english',
            prompt: 'Ex 5 (2): How did Zeina describe "real" leadership?',
            placeholder: 'Name the two qualities in paragraph 1...',
            hint: 'Check sentences 3 and 4 for how a genuine captain treats teammates during hard moments.',
            modelAnswer: EN_U6_L4_RUBRIC_Q2.modelAnswer,
            localRequiredKeywords: EN_U6_L4_RUBRIC_Q2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l4-s2-q3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l4-read-3',
            localExactMode: 'english',
            prompt: "Ex 5 (3): What was Zeina's new goal for the school?",
            placeholder: 'Explain what she wanted her peers to trust they could do...',
            hint: 'Check paragraph 2 for her vision beyond the school yard.',
            modelAnswer: EN_U6_L4_RUBRIC_Q3.modelAnswer,
            localRequiredKeywords: EN_U6_L4_RUBRIC_Q3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l4-s2-q4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l4-read-4',
            localExactMode: 'english',
            prompt: 'Ex 5 (4): How did the garden continue to grow?',
            placeholder: 'List the additions mentioned in paragraph 4...',
            hint: 'Look at paragraph 4 for green additions, outdoor seats, and peaceful study areas.',
            modelAnswer: EN_U6_L4_RUBRIC_Q4.modelAnswer,
            localRequiredKeywords: EN_U6_L4_RUBRIC_Q4.requiredConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u6-l4-s3',
      title: 'Vocabulary, True/False & Critical Thinking (Ex 3, 4 & 6, ص ٩٣)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u6-l4-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 3 (p. 93): Match the words in A with their meanings in B.',
            pairs: [
              { id: 'u6l4-m1', left: 'ambition', right: 'a strong desire to achieve something big' },
              { id: 'u6l4-m2', left: 'special', right: 'valuable in a different way' },
              { id: 'u6l4-m3', left: 'symbol', right: 'a sign of something' },
              { id: 'u6l4-m4', left: 'courage', right: 'bravery to do something new or scary' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ مفردات الفصل السادس الأربع وفق جدول الكتاب ص ٩٣ بدقة.',
              incorrect: 'راجع البطاقات التعليمية أو سياق الكلمات في القصة ثم أعد المطابقة.',
            },
          },
        },
        {
          id: 'en-t-u6-l4-s3-tf',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4 (p. 93): Sort each Chapter Six statement into True (T) or False (F).',
            buckets: [
              { id: 'true', label: 'True (T)' },
              { id: 'false', label: 'False (F)' },
            ],
            items: [
              { id: 'u6l4-tf1', text: '1. Zeina wanted to help students believe they could change their school.', bucketId: 'true' },
              { id: 'u6l4-tf2', text: '2. The students added swings and toys to the garden.', bucketId: 'false' },
              { id: 'u6l4-tf3', text: '3. Zeina learned that growth happens only in plants not in people.', bucketId: 'false' },
              { id: 'u6l4-tf4', text: '4. Zeina was chosen student council president the next year.', bucketId: 'true' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! فرّقتَ بدقة بين الحقائق والأخطاء الأربع في الفصل السادس.',
              incorrect: 'تذكّر: أضافوا نباتات ومقاعد ملونة وأماكن هادئة للقراءة (لا أراجيح وألعاب)، والنمو يحدث في الناس أيضًا.',
            },
          },
        },
        // Inline MCQ key sequence continues: d, a
        {
          id: 'en-t-u6-l4-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L4 · Ex 6 (2) · ص ٩٢–٩٣',
            question: 'Critical Thinking: What did the school garden become a symbol of in Chapter Six?',
            options: [
              { id: 'a', text: 'Working completely alone to win a personal prize', isCorrect: false, feedback: 'غير صحيح؛ أكّدت زينة أن القيادة الحقيقية لا تعني العمل منفردًا.' },
              { id: 'b', text: 'Building an expensive playground with swings and toys', isCorrect: false, feedback: 'غير صحيح؛ لم تضم الحديقة أراجيح وألعابًا بل نباتات ومقاعد ومساحات قراءة.' },
              { id: 'c', text: 'Avoiding every difficult challenge during the school year', isCorrect: false, feedback: 'غير صحيح؛ بل واجهوا الأمطار ونقص التمويل والصعاب بالصدق والإصرار.' },
              { id: 'd', text: 'What learners can achieve when they work together', isCorrect: true, feedback: 'ممتاز! أصبحت الحديقة رمزًا لما يستطيع الجميع تحقيقه بالتعاون والاحترام.' },
            ],
            explanation: 'ورد في الفقرة الرابعة (ص ٩٢): "It became a symbol of what students could do together."',
          },
        },
        {
          id: 'en-t-u6-l4-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L4 · Ex 5 & 6 · ص ٩٢–٩٣',
            question: 'How can small ideas lead to big changes according to the end of the story?',
            options: [
              { id: 'a', text: 'When people believe in them and work with determination', isCorrect: true, feedback: 'صحيح تمامًا! تختتم القصة بأن الأفكار الصغيرة تصنع تغييرات كبيرة حين يؤمن الناس بها.' },
              { id: 'b', text: 'When one leader hides all problems from teammates', isCorrect: false, feedback: 'غير صحيح؛ نجاح زينة اعتمد على الصدق والأمانة حتى في الأوقات الصعبة.' },
              { id: 'c', text: 'When learners wait passively for someone else to start', isCorrect: false, feedback: 'غير صحيح؛ أخذت زينة زمام المبادرة ولم تنتظر الآخرين.' },
              { id: 'd', text: 'When people stop learning after the first small success', isCorrect: false, feedback: 'غير صحيح؛ عرفت زينة أن لديها دائمًا المزيد لتتعلّمه.' },
            ],
            explanation: 'خاتمة الفصل السادس (ص ٩٢): "Small ideas can lead to big changes—when people believe in them."',
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 5: Let's Talk — Sarah & Amal + Pass the Microphone Game (pp. 94–95)
// ---------------------------------------------------------------------------

export const ENGLISH_U6_LESSON_5: LessonPack = {
  id: 'en-p3t1-u6-l5',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u6',
  order: 36,
  title: "Lesson 5: Let's Talk — Discussing & Retelling Stories",
  subtitle: 'حوار سارة وأمل بصيغ الإبلاغ · لعبة تمرير الميكروفون · لعب الأدوار عبر Learner A / B (ص ٩٤–٩٥)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'english/u6/cover-u6.jpg',
  summary:
    'يمارس المتعلم التحدث التعاوني حول قيمة القصص عبر حوار سارة وأمل المليء بصيغ الإبلاغ، ولعبة Pass the Microphone التفاعلية، وتطبيق نصيحتي المحادثة والإصغاء عبر Learner A وLearner B.',
  objectives: [
    'يلخص ما نقلته سارة وأمل عن أسباب الاستمتاع بالقصص وأهمية الصراع والحل.',
    'يطبق نصيحتي المحادثة (مشاركة الأمثلة الشخصية، والإصغاء باهتمام لوجهات النظر).',
    'يشارك في نشاط إعادة سرد قصة "The Clever Fox" بشخصيتين جديدتين عبر Learner A / Learner B.',
  ],
  prevLessonId: 'en-p3t1-u6-l4',
  nextLessonId: 'en-p3t1-u6-l6',
  mediaAssets: ['english/u6/cover-u6.jpg'],
  flashcards: [],
  sections: [
    {
      id: 'en-p3t1-u6-l5-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u6-l5-s1-hero',
          type: 'heroBanner',
          data: {
            title: "Lesson 5: Let's Talk — The Power of Stories",
            subtitle: 'Sarah & Amal Dialog · Pass the Microphone Game · Real Talk Tip (pp. 94–95)',
            badge: 'الدرس ٥ من ٧',
            durationMin: 25,
            body: 'كيف تحكي رأيك في قصة شيّقة لزميلك وتصغي لوجهة نظره؟ نتدرّب في هذا الدرس على محادثة سارة وأمل ولعبة التناوب القصصي.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u6-l5-s2',
      title: 'Reading & Reporting: Sarah & Amal — The Power of Stories (ص ٩٤)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u6-l5-s2-dlg',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Ex 1 — Read the Conversation: The Power of Stories (p. 94)',
            body: '**Sarah:** I have asked my teacher why we enjoy stories so much.\n\n**Amal:** What did she say?\n\n**Sarah:** She says that stories help us see the world from **various points of view**.\n\n**Amal:** That is true. I read that stories often teach a **moral** or a life lesson.\n\n**Sarah:** Yes! My older brother has told me that every good story has **conflicts** and a clear **solution**.\n\n**Amal:** My friend says that reading stories helps people think more **critically** about choices and actions.\n\n**Sarah:** I agree. One of our classmates has mentioned that stories let us understand someone else’s point of view, even if we have never lived like they have.\n\n**Amal:** Exactly. Our teacher reminds us that even fun or fictional stories can carry deep messages.\n\n**Sarah:** She also explains that stories are powerful because they stay with us and help us grow.',
          },
        },
        {
          id: 'en-t-u6-l5-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l5-dlg-1',
            localExactMode: 'english',
            prompt: "Ex 2 (1): What did Sarah's teacher say about why we enjoy stories?",
            placeholder: 'Summarize the teacher reply from line 3...',
            hint: 'Check Sarah’s second turn for what reading reveals about perspectives.',
            modelAnswer: EN_U6_L5_RUBRIC_Q1.modelAnswer,
            localRequiredKeywords: EN_U6_L5_RUBRIC_Q1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l5-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l5-dlg-2',
            localExactMode: 'english',
            prompt: 'Ex 2 (2): In your opinion, how can stories help us understand different points of view?',
            placeholder: 'Explain how fiction helps us imagine unfamiliar lives...',
            hint: 'Notice how Sarah’s classmate describes grasping others’ lives.',
            modelAnswer: EN_U6_L5_RUBRIC_Q2.modelAnswer,
            localRequiredKeywords: EN_U6_L5_RUBRIC_Q2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l5-s2-q3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l5-dlg-3',
            localExactMode: 'english',
            prompt: 'Ex 2 (3): Do you think that conflicts and solutions are important in a story? Why or why not?',
            placeholder: 'Give your opinion and explain what challenges show readers...',
            hint: 'Connect problems and outcomes to careful thinking about real-life decisions.',
            modelAnswer: EN_U6_L5_RUBRIC_Q3.modelAnswer,
            localRequiredKeywords: EN_U6_L5_RUBRIC_Q3.requiredConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u6-l5-s3',
      title: 'Conversation Tips, Role-Play & Pass the Microphone Game (ص ٩٥)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u6-l5-s3-tips',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Conversation Tip & Real Talk Tip (p. 95)',
            body: '**Conversation Tip:** When discussing stories or ideas, try sharing personal experiences or examples. It helps make the conversation more exciting.\n\n**Real Talk Tip:** When someone shares a story, listen carefully to understand their points of view. That is how real connections are made.',
          },
        },
        {
          id: 'en-t-u6-l5-s3-roleplay',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'callout',
            heading: 'Pair Role-Play — Learner A & Learner B (Pass the Microphone Game)',
            body: 'Practice retelling **"The Clever Fox"** using two new animals (for example, a proud **peacock** and a clever **cat**) by taking turns as **Learner A** and **Learner B**:\n\n- **Learner A:** First, a bright peacock held a shiny berry in its beak high on a branch, and a clever cat spotted it below.\n- **Learner B:** Next, the cat smiled and told the peacock that his feathers looked magical, asking to hear his loud call.\n- **Learner A:** Then, the proud peacock opened his beak to boast, and the shiny berry fell straight down.\n- **Learner B:** Finally, the cat caught the berry and reminded everyone never to trust false flattery!',
          },
        },
        {
          id: 'en-t-u6-l5-s3-game',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'Ex 3 — قواعد لعبة Pass the Microphone Game (ص ٩٥)',
            openMode: 'single',
            items: [
              {
                id: 'u6l5-game-rules',
                title: 'كيف تُلعب Pass the Microphone Game في الفصل أو مع شريكك؟',
                body: '- يطرح المعلم سؤالًا مرتبطًا بقصة **"The Clever Fox"**، مثل: *Retell the story using two other animals.*\n- يجيب كل متعلم بدوره جملةً واضحة، ثم يمرّر الدور لزميل آخر ليكمل أو يجيب عن السؤال نفسه شفويًا بترتيب وتسلسل.',
              },
            ],
          },
        },
        {
          id: 'en-t-u6-l5-s3-order',
          type: 'orderFlowBuilder',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            prompt: 'Pass the Microphone Game: Arrange the four speaking turns to retell the fable with two new animals.',
            items: [
              { id: 'u6g-1', label: 'Learner A (Turn 1): First, a proud peacock sat on a tree branch holding a shiny berry.' },
              { id: 'u6g-2', label: 'Learner B (Turn 2): Next, a clever cat praised the peacock and asked to hear his song.' },
              { id: 'u6g-3', label: 'Learner A (Turn 3): Then, the happy peacock opened his beak to sing, and the berry dropped.' },
              { id: 'u6g-4', label: 'Learner B (Turn 4): Finally, the cat caught the berry and left the peacock with a wise lesson.' },
            ],
            correctOrder: ['u6g-1', 'u6g-2', 'u6g-3', 'u6g-4'],
            feedback: {
              correct: 'ممتاز يا متعلم! أعدتَ بناء الفابلة بالتناوب الشفهي بين Learner A وLearner B باستخدام شخصيتين جديدتين.',
              incorrect: 'اتبع تسلسل الأدوار: البداية (الطاووس بالتوتة) -> الحيلة (القطة) -> السقوط -> الدرس الختامي.',
            },
          },
        },
        // Inline MCQ key sequence continues: c, b
        {
          id: 'en-t-u6-l5-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L5 · Ex 1 · ص ٩٤',
            question: 'In Sarah and Amal’s conversation, why are even fun or fictional stories powerful?',
            options: [
              { id: 'a', text: 'Because they avoid any conflict or hard choice completely', isCorrect: false, feedback: 'غير صحيح؛ ذكر أخو سارة أن كل قصة جيدة تضم صراعًا وحلًا واضحًا.' },
              { id: 'b', text: 'Because they only describe familiar daily schedules', isCorrect: false, feedback: 'غير صحيح؛ القصص تفتح أمامنا وجهات نظر لم نعش مثلها من قبل.' },
              { id: 'c', text: 'Because they carry deep messages, stay with us, and help us grow', isCorrect: true, feedback: 'صحيح تمامًا! جمع ختام حوار أمل وسارة بين الرسائل العميقة والبقاء في الذاكرة والنمو.' },
              { id: 'd', text: 'Because readers never need to think critically about actions', isCorrect: false, feedback: 'غير صحيح؛ أكّدت أمل أن القراءة تساعد الناس على التفكير النقدي في الاختيارات.' },
            ],
            explanation: 'آخر تبادلين في حوار ص ٩٤: تحمل القصص رسائل عميقة وتبقى معنا وتساعدنا على النمو.',
          },
        },
        {
          id: 'en-t-u6-l5-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L5 · Tips · ص ٩٥',
            question: 'According to the Real Talk Tip on page 95, how are real connections made when someone shares a story?',
            options: [
              { id: 'a', text: 'By interrupting quickly to tell a louder story', isCorrect: false, feedback: 'غير صحيح؛ المقاطعة تمنع فهم وجهة نظر المتحدث.' },
              { id: 'b', text: 'By listening carefully to understand their points of view', isCorrect: true, feedback: 'ممتاز! نصّت Real Talk Tip حرفيًا على الإصغاء باهتمام لفهم وجهات نظر الآخرين.' },
              { id: 'c', text: 'By changing the topic immediately after the first line', isCorrect: false, feedback: 'غير صحيح؛ التفاعل الحقيقي يتطلب المتابعة والإصغاء لا تغيير الموضوع.' },
              { id: 'd', text: 'By checking notifications on your phone while nodding', isCorrect: false, feedback: 'غير صحيح؛ تشتيت الانتباه بالهاتف يناقض مهارة الإصغاء الفعّال.' },
            ],
            explanation: 'نصّ Real Talk Tip (ص ٩٥): الإصغاء بعناية لفهم وجهات نظر الآخرين هو سر بناء التواصل الحقيقي.',
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 6: My Own Story — The Dog and his Shadow & Assessment Corner (pp. 96–99)
// ---------------------------------------------------------------------------

export const ENGLISH_U6_LESSON_6: LessonPack = {
  id: 'en-p3t1-u6-l6',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u6',
  order: 37,
  title: 'Lesson 6: My Own Story — Writing a Narrative & Assessment Corner',
  subtitle: 'قصة «الكلب وظله» (en_p97.png) · نصائح كتابة القصة · كتابة قصة من ١١٠ كلمات · ركن التقييم والتأمل الذاتي (ص ٩٦–٩٩)',
  durationMin: 40,
  contentVersion: 1,
  coverImage: 'english/u6/cover-u6.jpg',
  summary:
    'يتدرّب المتعلم على كتابة قصة سردية متكاملة (بداية ووسط ونهاية، وروابط تسلسل، ومغزى أخلاقي) بدءًا بإكمال فابلة "The Dog and his Shadow"، ثم تحليل مثال محلول مستقل، ثم كتابة قصته الخاصة وحل ركن التقييم.',
  objectives: [
    'يكمل فابلة "The Dog and his Shadow" بالكلمات الست الصحيحة (bone, mouth, bridge, stream, greedy, barked).',
    'يطبّق إرشادات كتابة القصة (العنوان، الخطة الثلاثية، روابط التسلسل، المغزى الأخلاقي، والمراجعة).',
    'يكتب قصة سردية من ~١١٠ كلمات (حد أدنى ٨٥ كلمة) وينجز ركن التقييم الشامل في المفردات والماضي البسيط والحوار.',
  ],
  prevLessonId: 'en-p3t1-u6-l5',
  nextLessonId: 'en-p3t1-rev2-l1',
  mediaAssets: [
    'english/u6/cover-u6.jpg',
    'english/u6/infographic-u6.png',
    'english/u6/video-u6.mp4',
    'english/u6/video-u6.vtt',
  ],
  flashcards: EN_U6_L6_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u6-l6-s1',
      title: 'Before You Write: Target Language & Vocabulary (ص ٩٦)',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u6-l6-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 6: My Own Story & Assessment Corner',
            subtitle: 'The Dog and his Shadow · Narrative Story Writing (110 words) — ص ٩٦–٩٩',
            badge: 'الدرس ٦ من ٧',
            durationMin: 40,
            body: 'نجمع اليوم لغة الإبلاغ والمفردات المستهدفة وبنية القصة لنكتب حكايتنا الخاصة بوضوح وتشويق، ثم نقيس تمكّننا في ركن التقييم.',
          },
        },
        {
          id: 'en-t-u6-l6-s1-prep',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'callout',
            heading: 'Before You Write, Let’s Get Ready (p. 96)',
            body: '**Target Language:**\n- Omar said it was an interesting story.\n- Ali told Omar that stories could teach him more than he expected.\n\n**Target Vocabulary (try to include at least 6 words in your story):**\n`point of view` · `conflict` · `critically` · `aware` · `various` · `respond` · `calm`',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u6-l6-s2',
      title: 'Model Fable, Writing Guide & Your Own Story (ص ٩٦–٩٧)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u6-l6-s2-dog-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Read and Complete — The Dog and his Shadow (p. 96)',
            body: 'Word Box: `bridge` – `bone` – `greedy` – `mouth` – `barked` – `stream`\n\nOne sunny afternoon, a hungry dog was lucky to find a tasty **(1) .....** . He proudly carried it in his **(2) .....** , tail wagging as he was walking across a wooden **(3) .....** over a sparkling **(4) .....** . As he was walking, he looked down into the water and saw another dog in the water carrying a bone in its mouth. The bone seemed bigger. Being **(5) .....** , he wanted the other bone. He **(6) .....** to frighten the other dog. The bone fell into the stream. The dog was sad when he discovered that it was himself not another dog or bone.',
          },
        },
        {
          id: 'en-t-u6-l6-s2-dog-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-dog-1',
            localExactMode: 'english',
            prompt: 'Blank (1): One sunny afternoon, a hungry dog was lucky to find a tasty ..... .',
            placeholder: 'Choose one word from the box...',
            hint: 'Pick the noun describing a dog’s favorite treat.',
            modelAnswer: EN_U6_L6_RUBRIC_DOG1.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_DOG1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s2-dog-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-dog-2',
            localExactMode: 'english',
            prompt: 'Blank (2): He proudly carried it in his ..... , tail wagging.',
            placeholder: 'Choose one word from the box...',
            hint: 'Pick the body part an animal uses to hold an item while walking.',
            modelAnswer: EN_U6_L6_RUBRIC_DOG2.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_DOG2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s2-dog-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-dog-3',
            localExactMode: 'english',
            prompt: 'Blank (3): ... as he was walking across a wooden ..... over water.',
            placeholder: 'Choose one word from the box...',
            hint: 'Pick the structure built over water so travelers can cross.',
            modelAnswer: EN_U6_L6_RUBRIC_DOG3.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_DOG3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s2-dog-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-dog-4',
            localExactMode: 'english',
            prompt: 'Blank (4): One day he was walking across a wooden crossing over a sparkling ..... .',
            placeholder: 'Choose one word from the box...',
            hint: 'Pick the flowing narrow river beneath the crossing.',
            modelAnswer: EN_U6_L6_RUBRIC_DOG4.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_DOG4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s2-dog-5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-dog-5',
            localExactMode: 'english',
            prompt: 'Blank (5): Being ..... , he wanted the other bone.',
            placeholder: 'Choose one word from the box...',
            hint: 'Pick the adjective meaning wanting more than you already have.',
            modelAnswer: EN_U6_L6_RUBRIC_DOG5.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_DOG5.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s2-dog-6',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-dog-6',
            localExactMode: 'english',
            prompt: 'Blank (6): He ..... to frighten the other dog.',
            placeholder: 'Choose one word from the box...',
            hint: 'Pick the past-tense verb for the loud sound made by an angry canine.',
            modelAnswer: EN_U6_L6_RUBRIC_DOG6.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_DOG6.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s2-dog-key',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'Check Complete Fable — The Dog and his Shadow (تحقق ذاتي بعد الإجابة)',
            openMode: 'single',
            items: [
              {
                id: 'u6l6-dog-full',
                title: 'اقرأ الفابلة كاملةً بعد إتمام الفراغات الستة',
                body: 'One sunny afternoon, a hungry dog was lucky to find a tasty **bone**. He proudly carried it in his **mouth**, tail wagging as he was walking across a wooden **bridge** over a sparkling **stream**. As he was walking, he looked down into the water and saw another dog in the water carrying a bone in its mouth. The bone seemed bigger. Being **greedy**, he wanted the other bone. He **barked** to frighten the other dog. The bone fell into the stream. The dog was sad when he discovered that it was himself not another dog or bone.',
              },
            ],
          },
        },
        {
          id: 'en-t-u6-l6-s2-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Tip — Writing a Story (p. 96)',
            body: '- **Choose an interesting title.**\n- **Plan your story:**\n  - **Beginning** -> Introduce the setting and characters.\n  - **Middle** -> Show the problem or exciting events.\n  - **Ending** -> Solve the problem and give a clear ending.\n- **Use clear and simple language.**\n- **Use sequence words** -> *First, then, after that, finally* to show order.\n- **Add a lesson or message** -> Good stories often teach something.\n- **Check your writing** -> Check spelling, grammar, and if the events make sense.',
          },
        },
        {
          id: 'en-t-u6-l6-s2-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مثال محلول مستقل: تخطيط وبناء قصة قصيرة («دفتر الرسم الضائع»)',
            problem:
              'Plan and draft a clear 3-part narrative about a lost sketchbook using sequence words, target vocabulary, and a clear moral.',
            steps: [
              {
                id: 'u6l6-w1',
                label: '١. العنوان والبداية (Setting & Characters)',
                formula:
                  'Title: The Lost Sketchbook. Once upon a time, Nada left her blue sketchbook on a school bench during a busy Thursday morning.',
                justification: 'نبدأ بعنوان مشوّق وجملة افتتاحية تحدّد الشخصية والزمان والمكان.',
              },
              {
                id: 'u6l6-w2',
                label: '٢. الوسط والصراع (Conflict & Sequence Words)',
                formula:
                  'First, she looked worried; then, she paused and thought critically instead of panicking. After that, she responded calmly and asked her art teacher to check the lost-and-found box.',
                justification: 'نعرض المشكلة ونستعمل روابط التسلسل والمفردات المستهدفة مثل critically وcalm.',
              },
              {
                id: 'u6l6-w3',
                label: '٣. النهاية والمغزى (Ending & Moral)',
                formula:
                  'Finally, a kind classmate returned the sketchbook safely. Nada thanked her friend and learned to stay aware and calm during any conflict.',
                justification: 'نختم بحلّ مقنع ورسالة أخلاقية واضحة.',
              },
            ],
            finalAnswer: 'Title -> Beginning -> Middle (Sequence + Conflict) -> Ending + Moral.',
          },
        },
        // Inline MCQ key sequence continues: d
        {
          id: 'en-t-u6-l6-s2-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 6 · L6 · Writing a Story · ص ٩٦',
            question: 'Which three parts help you plan a narrative story clearly according to page 96?',
            options: [
              { id: 'a', text: 'Title, price tag, and dictionary page number', isCorrect: false, feedback: 'غير صحيح؛ قائمة الأسعار وأرقام صفحات القاموس ليست من بنية القصة.' },
              { id: 'b', text: 'Only dialogue lines without setting or ending', isCorrect: false, feedback: 'غير صحيح؛ القصة السردية تحتاج زمانًا ومكانًا وصراعًا وخاتمة واضحة.' },
              { id: 'c', text: 'Unrelated facts, long lists, and a weather report', isCorrect: false, feedback: 'غير صحيح؛ يجب أن تترابط الأحداث في القصة لتصل إلى حل ومغزى.' },
              { id: 'd', text: 'Beginning, Middle, and Ending with a clear lesson', isCorrect: true, feedback: 'ممتاز! هذا هو التخطيط الثلاثي الرسمي للقصة مع الدرس الأخلاقي في ص ٩٦.' },
            ],
            explanation: 'نصائح ص ٩٦: خطّط قصتك إلى Beginning وMiddle وEnding مع استخدام روابط التسلسل وإضافة مغزى.',
          },
        },
        {
          id: 'en-t-u6-l6-s2-story-task',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-story',
            reflectionKey: 'en-ref-u6-l6-story',
            localExactMode: 'essayStructure',
            minWordCount: 85,
            prompt:
              'Your Task (p. 97): Write your story of about (110 words). Include an interesting title, Beginning/Middle/Ending, sequence words, and at least 6 target words.',
            placeholder: 'Draft your story title, opening setting, middle obstacle, order transitions, and final takeaway...',
            hint: 'Use past tenses, clear order transitions, and at least six unit words while guiding the obstacle to a meaningful ending.',
            quickChips: ['Once upon a time', 'First', 'Then', 'After that', 'Finally', 'conflict', 'calm', 'aware', 'point of view'],
            modelAnswer: EN_U6_L6_RUBRIC_STORY.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_STORY.requiredConcepts,
            localKeywords: [
              'moral|lesson|story|stories|honest|courage|trust',
              'solution|solve|resolved|critically|various',
            ],
          },
        },
        {
          id: 'en-t-u6-l6-s2-story-check',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'Self-Check Checklist — My Own Story (~110 words, p. 97)',
            items: [
              { id: 'u6l6-sc1', text: 'I wrote an interesting title and introduced the setting and characters at the beginning.' },
              { id: 'u6l6-sc2', text: 'I showed a clear conflict in the middle and solved it in the ending.' },
              { id: 'u6l6-sc3', text: 'I used sequence words (First, then, after that, finally) and target Unit 6 vocabulary.' },
              { id: 'u6l6-sc4', text: 'I added a clear moral or lesson and wrote ~105–115 words (minimum accepted: 85).' },
            ],
          },
        },
        {
          id: 'en-t-u6-l6-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 6 · Lesson 6 Story Vocabulary Card',
            cards: EN_U6_L6_FLASHCARDS.map((fc) => ({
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
      id: 'en-p3t1-u6-l6-s3',
      title: 'Assessment Corner: Vocabulary, Language & Speaking (ص ٩٨)',
      kind: 'assessment',
      tiles: [
        {
          id: 'en-t-u6-l6-s3-a1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-ac-a1',
            localExactMode: 'english',
            prompt: 'A. Vocabulary (1) [conflicts – sparked – aware – responded]: The story ..... his interest in studying history.',
            placeholder: 'Write one word from the box...',
            hint: 'Choose the past verb meaning caused or ignited curiosity.',
            modelAnswer: EN_U6_L6_RUBRIC_AC_A1.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_AC_A1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s3-a2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-ac-a2',
            localExactMode: 'english',
            prompt: 'A. Vocabulary (2) [conflicts – sparked – aware – responded]: I called Salma, but she ..... nervously.',
            placeholder: 'Write one word from the box...',
            hint: 'Choose the past verb meaning replied or answered.',
            modelAnswer: EN_U6_L6_RUBRIC_AC_A2.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_AC_A2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s3-a3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-ac-a3',
            localExactMode: 'english',
            prompt: 'A. Vocabulary (3) [conflicts – sparked – aware – responded]: Young people should be ..... of how technology is important.',
            placeholder: 'Write one word from the box...',
            hint: 'Choose the adjective that pairs with "be ... of".',
            modelAnswer: EN_U6_L6_RUBRIC_AC_A3.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_AC_A3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s3-a4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-ac-a4',
            localExactMode: 'english',
            prompt: 'A. Vocabulary (4) [conflicts – sparked – aware – responded]: My dad advised me to avoid ..... with my classmates.',
            placeholder: 'Write one word from the box...',
            hint: 'Choose the plural noun meaning disagreements or clashes.',
            modelAnswer: EN_U6_L6_RUBRIC_AC_A4.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_AC_A4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s3-b1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-ac-b1',
            localExactMode: 'english',
            prompt: 'B. Language (1): Once upon a time, there ..... (be) a brave knight.',
            placeholder: 'Write the past simple singular verb...',
            hint: 'Supply the singular past form of the bracketed linking verb.',
            modelAnswer: EN_U6_L6_RUBRIC_AC_B1.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_AC_B1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s3-b2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-ac-b2',
            localExactMode: 'english',
            prompt: 'B. Language (2): Every night, he ..... (check) the castle walls.',
            placeholder: 'Write the past simple verb...',
            hint: 'Add the regular past ending to the bracketed verb for a story set in the past.',
            modelAnswer: EN_U6_L6_RUBRIC_AC_B2.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_AC_B2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s3-b3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-ac-b3',
            localExactMode: 'english',
            prompt: 'B. Language (3): One day, he ..... (see) a dragon flying over the hills.',
            placeholder: 'Write the irregular past simple verb...',
            hint: 'Supply the irregular past form of the verb in brackets.',
            modelAnswer: EN_U6_L6_RUBRIC_AC_B3.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_AC_B3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u6-l6-s3-brep',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u6-l6-ac-b-rep',
            localExactMode: 'english',
            prompt: 'B. Language (Reported Speech Check): Rewrite in reported speech: Laila said, "Stories teach children important morals."',
            placeholder: 'Write the full reported sentence...',
            hint: 'Remove quotation marks and backshift the present verb to its irregular past form.',
            modelAnswer: EN_U6_L6_RUBRIC_AC_B_REP.modelAnswer,
            localRequiredKeywords: EN_U6_L6_RUBRIC_AC_B_REP.requiredConcepts,
          },
        },
        // Inline MCQ key sequence continues: a, c
        {
          id: 'en-t-u6-l6-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner C · Dialog (1) · ص ٩٨',
            question: 'C. Speaking (Omar & Laila): Laila says, "First, they teach us important morals in life." Which question fits Omar’s blank (1)?',
            options: [
              { id: 'a', text: 'What benefits do stories have?', isCorrect: true, feedback: 'ممتاز! يتبع السؤال عن الفوائد مباشرةً قول ليلى: "First, they teach us important morals...".' },
              { id: 'b', text: 'Where is the school library key?', isCorrect: false, feedback: 'غير صحيح؛ جواب ليلى يشرح فوائد القصص لا مكان مفتاح المكتبة.' },
              { id: 'c', text: 'Who won the football match yesterday?', isCorrect: false, feedback: 'غير صحيح؛ الحوار يدور حول فوائد قراءة القصص لا نتيجة مباراة.' },
              { id: 'd', text: 'How much does the blue notebook cost?', isCorrect: false, feedback: 'غير صحيح؛ السعر لا يناسب السياق التربوي للرد عن القيم والأخلاق.' },
            ],
            explanation: 'السؤال الأول في محادثة عمر وليلى (ص ٩٨) يستفسر عن فوائد قراءة القصص.',
          },
        },
        {
          id: 'en-t-u6-l6-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner C · Dialog (4) · ص ٩٨',
            question: 'C. Speaking (Omar & Laila): Omar says, "So reading stories can help us become better people." Which reply fits Laila’s blank (4)?',
            options: [
              { id: 'a', text: 'No, reading is a waste of time', isCorrect: false, feedback: 'غير صحيح؛ افتتحت ليلى الحوار بحبها الشديد للقصص وفوائدها الكثيرة.' },
              { id: 'b', text: 'I never read any stories at all', isCorrect: false, feedback: 'غير صحيح؛ أخبرت ليلى عمر أنها تحب قراءة القصص في أول جملة.' },
              { id: 'c', text: 'You are completely right', isCorrect: true, feedback: 'صحيح تمامًا! تتفق ليلى بحماس مع خلاصة عمر المتبوعة بعلامة التعجب.' },
              { id: 'd', text: 'Let us stop borrowing books today', isCorrect: false, feedback: 'غير صحيح؛ الحوار يشجّع على القراءة والتعلّم لا التوقف عنها.' },
            ],
            explanation: 'في ختام الحوار (ص ٩٨)، تؤيّد ليلى استنتاج عمر بعبارة موافقة مثل "You are completely right!" أو "Exactly!".',
          },
        },
        {
          id: 'en-t-u6-l6-s3-dlg-key',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'C. Speaking — Omar & Laila Complete Dialog Model (تحقق ذاتي ص ٩٨)',
            openMode: 'single',
            items: [
              {
                id: 'u6l6-dlg-full',
                title: 'اقرأ الحوار كاملًا بين عمر وليلى مع الإجابات المقترحة',
                body: '**Omar:** Hi Laila! Do you like reading stories?\n**Laila:** Yes, I love it! Stories are fun and they have many benefits.\n**Omar:** (1) **What benefits do stories have? / Can you tell me some of their benefits?**\n**Laila:** First, they teach us important morals in life, like honesty and courage.\n**Omar:** (2) **That is true! / Really?** And we can read stories about various places and people, right?\n**Laila:** Exactly! We also learn how characters deal with conflict and difficult situations. Can you tell me a benefit for reading stories?\n**Omar:** (3) **They spark our imagination and help us solve problems.**\n**Laila:** Yes, and they show us how to solve problems in smart ways.\n**Omar:** So reading stories can help us develop our mind and become better people.\n**Laila:** (4) **You are completely right! / Definitely!**',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u6-l6-s4',
      title: 'Self-Reflection & Closing Recall (ص ٩٩)',
      kind: 'closing',
      tiles: [
        {
          id: 'en-t-u6-l6-s4-info',
          type: 'imageTile',
          data: {
            src: 'english/u6/infographic-u6.png',
            alt: 'Storytelling and Reported Speech Blueprint Infographic: Reported speech rules, tense backshifts and time shifts, 7 classic story types, 5 story elements, and narrative writing checklist',
            caption: 'Unit 6 Visual Blueprint: Reported Speech Rules & Tense Backshifts, 7 Classic Story Types, Key Story Elements, and 110-Word Narrative Writing Checklist.',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'en-t-u6-l6-s4-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'Whiteboard Explainer (100% English): Unit 6 & Review 2 — Why Do We Like Stories? (9:14)',
            src: 'english/u6/video-u6.mp4',
            vttSrc: 'english/u6/video-u6.vtt',
            poster: 'english/u6/cover-u6.jpg',
            durationSec: 554,
            aspect: 'landscape',
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              "Welcome to Prep 3 Unit 6 & Review 2: Stories & Storytelling — how narratives shape our minds, reported speech grammar, and life balance.\n\n" +
              "Section 1: Stories build empathy, critical thinking, and imagination by letting us step safely into characters' choices and feelings.\n\n" +
              "Section 2: Mastering Reported Speech in 4 steps — pick said (no listener) or told (with listener), adjust pronouns, backshift verb tense one step, and update time/place words.\n\n" +
              "Section 3: Story Types & Fables — setting & characters, rising conflict & climax, and solution & moral (like The Clever Fox).\n\n" +
              "Section 4: Story Chapter 6 (Looking Forward) — elected student council president, Zeina realized true leadership is honesty and helping others.\n\n" +
              "Section 5: Writing a 110-word narrative story and Section 6: Review 2 — prefix 'un-' (unfair, unsafe), suffix '-ful' (helpful, careful), and strong obligation 'must' to balance screen habits.",
          },
        },
        {
          id: 'en-t-u6-l6-s4-self',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'My Self-Reflection — Unit 6 (p. 99)',
            items: [
              { id: 'u6sr-1', text: 'Reading: I can find main ideas and details, and understand story elements like setting and conflict.' },
              { id: 'u6sr-2', text: 'Listening: I can understand conversations about stories and how they help in real life.' },
              { id: 'u6sr-3', text: 'Speaking: I can retell a story using sequence words and share what I learned from it.' },
              { id: 'u6sr-4', text: 'Writing: I can plan and write a short narrative story with a clear beginning, middle, and end.' },
              { id: 'u6sr-5', text: 'Life Skills & Core Values: I can show empathy, respect, and critical thinking when discussing stories.' },
            ],
          },
        },
        {
          id: 'en-t-u6-l6-s4-recall',
          type: 'reflectionRecall',
          data: {
            heading: 'العودة إلى إجابتك الافتتاحية في بداية الوحدة السادسة',
            prompt: 'انظر إلى القصة والدرس اللذين كتبتَهما في الدرس الأول قبل دراسة الوحدة السادسة:',
            reflectionKey: 'en-ref-u6-stories-opener',
            emptyFallbackText:
              'لم تحفظ إجابة افتتاحية في الدرس الأول؛ يمكنك الآن اختيار فابلة أو قصة قصيرة وتحديد عناصرها الأربعة ومغزاها الأخلاقي.',
            closingPrompt:
              'بعد دراسة أنواع القصص وعناصرها والكلام المنقول وفصول القصة الستة، كيف تنقل رسالة تلك القصة إلى صديقك باستخدام Reported Speech أو في قصة جديدة؟',
          },
        },
      ],
    },
  ],
};
