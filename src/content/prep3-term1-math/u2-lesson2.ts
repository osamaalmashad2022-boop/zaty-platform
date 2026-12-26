import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U2_L2_FLASHCARDS } from './u2-flashcards';

export const MATH_U2_L2_RUBRIC_Q12: QuestionRubric = {
  questionId: 'math-q-u2-l2-q12',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u2-l2',
  sectionId: 'math-p3t1-u2-l2-s3',
  prompt:
    'س١٢ (كتاب الوزارة ص ٢٦): إذا كان $3$ أحد أصفار الدالة $g(x) = x^2 - (k - 5)x - 5k$، فأوجد قيمة $k$ ثم أوجد مجموعة أصفار الدالة $g$.',
  modelAnswer:
    '١. بما أن $3$ صفر للدالة $g$ فإن $g(3) = 0$.\n٢. بالتعويض: $9 - 3(k - 5) - 5k = 0 \\implies 9 - 3k + 15 - 5k = 0 \\implies 24 - 8k = 0 \\implies k = 3$.\n٣. تصبح الدالة $g(x) = x^2 + 2x - 15 = (x + 5)(x - 3)$.\n٤. إذن مجموعة أصفار الدالة $g$ هي $\\{-5, 3\\}$.',
  requiredConcepts: [
    'وضع $g(3) = 0$ والتعويض الصحيح مع توزيع إشارة السالب',
    'إيجاد قيمة $k = 3$ وتكوين الدالة $x^2 + 2x - 15$',
    'التحليل للحصول على مجموعة الأصفار $\\{-5, 3\\}$',
  ],
  acceptedFormulas: ['k=3', '{-5,3}', 'x^2+2x-15'],
  commonMisconceptions: [
    'الخطأ في توزيع السالب على القوس $-3(k-5)$ وكتابته $-3k - 15$ بدل $-3k + 15$',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U2_L2_RUBRIC_Q13: QuestionRubric = {
  questionId: 'math-q-u2-l2-q13',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u2-l2',
  sectionId: 'math-p3t1-u2-l2-s3',
  prompt:
    'سياحة (كتاب الوزارة ص ٢٦ س١٣): عدد المشاهدات اليومية لفيلم ترويجي للسياحة في مصر يتبع الدالة $p(t) = -3t^2 + 18t + 165$ حيث $t$ عدد الأيام. في أي يوم يصل عدد المشاهدات إلى الصفر؟',
  modelAnswer:
    'نضع $p(t) = 0$: $-3t^2 + 18t + 165 = 0$.\nوبالقسمة على $-3$: $t^2 - 6t - 55 = 0$.\nوبالتحليل: $(t - 11)(t + 5) = 0 \\implies t = 11$ أو $t = -5$ (مرفوض لأن الزمن غير سالب).\nإذن يصل عدد المشاهدات إلى الصفر في اليوم **الحادي عشر** ($t = 11$).',
  requiredConcepts: [
    'وضع $p(t) = 0$ والقسمة على $-3$ لتكوين $t^2 - 6t - 55 = 0$',
    'تحليل المقدار للحصول على $t = 11$ و$t = -5$',
    'رفض القيمة السالبة للزمن واعتماد اليوم $11$',
  ],
  acceptedFormulas: ['t=11', 't^2-6t-55=0'],
  commonMisconceptions: [
    'قبول الحل السالب $t = -5$ كعدد أيام رغم استحالته في السياق الحياتي',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U2_LESSON_2: LessonPack = {
  id: 'math-p3t1-u2-l2',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u2',
  order: 2,
  title: 'مجموعة الأصفار الحقيقية لدوال كثيرات الحدود',
  subtitle:
    'الوحدة الثانية: الجبر — إيجاد أصفار كثيرات الحدود جبريًا وبيانيًا وتطبيقاتها الحياتية (كتاب الوزارة ص ٢٢–٢٦)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'math/u2/cover-u2-l2.jpg',
  summary:
    'يتعلّم المتعلم تعريف دالة كثيرة الحدود وكيفية إيجاد أصفارها الحقيقية جبريًا بالتحليل أو بيانيًا من نقاط تقاطع المنحنى مع محور x، مع التمييز بين أصفار الدالة الثابتة (∅) والصفرية (R) ومجموع المربعين.',
  objectives: [
    'إيجاد مجموعة الأصفار الحقيقية لدوال كثيرات الحدود جبريًا.',
    'إيجاد مجموعة الأصفار الحقيقية لدوال كثيرات حدود مرسومة بيانيًا.',
    'توظيف الأصفار الحقيقية في حل مشكلات حياتية مثل تلاشي تركيز الدواء.',
  ],
  prevLessonId: 'math-p3t1-u2-l1',
  nextLessonId: 'math-p3t1-u2-l3',
  mediaAssets: [
    'math/u2/cover-u2-l2.jpg',
    'math/u2/fig-u2-l2-ex2-graphs.svg',
    'math/u2/fig-u2-l2-se2-graphs.svg',
    'math/u2/fig-u2-l2-q3-graph.svg',
    'math/u2/infographic-u2-l2.png',
    'math/u2/summary-u2-l2.mp3',
    'math/u2/summary-u2-l2.vtt',
  ],
  flashcards: MATH_U2_L2_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u2-l2-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u2-l2-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ٢-٢: مجموعة الأصفار الحقيقية لدوال كثيرات الحدود',
            subtitle: 'الوحدة الثانية: الجبر (كتاب الوزارة ص ٢٢–٢٦)',
            badge: 'الدرس ٢ من ٥',
            durationMin: 25,
            image: 'math/u2/cover-u2-l2.jpg',
            body: 'اكتشف العالم البريطاني ألكسندر فلمنج عام ١٩٢٨م أول مضاد حيوي (البنسلين). إذا كانت كمية الدواء المتبقية في الدم بعد $t$ ساعة تُعطى بالدالة $c(t) = 9 - \\frac{1}{4}t^2$، فإن تأثيره يختفي عندما $c(t) = 0 \\implies t^2 = 36 \\implies t = 6$ ساعات (ونرفض $-6$ لأن الزمن غير سالب).',
          },
        },
        {
          id: 'math-t-u2-l2-s1-prereq',
          type: 'richText',
          data: {
            heading: 'معلومة سابقة — التحليل وحل المعادلات',
            variant: 'callout',
            body: 'استندنا في الدرس السابق (٢-١) إلى قراءة منحنى الدالة التربيعية في المستوى الإحداثي. ولإيجاد **أصفار كثيرات الحدود** جبريًا نستخدم طرق التحليل التي سبقت دراستها:\n- إخراج العامل المشترك الأكبر.\n- الفرق بين مربعين: $a^2 - b^2 = (a - b)(a + b)$.\n- تحليل المقدار الثلاثي، ومجموع أو فرق مكعبين: $a^3 \\pm b^3$.\n\n**فكّر وناقش! (ص ٢٢):** في $f(x) = 5x^3 - 20x$: نجد $f(0) = 0$ و$f(2) = 0$، وبالتحليل $5x(x-2)(x+2) = 0$ نكتشف الصفر الثالث **$x = -2$**!',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l2-s2',
      title: 'التعريف والقراءة البيانية والأمثلة المحلولة',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u2-l2-s2-def',
          type: 'richText',
          data: {
            heading: 'تعلم! الدالة كثيرة الحدود ومجموعة الأصفار (ص ٢٢–٢٣)',
            variant: 'default',
            body: '**كثيرة الحدود** تكون أسس متغيراتها أعدادًا صحيحة **غير سالبة** (مثال: $x^4$ و$x^3 - \\sqrt{2}x + 1$ نعم؛ بينما $4^x$ أسية و$\\frac{1}{x}$ و$-2x^{-3}$ **ليست** كثيرات حدود).\n\n- **مجموعة أصفار الدالة $f$:** هي $\\{x \\in \\mathbb{R} : f(x) = 0\\}$.\n- **تكافؤ مهم:** إذا كان $a$ صفرًا للدالة $f$، فإن $f(a) = 0$، و$(x - a)$ أحد عوامل $f(x)$.\n- **حالتان خاصتان:**\n  1. الدالة الثابتة غير الصفرية $f(x) = a$ ($a \\neq 0$): مجموعة أصفارها **$\\emptyset$**.\n  2. الدالة الصفرية $f(x) = 0$: مجموعة أصفارها **$\\mathbb{R}$** وليس لها درجة.',
          },
        },
        {
          id: 'math-t-u2-l2-s2-ex1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ١ (ص ٢٣): إيجاد الأصفار الحقيقية جبريًا',
            problem: 'أوجد مجموعة الأصفار لكل من: (١) $x^2 - 25$؛ (٢) $x^3 + 2x^2 - 15x$؛ (٣) $3x^2 + 12$؛ (٤) $27x^3 + 125$.',
            steps: [
              { id: 'u2l2-e1-s1', label: 'الخطوة ١: فرق مربعين', formula: 'x^2 - 25 = 0 \\implies x^2 = 25 \\implies x = \\pm 5', justification: 'مجموعة الأصفار $= \\{-5, 5\\}$.' },
              { id: 'u2l2-e1-s2', label: 'الخطوة ٢: عامل مشترك ثم ثلاثي', formula: 'x(x + 5)(x - 3) = 0 \\implies x \\in \\{0, -5, 3\\}', justification: 'إخراج $x$ أولًا يكشف الصفر $0$ مع $-5$ و$3$.' },
              { id: 'u2l2-e1-s3', label: 'الخطوة ٣: مجموع مربعين', formula: '3x^2 + 12 = 0 \\implies x^2 = -4 \\implies \\sqrt{-4} \\notin \\mathbb{R}', justification: 'لا يوجد عدد حقيقي مربعه سالب، إذن مجموعة الأصفار $= \\emptyset$.' },
              { id: 'u2l2-e1-s4', label: 'الخطوة ٤: جذر تكعيبي', formula: '27x^3 = -125 \\implies x = \\sqrt[3]{\\frac{-125}{27}} = -\\frac{5}{3}', justification: 'للأعداد السالبة جذر تكعيبي حقيقي وحيد.' },
            ],
            finalAnswer: '(١) $\\{-5, 5\\}$ · (٢) $\\{0, -5, 3\\}$ · (٣) $\\emptyset$ · (٤) $\\{-\\frac{5}{3}\\}$.',
          },
        },
        {
          id: 'math-t-u2-l2-s2-ex2-img',
          type: 'imageTile',
          data: {
            src: 'math/u2/fig-u2-l2-ex2-graphs.svg',
            alt: 'ثلاثة تمثيلات بيانية لمثال ٢ لإيجاد الأصفار الحقيقية من محور x',
            caption: 'مثال ٢ (ص ٢٤): عدد الأصفار الحقيقية المختلفة يساوي عدد نقاط تقاطع المنحنى مع محور $x$.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-t-u2-l2-s2-ex3',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٣ (ص ٢٤): إيجاد معامل مجهول بمعلومية أحد الأصفار',
            problem: 'إذا كان $-3$ أحد أصفار الدالة $f(x) = 2x^2 + bx + 3$، فأوجد قيمة $b$ ثم أوجد $f(4)$.',
            steps: [
              { id: 'u2l2-e3-s1', label: 'الخطوة ١: التعويض بـ $f(-3) = 0$', formula: '2(-3)^2 + b(-3) + 3 = 0 \\implies 18 - 3b + 3 = 0 \\implies -3b = -21 \\implies b = 7', justification: 'كون $-3$ صفرًا للدالة يعني أن $f(-3) = 0$.' },
              { id: 'u2l2-e3-s2', label: 'الخطوة ٢: التعويض بـ $x = 4$', formula: 'f(4) = 2(4)^2 + 7(4) + 3 = 32 + 28 + 3 = 63', justification: 'بعد معرفة $b$ أصبحت قاعدة الدالة كاملة.' },
            ],
            finalAnswer: '$b = 7$، و$f(4) = 63$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l2-s3',
      title: 'تدريب متدرج: من المحاكاة إلى التطبيقات',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u2-l2-s3-sim',
          type: 'interactiveSim',
          data: {
            mode: 'quadraticExplorer',
            title: 'استكشاف أصفار الدالة التربيعية بيانيًا',
            prompt: 'اضبط المنحنى ليصبح $f(x) = (x - 2)^2 - 4$ ولاحظ كيف تتطابق الأصفار الحقيقية مع تقاطعي محور $x$ عند $0$ و$4$.',
            initialA: 1,
            initialH: 0,
            initialK: 1,
            minA: -2,
            maxA: 2,
            stepA: 0.5,
            minH: -4,
            maxH: 4,
            stepH: 1,
            minK: -5,
            maxK: 5,
            stepK: 1,
            targetChallenge: {
              prompt: 'انقل الرأس إلى $(2, -4)$ مع إبقاء $a = 1$.',
              expectedA: 1,
              expectedH: 2,
              expectedK: -4,
              tolerance: 0.05,
              successFeedback: 'رائع! لاحظ أن المنحنى يقطع محور $x$ عند الصفرين $0$ و$4$.',
            },
          },
        },
        {
          id: 'math-t-u2-l2-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب خطوات إيجاد أصفار $f(x) = x^3 + 2x^2 - 15x$:',
            items: [
              { id: 'u2l2-o1', label: 'وضع المعادلة صفرية: $x^3 + 2x^2 - 15x = 0$' },
              { id: 'u2l2-o2', label: 'إخراج العامل المشترك: $x(x^2 + 2x - 15) = 0$' },
              { id: 'u2l2-o3', label: 'تحليل المقدار الثلاثي: $x(x + 5)(x - 3) = 0$' },
              { id: 'u2l2-o4', label: 'كتابة مجموعة الأصفار: $\\{0, -5, 3\\}$' },
            ],
            correctOrder: ['u2l2-o1', 'u2l2-o2', 'u2l2-o3', 'u2l2-o4'],
            feedback: {
              correct: 'أحسنت يا متعلم! إخراج $x$ قبل تحليل الثلاثي يمنع ضياع الصفر $0$.',
              incorrect: 'تذكّر: نخرج العامل المشترك $x$ أولًا قبل تحليل المقدار الثلاثي.',
            },
          },
        },
        {
          id: 'math-t-u2-l2-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ في أصفار الدالة التربيعية',
            prompt: 'حاول متعلم إيجاد أصفار $p(x) = x^2 + 25$؛ انقر على الخطوة غير الصحيحة:',
            items: [
              { id: 'u2l2-b1', text: 'نضع $x^2 + 25 = 0$', wrongFeedback: 'خطوة صحيحة لإيجاد الأصفار.' },
              { id: 'u2l2-b2', text: 'ننقل $25$ للطرف الآخر: $x^2 = -25$', wrongFeedback: 'نقل صحيح بإشارة سالبة.' },
              { id: 'u2l2-b3', text: 'إذن $x = \\pm 5$ ومجموعة الأصفار $\\{-5, 5\\}$' },
            ],
            bugItemId: 'u2l2-b3',
            fixedLine: 'لا يوجد جذر تربيعي حقيقي لـ $-25$ إذن مجموعة الأصفار $= \\emptyset$',
            fixExplanation: 'المقدار $x^2 + 25$ مجموع مربعين موجب دائمًا في $\\mathbb{R}$ ولا يساوي الصفر أبدًا؛ لذا أصفاره $\\emptyset$.',
          },
        },
        {
          id: 'math-t-u2-l2-s3-se2-img',
          type: 'imageTile',
          data: {
            src: 'math/u2/fig-u2-l2-se2-graphs.svg',
            alt: 'منحنيان من تقييم ذاتي ٢ ص ٢٤ لإيجاد الأصفار الحقيقية من تقاطع محور x',
            caption: 'تقييم ذاتي ② (ص ٢٤): اقرأ نقاط تقاطع كل منحنى مع محور $x$ (الإجابتان: ① $\\{1, 5\\}$، ② $\\{-1, 5\\}$).',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-q-u2-l2-q12',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٢ (ص ٢٦): إذا كان $3$ أحد أصفار $g(x) = x^2 - (k - 5)x - 5k$، فأوجد قيمة $k$ ومجموعة أصفار $g$.',
            placeholder: 'مثال: k=3 ومجموعة الأصفار {-5,3}',
            hint: 'عوّض بـ $g(3) = 0$ وانتبه لتوزيع الإشارة السالبة أمام $(k - 5)$.',
            quickChips: ['k=3', 'x^2+2x-15', '{-5,3}'],
            questionId: 'math-q-u2-l2-q12',
            modelAnswer: '$9 - 3k + 15 - 5k = 0 \\implies k = 3$، فتصبح $x^2 + 2x - 15 = (x+5)(x-3)$ والأصفار $\\{-5, 3\\}$.',
            localFormulaTokens: ['k=3', '{-5,3}'],
          },
        },
        {
          id: 'math-q-u2-l2-q13',
          type: 'shortAnswer',
          data: {
            prompt: 'سياحة (ص ٢٦ س١٣): في الدالة $p(t) = -3t^2 + 18t + 165$، في أي يوم ($t$) يصل عدد المشاهدات إلى الصفر؟',
            placeholder: 'مثال: t^2-6t-55=0 إذن t=11 يومًا',
            hint: 'اقسم المعادلة $-3t^2 + 18t + 165 = 0$ على $-3$ ثم حلّل.',
            quickChips: ['t^2-6t-55=0', '(t-11)(t+5)=0', 't=11'],
            questionId: 'math-q-u2-l2-q13',
            modelAnswer: '$t^2 - 6t - 55 = 0 \\implies (t - 11)(t + 5) = 0$، نرفض $-5$ إذن $t = 11$ يومًا.',
            localFormulaTokens: ['t=11'],
          },
        },
        {
          id: 'math-t-u2-l2-s3-hints',
          type: 'accordion',
          data: {
            heading: 'حلول التقييم الذاتي ١–٣ وتدريبات ص ٢٥–٢٦',
            openMode: 'multiple',
            items: [
              { id: 'u2l2-se13', title: 'تقييم ذاتي ① و③ (ص ٢٣–٢٤)', body: '- **①** ① $\\{2\\}$ · ② $\\{-3, 3\\}$ · ③ $\\{2\\}$ · ④ $\\{0, -4, 2\\}$.\n- **③** $b = 0$ و$a = -4$، إذن $f(-2) = (-2)^2 - 4(-2) = 12$.' },
              { id: 'u2l2-q911', title: 'س٩ وس١٠ وس١١ (ص ٢٥–٢٦)', body: '- **س٩:** ① $\\{8\\}$ · ② $\\{-6,6\\}$ · ③ $\\emptyset$ · ④ $\\{0\\}$ · ⑤ $\\{-1,0,1\\}$ · ⑥ $\\{1,2\\}$ · ⑦ $\\{0,4\\}$ · ⑧ $\\{-4\\}$ · ⑨ $\\{\\frac{3}{2}, 2\\}$.\n- **س١٠:** $b = -5$. · **س١١:** $c = -56$ والأصفار $\\{-7, 4\\}$.' },
              { id: 'u2l2-q14', title: 'س١٤ تفكير إبداعي (ص ٢٦)', body: '- ① بالتقسيم: $(x-5)(x^2-4) = 0 \\implies \\{-2, 2, 5\\}$.\n- ② $(2x-1)(x^2-4) = 0 \\implies \\{-2, \\frac{1}{2}, 2\\}$.\n- ③ بإكمال المربع: $(x-1)^2 = 7 \\implies \\{1 + \\sqrt{7}, 1 - \\sqrt{7}\\}$.' },
            ],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l2-s4',
      title: 'تقييم الدرس (كتاب الوزارة ص ٢٥)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u2-l2-s4-q3-img',
          type: 'imageTile',
          data: {
            src: 'math/u2/fig-u2-l2-q3-graph.svg',
            alt: 'منحنى الدالة p في السؤال ٣ ص ٢٥ يقطع محور x عند -2 و -1 و 1',
            caption: 'الشكل المرجعي للسؤال ٣ أدناه.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-t-u2-l2-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. ما مجموعة أصفار الدالة $f(x) = -3x$؟',
            sourceTag: 'ص ٢٥ س١',
            options: [
              { id: 'a', text: '$\\{3\\}$', isCorrect: false, feedback: 'عند التعويض بـ $3$ يكون $f(3) = -9 \\neq 0$.' },
              { id: 'b', text: '$\\{-3\\}$', isCorrect: false, feedback: 'العدد $-3$ هو المعامل وليس قيمة $x$ التي تجعل الناتج صفرًا.' },
              { id: 'c', text: '$\\{0\\}$', isCorrect: true, feedback: 'صحيح! من $-3x = 0$ نقسم على $-3$ فنحصل على $x = 0$.' },
              { id: 'd', text: '$\\mathbb{R} - \\{0\\}$', isCorrect: false, feedback: 'هذه القيم لا تجعل الدالة تساوي صفرًا بل عكس ذلك تمامًا.' },
            ],
            explanation: 'نضع $-3x = 0$ وبما أن $-3 \\neq 0$ يكون $x = 0$، إذن مجموعة الأصفار $\\{0\\}$.',
          },
        },
        {
          id: 'math-t-u2-l2-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. من الشكل أعلاه، ما الأصفار الحقيقية للدالة $p$؟',
            sourceTag: 'ص ٢٥ س٣',
            options: [
              { id: 'a', text: '$0, 2$', isCorrect: false, feedback: 'النقطة $(0, 2)$ هي تقاطع محور $y$ وليست أصفار الدالة.' },
              { id: 'b', text: '$-1, 0, 1$', isCorrect: false, feedback: 'المنحنى لا يمر بنقطة الأصل $(0, 0)$ بل يقطع $x$ عند $-2$.' },
              { id: 'c', text: '$-2, 2, 1$', isCorrect: false, feedback: 'المنحنى يقطع محور $x$ عند $-1$ لا عند $+2$.' },
              { id: 'd', text: '$-2, -1, 1$', isCorrect: true, feedback: 'ممتاز! تقاطعات محور $x$ هي $-2$ و$-1$ و$1$.' },
            ],
            explanation: 'الأصفار الحقيقية تُقرأ من محور $x$ (الإحداثيات السينية لنقاط التقاطع) وهي $-2, -1, 1$.',
          },
        },
        {
          id: 'math-t-u2-l2-s4-q4',
          type: 'mcqQuestion',
          data: {
            question: '٤. أي دالة مما يلي مجموعة أصفارها $\\{-2, 0\\}$؟',
            sourceTag: 'ص ٢٥ س٤',
            options: [
              { id: 'a', text: '$f(x) = x^2 - 2x$', isCorrect: false, feedback: 'بالتحليل $x(x-2)$ أصفارها $\\{0, 2\\}$ لا $\\{-2, 0\\}$.' },
              { id: 'b', text: '$f(x) = x^3 + 8$', isCorrect: false, feedback: 'لها صفر حقيقي وحيد هو $-2$ دون الصفر $0$.' },
              { id: 'c', text: '$f(x) = x^2 + 2x$', isCorrect: true, feedback: 'صحيح! $x(x + 2) = 0 \\implies x \\in \\{-2, 0\\}$.' },
              { id: 'd', text: '$f(x) = x^2 - 4$', isCorrect: false, feedback: 'أصفارها $\\{-2, 2\\}$ ولا تشمل $0$.' },
            ],
            explanation: 'تحليل $x^2 + 2x = x(x + 2) = 0$ يعطي الجذرين $0$ و$-2$.',
          },
        },
        {
          id: 'math-t-u2-l2-s4-q5',
          type: 'mcqQuestion',
          data: {
            question: '٥. ما مجموعة أصفار الدالة الثابتة $g(x) = 3$؟',
            sourceTag: 'ص ٢٥ س٥',
            options: [
              { id: 'a', text: '$\\{3\\}$', isCorrect: false, feedback: 'الدالة تعطي $3$ دائمًا ولا تساوي صفرًا عند $x = 3$.' },
              { id: 'b', text: '$\\{0\\}$', isCorrect: false, feedback: 'عند التعويض بـ $0$ يكون $g(0) = 3 \\neq 0$.' },
              { id: 'c', text: '$\\emptyset$', isCorrect: true, feedback: 'أحسنت! الدالة الثابتة غير الصفرية لا تساوي صفرًا أبدًا.' },
              { id: 'd', text: '$\\mathbb{R}$', isCorrect: false, feedback: 'المجموعة $\\mathbb{R}$ هي أصفار الدالة الصفرية $g(x) = 0$ فقط.' },
            ],
            explanation: 'لا توجد أي قيمة حقيقية لـ $x$ تجعل $3 = 0$، لذلك مجموعة الأصفار هي $\\emptyset$.',
          },
        },
        {
          id: 'math-t-u2-l2-s4-q8',
          type: 'mcqQuestion',
          data: {
            question: '٨. إذا كانت $\\{-3, 3\\}$ هي مجموعة أصفار $f(x) = x^2 + k$، فما قيمة $k$؟',
            sourceTag: 'ص ٢٥ س٨',
            options: [
              { id: 'a', text: '$\\pm 3$', isCorrect: false, feedback: 'نريد قيمة $k$ التي تحقق $3^2 + k = 0$ وهي قيمة وحيدة.' },
              { id: 'b', text: '$9$', isCorrect: false, feedback: 'عند $k = 9$ تكون الدالة $x^2 + 9$ وأصفارها $\\emptyset$.' },
              { id: 'c', text: '$-9$', isCorrect: true, feedback: 'ممتاز! $3^2 + k = 0 \\implies 9 + k = 0 \\implies k = -9$.' },
              { id: 'd', text: '$\\pm 9$', isCorrect: false, feedback: 'الحالة $+9$ مرفوضة لأنها لا تعطي أصفارًا حقيقية.' },
            ],
            explanation: 'بالتعويض بـ $f(3) = 0$ نجد $9 + k = 0 \\implies k = -9$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l2-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u2-l2-s5-infographic',
          type: 'imageTile',
          data: {
            src: 'math/u2/infographic-u2-l2.png',
            alt: 'إنفوجرافيك دليل أصفار الدوال الحقيقية كثيرات الحدود وفخاخ التحليل',
            caption: 'خريطة بصرية لمفهوم الأصفار والحالتين الخاصتين (الثابتة والصفرية) وفخ العامل المشترك ومجموع المربعين',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'math-t-u2-l2-s5-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'ملخص صوتي ذكي: فخاخ الأصفار الحقيقية والزمن المرفوض (٥:١١ د)',
            src: 'math/u2/summary-u2-l2.mp3',
            vttSrc: 'math/u2/summary-u2-l2.vtt',
            durationSec: 311,
            transcript:
              'أصفار الدالة هي الإحداثيات السينية لنقاط تقاطع المنحنى مع محور $x$؛ لذا يجب عدم خلطها بتقاطع محور $y$. وتظهر حالتان خاصتان متناقضتان: الدالة الثابتة غير الصفرية لا تلمس محور $x$ فأصفارها $\\emptyset$، بينما الدالة الصفرية منطبقة عليه فأصفارها $\\mathbb{R}$ كلها.\n' +
              'الفخ الأول هو «الرجل الخفي» عند القسمة على $x$ بدل إخراجها عاملًا مشتركًا في معادلات مثل $5x^3 - 20x = 0$: إهمال العامل $x$ يُضيع الصفر $x = 0$ من مجموعة الأصفار $\\{0, 2, -2\\}$.\n' +
              'الفخ الثاني هو مجموع المربعين مثل $x^2 + 25 = 0$: لأن مربع أي عدد حقيقي غير سالب، يستحيل وجود حلول حقيقية وتكون الأصفار $\\emptyset$ لا $\\{\\pm 5\\}$.\n' +
              'وأخيرًا في التطبيقات الحياتية كبقاء البنسلين ($t = 6$ ساعات لا $-6$) وتلاشي مشاهدات الحملة السياحية ($t = 11$ يومًا لا $-5$)، تتقدم الرياضيات بالحلين جبريًا بينما يرفض الواقع الزمن السالب.',
          },
        },
        {
          id: 'math-t-u2-l2-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (٨ بطاقات)',
            cards: MATH_U2_L2_FLASHCARDS.map((card) => ({
              id: card.id,
              front: `${card.termAr} (${card.termEn})`,
              back: card.definition,
              ...(card.example ? { example: card.example } : {}),
            })),
          },
        },
      ],
    },
  ],
};
