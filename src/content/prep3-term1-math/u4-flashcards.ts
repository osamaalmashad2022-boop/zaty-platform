import type { FlashcardItem } from '@/types/curriculum';

export const MATH_U4_L1_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'math-fc-u4-l1-01',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u4',
    lessonId: 'math-p3t1-u4-l1',
    sectionId: 'math-p3t1-u4-l1-s2',
    termAr: 'التشتت',
    termEn: 'Dispersion',
    definition:
      'مقدار تباعد أو تقارب البيانات عن مركزها (الوسط الحسابي). كلما قلّ التشتت كانت البيانات أكثر **تجانسًا** وتقاربًا.',
    example: 'إذا تساوت جميع القيم (مثل $8, 8, 8, 8, 8$) فإن التشتت $= 0$ تمامًا.',
  },
  {
    id: 'math-fc-u4-l1-02',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u4',
    lessonId: 'math-p3t1-u4-l1',
    sectionId: 'math-p3t1-u4-l1-s2',
    termAr: 'مقاييس التشتت',
    termEn: 'Measures of dispersion',
    definition:
      'المقاييس التي تصف انتشار البيانات: **المدى ($R$)**، **المدى الربيعي ($IQR$)**، و**الانحراف المعياري ($\\sigma$)** — بينما الوسط والوسيط والمنوال مقاييس نزعة مركزية.',
    example: 'للمقارنة الكاملة بين مجموعتين يلزم مقياس نزعة مركزية ومقياس تشتت معًا.',
  },
  {
    id: 'math-fc-u4-l1-03',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u4',
    lessonId: 'math-p3t1-u4-l1',
    sectionId: 'math-p3t1-u4-l1-s2',
    termAr: 'المدى (R)',
    termEn: 'Range',
    definition:
      'الفرق بين أكبر قيمة وأصغر قيمة في المجموعة: $R = x_{\\max} - x_{\\min}$. أبسط مقاييس التشتت لكنه **شديد التأثر بالقيم المتطرفة**.',
    example: 'مدى القيم $38, 48, 52, 61, 64, 65, 66$ هو $66 - 38 = 28$.',
  },
  {
    id: 'math-fc-u4-l1-04',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u4',
    lessonId: 'math-p3t1-u4-l1',
    sectionId: 'math-p3t1-u4-l1-s2',
    termAr: 'الربيعات (Q1, Q2, Q3)',
    termEn: 'Quartiles',
    definition:
      'ثلاث قيم تقسم البيانات المرتبة تصاعديًا إلى أربعة أرباع متساوية: $Q_1$ (الربيع الأدنى)، $Q_2$ (الوسيط)، $Q_3$ (الربيع الأعلى).',
    example: 'في $11$ قيمة مرتبة: $Q_2$ هو القيمة السادسة، و$Q_1$ وسيط الخمس الأولى، و$Q_3$ وسيط الخمس الأخيرة.',
  },
  {
    id: 'math-fc-u4-l1-05',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u4',
    lessonId: 'math-p3t1-u4-l1',
    sectionId: 'math-p3t1-u4-l1-s2',
    termAr: 'المدى الربيعي (IQR)',
    termEn: 'Interquartile range',
    definition:
      'مدى النصف الأوسط من البيانات: $IQR = Q_3 - Q_1$. وهو أكثر دقة من المدى الكلي عند وجود قيم متطرفة، ويُقرأ مباشرةً من طول الصندوق في المخطط الصندوقي.',
    example: 'إذا كان $IQR = 8.5$ و$Q_1 = 29$ فإن $Q_3 = 29 + 8.5 = 37.5$.',
  },
  {
    id: 'math-fc-u4-l1-06',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u4',
    lessonId: 'math-p3t1-u4-l1',
    sectionId: 'math-p3t1-u4-l1-s2',
    termAr: 'الانحراف المعياري للمفردات (σ)',
    termEn: 'Standard deviation (raw data)',
    definition:
      'الجذر التربيعي الموجب لمتوسط مربعات انحرافات القيم عن وسطها الحسابي: $\\sigma = \\sqrt{\\frac{\\sum (x - \\bar{x})^2}{n}}$.',
    example: 'مثال ٥ (ص ٩٩): للقيم $13, 15, 17, 18, 12$ فإن $\\bar{x}=15$ و$\\sigma = \\sqrt{\\frac{26}{5}} \\approx 2.28$.',
  },
  {
    id: 'math-fc-u4-l1-07',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u4',
    lessonId: 'math-p3t1-u4-l1',
    sectionId: 'math-p3t1-u4-l1-s2',
    termAr: 'الانحراف المعياري للتوزيع التكراري',
    termEn: 'Grouped & discrete σ',
    definition:
      'في التوزيع التكراري: $\\sigma = \\sqrt{\\frac{\\sum f(x - \\bar{x})^2}{\\sum f}}$ حيث تكون $x$ هي **القيمة المشاهدة نفسها** في التوزيع التكراري البسيط، ونستخدم **مركز الفئة** $x_m = \\frac{\\text{الأدنى}+\\text{الأعلى}}{2}$ بدلًا من $x$ في التوزيع ذي المجموعات فقط.',
    example: 'مثال ٧ (ص ١٠٠): $\\bar{x} = \\frac{4270}{50} = 85.4$ و$\\sigma = \\sqrt{\\frac{6792}{50}} \\approx 11.66$.',
  },
  {
    id: 'math-fc-u4-l1-08',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u4',
    lessonId: 'math-p3t1-u4-l1',
    sectionId: 'math-p3t1-u4-l1-s2',
    termAr: 'خاصية الثبات عند الجمع/الطرح',
    termEn: 'Translation invariance',
    definition:
      'إضافة أو طرح مقدار ثابت من جميع القيم يُغيّر الوسط الحسابي بالمقدار نفسه، لكن **الانحراف المعياري والمدى لا يتغيران أبدًا**.',
    example: 'الانحراف المعياري لـ $(16-b, 12-b, 15-b, 17-b)$ يساوي نفس $\\sigma$ للقيم $(12, 15, 16, 17)$.',
  },
];

export const ALL_MATH_U4_FLASHCARDS: FlashcardItem[] = MATH_U4_L1_FLASHCARDS;
