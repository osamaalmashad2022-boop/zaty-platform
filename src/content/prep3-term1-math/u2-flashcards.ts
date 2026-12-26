import type { FlashcardItem } from '@/types/curriculum';

export const MATH_U2_L1_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'math-fc-u2-l1-01',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l1',
    sectionId: 'math-p3t1-u2-l1-s2',
    termAr: 'الدالة التربيعية',
    termEn: 'Quadratic function',
    definition:
      'دالة من الدرجة الثانية في متغير واحد تُكتب في الصيغة القياسية $f(x) = ax^2 + bx + c$ حيث $a \\neq 0$، ومجالها مجموعة الأعداد الحقيقية $\\mathbb{R}$.',
    example: '$f(x) = x^2 - 2x - 3$ دالة تربيعية لأن أعلى أس فيها هو $2$ ومعامل $x^2$ يساوي $1 \\neq 0$.',
  },
  {
    id: 'math-fc-u2-l1-02',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l1',
    sectionId: 'math-p3t1-u2-l1-s2',
    termAr: 'قطع مكافئ',
    termEn: 'Parabola',
    definition:
      'المنحنى المتماثل الذي يمثّل الدالة التربيعية بيانيًا؛ يكون مفتوحًا لأعلى إذا كان $a > 0$ ومفتوحًا لأسفل إذا كان $a < 0$.',
    example: 'مسار قفزة الدولفين أو رمية كرة السلة يمثّل قطعًا مكافئًا مفتوحًا لأسفل لأن $a < 0$.',
  },
  {
    id: 'math-fc-u2-l1-03',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l1',
    sectionId: 'math-p3t1-u2-l1-s2',
    termAr: 'رأس المنحنى ومحور التماثل',
    termEn: 'Vertex & axis of symmetry',
    definition:
      'نقطة التحوّل التي يتماثل حولها القطع المكافئ: $\\left(\\frac{-b}{2a}, f\\left(\\frac{-b}{2a}\\right)\\right)$، ومعادلة محور التماثل الرأسي هي $x = \\frac{-b}{2a}$.',
    example: 'للدالة $f(x) = x^2 - 2x - 3$: محور التماثل $x = 1$، ورأس المنحنى $(1, -4)$.',
  },
  {
    id: 'math-fc-u2-l1-04',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l1',
    sectionId: 'math-p3t1-u2-l1-s2',
    termAr: 'القيمة العظمى',
    termEn: 'Maximum value',
    definition:
      'أكبر قيمة للدالة التربيعية، وتتحقق عند رأس المنحنى عندما يكون $a < 0$ (المنحنى مفتوح لأسفل).',
    example: 'في $f(x) = -x^2 + 6x - 5$ يكون الرأس $(3, 4)$، إذن القيمة العظمى $= 4$.',
  },
  {
    id: 'math-fc-u2-l1-05',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l1',
    sectionId: 'math-p3t1-u2-l1-s2',
    termAr: 'القيمة الصغرى',
    termEn: 'Minimum value',
    definition:
      'أصغر قيمة للدالة التربيعية، وتتحقق عند رأس المنحنى عندما يكون $a > 0$ (المنحنى مفتوح لأعلى).',
    example: 'في $f(x) = x^2 - 4x + 3$ يكون الرأس $(2, -1)$، إذن القيمة الصغرى $= -1$.',
  },
  {
    id: 'math-fc-u2-l1-06',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l1',
    sectionId: 'math-p3t1-u2-l1-s2',
    termAr: 'المقطع $y$',
    termEn: 'y-intercept',
    definition:
      'الإحداثي $y$ لنقطة تقاطع منحنى الدالة مع محور $y$، ويُحسب بوضع $x = 0$؛ وفي الصيغة القياسية يساوي الحد المطلق $c$.',
    example: 'في $f(x) = x^2 - 3x - 5$ يكون المقطع $y = -5$ ونقطة التقاطع $(0, -5)$.',
  },
  {
    id: 'math-fc-u2-l1-07',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l1',
    sectionId: 'math-p3t1-u2-l1-s2',
    termAr: 'صيغة الرأس',
    termEn: 'Vertex form',
    definition:
      'كتابة الدالة التربيعية على الصورة $f(x) = a(x - h)^2 + k$ ($a \\neq 0$)؛ ويُقرأ منها الرأس مباشرة $(h, k)$ بعكس إشارة العدد داخل القوس.',
    example: 'في $f(x) = 5 - 2(x + 1)^2$: $a = -2$ والرأس $(-1, 5)$ والقيمة العظمى $5$.',
  },
  {
    id: 'math-fc-u2-l1-08',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l1',
    sectionId: 'math-p3t1-u2-l1-s2',
    termAr: 'شرط انتماء نقطة للمنحنى',
    termEn: 'Point on parabola test',
    definition:
      'تقع النقطة $(x_0, y_0)$ على منحنى الدالة $f$ إذا وفقط إذا تحقّقت المساواة $f(x_0) = y_0$ عند التعويض المباشر.',
    example: 'للتحقق من $(6, 21)$ على $f(x) = x^2 - 2x - 3$: $f(6) = 36 - 12 - 3 = 21$ ✓.',
  },
];

