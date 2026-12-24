import type { FlashcardItem } from '@/types/curriculum';

export const MATH_U3_L1_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'math-fc-u3-l1-01',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l1',
    sectionId: 'math-p3t1-u3-l1-s2',
    termAr: 'تشابه مضلعين',
    termEn: 'Similarity of polygons',
    definition:
      'يتشابه المضلعان (بنفس عدد الأضلاع) إذا تحقّق **شرطان معًا**: (١) تساوي قياسات الزوايا المتناظرة، و(٢) تناسب أطوال الأضلاع المتناظرة.',
    example: 'نكتب $ABCD \\sim EFGH$ مع الحفاظ الصارم على **ترتيب الرؤوس المتناظرة**.',
  },
  {
    id: 'math-fc-u3-l1-02',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l1',
    sectionId: 'math-p3t1-u3-l1-s2',
    termAr: 'نسبة التشابه (معامل القياس)',
    termEn: 'Similarity ratio',
    definition:
      'النسبة الثابتة $k$ بين طول أي ضلع في المضلع الأول وطول الضلع المناظر له في المضلع الثاني: $k = \\frac{AB}{EF} = \\frac{BC}{FG}$.',
    example: 'إذا كانت أضلاع الأول ضعف الثاني فـ $k = 2$ (تكبير)، أما العكس فـ $k = \\frac{1}{2}$ (تصغير).',
  },
  {
    id: 'math-fc-u3-l1-03',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l1',
    sectionId: 'math-p3t1-u3-l1-s2',
    termAr: 'ترتيب الرؤوس المتناظرة',
    termEn: 'Vertex correspondence',
    definition:
      'عند كتابة $ABCD \\sim EFGH$ فإن الرأس الأول يناظر الأول ($A \\leftrightarrow E$)، والثاني الثاني، وهكذا لضمان صحة نسب الأضلاع والزوايا.',
    example: 'من $ABCD \\sim EFGH$ نستنتج فورًا $\\angle C = \\angle G$ و$\\frac{CD}{GH} = \\frac{DA}{HE}$.',
  },
  {
    id: 'math-fc-u3-l1-04',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l1',
    sectionId: 'math-p3t1-u3-l1-s2',
    termAr: 'النسبة بين محيطي مضلعين متشابهين',
    termEn: 'Ratio of perimeters',
    definition:
      'النسبة بين محيطي مضلعين متشابهين تساوي **نسبة التشابه نفسها** (أي النسبة بين أي ضلعين متناظرين).',
    example: 'إذا كانت نسبة التشابه $\\frac{3}{2}$ ومحيط الأصغر $34$ سم، فمحيط الأكبر $= \\frac{3}{2} \\times 34 = 51$ سم.',
  },
  {
    id: 'math-fc-u3-l1-05',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l1',
    sectionId: 'math-p3t1-u3-l1-s2',
    termAr: 'تشابه المضلعات المنتظمة',
    termEn: 'Regular polygons similarity',
    definition:
      'جميع المضلعات المنتظمة التي لها **نفس عدد الأضلاع** متشابهة دائمًا (مثل جميع المربعات، أو جميع المثلثات المتساوية الأضلاع).',
    example: 'المربع ليس مشابهًا للخماسي المنتظم لاختلاف عدد الأضلاع وقياس الزوايا الداخلية.',
  },
  {
    id: 'math-fc-u3-l1-06',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l1',
    sectionId: 'math-p3t1-u3-l1-s2',
    termAr: 'شرط تشابه المستطيلين',
    termEn: 'Rectangle similarity condition',
    definition:
      'بما أن زوايا المستطيل كلها $90^\\circ$، يتشابه مستطيلان بمجرد **تناسب بُعديهما المتناظرين** ($\\frac{l_1}{l_2} = \\frac{w_1}{w_2}$).',
    example: 'المستطيلان $18 \\times 15$ و$30 \\times 25$ متشابهان لأن $\\frac{18}{30} = \\frac{15}{25} = \\frac{3}{5}$.',
  },
  {
    id: 'math-fc-u3-l1-07',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l1',
    sectionId: 'math-p3t1-u3-l1-s2',
    termAr: 'شرط تشابه المعينين',
    termEn: 'Rhombus similarity condition',
    definition:
      'بما أن أضلاع المعين متساوية (فهي متناسبة تلقائيًا مع أي معين آخر)، يكفي **تساوي قياس زاويتين متناظرتين** لإثبات التشابه.',
    example: 'معين زاويته $110^\\circ$ وآخر زاويته $70^\\circ$ متشابهان لأن الزاوية المتتالية $= 180^\\circ - 110^\\circ = 70^\\circ$.',
  },
];

