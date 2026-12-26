import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U2_L3_FLASHCARDS } from './u2-flashcards';

export const MATH_U2_L3_RUBRIC_Q15: QuestionRubric = {
  questionId: 'math-q-u2-l3-q15',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u2-l3',
  sectionId: 'math-p3t1-u2-l3-s3',
  prompt:
    'زراعة (كتاب الوزارة ص ٣٢ س١٥): حوضا زهور مستطيلان متساويا المساحة: الأول أبعاده $2x\\text{ م}$ و$(2x+4)\\text{ م}$، والثاني أبعاده $(x+2)\\text{ م}$ و$k\\text{ م}$. عبّر عن $k$ كدالة في $x$ في أبسط صورة، ثم أوجد $k$ عند $x=2$، و$x$ عند $k=4$.',
  modelAnswer:
    'بمساواة المساحتين: $k(x + 2) = 2x(2x + 4) = 4x(x + 2)$.\nإذن $k(x) = \\frac{4x(x+2)}{x+2} = 4x$ (ومجالها الجبري $\\mathbb{R} - \\{-2\\}$، وهندسيًا $x > 0$).\n١. عند $x = 2$: $k = 4(2) = 8\\text{ م}$.\n٢. عند $k = 4$: $4x = 4 \\implies x = 1\\text{ م}$.',
  requiredConcepts: [
    'كتابة معادلة تساوي مساحتي الحوضين وتحليل $2x+4 = 2(x+2)$',
    'التبسيط إلى $k(x) = 4x$',
    'إيجاد $k = 8$ عند $x = 2$ و$x = 1$ عند $k = 4$',
  ],
  acceptedFormulas: ['k=4x', 'k=8', 'x=1'],
  commonMisconceptions: [
    'نسيان العامل $2$ عند إخراج العامل المشترك من $(2x + 4)$ فتظهر النتيجة $2x$ بدل $4x$',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U2_L3_RUBRIC_Q17: QuestionRubric = {
  questionId: 'math-q-u2-l3-q17',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u2-l3',
  sectionId: 'math-p3t1-u2-l3-s3',
  prompt:
    'تفكير إبداعي (كتاب الوزارة ص ٣٢ س١٧): حجم الصندوق $A$ هو $x^3 - 2x^2 - 3x$، وحجم الصندوق $B$ هو $x^3 + 2x^2 - 15x$. أوجد نسبة حجم $A$ إلى حجم $B$ في أبسط صورة، وهل يمكن أن تكون النسبة $\\frac{1}{2}$؟',
  modelAnswer:
    'النسبة $= \\frac{x(x^2 - 2x - 3)}{x(x^2 + 2x - 15)} = \\frac{x(x - 3)(x + 1)}{x(x + 5)(x - 3)} = \\frac{x + 1}{x + 5}$ بمجال $\\mathbb{R} - \\{-5, 0, 3\\}$.\nوبوضع $\\frac{x + 1}{x + 5} = \\frac{1}{2}$ نحصل على $2x + 2 = x + 5 \\implies x = 3$.\nوبما أن $3$ خارج مجال الدالة (يُصفّر المقام)، **فلا يمكن** أن تكون النسبة $\\frac{1}{2}$.',
  requiredConcepts: [
    'تحليل البسط والمقام وتحديد المجال $\\mathbb{R} - \\{-5, 0, 3\\}$ قبل الاختزال',
    'التبسيط إلى $\\frac{x + 1}{x + 5}$',
    'حل المعادلة للحصول على $x = 3$ ثم رفضه لعدم انتمائه إلى المجال',
  ],
  acceptedFormulas: ['(x+1)/(x+5)', 'x=3'],
  commonMisconceptions: [
    'الإجابة بـ «نعم» بمجرد حل المعادلة $x = 3$ دون التحقق من انتماء الحل للمجال الأصلي',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U2_LESSON_3: LessonPack = {
  id: 'math-p3t1-u2-l3',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u2',
  order: 3,
  title: 'دوال الكسور الجبرية النسبية',
  subtitle:
    'الوحدة الثانية: الجبر — المجال والتبسيط وأصفار الدالة الكسرية (كتاب الوزارة ص ٢٧–٣٢)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'math/u2/cover-u2-l3.jpg',
  summary:
    'يتعلّم المتعلم مفهوم الكسر الجبري النسبي وتعيين مجاله باستبعاد أصفار المقام قبل الاختزال، وتبسيط الكسر إلى أبسط صورة وإيجاد مجموعة أصفار الدالة الكسرية وحل المعادلات الكسرية مع التحقق من انتماء الحلول للمجال.',
  objectives: [
    'تعرُّف مفهوم دالة الكسر الجبري النسبي ومجالها.',
    'تبسيط الكسر الجبري النسبي مع الاحتفاظ بالمجال الأصلي.',
    'إيجاد مجموعة أصفار دالة الكسر الجبري النسبية وحل المعادلات الكسرية.',
  ],
  prevLessonId: 'math-p3t1-u2-l2',
  nextLessonId: 'math-p3t1-u2-l4',
  mediaAssets: [
    'math/u2/cover-u2-l3.jpg',
    'math/u2/fig-u2-l3-q15-beds.svg',
    'math/u2/infographic-u2-l3.png',
    'math/u2/summary-u2-l3.mp3',
    'math/u2/summary-u2-l3.vtt',
  ],
  flashcards: MATH_U2_L3_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u2-l3-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u2-l3-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ٢-٣: دوال الكسور الجبرية النسبية',
            subtitle: 'الوحدة الثانية: الجبر (كتاب الوزارة ص ٢٧–٣٢)',
            badge: 'الدرس ٣ من ٥',
            durationMin: 30,
            image: 'math/u2/cover-u2-l3.jpg',
            body: 'يمتد **طريق الجلالة** بمصر بطول $82\\text{ كم}$ بين الجبال والصخور. إذا قطعت سيارة مسافة $(x^2 + 8x + 12)\\text{ كم}$ في زمن $(x^2 - x - 6)$ ساعة، فإن سرعتها $= \\frac{(x+6)(x+2)}{(x-3)(x+2)} = \\frac{x+6}{x-3}$ بشرط $x \\notin \\{-2, 3\\}$.',
          },
        },
        {
          id: 'math-t-u2-l3-s1-prereq',
          type: 'richText',
          data: {
            heading: 'معلومة سابقة — أصفار كثيرات الحدود والقسمة على صفر',
            variant: 'callout',
            body: 'تعلّمنا في الدرس (٢-٢) إيجاد أصفار كثيرات الحدود، وتعلّمنا سابقًا أن **القسمة على صفر ليس لها معنى**.\n\n**فكّر وناقش! (ص ٢٧):** ما قيم $x$ التي تجعل $f(x) = \\frac{x^2}{x^2 - 9}$ غير معرّفة؟ نضع $x^2 - 9 = 0 \\implies x = \\pm 3$، إذن إجابة **حنان** ($x = \\pm 3$) هي الصحيحة (لا حسن ولا أمجد!).',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l3-s2',
      title: 'المجال والتبسيط والأصفار (أمثلة محلولة)',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u2-l3-s2-def',
          type: 'richText',
          data: {
            heading: 'القواعد الذهبية الثلاث للكسور الجبرية النسبية (ص ٢٧–٣٠)',
            variant: 'default',
            body: '1. **مجال الدالة الكسرية:** $D_f = \\mathbb{R} - \\{x : q(x) = 0\\}$ — **دائمًا يُحدَّد من المقام الأصلي قبل حذف أي عامل مشترك!**\n2. **إذا كان للمقام أصفار $= \\emptyset$** (مثل $x^2 + 4$ أو عدد ثابت كـ $7$): يكون المجال هو **$\\mathbb{R}$**.\n3. **مجموعة أصفار الدالة الكسرية:** أصفار البسط **فرق** أصفار المقام $= \\{x : p(x) = 0 \\text{ و } q(x) \\neq 0\\}$.',
          },
        },
        {
          id: 'math-t-u2-l3-s2-ex1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٣ و٤ (ص ٢٩–٣٠): التبسيط والمجال والأصفار',
            problem: 'بسّط الدالة موضحًا مجالها: (١) $f(x) = \\frac{x^2 + 2x - 15}{x^2 - 5x + 6}$، (٢) أوجد أصفار $g(x) = \\frac{x^2 - 7x + 12}{x^2 - x - 6}$.',
            steps: [
              { id: 'u2l3-e1-s1', label: 'الخطوة ١: تحليل البسط والمقام في (١)', formula: 'f(x) = \\frac{(x - 3)(x + 5)}{(x - 2)(x - 3)}', justification: 'نحلّل كاملًا قبل أي اختزال أو تحديد للمجال.' },
              { id: 'u2l3-e1-s2', label: 'الخطوة ٢: تحديد المجال قبل الحذف ثم التبسيط', formula: 'D_f = \\mathbb{R} - \\{2, 3\\}, \\quad f(x) = \\frac{x + 5}{x - 2}', justification: 'تبقى $f(2)$ و$f(3)$ غير معرّفتين بينما $f(1) = \\frac{6}{-1} = -6$.' },
              { id: 'u2l3-e1-s3', label: 'الخطوة ٣: أصفار الدالة (٢)', formula: 'g(x) = \\frac{(x - 3)(x - 4)}{(x - 3)(x + 2)} \\implies \\{3, 4\\} - \\{3, -2\\} = \\{4\\}', justification: 'استُبعد $3$ لأنه يُصفّر المقام أيضًا.' },
            ],
            finalAnswer: '(١) $\\frac{x+5}{x-2}$ بمجال $\\mathbb{R} - \\{2, 3\\}$؛ (٢) الأصفار $= \\{4\\}$.',
          },
        },
        {
          id: 'math-t-u2-l3-s2-ex5',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٥ (ص ٣٠): حل معادلة كسرية والتحقق من المجال',
            problem: 'حل في $\\mathbb{R}$: (١) $f(x) = \\frac{x^2 - 4}{x - 2} = 5$؛ (٢) $g(x) = \\frac{x^2 + 2x - 3}{x - 1} = 4$.',
            steps: [
              { id: 'u2l3-e5-s1', label: 'الخطوة ١: تبسيط (١) مع مجالها', formula: 'D_f = \\mathbb{R} - \\{2\\}, \\quad x + 2 = 5 \\implies x = 3 \\in D_f', justification: 'مجموعة الحل $= \\{3\\}$.' },
              { id: 'u2l3-e5-s2', label: 'الخطوة ٢: تبسيط (٢) مع مجالها', formula: 'D_g = \\mathbb{R} - \\{1\\}, \\quad x + 3 = 4 \\implies x = 1 \\notin D_g', justification: 'القيمة $1$ مرفوضة لأنها تُصفّر المقام الأصلي، إذن مجموعة الحل $= \\emptyset$.' },
            ],
            finalAnswer: '(١) $\\{3\\}$؛ (٢) $\\emptyset$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l3-s3',
      title: 'تدريب متدرج وتطبيقات الزراعة والحجوم',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u2-l3-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب الخطوات الصحيحة لتبسيط دالة كسر جبري وتعيين مجالها:',
            items: [
              { id: 'u2l3-o1', label: 'تحليل البسط والمقام تحليلًا كاملًا' },
              { id: 'u2l3-o2', label: 'إيجاد أصفار المقام الأصلي وتحديد المجال $D_f$' },
              { id: 'u2l3-o3', label: 'حذف العوامل المشتركة بين البسط والمقام' },
              { id: 'u2l3-o4', label: 'كتابة الدالة في أبسط صورة مصحوبة بمجالها' },
            ],
            correctOrder: ['u2l3-o1', 'u2l3-o2', 'u2l3-o3', 'u2l3-o4'],
            feedback: {
              correct: 'ممتاز يا متعلم! تحديد المجال قبل حذف العوامل المشتركة هو الضمان الأساسي للدقة.',
              incorrect: 'تذكّر: نُحدّد أصفار المقام والمجال دائمًا **قبل** الاختزال.',
            },
          },
        },
        {
          id: 'math-t-u2-l3-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ (ص ٣١ س٨): أمل أم مجدي؟',
            prompt: 'قام مجدي بتبسيط $f(x) = \\frac{4x + 12}{x^2 - x - 12}$ وإيجاد مجالها؛ انقر على الخطوة الخاطئة في حل مجدي:',
            items: [
              { id: 'u2l3-b1', text: '$f(x) = \\frac{4(x + 3)}{(x + 3)(x - 4)}$', wrongFeedback: 'التحليل سليم تمامًا.' },
              { id: 'u2l3-b2', text: 'نختزل $(x + 3)$ فنحصل على $f(x) = \\frac{4}{x - 4}$', wrongFeedback: 'الاختزال سليم بشرط حفظ المجال الأصلي.' },
              { id: 'u2l3-b3', text: 'إذن مجال الدالة $D_f = \\mathbb{R} - \\{4\\}$' },
            ],
            bugItemId: 'u2l3-b3',
            fixedLine: '$D_f = \\mathbb{R} - \\{-3, 4\\}$ (حل أمل الصحيح)',
            fixExplanation: 'أهمل مجدي الصفر $-3$ بعد حذف $(x+3)$؛ بينما يجب استبعاد جميع أصفار المقام الأصلي قبل الاختزال.',
          },
        },
        {
          id: 'math-t-u2-l3-s3-q15-img',
          type: 'imageTile',
          data: {
            src: 'math/u2/fig-u2-l3-q15-beds.svg',
            alt: 'حوضا زهور مستطيلان متساويا المساحة: 2x × (2x+4) و (x+2) × k',
            caption: 'س١٥ زراعة (ص ٣٢): حوضا زهور متساويا المساحة.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-q-u2-l3-q15',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٥ (ص ٣٢): عبّر عن $k$ كدالة في $x$ بأبسط صورة، ثم أوجد $k$ عند $x=2$ و$x$ عند $k=4$.',
            placeholder: 'مثال: k=4x وعند x=2 فإن k=8 وعند k=4 فإن x=1',
            hint: 'ساوى المساحتين: $k(x+2) = 2x(2x+4)$ وحلّل $(2x+4)$.',
            quickChips: ['k=4x', 'k=8', 'x=1'],
            questionId: 'math-q-u2-l3-q15',
            modelAnswer: '$k(x) = \\frac{4x(x+2)}{x+2} = 4x$؛ وعند $x=2$ فإن $k=8\\text{ م}$، وعند $k=4$ فإن $x=1\\text{ م}$.',
            localFormulaTokens: ['k=4x', 'k=8', 'x=1'],
            localRequiredFormulaTokens: ['k=4x', 'k=8', 'x=1'],
          },
        },
        {
          id: 'math-q-u2-l3-q17',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٧ (ص ٣٢): ما نسبة حجم الصندوق $A$ ($x^3-2x^2-3x$) إلى حجم الصندوق $B$ ($x^3+2x^2-15x$) في أبسط صورة؟ وهل يمكن أن تساوي $\\frac{1}{2}$؟',
            placeholder: 'مثال: (x+1)/(x+5) ولا يمكن لأن x=3 خارج المجال',
            hint: 'أخرج $x$ وحلّل المقدارين، ثم تحقق من انتماء الحل للمجال الأصلي.',
            quickChips: ['(x+1)/(x+5)', 'x=3', 'لا يمكن'],
            questionId: 'math-q-u2-l3-q17',
            modelAnswer: 'النسبة $\\frac{x+1}{x+5}$ بمجال $\\mathbb{R} - \\{-5, 0, 3\\}$. وعند مساواتها بـ $\\frac{1}{2}$ ينتج $x = 3 \\notin D$، إذن لا يمكن.',
            localKeywords: ['لا يمكن|لايمكن|غير ممكن|خارج المجال|مرفوض|مستبعد'],
            localRequiredKeywords: ['لا يمكن|لايمكن|غير ممكن|خارج المجال|مرفوض|مستبعد'],
            localFormulaTokens: ['(x+1)/(x+5)', 'x=3'],
            localRequiredFormulaTokens: ['(x+1)/(x+5)', 'x=3'],
          },
        },
        {
          id: 'math-t-u2-l3-s3-hints',
          type: 'accordion',
          data: {
            heading: 'حلول التقييم الذاتي ١–٥ وس١١–١٤ (ص ٢٨–٣٢)',
            openMode: 'multiple',
            items: [
              { id: 'u2l3-se', title: 'تقييم ذاتي ①–⑤ (ص ٢٨–٣٠)', body: '- **①:** ① $\\{3\\}$ · ② $\\{-1, 2\\}$.\n- **②:** $D_r=\\mathbb{R}-\\{-1,5\\}$، $r(0)=-\\frac{1}{5}$، و$r(-1), r(5)$ غير معرّفتين.\n- **③:** $\\frac{x^2+4x+16}{x+1}$ بمجال $\\mathbb{R}-\\{-1,4\\}$، $f(0)=16$.\n- **④:** مجموعة الأصفار $= \\{1\\}$.\n- **⑤:** ① $\\emptyset$ · ② $\\{1\\}$.' },
              { id: 'u2l3-q1114', title: 'س١١–س١٤ (ص ٣٢)', body: '- **س١١:** $x^2-ax+36=(x-6)^2 \\implies a = 12$.\n- **س١٢:** $b = 2$ و$a = 1$.\n- **س١٣:** $x + 5 = 10 \\implies \\{5\\}$.\n- **س١٤:** $x - 3 = -1 \\implies x = 2 \\notin D_g \\implies \\emptyset$.' },
            ],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l3-s4',
      title: 'تقييم الدرس (كتاب الوزارة ص ٣١)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u2-l3-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. أي قيمة مما يأتي تجعل الكسر $\\frac{x - 1}{x + 2}$ غير معرّف؟',
            sourceTag: 'ص ٣١ س١',
            options: [
              { id: 'a', text: '$1$', isCorrect: false, feedback: 'القيمة $1$ تجعل البسط صفرًا لا المقام (فالناتج صفر).' },
              { id: 'b', text: '$2$', isCorrect: false, feedback: 'التعويض بـ $2$ يعطي المقام $4 \\neq 0$.' },
              { id: 'c', text: '$-1$', isCorrect: false, feedback: 'التعويض بـ $-1$ يعطي المقام $1 \\neq 0$.' },
              { id: 'd', text: '$-2$', isCorrect: true, feedback: 'أحسنت! لأن $-2 + 2 = 0$ فتكون القسمة على صفر غير معرّفة.' },
            ],
            explanation: 'نضع المقام يساوي صفرًا: $x + 2 = 0 \\implies x = -2$.',
          },
        },
        {
          id: 'math-t-u2-l3-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. ما مجال الدالة $g(x) = \\frac{x^2 - x - 2}{x^2 + 4}$؟',
            sourceTag: 'ص ٣١ س٣',
            options: [
              { id: 'a', text: '$\\mathbb{R} - \\{2\\}$', isCorrect: false, feedback: 'القيمة $2$ تجعل المقام $8 \\neq 0$ فلا تُستبعد.' },
              { id: 'b', text: '$\\mathbb{R} - \\{-2\\}$', isCorrect: false, feedback: 'القيمة $-2$ تجعل المقام $8 \\neq 0$ فلا تُستبعد.' },
              { id: 'c', text: '$\\mathbb{R} - \\{-4\\}$', isCorrect: false, feedback: 'التعويض بـ $-4$ يعطي المقام $20 \\neq 0$.' },
              { id: 'd', text: '$\\mathbb{R}$', isCorrect: true, feedback: 'ممتاز! المقام $x^2 + 4$ ليس له أصفار حقيقية إذن المجال $\\mathbb{R}$.' },
            ],
            explanation: 'المعادلة $x^2 + 4 = 0$ ليس لها حلول في $\\mathbb{R}$، لذلك $D_g = \\mathbb{R}$.',
          },
        },
        {
          id: 'math-t-u2-l3-s4-q5',
          type: 'mcqQuestion',
          data: {
            question: '٥. ما مجموعة أصفار الدالة $f(x) = \\frac{x^2 - 2x}{x^2 + 2x}$؟',
            sourceTag: 'ص ٣١ س٥',
            options: [
              { id: 'a', text: '$\\{0\\}$', isCorrect: false, feedback: 'القيمة $0$ تُصفّر المقام أيضًا فلا تُعد من أصفار الدالة.' },
              { id: 'b', text: '$\\{2\\}$', isCorrect: true, feedback: 'صحيح! أصفار البسط $\\{0, 2\\}$ ناقص أصفار المقام $\\{0, -2\\}$ يساوي $\\{2\\}$.' },
              { id: 'c', text: '$\\{-2\\}$', isCorrect: false, feedback: 'القيمة $-2$ من أصفار المقام فتُستبعد من المجال والأصفار.' },
              { id: 'd', text: '$\\{2, 0\\}$', isCorrect: false, feedback: 'يجب حذف صفر المقام $0$ من مجموعة أصفار البسط.' },
            ],
            explanation: 'أصفار البسط $\\{0, 2\\}$ فرق أصفار المقام $\\{0, -2\\}$ تعطي المجموعة $\\{2\\}$.',
          },
        },
        {
          id: 'math-t-u2-l3-s4-q7',
          type: 'mcqQuestion',
          data: {
            question: '٧. إذا كانت أصفار $f(x) = \\frac{x^2 - x + a}{x + 2}$ هي $\\{3\\}$، فما قيمة $a$؟',
            sourceTag: 'ص ٣١ س٧',
            options: [
              { id: 'a', text: '$-6$', isCorrect: true, feedback: 'ممتاز! بوضع $x=3$ في البسط: $9 - 3 + a = 0 \\implies a = -6$.' },
              { id: 'b', text: '$-2$', isCorrect: false, feedback: 'عند $a = -2$ لا يصبح $3$ صفرًا للبسط ($9 - 3 - 2 = 4$).' },
              { id: 'c', text: '$3$', isCorrect: false, feedback: 'عند $a = 3$ يصبح البسط $9 \\neq 0$ عند $x = 3$.' },
              { id: 'd', text: '$6$', isCorrect: false, feedback: 'انتبه لإشارة الحل: $6 + a = 0 \\implies a = -6$ لا $+6$.' },
            ],
            explanation: 'بما أن $3$ صفر للبسط: $3^2 - 3 + a = 0 \\implies 6 + a = 0 \\implies a = -6$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u2-l3-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u2-l3-s5-infographic',
          type: 'imageTile',
          data: {
            src: 'math/u2/infographic-u2-l3.png',
            alt: 'إنفوجرافيك الدليل البصري لدوال الكسور الجبرية النسبية والمجال والأصفار',
            caption: 'خريطة بصرية لقاعدة تعيين المجال قبل الاختزال وأصفار الكسر الجبري والتطبيقات الهندسية',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'math-t-u2-l3-s5-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'ملخص صوتي ذكي: القاعدة الذهبية للمجال وفخ الصندوقين (٧:١٨ د)',
            src: 'math/u2/summary-u2-l3.mp3',
            vttSrc: 'math/u2/summary-u2-l3.vtt',
            durationSec: 438,
            transcript:
              'كما تحكم معادلات السرعة والأوزان المرور الآمن على طريق الجلالة، يحكم المقام الأصلي المجال الآمن للدالة الكسرية؛ لذا يُحظر شطب القوس المشترك قبل استخراج أصفار المقام.\n' +
              'في مسألة أمل ومجدي، تسرّع مجدي فاختزل $(x + 3)$ أولًا وكتب $\\mathbb{R} - \\{4\\}$، بينما حددت أمل المجال الصحيح $\\mathbb{R} - \\{-3, 4\\}$ قبل أي اختصار. وإذا لم يكن للمقام أصفار حقيقية مثل $x^2 + 4$، يصبح المجال $\\mathbb{R}$ كلها.\n' +
              'أما أصفار الدالة الكسرية فتساوي أصفار البسط فرق أصفار المقام: في $\\frac{x^2 - 2x}{x^2 + 2x}$، يدخل الصفر في البسط والمقام معًا لذا يُستبعد الصفر وتبقى الأصفار $\\{2\\}$ فقط.\n' +
              'وفي التطبيقات العملية: ينتج من حوضَي الزهور المتساويَي المساحة $k(x) = 4x$، بينما في نسبة حجم الصندوقين بعد الاختصار يعطي الحل $x = 3$ لكنه مستبعد من المجال الأصلي، لذلك يستحيل أن تساوي النسبة $\\frac{1}{2}$.',
          },
        },
        {
          id: 'math-t-u2-l3-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (٦ بطاقات)',
            cards: MATH_U2_L3_FLASHCARDS.map((card) => ({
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
