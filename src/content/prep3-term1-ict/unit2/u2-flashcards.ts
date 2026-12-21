import type { FlashcardItem } from '@/types/curriculum';

export const ICT_U2_L1_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'ict-fc-u2-l1-01',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l1',
    sectionId: 'ict-p3t1-u2-l1-s1',
    termAr: 'البرمجة التقليدية القائمة على القواعد',
    termEn: 'Rule-Based Programming',
    definition:
      'مجموعة تعليمات وقواعد ثابتة يكتبها المبرمج خطوة بخطوة وتُنفَّذ دائمًا بنفس الطريقة لإعطاء نفس النتيجة دون تعلّم من البيانات.',
    example: 'الآلة الحاسبة التي تجمع رقمين مثل print(5 + 3) فتطبع 8 في كل مرة.',
  },
  {
    id: 'ict-fc-u2-l1-02',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l1',
    sectionId: 'ict-p3t1-u2-l1-s1',
    termAr: 'نموذج الذكاء الاصطناعي (التعلّم الآلي)',
    termEn: 'AI Model / Machine Learning',
    definition:
      'نظام يحلّل البيانات التاريخية ليكتشف الأنماط بنفسه دون كتابة كل قاعدة يدويًا، ويستخدم ما تعلّمه للتنبؤ بنتائج جديدة.',
    example: 'نظام يتوقع درجة المتعلم بناءً على بيانات ساعات المذاكرة السابقة.',
  },
  {
    id: 'ict-fc-u2-l1-03',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l1',
    sectionId: 'ict-p3t1-u2-l1-s2',
    termAr: 'التنبؤ',
    termEn: 'Prediction',
    definition:
      'توقّع قيمة غير معروفة في المستقبل اعتمادًا على ركنين: بيانات سابقة (تاريخية) ووجود نمط متكرر بينها.',
    example: 'توقع درجة اختبار الغد اعتمادًا على سجلات درجات الشهور الماضية.',
  },
  {
    id: 'ict-fc-u2-l1-04',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l1',
    sectionId: 'ict-p3t1-u2-l1-s2',
    termAr: 'البيانات السابقة (التاريخية)',
    termEn: 'Historical Data',
    definition:
      'معلومات قديمة حدثت بالفعل ويمكن تحليلها لاكتشاف ما كان يحدث واستخدامه في التنبؤ بالمستقبل.',
    example: 'درجات الشهور الماضية، أو أسعار الذهب في الأيام السابقة، أو بيانات الطقس السابقة.',
  },
  {
    id: 'ict-fc-u2-l1-05',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l1',
    sectionId: 'ict-p3t1-u2-l1-s2',
    termAr: 'النمط',
    termEn: 'Pattern',
    definition:
      'قانون أو علاقة متكررة وواضحة تربط بين البيانات وتمكّن النموذج من توقّع القيم الجديدة.',
    example: 'كلما زادت ساعات المذاكرة زادت الدرجة، وكلما ارتفعت الحرارة زاد استهلاك الكهرباء.',
  },
  {
    id: 'ict-fc-u2-l1-06',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l1',
    sectionId: 'ict-p3t1-u2-l1-s3',
    termAr: 'النموذج الخطي',
    termEn: 'Linear Model',
    definition:
      'أبسط النماذج الرياضية في الذكاء الاصطناعي، ويربط المدخل x بالمخرج المتوقّع y عبر المعادلة y = w * x + b.',
    example: 'المعادلة y = 10x + 40 تتنبأ بالدرجة عند أي عدد من ساعات المذاكرة x.',
  },
  {
    id: 'ict-fc-u2-l1-07',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l1',
    sectionId: 'ict-p3t1-u2-l1-s3',
    termAr: 'الوزن / مقدار التأثير (w)',
    termEn: 'Weight (w)',
    definition:
      'مقدار الزيادة أو التغيّر في الناتج المتوقّع y لكل زيادة مقدارها وحدة واحدة في المدخل x.',
    example: 'في المعادلة y = 10x + 40 تعني w = 10 أن كل ساعة مذاكرة إضافية تزيد الدرجة 10 درجات.',
  },
  {
    id: 'ict-fc-u2-l1-08',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l1',
    sectionId: 'ict-p3t1-u2-l1-s3',
    termAr: 'الانحياز / القيمة الثابتة (b)',
    termEn: 'Bias (b)',
    definition:
      'القيمة المبدئية التي يحصل عليها النموذج عندما يكون المدخل صفرًا (x = 0)، مثل درجات الحضور والمشاركة.',
    example: 'في المعادلة y = 10x + 40 عندما x = 0 تكون الدرجة المتوقعة y = 40.',
  },
  {
    id: 'ict-fc-u2-l1-09',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l1',
    sectionId: 'ict-p3t1-u2-l1-s4',
    termAr: 'دالة التنبؤ predict_grade(x)',
    termEn: 'Prediction Function in Python',
    definition:
      'دالة Python تستقبل عدد الساعات x وتطبق المعادلة y = w * x + b ثم تعيد النتيجة عبر return y.',
    example: 'عند w = 5 وb = 10 فإن استدعاء predict_grade(3) يعيد 25.',
  },
];

