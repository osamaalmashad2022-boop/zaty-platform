import type { FlashcardItem } from '@/types/curriculum';

export const ICT_U1_L1_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'ict-fc-l1-01',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l1',
    sectionId: 'ict-p3t1-u1-l1-s2',
    termAr: 'التفكير الحاسوبي',
    termEn: 'Computational Thinking',
    definition:
      'طريقة منظمة للتفكير تساعدنا على حل المشكلات بطريقة تحاكي عمل الكمبيوتر، ويمكن تطبيقها في البرمجة وفي الحياة اليومية.',
    example:
      'قبل كتابة كود حساب مجموع رقمين، نحدد المدخلات والمخرجات ونرتب الخطوات منطقيًا.',
  },
  {
    id: 'ict-fc-l1-02',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l1',
    sectionId: 'ict-p3t1-u1-l1-s2',
    termAr: 'تحليل المشكلة (التفكيك)',
    termEn: 'Decomposition',
    definition:
      'الخطوة الأولى في التفكير الحاسوبي؛ وتعني تقسيم المشكلة الكبيرة إلى أجزاء صغيرة يسهل فهمها وحل كل جزء منها.',
    example:
      'لجمع رقمين: (١) قراءة الرقمين من المستخدم، (٢) إجراء الجمع، (٣) طباعة الناتج.',
  },
  {
    id: 'ict-fc-l1-03',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l1',
    sectionId: 'ict-p3t1-u1-l1-s2',
    termAr: 'التعرف على الأنماط',
    termEn: 'Pattern Recognition',
    definition:
      'ملاحظة التشابه والعلاقات المتكررة بين المشكلات المختلفة للاستفادة من الحلول السابقة وتسهيل حل المشكلات الجديدة.',
    example:
      'ملاحظة أن جميع الأعداد الزوجية باقي قسمتها على 2 يساوي 0، وأن المتوسط = مجموع القيم ÷ عددها.',
  },
  {
    id: 'ict-fc-l1-04',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l1',
    sectionId: 'ict-p3t1-u1-l1-s2',
    termAr: 'التجريد',
    termEn: 'Abstraction',
    definition:
      'التركيز على المعلومات المهمة والأساسية لحل المشكلة، وترك التفاصيل غير الضرورية التي لا تؤثر في الحل.',
    example:
      'عند جمع رقمين نهتم فقط بقيمتي الرقمين والناتج، ولا نهتم بلون النافذة أو نوع الخط.',
  },
  {
    id: 'ict-fc-l1-05',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l1',
    sectionId: 'ict-p3t1-u1-l1-s2',
    termAr: 'تصميم الخوارزمية',
    termEn: 'Algorithm Design',
    definition:
      'وضع خطوات محددة ومرتبة ترتيبًا منطقيًا للوصول إلى حل المشكلة، وهي تقابل خطوة «وضع خطوات الحل» في حل المشكلات.',
    example:
      '١. ابدأ  ٢. أدخل الطول والعرض  ٣. احسب area = length * width  ٤. اطبع area.',
  },
  {
    id: 'ict-fc-l1-06',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l1',
    sectionId: 'ict-p3t1-u1-l1-s2',
    termAr: 'خطوات حل المشكلة الخمس',
    termEn: 'Problem Solving Steps',
    definition:
      'التطبيق العملي للتفكير الحاسوبي بالترتيب: (١) فهم المشكلة، (٢) تحديد المدخلات والمخرجات، (٣) وضع خطوات الحل، (٤) تحويل الحل إلى كود، (٥) اختبار الحل.',
    example:
      'بعد تحويل خوارزمية حساب المتوسط إلى كود Python، نختبره بإدخال أرقام مثل 80 و90 و86.5.',
  },
  {
    id: 'ict-fc-l1-07',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l1',
    sectionId: 'ict-p3t1-u1-l1-s3',
    termAr: 'الإدخال والتحويل الرقمي',
    termEn: 'input(), int(), float()',
    definition:
      'تستقبل دالة input() البيانات من المستخدم كنص، وتحوّل int() النص الرقمي إلى عدد صحيح، بينما تحفظ float() الكسور العشرية لتجنب فقدان الدقة.',
    example:
      'a = float(input("Enter: "))؛ ولو أدخل المستخدم كلمة مثل "خمسة" داخل int() يظهر خطأ ValueError.',
  },
  {
    id: 'ict-fc-l1-08',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l1',
    sectionId: 'ict-p3t1-u1-l1-s4',
    termAr: 'باقي القسمة والشرط (%, ==, if / else)',
    termEn: 'Modulo & Conditionals',
    definition:
      'يحسب الرمز % باقي القسمة، ويختبر الرمز == المساواة داخل الشرط if؛ فإذا كان الشرط صحيحًا نُفِّذت كتلة if، وإلا نُفِّذت كتلة else.',
    example:
      'if num % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
  },
  {
    id: 'ict-fc-l1-09',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l1',
    sectionId: 'ict-p3t1-u1-l1-s4',
    termAr: 'التكرار المحدود (for .. in range)',
    termEn: 'for Loop with range()',
    definition:
      'تُستخدم حلقة for لتكرار مقطع برمجي عددًا محددًا من المرات؛ وتولّد range(start, stop) الأعداد من start حتى stop - 1.',
    example:
      'total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)  # الناتج: 15',
  },
];

