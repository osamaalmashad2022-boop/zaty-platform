import type { FlashcardItem } from '@/types/curriculum';

export const LESSON1_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'sci-fc-l1-01',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s2',
    termAr: 'التفاعل الكيميائي',
    termEn: 'Chemical Reaction',
    definition:
      'عملية يتم فيها كسر الروابط في جزيئات المواد المتفاعلة وتكوين روابط جديدة في جزيئات المواد الناتجة؛ مما يؤدي إلى تكوين مواد جديدة ذات خصائص مختلفة.',
    example:
      'تغيّر اللون أو الرائحة، تصاعد غاز، تكوّن راسب، أو انبعاث ضوء وحرارة عند احتراق $2\\text{Mg}_{(s)} + \\text{O}_{2(g)} \\xrightarrow{\\Delta} 2\\text{MgO}_{(s)}$.',
  },
  {
    id: 'sci-fc-l1-02',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s2',
    termAr: 'تفاعلات الاتحاد المباشر والانحلال الحراري',
    termEn: 'Direct Combination & Thermal Decomposition',
    definition:
      'في الاتحاد المباشر تتحد مادتان أو أكثر لتكوين مركب جديد ($A + B \\rightarrow AB$)، بينما في الانحلال الحراري يتفكك المركب بالحرارة إلى مكونات أبسط ($AB \\xrightarrow{\\Delta} A + B$).',
    example:
      'انحلال أكسيد الزئبق الأحمر: $2\\text{HgO}_{(s)} \\xrightarrow{\\Delta} 2\\text{Hg}_{(l)} + \\text{O}_{2(g)}\\uparrow$، وكربونات الكالسيوم: $\\text{CaCO}_{3(s)} \\xrightarrow{\\Delta} \\text{CaO}_{(s)} + \\text{CO}_{2(g)}\\uparrow$.',
  },
  {
    id: 'sci-fc-l1-03',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s3',
    termAr: 'تفاعلات الإحلال البسيط',
    termEn: 'Single Replacement Reactions',
    definition:
      'تفاعلات يحل فيها عنصر أكثر نشاطًا كيميائيًا محل عنصر آخر أقل نشاطًا في أحد مركباته وفق النمط العام $A + BC \\rightarrow AC + B$.',
    example:
      'إحلال الخارصين محل النحاس: $\\text{Zn}_{(s)} + \\text{CuSO}_{4(aq)} \\rightarrow \\text{ZnSO}_{4(aq)} + \\text{Cu}_{(s)}\\downarrow$.',
  },
  {
    id: 'sci-fc-l1-04',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s4',
    termAr: 'متسلسلة النشاط الكيميائي',
    termEn: 'Chemical Reactivity Series',
    definition:
      'ترتيب العناصر الفلزية ترتيبًا تنازليًا حسب درجة نشاطها الكيميائي من الأكثر نشاطًا ($\\text{K}$) إلى الأقل نشاطًا ($\\text{Au}$)، مع اتخاذ الهيدروجين ($\\text{H}$) مرجعًا للمقارنة.',
    example:
      'الفلزات التي تسبق $\\text{H}$ تحل محله في الأحماض المخففة والماء، بينما لا تتفاعل الفلزات التي تلي $\\text{H}$ (مثل $\\text{Cu}, \\text{Ag}, \\text{Au}$) مع الأحماض المخففة.',
  },
  {
    id: 'sci-fc-l1-05',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s5',
    termAr: 'تفاعلات الإحلال المزدوج والتعادل',
    termEn: 'Double Replacement & Neutralization',
    definition:
      'تفاعل يتم بين مركبين أيونيين (غالبًا في محلول مائي) تتبادل فيه الأيونات الموجبة (الكاتيونات) والأيونات السالبة (الأنيونات) مواضعها؛ ومن أهم صوره التعادل: حمض + قلوي $\\rightarrow$ ملح + ماء.',
    example:
      '$\\text{NaOH}_{(aq)} + \\text{HCl}_{(aq)} \\xrightarrow{\\text{dil.}} \\text{NaCl}_{(aq)} + \\text{H}_2\\text{O}_{(l)}$ (يتغيّر لون دليل اليونيفرسال إلى الأخضر عند نقطة التعادل).',
  },
  {
    id: 'sci-fc-l1-06',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s5',
    termAr: 'تفاعل الترسيب والكشف عن غاز $\\text{CO}_2$',
    termEn: 'Precipitation & Limewater Test',
    definition:
      'يتكون راسب صلب غير ذائب عند تبادل الأيونات مثل تفاعل $\\text{NaCl}$ مع محلول $\\text{AgNO}_3$ عديم اللون، أو عند إمرار غاز $\\text{CO}_2$ في ماء الجير الرائق.',
    example:
      '$\\text{NaCl}_{(aq)} + \\text{AgNO}_{3(aq)} \\rightarrow \\text{NaNO}_{3(aq)} + \\text{AgCl}_{(s)}\\downarrow$ (راسب أبيض يتحوّل للبنفسجي في الضوء)، وتعكّر ماء الجير لتكوّن راسب أبيض غير ذائب من $\\text{CaCO}_3\\downarrow$.',
  },
  {
    id: 'sci-fc-l1-07',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s6',
    termAr: 'الأكسدة والاختزال (المفهوم الإلكتروني)',
    termEn: 'Oxidation & Reduction (Electronic)',
    definition:
      'الأكسدة عملية كيميائية تفقد فيها الذرة أو الأيون إلكترونًا أو أكثر، والاختزال عملية كيميائية تكتسب فيها الذرة أو الأيون إلكترونًا أو أكثر؛ وهما عمليتان متلازمتان تحدثان معًا.',
    example:
      'الأكسدة: $\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-$، والاختزال: $\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$.',
  },
  {
    id: 'sci-fc-l1-08',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s6',
    termAr: 'العامل المؤكسد والعامل المختزل',
    termEn: 'Oxidizing & Reducing Agents',
    definition:
      'العامل المختزل هو المادة التي تفقد إلكترونًا أو أكثر (يحدث لها أكسدة)، بينما العامل المؤكسد هو المادة التي تكتسب إلكترونًا أو أكثر (يحدث لها اختزال).',
    example:
      'في التفاعل $\\text{Mg}_{(s)} + \\text{Br}_{2(l)} \\rightarrow \\text{MgBr}_{2(s)}$: المغنسيوم $\\text{Mg}$ عامل مختزل والبروم $\\text{Br}_2$ عامل مؤكسد.',
  },
];