export const ICT_U2_L2_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'ict-fc-u2-l2-01',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l2',
    sectionId: 'ict-p3t1-u2-l2-s1',
    termAr: 'معلومات التعريف الشخصية (PII)',
    termEn: 'Personally Identifiable Information',
    definition:
      'البيانات التي تحدّد هويتك مباشرة ولا يجوز مشاركتها مع تطبيقات الذكاء الاصطناعي باعتبار أي نص تكتبه «منشورًا عامًا».',
    example: 'الاسم الكامل، عنوان المنزل، رقم الهاتف، واسم المدرسة.',
  },
  {
    id: 'ict-fc-u2-l2-02',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l2',
    sectionId: 'ict-p3t1-u2-l2-s1',
    termAr: 'الأسرار العائلية وكلمات المرور',
    termEn: 'Family Secrets & Passwords',
    definition:
      'تفاصيل الأسرة الخاصة والصور الشخصية وكلمات المرور التي قد تُسجَّل أو تُسرَّب عند إدخالها لأدوات غير موثوقة.',
    example: 'لا تطلب أبدًا من تطبيق ذكاء اصطناعي حفظ أو تنظيم كلمات مرورك.',
  },
  {
    id: 'ict-fc-u2-l2-03',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l2',
    sectionId: 'ict-p3t1-u2-l2-s2',
    termAr: 'شروط الاستخدام (TOS)',
    termEn: 'Terms of Service',
    definition:
      'القواعد التي تنظّم استخدام تطبيقات مثل ChatGPT وGemini وتشمل المرحلة العمرية، وحماية الملكية الفكرية، وحق الحذف.',
    example: 'مراجعة شرط العمر الأدنى (عادةً 13 سنة فأكثر) قبل إنشاء الحساب.',
  },
  {
    id: 'ict-fc-u2-l2-04',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l2',
    sectionId: 'ict-p3t1-u2-l2-s2',
    termAr: 'الشرط العمري لاستخدام أدوات AI',
    termEn: 'Age Requirement',
    definition:
      'الحد الأدنى للعمر المطلوب في شروط معظم تطبيقات الذكاء الاصطناعي لحماية القُصّر وخصوصيتهم.',
    example: 'تشترط معظم الأدوات عمر 13 سنة على الأقل للاستخدام الآمن.',
  },
  {
    id: 'ict-fc-u2-l2-05',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l2',
    sectionId: 'ict-p3t1-u2-l2-s2',
    termAr: 'حق الحذف',
    termEn: 'Right to Delete / Clear Data',
    definition:
      'توافر خيار داخل إعدادات الخصوصية لحذف سجل المحادثات والبيانات نهائيًا من خوادم التطبيق.',
    example: 'استخدام خيار Clear Data أو Privacy Settings لحذف المحادثات السابقة.',
  },
  {
    id: 'ict-fc-u2-l2-06',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l2',
    sectionId: 'ict-p3t1-u2-l2-s2',
    termAr: 'ملكية المحتوى الرقمي المولّد',
    termEn: 'Intellectual Property of AI Content',
    definition:
      'التحقق من شروط التطبيق لمعرفة من يمتلك حقوق النص أو الصورة المُنشأة عادةً (غالبًا المستخدم الذي صمّمها).',
    example: 'قراءة بند الملكية قبل نشر صورة مصمّمة عبر تطبيق ذكاء اصطناعي.',
  },
  {
    id: 'ict-fc-u2-l2-07',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l2',
    sectionId: 'ict-p3t1-u2-l2-s3',
    termAr: 'قاعدة «المصادر الثلاثة»',
    termEn: 'The Three Sources Rule',
    definition:
      'التحقق من المعلومة عبر ثلاثة مصادر مختلفة: (١) الذكاء الاصطناعي للأفكار الأولية، (٢) محرك بحث/موسوعة موثوقة، (٣) كتاب أو رأي خبير.',
    example: 'طلب روابط مراجع من الأداة وفحصها في موقع حكومي ثم مطابقتها بكتاب دراسي.',
  },
  {
    id: 'ict-fc-u2-l2-08',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l2',
    sectionId: 'ict-p3t1-u2-l2-s3',
    termAr: 'الشفافية ومنع الانتحال',
    termEn: 'Transparency & Avoiding Plagiarism',
    definition:
      'توثيق الاستعانة بأداة الذكاء الاصطناعي في الهامش أو قائمة المراجع لتجنّب السرقة الأدبية غير المقصودة.',
    example: 'كتابة: «تم استخدام ChatGPT في الحصول على هذه المعلومات» في هوامش البحث.',
  },
];