export const ICT_U1_L2_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'ict-fc-l2-01',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l2',
    sectionId: 'ict-p3t1-u1-l2-s1',
    termAr: 'الخوارزمية',
    termEn: 'Algorithm',
    definition:
      'مجموعة من الخطوات المرتبة ترتيبًا منطقيًا ودقيقًا لحل مشكلة معينة؛ وهي الأساس الذي تُبنى عليه جميع البرامج.',
    example:
      'تحديد هل الرقم زوجي أم فردي: أدخل الرقم ← احسب باقي القسمة على 2 ← إذا كان 0 اطبع زوجي وإلا فردي.',
  },
  {
    id: 'ict-fc-l2-02',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l2',
    sectionId: 'ict-p3t1-u1-l2-s1',
    termAr: 'خريطة التدفق',
    termEn: 'Flowchart',
    definition:
      'تمثيل رسومي لخطوات الخوارزمية باستخدام أشكال هندسية قياسية وأسهم توضح تسلسل التنفيذ من البداية إلى النهاية.',
    example:
      'تبدأ خريطة التدفق دائمًا بالشكل البيضاوي (البداية) وتنتهي بالشكل البيضاوي (النهاية).',
  },
  {
    id: 'ict-fc-l2-03',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l2',
    sectionId: 'ict-p3t1-u1-l2-s1',
    termAr: 'رموز خريطة التدفق القياسية',
    termEn: 'Standard Flowchart Symbols',
    definition:
      'البيضاوي للبداية والنهاية، والمستطيل للعمليات الحسابية أو الخطوات الثابتة، ومتوازي الأضلاع للإدخال والإخراج، والمعين لاتخاذ القرار (الشرط).',
    example:
      'فحص الشرط «هل num > 0؟» يُرسم داخل شكل معين يخرج منه مساران: نعم أو لا.',
  },
  {
    id: 'ict-fc-l2-04',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l2',
    sectionId: 'ict-p3t1-u1-l2-s2',
    termAr: 'الخوارزميات التسلسلية',
    termEn: 'Sequential Algorithms',
    definition:
      'خوارزميات تنفذ الأوامر خطوة بعد خطوة بترتيب ثابت من أعلى لأسفل، حيث تعتمد كل خطوة على التي قبلها مثل قراءة كتاب من الصفحة الأولى للأخيرة.',
    example:
      'name = input("Name: ")\nprint("Hello", name)',
  },
  {
    id: 'ict-fc-l2-05',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l2',
    sectionId: 'ict-p3t1-u1-l2-s2',
    termAr: 'الخوارزميات الشرطية',
    termEn: 'Conditional Algorithms',
    definition:
      'خوارزميات تعتمد على جملة if للتحقق من شرط معين واتخاذ قرار بتحديد المسار المناسب حسب تحقق الشرط من عدمه.',
    example:
      'if score >= 50:\n    print("Pass")\nelse:\n    print("Try again")',
  },
  {
    id: 'ict-fc-l2-06',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l2',
    sectionId: 'ict-p3t1-u1-l2-s2',
    termAr: 'الخوارزميات التكرارية',
    termEn: 'Loop Algorithms',
    definition:
      'خوارزميات تكرر نفس العملية عددًا من المرات باستخدام عداد وشرط توقف لتوفير الوقت والجهد بدل إعادة كتابة الكود.',
    example:
      'for i in range(5):\n    print("Hello")',
  },
  {
    id: 'ict-fc-l2-07',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l2',
    sectionId: 'ict-p3t1-u1-l2-s2',
    termAr: 'خوارزميات البحث والترتيب',
    termEn: 'Search & Sorting Algorithms',
    definition:
      'تُستخدم خوارزميات البحث للعثور على عنصر محدد داخل مجموعة بيانات، بينما تنظم خوارزميات الترتيب البيانات تصاعديًا من الأصغر إلى الأكبر.',
    example:
      'البحث عن الرقم 10 وطباعة "Found" عند إيجاده، أو ترتيب الأرقام تصاعديًا: قبل الترتيب 9، 2، 5، 1 ← بعد الترتيب 1، 2، 5، 9.',
  },
  {
    id: 'ict-fc-l2-08',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l2',
    sectionId: 'ict-p3t1-u1-l2-s3',
    termAr: 'تعلم الآلة',
    termEn: 'Machine Learning (ML)',
    definition:
      'نوع من الذكاء الاصطناعي يجعل الكمبيوتر يتعلم من البيانات والأمثلة السابقة ويتخذ قرارات دون برمجة كل خطوة تفصيليًا.',
    example:
      'برنامج يتدرب على أمثلة سابقة ليميز تلقائيًا بين البريد العادي والبريد المزعج (Spam).',
  },
  {
    id: 'ict-fc-l2-09',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l2',
    sectionId: 'ict-p3t1-u1-l2-s3',
    termAr: 'التعلم العميق والشبكات العصبية',
    termEn: 'Deep Learning & Neural Networks',
    definition:
      'نوع متطور من تعلم الآلة يعتمد على الشبكات العصبية لمحاكاة طريقة عمل عقل الإنسان، ويتحسن أداؤه مع التدريب والبيانات.',
    example:
      'التعرف على الوجه في الهاتف، التعرف على الصوت، وفهم اللغات في المساعدات الذكية.',
  },
];

