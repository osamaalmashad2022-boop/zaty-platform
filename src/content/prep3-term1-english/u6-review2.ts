import type { LessonPack, QuestionRubric } from '@/types/curriculum';

// ---------------------------------------------------------------------------
// Review 2 Rubrics (Units 4–6 + Story Ch. 4–6 Consolidation, pp. 100–102, 107)
// ---------------------------------------------------------------------------

export const EN_REV2_RUBRIC_L1_DLG1: QuestionRubric = {
  questionId: 'en-q-rev2-l1-dlg-1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev2-l1',
  sectionId: 'en-p3t1-rev2-l1-s2',
  prompt: 'Ex 2 (1) [Sandy & Basma]: "Hi Basma, I heard you are working on a technology project with your group." — Basma: "....."',
  modelAnswer: 'Yes, we are! It is really exciting.',
  requiredConcepts: [
    'yes|sure|right|true',
    'we are|working on|project|exciting|interesting|great',
  ],
  acceptedFormulas: [
    'Yes, we are.',
    'Yes, that is right! We are working on an interesting project.',
  ],
  commonMisconceptions: [
    'Saying Basma denied working on any project before describing her eco-friendly fertilizers.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV2_RUBRIC_L1_DLG2: QuestionRubric = {
  questionId: 'en-q-rev2-l1-dlg-2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev2-l1',
  sectionId: 'en-p3t1-rev2-l1-s2',
  prompt: 'Ex 2 (2) [Sandy & Basma]: "Isn\'t that a distraction?" — Basma: "..... I have set a schedule."',
  modelAnswer: 'Not really, because I manage my screen time.',
  requiredConcepts: ['not really|no|not at all|do not let|never'],
  acceptedFormulas: [
    'Not really, because I control my phone use.',
    'No, not at all.',
  ],
  commonMisconceptions: [
    'Saying "Yes, it ruins everything" right before Basma explains she set a schedule.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV2_RUBRIC_L1_DLG3: QuestionRubric = {
  questionId: 'en-q-rev2-l1-dlg-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev2-l1',
  sectionId: 'en-p3t1-rev2-l1-s2',
  prompt: 'Ex 2 (3) [Sandy & Basma]: Sandy asks: "A schedule? ..... ?" — Basma: "Yes, it is important because it would help me stay more focused."',
  modelAnswer: 'Is setting a schedule important for your project?',
  requiredConcepts: [
    '^is it|^is that|^is a|^is the|^is your|^is setting|^is having|^is following|^is making|^does it|^does a|^does the|^does setting|^would it|^will it|^can it|^a schedule is it|^a schedule is that|^a schedule is the|^a schedule is your|^a schedule is a|^a schedule does it|^a schedule would it|^a schedule will it|^a schedule can it',
    'important|helpful|help|focused',
  ],
  forbiddenConcepts: ['^why|^what|^when|^where|^how'],
  acceptedFormulas: [
    'Is that important?',
    'Is it important to follow a schedule?',
  ],
  commonMisconceptions: [
    'Writing a Wh-question when Basma answers starting with "Yes, it is important...".',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV2_RUBRIC_L1_READ3: QuestionRubric = {
  questionId: 'en-q-rev2-l1-read-3',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev2-l1',
  sectionId: 'en-p3t1-rev2-l1-s2',
  prompt: 'Ex 3b (3): What opportunities does technology provide for students according to the passage?',
  modelAnswer:
    'Technology lets students access huge amounts of information instantly, collaborate with students around the world, and develop valuable digital skills.',
  requiredConcepts: [
    'information|access',
    'collaborate|world|digital skills|skills',
  ],
  acceptedFormulas: [
    'It lets them access information instantly, collaborate globally, and develop digital skills.',
  ],
  commonMisconceptions: [
    'Mentioning only social media scrolling instead of the three learning opportunities in paragraph 3.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV2_RUBRIC_L1_READ4: QuestionRubric = {
  questionId: 'en-q-rev2-l1-read-4',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev2-l1',
  sectionId: 'en-p3t1-rev2-l1-s2',
  prompt: 'Ex 3b (4): How might teenagers feel when they spend too much time on screens? Why?',
  modelAnswer:
    'They might feel tired, stressed, or unfocused because too much screen time harms mental health and sleep routines and keeps them away from real-life activities.',
  requiredConcepts: [
    'tired|stressed|unfocused|sad|unhealthy|anxious|lonely',
    'mental health|sleep|real-life|activities|screen time|negatively',
  ],
  forbiddenConcepts: [
    'feel healthier|feels healthier|healthier|more energetic|feel energetic|feels energetic|improve mental health|improves mental health',
  ],
  acceptedFormulas: [
    'They may feel tired or stressed because too much screen time harms sleep routines and mental health.',
  ],
  commonMisconceptions: [
    'Claiming extra screen hours make teenagers feel healthier and more energetic.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV2_RUBRIC_L1_READ5: QuestionRubric = {
  questionId: 'en-q-rev2-l1-read-5',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev2-l1',
  sectionId: 'en-p3t1-rev2-l1-s2',
  prompt: 'Ex 3b (5): What do you think will happen if learners do not learn to control their technology use?',
  modelAnswer:
    'Technology will control them, leading to poor school results, weak focus, health problems, and missing real-life activities.',
  requiredConcepts: [
    'low|lower|bad|badly|worse|poor|weak|lose|harm|hurt|waste|fail|cause|miss|missing|less|addicted|addiction|negative|negatively|problem|problems|suffer|drop',
    'school results|grades|health|focus|sleep|mental|real-life|activities|time|studies',
  ],
  forbiddenConcepts: [
    'nothing bad|no harm|automatically improves|nothing will happen|improves grades',
  ],
  acceptedFormulas: [
    'It will lower their school results and cause health problems.',
  ],
  commonMisconceptions: [
    'Saying uncontrolled technology automatically improves grades and sleep.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV2_RUBRIC_STORY_A1: QuestionRubric = {
  questionId: 'en-q-rev2-story-a1',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev2-l1',
  sectionId: 'en-p3t1-rev2-l1-s4',
  prompt: 'The Story 3A (1): What happens when a leader makes people feel confident and important?',
  modelAnswer:
    'They feel valued, believe in their special talents, trust the team, and work together with determination to make big changes.',
  requiredConcepts: [
    'feel|believe|share|work together|trust',
    'talents|valued|special|solve|changes|themselves|team|confident|important',
  ],
  acceptedFormulas: [
    'They share their special talents, trust each other, and work together to solve problems.',
  ],
  commonMisconceptions: [
    'Saying teammates quit or stop helping when a leader encourages them.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV2_RUBRIC_STORY_A2: QuestionRubric = {
  questionId: 'en-q-rev2-story-a2',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev2-l1',
  sectionId: 'en-p3t1-rev2-l1-s4',
  prompt: 'The Story 3A (2): What did Zeina understand about being honest as a leader?',
  modelAnswer:
    'Zeina understood that being honest with others and yourself about feelings and limits builds trust and makes you a real, stronger leader.',
  requiredConcepts: [
    'honest|honesty',
    'limits|feelings|trust|better leader|real leader|stronger leader',
  ],
  acceptedFormulas: [
    'She understood that being honest about her limits helps people trust her and makes her a better leader.',
  ],
  commonMisconceptions: [
    'Saying leaders should pretend to be perfect and hide mistakes.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'englishGrammar',
};

export const EN_REV2_RUBRIC_STORY_ESSAY: QuestionRubric = {
  questionId: 'en-q-rev2-story',
  courseId: 'prep3-term1-english',
  lessonId: 'en-p3t1-rev2-l1',
  sectionId: 'en-p3t1-rev2-l1-s4',
  prompt:
    'Ex 4 (100–110 words): Write a short story on "A Short Story: The Day I Learned to Balance Technology and Life".',
  modelAnswer:
    'The Day I Learned to Balance Technology and Life. Last month, I spent six hours daily scrolling through videos on my phone, so I felt tired and my grades dropped. First, I felt shocked when I checked my weekly screen report. Next, my teacher told me that I must set clear limits and balance digital study with real-life activities. Then, I created a simple schedule: one hour for entertainment after homework, and thirty minutes for basketball and reading stories outside. Finally, after two weeks, I slept better, stayed focused in class, and felt proud and in control. Balance helped technology serve my life wisely.',
  requiredConcepts: [
    'technology|phone|screen|screens|notifications',
    'balance|control|limit|limits|schedule|habits',
    'first|next|then|after that|finally|last|one day',
    'study|homework|reading|sports|basketball|friends|family|real-life|sleep|focused',
    'learned|lesson|moral|proud|better|wisely',
  ],
  commonMisconceptions: [
    'Writing fewer than 85 words or writing an abstract essay without narrative sequence and a balancing lesson.',
  ],
  gradeLevel: 'prep3',
  gradingPolicy: 'essay',
};

export const EN_REV2_RUBRICS: Record<string, QuestionRubric> = {
  [EN_REV2_RUBRIC_L1_DLG1.questionId]: EN_REV2_RUBRIC_L1_DLG1,
  [EN_REV2_RUBRIC_L1_DLG2.questionId]: EN_REV2_RUBRIC_L1_DLG2,
  [EN_REV2_RUBRIC_L1_DLG3.questionId]: EN_REV2_RUBRIC_L1_DLG3,
  [EN_REV2_RUBRIC_L1_READ3.questionId]: EN_REV2_RUBRIC_L1_READ3,
  [EN_REV2_RUBRIC_L1_READ4.questionId]: EN_REV2_RUBRIC_L1_READ4,
  [EN_REV2_RUBRIC_L1_READ5.questionId]: EN_REV2_RUBRIC_L1_READ5,
  [EN_REV2_RUBRIC_STORY_A1.questionId]: EN_REV2_RUBRIC_STORY_A1,
  [EN_REV2_RUBRIC_STORY_A2.questionId]: EN_REV2_RUBRIC_STORY_A2,
  [EN_REV2_RUBRIC_STORY_ESSAY.questionId]: EN_REV2_RUBRIC_STORY_ESSAY,
};

// ---------------------------------------------------------------------------
// Review 2 Consolidation Lesson (pp. 100–102, Audioscript p. 107)
// ---------------------------------------------------------------------------

export const ENGLISH_REV2_LESSON: LessonPack = {
  id: 'en-p3t1-rev2-l1',
  courseId: 'prep3-term1-english',
  unitId: 'en-p3t1-u6',
  order: 38,
  title: 'Review 2: Units 4–6 & Story Ch. 4–6',
  subtitle: 'مراجعة شاملة للوحدات ٤–٦ · جدول سارة وأحمد (ص ١٠٧) · حوار ساندي وبسمة · التكنولوجيا والمراهقون · القصة ٤–٦ وقصة توازن التكنولوجيا',
  durationMin: 45,
  contentVersion: 1,
  coverImage: 'english/u6/cover-u6.jpg',
  summary:
    'مراجعة ختامية شاملة للوحدات ٤–٦ وفصول القصة ٤–٦، تشمل نصَي الاستماع الرسميين (خطة سارة وخطة أحمد)، وحوار ساندي وبسمة عن الأسمدة الصديقة للبيئة، وقراءة التكنولوجيا والمراهقين، وتطبيقات un- و-ful وmust، وكتابة قصة ١٠٠–١١٠ كلمة.',
  objectives: [
    'يستوعب نصوص الاستماع الرسمية لجدولي سارة وأحمد (ص ١٠٧) وحوار ساندي وبسمة عن المشروع الزراعي.',
    'يحلل موازنات التكنولوجيا والحياة في نص قراءة المراهقين والشاشات ويوظف must والسوابق واللواحق (un-, -ful).',
    'يراجع فصول القصة ٤–٦ ويكتب قصة سردية (١٠٠–١١٠ كلمة) بعنوان "The Day I Learned to Balance Technology and Life".',
  ],
  prevLessonId: 'en-p3t1-u6-l6',
  nextLessonId: undefined,
  mediaAssets: [
    'english/u6/cover-u6.jpg',
    'english/u6/audio-rev2-l1-sarah.mp3',
    'english/u6/audio-rev2-l1-sarah.vtt',
    'english/u6/audio-rev2-l1-ahmed.mp3',
    'english/u6/audio-rev2-l1-ahmed.vtt',
  ],
  flashcards: [],
  sections: [
    {
      id: 'en-p3t1-rev2-l1-s1',
      title: 'مدخل المراجعة الثانية وبناء الكلمات (un- / -ful)',
      kind: 'intro',
      tiles: [
        {
          id: 'en-t-rev2-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'Review 2: Units 4–6 Consolidation',
            subtitle: 'Screen Time · Design Thinking · Stories · Story Ch. 4–6 (pp. 100–102, 107)',
            badge: 'مراجعة ٢ (الختام)',
            durationMin: 45,
            body: 'محطة الختام الكبرى للمنهج! نراجع معًا قواعد الوحدات ٤–٦ (Modals، Sequence Adverbs، Imperatives، Reported Speech) وتدريبات القراءة والاستماع والقصة كاملةً.',
          },
        },
        {
          id: 'en-t-rev2-s1-affix',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'tip',
            heading: 'Word-Building Tip — Prefix "un-" & Suffix "-ful" (pp. 101–102)',
            body: '- **Prefix un-** (means *not* / *opposite*): *un + fair* -> **unfair** (not treating people equally) · *un + safe* -> **unsafe**.\n- **Suffix -ful** (means *full of*): *help + ful* -> **helpful** (full of help) · *care + ful* -> **careful** · *meaning + ful* -> **meaningful**.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-rev2-l1-s2',
      title: 'Review 2 · Lesson 1: Sarah Listening, Sandy & Basma Dialog, & Reading (ص ١٠٠–١٠١، ١٠٧)',
      kind: 'concept',
      tiles: [
        {
          id: 'en-t-rev2-s2-audio-sarah',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: "Review 2 Lesson 1 Ex 1 — Sarah's Phone Balance Plan (0:25)",
            src: 'english/u6/audio-rev2-l1-sarah.mp3',
            vttSrc: 'english/u6/audio-rev2-l1-sarah.vtt',
            poster: 'english/u6/cover-u6.jpg',
            durationSec: 25,
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              'Sarah spends six hours daily on her phone watching videos and playing games. Her grades have dropped, and she feels tired often. Her teacher suggests setting limits and balancing screen time with reading and sports. Sarah decides to use her phone only for one hour on weekdays and two hours on weekends. She plans to join the school library and play basketball after school.',
          },
        },
        {
          id: 'en-t-rev2-s2-aud-sarah',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'نص الاستماع الرسمي (١) — Sarah’s Phone Balance Plan (p. 107)',
            openMode: 'multiple',
            items: [
              {
                id: 'rev2-aud-sarah',
                title: 'Lesson 1 Ex 1 — Listen: Sarah’s Daily Schedule (Audioscript p. 107)',
                body: 'Sarah spends **six hours** daily on her phone watching videos and playing games. Her grades have dropped, and she feels tired often. Her teacher suggests **setting limits and balancing screen time** with reading and sports. Sarah decides to use her phone only for **one hour on weekdays** and **two hours on weekends**. She plans to **join the school library and play basketball** after school.',
              },
            ],
          },
        },
        // Inline MCQ key sequence continues: d, c, a
        {
          id: 'en-t-rev2-s2-ex1-1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 2 · L1 Ex 1 (1) · ص ١٠٠',
            question: 'Ex 1 (1): Sarah spends ..... on her phone daily.',
            options: [
              { id: 'a', text: '4 minutes', isCorrect: false, feedback: 'غير صحيح؛ لم تذكر قطعة الاستماع ٤ دقائق بل ست ساعات يوميًا قبل التعديل.' },
              { id: 'b', text: '60 minutes', isCorrect: false, feedback: 'غير صحيح؛ ساعة واحدة (60 minutes) هو الحد الجديد الذي قررته لأيام الدراسة فقط.' },
              { id: 'c', text: '10 hours', isCorrect: false, feedback: 'غير صحيح؛ العدد المذكور في النص هو ست ساعات لا عشر ساعات.' },
              { id: 'd', text: '6 hours', isCorrect: true, feedback: 'ممتاز! تبدأ قطعة الاستماع ص ١٠٧ بـ "Sarah spends six hours daily on her phone...".' },
            ],
            explanation: 'نص الاستماع ص ١٠٧: تقضي سارة ست ساعات يوميًا على هاتفها في الفيديوهات والألعاب.',
          },
        },
        {
          id: 'en-t-rev2-s2-ex1-2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 2 · L1 Ex 1 (2) · ص ١٠٠',
            question: "Ex 1 (2): What does Sarah's teacher suggest?",
            options: [
              { id: 'a', text: 'Using her phone only for one hour', isCorrect: false, feedback: 'غير صحيح؛ استخدام الساعة الواحدة في أيام الدراسة كان قرار سارة نفسها بعد النصيحة.' },
              { id: 'b', text: 'Stopping using technology', isCorrect: false, feedback: 'غير صحيح؛ لم يطلب المعلم المنع التام بل وضع حدود وموازنة الأنشطة.' },
              { id: 'c', text: 'Setting limits and balance activities', isCorrect: true, feedback: 'صحيح تمامًا! اقترح معلمها وضع حدود وموازنة وقت الشاشة بالقراءة والرياضة.' },
              { id: 'd', text: 'Playing more games', isCorrect: false, feedback: 'غير صحيح؛ الألعاب الزائدة كانت سبب تعبها وتراجع درجاتها.' },
            ],
            explanation: 'النص ص ١٠٧: "Her teacher suggests setting limits and balancing screen time with reading and sports."',
          },
        },
        {
          id: 'en-t-rev2-s2-ex1-3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 2 · L1 Ex 1 (3) · ص ١٠٠',
            question: 'Ex 1 (3): What activities does Sarah plan to do?',
            options: [
              { id: 'a', text: 'Join the library and play basketball', isCorrect: true, feedback: 'أحسنت! خطّطت سارة للانضمام إلى مكتبة المدرسة ولعب كرة السلة بعد الدوام.' },
              { id: 'b', text: 'Only watch movies', isCorrect: false, feedback: 'غير صحيح؛ مشاهدة الأفلام فقط لا تحقّق التوازن الحركي والقرائي.' },
              { id: 'c', text: 'Buy new games till feeling tired', isCorrect: false, feedback: 'غير صحيح؛ بل سعت لتقليل الألعاب والتغلب على الإرهاق.' },
              { id: 'd', text: 'Sleep more and eat less', isCorrect: false, feedback: 'غير صحيح؛ لم يرد ذلك في خطة سارة المكتبية والرياضية.' },
            ],
            explanation: 'النص ص ١٠٧: "She plans to join the school library and play basketball after school."',
          },
        },
        {
          id: 'en-t-rev2-s2-dlg-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Ex 2 — Finish the Dialog: Sandy & Basma (School Technology Project, p. 100)',
            body: '**Sandy:** Hi Basma, I heard you’re working on a technology project with your group.\n**Basma:** **(1) ..... .**\n**Sandy:** That sounds interesting! What exactly are you creating?\n**Basma:** We’re designing **eco-friendly fertilizers** for modern agriculture.\n**Sandy:** Wow, that’s really practical! But I noticed you’re always on your phone. Isn’t that a distraction?\n**Basma:** **(2) ..... .** I’ve set a schedule.\n**Sandy:** A schedule? **(3) ..... ?**\n**Basma:** Yes, it’s important because it would help me stay more focused.',
          },
        },
        {
          id: 'en-t-rev2-s2-dlg-1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev2-l1-dlg-1',
            localExactMode: 'english',
            prompt: 'Dialog Blank (1): Respond naturally as Basma confirming the group project.',
            placeholder: 'Confirm warmly as Basma...',
            hint: 'Confirm warmly that your team is building something new and engaging.',
            modelAnswer: EN_REV2_RUBRIC_L1_DLG1.modelAnswer,
            localRequiredKeywords: EN_REV2_RUBRIC_L1_DLG1.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev2-s2-dlg-2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev2-l1-dlg-2',
            localExactMode: 'english',
            prompt: 'Dialog Blank (2): Deny that the phone stops you from working before "I have set a schedule."',
            placeholder: 'Write a short negative reply and reason...',
            hint: 'Start with a polite negative reply explaining how you manage your time.',
            modelAnswer: EN_REV2_RUBRIC_L1_DLG2.modelAnswer,
            localRequiredKeywords: EN_REV2_RUBRIC_L1_DLG2.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev2-s2-dlg-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev2-l1-dlg-3',
            localExactMode: 'english',
            prompt: 'Dialog Blank (3): Ask a Yes/No question before Basma replies, "Yes, it is important because it would help me stay more focused."',
            placeholder: 'Write Sandy Yes/No question...',
            hint: 'Turn Basma’s main adjective into a Yes/No question starting with a linking verb...',
            modelAnswer: EN_REV2_RUBRIC_L1_DLG3.modelAnswer,
            localRequiredKeywords: EN_REV2_RUBRIC_L1_DLG3.requiredConcepts,
            localForbiddenKeywords: EN_REV2_RUBRIC_L1_DLG3.forbiddenConcepts,
          },
        },
        {
          id: 'en-t-rev2-s2-dlg-key',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'Check Suggested Answers — Sandy & Basma Dialog (تحقق ذاتي ص ١٠٠)',
            openMode: 'single',
            items: [
              {
                id: 'rev2-dlg-key',
                title: 'اقرأ الحوار مكتملًا بعد إتمام إجاباتك',
                body: '**(1)** Yes, we are! / Yes, that’s right, and it is really exciting.\n**(2)** Not really, because I manage my screen time well.\n**(3)** Is setting a schedule important for your project?',
              },
            ],
          },
        },
        {
          id: 'en-t-rev2-s2-read-text',
          type: 'richText',
          data: {
            dir: 'ltr',
            variant: 'default',
            heading: 'Ex 3 — Reading Passage: Teens and Digital Technology (pp. 100–101)',
            body: 'Today’s teenagers are growing up in a world controlled by screens and digital technology. While this modern technology offers many benefits, it also presents significant challenges. Students spend hours scrolling through social media, often losing focus on their studies and physical activities.\n\nExperts warn that too much screen time can negatively impact mental health and sleep routines. Many teenagers spend so much time on their phones or computers that they forget to take part in real-life activities around them. This can cause health problems and lower their school results.\n\nHowever, technology also provides opportunities for learning and creativity. Students can access huge amounts of information instantly, collaborate with students around the world, and develop valuable digital skills. The key is learning to control technology rather than letting it control you.',
          },
        },
        // Inline MCQ key sequence continues: b, d
        {
          id: 'en-t-rev2-s2-ex3-1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 2 · L1 Ex 3a (1) · ص ١٠١',
            question: 'Ex 3a (1): What is the main idea of the passage?',
            options: [
              { id: 'a', text: 'Technology should be banned in schools completely.', isCorrect: false, feedback: 'غير صحيح؛ يذكر النص فرص التعلم والإبداع ولا يدعو لحظره نهائيًا.' },
              { id: 'b', text: 'Digital technology has both positive and negative effects on teenagers.', isCorrect: true, feedback: 'ممتاز! عرض النص الفوائد والتحديات معًا ودعا إلى التحكم في التكنولوجيا.' },
              { id: 'c', text: 'Parents should control all their children’s online activities.', isCorrect: false, feedback: 'غير صحيح؛ تؤكد الخاتمة أن المراهقين أنفسهم يتعلمون التحكم في التكنولوجيا.' },
              { id: 'd', text: 'Students should only use old learning methods.', isCorrect: false, feedback: 'غير صحيح؛ أشاد النص بتطوير المهارات الرقمية والتعاون العالمي.' },
            ],
            explanation: 'تستعرض القطعة (ص ١٠٠–١٠١) وجهي التكنولوجيا: التحديات الصحية والدراسية مقابل فرص التعلّم والإبداع.',
          },
        },
        {
          id: 'en-t-rev2-s2-ex3-2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 2 · L1 Ex 3a (2) · ص ١٠١',
            question: 'Ex 3a (2): According to the passage, what do experts warn about too much screen time?',
            options: [
              { id: 'a', text: 'It improves mental health and sleep routines.', isCorrect: false, feedback: 'غير صحيح؛ ذكرت الفقرة الثانية أن الإفراط يؤثر سلبًا لا إيجابًا.' },
              { id: 'b', text: 'It has no effect on students’ academic performance.', isCorrect: false, feedback: 'غير صحيح؛ نصّت الجملة الأخيرة في الفقرة الثانية على أنها تخفض نتائجهم الدراسية.' },
              { id: 'c', text: 'It helps students focus better on their studies.', isCorrect: false, feedback: 'غير صحيح؛ يؤدي التصفح الطويل إلى فقدان التركيز في الدراسة والرياضة.' },
              { id: 'd', text: 'It can negatively impact mental health and sleep routines.', isCorrect: true, feedback: 'صحيح تمامًا! هذه هي العبارة الحرفية في مطلع الفقرة الثانية ص ١٠١.' },
            ],
            explanation: 'الفقرة الثانية ص ١٠١: يحذّر الخبراء من الأثر السلبي لفرط الشاشات على الصحة النفسية والنوم.',
          },
        },
        {
          id: 'en-t-rev2-s2-ex3-3',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev2-l1-read-3',
            localExactMode: 'english',
            prompt: 'Ex 3b (3): What opportunities does technology provide for students according to the passage?',
            placeholder: 'Mention three benefits from paragraph 3...',
            hint: 'Look at paragraph 3 for quick knowledge lookup, global teamwork, and tech abilities.',
            modelAnswer: EN_REV2_RUBRIC_L1_READ3.modelAnswer,
            localRequiredKeywords: EN_REV2_RUBRIC_L1_READ3.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev2-s2-ex3-4',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev2-l1-read-4',
            localExactMode: 'english',
            prompt: 'Ex 3b (4): How might teenagers feel when they spend too much time on screens? Why?',
            placeholder: 'Explain the feeling/impact and its cause from paragraph 2...',
            hint: 'Check paragraph 2 for the impact on rest, mood, and offline participation.',
            modelAnswer: EN_REV2_RUBRIC_L1_READ4.modelAnswer,
            localRequiredKeywords: EN_REV2_RUBRIC_L1_READ4.requiredConcepts,
            localForbiddenKeywords: EN_REV2_RUBRIC_L1_READ4.forbiddenConcepts,
          },
        },
        {
          id: 'en-t-rev2-s2-ex3-5',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev2-l1-read-5',
            localExactMode: 'english',
            prompt: 'Ex 3b (5): What do you think will happen if students do not learn to control their technology use?',
            placeholder: 'Describe what happens to their marks and body...',
            hint: 'Use ideas from paragraphs 2 and 3 about marks, rest, and daily life.',
            modelAnswer: EN_REV2_RUBRIC_L1_READ5.modelAnswer,
            localRequiredKeywords: EN_REV2_RUBRIC_L1_READ5.requiredConcepts,
            localForbiddenKeywords: EN_REV2_RUBRIC_L1_READ5.forbiddenConcepts,
          },
        },
      ],
    },
    {
      id: 'en-p3t1-rev2-l1-s3',
      title: 'Review 2 · Lesson 2: Ahmed Study Plan, Vocabulary & Modals (ص ١٠١–١٠٢، ١٠٧)',
      kind: 'activity',
      tiles: [
        {
          id: 'en-t-rev2-s3-audio-ahmed',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: "Review 2 Lesson 2 Ex 1 — Ahmed's Weekly Study Plan (0:27)",
            src: 'english/u6/audio-rev2-l1-ahmed.mp3',
            vttSrc: 'english/u6/audio-rev2-l1-ahmed.vtt',
            poster: 'english/u6/cover-u6.jpg',
            durationSec: 27,
            captionLang: 'en',
            captionLabel: 'English Captions',
            dir: 'ltr',
            transcript:
              'Ahmed wants to improve his study habits. He thinks carefully about his goals and creates a weekly schedule. He plans to study math for two hours, read English books for one hour, and exercise for thirty minutes daily. Ahmed believes good planning helps him stay focused and reduces stress. He writes down his tasks and checks them when completed. This method makes him feel proud and confident about his progress.',
          },
        },
        {
          id: 'en-t-rev2-s3-aud-ahmed',
          type: 'accordion',
          data: {
            dir: 'auto',
            heading: 'نص الاستماع الرسمي (٢) — Ahmed’s Weekly Study Plan (p. 107)',
            openMode: 'multiple',
            items: [
              {
                id: 'rev2-aud-ahmed',
                title: 'Lesson 2 Ex 1 — Listen: Ahmed’s Daily Study Plan (Audioscript p. 107)',
                body: 'Ahmed wants to improve his study habits. He thinks carefully about his goals and creates a weekly schedule. He plans to study **math for two hours**, **read English books for one hour**, and **exercise for thirty minutes daily**. Ahmed believes good planning helps him stay focused and **reduces stress**. He writes down his tasks and checks them when completed. This method makes him feel **proud and confident** about his progress.',
              },
            ],
          },
        },
        {
          id: 'en-t-rev2-s3-tf',
          type: 'sortingBuckets',
          trackProgress: true,
          data: {
            dir: 'ltr',
            prompt: 'Lesson 2 Ex 1 (p. 101): Sort each statement about Ahmed’s schedule into True (T) or False (F).',
            buckets: [
              { id: 'true', label: 'True (T)' },
              { id: 'false', label: 'False (F)' },
            ],
            items: [
              { id: 'rev2-tf1', text: '1. Ahmed wants to improve his study habits.', bucketId: 'true' },
              { id: 'rev2-tf2', text: '2. Ahmed plans to study math for three hours daily.', bucketId: 'false' },
              { id: 'rev2-tf3', text: '3. Ahmed believes good planning increases his stress.', bucketId: 'false' },
              { id: 'rev2-tf4', text: '4. Ahmed writes down his tasks and checks them off.', bucketId: 'true' },
              { id: 'rev2-tf5', text: '5. Ahmed feels proud and confident about his progress.', bucketId: 'true' },
            ],
            feedback: {
              correct: 'ممتاز يا متعلم! التقطتَ الفخين الدقيقين: يذاكر أحمد الرياضيات ساعتين لا ثلاث ساعات، والتخطيط يقلل التوتر لا يزيده.',
              incorrect: 'راجع نص الاستماع (ص ١٠٧): يدرس أحمد الرياضيات لساعتين (two hours)، والتخطيط الجيد يقلل التوتر (reduces stress).',
            },
          },
        },
        // Inline MCQ key sequence continues: c, b, a, d, c
        {
          id: 'en-t-rev2-s3-ex2-1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 2 · L2 Ex 2 (1) · ص ١٠١',
            question: 'Ex 2 (1): Students who show great ..... can overcome difficult challenges.',
            options: [
              { id: 'a', text: 'dishonesty', isCorrect: false, feedback: 'غير صحيح؛ عدم الأمانة صفة سلبية تدمّر الثقة ولا تعين على تخطي الصعاب.' },
              { id: 'b', text: 'irresponsibility', isCorrect: false, feedback: 'غير صحيح؛ عدم المسؤولية يمنع الالتزام والمثابرة.' },
              { id: 'c', text: 'determination', isCorrect: true, feedback: 'صحيح تمامًا! الإصرار والعزيمة (determination) يساعدان على تجاوز التحديات الصعبة.' },
              { id: 'd', text: 'greed', isCorrect: false, feedback: 'غير صحيح؛ الطمع خلق مذموم رأينا عاقبته في فابلة الكلب وظله.' },
            ],
            explanation: 'السؤال ١ من التمرين ٢ ص ١٠١: الإصرار (determination) هو القدرة على الاستمرار وتجاوز الصعوبات.',
          },
        },
        {
          id: 'en-t-rev2-s3-ex2-2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 2 · L2 Ex 2 (2) · ص ١٠١',
            question: 'Ex 2 (2): The opposite of "fair" is ".....".',
            options: [
              { id: 'a', text: 'confident', isCorrect: false, feedback: 'غير صحيح؛ confident تعني واثقًا وليست عكس fair.' },
              { id: 'b', text: 'unfair', isCorrect: true, feedback: 'ممتاز! تضيف البادئة un- معنى النفي، فيصبح عكس fair هو unfair.' },
              { id: 'c', text: 'honest', isCorrect: false, feedback: 'غير صحيح؛ honest صفة إيجابية تعني صادقًا.' },
              { id: 'd', text: 'practical', isCorrect: false, feedback: 'غير صحيح؛ practical تعني عمليًا ولا تضاد fair.' },
            ],
            explanation: 'السؤال ٢ ص ١٠١: عكس كلمة fair (عادل) هو unfair بإضافة البادئة un-.',
          },
        },
        {
          id: 'en-t-rev2-s3-ex2-3',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 2 · L2 Ex 2 (3) · ص ١٠٢',
            question: 'Ex 2 (3): The suffix "-ful" in "helpful" means ".....".',
            options: [
              { id: 'a', text: 'full of', isCorrect: true, feedback: 'أحسنت! اللاحقة -ful تعني «مليء بـ» (full of) كما في helpful وmeaningful.' },
              { id: 'b', text: 'without', isCorrect: false, feedback: 'غير صحيح؛ اللاحقة التي تعني «بدون» هي -less مثل helpless.' },
              { id: 'c', text: 'not', isCorrect: false, feedback: 'غير صحيح؛ البادئات مثل un- وdis- تعني not وليست اللاحقة -ful.' },
              { id: 'd', text: 'together', isCorrect: false, feedback: 'غير صحيح؛ لا تعني اللاحقة -ful المشاركة أو معًا.' },
            ],
            explanation: 'السؤال ٣ ص ١٠٢: اللاحقة -ful تعني full of (مليء بالمساعدة / مفيد).',
          },
        },
        {
          id: 'en-t-rev2-s3-ex2-4',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 2 · L2 Ex 2 (4) · ص ١٠٢',
            question: 'Ex 2 (4): Many ..... believe that technology can improve education.',
            options: [
              { id: 'a', text: 'projects', isCorrect: false, feedback: 'غير صحيح؛ المشاريع أشياء لا تعتقد ولا تُبدي رأيًا!' },
              { id: 'b', text: 'notifications', isCorrect: false, feedback: 'غير صحيح؛ الإشعارات تنبيهات رقمية وليست عقولًا تفكر.' },
              { id: 'c', text: 'perspectives', isCorrect: false, feedback: 'غير صحيح؛ وجهات النظر أفكار وليست الأشخاص الذين يعتقدون.' },
              { id: 'd', text: 'experts', isCorrect: true, feedback: 'ممتاز! الخبراء (experts) هم الأشخاص المتخصصون أصحاب الرأي في التعليم.' },
            ],
            explanation: 'السؤال ٤ ص ١٠٢: الفعل believe يحتاج فاعلًا عاقلًا هو experts (الخبراء).',
          },
        },
        {
          id: 'en-t-rev2-s3-ex2-5',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 2 · L2 Ex 2 (5) · ص ١٠٢',
            question: 'Ex 2 (5): You ..... turn off your phone during exams.',
            options: [
              { id: 'a', text: 'can', isCorrect: false, feedback: 'غير صحيح؛ إغلاق الهاتف في الامتحان التزام واجب وليس مجرد إمكانية اختيارية.' },
              { id: 'b', text: 'shouldn’t', isCorrect: false, feedback: 'غير صحيح؛ من الخطأ ترك الهاتف مفتوحًا داخل لجنة الامتحان.' },
              { id: 'c', text: 'must', isCorrect: true, feedback: 'صحيح تمامًا! نستخدم must للتعبير عن قاعدة إلزامية صارمة وقت الامتحان.' },
              { id: 'd', text: 'mustn’t', isCorrect: false, feedback: 'غير صحيح؛ mustn’t تعكس المعنى وتمنع إغلاق الهاتف!' },
            ],
            explanation: 'السؤال ٥ ص ١٠٢: قاعدة ضرورية ملزمة للجميع أثناء الامتحانات، لذا نستخدم must.',
          },
        },
      ],
    },
    {
      id: 'en-p3t1-rev2-l1-s4',
      title: 'Review 2 · The Story (Ch. 4–6) & Final Story Writing Task (ص ١٠٢)',
      kind: 'assessment',
      tiles: [
        {
          id: 'en-t-rev2-s4-story-a1',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev2-story-a1',
            localExactMode: 'english',
            prompt: 'The Story 3A (1): What happens when a leader makes people feel confident and important?',
            placeholder: 'Explain how members react and collaborate...',
            hint: 'Recall Chapters Four and Six: how did members contribute their strengths as a group?',
            modelAnswer: EN_REV2_RUBRIC_STORY_A1.modelAnswer,
            localRequiredKeywords: EN_REV2_RUBRIC_STORY_A1.requiredConcepts,
          },
        },
        {
          id: 'en-t-rev2-s4-story-a2',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev2-story-a2',
            localExactMode: 'english',
            prompt: 'The Story 3A (2): What did Zeina understand about being honest as a leader?',
            placeholder: 'Explain what telling the truth about boundaries builds...',
            hint: 'Check Chapters Five and Six for why teammates relied on Zeina when things were hard.',
            modelAnswer: EN_REV2_RUBRIC_STORY_A2.modelAnswer,
            localRequiredKeywords: EN_REV2_RUBRIC_STORY_A2.requiredConcepts,
          },
        },
        // Inline MCQ key sequence finishes: b, a
        {
          id: 'en-t-rev2-s4-story-b1',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 2 · The Story 3B (1) · ص ١٠٢',
            question: 'The Story 3B (1): Nancy enjoyed ..... .',
            options: [
              { id: 'a', text: 'writing stories', isCorrect: false, feedback: 'غير صحيح؛ لم تذكر القصة شغف نانسي بتأليف القصص.' },
              { id: 'b', text: 'growing food', isCorrect: true, feedback: 'ممتاز! ورد في الفصل الخامس (ص ٧٨) أن نانسي اكتشفت حبها لزراعة الغذاء والزراعة.' },
              { id: 'c', text: 'drawing maps', isCorrect: false, feedback: 'غير صحيح؛ خريطة المدرسة وردت في قصة عمر وكريم بالوحدة الخامسة لا موهبة نانسي.' },
              { id: 'd', text: 'painting walls', isCorrect: false, feedback: 'غير صحيح؛ الرسم واللافتات الفنية كانت موهبة نهى وليست نانسي.' },
            ],
            explanation: 'الفصل الخامس (ص ٧٨): "Nancy discovered a love for growing food and wanted to study agriculture."',
          },
        },
        {
          id: 'en-t-rev2-s4-story-b2',
          type: 'mcqQuestion',
          trackProgress: true,
          data: {
            dir: 'ltr',
            sourceTag: 'Review 2 · The Story 3B (2) · ص ١٠٢',
            question: 'The Story 3B (2): Being ..... helped Zeina become a good leader.',
            options: [
              { id: 'a', text: 'honest', isCorrect: true, feedback: 'صحيح تمامًا! الصدق والأمانة مع النفس والفريق جعلا زينة قائدة حقيقية موثوقة.' },
              { id: 'b', text: 'strong', isCorrect: false, feedback: 'غير صحيح؛ في الاختيارات الرسمية ص ١٠٢ الصفة المقصودة للقيادة المبنية على الثقة هي honest.' },
              { id: 'c', text: 'perfect', isCorrect: false, feedback: 'غير صحيح؛ نصّ الفصل الخامس على أن زينة لم تتظاهر أبدًا بأنها مثالية (perfect).' },
              { id: 'd', text: 'strict', isCorrect: false, feedback: 'غير صحيح؛ لم تعتمد زينة على القسوة أو التشدّد بل على التعاون والاحترام.' },
            ],
            explanation: 'الفصل الخامس والسادس (ص ٧٨، ٩٢): الصدق والأمانة (honest) ساعدا زينة على كسب الثقة والقيادة.',
          },
        },
        {
          id: 'en-t-rev2-s4-essay',
          type: 'shortAnswer',
          trackProgress: true,
          data: {
            dir: 'ltr',
            questionId: 'en-q-rev2-story',
            reflectionKey: 'en-ref-rev2-story',
            localExactMode: 'essayStructure',
            minWordCount: 85,
            prompt:
              'Ex 4 (p. 102): Write from ONE HUNDRED (100) to ONE HUNDRED and TEN (110) words on: "A Short Story: The Day I Learned to Balance Technology and Life"',
            placeholder: 'Introduce the daily digital challenge, describe your step-by-step turning point, and close with a clear message...',
            hint: 'Combine Unit 4 digital routines with Unit 6 storytelling steps (Beginning, Middle, Ending, and takeaway).',
            quickChips: ['First', 'Next', 'Then', 'Finally', 'balance', 'screen time', 'schedule', 'focused', 'in control'],
            modelAnswer: EN_REV2_RUBRIC_STORY_ESSAY.modelAnswer,
            localRequiredKeywords: EN_REV2_RUBRIC_STORY_ESSAY.requiredConcepts,
            localKeywords: [
              'set limits|reduce|useful|wise|wisely',
              'tired|stress|stressed|proud|health|healthy',
            ],
          },
        },
        {
          id: 'en-t-rev2-s4-essay-check',
          type: 'checklist',
          data: {
            dir: 'ltr',
            heading: 'Self-Check Checklist — Balancing Technology Short Story (100–110 words, p. 102)',
            items: [
              { id: 'rev2-ec1', text: 'I started with a clear setting and screen-time conflict (Beginning).' },
              { id: 'rev2-ec2', text: 'I used sequence words (First, Next, Then, Finally) to describe my action plan (Middle).' },
              { id: 'rev2-ec3', text: 'I included healthy offline activities like reading, sports, or family time (Ending).' },
              { id: 'rev2-ec4', text: 'I closed with a clear lesson on balance and wrote ~100–110 words (minimum accepted: 85).' },
            ],
          },
        },
      ],
    },
  ],
};
