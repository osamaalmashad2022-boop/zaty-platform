import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U1_L2_FLASHCARDS } from './u1-flashcards';

export const MATH_U1_L2_RUBRIC_FLOWERBED: QuestionRubric = {
  questionId: 'math-q-u1-l2-flowerbed',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u1-l2',
  sectionId: 'math-p3t1-u1-l2-s3',
  prompt:
    'حدائق (كتاب الوزارة ص ١١ س١٤): حوض زهور على شكل مستطيل أضلاعه المتقابلة: $9^y\\text{ سم}$ و$81^{y-1}\\text{ سم}$، و$4^{2x}\\text{ سم}$ و$2^{3x+2}\\text{ سم}$. احسب محيط الحوض موضحًا خطوات إيجاد $x$ و$y$ والأبعاد.',
  modelAnswer:
    'لأن كل ضلعين متقابلين في المستطيل متساويان:\n١. $9^y = 81^{y-1} = (9^2)^{y-1} = 9^{2y-2} \\implies y = 2y - 2 \\implies y = 2$، إذن أحد البُعدين $= 9^2 = 81\\text{ سم}$.\n٢. $4^{2x} = 2^{3x+2} \\implies (2^2)^{2x} = 2^{3x+2} \\implies 2^{4x} = 2^{3x+2} \\implies 4x = 3x + 2 \\implies x = 2$، إذن البُعد الآخر $= 4^{4} = 256\\text{ سم}$.\n٣. محيط المستطيل $= 2(81 + 256) = 2(337) = 674\\text{ سم}$.',
  requiredConcepts: [
    'استخدام تساوي الضلعين المتقابلين في المستطيل لتكوين معادلتين أسيتين',
    'حل المعادلتين للوصول إلى $y = 2$ (بُعد $81\\text{ سم}$) و$x = 2$ (بُعد $256\\text{ سم}$)',
    'حساب المحيط $2(\\text{الطول} + \\text{العرض}) = 674\\text{ سم}$',
  ],
  acceptedFormulas: ['y=2', 'x=2', '81', '256', '674'],
  commonMisconceptions: [
    'الاكتفاء بإيجاد $x$ و$y$ دون تعويضهما لحساب أطوال الأضلاع أو نسيان الضرب في $2$ عند حساب المحيط',
    'الخطأ في كتابة $81^{y-1}$ كـ $9^{2y-1}$ بدل $9^{2y-2}$',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U1_L2_RUBRIC_POLYGONS: QuestionRubric = {
  questionId: 'math-q-u1-l2-polygons',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u1-l2',
  sectionId: 'math-p3t1-u1-l2-s3',
  prompt:
    'ديكور (كتاب الوزارة ص ١١ س١٥): سلسلة ديكورية معلقة مكوّنة من ثلاثة مضلعات منتظمة متجاورة (تساعي وسداسي وخماسي) تشترك في طول الضلع، فإذا كان طول أحد أضلاع الخماسي $2^{x+8}$ وأحد أضلاع التساعي $\\left(\\frac{1}{8}\\right)^x$، فما قيمة $x$؟',
  modelAnswer:
    'لأن المضلعات الثلاثة منتظمة ومتجاورة وتشترك في نفس الضلع، فإن جميع أضلاعها متساوية الطول:\n$$2^{x+8} = \\left(\\frac{1}{8}\\right)^x = (2^{-3})^x = 2^{-3x}$$\nوبمساواة الأسس لتساوي الأساس ($2$):\n$$x + 8 = -3x \\implies 4x = -8 \\implies x = -2$$\n(وللتحقق: طول الضلع المشترك $= 2^{-2+8} = 2^6 = 64$، وكذلك $(1/8)^{-2} = 8^2 = 64$).',
  requiredConcepts: [
    'الربط بين تساوي أضلاع المضلعات المنتظمة المتجاورة وتكوين المعادلة $2^{x+8} = (1/8)^x$',
    'تحويل $\\left(\\frac{1}{8}\\right)^x$ إلى $2^{-3x}$ باستخدام الأس السالب وقوة القوة',
    'حل المعادلة الخطية $x + 8 = -3x \\implies 4x = -8 \\implies x = -2$',
  ],
  acceptedFormulas: ['2^-3x', '4x=-8', 'x=-2'],
  commonMisconceptions: [
    'كتابة $\\left(\\frac{1}{8}\\right)^x$ في صورة $2^{3x}$ ونسيان الإشارة السالبة عند رفع المقام إلى البسط',
    'نقل $-3x$ بعكس الإشارة خطأً للحصول على $-2x = -8$',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U1_LESSON_2: LessonPack = {
  id: 'math-p3t1-u1-l2',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u1',
  order: 2,
  title: 'المعادلات الأسية',
  subtitle:
    'الوحدة الأولى: الأعداد والعمليات عليها — حل المعادلات الأسية وتطبيقاتها الحياتية والهندسية (كتاب الوزارة ص ٧–١١)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'math/u1/cover-u1-l2.jpg',
  summary:
    'يتعلّم المتعلم مفهوم المعادلة الأسية وكيفية التمييز بينها وبين المعادلة الجبرية، ثم يتدرّب على حل المعادلات الأسية باستخدام خواص تساوي الأساسات وتساوي الأسس والمقلوب الكسري والتحليل إلى عوامل أولية، وصولًا إلى المسائل الهندسية وتقييم الوحدة الأولى.',
  objectives: [
    'حل المعادلات الأسية مستخدمًا قوانين الأسس.',
    'استخدام المعادلات الأسية في حل مشكلات حياتية وهندسية.',
  ],
  prevLessonId: 'math-p3t1-u1-l1',
  mediaAssets: [
    'math/u1/cover-u1-l2.jpg',
    'math/u1/fig-u1-l2-rect.svg',
    'math/u1/fig-u1-l2-self5.svg',
    'math/u1/fig-u1-l2-box-ex5.svg',
    'math/u1/fig-u1-l2-q13-cube.svg',
    'math/u1/fig-u1-l2-q14-flowerbed.svg',
    'math/u1/fig-u1-l2-q15-polygons.svg',
    'math/u1/infographic-u1-l2.png',
    'math/u1/summary-u1-l2.mp3',
    'math/u1/summary-u1-l2.vtt',
    'math/u1/video-u1.mp4',
    'math/u1/video-u1.vtt',
  ],
  flashcards: MATH_U1_L2_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u1-l2-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u1-l2-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ١-٢: المعادلات الأسية (Exponential Equations)',
            subtitle: 'الوحدة الأولى: الأعداد والعمليات عليها (كتاب الوزارة ص ٧–١١)',
            badge: 'الدرس ٢ من ٢',
            durationMin: 25,
            image: 'math/u1/cover-u1-l2.jpg',
            body: 'تتكاثر البكتيريا بالانشطار الثنائي حيث تنقسم الخلية الواحدة إلى خليتين كل ساعة. إذا بدأنا بخلية واحدة، نحتاج لحل المعادلة $2^x = 1024$ لنعرف بعد كم ساعة يصل عدد الخلايا إلى $1024$ خلية — وبما أن $1024 = 2^{10}$ فإن الإجابة هي **$10$ ساعات**!',
          },
        },
        {
          id: 'math-t-u1-l2-s1-obj',
          type: 'checklist',
          data: {
            heading: 'نواتج التعلم (كتاب الوزارة ص ٧)',
            intro: 'في نهاية هذا الدرس، ستكون قادرًا على أن:',
            items: [
              {
                id: 'math-u1-l2-obj-1',
                text: 'تحل المعادلات الأسية مستخدمًا قوانين الأسس.',
                detail: 'توحيد الأساسات، المساواة بالواحد، وتساوي الأسس والمقلوب الكسري.',
              },
              {
                id: 'math-u1-l2-obj-2',
                text: 'تستخدم المعادلات الأسية في حل مشكلات حياتية.',
                detail: 'مثل النمو البكتيري وحساب أبعاد الصناديق والمضلعات المنتظمة والحدائق.',
              },
            ],
          },
        },
        {
          id: 'math-t-u1-l2-s1-prereq',
          type: 'richText',
          data: {
            heading: 'استعد! معلومة سابقة — أدوات توحيد الأساسات',
            variant: 'callout',
            body: 'نستثمر مباشرةً ما أتقنّاه في درس **قُوى القُوى (١-١)** لحل المعادلات الأسية:\n\n- **قوة القوة:** $(a^m)^n = a^{m \\times n}$ · **الأس الصفري:** $a^0 = 1$ · **الأس السالب:** $a^{-n} = \\frac{1}{a^n}$.\n- **مقلوب الكسر:** $\\left(\\frac{a}{b}\\right)^n = \\left(\\frac{b}{a}\\right)^{-n}$ بشرط $a, b \\neq 0$. (مثال: $\\frac{27}{8} = \\left(\\frac{3}{2}\\right)^3 = \\left(\\frac{2}{3}\\right)^{-3}$).\n- **التحليل إلى عوامل أولية:** كتابة الأعداد الشائعة في صورة قوى تسهل توحيد الأساس:\n  $8 = 2^3$ · $16 = 2^4$ · $32 = 2^5$ · $64 = 2^6 = 4^3$ · $81 = 3^4 = 9^2$ · $125 = 5^3$ · $625 = 5^4$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u1-l2-s2',
      title: 'خواص المعادلات الأسية والأمثلة المحلولة',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u1-l2-s2-rect-img',
          type: 'imageTile',
          data: {
            src: 'math/u1/fig-u1-l2-rect.svg',
            alt: 'مستطيل عرضه 3ˣ سم وطوله 7 سم ومساحته 63 سم² (فكر وناقش ص ٧)',
            caption: 'فكّر وناقش! (كتاب الوزارة ص ٧): إذا كانت مساحة المستطيل تساوي $63\\text{ سم}^2$، فما قيمة $x$؟',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-t-u1-l2-s2-rect-txt',
          type: 'richText',
          data: {
            heading: 'تحليل نشاط «فكر وناقش!» (ص ٧)',
            variant: 'tip',
            body: 'مساحة المستطيل $=$ الطول $\\times$ العرض، إذن:\n$$7 \\times 3^x = 63 \\implies 3^x = \\frac{63}{7} = 9 = 3^2 \\implies x = 2$$\nلاحظ أن المجهول $x$ ظهر هنا في **الأس** — وهذه هي الفكرة الأساسية للمعادلة الأسية!',
          },
        },
        {
          id: 'math-t-u1-l2-s2-rules',
          type: 'richText',
          data: {
            heading: 'تعلم! تعريف المعادلة الأسية وخواص الحل (ص ٧–٩)',
            variant: 'default',
            body: '**المعادلة الأسية:** هي معادلة تحتوي على متغير في الأس (نقتصر هذا العام على الصورة $a^x = b$ حيث $a > 0$ و$a \\neq 1$).\n\n- **أمثلة لمعادلات أسية:** $2^x = 8$، و$3^{x-4} = \\frac{1}{9}$.\n- **أمثلة لمعادلات غير أسية (جبرية):** $x^2 = 9$، و$x - 7 = 3^2$ (المتغير هنا في الأساس لا في الأس).\n\n**الخواص الثلاث الأساسية لحل المعادلات الأسية:**\n1. **خاصية تساوي القوى:** إذا كان $a^x = a^y$ حيث $a > 0, a \\neq 1$ فإن **$x = y$**.\n2. **المساواة بالواحد:** إذا كان $a^x = 1$ حيث $a > 0, a \\neq 1$ فإن **$x = 0$**.\n3. **تساوي الأسس:** إذا كان $a^x = b^x$ حيث $a, b > 0$ و$a \\neq b$ فإن **$x = 0$**.',
          },
        },
        {
          id: 'math-t-u1-l2-s2-ex1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ١ (كتاب الوزارة ص ٨): توحيد الأساس والمقلوب الكسري',
            problem:
              'حل كلًا من المعادلات الآتية في $\\mathbb{R}$: (١) $3^{x+1} = 81$؛ (٢) $2^{x-7} = \\frac{1}{32}$؛ (٣) $\\left(\\frac{2}{3}\\right)^{x+2} = \\frac{27}{8}$.',
            steps: [
              {
                id: 'l2-ex1-s1',
                label: 'الخطوة ١: حل المعادلة (١) بكتابة 81 للأساس 3',
                formula: '3^{x+1} = 3^4 \\implies x + 1 = 4 \\implies x = 3',
                justification: 'لأن $81 = 3^4$، تساوت الأساسات فنُساوي الأسّين.',
              },
              {
                id: 'l2-ex1-s2',
                label: 'الخطوة ٢: حل المعادلة (٢) بالأس السالب',
                formula: '2^{x-7} = \\frac{1}{2^5} = 2^{-5} \\implies x - 7 = -5 \\implies x = 2',
                justification: 'حوّلنا $\\frac{1}{32}$ إلى $2^{-5}$ ليصبح الأساس $2$ في الطرفين.',
              },
              {
                id: 'l2-ex1-s3',
                label: 'الخطوة ٣: حل المعادلة (٣) بقلب الكسر وعكس إشارة الأس',
                formula:
                  '\\left(\\frac{2}{3}\\right)^{x+2} = \\left(\\frac{3}{2}\\right)^3 = \\left(\\frac{2}{3}\\right)^{-3} \\implies x + 2 = -3 \\implies x = -5',
                justification: 'عند قلب الكسر من $\\frac{3}{2}$ إلى $\\frac{2}{3}$ تتغيّر إشارة الأس من $+3$ إلى $-3$.',
              },
            ],
            finalAnswer: 'الحلول: (١) $x = 3$، (٢) $x = 2$، (٣) $x = -5$.',
            checkNote:
              'التحقق من (١): $3^{3+1} = 3^4 = 81$ ✓. جرّب بنفسك التعويض في (٢): $2^{2-7} = 2^{-5} = \\frac{1}{32}$ ✓، وفي (٣): $\\left(\\frac{2}{3}\\right)^{-5+2} = \\left(\\frac{2}{3}\\right)^{-3} = \\frac{27}{8}$ ✓.',
          },
        },
        {
          id: 'math-t-u1-l2-s2-ex2',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٢ (كتاب الوزارة ص ٨–٩): تطبيق قانون قوة القوة والأس التربيعي',
            problem:
              'حل كلًا من المعادلات الآتية في $\\mathbb{R}$: (١) $9^{x+2} = 3^x$؛ (٢) $125^{x+1} = 625^{x-1}$؛ (٣) $\\left(\\frac{3}{2}\\right)^{5-3x} = \\left(\\frac{4}{9}\\right)^{2x-7}$؛ (٤) $2^{x^2} = 16^{3-x}$.',
            steps: [
              {
                id: 'l2-ex2-s1',
                label: 'الخطوة ١: حل (١) بتوحيد الأساس على 3',
                formula: '(3^2)^{x+2} = 3^x \\implies 3^{2x+4} = 3^x \\implies 2x + 4 = x \\implies x = -4',
                justification: 'استبدلنا $9$ بـ $3^2$ وضربنا الأس $2$ في المقدار $(x+2)$ كاملًا.',
              },
              {
                id: 'l2-ex2-s2',
                label: 'الخطوة ٢: حل (٢) بتوحيد الأساس على 5',
                formula:
                  '(5^3)^{x+1} = (5^4)^{x-1} \\implies 5^{3x+3} = 5^{4x-4} \\implies 3x + 3 = 4x - 4 \\implies x = 7',
                justification: 'لأن $125 = 5^3$ و$625 = 5^4$، ثم نحل المعادلة الخطية.',
              },
              {
                id: 'l2-ex2-s3',
                label: 'الخطوة ٣: حل (٣) بكتابة $\\frac{4}{9}$ في صورة $\\left(\\frac{3}{2}\\right)^{-2}$',
                formula:
                  '\\left(\\frac{3}{2}\\right)^{5-3x} = \\left(\\left(\\frac{3}{2}\\right)^{-2}\\right)^{2x-7} = \\left(\\frac{3}{2}\\right)^{-4x+14} \\implies 5 - 3x = -4x + 14 \\implies x = 9',
                justification: 'ضربنا $-2$ في $(2x - 7)$ مع الانتباه لإشارة السالب: $-2 \\times (-7) = +14$.',
              },
              {
                id: 'l2-ex2-s4',
                label: 'الخطوة ٤: حل (٤) — معادلة ذات أس تربيعي',
                formula:
                  '2^{x^2} = (2^4)^{3-x} = 2^{12-4x} \\implies x^2 + 4x - 12 = 0 \\implies (x+6)(x-2) = 0 \\implies x \\in \\{-6, 2\\}',
                justification: 'كوّنّا معادلة تربيعية صفرية وحلّلناها لإيجاد الجذرين معًا.',
              },
            ],
            finalAnswer: 'الحلول: (١) $x = -4$، (٢) $x = 7$، (٣) $x = 9$، (٤) $x \\in \\{-6, 2\\}$.',
          },
        },
        {
          id: 'math-t-u1-l2-s2-ex3',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٣ (كتاب الوزارة ص ٩): المساواة بالواحد وتساوي الأسس',
            problem: 'حل كلًا من المعادلتين الآتيتين في $\\mathbb{R}$: (١) $4^{x^2-9} = 1$؛ (٢) $2^{x+1} = 3^{x+1}$.',
            steps: [
              {
                id: 'l2-ex3-s1',
                label: 'الخطوة ١: حل (١) باستخدام خاصية $a^x = 1 \\implies x = 0$',
                formula: 'x^2 - 9 = 0 \\implies x^2 = 9 \\implies x = \\pm\\sqrt{9} = \\pm 3',
                justification: 'لا ننسى الإشارة الموجبة والسالبة عند أخذ الجذر التربيعي للعدد $9$.',
              },
              {
                id: 'l2-ex3-s2',
                label: 'الخطوة ٢: حل (٢) باستخدام خاصية $a^x = b^x \\implies x = 0$',
                formula: '2^{x+1} = 3^{x+1} \\implies x + 1 = 0 \\implies x = -1',
                justification: 'الأساسان $2$ و$3$ موجبان ومختلفان، والأس متساوٍ في الطرفين، فلابد أن يكون صفرًا.',
              },
            ],
            finalAnswer: 'الحلول: (١) $x = \\pm 3$، (٢) $x = -1$.',
          },
        },
        {
          id: 'math-t-u1-l2-s2-ex4',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٤ (كتاب الوزارة ص ٩): تبسيط الكسور الأسية قبل الحل',
            problem:
              'أوجد قيمة $n$ في كل مما يأتي: (١) $\\frac{2^n \\times 9^{n+1}}{18^n} = 3^n$؛ (٢) $\\frac{12^{n-1}}{2^{n-1} \\times 3^{n-1}} = 1$.',
            steps: [
              {
                id: 'l2-ex4-s1',
                label: 'الخطوة ١: حل (١) بتحليل الأساسات إلى 2 و3',
                formula:
                  '\\frac{2^n \\times (3^2)^{n+1}}{(2 \\times 3^2)^n} = \\frac{2^n \\times 3^{2n+2}}{2^n \\times 3^{2n}} = 3^{2n+2-2n} = 3^2 = 3^n \\implies n = 2',
                justification: 'اختُصر $2^n$ من البسط والمقام، وتبقّت $3^2 = 3^n$.',
              },
              {
                id: 'l2-ex4-s2',
                label: 'الخطوة ٢: حل (٢) بتحليل 12 إلى $3 \\times 2^2$',
                formula:
                  '\\frac{3^{n-1} \\times 2^{2n-2}}{2^{n-1} \\times 3^{n-1}} = 2^{(2n-2)-(n-1)} = 2^{n-1} = 1 \\implies n - 1 = 0 \\implies n = 1',
                justification: 'اختُصر $3^{n-1}$، ثم طبّقنا خاصية المساواة بالواحد.',
              },
            ],
            finalAnswer: 'النواتج: (١) $n = 2$، (٢) $n = 1$.',
          },
        },
        {
          id: 'math-t-u1-l2-s2-box-img',
          type: 'imageTile',
          data: {
            src: 'math/u1/fig-u1-l2-box-ex5.svg',
            alt: 'صندوق متوازي مستطيلات أبعاده l = 2ˣ⁺² م و w = 2ˣ⁺¹ م و h = 2ˣ م وحجمه 1 م³',
            caption: 'مثال ٥ (كتاب الوزارة ص ١٠): صندوق كرتون حجمه $1\\text{ م}^3$؛ أوجد أبعاده الثلاثة.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-t-u1-l2-s2-ex5',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٥ (كتاب الوزارة ص ١٠): أبعاد صندوق حجمه $1\\text{ م}^3$',
            problem: 'صندوق من الكرتون على شكل متوازي مستطيلات أبعاده $2^{x+2}$ و$2^{x+1}$ و$2^x$ متر، وحجمه $1\\text{ م}^3$. أوجد أبعاده.',
            given: ['حجم متوازي المستطيلات $= l \\times w \\times h = 1\\text{ م}^3$'],
            steps: [
              {
                id: 'l2-ex5-s1',
                label: 'الخطوة ١: تكوين المعادلة الأسية للحجم وجمع الأسس',
                formula: '2^{x+2} \\times 2^{x+1} \\times 2^x = 1 \\implies 2^{3x+3} = 1',
                justification: 'جمعنا أسس القوى ذات الأساس $2$: $(x+2)+(x+1)+x = 3x + 3$.',
              },
              {
                id: 'l2-ex5-s2',
                label: 'الخطوة ٢: إيجاد قيمة $x$',
                formula: '3x + 3 = 0 \\implies 3x = -3 \\implies x = -1',
                justification: 'بما أن الطرف الأيمن $1$، فإن الأس يساوي صفرًا.',
              },
              {
                id: 'l2-ex5-s3',
                label: 'الخطوة ٣: التعويض لإيجاد الأبعاد الثلاثة',
                formula: 'l = 2^{-1+2} = 2\\text{ م}, \\quad w = 2^{-1+1} = 2^0 = 1\\text{ م}, \\quad h = 2^{-1} = \\frac{1}{2}\\text{ م}',
                justification: 'التحقق من الحجم: $2 \\times 1 \\times \\frac{1}{2} = 1\\text{ م}^3$ ✓.',
              },
            ],
            finalAnswer: 'أبعاد الصندوق هي: $2\\text{ م}$، و$1\\text{ م}$، و$\\frac{1}{2}\\text{ م}$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u1-l2-s3',
      title: 'تدريب متدرج: من الترتيب إلى التطبيق الهندسي',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u1-l2-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'رتّب خطوات حل المعادلة $\\left(\\frac{3}{2}\\right)^{5-3x} = \\left(\\frac{4}{9}\\right)^{2x-7}$ في $\\mathbb{R}$:',
            items: [
              {
                id: 'l2-ord-1',
                label: 'كتابة $\\frac{4}{9}$ في صورة مربع كسري: $\\left(\\frac{3}{2}\\right)^{5-3x} = \\left(\\left(\\frac{2}{3}\\right)^2\\right)^{2x-7}$',
              },
              {
                id: 'l2-ord-2',
                label: 'قلب الكسر وعكس إشارة الأس: $\\left(\\frac{3}{2}\\right)^{5-3x} = \\left(\\left(\\frac{3}{2}\\right)^{-2}\\right)^{2x-7}$',
              },
              {
                id: 'l2-ord-3',
                label: 'تطبيق قانون قوة القوة: $\\left(\\frac{3}{2}\\right)^{5-3x} = \\left(\\frac{3}{2}\\right)^{-4x+14}$',
              },
              {
                id: 'l2-ord-4',
                label: 'مساواة الأسّين: $5 - 3x = -4x + 14$',
              },
              {
                id: 'l2-ord-5',
                label: 'حل المعادلة الخطية: $x = 9$',
              },
            ],
            correctOrder: ['l2-ord-1', 'l2-ord-2', 'l2-ord-3', 'l2-ord-4', 'l2-ord-5'],
            feedback: {
              correct: 'ممتاز يا متعلم! توحيد الأساس الكسري بعكس إشارة الأس يضمن دقة الحل $x = 9$.',
              incorrect: 'تذكّر: نُبسّط $\\frac{4}{9}$ أولًا ثم نقلب الكسر ونعكس إشارة الأس قبل تطبيق قوة القوة ومساواة الأسّين.',
            },
          },
        },
        {
          id: 'math-t-u1-l2-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ الشائع في قلب الكسر الأسّي',
            prompt:
              'حاول أحد المتعلمين حل المعادلة $\\left(\\frac{2}{3}\\right)^{x+2} = \\frac{27}{8}$ فوقع في خطأ شائع. انقر على الخطوة الخاطئة:',
            items: [
              {
                id: 'l2-bug-1',
                text: '$\\left(\\frac{2}{3}\\right)^{x+2} = \\frac{3^3}{2^3} = \\left(\\frac{3}{2}\\right)^3$',
                wrongFeedback: 'هذه الخطوة صحيحة تمامًا لأن $27 = 3^3$ و$8 = 2^3$.',
              },
              {
                id: 'l2-bug-2',
                text: '$\\left(\\frac{2}{3}\\right)^{x+2} = \\left(\\frac{2}{3}\\right)^3$',
              },
              {
                id: 'l2-bug-3',
                text: '$x + 2 = 3 \\implies x = 1$',
                wrongFeedback: 'هذه النتيجة مبنية على الخطأ الذي سبقها — ابحث عن خطأ قلب الكسر!',
              },
            ],
            bugItemId: 'l2-bug-2',
            fixedLine: '$\\left(\\frac{2}{3}\\right)^{x+2} = \\left(\\frac{2}{3}\\right)^{-3} \\implies x = -5$',
            fixExplanation:
              'عند قلب الكسر من $\\frac{3}{2}$ إلى $\\frac{2}{3}$ يجب **عكس إشارة الأس** وفق القاعدة $\\left(\\frac{b}{a}\\right)^n = \\left(\\frac{a}{b}\\right)^{-n}$؛ لذا يصبح الأس $-3$ لا $+3$، ويكون الحل الصحيح $x = -5$.',
            cleanLineFeedback: 'هذه الخطوة صحيحة — انتقل للخطوة التي تم فيها قلب الكسر.',
          },
        },
        {
          id: 'math-t-u1-l2-s3-q12-note',
          type: 'richText',
          data: {
            heading: 'ناقش (كتاب الوزارة ص ١١ س١٢): مروان ومريم في حل $16^{x+1} = 64^{x-1}$',
            variant: 'tip',
            body: 'اختار **مروان** الأساس الأولي $2$ فكتب $(2^4)^{x+1} = (2^6)^{x-1} \\implies 4x+4 = 6x-6 \\implies x = 5$، بينما اختارت **مريم** الأساس المشترك $4$ فكتبت $(4^2)^{x+1} = (4^3)^{x-1} \\implies 2x+2 = 3x-3 \\implies x = 5$.\n\n**الاستنتاج:** **كلتا الطريقتين صحيحتان** وتصلان إلى نفس الحل $x = 5$؛ فاختيار أكبر أساس مشترك ($4$) يختصر الحسابات لكن التحليل للأولي ($2$) ينجح دائمًا في جميع الحالات.',
          },
        },
        {
          id: 'math-t-u1-l2-s3-self5-img',
          type: 'imageTile',
          data: {
            src: 'math/u1/fig-u1-l2-self5.svg',
            alt: 'مثلث متساوي الأضلاع طول ضلعه 8ˣ⁺¹ سم ومربع طول ضلعه 6 × 2ˣ⁺² سم',
            caption: 'تقييم ذاتي ⑤ (كتاب الوزارة ص ١٠): إذا تساوى محيط المثلث ومحيط المربع، فما طول ضلع كل منهما؟ (الحل في التلميحات بالأسفل).',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-t-u1-l2-s3-q13-img',
          type: 'imageTile',
          data: {
            src: 'math/u1/fig-u1-l2-q13-cube.svg',
            alt: 'صندوق زجاجي مكعب ضلعا قاعدته 2ˣ⁺¹ سم و 4ˣ سم',
            caption: 'س١٣ حجوم (كتاب الوزارة ص ١١): ضلعا قاعدة المكعب متساويان — أوجد حجمه بوحدة $\\text{سم}^3$.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-t-u1-l2-s3-q14-img',
          type: 'imageTile',
          data: {
            src: 'math/u1/fig-u1-l2-q14-flowerbed.svg',
            alt: 'حوض زهور مستطيل أضلاعه: أعلى 9ʸ سم وأسفل 81ʸ⁻¹ سم ويسار 4²ˣ سم ويمين 2³ˣ⁺² سم',
            caption: 'س١٤ حدائق (كتاب الوزارة ص ١١): ساوى كل ضلعين متقابلين لحساب $x$ و$y$ ثم احسب محيط الحوض.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-q-u1-l2-flowerbed',
          type: 'shortAnswer',
          data: {
            prompt:
              'حدائق (كتاب الوزارة ص ١١ س١٤): من الشكل السابق، أوجد قيمتي $y$ و$x$ وطولي بُعدي حوض الزهور المستطيل ثم احسب **محيطه** بالسنتيمتر.',
            placeholder: 'مثال: y=2 و x=2 والأبعاد 81 و256 والمحيط 674 سم',
            hint: 'ساوى الضلعين الأفقيين $9^y = 81^{y-1}$، ثم ساوى الضلعين الرأسيين $4^{2x} = 2^{3x+2}$، ولا تنسَ أن المحيط $= 2(\\text{الطول} + \\text{العرض})$.',
            quickChips: ['y=2', 'x=2', '81', '256', '674'],
            questionId: 'math-q-u1-l2-flowerbed',
            modelAnswer:
              'من $9^y = 9^{2y-2}$ نجد $y = 2$ (البُعد الأول $= 81\\text{ سم}$)، ومن $2^{4x} = 2^{3x+2}$ نجد $x = 2$ (البُعد الثاني $= 256\\text{ سم}$)، إذن المحيط $= 2(81 + 256) = 674\\text{ سم}$.',
            localFormulaTokens: ['y=2', 'x=2', '81', '256', '674'],
            localRequiredFormulaTokens: ['674'],
          },
        },
        {
          id: 'math-t-u1-l2-s3-q15-img',
          type: 'imageTile',
          data: {
            src: 'math/u1/fig-u1-l2-q15-polygons.svg',
            alt: 'سلسلة ديكورية معلقة من سلكين تضم تساعي منتظم وسداسي منتظم وخماسي منتظم، بضلعي (1/8)ˣ و 2ˣ⁺⁸',
            caption: 'س١٥ ديكور (كتاب الوزارة ص ١١): المضلعات المنتظمة الثلاثة تشترك في طول الضلع — ما قيمة $x$؟',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-q-u1-l2-polygons',
          type: 'shortAnswer',
          data: {
            prompt:
              'ديكور (كتاب الوزارة ص ١١ س١٥): اكتب المعادلة الأسية التي تعبّر عن تساوي طولي الضلعين $2^{x+8}$ و$\\left(\\frac{1}{8}\\right)^x$ وأوجد قيمة $x$.',
            placeholder: 'مثال: 2^(x+8)=2^-3x ومنها 4x=-8 إذن x=-2',
            hint: 'تذكّر أن $\\frac{1}{8} = 2^{-3}$، ثم طبّق قانون قوة القوة على $\\left(2^{-3}\\right)^x$.',
            quickChips: ['2^-3x', 'x+8=-3x', '4x=-8', 'x=-2'],
            questionId: 'math-q-u1-l2-polygons',
            modelAnswer:
              '$2^{x+8} = (2^{-3})^x = 2^{-3x} \\implies x + 8 = -3x \\implies 4x = -8 \\implies x = -2$. (طول الضلع المشترك $= 2^6 = 64$).',
            localFormulaTokens: ['2^-3x', '4x=-8', 'x=-2'],
            localRequiredFormulaTokens: ['x=-2'],
          },
        },
        {
          id: 'math-t-u1-l2-s3-hints',
          type: 'accordion',
          data: {
            heading: 'تلميحات وحلول موثّقة (التقييم الذاتي ١–٥ وس١١ وس١٣ وس١٦)',
            openMode: 'multiple',
            items: [
              {
                id: 'l2-acc-se1',
                title: 'تقييم ذاتي ① (ص ٨)',
                body: '- ① $2^{x-2} = 8 = 2^3 \\implies x = 5$.\n- ② $\\left(\\frac{1}{2}\\right)^{2x-1} = 32 \\implies 2^{1-2x} = 2^5 \\implies x = -2$.\n- ③ $\\frac{125}{27} = \\left(\\frac{3}{5}\\right)^{x+2} \\implies \\left(\\frac{3}{5}\\right)^{-3} = \\left(\\frac{3}{5}\\right)^{x+2} \\implies x = -5$.',
              },
              {
                id: 'l2-acc-se2',
                title: 'تقييم ذاتي ② (ص ٨)',
                body: '- ① $27^{x-1} = 3^{2x} \\implies 3^{3x-3} = 3^{2x} \\implies x = 3$.\n- ② $64^{x+1} = 4^{x+7} \\implies 4^{3x+3} = 4^{x+7} \\implies 2x = 4 \\implies x = 2$.\n- ③ $\\frac{2^{x^2}}{16^x} = 32 \\implies 2^{x^2-4x} = 2^5 \\implies x^2 - 4x - 5 = 0 \\implies (x-5)(x+1) = 0 \\implies x \\in \\{-1, 5\\}$.',
              },
              {
                id: 'l2-acc-se3',
                title: 'تقييم ذاتي ③ (ص ٩)',
                body: '- ① $2^{x^2} \\times 2^x = 1 \\implies 2^{x^2+x} = 1 \\implies x(x+1) = 0 \\implies x \\in \\{-1, 0\\}$.\n- ② $\\left(\\frac{1}{2}\\right)^{2a-1} = 5^{1-2a} = \\left(\\frac{1}{5}\\right)^{2a-1} \\implies 2a - 1 = 0 \\implies a = \\frac{1}{2}$.',
              },
              {
                id: 'l2-acc-se4',
                title: 'تقييم ذاتي ④ (ص ٩)',
                body: '- ① $\\frac{4^x \\times 9^{2-x}}{6^{2x}} = 1 \\implies 3^{4-4x} = 1 \\implies 4 - 4x = 0 \\implies x = 1$.\n- ② $\\frac{2^x \\times 3^x}{12^x} = \\frac{1}{2} \\implies \\left(\\frac{6}{12}\\right)^x = \\frac{1}{2} \\implies \\left(\\frac{1}{2}\\right)^x = \\left(\\frac{1}{2}\\right)^1 \\implies x = 1$.',
              },
              {
                id: 'l2-acc-se5',
                title: 'تقييم ذاتي ⑤ (ص ١٠): مثلث متساوي الأضلاع ومربع متساويا المحيط',
                body: 'محيط المثلث $= 3 \\times 8^{x+1} = 3 \\times 2^{3x+3}$. ومحيط المربع $= 4 \\times 6 \\times 2^{x+2} = 24 \\times 2^{x+2} = 3 \\times 8 \\times 2^{x+2} = 3 \\times 2^{x+5}$.\nوبالمساواة وحذف $3$: $2^{3x+3} = 2^{x+5} \\implies 3x + 3 = x + 5 \\implies x = 1$.\nإذن طول ضلع المثلث $= 8^2 = 64\\text{ سم}$، وطول ضلع المربع $= 6 \\times 2^3 = 48\\text{ سم}$ (والمحيط المشترك $= 192\\text{ سم}$).',
              },
              {
                id: 'l2-acc-q11-q13',
                title: 'س١١ وس١٣ (ص ١١)',
                body: '- **س١١:** $\\frac{7^{2n} \\times 5^{4n} \\times 3^{4n}}{7^{-n} \\times 3^{4n} \\times 5^{4n}} = 7^{3n} = 343 = 7^3 \\implies n = 1 \\implies 6^{2n} = 6^2 = 36$.\n- **س١٣ (المكعب):** لأن قاعدة المكعب مربعة: $4^x = 2^{x+1} \\implies 2^{2x} = 2^{x+1} \\implies x = 1$. طول الحرف $= 4^1 = 4\\text{ سم}$، والحجم $= 4^3 = 64\\text{ سم}^3$.',
              },
              {
                id: 'l2-acc-q16',
                title: 'س١٦ تفكير إبداعي (ص ١١)',
                body: '- ① $2^x + 2^{x+1} + 2^{x+2} = 112 \\implies 2^x(1 + 2 + 4) = 112 \\implies 7 \\times 2^x = 112 \\implies 2^x = 16 = 2^4 \\implies x = 4$.\n- ② $2 \\times 3^{x+1} - 3^x = 5^{x+1} - 2 \\times 5^x \\implies 3^x(6 - 1) = 5^x(5 - 2) \\implies 5 \\times 3^x = 3 \\times 5^x \\implies 3^{x-1} = 5^{x-1} \\implies x = 1$.',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u1-l2-s4',
      title: 'تقييم الدرس ونشاط الوحدة الأولى (ص ١٠–١٢)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u1-l2-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. إذا كان $2^{x-3} = 1$، فما قيمة $x$؟',
            sourceTag: 'كتاب الوزارة ص ١٠ س١',
            randomizeOptions: true,
            options: [
              { id: 'a', text: '$0$', isCorrect: false, feedback: 'عند التعويض بـ $0$ نحصل على $2^{-3} = \\frac{1}{8} \\neq 1$.' },
              { id: 'b', text: '$1$', isCorrect: false, feedback: 'عند التعويض بـ $1$ نحصل على $2^{-2} = \\frac{1}{4} \\neq 1$.' },
              { id: 'c', text: '$2$', isCorrect: false, feedback: 'عند التعويض بـ $2$ نحصل على $2^{-1} = \\frac{1}{2} \\neq 1$.' },
              { id: 'd', text: '$3$', isCorrect: true, feedback: 'أحسنت! لأن $2^0 = 1$ فإن $x - 3 = 0$ ومنها $x = 3$.' },
            ],
            explanation: 'بخاصية المساواة بالواحد الصحيح ($a^k = 1 \\implies k = 0$)، نضع $x - 3 = 0$ فنحصل على $x = 3$.',
          },
        },
        {
          id: 'math-t-u1-l2-s4-q2',
          type: 'mcqQuestion',
          data: {
            question: '٢. إذا كان $2^x = 8$، فما قيمة $x$؟',
            sourceTag: 'كتاب الوزارة ص ١٠ س٢',
            randomizeOptions: true,
            options: [
              { id: 'a', text: '$1$', isCorrect: false, feedback: 'القيمة $2^1 = 2$ وليست $8$؛ كرّر ضرب $2$ في نفسها.' },
              { id: 'b', text: '$2$', isCorrect: false, feedback: 'القيمة $2^2 = 4$ وليست $8$؛ نحتاج عاملًا إضافيًا من $2$.' },
              { id: 'c', text: '$3$', isCorrect: true, feedback: 'صحيح تمامًا! لأن $8 = 2 \\times 2 \\times 2 = 2^3$ فإن $x = 3$.' },
              { id: 'd', text: '$4$', isCorrect: false, feedback: 'القيمة $2^4 = 16$ وهي ضعف $8$؛ راجع التحليل.' },
            ],
            explanation: 'نكتب $8 = 2^3$ فتصبح المعادلة $2^x = 2^3$، وبمساواة الأسّين نجد $x = 3$.',
          },
        },
        {
          id: 'math-t-u1-l2-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. إذا كان $3^{-x} = 3$، فما قيمة $x$؟',
            sourceTag: 'كتاب الوزارة ص ١٠ س٣',
            randomizeOptions: true,
            options: [
              { id: 'a', text: '$-3$', isCorrect: false, feedback: 'عند التعويض بـ $-3$ يصبح الطرف الأيسر $3^3 = 27 \\neq 3$.' },
              { id: 'b', text: '$-1$', isCorrect: true, feedback: 'ممتاز! الطرف الأيمن $3^1$، إذن $-x = 1$ ومنها $x = -1$.' },
              { id: 'c', text: '$1$', isCorrect: false, feedback: 'انتبه لإشارة السالب: $3^{-1} = \\frac{1}{3}$ وليست $3$.' },
              { id: 'd', text: '$3$', isCorrect: false, feedback: 'عند التعويض بـ $3$ نحصل على $3^{-3} = \\frac{1}{27} \\neq 3$.' },
            ],
            explanation: 'العدد $3$ يعني $3^1$؛ لذا $3^{-x} = 3^1 \\implies -x = 1 \\implies x = -1$.',
          },
        },
        {
          id: 'math-t-u1-l2-s4-q4',
          type: 'mcqQuestion',
          data: {
            question: '٤. إذا كان $3^{x+2} = 3^{2x-1}$، فما قيمة $x$؟',
            sourceTag: 'كتاب الوزارة ص ١٠ س٤',
            randomizeOptions: true,
            options: [
              { id: 'a', text: '$2$', isCorrect: false, feedback: 'بالتعويض: $3^4 \\neq 3^3$؛ تأكد من جمع $2 + 1$ عند نقل $-1$.' },
              { id: 'b', text: '$3$', isCorrect: true, feedback: 'صحيح! $x + 2 = 2x - 1 \\implies 2 + 1 = 2x - x \\implies x = 3$.' },
              { id: 'c', text: '$4$', isCorrect: false, feedback: 'بالتعويض: $3^6 \\neq 3^7$؛ أعد حل المعادلة الخطية.' },
              { id: 'd', text: '$5$', isCorrect: false, feedback: 'بالتعويض: $3^7 \\neq 3^9$؛ القيمة أكبر من الحل الصحيح.' },
            ],
            explanation: 'بتساوي الأساس $3$ نُساوي الأسّين: $x + 2 = 2x - 1 \\implies x = 3$ (والتحقق: $3^5 = 3^5$).',
          },
        },
        {
          id: 'math-t-u1-l2-s4-q5',
          type: 'mcqQuestion',
          data: {
            question: '٥. إذا كان $5^{x-1} = 3^{x-1}$، فما قيمة $x$؟',
            sourceTag: 'كتاب الوزارة ص ١٠ س٥',
            randomizeOptions: true,
            options: [
              { id: 'a', text: '$1$', isCorrect: true, feedback: 'أحسنت! الأساسان مختلفان والأس متساوٍ، إذن $x - 1 = 0 \\implies x = 1$.' },
              { id: 'b', text: '$0$', isCorrect: false, feedback: 'التعويض بـ $0$ يعطي $\\frac{1}{5} = \\frac{1}{3}$ وهي عبارة خاطئة.' },
              { id: 'c', text: '$3$', isCorrect: false, feedback: 'التعويض بـ $3$ يعطي $25 = 9$ وهي عبارة خاطئة.' },
              { id: 'd', text: '$5$', isCorrect: false, feedback: 'التعويض بـ $5$ يعطي $625 = 81$ وهي عبارة خاطئة.' },
            ],
            explanation: 'بخاصية تساوي الأسس مع اختلاف الأساسين الموجبين ($5 \\neq 3$): يجب أن يكون الأس صفرًا أي $x - 1 = 0 \\implies x = 1$.',
          },
        },
        {
          id: 'math-t-u1-l2-s4-q6',
          type: 'mcqQuestion',
          data: {
            question: '٦. إذا كان $9^x = 27$، فما قيمة $x$؟',
            sourceTag: 'كتاب الوزارة ص ١٠ س٦',
            randomizeOptions: true,
            options: [
              { id: 'a', text: '$\\frac{2}{3}$', isCorrect: false, feedback: 'انتبه: نقسم $3$ على $2$ لا العكس، لأن $2x = 3$.' },
              { id: 'b', text: '$\\frac{1}{3}$', isCorrect: false, feedback: 'العدد $9 = 3^2$ وليس $3^9$؛ وحّد الأساس على $3$.' },
              { id: 'c', text: '$3$', isCorrect: false, feedback: 'القيمة $9^3 = 729$ وهي أكبر بكثير من $27$.' },
              { id: 'd', text: '$\\frac{3}{2}$', isCorrect: true, feedback: 'رائع! $(3^2)^x = 3^3 \\implies 2x = 3 \\implies x = \\frac{3}{2}$.' },
            ],
            explanation: 'بتوحيد الأساس على $3$: $3^{2x} = 3^3 \\implies 2x = 3 \\implies x = \\frac{3}{2}$.',
          },
        },
        {
          id: 'math-t-u1-l2-s4-q7',
          type: 'mcqQuestion',
          data: {
            question: '٧. إذا كان $5^{2x-1} = \\left(\\frac{1}{5}\\right)^{-7}$، فما قيمة $x$؟',
            sourceTag: 'كتاب الوزارة ص ١٠ س٧',
            randomizeOptions: true,
            options: [
              { id: 'a', text: '$4$', isCorrect: true, feedback: 'ممتاز! $\\left(\\frac{1}{5}\\right)^{-7} = 5^7$، إذن $2x - 1 = 7 \\implies x = 4$.' },
              { id: 'b', text: '$2$', isCorrect: false, feedback: 'التعويض بـ $2$ يعطي $5^3$ وليس $5^7$.' },
              { id: 'c', text: '$3$', isCorrect: false, feedback: 'التعويض بـ $3$ يعطي $5^5$ وليس $5^7$.' },
              { id: 'd', text: '$5$', isCorrect: false, feedback: 'التعويض بـ $5$ يعطي $5^9$ وليس $5^7$.' },
            ],
            explanation: 'نقلب الكسر مع عكس إشارة الأس: $\\left(\\frac{1}{5}\\right)^{-7} = 5^7$، فتصبح $2x - 1 = 7 \\implies 2x = 8 \\implies x = 4$.',
          },
        },
        {
          id: 'math-t-u1-l2-s4-q8',
          type: 'mcqQuestion',
          data: {
            question: '٨. إذا كان $3^x + 3^x = 6$، فما قيمة $x$؟',
            sourceTag: 'كتاب الوزارة ص ١٠ س٨',
            randomizeOptions: true,
            options: [
              { id: 'a', text: '$2$', isCorrect: false, feedback: 'التعويض بـ $2$ يعطي $9 + 9 = 18 \\neq 6$.' },
              { id: 'b', text: '$1$', isCorrect: true, feedback: 'أحسنت! $2 \\times 3^x = 6 \\implies 3^x = 3^1 \\implies x = 1$.' },
              { id: 'c', text: '$3$', isCorrect: false, feedback: 'التعويض بـ $3$ يعطي $27 + 27 = 54 \\neq 6$.' },
              { id: 'd', text: '$9$', isCorrect: false, feedback: 'القيمة $3^9$ ضخمة جدًا؛ اجمع الحدين المتشابهين أولًا.' },
            ],
            explanation: 'بجمع الحدين المتشابهين: $3^x + 3^x = 2 \\times 3^x = 6 \\implies 3^x = 3 \\implies x = 1$.',
          },
        },
        {
          id: 'math-t-u1-l2-s4-key',
          type: 'richText',
          data: {
            heading: 'مفتاح الإجابات الموثّق لتمارين ص ١٠–١١ ونشاط الوحدة (ص ١٢)',
            variant: 'callout',
            body: '**س٩ (حل في $\\mathbb{R}$):**\n① $x = 2$ · ② $x = 0$ · ③ $x = \\frac{1}{4}$ · ④ $x = -\\frac{1}{3}$ · ⑤ $x = 1$ · ⑥ $x = -2$ · ⑦ $x = -7$ · ⑧ $x = -2$ · ⑨ $x = 3$.\n\n**س١٠ (مجموعة الحل في $\\mathbb{R}$):**\n① $\\{-1\\}$ · ② $\\{-1\\}$ · ③ $\\{-18\\}$ · ④ $\\{-6\\}$ · ⑤ $\\{1\\}$ · ⑥ $\\{3\\}$.\n\n**نشاط الوحدة الأولى (ص ١٢ — النمو الأسي):** صُغ بنفسك موقفًا حياتيًا يتضاعف بمعدل ثابت (مثل تكاثر البكتيريا أو تزايد المشاهدات)، واكتب معادلته على الصورة $a^x = b$ ثم حلّها وتحقق من النتيجة بالتعويض.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u1-l2-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u1-l2-s5-map',
          type: 'richText',
          data: {
            heading: 'ملخص أنماط حل المعادلات الأسية',
            variant: 'callout',
            body: '- **تساوي الأساسات:** $a^x = a^y \\implies x = y$ ($a > 0, a \\neq 1$).\n- **المساواة بالواحد:** $a^x = 1 \\implies x = 0$.\n- **تساوي الأسس:** $a^x = b^x$ مع $a \\neq b$ و$a, b > 0 \\implies x = 0$.\n- **مقلوب الكسر:** $\\left(\\frac{b}{a}\\right)^n = \\left(\\frac{a}{b}\\right)^{-n}$.\n- **وجود جمع أو طرح:** أخرج القوة الأصغر عاملًا مشتركًا قبل القسمة.\n- **الخطوة الأخيرة دائمًا:** تحقّق بالتعويض في المعادلة الأصلية!',
          },
        },
        {
          id: 'math-t-u1-l2-s5-infographic',
          type: 'imageTile',
          data: {
            src: 'math/u1/infographic-u1-l2.png',
            alt: 'إنفوجرافيك دليل حل المعادلات الأسية والخواص الثلاث والفخاخ الهندسية',
            caption: 'خريطة بصرية للخواص الذهبية الثلاث وتوحيد الأساس وعكس إشارة الأس وإخراج العامل المشترك',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'math-t-u1-l2-s5-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'ملخص صوتي ذكي: فخاخ المعادلات الأسية والتحقق الذهبي (٥:٤٥ د)',
            src: 'math/u1/summary-u1-l2.mp3',
            vttSrc: 'math/u1/summary-u1-l2.vtt',
            durationSec: 345,
            transcript:
              'الانتقال من مجهول على الأرض مثل $x^2 = 9$ إلى مجهول في الأس مثل $2^x = 8$ ينقلنا فورًا إلى نظام التضاعف السريع؛ كما في الانشطار الثنائي للبكتيريا التي تصل إلى $1024$ خلية خلال $10$ ساعات فقط لأن $2^{10} = 1024$.\n' +
              'إلى جانب قاعدة تساوي الأساسات، تظهر قاعدة المساواة بالواحد عندما تساوي القوة $1$، أي أن الأس يساوي صفرًا؛ وبها تحل مسألة الصندوق ذي الحجم $1$ م$^3$ لتنكشف أبعاده الحقيقية: $2$ م و$1$ م و$\\frac{1}{2}$ م. وبالمثل ينعدم الأس عند تساوي الأسين لاختلاف الأساسين.\n' +
              'الفخ الأول هو قلب الكسر في معادلة مثل $\\left(\\frac{2}{3}\\right)^{x+2} = \\frac{27}{8}$: قلب $\\frac{3}{2}$ إلى $\\frac{2}{3}$ يعكس إشارة الأس ليصبح $-3$، فنجد $x + 2 = -3$ أي $x = -5$؛ ونفس المنطق يحل مسألة المضلعات بتحويل $\\frac{1}{8}$ إلى $2^{-3}$ لتكون $x = -2$.\n' +
              'الفخ الثاني في وجود جمع مثل $3^x + 3^x = 6$ أو $2^x + 2^{x+1} + 2^{x+2} = 112$: الجمع يكسر قواعد الضرب، لذا نُخرج أصغر قوة عاملًا مشتركًا فتنكمش المعادلة إلى $7 \\times 2^x = 112$ أي $x = 4$.\n' +
              'وتمتد المعادلات إلى الهندسة في حديقة الزهور المستطيلة بمحيط $674$ سم ومساواة المحيطات عند $x = 1$، مع الختام بالتحقق الذهبي السريع بالتعويض في المعادلة الأصلية في خمس ثوانٍ.',
          },
        },
        {
          id: 'math-t-u1-l2-s5-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'ملخص مرئي بالسبورة البيضاء: الوحدة الأولى — الأعداد والعمليات عليها (٧:٣٩ د)',
            src: 'math/u1/video-u1.mp4',
            vttSrc: 'math/u1/video-u1.vtt',
            poster: 'math/u1/cover-u1-l2.jpg',
            durationSec: 459,
            aspect: 'landscape',
            transcript:
              'شرح شامل بالسبورة البيضاء للوحدة الأولى (الدرسان ١-١ و١-٢): يبدأ بالأسس في واقعنا من حجم الحوض المكعب $2^{21}$ سم$^3$ وتضاعف البكتيريا $2^x = 1024 \\implies x = 10$ ساعات، ثم ترسانة قوانين القوى والأس الصفري وقوة القوة وتصحيح ترتيب العمليات عند أسماء وخالد ($a^{10}$).\n' +
              'ينتقل الشرح إلى الخواص الثلاث الذهبية للمعادلات الأسية وتطبيقها على صندوق الحجم $1$ ($x = -1$)، ثم مطب المقلوب وعكس إشارة الأس ($x = -5$)، واستخراج العامل المشترك الأصغر ($7 \\times 2^x = 112 \\implies x = 4$)، وتطبيق تساوي محيط المثلث والمربع ($192$ سم)، وصولًا إلى عادة التحقق الذهبي السريع بالتعويض في المعادلة الأصلية.',
          },
        },
        {
          id: 'math-t-u1-l2-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (١٠ بطاقات)',
            cards: MATH_U1_L2_FLASHCARDS.map((card) => ({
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