export const MATH_U2_L2_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'math-fc-u2-l2-01',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l2',
    sectionId: 'math-p3t1-u2-l2-s2',
    termAr: 'دالة كثيرة حدود',
    termEn: 'Polynomial function',
    definition:
      'دالة من $\\mathbb{R}$ إلى $\\mathbb{R}$ على الصورة $a_0 + a_1x + \\dots + a_nx^n$ حيث جميع أسس المتغير أعداد صحيحة غير سالبة ومعاملاتها حقيقية.',
    example: '$f(x) = x^3 - \\sqrt{2}x + 1$ كثيرة حدود، بينما $4^x$ و$\\frac{1}{x}$ و$-2x^{-3}$ ليست كثيرات حدود.',
  },
  {
    id: 'math-fc-u2-l2-02',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l2',
    sectionId: 'math-p3t1-u2-l2-s2',
    termAr: 'أصفار الدالة',
    termEn: 'Zeros of a function',
    definition:
      'قيم $x$ الحقيقية التي تجعل قيمة الدالة تساوي صفرًا: $\\{x \\in \\mathbb{R} : f(x) = 0\\}$، وهي نفسها حلول المعادلة $f(x) = 0$.',
    example: 'إذا كان $f(x) = x^2 - 25$ فإن مجموعة الأصفار هي $\\{-5, 5\\}$.',
  },
  {
    id: 'math-fc-u2-l2-03',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l2',
    sectionId: 'math-p3t1-u2-l2-s2',
    termAr: 'العلاقة بين الصفر والعامل',
    termEn: 'Zero–factor equivalence',
    definition:
      'إذا كان $a$ أحد أصفار كثيرة الحدود $f$، فإن $f(a) = 0$ و$x = a$ حل للمعادلة، و$(x - a)$ أحد عوامل $f(x)$.',
    example: 'إذا كان $(x + 3)$ أحد عوامل $p(x)$ فإن $p(-3) = 0$.',
  },
  {
    id: 'math-fc-u2-l2-04',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l2',
    sectionId: 'math-p3t1-u2-l2-s2',
    termAr: 'أصفار الدالة الثابتة غير الصفرية',
    termEn: 'Non-zero constant zeros',
    definition:
      'للدالة الثابتة $f(x) = a$ (حيث $a \\neq 0$) لا توجد قيمة تجعلها صفرًا، لذا مجموعة أصفارها $\\emptyset$.',
    example: 'مجموعة أصفار $g(x) = 3$ هي $\\emptyset$.',
  },
  {
    id: 'math-fc-u2-l2-05',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l2',
    sectionId: 'math-p3t1-u2-l2-s2',
    termAr: 'أصفار كثيرة الحدود الصفرية',
    termEn: 'Zero polynomial zeros',
    definition:
      'للدالة الصفرية $f(x) = 0$ ليس لها درجة، وتساوي صفرًا عند كل عدد حقيقي، إذن مجموعة أصفارها $\\mathbb{R}$.',
    example: 'الدالة $f(x) = 0$ تحقق $f(x) = 0$ لكل $x \\in \\mathbb{R}$.',
  },
  {
    id: 'math-fc-u2-l2-06',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l2',
    sectionId: 'math-p3t1-u2-l2-s2',
    termAr: 'الأصفار الحقيقية من الرسم البياني',
    termEn: 'Zeros from graph',
    definition:
      'الإحداثيات $x$ لنقاط تقاطع منحنى الدالة مع محور $x$ تمثّل الأصفار الحقيقية المختلفة للدالة.',
    example: 'إذا قطع المنحنى محور $x$ عند $-2, -1, 1$ فإن مجموعة الأصفار هي $\\{-2, -1, 1\\}$.',
  },
  {
    id: 'math-fc-u2-l2-07',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l2',
    sectionId: 'math-p3t1-u2-l2-s2',
    termAr: 'مجموع مربعين غير قابل للتحليل في $\\mathbb{R}$',
    termEn: 'Sum of squares has no real zeros',
    definition:
      'المقدار $ax^2 + c$ عندما يكون $a, c$ موجبَين (مثل $x^2 + 25 = 0$) ليس له جذور حقيقية ومجموعة أصفاره $\\emptyset$.',
    example: '$3x^2 + 12 = 0 \\implies x^2 = -4$ (وليس لها حل حقيقي لأن المربع الحقيقي لا يكون سالبًا) إذن مجموعة الأصفار $\\emptyset$.',
  },
  {
    id: 'math-fc-u2-l2-08',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l2',
    sectionId: 'math-p3t1-u2-l2-s2',
    termAr: 'حل المعادلة',
    termEn: 'Solution of equation',
    definition:
      'قيمة المتغير التي تجعل طرفَي المعادلة متساويَين؛ وإيجاد أصفار الدالة $f$ يكافئ حل المعادلة $f(x) = 0$.',
    example: 'لإيجاد أصفار $27x^3 + 125$ نحل $x^3 = -\\frac{125}{27}$ فنحصل على $x = -\\frac{5}{3}$.',
  },
];

