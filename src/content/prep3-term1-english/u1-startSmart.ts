import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { EN_START_FLASHCARDS } from './u1-flashcards';

export const EN_START_RUBRIC_DIALOG_3: QuestionRubric = {
  questionId: 'en-q-start-dlg-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-start-l1',
  sectionId: 'en-p3t1-start-l1-s2',
  prompt: 'Complete Laila’s question (3) to match Hany’s answer: "I played football with my friends in the park."',
  modelAnswer: 'What did you do on Sunday?',
  requiredConcepts: ['what did you|where did you|how did you|who did you|what else did you'],
  acceptedFormulas: [
    'What did you do on Sunday?',
    'Where did you play football?',
    'What did you play in the park?',
  ],
  commonMisconceptions: [
    'Using "do" instead of "did" when asking about a past weekend activity.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_START_RUBRIC_DIALOG_5: QuestionRubric = {
  questionId: 'en-q-start-dlg-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-start-l1',
  sectionId: 'en-p3t1-start-l1-s2',
  prompt: 'Complete Laila’s Yes/No question (5) to match Hany’s answer: "Yes, we had pizza and cola after the game."',
  modelAnswer: 'Did you have anything after the game?',
  requiredConcepts: ['^did you have|^did you eat|^did you drink|^did you get|^did you buy|^did you order'],
  acceptedFormulas: [
    'Did you have pizza and cola after the game?',
    'Did you eat anything after the game?',
    'Did you have anything to eat after the game?',
  ],
  commonMisconceptions: [
    'Using "Do you" or "Have you" instead of "Did you" for a finished past event.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_START_RUBRIC_SAHARA_4: QuestionRubric = {
  questionId: 'en-q-start-sahara-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-start-l1',
  sectionId: 'en-p3t1-start-l1-s3',
  prompt: '4. What is the main idea of the passage?',
  modelAnswer: 'The passage is about the Sahara Desert, its climate, the Bedouins, camels, and tourists.',
  requiredConcepts: ['sahara desert|sahara|desert'],
  commonMisconceptions: [
    'Mentioning only one small detail (such as pizza or tourists) instead of the desert as a whole.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_START_RUBRIC_SAHARA_5: QuestionRubric = {
  questionId: 'en-q-start-sahara-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-start-l1',
  sectionId: 'en-p3t1-start-l1-s3',
  prompt: '5. Why do tourists visit the Sahara Desert?',
  modelAnswer: 'To see the beautiful sand dunes and experience desert life.',
  requiredConcepts: ['sand dunes|dunes', 'desert life|life in the desert'],
  commonMisconceptions: [
    'Confusing why tourists visit with why camels survive.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_START_RUBRIC_SAHARA_6: QuestionRubric = {
  questionId: 'en-q-start-sahara-6',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-start-l1',
  sectionId: 'en-p3t1-start-l1-s3',
  prompt: '6. Who does the underlined word "They" refer to?',
  modelAnswer: 'Some people who live in the desert (Bedouins).',
  requiredConcepts: ['people who live in the desert|people living in the desert|bedouins|bedouin|desert people'],
  commonMisconceptions: [
    'Thinking "They" refers to plants or camels instead of the people living in the desert.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_START_RUBRIC_VERB_1: QuestionRubric = {
  questionId: 'en-q-start-verb-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-start-l1',
  sectionId: 'en-p3t1-start-l1-s4',
  prompt: '1. She ..... (not/visit) her grandparents last weekend.',
  modelAnswer: 'did not visit',
  requiredConcepts: ['did not visit'],
  acceptedFormulas: ['She did not visit her grandparents last weekend.'],
  commonMisconceptions: [
    'Adding "-ed" after "did not" (e.g., "did not visited") or using "do not" with "last weekend".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_START_RUBRIC_VERB_2: QuestionRubric = {
  questionId: 'en-q-start-verb-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-start-l1',
  sectionId: 'en-p3t1-start-l1-s4',
  prompt: '2. If it ..... (be) sunny tomorrow, we will go to the beach.',
  modelAnswer: 'is',
  requiredConcepts: ['is'],
  acceptedFormulas: ['If it is sunny tomorrow, we will go to the beach.'],
  commonMisconceptions: [
    'Using "will be" inside the "if" clause of the First Conditional.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_START_RUBRIC_VERB_3: QuestionRubric = {
  questionId: 'en-q-start-verb-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-start-l1',
  sectionId: 'en-p3t1-start-l1-s4',
  prompt: '3. He ..... (study) for his exam every evening.',
  modelAnswer: 'studies',
  requiredConcepts: ['studies'],
  acceptedFormulas: ['He studies for his exam every evening.'],
  commonMisconceptions: [
    'Keeping "studys" instead of changing consonant + y to "-ies" for he/she/it.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_START_RUBRIC_VERB_4: QuestionRubric = {
  questionId: 'en-q-start-verb-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-start-l1',
  sectionId: 'en-p3t1-start-l1-s4',
  prompt: '4. I have ..... (just finish) my homework.',
  modelAnswer: 'just finished',
  requiredConcepts: ['just finished'],
  acceptedFormulas: ['I have just finished my homework.'],
  commonMisconceptions: [
    'Forgetting the past participle "-ed" after "have just".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_START_RUBRIC_ESSAY: QuestionRubric = {
  questionId: 'en-q-start-essay-school',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-start-l1',
  sectionId: 'en-p3t1-start-l1-s5',
  prompt: 'Write a paragraph of NINETY (90) words on: "Your school".',
  modelAnswer:
    'My school is a bright and welcoming place where I learn something new every day. It has clean classrooms, a modern science lab, a quiet library, and a spacious playground. Also, our teachers are kind and supportive; they explain every lesson clearly and encourage us to ask questions. For example, last month we finished a science project together and learned how to work as a team. In addition, I enjoy playing football with my friends during break time. Finally, I am proud of my school because it helps me grow more confident and ready for my future.',
  requiredConcepts: [
    'school|classrooms|classroom',
    'teachers|teacher|friends|library|playground|lab',
  ],
  commonMisconceptions: [
    'Writing fewer than 85 words or listing disconnected sentences without linking words.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'essay',
};

export const EN_START_RUBRICS: Record<string, QuestionRubric> = {
  [EN_START_RUBRIC_DIALOG_3.questionId]: EN_START_RUBRIC_DIALOG_3,
  [EN_START_RUBRIC_DIALOG_5.questionId]: EN_START_RUBRIC_DIALOG_5,
  [EN_START_RUBRIC_SAHARA_4.questionId]: EN_START_RUBRIC_SAHARA_4,
  [EN_START_RUBRIC_SAHARA_5.questionId]: EN_START_RUBRIC_SAHARA_5,
  [EN_START_RUBRIC_SAHARA_6.questionId]: EN_START_RUBRIC_SAHARA_6,
  [EN_START_RUBRIC_VERB_1.questionId]: EN_START_RUBRIC_VERB_1,
  [EN_START_RUBRIC_VERB_2.questionId]: EN_START_RUBRIC_VERB_2,
  [EN_START_RUBRIC_VERB_3.questionId]: EN_START_RUBRIC_VERB_3,
  [EN_START_RUBRIC_VERB_4.questionId]: EN_START_RUBRIC_VERB_4,
  [EN_START_RUBRIC_ESSAY.questionId]: EN_START_RUBRIC_ESSAY,
};

export const ENGLISH_START_SMART_LESSON: LessonPack = {
  id: 'en-p3t1-start-l1',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u1',
  order: 0,
  title: 'Start Smart — Review and Rise',
  subtitle: 'مراجعة تشخيصية تمهيدية: الحوار · نص الصحراء الكبرى · ١٤ سؤالًا · فقرة Your school (ص ١١–١٢)',
  durationMin: 35,
  contentVersion: 1,
  coverImage: 'english/u1/cover-u1.jpg',
  summary:
    'ينطلق المتعلم بمراجعة تشخيصية شاملة لقواعد الصف الثاني الإعدادي ومهارات القراءة والحوار والكتابة قبل بدء الوحدة الأولى (Personal Identity).',
  objectives: [
    'يكمل حوارًا قصيرًا عن أنشطة عطلة نهاية الأسبوع باستخدام الماضي البسيط (Laila & Hany).',
    'يستخرج الأفكار الرئيسة والتفاصيل ومعاني المفردات والضمائر من نص The Sahara Desert.',
    'يراجع ١٤ سؤالًا تشخيصيًا في المفردات والأزمنة والشرطية الأولى وحروف الجر.',
    'يكتب فقرة متماسكة من نحو ٩٠ كلمة حول موضوع "Your school".',
  ],
  prevLessonId: undefined,
  nextLessonId: 'en-p3t1-u1-l1',
  mediaAssets: ['english/u1/cover-u1.jpg'],
  flashcards: EN_START_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-start-l1-s1',
      title: 'مدخل المراجعة التشخيصية وأهدافها',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-start-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Start Smart — Review and Rise',
            subtitle: 'محطة الانطلاق قبل الوحدة الأولى · كتاب الوزارة ص ١١–١٢',
            badge: 'تمهيد تشخيصي',
            durationMin: 35,
            body: 'في هذه المحطة ننشّط حصيلتك السابقة في الحوار والقراءة والقواعد الأساسية والكتابة القصيرة، لنبني الوحدة الأولى (Personal Identity) على أساس متين.',
          },
        },
        {
          id: 'en-t-start-s1-obj',
          type: 'checklist',
          data: {
            heading: 'أهداف محطة Start Smart',
            items: [
              { id: 'en-ss-obj-1', text: 'إكمال حوار Laila وHany بالماضي البسيط.' },
              { id: 'en-ss-obj-2', text: 'فهم نص The Sahara Desert والإجابة عن أسئلته الستة.' },
              { id: 'en-ss-obj-3', text: 'إتقان ١٤ سؤالًا تشخيصيًا في القواعد والمفردات.' },
              { id: 'en-ss-obj-4', text: 'كتابة فقرة من نحو ٩٠ كلمة بعنوان "Your school".' },
            ],
          },
        },
        {
          id: 'en-t-start-s1-reflect',
          type: 'shortAnswer',
          trackProgress: false,
          data: {
            dir: 'auto',
            ungraded: true,
            reflectionKey: 'en-ref-start-goals',
            prompt:
              'سؤال افتتاحي غير مُقيَّم: ما المهارة الإنجليزية التي تشعر أنك أقوى فيها، وما المهارة التي تريد تحسينها هذا الترم؟ اكتب جملة أو جملتين بالإنجليزية.',
            placeholder: 'e.g., I am good at reading, and I want to improve my writing.',
            hint: 'لا توجد إجابة خاطئة هنا؛ اكتب هدفك الشخصي للعام الدراسي.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-start-l1-s2',
      title: '1. Complete the Dialog: Laila & Hany (ص ١١)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-start-s2-intro',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'quote',
            heading: 'Exercise 1 — Laila asks Hany about his weekend activities',
            body: '**Laila:** Hi Hany, how was your weekend?\n**Hany:** (1) ............... .\n**Laila:** What did you do on Saturday?\n**Hany:** (2) ............... .\n**Laila:** (3) ............... ?\n**Hany:** I played football with my friends in the park.\n**Laila:** Did you win the match?\n**Hany:** (4) ............... .\n**Laila:** (5) ............... ?\n**Hany:** Yes, we had pizza and cola after the game.',
          },
        },
        {
          id: 'en-t-start-s2-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مثال محلول: كيف نختار صيغة السؤال والإجابة في الماضي البسيط؟',
            problem: 'Laila asks: "What did you do on Saturday?" -> How should Hany answer, and how do we form a question from "Yes, we had pizza"?',
            steps: [
              {
                id: 'ss-w1',
                label: 'الخطوة ١: حدّد زمن الحوار',
                formula: 'how was ... / did you ... / I played ... / we had ...',
                justification: 'جميع الأفعال في الماضي البسيط، لذا نلتزم بالماضي البسيط في كل الفراغات.',
              },
              {
                id: 'ss-w2',
                label: 'الخطوة ٢: صياغة سؤال المعلومة (Wh- question)',
                formula: 'Wh-word + did + subject + base verb?',
                justification: 'مع الإجابة "I played football..." نستخدم الفعل المساعد did والمصدر بدون -ed.',
              },
              {
                id: 'ss-w3',
                label: 'الخطوة ٣: صياغة سؤال (Yes / No)',
                formula: 'Did + subject + base verb ...?',
                justification: 'لأن الإجابة تبدأ بـ Yes، نبدأ السؤال بـ Did + you + المصدر.',
              },
            ],
            finalAnswer: 'Wh-Q: Where did you play / What did you do?  |  Yes/No-Q: Did you have ...?',
          },
        },
        {
          id: 'en-t-start-s2-q1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 1 (1) · ص ١١',
            question: 'Choose the best reply for gap (1): Laila: "Hi Hany, how was your weekend?" — Hany: "....."',
            options: [
              { id: 'a', text: 'It was great, thank you!', isCorrect: true, feedback: 'إجابة مناسبة تمامًا! تطابق الزمن الماضي (was) وتجيب بلطف عن سؤال التحية.' },
              { id: 'b', text: 'It is sunny tomorrow.', isCorrect: false, feedback: 'غير صحيح؛ الإجابة في زمن المضارع وتشير إلى الغد، بينما السؤال عن عطلة ماضية.' },
              { id: 'c', text: 'Yes, I played football.', isCorrect: false, feedback: 'غير صحيح؛ السؤال بدأ بأداة الاستفهام how وليس بفعل مساعد، فلا يُجاب بـ Yes.' },
              { id: 'd', text: 'I am going to school now.', isCorrect: false, feedback: 'غير صحيح؛ هذا رد عن نشاط حالي ولا يجيب عن كيف كانت العطلة الماضية.' },
            ],
            explanation: 'السؤال بـ "How was your weekend?" يطلب وصفًا مختصرًا للعطلة الماضية باستخدام صفة في الماضي البسيط مثل It was great.',
          },
        },
        {
          id: 'en-t-start-s2-q2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 1 (2) · ص ١١',
            question: 'Choose the best reply for gap (2): Laila: "What did you do on Saturday?" — Hany: "....."',
            options: [
              { id: 'a', text: 'I visit my grandparents every week.', isCorrect: false, feedback: 'غير صحيح؛ الفعل في المضارع البسيط للعادة الأسبوعية، بينما السؤال يسأل عن يوم السبت الماضي.' },
              { id: 'b', text: 'I visited my grandparents.', isCorrect: true, feedback: 'أحسنت! استخدمت الفعل الماضي البسيط (visited) للرد على السؤال بـ did.' },
              { id: 'c', text: 'I will visit my grandparents.', isCorrect: false, feedback: 'غير صحيح؛ صيغة will تشير إلى المستقبل، والسؤال يدور حول ما حدث بالفعل.' },
              { id: 'd', text: 'I am visiting my grandparents now.', isCorrect: false, feedback: 'غير صحيح؛ المضارع المستمر يعبّر عن الآن وليس عن نشاط منتهٍ في الماضي.' },
            ],
            explanation: 'الرد على "What did you do...?" يكون بفاعل + فعل في التصريف الثاني (الماضي البسيط) مثل I visited.',
          },
        },
        {
          id: 'en-t-start-s2-q3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-start-dlg-3',
            localExactMode: 'english',
            prompt: 'Gap (3): Write Laila’s question in the past simple to match Hany’s answer: "I played football with my friends in the park."',
            placeholder: 'Write the question here...',
            hint: 'Start with a Wh-word (What or Where) + the past auxiliary verb + subject + base verb.',
            modelAnswer: 'What did you do on Sunday?',
            localRequiredKeywords: ['what did you|where did you|how did you|who did you|what else did you'],
          },
        },
        {
          id: 'en-t-start-s2-q4',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 1 (4) · ص ١١',
            question: 'Choose the best reply for gap (4): Laila: "Did you win the match?" — Hany: "....."',
            options: [
              { id: 'a', text: 'Yes, we do.', isCorrect: false, feedback: 'غير صحيح؛ السؤال بدأ بالفعل المساعد did في الماضي فلا نرد بـ do في المضارع.' },
              { id: 'b', text: 'Yes, we are.', isCorrect: false, feedback: 'غير صحيح؛ لا يوجد verb to be في السؤال ليستخدم في الإجابة المختصرة.' },
              { id: 'c', text: 'Yes, we did.', isCorrect: true, feedback: 'ممتاز! في الإجابة المختصرة نطابق الفعل المساعد في بداية السؤال (Did -> did).' },
              { id: 'd', text: 'Yes, we have.', isCorrect: false, feedback: 'غير صحيح؛ الفعل المساعد have خاص بالمضارع التام وليس الماضي البسيط.' },
            ],
            explanation: 'السؤال الذي يبدأ بـ "Did you...?" يُجاب عنه بـ "Yes, I/we did." أو "No, I/we didn’t.".',
          },
        },
        {
          id: 'en-t-start-s2-q5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-start-dlg-5',
            localExactMode: 'english',
            prompt: 'Gap (5): Write Laila’s Yes/No question to match Hany’s answer: "Yes, we had pizza and cola after the game."',
            placeholder: 'Write the Yes/No question here...',
            hint: 'Use the past simple Yes/No question pattern starting with an auxiliary verb for a finished action.',
            modelAnswer: 'Did you have anything after the game?',
            localRequiredKeywords: ['^did you have|^did you eat|^did you drink|^did you get|^did you buy|^did you order'],
          },
        },
        {
          id: 'en-t-start-s2-model',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'عرض الحوار النموذجي كاملًا للمقارنة',
            openMode: 'single',
            items: [
              {
                id: 'ss-dlg-full',
                title: 'Model Completed Dialog (Laila & Hany)',
                body: '**Laila:** Hi Hany, how was your weekend?\n**Hany:** It was great, thank you!\n**Laila:** What did you do on Saturday?\n**Hany:** I visited my grandparents.\n**Laila:** What did you do on Sunday?\n**Hany:** I played football with my friends in the park.\n**Laila:** Did you win the match?\n**Hany:** Yes, we did.\n**Laila:** Did you have anything after the game?\n**Hany:** Yes, we had pizza and cola after the game.',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-start-l1-s3',
      title: '2. Reading: The Sahara Desert (ص ١١–١٢)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-start-s3-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'The Sahara Desert',
            body: 'The Sahara Desert is the largest hot desert in the world. It covers most of North Africa and is about 9 million square kilometers. The weather there is very hot during the day and cold at night. There is little rain, so not many plants can grow. However, some people live in the desert. **They** are called Bedouins. They move from place to place with their animals, especially camels. Camels can **survive** in the desert because they can go for days without water. Tourists sometimes visit the Sahara to see the beautiful sand dunes and experience desert life.',
          },
        },
        {
          id: 'en-t-start-s3-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'مفردات قراءة Start Smart',
            cards: EN_START_FLASHCARDS.slice(0, 3).map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-start-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 2A (1) · ص ١١',
            question: '1. The Sahara Desert is located in ..... Africa.',
            options: [
              { id: 'a', text: 'South', isCorrect: false, feedback: 'غير صحيح؛ لم ترد South Africa في النص، راجع الجملة الثانية.' },
              { id: 'b', text: 'North', isCorrect: true, feedback: 'صحيح! ينص النص صراحة على: "It covers most of North Africa".' },
              { id: 'c', text: 'East', isCorrect: false, feedback: 'غير صحيح؛ الجملة الثانية تحدد موقعها في الشمال لا الشرق.' },
              { id: 'd', text: 'West', isCorrect: false, feedback: 'غير صحيح؛ الصحراء الكبرى تغطي معظم شمال إفريقيا وليس غربها فقط.' },
            ],
            explanation: 'ورد في السطر الثاني من النص أن الصحراء الكبرى تغطي معظم شمال إفريقيا (North Africa) بمساحة تقارب ٩ ملايين كم².',
          },
        },
        {
          id: 'en-t-start-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 2A (2) · ص ١١',
            question: '2. The underlined word "survive" means ".....".',
            options: [
              { id: 'a', text: 'die', isCorrect: false, feedback: 'غير صحيح؛ كلمة die هي عكس معنى survive وليست مرادفتها.' },
              { id: 'b', text: 'live', isCorrect: true, feedback: 'ممتاز! survive تعني البقاء على قيد الحياة (live) رغم الظروف الصعبة.' },
              { id: 'c', text: 'visit', isCorrect: false, feedback: 'غير صحيح؛ visit تخص السياح وليس قدرة الإبل على تحمل العطش.' },
              { id: 'd', text: 'leave', isCorrect: false, feedback: 'غير صحيح؛ leave تعني المغادرة بينما السياق يتحدث عن الاستمرار في العيش.' },
            ],
            explanation: 'كلمة "survive" في سياق قدرة الجمال على العيش أيامًا بلا ماء معناها "live" (يبقى على قيد الحياة).',
          },
        },
        {
          id: 'en-t-start-s3-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 2A (3) · ص ١١',
            question: '3. What helps camels survive in the desert?',
            options: [
              { id: 'a', text: 'They drink a lot of water', isCorrect: false, feedback: 'غير صحيح؛ النص يوضح ندرة المياه وقدرتها على الصبر دونها.' },
              { id: 'b', text: 'They eat many plants', isCorrect: false, feedback: 'غير صحيح؛ النص يذكر أنه لا تنمو نباتات كثيرة بسبب قلة الأمطار.' },
              { id: 'c', text: 'They can go for days without water', isCorrect: true, feedback: 'دقيق تمامًا! هذه هي الجملة السببية المباشرة بعد كلمة because.' },
              { id: 'd', text: 'They sleep all day', isCorrect: false, feedback: 'غير صحيح؛ لم يرد أي ذكر لنوم الإبل طوال اليوم في الفقرة.' },
            ],
            explanation: 'ذكر النص مباشرة: "Camels can survive in the desert because they can go for days without water".',
          },
        },
        {
          id: 'en-t-start-s3-q4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-start-sahara-4',
            localExactMode: 'english',
            prompt: '4. What is the main idea of the passage?',
            placeholder: 'Write one short sentence...',
            hint: 'Mention the name of the famous place described in the first sentence and what life is like there.',
            modelAnswer: 'The passage is about the Sahara Desert, its climate, the Bedouins, camels, and tourists.',
            localRequiredKeywords: ['sahara desert|sahara|desert'],
          },
        },
        {
          id: 'en-t-start-s3-q5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-start-sahara-5',
            localExactMode: 'english',
            prompt: '5. Why do tourists visit the Sahara Desert?',
            placeholder: 'Write your answer from the last sentence...',
            hint: 'Check the last sentence of the passage for two natural/cultural reasons starting with "to see..." and "experience...".',
            modelAnswer: 'To see the beautiful sand dunes and experience desert life.',
            localRequiredKeywords: ['sand dunes|dunes', 'desert life|life in the desert'],
          },
        },
        {
          id: 'en-t-start-s3-q6',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-start-sahara-6',
            localExactMode: 'english',
            prompt: '6. Who does the underlined word "They" refer to?',
            placeholder: 'Who does "They" refer to?',
            hint: 'Look at the sentence directly before the bold pronoun "They" — which group does it mention?',
            modelAnswer: 'Some people who live in the desert (Bedouins).',
            localRequiredKeywords: ['people who live in the desert|people living in the desert|bedouins|bedouin|desert people'],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-start-l1-s4',
      title: '3. Diagnostic Grammar & Vocabulary Bank (14 items, ص ١٢)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-start-s4-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مراجعة سريعة لقواعد السؤال التشخيصي (قبل التمارين الـ ١٤)',
            problem: 'Review the four key patterns tested in Exercises 3 and 4.',
            steps: [
              {
                id: 'ss-gw1',
                label: 'Gerund (V-ing) after verbs & prepositions',
                formula: 'enjoy + V-ing   |   good at + V-ing',
                justification: 'بعد أفعال مثل enjoy وحروف الجر مثل at نستخدم الفعل مضافًا إليه ing.',
              },
              {
                id: 'ss-gw2',
                label: 'First Conditional (الحالة الشرطية الأولى)',
                formula: 'If + present simple, will + base verb',
                justification: 'لا نضع will بعد if، بل نضع المضارع البسيط (rains / plays / goes).',
              },
              {
                id: 'ss-gw3',
                label: 'Present Perfect time markers',
                formula: 'haven’t / hasn’t + p.p. ... yet   |   have + just + p.p.',
                justification: 'تأتي yet في نهاية الجملة المنفية أو السؤال، وتأتي just بين have/has والتصريف الثالث.',
              },
            ],
            finalAnswer: 'Read the clue words (every evening, last weekend, tomorrow, yet, just) before choosing the verb form.',
          },
        },
        {
          id: 'en-t-start-s4-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 3 (1) · ص ١٢',
            question: '1. My sister wants to be a ..... when she grows up.',
            options: [
              { id: 'a', text: 'doctor', isCorrect: true, feedback: 'صحيح! التركيب "wants to be a ..." يحتاج إلى اسم وظيفة محدد ومفرد مثل doctor.' },
              { id: 'b', text: 'job', isCorrect: false, feedback: 'غير صحيح؛ job تعني وظيفة بصفة عامة ولا تُستخدم هنا لوصف مهنة شخص بعينه.' },
              { id: 'c', text: 'work', isCorrect: false, feedback: 'غير صحيح؛ work اسم لا يُعد فلا يسبقه أداة النكرة a.' },
              { id: 'd', text: 'career', isCorrect: false, feedback: 'غير صحيح؛ career تعني مسارًا مهنيًا وليس لقب الشخص بعد "wants to be a".' },
            ],
            explanation: 'بعد "wants to be a" نختار اسم مهنة مفردًا معدودًا يبدأ بحرف ساكن مثل doctor.',
          },
        },
        {
          id: 'en-t-start-s4-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 3 (2) · ص ١٢',
            question: '2. I always enjoy ..... to music in my free time.',
            options: [
              { id: 'a', text: 'listen', isCorrect: false, feedback: 'غير صحيح؛ الفعل enjoy لا يتبعه المصدر المجرد بل صيغة V-ing.' },
              { id: 'b', text: 'listening', isCorrect: true, feedback: 'ممتاز! يتبع الفعل enjoy دائمًا اسم الفعل (gerund: V-ing).' },
              { id: 'c', text: 'listens', isCorrect: false, feedback: 'غير صحيح؛ لا نضع فعلاً مصرفًا بالمضارع البسيط مباشرة بعد enjoy.' },
              { id: 'd', text: 'listened', isCorrect: false, feedback: 'غير صحيح؛ الماضي البسيط لا يأتي بعد enjoy أبدًا.' },
            ],
            explanation: 'القاعدة: enjoy + V-ing (gerund)، فنقول enjoy listening to music.',
          },
        },
        {
          id: 'en-t-start-s4-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 3 (3) · ص ١٢',
            question: '3. ..... you help me with my homework?',
            options: [
              { id: 'a', text: 'Have', isCorrect: false, feedback: 'غير صحيح؛ الفعل help هنا مصدر وليس تصريفًا ثالثًا (helped).' },
              { id: 'b', text: 'Are', isCorrect: false, feedback: 'غير صحيح؛ Are تتطلب صيغة V-ing أو صفة ولا يأتي بعدها مصدر مجرد.' },
              { id: 'c', text: 'Can', isCorrect: true, feedback: 'أحسنت! نستخدم Can للطلب المهذب مع المصدر المجرد (help).' },
              { id: 'd', text: 'Does', isCorrect: false, feedback: 'غير صحيح؛ Does تُستخدم مع he/she/it وليس مع الضمير you.' },
            ],
            explanation: 'في طلب المساعدة: "Can you + base verb...?" لذلك Can هي الاختيار الصحيح الوحيد.',
          },
        },
        {
          id: 'en-t-start-s4-mcq4',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 3 (4) · ص ١٢',
            question: '4. There are many ..... in the zoo.',
            options: [
              { id: 'a', text: 'animal', isCorrect: false, feedback: 'غير صحيح؛ كلمة many والفعل are يشترطان اسمًا جمعًا لا مفردًا.' },
              { id: 'b', text: 'animals', isCorrect: true, feedback: 'صحيح! تتبع many اسم جمع معدود بدون أداة (animals).' },
              { id: 'c', text: 'an animal', isCorrect: false, feedback: 'غير صحيح؛ an animal مفرد ولا تجتمع مع are many.' },
              { id: 'd', text: 'the animals', isCorrect: false, feedback: 'غير صحيح؛ لا نضع أداة التعريف the مباشرة بعد many في الجمل العامة.' },
            ],
            explanation: 'بعد التعبير "There are many" نستخدم الاسم الجمع المعدود مباشرة: animals.',
          },
        },
        {
          id: 'en-t-start-s4-mcq5',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 3 (5) · ص ١٢',
            question: '5. The book is ..... the table and the chair.',
            options: [
              { id: 'a', text: 'between', isCorrect: true, feedback: 'ممتاز! التركيب "between A and B" يعبّر عن وجود شيء بين شيئين.' },
              { id: 'b', text: 'in', isCorrect: false, feedback: 'غير صحيح؛ in تعني بداخل ولا تقترن بحرف العطف and لشيئين.' },
              { id: 'c', text: 'on', isCorrect: false, feedback: 'غير صحيح؛ on تعني فوق سطح واحد ولا تناسب صيغة "the table and the chair".' },
              { id: 'd', text: 'under', isCorrect: false, feedback: 'غير صحيح؛ الدلالة الأنسب مع وجود and بين اسمَين هي between.' },
            ],
            explanation: 'حرف الجر "between" يُستخدم مع "and" لتحديد موقع بين عنصرين (between the table and the chair).',
          },
        },
        {
          id: 'en-t-start-s4-mcq6',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 3 (6) · ص ١٢',
            question: "6. I haven't finished my project ..... .",
            options: [
              { id: 'a', text: 'already', isCorrect: false, feedback: 'غير صحيح؛ already تُستخدم في الجملة المثبتة وليس المنفية بـ haven’t.' },
              { id: 'b', text: 'yet', isCorrect: true, feedback: 'صحيح! تأتي yet في نهاية الجملة المنفية في زمن المضارع التام.' },
              { id: 'c', text: 'just', isCorrect: false, feedback: 'غير صحيح؛ just تأتي في الجملة المثبتة بين have والتصريف الثالث.' },
              { id: 'd', text: 'since', isCorrect: false, feedback: 'غير صحيح؛ since يتبعها نقطة زمنية (مثل 2020) ولا تقف منفردة في النهاية.' },
            ],
            explanation: 'في النفي مع المضارع التام نضع "yet" في نهاية الجملة: "I haven’t finished ... yet.".',
          },
        },
        {
          id: 'en-t-start-s4-mcq7',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 3 (7) · ص ١٢',
            question: '7. The opposite of "happy" is ".....".',
            options: [
              { id: 'a', text: 'sad', isCorrect: true, feedback: 'ممتاز! عكس كلمة happy (سعيد) هو sad (حزين).' },
              { id: 'b', text: 'funny', isCorrect: false, feedback: 'غير صحيح؛ funny تعني مضحك وهي قريبة من البهجة وليست عكس happy.' },
              { id: 'c', text: 'tired', isCorrect: false, feedback: 'غير صحيح؛ tired تعني متعب وعكسها rested أو energetic.' },
              { id: 'd', text: 'busy', isCorrect: false, feedback: 'غير صحيح؛ busy تعني مشغول وعكسها free.' },
            ],
            explanation: 'المضاد اللغوي المباشر لكلمة "happy" (سعيد) هو "sad" (حزين).',
          },
        },
        {
          id: 'en-t-start-s4-mcq8',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 3 (8) · ص ١٢',
            question: '8. We should ..... our teeth twice a day.',
            options: [
              { id: 'a', text: 'brush', isCorrect: true, feedback: 'أحسنت! الفعل المناسب مع our teeth هو brush (ينظّف بالفرشاة).' },
              { id: 'b', text: 'point', isCorrect: false, feedback: 'غير صحيح؛ point تعني يشير ولا تناسب معنى تنظيف الأسنان.' },
              { id: 'c', text: 'hurt', isCorrect: false, feedback: 'غير صحيح؛ hurt تعني يؤذي وهذا يناقض نصيحة should.' },
              { id: 'd', text: 'ask', isCorrect: false, feedback: 'غير صحيح؛ ask تعني يسأل ولا ترتبط بعبارة our teeth.' },
            ],
            explanation: 'التلازم اللفظي الصحيح (collocation) هو "brush our teeth".',
          },
        },
        {
          id: 'en-t-start-s4-mcq9',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 3 (9) · ص ١٢',
            question: '9. Where ..... you live?',
            options: [
              { id: 'a', text: 'do', isCorrect: true, feedback: 'صحيح! نستخدم الفعل المساعد do مع الضمير you في المضارع البسيط.' },
              { id: 'b', text: 'does', isCorrect: false, feedback: 'غير صحيح؛ does خاصة بضمائر المفرد الغائب he / she / it.' },
              { id: 'c', text: 'are', isCorrect: false, feedback: 'غير صحيح؛ are لا تجتمع مع الفعل المجرد live في سؤال المضارع البسيط.' },
              { id: 'd', text: 'is', isCorrect: false, feedback: 'غير صحيح؛ is للمفرد ولا تجتمع مع الضمير you أو المصدر live.' },
            ],
            explanation: 'صيغة سؤال المضارع البسيط مع you هي: "Where do you + base verb?".',
          },
        },
        {
          id: 'en-t-start-s4-mcq10',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Start Smart · Ex 3 (10) · ص ١٢',
            question: '10. My brother is very good at ..... football.',
            options: [
              { id: 'a', text: 'play', isCorrect: false, feedback: 'غير صحيح؛ لا يأتي المصدر المجرد بعد حرف الجر at.' },
              { id: 'b', text: 'plays', isCorrect: false, feedback: 'غير صحيح؛ الفعل المصرف بالمضارع لا يأتي بعد حرف الجر.' },
              { id: 'c', text: 'playing', isCorrect: true, feedback: 'ممتاز! التركيب "good at + V-ing" يأخذ اسم الفعل (playing).' },
              { id: 'd', text: 'played', isCorrect: false, feedback: 'غير صحيح؛ التصريف الماضي لا يتبع التعبير good at.' },
            ],
            explanation: 'القاعدة: بعد حروف الجر مثل at نضع V-ing -> "good at playing football".',
          },
        },
        {
          id: 'en-t-start-s4-v1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-start-verb-1',
            localExactMode: 'english',
            prompt: 'Ex 4 (1): Complete with the correct form: She ..... (not/visit) her grandparents last weekend.',
            placeholder: 'Write the missing negative verb form...',
            hint: 'Notice "last weekend" — use the negative past simple pattern (auxiliary + base verb). Contractions are accepted.',
            modelAnswer: 'did not visit',
            localRequiredKeywords: ['did not visit'],
          },
        },
        {
          id: 'en-t-start-s4-v2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-start-verb-2',
            localExactMode: 'english',
            prompt: 'Ex 4 (2): Complete with the correct form: If it ..... (be) sunny tomorrow, we will go to the beach.',
            placeholder: 'Write the correct verb form...',
            hint: 'First Conditional: the "if" clause takes the present simple verb form for "it".',
            modelAnswer: 'is',
            localRequiredKeywords: ['is'],
          },
        },
        {
          id: 'en-t-start-s4-v3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-start-verb-3',
            localExactMode: 'english',
            prompt: 'Ex 4 (3): Complete with the correct form: He ..... (study) for his exam every evening.',
            placeholder: 'Write the correct verb form...',
            hint: 'Notice "every evening" and third-person singular "He". Watch the spelling rule for verbs ending in consonant + y.',
            modelAnswer: 'studies',
            localRequiredKeywords: ['studies'],
          },
        },
        {
          id: 'en-t-start-s4-v4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-start-verb-4',
            localExactMode: 'english',
            prompt: 'Ex 4 (4): Complete with the correct form: I have ..... (just finish) my homework.',
            placeholder: 'Write the missing words after "have"...',
            hint: 'Present Perfect: keep the adverb before the past participle of the verb.',
            modelAnswer: 'just finished',
            localRequiredKeywords: ['just finished'],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-start-l1-s5',
      title: '4. Writing: "Your school" (90 words, ص ١٢)',
      kind: 'assessment',
      tiles: [
        {
          id: 'en-t-start-s5-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مثال هيكلي: خطوات كتابة فقرة من ٩٠ كلمة عن مدرستك',
            problem: 'Write a paragraph of NINETY (90) words on: "Your school".',
            steps: [
              {
                id: 'ss-ew1',
                label: '1. Topic Sentence',
                formula: 'My school is a ... place where ...',
                justification: 'جملة افتتاحية واضحة تقدّم انطباعًا عامًا عن مدرستك.',
              },
              {
                id: 'ss-ew2',
                label: '2. Facilities & Teachers',
                formula: 'It has ... Also, our teachers are ...',
                justification: 'صف الفصول والمكتبة والمعمل والملعب ودور المعلمين الداعمين.',
              },
              {
                id: 'ss-ew3',
                label: '3. Activities & Closing Sentence',
                formula: 'For example, ... Finally, I am proud of my school because ...',
                justification: 'اذكر نشاطًا أو مشروعًا ثم اختم بجملة تعبّر عن شعورك وفخرك.',
              },
            ],
            finalAnswer: 'Target length: ~90 words (minimum accepted: 85 words). Use linking words like Also, For example, In addition, Finally.',
          },
        },
        {
          id: 'en-t-start-s5-essay',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-start-essay-school',
            reflectionKey: 'en-ref-start-essay-school',
            localExactMode: 'essayStructure',
            minWordCount: 85,
            prompt: 'Exercise 5: Write a paragraph of NINETY (90) words on "Your school".',
            placeholder: 'Start with a clear topic sentence about your school...',
            hint: 'Describe the place, classrooms/facilities, teachers, one example activity, and finish with your feeling about your school (aim for 90 words).',
            quickChips: ['Also', 'Because', 'For example', 'In addition', 'Finally'],
            modelAnswer: EN_START_RUBRIC_ESSAY.modelAnswer,
            localRequiredKeywords: EN_START_RUBRIC_ESSAY.requiredConcepts,
            localKeywords: [
              'also|in addition',
              'because|for example',
              'finally',
              'proud|confident|happy|enjoy',
            ],
          },
        },
        {
          id: 'en-t-start-s5-check',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'Self-Check Checklist — "Your school"',
            items: [
              { id: 'ss-ec1', text: 'I wrote at least 85–90 words in one connected paragraph.' },
              { id: 'ss-ec2', text: 'I started with a clear topic sentence and ended with a closing sentence.' },
              { id: 'ss-ec3', text: 'I described facilities (classrooms, library, lab, playground) and teachers.' },
              { id: 'ss-ec4', text: 'I used linking words (Also, For example, In addition, Because, Finally).' },
              { id: 'ss-ec5', text: 'I checked capital letters, periods, and verb tenses.' },
            ],
          },
        },
      ],
    },
  ],
};
