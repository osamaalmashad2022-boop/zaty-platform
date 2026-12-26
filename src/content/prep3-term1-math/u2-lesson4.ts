import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U2_L4_FLASHCARDS } from './u2-flashcards';

export const MATH_U2_L4_RUBRIC_Q10: QuestionRubric = {
  questionId: 'math-q-u2-l4-q10',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u2-l4',
  sectionId: 'math-p3t1-u2-l4-s3',
  prompt:
    'تناسب (كتاب الوزارة ص ٣٧ س١٠): إذا كانت $x, x^2 - 3x, x + 3, x^2 - 9$ أربع كميات متناسبة، فما مجموعة قيم $x$ الممكنة؟',
  modelAnswer:
    'من التناسب: $\\frac{x}{x^2 - 3x} = \\frac{x + 3}{x^2 - 9}$.\nبالتحليل: $\\frac{x}{x(x - 3)} = \\frac{x + 3}{(x - 3)(x + 3)}$.\nالمجال المشترك $= \\mathbb{R} - \\{-3, 0, 3\\}$.\nوبعد التبسيط نجد أن الطرفين يساويان $\\frac{1}{x - 3}$ لكل $x \\in \\mathbb{R} - \\{-3, 0, 3\\}$.',
  requiredConcepts: [
    'كتابة التناسب $\\frac{x}{x^2 - 3x} = \\frac{x+3}{x^2 - 9}$',
    'تحليل المقامين وتحديد جميع أصفار المقامين $\\{-3, 0, 3\\}$',
    'استنتاج مجموعة قيم $x$ وهي $\\mathbb{R} - \\{-3, 0, 3\\}$',
  ],
  acceptedFormulas: ['R-{-3,0,3}', '1/(x-3)'],
  commonMisconceptions: [
    'اختزال $x$ و$(x+3)$ دون استبعاد $0$ و$-3$ من مجموعة القيم الممكنة',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U2_L4_RUBRIC_Q11: QuestionRubric = {
  questionId: 'math-q-u2-l4-q11',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u2-l4',
  sectionId: 'math-p3t1-u2-l4-s3',
  prompt:
    'تفكير إبداعي (كتاب الوزارة ص ٣٧ س١١): في صندوق متوازي مستطيلات أبعاده $(x-1)$ و$(x-3)$ والارتفاع $x$، اكتب $f(x)$ (نسبة مساحة الوجه $A$ للمساحة الجانبية) و$g(x)$ (نسبة مساحة الوجه $B$ للمساحة الجانبية) موضحًا المجال المشترك.',
  modelAnswer:
    'مساحة $A = x(x-1)$، ومساحة $B = x(x-3)$.\nالمساحة الجانبية $= 2(A + B) = 2x[(x-1)+(x-3)] = 4x(x-2)$.\nإذن $f(x) = \\frac{x-1}{4(x-2)}$ و$g(x) = \\frac{x-3}{4(x-2)}$، والمجال المشترك الجبري هو $\\mathbb{R} - \\{0, 2\\}$ (ولكي تكون الأبعاد موجبة هندسيًا يلزم $x > 3$).',
  requiredConcepts: [
    'حساب المساحة الجانبية $2(A + B) = 4x(x - 2)$',
    'كتابة $f(x) = \\frac{x-1}{4(x-2)}$ و$g(x) = \\frac{x-3}{4(x-2)}$',
    'تعيين المجال المشترك $\\mathbb{R} - \\{0, 2\\}$',
  ],
  acceptedFormulas: ['(x-1)/(4x-8)', '(x-3)/(4x-8)', 'R-{0,2}'],
  commonMisconceptions: [
    'نسيان ضرب مجموع مساحتَي الوجهَين في $2$ عند حساب المساحة الجانبية للمنشور',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U2_LESSON_4: LessonPack = {
  id: 'math-p3t1-u2-l4',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u2',
  order: 4,
  title: 'المجال المشترك وتساوي دوال الكسور الجبرية النسبية',
  subtitle:
    'الوحدة الثانية: الجبر — تقاطع المجالات وشرطا تساوي دالتين كسريتين (كتاب الوزارة ص ٣٣–٣٧)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'math/u2/cover-u2-l4.jpg',
  summary:
    'يتعرّف المتعلم إيجاد المجال المشترك لدالتين أو أكثر باستبعاد اتحاد أصفار المقامات، والتمييز الدقيق بين تساوي دالتين تمامًا ($D_f = D_g$ مع تكافؤ القاعدتين) وتساويهما على المجال المشترك فقط.',
  objectives: [
    'إيجاد المجال المشترك لدالتين أو أكثر من دوال الكسور الجبرية النسبية.',
    'التحقق من شرطَي تساوي دالتين كسريتين جبريتين بدقة.',
  ],
  prevLessonId: 'math-p3t1-u2-l3',
  nextLessonId: 'math-p3t1-u2-l5',
  mediaAssets: [
    'math/u2/cover-u2-l4.jpg',
    'math/u2/fig-u2-l4-q11-box.svg',
    'math/u2/infographic-u2-l4.png',
    'math/u2/summary-u2-l4.mp3',
    'math/u2/summary-u2-l4.vtt',
  ],
  flashcards: MATH_U2_L4_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u2-l4-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u2-l4-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ٢-٤: المجال المشترك وتساوي الدوال الكسرية',
            subtitle: 'الوحدة الثانية: الجبر (كتاب الوزارة ص ٣٣–٣٧)',
            badge: 'الدرس ٤ من ٥',
            durationMin: 25,
            image: 'math/u2/cover-u2-l4.jpg',
            body: 'إذا كان متوسط أعمار المتعلمات في إحدى المدارس $\\frac{x^2-5x}{x^2-8x+15}$ ومتوسط أعمار المتعلمين في مدرسة أخرى $\\frac{x^2-x}{x^2-4x+3}$: فبعد التبسيط تعطي كلتاهما $\\frac{x}{x-3}$، لكن الأولى غير معرّفة عند $x=5$ والثانية عند $x=1$ — فهل تتساويان لجميع قيم $x$؟ **لا!**',
          },
        },
        {
          id: 'math-t-u2-l4-s1-prereq',
          type: 'richText',
          data: {
            heading: 'معلومة سابقة — تقاطع المجموعات والمجال قبل الحذف',
            variant: 'callout',
            body: '**فكّر وناقش! (ص ٣٣):** إذا كانت $f(x) = \\frac{x^2 - 4}{x - 2}$ و$g(x) = x + 2$، فهل $f(2) = g(2)$؟ **لا**، لأن $g(2) = 4$ بينما $f(2)$ غير معرّفة ($2 \\notin D_f$).\n\n**ناقش (ص ٣٣):** إذا كان مجال $f$ هو $\\mathbb{R} - \\{1, 2\\}$ ومجال $g$ هو $\\mathbb{R} - \\{2, 3\\}$، فإن المجال المشترك $= \\mathbb{R} - \\{1, 2, 3\\}$ (نستبعد **اتحاد** أصفار المقامين، لا تقاطعهما!).',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l4-s2',
      title: 'المجال المشترك وشرطا التساوي (أمثلة محلولة)',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u2-l4-s2-rules',
          type: 'richText',
          data: {
            heading: 'القاعدتان الأساسيتان (ص ٣٣–٣٥)',
            variant: 'default',
            body: '- **المجال المشترك:** $D_f \\cap D_g = \\mathbb{R} - (Z_1 \\cup Z_2)$ حيث $Z_1, Z_2$ أصفار المقامات.\n- **شرطا تساوي دالتين ($f = g$):**\n  1. **تطابق المجال تمامًا:** $D_f = D_g$.\n  2. **تكافؤ القاعدة في أبسط صورة:** $f(x) = g(x)$ لكل $x \\in D_f \\cap D_g$.\n  - إذا تحقق الشرط الثاني فقط دون الأول نقول: $f(x) = g(x)$ على **المجال المشترك** لكن $f \\neq g$ عمومًا.',
          },
        },
        {
          id: 'math-t-u2-l4-s2-ex1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ١ و٢ (ص ٣٤): المجال المشترك لدالتين أو ثلاث دوال',
            problem: 'أوجد المجال المشترك للدوال: $f(x)=\\frac{x^3+1}{x^2-1}$، و$g(x)=\\frac{5}{x^2+4}$، و$p(x)=\\frac{2x^2-7x+6}{2x+3}$.',
            steps: [
              { id: 'u2l4-e1-s1', label: 'الخطوة ١: أصفار مقام $f$', formula: 'x^2 - 1 = 0 \\implies x \\in \\{-1, 1\\}', justification: '$D_f = \\mathbb{R} - \\{-1, 1\\}$.' },
              { id: 'u2l4-e1-s2', label: 'الخطوة ٢: أصفار مقام $g$', formula: 'x^2 + 4 = 0 \\implies Z_g = \\emptyset', justification: '$D_g = \\mathbb{R}$ ولا يضيف مستثنيات.' },
              { id: 'u2l4-e1-s3', label: 'الخطوة ٣: أصفار مقام $p$ ثم الاتحاد', formula: '2x + 3 = 0 \\implies x = -\\frac{3}{2}', justification: 'المجال المشترك $= \\mathbb{R} - \\{-\\frac{3}{2}, -1, 1\\}$.' },
            ],
            finalAnswer: '$\\mathbb{R} - \\{-\\frac{3}{2}, -1, 1\\}$.',
          },
        },
        {
          id: 'math-t-u2-l4-s2-ex3',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٣ و٤ (ص ٣٥): إثبات تساوي الدوال أو تساويها في المجال المشترك',
            problem: '(١) أثبت أن $f(x)=\\frac{x^2-3x}{x^2-6x+9}$ تساوي $g(x)=\\frac{4x}{4x-12}$. (٢) قارن بين $\\frac{x}{x^2-2x}$ و$\\frac{x^2+2x+4}{x^3-8}$.',
            steps: [
              { id: 'u2l4-e3-s1', label: 'الخطوة ١: تبسيط ومجال (١)', formula: 'D_f = \\mathbb{R} - \\{3\\}, \\; f(x) = \\frac{x}{x-3}; \\quad D_g = \\mathbb{R} - \\{3\\}, \\; g(x) = \\frac{x}{x-3}', justification: 'تطابق المجال والقاعدة إذن $f = g$.' },
              { id: 'u2l4-e3-s2', label: 'الخطوة ٢: تبسيط ومجال (٢)', formula: 'D_f = \\mathbb{R} - \\{0, 2\\}, \\quad D_g = \\mathbb{R} - \\{2\\}, \\quad \\text{كلاهما } \\frac{1}{x-2}', justification: 'اختلف المجالان، لذا تتساويان فقط على المجال المشترك $\\mathbb{R} - \\{0, 2\\}$.' },
            ],
            finalAnswer: '(١) $f = g$؛ (٢) تتساويان فقط لكل $x \\in \\mathbb{R} - \\{0, 2\\}$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l4-s3',
      title: 'تدريب متدرج: اكتشف الخطأ والتطبيق الهندسي',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u2-l4-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب خطوات الحكم على ما إذا كانت $f = g$ أم لا:',
            items: [
              { id: 'u2l4-o1', label: 'تحليل بسط ومقام كل من $f$ و$g$' },
              { id: 'u2l4-o2', label: 'تحديد $D_f$ و$D_g$ قبل الاختزال' },
              { id: 'u2l4-o3', label: 'تبسيط كلتا الدالتين إلى أبسط صورة' },
              { id: 'u2l4-o4', label: 'التحقق من الشرطين معًا: $D_f = D_g$ وتكافؤ القاعدتين' },
            ],
            correctOrder: ['u2l4-o1', 'u2l4-o2', 'u2l4-o3', 'u2l4-o4'],
            feedback: {
              correct: 'رائع يا متعلم! لا تكفي قاعدة واحدة للحكم بتساوي دالتين كسريتين.',
              incorrect: 'ابدأ بالتحليل ثم تعيين المجالين قبل الاختزال والمقارنة.',
            },
          },
        },
        {
          id: 'math-t-u2-l4-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ (ص ٣٦ س٤): دعاء أم إيمان؟',
            prompt: 'حاولت إيمان إثبات تساوي $f(x)=\\frac{x^2-1}{x^2-4x-5}$ و$g(x)=\\frac{x^2-x}{x^2-5x}$؛ انقر على الاستنتاج الخاطئ:',
            items: [
              { id: 'u2l4-b1', text: 'تبسيط $f$: $f(x) = \\frac{(x-1)(x+1)}{(x+1)(x-5)} = \\frac{x-1}{x-5}$', wrongFeedback: 'التبسيط صحيح (مع حفظ $D_f=\\mathbb{R}-\\{-1,5\\}$).' },
              { id: 'u2l4-b2', text: 'تبسيط $g$: $g(x) = \\frac{x(x-1)}{x(x-5)} = \\frac{x-1}{x-5}$', wrongFeedback: 'التبسيط صحيح (مع حفظ $D_g=\\mathbb{R}-\\{0,5\\}$).' },
              { id: 'u2l4-b3', text: 'بما أن القاعدتين المبسطتين متطابقتان، إذن $f = g$ دائمًا.' },
            ],
            bugItemId: 'u2l4-b3',
            fixedLine: '$D_f = \\mathbb{R} - \\{-1, 5\\} \\neq D_g = \\mathbb{R} - \\{0, 5\\}$ إذن $f \\neq g$ (حل دعاء)',
            fixExplanation: 'أغفلت إيمان مقارنة المجالين الأصليين! تطابق القاعدة وحدها لا يكفي ما دام $-1 \\notin D_f$ و$0 \\notin D_g$.',
          },
        },
        {
          id: 'math-q-u2-l4-q10',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٠ تناسب (ص ٣٧): إذا كانت $x, x^2-3x, x+3, x^2-9$ أربع كميات متناسبة، فما مجموعة قيم $x$ الممكنة؟',
            placeholder: 'مثال: R-{-3,0,3}',
            hint: 'اكتب التناسب $\\frac{x}{x^2-3x} = \\frac{x+3}{x^2-9}$ ثم استبعد جميع أصفار المقامين.',
            quickChips: ['1/(x-3)', 'R-{-3,0,3}', 'R-{3}'],
            questionId: 'math-q-u2-l4-q10',
            modelAnswer: 'بعد التحليل يتطابق الطرفان إلى $\\frac{1}{x-3}$ لجميع قيم $x \\in \\mathbb{R} - \\{-3, 0, 3\\}$.',
            localFormulaTokens: ['R-{-3,0,3}'],
          },
        },
        {
          id: 'math-t-u2-l4-s3-q11-img',
          type: 'imageTile',
          data: {
            src: 'math/u2/fig-u2-l4-q11-box.svg',
            alt: 'صندوق متوازي مستطيلات بوجهين A و B وأبعاده x-1 و x-3 والارتفاع x',
            caption: 'س١١ تفكير إبداعي (ص ٣٧): أوجد $f(x)$ و$g(x)$ والمجال المشترك.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-q-u2-l4-q11',
          type: 'shortAnswer',
          data: {
            prompt: 'س١١ (ص ٣٧): اكتب $f(x)$ (نسبة $A$ إلى المساحة الجانبية) و$g(x)$ (نسبة $B$ إلى المساحة الجانبية) والمجال المشترك الجبري.',
            placeholder: 'مثال: f=(x-1)/(4x-8), g=(x-3)/(4x-8), R-{0,2}',
            hint: 'المساحة الجانبية $= 2(A + B) = 2x[(x-1) + (x-3)] = 4x(x - 2)$.',
            quickChips: ['(x-1)/(4x-8)', '(x-3)/(4x-8)', 'R-{0,2}'],
            questionId: 'math-q-u2-l4-q11',
            modelAnswer: '$f(x) = \\frac{x-1}{4x-8}$ و$g(x) = \\frac{x-3}{4x-8}$ والمجال المشترك الجبري $\\mathbb{R} - \\{0, 2\\}$ (وهندسيًا $x > 3$).',
            localFormulaTokens: ['(x-1)/(4x-8)', '(x-3)/(4x-8)', 'R-{0,2}'],
            localRequiredFormulaTokens: ['(x-1)/(4x-8)', '(x-3)/(4x-8)', 'R-{0,2}'],
          },
        },
        {
          id: 'math-t-u2-l4-s3-hints',
          type: 'accordion',
          data: {
            heading: 'حلول التقييم الذاتي ١–٤ وس٥–س٩ (ص ٣٤–٣٧)',
            openMode: 'multiple',
            items: [
              { id: 'u2l4-se', title: 'تقييم ذاتي ①–④ (ص ٣٤–٣٥)', body: '- **①:** $\\mathbb{R}-\\{-7, 3, 7\\}$. · **②:** $\\mathbb{R}-\\{-2, 0, 2\\}$.\n- **③:** كلاهما $\\frac{1}{x}$ بمجال $\\mathbb{R}-\\{-2, 0\\}$ ⇒ $f = g$.\n- **④:** كلاهما $\\frac{1}{x-5}$ والمجال المشترك $\\mathbb{R}-\\{-5, 5\\}$.' },
              { id: 'u2l4-q59', title: 'س٥–س٩ (ص ٣٦–٣٧)', body: '- **س٥:** ① $\\mathbb{R}-\\{2,3\\}$ · ② $\\mathbb{R}-\\{-2,3,5\\}$. · **س٦:** $\\mathbb{R}-\\{-3,0,3\\}$.\n- **س٧:** جميعها $f = g$.\n- **س٨:** ① لا ($D_f=\\mathbb{R}-\\{-4,4\\} \\neq D_g=\\mathbb{R}-\\{-4,-3\\}$). · ② نعم ($f = g$ بمجال $\\mathbb{R}-\\{2,3\\}$).\n- **س٩:** ① $\\mathbb{R}-\\{-1,1\\}$ · ② $\\mathbb{R}-\\{0,3\\}$ · ③ $\\mathbb{R}-\\{-4,-1,4\\}$.' },
            ],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l4-s4',
      title: 'تقييم الدرس (كتاب الوزارة ص ٣٦)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u2-l4-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. ما المجال المشترك للدالتين $f(x) = \\frac{3}{x+2}$ و$g(x) = \\frac{-1}{x-2}$؟',
            sourceTag: 'ص ٣٦ س١',
            options: [
              { id: 'a', text: '$\\mathbb{R} - \\{2\\}$', isCorrect: false, feedback: 'نُسي استبعاد صفر المقام الأول وهو $-2$.' },
              { id: 'b', text: '$\\mathbb{R} - \\{-2\\}$', isCorrect: false, feedback: 'نُسي استبعاد صفر المقام الثاني وهو $2$.' },
              { id: 'c', text: '$\\mathbb{R} - \\{-2, 2\\}$', isCorrect: true, feedback: 'أحسنت! نستبعد اتحاد أصفار المقامين معًا: $-2$ و$2$.' },
              { id: 'd', text: '$\\mathbb{R}$', isCorrect: false, feedback: 'الدالتان غير معرّفتين عند $-2$ و$2$ على الترتيب.' },
            ],
            explanation: 'المجال المشترك $= \\mathbb{R} - (\\{-2\\} \\cup \\{2\\}) = \\mathbb{R} - \\{-2, 2\\}$.',
          },
        },
        {
          id: 'math-t-u2-l4-s4-q2',
          type: 'mcqQuestion',
          data: {
            question: '٢. للدالتين $f(x) = \\frac{x}{x(x-3)}$ و$g(x) = \\frac{1}{x-3}$، أين تتحقق المساواة $f(x) = g(x)$؟',
            sourceTag: 'ص ٣٦ س٢',
            options: [
              { id: 'a', text: '$\\mathbb{R} - \\{3\\}$', isCorrect: false, feedback: 'القيمة $0$ تجعل $f(0)$ غير معرّفة فلا تنتمي للمجال المشترك.' },
              { id: 'b', text: '$\\mathbb{R} - \\{0\\}$', isCorrect: false, feedback: 'القيمة $3$ تُصفّر مقامَي كلتا الدالتين.' },
              { id: 'c', text: '$\\mathbb{R} - \\{0, 3\\}$', isCorrect: true, feedback: 'ممتاز! تتساوى القاعدتان على المجال المشترك فقط وهو $\\mathbb{R} - \\{0, 3\\}$.' },
              { id: 'd', text: '$\\mathbb{R}$', isCorrect: false, feedback: 'يجب استبعاد جميع أصفار المقامات ($0$ و$3$).' },
            ],
            explanation: 'المجال المشترك هو تقاطع المجالين $\\mathbb{R}-\\{0,3\\} \\cap \\mathbb{R}-\\{3\\} = \\mathbb{R}-\\{0,3\\}$.',
          },
        },
        {
          id: 'math-t-u2-l4-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. إذا كانت $f(x)=\\frac{x}{x-k}$ و$g(x)=\\frac{-2}{x+3}$ ومجالهما المشترك $\\mathbb{R} - \\{-3\\}$، فما قيمة $k$؟',
            sourceTag: 'ص ٣٦ س٣',
            options: [
              { id: 'a', text: '$3$', isCorrect: false, feedback: 'لو كانت $k = 3$ لظهر $3$ ضمن المستثنيات في المجال المشترك.' },
              { id: 'b', text: '$-3$', isCorrect: true, feedback: 'صحيح! حتى لا يُضاف صفر جديد غير $-3$ يجب أن يكون $k = -3$.' },
              { id: 'c', text: '$0$', isCorrect: false, feedback: 'لو كانت $k = 0$ لصار المجال المشترك $\\mathbb{R} - \\{-3, 0\\}$.' },
              { id: 'd', text: '$-2$', isCorrect: false, feedback: 'لو كانت $k = -2$ لصار المجال المشترك $\\mathbb{R} - \\{-3, -2\\}$.' },
            ],
            explanation: 'صفر مقام $g$ هو $-3$، ولكي لا يتسع اتحاد أصفار المقامين يلزم $k = -3$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l4-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u2-l4-s5-infographic',
          type: 'imageTile',
          data: {
            src: 'math/u2/infographic-u2-l4.png',
            alt: 'إنفوجرافيك الدليل البصري للمجال المشترك وتساوي الدوال الكسرية الجبرية',
            caption: 'خريطة بصرية لقانون المجال المشترك وشرطَي تساوي دالتين والفرق بين التساوي المطلق والمشروط',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'math-t-u2-l4-s5-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'ملخص صوتي ذكي: لماذا لا يكفي الاختزال لتساوي دالتين؟ (٤:٤٤ د)',
            src: 'math/u2/summary-u2-l4.mp3',
            vttSrc: 'math/u2/summary-u2-l4.vtt',
            durationSec: 284,
            transcript:
              'الدالتان $\\frac{x^2 - 4}{x - 2}$ و$x + 2$ لا تتساويان عند $x = 2$ رغم تطابق صورتهما بعد الاختزال لأن الأولى غير معرّفة هناك؛ فالتساوي يتطلب تطابق القاعدة المبسطة وتطابق المجال معًا.\n' +
              'عند تعيين المجال المشترك لدالتين، نستبعد اتحاد أصفار مقاماتهما ($\\mathbb{R} - \\text{اتحاد أصفار المقامات}$) لنتفادى كل قيم الانهيار، وإذا كان المجال المشترك لـ $\\frac{x}{x - k}$ و$\\frac{-2}{x + 3}$ هو $\\mathbb{R} - \\{-3\\}$ فإن $k = -3$.\n' +
              'وفي قصة إيمان ودعاء، تتبسط الدالتان معًا إلى $\\frac{x - 1}{x - 5}$، لكن الأولى مجالها $\\mathbb{R} - \\{-1, 5\\}$ والثانية $\\mathbb{R} - \\{0, 5\\}$، فهما متساويتان على المجال المشترك فقط ولا تتساويان مطلقًا.\n' +
              'وفي مسألة المساحة الجانبية لمتوازي المستطيلات، نضرب مجموع مساحتَي الوجهين في $2$ لتصبح $4x(x - 2)$ بمجال جبري $\\mathbb{R} - \\{0, 2\\}$ ومجال هندسي أقوى يفرض $x > 3$.',
          },
        },
        {
          id: 'math-t-u2-l4-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (٦ بطاقات)',
            cards: MATH_U2_L4_FLASHCARDS.map((card) => ({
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
