import type { FlashcardItem } from '@/types/curriculum';

export const U2_LESSON1_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'sci-fc-u2-l1-01',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l1',
    sectionId: 'sci-p3t1-u2-l1-s2',
    termAr: 'التيار الكهربي والإلكترونات الحرة',
    termEn: 'Electric Current & Free Electrons',
    definition:
      'تدفق الشحنات الكهربية خلال المادة الموصلة نتيجة حركة الإلكترونات الحرة؛ ويُشترط لمروره وجود مصدر كهربي لدفع الشحنات وغلق الدائرة الكهربية.',
    example:
      'في تشبيه نظام الدراجة: البدال = المصدر الكهربي، والسلسلة = أسلاك التوصيل، والترس الخلفي = المقاومة (المصباح).',
  },
  {
    id: 'sci-fc-u2-l1-02',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l1',
    sectionId: 'sci-p3t1-u2-l1-s3',
    termAr: 'شدة التيار الكهربي والأمبير ($I = \\frac{Q}{t}$)',
    termEn: 'Electric Current Intensity & Ampere',
    definition:
      'كمية الشحنة الكهربية ($Q$ بالكولوم $\\text{C}$) التي تمر خلال مقطع الموصل في الثانية الواحدة ($t$ بالثانية $\\text{s}$)، وتُقاس بـ **الأمبير ($\\text{A}$)** المكافئ لـ $\\text{C/s}$ بجهاز **الأميتر** الموصل **على التوالي**.',
    example:
      'إذا مرّت شحنة مقدارها $30\\,\\text{C}$ خلال $15\\,\\text{s}$ فإن $I = \\frac{30}{15} = 2\\,\\text{A}$.',
  },
  {
    id: 'sci-fc-u2-l1-03',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l1',
    sectionId: 'sci-p3t1-u2-l1-s4',
    termAr: 'الاتجاه الفعلي مقابل الاتجاه الاصطلاحي للتيار',
    termEn: 'Electron Flow vs Conventional Current',
    definition:
      'تتحرك الإلكترونات الحرة فعليًا من القطب السالب ($-$) إلى الموجب ($+$)، بينما **الاتجاه الاصطلاحي** المعتمد في هذه الوحدة من القطب الموجب ($+$) الأعلى جهدًا إلى القطب السالب ($-$) الأقل جهدًا.',
    example:
      'كما ينساب الماء بين الإناءين $(X)$ و$(Y)$ من الضغط الأعلى للأقل، تتدفق الشحنات عند وجود فرق في الجهد وتقف عند تساوي الجهدين ($V_1 = V_2$).',
  },
  {
    id: 'sci-fc-u2-l1-04',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l1',
    sectionId: 'sci-p3t1-u2-l1-s4',
    termAr: 'فرق الجهد الكهربي والفولت ($V = \\frac{W}{Q}$)',
    termEn: 'Potential Difference & Volt',
    definition:
      'الشغل اللازم ($W$ بالجول $\\text{J}$) لنقل كمية من الشحنة الكهربية مقدارها كولوم واحد ($1\\,\\text{C}$) بين نقطتين، ويُقاس بـ **الفولت ($\\text{V}$)** المكافئ لـ $\\text{J/C}$ بجهاز **الفولتميتر** الموصل **على التوازي**.',
    example:
      'إذا بُذل شغل قدره $24\\,\\text{J}$ لنقل شحنة $2\\,\\text{C}$ بين نقطتين فإن $V = \\frac{24}{2} = 12\\,\\text{V}$.',
  },
  {
    id: 'sci-fc-u2-l1-05',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l1',
    sectionId: 'sci-p3t1-u2-l1-s5',
    termAr: 'القوة الدافعة الكهربية ($\\varepsilon$) ومصادر $\\text{DC}$ و$\\text{AC}$',
    termEn: 'Electromotive Force & DC/AC Sources',
    definition:
      'القوة الدافعة الكهربية ($\\varepsilon$) هي الشغل الكلي الذي يبذله المصدر لنقل $1\\,\\text{C}$ خلال الدائرة الكاملة (وتساوي $V$ بإهمال المقاومة الداخلية). الأعمدة والبطاريات مصادر تيار مستمر ($\\text{DC}$)، والمولد مصدر تيار متردد ($\\text{AC}$).',
    example:
      'يعطي العمود الجاف تيارًا مستمرًا ثابت الشدة وموحد الاتجاه، بينما يعطي المولد الكهربائي تيارًا مترددًا تتغير شدته واتجاهه مع الزمن.',
  },
  {
    id: 'sci-fc-u2-l1-06',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l1',
    sectionId: 'sci-p3t1-u2-l1-s5',
    termAr: 'توصيل الأعمدة على التوالي مقابل التوازي',
    termEn: 'Series vs Parallel Electric Cells',
    definition:
      'في **التوالي** (موجب بسالب) تزداد القوة الدافعة الكلية ($\\varepsilon_{\\text{كلي}} = N \\times \\varepsilon_{\\text{عمود}}$) كما في الكشاف اليدوي، وفي **التوازي** (الموجب معًا والسالب معًا) تبقى مساوية للعمود الواحد ($\\varepsilon_{\\text{كلي}} = \\varepsilon_{\\text{عمود}}$) كما في بعض أجهزة الشحن المتنقلة.',
    example:
      'ثلاثة أعمدة متماثلة ($1.5\\,\\text{V}$ لكل عمود) تعطي على التوالي $4.5\\,\\text{V}$، وعلى التوازي $1.5\\,\\text{V}$.',
  },
  {
    id: 'sci-fc-u2-l1-07',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l1',
    sectionId: 'sci-p3t1-u2-l1-s6',
    termAr: 'المقاومة الكهربية والريوستات المنزلق ($\\Omega$)',
    termEn: 'Electrical Resistance & Sliding Rheostat',
    definition:
      'المقاومة الكهربية ($R$) هي الممانعة التي تواجه الشحنات أثناء حركتها خلال الموصلات وتُقاس بـ **الأوم ($\\Omega$)** بجهاز **الأوميتر**؛ والريوستات مقاومة متغيرة تتحكم في التيار بتغيير طول السلك المدمج بالزالق.',
    example:
      'زيادة طول سلك الريوستات المار به التيار تزيد المقاومة فتقل شدة التيار (مثل مفتاح التحكم في صوت الراديو).',
  },
  {
    id: 'sci-fc-u2-l1-08',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l1',
    sectionId: 'sci-p3t1-u2-l1-s6',
    termAr: 'عوامل مقاومة الموصل ومصباح التنجستين',
    termEn: 'Resistance Factors & Tungsten Filament',
    definition:
      'تعتمد مقاومة الموصل عند ثبوت درجة الحرارة على **طول السلك** (طرديًا)، و**مساحة مقطعه / سُمكه** (عكسيًا)، و**نوع مادته** (المقاومة النوعية).',
    example:
      'فتيلة المصباح من التنجستين الرفيع الطويل لمقاومتها العالية (تولّد ضوءًا وحرارة)، بينما الأسلاك من النحاس السميك القصير لمقاومته الصغيرة.',
  },
];