export const ICT_U2_L3_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'ict-fc-u2-l3-01',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l3',
    sectionId: 'ict-p3t1-u2-l3-s1',
    termAr: 'الألعاب الإلكترونية',
    termEn: 'Electronic / Video Games',
    definition:
      'برامج أو تطبيقات رقمية تفاعلية تُصمّم للترفيه أو التعليم أو التدريب على الحاسب والهواتف ومنصات الألعاب (PlayStation, Xbox, Nintendo).',
    example: 'الألعاب التعليمية لتنمية اللغات والرياضيات، وألعاب المحاكاة لقيادة الطائرات.',
  },
  {
    id: 'ict-fc-u2-l3-02',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l3',
    sectionId: 'ict-p3t1-u2-l3-s1',
    termAr: 'الألعاب الاستراتيجية والجماعية',
    termEn: 'Strategy & Multiplayer Games',
    definition:
      'الاستراتيجية تعلّم التخطيط والتفكير البديل واتخاذ القرار، والجماعية غير العنيفة تعزّز التعاون والتواصل وتوزيع الأدوار.',
    example: 'بناء خطة لإدارة الموارد أو التعاون مع فريق لتحقيق هدف مشترك.',
  },
  {
    id: 'ict-fc-u2-l3-03',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l3',
    sectionId: 'ict-p3t1-u2-l3-s2',
    termAr: 'الحيل النفسية (الأنماط المظلمة)',
    termEn: 'Dark Patterns',
    definition:
      'أساليب تصميمية ونفسية خفية تستخدمها بعض الألعاب لإبقاء المتعلم أو الطفل مدمنًا على اللعب لأطول وقت ممكن.',
    example: 'إشعارات متكررة ومكافآت يومية تمنع إغلاق اللعبة في الوقت المحدد.',
  },
  {
    id: 'ict-fc-u2-l3-04',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l3',
    sectionId: 'ict-p3t1-u2-l3-s2',
    termAr: 'الدفع مقابل الفوز',
    termEn: 'Pay to Win',
    definition:
      'آلية تتيح للاعب شراء عناصر أو قدرات بأموال حقيقية للتفوّق غير العادل، وتضر بالأطفال ماديًا ونفسيًا.',
    example: 'حظر الألعاب المعتمدة على الدفع مقابل الفوز ضمن التوصيات العالمية.',
  },
  {
    id: 'ict-fc-u2-l3-05',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l3',
    sectionId: 'ict-p3t1-u2-l3-s2',
    termAr: 'صناديق الغنائم',
    termEn: 'Loot Boxes',
    definition:
      'مشتريات رقمية بمحتوى عشوائي مجهول تُشبه القمار القانوني وتستنزف أموال اللاعبين ووقتهم.',
    example: 'دفع نقود لفتح صندوق لا تعلم إن كان يحتوي على مكافأة نادرة أم لا.',
  },
  {
    id: 'ict-fc-u2-l3-06',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l3',
    sectionId: 'ict-p3t1-u2-l3-s2',
    termAr: 'الخوف من فوات الفرصة (FOMO)',
    termEn: 'Fear Of Missing Out',
    definition:
      'حيلة نفسية وتسويقية تدفع اللاعب للبقاء متصلًا أو الشراء فورًا خوفًا من ضياع عرض أو موسم محدود الوقت.',
    example: 'عدّاد تنازلي يقول: «العرض ينتهي بعد 10 دقائق فقط!».',
  },
  {
    id: 'ict-fc-u2-l3-07',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l3',
    sectionId: 'ict-p3t1-u2-l3-s3',
    termAr: 'الحدود العالمية لوقت اللعب',
    termEn: 'Global Playtime Limits',
    definition:
      'توصيات للأعمار أقل من 18 سنة بتحديد اللعب بساعة واحدة في عطلة نهاية الأسبوع وبحد أقصى 3 ساعات أسبوعيًا، مع منع اللعب في المدرسة.',
    example: 'الاتفاق الأسري على جدول زمني واضح وممارسة بدائل مثل الرياضة والقراءة.',
  },
  {
    id: 'ict-fc-u2-l3-08',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l3',
    sectionId: 'ict-p3t1-u2-l3-s3',
    termAr: 'أدوات الرقابة الأبوية',
    termEn: 'Parental Controls',
    definition:
      'تطبيقات مثل Google Family Link وApple Screen Time تساعد الأسرة على فصل اللعبة عند انتهاء الوقت ومراقبة المحتوى.',
    example: 'ضبط حد زمني يومي ومراجعة تقارير استخدام التطبيقات أسبوعيًا.',
  },
];

