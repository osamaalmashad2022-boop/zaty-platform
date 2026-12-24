import type { FlashcardItem } from '@/types/curriculum';

export const MATH_U1_L1_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'math-fc-u1-l1-01',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l1',
    sectionId: 'math-p3t1-u1-l1-s2',
    termAr: 'أس',
    termEn: 'Exponent',
    definition:
      'العدد المكتوب أعلى يمين الأساس، ويدل على عدد مرات ضرب الأساس في نفسه عندما يكون عددًا صحيحًا موجبًا.',
    example: 'في التعبير $2^7$، العدد $7$ هو الأس ويدل على ضرب $2$ في نفسه $7$ مرات.',
  },
  {
    id: 'math-fc-u1-l1-02',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l1',
    sectionId: 'math-p3t1-u1-l1-s2',
    termAr: 'أساس',
    termEn: 'Base',
    definition:
      'العدد الحقيقي أو المتغير الذي يتكرر ضربه في نفسه وفق قيمة الأس.',
    example: 'في القوة $(-3)^4$، العدد $-3$ هو الأساس (مع الأقواس).',
  },
  {
    id: 'math-fc-u1-l1-03',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l1',
    sectionId: 'math-p3t1-u1-l1-s2',
    termAr: 'قوة',
    termEn: 'Power',
    definition:
      'التعبير الرياضي الكامل المكوَّن من أساس وأس، ويمثّل ناتج الضرب المتكرر للأساس.',
    example: 'القوة $5^3$ تساوي $5 \\times 5 \\times 5 = 125$.',
  },
  {
    id: 'math-fc-u1-l1-04',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l1',
    sectionId: 'math-p3t1-u1-l1-s2',
    termAr: 'قوة القوة',
    termEn: 'Power of a power',
    definition:
      'رفع قوة إلى أس جديد؛ ويُبسَّط بإبقاء الأساس كما هو وضرب الأسّين معًا: لأي $a \\neq 0$ وعددين صحيحين $m, n$ يكون $(a^m)^n = a^{m \\times n}$.',
    example: '$(2^3)^4 = 2^{3 \\times 4} = 2^{12}$، وكذلك $(7^{-2})^5 = 7^{-10}$.',
  },
  {
    id: 'math-fc-u1-l1-05',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l1',
    sectionId: 'math-p3t1-u1-l1-s2',
    termAr: 'قوة حاصل ضرب قوتين',
    termEn: 'Power of a product',
    definition:
      'عند رفع حاصل ضرب قوتين إلى أس صحيح $k$، نوزّع الأس بالضرب على كل أس داخل القوس: $(a^m \\times b^n)^k = a^{mk} \\times b^{nk}$ بشرط $a, b \\neq 0$.',
    example: '$(2^3 \\times 3)^4 = 2^{12} \\times 3^4$، و$(x^4 y^3)^2 = x^8 y^6$.',
  },
  {
    id: 'math-fc-u1-l1-06',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l1',
    sectionId: 'math-p3t1-u1-l1-s2',
    termAr: 'قوة خارج قسمة قوتين',
    termEn: 'Power of a quotient',
    definition:
      'عند رفع كسر يتكون من قوتين إلى أس صحيح $k$، نضرب أس كل من البسط والمقام في $k$: $\\left(\\frac{a^m}{b^n}\\right)^k = \\frac{a^{mk}}{b^{nk}}$ بشرط $a, b \\neq 0$.',
    example: '$\\left(\\frac{3a^2}{2b}\\right)^2 = \\frac{9a^4}{4b^2}$.',
  },
  {
    id: 'math-fc-u1-l1-07',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l1',
    sectionId: 'math-p3t1-u1-l1-s2',
    termAr: 'الأس الصفري',
    termEn: 'Zero exponent',
    definition:
      'أي عدد حقيقي غير صفري مرفوع للأس صفر يساوي الواحد الصحيح: $a^0 = 1$ بشرط $a \\neq 0$.',
    example: '$(3^8)^0 = 3^{8 \\times 0} = 3^0 = 1$.',
  },
  {
    id: 'math-fc-u1-l1-08',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l1',
    sectionId: 'math-p3t1-u1-l1-s2',
    termAr: 'الأس السالب',
    termEn: 'Negative exponent',
    definition:
      'الأس السالب يدل على المقلوب الضربي للقوة الموجبة المناظرة: $a^{-n} = \\frac{1}{a^n}$ بشرط $a \\neq 0$.',
    example: '$x^{-1} = \\frac{1}{x}$، و$\\left(\\frac{4n}{m}\\right)^{-2} = \\left(\\frac{m}{4n}\\right)^2 = \\frac{m^2}{16n^2}$.',
  },
  {
    id: 'math-fc-u1-l1-09',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l1',
    sectionId: 'math-p3t1-u1-l1-s2',
    termAr: 'إشارة القوة للأساس السالب',
    termEn: 'Even/odd negative base rule',
    definition:
      'عند رفع عدد سالب داخل أقواس إلى أس صحيح: يكون الناتج موجبًا $(-a)^n = a^n$ إذا كان $n$ زوجيًا، وسالبًا $(-a)^n = -a^n$ إذا كان $n$ فرديًا.',
    example: '$(-a^3 b)^2 = a^6 b^2$ (زوجي)، بينما $(-2m^5 n^4)^3 = -8m^{15} n^{12}$ (فردي).',
  },
  {
    id: 'math-fc-u1-l1-10',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l1',
    sectionId: 'math-p3t1-u1-l1-s2',
    termAr: 'عدم توزيع الأس على الجمع أو الطرح',
    termEn: 'Non-distributivity over +/−',
    definition:
      'توزيع الأس يصح في الضرب والقسمة فقط، ولا يصح على الجمع أو الطرح: $(a^m \\pm b^n)^k \\neq a^{mk} \\pm b^{nk}$ بوجه عام.',
    example: '$(2 + 3)^2 = 5^2 = 25$، بينما $2^2 + 3^2 = 4 + 9 = 13$؛ إذن $25 \\neq 13$.',
  },
];