export const MATH_U3_L2_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'math-fc-u3-l2-01',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l2',
    sectionId: 'math-p3t1-u3-l2-s2',
    termAr: 'حالة التشابه بزاويتين (AA)',
    termEn: 'AA similarity',
    definition:
      'إذا طابقت زاويتان في مثلث زاويتين في مثلث آخر، فإن المثلثين متشابهان (وتتطابق الزاوية الثالثة تلقائيًا).',
    example: 'في حالة توازي $DE \\parallel BC$ داخل $\\triangle ABC$ يكون $\\triangle ADE \\sim \\triangle ABC$ بزاويتين متناظرتين.',
  },
  {
    id: 'math-fc-u3-l2-02',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l2',
    sectionId: 'math-p3t1-u3-l2-s2',
    termAr: 'حالة التشابه بثلاثة أضلاع (SSS)',
    termEn: 'SSS similarity',
    definition:
      'إذا تناسبت أطوال الأضلاع الثلاثة المتناظرة في مثلثين، فإن المثلثين متشابهان (ونستنتج تساوي الزوايا المتناظرة).',
    example: 'أضلاع $(5, 7, 8)$ و$(10, 14, 16)$ متشابهة بنسبة $1:2$.',
  },
  {
    id: 'math-fc-u3-l2-03',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l2',
    sectionId: 'math-p3t1-u3-l2-s2',
    termAr: 'حالة التشابه بضلعين وزاوية محصورة (SAS)',
    termEn: 'SAS similarity',
    definition:
      'إذا طابقت زاوية في مثلث زاوية في مثلث آخر وتناسب طولا الضلعين **الحاصرَين لهاتين الزاويتين**، فإن المثلثين متشابهان.',
    example: 'انتبه: إذا لم تكن الزاوية محصورة بين الضلعين المتناسبين فلا تضمن الحالة التشابه!',
  },
  {
    id: 'math-fc-u3-l2-04',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l2',
    sectionId: 'math-p3t1-u3-l2-s2',
    termAr: 'العمود على وتر المثلث القائم',
    termEn: 'Altitude to hypotenuse',
    definition:
      'في $\\triangle ABC$ القائم عند $B$، إذا كان $BD \\perp AC$ فإن $\\triangle ADB \\sim \\triangle BDC \\sim \\triangle ABC$.',
    example: 'ينتج مباشرةً: $BD^2 = AD \\times DC$ و$BC^2 = DC \\times AC$.',
  },
  {
    id: 'math-fc-u3-l2-05',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l2',
    sectionId: 'math-p3t1-u3-l2-s2',
    termAr: 'خاصية التعدي للتشابه',
    termEn: 'Transitivity of similarity',
    definition:
      'المثلثان المشابهان لمثلث ثالث متشابهان فيما بينهما: إذا كان $\\triangle_2 \\sim \\triangle_1$ و$\\triangle_3 \\sim \\triangle_1$ فإن $\\triangle_2 \\sim \\triangle_3$.',
    example: 'نستخدمها لإثبات تشابه مثلثَي القائم المقسومين بالعمود على الوتر.',
  },
  {
    id: 'math-fc-u3-l2-06',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l2',
    sectionId: 'math-p3t1-u3-l2-s2',
    termAr: 'قياس الارتفاعات بالظل والمرآة',
    termEn: 'Indirect measurement',
    definition:
      'تشكّل أشعة الشمس المتوازية أو انعكاس المرآة ($\\angle 1 = \\angle 2$) مثلثين قائمين متشابهين ($AA$) لحساب ارتفاعات لا يُمكِن قياسها مباشرة.',
    example: 'عصا $2$ م ظلها $1.2$ م ونخلة ظلها $3.6$ م $\\implies$ ارتفاع النخلة $= 6$ م.',
  },
  {
    id: 'math-fc-u3-l2-07',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l2',
    sectionId: 'math-p3t1-u3-l2-s2',
    termAr: 'علاقة القطع المتوازية الثلاث',
    termEn: 'Harmonic parallel segment',
    definition:
      'في الشكل الذي يتوازى فيه $KL \\parallel PQ \\parallel MN$ مع تقاطع القطرين عند $P$ تتحقق القاعدة $\\frac{1}{PQ} = \\frac{1}{KL} + \\frac{1}{MN}$.',
    example: 'إذا كان $KL = 15$ و$MN = 10$ فإن $\\frac{1}{PQ} = \\frac{1}{15} + \\frac{1}{10} = \\frac{1}{6} \\implies PQ = 6$ سم.',
  },
];

