import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U3_L6_FLASHCARDS } from './u3-flashcards';

export const MATH_U3_L6_RUBRIC_Q21: QuestionRubric = {
  questionId: 'math-q-u3-l6-q21',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l6',
  sectionId: 'math-p3t1-u3-l6-s3',
  prompt:
    'س٢١ (كتاب الوزارة ص ٨٥): المستقيم $l_1$ يمر بـ $(-3, 0)$ و$(0, 2)$، و$l_2$ يمر بـ $(4, 0)$ والنقطة $A$ على محور $y$. إذا كان $l_1 \\perp l_2$، فأوجد ميلَي المستقيمين وإحداثيي $A$.',
  modelAnswer:
    'ميل $l_1$: $m_1 = \\frac{2 - 0}{0 - (-3)} = \\frac{2}{3}$.\nلأن $l_1 \\perp l_2$ فإن $m_2 = -\\frac{3}{2}$.\nلتكن $A(0, a)$: $\\frac{a - 0}{0 - 4} = -\\frac{3}{2} \\implies a = 6 \\implies A(0, 6)$.',
  requiredConcepts: [
    'حساب $m_1 = \\frac{2}{3}$ واستنتاج $m_2 = -\\frac{3}{2}$',
    'حساب إحداثيي $A(0, 6)$',
  ],
  acceptedFormulas: ['2/3', '-3/2', '(0,6)'],
  commonMisconceptions: ['أخذ $m_2 = \\frac{3}{2}$ دون إشارة السالب'],
  gradeLevel: 'prep3',
};

export const MATH_U3_L6_RUBRIC_Q22: QuestionRubric = {
  questionId: 'math-q-u3-l6-q22',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l6',
  sectionId: 'math-p3t1-u3-l6-s3',
  prompt:
    'س٢٢ زراعة (كتاب الوزارة ص ٨٥): حديقة رؤوسها $A(-2, 1), B(3, -3), C(5, 7), D(-3, 4)$. احسب ميلَي المسارَين $AC$ و$BD$ وأثبت تعامدهما.',
  modelAnswer:
    'ميل $AC = \\frac{7 - 1}{5 - (-2)} = \\frac{6}{7}$.\nميل $BD = \\frac{4 - (-3)}{-3 - 3} = \\frac{7}{-6} = -\\frac{7}{6}$.\nحاصل الضرب $= \\frac{6}{7} \\times (-\\frac{7}{6}) = -1 \\implies AC \\perp BD$.',
  requiredConcepts: [
    'حساب ميل $AC = \\frac{6}{7}$ وميل $BD = -\\frac{7}{6}$',
    'إثبات أن حاصل ضربهما $= -1$ إذن المساران متعامدان',
  ],
  acceptedFormulas: ['6/7', '-7/6', '-1'],
  commonMisconceptions: ['الخطأ في إشارة $5 - (-2) = 7$ أو $4 - (-3) = 7$'],
  gradeLevel: 'prep3',
};

