import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  EN_U2_L4_FLASHCARDS,
  EN_U2_L5_FLASHCARDS,
  EN_U2_L6_FLASHCARDS,
} from './u2-flashcards';

// ---------------------------------------------------------------------------
// Unit 2 Lessons 4–6 Rubrics (Uncontracted canonical forms only)
// ---------------------------------------------------------------------------

export const EN_U2_L4_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u2-l4-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l4',
  sectionId: 'en-p3t1-u2-l4-s2',
  prompt: 'Ex 5 (1): How did Zeina prepare to share her idea?',
  modelAnswer: 'She researched school gardens online and wrote a simple proposal.',
  requiredConcepts: ['researched|research', 'proposal'],
  commonMisconceptions: [
    'Saying Zeina bought tools right away without researching or writing a proposal.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L4_RUBRIC_Q4: QuestionRubric = {
  questionId: 'en-q-u2-l4-read-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l4',
  sectionId: 'en-p3t1-u2-l4-s2',
  prompt: 'Ex 5 (4): What role did Ms. Hoda play?',
  modelAnswer: "Ms. Hoda, the biology teacher, liked Zeina's determination and helped her speak to different students.",
  requiredConcepts: ['helped', 'students|determination|biology'],
  commonMisconceptions: [
    'Confusing Ms. Hoda with a classmate or saying she rejected the garden plan.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L6_RUBRIC_B1: QuestionRubric = {
  questionId: 'en-q-u2-l6-lang-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l6',
  sectionId: 'en-p3t1-u2-l6-s3',
  prompt: 'Assessment Corner B2 (1): If I ..... (do) my homework, the teacher ..... (not be) angry.',
  modelAnswer: 'If I had done my homework, the teacher would not have been angry.',
  requiredConcepts: ['had done', 'would not have been'],
  acceptedFormulas: [
    'had done / would not have been',
    "If I had done my homework, the teacher wouldn't have been angry.",
    'If I had done my homework, the teacher would not have been angry.',
  ],
  commonMisconceptions: [
    'Using "did" instead of "had done", or writing "would not be" instead of "would not have been".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L6_RUBRIC_B2: QuestionRubric = {
  questionId: 'en-q-u2-l6-lang-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l6',
  sectionId: 'en-p3t1-u2-l6-s3',
  prompt: 'Assessment Corner B2 (2): If she ..... (know) about the test, she ..... (study) harder.',
  modelAnswer: 'If she had known about the test, she would have studied harder.',
  requiredConcepts: ['had known', 'would have studied'],
  acceptedFormulas: [
    'had known / would have studied',
    'If she had known about the test, she would have studied harder.',
  ],
  commonMisconceptions: [
    'Writing "knew" (past simple) or "would study" (Second Conditional).',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L6_RUBRIC_B3: QuestionRubric = {
  questionId: 'en-q-u2-l6-lang-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l6',
  sectionId: 'en-p3t1-u2-l6-s3',
  prompt: 'Assessment Corner B2 (3): They ..... (win) the game if they ..... (practice) more.',
  modelAnswer: 'They would have won the game if they had practiced more.',
  requiredConcepts: ['would have won', 'had practiced|had practised'],
  acceptedFormulas: [
    'would have won / had practiced',
    'would have won / had practised',
    'They would have won the game if they had practiced more.',
  ],
  commonMisconceptions: [
    'Swapping the order of the clauses and putting "had" in the main clause before "if".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L6_RUBRIC_B4: QuestionRubric = {
  questionId: 'en-q-u2-l6-lang-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l6',
  sectionId: 'en-p3t1-u2-l6-s3',
  prompt: 'Assessment Corner B2 (4): If we ..... (bring) a map, we ..... (not get) lost.',
  modelAnswer: 'If we had brought a map, we would not have gotten lost.',
  requiredConcepts: ['had brought', 'would not have gotten|would not have got'],
  acceptedFormulas: [
    'had brought / would not have gotten',
    'had brought / would not have got',
    "If we had brought a map, we wouldn't have gotten lost.",
  ],
  commonMisconceptions: [
    'Writing "brang/bringed" instead of "brought", or forgetting "have" after "would not".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U2_L6_RUBRIC_ESSAY: QuestionRubric = {
  questionId: 'en-q-u2-l6-essay-comm',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u2-l6',
  sectionId: 'en-p3t1-u2-l6-s3',
  prompt:
    'Assessment Corner C: Write an opinion paragraph of about (110) words about the importance of communication with family and friends.',
  modelAnswer:
    'Good communication is the foundation of every strong connection with family and friends. Last term, I had a small misunderstanding with my close friend after a confusing text message, and we felt distant for two days. At first, I felt frustrated and upset because I thought he was angry with me. Then I showed courage and invited him for a calm, face-to-face conversation. We listened respectfully, stayed honest about our feelings, and quickly resolved the problem. I learned that if we had talked face-to-face earlier, we would have avoided all that distance and kept our bond supportive. Today, I know open communication makes every friendship more meaningful.',
  requiredConcepts: [
    'communication|connection|bond',
    'honest|honesty|calm|respectful|supportive|courage|meaningful|misunderstanding|resolve|resolved|reconnect',
  ],
  commonMisconceptions: [
    'Writing fewer than 85 words, omitting a personal communication lesson, or forgetting Third Conditional sentences.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'essay',
};

export const EN_U2_L4_6_RUBRICS: Record<string, QuestionRubric> = {
  [EN_U2_L4_RUBRIC_Q1.questionId]: EN_U2_L4_RUBRIC_Q1,
  [EN_U2_L4_RUBRIC_Q4.questionId]: EN_U2_L4_RUBRIC_Q4,
  [EN_U2_L6_RUBRIC_B1.questionId]: EN_U2_L6_RUBRIC_B1,
  [EN_U2_L6_RUBRIC_B2.questionId]: EN_U2_L6_RUBRIC_B2,
  [EN_U2_L6_RUBRIC_B3.questionId]: EN_U2_L6_RUBRIC_B3,
  [EN_U2_L6_RUBRIC_B4.questionId]: EN_U2_L6_RUBRIC_B4,
  [EN_U2_L6_RUBRIC_ESSAY.questionId]: EN_U2_L6_RUBRIC_ESSAY,
};

// ---------------------------------------------------------------------------
// Lesson 4: Story Time — Chapter Two: Taking Initiative and Building a Team (pp. 34–35)
// ---------------------------------------------------------------------------

export const ENGLISH_U2_LESSON_4: LessonPack = {
  id: 'en-p3t1-u2-l4',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u2',
  order: 10,
  title: 'Lesson 4: Story Time — Taking Initiative (Ch. 2)',
  subtitle: 'قصة حديقة المدرسة (الفصل الثاني: زينة، أ. هدى، نانسي، نهى، أمل، سارة) (ص ٣٤–٣٥)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u2/cover-u2.jpg',
  summary:
    'يتابع المتعلم الفصل الثاني من قصة "The School Garden Project" مع زينة وعرض مقترحها في مجلس المتعلمين رغم السخرية، ودعم المعلمة هدى وتكوين الفريق مع نانسي ونهى وأمل وسارة.',
  objectives: [
    'يتتبع خطوات زينة في البحث وكتابة المقترح وتقديمه بشجاعة.',
    'يصل كل شخصية من أعضاء الفريق بموهبتها الخاصة (Nancy, Noha, Amal, Sarah).',
    'يستخدم مفردات proposal وresearch وcourage وdeserve وdetermination وtalents وshared.',
  ],
  prevLessonId: 'en-p3t1-u2-l3',
  nextLessonId: 'en-p3t1-u2-l5',
  mediaAssets: ['english/u2/cover-u2.jpg'],
  flashcards: EN_U2_L4_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u2-l4-s1',
      title: 'مدخل الفصل الثاني وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u2-l4-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 4: Story Time — The School Garden Project',
            subtitle: 'Chapter Two: Taking Initiative and Building a Team — ص ٣٤–٣٥',
            badge: 'الدرس ٤ من ٦',
            durationMin: 30,
            body: 'كيف تحوّل زينة فكرتها الفردية إلى مشروع جماعي رغم ضحك البعض؟ نتعرّف في هذا الفصل على شجاعة المبادرة، ودور المعلمة هدى، ومواهب الفريق الجديد.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u2-l4-s2',
      title: 'Reading: Chapter Two — Taking Initiative and Building a Team (ص ٣٤–٣٥)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u2-l4-s2-story',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'The School Garden Project — Chapter Two: Taking Initiative and Building a Team',
            body: 'Zeina decided to take responsibility for her idea. She **researched** school gardens online and wrote a simple **proposal**. She explained both the good and the difficult sides.\n\nThe next week, she showed **courage** by speaking at the student council meeting. Her hands were shaking, but she believed in her plan.\n\n“I want to create a garden behind our school,” she said. “It would be a beautiful place to eat lunch, and we could grow vegetables for the cafeteria. But I need help.”\n\nSome students laughed.\n“You’re just a new student,” one said.\n“Why should we listen to you?”\n\nZeina felt hurt, but she ignored the comment.\n“This is my school too. Everyone **deserves** a nice place to learn and enjoy breaks.”\n\n**Ms. Hoda**, the biology teacher, liked Zeina’s **determination**. She helped Zeina speak to different students.\n\nZeina soon found that many students had special **talents**: **Nancy** was good with tools, **Noha** loved painting, **Amal** was strong, and **Sarah** was very organized.\n\nZeina helped everyone feel confident about their talents. The garden was no longer just her idea—it became their **shared** project.',
          },
        },
        {
          id: 'en-t-u2-l4-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Chapter Two Glossary Flashcards',
            cards: EN_U2_L4_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u2-l4-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l4-read-1',
            localExactMode: 'english',
            prompt: 'Ex 5 (1): How did Zeina prepare to share her idea?',
            placeholder: 'Mention both steps from paragraph 1...',
            hint: 'Check the two actions in paragraph 1: what she did online and what she wrote.',
            modelAnswer: 'She researched school gardens online and wrote a simple proposal.',
            localRequiredKeywords: ['researched|research', 'proposal'],
          },
        },
        {
          id: 'en-t-u2-l4-s2-q4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l4-read-4',
            localExactMode: 'english',
            prompt: 'Ex 5 (4): What role did Ms. Hoda play?',
            placeholder: 'Describe how the teacher supported Zeina...',
            hint: 'Look at the paragraph introducing the science teacher who admired Zeina’s plan and supported her.',
            modelAnswer: "Ms. Hoda, the biology teacher, liked Zeina's determination and helped her speak to different students.",
            localRequiredKeywords: ['helped', 'students|determination|biology'],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u2-l4-s3',
      title: 'Vocabulary, Team Talents & True/False (Ex 3–5, ص ٣٥)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u2-l4-s3-vocab',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 3: Match each Chapter Two word with its official meaning.',
            pairs: [
              { id: 'u2l4-v1', left: 'proposal', right: 'a plan or suggestion for others to consider' },
              { id: 'u2l4-v2', left: 'research', right: 'looking for information about something' },
              { id: 'u2l4-v3', left: 'determination', right: 'not giving up until achieving a goal' },
              { id: 'u2l4-v4', left: 'courage', right: 'bravery to do something new, difficult, or scary' },
              { id: 'u2l4-v5', left: 'shared', right: 'given or used by more than one person' },
              { id: 'u2l4-v6', left: 'deserve', right: 'to be worthy of something because of what you did' },
              { id: 'u2l4-v7', left: 'talent', right: 'a natural ability to do something well' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! مطابقة دقيقة لجميع مفردات الفصل الثاني السبع.',
              incorrect: 'ارجع إلى بطاقات مفردات الفصل الثاني ثم أعد المطابقة.',
            },
          },
        },
        {
          id: 'en-t-u2-l4-s3-talents',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 5 (5): Match each team member with her special talent in the story.',
            pairs: [
              { id: 'u2l4-t1', left: 'Nancy', right: 'was good with tools' },
              { id: 'u2l4-t2', left: 'Noha', right: 'loved painting' },
              { id: 'u2l4-t3', left: 'Amal', right: 'was strong' },
              { id: 'u2l4-t4', left: 'Sarah', right: 'was very organized' },
            ],
            feedback: {
              correct: 'رائع يا متعلم! تذكّرتَ مواهب جميع أعضاء الفريق الأربع بدقة.',
              incorrect: 'راجع السطر قبل الأخير من الفصل الثاني لمعرفة موهبة كل صديقة.',
            },
          },
        },
        {
          id: 'en-t-u2-l4-s3-tf',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4: Sort each statement about Chapter Two into True (T) or False (F).',
            buckets: [
              { id: 'true', label: 'True (T)' },
              { id: 'false', label: 'False (F)' },
            ],
            items: [
              { id: 'ch2-tf1', text: 'Zeina wrote a simple proposal about her idea.', bucketId: 'true' },
              { id: 'ch2-tf2', text: 'Zeina explained the good and difficult sides of her proposal.', bucketId: 'true' },
              { id: 'ch2-tf3', text: 'Zeina showed weakness when she spoke at the student council meeting.', bucketId: 'false' },
              { id: 'ch2-tf4', text: "Ms. Hoda liked Zeina's determination.", bucketId: 'true' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! ميّزت الصواب من الخطأ بدقة في أحداث الفصل الثاني.',
              incorrect: 'راجع موقف زينة في الاجتماع: أظهرت شجاعة (courage) وليس ضعفًا.',
            },
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 5: Let's Talk — Proper Communication Skills (pp. 36–37)
// ---------------------------------------------------------------------------

export const ENGLISH_U2_LESSON_5: LessonPack = {
  id: 'en-p3t1-u2-l5',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u2',
  order: 11,
  title: "Lesson 5: Let's Talk",
  subtitle: 'حوار منى ونجلاء · الاستماع أولًا · عبارات التواصل · Role-Play (Learner A / B) (ص ٣٦–٣٧)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'english/u2/cover-u2.jpg',
  summary:
    'يتدرّب المتعلم على لغة المحادثة الطبيعية لحل سوء الفهم من خلال حوار منى ونجلاء وتوظيف الشرطية الثالثة ونصيحة "Listen first, then talk" ولعب الأدوار (Learner A / Learner B).',
  objectives: [
    'يستخلص كيف حلّت نجلاء سوء الفهم مع ابنة عمها نهى باستخدام الشرطية الثالثة.',
    'يصل عبارات المحادثة الست (That\'s cool!, I totally get that, For sure, Honestly, Right?, Absolutely) بمعانيها.',
    'يمارس حوار إصلاح سوء الفهم بروح احترام وإنصات.',
  ],
  prevLessonId: 'en-p3t1-u2-l4',
  nextLessonId: 'en-p3t1-u2-l6',
  mediaAssets: ['english/u2/cover-u2.jpg'],
  flashcards: EN_U2_L5_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u2-l5-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u2-l5-s1-hero',
          type: 'heroBanner',
          data: {
            title: "Lesson 5: Let's Talk",
            subtitle: 'Proper Communication Skills & Real-Talk Phrases — ص ٣٦–٣٧',
            badge: 'الدرس ٥ من ٦',
            durationMin: 25,
            body: 'نستمع أولًا ثم نتكلّم! تعلّم من حوار منى ونجلاء كيف نستخدم عبارات ودودة طبيعية والشرطية الثالثة لمراجعة أخطائنا في التواصل وإعادة بناء الثقة.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u2-l5-s2',
      title: 'Proper Communication Skills & Role-Play (ص ٣٦–٣٧)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u2-l5-s2-dialog',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'quote',
            heading: 'Proper Communication Skills (Mona & Naglaa)',
            body: '**Mona:** Hi Naglaa, you seemed sad yesterday. Everything okay?\n**Naglaa:** Yes, I’m all right now. Just had a little misunderstanding with my cousin, Noha, last weekend.\n**Mona:** Oh, that’s tough. Did you solve the problem?\n**Naglaa:** We did. **Honestly**, if we had communicated better, we wouldn’t have argued at all.\n**Mona:** I totally agree. If I had been more honest with my sister last week, we wouldn’t have ended up upset with each other either. **Right?**\n**Naglaa:** It’s like one small thing turns into a big deal. But we talked yesterday, and it helped us solve everything.\n**Mona:** That’s good to hear. Once people talk openly, it’s easier to rebuild the bond, you know?\n**Naglaa:** **For sure.** I feel like we’ve finally reconnected. It just took a real conversation.\n**Mona:** So true. It’s amazing how much better things go when we just say what we’re feeling.\n**Naglaa:** **Absolutely.** Communication makes such a big difference.',
          },
        },
        {
          id: 'en-t-u2-l5-s2-tips',
          type: 'tabs',
          data: {
            dir: 'ltr',
            heading: 'Conversation Tip & Real-Talk Tip (ص ٣٦–٣٧)',
            tabs: [
              {
                id: 'u2-conv-tip',
                label: 'Conversation Tip',
                tone: 'emerald',
                body: '**Listen first, then talk.** When you have a problem, listen carefully before you answer.',
                bullets: [
                  'Shows you care and can stop the problem from getting bigger.',
                  'People will talk more openly when they feel you listen.',
                ],
              },
              {
                id: 'u2-real-talk-tip',
                label: 'Real-Talk Tip',
                tone: 'coral',
                body: 'Use simple, friendly phrases to make your speech sound natural and easy:',
                bullets: [
                  'That\'s cool → That\'s nice',
                  'For sure → no doubt',
                  'I totally get that → I completely understand',
                ],
              },
            ],
          },
        },
        {
          id: 'en-t-u2-l5-s2-roleplay',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Ex 4 — Role-Play (Learner A & Learner B)',
            body: '**Learner A:** Hey, I’ve been thinking about our fight. **Honestly**, if we had communicated better, it wouldn’t have happened.\n**Learner B:** **I totally get that.** Sometimes things just get mixed up. It’s important to be honest with each other.\n**Learner A:** **For sure!** I really want to resolve this and keep our bond strong.\n**Learner B:** **That’s cool!** I want that too. Let’s work on it together.\n**Learner A:** **Great!** I’m glad we can reconnect after all this.\n**Learner B:** **So true.** Talking helps a lot, right?\n**Learner A:** **Right!** Thanks for listening.',
          },
        },
        {
          id: 'en-t-u2-l5-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 2 · Lesson 5 Conversational Phrases',
            cards: EN_U2_L5_FLASHCARDS.map((fc) => ({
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
      id: 'en-p3t1-u2-l5-s3',
      title: 'Practice: Phrases & Dialog Skills (Ex 2–4, ص ٣٦–٣٧)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u2-l5-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 3: Match each chatty conversational phrase with its meaning.',
            pairs: [
              { id: 'u2l5-m1', left: "That's cool!", right: "that's nice" },
              { id: 'u2l5-m2', left: 'I totally get that', right: 'I completely understand' },
              { id: 'u2l5-m3', left: 'For sure', right: 'no doubt' },
              { id: 'u2l5-m4', left: 'Honestly', right: 'to be real' },
              { id: 'u2l5-m5', left: 'Right?', right: "don't you agree?" },
              { id: 'u2l5-m6', left: 'Absolutely', right: 'yes, I agree' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ جميع عبارات المحادثة الست بدقة وفق ص ٣٧.',
              incorrect: 'راجع جدول Real-Talk Tip وسياق حوار منى ونجلاء ثم أعد المطابقة.',
            },
          },
        },
        {
          id: 'en-t-u2-l5-s3-order',
          type: 'orderFlowBuilder',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            prompt: 'Arrange these four lines to form a logical Role-Play repair exchange:',
            items: [
              { id: 'rp-1', label: 'Honestly, if we had communicated better, the fight would not have happened.' },
              { id: 'rp-2', label: 'I totally get that. Sometimes things just get mixed up.' },
              { id: 'rp-3', label: 'For sure! I really want to resolve this and keep our bond strong.' },
              { id: 'rp-4', label: "That's cool! Let's work on it together." },
            ],
            correctOrder: ['rp-1', 'rp-2', 'rp-3', 'rp-4'],
            feedback: {
              correct: 'أحسنت يا متعلم! تدرّجت المحادثة من الاعتراف الصادق إلى التفهّم ثم الاتفاق على الحل.',
              incorrect: 'تذكّر ترتيب الدور: يبدأ الاعتراف بالخطأ بـ Honestly، ثم التفهم بـ I totally get that، ثم الحل.',
            },
          },
        },
        {
          id: 'en-t-u2-l5-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 2 · L5 · Ex 2 (2) · ص ٣٦',
            question: 'According to Naglaa, what would have happened if she and her cousin Noha had communicated better?',
            options: [
              { id: 'a', text: 'They would have texted more often', isCorrect: false, feedback: 'غير صحيح؛ زيادة الرسائل ليست ما ذكرته نجلاء كحل للمشكلة.' },
              { id: 'b', text: 'They would not have argued at all', isCorrect: true, feedback: 'ممتاز! قالت نجلاء نصًا: "if we had communicated better, we wouldn\'t have argued at all".' },
              { id: 'c', text: 'They would have stayed angry longer', isCorrect: false, feedback: 'غير صحيح؛ التواصل الأفضل يمنع الجدال ولا يطيل الغضب.' },
              { id: 'd', text: 'They would have stopped talking', isCorrect: false, feedback: 'غير صحيح؛ بل ساعدهما الحديث الحقيقي على إعادة التواصل.' },
            ],
            explanation: 'استخدمت نجلاء الشرطية الثالثة للتعبير عن أنهما لم تكونا لتتجادلا لو تواصلتا بشكل أفضل.',
          },
        },
        {
          id: 'en-t-u2-l5-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 2 · L5 · Conversation Tip · ص ٣٦',
            question: 'What does the Conversation Tip advise you to do first when you have a problem?',
            options: [
              { id: 'a', text: 'Interrupt right away', isCorrect: false, feedback: 'غير صحيح؛ المقاطعة تزيد المشكلة ولا تُشعر الآخر بالاهتمام.' },
              { id: 'b', text: 'Walk away in silence', isCorrect: false, feedback: 'غير صحيح؛ الصمت الطويل يفاقم سوء الفهم كما رأينا في درس عمر.' },
              { id: 'c', text: 'Listen carefully first', isCorrect: true, feedback: 'صحيح تمامًا! عنوان النصيحة الرسمي هو "Listen first, then talk".' },
              { id: 'd', text: 'Send a short message', isCorrect: false, feedback: 'غير صحيح؛ النصيحة تركز على الإنصات قبل الرد أثناء الحوار.' },
            ],
            explanation: 'توصي نصيحة المحادثة بالإنصات الجيد قبل الرد لأنه يمنع تفاقم المشكلة ويشجّع الطرف الآخر على الصراحة.',
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 6: Staying Close — Opinion Paragraph & Assessment Corner (pp. 38–40)
// ---------------------------------------------------------------------------

export const ENGLISH_U2_LESSON_6: LessonPack = {
  id: 'en-p3t1-u2-l6',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u2',
  order: 12,
  title: 'Lesson 6: Staying Close & Assessment Corner',
  subtitle: 'فقرة الرأي / التعلم من تجربة (Opinion Paragraph — 110 words) · ركن التقييم · التأمل الذاتي (ص ٣٨–٤٠)',
  durationMin: 40,
  contentVersion: 1,
  coverImage: 'english/u2/cover-u2.jpg',
  summary:
    'يتعلّم المتعلم بنية فقرة الرأي والتعلم من تجربة عبر نموذج "Staying Close" الموظّف للشرطية الثالثة، ويجيب عن ركن التقييم الرسمي (A. Vocabulary + B. Language + C. Writing)، ويختم باستدعاء تأمله الافتتاحي.',
  objectives: [
    'يميّز الأجزاء الخمسة لنموذج Opinion / Learning-from-Experience Paragraph.',
    'يحل تمارين ركن التقييم (٥ مفردات + ٤ جمل شرطية ثالثة + فقرة كتابية).',
    'يكتب فقرة رأي من نحو ١١٠ كلمات حول أهمية التواصل موظفًا الشرطية الثالثة ومفردات الوحدة.',
  ],
  prevLessonId: 'en-p3t1-u2-l5',
  nextLessonId: undefined,
  mediaAssets: [
    'english/u2/cover-u2.jpg',
    'english/u2/infographic-u2.png',
    'english/u2/video-u2.mp4',
    'english/u2/video-u2.vtt',
  ],
  flashcards: EN_U2_L6_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u2-l6-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u2-l6-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 6: Staying Close',
            subtitle: 'Opinion Paragraph (110 words) & Unit 2 Assessment Corner — ص ٣٨–٤٠',
            badge: 'الدرس ٦ من ٦',
            durationMin: 40,
            body: 'نجمع في ختام الوحدة الثانية كل مهارات التواصل والشرطية الثالثة لنكتب فقرة رأي متماسكة حول أهمية التواصل، ونختبر فهمنا في ركن التقييم الرسمي.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u2-l6-s2',
      title: 'Writing Guide: Opinion Paragraph — "Staying Close" (ص ٣٨)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u2-l6-s2-tip',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Before You Write — Target Language & Vocabulary',
            body: '**Target Language (Third Conditional):**\n- *If she **had eaten** her breakfast, she **wouldn’t have been** hungry.*\n- *If we **had talked** face to face, we **could have avoided** any misunderstanding.*\n\n**Target Vocabulary (try to include at least 6 words):**\n*communication · connection · face-to-face · calm · misunderstand · honest · distant · supportive · resolve · courage · meaningful · determination*',
          },
        },
        {
          id: 'en-t-u2-l6-s2-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'Model Opinion / Learning-from-Experience Paragraph — "Staying Close" (p. 38)',
            problem: 'Analyze how the textbook model paragraph applies the 5 Helpful Hints to write about communication.',
            steps: [
              {
                id: 'u2l6-w1',
                label: '1. Introduction (opening sentence)',
                formula: 'Staying close to others needs good communication and a strong connection.',
                justification: 'جملة افتتاحية تقدّم موضوع الرأي (أهمية التواصل والبقاء قريبين).',
              },
              {
                id: 'u2l6-w2',
                label: '2. Briefly explain what happened / the issue',
                formula: 'If we had talked face to face, we could have avoided any misunderstanding because we would have been honest about our feelings.',
                justification: 'توظّف الشرطية الثالثة لتوضيح كيف يؤدي غياب الحديث المباشر إلى سوء الفهم.',
              },
              {
                id: 'u2l6-w3',
                label: '3. Personal feelings and thoughts',
                formula: 'Sometimes people become distant, but if we had been more supportive, we could have resolved problems.',
                justification: 'تعرض الرأي والموقف الإنساني تجاه التباعد وأهمية الدعم المتبادل.',
              },
              {
                id: 'u2l6-w4',
                label: '4. Lesson learned',
                formula: 'It also takes courage to say sorry or to share true feelings.',
                justification: 'تستخلص الدرس العملي: الشجاعة في الاعتذار ومشاركة المشاعر الحقيقية.',
              },
              {
                id: 'u2l6-w5',
                label: '5. Closing sentence',
                formula: 'If we had stayed close to family and friends, life would have been more meaningful and happier.',
                justification: 'خاتمة قوية تعيد الربط بأهمية التواصل وأثره في سعادة الحياة.',
              },
            ],
            finalAnswer: 'Use all 5 parts: Introduction + Brief explanation + Feelings/thoughts + Lesson learned + Closing sentence (~110 words).',
          },
        },
        {
          id: 'en-t-u2-l6-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Lesson 6 Target Vocabulary Flashcard',
            cards: EN_U2_L6_FLASHCARDS.map((fc) => ({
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
      id: 'en-p3t1-u2-l6-s3',
      title: 'Assessment Corner (ص ٣٩)',
      kind: 'assessment',
      tiles: [
        {
          id: 'en-t-u2-l6-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'A. Vocabulary: Match the words in Column A with the suitable meanings in Column B.',
            pairs: [
              { id: 'u2l6-m1', left: 'awkward', right: 'feeling uncomfortable or strange' },
              { id: 'u2l6-m2', left: 'gesture', right: 'a sign or action that shows feeling or intent' },
              { id: 'u2l6-m3', left: 'reconnect', right: 'to build a relationship again' },
              { id: 'u2l6-m4', left: 'frustrated', right: 'feeling upset due to difficulty' },
              { id: 'u2l6-m5', left: 'meaningful', right: 'full of importance or feeling' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ جميع مفردات ركن التقييم الخمس بدقة وفق ص ٣٩.',
              incorrect: 'راجع معاني مفردات الدرس الثالث في بطاقات الفلاش كارد ثم أعد المحاولة.',
            },
          },
        },
        {
          id: 'en-t-u2-l6-s3-b1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l6-lang-1',
            localExactMode: 'english',
            prompt: 'B. Language (1): If I ..... (do) my homework, the teacher ..... (not be) angry.',
            placeholder: 'Write both verb phrases (or the full sentence)...',
            hint: 'First blank: Past Perfect of "do". Second blank: negative modal + have + past participle of "be" (contractions accepted).',
            modelAnswer: 'If I had done my homework, the teacher would not have been angry.',
            localRequiredKeywords: ['had done', 'would not have been'],
          },
        },
        {
          id: 'en-t-u2-l6-s3-b2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l6-lang-2',
            localExactMode: 'english',
            prompt: 'B. Language (2): If she ..... (know) about the test, she ..... (study) harder.',
            placeholder: 'Write both verb phrases (or the full sentence)...',
            hint: 'First blank: Past Perfect with irregular participle of "know". Second blank: modal + have + past participle of "study" (y -> ied).',
            modelAnswer: 'If she had known about the test, she would have studied harder.',
            localRequiredKeywords: ['had known', 'would have studied'],
          },
        },
        {
          id: 'en-t-u2-l6-s3-b3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l6-lang-3',
            localExactMode: 'english',
            prompt: 'B. Language (3): They ..... (win) the game if they ..... (practice) more.',
            placeholder: 'Write both verb phrases (or the full sentence)...',
            hint: 'Notice the reversed order: main clause FIRST (modal + have + p.p. of "win"), then "if"-clause (Past Perfect of "practice").',
            modelAnswer: 'They would have won the game if they had practiced more.',
            localRequiredKeywords: ['would have won', 'had practiced|had practised'],
          },
        },
        {
          id: 'en-t-u2-l6-s3-b4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l6-lang-4',
            localExactMode: 'english',
            prompt: 'B. Language (4): If we ..... (bring) a map, we ..... (not get) lost.',
            placeholder: 'Write both verb phrases (or the full sentence)...',
            hint: 'First blank: Past Perfect with irregular participle of "bring". Second blank: negative modal + have + participle of "get".',
            modelAnswer: 'If we had brought a map, we would not have gotten lost.',
            localRequiredKeywords: ['had brought', 'would not have gotten|would not have got'],
          },
        },
        {
          id: 'en-t-u2-l6-s3-b3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner B3 (1) · ص ٣٩',
            question: 'Choose the best Third Conditional completion: "If you had missed the school bus last week, you ..... ."',
            options: [
              { id: 'a', text: 'will arrive late to class', isCorrect: false, feedback: 'غير صحيح؛ will تناسب المستقبل لا حدثًا فائتًا في الأسبوع الماضي.' },
              { id: 'b', text: 'would have arrived late', isCorrect: true, feedback: 'صحيح تمامًا! would have + التصريف الثالث تطابق الشرطية الثالثة.' },
              { id: 'c', text: 'had arrived late already', isCorrect: false, feedback: 'غير صحيح؛ الماضي التام لا يصح أن يقع في جملة النتيجة بعد الفاصلة.' },
              { id: 'd', text: 'arrived late every day', isCorrect: false, feedback: 'غير صحيح؛ الماضي البسيط لا يعبر عن النتيجة المتخيّلة في الحالة الثالثة.' },
            ],
            explanation: 'جملة الشرط "If you had missed" تتطلب جواب شرط بصيغة would have + p.p.',
          },
        },
        {
          id: 'en-t-u2-l6-s3-b3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Assessment Corner B3 (5) · ص ٣٩',
            question: 'Choose the best Third Conditional completion: "If it had rained during our school trip, ..... ."',
            options: [
              { id: 'a', text: 'we stay inside the hall', isCorrect: false, feedback: 'غير صحيح؛ المضارع البسيط لا ينسجم مع الماضي التام في جملة الشرط.' },
              { id: 'b', text: 'we will cancel the trip', isCorrect: false, feedback: 'غير صحيح؛ صيغة will تخص الشرطية الأولى في المستقبل القريب فقط.' },
              { id: 'c', text: 'we would have stayed inside', isCorrect: true, feedback: 'ممتاز! would have stayed هي الصيغة الصحيحة لجواب الشرط في الحالة الثالثة.' },
              { id: 'd', text: 'we had stayed at home', isCorrect: false, feedback: 'غير صحيح؛ لا يتكرر الماضي التام had + p.p. في شطري الشرطية الثالثة.' },
            ],
            explanation: 'الصيغة الصحيحة للنتيجة المتخيّلة في الماضي هي "subject + would have + past participle".',
          },
        },
        {
          id: 'en-t-u2-l6-s3-essay',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u2-l6-essay-comm',
            reflectionKey: 'en-ref-u2-l6-essay-comm',
            localExactMode: 'essayStructure',
            minWordCount: 85,
            prompt:
              'C. Writing: Write an opinion paragraph of about (110) words about the importance of communication with family and friends.',
            placeholder: 'Introduction -> What happened -> Feelings/thoughts -> Lesson learned -> Closing...',
            hint: 'Use at least 6 target words, include one Third Conditional sentence (If + had + p.p., would/could have + p.p.), and aim for 100–110 words.',
            quickChips: ['If we had', 'would have', 'could have', 'face-to-face', 'honest', 'calm', 'supportive', 'meaningful'],
            modelAnswer: EN_U2_L6_RUBRIC_ESSAY.modelAnswer,
            localRequiredKeywords: EN_U2_L6_RUBRIC_ESSAY.requiredConcepts,
            localKeywords: [
              'if',
              'had',
              'would|could',
              'face-to-face|listen|listening|talk',
            ],
          },
        },
        {
          id: 'en-t-u2-l6-s3-checklist',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'Self-Check Checklist — Opinion Paragraph (110 words)',
            items: [
              { id: 'u2l6-ec1', text: 'I included all 5 parts: Introduction, brief explanation, feelings/thoughts, lesson learned, and closing sentence.' },
              { id: 'u2l6-ec2', text: 'I used at least one accurate Third Conditional sentence (If + had + p.p., would/could have + p.p.).' },
              { id: 'u2l6-ec3', text: 'I used at least 6 target vocabulary words from Unit 2.' },
              { id: 'u2l6-ec4', text: 'My paragraph is around 110 words (minimum accepted: 85 words).' },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u2-l6-s4',
      title: 'Self-Reflection & Closing Recall (ص ٤٠)',
      kind: 'closing',
      tiles: [
        {
          id: 'en-t-u2-l6-s4-info',
          type: 'imageTile',
          data: {
            src: 'english/u2/infographic-u2.png',
            alt: 'Mastering Unit 2 Infographic: Third Conditional affirmative, negative, and reversed-order rules plus the 5-part Opinion Paragraph guide and writing checklist',
            caption: 'Unit 2 Visual Guide: Third Conditional Grammar Formulas (had + p.p. / would have + p.p.) and the 5-Part Opinion Paragraph Storyboard.',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'en-t-u2-l6-s4-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'Whiteboard Explainer (100% English): Unit 2 — Communication with Family and Friends (7:20)',
            src: 'english/u2/video-u2.mp4',
            vttSrc: 'english/u2/video-u2.vtt',
            poster: 'english/u2/cover-u2.jpg',
            durationSec: 440,
            aspect: 'landscape',
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              "Welcome to today's explainer on building stronger bonds with family and friends through effective communication.\n\n" +
              "Texting vs. Face-to-Face: Mariam explains that texts lack tone and facial expressions, so small misunderstandings easily grow into bigger conflicts, whereas calm face-to-face discussions rebuild respect.\n\n" +
              "Breaking the Dinner Silence: In 'The Silent Dinner,' Omar took the initiative with one honest line — 'I miss how we used to talk' — and laughter returned to the table.\n\n" +
              "Grammar Focus: The Third Conditional expresses unreal past situations: If + subject + had + past participle, subject + would have + past participle (omit the comma when 'if' moves to the middle).\n\n" +
              "Story Chapter 2: Zeina researched school gardens, wrote a proposal, and worked with Ms. Hoda to build a shared team with Nancy, Noha, Amal, and Sarah.\n\n" +
              "Writing: Craft a 110-word opinion paragraph in 5 steps — intro, brief issue, personal feelings, lesson learned, and closing sentence.",
          },
        },
        {
          id: 'en-t-u2-l6-s4-self',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'My Self-Reflection — Unit 2 (p. 40)',
            items: [
              { id: 'u2sr-1', text: 'Reading: I can find the main idea and details and infer new words in communication texts.' },
              { id: 'u2sr-2', text: 'Listening: I can identify key ideas and respectful communication examples in conversations.' },
              { id: 'u2sr-3', text: 'Speaking: I can express my opinions and discuss ways to solve problems through communication.' },
              { id: 'u2sr-4', text: 'Writing: I can write an opinion paragraph about a communication experience using the Third Conditional.' },
              { id: 'u2sr-5', text: 'Life Skills & Values: I can take initiative, work respectfully, and value everyone’s ideas in a team.' },
            ],
          },
        },
        {
          id: 'en-t-u2-l6-s4-recall',
          type: 'reflectionRecall',
          data: {
            heading: 'العودة إلى إجابتك الافتتاحية في بداية الوحدة الثانية',
            prompt: 'انظر إلى ما كتبته في الدرس الأول (Stay Connected) حول اختيارك بين الرسائل النصية والحديث وجهًا لوجه:',
            reflectionKey: 'en-ref-u2-comm-opener',
            emptyFallbackText:
              'لم تحفظ إجابة افتتاحية في الدرس الأول؛ ويمكنك الآن كتابة جملة إنجليزية واحدة تلخّص كيف تحلّ سوء الفهم بهدوء واحترام.',
            closingPrompt: 'هل غيّرت مقابلة مريم وقصة عمر وحوار منى ونجلاء شيئًا في رأيك حول التواصل؟',
          },
        },
      ],
    },
  ],
};