export const ICT_U1_L3_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'ict-fc-l3-01',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l3',
    sectionId: 'ict-p3t1-u1-l3-s1',
    termAr: 'السلسلة النصية',
    termEn: 'String (str)',
    definition:
      'مجموعة من الحروف والأرقام والرموز محاطة بعلامتي تنصيص مزدوجتين " " أو مفردتين \' \'، وهي غير قابلة للتعديل (Immutable) بعد إنشائها.',
    example:
      'name = "Ahmed" أو text = \'hello\'',
  },
  {
    id: 'ict-fc-l3-02',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l3',
    sectionId: 'ict-p3t1-u1-l3-s1',
    termAr: 'الفهرسة الموجبة والسالبة',
    termEn: 'Positive & Negative Indexing',
    definition:
      'العدّ الموجب في السلاسل والقوائم يبدأ دائمًا من 0، بينما يبدأ العدّ السالب من -1 للوصول إلى العنصر الأخير من اليمين.',
    example:
      'text = "hello"\nprint(text[0])   # h\nprint(text[-1])  # o',
  },
  {
    id: 'ict-fc-l3-03',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l3',
    sectionId: 'ict-p3t1-u1-l3-s1',
    termAr: 'دالة حساب الطول (len)',
    termEn: 'len() Function',
    definition:
      'دالة مدمجة تحسب عدد الحروف في السلسلة النصية أو عدد العناصر الموجودة داخل القائمة.',
    example:
      'text = "Python"\nprint(len(text))  # الناتج: 6',
  },
  {
    id: 'ict-fc-l3-04',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l3',
    sectionId: 'ict-p3t1-u1-l3-s1',
    termAr: 'معامل البحث والتحقق (in)',
    termEn: 'Membership Operator (in)',
    definition:
      'معامل يُستخدم للتحقق من وجود حرف داخل السلسلة النصية أو عنصر داخل القائمة، ويُرجع قيمة منطقية True أو False.',
    example:
      'text = "hello"\nprint("h" in text)  # True\nprint("z" in text)  # False',
  },
  {
    id: 'ict-fc-l3-05',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l3',
    sectionId: 'ict-p3t1-u1-l3-s1',
    termAr: 'تحويل الحروف إلى كبيرة (upper)',
    termEn: 'upper() Method',
    definition:
      'دالة تابعة للسلسلة النصية تُرجع نسخة جديدة من النص بعد تحويل جميع حروفه إلى حروف كبيرة (Capital Letters).',
    example:
      'text = "hello"\nprint(text.upper())  # الناتج: HELLO',
  },
  {
    id: 'ict-fc-l3-06',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l3',
    sectionId: 'ict-p3t1-u1-l3-s2',
    termAr: 'القائمة القابلة للتعديل',
    termEn: 'List (Mutable)',
    definition:
      'مجموعة مرتبة من القيم تُكتب داخل قوسين مربعين [ ]، ويمكن أن تضم أنواع بيانات مختلفة (أرقام، نصوص، قيم منطقية) وهي قابلة للتعديل (Mutable).',
    example:
      'items = [1, "two", 3.0, True]\nprint(items[0])  # 1',
  },
  {
    id: 'ict-fc-l3-07',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l3',
    sectionId: 'ict-p3t1-u1-l3-s2',
    termAr: 'الإضافة والحذف في القائمة (append / remove)',
    termEn: 'append() & remove()',
    definition:
      'تضيف append() عنصرًا جديدًا إلى نهاية القائمة، بينما تحذف remove() أول عنصر يطابق القيمة المحددة من القائمة.',
    example:
      'names = ["Ahmed", "Ali"]\nnames.append("Sara")\nnames.remove("Ali")  # ["Ahmed", "Sara"]',
  },
  {
    id: 'ict-fc-l3-08',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l3',
    sectionId: 'ict-p3t1-u1-l3-s2',
    termAr: 'تحويل النص إلى قائمة حروف',
    termEn: 'list(text)',
    definition:
      'تُستخدم دالة list() لتقسيم السلسلة النصية إلى قائمة من الحروف المنفصلة لتسهيل الفحص والتعديل على العناصر.',
    example:
      'letters = list("hello")\nprint(letters)  # [\'h\', \'e\', \'l\', \'l\', \'o\']',
  },
  {
    id: 'ict-fc-l3-09',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l3',
    sectionId: 'ict-p3t1-u1-l3-s3',
    termAr: 'إيقاف الحلقة عند تحقق الشرط (break)',
    termEn: 'break Statement',
    definition:
      'كلمة مفتاحية تُستخدم داخل الحلقة التكرارية لإيقاف التكرار فور تحقق الشرط المطلوب وتجنب الفحص الزائد.',
    example:
      'for ch in password:\n    if ch in "@#$%&":\n        score += 1\n        break',
  },
];

