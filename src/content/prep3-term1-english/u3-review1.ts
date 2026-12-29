import type { LessonPack, QuestionRubric } from '@/types/curriculum';

// ---------------------------------------------------------------------------
// Review 1 Rubrics (Units 1–3 + Story Ch. 1–3 Consolidation, pp. 55–58, 105)
// ---------------------------------------------------------------------------

export const EN_REV1_RUBRIC_EX3_L1_1: QuestionRubric = {
  questionId: 'en-q-rev1-l1-ex3-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev1-l1',
  sectionId: 'en-p3t1-rev1-l1-s2',
  prompt: 'Review 1 L1 Ex 3 (1): The teacher has already ..... (notice) the improvement in your work.',
  modelAnswer: 'noticed',
  requiredConcepts: ['noticed'],
  acceptedFormulas: [
    'noticed',
    'The teacher has already noticed the improvement in your work.',
  ],
  commonMisconceptions: [
    'Keeping base form "notice" after Present Perfect auxiliary "has already".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV1_RUBRIC_EX3_L1_2: QuestionRubric = {
  questionId: 'en-q-rev1-l1-ex3-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev1-l1',
  sectionId: 'en-p3t1-rev1-l1-s2',
  prompt: 'Review 1 L1 Ex 3 (2): If students ..... (be) more respectful, classroom management would have been easier.',
  modelAnswer: 'had been',
  requiredConcepts: ['had been'],
  acceptedFormulas: [
    'had been',
    'If students had been more respectful, classroom management would have been easier.',
  ],
  commonMisconceptions: [
    'Using "were" (Second Conditional) when the result clause uses "would have been".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV1_RUBRIC_EX3_L1_3: QuestionRubric = {
  questionId: 'en-q-rev1-l1-ex3-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev1-l1',
  sectionId: 'en-p3t1-rev1-l1-s2',
  prompt: 'Review 1 L1 Ex 3 (3): Many teenagers feel ..... (stress) during exam periods.',
  modelAnswer: 'stressed',
  requiredConcepts: ['stressed'],
  acceptedFormulas: [
    'stressed',
    'Many teenagers feel stressed during exam periods.',
  ],
  commonMisconceptions: [
    'Using the noun "stress" or "stressing" after the linking verb "feel".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV1_RUBRIC_EX3_L1_4: QuestionRubric = {
  questionId: 'en-q-rev1-l1-ex3-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev1-l1',
  sectionId: 'en-p3t1-rev1-l1-s2',
  prompt: 'Review 1 L1 Ex 3 (4): The school has ..... (initiative) several programs to support struggling students.',
  modelAnswer: 'initiated',
  requiredConcepts: ['initiated'],
  acceptedFormulas: [
    'initiated',
    'The school has initiated several programs to support struggling students.',
  ],
  commonMisconceptions: [
    'Keeping the noun "initiative" instead of the past participle verb "initiated" after "has".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV1_RUBRIC_EX3_L1_5: QuestionRubric = {
  questionId: 'en-q-rev1-l1-ex3-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev1-l1',
  sectionId: 'en-p3t1-rev1-l1-s2',
  prompt: 'Review 1 L1 Ex 3 (5): Students who show ..... (honest) are usually trusted more by their teachers.',
  modelAnswer: 'honesty',
  requiredConcepts: ['honesty'],
  acceptedFormulas: [
    'honesty',
    'Students who show honesty are usually trusted more by their teachers.',
  ],
  commonMisconceptions: [
    'Using the adjective "honest" instead of the noun "honesty" as the object of "show".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV1_RUBRIC_L2_LIST_4: QuestionRubric = {
  questionId: 'en-q-rev1-l2-list-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev1-l1',
  sectionId: 'en-p3t1-rev1-l1-s3',
  prompt: 'Review 1 L2 Ex 1b (4): Why is Egypt investing in solar power?',
  modelAnswer: 'Egypt is investing in solar power to produce clean energy.',
  requiredConcepts: ['clean energy'],
  commonMisconceptions: [
    'Saying solar power is used to build underground pyramids.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV1_RUBRIC_L2_LIST_5: QuestionRubric = {
  questionId: 'en-q-rev1-l2-list-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev1-l1',
  sectionId: 'en-p3t1-rev1-l1-s3',
  prompt: 'Review 1 L2 Ex 1b (5): How are young Egyptians shaping the future?',
  modelAnswer: 'Young Egyptians are shaping the future through technology and social media businesses.',
  requiredConcepts: ['technology', 'social media'],
  commonMisconceptions: [
    'Omitting technology or social media businesses from the summary.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV1_RUBRIC_L2_READ_3: QuestionRubric = {
  questionId: 'en-q-rev1-l2-read-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev1-l1',
  sectionId: 'en-p3t1-rev1-l1-s3',
  prompt: 'Review 1 L2 Ex 2b (3): How might parents feel about technology in education? Why?',
  modelAnswer: 'Some parents worry that technology might replace human connection in education.',
  requiredConcepts: ['worry|worried', 'human connection|replace'],
  commonMisconceptions: [
    'Saying all parents are completely happy with removing human teachers.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV1_RUBRIC_EX3_1: QuestionRubric = {
  questionId: 'en-q-rev1-ex3-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev1-l1',
  sectionId: 'en-p3t1-rev1-l1-s4',
  prompt: 'Review 1 L2 Ex 3 (1): If she had studied harder, she ..... (pass) the exam.',
  modelAnswer: 'would have passed',
  requiredConcepts: ['would have passed'],
  acceptedFormulas: [
    'would have passed',
    'If she had studied harder, she would have passed the exam.',
  ],
  commonMisconceptions: [
    'Writing "will pass" or "would pass" instead of Third Conditional "would have passed".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV1_RUBRIC_EX3_2: QuestionRubric = {
  questionId: 'en-q-rev1-ex3-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev1-l1',
  sectionId: 'en-p3t1-rev1-l1-s4',
  prompt: 'Review 1 L2 Ex 3 (2): The new library ..... (build) next year.',
  modelAnswer: 'will be built',
  requiredConcepts: ['will be built'],
  acceptedFormulas: [
    'will be built',
    'The new library will be built next year.',
  ],
  commonMisconceptions: [
    'Writing active "will build" or regular "will be builded" instead of "will be built".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV1_RUBRIC_EX3_3: QuestionRubric = {
  questionId: 'en-q-rev1-ex3-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev1-l1',
  sectionId: 'en-p3t1-rev1-l1-s4',
  prompt: 'Review 1 L2 Ex 3 (3): Many books about artificial intelligence have ..... (write).',
  modelAnswer: 'been written',
  requiredConcepts: ['been written'],
  acceptedFormulas: [
    'been written',
    'Many books about artificial intelligence have been written.',
  ],
  commonMisconceptions: [
    'Omitting "been" in Present Perfect Passive or writing "wrote" instead of "written".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV1_RUBRIC_STORY_A2: QuestionRubric = {
  questionId: 'en-q-rev1-story-a2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev1-l1',
  sectionId: 'en-p3t1-rev1-l1-s4',
  prompt: 'Review 1 Story 5A (2): How did Zeina try to get money for the project?',
  modelAnswer: 'She asked the local community for donations and was honest about how the money would be used.',
  requiredConcepts: ['donations|donation'],
  commonMisconceptions: [
    'Forgetting how Zeina raised funds transparently in Chapter Three.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV1_RUBRICS: Record<string, QuestionRubric> = {
  [EN_REV1_RUBRIC_EX3_L1_1.questionId]: EN_REV1_RUBRIC_EX3_L1_1,
  [EN_REV1_RUBRIC_EX3_L1_2.questionId]: EN_REV1_RUBRIC_EX3_L1_2,
  [EN_REV1_RUBRIC_EX3_L1_3.questionId]: EN_REV1_RUBRIC_EX3_L1_3,
  [EN_REV1_RUBRIC_EX3_L1_4.questionId]: EN_REV1_RUBRIC_EX3_L1_4,
  [EN_REV1_RUBRIC_EX3_L1_5.questionId]: EN_REV1_RUBRIC_EX3_L1_5,
  [EN_REV1_RUBRIC_L2_LIST_4.questionId]: EN_REV1_RUBRIC_L2_LIST_4,
  [EN_REV1_RUBRIC_L2_LIST_5.questionId]: EN_REV1_RUBRIC_L2_LIST_5,
  [EN_REV1_RUBRIC_L2_READ_3.questionId]: EN_REV1_RUBRIC_L2_READ_3,
  [EN_REV1_RUBRIC_EX3_1.questionId]: EN_REV1_RUBRIC_EX3_1,
  [EN_REV1_RUBRIC_EX3_2.questionId]: EN_REV1_RUBRIC_EX3_2,
  [EN_REV1_RUBRIC_EX3_3.questionId]: EN_REV1_RUBRIC_EX3_3,
  [EN_REV1_RUBRIC_STORY_A2.questionId]: EN_REV1_RUBRIC_STORY_A2,
};

// ---------------------------------------------------------------------------
// Review 1 Consolidation Lesson (pp. 55–58, Audioscript p. 105)
// ---------------------------------------------------------------------------

export const ENGLISH_REV1_LESSON: LessonPack = {
  id: 'en-p3t1-rev1-l1',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u3',
  order: 19,
  title: 'Review 1: Units 1–3 & Story Ch. 1–3',
  subtitle: 'مراجعة شاملة للوحدات ١–٣ · حوار سارة وأحمد · استماع مصر المستقبل · بادئة dis- · القصة ١–٣',
  durationMin: 45,
  contentVersion: 1,
  coverImage: 'english/u3/cover-u3.jpg',
  summary:
    'مراجعة تكاملية شاملة لكل ما دُرس في الوحدات الثلاث الأولى وفصول القصة ١–٣، تشمل حوار سارة وأحمد ونص الاستماع الرسمي «مصر: حيث يلتقي الماضي بالمستقبل» وقراءة AI في التعليم وتمارين القواعد وبادئة dis-.',
  objectives: [
    'يدمج أزمنة الوحدات ١–٣: Present Perfect Active/Passive وThird Conditional وFuture Simple Passive.',
    'يستوعب نص استماع "Egypt – Where the Past Meets the Future" ونص قراءة التكنولوجيا في التعليم.',
    'يستخدم البادئة dis- في تكوين المعنى المعاكس ويراجع أحداث القصة من الفصل ١ إلى ٣.',
  ],
  prevLessonId: 'en-p3t1-u3-l6',
  nextLessonId: undefined,
  mediaAssets: [
    'english/u3/cover-u3.jpg',
    'english/u3/audio-rev1-l1.mp3',
    'english/u3/audio-rev1-l1.vtt',
  ],
  flashcards: [],
  sections: [
    {
      id: 'en-p3t1-rev1-l1-s1',
      title: 'مدخل المراجعة الأولى + بادئة dis-',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-rev1-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Review 1: Units 1–3 Consolidation',
            subtitle: 'Personal Identity · Communication · Artificial Intelligence · Story Ch. 1–3 (pp. 55–58)',
            badge: 'مراجعة ١ (الدرس ٧ من ٧)',
            durationMin: 45,
            body: 'نجمع اليوم حصاد الوحدات الثلاث الأولى في تدريبات مطابقة لكتاب الوزارة: حوار ومفردات واستماع وقراءة ومراجعة شاملة للأزمنة وبادئة النفي dis-.',
          },
        },
        {
          id: 'en-t-rev1-s1-prefix',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Word-Building Tip — Prefix "dis-" (p. 58)',
            body: 'Adding the prefix **dis-** before many words gives the meaning **“not”** or the **opposite** of the base word:\n\n- *dis + honest* -> **dishonest** (not honest)\n- *dis + agree* -> **disagree** (not agree)\n- *dis + connect* -> **disconnect** (break a connection)',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-rev1-l1-s2',
      title: 'Review 1 · Lesson 1: Dialog, Matching & Word Forms (ص ٥٥–٥٦)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-rev1-s2-dlg',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'Ex 1 — Complete the Dialog: Sarah & Ahmed (p. 55) + Suggested Model Key',
            openMode: 'multiple',
            items: [
              {
                id: 'rev1-dlg-prompt',
                title: 'Read the Dialog Prompt (Sarah & her cousin Ahmed)',
                body: '**Sarah:** Hi Ahmed, how’s your science project going?\n**Ahmed:** (1) ..... .\n**Sarah:** That’s great! What exactly are you working on?\n**Ahmed:** (2) ..... .\n**Sarah:** (3) ..... ?\n**Ahmed:** I’ve been researching how AI can help students learn better.\n**Sarah:** That sounds really good. Do you think people will understand AI easily?\n**Ahmed:** (4) ..... .\n**Sarah:** (5) ..... ?\n**Ahmed:** I hope to present it at the national science fair next month.',
              },
              {
                id: 'rev1-dlg-key',
                title: 'Suggested Model Answers (تحقق ذاتي بعد التفكير)',
                body: '1. It’s going very well, thank you!\n2. I’m working on a project about artificial intelligence and personal development.\n3. What have you been researching?\n4. Yes, if it is explained simply (or: No, some people still feel confused about it).\n5. When / Where do you hope to present it?',
              },
            ],
          },
        },
        {
          id: 'en-t-rev1-s2-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 2: Match the words with their correct meanings.',
            pairs: [
              { id: 'rev1-m1', left: 'determination', right: 'strong decision to achieve something' },
              { id: 'rev1-m2', left: 'misunderstood', right: 'not correctly interpreted' },
              { id: 'rev1-m3', left: 'customized', right: "made to suit a particular person's needs" },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! استرجعت معاني الكلمات الثلاث من الوحدات ١–٣ بدقة.',
              incorrect: 'راجع مفردات الوحدات الثلاث الأولى وحاول الربط مرة أخرى.',
            },
          },
        },
        {
          id: 'en-t-rev1-s2-ex3-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev1-l1-ex3-1',
            localExactMode: 'english',
            prompt: 'Ex 3 (1): The teacher has already ..... (notice) the improvement in your work.',
            placeholder: 'Write the correct verb form...',
            hint: 'After "has already", supply the regular -d past participle of the verb in brackets.',
            modelAnswer: EN_REV1_RUBRIC_EX3_L1_1.modelAnswer,
            localRequiredKeywords: EN_REV1_RUBRIC_EX3_L1_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev1-s2-ex3-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev1-l1-ex3-2',
            localExactMode: 'english',
            prompt: 'Ex 3 (2): If students ..... (be) more respectful, classroom management would have been easier.',
            placeholder: 'Write the two missing words...',
            hint: 'The result clause uses "would have been", so the if-clause needs the Past Perfect form of the bracketed verb.',
            modelAnswer: EN_REV1_RUBRIC_EX3_L1_2.modelAnswer,
            localRequiredKeywords: EN_REV1_RUBRIC_EX3_L1_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev1-s2-ex3-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev1-l1-ex3-3',
            localExactMode: 'english',
            prompt: 'Ex 3 (3): Many teenagers feel ..... (stress) during exam periods.',
            placeholder: 'Write the adjective form...',
            hint: 'After the linking verb "feel", add -ed to form the adjective describing worried feelings.',
            modelAnswer: EN_REV1_RUBRIC_EX3_L1_3.modelAnswer,
            localRequiredKeywords: EN_REV1_RUBRIC_EX3_L1_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev1-s2-ex3-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev1-l1-ex3-4',
            localExactMode: 'english',
            prompt: 'Ex 3 (4): The school has ..... (initiative) several programs to support struggling students.',
            placeholder: 'Write the past participle verb...',
            hint: 'Convert the noun in brackets to the Present Perfect verb ending in -ated after "has".',
            modelAnswer: EN_REV1_RUBRIC_EX3_L1_4.modelAnswer,
            localRequiredKeywords: EN_REV1_RUBRIC_EX3_L1_4.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev1-s2-ex3-5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev1-l1-ex3-5',
            localExactMode: 'english',
            prompt: 'Ex 3 (5): Students who show ..... (honest) are usually trusted more by their teachers.',
            placeholder: 'Write the noun form...',
            hint: 'The verb "show" needs a noun object! Add -y to the adjective in brackets.',
            modelAnswer: EN_REV1_RUBRIC_EX3_L1_5.modelAnswer,
            localRequiredKeywords: EN_REV1_RUBRIC_EX3_L1_5.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev1-s2-ex4-wb',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'Ex 4 — Word Bank Completion (p. 56) + Answer Key',
            openMode: 'multiple',
            items: [
              {
                id: 'rev1-wb-text',
                title: 'Read & fill from: different – confidence – determination – confused – customize',
                body: 'Modern education requires students to develop strong personal **(1)** ..... . Many successful learners show great **(2)** ..... when facing challenges. When teachers **(3)** ..... students’ learning experience, they achieve better results. However, some students still feel **(4)** ..... about new technologies. Each student has **(5)** ..... talents that should be developed.',
              },
              {
                id: 'rev1-wb-key',
                title: 'Verify Your Answers (إجابات التمرين الرابع)',
                body: '(1) **confidence** · (2) **determination** · (3) **customize** · (4) **confused** · (5) **different**',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-rev1-l1-s3',
      title: 'Review 1 · Lesson 2: Listening & Reading (ص ٥٦–٥٧، ١٠٥)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-rev1-s3-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'Review 1 Ex 1 — Egypt: Where the Past Meets the Future (0:56)',
            src: 'english/u3/audio-rev1-l1.mp3',
            vttSrc: 'english/u3/audio-rev1-l1.vtt',
            poster: 'english/u3/cover-u3.jpg',
            durationSec: 56,
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              'Egypt is a country where the past meets the future. While it is famous for the pyramids, it is now making new wonders. It’s changing quickly with the help of modern technology.\n\n' +
              'Impressive new projects are creating a bright future for its people. One example is the New Administrative Capital, a modern city that uses smart technology.\n\n' +
              'Egypt is also investing in solar power to produce clean energy. However, challenges such as overpopulation and pollution remain.\n\n' +
              'The country is developing rapidly with projects like high-speed electric trains and large solar farms. Tourism plays an important role, as millions visit temples and Red Sea resorts, supporting the economy. Young Egyptians are shaping the future through technology and social media businesses, making Egypt a land of both history and innovation.',
          },
        },
        {
          id: 'en-t-rev1-s3-script',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'نص الاستماع الرسمي — Egypt – Where the Past Meets the Future (p. 105)',
            openMode: 'multiple',
            items: [
              {
                id: 'rev1-aud-egypt',
                title: 'Ex 1 — Egypt – Where the Past Meets the Future (Audioscript p. 105)',
                body: 'Egypt is a country where the past meets the future. While it is famous for the pyramids, it is now making new wonders. It’s changing quickly with the help of modern technology.\n\nImpressive new projects are creating a bright future for its people. One example is the **New Administrative Capital**, a modern city that uses **smart technology**.\n\nEgypt is also investing in **solar power** to produce **clean energy**. However, challenges such as **overpopulation** and pollution remain.\n\nThe country is developing rapidly with projects like high-speed electric trains and large solar farms.\n\nTourism plays an important role, as millions visit temples and Red Sea resorts, supporting the economy.\n\nYoung Egyptians are shaping the future through **technology and social media businesses**, making Egypt a land of both history and innovation.',
              },
            ],
          },
        },
        {
          id: 'en-t-rev1-s3-l1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · L2 Ex 1a (1) · ص ٥٦',
            question: '1. What’s special about Egypt’s new capital?',
            options: [
              { id: 'a', text: 'Underground pyramids', isCorrect: false, feedback: 'غير صحيح؛ لم تذكر قطعة الاستماع وجود أهرامات تحت الأرض في العاصمة الجديدة.' },
              { id: 'b', text: 'Old castles', isCorrect: false, feedback: 'غير صحيح؛ العاصمة الجديدة مشروع حديث لا يشتهر بالقلاع القديمة.' },
              { id: 'c', text: 'Oil fields', isCorrect: false, feedback: 'غير صحيح؛ لم يرد ذكر حقول النفط في وصف العاصمة الإدارية الجديدة.' },
              { id: 'd', text: 'Smart technology', isCorrect: true, feedback: 'ممتاز! وصفتها قطعة الاستماع بأنها مدينة حديثة تستخدم التكنولوجيا الذكية.' },
            ],
            explanation: 'النص ص ١٠٥: "the New Administrative Capital, a modern city that uses smart technology."',
          },
        },
        {
          id: 'en-t-rev1-s3-l2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · L2 Ex 1a (2) · ص ٥٦',
            question: '2. What energy is Egypt developing?',
            options: [
              { id: 'a', text: 'Solar power', isCorrect: true, feedback: 'صحيح تمامًا! تستثمر مصر في الطاقة الشمسية لإنتاج طاقة نظيفة.' },
              { id: 'b', text: 'Only oil', isCorrect: false, feedback: 'غير صحيح؛ تركز القطعة على الطاقة النظيفة المتجددة وليس النفط فقط.' },
              { id: 'c', text: 'Nuclear only', isCorrect: false, feedback: 'غير صحيح؛ لم تُذكر الطاقة النووية في نص الاستماع.' },
              { id: 'd', text: 'Oil and gas', isCorrect: false, feedback: 'غير صحيح؛ الطاقة المذكورة في النص هي الطاقة الشمسية ومزارعها الكبيرة.' },
            ],
            explanation: 'النص ص ١٠٥: "Egypt is also investing in solar power to produce clean energy."',
          },
        },
        {
          id: 'en-t-rev1-s3-l3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · L2 Ex 1a (3) · ص ٥٦',
            question: '3. One of the challenges in the text is ..... .',
            options: [
              { id: 'a', text: 'no history', isCorrect: false, feedback: 'غير صحيح؛ بل تشتهر مصر بتاريخها العريق وأهراماتها ومعابدها.' },
              { id: 'b', text: 'empty cities', isCorrect: false, feedback: 'غير صحيح؛ المدن الفارغة لم تُذكر ضمن التحديات بل الزيادة السكانية.' },
              { id: 'c', text: 'overpopulation', isCorrect: true, feedback: 'أحسنت! ذكر النص التحديين: الزيادة السكانية والتلوث.' },
              { id: 'd', text: 'young people', isCorrect: false, feedback: 'غير صحيح؛ الشباب يصنعون المستقبل وليسوا تحديًا سلبيًا في النص.' },
            ],
            explanation: 'نصّت القطعة: "challenges such as overpopulation and pollution remain."',
          },
        },
        {
          id: 'en-t-rev1-s3-l4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev1-l2-list-4',
            localExactMode: 'english',
            prompt: 'Ex 1b (4): Why is Egypt investing in solar power?',
            placeholder: 'Answer in one short phrase...',
            hint: 'Check paragraph 3 of the listening script: what kind of eco-friendly power is produced?',
            modelAnswer: EN_REV1_RUBRIC_L2_LIST_4.modelAnswer,
            localRequiredKeywords: EN_REV1_RUBRIC_L2_LIST_4.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev1-s3-l5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev1-l2-list-5',
            localExactMode: 'english',
            prompt: 'Ex 1b (5): How are young Egyptians shaping the future?',
            placeholder: 'Name the two areas mentioned...',
            hint: 'Read the very last sentence of the audioscript for the two fields powering young Egyptians’ work.',
            modelAnswer: EN_REV1_RUBRIC_L2_LIST_5.modelAnswer,
            localRequiredKeywords: EN_REV1_RUBRIC_L2_LIST_5.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev1-s3-reading',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Ex 2 — Reading Passage: Innovation in Education (p. 56)',
            body: 'In today’s rapidly changing world, innovation plays an important role in education. Schools around the world are using advanced technologies to improve learning experiences. Artificial intelligence has gained popularity in classrooms, helping teachers customize lessons for individual students. This technology can identify students’ strengths and weaknesses, providing personalized support.\n\nMany teachers believe that AI tools can support students’ confidence and reduce stress. When students receive immediate feedback, they feel more motivated to continue learning. However, some parents worry that technology might replace human connection in education.',
          },
        },
        {
          id: 'en-t-rev1-s3-r1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · L2 Ex 2a (1) · ص ٥٧',
            question: '1. What is the main idea of the passage?',
            options: [
              { id: 'a', text: 'Artificial intelligence will replace teachers completely.', isCorrect: false, feedback: 'غير صحيح؛ لم يجزم النص باستبدال المعلمين بل أشار لقلق بعض أولياء الأمور.' },
              { id: 'b', text: 'Technology in education has both benefits and downsides.', isCorrect: true, feedback: 'ممتاز! عرض النص فوائد AI للتخصيص والثقة إلى جانب مخاوف فقدان التواصل الإنساني.' },
              { id: 'c', text: 'Students should stop using old learning methods.', isCorrect: false, feedback: 'غير صحيح؛ لم يدعُ النص لإلغاء جميع أساليب التعلم السابقة.' },
              { id: 'd', text: 'Parents are happy with all educational changes.', isCorrect: false, feedback: 'غير صحيح؛ ذكرت الجملة الأخيرة أن بعض أولياء الأمور يشعرون بالقلق.' },
            ],
            explanation: 'توازن القطعة بين مزايا الذكاء الاصطناعي في التعليم والمخاوف المحيطة بالتواصل الإنساني.',
          },
        },
        {
          id: 'en-t-rev1-s3-r2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · L2 Ex 2a (2) · ص ٥٧',
            question: '2. According to the passage, what can AI help teachers do?',
            options: [
              { id: 'a', text: 'Customize lessons for individual students.', isCorrect: true, feedback: 'صحيح! وردت الجملة حرفيًا في الفقرة الأولى من النص.' },
              { id: 'b', text: 'Replace teachers.', isCorrect: false, feedback: 'غير صحيح؛ ذكر النص أنه يساعد المعلمين لا أنه يحلّ محلهم.' },
              { id: 'c', text: 'Solve all educational problems.', isCorrect: false, feedback: 'غير صحيح؛ هذا تعميم مبالغ فيه لم يرد في قطعة القراءة.' },
              { id: 'd', text: 'Make students feel stressed.', isCorrect: false, feedback: 'غير صحيح؛ أكّد النص أن أدوات AI تقلل التوتر (reduce stress) وتدعم الثقة.' },
            ],
            explanation: 'الفقرة الأولى: "helping teachers customize lessons for individual students."',
          },
        },
        {
          id: 'en-t-rev1-s3-r3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev1-l2-read-3',
            localExactMode: 'english',
            prompt: 'Ex 2b (3): How might parents feel about technology in education? Why?',
            placeholder: 'State their feeling and the reason...',
            hint: 'Check the very last sentence of paragraph 2.',
            modelAnswer: EN_REV1_RUBRIC_L2_READ_3.modelAnswer,
            localRequiredKeywords: EN_REV1_RUBRIC_L2_READ_3.requiredConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-rev1-l1-s4',
      title: 'Review 1 · Language, Vocabulary & Story Ch. 1–3 (ص ٥٧–٥٨)',
      kind: 'assessment',
      tiles: [
        {
          id: 'en-t-rev1-s4-ex3-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev1-ex3-1',
            localExactMode: 'english',
            prompt: 'Ex 3 (1): If she had studied harder, she ..... (pass) the exam.',
            placeholder: 'Write the 3-word result clause verb...',
            hint: 'Third Conditional result clause: modal + auxiliary + regular -ed past participle.',
            modelAnswer: EN_REV1_RUBRIC_EX3_1.modelAnswer,
            localRequiredKeywords: EN_REV1_RUBRIC_EX3_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev1-s4-ex3-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev1-ex3-2',
            localExactMode: 'english',
            prompt: 'Ex 3 (2): The new library ..... (build) next year.',
            placeholder: 'Write the Future Simple Passive phrase...',
            hint: 'The building receives the action next year. Use modal + auxiliary + irregular past participle ending in -t.',
            modelAnswer: EN_REV1_RUBRIC_EX3_2.modelAnswer,
            localRequiredKeywords: EN_REV1_RUBRIC_EX3_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev1-s4-ex3-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev1-ex3-3',
            localExactMode: 'english',
            prompt: 'Ex 3 (3): Many books about artificial intelligence have ..... (write).',
            placeholder: 'Write the missing two words...',
            hint: 'Present Perfect Passive! Supply the past participle of "be" plus the irregular past participle of the verb in brackets.',
            modelAnswer: EN_REV1_RUBRIC_EX3_3.modelAnswer,
            localRequiredKeywords: EN_REV1_RUBRIC_EX3_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev1-s4-ex4-1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · Ex 4 (1) · ص ٥٧',
            question: '1. She has always been ..... about new technology. She always wants to learn more.',
            options: [
              { id: 'a', text: 'frustrated', isCorrect: false, feedback: 'غير صحيح؛ frustrated تعني محبطًا ومنزعجًا ولا تدل على حب التعلّم.' },
              { id: 'b', text: 'disappointed', isCorrect: false, feedback: 'غير صحيح؛ disappointed تعني خائب الأمل ولا تناسب الجملة الإيجابية.' },
              { id: 'c', text: 'curious', isCorrect: true, feedback: 'ممتاز! curious تعني شغوفًا بالمعرفة وراغبًا في التعلّم دائمًا.' },
              { id: 'd', text: 'confusing', isCorrect: false, feedback: 'غير صحيح؛ confusing صفة للأشياء المُربِكة لا لشخص يحب الاستكشاف.' },
            ],
            explanation: 'تفسير الجملة "She always wants to learn more" يطابق معنى الصفة curious.',
          },
        },
        {
          id: 'en-t-rev1-s4-ex4-2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · Ex 4 (2) · ص ٥٧',
            question: '2. If he ..... his limits, he wouldn’t have got injured.',
            options: [
              { id: 'a', text: 'knew', isCorrect: false, feedback: 'غير صحيح؛ الماضي البسيط لا يصلح مع جواب الشرط wouldn’t have got.' },
              { id: 'b', text: 'has known', isCorrect: false, feedback: 'غير صحيح؛ المضارع التام لا يُستخدم في شطر الشرط للحالة الثالثة.' },
              { id: 'c', text: 'knows', isCorrect: false, feedback: 'غير صحيح؛ المضارع البسيط لا ينسجم مع wouldn’t have got.' },
              { id: 'd', text: 'had known', isCorrect: true, feedback: 'صحيح تمامًا! الشرطية الثالثة تتطلب Past Perfect بعد If.' },
            ],
            explanation: 'مع جواب الشرط wouldn’t have got يجب استخدام had + التصريف الثالث (known).',
          },
        },
        {
          id: 'en-t-rev1-s4-ex4-3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · Ex 4 (3) · ص ٥٧',
            question: '3. The message ..... to everyone next week.',
            options: [
              { id: 'a', text: 'will send', isCorrect: false, feedback: 'غير صحيح؛ الرسالة لا ترسل نفسها بل تُرسَل، لذا يلزم المبني للمجهول.' },
              { id: 'b', text: 'will be sent', isCorrect: true, feedback: 'أحسنت! صيغة المستقبل البسيط المبني للمجهول هي will be sent.' },
              { id: 'c', text: 'has sent', isCorrect: false, feedback: 'غير صحيح؛ "next week" مستقبل وليست مضارعًا تامًا معلومًا.' },
              { id: 'd', text: 'sent', isCorrect: false, feedback: 'غير صحيح؛ الماضي البسيط يخالف دلالة المستقبل "next week".' },
            ],
            explanation: 'نستخدم will be + التصريف الثالث (sent) لأن الفاعل النحوي هو المفعول به الحقيقي.',
          },
        },
        {
          id: 'en-t-rev1-s4-ex4-4',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · Ex 4 (4) · ص ٥٨',
            question: '4. His ..... helped him overcome many difficulties.',
            options: [
              { id: 'a', text: 'distraction', isCorrect: false, feedback: 'غير صحيح؛ distraction تعني تشتّت الانتباه ولا تساعد في تخطي الصعاب.' },
              { id: 'b', text: 'emotion', isCorrect: false, feedback: 'غير صحيح؛ الكلمة التي عرّفها القاموس بقدرة التعافي من الصعوبات هي strength.' },
              { id: 'c', text: 'strength', isCorrect: true, feedback: 'ممتاز! strength هي القوة الشخصية التي تساعد على تجاوز الصعوبات.' },
              { id: 'd', text: 'donation', isCorrect: false, feedback: 'غير صحيح؛ donation تعني التبرعات المادية لمشروع وليس صفة شخصية.' },
            ],
            explanation: 'في القاموس ص ١١١: strength تعني الصفة الإيجابية والقدرة على تجاوز الصعوبات.',
          },
        },
        {
          id: 'en-t-rev1-s4-ex4-5',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · Ex 4 (5) · ص ٥٨',
            question: '5. The ..... of this new app is that it can adapt to each user’s needs.',
            options: [
              { id: 'a', text: 'strength', isCorrect: true, feedback: 'صحيح! التكيّف مع احتياجات المستخدم يمثل نقطة القوة (strength) في التطبيق.' },
              { id: 'b', text: 'distraction', isCorrect: false, feedback: 'غير صحيح؛ التشتّت عيب وليس نقطة قوة في التطبيق.' },
              { id: 'c', text: 'background', isCorrect: false, feedback: 'غير صحيح؛ background تعني الخلفية لا الميزة التنافسية للتطبيق.' },
              { id: 'd', text: 'curiosity', isCorrect: false, feedback: 'غير صحيح؛ curiosity صفة بشرية لحب الاستطلاع لا ميزة تقنية للتطبيق.' },
            ],
            explanation: 'نفس المفردة من السؤال ٥ بكتاب الوزارة ص ٥٨ بمعنى «ميزة / نقطة قوة».',
          },
        },
        {
          id: 'en-t-rev1-s4-ex4-6',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · Ex 4 (6) · ص ٥٨',
            question: '6. If I ..... more time, I would have finished the project earlier.',
            options: [
              { id: 'a', text: 'have', isCorrect: false, feedback: 'غير صحيح؛ المضارع البسيط لا يصلح في الشرطية الثالثة.' },
              { id: 'b', text: 'had had', isCorrect: true, feedback: 'رائع! had المساعدة للماضي التام + had التصريف الثالث للفعل have.' },
              { id: 'c', text: 'will have', isCorrect: false, feedback: 'غير صحيح؛ will لا تأتي في شطر الشرط بعد If.' },
              { id: 'd', text: 'would have', isCorrect: false, feedback: 'غير صحيح؛ would have تأتي في النتيجة لا في جملة If.' },
            ],
            explanation: 'في Past Perfect للفعل الأساسي have نكتب had had.',
          },
        },
        {
          id: 'en-t-rev1-s4-ex4-7',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · Ex 4 (7) · ص ٥٨',
            question: '7. She felt ..... when she couldn’t understand the advanced mathematics.',
            options: [
              { id: 'a', text: 'curious', isCorrect: false, feedback: 'غير صحيح؛ الفضول لا ينتج عن العجز عن الفهم وحده هنا.' },
              { id: 'b', text: 'confident', isCorrect: false, feedback: 'غير صحيح؛ الثقة تعكس المعنى المعاكس لعدم فهم الدرس.' },
              { id: 'c', text: 'creative', isCorrect: false, feedback: 'غير صحيح؛ creative تعني الإبداع ولا تعبّر عن صعوبة فهم الرياضيات.' },
              { id: 'd', text: 'confused', isCorrect: true, feedback: 'أحسنت! confused تعني الحيرة والارتباك عند صعوبة الفهم.' },
            ],
            explanation: 'تعريف confused الرسمي: "Feeling unsure or puzzled".',
          },
        },
        {
          id: 'en-t-rev1-s4-ex4-8',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · Ex 4 (8) · ص ٥٨',
            question: '8. The prefix “dis-” in “disappointed” means “.....” .',
            options: [
              { id: 'a', text: 'not', isCorrect: true, feedback: 'ممتاز! البادئة dis- تعني النفي أو العكس (not).' },
              { id: 'b', text: 'again', isCorrect: false, feedback: 'غير صحيح؛ البادئة التي تعني «مرة أخرى» هي re-.' },
              { id: 'c', text: 'very', isCorrect: false, feedback: 'غير صحيح؛ لا تدل البادئة dis- على المبالغة أو التوكيد.' },
              { id: 'd', text: 'together', isCorrect: false, feedback: 'غير صحيح؛ لا تعني البادئة dis- المشاركة أو الاجتماع.' },
            ],
            explanation: 'كما في بطاقة التأسيس: البادئة dis- تحوّل المعنى إلى النفي أو العكس (not).',
          },
        },
        {
          id: 'en-t-rev1-s4-ex4-9',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · Ex 4 (9) · ص ٥٨',
            question: '9. The students showed great ..... when they continued working despite difficulties.',
            options: [
              { id: 'a', text: 'honesty', isCorrect: false, feedback: 'غير صحيح؛ الصدق مهم لكنه لا يعني الاستمرار رغم الصعاب.' },
              { id: 'b', text: 'courage', isCorrect: false, feedback: 'غير صحيح؛ الكلمة المطابقة تمامًا لعبارة "continued working despite difficulties" هي determination.' },
              { id: 'c', text: 'curiosity', isCorrect: false, feedback: 'غير صحيح؛ الفضول يعني الرغبة في الاستكشاف لا العزيمة في الاستمرار.' },
              { id: 'd', text: 'determination', isCorrect: true, feedback: 'صحيح تمامًا! الاستمرار وعدم الاستسلام رغم الصعاب هو الإصرار (determination).' },
            ],
            explanation: 'التعريف الرسمي لكلمة determination (ص ١٠٩): عدم الاستسلام حتى تحقيق الهدف.',
          },
        },
        {
          id: 'en-t-rev1-s4-story-a2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev1-story-a2',
            localExactMode: 'english',
            prompt: 'The Story 5A (2): How did Zeina try to get money for the project?',
            placeholder: 'Write one clear sentence from Chapter Three...',
            hint: 'Recall Chapter Three: Zeina approached the local neighborhood honestly for financial support.',
            modelAnswer: EN_REV1_RUBRIC_STORY_A2.modelAnswer,
            localRequiredKeywords: EN_REV1_RUBRIC_STORY_A2.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev1-s4-story-b1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · The Story 5B (1) · ص ٥٨',
            question: 'The Story 5B (1): Zeina felt ..... when students laughed at her.',
            options: [
              { id: 'a', text: 'happy', isCorrect: false, feedback: 'غير صحيح؛ السخرية لا تجعل الإنسان يشعر بالسعادة.' },
              { id: 'b', text: 'tired', isCorrect: false, feedback: 'غير صحيح؛ لم تذكر القصة أنها شعرت بالتعب الجسدي حينها.' },
              { id: 'c', text: 'hurt', isCorrect: true, feedback: 'ممتاز! ورد في الفصل الثاني: "Zeina felt hurt, but she ignored the comment".' },
              { id: 'd', text: 'ignored', isCorrect: false, feedback: 'غير صحيح؛ هي من تجاهلت التعليق الساخر وليس الشعور المذكور.' },
            ],
            explanation: 'مراجعة الفصل الثاني (ص ٣٤): شعرت زينة بالأذى (hurt) لكنها واصلت الدفاع عن فكرتها.',
          },
        },
        {
          id: 'en-t-rev1-s4-story-b2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 1 · The Story 5B (2) · ص ٥٨',
            question: 'The Story 5B (2): The team could build a better watering ..... .',
            options: [
              { id: 'a', text: 'fence', isCorrect: false, feedback: 'غير صحيح؛ لم يُذكر بناء سياج جديد للحديقة في الفصل الثالث.' },
              { id: 'b', text: 'system', isCorrect: true, feedback: 'صحيح! بنى الفريق نظام ري أفضل (better watering system) بعد أسبوعي المطر.' },
              { id: 'c', text: 'garden', isCorrect: false, feedback: 'غير صحيح؛ الحديقة نفسها ليست جزءًا من مصطلح "watering ...".' },
              { id: 'd', text: 'tools', isCorrect: false, feedback: 'غير صحيح؛ العبارة الحرفية في ص ٤٨ هي "better watering system".' },
            ],
            explanation: 'مراجعة الفصل الثالث (ص ٤٨): "They also built a better watering system."',
          },
        },
      ],
    },
  ],
};
