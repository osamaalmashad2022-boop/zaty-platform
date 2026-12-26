import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U3_L1_FLASHCARDS } from './u3-flashcards';

export const MATH_U3_L1_RUBRIC_Q10: QuestionRubric = {
  questionId: 'math-q-u3-l1-q10',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l1',
  sectionId: 'math-p3t1-u3-l1-s3',
  prompt:
    'س١٠ (كتاب الوزارة ص ٥٣): في الشكل المقابل إذا كان المضلع $ABCD \\sim EBGF$، وكان $AD = 6$ سم، $DC = 7.5$ سم، $AE = 9$ سم، $EB = 6$ سم، فأوجد قيمتي $x$ ($=FG$) و$y$ ($=EF$).',
  modelAnswer:
    'أولًا نحسب طول الضلع الكلي $AB = AE + EB = 9 + 6 = 15$ سم.\nمن ترتيب الرؤوس في $ABCD \\sim EBGF$:\n$$\\frac{AB}{EB} = \\frac{DC}{GF} = \\frac{AD}{EF}$$\nنسبة التشابه $k = \\frac{15}{6} = \\frac{5}{2}$.\nإذن $\\frac{7.5}{x} = \\frac{5}{2} \\implies x = 3$ سم، و$\\frac{6}{y} = \\frac{5}{2} \\implies y = 2.4$ سم.',
  requiredConcepts: [
    'حساب طول الضلع الكلي $AB = 9 + 6 = 15$ سم وتحديد نسبة التشابه $\\frac{15}{6} = \\frac{5}{2}$',
    'كتابة التناسب الصحيح حسب ترتيب الرؤوس $x = 3$ سم و$y = 2.4$ سم',
  ],
  acceptedFormulas: ['k=5/2', 'x=3', 'y=2.4'],
  commonMisconceptions: [
    'أخذ النسبة $\\frac{9}{6}$ بدل $\\frac{15}{6}$ لأن $AE$ جزء من الضلع وليس الضلع المناظر كاملًا',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U3_L1_RUBRIC_Q12: QuestionRubric = {
  questionId: 'math-q-u3-l1-q12',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l1',
  sectionId: 'math-p3t1-u3-l1-s3',
  prompt:
    'س١٢ (كتاب الوزارة ص ٥٣): مضلعان متشابهان أطوال أضلاع الأول $3, 5, 6, 8, 10$ سم، ومحيط المضلع الثاني $80$ سم. أوجد نسبة التشابه وأطوال أضلاع المضلع الثاني.',
  modelAnswer:
    'محيط المضلع الأول $= 3 + 5 + 6 + 8 + 10 = 32$ سم.\nالنسبة بين المحيطين $= \\frac{80}{32} = \\frac{5}{2} = 2.5$.\nبضرب كل ضلع في $2.5$ تكون أطوال أضلاع المضلع الثاني: $7.5, 12.5, 15, 20, 25$ سم.\n(للتحقق: مجموعها $= 80$ سم).',
  requiredConcepts: [
    'حساب محيط المضلع الأول $= 32$ سم ثم نسبة المحيطين $= \\frac{80}{32} = 2.5$',
    'إيجاد جميع الأضلاع المناظرة: $7.5, 12.5, 15, 20, 25$ سم',
  ],
  acceptedFormulas: ['32', '2.5', '7.5', '12.5', '15', '20', '25'],
  commonMisconceptions: [
    'الضرب في مربع نسبة التشابه بدل نسبة التشابه نفسها عند التعامل مع المحيطات والأطوال',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U3_LESSON_1: LessonPack = {
  id: 'math-p3t1-u3-l1',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u3',
  order: 1,
  title: 'تشابه المضلعات',
  subtitle: 'الوحدة الثالثة: الهندسة — شرطا التشابه، ترتيب الرؤوس، والأشكال الرباعية الخاصة (كتاب الوزارة ص ٤٨–٥٤)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'math/u3/cover-u3-l1.jpg',
  summary:
    'يتعرّف المتعلم شرطَي تشابه مضلعين معًا (تساوي الزوايا المتناظرة وتناسب الأضلاع المتناظرة)، وأهمية ترتيب الرؤوس، وشروط تشابه المستطيلات والمعيّنات والمضلعات المنتظمة، وعلاقة نسبة التشابه بالمحيطات.',
  objectives: [
    'تعرُّف شروط تشابه مضلعين والتحقق منها بدقة.',
    'حساب نسبة التشابه وإيجاد الأطوال والزوايا والمحيطات المجهولة.',
    'توظيف التشابه في مشكلات حياتية (نماذج التماثيل، الشاشات، والعروض التقديمية).',
  ],
  nextLessonId: 'math-p3t1-u3-l2',
  mediaAssets: [
    'math/u3/cover-u3-l1.jpg',
    'math/u3/fig-u3-l1-similarity.svg',
    'math/u3/fig-u3-l1-perimeter-ex4.svg',
    'math/u3/fig-u3-l1-eval-q6-q10.svg',
    'math/u3/infographic-u3-l1.png',
    'math/u3/summary-u3-l1.mp3',
    'math/u3/summary-u3-l1.vtt',
  ],
  flashcards: MATH_U3_L1_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u3-l1-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u3-l1-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ٣-١: تشابه المضلعات (Similarity of Polygons)',
            subtitle: 'الوحدة الثالثة: الهندسة (كتاب الوزارة ص ٤٨–٥٤)',
            badge: 'الدرس ١ من ٧',
            durationMin: 25,
            image: 'math/u3/cover-u3-l1.jpg',
            body: 'يصنع الحرفيون نماذج مصغّرة تحاكي تمثال الملك **تحتمس الثالث** (ارتفاعه $195$ سم وعرضه $58$ سم) بدقة عالية. إذا كان عرض النموذج المصغّر $5$ سم، فإن ارتفاعه يحافظ على النسبة نفسها: $\\frac{195 \\times 5}{58} \\approx 16.81$ سم!',
          },
        },
        {
          id: 'math-t-u3-l1-s1-prereq',
          type: 'richText',
          data: {
            heading: 'معلومة سابقة — التناسب وترتيب الرؤوس',
            variant: 'callout',
            body: 'تذكّر من الجبر:\n- إذا كان $\\frac{a}{b} = \\frac{c}{d}$ فإن $a \\times d = b \\times c$ (الضرب التبادلي)، كما أن مجموع المقدمات على مجموع التوالي يساوي إحدى النسب.\n- **مجموع قياسات زوايا الشكل الرباعي $= 360^\\circ$**، وفي متوازي الأضلاع والمعيّن كل زاويتين متتاليتين متكاملتان ($180^\\circ$).\n- **شرطا التشابه معًا:** (١) تساوي قياسات الزوايا المتناظرة، و(٢) تناسب أطوال الأضلاع المتناظرة.',
          },
        },
        {
          id: 'math-t-u3-l1-s1-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l1-similarity.svg',
            alt: 'مضلعان ABCD و EFGH متشابهان بنسبة 3 إلى 2 مع خريطة ترتيب الرؤوس المتناظرة',
            caption: 'لاحظ تطابق الزوايا المتناظرة وثبات النسبة $12/8 = 9/6 = 6/4 = 15/10 = 3/2$ عند احترام ترتيب الرؤوس.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-t-u3-l1-s1-think',
          type: 'richText',
          data: {
            heading: 'فكّر وناقش! (ص ٤٨) — برنامج الرسم الهندسي',
            variant: 'tip',
            body: 'صغّر مروان مستطيلًا بُعداه $10$ سم × $4$ سم ليصبح عرضه $3$ سم. لأن الزوايا كلها قوائم، يكفي تناسب البُعدين: $\\frac{10}{l} = \\frac{4}{3} \\implies l = 7.5$ سم.\n- **قاعدة الأشكال الخاصة:** جميع المربعات والمضلعات المنتظمة ذات نفس عدد الأضلاع متشابهة دائمًا؛ ويكفي للمستطيلين تناسب بُعديهما، وللمعينين تساوي زاوية واحدة، ولمتوازيَي الأضلاع تساوي زاوية وتناسب الضلعين الحاصرَين لها.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l1-s2',
      title: 'الأمثلة المحلولة (ص ٤٩–٥١)',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u3-l1-s2-we1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٢ (ص ٤٩): إيجاد الزوايا والأطوال من التشابه',
            problem: 'إذا كان المضلع $ABCD \\sim EFGH$ حيث $\\angle A=90^\\circ$، $\\angle B=120^\\circ$، $\\angle G=45^\\circ$، $AB=15\\sqrt{3}$، $BC=30$، $EF=5\\sqrt{3}$، $HG=10\\sqrt{2}$، فأوجد $\\angle C, \\angle H$ وطولي $FG, DC$.',
            steps: [
              { id: 'u3l1-ex2-s1', label: 'استنتج الزوايا المتناظرة والرابعة', formula: 'm(\\angle C) = m(\\angle G) = 45^\\circ, \\quad m(\\angle H) = 360^\\circ - (90^\\circ+120^\\circ+45^\\circ) = 105^\\circ', justification: 'مجموع زوايا الشكل الرباعي $360^\\circ$.' },
              { id: 'u3l1-ex2-s2', label: 'احسب نسبة التشابه وطبّقها على الأضلاع', formula: 'k = \\frac{AB}{EF} = \\frac{15\\sqrt{3}}{5\\sqrt{3}} = 3 \\implies FG = \\frac{30}{3} = 10,\\; DC = 3 \\times 10\\sqrt{2} = 30\\sqrt{2}', justification: 'الأطوال المناظرة تتناسب بالمعامل الثابت $k = 3$.' },
            ],
            finalAnswer: '$m(\\angle C)=45^\\circ,\\; m(\\angle H)=105^\\circ,\\; FG=10\\text{ سم},\\; DC=30\\sqrt{2}\\text{ سم}$',
          },
        },
        {
          id: 'math-t-u3-l1-s2-we2',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٤ (ص ٥١): توظيف نسبة المحيطين',
            problem: 'في الشكل التالي، $ABCD \\sim EFGH$ ونسبة محيطيهما $\\frac{3}{2}$. أوجد قيم $z, y, x$.',
            steps: [
              { id: 'u3l1-ex4-s1', label: 'اربط نسبة المحيطين بالأضلاع المتناظرة', formula: '\\frac{6}{z} = \\frac{y+3}{5} = \\frac{2x+1}{x+2} = \\frac{3}{2}', justification: 'النسبة بين محيطي مضلعين متشابهين تساوي نسبة التشابه.' },
              { id: 'u3l1-ex4-s2', label: 'حل كل معادلة على حدة', formula: 'z = \\frac{12}{3} = 4, \\quad y+3 = 7.5 \\implies y = 4.5, \\quad 4x+2 = 3x+6 \\implies x = 4', justification: 'استخدام الضرب التبادلي لكل تناسب.' },
            ],
            finalAnswer: '$z = 4,\\; y = 4.5,\\; x = 4$',
          },
        },
        {
          id: 'math-t-u3-l1-s2-img2',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l1-perimeter-ex4.svg',
            alt: 'مضلعان متشابهان بنسبة محيط 3 إلى 2 مع خطوات إيجاد x و y و z',
            caption: 'مثال ٤ (ص ٥١): كل نسبة ضلعين متناظرين تساوي نسبة المحيطين $\\frac{3}{2}$.',
            kind: 'diagram',
            zoomable: true,
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l1-s3',
      title: 'التدرج التطبيقي وتدريبات الكتاب',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u3-l1-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب خطوات إثبات تشابه المعينين $ABCD$ ($\\angle D = 110^\\circ, AB = 3$) و$EFGH$ ($\\angle G = 70^\\circ, EF = 5$):',
            items: [
              { id: 'o1', label: 'حساب الزاوية المتتالية: $m(\\angle C) = 180^\\circ - 110^\\circ = 70^\\circ$' },
              { id: 'o2', label: 'التحقق من تطابق الزاويتين المتناظرتين: $m(\\angle C) = m(\\angle G) = 70^\\circ$' },
              { id: 'o3', label: 'الاستنتاج أن المعينين متشابهان لأن أضلاعهما متناسبة تلقائيًا' },
              { id: 'o4', label: 'كتابة نسبة التشابه $k = \\frac{AB}{EF} = \\frac{3}{5}$' },
            ],
            correctOrder: ['o1', 'o2', 'o3', 'o4'],
            feedback: {
              correct: 'أحسنت يا متعلم! في المعين كل زاويتين متتاليتين متكاملتان ($180^\\circ$)، ويكفي تساوي زاويتين متناظرتين للتشابه.',
              incorrect: 'ابدأ بحساب الزاوية المتتالية $180^\\circ - 110^\\circ$ ثم قارنها بـ $\\angle G$.',
            },
          },
        },
        {
          id: 'math-t-u3-l1-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ! (س٨ ص ٥٣) — هل كل المضلعات المنتظمة متشابهة؟',
            prompt: 'سأل المعلم متعلميه: «هل كل المضلعات المنتظمة متشابهة؟» فأجاب أحمد: «نعم، كل المضلعات المنتظمة متشابهة». حدّد الخطوة الخاطئة:',
            items: [
              { id: 'b1', text: 'الزوايا الداخلية للمضلع المنتظم متساوية القياس.', wrongFeedback: 'هذه العبارة صحيحة لكل مضلع منتظم على حدة.' },
              { id: 'b2', text: 'إذن أي مربع يشابه أي خماسي منتظم لأن كليهما منتظم.' },
              { id: 'b3', text: 'التحقق من عدد الأضلاع شرط لازم قبل الحكم بالتشابه.', wrongFeedback: 'هذا هو الشرط الصحيح الذي ذكرته نورهان.' },
            ],
            bugItemId: 'b2',
            fixedLine: 'تتشابه المضلعات المنتظمة فقط إذا كان لها **نفس عدد الأضلاع** (إجابة نورهان).',
            fixExplanation: 'يشترط التشابه تساوي عدد الأضلاع أولًا؛ زوايا المربع $90^\\circ$ بينما زوايا الخماسي المنتظم $108^\\circ$.',
          },
        },
        {
          id: 'math-t-u3-l1-s3-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l1-eval-q6-q10.svg',
            alt: 'شكلا س٦ شبه المنحرف ABCD ~ EBHG وس١٠ ABCD ~ EBGF',
            caption: 'انتبه في س٦ وس١٠ إلى أخذ **الضلع الكلي** ($AB = x + 5$ في س٦، و$AB = 15$ في س١٠).',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-q-u3-l1-q10',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٠ (ص ٥٣): من الشكل السابق، إذا كان $ABCD \\sim EBGF$ فأوجد نسبة التشابه $k$ ثم قيمتي $x$ و$y$.',
            placeholder: 'مثال: k=5/2 و x=3 و y=2.4',
            hint: 'احسب أولًا $AB = AE + EB = 9 + 6 = 15$ سم، ثم طبّق $\\frac{15}{6} = \\frac{7.5}{x} = \\frac{6}{y}$.',
            quickChips: ['k=5/2', 'x=3', 'y=2.4'],
            questionId: 'math-q-u3-l1-q10',
            modelAnswer: '$AB = 15 \\implies k = \\frac{15}{6} = \\frac{5}{2} \\implies x = 3\\text{ سم},\\; y = 2.4\\text{ سم}$.',
            localFormulaTokens: ['k=5/2', 'x=3', 'y=2.4'],
            localRequiredFormulaTokens: ['x=3', 'y=2.4'],
          },
        },
        {
          id: 'math-q-u3-l1-q12',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٢ (ص ٥٣): مضلعان متشابهان أضلاع الأول $3, 5, 6, 8, 10$ سم، ومحيط الثاني $80$ سم. احسب نسبة المحيطين وأطوال أضلاع الثاني.',
            placeholder: 'مثال: المحيط الأول 32 والنسبة 2.5 والأضلاع 7.5 و12.5 و15 و20 و25',
            hint: 'اجمع أضلاع الأول أولًا لتحصل على المحيط، ثم اقسم $80$ عليه لإيجاد $k$.',
            quickChips: ['32', '2.5', '7.5', '12.5', '15', '20', '25'],
            questionId: 'math-q-u3-l1-q12',
            modelAnswer: 'محيط الأول $= 32$ سم، نسبة التشابه $= \\frac{80}{32} = 2.5$، والأضلاع: $7.5,\\; 12.5,\\; 15,\\; 20,\\; 25$ سم.',
            localFormulaTokens: ['32', '2.5', '7.5', '12.5', '15', '20', '25'],
            localRequiredFormulaTokens: ['2.5', '25'],
          },
        },
        {
          id: 'math-t-u3-l1-s3-hints',
          type: 'accordion',
          data: {
            heading: 'حلول التقييم الذاتي ١–٤ والتطبيقات الحياتية (ص ٤٩–٥٤)',
            openMode: 'multiple',
            items: [
              { id: 'u3l1-se', title: 'تقييم ذاتي ①–④ (ص ٤٩–٥١)', body: '- **①:** $ABCD \\sim HLKJ$ بنسبة $\\frac{1}{2}$.\n- **②:** $\\angle C = 135^\\circ,\\; \\angle D = 60^\\circ,\\; k = \\frac{1}{2} \\implies FG = 8\\sqrt{3}\\text{ سم},\\; AD = 8\\sqrt{2}\\text{ سم}$.\n- **③:** ① مربعان $k = \\frac{15}{6} = \\frac{5}{2}$ · ② متوازيا أضلاع $\\angle A = \\angle P = 60^\\circ$ ونسبة $\\frac{4}{3}$.\n- **④:** $\\frac{2z-3}{8} = \\frac{x+1}{2x} = \\frac{4.5}{2y} = \\frac{3}{4} \\implies z=4.5,\\; x=2,\\; y=3$.' },
              { id: 'u3l1-life', title: 'س١٤ السينما وس١٥ العرض التقديمي (ص ٥٤)', body: '- **س١٤:** نسبة شاشة السينما $\\frac{45}{25} = 1.8$ (أقرب للشاشة $36 \\times 20$ ذات النسبة $1.8$ تمامًا، فهي تعرض المشهد كاملًا بلا قصّ!).\n- **س١٥:** $\\frac{53}{13.25} = 4$ و$\\frac{42.4}{10.6} = 4$ $\\implies$ متشابهان بنسبة الحاسوب إلى الحائط $= \\frac{1}{4}$.' },
            ],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l1-s4',
      title: 'اختبار سريع على تشابه المضلعات (ص ٥٢)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u3-l1-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. في الشكل (س٢ ص ٥٢): المستطيل $ABCD$ ($36 \\times 27$) يشابه $EFGH$ ($FG = 24, GH = x$). ما قيمة $x$؟',
            sourceTag: 'ص ٥٢ س٢',
            options: [
              { id: 'a', text: '$27$', isCorrect: false, feedback: 'هذه قيمة $CD$ في المستطيل الأكبر وليس $x$.' },
              { id: 'b', text: '$9$', isCorrect: false, feedback: 'القيمة $9$ ناتج قسمة خطأ؛ تحقق من التناسب $\\frac{36}{24} = \\frac{27}{x}$.' },
              { id: 'c', text: '$18$', isCorrect: true, feedback: 'صحيح! $\\frac{36}{24} = \\frac{3}{2} = \\frac{27}{x} \\implies x = 18$ سم.' },
              { id: 'd', text: '$24$', isCorrect: false, feedback: 'هذه قيمة $FG$ وليس الارتفاع المناظر لـ $CD$.' },
            ],
            explanation: 'من $ABCD \\sim EFGH$: $\\frac{AD}{EH} = \\frac{CD}{GH} \\implies \\frac{36}{24} = \\frac{27}{x} \\implies x = 18$ سم.',
          },
        },
        {
          id: 'math-t-u3-l1-s4-q2',
          type: 'mcqQuestion',
          data: {
            question: '٢. في الشكل (س٦ ص ٥٢): شبه المنحرف $ABCD \\sim EBHG$، $DC = 6, GH = 4, EB = 5, AE = x$. ما قيمة $x$؟',
            sourceTag: 'ص ٥٢ س٦',
            options: [
              { id: 'a', text: '$5$', isCorrect: false, feedback: 'انتبه: $5$ هي $EB$؛ الطول $7.5$ هو $AB$ كله.' },
              { id: 'b', text: '$2.5$', isCorrect: true, feedback: 'ممتاز! $\\frac{AB}{EB} = \\frac{6}{4} = \\frac{3}{2} \\implies AB = 7.5 \\implies x = 7.5 - 5 = 2.5$ سم.' },
              { id: 'c', text: '$7.5$', isCorrect: false, feedback: 'هذا طول $AB$ بالكامل؛ اطرح منه $EB = 5$ لإيجاد $x$.' },
              { id: 'd', text: '$4$', isCorrect: false, feedback: 'هذه قيمة $GH$ وليست $AE$.' },
            ],
            explanation: 'بما أن $\\frac{x + 5}{5} = \\frac{6}{4} = \\frac{3}{2}$ فإن $x + 5 = 7.5 \\implies x = 2.5$ سم.',
          },
        },
        {
          id: 'math-t-u3-l1-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. (س٧ ص ٥٣) مضلعان متشابهان النسبة بين ضلعيهما المتناظرين $3:2$ ومحيط الأصغر $34$ سم. ما محيط الأكبر؟',
            sourceTag: 'ص ٥٣ س٧',
            options: [
              { id: 'a', text: '$17$ سم', isCorrect: false, feedback: 'هذا نصف محيط الأصغر وليس محيط الأكبر.' },
              { id: 'b', text: '$34$ سم', isCorrect: false, feedback: 'التساوي يحدث فقط لو كانت النسبة $1:1$.' },
              { id: 'c', text: '$51$ سم', isCorrect: true, feedback: 'صحيح! $\\frac{3}{2} \\times 34 = 51$ سم.' },
              { id: 'd', text: '$68$ سم', isCorrect: false, feedback: 'هذا ضعف $34$ ويقابل نسبة $2:1$ لا $3:2$.' },
            ],
            explanation: 'نسبة المحيطين تساوي نسبة التشابه: $\\frac{P_{\\text{الأكبر}}}{34} = \\frac{3}{2} \\implies P_{\\text{الأكبر}} = 51$ سم.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l1-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u3-l1-s5-infographic',
          type: 'imageTile',
          data: {
            src: 'math/u3/infographic-u3-l1.png',
            alt: 'إنفوجرافيك دليل المتعلم لتشابه المضلعات ونسب الأضلاع والمحيطات وفخاخ الامتحان',
            caption: 'خريطة بصرية لشرطَي التشابه وترتيب الرؤوس وفخ س١٠ (ص ٥٣) وتطابق شاشات العرض',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'math-t-u3-l1-s5-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'ملخص صوتي ذكي: فخاخ تشابه المضلعات ومعامل التشابه (٤:٤٥ د)',
            src: 'math/u3/summary-u3-l1.mp3',
            vttSrc: 'math/u3/summary-u3-l1.vtt',
            durationSec: 285,
            transcript:
              'تصغير نموذج لتمثال الملك تحتمس الثالث ($195 \\times 58$ سم) إلى عرض $5$ سم يتطلب ارتفاعًا يساوي تقريبًا $16.81$ سم للحفاظ على النسب دون تشويه؛ تمامًا مثل تصغير مستطيل $10 \\times 4$ إلى عرض $3$ سم ليصبح طوله $7.5$ سم.\n' +
              'لكن المستطيل يخدعنا لأن زواياه قائمة أصلًا؛ في أي مضلع آخر لا يتشابه الشكلان إلا بتحقق شرطين معًا: تساوي الزوايا المتناظرة وتناسب الأضلاع المتناظرة، ومع تساوي عدد الأضلاع أولًا (فالمربع لا يشابه الخماسي المنتظم رغم انتظام كليهما).\n' +
              'كذلك فإن كتابة $ABCD \\sim EFGH$ تلزم أن يناظر $A$ الرأس $E$ بالترتيب الدقيق. وفي س١٠ (ص ٥٣) يحذّر النقاش من مقارنة الجزء المقطوع $9$ بضلع كامل؛ يجب جمع الجزأين ($9 + 6 = 15$) أولًا فتصبح النسبة $15 \\div 6 = 2.5$، وهي نفس نسبة المحيطين ($80 \\div 32 = 2.5$) وشاشات العرض ($45/25 = 36/20 = 1.8$).',
          },
        },
        {
          id: 'math-t-u3-l1-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (٧ بطاقات)',
            cards: MATH_U3_L1_FLASHCARDS.map((c) => ({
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
