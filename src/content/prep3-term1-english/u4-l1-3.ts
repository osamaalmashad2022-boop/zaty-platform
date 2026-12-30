import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  EN_U4_L1_FLASHCARDS,
  EN_U4_L2_FLASHCARDS,
  EN_U4_L3_FLASHCARDS,
} from './u4-flashcards';

// ---------------------------------------------------------------------------
// Unit 4 Lessons 1–3 Rubrics (Uncontracted canonical forms only)
// ---------------------------------------------------------------------------

export const EN_U4_L1_RUBRIC_Q1: QuestionRubric = {
  questionId: 'en-q-u4-l1-read-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l1',
  sectionId: 'en-p3t1-u4-l1-s2',
  prompt: 'Ex 3 (1): What is the main idea of the text about screen time?',
  modelAnswer:
    'Not all screen time is the same, so young people must balance useful learning time with limited entertainment screen time.',
  requiredConcepts: [
    'balance|balanced|not all|different|same',
    'useful|helpful|learning|homework|schoolwork',
    'entertainment|videos|games|fun',
  ],
  commonMisconceptions: [
    'Saying that all screen time is completely harmful and should never be used even for schoolwork.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L1_RUBRIC_Q2: QuestionRubric = {
  questionId: 'en-q-u4-l1-read-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l1',
  sectionId: 'en-p3t1-u4-l1-s2',
  prompt: 'Ex 3 (2): Why is it important to limit screen time according to the passage?',
  modelAnswer:
    'Limiting screen time protects physical and mental health and prevents tired eyes, headaches, trouble sleeping, and stress.',
  requiredConcepts: [
    'tired eyes|headache|headaches|trouble sleeping|poor sleep|sleep better|stressed|stress|harder to focus|affect your health|affects your health|affects our health|protects physical',
  ],
  forbiddenConcepts: [
    'have no effect|has no effect|waste electricity only|only waste electricity',
  ],
  commonMisconceptions: [
    'Claiming screens only waste electricity and have no effect on health or sleep.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX3_1: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex3-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s2',
  prompt: 'Ex 3 (1): Egypt is working on smart ..... like the Monorail.',
  modelAnswer: 'projects',
  requiredConcepts: ['projects|project'],
  acceptedFormulas: ['projects', 'Egypt is working on smart projects like the Monorail.'],
  commonMisconceptions: ['Writing "habits" or "distractions" instead of "projects".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX3_2: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex3-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s2',
  prompt: 'Ex 3 (2): Too much ..... time makes you lose energy and focus.',
  modelAnswer: 'screen',
  requiredConcepts: ['screen'],
  acceptedFormulas: ['screen', 'Too much screen time makes you lose energy and focus.'],
  commonMisconceptions: ['Writing "study" or "sleep" instead of "screen".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX3_3: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex3-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s2',
  prompt: 'Ex 3 (3): By building strong ....., we get ready to build a better country.',
  modelAnswer: 'habits',
  requiredConcepts: ['habits|habit'],
  acceptedFormulas: ['habits', 'By building strong habits, we get ready to build a better country.'],
  commonMisconceptions: ['Writing "games" or "phones" instead of "habits".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX3_4: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex3-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s2',
  prompt: 'Ex 3 (4): Young people are the ..... of Egypt.',
  modelAnswer: 'future',
  requiredConcepts: ['future'],
  acceptedFormulas: ['future', 'Young people are the future of Egypt.'],
  commonMisconceptions: ['Writing "past" or "problem" instead of "future".'],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX5_1: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex5-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 5 (1): You ..... make noise in the library.',
  modelAnswer: 'must not',
  requiredConcepts: ['must not|should not'],
  acceptedFormulas: [
    'must not',
    'should not',
    'You must not make noise in the library.',
    'You should not make noise in the library.',
  ],
  commonMisconceptions: [
    'Using affirmative "must" or bare "not" without a prohibition modal.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX5_2: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex5-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 5 (2): You ..... cross the road when the light is red.',
  modelAnswer: 'must not',
  requiredConcepts: ['must not|can not'],
  acceptedFormulas: [
    'must not',
    'can not',
    'You must not cross the road when the light is red.',
  ],
  commonMisconceptions: [
    'Using weak advice "should" or affirmative "must" for a dangerous red-light prohibition.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX5_3: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex5-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 5 (3): You ..... use a strong password.',
  modelAnswer: 'must',
  requiredConcepts: ['must|should'],
  acceptedFormulas: ['must', 'should', 'You must use a strong password.', 'You should use a strong password.'],
  commonMisconceptions: [
    'Using a negative modal ("must not") when online safety requires a strong password.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX5_4: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex5-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 5 (4): She ..... use her laptop at school.',
  modelAnswer: 'can',
  requiredConcepts: ['can'],
  acceptedFormulas: ['can', 'She can use her laptop at school.'],
  commonMisconceptions: [
    'Using a prohibition modal instead of the permission modal "can".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX5_5: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex5-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 5 (5): We ..... help elderly people.',
  modelAnswer: 'should',
  requiredConcepts: ['should|must'],
  acceptedFormulas: ['should', 'must', 'We should help elderly people.', 'We must help elderly people.'],
  commonMisconceptions: [
    'Using a negative modal instead of advice/obligation ("should" / "must").',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX6_1: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex6-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 6 (1): users / read / the privacy / policy',
  modelAnswer: 'Users must read the privacy policy.',
  requiredConcepts: ['users', 'must read|should read', 'privacy policy'],
  acceptedFormulas: [
    'Users must read the privacy policy.',
    'Users should read the privacy policy.',
  ],
  commonMisconceptions: [
    'Omitting the modal verb or adding "to" after "must" / "should".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX6_2: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex6-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 6 (2): you / post photos / without / asking',
  modelAnswer: 'You must not post photos without asking.',
  requiredConcepts: ['you', 'must not post photos|should not post photos|can not post photos', 'without asking'],
  acceptedFormulas: [
    'You must not post photos without asking.',
    'You should not post photos without asking.',
    'You can not post photos without asking.',
  ],
  commonMisconceptions: [
    'Writing an affirmative sentence without a prohibition modal.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX6_3: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex6-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 6 (3): students / quiet / in the class',
  modelAnswer: 'Students must be quiet in the class.',
  requiredConcepts: ['students', 'must be quiet|should be quiet', 'class'],
  acceptedFormulas: [
    'Students must be quiet in the class.',
    'Students should be quiet in the class.',
  ],
  commonMisconceptions: [
    'Forgetting the base verb "be" between the modal ("must" / "should") and the adjective "quiet".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX6_4: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex6-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 6 (4): you / go / before / 5:00 p.m.',
  modelAnswer: 'You must go before 5:00 p.m.',
  requiredConcepts: ['you', 'must go|should go|can go|have to go', 'before 5'],
  acceptedFormulas: [
    'You must go before 5:00 p.m.',
    'You should go before 5:00 p.m.',
    'You can go before 5:00 p.m.',
  ],
  commonMisconceptions: [
    'Changing the base verb "go" to "went" or "going" after the modal.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX7_1: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex7-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 7 (1): ..... it was raining, we went outside.',
  modelAnswer: 'Although',
  requiredConcepts: ['although|even though'],
  acceptedFormulas: [
    'Although',
    'Even though',
    'Although it was raining, we went outside.',
    'Even though it was raining, we went outside.',
  ],
  commonMisconceptions: [
    'Using a reason connector like "Because" when the two clauses express contrast.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX7_2: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex7-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 7 (2): ..... it is useful, it sometimes has lots of disadvantages.',
  modelAnswer: 'Although',
  requiredConcepts: ['although|even though|while'],
  acceptedFormulas: [
    'Although',
    'Even though',
    'While',
    'While it is useful, it sometimes has lots of disadvantages.',
  ],
  commonMisconceptions: [
    'Using "So" or "Because" instead of a contrast connector.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX7_3: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex7-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 7 (3): ..... , technology helps us. On the other hand, it causes distractions.',
  modelAnswer: 'On one hand',
  requiredConcepts: ['on one hand'],
  acceptedFormulas: [
    'On one hand',
    'On one hand, technology helps us. On the other hand, it causes distractions.',
  ],
  commonMisconceptions: [
    'Writing "Although" instead of the paired balance phrase "On one hand".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX8_1: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex8-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 8 (1): he / tired / Even though / finished / his homework.',
  modelAnswer: 'Even though he was tired, he finished his homework.',
  requiredConcepts: ['even though', 'was tired', 'finished his homework'],
  acceptedFormulas: [
    'Even though he was tired, he finished his homework.',
    'He finished his homework even though he was tired.',
  ],
  commonMisconceptions: [
    'Omitting the past verb "was" before "tired" or misplacing "Even though".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L2_RUBRIC_EX8_2: QuestionRubric = {
  questionId: 'en-q-u4-l2-ex8-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l2',
  sectionId: 'en-p3t1-u4-l2-s3',
  prompt: 'Ex 8 (2): I / like / pizza / while / My brother / pasta.',
  modelAnswer: 'I like pizza while my brother likes pasta.',
  requiredConcepts: ['like pizza', 'while', 'brother likes pasta'],
  acceptedFormulas: [
    'I like pizza while my brother likes pasta.',
    'I like pizza, while my brother likes pasta.',
  ],
  commonMisconceptions: [
    'Forgetting the third-person singular "-s" on "likes" after "my brother".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L3_RUBRIC_Q5: QuestionRubric = {
  questionId: 'en-q-u4-l3-read-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l3',
  sectionId: 'en-p3t1-u4-l3-s2',
  prompt: 'Ex (b) 5: Why does the writer want to change their phone habits?',
  modelAnswer:
    'The writer wants to sleep better, feel less stressed, have more time for fun activities, and feel more in control of their time.',
  requiredConcepts: [
    'sleep better|better sleep|less stressed|less stress|in control|fun activities',
  ],
  forbiddenConcepts: ['play more games|spend more time playing games|wants to play games|want to play games|faster phone'],
  commonMisconceptions: [
    'Saying the writer wanted to buy a faster phone or play more games.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L3_RUBRIC_Q6: QuestionRubric = {
  questionId: 'en-q-u4-l3-read-6',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-u4-l3',
  sectionId: 'en-p3t1-u4-l3-s2',
  prompt: 'Ex (b) 6: What new screen-time plan did the writer make for this week?',
  modelAnswer:
    'The writer plans to use the phone for only one hour after school, turn off notifications, read before bedtime, and spend more time outside with friends.',
  requiredConcepts: [
    'one hour|hour',
    'notifications|read|book|journal|outside|friends|bedtime',
  ],
  commonMisconceptions: [
    'Saying the writer plans to throw the phone away completely.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_U4_L1_3_RUBRICS: Record<string, QuestionRubric> = {
  [EN_U4_L1_RUBRIC_Q1.questionId]: EN_U4_L1_RUBRIC_Q1,
  [EN_U4_L1_RUBRIC_Q2.questionId]: EN_U4_L1_RUBRIC_Q2,
  [EN_U4_L2_RUBRIC_EX3_1.questionId]: EN_U4_L2_RUBRIC_EX3_1,
  [EN_U4_L2_RUBRIC_EX3_2.questionId]: EN_U4_L2_RUBRIC_EX3_2,
  [EN_U4_L2_RUBRIC_EX3_3.questionId]: EN_U4_L2_RUBRIC_EX3_3,
  [EN_U4_L2_RUBRIC_EX3_4.questionId]: EN_U4_L2_RUBRIC_EX3_4,
  [EN_U4_L2_RUBRIC_EX5_1.questionId]: EN_U4_L2_RUBRIC_EX5_1,
  [EN_U4_L2_RUBRIC_EX5_2.questionId]: EN_U4_L2_RUBRIC_EX5_2,
  [EN_U4_L2_RUBRIC_EX5_3.questionId]: EN_U4_L2_RUBRIC_EX5_3,
  [EN_U4_L2_RUBRIC_EX5_4.questionId]: EN_U4_L2_RUBRIC_EX5_4,
  [EN_U4_L2_RUBRIC_EX5_5.questionId]: EN_U4_L2_RUBRIC_EX5_5,
  [EN_U4_L2_RUBRIC_EX6_1.questionId]: EN_U4_L2_RUBRIC_EX6_1,
  [EN_U4_L2_RUBRIC_EX6_2.questionId]: EN_U4_L2_RUBRIC_EX6_2,
  [EN_U4_L2_RUBRIC_EX6_3.questionId]: EN_U4_L2_RUBRIC_EX6_3,
  [EN_U4_L2_RUBRIC_EX6_4.questionId]: EN_U4_L2_RUBRIC_EX6_4,
  [EN_U4_L2_RUBRIC_EX7_1.questionId]: EN_U4_L2_RUBRIC_EX7_1,
  [EN_U4_L2_RUBRIC_EX7_2.questionId]: EN_U4_L2_RUBRIC_EX7_2,
  [EN_U4_L2_RUBRIC_EX7_3.questionId]: EN_U4_L2_RUBRIC_EX7_3,
  [EN_U4_L2_RUBRIC_EX8_1.questionId]: EN_U4_L2_RUBRIC_EX8_1,
  [EN_U4_L2_RUBRIC_EX8_2.questionId]: EN_U4_L2_RUBRIC_EX8_2,
  [EN_U4_L3_RUBRIC_Q5.questionId]: EN_U4_L3_RUBRIC_Q5,
  [EN_U4_L3_RUBRIC_Q6.questionId]: EN_U4_L3_RUBRIC_Q6,
};

// ---------------------------------------------------------------------------
// Lesson 1: Screen Time (pp. 59–61)
// ---------------------------------------------------------------------------

export const ENGLISH_U4_LESSON_1: LessonPack = {
  id: 'en-p3t1-u4-l1',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u4',
  order: 20,
  title: 'Lesson 1: Screen Time',
  subtitle: 'الوحدة الرابعة: التوازن بين استخدام الشاشات للدراسة والترفيه وآثاره الصحية (ص ٥٩–٦١)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'english/u4/cover-u4.jpg',
  summary:
    'يتعرّف المتعلم مفهوم وقت الشاشات والفرق بين الاستخدام المفيد والترفيهي، وتوصية الخبراء بألا يتجاوز الترفيه ساعتين يوميًا، ويتقن ١١ مفردة رسمية من القاموس.',
  objectives: [
    'يميّز بين وقت الشاشات المفيد للتعلّم ووقت الشاشات الترفيهي المفرط.',
    'يحدد الآثار الجسدية والنفسية السلبية للإفراط في استخدام الشاشات.',
    'يطابق تعريفات مفردات physical وentertainment وexpert وbalance وuseful وscreen time بدقة.',
  ],
  prevLessonId: undefined,
  nextLessonId: 'en-p3t1-u4-l2',
  mediaAssets: ['english/u4/cover-u4.jpg'],
  flashcards: EN_U4_L1_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u4-l1-s1',
      title: 'مدخل الوحدة الرابعة وأهداف الدرس',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u4-l1-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Unit 4 · Lesson 1: Screen Time',
            subtitle: 'Balance, Healthy Habits, and Side Effects — كتاب الوزارة ص ٥٩–٦١',
            badge: 'الدرس ١ من ٦',
            durationMin: 30,
            body: 'هل كل وقت نقضيه أمام الشاشات متشابه؟ في هذا الدرس نتعرّف كيف نحافظ على توازن صحي بين الدراسة والترفيه والنشاط البدني.',
          },
        },
        {
          id: 'en-t-u4-l1-s1-reflect',
          type: 'shortAnswer',
          trackProgress: false,
          data: {
            dir: 'auto',
            ungraded: true,
            reflectionKey: 'en-ref-u4-screen-opener',
            prompt:
              'سؤال تأمّلي (قبل قراءة الوحدة): كم ساعة تقضي أمام الشاشات يوميًا تقريبًا، وهل ترى أن هذا الوقت متوازن مع نومك ودراستك ورياضتك؟ (سنعود إلى إجابتك في الدرس السادس)',
            placeholder: 'اكتب جملة أو جملتين بالعربية أو بالإنجليزية تعبّر فيهما عن عاداتك الحالية...',
            hint: 'لا توجد إجابة خاطئة هنا؛ احفظ ملاحظتك المبدئية لتقارنها بخطتك في نهاية الوحدة الرابعة.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u4-l1-s2',
      title: 'Reading: Screen Time (ص ٦٠)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u4-l1-s2-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Screen Time',
            body: '**Screen time** means the total time a person spends looking at screens. These screens can include phones, computers, tablets, or TVs. Today, almost everyone uses screens for many activities. Students use laptops for homework, teenagers **scroll** through social media, and families watch movies on the weekend.\n\nBut not all screen time is the same. Some of it is **useful**, like doing schoolwork or learning a new skill online. Other screen time, such as watching videos or playing games for hours, may not be helpful. **Experts** say young people should not spend more than **two hours** a day on **entertainment** screen time. It’s important to **balance** screen use with **physical** activity, **face-to-face** time with friends, and rest.\n\nSpending too much time on screens can also affect your health physically and **mentally**. It causes tired eyes, headaches, and trouble sleeping. Moreover, it can also make it harder to focus and may make you **stressed**. So, to avoid these **side effects**, you should take short breaks during meals, before bedtime, and while doing your homework. You should also do other activities away from screens.',
          },
        },
        {
          id: 'en-t-u4-l1-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 4 · Lesson 1 Official Glossary Flashcards',
            cards: EN_U4_L1_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u4-l1-s2-q1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l1-read-1',
            localExactMode: 'english',
            prompt: 'Ex 3 (1): What is the main idea of the text about screen time?',
            placeholder: 'Write one clear sentence summarizing the passage...',
            hint: 'Explain how study use differs from leisure use and why keeping both in proper measure matters.',
            modelAnswer: EN_U4_L1_RUBRIC_Q1.modelAnswer,
            localRequiredKeywords: EN_U4_L1_RUBRIC_Q1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l1-s2-q2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l1-read-2',
            localExactMode: 'english',
            prompt: 'Ex 3 (2): Why is it important to limit screen time according to the passage?',
            placeholder: 'Mention at least two effects from paragraph 3...',
            hint: 'Look at paragraph 3 for the body and mind problems caused by excessive device use.',
            modelAnswer: EN_U4_L1_RUBRIC_Q2.modelAnswer,
            localRequiredKeywords: EN_U4_L1_RUBRIC_Q2.requiredConcepts,
            localForbiddenKeywords: EN_U4_L1_RUBRIC_Q2.forbiddenConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u4-l1-s3',
      title: 'Vocabulary & Comprehension Checks (Ex 4–5, ص ٦١)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u4-l1-s3-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 4: Match each bold word from Lesson 1 to its official definition.',
            pairs: [
              { id: 'u4l1-m1', left: 'physical', right: 'related to the body' },
              { id: 'u4l1-m2', left: 'entertainment', right: 'fun activities like games or watching TV' },
              { id: 'u4l1-m3', left: 'expert', right: 'a person who knows a lot about something' },
              { id: 'u4l1-m4', left: 'balance', right: 'to keep things equal or in the right amount' },
              { id: 'u4l1-m5', left: 'useful', right: 'helpful for learning or work' },
              { id: 'u4l1-m6', left: 'screen time', right: 'the time spent looking at a screen' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ جميع مفردات الدرس الأول الست كما وردت في ص ٦١.',
              incorrect: 'راجع البطاقات التعليمية والكلمات البارزة في النص ثم أعد المطابقة.',
            },
          },
        },
        {
          id: 'en-t-u4-l1-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Sort each activity from Lesson 1 into Useful Screen Time vs. Entertainment / Off-Screen Balance.',
            buckets: [
              { id: 'useful', label: 'Useful Screen Time' },
              { id: 'entertainment', label: 'Entertainment Screen Time' },
              { id: 'offscreen', label: 'Healthy Off-Screen Activity' },
            ],
            items: [
              { id: 'u4l1-s1', text: 'Doing schoolwork on a laptop', bucketId: 'useful' },
              { id: 'u4l1-s2', text: 'Learning a new skill online', bucketId: 'useful' },
              { id: 'u4l1-s3', text: 'Playing video games for hours', bucketId: 'entertainment' },
              { id: 'u4l1-s4', text: 'Face-to-face time with friends', bucketId: 'offscreen' },
            ],
            feedback: {
              correct: 'أحسنت يا متعلم! ميّزت بوضوح بين الاستخدام المفيد والترفيهي والأنشطة البعيدة عن الشاشات.',
              incorrect: 'تذكّر: الواجب وتعلّم المهارات مفيدان، أما اللعب لساعات فترفيهي، واللقاء المباشر نشاط خارج الشاشة.',
            },
          },
        },
        // Inline MCQ key sequence starts: c, a
        {
          id: 'en-t-u4-l1-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L1 · Ex 5 · ص ٦٠–٦١',
            question: 'How much entertainment screen time do experts recommend per day for young people?',
            options: [
              { id: 'a', text: 'At least six hours', isCorrect: false, feedback: 'غير صحيح؛ ست ساعات وقت مفرط يسبب التعب والتوتر وقلة النوم.' },
              { id: 'b', text: 'Five hours every night', isCorrect: false, feedback: 'غير صحيح؛ استخدام الشاشات خمس ساعات ليلًا يضر بالتركيز والنوم.' },
              { id: 'c', text: 'No more than two hours', isCorrect: true, feedback: 'ممتاز! نصّت الفقرة الثانية على ألا يتجاوز الترفيه ساعتين يوميًا للشباب.' },
              { id: 'd', text: 'Only ten minutes weekly', isCorrect: false, feedback: 'غير صحيح؛ لم يحدد الخبراء عشر دقائق أسبوعيًا بل ساعتين يوميًا للترفيه.' },
            ],
            explanation: 'توصية الخبراء في ص ٦٠: ألا يقضي الشباب أكثر من ساعتين يوميًا في الشاشات الترفيهية.',
          },
        },
        {
          id: 'en-t-u4-l1-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L1 · Reading · ص ٦٠',
            question: 'Which of the following is recommended to avoid screen-time side effects?',
            options: [
              { id: 'a', text: 'Taking short breaks during meals and before bedtime', isCorrect: true, feedback: 'صحيح تمامًا! ذكرت الفقرة الأخيرة أخذ استراحات قصيرة أثناء الوجبات وقبل النوم والواجب.' },
              { id: 'b', text: 'Scrolling through social media while eating dinner', isCorrect: false, feedback: 'غير صحيح؛ بل نصح النص بتجنب الشاشات وقت الوجبات لتفادي الإرهاق.' },
              { id: 'c', text: 'Playing games late at night until falling asleep', isCorrect: false, feedback: 'غير صحيح؛ السهر أمام الألعاب يسبب صعوبة النوم والصداع والتوتر.' },
              { id: 'd', text: 'Avoiding all face-to-face meetings with friends', isCorrect: false, feedback: 'غير صحيح؛ أكّد النص أهمية موازنة الشاشات بلقاء الأصدقاء وجهًا لوجه.' },
            ],
            explanation: 'ينصح نص الدرس الأول (ص ٦٠) بأخذ استراحات قصيرة وممارسة أنشطة بعيدًا عن الشاشات.',
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 2: Egypt's Smart Future + Modals & Contrast Connectors (pp. 62–63, 105–106)
// ---------------------------------------------------------------------------

export const ENGLISH_U4_LESSON_2: LessonPack = {
  id: 'en-p3t1-u4-l2',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u4',
  order: 21,
  title: "Lesson 2: Egypt's Smart Future & Modals",
  subtitle: 'الاستماع (ص ١٠٥–١٠٦) · الأفعال الناقصة (must/should/can) · روابط التناقض والتوازن (While/Although/Even though)',
  durationMin: 45,
  contentVersion: 1,
  coverImage: 'english/u4/cover-u4.jpg',
  summary:
    'يقرأ المتعلم نص الاستماع «عادات ذكية لمستقبل مصر الذكي» (العاصمة الإدارية، المونوريل، النهر الأخضر)، ثم يتدرّج في إتقان الأفعال الناقصة وروابط التناقض والتوازن.',
  objectives: [
    'يستخلص المشاريع الذكية التي تنفذها مصر وصفات المواطن الذكي من نص الاستماع.',
    'يميز بين استخدام must وmust not وshould وcan للإلزام والمنع والنصيحة والإذن.',
    'يستخدم روابط While وAlthough وEven though وOn one hand / On the other hand بدقة.',
  ],
  prevLessonId: 'en-p3t1-u4-l1',
  nextLessonId: 'en-p3t1-u4-l3',
  mediaAssets: [
    'english/u4/cover-u4.jpg',
    'english/u4/audio-u4-l2-ex2.mp3',
    'english/u4/audio-u4-l2-ex2.vtt',
  ],
  flashcards: EN_U4_L2_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u4-l2-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u4-l2-s1-hero',
          type: 'heroBanner',
          data: {
            title: "Lesson 2: Egypt's Smart Future",
            subtitle: 'Smart Habits, Modal Verbs & Contrast Connectors — ص ٦٢–٦٣ و١٠٥–١٠٦',
            badge: 'الدرس ٢ من ٦',
            durationMin: 45,
            body: 'كيف نبني عادات رقمية ذكية تواكب مشروعات مصر الحديثة كالعاصمة الإدارية والمونوريل والنهر الأخضر؟ وكيف نعبّر عن الإلزام والنصيحة والتناقض باللغة الإنجليزية؟',
          },
        },
        {
          id: 'en-t-u4-l2-s1-obj',
          type: 'checklist',
          data: {
            heading: 'أهداف الدرس الثاني',
            items: [
              { id: 'u4l2-o1', text: 'فهم نص "Smart Habits for Egypt\'s Smart Future" ومفردات smart وfocused وmodern وdistraction.' },
              { id: 'u4l2-o2', text: 'إتقان الأفعال الناقصة must / must not / should / can في الإلزام والمنع والنصيحة والإذن.' },
              { id: 'u4l2-o3', text: 'الربط بين الجمل المتناقضة والمتوازنة باستخدام While / Although / Even though وOn one hand / On the other hand.' },
            ],
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u4-l2-s2',
      title: "Listening Script: Smart Habits for Egypt's Smart Future (ص ٦٢، ١٠٥–١٠٦)",
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u4-l2-s2-audio-ex2',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: "Ex 2 — Smart Habits for Egypt's Smart Future (0:48)",
            src: 'english/u4/audio-u4-l2-ex2.mp3',
            vttSrc: 'english/u4/audio-u4-l2-ex2.vtt',
            poster: 'english/u4/cover-u4.jpg',
            durationSec: 48,
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              'Hey friends, welcome back! Today we’re talking about smart cities and smart habits. Egypt is moving forward with amazing projects—like the New Administrative Capital, the Monorail, and the Green River. These are built with cutting-edge technology and big ideas. But big projects need smart citizens – people who are focused, healthy, and use technology wisely.\n\n' +
              'If we spend too much time scrolling or gaming, we lose energy and focus. That’s why managing screen time is so important. Young people like us are the future engineers, designers, and leaders of Egypt. By building strong habits now – like turning off distractions and using technology for learning – we get ready to build a better country.',
          },
        },
        {
          id: 'en-t-u4-l2-s2-script',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'النص المكتوب لتسجيل الاستماع — للمراجعة بعد الاستماع',
            openMode: 'multiple',
            items: [
              {
                id: 'u4l2-aud-1',
                title: "Ex 2 — Smart Habits for Egypt's Smart Future (pp. 105–106)",
                body: 'Hey friends, welcome back! Today we’re talking about **smart cities and smart habits**. Egypt is moving forward with amazing projects—like the **New Administrative Capital**, the **Monorail**, and the **Green River**. These are built with **cutting-edge** technology and big ideas. But big projects need **smart citizens** – people who are **focused**, healthy, and use technology wisely.\n\nIf we spend too much time scrolling or gaming, we lose energy and focus. That’s why managing screen time is so important. Young people like us are the future engineers, **designers**, and leaders of Egypt. By building strong habits now – like turning off **distractions** and using technology for learning – we get ready to build a better country.',
              },
            ],
          },
        },
        {
          id: 'en-t-u4-l2-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 4 · Lesson 2 Key Vocabulary',
            cards: EN_U4_L2_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        {
          id: 'en-t-u4-l2-s2-match',
          type: 'matchingPairs',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Ex 2: Match each word from the audio script to its definition.',
            pairs: [
              { id: 'u4l2-m1', left: 'smart', right: 'uses technology' },
              { id: 'u4l2-m2', left: 'focused', right: 'not easily distracted' },
              { id: 'u4l2-m3', left: 'modern', right: 'something new and advanced' },
              { id: 'u4l2-m4', left: 'distraction', right: 'something that takes attention away' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! طابقتَ مفردات الاستماع الأربع بدقة تامة وفق ص ٦٢.',
              incorrect: 'راجع بطاقات المفردات ونص الاستماع ثم أعد المحاولة.',
            },
          },
        },
        {
          id: 'en-t-u4-l2-s2-ex3-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex3-1',
            localExactMode: 'english',
            prompt: 'Ex 3 (1): Egypt is working on smart ..... like the Monorail.',
            placeholder: 'Write the missing word...',
            hint: "Listen for the plural noun describing Egypt's new smart city builds such as the Monorail.",
            modelAnswer: EN_U4_L2_RUBRIC_EX3_1.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX3_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s2-ex3-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex3-2',
            localExactMode: 'english',
            prompt: 'Ex 3 (2): Too much ..... time makes you lose energy and focus.',
            placeholder: 'Write the missing word...',
            hint: 'Name the noun referring to time spent staring at phones, tablets, or TVs.',
            modelAnswer: EN_U4_L2_RUBRIC_EX3_2.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX3_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s2-ex3-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex3-3',
            localExactMode: 'english',
            prompt: 'Ex 3 (3): By building strong ....., we get ready to build a better country.',
            placeholder: 'Write the missing word...',
            hint: 'Choose the plural noun meaning regular daily routines you build over time.',
            modelAnswer: EN_U4_L2_RUBRIC_EX3_3.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX3_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s2-ex3-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex3-4',
            localExactMode: 'english',
            prompt: 'Ex 3 (4): Young people are the ..... of Egypt.',
            placeholder: 'Write the missing word...',
            hint: 'Fill in the noun meaning the time ahead that young people will shape.',
            modelAnswer: EN_U4_L2_RUBRIC_EX3_4.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX3_4.requiredConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u4-l2-s3',
      title: 'Language in Use: Modal Verbs & Contrast Connectors (ص ٦٣)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-u4-l2-s3-tip1',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Tip (1) — Modal Verbs: must / must not / can / should',
            body: '- Use **must** for **obligation** (rule or necessity): *You **must** follow safety rules.*\n- Use **must not** (`mustn’t`) for **prohibition** (forbidden): *You **must not** lie about your identity online.*\n- Use **can / can not** (`can’t`) for **permission**: *You **can** change your settings.*\n- Use **should / should not** (`shouldn’t`) for **advice**: *You **should** limit your screen time.*\n\n**Form Rule:** Always use the **base verb** (infinitive without *to*) right after every modal verb.',
          },
        },
        {
          id: 'en-t-u4-l2-s3-tip2',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Tip (2) — Contrast & Balance Connectors',
            body: '- Use **While / Although / Even though** for **contrast**: *Although he is rich, he is not happy.*\n- Use **On one hand / On the other hand** for **balance** (two opposite sides): *On one hand, studying online is easy. On the other hand, it can be hard to focus at home.*',
          },
        },
        {
          id: 'en-t-u4-l2-s3-table',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Modal Verbs Summary Table (p. 63)',
            headers: ['Modal Verb', 'Function', 'Form Rule', 'Example'],
            rows: [
              ['must', 'Strong obligation', 'must + base verb', 'You must follow safety rules.'],
              ['must not', 'Prohibition (forbidden)', 'must not + base verb', 'You must not share passwords.'],
              ['can / can not', 'Permission', 'can + base verb', 'You can change your settings.'],
              ['should / should not', 'Advice', 'should + base verb', 'You should limit screen time.'],
            ],
            highlightColumn: 1,
          },
        },
        {
          id: 'en-t-u4-l2-s3-conn-table',
          type: 'dataTable',
          data: {
            dir: 'ltr',
            heading: 'Contrast & Balance Connectors (p. 63)',
            headers: ['Connector', 'Function', 'Pattern', 'Example'],
            rows: [
              ['Although', 'Contrast', 'Although + clause, clause', 'Although he is rich, he is not happy.'],
              ['Even though', 'Strong contrast', 'Even though + clause, clause', 'Even though it was cold, we walked.'],
              ['While', 'Comparing opposites', 'clause + while + clause', 'Sara reads while Mona paints.'],
              ['On one hand / On the other hand', 'Balance (two sides)', 'Two paired sentences', 'On one hand, phones help. On the other hand, they distract us.'],
            ],
            highlightColumn: 0,
          },
        },
        {
          id: 'en-t-u4-l2-s3-worked',
          type: 'workedExample',
          data: {
            dir: 'auto',
            formulaMode: 'prose',
            title: 'مثال محلول مستقل: كيف نختار الفعل الناقص والرابط المناسب؟',
            problem:
              'Case A (Hospital rule): "Visitors ..... shout inside the hospital."  |  Case B (Joining contrast): "The e-book is convenient. It hurts my eyes after an hour."',
            steps: [
              {
                id: 'u4l2-w1',
                label: 'الخطوة ١: حدد معنى الجملة في الحالة A (إلزام أم منع أم نصيحة أم إذن؟)',
                formula: 'Prohibition (forbidden for safety and rest)',
                justification: 'الصراخ داخل المستشفى ممنوع تمامًا لراحة المرضى، لذا نحتاج إلى صيغة منع قوية.',
              },
              {
                id: 'u4l2-w2',
                label: 'الخطوة ٢: طبّق قاعدة الفعل الناقص مع المصدر المجرد',
                formula: 'Visitors must not shout inside the hospital.',
                justification: 'نستخدم must not متبوعة بالفعل في المصدر (shout) دون إضافة to أو -ing.',
              },
              {
                id: 'u4l2-w3',
                label: 'الخطوة ٣: اربط الفكرتين المتعارضتين في الحالة B برابط تناقض',
                formula: 'Although the e-book is convenient, it hurts my eyes after an hour.',
                justification: 'الفكرة الأولى إيجابية والثانية سلبية؛ نبدأ بـ Although ونفصل بين الشطرين بفاصلة.',
              },
            ],
            finalAnswer:
              'Visitors must not shout inside the hospital.  |  Although the e-book is convenient, it hurts my eyes after an hour.',
          },
        },
        {
          id: 'en-t-u4-l2-s3-order',
          type: 'orderFlowBuilder',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            prompt: 'Arrange the blocks to form a correct contrast sentence using Although.',
            items: [
              { id: 'u4o-1', label: 'Although' },
              { id: 'u4o-2', label: 'the museum' },
              { id: 'u4o-3', label: 'was crowded,' },
              { id: 'u4o-4', label: 'we enjoyed' },
              { id: 'u4o-5', label: 'the visit.' },
            ],
            correctOrder: ['u4o-1', 'u4o-2', 'u4o-3', 'u4o-4', 'u4o-5'],
            feedback: {
              correct: 'ممتاز يا متعلم! رتّبت جملة التناقض بدقة: Although + جملة كاملة + فاصلة + الجملة الثانية.',
              incorrect: 'ابدأ برابط التناقض "Although"، ثم الفاعل والفعل مع الفاصلة، ثم النتيجة المتناقضة.',
            },
          },
        },
        {
          id: 'en-t-u4-l2-s3-sort',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Sort each grammar word or phrase into its correct function.',
            buckets: [
              { id: 'obligation', label: 'Obligation / Prohibition' },
              { id: 'advice', label: 'Advice / Permission' },
              { id: 'connector', label: 'Contrast / Balance Connector' },
            ],
            items: [
              { id: 'u4s-1', text: 'must / must not', bucketId: 'obligation' },
              { id: 'u4s-2', text: 'should / can', bucketId: 'advice' },
              { id: 'u4s-3', text: 'Although / Even though', bucketId: 'connector' },
              { id: 'u4s-4', text: 'On one hand / On the other hand', bucketId: 'connector' },
            ],
            feedback: {
              correct: 'رائع يا متعلم! فرّقتَ بوضوح بين الأفعال الناقصة وروابط التناقض والتوازن.',
              incorrect: 'تذكّر: must/must not للإلزام والمنع، وshould للنصيحة، وcan للإذن، وAlthough للتناقض.',
            },
          },
        },
        {
          id: 'en-t-u4-l2-s3-bug',
          type: 'spotBug',
          trackProgress: true,
          data: {
            dir: 'ltr',
            mode: 'steps',
            title: 'Spot the Modal Verb Mistake!',
            prompt: 'Select the sentence that contains a modal verb grammar error:',
            items: [
              { id: 'u4b-1', text: 'You must follow the school rules.', wrongFeedback: 'هذه الجملة صحيحة تمامًا: must + المصدر follow.' },
              { id: 'u4b-2', text: 'She can use her tablet during art class.', wrongFeedback: 'هذه الجملة صحيحة تمامًا: can + المصدر use.' },
              { id: 'u4b-3', text: 'You must not to share your password online.', wrongFeedback: '' },
              { id: 'u4b-4', text: 'We should take short breaks while studying.', wrongFeedback: 'هذه الجملة صحيحة تمامًا: should + المصدر take.' },
            ],
            bugItemId: 'u4b-3',
            fixedLine: 'You must not share your password online.',
            fixExplanation: 'لا نضع "to" بعد الأفعال الناقصة (must / must not / should / can)؛ يأتي بعدها المصدر المجرد مباشرة.',
          },
        },
        // Inline MCQ key sequence continues: d, b
        {
          id: 'en-t-u4-l2-s3-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L2 · Modals · ص ٦٣',
            question: 'Choose the correct modal verb: "You ..... share your home address with strangers online."',
            options: [
              { id: 'a', text: 'can', isCorrect: false, feedback: 'غير صحيح؛ مشاركة العنوان مع الغرباء غير آمنة ولا يُسمح بها.' },
              { id: 'b', text: 'should', isCorrect: false, feedback: 'غير صحيح؛ لا ينصح الخبراء بنشر العنوان الشخصي للغرباء أبدًا.' },
              { id: 'c', text: 'must', isCorrect: false, feedback: 'غير صحيح؛ صيغة الإلزام الإيجابية تعطي عكس معنى الأمان الرقمي المطلوب.' },
              { id: 'd', text: 'must not', isCorrect: true, feedback: 'ممتاز! نستخدم must not للمنع القوي حفاظًا على الأمان الشخصي على الإنترنت.' },
            ],
            explanation: 'للتحذير من فعل خطر أو ممنوع نستخدم صيغة المنع: must not + base verb.',
          },
        },
        {
          id: 'en-t-u4-l2-s3-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L2 · Connectors · ص ٦٣',
            question: 'Choose the correct connector: "..... the app is fun, it can waste your study time."',
            options: [
              { id: 'a', text: 'Because', isCorrect: false, feedback: 'غير صحيح؛ Because تبيّن السبب، لكن الشطرين هنا يحملان معنيين متعارضين.' },
              { id: 'b', text: 'Even though', isCorrect: true, feedback: 'أحسنت! تربط Even though بين فكرتين متناقضتين (متعة التطبيق وإضاعة الوقت).' },
              { id: 'c', text: 'So', isCorrect: false, feedback: 'غير صحيح؛ So تدل على النتيجة ولا تناسب الربط في بداية الجملة للتناقض.' },
              { id: 'd', text: 'On the other hand', isCorrect: false, feedback: 'غير صحيح؛ تأتي On the other hand في جملة ثانية مقابلة لـ On one hand.' },
            ],
            explanation: 'يُستخدم الرابط Even though (مثل Although) في بداية الجملة لبيان التناقض بين شطرين.',
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex5-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex5-1',
            localExactMode: 'english',
            prompt: 'Ex 5 (1): You ..... make noise in the library.',
            placeholder: 'Write the modal phrase...',
            hint: 'Use a strong negative rule modal (two uncontracted words or its contracted form) for quiet places.',
            modelAnswer: EN_U4_L2_RUBRIC_EX5_1.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX5_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex5-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex5-2',
            localExactMode: 'english',
            prompt: 'Ex 5 (2): You ..... cross the road when the light is red.',
            placeholder: 'Write the modal phrase...',
            hint: 'Traffic safety requires a firm negative prohibition modal (uncontracted or contracted).',
            modelAnswer: EN_U4_L2_RUBRIC_EX5_2.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX5_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex5-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex5-3',
            localExactMode: 'english',
            prompt: 'Ex 5 (3): You ..... use a strong password.',
            placeholder: 'Write one modal word...',
            hint: 'Choose a single positive obligation or strong advice modal for online safety.',
            modelAnswer: EN_U4_L2_RUBRIC_EX5_3.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX5_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex5-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex5-4',
            localExactMode: 'english',
            prompt: 'Ex 5 (4): She ..... use her laptop at school.',
            placeholder: 'Write one modal word...',
            hint: 'Use a single modal expressing permission allowed by school rules.',
            modelAnswer: EN_U4_L2_RUBRIC_EX5_4.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX5_4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex5-5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex5-5',
            localExactMode: 'english',
            prompt: 'Ex 5 (5): We ..... help elderly people.',
            placeholder: 'Write one modal word...',
            hint: 'Choose a polite advice modal encouraging kind behavior toward seniors.',
            modelAnswer: EN_U4_L2_RUBRIC_EX5_5.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX5_5.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex6-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex6-1',
            localExactMode: 'english',
            prompt: 'Ex 6 (1): Form a sentence using a modal verb: users / read / the privacy / policy',
            placeholder: 'Write the complete sentence...',
            hint: 'Combine all four prompts into a full obligation sentence with a strong rule modal.',
            modelAnswer: EN_U4_L2_RUBRIC_EX6_1.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX6_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex6-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex6-2',
            localExactMode: 'english',
            prompt: 'Ex 6 (2): Form a sentence using a modal verb: you / post photos / without / asking',
            placeholder: 'Write the complete sentence...',
            hint: 'Add a negative prohibition modal right after the subject and keep the base verb form.',
            modelAnswer: EN_U4_L2_RUBRIC_EX6_2.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX6_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex6-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex6-3',
            localExactMode: 'english',
            prompt: 'Ex 6 (3): Form a sentence using a modal verb: students / quiet / in the class',
            placeholder: 'Write the complete sentence...',
            hint: 'Remember to insert an obligation modal and a linking base verb before the adjective.',
            modelAnswer: EN_U4_L2_RUBRIC_EX6_3.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX6_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex6-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex6-4',
            localExactMode: 'english',
            prompt: 'Ex 6 (4): Form a sentence using a modal verb: you / go / before / 5:00 p.m.',
            placeholder: 'Write the complete sentence...',
            hint: 'Place a suitable modal of obligation, advice, or permission right after the subject.',
            modelAnswer: EN_U4_L2_RUBRIC_EX6_4.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX6_4.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex7-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex7-1',
            localExactMode: 'english',
            prompt: 'Ex 7 (1): ..... it was raining, we went outside.',
            placeholder: 'Write the connector...',
            hint: 'Begin with a capitalized contrast connector introducing a surprising result clause.',
            modelAnswer: EN_U4_L2_RUBRIC_EX7_1.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX7_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex7-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex7-2',
            localExactMode: 'english',
            prompt: 'Ex 7 (2): ..... it is useful, it sometimes has lots of disadvantages.',
            placeholder: 'Write the connector...',
            hint: 'Choose a capitalized contrast word showing both benefits and drawbacks in one sentence.',
            modelAnswer: EN_U4_L2_RUBRIC_EX7_2.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX7_2.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex7-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex7-3',
            localExactMode: 'english',
            prompt: 'Ex 7 (3): ..... , technology helps us. On the other hand, it causes distractions.',
            placeholder: 'Write the 3-word phrase...',
            hint: 'Write the exact three-word balance phrase that pairs with the next sentence opener.',
            modelAnswer: EN_U4_L2_RUBRIC_EX7_3.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX7_3.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex8-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex8-1',
            localExactMode: 'english',
            prompt: 'Ex 8 (1): Write a meaningful sentence: he / tired / Even though / finished / his homework.',
            placeholder: 'Write the full sentence...',
            hint: 'Add a past linking verb for his state and arrange the contrast clause with a comma.',
            modelAnswer: EN_U4_L2_RUBRIC_EX8_1.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX8_1.requiredConcepts,
          },
        },
        {
          id: 'en-t-u4-l2-s3-ex8-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l2-ex8-2',
            localExactMode: 'english',
            prompt: 'Ex 8 (2): Write a meaningful sentence: I / like / pizza / while / My brother / pasta.',
            placeholder: 'Write the full sentence...',
            hint: 'Keep subject-verb agreement in the second clause (third-person singular -s) to compare two tastes.',
            modelAnswer: EN_U4_L2_RUBRIC_EX8_2.modelAnswer,
            localRequiredKeywords: EN_U4_L2_RUBRIC_EX8_2.requiredConcepts,
          },
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Lesson 3: Balancing Screen Time (p. 64)
// ---------------------------------------------------------------------------

export const ENGLISH_U4_LESSON_3: LessonPack = {
  id: 'en-p3t1-u4-l3',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u4',
  order: 22,
  title: 'Lesson 3: Balancing Screen Time',
  subtitle: 'قراءة خطة خفض وقت الهاتف من ٦ ساعات إلى ساعة واحدة يوميًا (ص ٦٤)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'english/u4/cover-u4.jpg',
  summary:
    'يقرأ المتعلم يوميات مراهق صُدم من تقرير الـ٦ ساعات اليومية، ويحلل خطته العملية للعودة إلى السيطرة على وقته (ساعة واحدة بعد المدرسة، إغلاق الإشعارات، القراءة قبل النوم).',
  objectives: [
    'يحدد سبب صدمة الكاتب وخطواته العملية لتقليل وقت الشاشة.',
    'يستنتج عكس كلمة stressed (relaxed) من السياق.',
    'يتقن مفردات shocked وrealize وnotifications وin control من القاموس الرسمي.',
  ],
  prevLessonId: 'en-p3t1-u4-l2',
  nextLessonId: 'en-p3t1-u4-l4',
  mediaAssets: ['english/u4/cover-u4.jpg'],
  flashcards: EN_U4_L3_FLASHCARDS,
  sections: [
    {
      id: 'en-p3t1-u4-l3-s1',
      title: 'مدخل الدرس وأهدافه',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-u4-l3-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Lesson 3: Balancing Screen Time',
            subtitle: 'From Six Hours a Day to Being in Control — ص ٦٤',
            badge: 'الدرس ٣ من ٦',
            durationMin: 25,
            body: 'كيف تتحوّل صدمة تقرير الهاتف اليومي (٦ ساعات!) إلى خطة واقعية تمنحنا نومًا أفضل وتركيزًا أقوى؟',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-u4-l3-s2',
      title: 'Reading & Comprehension: Balancing Screen Time (ص ٦٤)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-u4-l3-s2-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Balancing Screen Time',
            body: 'Last weekend, I checked my screen time report.\n\nI was **shocked**—I used my phone for almost **six hours** each day! I didn’t **realize** how often I picked it up. I want to make a change.\n\nThis week, I made a new plan. I will only use my phone for **one hour** after school. I will turn off social media **notifications** and keep my phone away when I study. Before bedtime, I will read a book or write in my journal. I also plan to spend more time outside and meet my friends in person.\n\nI hope this plan helps me sleep better, feel less stressed, and have more time for fun activities. I know it won’t be easy, but I want to feel more **in control** of my time. Little by little, I believe I can improve.',
          },
        },
        {
          id: 'en-t-u4-l3-s2-fc',
          type: 'flashcards',
          data: {
            dir: 'auto',
            heading: 'Unit 4 · Lesson 3 Official Glossary Flashcards',
            cards: EN_U4_L3_FLASHCARDS.map((fc) => ({
              id: fc.id,
              front: fc.termEn,
              back: `${fc.termAr} — ${fc.definition}`,
              example: fc.example,
            })),
          },
        },
        // Inline MCQ key sequence continues: a, d, b, c
        {
          id: 'en-t-u4-l3-s2-mcq1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L3 · Ex (a) 1 · ص ٦٤',
            question: '1. Last weekend, the writer was surprised because he/she .....',
            options: [
              { id: 'a', text: 'used their phone for six hours a day', isCorrect: true, feedback: 'ممتاز! صُدم الكاتب حين وجد في التقرير أنه يستخدم هاتفه ست ساعات يوميًا تقريبًا.' },
              { id: 'b', text: 'lost their phone while they were at school', isCorrect: false, feedback: 'غير صحيح؛ لم يفقد الكاتب هاتفه بل فحص تقرير الاستخدام اليومي عليه.' },
              { id: 'c', text: 'watched a movie for six hours', isCorrect: false, feedback: 'غير صحيح؛ الست ساعات كانت إجمالي استخدام الهاتف يوميًا لا فيلمًا واحدًا.' },
              { id: 'd', text: 'had no internet connection', isCorrect: false, feedback: 'غير صحيح؛ لم يذكر النص انقطاع الاتصال بالإنترنت مطلقًا.' },
            ],
            explanation: 'جاء في الفقرة الثانية من النص (ص ٦٤): "I was shocked—I used my phone for almost six hours each day!"',
          },
        },
        {
          id: 'en-t-u4-l3-s2-mcq2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L3 · Ex (a) 2 · ص ٦٤',
            question: '2. To focus better while studying, the writer decided to .....',
            options: [
              { id: 'a', text: 'listen to music before bedtime', isCorrect: false, feedback: 'غير صحيح؛ لم يخطط للاستماع إلى الموسيقى بل للقراءة أو الكتابة في يومياته.' },
              { id: 'b', text: 'keep their phone nearby', isCorrect: false, feedback: 'غير صحيح؛ على العكس، قرر الكاتب إبعاد الهاتف تمامًا أثناء المذاكرة.' },
              { id: 'c', text: 'text friends during breaks', isCorrect: false, feedback: 'غير صحيح؛ بل خطط الكاتب للقاء أصدقائه شخصيًا خارج الشاشات.' },
              { id: 'd', text: 'turn off social media notifications', isCorrect: true, feedback: 'أحسنت! هذا ما ذكرته الفقرة الثالثة حرفيًا لتقليل التشتت وقت الدراسة.' },
            ],
            explanation: 'ورد في خطة الكاتب (ص ٦٤): "I will turn off social media notifications and keep my phone away when I study."',
          },
        },
        {
          id: 'en-t-u4-l3-s2-mcq3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L3 · Ex (a) 3 · ص ٦٤',
            question: '3. In the evening, the writer plans to .....',
            options: [
              { id: 'a', text: 'play games online', isCorrect: false, feedback: 'غير صحيح؛ قرر الكاتب تقليل وقت الهاتف إلى ساعة واحدة بعد المدرسة لا اللعب مساءً.' },
              { id: 'b', text: 'read a book', isCorrect: true, feedback: 'صحيح تمامًا! قال الكاتب إنه سيقرأ كتابًا أو يكتب في يومياته قبل موعد النوم.' },
              { id: 'c', text: 'call friends', isCorrect: false, feedback: 'غير صحيح؛ يخطط لمقابلة الأصدقاء وجهًا لوجه وليس لإجراء مكالمات مساءً.' },
              { id: 'd', text: 'watch TV', isCorrect: false, feedback: 'غير صحيح؛ لم ترد مشاهدة التلفاز ضمن خطته المسائية في النص.' },
            ],
            explanation: 'ينص النص (ص ٦٤): "Before bedtime, I will read a book or write in my journal."',
          },
        },
        {
          id: 'en-t-u4-l3-s2-mcq4',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Unit 4 · L3 · Ex (a) 4 · ص ٦٤',
            question: '4. The word "stressed" is the opposite of "....." .',
            options: [
              { id: 'a', text: 'worried', isCorrect: false, feedback: 'غير صحيح؛ worried مرادفة لكلمة stressed وليست عكسها.' },
              { id: 'b', text: 'angry', isCorrect: false, feedback: 'غير صحيح؛ angry تعبّر عن الغضب وليست مضاد التوتر والقلق.' },
              { id: 'c', text: 'relaxed', isCorrect: true, feedback: 'ممتاز! relaxed (مسترخٍ وهادئ) هي العكس الدقيق لكلمة stressed (متوتر).' },
              { id: 'd', text: 'nervous', isCorrect: false, feedback: 'غير صحيح؛ nervous مرادفة لكلمة stressed في تعريف القاموس.' },
            ],
            explanation: 'تعريف stressed الرسمي هو القلق والتوتر، وعكسه الصحيح هو relaxed (هادئ ومسترخٍ).',
          },
        },
        {
          id: 'en-t-u4-l3-s2-q5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l3-read-5',
            localExactMode: 'english',
            prompt: 'Ex (b) 5: Why does the writer want to change their phone habits?',
            placeholder: 'Write one clear sentence from the last paragraph...',
            hint: 'Look at the final paragraph for the benefits the author hopes to gain from the new plan.',
            modelAnswer: EN_U4_L3_RUBRIC_Q5.modelAnswer,
            localRequiredKeywords: EN_U4_L3_RUBRIC_Q5.requiredConcepts,
            localForbiddenKeywords: EN_U4_L3_RUBRIC_Q5.forbiddenConcepts,
          },
        },
        {
          id: 'en-t-u4-l3-s2-q6',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-u4-l3-read-6',
            localExactMode: 'english',
            prompt: 'Ex (b) 6: What new screen-time plan did the writer make for this week?',
            placeholder: 'Mention the daily time limit and at least one other step...',
            hint: 'Summarize at least two concrete steps from paragraph 3 of the weekly reflection.',
            modelAnswer: EN_U4_L3_RUBRIC_Q6.modelAnswer,
            localRequiredKeywords: EN_U4_L3_RUBRIC_Q6.requiredConcepts,
          },
        },
      ],
    },
  ],
};