export const MATH_U2_L3_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'math-fc-u2-l3-01',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l3',
    sectionId: 'math-p3t1-u2-l3-s2',
    termAr: 'كسر جبري نسبي',
    termEn: 'Rational algebraic fraction',
    definition:
      'نسبة بين كثيرتَي حدود $\\frac{p(x)}{q(x)}$ بشرط $q(x) \\neq 0$ (لا يحتوي على جذور أو أسس كسرية على المتغير).',
    example: '$\\frac{x^2 - 1}{x + 2}$ كسر جبري نسبي معرّف لكل $x \\neq -2$.',
  },
  {
    id: 'math-fc-u2-l3-02',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l3',
    sectionId: 'math-p3t1-u2-l3-s2',
    termAr: 'مجال الدالة الكسرية',
    termEn: 'Domain of rational function',
    definition:
      'مجموعة الأعداد الحقيقية $\\mathbb{R}$ ما عدا مجموعة أصفار المقام: $D_f = \\mathbb{R} - \\{x : q(x) = 0\\}$.',
    example: 'لمجال $f(x) = \\frac{x^2-25}{x-5}$ نجد $D_f = \\mathbb{R} - \\{5\\}$، وللمقام الثابت أو $x^2+4$ يكون المجال $\\mathbb{R}$.',
  },
  {
    id: 'math-fc-u2-l3-03',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l3',
    sectionId: 'math-p3t1-u2-l3-s2',
    termAr: 'قاعدة المجال قبل الاختزال',
    termEn: 'Domain before simplification',
    definition:
      'يجب تعيين مجال دالة الكسر الجبري من المقام الأصلي **قبل** حذف أي عامل مشترك مع البسط.',
    example: 'في $\\frac{4x+12}{x^2-x-12} = \\frac{4(x+3)}{(x+3)(x-4)}$ المجال هو $\\mathbb{R} - \\{-3, 4\\}$ لا $\\mathbb{R} - \\{4\\}$.',
  },
  {
    id: 'math-fc-u2-l3-04',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l3',
    sectionId: 'math-p3t1-u2-l3-s2',
    termAr: 'أصفار دالة الكسر الجبري',
    termEn: 'Zeros of rational function',
    definition:
      'مجموعة أصفار البسط **فرق** مجموعة أصفار المقام: $\\{x : p(x) = 0 \\text{ و } q(x) \\neq 0\\}$.',
    example: 'في $\\frac{x^2-7x+12}{x^2-x-6}$: أصفار البسط $\\{3, 4\\}$ وأصفار المقام $\\{3, -2\\}$ إذن الأصفار $= \\{4\\}$.',
  },
  {
    id: 'math-fc-u2-l3-05',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l3',
    sectionId: 'math-p3t1-u2-l3-s2',
    termAr: 'التحقق من انتماء الحل للمجال',
    termEn: 'Domain check for equation roots',
    definition:
      'عند حل معادلة كسرية مثل $f(x) = c$، يجب استبعاد أي حل لا ينتمي لمجال الدالة الأصلي $D_f$.',
    example: 'في $g(x) = \\frac{x^2+2x-3}{x-1} = 4$: بعد الاختزال نجد $x=1 \\notin D_g$ إذن مجموعة الحل $\\emptyset$.',
  },
  {
    id: 'math-fc-u2-l3-06',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l3',
    sectionId: 'math-p3t1-u2-l3-s2',
    termAr: 'القسمة على صفر غير معرّفة',
    termEn: 'Undefined at denominator zeros',
    definition:
      'عند التعويض بصفر من أصفار المقام نحصل على قيمة غير معرّفة لأن القسمة على صفر ليس لها معنى.',
    example: 'للدالة $f(x) = \\frac{x^2-2x}{x^2+x-6}$ تكون $f(-3)$ غير معرّفة لأن $-3 \\notin D_f$.',
  },
];