export const LESSON2_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'sci-fc-l2-01',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l2',
    sectionId: 'sci-p3t1-u1-l2-s1',
    termAr: 'مثلث الاحتراق (مثلث النار)',
    termEn: 'Combustion Triangle',
    definition:
      'العناصر الثلاثة المشترط توافرها لحدوث عملية الاحتراق: المادة القابلة للاشتعال (الوقود)، وغاز الأكسجين ($\\text{O}_2$)، والطاقة الحرارية (مصدر الاشتعال).',
    example:
      'إذا غاب أحد أضلاع مثلث الاحتراق — كما عند خفض الحرارة بالماء — لا يبدأ الاحتراق أو ينطفئ اللهب.',
  },
  {
    id: 'sci-fc-l2-02',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l2',
    sectionId: 'sci-p3t1-u1-l2-s1',
    termAr: 'درجة الاشتعال وقابلية الاشتعال',
    termEn: 'Ignition Point & Flammability',
    definition:
      'درجة الاشتعال هي أقل درجة حرارة يجب أن تصل إليها المادة لتبدأ في الاشتعال وتستمر تلقائيًا، بينما قابلية الاشتعال تعبّر عن مدى سهولة وسرعة اشتعال المادة عند درجات الحرارة المحيطة.',
    example:
      'البنزين والكحول مواد ملتهبة تشتعل بسهولة وسرعة؛ بينما يظل الكوب الورقي المملوء بالماء دون درجة اشتعاله لامتصاص الماء للحرارة.',
  },
  {
    id: 'sci-fc-l2-03',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l2',
    sectionId: 'sci-p3t1-u1-l2-s2',
    termAr: 'الاحتراق التام مقابل الاحتراق غير التام',
    termEn: 'Complete vs Incomplete Combustion',
    definition:
      'يحدث الاحتراق التام عند توافر وفرة من $\\text{O}_2$ (لهب أزرق، ناتجه $\\text{CO}_2 + \\text{H}_2\\text{O}$ وطاقة حرارية أكبر)، بينما يحدث غير التام عند نقص $\\text{O}_2$ (لهب أصفر مدخن، وينتج $\\text{CO}$ السام أو السناج $\\text{C}$ وطاقة أقل).',
    example:
      'احتراق تام للميثان: $\\text{CH}_{4(g)} + 2\\text{O}_{2(g)} \\xrightarrow{\\Delta} \\text{CO}_{2(g)} + 2\\text{H}_2\\text{O}_{(v)} + \\text{heat}$.',
  },
  {
    id: 'sci-fc-l2-04',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l2',
    sectionId: 'sci-p3t1-u1-l2-s3',
    termAr: 'الكشف عن نواتج الاحتراق',
    termEn: 'Detecting Combustion Products',
    definition:
      'يُكشف عن بخار الماء $\\text{H}_2\\text{O}$ بتكثيفه وتحويل لون ورقة كلوريد الكوبالت اللامائي ($\\text{CoCl}_2$) من الأزرق الباهت إلى الوردي، وعن غاز $\\text{CO}_2$ بتعكير ماء الجير الرائق لتكوّن $\\text{CaCO}_3\\downarrow$.',
    example:
      '$\\text{Ca(OH)}_{2(aq)} + \\text{CO}_{2(g)} \\rightarrow \\text{CaCO}_{3(s)}\\downarrow + \\text{H}_2\\text{O}_{(l)}$.',
  },
  {
    id: 'sci-fc-l2-05',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l2',
    sectionId: 'sci-p3t1-u1-l2-s3',
    termAr: 'الأكاسيد الحمضية والقاعدية الملوّثة',
    termEn: 'Acidic & Basic Combustion Oxides',
    definition:
      'احتراق الفلزات كالمغنسيوم يُنتج أكاسيد قاعدية ($\\text{MgO}$) تزرّق دوار الشمس، بينما احتراق اللافلزات والشوائب يُنتج أكاسيد حامضية مثل $\\text{CO}_2$ و $\\text{SO}_2$ و $\\text{NO}_2$ تسبب الأمطار الحمضية.',
    example:
      'يتحوّل غاز $\\text{NO}$ عديم اللون في الهواء إلى $\\text{NO}_2$ البني المحمر ذي الرائحة النفاذة الذي يذوب في الماء مكونًا $\\text{HNO}_2$ و $\\text{HNO}_3$.',
  },
  {
    id: 'sci-fc-l2-06',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l2',
    sectionId: 'sci-p3t1-u1-l2-s4',
    termAr: 'السحابة السوداء',
    termEn: 'Black Cloud',
    definition:
      'دخان كثيف ينتج غالبًا عن الاحتراق غير التام لقش الأرز عند تكدّس كوماته ونقص $\\text{O}_2$ في نهاية موسم الحصاد (أكتوبر ونوفمبر)، محمّلًا بـ $\\text{CO}$ و $\\text{CO}_2$ والسناج $\\text{C}$.',
    example:
      'تُسبب السحابة السوداء انخفاض مدى الرؤية وصعوبة التنفس وتزايد حالات الربو والحساسية الصدرية.',
  },
  {
    id: 'sci-fc-l2-07',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l2',
    sectionId: 'sci-p3t1-u1-l2-s4',
    termAr: 'المحول الحفزي وأجهزة غسل الغازات الحمضية',
    termEn: 'Catalytic Converter & Acid Gas Scrubbers',
    definition:
      'تطبيقان تكنولوجيان للحد من التلوث: المحول الحفزي (علبة البيئة) يحوّل $\\text{CO}$ و $\\text{NO}_x$ في عادم السيارة إلى $\\text{CO}_2$ و $\\text{N}_2$، وأجهزة غسل الغازات تمرّر $\\text{SO}_2$ عبر رذاذ قلوي ليتعادل ويترسب كأملاح آمنة.',
    example:
      'الاعتماد على الغاز الطبيعي بدل الفحم الحجري يقلل انبعاثات $\\text{CO}_2$ و $\\text{SO}_x$ ودقائق الكربون.',
  },
];

