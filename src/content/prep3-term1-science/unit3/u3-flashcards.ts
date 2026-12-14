import type { FlashcardItem } from '@/types/curriculum';

export const U3_LESSON1_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'sci-fc-u3-l1-01',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l1',
    sectionId: 'sci-p3t1-u3-l1-s2',
    termAr: 'الكروموسوم والجين والأليل',
    termEn: 'Chromosome, Gene & Allele',
    definition:
      'الكروموسومات تراكيب داخل النواة تحمل المعلومات الوراثية ($\\text{DNA}$ ملتف حول البروتينات)، والـ**جين** جزء من الـ$\\text{DNA}$ مسؤول عن صفة وراثية محددة، بينما **الأليلات** هي الأشكال المختلفة لنفس الجين.',
    example:
      'جين لون العين في الإنسان له أليل سائد للعيون البنية ($B$) وأليل متنحٍ للعيون الزرقاء ($b$).',
  },
  {
    id: 'sci-fc-u3-l1-02',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l1',
    sectionId: 'sci-p3t1-u3-l1-s2',
    termAr: 'السيادة التامة (السائد والمتنحي)',
    termEn: 'Complete Dominance (Dominant & Recessive)',
    definition:
      '**الأليل السائد** (حرف كبير مثل $B$) يظهر أثره دائمًا سواء وجد بنسختين ($BB$) أو بنسخة واحدة ($Bb$)؛ أما **الأليل المتنحي** (حرف صغير $b$) فلا يظهر أثره إلا عند غياب الأليل السائد ($bb$).',
    example:
      'الفرد ذو الطراز الجيني الهجين $Bb$ يظهر بلون العيون البنية لأن $B$ يسود سيادة تامة على $b$.',
  },
  {
    id: 'sci-fc-u3-l1-03',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l1',
    sectionId: 'sci-p3t1-u3-l1-s2',
    termAr: 'الطراز الجيني مقابل الطراز المظهري',
    termEn: 'Genotype vs Phenotype',
    definition:
      '**الطراز الجيني** هو التركيب الجيني المعبَّر عنه بالرموز ($BB$ نقي، $Bb$ هجين، $bb$ متنحي نقي)، بينما **الطراز المظهري** هو الصفة الظاهرة على الكائن الحي الناتجة عن تفاعل جيناته مع البيئة.',
    example:
      '$TT$ و$Tt$ طرازان جينيان مختلفان (نقي وهجين)، لكنهما يشتركان في نفس الطراز المظهري (ساق طويلة).',
  },
  {
    id: 'sci-fc-u3-l1-04',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l1',
    sectionId: 'sci-p3t1-u3-l1-s3',
    termAr: 'صفات نبات البسلة السبع عند مندل',
    termEn: 'Mendel’s 7 Pea Plant Traits',
    definition:
      'اختار جريجور مندل نبات البسلة لدراسة $7$ صفات متضادة واضحة منها: طول الساق (طويل سائد)، لون الزهرة (أرجواني سائد)، شكل البذرة (مستدير سائد)، لون القرن (أخضر سائد)، ولون البذرة (أصفر سائد).',
    example:
      'انتبه: اللون **الأخضر** سائد في **القرن** ومتنحٍ في **البذرة**، بينما اللون **الأصفر** سائد في **البذرة** ومتنحٍ في **القرن**!',
  },
  {
    id: 'sci-fc-u3-l1-05',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l1',
    sectionId: 'sci-p3t1-u3-l1-s4',
    termAr: 'قانون مندل الأول (انعزال العوامل) ومربع بانيت',
    termEn: 'Mendel’s First Law & Punnett Square',
    definition:
      'ينفصل عاملا الصفة الوراثية عند تكوين الأمشاج؛ فعند تزاوج فردين نقيين متضادين ($YY \\times yy$) يظهر $F_1$ بنسبة $100\\%$ سائد هجين ($Yy$)، وفي $F_2$ تنقسم الصفات بنسبة **$3 : 1$** ($75\\%$ سائد : $25\\%$ متنحي).',
    example:
      'مربع بانيت يسهّل تنظيم أمشاج الأبوين للتنبؤ بالتركيبات الجينية ونسبها، مثل $PP \\times pp$ أو $Tt \\times Tt$.',
  },
  {
    id: 'sci-fc-u3-l1-06',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l1',
    sectionId: 'sci-p3t1-u3-l1-s5',
    termAr: 'قانون مندل الثاني (التوزيع الحر المستقل)',
    termEn: 'Mendel’s Second Law (Independent Assortment)',
    definition:
      'عند تزاوج فردين يختلفان في صفتين نقيتين ($RRYY \\times rryy$) تورَّث كل صفة مستقلة عن الأخرى، فينتج الفرد الهجين $RrYy$ في $F_1$ أربعة أنواع من الأمشاج ($RY, Ry, rY, ry$) ويعطي $F_2$ نسبة **$9 : 3 : 3 : 1$**.',
    example:
      'في التزاوج $TtGg \\times TtGg$ تكون نسبة النباتات طويلة الساق خضراء القرون معًا تساوي $\\frac{9}{16}$.',
  },
  {
    id: 'sci-fc-u3-l1-07',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l1',
    sectionId: 'sci-p3t1-u3-l1-s6',
    termAr: 'الأمراض الوراثية المتنحية والمسح الجيني الشامل',
    termEn: 'Recessive Genetic Disorders & Genomic Screening',
    definition:
      'الأمراض المتنحية مثل **أنيميا البحر المتوسط** و**الجالاكتوزيميا** تظهر عند اجتماع أليلين متنحيين ($rr$)؛ وعند تزاوج حاملين ($Rr \\times Rr$) ينتج $25\\%$ سليم نقي ($RR$) و$50\\%$ حامل ($Rr$) و$25\\%$ مصاب ($rr$).',
    example:
      'يرفع زواج الأقارب احتمال التقاء الأليلات المتنحية؛ لذا يساعد **المسح الجيني الشامل** و**الإرشاد الوراثي** قبل الزواج في الوقاية المبكرة.',
  },
];