export const MATH_U2_L4_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'math-fc-u2-l4-01',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l4',
    sectionId: 'math-p3t1-u2-l4-s2',
    termAr: 'المجال المشترك',
    termEn: 'Common domain',
    definition:
      'تقاطع مجالات دالتين أو أكثر: $\\mathbb{R}$ ما عدا **اتحاد** جميع أصفار مقامات الدوال: $D_f \\cap D_g = \\mathbb{R} - (Z_1 \\cup Z_2)$.',
    example: 'إذا كان $D_f = \\mathbb{R}-\\{1,2\\}$ و$D_g = \\mathbb{R}-\\{2,3\\}$ فإن المجال المشترك $= \\mathbb{R}-\\{1,2,3\\}$.',
  },
  {
    id: 'math-fc-u2-l4-02',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l4',
    sectionId: 'math-p3t1-u2-l4-s2',
    termAr: 'الدوال المتساوية',
    termEn: 'Equivalent functions',
    definition:
      'تتساوى الدالتان $f = g$ إذا تحقّق **شرطان معًا**: (١) تطابق المجالين تمامًا $D_f = D_g$، و(٢) تكافؤ القاعدتين في أبسط صورة.',
    example: '$\\frac{x^2-3x}{x^2-6x+9}$ و$\\frac{4x}{4x-12}$ كلتاهما $\\frac{x}{x-3}$ بمجال $\\mathbb{R}-\\{3\\}$ إذن $f = g$.',
  },
  {
    id: 'math-fc-u2-l4-03',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l4',
    sectionId: 'math-p3t1-u2-l4-s2',
    termAr: 'تساوي القاعدتين دون تساوي المجالين',
    termEn: 'Equal rule on common domain only',
    definition:
      'إذا تطابقت الصورتان المبسطتان لكن اختلف المجالان ($D_f \\neq D_g$) فإن $f \\neq g$ عمومًا، وتتساويان فقط على **المجال المشترك**.',
    example: '$f(x)=\\frac{x}{x(x-3)}$ و$g(x)=\\frac{1}{x-3}$ تتساويان فقط لكل $x \\in \\mathbb{R}-\\{0,3\\}$.',
  },
  {
    id: 'math-fc-u2-l4-04',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l4',
    sectionId: 'math-p3t1-u2-l4-s2',
    termAr: 'مجال كثيرة الحدود ضمن المجال المشترك',
    termEn: 'Polynomial domain contribution',
    definition:
      'عند إيجاد المجال المشترك بين دوال كسرية ودالة مقامها ثابت غير صفري (مثل $\\frac{x+4}{2}$)، مجال الأخيرة هو $\\mathbb{R}$ ولا يضيف استثناءات.',
    example: 'المجال المشترك للدوال $\\frac{x+4}{2}, \\frac{2}{x^2-4}, \\frac{7x}{x^2-2x}$ هو $\\mathbb{R}-\\{-2, 0, 2\\}$.',
  },
  {
    id: 'math-fc-u2-l4-05',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l4',
    sectionId: 'math-p3t1-u2-l4-s2',
    termAr: 'العامل التربيعي غير القابل للتحليل',
    termEn: 'Irreducible quadratic factor',
    definition:
      'في تحليل فرق أو مجموع مكعبين، القوس الكبير $(x^2 \\pm ax + a^2)$ لا يُحلَّل في $\\mathbb{R}$ ولا يضيف أصفارًا للمقام.',
    example: 'مقام $x^3 - 8 = (x-2)(x^2+2x+4)$ له صفر حقيقي واحد فقط هو $2$.',
  },
  {
    id: 'math-fc-u2-l4-06',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l4',
    sectionId: 'math-p3t1-u2-l4-s2',
    termAr: 'التقاطع يعني الاتحاد في المستثنيات',
    termEn: 'Intersection excludes union of poles',
    definition:
      'لأن الدالتين يجب أن تكونا معرّفتين معًا، نستبعد أي قيمة تُصفّر **مقام الأولى أو مقام الثانية**.',
    example: 'إذا كان $Z_1 = \\{-2,3\\}$ و$Z_2 = \\{2,3\\}$ فإن $D_f \\cap D_g = \\mathbb{R} - \\{-2, 2, 3\\}$.',
  },
];