export const LESSON3_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'sci-fc-l3-01',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l3',
    sectionId: 'sci-p3t1-u1-l3-s1',
    termAr: 'النيكوتين والقطران',
    termEn: 'Nicotine & Tar',
    definition:
      'النيكوتين مركب عضوي طبيعي قلوي التأثير يحتوي على $\\text{C}, \\text{H}, \\text{N}$ يتبخر بالحرارة ويسبب الإدمان، بينما القطران سائل لزج داكن ناتج عن احتراق السكريات والبروتينات والألياف يترسب في الرئتين.',
    example:
      'في تجربة الزجاجة والقطن، يتحوّل لون القطن الأبيض إلى البني الداكن نتيجة ترسّب نواتج احتراق التبغ والقطران بين أليافه.',
  },
  {
    id: 'sci-fc-l3-02',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l3',
    sectionId: 'sci-p3t1-u1-l3-s1',
    termAr: 'البولونيوم-210 والمعادن الثقيلة السامة',
    termEn: 'Polonium-210 & Toxic Heavy Metals',
    definition:
      'يحتوي التبغ على معادن ثقيلة سامة ($\\text{Cd}, \\text{Pb}, \\text{As}$) وعناصر مشعة أبرزها البولونيوم-210 الذي يتطاير ويُستنشق ويترسب في تفرعات الشُعب الهوائية مسببًا تلف $\\text{DNA}$ وخطر السرطان.',
    example:
      'تمر العناصر المشعة بـ ٤ مراحل: التطاير $\\leftarrow$ الاستنشاق $\\leftarrow$ التراكم الإشعاعي $\\leftarrow$ تبقّي الرماد الأبيض/الرمادي ($\\text{Ca}, \\text{K}$).',
  },
  {
    id: 'sci-fc-l3-03',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l3',
    sectionId: 'sci-p3t1-u1-l3-s2',
    termAr: 'مرض النفاخ الرئوي',
    termEn: 'Emphysema',
    definition:
      'مرض رئوي مزمن ينتج عن ترسب القطران اللزج على الجدر الداخلية للحويصلات الهوائية، فتفقد مرونتها وتتمزق وتتحول من أكياس صغيرة كثيرة إلى تجاويف كبيرة مترهلة تقلل مساحة سطح تبادل الغازات.',
    example:
      'يعاني المصاب بالنفاخ الرئوي من ضيق شديد ومزمن في التنفس ونقص كمية $\\text{O}_2$ الواصلة إلى الدم.',
  },
  {
    id: 'sci-fc-l3-04',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l3',
    sectionId: 'sci-p3t1-u1-l3-s2',
    termAr: 'تأثير أول أكسيد الكربون $\\text{CO}$ والنيكوتين على الدم',
    termEn: 'CO Hemoglobin Binding & Nicotine',
    definition:
      'يرتبط غاز $\\text{CO}$ بهيموجلوبين الدم أسرع بكثير من ارتباط $\\text{O}_2$ فتقل نسبة الأكسجين المحمولة في الدم، بينما يرفع النيكوتين ضربات القلب وضغط الدم ويضيق الأوعية الدموية مسببًا تصلب الشرايين.',
    example:
      'كما يؤثر التدخين سلبًا على الجهاز العصبي والتركيز لدى المراهقين والخصوبة والمناعة.',
  },
  {
    id: 'sci-fc-l3-05',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l3',
    sectionId: 'sci-p3t1-u1-l3-s3',
    termAr: 'التدخين الإلكتروني والتدخين السلبي',
    termEn: 'Vaping & Passive Smoking',
    definition:
      'التدخين الإلكتروني يسخّن سائلًا غنيًا بالنيكوتين ويطلق بخارًا محملًا بجزيئات دقيقة سامة من ملف التسخين (وليس بديلًا آمنًا)، والتدخين السلبي هو استنشاق غير المدخنين لدخان يحوي تركزات أعلى من الغازات السامة والمسرطنة لعدم مروره عبر الفلتر.',
    example:
      'غير المدخن المتعرض للتدخين السلبي معرّض لخطر الإصابة بنفس أمراض القلب والجهاز التنفسي.',
  },
  {
    id: 'sci-fc-l3-06',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u1',
    lessonId: 'sci-p3t1-u1-l3',
    sectionId: 'sci-p3t1-u1-l3-s3',
    termAr: 'الأضرار البيئية للتدخين وطرق الوقاية',
    termEn: 'Environmental Harm & Prevention',
    definition:
      'يطلق التدخين عشرات الملايين من الأطنان من $\\text{CO}_2$ (الاحتباس الحراري) وتريليونات من أعقاب السجائر الملوثة للتربة والمياه؛ وتبدأ الوقاية بقرار واعي يقول «لا» مع صحبة إيجابية ورياضة ووعي صحي.',
    example:
      'عند التعرض لضغوط لتجربة التدخين، اطلب المساعدة من أحد الوالدين أو المعلم وتجنب أماكن التدخين.',
  },
];

export const ALL_UNIT1_FLASHCARDS: FlashcardItem[] = [
  ...LESSON1_FLASHCARDS,
  ...LESSON2_FLASHCARDS,
  ...LESSON3_FLASHCARDS,
];
