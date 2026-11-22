import type { QuizItem } from '@/types/curriculum';

export const STATION_13_QUIZ_BANK: QuizItem[] = [
  // --- أسئلة الدرس 13.1: مفهوم معالجة اللغات الطبيعية (NLP) ---
  {
    id: 'q-13-1',
    stationId: 'station-13',
    microLessonId: '13.1',
    kind: 'trueFalse',
    question: 'معالجة اللغات الطبيعية (NLP) تهدف إلى تمكين الحواسيب من فهم وتفسير وتوليد لغة البشر بدقة.',
    options: [
      {
        id: 't',
        text: 'صواب',
        isCorrect: true,
        feedback: 'صحيح تمامًا! هذا هو الهدف الجوهري لـ NLP لردم الفجوة بين لغة البشر ولغة الآلة الرقمية.',
      },
      {
        id: 'f',
        text: 'خطأ',
        isCorrect: false,
        feedback: 'انتبه يا صديقي؛ الـ NLP معني خصيصًا بالتفاعل اللغوي الطبيعي بين الإنسان والحاسوب.',
      },
    ],
    explanation: 'صواب؛ معالجة اللغات الطبيعية (NLP) هي فرع الذكاء الاصطناعي المسؤول عن إكساب الحواسيب مهارات قراءة وفهم وتوليد لغات البشر.',
  },
  {
    id: 'q-13-2',
    stationId: 'station-13',
    microLessonId: '13.1',
    kind: 'trueFalse',
    question: 'يفهم الحاسوب معاني الكلمات والنصوص بنفس الطريقة الإدراكية والشعورية التي يفهم بها عقل الإنسان.',
    options: [
      {
        id: 't',
        text: 'صواب',
        isCorrect: false,
        feedback: 'غير صحيح؛ الحاسوب لا يشعر ولا يفهم المعنى الحقيقي، بل يحول الكلمات إلى مصفوفات أرقام ومعادلات رياضية واحتمالات.',
      },
      {
        id: 'f',
        text: 'خطأ',
        isCorrect: true,
        feedback: 'رائع! الحاسوب يتعامل مع الكلمات كرموز وأرقام إحصائية ولا يملك وعيًا أو إدراكًا شعوريًا مثل البشر.',
      },
    ],
    explanation: 'خطأ؛ الحواسيب تعالج النصوص من خلال تحويلها لتمثيلات رقمية وحسابات إحصائية واحتمالات، وليس إدراكًا شعوريًا كالبشر.',
  },
  {
    id: 'q-13-3',
    stationId: 'station-13',
    microLessonId: '13.1',
    kind: 'mcq',
    question: 'أي من التطبيقات التالية يُعد تطبيقًا مباشرًا على معالجة اللغات الطبيعية (NLP)؟',
    options: [
      { id: 'a', text: 'المساعدات الصوتية الذكية مثل Siri و Google Assistant', isCorrect: true, feedback: 'ممتاز! المساعدات الذكية تعتمد أساسًا على NLP لتحويل الصوت إلى نص وفهم القصد وتوليد الرد.' },
      { id: 'b', text: 'حساب مساحة الدائرة في برنامج الآلة الحاسبة', isCorrect: false, feedback: 'حساب مساحة الدائرة عملية حسابية بحتة ولا علاقة لها بمعالجة النصوص واللغات.' },
      { id: 'c', text: 'تغيير خلفية سطح المكتب تلقائيًا', isCorrect: false, feedback: 'تغيير الخلفية إعداد نظام تشغيل ولا يتضمن أي تحليل لغوي.' },
      { id: 'd', text: 'ضغط الملفات بصيغة zip', isCorrect: false, feedback: 'ضغط الملفات خوارزمية تقليص بيانات عامة وليست ذكاءً اصطناعيًا لغويًا.' },
    ],
    explanation: 'تعتمد المساعدات الصوتية والشات بوت على تقنيات NLP المتطورة لفهم كلام المستخدم وتوليد إجابات ملائمة.',
  },
  {
    id: 'q-13-4',
    stationId: 'station-13',
    microLessonId: '13.1',
    kind: 'mcq',
    question: 'في لغة بايثون، ما الدالة الأكثر استخدامًا لتقطيع سلسلة نصية واحدة إلى قائمة من الكلمات المستقلة؟',
    options: [
      { id: 'a', text: 'split()', isCorrect: true, feedback: 'إجابة صحيحة! دالة split() تقطع السلسلة عند المسافات وتُرجع قائمة بكل كلمة.' },
      { id: 'b', text: 'join()', isCorrect: false, feedback: 'join() تجمع عناصر القائمة في نص واحد، عكس split() تمامًا.' },
      { id: 'c', text: 'replace()', isCorrect: false, feedback: 'replace() تستبدل كلمة بأخرى ولا تقطع النص لقائمة.' },
      { id: 'd', text: 'strip()', isCorrect: false, feedback: 'strip() تحذف المسافات الزائدة من الأطراف فقط.' },
    ],
    explanation: 'تُستخدم دالة `split()` لتقسيم السلسلة النصية إلى قائمة من الكلمات المفردة لتسهيل معالجتها.',
  },

  // --- أسئلة الدرس 13.2: التقطيع (Tokenization) والكلمات الشائعة (Stop Words) ---
  {
    id: 'q-13-5',
    stationId: 'station-13',
    microLessonId: '13.2',
    kind: 'trueFalse',
    question: 'التقطيع اللغوي (Tokenization) يعني تجميع فقرات متعددة معًا في فقرة واحدة طويلة.',
    options: [
      {
        id: 't',
        text: 'صواب',
        isCorrect: false,
        feedback: 'انتبه؛ التقطيع يعني تفكيك وتجزئة النص إلى وحدات صغيرة (Tokens) وليس دمجه.',
      },
      {
        id: 'f',
        text: 'خطأ',
        isCorrect: true,
        feedback: 'عين مبرمج خبير! التقطيع Tokenization هو عملية التجزئة والتفكيك إلى كلمات أو رموز مفردة.',
      },
    ],
    explanation: 'خطأ؛ الـ Tokenization هو تفكيك النص المتصل إلى عناصر أو وحدات بنائية مستقلة تسمى Tokens.',
  },
  {
    id: 'q-13-6',
    stationId: 'station-13',
    microLessonId: '13.2',
    kind: 'trueFalse',
    question: 'إزالة الكلمات الشائعة (Stop Words) مثل حروف الجر والعطف تساعد في تسريع التحليل والتركيز على الكلمات المفتاحية.',
    options: [
      {
        id: 't',
        text: 'صواب',
        isCorrect: true,
        feedback: 'صحيح 100%! استبعاد الكلمات الوظيفية يوفر مساحة الذاكرة ويركز الخوارزمية على الكلمات ذات الدلالة الحقيقية.',
      },
      {
        id: 'f',
        text: 'خطأ',
        isCorrect: false,
        feedback: 'بل هذا هو الهدف الأساسي من حذف Stop Words في مراحل التجهيز النصي.',
      },
    ],
    explanation: 'صواب؛ حذف الكلمات الشائعة (Stop Words) يقلل الضوضاء البيانية ويوفر الموارد الحسابية مع الاحتفاظ بالمعنى الجوهري.',
  },
  {
    id: 'q-13-7',
    stationId: 'station-13',
    microLessonId: '13.2',
    kind: 'mcq',
    question: 'أي من الكلمات التالية تُعد من الكلمات الشائعة (Stop Words) التي يتم استبعادها في تحليلات NLP باللغة العربية؟',
    options: [
      { id: 'a', text: '«في» و «على» و «من»', isCorrect: true, feedback: 'ممتاز! حروف الجر والعطف تتكرر بكثرة ولا تعبر وحدها عن موضوع النص أو مجاله.' },
      { id: 'b', text: '«حاسوب» و «برمجة»', isCorrect: false, feedback: 'هذه كلمات دلالية موضوعية مهمة جدًا ولا يجوز حذفها.' },
      { id: 'c', text: '«القاهرة» و «الإسكندرية»', isCorrect: false, feedback: 'أسماء المدن تمثل كيانات محددة حاسمة في استخلاص المعلومات.' },
      { id: 'd', text: '«طاقة» و «سرعة»', isCorrect: false, feedback: 'هذه سمات موضوعية ضرورية ولا تُعد من الكلمات الشائعة المستبعدة.' },
    ],
    explanation: 'حروف الجر والعطف والضمائر مثل «في، على، من، هو، التي» تُصنف ككلمات شائعة (Stop Words).',
  },
  {
    id: 'q-13-8',
    stationId: 'station-13',
    microLessonId: '13.2',
    kind: 'mcq',
    question: 'في بايثون، كيف نحتفظ فقط بالكلمات التي لا توجد داخل قائمة `stop_words`؟',
    options: [
      { id: 'a', text: 'باستخدام حلقة for مع الشرط if w not in stop_words:', isCorrect: true, feedback: 'كود سليم ومباشر! معامل not in مع حلقة for يستبعد كل كلمة تنتمي لقائمة الكلمات الشائعة.' },
      { id: 'b', text: 'باستخدام الشرط if w in stop_words:', isCorrect: false, feedback: 'هذا الشرط سيحتفظ بالكلمات الشائعة فقط ويحذف الكلمات المفيدة!' },
      { id: 'c', text: 'words.delete(stop_words)', isCorrect: false, feedback: 'دوال القوائم في بايثون لا تدعم حذف قائمة كاملة دفعة واحدة بهذه الصيغة.' },
      { id: 'd', text: 'words == stop_words', isCorrect: false, feedback: 'هذه مقارنة تطابق ولا تصفي عناصر القائمة.' },
    ],
    explanation: 'يُستخدم الشرط `if w not in stop_words:` داخل حلقة for لتنقية قائمة الكلمات والإبقاء على المفردات الدلالية.',
  },

  // --- أسئلة الدرس 13.3: تحليل المشاعر (Sentiment Analysis) ---
  {
    id: 'q-13-9',
    stationId: 'station-13',
    microLessonId: '13.3',
    kind: 'trueFalse',
    question: 'تحليل المشاعر (Sentiment Analysis) يصنف النصوص عادة إلى ثلاثة تصنيفات رئيسية: إيجابي وسلبي ومحايد.',
    options: [
      {
        id: 't',
        text: 'صواب',
        isCorrect: true,
        feedback: 'صحيح تمامًا! هذه هي الفئات الثلاث الكلاسيكية في تقييم آراء ومشاعر المستخدمين.',
      },
      {
        id: 'f',
        text: 'خطأ',
        isCorrect: false,
        feedback: 'بل هذا هو التصنيف الأساسي المعتمد في علوم الذكاء الاصطناعي ومعالجة اللغات.',
      },
    ],
    explanation: 'صواب؛ يُصنف تحليل المشاعر النصوص إلى نبرة إيجابية (Positive)، أو سلبية (Negative)، أو محايدة (Neutral).',
  },
  {
    id: 'q-13-10',
    stationId: 'station-13',
    microLessonId: '13.3',
    kind: 'trueFalse',
    question: 'إذا تساوى عدد الكلمات الإيجابية والسلبية داخل تعليق معين، فإن النتيجة النهائية للرصيد الحسابي تكون محايدة (Neutral).',
    options: [
      {
        id: 't',
        text: 'صواب',
        isCorrect: true,
        feedback: 'صحيح! المحصلة الصافية تكون صفرًا، مما يعبر عن توازن أو حياد في المشاعر.',
      },
      {
        id: 'f',
        text: 'خطأ',
        isCorrect: false,
        feedback: 'تذكر أن +1 مع -1 ينتجان صفرًا، والصفر يمثل النبرة المحايدة.',
      },
    ],
    explanation: 'صواب؛ عندما تتكافأ الدرجات الإيجابية والسلبية فإن رصيد المشاعر يكون صفرًا (نبرة محايدة).',
  },
  {
    id: 'q-13-11',
    stationId: 'station-13',
    microLessonId: '13.3',
    kind: 'mcq',
    question: 'ما الطريقة التي تعتمد على مقارنة الكلمات بقوائم إيجابية وسلبية محددة مسبقًا لحساب المشاعر؟',
    options: [
      { id: 'a', text: 'أسلوب المعجم الدلالي (Lexicon-based)', isCorrect: true, feedback: 'ممتاز! المعجم الدلالي يملك قوائم كلمات محددة بأوزان +1 و -1 لحساب الرصيد الإجمالي.' },
      { id: 'b', text: 'الفرز العشوائي (Random Sorting)', isCorrect: false, feedback: 'الذكاء الاصطناعي لا يعتمد على الفرز العشوائي بل على أوزان محددة.' },
      { id: 'c', text: 'الترجمة الحرفية (Literal Translation)', isCorrect: false, feedback: 'الترجمة تنقل المعنى بين اللغات وليست لقياس درجة المشاعر.' },
      { id: 'd', text: 'التشفير بالمفتاح العام (Public Key Encryption)', isCorrect: false, feedback: 'التشفير خاص بأمن المعلومات وحماية البيانات وليس تحليل المشاعر.' },
    ],
    explanation: 'يعتمد أسلوب المعجم الدلالي (Lexicon-based) على معاجم مجهزة بكلمات إيجابية وسلبية لحساب النبرة.',
  },
  {
    id: 'q-13-12',
    stationId: 'station-13',
    microLessonId: '13.3',
    kind: 'mcq',
    question: 'إذا احتوى تعليق على ٣ كلمات إيجابية وكلمة سلبية واحدة، فما الرصيد النهائي للمشاعر بطريقة المعجم البسيط؟',
    options: [
      { id: 'a', text: '+2 (إيجابي)', isCorrect: true, feedback: 'حساب رياضي ذكي! ٣ - ١ = +٢، مما يعني أن النبرة العامة للتعليق إيجابية.' },
      { id: 'b', text: '-2 (سلبي)', isCorrect: false, feedback: 'الكلمات الإيجابية أكثر من السلبية، فالرصيد سيكون موجبًا بالتأكيد.' },
      { id: 'c', text: '0 (محايد)', isCorrect: false, feedback: 'الصفر ينتج فقط إذا تساوى عدد الكلمات الإيجابية مع السلبية.' },
      { id: 'd', text: '+4', isCorrect: false, feedback: 'الكلمة السلبية تخصم ولا تُجمع؛ ૩ - ١ = ٢.' },
    ],
    explanation: 'يتم احتساب الرصيد بطرح السلبي من الإيجابي: ۳ كلمات إيجابية (+3) ناقص كلمة سلبية (-1) = +2 (نبرة إيجابية).',
  },
];