export const MATH_U2_L5_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'math-fc-u2-l5-01',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l5',
    sectionId: 'math-p3t1-u2-l5-s2',
    termAr: 'مجال جمع أو طرح أو ضرب كسرين',
    termEn: 'Domain of sum/diff/product',
    definition:
      'يساوي $\\mathbb{R}$ ما عدا مجموعة أصفار مقام الكسر الأول ومقام الكسر الثاني معًا قبل أي اختزال.',
    example: 'للدالة $\\frac{x^2-4}{x^2-x-6} + \\frac{x^2-5x+4}{x^2-4x+3}$ يكون $D_f = \\mathbb{R}-\\{-2, 1, 3\\}$.',
  },
  {
    id: 'math-fc-u2-l5-02',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l5',
    sectionId: 'math-p3t1-u2-l5-s2',
    termAr: 'المعكوس الجمعي للكسر الجبري',
    termEn: 'Additive inverse',
    definition:
      'المعكوس الجمعي للكسر $\\frac{p(x)}{q(x)}$ هو $-\\frac{p(x)}{q(x)} = \\frac{-p(x)}{q(x)} = \\frac{p(x)}{-q(x)}$ (نعكس إشارة البسط فقط أو المقام فقط لا كليهما).',
    example: 'المعكوس الجمعي لـ $\\frac{x+2}{x-3}$ هو $\\frac{x+2}{3-x}$، وليس مقلوبه $\\frac{x-3}{x+2}$.',
  },
  {
    id: 'math-fc-u2-l5-03',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l5',
    sectionId: 'math-p3t1-u2-l5-s2',
    termAr: 'مقلوب الدالة (المعكوس الضربي)',
    termEn: 'Reciprocal of the function',
    definition:
      'مقلوب $f(x) = \\frac{p(x)}{q(x)}$ هو $g(x) = [f(x)]^{-1} = \\frac{q(x)}{p(x)}$، ومجاله $\\mathbb{R}$ ما عدا أصفار **البسط والمقام** معًا.',
    example: 'مقلوب $f(x) = \\frac{x-2}{x+3}$ هو $\\frac{x+3}{x-2}$ ومجاله $\\mathbb{R}-\\{-3, 2\\}$.',
  },
  {
    id: 'math-fc-u2-l5-04',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l5',
    sectionId: 'math-p3t1-u2-l5-s2',
    termAr: 'مجال قسمة كسرين جبريين',
    termEn: 'Domain of division',
    definition:
      'يساوي $\\mathbb{R}$ ما عدا أصفار مقام الكسر الأول وأصفار **مقام وبسط** الكسر المقسوم عليه (لأننا نقلبه).',
    example: 'في $\\frac{x-2}{x+3} \\div \\frac{x}{x-5}$ يكون المجال $\\mathbb{R} - \\{-3, 0, 5\\}$.',
  },
  {
    id: 'math-fc-u2-l5-05',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l5',
    sectionId: 'math-p3t1-u2-l5-s2',
    termAr: 'نسبة المقدارين المتعاكسين',
    termEn: 'Opposite-order subtraction identity',
    definition:
      'لأن $a - x = -(x - a)$ فإن $\\frac{x - a}{a - x} = -1$ بشرط $x \\neq a$.',
    example: '$\\frac{x-2}{2-x} = -1$ و$\\frac{2}{x-2} - \\frac{x}{x-2} = \\frac{2-x}{x-2} = -1$.',
  },
  {
    id: 'math-fc-u2-l5-06',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u2',
    lessonId: 'math-p3t1-u2-l5',
    sectionId: 'math-p3t1-u2-l5-s2',
    termAr: 'عدم اختزال الحدود المضافة أو المطروحة',
    termEn: 'Cancel factors only, never terms',
    definition:
      'في تبسيط الكسور الجبرية نختزل **العوامل المضروبة المشتركة فقط** بعد التحليل، ولا يجوز شطب حد مع حد داخل جمع أو طرح.',
    example: 'في $\\frac{x+2}{x}$ لا يجوز شطب $x$ مع $x$؛ بينما في $\\frac{x(x+2)}{x} = x+2$ ($x \\neq 0$).',
  },
];

export const ALL_MATH_U2_FLASHCARDS: FlashcardItem[] = [
  ...MATH_U2_L1_FLASHCARDS,
  ...MATH_U2_L2_FLASHCARDS,
  ...MATH_U2_L3_FLASHCARDS,
  ...MATH_U2_L4_FLASHCARDS,
  ...MATH_U2_L5_FLASHCARDS,
];