export const U2_LESSON2_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'sci-fc-u2-l2-01',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l2',
    sectionId: 'sci-p3t1-u2-l2-s2',
    termAr: 'قانون أوم ($V = I \\times R$)',
    termEn: "Ohm's Law",
    definition:
      'تتناسب شدة التيار ($I$) المار في موصل (مقاومة ثابتة) تناسبًا طرديًا مع فرق الجهد ($V$) بين طرفيه عند ثبوت درجة الحرارة، وتُحسب المقاومة من الرسم البياني بالعلاقة $R = \\frac{V_2 - V_1}{I_2 - I_1}$.',
    example:
      'إذا مر تيار $2\\,\\text{A}$ عند جهد $10\\,\\text{V}$ و$4\\,\\text{A}$ عند $20\\,\\text{V}$ فإن $R = \\frac{20 - 10}{4 - 2} = 5\\,\\Omega$.',
  },
  {
    id: 'sci-fc-u2-l2-02',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l2',
    sectionId: 'sci-p3t1-u2-l2-s2',
    termAr: 'ضبط الريوستات في تجربة قانون أوم',
    termEn: "Rheostat Safety Setting in Ohm's Circuit",
    definition:
      'في دائرة تحقيق قانون أوم (جورج سيمون أوم 1789–1854) يُضبط الريوستات عند **أكبر قيمة له** أولًا للحصول على أقل شدة تيار ممكنة وحماية مكونات الدائرة من التلف.',
    example:
      'المتغير المستقل في التجربة هو فرق الجهد (بتحريك الريوستات)، والتابع هو شدة التيار، والثابت هو المقاومة الثابتة ودرجة الحرارة.',
  },
  {
    id: 'sci-fc-u2-l2-03',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l2',
    sectionId: 'sci-p3t1-u2-l2-s3',
    termAr: 'توصيل المقاومات المتماثلة على التوالي ($R\' = N \\times R$)',
    termEn: 'Identical Resistors in Series',
    definition:
      'مسار واحد متصل يمر فيه نفس التيار ويتوزع عليه فرق الجهد بالتساوي، وتكون المقاومة المكافئة أكبر من قيمة المقاومة الواحدة ($R\' = N \\times R$) للحصول على مقاومة كبيرة.',
    example:
      'ثلاث مقاومات متماثلة في دائرة جهدها $12\\,\\text{V}$ وتيارها $2\\,\\text{A}$: $R\' = \\frac{12}{2} = 6\\,\\Omega \\Rightarrow R = \\frac{6}{3} = 2\\,\\Omega$.',
  },
  {
    id: 'sci-fc-u2-l2-04',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l2',
    sectionId: 'sci-p3t1-u2-l2-s3',
    termAr: 'توصيل المقاومات المتماثلة على التوازي ($R\' = \\frac{R}{N}$)',
    termEn: 'Identical Resistors in Parallel',
    definition:
      'مسارات متفرعة يتوزع عليها التيار بالتساوي ويتساوى عبرها فرق الجهد، وتكون المقاومة المكافئة أقل من قيمة المقاومة الواحدة ($R\' = \\frac{R}{N}$) للحصول على مقاومة صغيرة.',
    example:
      'تُوصّل المصابيح والأجهزة المنزلية على التوازي لتشغيل كل جهاز بمفرده، وإذا تلف أحدها تستمر البقية في العمل.',
  },
  {
    id: 'sci-fc-u2-l2-05',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l2',
    sectionId: 'sci-p3t1-u2-l2-s3',
    termAr: 'منظم ضربات القلب ($\\text{Pacemaker}$)',
    termEn: 'Cardiac Pacemaker',
    definition:
      'تطبيق طبي يعتمد على الدوائر الكهربائية الدقيقة؛ يُزرع تحت الجلد ويضم بطارية وشريحة ذكية وأسلاكًا تصل إلى الأذين والبطين الأيمنين لتنظيم ضربات القلب.',
    example:
      'يرسل نبضات كهربائية منتظمة للقلب للحفاظ على إيقاع الضربات الطبيعي.',
  },
  {
    id: 'sci-fc-u2-l2-06',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l2',
    sectionId: 'sci-p3t1-u2-l2-s4',
    termAr: 'القدرة الكهربية والوات ($P = \\frac{E}{t}$)',
    termEn: 'Electric Power & Watt',
    definition:
      'معدل استهلاك الجهاز للطاقة الكهربية (الطاقة المستهلكة في الثانية الواحدة)، وتُقاس بـ **الوات ($\\text{W}$)** المكافئ لـ جول / ثانية ($\\text{J/s}$)، وتُحسب الطاقة بالعلاقة $E = P \\times t$.',
    example:
      'مصباح $\\text{LED}$ قدرته $9\\,\\text{W}$ يستهلك طاقة مقدارها $9\\,\\text{J}$ كل ثانية.',
  },
  {
    id: 'sci-fc-u2-l2-07',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l2',
    sectionId: 'sci-p3t1-u2-l2-s4',
    termAr: 'بطاقة كفاءة الطاقة والكيلووات.ساعة ($\\text{kW.h}$)',
    termEn: 'Energy Efficiency Label & kW.h',
    definition:
      'يشير السهم الأخضر $A$ في بطاقة كفاءة الطاقة لأعلى كفاءة وأقل استهلاك؛ ويُقاس استهلاك المنازل بـ $\\text{kW.h}$ لأن الجول صغير جدًا، حيث $1\\,\\text{kW.h} = 3.6 \\times 10^6\\,\\text{J}$.',
    example:
      'مصباح $\\text{LED}$ بقدرة $12\\,\\text{W}$ أقل استهلاكًا وتكلفة من مصباح $\\text{CFL}$ بقدرة $20\\,\\text{W}$ لنفس زمن التشغيل.',
  },
  {
    id: 'sci-fc-u2-l2-08',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l2',
    sectionId: 'sci-p3t1-u2-l2-s5',
    termAr: 'احتياطات الأمن والسلامة الكهربائية الخمسة',
    termEn: 'Electrical Safety Precautions',
    definition:
      'تجنّب التحميل الزائد على مقبس واحد، العزل الجيد للأسلاك، جفاف الأيدي والأدوات عند التعامل مع الكهرباء، فصل المصدر قبل أي تعديل في الدائرة، وعدم استخدام كهرباء المنزل في تجارب الوحدة.',
    example:
      'تعد الأجهزة الحرارية والتكييف والمكواة والمدفأة ($1$–$2.5\\,\\text{kW}$) الأعلى استهلاكًا؛ لذا لا تُشغّل معًا على مقبس واحد.',
  },
];