export const MATH_U1_L2_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'math-fc-u1-l2-01',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l2',
    sectionId: 'math-p3t1-u1-l2-s2',
    termAr: 'معادلة أسية',
    termEn: 'Exponential equation',
    definition:
      'معادلة يظهر فيها المتغير (المجهول) في الأس، مع كون الأساس عددًا حقيقيًا موجبًا لا يساوي الواحد عادةً.',
    example: '$2^x = 1024$ و$3^{x+1} = 81$ معادلتان أسيتان.',
  },
  {
    id: 'math-fc-u1-l2-02',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l2',
    sectionId: 'math-p3t1-u1-l2-s2',
    termAr: 'خاصية تساوي الأساسات',
    termEn: 'Equal-base property',
    definition:
      'إذا تساوت قوتان لهما نفس الأساس $a$ (حيث $a > 0$ و$a \\neq 1$)، فإن أسّيهما متساويان: $a^x = a^y \\implies x = y$.',
    example: 'من $2^x = 2^{10}$ نستنتج مباشرة أن $x = 10$.',
  },
  {
    id: 'math-fc-u1-l2-03',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l2',
    sectionId: 'math-p3t1-u1-l2-s2',
    termAr: 'خاصية المساواة بالواحد الصحيح',
    termEn: 'Power equals one property',
    definition:
      'إذا كان $a^x = 1$ (حيث $a > 0$ و$a \\neq 1$)، فإن قيمة الأس يجب أن تساوي صفرًا: $x = 0$ لأن $a^0 = 1$.',
    example: '$5^{x-3} = 1 \\implies x - 3 = 0 \\implies x = 3$.',
  },
  {
    id: 'math-fc-u1-l2-04',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l2',
    sectionId: 'math-p3t1-u1-l2-s2',
    termAr: 'خاصية تساوي الأسس',
    termEn: 'Equal-exponent property',
    definition:
      'إذا كان $a^x = b^x$ وكان الأساسان موجبَين مختلفَين ($a, b > 0$ و$a \\neq b$)، فإن الأس يساوي صفرًا: $x = 0$.',
    example: '$3^{x+2} = 5^{x+2} \\implies x + 2 = 0 \\implies x = -2$.',
  },
  {
    id: 'math-fc-u1-l2-05',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l2',
    sectionId: 'math-p3t1-u1-l2-s2',
    termAr: 'مقلوب الكسر وتغيير إشارة الأس',
    termEn: 'Negative reciprocal flip',
    definition:
      'لجعل الأساسين الكسريين متساويين، نقلب الكسر مع عكس إشارة الأس: $\\left(\\frac{a}{b}\\right)^n = \\left(\\frac{b}{a}\\right)^{-n}$ بشرط $a, b \\neq 0$.',
    example: '$\\left(\\frac{27}{8}\\right) = \\left(\\frac{3}{2}\\right)^3 = \\left(\\frac{2}{3}\\right)^{-3}$.',
  },
  {
    id: 'math-fc-u1-l2-06',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l2',
    sectionId: 'math-p3t1-u1-l2-s2',
    termAr: 'التحليل إلى عوامل أولية لتوحيد الأساس',
    termEn: 'Prime factorization strategy',
    definition:
      'تحويل الأعداد الكبيرة في طرفَي المعادلة إلى قوى لأعداد أولية مشتركة (مثل $2, 3, 5$) لتطبيق قانون قوة القوة ثم مساواة الأسس.',
    example: '$8^{x+1} = (2^3)^{x+1} = 2^{3x+3}$ و$81^{y-1} = (9^2)^{y-1} = 9^{2y-2}$.',
  },
  {
    id: 'math-fc-u1-l2-07',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l2',
    sectionId: 'math-p3t1-u1-l2-s2',
    termAr: 'معادلة ذات أس تربيعي',
    termEn: 'Quadratic exponent equation',
    definition:
      'عندما يصبح الأس بعد توحيد الأساسات مقدارًا من الدرجة الثانية، نُكوّن معادلة صفرية ونحلّلها لإيجاد جميع قيم المجهول.',
    example: '$3^{x^2 + 4x} = 3^{12} \\implies x^2 + 4x - 12 = 0 \\implies (x+6)(x-2)=0 \\implies x \\in \\{-6, 2\\}$.',
  },
  {
    id: 'math-fc-u1-l2-08',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l2',
    sectionId: 'math-p3t1-u1-l2-s2',
    termAr: 'التحقق من الحل بالتعويض',
    termEn: 'Verifying solution by substitution',
    definition:
      'خطوة أساسية بعد حل أي معادلة أسية، نعوّض فيها بقيمة المتغير في الطرفين للتأكد من تساويهما.',
    example: 'للتحقق من $x = 3$ في $3^{x+1} = 81$: الطرف الأيمن $3^{3+1} = 3^4 = 81$، وهو يساوي الأيسر.',
  },
  {
    id: 'math-fc-u1-l2-09',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l2',
    sectionId: 'math-p3t1-u1-l2-s2',
    termAr: 'إخراج العامل المشترك الأسي',
    termEn: 'Factoring common exponential term',
    definition:
      'عند وجود جمع أو طرح بين قوتين لهما نفس الأساس، نفكّك القوة الأكبر ثم نُخرج القوة الأصغر عاملًا مشتركًا قبل القسمة.',
    example: '$2^x + 2^{x+1} = 2^x(1 + 2^1) = 3 \\times 2^x$.',
  },
  {
    id: 'math-fc-u1-l2-10',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u1',
    lessonId: 'math-p3t1-u1-l2',
    sectionId: 'math-p3t1-u1-l2-s2',
    termAr: 'الفرق بين المعادلة الأسية والجبرية',
    termEn: 'Exponential vs. algebraic equation',
    definition:
      'في المعادلة الأسية يكون المتغير في **الأس**، أما في المعادلة الجبرية المعتادة فيكون المتغير في **الأساس**.',
    example: 'المعادلة $2^x = 8$ أسية (المجهول في الأس)، بينما $x^2 = 9$ جبرية تربيعية (المجهول في الأساس).',
  },
];

export const ALL_MATH_U1_FLASHCARDS: FlashcardItem[] = [
  ...MATH_U1_L1_FLASHCARDS,
  ...MATH_U1_L2_FLASHCARDS,
];
