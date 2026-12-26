import type { ExamQuestion } from '@/types/curriculum';

export const UNIT2_MATH_EXAM_BANK: ExamQuestion[] = [
  // Lesson 2-1: Quadratic Function (6 MCQs: a=2, b=1, c=1, d=2)
  {
    id: 'math-ex-u2-l1-01', kind: 'mcq', lessonId: 'math-p3t1-u2-l1', sectionId: 'math-p3t1-u2-l1-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-١ · ص ٢٠ س١',
    question: 'ما رأس المنحنى للدالة $f(x) = 2(x - 3)^2 + 1$؟',
    options: [
      { id: 'a', text: '$(-3, 1)$', isCorrect: false, feedback: 'في صيغة الرأس $(x - h)^2 + k$ نعكس إشارة ما داخل القوس فيكون $h = 3$.' },
      { id: 'b', text: '$(2, 3)$', isCorrect: false, feedback: 'العدد $2$ معامل التمدد أمام القوس وليس الإحداثي السيني للرأس.' },
      { id: 'c', text: '$(2, 1)$', isCorrect: false, feedback: 'الإحداثي السيني يُؤخذ من $(x - 3)$ وهو $3$ وليس من المعامل $2$.' },
      { id: 'd', text: '$(3, 1)$', isCorrect: true, feedback: 'أحسنت! بالمقارنة مع $a(x-h)^2+k$ نجد الرأس $(3, 1)$ مباشرة.' },
    ],
    explanation: 'من صيغة الرأس $f(x) = 2(x-3)^2+1$ تكون $h = 3$ و$k = 1$، إذن رأس المنحنى $(3, 1)$.',
  },
  {
    id: 'math-ex-u2-l1-02', kind: 'mcq', lessonId: 'math-p3t1-u2-l1', sectionId: 'math-p3t1-u2-l1-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-١ · ص ٢٠ س٢',
    question: 'إذا كانت $(h, k)$ رأس المنحنى للدالة $f(x) = 2x^2 - 8x + 7$، فما قيمة $h$؟',
    options: [
      { id: 'a', text: '$2$', isCorrect: true, feedback: 'ممتاز! $h = \\frac{-b}{2a} = \\frac{-(-8)}{2(2)} = \\frac{8}{4} = 2$.' },
      { id: 'b', text: '$4$', isCorrect: false, feedback: 'نسيت ضرب $a = 2$ في $2$ في المقام ($2a = 4$ وليس $2$).' },
      { id: 'c', text: '$6$', isCorrect: false, feedback: 'طبّق القانون $h = \\frac{-b}{2a}$ على $a = 2, b = -8$.' },
      { id: 'd', text: '$8$', isCorrect: false, feedback: 'العدد $8$ هو قيمة $-b$ فقط دون القسمة على $2a = 4$.' },
    ],
    explanation: 'في الصيغة القياسية $a=2, b=-8$، فيكون محور التماثل $h = \\frac{-(-8)}{2(2)} = 2$.',
  },
  {
    id: 'math-ex-u2-l1-03', kind: 'mcq', lessonId: 'math-p3t1-u2-l1', sectionId: 'math-p3t1-u2-l1-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-١ · ص ٢٠ س٣',
    question: 'ما نقطة تقاطع منحنى الدالة $f(x) = x^2 - 3x - 5$ مع محور $y$؟',
    options: [
      { id: 'a', text: '$(0, -5)$', isCorrect: true, feedback: 'صحيح! عند محور $y$ نضع $x = 0$ فنحصل على $f(0) = -5$.' },
      { id: 'b', text: '$(0, -3)$', isCorrect: false, feedback: 'العدد $-3$ معامل $x$ ويختفي عند التعويض بـ $x = 0$.' },
      { id: 'c', text: '$(0, 3)$', isCorrect: false, feedback: 'الإجابة الصحيحة هي الحد المطلق $c$ بإشارته وهو $-5$.' },
      { id: 'd', text: '$(0, 5)$', isCorrect: false, feedback: 'انتبه لإشارة الحد المطلق في القاعدة: $-5$ لا $+5$.' },
    ],
    explanation: 'يتقاطع المنحنى مع محور $y$ عندما $x = 0$، إذن النقطة $(0, c) = (0, -5)$.',
  },
  {
    id: 'math-ex-u2-l1-04', kind: 'mcq', lessonId: 'math-p3t1-u2-l1', sectionId: 'math-p3t1-u2-l1-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-١ · ص ٢٠ س٤',
    question: 'ما القيمة الصغرى للدالة $f(x) = x^2 - 6x + 14$؟',
    options: [
      { id: 'a', text: '$-6$', isCorrect: false, feedback: 'العدد $-6$ هو معامل $x$ وليس القيمة الصغرى للدالة.' },
      { id: 'b', text: '$5$', isCorrect: true, feedback: 'أحسنت! محور التماثل $x = 3$، و$f(3) = 9 - 18 + 14 = 5$.' },
      { id: 'c', text: '$9$', isCorrect: false, feedback: 'هذا هو ناتج $3^2$ فقط؛ أكمل التعويض في باقي حدود الدالة.' },
      { id: 'd', text: '$14$', isCorrect: false, feedback: 'العدد $14$ هو المقطع الصادي وليس أصغر قيمة للدالة.' },
    ],
    explanation: 'نحسب $x = \\frac{6}{2} = 3$ ثم $f(3) = 9 - 18 + 14 = 5$ (صغرى لأن $a=1>0$).',
  },
  {
    id: 'math-ex-u2-l1-05', kind: 'mcq', lessonId: 'math-p3t1-u2-l1', sectionId: 'math-p3t1-u2-l1-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-١ · ص ٢٠ س٦',
    question: 'إذا كان $-2$ هو الإحداثي $x$ لرأس منحنى $f(x) = ax^2 + 12x + 7$، فما قيمة $a$؟',
    options: [
      { id: 'a', text: '$-3$', isCorrect: false, feedback: 'عند $a = -3$ يكون $\\frac{-12}{2(-3)} = +2$ لا $-2$.' },
      { id: 'b', text: '$-2$', isCorrect: false, feedback: 'عند $a = -2$ يكون $\\frac{-12}{-4} = +3$ لا $-2$.' },
      { id: 'c', text: '$3$', isCorrect: true, feedback: 'صحيح! $\\frac{-12}{2a} = -2 \\implies -4a = -12 \\implies a = 3$.' },
      { id: 'd', text: '$2$', isCorrect: false, feedback: 'عند $a = 2$ يكون $\\frac{-12}{4} = -3$ لا $-2$.' },
    ],
    explanation: 'بتطبيق قانون الإحداثي السيني للرأس: $\\frac{-12}{2a} = -2 \\implies a = 3$.',
  },
  {
    id: 'math-ex-u2-l1-06', kind: 'mcq', lessonId: 'math-p3t1-u2-l1', sectionId: 'math-p3t1-u2-l1-s3',
    sourceTag: 'الوحدة ٢ · الدرس ٢-١ · ص ٢١ س١١',
    question: 'ارتفاع سهم عن سطح الأرض هو $h(t) = -2t(t - 6)$ بالمتر بعد $t$ ثانية؛ ما أقصى ارتفاع يصل إليه السهم؟',
    options: [
      { id: 'a', text: '$6\\text{ م}$', isCorrect: false, feedback: 'العدد $6$ ثوانٍ هو زمن عودة السهم للأرض وليس أقصى ارتفاع.' },
      { id: 'b', text: '$12\\text{ م}$', isCorrect: false, feedback: 'تحقق من التعويض عند $t = 3$: $-2(3)(3 - 6) = 18\\text{ م}$.' },
      { id: 'c', text: '$15\\text{ م}$', isCorrect: false, feedback: 'العدد $15\\text{ م}$ هو ارتفاع الغصن الذي تجاوزه السهم.' },
      { id: 'd', text: '$18\\text{ م}$', isCorrect: true, feedback: 'ممتاز! الرأس عند $t = 3\\text{ ث}$، إذن $h(3) = -6(-3) = 18\\text{ م}$.' },
    ],
    explanation: 'بفك الدالة $h(t) = -2t^2 + 12t$ نجد $t = \\frac{-12}{-4} = 3$، وأقصى ارتفاع $h(3) = 18\\text{ م}$.',
  },

  // Lesson 2-2: Zeros of Polynomials (6 MCQs: a=1, b=2, c=2, d=1)
  {
    id: 'math-ex-u2-l2-01', kind: 'mcq', lessonId: 'math-p3t1-u2-l2', sectionId: 'math-p3t1-u2-l2-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٢ · ص ٢٢ (استعد!)',
    question: 'كمية دواء في الدم بعد $t$ ساعة هي $c(t) = 9 - \\frac{1}{4}t^2$؛ بعد كم ساعة يختفي تأثيره؟',
    options: [
      { id: 'a', text: '$3$ ساعات', isCorrect: false, feedback: 'عند $t=3$ يبقى $9 - \\frac{9}{4} = 6.75\\text{ مجم}$ ولم يختفِ الدواء.' },
      { id: 'b', text: '$6$ ساعات', isCorrect: true, feedback: 'صحيح! $9 - \\frac{1}{4}t^2 = 0 \\implies t^2 = 36 \\implies t = 6$ ساعات.' },
      { id: 'c', text: '$9$ ساعات', isCorrect: false, feedback: 'عند $t=9$ يصبح المقدار سالبًا، الحل الصحيح $t^2 = 36$.' },
      { id: 'd', text: '$-6$ ساعات', isCorrect: false, feedback: 'نرفض القيمة السالبة لأن الزمن دائمًا غير سالب.' },
    ],
    explanation: 'بوضع $c(t) = 0$ نجد $\\frac{1}{4}t^2 = 9 \\implies t^2 = 36 \\implies t = 6$ ساعات (نرفض $-6$).',
  },
  {
    id: 'math-ex-u2-l2-02', kind: 'mcq', lessonId: 'math-p3t1-u2-l2', sectionId: 'math-p3t1-u2-l2-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٢ · ص ٢٥ س٢',
    question: 'ما مجموعة الأصفار الحقيقية للدالة $p(x) = x^2 + 25$؟',
    options: [
      { id: 'a', text: '$\\{5\\}$', isCorrect: false, feedback: 'بالتعويض بـ $5$ نحصل على $50 \\neq 0$.' },
      { id: 'b', text: '$\\{5, -5\\}$', isCorrect: false, feedback: 'تلك أصفار $x^2 - 25$ (فرق مربعين) لا مجموع مربعين.' },
      { id: 'c', text: '$\\{0\\}$', isCorrect: false, feedback: 'بالتعويض بـ $0$ نحصل على $25 \\neq 0$.' },
      { id: 'd', text: '$\\emptyset$', isCorrect: true, feedback: 'أحسنت! $x^2 = -25$ ليس لها حلول في الأعداد الحقيقية $\\mathbb{R}$.' },
    ],
    explanation: 'لا يوجد عدد حقيقي مربعه $-25$، لذلك مجموعة الأصفار الحقيقية هي $\\emptyset$.',
  },
  {
    id: 'math-ex-u2-l2-03', kind: 'mcq', lessonId: 'math-p3t1-u2-l2', sectionId: 'math-p3t1-u2-l2-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٢ · ص ٢٥ س٦',
    question: 'إذا كان $(x + 3)$ أحد عوامل $p(x)$، فأي العبارات الآتية صحيحة حتمًا؟',
    options: [
      { id: 'a', text: '$p(0) = 3$', isCorrect: false, feedback: 'العامل $(x + 3)$ يُصفّر عند $x = -3$ لا عند $x = 0$.' },
      { id: 'b', text: '$p(0) = -3$', isCorrect: false, feedback: 'القيمة $-3$ هي الجذر وليست قيمة الدالة عند الصفر.' },
      { id: 'c', text: '$p(-3) = 0$', isCorrect: true, feedback: 'ممتاز! لأن $(x + 3) = (x - (-3))$ فإن $-3$ صفر للدالة أي $p(-3) = 0$.' },
      { id: 'd', text: '$p(3) = 0$', isCorrect: false, feedback: 'يكون $p(3) = 0$ لو كان العامل $(x - 3)$ لا $(x + 3)$.' },
    ],
    explanation: 'بحسب العلاقة بين العامل والصفر: $(x + 3) = 0 \\implies x = -3$، إذن $p(-3) = 0$.',
  },
  {
    id: 'math-ex-u2-l2-04', kind: 'mcq', lessonId: 'math-p3t1-u2-l2', sectionId: 'math-p3t1-u2-l2-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٢ · ص ٢٥ س٧',
    question: 'إذا كان $1$ أحد أصفار الدالة $p$، فأي مما يلي صحيح؟',
    options: [
      { id: 'a', text: '$p(1) = 0$', isCorrect: true, feedback: 'صحيح! تعريف صفر الدالة يعني أن قيمة الدالة عنده تساوي صفرًا.' },
      { id: 'b', text: '$p(0) = 1$', isCorrect: false, feedback: 'هذه العبارة تعني أن المقطع الصادي يساوي $1$ وليس الصفر.' },
      { id: 'c', text: '$p(0) = -1$', isCorrect: false, feedback: 'التعويض بـ $0$ يعطي المقطع الصادي ولا يعبّر عن الصفر $1$.' },
      { id: 'd', text: '$p(-1) = 0$', isCorrect: false, feedback: 'الصفر المعطى هو $+1$ وليس $-1$.' },
    ],
    explanation: 'العدد $a$ يكون صفرًا للدالة $p$ إذا وفقط إذا كان $p(a) = 0$؛ إذن $p(1) = 0$.',
  },
  {
    id: 'math-ex-u2-l2-05', kind: 'mcq', lessonId: 'math-p3t1-u2-l2', sectionId: 'math-p3t1-u2-l2-s3',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٢ · ص ٢٥ س١٠',
    question: 'إذا كان $-2$ أحد أصفار الدالة $f(x) = x^2 + bx - 14$، فما قيمة $b$؟',
    options: [
      { id: 'a', text: '$5$', isCorrect: false, feedback: 'عند $b = 5$: $4 - 10 - 14 = -20 \\neq 0$.' },
      { id: 'b', text: '$-5$', isCorrect: true, feedback: 'أحسنت! $f(-2) = 4 - 2b - 14 = 0 \\implies -2b = 10 \\implies b = -5$.' },
      { id: 'c', text: '$-10$', isCorrect: false, feedback: 'العدد $-10$ هو قيمة $2b$ قبل القسمة على $-2$.' },
      { id: 'd', text: '$10$', isCorrect: false, feedback: 'راجع إشارة الحل: $-2b - 10 = 0 \\implies b = -5$.' },
    ],
    explanation: 'بالتعويض بـ $f(-2) = 0$ نجد $(-2)^2 + b(-2) - 14 = 0 \\implies -2b = 10 \\implies b = -5$.',
  },
  {
    id: 'math-ex-u2-l2-06', kind: 'mcq', lessonId: 'math-p3t1-u2-l2', sectionId: 'math-p3t1-u2-l2-s3',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٢ · ص ٢٦ س١١',
    question: 'إذا كان $-7$ أحد أصفار $p(x) = 2x^2 + 6x + c$، فما الصفر الآخر للدالة $p$؟',
    options: [
      { id: 'a', text: '$7$', isCorrect: false, feedback: 'لا تكون الأصفار متعاكسة هنا لأن معامل $x$ ($6$) غير صفري.' },
      { id: 'b', text: '$-4$', isCorrect: false, feedback: 'تحقّق من التحليل: $2(x+7)(x-4)$ يعطي الجذر الثاني $+4$.' },
      { id: 'c', text: '$4$', isCorrect: true, feedback: 'ممتاز! نجد $c = -56$ ثم نحلّل $2(x+7)(x-4) = 0 \\implies x = 4$.' },
      { id: 'd', text: '$8$', isCorrect: false, feedback: 'حاصل ضرب الجذرين $= c/2 = -28$ وبما أن أحدهما $-7$ فالآخر $+4$.' },
    ],
    explanation: 'من $p(-7)=0$: $98 - 42 + c = 0 \\implies c = -56$، إذن $2x^2+6x-56 = 2(x+7)(x-4)$ والصفر الآخر $4$.',
  },

  // Lesson 2-3: Rational Functions (5 MCQs: a=1, b=1, c=2, d=1)
  {
    id: 'math-ex-u2-l3-01', kind: 'mcq', lessonId: 'math-p3t1-u2-l3', sectionId: 'math-p3t1-u2-l3-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٣ · ص ٣١ س٢',
    question: 'أي من قيم $x$ الآتية تجعل الدالة $f(x) = \\frac{x + 3}{x - 2}$ تساوي صفرًا؟',
    options: [
      { id: 'a', text: '$-3$', isCorrect: true, feedback: 'صحيح! عند $x = -3$ يصبح البسط صفرًا والمقام $-5 \\neq 0$.' },
      { id: 'b', text: '$3$', isCorrect: false, feedback: 'عند $x = 3$ يصبح الناتج $\\frac{6}{1} = 6 \\neq 0$.' },
      { id: 'c', text: '$-2$', isCorrect: false, feedback: 'عند $x = -2$ يصبح الناتج $\\frac{1}{-4} \\neq 0$.' },
      { id: 'd', text: '$2$', isCorrect: false, feedback: 'القيمة $2$ تجعل المقام صفرًا أي الدالة غير معرّفة.' },
    ],
    explanation: 'أصفار الدالة الكسرية هي أصفار البسط ناقص أصفار المقام: $\\{-3\\} - \\{2\\} = \\{-3\\}$.',
  },
  {
    id: 'math-ex-u2-l3-02', kind: 'mcq', lessonId: 'math-p3t1-u2-l3', sectionId: 'math-p3t1-u2-l3-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٣ · ص ٣١ س٤',
    question: 'ما مجال الدالة $f(x) = \\frac{x^2 - 25}{7}$؟',
    options: [
      { id: 'a', text: '$\\{7\\}$', isCorrect: false, feedback: 'المجال مجموعة قيم $x$ المسموح بها وليس قيمة المقام الثابت.' },
      { id: 'b', text: '$\\mathbb{R} - \\{7\\}$', isCorrect: false, feedback: 'العدد $7$ ثابت غير صفري في المقام ولا يُصفّر المقام أبدًا.' },
      { id: 'c', text: '$\\mathbb{R}$', isCorrect: true, feedback: 'أحسنت! المقام الثابت $7 \\neq 0$ دائمًا، فالمجال كل $\\mathbb{R}$.' },
      { id: 'd', text: '$\\{-5, 5\\}$', isCorrect: false, feedback: 'تلك هي أصفار البسط (أصفار الدالة) وليست المجال.' },
    ],
    explanation: 'لأن المقام ثابت غير صفري ($7 \\neq 0$) لا توجد أصفار للمقام، إذن $D_f = \\mathbb{R}$.',
  },
  {
    id: 'math-ex-u2-l3-03', kind: 'mcq', lessonId: 'math-p3t1-u2-l3', sectionId: 'math-p3t1-u2-l3-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٣ · ص ٣١ س٦',
    question: 'إذا كان مجال $f(x) = \\frac{2x}{x - a}$ هو $\\mathbb{R} - \\{-2\\}$، فما قيمة $a$؟',
    options: [
      { id: 'a', text: '$1$', isCorrect: false, feedback: 'التعويض بـ $a = 1$ يجعل صفر المقام $x = 1$.' },
      { id: 'b', text: '$-1$', isCorrect: false, feedback: 'التعويض بـ $a = -1$ يجعل صفر المقام $x = -1$.' },
      { id: 'c', text: '$2$', isCorrect: false, feedback: 'التعويض بـ $a = 2$ يجعل صفر المقام $x = 2$ لا $-2$.' },
      { id: 'd', text: '$-2$', isCorrect: true, feedback: 'ممتاز! لأن $-2 - a = 0 \\implies a = -2$.' },
    ],
    explanation: 'العدد $-2$ يُصفّر المقام $x - a$، إذن $-2 - a = 0 \\implies a = -2$.',
  },
  {
    id: 'math-ex-u2-l3-04', kind: 'mcq', lessonId: 'math-p3t1-u2-l3', sectionId: 'math-p3t1-u2-l3-s3',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٣ · ص ٣٢ س١١',
    question: 'إذا كان مجال $f(x) = \\frac{x + 6}{x^2 - ax + 36}$ هو $\\mathbb{R} - \\{6\\}$، فما قيمة $a$؟',
    options: [
      { id: 'a', text: '$6$', isCorrect: false, feedback: 'عند $a = 6$ يصبح المقام $x^2 - 6x + 36$ ولا يساوي صفرًا عند $6$.' },
      { id: 'b', text: '$12$', isCorrect: true, feedback: 'صحيح! المربع الكامل $(x - 6)^2 = x^2 - 12x + 36$ إذن $a = 12$.' },
      { id: 'c', text: '$-12$', isCorrect: false, feedback: 'عند $a = -12$ يصبح صفر المقام $-6$ لا $+6$.' },
      { id: 'd', text: '$36$', isCorrect: false, feedback: 'راجع التعويض بـ $x = 6$: $36 - 6a + 36 = 0 \\implies a = 12$.' },
    ],
    explanation: 'بالتعويض بـ $x = 6$ في المقام: $36 - 6a + 36 = 0 \\implies 6a = 72 \\implies a = 12$.',
  },
  {
    id: 'math-ex-u2-l3-05', kind: 'mcq', lessonId: 'math-p3t1-u2-l3', sectionId: 'math-p3t1-u2-l3-s3',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٣ · ص ٣٢ س١٠ ③',
    question: 'ما مجموعة أصفار الدالة $f(x) = \\frac{2x - 6}{x^2 - x - 6}$؟',
    options: [
      { id: 'a', text: '$\\{3\\}$', isCorrect: false, feedback: 'العدد $3$ يُصفّر المقام أيضًا ($9 - 3 - 6 = 0$) فيُستبعد.' },
      { id: 'b', text: '$\\{-2\\}$', isCorrect: false, feedback: 'العدد $-2$ صفر للمقام فقط وليس صفرًا للبسط.' },
      { id: 'c', text: '$\\emptyset$', isCorrect: true, feedback: 'رائع! أصفار البسط $\\{3\\}$ ناقص أصفار المقام $\\{3, -2\\}$ يساوي $\\emptyset$.' },
      { id: 'd', text: '$\\{-2, 3\\}$', isCorrect: false, feedback: 'تلك أصفار المقام المستبعدة من المجال وليست أصفار الدالة.' },
    ],
    explanation: 'البسط $2(x - 3)$ صفره $3$ والمقام $(x - 3)(x + 2)$ أصفاره $\\{3, -2\\}$، والفرق بينهما $\\emptyset$.',
  },

  // Lesson 2-4: Common Domain & Equality (5 MCQs: a=1, b=2, c=1, d=1)
  {
    id: 'math-ex-u2-l4-01', kind: 'mcq', lessonId: 'math-p3t1-u2-l4', sectionId: 'math-p3t1-u2-l4-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٤ · ص ٣٣ (ناقش)',
    question: 'إذا كان مجال $f$ هو $\\mathbb{R} - \\{1, 2\\}$ ومجال $g$ هو $\\mathbb{R} - \\{2, 3\\}$، فما المجال المشترك للدالتين؟',
    options: [
      { id: 'a', text: '$\\mathbb{R} - \\{2\\}$', isCorrect: false, feedback: 'هذا تقاطع المستثنيات؛ بينما يجب استبعاد **اتحاد** أصفار المقامين.' },
      { id: 'b', text: '$\\mathbb{R} - \\{1, 2, 3\\}$', isCorrect: true, feedback: 'ممتاز! نستبعد أي قيمة تجعل إحدى الدالتين غير معرّفة.' },
      { id: 'c', text: '$\\mathbb{R} - \\{1, 3\\}$', isCorrect: false, feedback: 'القيمة $2$ غير معرّفة في كلتا الدالتين فلا يمكن إبقاؤها.' },
      { id: 'd', text: '$\\{1, 2, 3\\}$', isCorrect: false, feedback: 'المجال هو $\\mathbb{R}$ ما عدا هذه القيم وليس القيم نفسها.' },
    ],
    explanation: 'المجال المشترك $= D_f \\cap D_g = \\mathbb{R} - (\\{1, 2\\} \\cup \\{2, 3\\}) = \\mathbb{R} - \\{1, 2, 3\\}$.',
  },
  {
    id: 'math-ex-u2-l4-02', kind: 'mcq', lessonId: 'math-p3t1-u2-l4', sectionId: 'math-p3t1-u2-l4-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٤ · ص ٣٥ (تقييم ذاتي ③)',
    question: 'أي زوج من الدوال الآتية يحقّق التساوي التام $f = g$؟',
    options: [
      { id: 'a', text: '$\\frac{x+2}{x^2+2x}$ و $\\frac{x^2+2x}{x^3+2x^2}$', isCorrect: true, feedback: 'أحسنت! كلتاهما تُبسَّط إلى $\\frac{1}{x}$ وبنفس المجال $\\mathbb{R} - \\{-2, 0\\}$.' },
      { id: 'b', text: '$\\frac{x}{x(x-3)}$ و $\\frac{1}{x-3}$', isCorrect: false, feedback: 'المجالان مختلفان: $\\mathbb{R}-\\{0,3\\}$ مقابل $\\mathbb{R}-\\{3\\}$.' },
      { id: 'c', text: '$\\frac{x^2-4}{x-2}$ و $x+2$', isCorrect: false, feedback: 'الأولى تستبعد $2$ والثانية مجالها $\\mathbb{R}$ فالمجالان مختلفان.' },
      { id: 'd', text: '$\\frac{x^2-1}{x^2-4x-5}$ و $\\frac{x^2-x}{x^2-5x}$', isCorrect: false, feedback: 'الأولى تستبعد $-1, 5$ والثانية تستبعد $0, 5$ فالمجالان مختلفان.' },
    ],
    explanation: 'تتساوى دالتان كسريتان فقط إذا تطابق المجال الأصلي والقاعدة المبسّطة معًا.',
  },
  {
    id: 'math-ex-u2-l4-03', kind: 'mcq', lessonId: 'math-p3t1-u2-l4', sectionId: 'math-p3t1-u2-l4-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٤ · ص ٣٧ س٦',
    question: 'ما المجال المشترك للدوال $\\frac{x+2}{3}$ و$\\frac{3}{x^2-9}$ و$\\frac{5x}{x^2-3x}$؟',
    options: [
      { id: 'a', text: '$\\mathbb{R} - \\{3\\}$', isCorrect: false, feedback: 'نُسي استبعاد $-3$ من مقام الثانية و$0$ من مقام الثالثة.' },
      { id: 'b', text: '$\\mathbb{R} - \\{-3, 3\\}$', isCorrect: false, feedback: 'نُسي استبعاد الصفر $0$ من مقام الدالة الثالثة $x(x-3)$.' },
      { id: 'c', text: '$\\mathbb{R} - \\{-3, 0, 3\\}$', isCorrect: true, feedback: 'ممتاز! اتحاد أصفار المقامات الثلاثة هو $\\emptyset \\cup \\{-3,3\\} \\cup \\{0,3\\}$.' },
      { id: 'd', text: '$\\mathbb{R} - \\{-2, -3, 0, 3\\}$', isCorrect: false, feedback: 'القيمة $-2$ صفر لبسط الأولى ولا تُستبعد من المجال.' },
    ],
    explanation: 'مجال الأولى $\\mathbb{R}$، والثانية $\\mathbb{R}-\\{-3,3\\}$، والثالثة $\\mathbb{R}-\\{0,3\\}$؛ إذن المشترك $\\mathbb{R}-\\{-3,0,3\\}$.',
  },
  {
    id: 'math-ex-u2-l4-04', kind: 'mcq', lessonId: 'math-p3t1-u2-l4', sectionId: 'math-p3t1-u2-l4-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٤ · ص ٣٥ (مثال ٤)',
    question: 'للدالتين $f(x)=\\frac{x}{x^2-2x}$ و$g(x)=\\frac{x^2+2x+4}{x^3-8}$، ما عدد الأصفار الحقيقية لمقام $g$؟',
    options: [
      { id: 'a', text: 'ثلاثة أصفار حقيقية', isCorrect: false, feedback: 'القوس التربيعي الناتج من فرق مكعبين لا يتحلل في $\\mathbb{R}$.' },
      { id: 'b', text: 'صفران حقيقيان', isCorrect: false, feedback: 'مميز العامل $x^2 + 2x + 4$ سالب فلا أصفار حقيقية له.' },
      { id: 'c', text: 'لا توجد أصفار حقيقية', isCorrect: false, feedback: 'القيمة $x = 2$ تجعل $x^3 - 8 = 0$ فهي صفر حقيقي.' },
      { id: 'd', text: 'صفر حقيقي واحد وهو $2$', isCorrect: true, feedback: 'صحيح! $x^3 - 8 = (x-2)(x^2+2x+4)$ وصفره الوحيد في $\\mathbb{R}$ هو $2$.' },
    ],
    explanation: 'تحليل فرق المكعبين يعطي عاملًا خطيًا واحدًا $(x - 2)$ وعاملًا تربيعيًا بلا جذور حقيقية.',
  },
  {
    id: 'math-ex-u2-l4-05', kind: 'mcq', lessonId: 'math-p3t1-u2-l4', sectionId: 'math-p3t1-u2-l4-s3',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٤ · ص ٣٧ س٩ ①',
    question: 'ما مجموعة قيم $x$ التي عندها $\\frac{x-1}{x^2-1} = \\frac{1}{x+1}$؟',
    options: [
      { id: 'a', text: '$\\mathbb{R} - \\{1\\}$', isCorrect: false, feedback: 'نُسي استبعاد $-1$ الذي يُصفّر مقامَي كلتا الدالتين.' },
      { id: 'b', text: '$\\mathbb{R} - \\{-1, 1\\}$', isCorrect: true, feedback: 'أحسنت! تتساوى الدالتان على المجال المشترك وهو $\\mathbb{R} - \\{-1, 1\\}$.' },
      { id: 'c', text: '$\\mathbb{R} - \\{-1\\}$', isCorrect: false, feedback: 'القيمة $1$ خارج مجال الكسر الأول فلا تنتمي للمجال المشترك.' },
      { id: 'd', text: '$\\emptyset$', isCorrect: false, feedback: 'الكسر الأول يُبسَّط إلى $\\frac{1}{x+1}$ فيتساويان على المجال المشترك.' },
    ],
    explanation: 'المجال المشترك هو $\\mathbb{R} - \\{-1, 1\\}$ وفيه تتطابق القاعدتان.',
  },

  // Lesson 2-5: Operations on Rational Fractions (6 MCQs: a=1, b=2, c=1, d=2)
  {
    id: 'math-ex-u2-l5-01', kind: 'mcq', lessonId: 'math-p3t1-u2-l5', sectionId: 'math-p3t1-u2-l5-s4',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٥ · ص ٤٢ س٢',
    question: 'ما ناتج $\\frac{1}{x - 2} + \\frac{1}{x + 2}$ في أبسط صورة؟',
    options: [
      { id: 'a', text: '$\\frac{1}{(x-2)(x+2)}$', isCorrect: false, feedback: 'يجب جمع البسطين $(x+2) + (x-2) = 2x$ لا كتابة $1$.' },
      { id: 'b', text: '$\\frac{2}{(x-2)(x+2)}$', isCorrect: false, feedback: 'نجمع البسطين بعد توحيد المقامين وليس جمع $1 + 1$ فقط.' },
      { id: 'c', text: '$\\frac{4}{(x-2)(x+2)}$', isCorrect: false, feedback: 'هذه القيمة تنتج في الطرح لا في الجمع: $(x+2)-(x-2)=4$.' },
      { id: 'd', text: '$\\frac{2x}{(x-2)(x+2)}$', isCorrect: true, feedback: 'صحيح! البسط $(x+2) + (x-2) = 2x$ والمقام $(x-2)(x+2)$.' },
    ],
    explanation: 'بتوحيد المقامين: $\\frac{(x+2) + (x-2)}{(x-2)(x+2)} = \\frac{2x}{(x-2)(x+2)}$.',
  },
  {
    id: 'math-ex-u2-l5-02', kind: 'mcq', lessonId: 'math-p3t1-u2-l5', sectionId: 'math-p3t1-u2-l5-s4',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٥ · ص ٤٢ س٤',
    question: 'ما مجال مقلوب الدالة $f(x) = \\frac{x - 2}{x + 3}$؟',
    options: [
      { id: 'a', text: '$\\mathbb{R} - \\{2\\}$', isCorrect: false, feedback: 'نُسي استبعاد صفر المقام الأصلي $-3$ أيضًا في مجال المقلوب.' },
      { id: 'b', text: '$\\mathbb{R} - \\{-2\\}$', isCorrect: false, feedback: 'صفر البسط هو $+2$ وليس $-2$، كما نُسي $-3$.' },
      { id: 'c', text: '$\\mathbb{R} - \\{2, -3\\}$', isCorrect: true, feedback: 'أحسنت! مجال المقلوب يستبعد أصفار البسط ($2$) والمقام ($-3$) معًا.' },
      { id: 'd', text: '$\\mathbb{R} - \\{-2, 3\\}$', isCorrect: false, feedback: 'عُكست إشارات أصفار البسط والمقام عن الصحيح.' },
    ],
    explanation: 'مجال $[f(x)]^{-1}$ هو $\\mathbb{R}$ ما عدا أصفار البسط والمقام معًا: $\\{2, -3\\}$.',
  },
  {
    id: 'math-ex-u2-l5-03', kind: 'mcq', lessonId: 'math-p3t1-u2-l5', sectionId: 'math-p3t1-u2-l5-s4',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٥ · ص ٤٣ س٥',
    question: 'ما ناتج $\\frac{x}{x - 1} \\times \\frac{x^2 - 1}{x^2}$ في أبسط صورة؟',
    options: [
      { id: 'a', text: '$\\frac{x}{x - 1}$', isCorrect: false, feedback: 'لم يُحلَّل $(x^2 - 1)$ إلى $(x - 1)(x + 1)$ ولم يُختزل مع المقام.' },
      { id: 'b', text: '$\\frac{x + 1}{x}$', isCorrect: true, feedback: 'ممتاز! باختزال $(x-1)$ و$x$ يتبقى $\\frac{x+1}{x}$.' },
      { id: 'c', text: '$\\frac{x - 1}{x}$', isCorrect: false, feedback: 'العامل $(x-1)$ يُختزل ويبقى العامل $(x+1)$ في البسط.' },
      { id: 'd', text: '$\\frac{x}{x + 1}$', isCorrect: false, feedback: 'هذا مقلوب الناتج الصحيح؛ انتبه لموضع $x$ و$(x+1)$.' },
    ],
    explanation: '$\\frac{x}{x-1} \\times \\frac{(x-1)(x+1)}{x^2} = \\frac{x+1}{x}$ بشرط $x \\notin \\{0, 1\\}$.',
  },
  {
    id: 'math-ex-u2-l5-04', kind: 'mcq', lessonId: 'math-p3t1-u2-l5', sectionId: 'math-p3t1-u2-l5-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٥ · ص ٤٤ س١٤',
    question: 'معين مساحته $\\frac{x^2-3x-4}{x^2-x-2}$ وارتفاعه $\\frac{x^2-7x+12}{x^2-2x}$؛ ما طول قاعدته بأبسط صورة؟',
    options: [
      { id: 'a', text: '$\\frac{x}{x - 3}$', isCorrect: true, feedback: 'صحيح! بقسمة المساحة على الارتفاع واختزال $(x-4)(x+1)(x-2)$ يتبقى $\\frac{x}{x-3}$.' },
      { id: 'b', text: '$\\frac{x - 3}{x}$', isCorrect: false, feedback: 'هذا مقلوب القاعدة (الارتفاع ÷ المساحة) لا العكس.' },
      { id: 'c', text: '$\\frac{x + 1}{x - 3}$', isCorrect: false, feedback: 'العامل $(x+1)$ يُختزل بين بسط المساحة ومقامها.' },
      { id: 'd', text: '$\\frac{x}{x - 4}$', isCorrect: false, feedback: 'العامل $(x-4)$ يُختزل ويتبقى $(x-3)$ في المقام.' },
    ],
    explanation: 'طول قاعدة المعين $= \\frac{\\text{المساحة}}{\\text{الارتفاع}} = \\frac{(x-4)(x+1)}{(x-2)(x+1)} \\times \\frac{x(x-2)}{(x-4)(x-3)} = \\frac{x}{x-3}$.',
  },
  {
    id: 'math-ex-u2-l5-05', kind: 'mcq', lessonId: 'math-p3t1-u2-l5', sectionId: 'math-p3t1-u2-l5-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٥ · ص ٤٣ س١٠ ③',
    question: 'ما ناتج $\\frac{x}{3} - \\frac{4}{x}$ في أبسط صورة؟ ($x \\neq 0$)',
    options: [
      { id: 'a', text: '$\\frac{x - 4}{3x}$', isCorrect: false, feedback: 'نُسي ضرب بسط الأول في $x$ وبسط الثاني في $3$ عند توحيد المقام.' },
      { id: 'b', text: '$\\frac{x^2 - 12}{3x}$', isCorrect: true, feedback: 'رائع! بتوحيد المقام على $3x$: $\\frac{x^2 - 12}{3x}$.' },
      { id: 'c', text: '$\\frac{x^2 + 12}{3x}$', isCorrect: false, feedback: 'الإشارة بين الكسرين طرح لا جمع.' },
      { id: 'd', text: '$\\frac{x - 4}{3 - x}$', isCorrect: false, feedback: 'لا نطرح المقامات مباشرة؛ نضربها لتكوين المقام المشترك $3x$.' },
    ],
    explanation: 'المقام المشترك $3x$: $\\frac{x \\cdot x - 4 \\cdot 3}{3x} = \\frac{x^2 - 12}{3x}$.',
  },
  {
    id: 'math-ex-u2-l5-06', kind: 'mcq', lessonId: 'math-p3t1-u2-l5', sectionId: 'math-p3t1-u2-l5-s2',
    sourceTag: 'الوحدة ٢ · الدرس ٢-٥ · ص ٤٣ س١٠ ⑥',
    question: 'ما ناتج $\\frac{3x - 6}{5x - 20} \\times \\frac{10x - 40}{27x - 54}$ في أبسط صورة؟',
    options: [
      { id: 'a', text: '$\\frac{1}{9}$', isCorrect: false, feedback: 'انتبه لقسمة $\\frac{10}{5} = 2$ فتكون $\\frac{2}{9}$ لا $\\frac{1}{9}$.' },
      { id: 'b', text: '$\\frac{2}{3}$', isCorrect: false, feedback: 'تحقّق من $\\frac{3}{27} = \\frac{1}{9}$ مضروبة في $\\frac{10}{5} = 2$.' },
      { id: 'c', text: '$\\frac{9}{2}$', isCorrect: false, feedback: 'هذا مقلوب الناتج الصحيح؛ انتبه للبسط والمقام.' },
      { id: 'd', text: '$\\frac{2}{9}$', isCorrect: true, feedback: 'ممتاز! $\\frac{3(x-2)}{5(x-4)} \\times \\frac{10(x-4)}{27(x-2)} = \\frac{30}{135} = \\frac{2}{9}$.' },
    ],
    explanation: 'بإخراج العوامل المشتركة واختزال $(x-2)$ و$(x-4)$ نحصل على $\\frac{3 \\times 10}{5 \\times 27} = \\frac{2}{9}$.',
  },

  // Unit 2 Final Evaluation — pp. 45–46 (4 MCQs: a=1, b=1, c=1, d=1)
  {
    id: 'math-ex-u2-ev-01', kind: 'mcq', lessonId: 'math-p3t1-u2-l2', sectionId: 'math-p3t1-u2-l2-s2',
    sourceTag: 'تقييم الوحدة ٢ · ص ٤٥ س١',
    question: 'ما مجموعة الأصفار الحقيقية للدالة $f(x) = x^2 + 4$؟',
    options: [
      { id: 'a', text: '$\\{-2\\}$', isCorrect: false, feedback: 'التعويض بـ $-2$ يعطي $4 + 4 = 8 \\neq 0$.' },
      { id: 'b', text: '$\\{2\\}$', isCorrect: false, feedback: 'التعويض بـ $2$ يعطي $4 + 4 = 8 \\neq 0$.' },
      { id: 'c', text: '$\\{-2, 2\\}$', isCorrect: false, feedback: 'تلك أصفار $x^2 - 4$ وليست $x^2 + 4$.' },
      { id: 'd', text: '$\\emptyset$', isCorrect: true, feedback: 'صحيح! $x^2 = -4$ ليس لها حل حقيقي إذن الأصفار $\\emptyset$.' },
    ],
    explanation: 'مجموع مربعين موجب دائمًا في $\\mathbb{R}$ ولا ينعدم أبدًا، لذا مجموعة أصفاره $\\emptyset$.',
  },
  {
    id: 'math-ex-u2-ev-02', kind: 'mcq', lessonId: 'math-p3t1-u2-l1', sectionId: 'math-p3t1-u2-l1-s4',
    sourceTag: 'تقييم الوحدة ٢ · ص ٤٥ س٢',
    question: 'أي شكل بياني في تقييم الوحدة الثانية (ص ٤٥ س٢) يمثّل الدالة $f(x) = x^2 - 1$؟',
    options: [
      { id: 'a', text: 'الشكل (أ) — مفتوح لأسفل برأس $(0, 1)$', isCorrect: false, feedback: 'الشكل (أ) مفتوح لأسفل ويمثّل $1 - x^2$ لا $x^2 - 1$.' },
      { id: 'b', text: 'الشكل (ب) — مفتوح لأعلى برأس $(0, -1)$', isCorrect: true, feedback: 'ممتاز! لأن $a = 1 > 0$ (لأعلى) والمقطع الصادي والرأس $(0, -1)$.' },
      { id: 'c', text: 'الشكل (ج) — مفتوح لأعلى برأس $(1, 0)$', isCorrect: false, feedback: 'الشكل (ج) يمثّل $(x - 1)^2$ بإزاحة أفقية لا رأسية.' },
      { id: 'd', text: 'الشكل (د) — مفتوح لأعلى برأس $(-1, 0)$', isCorrect: false, feedback: 'الشكل (د) يمثّل $(x + 1)^2$ بإزاحة أفقية لليسار.' },
    ],
    explanation: 'للدالة $f(x) = x^2 - 1$: $a = 1 > 0$ (مفتوح لأعلى)، والرأس $(0, -1)$ وهو الشكل (ب).',
  },
  {
    id: 'math-ex-u2-ev-03', kind: 'mcq', lessonId: 'math-p3t1-u2-l3', sectionId: 'math-p3t1-u2-l3-s2',
    sourceTag: 'تقييم الوحدة ٢ · ص ٤٥ س٣',
    question: 'ما مجال الدالة $f(x) = \\frac{x^2 - 3x}{x^2 - 4x + 3}$؟',
    options: [
      { id: 'a', text: '$\\mathbb{R}$', isCorrect: false, feedback: 'المقام ينعدم عند قيم حقيقية يجب استبعادها من المجال.' },
      { id: 'b', text: '$\\mathbb{R} - \\{0, 1, 3\\}$', isCorrect: false, feedback: 'العدد $0$ صفر للبسط لا للمقام، فلا يُستبعد من المجال.' },
      { id: 'c', text: '$\\mathbb{R} - \\{1, 3\\}$', isCorrect: true, feedback: 'صحيح! بتحليل المقام $(x - 1)(x - 3) = 0$ نجد الأصفار $\\{1, 3\\}$.' },
      { id: 'd', text: '$\\mathbb{R} - \\{0, 3\\}$', isCorrect: false, feedback: 'العدد $1$ من أصفار المقام بينما $0$ من أصفار البسط.' },
    ],
    explanation: 'أصفار المقام $(x - 1)(x - 3) = 0$ هي $1$ و$3$، إذن المجال $\\mathbb{R} - \\{1, 3\\}$.',
  },
  {
    id: 'math-ex-u2-ev-04', kind: 'mcq', lessonId: 'math-p3t1-u2-l5', sectionId: 'math-p3t1-u2-l5-s2',
    sourceTag: 'تقييم الوحدة ٢ · ص ٤٥ س٤',
    question: 'ما مجموعة الأصفار الحقيقية للدالة $f(x) = \\frac{x^2 - x}{x^2 - 1} \\times \\frac{x^2 + x}{x^2}$؟',
    options: [
      { id: 'a', text: '$\\emptyset$', isCorrect: true, feedback: 'أحسنت! أصفار البسطين $\\{0, 1, -1\\}$ تتطابق تمامًا مع أصفار المقامين $\\{-1, 1, 0\\}$.' },
      { id: 'b', text: '$\\mathbb{R}$', isCorrect: false, feedback: 'بعد التبسيط تساوي الدالة $1$ (لا $0$) على المجال $\\mathbb{R}-\\{-1,0,1\\}$.' },
      { id: 'c', text: '$\\{0, 1, -3\\}$', isCorrect: false, feedback: 'كل من $0$ و$1$ يُصفّر المقام، و$-3$ ليس صفرًا للبسط.' },
      { id: 'd', text: '$\\{0, 1\\}$', isCorrect: false, feedback: 'يجب استبعاد أصفار المقامين ($0$ و$1$ و$-1$) فلا يتبقّى أي صفر.' },
    ],
    explanation: 'بتحليل الكسرين نجد $f(x) = 1$ لجميع $x \\in \\mathbb{R} - \\{-1, 0, 1\\}$، فلا توجد أصفار حقيقية أي $\\emptyset$.',
  },
];
