import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U2_L5_FLASHCARDS } from './u2-flashcards';

export const MATH_U2_L5_RUBRIC_Q15: QuestionRubric = {
  questionId: 'math-q-u2-l5-q15',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u2-l5',
  sectionId: 'math-p3t1-u2-l5-s3',
  prompt:
    'تفكير إبداعي (كتاب الوزارة ص ٤٤ س١٥): إذا كان $\\frac{x^2 + ax - b}{x^2 - 2x - 15} \\times \\frac{x^2 - 9x + 20}{x^2 - 16} = \\frac{x - 7}{x + 3}$، فأوجد قيمة $a + b$.',
  modelAnswer:
    'بالتحليل: $\\frac{x^2 + ax - b}{(x - 5)(x + 3)} \\times \\frac{(x - 5)(x - 4)}{(x - 4)(x + 4)} = \\frac{x^2 + ax - b}{(x + 3)(x + 4)}$.\nبالمقارنة مع الطرف الأيسر $\\frac{x - 7}{x + 3}$ نستنتج أن:\n$x^2 + ax - b = (x - 7)(x + 4) = x^2 - 3x - 28$.\nإذن $a = -3$ و$b = 28$، ومنها $a + b = -3 + 28 = 25$.',
  requiredConcepts: [
    'تحليل الكسر الثاني والمقام الأول واختزال $(x-5)$ و$(x-4)$',
    'ضرب $(x-7)(x+4) = x^2 - 3x - 28$ لمطابقة البسط',
    'استخراج $a = -3$ و$b = 28$ وحساب $a + b = 25$',
  ],
  acceptedFormulas: ['a=-3', 'b=28', 'a+b=25'],
  commonMisconceptions: [
    'أخذ $b = -28$ بدل $b = 28$ رغم وجود علامة الطرح أمام $b$ في $x^2 + ax - b$',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U2_L5_RUBRIC_Q16: QuestionRubric = {
  questionId: 'math-q-u2-l5-q16',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u2-l5',
  sectionId: 'math-p3t1-u2-l5-s3',
  prompt:
    'تفكير إبداعي (كتاب الوزارة ص ٤٤ س١٦): إذا كان مجال الدالة $f(x) = \\frac{a}{x} + \\frac{1}{b - x}$ هو $\\mathbb{R} - \\{0, 4\\}$ وكانت $f(2) = 3$، فأوجد قيمتي $a$ و$b$.',
  modelAnswer:
    '١. من المجال $\\mathbb{R} - \\{0, 4\\}$: صفر المقام الأول $0$، إذن صفر المقام الثاني $b - x = 0$ يجب أن يكون $x = 4$؛ أي $b - 4 = 0 \\implies b = 4$.\n٢. بالتعويض بـ $f(2) = 3$: $\\frac{a}{2} + \\frac{1}{4 - 2} = 3 \\implies \\frac{a}{2} + \\frac{1}{2} = 3 \\implies \\frac{a}{2} = \\frac{5}{2} \\implies a = 5$.',
  requiredConcepts: [
    'استخدام صفر المقام $b - 4 = 0$ لإيجاد $b = 4$',
    'التعويض بـ $f(2) = 3$ لإيجاد $a = 5$',
  ],
  acceptedFormulas: ['b=4', 'a=5'],
  commonMisconceptions: [
    'وضع $b = -4$ خطأً نتيجة عدم حل المعادلة $b - 4 = 0$',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U2_LESSON_5: LessonPack = {
  id: 'math-p3t1-u2-l5',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u2',
  order: 5,
  title: 'العمليات على الكسور الجبرية النسبية',
  subtitle:
    'الوحدة الثانية: الجبر — الجمع والطرح والضرب ومقلوب الدالة والقسمة (كتاب الوزارة ص ٣٨–٤٤)',
  durationMin: 35,
  contentVersion: 1,
  coverImage: 'math/u2/cover-u2-l5.jpg',
  summary:
    'يتقن المتعلم إجراء العمليات الأربع (الجمع والطرح والضرب والقسمة) على الكسور الجبرية النسبية مع تعيين المجال الصحيح لكل عملية، وفهم المعكوس الجمعي ومقلوب الدالة، وحل مسائل اكتشاف الخطأ وتطبيقات الوحدة الثانية.',
  objectives: [
    'إجراء عمليات الجمع والطرح والضرب والقسمة على الكسور الجبرية النسبية.',
    'التمييز بين المعكوس الجمعي والمعكوس الضربي (مقلوب الدالة).',
    'تعيين مجال ناتج كل عملية خاصة مجال المقلوب ومجال القسمة.',
  ],
  prevLessonId: 'math-p3t1-u2-l4',
  nextLessonId: 'math-p3t1-u3-l1',
  mediaAssets: [
    'math/u2/cover-u2-l5.jpg',
    'math/u2/infographic-u2-l5.png',
    'math/u2/summary-u2-l5.mp3',
    'math/u2/summary-u2-l5.vtt',
    'math/u2/video-u2.mp4',
    'math/u2/video-u2.vtt',
  ],
  flashcards: MATH_U2_L5_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u2-l5-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u2-l5-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ٢-٥: العمليات على الكسور الجبرية النسبية',
            subtitle: 'الوحدة الثانية: الجبر (كتاب الوزارة ص ٣٨–٤٤)',
            badge: 'الدرس ٥ من ٥',
            durationMin: 35,
            image: 'math/u2/cover-u2-l5.jpg',
            body: 'للحصول على تقدير ممتاز يحتاج خالد إلى مجموع $8$ درجات على الأقل. درجاته في الفصل الأول $\\frac{3x^2+16x+21}{x^2+5x+6} = \\frac{3x+7}{x+2}$ وفي الثاني $\\frac{5x^2+34x+45}{x^2+7x+10} = \\frac{5x+9}{x+2}$؛ وبجمعهما نحصل على $\\frac{8x+16}{x+2} = 8$ — **نعم سيحصل على تقدير ممتاز!** (بشرط $x \\notin \\{-2, -3, -5\\}$).',
          },
        },
        {
          id: 'math-t-u2-l5-s1-prereq',
          type: 'richText',
          data: {
            heading: 'معلومة سابقة — العمليات الأربع على الأعداد النسبية',
            variant: 'callout',
            body: 'تماثل عمليات الكسور الجبرية النسبية تمامًا عمليات الأعداد النسبية:\n- **الجمع والطرح:** $\\frac{a}{b} \\pm \\frac{c}{b} = \\frac{a \\pm c}{b}$، وعند اختلاف المقامين نوحّد المقامات $\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm cb}{bd}$.\n- **الضرب:** $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}$.\n- **القسمة:** $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$ ($\\frac{c}{d} \\neq 0$).\n\n**فكّر وناقش! (ص ٣٨):** قال سامح إن $\\frac{x}{x+3} + \\frac{3}{x+3} = 1$ لجميع قيم $x$ الحقيقية — **غير صحيح**، لأن الدالة غير معرّفة عند $x = -3$!',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l5-s2',
      title: 'القواعد والأمثلة المحلولة (الجمع، الضرب، المقلوب، القسمة)',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u2-l5-s2-domains',
          type: 'richText',
          data: {
            heading: 'جدول المجالات الذهبي للعمليات الأربع (ص ٣٩–٤٢)',
            variant: 'default',
            body: '- **جمع / طرح / ضرب كسرين:** $D = \\mathbb{R} - (\\text{أصفار المقام الأول} \\cup \\text{أصفار المقام الثاني})$.\n- **المعكوس الجمعي لـ $\\frac{p(x)}{q(x)}$:** $-\\frac{p(x)}{q(x)} = \\frac{-p(x)}{q(x)} = \\frac{p(x)}{-q(x)}$ (نعكس إشارة البسط **أو** المقام فقط لا كليهما!).\n- **مقلوب الدالة $[f(x)]^{-1} = \\frac{q(x)}{p(x)}$:** المجال $= \\mathbb{R} - (\\text{أصفار البسط} \\cup \\text{أصفار المقام})$.\n- **قسمة كسرين:** المجال $= \\mathbb{R} - (\\text{مقام الأول} \\cup \\text{مقام الثاني} \\cup \\text{بسط الثاني})$.',
          },
        },
        {
          id: 'math-t-u2-l5-s2-ex1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ١ و٢ (ص ٣٩): الجمع والطرح مع توحيد المقامات',
            problem: 'أوجد في أبسط صورة موضحًا المجال: (١) $\\frac{x^2-4}{x^2-x-6} + \\frac{x^2-5x+4}{x^2-4x+3}$؛ (٢) $\\frac{2x+4}{x^2-4} + \\frac{3x+3}{x^2-1}$.',
            steps: [
              { id: 'u2l5-e1-s1', label: 'الخطوة ١: حل (١) بالتحليل وتعيين المجال قبل الجمع', formula: 'D_f = \\mathbb{R}-\\{-2, 1, 3\\}, \\quad \\frac{x-2}{x-3} + \\frac{x-4}{x-3} = \\frac{2(x-3)}{x-3} = 2', justification: 'بقي المجال محتفظًا بجميع أصفار المقامين الأصلية.' },
              { id: 'u2l5-e1-s2', label: 'الخطوة ٢: حل (٢) بتوحيد المقامين المختلفين', formula: 'D_f = \\mathbb{R}-\\{-2,-1,1,2\\}, \\quad \\frac{2}{x-2} + \\frac{3}{x-1} = \\frac{2(x-1)+3(x-2)}{(x-2)(x-1)} = \\frac{5x-8}{(x-2)(x-1)}', justification: 'وبالتالي $f(3) = \\frac{7}{2} = 3.5$، بينما $f(-1)$ غير معرّفة.' },
            ],
            finalAnswer: '(١) $2$ بمجال $\\mathbb{R}-\\{-2,1,3\\}$؛ (٢) $\\frac{5x-8}{(x-2)(x-1)}$ بمجال $\\mathbb{R}-\\{-2,-1,1,2\\}$.',
          },
        },
        {
          id: 'math-t-u2-l5-s2-ex345',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٣ و٤ و٥ (ص ٤٠–٤٢): الضرب، المقلوب، والقسمة',
            problem: '(١) $\\frac{x^2+x-6}{x^2+7x+12} \\times \\frac{x^2+6x+8}{4-x^2}$؛ (٢) مقلوب $\\frac{x^2+x-2}{x^2-3x-10}$؛ (٣) $\\frac{x^2+2x+1}{1-x^2} \\div \\frac{x^2+5x+4}{x^2+3x-4}$.',
            steps: [
              { id: 'u2l5-e3-s1', label: 'الخطوة ١: حل (١) والانتباه لعكس الإشارة $x - 2 = -(2 - x)$', formula: 'D_f = \\mathbb{R}-\\{-4,-3,-2,2\\}, \\quad \\frac{x-2}{2-x} = -1', justification: 'اختزال مقدارين متعاكسين في الترتيب يعطي $-1$ وليس $+1$.' },
              { id: 'u2l5-e3-s2', label: 'الخطوة ٢: مقلوب الدالة (٢)', formula: 'D_g = \\mathbb{R}-\\{-2,1,5\\}, \\quad g(x) = \\frac{x-5}{x-1}', justification: 'استبعدنا أصفار البسط والمقام معًا؛ وإذا كان $g(x)=\\frac{1}{2}$ نجد $x = 9$.' },
              { id: 'u2l5-e3-s3', label: 'الخطوة ٣: قسمة الكسرين (٣)', formula: 'D_f = \\mathbb{R}-\\{-4,-1,1\\}, \\quad \\frac{x-1}{1-x} = -1', justification: 'استبعدنا مقام الأول ومقام الثاني وبسط الثاني معًا قبل تحويل القسمة لضرب.' },
            ],
            finalAnswer: '(١) $-1$؛ (٢) $\\frac{x-5}{x-1}$ بمجال $\\mathbb{R}-\\{-2,1,5\\}$؛ (٣) $-1$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l5-s3',
      title: 'تدريب متدرج: اكتشف الأخطاء وتفكير إبداعي',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u2-l5-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب خطوات قسمة كسرين جبريين وتحديد المجال:',
            items: [
              { id: 'u2l5-o1', label: 'تحليل بسط ومقام كل كسر تحليلًا كاملًا' },
              { id: 'u2l5-o2', label: 'تعيين المجال باستبعاد مقام الأول ومقام الثاني وبسط الثاني' },
              { id: 'u2l5-o3', label: 'تحويل القسمة إلى ضرب في مقلوب الكسر المقسوم عليه' },
              { id: 'u2l5-o4', label: 'اختزال العوامل المشتركة وكتابة الناتج في أبسط صورة' },
            ],
            correctOrder: ['u2l5-o1', 'u2l5-o2', 'u2l5-o3', 'u2l5-o4'],
            feedback: {
              correct: 'ممتاز يا متعلم! حفظ بسط الكسر الثاني ضمن المستثنيات يمنع الخطأ الأشهر في القسمة.',
              incorrect: 'ابدأ بالتحليل ثم تعيين المجال الثلاثي قبل قلب الكسر الثاني والاختزال.',
            },
          },
        },
        {
          id: 'math-t-u2-l5-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ (كتاب الوزارة ص ٤٣ س٩)',
            prompt: 'لاحظ المحاولة التالية لجمع $\\frac{-4}{2-x} + \\frac{2x}{x-2}$، انقر على الخطوة الخاطئة:',
            items: [
              { id: 'u2l5-b1', text: '$\\frac{-4}{2-x} - \\frac{2x}{2-x}$', wrongFeedback: 'تحويل المقام $(x-2)$ إلى $-(2-x)$ وعكس الإشارة صحيح تمامًا.' },
              { id: 'u2l5-b2', text: '$= \\frac{-4 - 2x}{2 - x}$', wrongFeedback: 'جمع البسطين بعد توحيد المقام صحيح.' },
              { id: 'u2l5-b3', text: '$= \\frac{-2(2 - x)}{2 - x} = -2$' },
            ],
            bugItemId: 'u2l5-b3',
            fixedLine: '$\\frac{-4 - 2x}{2 - x} = \\frac{-2(2 + x)}{2 - x}$ (لا يُختزل مع $2 - x$)',
            fixExplanation: 'عند إخراج $-2$ عاملًا مشتركًا من $(-4 - 2x)$ نحصل على $-2(2 + x)$ وليس $-2(2 - x)$. وكذلك في س٩ (ص ٤٣) تذكّر: في الجمع يجب توحيد المقام بضرب البسطين، وفي الضرب لا نختزل حدود الجمع/الطرح!',
          },
        },
        {
          id: 'math-q-u2-l5-q15',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٥ (ص ٤٤): إذا كان $\\frac{x^2+ax-b}{x^2-2x-15} \\times \\frac{x^2-9x+20}{x^2-16} = \\frac{x-7}{x+3}$، فأوجد قيمة $a$, $b$, و$a + b$.',
            placeholder: 'مثال: a=-3 و b=28 إذن a+b=25',
            hint: 'اختزل $(x-5)$ و$(x-4)$، ثم اضرب $(x-7)(x+4)$ لمطابقة البسط $x^2+ax-b$.',
            quickChips: ['a=-3', 'b=28', 'a+b=25'],
            questionId: 'math-q-u2-l5-q15',
            modelAnswer: '$x^2+ax-b=(x-7)(x+4)=x^2-3x-28 \\implies a=-3, b=28 \\implies a+b=25$.',
            localFormulaTokens: ['a=-3', 'b=28', 'a+b=25'],
            localRequiredFormulaTokens: ['a=-3', 'b=28', 'a+b=25'],
          },
        },
        {
          id: 'math-q-u2-l5-q16',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٦ (ص ٤٤): إذا كان مجال $f(x) = \\frac{a}{x} + \\frac{1}{b-x}$ هو $\\mathbb{R} - \\{0, 4\\}$ وكانت $f(2) = 3$، فأوجد قيمتي $a$ و$b$.',
            placeholder: 'مثال: b=4 و a=5',
            hint: 'من المجال استنتج $b - 4 = 0$ أولًا، ثم عوّض بـ $f(2) = 3$.',
            quickChips: ['b=4', 'a=5', 'a=-5'],
            questionId: 'math-q-u2-l5-q16',
            modelAnswer: 'من المجال $b = 4$، وبالتعويض $\\frac{a}{2} + \\frac{1}{2} = 3 \\implies a = 5$.',
            localFormulaTokens: ['b=4', 'a=5'],
          },
        },
        {
          id: 'math-t-u2-l5-s3-hints',
          type: 'accordion',
          data: {
            heading: 'حلول التقييم الذاتي ١–٥ وس١٠–س١٤ (ص ٣٩–٤٤)',
            openMode: 'multiple',
            items: [
              { id: 'u2l5-se', title: 'تقييم ذاتي ①–⑤ (ص ٣٩–٤٢)', body: '- **①:** ① $\\frac{2x}{x+5}$ ($\\mathbb{R}-\\{-5,0,3\\}$) · ② $\\frac{1}{x-5}$ ($\\mathbb{R}-\\{-1,0,5\\}$).\n- **②:** $\\frac{-2}{x(x-2)}$ ($\\mathbb{R}-\\{-2,0,2\\}$)، $f(-2)$ غير معرّفة، $f(4)=-\\frac{1}{4}$.\n- **③:** ① $\\frac{x}{x+3}$ · ② $-\\frac{x+5}{x-1}$.\n- **④:** $g(x)=\\frac{x-3}{x+1}$ ($\\mathbb{R}-\\{-1,2,3\\}$)، $g(2)$ غير معرّفة، $g(x)=\\frac{1}{3} \\implies x=5$.\n- **⑤:** ① $-1$ ($\\mathbb{R}-\\{-2,-1,2,5\\}$) · ② $2$ ($\\mathbb{R}-\\{-4,3\\}$).' },
              { id: 'u2l5-q1214', title: 'س١٢ و١٣ و١٤ (ص ٤٤)', body: '- **س١٢:** $\\frac{x-5}{x-2}+\\frac{3}{x-2}=\\frac{x-2}{x-2}=1$ بمجال $\\mathbb{R}-\\{-4,-2,2\\}$؛ $f(-2)$ غير معرّفة، $f(5)=1$.\n- **س١٣:** $\\frac{x-1}{x+1}$ بمجال $\\mathbb{R}-\\{-3,-2,-1,1,2\\}$؛ $f(3)=\\frac{1}{2}$، $f(1)$ غير معرّفة، $f(-4)=\\frac{5}{3}$، وعند $f(k)=\\frac{3}{4} \\implies k=7$.\n- **س١٤ (المعين):** القاعدة $= \\frac{\\text{المساحة}}{\\text{الارتفاع}} = \\frac{x}{x-3}$.' },
            ],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l5-s4',
      title: 'تقييم الدرس (كتاب الوزارة ص ٤٢–٤٣)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u2-l5-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. ما ناتج $\\frac{2}{x-2} - \\frac{x}{x-2}$ في أبسط صورة؟ ($x \\neq 2$)',
            sourceTag: 'ص ٤٢ س١',
            options: [
              { id: 'a', text: '$-1$', isCorrect: true, feedback: 'أحسنت! $\\frac{2-x}{x-2} = \\frac{-(x-2)}{x-2} = -1$.' },
              { id: 'b', text: '$\\frac{2-x}{2(x-2)}$', isCorrect: false, feedback: 'المقامات متشابهة فلا نضرب المقام في $2$.' },
              { id: 'c', text: '$\\frac{x}{x-2}$', isCorrect: false, feedback: 'تجاهلت الحد الأول $2$ عند الطرح.' },
              { id: 'd', text: '$\\frac{x+2}{x-2}$', isCorrect: false, feedback: 'العملية طرح وليست جمعًا.' },
            ],
            explanation: 'بما أن المقامين متساويان نطرح البسطين: $\\frac{2-x}{x-2} = -1$.',
          },
        },
        {
          id: 'math-t-u2-l5-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. أي مما يأتي **لا يمثّل** المعكوس الجمعي للكسر $\\frac{x+2}{x-3}$؟',
            sourceTag: 'ص ٤٢ س٣',
            options: [
              { id: 'a', text: '$-\\frac{x+2}{x-3}$', isCorrect: false, feedback: 'هذا هو المعكوس الجمعي القياسي بوضع السالب أمام الكسر.' },
              { id: 'b', text: '$\\frac{x+2}{3-x}$', isCorrect: false, feedback: 'لأن $3-x=-(x-3)$ فهذا يساوي المعكوس الجمعي أيضًا.' },
              { id: 'c', text: '$\\frac{x-3}{x+2}$', isCorrect: true, feedback: 'صحيح! هذا هو المعكوس **الضربي** (المقلوب) لا الجمعي.' },
              { id: 'd', text: '$\\frac{-x-2}{x-3}$', isCorrect: false, feedback: 'ضرب البسط في $-1$ يعطي المعكوس الجمعي أيضًا.' },
            ],
            explanation: 'الكسر $\\frac{x-3}{x+2}$ هو مقلوب الكسر (معكوس ضربي) وليس معكوسًا جمعيًا.',
          },
        },
        {
          id: 'math-t-u2-l5-s4-q6',
          type: 'mcqQuestion',
          data: {
            question: '٦. ما مجال الدالة $f(x) = \\frac{x-2}{x+3} \\div \\frac{x}{x-5}$؟',
            sourceTag: 'ص ٤٣ س٦',
            options: [
              { id: 'a', text: '$\\mathbb{R} - \\{-3\\}$', isCorrect: false, feedback: 'نُسي استبعاد أصفار الكسر المقسوم عليه ($0$ و$5$).' },
              { id: 'b', text: '$\\mathbb{R} - \\{2, -3, 0, 5\\}$', isCorrect: false, feedback: 'العدد $2$ صفر لبسط الكسر **الأول** فلا يُستبعد في القسمة.' },
              { id: 'c', text: '$\\mathbb{R} - \\{2, -3, 5\\}$', isCorrect: false, feedback: 'أُدخل $2$ خطأً وأُغفل الصفر $0$ الذي يُصفّر بسط الثاني.' },
              { id: 'd', text: '$\\mathbb{R} - \\{-3, 5, 0\\}$', isCorrect: true, feedback: 'ممتاز! نستبعد مقام الأول ($-3$) ومقام وبسط الثاني ($5, 0$).' },
            ],
            explanation: 'في القسمة نستبعد أصفار مقام الأول وبسط ومقام المقسوم عليه: $\\{-3, 5, 0\\}$.',
          },
        },
        {
          id: 'math-t-u2-l5-s4-q7',
          type: 'mcqQuestion',
          data: {
            question: '٧. إذا كانت $g(x)$ مقلوب $f(x) = \\frac{x-5}{x+7}$ وكانت $g(k) = \\frac{3}{2}$، فما قيمة $k$؟',
            sourceTag: 'ص ٤٣ س٧',
            options: [
              { id: 'a', text: '$2$', isCorrect: false, feedback: 'راجع ضرب الطرفين والوسطين في المعادلة $\\frac{k+7}{k-5} = \\frac{3}{2}$.' },
              { id: 'b', text: '$3$', isCorrect: false, feedback: 'التعويض بـ $3$ يعطي $g(3) = -5 \\neq \\frac{3}{2}$.' },
              { id: 'c', text: '$29$', isCorrect: true, feedback: 'صحيح! $2k + 14 = 3k - 15 \\implies k = 29$.' },
              { id: 'd', text: '$-29$', isCorrect: false, feedback: 'انتبه لإشارة الحل عند نقل $-15$ للطرف الآخر: $14 + 15 = +29$.' },
            ],
            explanation: 'بما أن $g(x) = \\frac{x+7}{x-5}$: $\\frac{k+7}{k-5} = \\frac{3}{2} \\implies 2k+14 = 3k-15 \\implies k = 29$.',
          },
        },
        {
          id: 'math-t-u2-l5-s4-q8',
          type: 'mcqQuestion',
          data: {
            question: '٨. إذا كانت $f(x) = \\frac{4}{3x} + \\frac{5}{3x}$، فما قيمة $[f(x)]^{-1}$؟',
            sourceTag: 'ص ٤٣ س٨',
            options: [
              { id: 'a', text: '$\\frac{3}{x}$', isCorrect: false, feedback: 'هذا هو ناتج $f(x)$ نفسه قبل أخذ المقلوب.' },
              { id: 'b', text: '$\\frac{x}{3}$', isCorrect: true, feedback: 'أحسنت! $f(x) = \\frac{9}{3x} = \\frac{3}{x}$، إذن مقلوبها $\\frac{x}{3}$.' },
              { id: 'c', text: '$\\frac{6}{x}$', isCorrect: false, feedback: 'ناتج جمع $4+5$ هو $9$ وليس $18$.' },
              { id: 'd', text: '$\\frac{x}{6}$', isCorrect: false, feedback: 'قسّمنا $9$ على $3$ لنحصل على $3$ ثم قلبنا الكسر إلى $\\frac{x}{3}$.' },
            ],
            explanation: 'نجمع الكسرين: $f(x) = \\frac{9}{3x} = \\frac{3}{x}$، وبالتالي مقلوبها $[f(x)]^{-1} = \\frac{x}{3}$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l5-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u2-l5-s5-infographic',
          type: 'imageTile',
          data: {
            src: 'math/u2/infographic-u2-l5.png',
            alt: 'إنفوجرافيك ملخص قواعد وفخاخ العمليات على الكسور الجبرية النسبية',
            caption: 'خريطة بصرية لمجالات الجمع والطرح والضرب والقسمة والمعكوسين الجمعي والضربي وفخ الإشارات',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'math-t-u2-l5-s5-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'ملخص صوتي ذكي: حقل ألغام القسمة والمعكوسات وفخ الإشارة (٦:٤٦ د)',
            src: 'math/u2/summary-u2-l5.mp3',
            vttSrc: 'math/u2/summary-u2-l5.vtt',
            durationSec: 406,
            transcript:
              'العمليات على الكسور الجبرية تشبه العقود القانونية: تجاهل شرط المجال يجعل المجموع غير معرّف كما وقع سامح. في الجمع والطرح والضرب نستثني اتحاد أصفار مقامَي الكسرين فقط.\n' +
              'المعكوس الجمعي يغيّر إشارة البسط أو المقام فقط فيبقي المجال ثابتًا، بينما المعكوس الضربي (المقلوب) يقلب البسط إلى مقام لذا يستبعد أصفار البسط والمقام معًا.\n' +
              'أما القسمة فتُقلب الكسر الثاني إلى ضرب، لذلك نستثني أصفار مقام الأول ومقام الثاني وبسط الثاني، بينما يبقى بسط الكسر الأول بلا استبعاد.\n' +
              'أبرز فخَّي الإشارة: أن $\\frac{2 - x}{x - 2} = -1$ لا $+1$ بعد سحب $-1$ عاملًا مشتركًا، وأن $(-b)$ في $x^2 + ax - b = x^2 - 3x - 28$ تعني $b = +28$ لا $-28$ فيكون $a + b = 25$.',
          },
        },
        {
          id: 'math-t-u2-l5-s5-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'ملخص مرئي بالسبورة البيضاء: الوحدة الثانية — الجبر والدوال الكسرية (٦:٥٩ د)',
            src: 'math/u2/video-u2.mp4',
            vttSrc: 'math/u2/video-u2.vtt',
            poster: 'math/u2/cover-u2-l5.jpg',
            durationSec: 419,
            aspect: 'landscape',
            transcript:
              'خريطة ذهنية متكاملة بالسبورة البيضاء للوحدة الثانية (الدروس ٢-١ إلى ٢-٥): تبدأ بالدالة التربيعية وصيغة الرأس وعكس إشارة الإحداثي داخل القوس وقفزة الدولفين ($5$ أمتار) والاحتفاظ بالجذر السالب عند حل المعادلات.\n' +
              'تستعرض الرحلة أصفار كثيرات الحدود وفخ نسيان الصفر $x = 0$ وتجربة البنسلين ($6$ ساعات) ومجموع المربعين، ثم القاعدة الذهبية لتعيين مجال الكسر الجبري من المقام الأصلي قبل الاختزال كما في حل أمل ($\\mathbb{R} - \\{-3, 4\\}$) وسرعة طريق الجلالة.\n' +
              'وتُختتم الوحدة بشروط تساوي الدالتين (تطابق المجالين ثم تطابق الصيغ المبسطة)، وحقل ألغام العمليات الأربع والقسمة التي تستثني أصفار بسط الكسر الثاني، والتمييز بين المعكوس الجمعي والمعكوس الضربي وفخ الإشارة $\\frac{2 - x}{x - 2} = -1$.',
          },
        },
        {
          id: 'math-t-u2-l5-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (٦ بطاقات)',
            cards: MATH_U2_L5_FLASHCARDS.map((card) => ({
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
