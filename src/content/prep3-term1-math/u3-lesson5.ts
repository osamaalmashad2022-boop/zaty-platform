import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U3_L5_FLASHCARDS } from './u3-flashcards';

export const MATH_U3_L5_RUBRIC_Q14: QuestionRubric = {
  questionId: 'math-q-u3-l5-q14',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l5',
  sectionId: 'math-p3t1-u3-l5-s3',
  prompt:
    'س١٤ (كتاب الوزارة ص ٧٩): في الشكل السداسي المنتظم $ABCDEF$ رُسم القطران $AE, AD$ بحيث $x = \\angle FAE$، $y = \\angle EAD$، $z = \\angle DAB$. أوجد $x, y, z$ ثم احسب $2\\sin x + 4\\sin y - 6\\cos z$.',
  modelAnswer:
    'قياس الزاوية الداخلية للسداسي المنتظم $= 120^\\circ$.\n$x = \\angle FAE = 30^\\circ$، $y = \\angle EAD = 30^\\circ$، $z = \\angle DAB = 60^\\circ$.\nبالتعويض: $2\\sin 30^\\circ + 4\\sin 30^\\circ - 6\\cos 60^\\circ = 2(\\frac{1}{2}) + 4(\\frac{1}{2}) - 6(\\frac{1}{2}) = 1 + 2 - 3 = 0$.',
  requiredConcepts: [
    'تحديد قياسات الزوايا $x=30^\\circ, y=30^\\circ, z=60^\\circ$',
    'التعويض بقيم النسب الخاصة للوصول إلى $0$',
  ],
  acceptedFormulas: ['x=30', 'y=30', 'z=60', '=0'],
  commonMisconceptions: ['افتراض أن $z = 30^\\circ$ رغم عدم رسم القطر $AC$'],
  gradeLevel: 'prep3',
};

export const MATH_U3_L5_RUBRIC_Q17: QuestionRubric = {
  questionId: 'math-q-u3-l5-q17',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l5',
  sectionId: 'math-p3t1-u3-l5-s3',
  prompt:
    'س١٧ سياحة (كتاب الوزارة ص ٧٩): ارتفاع برج القاهرة $180$ مترًا؛ إذا نظر أحمد إلى قمته بزاوية ارتفاع $33^\\circ$، فاحسب المسافة الأفقية $x$ بين أحمد وقاعدة البرج لأقرب رقم عشري.',
  modelAnswer:
    'من المثلث القائم: $\\tan 33^\\circ = \\frac{180}{x} \\implies x = \\frac{180}{\\tan 33^\\circ} \\approx \\frac{180}{0.6494} \\approx 277.2$ مترًا.',
  requiredConcepts: [
    'تكوين المعادلة $\\tan 33^\\circ = \\frac{180}{x}$',
    'الحساب التقريبي $x \\approx 277.2$ مترًا',
  ],
  acceptedFormulas: ['tan33', '277.2'],
  commonMisconceptions: ['الضرب $180 \\times \\tan 33^\\circ$ بدل القسمة عليها'],
  gradeLevel: 'prep3',
};