export const U3_LESSON2_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'sci-fc-u3-l2-01',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l2',
    sectionId: 'sci-p3t1-u3-l2-s2',
    termAr: 'الجماعة الحيوية ومنحنى النمو الأسّي',
    termEn: 'Biological Population & Exponential Growth',
    definition:
      '**الجماعة الحيوية** هي مجموعة أفراد النوع الواحد التي تعيش في منطقة جغرافية محددة في الوقت نفسه؛ وتبدأ في **مرحلة التكيف** ثم تدخل **النمو الأسّي** ($2^1 \\rightarrow 2^2 \\rightarrow 2^3 \\rightarrow 2^4$) عند توفر الموارد.',
    example:
      'مثال السناجب الحمراء في الغابة أو تضاعف عائلة الأرانب سريعًا في الأجيال الأولى قبل نفاد الغذاء.',
  },
  {
    id: 'sci-fc-u3-l2-02',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l2',
    sectionId: 'sci-p3t1-u3-l2-s2',
    termAr: 'المقاومة البيئية والسعة التحملية',
    termEn: 'Environmental Resistance & Carrying Capacity',
    definition:
      '**المقاومة البيئية** هي العوامل التي تحد من الزيادة اللانهائية كنفاد الموارد والتنافس والافتراس والأمراض، فـيتباطأ النمو ويستقر عند **السعة التحملية** (أقصى عدد تدعمه البيئة دون تدهور).',
    example:
      'تُحسب السعة التحملية بدقة في المحميات الطبيعية لضمان كفاية الغذاء والماء للحيوانات المحمية.',
  },
  {
    id: 'sci-fc-u3-l2-03',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l2',
    sectionId: 'sci-p3t1-u3-l2-s3',
    termAr: 'الانتخاب الطبيعي ($Natural\\ Selection$)',
    termEn: 'Natural Selection',
    definition:
      'عملية تبقى فيها الأفراد التي تمتلك صفات وراثية أكثر ملاءمة لبيئتها وتنجح في التكاثر ونقل جيناتها للجيل التالي بمعدل أكبر، وتحدث تدريجيًا عبر أجيال متعاقبة.',
    example:
      'الانتخاب الطبيعي **لا يمنح صفات جديدة** بل ينتقي الموجود؛ ففي جماعة من $100$ أرنب ($60$ سريعة و$40$ بطيئة) نجت $50$ سريعة مقابل $10$ بطيئة فارتفعت نسبة الأرانب السريعة.',
  },
  {
    id: 'sci-fc-u3-l2-04',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l2',
    sectionId: 'sci-p3t1-u3-l2-s4',
    termAr: 'الأشنات وفراش الفلفل قبل وبعد الثورة الصناعية',
    termEn: 'Lichens & Peppered Moths',
    definition:
      '**الأشنات** تكافل بين فطر وطحلب وحيد الخلية وتعمل مؤشرًا لنقاء الهواء؛ قبل الثورة الصناعية ساد الفراش الفاتح فوق الأشنات، وبعد الدخان والسخام ماتت الأشنات واسودّ اللحاء فساد الفراش الداكن.',
    example:
      'موت الأشنات بسبب التلوث غيّر لون لحاء الأشجار فقلب أفضلية التمويه لصالح الفراش الداكن.',
  },
  {
    id: 'sci-fc-u3-l2-05',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l2',
    sectionId: 'sci-p3t1-u3-l2-s5',
    termAr: 'الانتخاب الصناعي ($Artificial\\ Selection$)',
    termEn: 'Artificial Selection',
    definition:
      'تدخّل الإنسان لاختيار وتهجين أفراد تحمل صفات مرغوبة لإنتاج أجيال متميزة تلبي احتياجاته؛ ويحدث في **وقت أسرع** من الانتخاب الطبيعي لأنه موجّه لإرادة الإنسان.',
    example:
      'تهجين أبقار الحليب الوفير، وأبقار اللحوم، ودجاج البيض، وزيادة حجم وجودة الثمار الزراعية.',
  },
  {
    id: 'sci-fc-u3-l2-06',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l2',
    sectionId: 'sci-p3t1-u3-l2-s5',
    termAr: 'الوسائل الحديثة في الانتخاب الصناعي',
    termEn: 'Modern Selective Breeding Techniques',
    definition:
      'تطورت طرق الانتخاب الصناعي من التهجين التقليدي لتشمل تقنيات دقيقة حديثة مثل **حفظ الأجنة**، و**زراعة الأنسجة النباتية**، و**البنوك الوراثية** لحفظ البذور والأمشاج المتميزة.',
    example:
      'تسمح زراعة الأنسجة بإنتاج آلاف الشتلات المتطابقة الخالية من الأمراض من نبات واحد ممتاز.',
  },
  {
    id: 'sci-fc-u3-l2-07',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u3',
    lessonId: 'sci-p3t1-u3-l2',
    sectionId: 'sci-p3t1-u3-l2-s5',
    termAr: 'أثر الانتخاب الصناعي على التنوع الوراثي',
    termEn: 'Impact on Genetic Diversity',
    definition:
      'على عكس التنوع الطبيعي الواسع، **يقلل الانتخاب الصناعي التنوع الوراثي** لتركيزه على صفات وسلالات محدودة، مما يجعل السلالات المنتقاة أكثر عرضة للانهيار أمام الأمراض الجديدة والتغير المناخي.',
    example:
      'لهذا يحرص العلماء على صون السلالات البرية في البنوك الوراثية لتعويض ضعف التنوع في المزارع.',
  },
];

export const ALL_UNIT3_FLASHCARDS: FlashcardItem[] = [
  ...U3_LESSON1_FLASHCARDS,
  ...U3_LESSON2_FLASHCARDS,
];