export const MATH_U3_LESSON_6: LessonPack = {
  id: 'math-p3t1-u3-l6',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u3',
  order: 6,
  title: 'العلاقة بين ميلي المستقيمين المتوازيين والمتعامدين',
  subtitle: 'الوحدة الثالثة: الهندسة — زاوية الميل وشرطا التوازي والتعامد (كتاب الوزارة ص ٨٠–٨٥)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'math/u3/cover-u3-l6.jpg',
  summary:
    'يربط المتعلم ميل الخط المستقيم بظل زاوية ميله ($m = \\tan\\theta$)، ويستكشف عبر المحاكي التفاعلي أنواع الميل الأربعة، ويطبّق شرطَي التوازي ($m_1 = m_2$) والتعامد ($m_1 m_2 = -1$) في المسائل الهندسية.',
  objectives: [
    'حساب ميل المستقيم من نقطتين أو من ظل زاوية ميله الموجبة.',
    'التمييز بين التوازي والتعامد والتقاطع غير المتعامد عبر الميلين.',
    'إثبات وقوع نقاط على استقامة واحدة وتصنيف الأشكال الرباعية.',
  ],
  prevLessonId: 'math-p3t1-u3-l5',
  nextLessonId: 'math-p3t1-u3-l7',
  mediaAssets: [
    'math/u3/cover-u3-l6.jpg',
    'math/u3/fig-u3-l6-slopes.svg',
    'math/u3/fig-u3-l6-garden-q22.svg',
    'math/u3/infographic-u3-l6.png',
    'math/u3/summary-u3-l6.mp3',
    'math/u3/summary-u3-l6.vtt',
  ],
  flashcards: MATH_U3_L6_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u3-l6-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u3-l6-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ٣-٦: ميلا المستقيمين المتوازيين والمتعامدين',
            subtitle: 'الوحدة الثالثة: الهندسة (كتاب الوزارة ص ٨٠–٨٥)',
            badge: 'الدرس ٦ من ٧',
            durationMin: 25,
            image: 'math/u3/cover-u3-l6.jpg',
            body: 'في عروض الطيران المتوازي في ذكرى السادس من أكتوبر، تمر طائرة بـ $(100\\sqrt{3}, 201)$ و$(300\\sqrt{3}, 401)$؛ إذن ميل مسارها $= \\frac{200}{200\\sqrt{3}} = \\frac{1}{\\sqrt{3}} = \\tan 30^\\circ$ — وبالتالي تصنع الطائرة الموازية زاوية **$\\theta = 30^\\circ$**!',
          },
        },
        {
          id: 'math-t-u3-l6-s1-prereq',
          type: 'richText',
          data: {
            heading: 'معلومة سابقة — قانون الميل بين نقطتين',
            variant: 'callout',
            body: '- ميل المستقيم المار بـ $(x_1, y_1)$ و$(x_2, y_2)$ هو $m = \\frac{y_2 - y_1}{x_2 - x_1}$.\n- **فكّر وناقش! (ص ٨٠):** $l_1$ عبر $(-1, 6)$ و$(5, 7)$ $\\implies m_1 = \\frac{1}{6}$؛ و$l_2$ عبر $(2, 3)$ و$(4, -4)$ $\\implies m_2 = -\\frac{7}{2}$. لا يتساويان ولا حاصل ضربهما $-1$، إذن **$l_1, l_2$ متقاطعان وغير متعامدين**!',
          },
        },
        {
          id: 'math-t-u3-l6-s1-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l6-slopes.svg',
            alt: 'أنواع ميل المستقيم الأربعة: موجب وسالب وصفر وغير معرف مع شرطي التوازي والتعامد',
            caption: 'أهم علاقتين في الهندسة التحليلية: $m_1 = m_2$ للتوازي، و$m_1 \\times m_2 = -1$ للتعامد.',
            kind: 'diagram',
            zoomable: true,
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l6-s2',
      title: 'الأمثلة المحلولة ومختبر الميل (ص ٨١–٨٣)',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u3-l6-s2-we1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ١ ② و٥ (ص ٨١ و٨٣): الميل السالب وإثبات التعامد',
            problem: '(١) أوجد زاوية ميل المستقيم المار بـ $(4, 7)$ و$(5, 6)$؛ (٢) أثبت أن $l_1$ المار بـ $(5, 2), (-1, 6)$ عمودي على $l_2$ المار بـ $(-2, -4), (6, 8)$.',
            steps: [
              { id: 'u3l6-e1-s1', label: 'حساب زاوية الميل الموجبة عند $m < 0$', formula: 'm = \\frac{6-7}{5-4} = -1 \\implies \\theta = 180^\\circ + \\tan^{-1}(-1) = 180^\\circ - 45^\\circ = 135^\\circ', justification: 'زاوية الميل تُقاس دائمًا عكس عقارب الساعة من الاتجاه الموجب لمحور $x$.' },
              { id: 'u3l6-e5-s2', label: 'إثبات التعامد بحاصل ضرب الميلين', formula: 'm_1 = \\frac{6-2}{-1-5} = -\\frac{2}{3},\\quad m_2 = \\frac{8+4}{6+2} = \\frac{3}{2} \\implies m_1 \\times m_2 = -1', justification: 'إذن $l_1 \\perp l_2$.' },
            ],
            finalAnswer: '(١) $\\theta = 135^\\circ$ · (٢) $l_1 \\perp l_2$',
          },
        },
        {
          id: 'math-t-u3-l6-s2-sim',
          type: 'interactiveSim',
          data: {
            mode: 'lineSlopeExplorer',
            title: 'مختبر التوازي والتعامد بين مستقيمين',
            prompt: 'المستقيم الأول ميله $m_1 = 0.5$. عدّل ميل المستقيم الثاني $m_2$ لاكتشاف متى يصبحان متعامدين!',
            initialM1: 0.5,
            initialC1: 1,
            initialM2: 1,
            initialC2: 0,
            minM: -4,
            maxM: 4,
            stepM: 0.5,
            minC: -4,
            maxC: 4,
            stepC: 1,
            targetChallenge: {
              prompt: 'اضبط $m_2$ ليصبح المستقيم الثاني **عموديًا** على $l_1$ ($m_1 = 0.5$).',
              relation: 'perpendicular',
              expectedM2: -2,
              tolerance: 0.05,
              successFeedback: 'ممتاز يا متعلم! لأن $0.5 \\times (-2) = -1$ فإن المستقيمين متعامدان.',
            },
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l6-s3',
      title: 'التدرج التطبيقي وتطبيقات التعامد',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u3-l6-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب خطوات إثبات أن $A(0, -1), B(-3, 2), C(-1, 4), D(2, 1)$ رؤوس مستطيل (مثال ٦ ص ٨٣):',
            items: [
              { id: 'o1', label: 'حساب $m_{AB} = -1$ و$m_{CD} = -1 \\implies AB \\parallel CD$' },
              { id: 'o2', label: 'حساب $m_{AD} = 1$ و$m_{CB} = 1 \\implies AD \\parallel CB$' },
              { id: 'o3', label: 'الاستنتاج أن الشكل $ABCD$ متوازي أضلاع' },
              { id: 'o4', label: 'التحقق من $m_{AB} \\times m_{AD} = -1 \\times 1 = -1 \\implies$ زاوية قائمة إذن مستطيل!' },
            ],
            correctOrder: ['o1', 'o2', 'o3', 'o4'],
            feedback: {
              correct: 'أحسنت يا متعلم! متوازي أضلاع + زاوية قائمة = مستطيل.',
              incorrect: 'ابدأ بإثبات توازي كل ضلعين متقابلين ثم أثبت تعامد ضلعين متجاورين.',
            },
          },
        },
        {
          id: 'math-t-u3-l6-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ! — فخ المقلوب دون عكس الإشارة',
            prompt: 'في معين $ABCD$ ميل أحد قطريه $BD$ يساوي $\\frac{3}{4}$ (س٨ ص ٨٤). أين الخطأ في إيجاد ميل القطر الآخر $AC$؟',
            items: [
              { id: 'b1', text: 'قطرا المعين متعامدان ($AC \\perp BD$).', wrongFeedback: 'هذه الخاصية الهندسية صحيحة تمامًا.' },
              { id: 'b2', text: 'إذن ميل القطر $AC$ هو مقلوب ميل $BD$: $m_{AC} = \\frac{4}{3}$.' },
              { id: 'b3', text: 'يجب التحقق أن حاصل ضرب الميلين يساوي $-1$.', wrongFeedback: 'هذا التحقق هو الذي يكشف خطأ الإشارة فورًا!' },
            ],
            bugItemId: 'b2',
            fixedLine: 'ميل $AC = -\\frac{4}{3}$ لأن $\\frac{3}{4} \\times (-\\frac{4}{3}) = -1$.',
            fixExplanation: 'المستقيم العمودي له **المقلوب السالب** (تبديل البسط والمقام + عكس الإشارة).',
          },
        },
        {
          id: 'math-t-u3-l6-s3-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l6-garden-q22.svg',
            alt: 'مخططا س21 إيجاد النقطة A(0,6) بالتعامد وس22 تعامد مساري الحديقة AC و BD',
            caption: 'س٢١ وس٢٢ (ص ٨٥): تطبيق مباشر لشرط التعامد $m_1 \\times m_2 = -1$.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-q-u3-l6-q21',
          type: 'shortAnswer',
          data: {
            prompt: 'س٢١ (ص ٨٥): احسب ميل $l_1$ وميل $l_2$ العمودي عليه ثم إحداثيي النقطة $A$ على محور $y$.',
            placeholder: 'مثال: m1=2/3 و m2=-3/2 إذن A(0,6)',
            hint: 'عوّض في $\\frac{a - 0}{0 - 4} = -\\frac{3}{2}$.',
            quickChips: ['2/3', '-3/2', '(0,6)'],
            questionId: 'math-q-u3-l6-q21',
            modelAnswer: '$m_1 = \\frac{2}{3}$، $m_2 = -\\frac{3}{2}$، إذن $a = 6 \\implies A(0, 6)$.',
            localFormulaTokens: ['2/3', '-3/2', '(0,6)'],
            localRequiredFormulaTokens: ['(0,6)'],
          },
        },
        {
          id: 'math-q-u3-l6-q22',
          type: 'shortAnswer',
          data: {
            prompt: 'س٢٢ زراعة (ص ٨٥): احسب ميل المسار $AC$ وميل المسار $BD$ وحاصل ضربهما لإثبات تعامدهما.',
            placeholder: 'مثال: m(AC)=6/7 و m(BD)=-7/6 والناتج -1',
            hint: '$A(-2,1), C(5,7)$ و$B(3,-3), D(-3,4)$.',
            quickChips: ['6/7', '-7/6', '-1'],
            questionId: 'math-q-u3-l6-q22',
            modelAnswer: '$m_{AC} = \\frac{6}{7}$، $m_{BD} = -\\frac{7}{6}$، وحاصل الضرب $= -1 \\implies AC \\perp BD$.',
            localFormulaTokens: ['6/7', '-7/6', '-1'],
            localRequiredFormulaTokens: ['-7/6', '-1'],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l6-s4',
      title: 'اختبار سريع على التوازي والتعامد (ص ٨٣–٨٤)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u3-l6-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. (س٤ ص ٨٣) ما ميل المستقيم العمودي على محور $x$؟',
            sourceTag: 'ص ٨٣ س٤',
            options: [
              { id: 'a', text: 'صفر', isCorrect: false, feedback: 'الصفر هو ميل المستقيم الأفقي (الموازي لمحور $x$).' },
              { id: 'b', text: '$1$', isCorrect: false, feedback: 'الميل $1$ يقابل زاوية $45^\\circ$ لا $90^\\circ$.' },
              { id: 'c', text: '$-1$', isCorrect: false, feedback: 'الميل $-1$ يقابل زاوية $135^\\circ$ لا $90^\\circ$.' },
              { id: 'd', text: 'غير معرّف', isCorrect: true, feedback: 'صحيح! العمودي على محور $x$ رأسي، فزاويته $90^\\circ$ وميله غير معرّف.' },
            ],
            explanation: 'أي مستقيم عمودي على محور $x$ يوازي محور $y$، وبالتالي ميله غير معرّف.',
          },
        },
        {
          id: 'math-t-u3-l6-s4-q2',
          type: 'mcqQuestion',
          data: {
            question: '٢. (س٥ ص ٨٤) إذا كان المستقيمان اللذان ميلاهما $-\\frac{5}{3}$ و$\\frac{k}{6}$ متوازيين، فما قيمة $k$؟',
            sourceTag: 'ص ٨٤ س٥',
            options: [
              { id: 'a', text: '$10$', isCorrect: false, feedback: 'نسيت الإشارة السالبة! التوازي يحافظ على نفس الإشارة.' },
              { id: 'b', text: '$-10$', isCorrect: true, feedback: 'ممتاز! $\\frac{k}{6} = -\\frac{5}{3} \\implies k = -10$.' },
              { id: 'c', text: '$5$', isCorrect: false, feedback: 'اضرب $-\\frac{5}{3}$ في $6$ لتحصل على $-10$.' },
              { id: 'd', text: '$-5$', isCorrect: false, feedback: 'قيمة المقام تضاعفت ($6 = 2 \\times 3$) فيتضاعف البسط إلى $-10$.' },
            ],
            explanation: 'للتوازي يتساوى الميلان: $\\frac{k}{6} = -\\frac{5}{3} \\implies k = -10$.',
          },
        },
        {
          id: 'math-t-u3-l6-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. (س٦ ص ٨٤) إذا كان $\\triangle ABC$ قائم الزاوية في $B$ حيث $A(2, 4)$ و$B(4, 0)$، فما ميل $BC$؟',
            sourceTag: 'ص ٨٤ س٦',
            options: [
              { id: 'a', text: '$-2$', isCorrect: false, feedback: 'هذا ميل $AB$ نفسه ($\\frac{0-4}{4-2} = -2$) لا العمودي عليه.' },
              { id: 'b', text: '$2$', isCorrect: false, feedback: 'تذكّر أخذ المقلوب السالب وليس عكس الإشارة فقط.' },
              { id: 'c', text: '$\\frac{1}{2}$', isCorrect: true, feedback: 'صحيح! $m_{AB} = -2$، إذن ميل العمودي $BC$ هو $\\frac{1}{2}$.' },
              { id: 'd', text: '$-\\frac{1}{2}$', isCorrect: false, feedback: 'تحقق من الإشارة: $(-2) \\times (-\\frac{1}{2}) = +1 \\neq -1$.' },
            ],
            explanation: '$m_{AB} = \\frac{-4}{2} = -2$، ولأن $BC \\perp AB$ فإن $m_{BC} = \\frac{1}{2}$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l6-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u3-l6-s5-infographic',
          type: 'imageTile',
          data: {
            src: 'math/u3/infographic-u3-l6.png',
            alt: 'إنفوجرافيك شامل لميل الخط المستقيم والتوازي والتعامد وفخاخ الإشارات',
            caption: 'خريطة بصرية لحالات الميل الأربع وشرطَي التوازي والتعامد وسر قلب الكسر وعكس الإشارة',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'math-t-u3-l6-s5-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'ملخص صوتي ذكي: الميل والتوازي والتعامد وفخ الإشارات (٥:٢٣ د)',
            src: 'math/u3/summary-u3-l6.mp3',
            vttSrc: 'math/u3/summary-u3-l6.vtt',
            durationSec: 323,
            transcript:
              'تحلّق طائرة عبر $(100\\sqrt{3}, 201)$ و$(300\\sqrt{3}, 401)$ بميل $\\frac{200}{200\\sqrt{3}} = \\frac{1}{\\sqrt{3}}$ أي بزاوية $30^\\circ$! للميل أربع حالات: موجب (زاوية حادة)، سالب (منفرجة)، صفر (أفقي)، وغير معرف (رأسي موازٍ لمحور $y$ لأن المقام صفر).\n' +
              'في التوازي يتساوى الميلان ($m_1 = m_2$) كما في $\\frac{k}{6} = -\\frac{5}{3} \\implies k = -10$. أما فخ التعامد القاتل (س٨ ص ٨٤) فإذا كان ميل قطر المعين $\\frac{3}{4}$ فإن قلب الكسر وحده ($\\frac{4}{3}$) خطأ لأن حاصل الضرب يكون $+1$!\n' +
              'القاعدة الصارمة للتعامد ($m_1 \\cdot m_2 = -1$): اقلب الكسر واعكس الإشارة ليصبح $-\\frac{4}{3}$ (وميل $-2$ يتحول إلى $+\\frac{1}{2}$). وفي س٢١ ص ٨٥ احذر ترتيب الطرح مع $(4, 0)$ و$A(0, a)$: $\\frac{a-0}{0-4} = -\\frac{3}{2} \\implies a = 6$ فتكون $A(0, 6)$.',
          },
        },
        {
          id: 'math-t-u3-l6-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (٦ بطاقات)',
            cards: MATH_U3_L6_FLASHCARDS.map((c) => ({
              id: c.id,
              front: `${c.termAr} (${c.termEn})`,
              back: c.definition,
              example: c.example,
            })),
          },
        },
      ],
    },
  ],
};