export const U2_LESSON3_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'sci-fc-u2-l3-01',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l3',
    sectionId: 'sci-p3t1-u2-l3-s2',
    termAr: 'تجربة أورستد والتأثير المغناطيسي للتيار',
    termEn: "Oersted's Experiment & Magnetic Effect",
    definition:
      'عند وضع سلك نحاسي معزول فوق وبموازاة إبرة بوصلة وغلق الدائرة، تنحرف إبرة البوصلة؛ مما يثبت أن مرور التيار الكهربي في موصل ينتج حوله **مجالًا مغناطيسيًا**.',
    example:
      'أثبت هانز أورستد وجود علاقة مباشرة بين الكهرباء والمغناطيسية، وعند فتح الدائرة تعود البوصلة لوضعها الأصلي.',
  },
  {
    id: 'sci-fc-u2-l3-02',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l3',
    sectionId: 'sci-p3t1-u2-l3-s2',
    termAr: 'المغناطيس الكهربي والحديد المطاوع',
    termEn: 'Electromagnet & Soft Iron Core',
    definition:
      'مغناطيس **مؤقت** يتكون من سلك نحاسي معزول ملفوف حول **قلب من الحديد المطاوع** (لسهولة اكتسابه وفقدانه للمغنطة)، وتزداد قوته بزيادة عدد اللفات وشدة التيار ووجود قلب الحديد المطاوع.',
    example:
      'يُستخدم في ونش ساحات الخردة الحديدية، وفصل النفايات المعدنية لإعادة التدوير، والجرس الكهربائي.',
  },
  {
    id: 'sci-fc-u2-l3-03',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l3',
    sectionId: 'sci-p3t1-u2-l3-s3',
    termAr: 'القوة المغناطيسية على موصل مستقيم',
    termEn: 'Magnetic Force on a Current-Carrying Wire',
    definition:
      'يتأثر السلك المستقيم الحامل للتيار الموضوع **عموديًا** على مجال مغناطيسي (بين قطبي مغناطيس حرف $\\text{U}$) بقوة مغناطيسية تدفعه للحركة، وينعكس اتجاه حركته بعكس اتجاه التيار أو المجال.',
    example:
      'عند عكس قطبي العمود الكهربي في التجربة ينعكس اتجاه حركة السلك فورًا فوق القضيبين النحاسيين.',
  },
  {
    id: 'sci-fc-u2-l3-04',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l3',
    sectionId: 'sci-p3t1-u2-l3-s4',
    termAr: 'تركيب المحرك الكهربائي البسيط (الموتور)',
    termEn: 'Simple DC Motor Structure',
    definition:
      'جهاز يحوّل الطاقة **الكهربية إلى طاقة ميكانيكية (حركية)**، ويتركب من ملف نحاسي معزول ($ABCD$) بين قطبي مغناطيس حرف $\\text{U}$، وأسطوانة معدنية مشقوقة لنصفين معزولين، و**فرشتين من الجرافيت**، وبطارية.',
    example:
      'يدخل الموتور في الخلاط والمروحة والغسالة والسيارات الكهربائية والمترو والمثقاب والمفك الكهربائي.',
  },
  {
    id: 'sci-fc-u2-l3-05',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l3',
    sectionId: 'sci-p3t1-u2-l3-s4',
    termAr: 'عزم الازدواج ($\\text{Torque}$) وعكس دوران الموتور',
    termEn: 'Torque & Reversing Motor Rotation',
    definition:
      'تنشأ على ضلعي الملف ($AB, CD$) **قوتان متساويتان في المقدار متضادتان في الاتجاه وتختلفان في خط العمل** فيدور الملف؛ ويزداد بزيادة شدة التيار وعدد اللفات ومساحة وجه الملف وشدة المجال المغناطيسي.',
    example:
      'لعكس دوران الموتور نعكس اتجاه التيار (قطبي البطارية) **أو** نعكس قطبي المغناطيس ($N, S$) وليس كليهما معًا.',
  },
  {
    id: 'sci-fc-u2-l3-06',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l3',
    sectionId: 'sci-p3t1-u2-l3-s5',
    termAr: 'المولد الكهربائي (الدينامو) وفكرة عمله',
    termEn: 'Electric Generator (Dynamo)',
    definition:
      'جهاز يحوّل الطاقة **الميكانيكية (الحركية) إلى طاقة كهربية** عند دوران الملف بين قطبي مغناطيس وقطعه **خطوط المجال المغناطيسي** فتتولد قوة دافعة كهربية يزداد تيارها بزيادة **سرعة الدوران**.',
    example:
      'دينامو الدراجة يشغّل المصباح بالاحتكاك مع الإطار دون بطاريات، وتوربينات محطات التوليد تدار بالماء أو البخار أو الرياح.',
  },
  {
    id: 'sci-fc-u2-l3-07',
    courseId: 'prep3-term1-science',
    unitId: 'sci-p3t1-u2',
    lessonId: 'sci-p3t1-u2-l3',
    sectionId: 'sci-p3t1-u2-l3-s5',
    termAr: 'التيار المتردد ($\\text{AC}$) مقابل موحد الاتجاه',
    termEn: 'Alternating Current vs Unidirectional Current',
    definition:
      'المولد ذو الأسطوانة المشقوقة لنصفين يعطي تيارًا **موحد الاتجاه**، أما مولدات محطات التوليد فتعطي تيارًا **مترددًا ($\\text{AC}$)** يتميز بإمكانية **نقله لمسافات بعيدة دون فقد يُذكر** وإمكانية **تحويله إلى تيار مستمر**.',
    example:
      'تعمل شبكات المنازل ومولدات الطوارئ في المستشفيات والمصانع بالتيار المتردد ($\\text{AC}$).',
  },
];

export const ALL_UNIT2_FLASHCARDS: FlashcardItem[] = [
  ...U2_LESSON1_FLASHCARDS,
  ...U2_LESSON2_FLASHCARDS,
  ...U2_LESSON3_FLASHCARDS,
];
