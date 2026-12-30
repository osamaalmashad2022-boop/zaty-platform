import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  EN_U1_L4_FLASHCARDS,
  EN_U1_L5_FLASHCARDS,
  EN_U1_L6_FLASHCARDS,
} from './u1-flashcards';

// ---------------------------------------------------------------------------
// Unit 1 Lessons 4–6 Rubrics
// ---------------------------------------------------------------------------

export const EN_U1_L4_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u1-l4-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l4',
  sectionId: 'en-p3t1-u1-l4-s2',
  prompt: 'Ex 4 (2): What idea did Zeina have for the school playground?',
  modelAnswer: 'She had the idea to plant a school garden with flowers, plants, and maybe vegetables.',
  requiredConcepts: ['plant|planted|planting|create|created|creating|make|made|start|started|grow|build', 'garden'],
  forbiddenConcepts: ['not want|not plant|no garden|never plant|paint the benches|paint the garden benches|paint benches|football pitch'],
  commonMisconceptions: [
    'Saying Zeina wanted to paint the benches or build a football pitch instead of planting a garden.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L4_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u1-l4-read-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l4',
  sectionId: 'en-p3t1-u1-l4-s2',
  prompt: 'Ex 4 (5): How did Zeina show honesty when Nancy asked if she knew how to grow plants?',
  modelAnswer: 'She admitted honestly that she did not really know how to grow plants, but she wanted to learn together.',
  requiredConcepts: ['not really|did not know|does not know|do not know|no experience|told the truth|learn together'],
  commonMisconceptions: [
    'Claiming Zeina pretended to be an expert gardener.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L5_RUBRIC_DLG_1: QuestionRubric = {
  questionId: 'en-q-u1-l5-mariam-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l5',
  sectionId: 'en-p3t1-u1-l5-s3',
  prompt: 'Ex 4 (1): Mariam asks "What did you talk about?" Complete Salma’s reply using Mariam’s next line as a clue.',
  modelAnswer: 'We talked about personal identity.',
  requiredConcepts: ['personal identity'],
  acceptedFormulas: [
    'We talked about personal identity.',
    'She talked with me about personal identity.',
  ],
  commonMisconceptions: [
    'Missing the topic echoed directly in Mariam’s next line ("Personal identity! That sounds interesting.").',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L6_RUBRIC_B1: QuestionRubric = {
  questionId: 'en-q-u1-l6-lang-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l6',
  sectionId: 'en-p3t1-u1-l6-s3',
  prompt: 'Assessment Corner B (1): They ..... (just finish) the science project.',
  modelAnswer: 'have just finished',
  requiredConcepts: ['have just finished'],
  acceptedFormulas: ['They have just finished the science project.'],
  commonMisconceptions: [
    'Using "has" with plural "They" or placing "just" after the main verb.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L6_RUBRIC_B2: QuestionRubric = {
  questionId: 'en-q-u1-l6-lang-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l6',
  sectionId: 'en-p3t1-u1-l6-s3',
  prompt: 'Assessment Corner B (2): We ..... (live) in this city since 2017.',
  modelAnswer: 'have lived',
  requiredConcepts: ['have lived'],
  acceptedFormulas: ['We have lived in this city since 2017.'],
  commonMisconceptions: [
    'Using past simple "lived" with "since 2017".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L6_RUBRIC_B3: QuestionRubric = {
  questionId: 'en-q-u1-l6-lang-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l6',
  sectionId: 'en-p3t1-u1-l6-s3',
  prompt: 'Assessment Corner B (3): Complete the question: ..... you ever ..... (ride) a horse?',
  modelAnswer: 'Have you ever ridden a horse?',
  requiredConcepts: ['have you ever ridden'],
  acceptedFormulas: ['Have you ever ridden a horse?'],
  commonMisconceptions: [
    'Using "rode" instead of the past participle "ridden", or "Has" with "you".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L6_RUBRIC_B4: QuestionRubric = {
  questionId: 'en-q-u1-l6-lang-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l6',
  sectionId: 'en-p3t1-u1-l6-s3',
  prompt: 'Assessment Corner B (4): Ahmed ..... (not see) that movie yet.',
  modelAnswer: 'has not seen',
  requiredConcepts: ['has not seen'],
  acceptedFormulas: ['Ahmed has not seen that movie yet.'],
  commonMisconceptions: [
    'Using "have not" with singular "Ahmed" or "saw" instead of "seen".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L6_RUBRIC_B5: QuestionRubric = {
  questionId: 'en-q-u1-l6-lang-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l6',
  sectionId: 'en-p3t1-u1-l6-s3',
  prompt: 'Assessment Corner B (5): Complete the question: ..... she ..... (start) her new job yet?',
  modelAnswer: 'Has she started her new job yet?',
  requiredConcepts: ['has she started'],
  acceptedFormulas: ['Has she started her new job yet?'],
  commonMisconceptions: [
    'Using "Have" with singular "she" or forgetting "-ed" on "started".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L6_RUBRIC_B6: QuestionRubric = {
  questionId: 'en-q-u1-l6-lang-6',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l6',
  sectionId: 'en-p3t1-u1-l6-s3',
  prompt: 'Assessment Corner B (6) Passive: The task ..... (carry) out already.',
  modelAnswer: 'has been carried',
  requiredConcepts: ['has been carried'],
  acceptedFormulas: ['The task has been carried out already.'],
  commonMisconceptions: [
    'Omitting "been" in the Present Perfect Passive (writing "has carried" instead of "has been carried").',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U1_L6_RUBRIC_ESSAY: QuestionRubric = {
  questionId: 'en-q-u1-l6-essay-values',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u1-l6',
  sectionId: 'en-p3t1-u1-l6-s3',
  prompt:
    'Assessment Corner C: Write a descriptive paragraph of (110) words about the values you stand for and how they have shaped your personal identity.',
  modelAnswer:
    'I stand for kindness, honesty, and responsibility, and these values have shaped my personal identity. I believe that showing respect and being caring have helped me build trust with others. These actions have also shown that I value fairness in my daily choices. For example, I have helped my classmates with their work, and I have shared my notes with friends who have been absent. I have been trusted by my teachers because I have always completed my tasks honestly. Many experiences have taught me that being brave and kind can make a difference in people’s lives. These choices have shown that kindness, honesty, and strength are unique parts of my identity.',
  requiredConcepts: [
    'identity|values|value',
    'honesty|honest|kindness|respect|confident|strong|unique|background|self-discovery',
  ],
  commonMisconceptions: [
    'Writing under 85 words, leaving out examples, or forgetting Present Perfect Active/Passive structures.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'essay',
};

export const EN_U1_L4_6_RUBRICS: Record<string, QuestionRubric> = {
  [EN_U1_L4_RUBRIC_Q1.questionId]: EN_U1_L4_RUBRIC_Q1,
  [EN_U1_L4_RUBRIC_Q2.questionId]: EN_U1_L4_RUBRIC_Q2,
  [EN_U1_L5_RUBRIC_DLG_1.questionId]: EN_U1_L5_RUBRIC_DLG_1,
  [EN_U1_L6_RUBRIC_B1.questionId]: EN_U1_L6_RUBRIC_B1,
  [EN_U1_L6_RUBRIC_B2.questionId]: EN_U1_L6_RUBRIC_B2,
  [EN_U1_L6_RUBRIC_B3.questionId]: EN_U1_L6_RUBRIC_B3,
  [EN_U1_L6_RUBRIC_B4.questionId]: EN_U1_L6_RUBRIC_B4,
  [EN_U1_L6_RUBRIC_B5.questionId]: EN_U1_L6_RUBRIC_B5,
  [EN_U1_L6_RUBRIC_B6.questionId]: EN_U1_L6_RUBRIC_B6,
  [EN_U1_L6_RUBRIC_ESSAY.questionId]: EN_U1_L6_RUBRIC_ESSAY,
};

// ---------------------------------------------------------------------------
// Lesson 4: Story Time — The School Garden Project (Chapter One) (pp. 20–21)
// ---------------------------------------------------------------------------

export const ENGLISH_U1_LESSON_4: LessonPack = {
  id: 'en-p3t1-u1-l4',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u1',
  order: 4,
  title: 'Lesson 4: Story Time — A New Challenge (Ch. 1)',
  subtitle: 'قصة مشروع حديقة المدرسة (الفصل الأول: زينة ونانسي) — ص ٢٠–٢١',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u1/cover-u1.jpg',
  summary:
    'يقرأ المتعلم الفصل الأول من قصة "The School Garden Project" مع زينة وصديقتها نانسي، ويستخلص قيم الصدق والمبادرة، ويتقن مفردات worth وproud وdepressing وhonest.',
  objectives: [
    'يتتبع أحداث الفصل الأول ومشاعر زينة تجاه ساحة المدرسة الخرسانية.',
    'يصل مفردات القصة (worth, proud, depressing, honest) بمعانيها الصحيحة.',
    'يميّز بين العبارات الصحيحة والخاطئة ويعلّل كيف أظهرت زينة الصدق.',
  ],
  prevLessonId: 'en-p3t1-u1-l3',
  nextLessonId: 'en-p3t1-u1-l5',
  mediaAssets: ['english/u1/cover-u1.jpg'],
  flashcards: EN_U1_L4_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u1-l4-s1',
      title: 'مدخل الفصل الأول وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u1-l4-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 4: Story Time — The School Garden Project',
            subtitle: 'Chapter One: A New Challenge — كتاب الوزارة ص ٢٠–٢١',
            badge: 'الدرس ٤ من ٦',
            durationMin: 30,
            body: 'كيف يمكن لفكرة صغيرة مثل زراعة حديقة مدرسية أن توحّد مجتمع المدرسة كله؟ نبدأ رحلة القصة الممتدة عبر الترم الأول مع زينة ونانسي.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u1-l4-s2',
      title: 'Reading: Chapter One — A New Challenge (ص ٢٠–٢١)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u1-l4-s2-story',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'The School Garden Project — Chapter One: A New Challenge',
            body: 'Zeina was a new student at a preparatory school. She was always curious and liked to notice everything around her. On her first day, she looked around the school playground. It was large but empty and gray. The ground was all concrete, and there were just a few old benches. Students threw their trash on the ground, and no one seemed to care.\n\n“This place could be so much better,” Zeina thought. She had an idea, but she didn’t know if anyone would listen to a new student.\n\nAt lunch, she sat with her new friend Nancy, who was kind and always **honest** about how she felt.\n\n“I don’t like this area,” Nancy said.\n“It’s a little **depressing**.”\n“What if we changed it?” Zeina asked.\n“What if we planted a garden?”\n\nNancy looked surprised.\n“A garden? Do you know how to grow plants?”\n“Not really,” Zeina said, showing **honesty**.\n“But I want to learn. We could learn together.”\n\nThe idea stayed in Zeina’s mind all day. She imagined students eating lunch among flowers, plants, and maybe even vegetables. She imagined students being **proud** of the place.\n\nShe knew the idea wasn’t easy. It would need time, hard work, help, and even money maybe. But something inside her said it was **worth it**.\n\nMaybe, just maybe, this garden could be more than just a place. It could be a way to bring the school together.',
          },
        },
        {
          id: 'en-t-u1-l4-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Chapter One Glossary Flashcards',
            cards: EN_U1_L4_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u1-l4-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l4-read-1',
            localExactMode: 'english',
            prompt: 'Ex 4 (2): What idea did Zeina have for the school playground?',
            placeholder: 'Write Zeina’s idea in a short sentence...',
            hint: 'Check the first scene: what idea did Zeina ask Nancy about for the empty school space?',
            modelAnswer: 'She had the idea to plant a school garden with flowers, plants, and maybe vegetables.',
            localRequiredKeywords: ['plant|planted|planting|create|created|creating|make|made|start|started|grow|build', 'garden'],
            localForbiddenKeywords: ['not want|not plant|no garden|never plant|paint the benches|paint the garden benches|paint benches|football pitch'],
          },
        },
        {
          id: 'en-t-u1-l4-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l4-read-2',
            localExactMode: 'english',
            prompt: 'Ex 4 (5): How did Zeina show honesty when Nancy asked if she knew how to grow plants?',
            placeholder: 'Explain what Zeina admitted...',
            hint: 'Look at Zeina’s honest reply directly after Nancy’s question about growing plants.',
            modelAnswer: 'She admitted honestly that she did not really know how to grow plants, but she wanted to learn together.',
            localRequiredKeywords: ['not really|did not know|does not know|do not know|no experience|told the truth|learn together'],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u1-l4-s3',
      title: 'Vocabulary & True/False Check (Ex 3 & Ex 5, ص ٢١)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u1-l4-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 3: Match the words from Chapter One to their meanings.',
            pairs: [
              { id: 'u1l4-m1', left: 'worth', right: 'good enough to deserve the time, effort, or money' },
              { id: 'u1l4-m2', left: 'proud', right: 'feeling good about success' },
              { id: 'u1l4-m3', left: 'depressing', right: 'something that makes you feel sad' },
              { id: 'u1l4-m4', left: 'honest', right: 'always telling the truth' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! مطابقة صحيحة لجميع مفردات الفصل الأول.',
              incorrect: 'ارجع إلى بطاقات المفردات في القسم السابق ثم أعد المطابقة.',
            },
          },
        },
        {
          id: 'en-t-u1-l4-s3-tf',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 5: Sort each statement about Chapter One into True (T) or False (F).',
            buckets: [
              { id: 'true', label: 'True (T)' },
              { id: 'false', label: 'False (F)' },
            ],
            items: [
              { id: 'ch1-tf1', text: 'Zeina felt that the school playground was full of life.', bucketId: 'false' },
              { id: 'ch1-tf2', text: 'Zeina wanted to plant a garden although she did not know much about planting.', bucketId: 'true' },
              { id: 'ch1-tf3', text: 'Nancy was a dishonest person.', bucketId: 'false' },
              { id: 'ch1-tf4', text: 'Zeina believed that the garden could bring the school community together.', bucketId: 'true' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! أحكمت تمييز تفاصيل الفصل الأول بين الصواب والخطأ.',
              incorrect: 'تحقّق من وصف الساحة (empty and gray) ومن وصف نانسي (always honest).',
            },
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 5: Let's Talk — Respecting Personal Identity (pp. 22–23)
// ---------------------------------------------------------------------------

export const ENGLISH_U1_LESSON_5: LessonPack = {
  id: 'en-p3t1-u1-l5',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u1',
  order: 5,
  title: "Lesson 5: Let's Talk",
  subtitle: 'حوار هالة وعمر · نصائح التفاعل · Role-Play (Learner A / B) · حوار مريم وسلمى (ص ٢٢–٢٣)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'english/u1/cover-u1.jpg',
  summary:
    'يتدرّب المتعلم على لغة المحادثة الطبيعية ولغة الجسد الإيجابية وعبارات التشجيع أثناء الحديث عن الهوية الشخصية من خلال حوارَي هالة وعمر، ومريم وسلمى، ولعب الأدوار.',
  objectives: [
    'يستخدم عبارات التفاعل الطبيعية: "That’s cool!", "I can see that.", "I’m super happy for you!".',
    'يطبق لغة الجسد الإيجابية (التواصل البصري والإيماء) لإظهار الاحترام.',
    'يكمل حوار مريم وسلمى بدقة مستعينًا بسياق الأسئلة والأجوبة.',
  ],
  prevLessonId: 'en-p3t1-u1-l4',
  nextLessonId: 'en-p3t1-u1-l6',
  mediaAssets: ['english/u1/cover-u1.jpg'],
  flashcards: EN_U1_L5_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u1-l5-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u1-l5-s1-hero',
          type: 'heroBanner',
          data: {
            title: "Lesson 5: Let's Talk",
            subtitle: 'Respecting Personal Identity & Real-Talk Phrases — ص ٢٢–٢٣',
            badge: 'الدرس ٥ من ٦',
            durationMin: 25,
            body: 'كيف نشجّع أقراننا عندما يشاركوننا شيئًا شخصيًا؟ نتعلّم في هذا الدرس لغة الحوار الودود وعبارات التفاعل الطبيعي.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u1-l5-s2',
      title: 'Respecting Personal Identity & Role-Play (ص ٢٢–٢٣)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u1-l5-s2-hala-omar',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'quote',
            heading: 'Respecting Personal Identity (Hala & Omar)',
            body: '**Hala:** Hi Omar! Have you ever learned about personal identity?\n**Omar:** Yes, I have. I’ve learned that everyone is different and special in their own way.\n**Hala:** That’s right! I’ve gone through a lot of self-discovery this year. It has helped me feel more confident.\n**Omar:** That’s great! I’ve also started to feel more confident. I think my self-respect has improved because I’ve learned to accept myself.\n**Hala:** Me too. And I’ve **noticed** that people who have faced challenges in a positive way have shown a lot of strength.\n**Omar:** Yes, and many students have been helped by teachers who support them. A lot of good changes have been made in our school.\n**Hala:** I agree. I’ve also seen how important it is to act with **honesty**. When someone has stayed true to who they are, people respect them.\n**Omar:** That’s true. Respecting personal identity means understanding that we all have different experiences.\n**Hala:** Exactly! When people feel accepted, their confidence grows. That’s why it’s important to always be kind and **supportive**.',
          },
        },
        {
          id: 'en-t-u1-l5-s2-tips',
          type: 'tabs',
          data: {
            dir: 'ltr',
            heading: 'Conversation Tip & Real-Talk Tip (ص ٢٢–٢٣)',
            tabs: [
              {
                id: 'conv-tip',
                label: 'Conversation Tip',
                tone: 'emerald',
                body: 'Use positive body language — like **eye contact** and **nodding** — to show respect and interest when someone is sharing something personal.',
                bullets: [
                  'Helps the other person feel heard, seen, and valued.',
                  'Shows you are listening carefully rather than getting distracted.',
                ],
              },
              {
                id: 'real-talk-tip',
                label: 'Real-Talk Tip',
                tone: 'coral',
                body: 'When you are talking with friends, use **friendly phrases** like:',
                bullets: [
                  '"That\'s cool!"',
                  '"I can see that."',
                  '"I\'m super happy for you!"',
                ],
              },
            ],
          },
        },
        {
          id: 'en-t-u1-l5-s2-roleplay',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Ex 3 — Role-Play (Learner A & Learner B)',
            body: '**Learner A:** Hi! You look happy today.\n**Learner B:** Yes! I’ve learned something new about myself.\n**Learner A:** That’s cool! What did you learn?\n**Learner B:** I’ve learned that I know how to be different and strong.\n**Learner A:** That’s great. You’ve shown a lot of **strength**.\n**Learner B:** Thank you! I feel more **confident** now.\n**Learner A:** I can see that. You always have good **self-respect**.\n**Learner B:** And I always try to act with **honesty**.\n**Learner A:** That’s really important. I’m super happy for you!',
          },
        },
        {
          id: 'en-t-u1-l5-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 1 · Lesson 5 Vocabulary',
            cards: EN_U1_L5_FLASHCARDS.map((fc) => ({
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
      id: 'en-p3t1-u1-l5-s3',
      title: 'Practice: Complete the Dialog — Mariam & Salma (Ex 4, ص ٢٣)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u1-l5-s3-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مثال محلول: كيف نستنتج السطر الناقص في الحوار من السطر الذي يليه؟',
            problem: 'Look ahead to the listener’s reply before filling any blank in Mariam & Salma’s dialog.',
            steps: [
              {
                id: 'u1l5-w1',
                label: 'الخطوة ١: اقرأ الجملة التالية للفراغ',
                formula: 'Mariam: "Personal identity! That sounds interesting."',
                justification: 'تكرار عبارة "Personal identity!" يكشف أن إجابة سلمى السابقة احتوتها مباشرة.',
              },
              {
                id: 'u1l5-w2',
                label: 'الخطوة ٢: طابق علامة الترقيم والزمن',
                formula: 'If there is a "?" -> write a question matching the next answer.',
                justification: 'وجود "Yes. She said..." يوجب سؤالًا يبدأ بفعل مساعد في الماضي (Did she...?).',
              },
            ],
            finalAnswer: 'Always read one line BEFORE and one line AFTER every dialog blank.',
          },
        },
        {
          id: 'en-t-u1-l5-s3-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l5-mariam-1',
            localExactMode: 'english',
            prompt: 'Ex 4 (1): Mariam: "Oh wow! What did you talk about?" — Salma: "....." (Hint from next line: Mariam replies "Personal identity! That sounds interesting.")',
            placeholder: 'Write Salma’s reply...',
            hint: 'Use past simple ("We talked about...") and name the exact two-word unit topic.',
            modelAnswer: 'We talked about personal identity.',
            localRequiredKeywords: ['personal identity'],
          },
        },
        {
          id: 'en-t-u1-l5-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 1 · L5 · Ex 4 (2) · ص ٢٣',
            question: 'Choose Mariam’s best question for Salma’s answer: "I learned that it’s okay to be different."',
            options: [
              { id: 'a', text: 'Where did you meet her?', isCorrect: false, feedback: 'غير صحيح؛ إجابة سلمى تذكر ما تعلّمته وليس مكان اللقاء.' },
              { id: 'b', text: 'What did you learn from her?', isCorrect: true, feedback: 'ممتاز! السؤال بـ What did you learn يطابق مباشرة عبارة "I learned that...".' },
              { id: 'c', text: 'Did you finish your homework?', isCorrect: false, feedback: 'غير صحيح؛ هذا سؤال Yes/No غير مرتبط بالموضوع ولا يبدأ الرد بـ Yes/No.' },
              { id: 'd', text: 'When is your exam?', isCorrect: false, feedback: 'غير صحيح؛ لا صلة بين موعد الامتحان وما تعلّمته سلمى عن الهوية.' },
            ],
            explanation: 'بما أن إجابة سلمى بدأت بـ "I learned that..."، فالسؤال الأنسب هو "What did you learn from her?".',
          },
        },
        {
          id: 'en-t-u1-l5-s3-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 1 · L5 · Ex 4 (4) · ص ٢٣',
            question: 'Choose Mariam’s best Yes/No question for Salma’s answer: "Yes. She said I should focus on my strengths and accept my weaknesses."',
            options: [
              { id: 'a', text: 'What did she say to you?', isCorrect: false, feedback: 'غير صحيح؛ الإجابة تبدأ بـ Yes فلا يصح السؤال بأداة استفهام Wh-.' },
              { id: 'b', text: 'Why was she happy?', isCorrect: false, feedback: 'غير صحيح؛ الإجابة لا تذكر سبب سعادة المعلمة بل نصيحتها.' },
              { id: 'c', text: 'Does she like drawing?', isCorrect: false, feedback: 'غير صحيح؛ السؤال عن الرسم بعيد تمامًا عن النصيحة المذكورة.' },
              { id: 'd', text: 'Did she give you any advice?', isCorrect: true, feedback: 'صحيح! سؤال Yes/No في الماضي البسيط يطابق تمامًا بداية الرد "Yes. She said...".' },
            ],
            explanation: 'بداية الرد بـ "Yes" + نقل النصيحة ("She said I should...") تؤكد أن السؤال هو "Did she give you any advice?".',
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 6: This Is Me — Descriptive Paragraph & Assessment Corner (pp. 24–26)
// ---------------------------------------------------------------------------

export const ENGLISH_U1_LESSON_6: LessonPack = {
  id: 'en-p3t1-u1-l6',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u1',
  order: 6,
  title: 'Lesson 6: This Is Me & Assessment Corner',
  subtitle: 'الفقرة الوصفية (Descriptive Paragraph — 110 words) · ركن التقييم · التأمل الذاتي (ص ٢٤–٢٦)',
  durationMin: 40,
  contentVersion: 1,
  coverImage: 'english/u1/cover-u1.jpg',
  summary:
    'يتعلم المتعلم عناصر الفقرة الوصفية الأربع من خلال نموذج "What I Stand For"، ويجيب عن ركن التقييم (A. Vocabulary + B. Language + C. Writing)، ثم يراجع تأمله الافتتاحي.',
  objectives: [
    'يميّز الأجزاء الأربعة للفقرة الوصفية (Topic Sentence, Explanation, Evidence/Example, Ending Sentence).',
    'يحل تمارين ركن التقييم (٣ مفردات + ٦ أفعال مضارع تام معلوم ومجهول).',
    'يكتب فقرة وصفية متكاملة من نحو ١١٠ كلمات حول القيم التي يمثّلها موظفًا المضارع التام والروابط.',
  ],
  prevLessonId: 'en-p3t1-u1-l5',
  nextLessonId: undefined,
  mediaAssets: [
    'english/u1/cover-u1.jpg',
    'english/u1/infographic-u1.png',
    'english/u1/video-u1.mp4',
    'english/u1/video-u1.vtt',
  ],
  flashcards: EN_U1_L6_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u1-l6-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u1-l6-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 6: This Is Me',
            subtitle: 'Descriptive Paragraph (110 words) & Unit 1 Assessment Corner — ص ٢٤–٢٦',
            badge: 'الدرس ٦ من ٦',
            durationMin: 40,
            body: 'حان وقت جمع كل ما تعلمناه في الوحدة الأولى: نكتب فقرة وصفية عن القيم التي نؤمن بها باستخدام Present Perfect Active & Passive ونختم بركن التقييم الرسمي.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u1-l6-s2',
      title: 'Writing Guide: Descriptive Paragraph — "What I Stand For" (ص ٢٤)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u1-l6-s2-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Before You Write — Target Language & Vocabulary',
            body: '**Target Language:**\n- **Present Perfect Active:** *"I have helped many people."*\n- **Present Perfect Passive:** *"I have been trusted by my friends."*\n- **Linking words:** `and`, `because`, `so`, `also`.\n\n**Target Vocabulary (use at least 6 words):**\n*background · popular · self-discovery · unique · value · confident · strong · honesty · honest*',
          },
        },
        {
          id: 'en-t-u1-l6-s2-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'Model Descriptive Paragraph — "What I Stand For" (p. 24)',
            problem: 'Analyze how the four parts of a descriptive paragraph work together.',
            steps: [
              {
                id: 'u1l6-w1',
                label: '1. Topic Sentence',
                formula: 'I stand for kindness, honesty, and responsibility, and these values have shaped my personal identity.',
                justification: 'تعرّف القارئ بوضوح بالقيم التي نصفها وأثرها على الهوية الشخصية.',
              },
              {
                id: 'u1l6-w2',
                label: '2. Explanation',
                formula: 'I believe that showing respect and being caring have helped me build trust with others. These actions have also shown that I value fairness in my daily choices.',
                justification: 'تشرح تفاصيل أكثر حول معنى هذه القيم وأهميتها اليومية.',
              },
              {
                id: 'u1l6-w3',
                label: '3. Evidence / Example',
                formula: 'For example, I have helped my classmates with their work, and I have shared my notes with friends who have been absent. I have been trusted by my teachers because I have always completed my tasks honestly. Many experiences have taught me that being brave and kind can make a difference in people’s lives.',
                justification: 'تقدّم أمثلة واقعية وتجمع بين المضارع التام المعلوم (have helped) والمجهول (have been trusted).',
              },
              {
                id: 'u1l6-w4',
                label: '4. Ending Sentence',
                formula: 'These actions and choices have been important in my life, and they have shown that kindness and honesty are strong parts of my identity.',
                justification: 'تربط الخاتمة بالفكرة الرئيسة وتُبرز المشاعر والقيم الثابتة.',
              },
            ],
            finalAnswer: 'Always include: Topic Sentence + Explanation + Evidence/Example + Ending Sentence (~110 words).',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u1-l6-s3',
      title: 'Assessment Corner (ص ٢٥)',
      kind: 'assessment',
      tiles: [
        {
          id: 'en-t-u1-l6-s3-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Lesson 6 Vocabulary Flashcard',
            cards: EN_U1_L6_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u1-l6-s3-v1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner A (1) · ص ٢٥',
            question: 'A. Vocabulary (1): A journalist needs to be ..... to look for new news.',
            options: [
              { id: 'a', text: 'indifferent', isCorrect: false, feedback: 'غير صحيح؛ indifferent تعني غير مبالٍ، وهو عكس صفة الصحفي الباحث عن الأخبار.' },
              { id: 'b', text: 'kind', isCorrect: false, feedback: 'غير صحيح؛ اللطف صفة جيدة لكنها ليست الصفة الأساسية للبحث عن الأخبار الجديدة.' },
              { id: 'c', text: 'curious', isCorrect: true, feedback: 'أحسنت! الصحفي يحتاج أن يكون فضوليًا وشغوفًا باكتشاف الجديد (curious).' },
              { id: 'd', text: 'lazy', isCorrect: false, feedback: 'غير صحيح؛ lazy تعني كسول ولا تناسب مهنة البحث عن الأخبار.' },
            ],
            explanation: 'تعريف curious في القاموس: "Interested in discovering new things"، وهو تمامًا ما يحتاجه الصحفي.',
          },
        },
        {
          id: 'en-t-u1-l6-s3-v2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner A (2) · ص ٢٥',
            question: 'A. Vocabulary (2): Sama’s ..... helps her overcome different situations.',
            options: [
              { id: 'a', text: 'weakness', isCorrect: false, feedback: 'غير صحيح؛ الضعف لا يساعد على تجاوز المواقف الصعبة بل يعيق ذلك.' },
              { id: 'b', text: 'curiosity', isCorrect: false, feedback: 'غير صحيح؛ الفضول يخص الاكتشاف، أما التغلب على المواقف الصعبة فيحتاج قوة.' },
              { id: 'c', text: 'strength', isCorrect: true, feedback: 'ممتاز! strength تعني القوة والقدرة على التعافي وتجاوز التحديات.' },
              { id: 'd', text: 'popularity', isCorrect: false, feedback: 'غير صحيح؛ الشهرة ليست ما يساعد الشخص على التغلب على الصعوبات.' },
            ],
            explanation: 'القاموس الرسمي يعرّف strength بأنها القدرة على التعافي من الصعوبات وتجاوز المواقف.',
          },
        },
        {
          id: 'en-t-u1-l6-s3-v3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner A (3) · ص ٢٥',
            question: 'A. Vocabulary (3): Being a talented programmer, Rodina soon became ..... in the world of digital technology.',
            options: [
              { id: 'a', text: 'self-respect', isCorrect: false, feedback: 'غير صحيح؛ self-respect اسم معنى ولا يصف مكانة المبرمجة بعد became.' },
              { id: 'b', text: 'unpopular', isCorrect: false, feedback: 'غير صحيح؛ كونها مبرمجة موهوبة يؤدي إلى النجاح والشهرة لا إلى عدم الشعبية.' },
              { id: 'c', text: 'unknown', isCorrect: false, feedback: 'غير صحيح؛ unknown تعني غير معروفة وهو عكس النتيجة المتوقعة لموهبتها.' },
              { id: 'd', text: 'popular', isCorrect: true, feedback: 'صحيح تمامًا! أصبحت رودينا معروفة ومحبوبة (popular) في عالم التكنولوجيا الرقمية.' },
            ],
            explanation: 'السياق الإيجابي ("Being a talented programmer") يستدعي الصفة الإيجابية "popular".',
          },
        },
        {
          id: 'en-t-u1-l6-s3-b1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l6-lang-1',
            localExactMode: 'english',
            prompt: 'B. Language (1): They ..... (just finish) the science project.',
            placeholder: 'Write the missing Present Perfect words...',
            hint: 'Plural subject "They" + auxiliary + adverb + past participle.',
            modelAnswer: 'have just finished',
            localRequiredKeywords: ['have just finished'],
          },
        },
        {
          id: 'en-t-u1-l6-s3-b2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l6-lang-2',
            localExactMode: 'english',
            prompt: 'B. Language (2): We ..... (live) in this city since 2017.',
            placeholder: 'Write the Present Perfect form...',
            hint: 'Time marker "since 2017" requires Present Perfect Active with plural subject "We".',
            modelAnswer: 'have lived',
            localRequiredKeywords: ['have lived'],
          },
        },
        {
          id: 'en-t-u1-l6-s3-b3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l6-lang-3',
            localExactMode: 'english',
            prompt: 'B. Language (3): Rewrite the question using the Present Perfect: ..... you ever ..... (ride) a horse?',
            placeholder: 'Write the complete question...',
            hint: 'Start with the plural auxiliary + you + ever + irregular past participle of "ride".',
            modelAnswer: 'Have you ever ridden a horse?',
            localRequiredKeywords: ['have you ever ridden'],
          },
        },
        {
          id: 'en-t-u1-l6-s3-b4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l6-lang-4',
            localExactMode: 'english',
            prompt: 'B. Language (4): Ahmed ..... (not see) that movie yet.',
            placeholder: 'Write the negative Present Perfect form...',
            hint: 'Singular subject "Ahmed" + negative auxiliary + past participle of "see". Contractions are accepted.',
            modelAnswer: 'has not seen',
            localRequiredKeywords: ['has not seen'],
          },
        },
        {
          id: 'en-t-u1-l6-s3-b5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l6-lang-5',
            localExactMode: 'english',
            prompt: 'B. Language (5): Rewrite the question using the Present Perfect: ..... she ..... (start) her new job yet?',
            placeholder: 'Write the complete question...',
            hint: 'Singular subject "she" requires the singular auxiliary at the start + past participle.',
            modelAnswer: 'Has she started her new job yet?',
            localRequiredKeywords: ['has she started'],
          },
        },
        {
          id: 'en-t-u1-l6-s3-b6',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l6-lang-6',
            localExactMode: 'english',
            prompt: 'B. Language (6) Passive: The task ..... (carry) out already.',
            placeholder: 'Write the passive Present Perfect verb phrase...',
            hint: 'A task cannot carry itself out — use singular auxiliary + passive marker + past participle (change y to ied).',
            modelAnswer: 'has been carried',
            localRequiredKeywords: ['has been carried'],
          },
        },
        {
          id: 'en-t-u1-l6-s3-essay',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u1-l6-essay-values',
            reflectionKey: 'en-ref-u1-l6-essay-values',
            localExactMode: 'essayStructure',
            minWordCount: 85,
            prompt:
              'C. Writing: Write a descriptive paragraph of (110) words about the values you stand for and how they have shaped your identity.',
            placeholder: 'Topic sentence -> Explanation -> Evidence/Example -> Ending sentence...',
            hint: 'Include Present Perfect Active (e.g., I have helped...) and Passive (e.g., I have been trusted...), linking words (and, because, so, also), and at least 6 target words.',
            quickChips: ['and', 'because', 'so', 'also', 'For example', 'have helped', 'have been trusted'],
            modelAnswer: EN_U1_L6_RUBRIC_ESSAY.modelAnswer,
            localRequiredKeywords: EN_U1_L6_RUBRIC_ESSAY.requiredConcepts,
            localKeywords: [
              'also|because|so|for example',
              'have|has',
              'been',
              'helped|trusted|shown|shaped',
            ],
          },
        },
        {
          id: 'en-t-u1-l6-s3-checklist',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'Self-Check Checklist — Descriptive Paragraph (110 words)',
            items: [
              { id: 'u1l6-ec1', text: 'I included all 4 parts: Topic Sentence, Explanation, Evidence/Example, and Ending Sentence.' },
              { id: 'u1l6-ec2', text: 'I used at least one Present Perfect Active and one Present Perfect Passive sentence.' },
              { id: 'u1l6-ec3', text: 'I included linking words (and, because, so, also) and target vocabulary.' },
              { id: 'u1l6-ec4', text: 'My paragraph is around 110 words (minimum accepted: 85 words).' },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u1-l6-s4',
      title: 'Self-Reflection & Closing Recall (ص ٢٦)',
      kind: 'closing',
      tiles: [
        {
          id: 'en-t-u1-l6-s4-info',
          type: 'imageTile',
          data: {
            src: 'english/u1/infographic-u1.png',
            alt: 'Unit 1 Mastery Infographic: Present Perfect Active and Passive, since vs. for, personal identity vocabulary, and descriptive paragraph structure',
            caption: 'Unit 1 Mastery Visual: Present Perfect Active vs. Passive, since vs. for, Core Identity Vocabulary, and the 4-Step Descriptive Paragraph.',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'en-t-u1-l6-s4-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'Whiteboard Explainer (100% English): Unit 1 — Personal Identity (7:08)',
            src: 'english/u1/video-u1.mp4',
            vttSrc: 'english/u1/video-u1.vtt',
            poster: 'english/u1/cover-u1.jpg',
            durationSec: 428,
            aspect: 'landscape',
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              "Have you ever stopped and wondered what actually makes you, you? Welcome to today's 100% English whiteboard explainer for Prep 3 Unit 1: Personal Identity.\n\n" +
              "Part 1: Defining Personal Identity. As Ahmed and Leila show us, your identity is not just your name or hometown — it is your personality, values, and dreams. Internal values — like being a good listener, hard work, kindness, and self-respect — define who you are.\n\n" +
              "Part 2: Dr. Magdi Yacoub & Finding Purpose. Born in Egypt in 1935, young Yacoub loved science, and his aunt's passing from heart disease sparked a lifelong question that drove him to heart surgery — to save lives.\n\n" +
              "Part 3: Zeina & Nancy's Garden (Story Chapter 1). On her first day, Zeina saw an empty, gray concrete playground, yet pictured a vibrant garden bringing the school together because she believed it was worth it.\n\n" +
              "Part 4: Grammar Time — Present Perfect Active & Passive. Active uses have/has + past participle ('She has finished her work'). Passive adds 'been' ('The homework has been done'). Use 'since' for a starting point and 'for' for duration.\n\n" +
              "Part 5: Writing a 110-word descriptive paragraph in four steps: topic sentence, explanation of values, evidence or example (using present perfect passive), and closing sentence.",
          },
        },
        {
          id: 'en-t-u1-l6-s4-self',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'My Self-Reflection — Unit 1 (p. 26)',
            items: [
              { id: 'sr-1', text: 'Listening: I can answer questions related to personal identity in a listening text.' },
              { id: 'sr-2', text: 'Speaking: I can talk about what makes me unique and how to respect personal identity.' },
              { id: 'sr-3', text: 'Reading: I can find specific details and use new words related to personal identity.' },
              { id: 'sr-4', text: 'Language: I can use active and passive forms of the present perfect tense.' },
              { id: 'sr-5', text: 'Writing: I can write a descriptive paragraph about how core values shape identity.' },
            ],
          },
        },
        {
          id: 'en-t-u1-l6-s4-recall',
          type: 'reflectionRecall',
          data: {
            heading: 'العودة إلى إجابتك الافتتاحية في بداية الوحدة الأولى',
            prompt: 'انظر إلى ما كتبته في الدرس الأول (Beyond My Looks) عن أهمية الجوهر مقابل المظهر الخارجي:',
            reflectionKey: 'en-ref-u1-identity-opener',
            emptyFallbackText:
              'لم تحفظ إجابة افتتاحية في الدرس الأول؛ ويمكنك الآن صياغة جملة إنجليزية واحدة تلخّص كيف تشكّل قيمك هويتك.',
            closingPrompt: 'هل غيّرت قصتا نور وزينة ومقابلة ليلى أو أضافت شيئًا إلى نظرتك لهويتك؟',
          },
        },
      ],
    },
  ],
};