export const MATH_U3_LESSON_5: LessonPack = {
  id: 'math-p3t1-u3-l5',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u3',
  order: 5,
  title: 'النسب المثلثية لبعض الزوايا الخاصة',
  subtitle: 'الوحدة الثالثة: الهندسة — زوايا ٣٠° و٤٥° و٦٠°، الدوال العكسية، والتطبيقات (كتاب الوزارة ص ٧٤–٧٩)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'math/u3/cover-u3-l5.jpg',
  summary:
    'يحفظ المتعلم ويستنتج النسب المثلثية الدقيقة للزوايا $30^\\circ, 45^\\circ, 60^\\circ$، ويستخدم الدوال العكسية ($\\sin^{-1}, \\cos^{-1}, \\tan^{-1}$) والدقائق والثواني، ويطبّق ذلك على المسلات وبرج القاهرة والمنحدرات.',
  objectives: [
    'استنتاج وحفظ قيم $\\sin, \\cos, \\tan$ للزوايا الخاصة $30^\\circ, 45^\\circ, 60^\\circ$.',
    'إيجاد قياس زاوية حادة بمعلومية إحدى نسبها المثلثية.',
    'حل معادلات مثلثية ومشكلات حياتية (مثل برج القاهرة والسداسي المنتظم).',
  ],
  prevLessonId: 'math-p3t1-u3-l4',
  nextLessonId: 'math-p3t1-u3-l6',
  mediaAssets: [
    'math/u3/cover-u3-l5.jpg',
    'math/u3/ctx-u3-l5-tower.jpg',
    'math/u3/fig-u3-l5-special.svg',
    'math/u3/infographic-u3-l5.png',
    'math/u3/summary-u3-l5.mp3',
    'math/u3/summary-u3-l5.vtt',
  ],
  flashcards: MATH_U3_L5_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u3-l5-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u3-l5-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ٣-٥: النسب المثلثية للزوايا الخاصة (Special Angles)',
            subtitle: 'الوحدة الثالثة: الهندسة (كتاب الوزارة ص ٧٤–٧٩)',
            badge: 'الدرس ٥ من ٧',
            durationMin: 25,
            image: 'math/u3/cover-u3-l5.jpg',
            body: 'عملت **المسلات المصرية القديمة** كأول ساعة شمسية! إذا صنعت أشعة الشمس زاوية $45^\\circ$ مع الأرض لمسلة ارتفاعها $40$ مترًا، فإن $\\tan 45^\\circ = 1$، أي أن طول ظل المسلة $= \\mathbf{40}$ **مترًا** تمامًا!',
          },
        },
        {
          id: 'math-t-u3-l5-s1-prereq',
          type: 'richText',
          data: {
            heading: 'معلومة سابقة — المثلث الثلاثيني الستيني والمتساوي الساقين',
            variant: 'callout',
            body: '- **في $\\triangle ABC$ متساوي الأضلاع** (فكّر وناقش! ص ٧٤): الارتفاع ينصّف زاوية الرأس إلى $\\alpha = 30^\\circ$ وزاوية القاعدة $\\beta = 60^\\circ$.\n- **في المربع $ABCD$:** القطر ينصّف الزاوية القائمة إلى $\\theta = 45^\\circ$.',
          },
        },
        {
          id: 'math-t-u3-l5-s1-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l5-special.svg',
            alt: 'مثلثا الزوايا الخاصة 30-60-90 و 45-45-90 مع جدول النسب الثلاث',
            caption: 'لا تحفظ الجدول صمًّا! ارسم المثلثين $(1, \\sqrt{3}, 2)$ و$(1, 1, \\sqrt{2})$ في ثوانٍ واستخرج أي نسبة.',
            kind: 'diagram',
            zoomable: true,
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l5-s2',
      title: 'الأمثلة المحلولة والمعادلات المثلثية (ص ٧٥–٧٧)',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u3-l5-s2-we1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٥ و٦ (ص ٧٧): حل معادلات الزوايا الحادة',
            problem: '(١) أوجد $\\theta$ إذا كان $2\\cos(\\theta + 20^\\circ) = \\tan 45^\\circ$؛ (٢) في $\\triangle ABC$ فيه $\\angle B = 72^\\circ$ و$\\sin A = \\cos 2A$، أوجد $\\angle C$.',
            steps: [
              { id: 'u3l5-e5-s1', label: 'حل المعادلة (١)', formula: '2\\cos(\\theta+20^\\circ) = 1 \\implies \\cos(\\theta+20^\\circ) = \\frac{1}{2} \\implies \\theta+20^\\circ = 60^\\circ \\implies \\theta = 40^\\circ', justification: 'الزاوية الحادة التي جيب تمامها $\\frac{1}{2}$ هي $60^\\circ$.' },
              { id: 'u3l5-e6-s2', label: 'حل المعادلة (٢) بخاصية التتام', formula: 'A + 2A = 90^\\circ \\implies 3A = 90^\\circ \\implies A = 30^\\circ \\implies C = 180^\\circ - (72^\\circ+30^\\circ) = 78^\\circ', justification: 'إذا تساوى الجيب وجيب التمام فمجموع الزاويتين $90^\\circ$.' },
            ],
            finalAnswer: '(١) $\\theta = 40^\\circ$ · (٢) $m(\\angle C) = 78^\\circ$',
          },
        },
        {
          id: 'math-t-u3-l5-s2-sim',
          type: 'interactiveSim',
          data: {
            mode: 'trigRightTriangle',
            title: 'استكشف الزوايا الخاصة (٣٠° · ٤٥° · ٦٠°)',
            prompt: 'انقر أزرار الزوايا الخاصة أو حرّك المنزلق للتحقق من $\\tan 45^\\circ = 1$ ومقارنة $30^\\circ$ بـ $60^\\circ$.',
            initialAngleDeg: 30,
            initialAdjacent: 6,
            showSpecialPresets: true,
            targetChallenge: {
              prompt: 'اضبط الزاوية بحيث $\\tan\\theta = 1$.',
              expectedAngleDeg: 45,
              expectedTan: 1,
              tolerance: 0.03,
              successFeedback: 'ممتاز يا متعلم! عند $\\theta = 45^\\circ$ يتساوى المقابل والمجاور فتصبح $\\tan 45^\\circ = 1$.',
            },
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l5-s3',
      title: 'التدرج التطبيقي وبرج القاهرة',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u3-l5-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب خطوات إيجاد $x$ في المعادلة $x\\tan 45^\\circ \\cos 30^\\circ = \\tan 60^\\circ$ (س٩ ① ص ٧٨):',
            items: [
              { id: 'o1', label: 'التعويض بالقيم الخاصة: $x(1)\\left(\\frac{\\sqrt{3}}{2}\\right) = \\sqrt{3}$' },
              { id: 'o2', label: 'تبسيط الطرف الأيسر إلى $\\frac{\\sqrt{3}}{2}x = \\sqrt{3}$' },
              { id: 'o3', label: 'قسمة الطرفين على $\\sqrt{3}$ للحصول على $\\frac{x}{2} = 1$' },
              { id: 'o4', label: 'استنتاج قيمة $x = 2$' },
            ],
            correctOrder: ['o1', 'o2', 'o3', 'o4'],
            feedback: {
              correct: 'أحسنت يا متعلم! اختصار $\\sqrt{3}$ يبسط المعادلة فورًا إلى $x = 2$.',
              incorrect: 'ابدأ بالتعويض الدقيق بقيم $\\tan 45^\\circ=1, \\cos 30^\\circ=\\frac{\\sqrt{3}}{2}, \\tan 60^\\circ=\\sqrt{3}$.',
            },
          },
        },
        {
          id: 'math-t-u3-l5-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ! — خطأ شائع في مسألة برج القاهرة',
            prompt: 'برج القاهرة ارتفاعه $180$ م وزاوية الارتفاع $33^\\circ$. انقر على الخطوة الخاطئة لحساب المسافة $x$:',
            items: [
              { id: 'b1', text: 'تحديد المقابل هو الارتفاع $180$ م والمجاور هو المسافة الأفقية $x$.', wrongFeedback: 'تحديد المقابل والمجاور صحيح تمامًا.' },
              { id: 'b2', text: 'كتابة $\\tan 33^\\circ = \\frac{180}{x}$ ومنها $x = 180 \\times \\tan 33^\\circ \\approx 116.9$ م.' },
              { id: 'b3', text: 'ملاحظة أن زاوية $33^\\circ < 45^\\circ$ لذا يجب أن تكون المسافة $x$ أكبر من $180$ م.', wrongFeedback: 'هذا التحقق الهندسي المنطقي ممتاز ويكشف الخطأ فورًا!' },
            ],
            bugItemId: 'b2',
            fixedLine: 'الصواب: $x = \\frac{180}{\\tan 33^\\circ} \\approx 277.2$ مترًا.',
            fixExplanation: 'عندما يكون المجهول في **المقام** نقسم البسط على النسبة ($\\frac{180}{\\tan 33^\\circ}$) ولا نضرب!',
          },
        },
        {
          id: 'math-t-u3-l5-s3-tower',
          type: 'imageTile',
          data: {
            src: 'math/u3/ctx-u3-l5-tower.jpg',
            alt: 'برج القاهرة بارتفاع 180 مترا وزاوية ارتفاع 33 درجة',
            caption: 'س١٧ سياحة (ص ٧٩): بما أن $33^\\circ < 45^\\circ$، توقع مسافة أفقية أكبر من $180$ م!',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-q-u3-l5-q17',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٧ سياحة (ص ٧٩): اكتب المعادلة والمسافة الأفقية $x$ بين أحمد وقاعدة برج القاهرة لأقرب رقم عشري.',
            placeholder: 'مثال: x = 180/tan33 ≈ 277.2 م',
            hint: 'استخدم $\\tan 33^\\circ \\approx 0.6494$.',
            quickChips: ['tan33', '277.2', '116.9'],
            questionId: 'math-q-u3-l5-q17',
            modelAnswer: '$\\tan 33^\\circ = \\frac{180}{x} \\implies x = \\frac{180}{\\tan 33^\\circ} \\approx 277.2$ مترًا.',
            localFormulaTokens: ['tan33', '277.2'],
            localRequiredFormulaTokens: ['277.2'],
          },
        },
        {
          id: 'math-q-u3-l5-q14',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٤ (ص ٧٩): في السداسي المنتظم $ABCDEF$ مع القطرين $AE, AD$ (حيث $x = m(\\angle FAE)$، $y = m(\\angle EAD)$، $z = m(\\angle DAB)$)، اكتب قياسات $x, y, z$ وناتج $2\\sin x + 4\\sin y - 6\\cos z$.',
            placeholder: 'مثال: x=30 و y=30 و z=60 إذن الناتج =0',
            hint: 'انتبه: القطر $AC$ غير مرسوم، إذن $z = \\angle DAB = 60^\\circ$.',
            quickChips: ['x=30', 'y=30', 'z=60', '=0'],
            questionId: 'math-q-u3-l5-q14',
            modelAnswer: '$x=30^\\circ, y=30^\\circ, z=60^\\circ \\implies 2(\\frac{1}{2}) + 4(\\frac{1}{2}) - 6(\\frac{1}{2}) = 0$.',
            localFormulaTokens: ['x=30', 'y=30', 'z=60', '=0'],
            localRequiredFormulaTokens: ['z=60', '=0'],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l5-s4',
      title: 'اختبار سريع على الزوايا الخاصة (ص ٧٧)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u3-l5-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. (س١ ص ٧٧) إذا كان $\\sin 40^\\circ = \\cos y$ حيث $y$ زاوية حادة، فما قيمة $y$؟',
            sourceTag: 'ص ٧٧ س١',
            options: [
              { id: 'a', text: '$30^\\circ$', isCorrect: false, feedback: '$40^\\circ + 30^\\circ = 70^\\circ \\neq 90^\\circ$.' },
              { id: 'b', text: '$40^\\circ$', isCorrect: false, feedback: 'يتساوى الجيب وجيب التمام لنفس الزاوية عند $45^\\circ$ فقط.' },
              { id: 'c', text: '$50^\\circ$', isCorrect: true, feedback: 'صحيح! $y = 90^\\circ - 40^\\circ = 50^\\circ$.' },
              { id: 'd', text: '$60^\\circ$', isCorrect: false, feedback: '$40^\\circ + 60^\\circ = 100^\\circ \\neq 90^\\circ$.' },
            ],
            explanation: 'بما أن $\\sin\\theta = \\cos\\beta$ فمجموعهما $90^\\circ \\implies y = 50^\\circ$.',
          },
        },
        {
          id: 'math-t-u3-l5-s4-q2',
          type: 'mcqQuestion',
          data: {
            question: '٢. (س٢ ص ٧٧) ما قيمة $(\\sin 30^\\circ)^2 + (\\cos 30^\\circ)^2$؟',
            sourceTag: 'ص ٧٧ س٢',
            options: [
              { id: 'a', text: '$\\sin 60^\\circ$', isCorrect: false, feedback: '$\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ وليست $1$.' },
              { id: 'b', text: '$\\sin 45^\\circ$', isCorrect: false, feedback: '$\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$ وليست $1$.' },
              { id: 'c', text: '$\\tan 45^\\circ$', isCorrect: true, feedback: 'ممتاز! $\\frac{1}{4} + \\frac{3}{4} = 1 = \\tan 45^\\circ$.' },
              { id: 'd', text: '$\\cos 60^\\circ$', isCorrect: false, feedback: '$\\cos 60^\\circ = \\frac{1}{2}$ وليست $1$.' },
            ],
            explanation: '$(\\frac{1}{2})^2 + (\\frac{\\sqrt{3}}{2})^2 = \\frac{1}{4} + \\frac{3}{4} = 1 = \\tan 45^\\circ$.',
          },
        },
        {
          id: 'math-t-u3-l5-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. (س٥ ص ٧٧) إذا كانت $\\theta$ حادة و$\\sin(\\theta - 10^\\circ) = \\frac{1}{\\sqrt{2}}$، فما قيمة $\\theta$؟',
            sourceTag: 'ص ٧٧ س٥',
            options: [
              { id: 'a', text: '$65^\\circ$', isCorrect: false, feedback: '$65^\\circ - 10^\\circ = 55^\\circ \\neq 45^\\circ$.' },
              { id: 'b', text: '$55^\\circ$', isCorrect: true, feedback: 'صحيح! $\\theta - 10^\\circ = 45^\\circ \\implies \\theta = 55^\\circ$.' },
              { id: 'c', text: '$45^\\circ$', isCorrect: false, feedback: 'هذه قيمة $(\\theta - 10^\\circ)$؛ لا تنسَ إضافة $10^\\circ$.' },
              { id: 'd', text: '$35^\\circ$', isCorrect: false, feedback: 'أنت طرحت $10^\\circ$ بدل إضافتها للطرف الأيمن.' },
            ],
            explanation: 'الزاوية الحادة التي جيبها $\\frac{1}{\\sqrt{2}}$ هي $45^\\circ$، إذن $\\theta = 45^\\circ + 10^\\circ = 55^\\circ$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l5-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u3-l5-s5-infographic',
          type: 'imageTile',
          data: {
            src: 'math/u3/infographic-u3-l5.png',
            alt: 'إنفوجرافيك دليل المتعلم للنسب المثلثية للزوايا الخاصة 30 و45 و60 واستخدام الآلة الحاسبة',
            caption: 'مرجع بصري لمثلثَي ٣٠-٦٠ و٤٥ المتساوي الساقين والدوال العكسية والدرجات والدقائق والثواني',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'math-t-u3-l5-s5-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'ملخص صوتي ذكي: الزوايا الخاصة وبرج القاهرة والسداسي (٥:٢٠ د)',
            src: 'math/u3/summary-u3-l5.mp3',
            vttSrc: 'math/u3/summary-u3-l5.vtt',
            durationSec: 320,
            transcript:
              'من ظل مسلة ارتفاعها $40$ م بزاوية $45^\\circ$ يساوي $40$ م (لأن $\\tan 45^\\circ = 1$) إلى المتطابقة $\\sin^2 30^\\circ + \\cos^2 30^\\circ = 1$، تحكم الزوايا الخاصة ($30^\\circ, 45^\\circ, 60^\\circ$) العلاقات بدقة.\n' +
              'لكن الحذر واجب من ثلاثة فخاخ: أولًا في $\\sin(\\theta - 10^\\circ) = \\frac{1}{\\sqrt{2}}$ لا تتوقف عند $45^\\circ$ بل أضف $10^\\circ$ لتصبح $\\theta = 55^\\circ$.\n' +
              'ثانيًا في مسألة برج القاهرة (ارتفاع $180$ م، زاوية $33^\\circ$): الضرب في $\\tan 33^\\circ$ يعطي $116.9$ م وهذا مستحيل لأن الزاوية أقل من $45^\\circ$؛ بالقسمة نحصل على المسافة الحقيقية $\\approx 277.2$ م. ثالثًا في السداسي المنتظم (س١٤ ص ٧٩) غياب القطر الثالث $AC$ يعني أن $z = 60^\\circ$ لا $30^\\circ$، وبالتعويض $2\\sin 30^\\circ + 4\\sin 30^\\circ - 6\\cos 60^\\circ = 0$.',
          },
        },
        {
          id: 'math-t-u3-l5-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (٦ بطاقات)',
            cards: MATH_U3_L5_FLASHCARDS.map((c) => ({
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