export const ICT_U2_L4_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'ict-fc-u2-l4-01',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l4',
    sectionId: 'ict-p3t1-u2-l4-s1',
    termAr: 'التزييف العميق',
    termEn: 'Deepfake',
    definition:
      'استخدام الذكاء الاصطناعي لإنشاء صور أو فيديوهات أو أصوات مزيفة تبدو حقيقية جدًا يصعب تمييزها للوهلة الأولى.',
    example: 'فيديو لشخص مشهور يقول كلامًا لم يقله في الحقيقة.',
  },
  {
    id: 'ict-fc-u2-l4-02',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l4',
    sectionId: 'ict-p3t1-u2-l4-s1',
    termAr: 'الشبكات التوليدية التنافسية (GANs)',
    termEn: 'Generative Adversarial Networks',
    definition:
      'تقنية ذكاء اصطناعي مكوّنة من جزئين متنافسين: المولّد (Generator) والمميّز (Discriminator) يتطوران آلاف المرات في ثوانٍ.',
    example: 'تشبيه المزوّر الذي يقلّد الصورة والمحقق الذي يكتشف التزوير.',
  },
  {
    id: 'ict-fc-u2-l4-03',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l4',
    sectionId: 'ict-p3t1-u2-l4-s1',
    termAr: 'المولّد (Generator)',
    termEn: 'Generator',
    definition:
      'الجزء الأول في شبكات GANs؛ ينشئ بيانات أو صورًا مزيفة ويحسّنها باستمرار لتبدو حقيقية قدر الإمكان.',
    example: 'يؤدي دور «المزوّر» في تشبيه الكتاب الرسمي.',
  },
  {
    id: 'ict-fc-u2-l4-04',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l4',
    sectionId: 'ict-p3t1-u2-l4-s1',
    termAr: 'المميّز (Discriminator)',
    termEn: 'Discriminator',
    definition:
      'الجزء الثاني في شبكات GANs؛ يفحص البيانات ليحاول اكتشاف هل هي حقيقية أم مزيفة.',
    example: 'يؤدي دور «المحقق» الذي يجبر المولّد على تحسين واقعيته.',
  },
  {
    id: 'ict-fc-u2-l4-05',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l4',
    sectionId: 'ict-p3t1-u2-l4-s2',
    termAr: 'علامات كشف التزييف بالعين',
    termEn: 'Visual & Audio Deepfake Cues',
    definition:
      'خمس علامات رئيسية: رمش العين غير الطبيعي، عدم تناسق إضاءة وظلال الوجه، عدم تطابق الصوت مع حركة الشفاه، ضبابية الحواف أثناء الحركة، وخلفية مشوهة.',
    example: 'ملاحظة تأخر حركة الفم عن نطق الكلمات في فيديو مشكوك فيه.',
  },
  {
    id: 'ict-fc-u2-l4-06',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l4',
    sectionId: 'ict-p3t1-u2-l4-s3',
    termAr: 'أدوات كشف التزييف العميق',
    termEn: 'Deepfake Detection Tools',
    definition:
      'تطبيقات تستخدم الذكاء الاصطناعي لتحليل الفيديو أو الصورة واكتشاف التغييرات غير الطبيعية تلقائيًا.',
    example:
      'Deepware Scanner، Sensity AI، Hive Moderation، In VID، وMicrosoft Video Authenticator.',
  },
  {
    id: 'ict-fc-u2-l4-07',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l4',
    sectionId: 'ict-p3t1-u2-l4-s3',
    termAr: 'مخاطر التزييف العميق',
    termEn: 'Deepfake Risks',
    definition:
      'نشر أخبار كاذبة، وتشويه سمعة الأشخاص، والاحتيال الإلكتروني وانتحال الشخصيات، والتأثير السلبي على المجتمع.',
    example: 'فيديو مزيف يروّج لشائعة مالية أو يشوّه سمعة شخص حقيقي.',
  },
  {
    id: 'ict-fc-u2-l4-08',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u2',
    lessonId: 'ict-p3t1-u2-l4',
    sectionId: 'ict-p3t1-u2-l4-s4',
    termAr: 'مسؤولية المتعلم الواعي',
    termEn: 'Responsible Digital Citizenship',
    definition:
      'التحلي بالتفكير الناقد، وعدم تصديق كل ما يُرى على الإنترنت، والتحقق من المصدر وأدوات الكشف، والامتناع التام عن مشاركة أي محتوى قد يكون مزيفًا.',
    example: 'سؤال متخصصين والتأكد من مصدر الخبر قبل الضغط على زر المشاركة.',
  },
];

export const ALL_ICT_U2_FLASHCARDS: FlashcardItem[] = [
  ...ICT_U2_L1_FLASHCARDS,
  ...ICT_U2_L2_FLASHCARDS,
  ...ICT_U2_L3_FLASHCARDS,
  ...ICT_U2_L4_FLASHCARDS,
];