export const ICT_U1_L4_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'ict-fc-l4-01',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l4',
    sectionId: 'ict-p3t1-u1-l4-s1',
    termAr: 'الدالة البرمجية',
    termEn: 'Function',
    definition:
      'مجموعة من التعليمات البرمجية تُكتب مرة واحدة وتُستدعى عدة مرات داخل البرنامج؛ لتجنب تكرار الكود وتسهيل فهمه وصيانته.',
    example:
      'تشبه الدالة زرًا في الآلة الحاسبة: تضغط عليه وتمرر له القيم فينفذ المهمة ويعطيك النتيجة.',
  },
  {
    id: 'ict-fc-l4-02',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l4',
    sectionId: 'ict-p3t1-u1-l4-s1',
    termAr: 'تعريف الدالة (def)',
    termEn: 'def Keyword',
    definition:
      'الكلمة المفتاحية المستخدمة في Python لتعريف الدالة، يليها اسم الدالة ثم قوسان () للمعاملات ثم نقطتان رأسيتان :.',
    example:
      'def greet(name):\n    print("Hello", name)',
  },
  {
    id: 'ict-fc-l4-03',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l4',
    sectionId: 'ict-p3t1-u1-l4-s2',
    termAr: 'المعاملات',
    termEn: 'Parameters',
    definition:
      'أسماء المتغيرات التي تُكتب بين القوسين () عند تعريف الدالة وتمثل المدخلات التي نرسلها للدالة لتعمل مع قيم مختلفة.',
    example:
      'في def circle_area(radius): المتغير radius هو المعامل (Parameter) وعند تغييره تتغير النتيجة.',
  },
  {
    id: 'ict-fc-l4-04',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l4',
    sectionId: 'ict-p3t1-u1-l4-s2',
    termAr: 'الوسائط / القيم الممررة',
    termEn: 'Arguments',
    definition:
      'القيم الفعلية التي نمررها للدالة عند استدعائها، وتُسنَد بالترتيب إلى المعاملات المحددة في تعريف الدالة.',
    example:
      'عند استدعاء add_numbers(3, 5)، فإن القيمتين 3 و5 هما Arguments.',
  },
  {
    id: 'ict-fc-l4-05',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l4',
    sectionId: 'ict-p3t1-u1-l4-s2',
    termAr: 'مطابقة عدد الوسائط عند الاستدعاء',
    termEn: 'Argument Count Match',
    definition:
      'يجب تمرير عدد وسائط مطابق لعدد المعاملات في الدالة؛ وإذا مرّرنا عددًا ناقصًا أو زائدًا يتوقف البرنامج بخطأ TypeError.',
    example:
      'إذا عرّفنا def add(a, b): واستدعينا add(5) بقيمة واحدة فقط يظهر خطأ نقص معامل.',
  },
  {
    id: 'ict-fc-l4-06',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l4',
    sectionId: 'ict-p3t1-u1-l4-s2',
    termAr: 'القيمة المعادة (return)',
    termEn: 'return Statement',
    definition:
      'كلمة مفتاحية تُرجع القيمة من داخل الدالة إلى المكان الذي استُدعيت منه، مما يسمح بتخزين الناتج في متغير واستخدامه في عمليات أخرى.',
    example:
      'def double(x):\n    return x * 2\nresult = double(5)\nprint(result)  # 10',
  },
  {
    id: 'ict-fc-l4-07',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l4',
    sectionId: 'ict-p3t1-u1-l4-s2',
    termAr: 'الفرق بين print() و return',
    termEn: 'print() vs return',
    definition:
      'تعرض print() القيمة على الشاشة فقط دون إرجاعها (فتصبح قيمة الاستدعاء None)، بينما تُرجع return الناتج لتخزينه أو حسابه لاحقًا.',
    example:
      'في def add(a, b): print(a + b)، السطر r = add(2, 3) يخزّن None في r وليس 5.',
  },
  {
    id: 'ict-fc-l4-08',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l4',
    sectionId: 'ict-p3t1-u1-l4-s3',
    termAr: 'نطاق المتغير المحلي',
    termEn: 'Local Scope',
    definition:
      'أي متغير يُعرَّف داخل الدالة (مثل pi أو area داخل circle_area) يكون متغيرًا محليًا يقتصر وجوده على داخل الدالة ولا يُرى من خارجها.',
    example:
      'متغير x = 10 داخل def test(): لا يمكن طباعته من خارج الدالة مباشرة.',
  },
  {
    id: 'ict-fc-l4-09',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l4',
    sectionId: 'ict-p3t1-u1-l4-s3',
    termAr: 'خطأ الاسم غير المعرّف (NameError)',
    termEn: 'NameError (Out-of-Scope)',
    definition:
      'خطأ يظهر عندما نحاول الوصول من خارج الدالة إلى اسم متغير محلي أُنشئ داخلها؛ فحتى عند استخدام return تمرَّر القيمة فقط للمستدعي ولا يصبح اسم المتغير المحلي مرئيًا خارج الدالة (نخزن النتيجة مثلًا في result = test() ثم نطبع result).',
    example:
      'def test():\n    x = 10\n    return x\n\nresult = test()\nprint(result)  # 10 (صحيح)\nprint(x)       # NameError لأن الاسم المحلي x غير مرئي خارج الدالة',
  },
];