export const MATH_U3_L3_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'math-fc-u3-l3-01',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l3',
    sectionId: 'math-p3t1-u3-l3-s2',
    termAr: 'التمدد',
    termEn: 'Dilation',
    definition:
      'تحويل هندسي يُكبّر الشكل أو يُصغّره بنسبة موجبة ثابتة بالنسبة إلى نقطة ثابتة تُسمّى **مركز التمدد**، ويحافظ على قياسات الزوايا.',
    example: 'كل شكل وصورته بالتمدد متشابهان، وكل ضلع في الصورة يوازي نظيره في الأصل.',
  },
  {
    id: 'math-fc-u3-l3-02',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l3',
    sectionId: 'math-p3t1-u3-l3-s2',
    termAr: 'معامل التمدد (k)',
    termEn: 'Dilation factor',
    definition:
      'نسبة بُعد الصورة عن المركز $C$ إلى بُعد الأصل عن المركز $C$: $k = \\frac{CP\'}{CP}$ (أو طول ضلع الصورة على طول نظيره).',
    example: 'انتبه: نحسب المسافة الكلية $CP\'$ من المركز $C$ لا المسافة $PP\'$!',
  },
  {
    id: 'math-fc-u3-l3-03',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l3',
    sectionId: 'math-p3t1-u3-l3-s2',
    termAr: 'التكبير والتصغير',
    termEn: 'Enlargement & Reduction',
    definition:
      'إذا كان $k > 1$ يكون التمدد **تكبيرًا** (وتقع $P$ بين $C$ و$P\'$)؛ وإذا كان $0 < k < 1$ يكون **تصغيرًا** (وتقع $P\'$ بين $C$ و$P$).',
    example: 'النسبة $50\\% = 0.5$ تصغير، بينما $120\\% = 1.2$ و$\\frac{5}{4}$ تكبير.',
  },
  {
    id: 'math-fc-u3-l3-04',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l3',
    sectionId: 'math-p3t1-u3-l3-s2',
    termAr: 'قاعدة التمدد حول نقطة الأصل',
    termEn: 'Coordinate dilation rule',
    definition:
      'صورة النقطة $P(x, y)$ بتمدد مركزه نقطة الأصل $O(0, 0)$ ومعامله $k$ هي $P\'(kx, ky)$.',
    example: 'عند $k = 4$: صورة $(-1, 3)$ هي $(-4, 12)$ بالضرب في $4$ (وليس بالجمع!).',
  },
  {
    id: 'math-fc-u3-l3-05',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l3',
    sectionId: 'math-p3t1-u3-l3-s2',
    termAr: 'التمدد العكسي',
    termEn: 'Inverse dilation',
    definition:
      'إذا كانت $A\'$ صورة $A$ بتمدد معامله $k$، فإن $A$ صورة $A\'$ بتمدد نفس المركز ومعامله المقلوب $\\frac{1}{k}$.',
    example: 'لإيجاد الأصل $A$ من صورته $A\'(12, -6)$ بمعامل $\\frac{3}{2}$ نضرب في $\\frac{2}{3}$ فنحصل على $(8, -4)$.',
  },
  {
    id: 'math-fc-u3-l3-06',
    courseId: 'prep3-term1-math',
    unitId: 'math-p3t1-u3',
    lessonId: 'math-p3t1-u3-l3',
    sectionId: 'math-p3t1-u3-l3-s2',
    termAr: 'المساحة بعد التمدد',
    termEn: 'Area under dilation',
    definition:
      'إذا تمدد مضلع بمعامل $k$ فإن أطوال أضلاعه ومحيطه تتضاعف بالمعامل $k$، بينما **مساحته** تتضاعف بالمعامل $k^2$.',
    example: 'مستطيل بُعداه $x, y$ بتمدد $k = \\frac{1}{3}$ تصبح مساحته $\\frac{1}{9}xy$.',
  },
];

export const MATH_U3A_FLASHCARDS: FlashcardItem[] = [
  ...MATH_U3_L1_FLASHCARDS,
  ...MATH_U3_L2_FLASHCARDS,
  ...MATH_U3_L3_FLASHCARDS,
];