export const ICT_U1_L5_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'ict-fc-l5-01',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l5',
    sectionId: 'ict-p3t1-u1-l5-s1',
    termAr: 'أخطاء مدخلات المستخدم',
    termEn: 'Input Runtime Errors',
    definition:
      'أخطاء تحدث أثناء تشغيل البرنامج عندما يُدخل المستخدم قيمة غير متوقعة (مثل نص بدل رقم أو صفر في المقام)، مما يؤدي لتوقف البرنامج إذا لم تُعالج.',
    example:
      'تنفيذ int(input()) مع إدخال كلمة "ahmed" يوقف البرنامج برسالة خطأ ما لم نحمه بـ try / except.',
  },
  {
    id: 'ict-fc-l5-02',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l5',
    sectionId: 'ict-p3t1-u1-l5-s2',
    termAr: 'خطأ تحويل القيمة (ValueError)',
    termEn: 'ValueError',
    definition:
      'خطأ يظهر في Python عندما تفشل دالة مثل int() في تحويل نص غير رقمي (مثل "abc") إلى عدد صحيح؛ بينما int("123") ينجح بلا خطأ.',
    example:
      'num = int("abc")  # يطلق ValueError، أما int("50") فيُرجع 50.',
  },
  {
    id: 'ict-fc-l5-03',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l5',
    sectionId: 'ict-p3t1-u1-l5-s2',
    termAr: 'خطأ القسمة على صفر (ZeroDivisionError)',
    termEn: 'ZeroDivisionError',
    definition:
      'خطأ يظهر عند محاولة قسمة أي عدد على 0 أثناء تنفيذ العملية الحسابية داخل البرنامج.',
    example:
      'result = 100 / 0  # يطلق ZeroDivisionError فورًا إذا لم يُحمَ داخل try.',
  },
  {
    id: 'ict-fc-l5-04',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l5',
    sectionId: 'ict-p3t1-u1-l5-s1',
    termAr: 'كتلة المحاولة (try)',
    termEn: 'try Block',
    definition:
      'كلمة مفتاحية نضع تحتها الأسطر البرمجية التي قد تسبب خطأ وقت التشغيل؛ ويمكن أن تحتوي على سطر واحد أو عدة أسطر.',
    example:
      'try:\n    age = int(input("Age: "))\n    print(age + 1)',
  },
  {
    id: 'ict-fc-l5-05',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l5',
    sectionId: 'ict-p3t1-u1-l5-s1',
    termAr: 'كتلة المعالجة (except)',
    termEn: 'except Block',
    definition:
      'كلمة مفتاحية تأتي بعد try وتُنفذ أوامرها فقط عند حدوث خطأ داخل try؛ ولا يجوز استخدامها وحدها دون try، وهدفها منع توقف البرنامج.',
    example:
      'try:\n    x = int("abc")\nexcept:\n    print("Please enter a valid number!")',
  },
  {
    id: 'ict-fc-l5-06',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l5',
    sectionId: 'ict-p3t1-u1-l5-s2',
    termAr: 'المعالجة العامة للأخطاء (except:)',
    termEn: 'General except Clause',
    definition:
      'استخدام except: بدون تحديد اسم الخطأ يعالج جميع أنواع الأخطاء المحتملة داخل try برسالة موحدة للمستخدم بدل رسالة الخطأ الافتراضية.',
    example:
      'except:\n    print("Error! Invalid input or division by zero.")',
  },
  {
    id: 'ict-fc-l5-07',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l5',
    sectionId: 'ict-p3t1-u1-l5-s2',
    termAr: 'تخصيص أكثر من كتلة except',
    termEn: 'Multiple Specific except Handlers',
    definition:
      'يمكن كتابة أكثر من except لنفس كتلة try بتحديد نوع الخطأ أولًا (مثل except ValueError: ثم except ZeroDivisionError:) لإظهار رسالة مخصصة لكل حالة.',
    example:
      'except ValueError:\n    print("Numbers only!")\nexcept ZeroDivisionError:\n    print("Cannot divide by zero!")',
  },
  {
    id: 'ict-fc-l5-08',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l5',
    sectionId: 'ict-p3t1-u1-l5-s3',
    termAr: 'حلقة إعادة المحاولة (while True + break)',
    termEn: 'Validation & Retry Loop',
    definition:
      'استخدام while True مع try / except يعيد طلب الإدخال كلما أخطأ المستخدم، وعند نجاح الإدخال داخل try تُنهي break الحلقة.',
    example:
      'while True:\n    try:\n        num = int(input("Num: "))\n        break\n    except:\n        print("Try again!")',
  },
  {
    id: 'ict-fc-l5-09',
    courseId: 'prep3-term1-ict',
    unitId: 'ict-p3t1-u1',
    lessonId: 'ict-p3t1-u1-l5',
    sectionId: 'ict-p3t1-u1-l5-s4',
    termAr: 'حماية الدوال بمعالجة الأخطاء',
    termEn: 'Error Handling Inside Functions',
    definition:
      'دمج try وexcept داخل الدوال (Functions) يجعل الدالة أكثر قوة واحترافية وقادرة على التعامل مع المدخلات غير المتوقعة دون انهيار.',
    example:
      'def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "Cannot divide by zero!"',
  },
];

export const ALL_ICT_U1_FLASHCARDS: FlashcardItem[] = [
  ...ICT_U1_L1_FLASHCARDS,
  ...ICT_U1_L2_FLASHCARDS,
  ...ICT_U1_L3_FLASHCARDS,
  ...ICT_U1_L4_FLASHCARDS,
  ...ICT_U1_L5_FLASHCARDS,
];
