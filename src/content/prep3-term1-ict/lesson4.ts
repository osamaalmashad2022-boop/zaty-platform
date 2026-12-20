import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  ICT_SOURCE_TAG_MCQ_PREFIX,
  ICT_SOURCE_TAG_TF_PREFIX,
} from './constants';
import { ICT_U1_L4_FLASHCARDS } from './flashcards';

export const ICT_L4_RUBRIC_ACTIVITY: QuestionRubric = {
  questionId: 'ict-q-l4-s4-return-scope',
  courseId: 'prep3-term1-ict',
  lessonId: 'ict-p3t1-u1-l4',
  sectionId: 'ict-p3t1-u1-l4-s4',
  prompt:
    'قارن بين استخدام `print()` واستخدام `return` داخل الدالة في Python، ثم اشرح سبب ظهور خطأ `NameError` عند محاولة طباعة متغير محلي (مثل `x = 10` أو `pi = 3.14`) من خارج الدالة، واكتب مثالًا صحيحًا لدالة تُرجع ناتجًا وتُخزّنه في متغير خارجي مثل `result`.',
  modelAnswer:
    '١. تعرض دالة print() القيمة على الشاشة فقط دون إرجاعها للبرنامج، ولذلك تخزّن القيمة الفارغة None إذا أُسند الاستدعاء إلى متغير؛ بينما تُرجع جملة return القيمة إلى موضع الاستدعاء لتخزينها في متغير واستخدامها في عمليات أخرى.\n٢. المتغير المعرّف داخل الدالة (مثل x = 10 أو pi = 3.14) هو متغير محلي النطاق (Local Scope) لا يُرى من خارج الدالة، لذا يظهر خطأ NameError عند محاولة طباعته مباشرة من خارج الدالة.\n٣. المثال الصحيح لإخراج القيمة واستخدامها:\ndef square(x):\n    return x * x\nresult = square(5)\nprint(result)',
  requiredConcepts: [
    'التمييز بين print() (عرض على الشاشة فقط وإرجاع None) وreturn (إرجاع القيمة للتخزين وإعادة الاستخدام)',
    'تفسير النطاق المحلي للمتغيرات (Local Scope) داخل الدالة واقتصار رؤيتها على داخلها',
    'تفسير ظهور خطأ NameError عند محاولة الوصول إلى متغير محلي من خارج الدالة',
    'كتابة دالة صحيحة تستخدم return وتخزين ناتجها في متغير خارجي مثل result = square(5)',
  ],
  acceptedFormulas: [
    'def square(x):',
    'return x * x',
    'result = square(5)',
    'print(result)',
    'NameError',
    'None',
  ],
  commonMisconceptions: [
    'الاعتقاد بأن الدالة التي تستخدم print() تُخزّن الناتج في متغير عند كتابة result = add(2, 3)',
    'الاعتقاد بأن وجود return x داخل الدالة يجعل اسم المتغير المحلي x مرئيًا خارجها',
    'الخلط بين اسم الدالة والمعاملات أو نسيان استدعاء الدالة وتخزين قيمتها المعادة',
  ],
  gradeLevel: 'prep3',
};

export const ICT_LESSON_4: LessonPack = {
  id: 'ict-p3t1-u1-l4',
  courseId: 'prep3-term1-ict',
  unitId: 'ict-p3t1-u1',
  order: 4,
  title: 'الدوال ذات المعاملات في لغة Python',
  subtitle:
    'تعريف الدوال بـ def، المعاملات والوسائط، الفرق بين print() وreturn، والنطاق المحلي للمتغيرات وتطبيق مساحة الدائرة',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'ict/u1/cover-l4.png',
  summary:
    'يتعلّم المتعلم مفهوم الدالة (Function) لتجنب تكرار الكود وتنظيم البرنامج، ويكتب الدوال باستخدام الكلمة المفتاحية def، ويميّز بدقة بين المعاملات (Parameters) عند التعريف والوسائط (Arguments) عند الاستدعاء، ثم يكتشف الفارق الجوهري بين العرض عبر print() والإرجاع عبر return، ويفهم النطاق المحلي للمتغيرات (Local Scope) وسبب ظهور NameError، وصولًا إلى تطبيق دالة حساب مساحة الدائرة circle_area(radius) ودوال المقارنة والحساب القابلة لإعادة الاستخدام.',
  objectives: [
    'يشرح معنى الدالة (Function) وفائدتها في تنظيم الكود وتجنب التكرار.',
    'ينشئ دالة تحتوي على معاملات (Parameters) ويستدعيها بوسائط (Arguments) مطابقة.',
    'يفرّق بين print() وreturn ويفهم النطاق المحلي للمتغيرات (Local Scope) في حل مشكلات رياضية وبرمجية.',
  ],
  prevLessonId: 'ict-p3t1-u1-l3',
  nextLessonId: 'ict-p3t1-u1-l5',
  mediaAssets: [
    'ict/u1/cover-l4.png',
    'ict/u1/fig-function-anatomy.png',
    'ict/u1/fig-local-scope.png',
    'ict/u1/mindmap-l4.png',
    'ict/u1/infographic-l4.png',
    'ict/u1/summary-l4.mp3',
    'ict/u1/summary-l4.vtt',
    'ict/u1/video-l4.mp4',
    'ict/u1/video-l4.vtt',
  ],
  flashcards: ICT_U1_L4_FLASHCARDS,
  sections: [
    // =======================================================================
    // Section 1: Intro — ما هي الدالة Function؟ وتكوينها بـ def
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l4-s1',
      title: 'أولًا: ما هي الدالة Function؟ وتكوينها بـ def',
      kind: 'intro',
      tiles: [
        {
          id: 'ict-t-u1-l4-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس الرابع: الدوال ذات المعاملات في لغة Python',
            subtitle: 'الوحدة الأولى: الذكاء الاصطناعي ولغات البرمجة (كتاب الوزارة ص ٤٣–٥٢)',
            badge: 'الدرس ٤ من ٥',
            durationMin: 25,
            image: 'ict/u1/cover-l4.png',
            body: 'تعلّمنا في الدروس السابقة المتغيرات، والشروط، والحلقات التكرارية، والنصوص والقوائم. لكن تخيّل أنك تحتاج لحساب مساحة الدائرة أو طباعة ترحيب في عدة مواضع من برنامجك؛ هل تعيد كتابة الأسطر نفسها كل مرة؟ اليوم نتعلّم **الدوال ذات المعاملات (`Functions with Parameters`)**: نكتب الكود مرة واحدة ثم نستدعيه متى شئنا بقيم مختلفة!',
          },
        },
        {
          id: 'ict-t-u1-l4-s1-objectives',
          type: 'checklist',
          data: {
            heading: 'أهداف الدرس (كتاب الوزارة ص ٤٤)',
            intro: 'بنهاية هذا الدرس ستكون قادرًا على تحقيق الأهداف التالية:',
            items: [
              {
                id: 'ict-l4-obj-1',
                text: 'شرح معنى الدالة (Function) ودورها في تجنب تكرار الكود وتنظيم البرنامج.',
              },
              {
                id: 'ict-l4-obj-2',
                text: 'إنشاء دالة باستخدام def مع معامل واحد أو أكثر واستدعائها بوسائط صحيحة.',
              },
              {
                id: 'ict-l4-obj-3',
                text: 'استخدام return لإرجاع القيم وفهم النطاق المحلي للمتغيرات وتطبيق دالة circle_area(radius).',
              },
            ],
          },
        },
        {
          id: 'ict-t-u1-l4-s1-model',
          type: 'richText',
          data: {
            heading: 'النموذج الذهني: لماذا الدوال؟ وكيف نكتبها بـ def؟ (ص ٤٤–٤٥)',
            variant: 'callout',
            body: '**تعريف الدالة (`Function`):** هي مجموعة من التعليمات البرمجية نقوم بكتابتها **مرة واحدة**، ونستخدمها **عدة مرات** داخل البرنامج لتجنب التكرار وتسهيل الفهم والصيانة.\n\n**مثال من الحياة (ص ٤٤):** زر في الآلة الحاسبة ← تضغط عليه ← يعطيك نتيجة؛ الدالة تشبه ذلك تمامًا، نعطيها أمرًا وقيمًا فتُنفّذه مباشرة.\n\n**الصيغة العامة لتعريف الدالة في Python (ص ٤٥):**\n```python\ndef function_name(parameters):\n    # تعليمات الدالة بمسافة بادئة (4 مسافات)\n```\n- تبدأ دائمًا بالكلمة المفتاحية **`def`** يليها اسم الدالة ثم قوسان **`()`** للمعاملات ثم نقطتان رأسيتان **`:`**.\n- تُكتب أوامر جسم الدالة بإزاحة (مسافة بادئة) أسفل سطر `def`.\n- **ملاحظة مهمة:** كتابة `def` تُعرّف الدالة وتحفظها فقط ولا تُنفّذها؛ فلا تعمل الدالة إلا عند **استدعائها** باسمها وقوسيها مثل `add_numbers(3, 5)`.',
          },
        },
        {
          id: 'ict-t-u1-l4-s1-cv-intro',
          type: 'codeView',
          data: {
            title: 'مثال الكتاب المحلول (ص ٤٥ و٥٠): تعريف دالة greet و add_numbers واستدعاؤهما',
            code: 'def greet(name):\n    print("Hello", name)\n\ndef add_numbers(a, b):\n    result = a + b\n    print(result)\n\ngreet("Ahmed")\nadd_numbers(3, 5)\nadd_numbers(10, 20)',
            runnable: true,
            highlightLines: [1, 4, 8, 9, 10],
            caption:
              'لاحظ أننا كتبنا كود الجمع مرة واحدة داخل add_numbers(a, b)، ثم استدعيناه مرتين بقيم مختلفة (3, 5) ثم (10, 20) فطبع 8 ثم 30.',
          },
        },
        {
          id: 'ict-t-u1-l4-s1-po-reuse',
          type: 'predictOutput',
          data: {
            title: 'توقّع المخرج: استدعاء الدالة أكثر من مرة بقيم مختلفة',
            prompt:
              'تتبّع تعريف الدالة `show_double(num)` واستدعاءها مرتين بالوسيطين `4` و`7`، وتوقّع المخرج الدقيق:',
            code: 'def show_double(num):\n    print(num * 2)\n\nshow_double(4)\nshow_double(7)',
            runnable: true,
            expectedOutput: '8\n14',
            options: [
              {
                id: 'po-s1-a',
                text: '8 ثم 14',
                expectedOutput: '8\n14',
                isCorrect: true,
                feedback:
                  'توقّع دقيق يا متعلم! في الاستدعاء الأول يأخذ num القيمة 4 فيطبع 8، وفي الاستدعاء الثاني يأخذ القيمة 7 فيطبع 14.',
              },
              {
                id: 'po-s1-b',
                text: '8 ثم 8',
                isCorrect: false,
                feedback:
                  'في كل استدعاء يستقبل المعامل num القيمة الجديدة الممررة له (7 في الاستدعاء الثاني) لا القيمة السابقة.',
              },
              {
                id: 'po-s1-c',
                text: '4 ثم 7',
                isCorrect: false,
                feedback:
                  'أمر الطباعة داخل الدالة يضرب المعامل في 2: print(num * 2).',
              },
              {
                id: 'po-s1-d',
                text: 'لا يطبع شيئًا',
                isCorrect: false,
                feedback:
                  'تُنفَّذ الدالة بالفعل لأننا استدعيناها مرتين في السطرين ٤ و٥.',
              },
            ],
            explanation:
              'كل استدعاء للدالة يمرّر قيمة جديدة للمعامل num، فيُنفَّذ جسم الدالة على القيمة الممررة.',
          },
        },
      ],
    },

    // =======================================================================
    // Section 2: Concept — المعاملات والوسائط والفرق بين print() و return
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l4-s2',
      title: 'ثانيًا: المعاملات والوسائط والفرق بين print() و return',
      kind: 'concept',
      tiles: [
        {
          id: 'ict-t-u1-l4-s2-model',
          type: 'richText',
          data: {
            heading: 'النموذج الذهني: Parameters vs Arguments و print() vs return (ص ٤٤–٤٨)',
            variant: 'callout',
            body: '١. **المعاملات (`Parameters`) مقابل الوسائط (`Arguments`):**\n- **المعاملات:** أسماء المتغيرات داخل القوسين `()` عند **تعريف** الدالة (مثل `a` و`b` في `def add_numbers(a, b):`)، وتمثل المدخلات التي تعتمد عليها الدالة.\n- **الوسائط:** القيم الفعلية التي نمررها عند **استدعاء** الدالة (مثل `3` و`5` في `add_numbers(3, 5)`).\n- **قاعدة مطابقة العدد:** يمكن للدالة أن تستقبل صفرًا أو معاملًا واحدًا أو عدة معاملات؛ وإذا استدعينا `add_numbers(a, b)` بقيمة واحدة مثل `add_numbers(3)` يحدث خطأ نقص معامل (`TypeError`).\n\n٢. **الفرق الجوهري بين `print()` و`return` (ص ٤٧ و٤٩ و٥١):**\n- **`print()`:** تعرض النتيجة على الشاشة فقط دون إرجاع قيمة قابلة للتخزين؛ فإذا أسندت دالة تطبع فقط إلى متغير (`res = add_print(2, 3)`), يحمل `res` القيمة الفارغة **`None`** ولا يمكنك الجمع عليه.\n- **`return`:** تُرجع الناتج إلى موضع الاستدعاء لتخزينه في متغير واستخدامه في عمليات حسابية أخرى.\n- تنهي `return` تنفيذ الدالة فورًا، ويمكن كتابة **أكثر من `return`** داخل نفس الدالة ضمن مسارات شرطية منفصلة (`if / else`).',
          },
        },
        {
          id: 'ict-t-u1-l4-s2-params-table',
          type: 'dataTable',
          data: {
            heading: 'جدول ١: المقارنة بين المعاملات (Parameters) والوسائط (Arguments)',
            caption: 'التمييز الدقيق بين موضع التعريف وموضع الاستدعاء:',
            headers: ['وجه المقارنة', 'المعاملات (Parameters)', 'الوسائط (Arguments)'],
            highlightColumn: 1,
            rows: [
              ['موضع الكتابة', 'داخل () عند تعريف الدالة بـ def', 'داخل () عند استدعاء الدالة'],
              ['الطبيعة البرمجية', 'أسماء متغيرات تستقبل المدخلات', 'قيم فعلية تُمرر للدالة بالترتيب'],
              ['مثال من الكتاب', 'a, b في def add_numbers(a, b):', '3, 5 في add_numbers(3, 5)'],
              ['العدد المطلوب', 'من 0 إلى أي عدد من المعاملات', 'يجب أن يطابق عدد المعاملات تمامًا'],
            ],
          },
        },
        {
          id: 'ict-t-u1-l4-s2-return-table',
          type: 'dataTable',
          data: {
            heading: 'جدول ٢: المقارنة الحاسمة بين print() و return داخل الدالة',
            caption: 'متى نكتفي بالعرض على الشاشة ومتى نحتاج إلى إرجاع النتيجة؟',
            headers: ['وجه المقارنة', 'استخدام print() فقط', 'استخدام return'],
            highlightColumn: 2,
            rows: [
              ['الوظيفة الأساسية', 'عرض القيمة على الشاشة فقط', 'إرجاع القيمة لموضع الاستدعاء'],
              ['القيمة المخزنة في متغير', 'تخزّن None (قيمة فارغة)', 'تخزّن الناتج الفعلي (مثل 8 أو 78.5)'],
              ['إعادة الاستخدام في الحساب', 'لا تصلح (الجمع مع None يعطي TypeError)', 'تصلح للجمع والضرب وبقية العمليات'],
              ['مثال الاستعمال', 'greet("Ahmed")', 'x = multiply(4, 5)'],
            ],
          },
        },
        {
          id: 'ict-t-u1-l4-s2-fig-fn',
          type: 'imageTile',
          data: {
            src: 'ict/u1/fig-function-anatomy.png',
            alt: 'تشريح الدالة بـ def والمعاملات والوسائط ومقارنة الدوال التي تكتفي بـ print مقابل return',
            caption: 'تشريح الدالة بـ def (المعامل عند التعريف مقابل الوسيط عند الاستدعاء)، ولماذا تعيد الدوال المكتفية بـ print() القيمة None (ص ٤٤–٥٢).',
            aspectRatio: '16/10',
            zoomable: true,
            kind: 'diagram',
          },
        },
        {
          id: 'ict-t-u1-l4-s2-cv-return',
          type: 'codeView',
          data: {
            title: 'مثال الكتاب (ص ٤٧ و٥٢): استخدام return وحفظ النواتج ومسارات if / else',
            code: 'def multiply(a, b):\n    return a * b\n\ndef max_number(a, b):\n    if a > b:\n        return a\n    else:\n        return b\n\nx = multiply(4, 5)\ny = multiply(2, 3)\nprint("x + y =", x + y)\nprint("Max =", max_number(7, 3))',
            runnable: true,
            highlightLines: [2, 6, 8, 10, 11],
            caption:
              'بفضل return احتفظنا بناتج multiply في x وy ثم جمعناهما (20 + 6 = 26)، واستخدمنا return مرتين داخل max_number لإرجاع العدد الأكبر (7).',
          },
        },
        {
          id: 'ict-t-u1-l4-s2-po-none',
          type: 'predictOutput',
          data: {
            title: 'توقّع المخرج: ماذا تخزّن الدالة التي تستخدم print() بدون return؟',
            prompt:
              'انظر إلى الدالة `add_print(a, b)` التي تطبع المجموع ولا تحتوي على `return`. ما المخرج الكامل عند تنفيذ الكود التالي؟',
            code: 'def add_print(a, b):\n    print(a + b)\n\nres = add_print(2, 3)\nprint(res)',
            runnable: true,
            expectedOutput: '5\nNone',
            options: [
              {
                id: 'po-s2-a',
                text: '5 ثم None',
                expectedOutput: '5\nNone',
                isCorrect: true,
                feedback:
                  'توقّع متميز يا متعلم! تطبع print(a + b) داخل الدالة الرقم 5 أولًا، وبما أن الدالة لا تستخدم return فإنها تعيد None إلى المتغير res فيطبع السطر الأخير None.',
              },
              {
                id: 'po-s2-b',
                text: '5 ثم 5',
                isCorrect: false,
                feedback:
                  'دالة print() تعرض الناتج على الشاشة فقط ولا تُرجعه للمتغير res؛ لاسترجاع القيمة 5 لا بد من return a + b.',
              },
              {
                id: 'po-s2-c',
                text: '5 فقط',
                isCorrect: false,
                feedback:
                  'لا تنس السطر الأخير print(res)! فبما أن res أخذ قيمة الاستدعاء، فسيطبع السطر الثاني None.',
              },
              {
                id: 'po-s2-d',
                text: 'None ثم 5',
                isCorrect: false,
                feedback:
                  'يُنفّذ جسم الدالة (print(a + b)) أولًا أثناء استدعاء add_print(2, 3)، ثم يُطبع المتغير res بعد ذلك.',
              },
            ],
            explanation:
              'الدالة التي تكتفي بـ print() تعرض القيمة على الشاشة وتُرجع تلقائيًا None؛ لذا يُطبع 5 أثناء الاستدعاء ثم None عند طباعة res.',
          },
        },
        {
          id: 'ict-t-u1-l4-s2-sb-return',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'اكتشف سبب فشل الحساب على نتيجة الدالة (print مقابل return)',
            prompt:
              'يريد المبرمج مضاعفة العدد `5` ثم جمع `1` على الناتج ليصبح `11`، لكن البرنامج يتوقف بخطأ `TypeError` عند الجمع مع `None`! اضغط على السطر الخاطئ وأصلحه:',
            code: 'def double_num(n):\n    print(n * 2)\n\nres = double_num(5)\nprint(res + 1)',
            bugLine: 2,
            fixedLine: '    return n * 2',
            lineFeedback: {
              1: 'السطر ١ سليم: تعريف الدالة double_num بمعامل واحد صحيح.',
              4: 'السطر ٤ سليم: استدعاء الدالة وتخزين ناتجها في res صحيح متى استخدمت الدالة return.',
              5: 'السطر ٥ سليم متى عاد رقم صحيح من الدالة إلى res.',
            },
            fixExplanation:
              'السطر ٢ استخدم print(n * 2) فأرجعت الدالة None إلى res وفشلت عملية الجمع res + 1! التصحيح هو استخدام return مع الحفاظ على المسافة البادئة (4 مسافات):     return n * 2',
          },
        },
      ],
    },

    // =======================================================================
    // Section 3: Concept — النطاق المحلي (Local Scope) والتدرج البرمجي
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l4-s3',
      title: 'ثالثًا: النطاق المحلي للمتغيرات (Local Scope) والتدريب المتدرّج',
      kind: 'concept',
      tiles: [
        {
          id: 'ict-t-u1-l4-s3-model',
          type: 'richText',
          data: {
            heading: 'النموذج الذهني: النطاق المحلي للمتغيرات وخطأ NameError (ص ٤٨ و٥١)',
            variant: 'callout',
            body: '**ما النطاق المحلي (`Local Scope`)؟**\nأي متغير يُعرَّف داخل الدالة (مثل `pi = 3.14` أو `area` داخل `circle_area`، أو `x = 10` داخل `test`) يكون **متغيرًا محليًا** يقتصر وجوده على داخل جسم الدالة فقط.\n\n- **ماذا يحدث إذا حاولنا قراءة متغير محلي من خارج الدالة؟**\nيرفع مفسر Python فورًا خطأ **`NameError`** لأن اسم المتغير غير معرّف خارج الدالة — حتى لو كانت الدالة تحتوي على `return x`!\n- **كيف نُخرج القيمة بشكل صحيح؟**\nنستدعي الدالة ونخزّن القيمة التي تُرجعها `return` داخل متغير خارجي مثل `result = test()` ثم نستخدم `result`.',
          },
        },
        {
          id: 'ict-t-u1-l4-s3-fig-scope',
          type: 'imageTile',
          data: {
            src: 'ict/u1/fig-local-scope.png',
            alt: 'رسم توضيحي للنطاق المحلي للمتغيرات Local Scope وسبب خطأ NameError وكيفية استقبال القيمة بـ return',
            caption: 'جدار النطاق المحلي يحجب المتغيرات المعرفة داخل الدالة عن الخارج (NameError)، وتخرج القيمة عبر return فقط (ص ٤٨ و٥١).',
            aspectRatio: '16/10',
            zoomable: true,
            kind: 'diagram',
          },
        },
        {
          id: 'ict-t-u1-l4-s3-cv-nameerror',
          type: 'codeView',
          data: {
            title: 'مثال توضيحي (ص ٥١): لماذا يظهر خطأ NameError عند قراءة x خارج الدالة؟',
            code: 'def test():\n    x = 10\n    return x\n\n# السطر التالي يطلق NameError لأن x متغير محلي داخل test فقط\nprint(x)',
            runnable: false,
            highlightLines: [2, 6],
            caption:
              'تنبيه: هذا الكود التوضيحي لا يُنفذ بنجاح عمدًا؛ لأن x متغير محلي داخل test() لا يُرى في النطاق الخارجي، فيرفع السطر الأخير NameError.',
          },
        },
        {
          id: 'ict-t-u1-l4-s3-cv-fixed',
          type: 'codeView',
          data: {
            title: 'الحل الصحيح: استقبال القيمة المعادة من return في متغير خارجي',
            code: 'def test():\n    x = 10\n    return x\n\nresult = test()\nprint("Value:", result)',
            runnable: true,
            highlightLines: [3, 5, 6],
            caption:
              'عندما نستدعي test() ونخزّن ناتج return في result، تصبح القيمة 10 متاحة خارج الدالة ونطبعها بأمان دون أي خطأ.',
          },
        },
        {
          id: 'ict-t-u1-l4-s3-po-scope',
          type: 'predictOutput',
          data: {
            title: 'توقّع المخرج: اختبار الوصول إلى متغير محلي من خارج الدالة',
            prompt:
              'في مثال كتاب الوزارة (ص ٥١)، ما النتيجة المتوقعة عند تشغيل الكود التالي دون استدعاء الدالة؟',
            code: 'def circle_area(radius):\n    pi = 3.14\n    area = pi * radius * radius\n    return area\n\nprint(pi)',
            runnable: false,
            options: [
              {
                id: 'po-s3-a',
                text: 'خطأ NameError لأن pi متغير محلي غير معرّف خارج الدالة',
                isCorrect: true,
                feedback:
                  'دقيق جدًا يا متعلم! المتغير pi عُرّف داخل circle_area فقط (Local Scope)، لذا لا يمكن الوصول إليه من خارج الدالة.',
              },
              {
                id: 'po-s3-b',
                text: '3.14',
                isCorrect: false,
                feedback:
                  'المتغير pi محلي داخل circle_area ولا يُرى خارجها، كما أننا لم نستدعِ الدالة أصلًا.',
              },
              {
                id: 'po-s3-c',
                text: 'None',
                isCorrect: false,
                feedback:
                  'لا تطبع Python القيمة None، بل تطلق خطأ NameError لعدم وجود اسم pi في النطاق الخارجي.',
              },
              {
                id: 'po-s3-d',
                text: '0',
                isCorrect: false,
                feedback:
                  'لغة Python لا تنشئ متغيرًا بقيمة 0 تلقائيًا، بل ترفع NameError.',
              },
            ],
            explanation:
              'المتغير pi متغير محلي داخل دالة circle_area؛ ومحاولة طباعته مباشرة من خارج الدالة ترفع خطأ NameError.',
          },
        },
        {
          id: 'ict-t-u1-l4-s3-po-reuse',
          type: 'predictOutput',
          data: {
            title: 'توقّع المخرج: استدعاء الدالة وجمع ناتجين معادين بـ return',
            prompt: 'تتبّع القيم المعادة من استدعاء `square(n)` مرتين ثم جمعهما:',
            code: 'def square(n):\n    return n * n\n\na = square(3)\nb = square(4)\nprint(a + b)',
            runnable: true,
            expectedOutput: '25',
            options: [
              {
                id: 'po-s3r-a',
                text: '25',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! ترجع square(3) القيمة 9 وتُخزن في a، وترجع square(4) القيمة 16 وتُخزن في b، ويكون a + b = 25.',
              },
              {
                id: 'po-s3r-b',
                text: '14',
                isCorrect: false,
                feedback:
                  'الدالة تضرب n * n (تربيع) لا n * 2، لذا square(3) = 9 وsquare(4) = 16.',
              },
              {
                id: 'po-s3r-c',
                text: '49',
                isCorrect: false,
                feedback:
                  'لا يُجمع العددان قبل التربيع (3 + 4)^2، بل تُربع كل قيمة على حدة ثم يُجمع الناتجان.',
              },
              {
                id: 'po-s3r-d',
                text: 'خطأ NameError',
                isCorrect: false,
                feedback:
                  'هنا لم نقرأ المتغير المحلي n من الخارج، بل استدعينا الدالة وخزنّا نواتج return في المتغيرين الخارجيين a وb.',
              },
            ],
            explanation:
              'بفضل return نستطيع استدعاء square() أكثر من مرة وحفظ النواتج في a وb ثم جمعهما (9 + 16 = 25).',
          },
        },
        {
          id: 'ict-t-u1-l4-s3-sb-scope',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'اصطد خطأ النطاق المحلي (NameError) في استدعاء الدالة',
            prompt:
              'أُرجعت المساحة في المتغير `result` بنجاح، لكن سطر الطباعة حاول قراءة المتغير المحلي `area` مباشرة فظهر `NameError`! اضغط على السطر الخاطئ وأصلحه:',
            code: 'def rect_area(w, h):\n    area = w * h\n    return area\n\nresult = rect_area(4, 5)\nprint(area)',
            bugLine: 6,
            fixedLine: 'print(result)',
            lineFeedback: {
              1: 'السطر ١ سليم: تعريف الدالة بمعاملين w وh صحيح.',
              2: 'السطر ٢ سليم: حساب area داخل جسم الدالة صحيح.',
              3: 'السطر ٣ سليم: إرجاع القيمة بـ return area صحيح.',
              5: 'السطر ٥ سليم: تخزين القيمة المعادة في result صحيح.',
            },
            fixExplanation:
              'المتغير area محلي داخل rect_area ولا يُرى خارجها، بينما القيمة المعادة خُزّنت بالفعل في المتغير الخارجي result؛ لذا نصلح السطر ٦ ليصبح: print(result)',
          },
        },
        {
          id: 'ict-t-u1-l4-s3-cl-fill',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'تدريب موجّه (١): إكمال دالة تُرجع ثلاثة أضعاف العدد',
            prompt:
              'أكمل موضع `___` داخل الدالة `triple(n)` لتُرجع القيمة `n * 3` باستخدام `return` ثم يطبع البرنامج ناتج استدعائها:',
            starterCode: 'def triple(n):\n    ___\n\nnum = int(input())\nprint(triple(num))',
            solutionCode: 'def triple(n):\n    return n * 3\n\nnum = int(input())\nprint(triple(num))',
            checks: [
              {
                id: 'ict-c-l4-s3-fill-1',
                label: 'إدخال 4 يرجع ويطبع 12',
                stdin: ['4'],
                expectedOutputRegex: '^12$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l4-s3-fill-2',
                label: 'إدخال 10 يرجع ويطبع 30',
                stdin: ['10'],
                expectedOutputRegex: '^30$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l4-s3-fill-3',
                label: 'إدخال 0 يرجع ويطبع 0',
                stdin: ['0'],
                expectedOutputRegex: '^0$',
                fullStdout: true,
              },
            ],
            hint: 'استخدم الكلمة المفتاحية return متبوعة بـ n * 3 مع الحفاظ على 4 مسافات بادئة.',
            hints: [
              'نريد من الدالة إرجاع الناتج إلى موضع الاستدعاء داخل print(triple(num)).',
              'إذا استخدمت print(n * 3) بدل return سيطبع البرنامج None في السطر التالي.',
              'استبدل ___ بالسطر: return n * 3',
            ],
            quickChips: ['return n * 3', 'n * 3', 'return n'],
          },
        },
        {
          id: 'ict-t-u1-l4-s3-cl-scaff',
          type: 'codeLab',
          data: {
            mode: 'scaffolded',
            title: 'تدريب التجميع الموجّه (٢): دالة بمعاملين لحساب مساحة المستطيل',
            prompt:
              'أكمل موضعي `___` داخل الدالة `rect_area(length, width)` لحساب المساحة `area = length * width` وإرجاعها عبر `return area`:',
            starterCode:
              'def rect_area(length, width):\n    ___\n    ___\n\nl = float(input())\nw = float(input())\nprint(rect_area(l, w))',
            solutionCode:
              'def rect_area(length, width):\n    area = length * width\n    return area\n\nl = float(input())\nw = float(input())\nprint(rect_area(l, w))',
            checks: [
              {
                id: 'ict-c-l4-s3-scaff-1',
                label: 'الطول 5 والعرض 4 يعطيان 20.0',
                stdin: ['5', '4'],
                expectedOutputRegex: '^20\\.0$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l4-s3-scaff-2',
                label: 'الطول 3.5 والعرض 2 يعطيان 7.0',
                stdin: ['3.5', '2'],
                expectedOutputRegex: '^7\\.0$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l4-s3-scaff-3',
                label: 'الطول 10 والعرض 2.5 يعطيان 25.0',
                stdin: ['10', '2.5'],
                expectedOutputRegex: '^25\\.0$',
                fullStdout: true,
              },
            ],
            hint: 'احسب area = length * width في السطر الأول داخل الدالة، ثم أرجعها بـ return area.',
            hints: [
              'تذكّر أن length وwidth هما المعاملان اللذان يستقبلان القيمتين l وw.',
              'أنشئ متغيرًا محليًا area يساوي حاصل ضرب length * width ثم أرجعه بـ return.',
              'اكتب في جسم الدالة:\narea = length * width\nreturn area',
            ],
            quickChips: ['area = length * width', 'return area', 'return length * width'],
          },
        },
      ],
    },

    // =======================================================================
    // Section 4: Activity — التطبيق العملي بالكتاب والأنشطة والتقييم التحريري
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l4-s4',
      title: 'رابعًا: التطبيق العملي بالكتاب (مساحة الدائرة) والتقييم التحريري',
      kind: 'activity',
      tiles: [
        {
          id: 'ict-t-u1-l4-s4-model',
          type: 'richText',
          data: {
            heading: 'النموذج الذهني: ربط البرمجة بالرياضيات في تدريب الكتاب (ص ٤٥–٤٧)',
            variant: 'callout',
            body: 'في تطبيق كتاب الوزارة (ص ٤٥–٤٧)، حوّلنا قانون **مساحة الدائرة = π × نصف القطر × نصف القطر** إلى دالة `circle_area(radius)`، ثم طوّرناها خطوة متقدمة:\n١. استبدال `print("Area =", area)` بجملة **`return area`**.\n٢. بفضل `return` أصبح بإمكاننا حفظ الناتج في متغير خارجي (`result = circle_area(5)`) أو جمع مساحتي دائرتين معًا (`circle_area(5) + circle_area(10)`).\n٣. وبالمثل يمكن بناء دوال شرطية قابلة لإعادة الاستخدام مثل `max_number(a, b)` أو دالة تقييم الدرجات باستخدام `if / else` و`return`.',
          },
        },
        {
          id: 'ict-t-u1-l4-s4-cv-circle',
          type: 'codeView',
          data: {
            title: 'مثال الكتاب المطوّر (ص ٤٦–٤٧): دالة circle_area(radius) باستخدام return',
            code: 'def circle_area(radius):\n    pi = 3.14\n    area = pi * radius * radius\n    return area\n\nresult = circle_area(5)\nprint("r=5:", result)\nprint("r=10:", circle_area(10))\nprint("Total:", result + circle_area(10))',
            runnable: true,
            highlightLines: [2, 3, 4, 6],
            caption:
              'استخدام return مكّننا من طباعة مساحة دائرة نصف قطرها 5 (78.5) و10 (314.0) ثم جمع المساحتين معًا (392.5).',
          },
        },
        {
          id: 'ict-t-u1-l4-s4-cl-circle',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'مشروع تطبيقي حر (١): دالة حساب مساحة الدائرة من الكتاب (ص ٤٦–٤٧)',
            prompt:
              'اكتب برنامجًا يعرّف الدالة `circle_area(radius)` بحيث تستخدم القيمة `pi = 3.14` وتحسب `area = pi * radius * radius` وتُرجع `area` باستخدام `return`، ثم اقرأ قيمة نصف القطر `r = float(input())` واستدعِ الدالة واطبع نتيجتها.',
            starterCode: '# عرّف الدالة circle_area(radius) مع return ثم اقرأ r واطبع المساحة\n',
            solutionCode:
              'def circle_area(radius):\n    pi = 3.14\n    area = pi * radius * radius\n    return area\n\nr = float(input())\nprint(circle_area(r))',
            checks: [
              {
                id: 'ict-c-l4-s4-circle-5',
                label: 'نصف القطر 5 يعطي 78.5',
                stdin: ['5'],
                expectedOutputRegex: '^78\\.5$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l4-s4-circle-10',
                label: 'نصف القطر 10 يعطي 314.0',
                stdin: ['10'],
                expectedOutputRegex: '^314\\.0$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l4-s4-circle-2',
                label: 'نصف القطر 2 يعطي 12.56',
                stdin: ['2'],
                expectedOutputRegex: '^12\\.56$',
                fullStdout: true,
              },
            ],
            hint: 'عرّف def circle_area(radius): وبداخلها pi = 3.14 وarea = pi * radius * radius ثم return area، وخارجها r = float(input()) وprint(circle_area(r)).',
            hints: [
              'تذكّر مسافة الإزاحة (4 مسافات) لجميع أسطر جسم الدالة أسفل def circle_area(radius):.',
              'لا تكتب print داخل الدالة هنا؛ أرجِع area باستخدام return area ثم اطبع النتيجة خارج الدالة.',
              'الكود الكامل:\ndef circle_area(radius):\n    pi = 3.14\n    area = pi * radius * radius\n    return area\n\nr = float(input())\nprint(circle_area(r))',
            ],
            quickChips: [
              'def circle_area(radius):',
              '    pi = 3.14',
              '    area = pi * radius * radius',
              '    return area',
              'r = float(input())',
              'print(circle_area(r))',
            ],
          },
        },
        {
          id: 'ict-t-u1-l4-s4-cl-grade',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'مشروع تطبيقي حر (٢): دالة تقييم الدرجات القابلة لإعادة الاستخدام',
            prompt:
              'أنشئ دالة باسم `evaluate_grade(score)` تستقبل الدرجة وتُرجع باستخدام `if / else` و`return`: `"Excellent"` إذا كانت `score >= 85`، أو `"Pass"` إذا كانت `score >= 50`، أو `"Fail"` إذا كانت أقل من `50`. ثم اقرأ درجتين `s1 = int(input())` و`s2 = int(input())` واطبع نتيجة استدعاء الدالة لكل منهما في سطر مستقل.',
            starterCode: '# عرّف الدالة evaluate_grade(score) ثم استدعها لدرجتين s1 و s2\n',
            solutionCode:
              'def evaluate_grade(score):\n    if score >= 85:\n        return "Excellent"\n    else:\n        if score >= 50:\n            return "Pass"\n        else:\n            return "Fail"\n\ns1 = int(input())\ns2 = int(input())\nprint(evaluate_grade(s1))\nprint(evaluate_grade(s2))',
            checks: [
              {
                id: 'ict-c-l4-s4-grade-1',
                label: 'الدرجتان 90 و45 تعطيان Excellent ثم Fail',
                stdin: ['90', '45'],
                expectedOutputRegex: '^Excellent\\nFail$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l4-s4-grade-2',
                label: 'الدرجتان الحدية 50 و85 تعطيان Pass ثم Excellent',
                stdin: ['50', '85'],
                expectedOutputRegex: '^Pass\\nExcellent$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l4-s4-grade-3',
                label: 'الدرجتان 72 و30 تعطيان Pass ثم Fail',
                stdin: ['72', '30'],
                expectedOutputRegex: '^Pass\\nFail$',
                fullStdout: true,
              },
            ],
            hint: 'استخدم def evaluate_grade(score): مع جمل if / else متداخلة وreturn في كل مسار، ثم استدعِ الدالة مرتين لـ s1 وs2.',
            hints: [
              'ابدأ بـ if score >= 85: return "Excellent"، وداخل else: افحص if score >= 50:.',
              'تأكّد من استخدام علامة >= للحدود 85 و50، وإرجاع النص بـ return لا print.',
              'خارج الدالة اقرأ s1 = int(input()) وs2 = int(input()) ثم اطبع evaluate_grade(s1) وevaluate_grade(s2).',
            ],
            quickChips: [
              'def evaluate_grade(score):',
              '    if score >= 85:',
              '        return "Excellent"',
              '    else:',
              '        if score >= 50:',
              '            return "Pass"',
              '        else:',
              '            return "Fail"',
            ],
          },
        },
        {
          id: 'ict-t-u1-l4-s4-match',
          type: 'matchingPairs',
          data: {
            prompt: 'صِل كل مفهوم برمجي في الدوال بوظيفته الدقيقة في لغة Python:',
            pairs: [
              {
                id: 'l4-m-1',
                left: 'def',
                right: 'كلمة مفتاحية لتعريف الدالة وبدئها في Python',
              },
              {
                id: 'l4-m-2',
                left: 'Parameters',
                right: 'أسماء متغيرات بين () عند تعريف الدالة لتمثل المدخلات',
              },
              {
                id: 'l4-m-3',
                left: 'Arguments',
                right: 'القيم الفعلية المرسلة داخل () عند استدعاء الدالة',
              },
              {
                id: 'l4-m-4',
                left: 'return',
                right: 'تُرجع قيمة من الدالة لتخزينها في متغير واستخدامها لاحقًا',
              },
              {
                id: 'l4-m-5',
                left: 'NameError',
                right: 'خطأ يظهر عند محاولة قراءة متغير محلي من خارج الدالة',
              },
            ],
            feedback: {
              correct:
                'ربط متقن يا متعلم! تميّز الآن بدقة بين التعريف والاستدعاء وreturn والنطاق المحلي.',
              incorrect:
                'راجع الفرق بين المعاملات عند التعريف والوسائط عند الاستدعاء، ودور return مقابل النطاق المحلي.',
            },
          },
        },
        {
          id: 'ict-t-u1-l4-s4-sort',
          type: 'sortingBuckets',
          data: {
            prompt:
              'صنّف العبارات والعمليات التالية إلى ما يقع في «تعريف الدالة والنطاق المحلي» أو «استدعاء الدالة والنطاق الخارجي»:',
            buckets: [
              {
                id: 'def-local',
                label: 'تعريف الدالة والنطاق المحلي',
                description: 'داخل جسم الدالة أو سطر def',
              },
              {
                id: 'call-outer',
                label: 'استدعاء الدالة والنطاق الخارجي',
                description: 'خارج الدالة عند تمرير القيم واستقبال الناتج',
              },
            ],
            items: [
              { id: 'fn-s-1', text: 'كتابة السطر def circle_area(radius):', bucketId: 'def-local' },
              {
                id: 'fn-s-2',
                text: 'تمرير الوسائط الفعلية عند add_numbers(3, 5)',
                bucketId: 'call-outer',
              },
              {
                id: 'fn-s-3',
                text: 'المتغير المحلي pi = 3.14 غير المرئي خارج الدالة',
                bucketId: 'def-local',
              },
              {
                id: 'fn-s-4',
                text: 'تخزين القيمة المعادة في result = circle_area(5)',
                bucketId: 'call-outer',
              },
              { id: 'fn-s-5', text: 'إعادة الناتج عبر return area', bucketId: 'def-local' },
              {
                id: 'fn-s-6',
                text: 'ظهور NameError عند طباعة متغير محلي مباشرة من الخارج',
                bucketId: 'call-outer',
              },
            ],
            feedback: {
              correct:
                'تصنيف ممتاز يا متعلم! فهمت حدود النطاق المحلي وكيفية عبور القيمة للخارج عبر return.',
              incorrect:
                'تذكّر: تعريف الدالة والمتغيرات المحلية وreturn تقع داخل الدالة، بينما تمرير Arguments وتخزين النتيجة يحدثان خارجها.',
            },
          },
        },
        {
          id: 'ict-t-u1-l4-s4-sa',
          type: 'shortAnswer',
          data: {
            questionId: 'ict-q-l4-s4-return-scope',
            prompt:
              'قارن بين استخدام `print()` واستخدام `return` داخل الدالة في Python، ثم اشرح سبب ظهور خطأ `NameError` عند محاولة طباعة متغير محلي (مثل `x = 10` أو `pi = 3.14`) من خارج الدالة، واكتب مثالًا صحيحًا لدالة تُرجع ناتجًا وتُخزّنه في متغير خارجي مثل `result`.',
            placeholder: 'اكتب المقارنة بين print() وreturn، ثم سبب NameError، ثم المثال الصحيح...',
            hint: 'وضّح أن print() تعرض على الشاشة فقط وتخزن None، وأن return تُرجع القيمة لمتغير، وأن المتغير المحلي غير مرئي خارج الدالة فيطلق NameError، ثم اكتب def square(x): return x * x و result = square(5).',
            quickChips: [
              'print() تعرض على الشاشة فقط وتُرجع None',
              'return تُرجع القيمة للتخزين في متغير',
              'متغير محلي غير مرئي خارج الدالة',
              'NameError',
              'def square(x):',
              'return x * x',
              'result = square(5)',
              'print(result)',
            ],
            modelAnswer:
              '١. تعرض دالة print() القيمة على الشاشة فقط دون إرجاعها للبرنامج، ولذلك تخزّن القيمة الفارغة None إذا أُسند الاستدعاء إلى متغير؛ بينما تُرجع جملة return القيمة إلى موضع الاستدعاء لتخزينها في متغير واستخدامها في عمليات أخرى.\n٢. المتغير المعرّف داخل الدالة (مثل x = 10 أو pi = 3.14) هو متغير محلي النطاق (Local Scope) لا يُرى من خارج الدالة، لذا يظهر خطأ NameError عند محاولة طباعته مباشرة من خارج الدالة.\n٣. المثال الصحيح لإخراج القيمة واستخدامها:\ndef square(x):\n    return x * x\nresult = square(5)\nprint(result)',
            localKeywords: [
              'الشاشة',
              'None',
              'متغير',
              'محلي',
              'خارج الدالة',
              'NameError',
            ],
            localFormulaTokens: [
              'def',
              'return',
              'result = square(5)',
              'print(result)',
            ],
          },
        },
      ],
    },

    // =======================================================================
    // Section 5: تدريبات الكتاب الكاملة (١): صواب أم خطأ (20 سؤالًا — ص ٤٧–٤٨)
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l4-s5',
      title: 'تدريبات الكتاب الكاملة (١): صواب أم خطأ (٢٠ سؤالًا)',
      kind: 'assessment',
      tiles: [
        {
          id: 'ict-t-u1-l4-s5-tf01',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٧)`,
            randomizeOptions: false,
            question:
              '١. الدالة (Function) هي مجموعة من التعليمات البرمجية تُكتب مرة واحدة وتُستخدم عدة مرات.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'أحسنت يا متعلم! هذا هو التعريف الحرفي للدالة في كتاب الوزارة ص ٤٤.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ راجع تعريف الدالة في بداية الدرس الرابع (ص ٤٤).',
              },
            ],
            explanation:
              'الدالة مجموعة تعليمات برمجية تُكتب مرة واحدة وتُستدعى عدة مرات لتجنب التكرار.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf02',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٧)`,
            randomizeOptions: false,
            question: '٢. المعاملات (Parameters) هي قيم تُرجعها الدالة بعد تنفيذها.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'انتبه! المعاملات هي قيم/متغيرات نُرسلها إلى الدالة عند تعريفها لتعمل عليها، أما القيم المعادة فتُرجعها جملة return.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! المعاملات تمثل المدخلات التي نرسلها للدالة، وليست القيم التي تُرجعها الدالة.',
              },
            ],
            explanation:
              'المعاملات (Parameters) هي المدخلات التي نرسلها إلى الدالة لتعمل عليها، بينما تُستخدم return لإرجاع الناتج.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf03',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٧)`,
            randomizeOptions: false,
            question: '٣. الكلمة المفتاحية def تُستخدم لتعريف الدالة في بايثون.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'صحيح! نبدأ كل تعريف دالة في Python بالكلمة المفتاحية def (ص ٤٥).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ def هي الكلمة المفتاحية المقررة لتعريف الدوال في Python.',
              },
            ],
            explanation: 'تُستخدم الكلمة المفتاحية def (اختصار define) لتعريف الدالة في بايثون.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf04',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٧)`,
            randomizeOptions: false,
            question:
              '٤. عند استدعاء الدالة add_numbers(3, 5)، فإن القيم 3 و 5 تُسمى Arguments وليس Parameters.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! القيم الفعلية عند الاستدعاء تُسمى Arguments، أما الأسماء عند التعريف (a, b) فتُسمى Parameters.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ الوسائط (Arguments) هي القيم الممررة وقت الاستدعاء مثل 3 و5.',
              },
            ],
            explanation:
              'عند الاستدعاء add_numbers(3, 5) تُسمى القيم الفعلية المرسلة 3 و5 وسائط (Arguments).',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf05',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٧)`,
            randomizeOptions: false,
            question: '٥. الدالة يمكن أن تحتوي على معامل واحد فقط كحد أقصى.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'غير صحيح! درسنا بالفعل دوالًا بمعاملين مثل add_numbers(a, b) في ص ٤٥، بل يمكن أن تضم صفرًا أو عدة معاملات.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'ممتاز! يمكن للدالة أن تحتوي على أكثر من معامل (مثل a, b أو a, b, c) أو لا تحتوي على أي معاملات.',
              },
            ],
            explanation:
              'تستطيع الدالة في Python استقبال أي عدد من المعاملات (صفر أو واحد أو أكثر) مثل add_numbers(a, b).',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf06',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٧)`,
            randomizeOptions: false,
            question: '٦. في الكود def circle_area(radius):، فإن radius هو اسم الدالة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'فخ شائع! اسم الدالة هو circle_area، أما المتغير radius داخل القوسين فهو المعامل (Parameter) (ص ٤٦).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! circle_area هو اسم الدالة، بينما radius هو المعامل الخاص بنصف القطر.',
              },
            ],
            explanation:
              'في def circle_area(radius): اسم الدالة هو circle_area، وradius هو المعامل (Parameter).',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf07',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٧)`,
            randomizeOptions: false,
            question:
              '٧. الكلمة return تُستخدم لإرجاع قيمة من الدالة إلى المكان الذي استُدعيت منه.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'أحسنت! تُعيد return القيمة الناتجة لموضع الاستدعاء لتخزينها في متغير أو حسابها لاحقًا (ص ٤٧).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ هذه هي الوظيفة الأساسية للكلمة المفتاحية return.',
              },
            ],
            explanation: 'تُرجع جملة return الناتج من الدالة إلى المكان الذي استُدعيت منه.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf08',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٧)`,
            randomizeOptions: false,
            question: '٨. الدالة التي تستخدم print() فقط داخلها (دون return) تُرجع قيمة يمكن تخزينها في متغير.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'خطأ! دالة print() تعرض القيمة على الشاشة فقط وترجع القيمة الفارغة None؛ لتخزين قيمة في متغير نستخدم return.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! print() للعرض فقط وتعيد None، أما إرجاع القيمة للتخزين فيكون بـ return.',
              },
            ],
            explanation:
              'الدالة التي تكتفي بـ print() بدون return لا تُرجع الناتج للتخزين في متغير بل تُرجع None.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf09',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٧)`,
            randomizeOptions: false,
            question: '٩. مساحة الدائرة = π × نصف القطر × نصف القطر.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'صحيح! وهذا هو القانون المستخدم في كود area = pi * radius * radius (ص ٤٥).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ راجع قانون مساحة الدائرة في ص ٤٥.',
              },
            ],
            explanation: 'قانون مساحة الدائرة المعتمد في الدرس هو: π × نصف القطر × نصف القطر.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf10',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٧)`,
            randomizeOptions: false,
            question:
              '١٠. يمكن تغيير قيمة المعامل عند كل استدعاء للدالة للحصول على نتائج مختلفة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'أحسنت! مثل استدعاء circle_area(5) ثم circle_area(10) للحصول على مساحتين مختلفتين (ص ٤٦).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ هذه هي الفائدة الأساسية من وجود المعاملات في الدالة.',
              },
            ],
            explanation:
              'بتغيير الوسيط الممرر للمعامل عند كل استدعاء تعمل الدالة على بيانات جديدة وتعطي نتائج مختلفة.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf11',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٨)`,
            randomizeOptions: false,
            question: '١١. الكود التالي يُخزّن ناتج الجمع (5) في المتغير result: def add(a, b): print(a + b) ثم result = add(2, 3)',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'غير صحيح! دالة add هنا تستخدم print(a + b) بدل return a + b؛ لذا يخزن السطر result = add(2, 3) القيمة الفارغة None في result وليس ناتج الجمع 5.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! تخزين ناتج الدالة في result يتطلب استخدام return a + b لا print(a + b) التي ترجع None.',
              },
            ],
            explanation:
              'لأن الدالة استخدمت print(a + b) بدل return a + b، فإن result = add(2, 3) يخزّن None في result وليس 5.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf12',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٨)`,
            randomizeOptions: false,
            question:
              '١٢. المتغير pi = 3.14 داخل دالة circle_area يمكن الوصول إليه من خارج الدالة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'خطأ! المتغير pi معرّف داخل الدالة فهو متغير محلي (Local Scope) لا يُرى من خارجها ومحاولة قراءته تسبب NameError.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! pi متغير محلي داخل الدالة ولا يمكن الوصول إليه مباشرة من خارجها.',
              },
            ],
            explanation:
              'المتغيرات المعرّفة داخل الدالة محلية النطاق (Local Scope) ولا يمكن الوصول إليها من خارج الدالة.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf13',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٨)`,
            randomizeOptions: false,
            question: '١٣. الدوال تُساعد في تجنب تكرار الكود وتنظيم البرنامج.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'أحسنت! تجنب التكرار وتنظيم الكود هما السبب الرئيسي لاستخدام الدوال (ص ٤٤).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ الدوال تجعل البرنامج أكثر تنظيمًا وتمنع تكرار الأوامر.',
              },
            ],
            explanation: 'تساعد الدوال على تجنب تكرار الكود وتنظيم البرنامج وتسهيل صيانته.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf14',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٨)`,
            randomizeOptions: false,
            question: '١٤. circle_area(5) و circle_area(10) يُعطيان نفس النتيجة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'انتبه! circle_area(5) يعطي 78.5، بينما circle_area(10) يعطي 314.0 لاختلاف قيمة نصف القطر الممررة (ص ٤٦).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! تغير الوسيط من 5 إلى 10 يغير النتيجة من 78.5 إلى 314.0.',
              },
            ],
            explanation: 'تختلف النتيجة باختلاف قيمة المعامل radius: 78.5 لنصف القطر 5 و314.0 لنصف القطر 10.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf15',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٨)`,
            randomizeOptions: false,
            question: '١٥. يمكن استخدام return أكثر من مرة داخل نفس الدالة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'صحيح! كما في دالة max_number(a, b) التي تستخدم return في فرع if وreturn أخرى في فرع else (ص ٥٢).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ يجوز وضع أكثر من جملة return داخل مسارات شرطية مختلفة في الدالة نفسها.',
              },
            ],
            explanation:
              'يمكن كتابة أكثر من return في الدالة نفسها داخل مسارات شرطية منفصلة (مثل if وelse).',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf16',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٨)`,
            randomizeOptions: false,
            question: '١٦. الدالة يجب أن تحتوي على return دائمًا لتعمل بشكل صحيح.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'غير صحيح! الدالة التي تطبع رسالة فقط مثل greet(name) أو add_numbers(a, b) تعمل بشكل صحيح تمامًا دون return (ص ٤٥ و٥٠).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! وجود return اختياري حسب المهمة؛ فبعض الدوال تنفذ الطباعة فقط وتعمل بنجاح.',
              },
            ],
            explanation:
              'لا يشترط أن تحتوي كل دالة على return؛ إذ تعمل دوال العرض والطباعة مثل greet() بنجاح بدونها.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf17',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٨)`,
            randomizeOptions: false,
            question:
              '١٧. result = circle_area(5) يخزن القيمة 78.5 في المتغير result إذا كانت الدالة تستخدم return.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! هذا تمامًا ما طبّقناه في حل الكتاب ص ٤٧: 3.14 * 5 * 5 = 78.5 وتُخزن في result.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ عند استخدام return area تُحفظ القيمة 78.5 داخل المتغير result.',
              },
            ],
            explanation:
              'تحسب circle_area(5) القيمة 3.14 * 5 * 5 = 78.5 وتعيدها عبر return لتُخزّن في result.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf18',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٨)`,
            randomizeOptions: false,
            question: '١٨. المعاملات تُكتب داخل الأقواس () عند تعريف الدالة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'ممتاز! كما في الصيغة العامة def function_name(parameters): (ص ٤٥).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ مكان المعاملات هو داخل القوسين () بعد اسم الدالة.',
              },
            ],
            explanation: 'تُكتب أسماء المعاملات بين القوسين () في سطر تعريف الدالة def.',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf19',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٨)`,
            randomizeOptions: false,
            question: '١٩. الدالة add_numbers(a, b) يمكن استدعاؤها بـ add_numbers(3) فقط.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'خطأ! الدالة معرّفة بمعاملين (a, b) وليس لهما قيم افتراضية؛ لذا استدعاؤها بوسيط واحد يسبب خطأ نقص معامل (TypeError).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! لا بد من تمرير قيمتين مطابقتين للمعاملين a وb عند الاستدعاء.',
              },
            ],
            explanation:
              'استدعاء دالة بمعاملين باستخدام قيمة واحدة فقط يسبب خطأ نقص معامل (TypeError).',
          },
        },
        {
          id: 'ict-t-u1-l4-s5-tf20',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٤٨)`,
            randomizeOptions: false,
            question: '٢٠. استخدام الدوال يجعل الكود أسهل في الفهم والصيانة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'صحيح! تقسيم البرنامج إلى دوال منظمة يسهّل قراءته وتعديله وإعادة استخدامه (ص ٤٤ و٤٧).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ تسهيل الفهم والصيانة من أهم مزايا الدوال.',
              },
            ],
            explanation: 'تنظم الدوال الشيفرة البرمجية وتجعلها أوضح وأسهل في التعديل والصيانة.',
          },
        },
      ],
    },

    // =======================================================================
    // Section 6: تدريبات الكتاب الكاملة (٢): الاختيار من متعدد (20 سؤالًا — ص ٤٨–٥٢)
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l4-s6',
      title: 'تدريبات الكتاب الكاملة (٢): الاختيار من متعدد (٢٠ سؤالًا)',
      kind: 'assessment',
      tiles: [
        {
          id: 'ict-t-u1-l4-s6-mcq01',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤٨)`,
            question: '١. ما هو التعريف الصحيح للدالة (Function) في البرمجة؟',
            options: [
              {
                id: 'opt-a',
                text: 'متغير يخزن قيمة واحدة',
                isCorrect: false,
                feedback: 'المتغير العادي يخزن بيانات، أما الدالة فتحفظ تعليمات برمجية قابلة للاستدعاء.',
              },
              {
                id: 'opt-b',
                text: 'حلقة تكرارية تنفذ أوامر محددة',
                isCorrect: false,
                feedback: 'الحلقة التكرارية مثل for تكرر أوامر في موضعها فقط ولا تُعرّف وحدة باسم مستقل.',
              },
              {
                id: 'opt-c',
                text: 'مجموعة من التعليمات البرمجية تُكتب مرة واحدة وتُستخدم عدة مرات',
                isCorrect: true,
                feedback: 'أحسنت يا متعلم! هذا هو التعريف المنهجي الدقيق للدالة في كتاب الوزارة ص ٤٤.',
              },
              {
                id: 'opt-d',
                text: 'شرط يتحقق من صحة قيمة معينة',
                isCorrect: false,
                feedback: 'التحقق من الشرط وظيفة جملة if وليس تعريف الدالة.',
              },
            ],
            explanation: 'الدالة (Function) هي مجموعة تعليمات برمجية تُكتب مرة واحدة وتُستخدم عدة مرات.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq02',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤٨)`,
            question: '٢. ما هي المعاملات (Parameters) في الدالة؟',
            options: [
              {
                id: 'opt-a',
                text: 'القيم التي تُرجعها الدالة بعد التنفيذ',
                isCorrect: false,
                feedback: 'القيم المعادة هي مخرجات return وليست المعاملات.',
              },
              {
                id: 'opt-b',
                text: 'أسماء المتغيرات التي تُنشأ داخل الدالة',
                isCorrect: false,
                feedback:
                  'المتغيرات المنشأة داخل جسم الدالة مثل pi أو area هي متغيرات محلية وليست معاملات المدخلات.',
              },
              {
                id: 'opt-c',
                text: 'القيم التي نُرسلها إلى الدالة لتعمل عليها',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! هذا هو نص تعريف المعاملات في كتاب الوزارة ص ٤٤: قيم نرسلها إلى الدالة لتعمل عليها.',
              },
              {
                id: 'opt-d',
                text: 'الأخطاء التي تظهر عند تشغيل البرنامج',
                isCorrect: false,
                feedback: 'الأخطاء تُسمى Errors مثل NameError ولا علاقة لها بتعريف المعاملات.',
              },
            ],
            explanation: 'المعاملات (Parameters) هي المدخلات/القيم التي نُرسلها إلى الدالة لتعمل عليها.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq03',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤٨)`,
            question: '٣. أي كلمة مفتاحية تُستخدم لتعريف الدالة في بايثون؟',
            options: [
              {
                id: 'opt-a',
                text: 'function',
                isCorrect: false,
                feedback: 'تُستخدم كلمة function في لغات أخرى مثل JavaScript، لا في Python.',
              },
              {
                id: 'opt-b',
                text: 'define',
                isCorrect: false,
                feedback: 'تختصر Python كلمة define إلى ثلاثة أحرف فقط هي def.',
              },
              {
                id: 'opt-c',
                text: 'def',
                isCorrect: true,
                feedback: 'ممتاز يا متعلم! الكلمة المفتاحية لتعريف الدوال في Python هي def (ص ٤٥).',
              },
              {
                id: 'opt-d',
                text: 'func',
                isCorrect: false,
                feedback: 'الكلمة func غير صالحة لتعريف الدوال في Python.',
              },
            ],
            explanation: 'تُعرَّف الدالة في بايثون باستخدام الكلمة المفتاحية def.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq04',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤٩)`,
            question: '٤. في الكود `def greet(name):`، ما هو `name`؟',
            options: [
              {
                id: 'opt-a',
                text: 'اسم الدالة',
                isCorrect: false,
                feedback: 'اسم الدالة هنا هو greet المكتوب قبل القوسين مباشرة.',
              },
              {
                id: 'opt-b',
                text: 'معامل (Parameter) للدالة',
                isCorrect: true,
                feedback: 'صحيح! المتغير المكتوب داخل القوسين عند تعريف الدالة هو معامل (Parameter).',
              },
              {
                id: 'opt-c',
                text: 'نوع البيانات',
                isCorrect: false,
                feedback: 'name اسم معامل يستقبل القيمة الممررة وليس نوع بيانات مثل int أو str.',
              },
              {
                id: 'opt-d',
                text: 'قيمة ثابتة',
                isCorrect: false,
                feedback: 'تتغير قيمة name في كل استدعاء للدالة حسب الاسم الممرر إليها.',
              },
            ],
            explanation: 'في def greet(name): كلمة greet هي اسم الدالة وname هو المعامل (Parameter).',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq05',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤٩)`,
            question:
              '٥. ما النتيجة المتوقعة للكود التالي؟\n`def add_numbers(a, b):`\n`    result = a + b`\n`    print(result)`\n`add_numbers(3, 5)`',
            options: [
              {
                id: 'opt-a',
                text: 'لا يطبع شيئًا',
                isCorrect: false,
                feedback: 'تم استدعاء الدالة بالفعل في السطر الأخير، وبداخلها أمر print(result).',
              },
              {
                id: 'opt-b',
                text: '8',
                isCorrect: true,
                feedback: 'أحسنت يا متعلم! يستقبل المعاملان 3 و5 ويحسب 3 + 5 = 8 ثم يطبعها (ص ٤٥).',
              },
              {
                id: 'opt-c',
                text: '35',
                isCorrect: false,
                feedback: 'الوسيطان عددان صحيحان (3 و5) لا نصوص، لذا تُجرى عملية جمع حسابية لا دمج نصي.',
              },
              {
                id: 'opt-d',
                text: 'خطأ في البرنامج',
                isCorrect: false,
                feedback: 'الكود صحيح نحويًا ويعمل بلا أي أخطاء.',
              },
            ],
            explanation: 'عند استدعاء add_numbers(3, 5) يصبح result = 3 + 5 = 8 ويُطبع 8.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq06',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤٩)`,
            question: '٦. ما الفرق بين `print()` و `return` داخل الدالة؟',
            options: [
              {
                id: 'opt-a',
                text: 'لا يوجد فرق بينهما',
                isCorrect: false,
                feedback: 'هناك فرق جوهري: print() تعرض فقط وتعيد None، بينما return ترجع القيمة.',
              },
              {
                id: 'opt-b',
                text: 'print() أسرع من return',
                isCorrect: false,
                feedback: 'الفرق وظيفي يتعلق بإعادة القيمة للبرنامج وليس بسرعة التنفيذ.',
              },
              {
                id: 'opt-c',
                text: 'print() يعرض القيمة على الشاشة فقط، بينما return يُرجع القيمة للمتغير',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! هذا هو الفارق الأساسي المعتمد في ص ٤٧ عند تطوير دالة circle_area.',
              },
              {
                id: 'opt-d',
                text: 'return يعرض القيمة على الشاشة فقط',
                isCorrect: false,
                feedback: 'العكس صحيح؛ return لا تطبع على الشاشة من تلقاء نفسها بل تعيد القيمة لموضع الاستدعاء.',
              },
            ],
            explanation:
              'دالة print() تعرض الناتج على الشاشة فقط، أما return فتعيد القيمة لتخزينها في متغير.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq07',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤٩)`,
            question:
              '٧. ما النتيجة المتوقعة للكود التالي؟\n`def circle_area(radius):`\n`    pi = 3.14`\n`    area = pi * radius * radius`\n`    return area`\n`result = circle_area(5)`\n`print(result)`',
            options: [
              {
                id: 'opt-a',
                text: '15.7',
                isCorrect: false,
                feedback: '15.7 هي ناتج 3.14 * 5 فقط، لكن القانون يضرب في radius مرتين.',
              },
              {
                id: 'opt-b',
                text: '31.4',
                isCorrect: false,
                feedback: '31.4 تمثل المحيط (2 * 3.14 * 5) لا المساحة (3.14 * 5 * 5).',
              },
              {
                id: 'opt-c',
                text: '78.5',
                isCorrect: true,
                feedback: 'صحيح يا متعلم! 3.14 * 5 * 5 = 78.5 وتُعاد بـ return وتُخزن في result (ص ٤٧).',
              },
              {
                id: 'opt-d',
                text: '314.0',
                isCorrect: false,
                feedback: '314.0 هي مساحة دائرة نصف قطرها 10 لا 5.',
              },
            ],
            explanation: 'عند radius = 5 يكون الحساب: 3.14 * 5 * 5 = 78.5.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq08',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٠)`,
            question: '٨. إذا استُدعيت الدالة `circle_area(10)`، ما النتيجة المتوقعة؟',
            options: [
              {
                id: 'opt-a',
                text: '31.4',
                isCorrect: false,
                feedback: '31.4 ناتج ضرب 3.14 * 10 مرة واحدة، وينقص الضرب الثاني في 10.',
              },
              {
                id: 'opt-b',
                text: '78.5',
                isCorrect: false,
                feedback: '78.5 هي النتيجة عند استدعاء circle_area(5) لا circle_area(10).',
              },
              {
                id: 'opt-c',
                text: '314.0',
                isCorrect: true,
                feedback: 'أحسنت يا متعلم! 3.14 * 10 * 10 = 314.0 (ص ٤٦).',
              },
              {
                id: 'opt-d',
                text: '628.0',
                isCorrect: false,
                feedback: 'تحقق من الحساب: 3.14 * 100 = 314.0 وليس 628.0.',
              },
            ],
            explanation: 'عند radius = 10 تصبح المساحة 3.14 * 10 * 10 = 314.0.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq09',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٠)`,
            question: '٩. في الاستدعاء `add_numbers(3, 5)`، ما اسم القيم `3` و `5`؟',
            options: [
              {
                id: 'opt-a',
                text: 'Parameters',
                isCorrect: false,
                feedback: 'Parameters هي الأسماء (a, b) في سطر تعريف الدالة، لا القيم الممررة عند الاستدعاء.',
              },
              {
                id: 'opt-b',
                text: 'Arguments',
                isCorrect: true,
                feedback: 'ممتاز! القيم الفعلية التي نمررها عند الاستدعاء تُسمى Arguments (وسائط).',
              },
              {
                id: 'opt-c',
                text: 'Variables',
                isCorrect: false,
                feedback: '3 و5 قيَم عددية ثابتة ممررة كوسائط وليست أسماء متغيرات.',
              },
              {
                id: 'opt-d',
                text: 'Constants',
                isCorrect: false,
                feedback: 'المصطلح المقرر لهذه القيم عند استدعاء الدالة هو Arguments.',
              },
            ],
            explanation: 'القيم الفعلية الممررة عند استدعاء الدالة مثل 3 و5 تُسمى Arguments.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq10',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٠)`,
            question: '١٠. أي من الكود التالي يُعرّف دالة بمعامل واحد فقط؟',
            options: [
              {
                id: 'opt-a',
                text: 'def add(a, b)',
                isCorrect: false,
                feedback: 'هذه الدالة تحتوي على معاملين اثنين (a وb) لا معامل واحد.',
              },
              {
                id: 'opt-b',
                text: 'def multiply()',
                isCorrect: false,
                feedback: 'القوسان هنا فارغان؛ أي أن الدالة بدون أي معاملات (0 معامل).',
              },
              {
                id: 'opt-c',
                text: 'def square(x)',
                isCorrect: true,
                feedback: 'صحيح يا متعلم! بين القوسين معامل واحد فقط هو x.',
              },
              {
                id: 'opt-d',
                text: 'def calc(a, b, c)',
                isCorrect: false,
                feedback: 'هذه الدالة تحتوي على ثلاثة معاملات (a وb وc).',
              },
            ],
            explanation: 'التعريف def square(x) يضم معاملًا واحدًا فقط هو x.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq11',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٠)`,
            question:
              '١١. ما النتيجة المتوقعة للكود التالي؟\n`def greet(name):`\n`    print("Hello", name)`\n`greet("Ahmed")`',
            options: [
              {
                id: 'opt-a',
                text: 'Hello',
                isCorrect: false,
                feedback: 'تطبع الدالة الكلمة "Hello" ثم قيمة المعامل name بعدها.',
              },
              {
                id: 'opt-b',
                text: 'Ahmed',
                isCorrect: false,
                feedback: 'لا تنس الكلمة الأولى "Hello" الموجودة قبل name في جملة print.',
              },
              {
                id: 'opt-c',
                text: 'Hello Ahmed',
                isCorrect: true,
                feedback: 'أحسنت يا متعلم! تفصل print بين القيمتين بمسافة وتطبع Hello Ahmed.',
              },
              {
                id: 'opt-d',
                text: 'name Ahmed',
                isCorrect: false,
                feedback: 'الكلمة الأولى بين التنصيص هي "Hello"، بينما name متغير تُستبدل به القيمة "Ahmed".',
              },
            ],
            explanation: 'يستقبل المعامل name القيمة "Ahmed" فتطبع الدالة Hello Ahmed.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq12',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٠–٥١)`,
            question:
              '١٢. ما الخطأ في الكود التالي؟\n`def add(a, b):`\n`    return a + b`\n`result = add(5)`',
            options: [
              {
                id: 'opt-a',
                text: 'خطأ في كتابة def',
                isCorrect: false,
                feedback: 'سطر التعريف def add(a, b): مكتوب بصياغة صحيحة تمامًا.',
              },
              {
                id: 'opt-b',
                text: 'نقص معامل (قيمة واحدة بدلًا من قيمتين)',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! الدالة تتطلب معاملين (a, b)، لكننا مررنا قيمة واحدة (5) فقط فيحدث خطأ نقص معامل.',
              },
              {
                id: 'opt-c',
                text: 'خطأ في استخدام return',
                isCorrect: false,
                feedback: 'جملة return a + b سليمة تمامًا داخل الدالة.',
              },
              {
                id: 'opt-d',
                text: 'لا يوجد خطأ',
                isCorrect: false,
                feedback: 'عند تشغيل هذا الكود يتوقف البرنامج بخطأ TypeError لعدم تمرير الوسيط الثاني b.',
              },
            ],
            explanation: 'تحتاج add(a, b) إلى قيمتين؛ لذا فإن add(5) يسبّب خطأ نقص معامل.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq13',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥١)`,
            question:
              '١٣. في الكود التالي، هل يمكن الوصول إلى `pi` من خارج الدالة؟\n`def circle_area(radius):`\n`    pi = 3.14`\n`    area = pi * radius * radius`\n`    return area`',
            options: [
              {
                id: 'opt-a',
                text: 'نعم، دائمًا',
                isCorrect: false,
                feedback: 'المتغيرات المعرّفة داخل الدالة محلية ولا تُرى من خارجها.',
              },
              {
                id: 'opt-b',
                text: 'لا، لأنه متغير محلي داخل الدالة',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! المتغير pi أُنشئ داخل جسم الدالة (Local Scope) فلا يمكن الوصول إليه من خارجها.',
              },
              {
                id: 'opt-c',
                text: 'نعم، إذا استُخدم print()',
                isCorrect: false,
                feedback: 'استخدام print(pi) من خارج الدالة يرفع خطأ NameError مباشرة.',
              },
              {
                id: 'opt-d',
                text: 'يعتمد على قيمة radius',
                isCorrect: false,
                feedback: 'النطاق المحلي قاعدة ثابتة في Python لا تتعلق بقيمة radius.',
              },
            ],
            explanation: 'المتغير pi محلي داخل circle_area ولا يمكن الوصول إليه من خارج الدالة.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq14',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥١)`,
            question:
              '١٤. ما النتيجة المتوقعة للكود التالي؟\n`def test():`\n`    x = 10`\n`    return x`\n`print(x)`',
            options: [
              {
                id: 'opt-a',
                text: '10',
                isCorrect: false,
                feedback: 'المتغير x غير مرئي خارج test() حتى مع وجود return x، كما لم تُستدعَ الدالة.',
              },
              {
                id: 'opt-b',
                text: 'خطأ: NameError لأن x غير معرف خارج الدالة',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! x متغير محلي داخل test()؛ لطباعة القيمة كان ينبغي استدعاء test() مثل print(test()).',
              },
              {
                id: 'opt-c',
                text: 'None',
                isCorrect: false,
                feedback: 'لا تطبع print(x) قيمة None، بل تطلق NameError لأن الاسم x غير معرّف خارج الدالة.',
              },
              {
                id: 'opt-d',
                text: '0',
                isCorrect: false,
                feedback: 'لا تسند Python القيمة 0 افتراضيًا للمتغير غير المعرّف، بل ترفع NameError.',
              },
            ],
            explanation: 'بما أن x متغير محلي داخل test() فإن print(x) خارجها يطلق NameError.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq15',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥١)`,
            question: '١٥. ما الغرض من استخدام `return` بدلًا من `print()` في الدالة؟',
            options: [
              {
                id: 'opt-a',
                text: 'جعل البرنامج أبطأ',
                isCorrect: false,
                feedback: 'لا تبطئ return البرنامج؛ بل هدفها نقل القيمة الناتجة للاستفادة منها.',
              },
              {
                id: 'opt-b',
                text: 'عرض النتيجة فقط على الشاشة',
                isCorrect: false,
                feedback: 'عرض النتيجة على الشاشة فقط هو دور print() وليس return.',
              },
              {
                id: 'opt-c',
                text: 'إرجاع القيمة للمتغير لاستخدامها في عمليات أخرى',
                isCorrect: true,
                feedback: 'صحيح يا متعلم! هذه هي الغاية الأساسية التي طبّقناها في ص ٤٧.',
              },
              {
                id: 'opt-d',
                text: 'إنشاء متغير جديد داخل الدالة',
                isCorrect: false,
                feedback: 'إنشاء المتغيرات يتم عبر عامل التعيين = وليس عبر return.',
              },
            ],
            explanation: 'تُرجع return القيمة من الدالة للمتغير الخارجي لاستخدامها في عمليات أخرى.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq16',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥١)`,
            question: '١٦. أي من الكود التالي يُمثل دالة تُرجع قيمة وتُخزن في متغير؟',
            options: [
              {
                id: 'opt-a',
                text: 'def show(x): print(x) ثم show(5)',
                isCorrect: false,
                feedback: 'هذه الدالة تطبع فقط بـ print() ولا تستخدم return ولا تخزّن في متغير.',
              },
              {
                id: 'opt-b',
                text: 'def double(x): return x * 2 ثم result = double(5)',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! الدالة double(x) ترجع القيمة عبر return ثم يُخزن الناتج 10 في المتغير result.',
              },
              {
                id: 'opt-c',
                text: 'def calc(): x = 5 ثم calc()',
                isCorrect: false,
                feedback: 'هذه الدالة لا تحتوي على return ولا تُخزّن ناتجًا في متغير خارجي.',
              },
              {
                id: 'opt-d',
                text: 'def info(): print("Hello") ثم info()',
                isCorrect: false,
                feedback: 'هذه الدالة تعرض "Hello" على الشاشة فقط دون إرجاع قيمة أو تخزينها.',
              },
            ],
            explanation: 'المثال الصحيح هو def double(x): return x * 2 ثم result = double(5).',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq17',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٢)`,
            question:
              '١٧. ما النتيجة المتوقعة للكود التالي؟\n`def max_number(a, b):`\n`    if a > b:`\n`        return a`\n`    else:`\n`        return b`\n`print(max_number(7, 3))`',
            options: [
              {
                id: 'opt-a',
                text: '3',
                isCorrect: false,
                feedback: 'الشرط 7 > 3 صحيح، لذا يدخل فرع if ويعيد a وهو 7 لا b.',
              },
              {
                id: 'opt-b',
                text: '7',
                isCorrect: true,
                feedback: 'صحيح يا متعلم! لأن 7 > 3 تعيد الدالة القيمة الأكبر 7 وتُطبع على الشاشة.',
              },
              {
                id: 'opt-c',
                text: '10',
                isCorrect: false,
                feedback: 'الدالة تقارن بين a وb لتُرجع الأكبر منهما ولا تجمعهما.',
              },
              {
                id: 'opt-d',
                text: 'False',
                isCorrect: false,
                feedback: 'تُرجع الدالة أحد العددين (a أو b) وليس القيمة المنطقية للشرط.',
              },
            ],
            explanation: 'يتحقق الشرط 7 > 3 فتُرجع الدالة القيمة a = 7 ثم تُطبع.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq18',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٢)`,
            question: '١٨. في برنامج حساب مساحة الدائرة، لماذا نستخدم `radius` كمعامل؟',
            options: [
              {
                id: 'opt-a',
                text: 'لجعل البرنامج أطول',
                isCorrect: false,
                feedback: 'على العكس، المعاملات تختصر الكود وتمنع تكراره.',
              },
              {
                id: 'opt-b',
                text: 'لإنشاء متغير دائم في البرنامج',
                isCorrect: false,
                feedback: 'المعامل radius متغير محلي يعمل داخل الدالة أثناء الاستدعاء فقط.',
              },
              {
                id: 'opt-c',
                text: 'لجعل الدالة تعمل مع أي قيمة لنصف القطر',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! هذا تمامًا ما أوضحه الكتاب في ص ٤٦ عند استدعاء circle_area(5) ثم circle_area(10).',
              },
              {
                id: 'opt-d',
                text: 'لطباعة القيمة على الشاشة',
                isCorrect: false,
                feedback: 'الطباعة تتم بأمر print()، أما المعامل radius فلتمرير قيم مختلفة لنصف القطر.',
              },
            ],
            explanation:
              'نستخدم radius كمعامل حتى تعمل الدالة مرنةً مع أي قيمة نصف قطر نمررها عند الاستدعاء.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq19',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٢)`,
            question:
              '١٩. ما النتيجة المتوقعة للكود التالي؟\n`def multiply(a, b):`\n`    return a * b`\n`x = multiply(4, 5)`\n`y = multiply(2, 3)`\n`print(x + y)`',
            options: [
              {
                id: 'opt-a',
                text: '15',
                isCorrect: false,
                feedback: 'الدالة multiply تضرب المعاملين ولا تجمعهما (4 * 5 = 20 وليس 9).',
              },
              {
                id: 'opt-b',
                text: '23',
                isCorrect: false,
                feedback: 'تحقق من y = multiply(2, 3): ناتج الضرب 2 * 3 = 6 وليس 3.',
              },
              {
                id: 'opt-c',
                text: '26 (20 + 6)',
                isCorrect: true,
                feedback: 'ممتاز يا متعلم! x = 4 * 5 = 20 وy = 2 * 3 = 6، ومجموعهما x + y = 26.',
              },
              {
                id: 'opt-d',
                text: '46',
                isCorrect: false,
                feedback: 'لا يتم دمج 4 مع 6، بل ضرب كل زوج ثم جمع الناتجين: 20 + 6 = 26.',
              },
            ],
            explanation: 'تُرجع multiply(4, 5) القيمة 20 وتُرجع multiply(2, 3) القيمة 6، فيطبع 26.',
          },
        },
        {
          id: 'ict-t-u1-l4-s6-mcq20',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٢)`,
            question: '٢٠. أي من العبارات التالية يُمثل الفائدة الرئيسية لاستخدام الدوال ذات المعاملات؟',
            options: [
              {
                id: 'opt-a',
                text: 'جعل البرنامج يحتوي على أسطر أكثر',
                isCorrect: false,
                feedback: 'بل على العكس، الدوال تقلل التكرار وتجعل البرنامج أقصر وأكثر ترتيبًا.',
              },
              {
                id: 'opt-b',
                text: 'إنشاء متغيرات عالمية فقط',
                isCorrect: false,
                feedback: 'المتغيرات داخل الدوال تكون محلية النطاق وليست لإنشاء متغيرات عالمية.',
              },
              {
                id: 'opt-c',
                text: 'تجنب تكرار الكود وتنظيم البرنامج وجعله قابلًا لإعادة الاستخدام',
                isCorrect: true,
                feedback:
                  'صحيح جدًا يا متعلم! هذه هي الفائدة الجوهرية للدوال ذات المعاملات في ص ٤٤ و٤٧.',
              },
              {
                id: 'opt-d',
                text: 'إزالة الحاجة لاستخدام المتغيرات',
                isCorrect: false,
                feedback: 'ما زلنا نستخدم المتغيرات والمعاملات داخل الدوال وخارجها لحفظ القيم.',
              },
            ],
            explanation:
              'الفائدة الرئيسية للدوال ذات المعاملات هي تجنب تكرار الكود وتنظيم البرنامج وإعادة استخدامه.',
          },
        },
      ],
    },
    // =======================================================================
    // Section 7: Review Map, Infographic, Audio & Video Summary
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l4-s7',
      title: 'خريطة مراجعة ووسائط الدرس الرابع',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'ict-t-u1-l4-s7-mindmap',
          type: 'imageTile',
          data: {
            src: 'ict/u1/mindmap-l4.png',
            alt: 'الخريطة الذهنية للدرس الرابع: الدوال ذات المعاملات في Python',
            caption: 'خريطة مراجعة الدرس الرابع: صيغة def، المعاملات والوسائط، print() مقابل return، والنطاق المحلي Local Scope.',
            aspectRatio: '16/10',
            zoomable: true,
            kind: 'mindmap',
            branches: [
              {
                id: 'ict-u1-l4-b1',
                title: 'مفهوم الدالة وصيغة def',
                badge: 'Function',
                tone: 'emerald',
                summary: 'كتابة الكود مرة واحدة واستدعاؤه مرات عدة لمنع التكرار.',
                points: [
                  'تبدأ بـ `def name(params):` مع إزاحة جسم الدالة.',
                  'التعريف يحفظ الدالة فقط ولا ينفذها إلا عند الاستدعاء.',
                ],
                formulas: [
                  '`def greet(name):`',
                ],
              },
              {
                id: 'ict-u1-l4-b2',
                title: 'المعاملات والوسائط',
                badge: 'Params vs Args',
                tone: 'teal',
                summary: 'المعامل عند التعريف، والوسيط هو القيمة عند الاستدعاء.',
                points: [
                  'تُمرر الوسائط بالترتيب وتُطابق عدد المعاملات بالضبط.',
                  'اختلاف العدد يطلق خطأ `TypeError` فورًا.',
                ],
              },
              {
                id: 'ict-u1-l4-b3',
                title: 'print() مقابل return',
                badge: 'None vs Value',
                tone: 'coral',
                summary: '`print()` تعرض على الشاشة فقط، و`return` تحفظ القيمة للبرنامج.',
                points: [
                  'دالة تكتفي بـ `print()` ترجع `None` عند إسنادها لمتغير.',
                  '`return` تسمح بتخزين الناتج وإعادة استخدامه في الحساب.',
                ],
                formulas: [
                  '`res = multiply(4, 5)`',
                ],
              },
              {
                id: 'ict-u1-l4-b4',
                title: 'تعدد مسارات return',
                badge: 'if / else',
                tone: 'amber',
                summary: 'تنهي `return` تنفيذ الدالة فورًا ويمكن تعددها في المسارات.',
                points: [
                  'في `max_number(a, b)` نضع `return` في `if` وأخرى في `else`.',
                  'يتوقف تنفيذ جسم الدالة عند أول `return` يتحقق.',
                ],
              },
              {
                id: 'ict-u1-l4-b5',
                title: 'النطاق المحلي وNameError',
                badge: 'Local Scope',
                tone: 'emerald',
                summary: 'المتغيرات المعرّفة داخل الدالة محجوبة عن الخارج.',
                points: [
                  'قراءة متغير محلي (مثل `pi` أو `x`) من الخارج تطلق `NameError`.',
                  'لإخراج القيمة نستدعي الدالة ونخزن ناتج `return` في متغير.',
                ],
                formulas: [
                  '`result = test()`',
                ],
              },
              {
                id: 'ict-u1-l4-b6',
                title: 'تطبيق مساحة الدائرة',
                badge: 'circle_area(r)',
                tone: 'teal',
                summary: 'ربط الرياضيات بالبرمجة عبر دالة قابلة لإعادة الاستخدام.',
                points: [
                  'حساب `area = 3.14 * radius * radius` وإرجاعها بـ `return`.',
                  'نحسب `circle_area(5) + circle_area(10)` بسهولة ودقة.',
                ],
                formulas: [
                  '`area = 3.14 * radius * radius`',
                ],
              },
            ],
          },
        },
        {
          id: 'ict-t-u1-l4-s7-infographic',
          type: 'imageTile',
          data: {
            src: 'ict/u1/infographic-l4.png',
            alt: 'إنفوجرافيك الدرس الرابع: الدوال ذات المعاملات في لغة Python',
            caption: 'إنفوجرافيك الدرس الرابع: بناء الدوال، مقارنة print وreturn، النطاق المحلي، وتطبيق circle_area.',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'ict-t-u1-l4-s7-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'الملخص الصوتي للدرس الرابع: الدوال ذات المعاملات',
            src: 'ict/u1/summary-l4.mp3',
            vttSrc: 'ict/u1/summary-l4.vtt',
            durationSec: 213,
            transcript:
              'أهلًا يا متعلم ويا صديقي في رحلة بحثنا النهاردة؛ هدفنا نستكشف أسرار الدرس الرابع في Python، وتحديدًا ليه بنعمل دالة بكلمة def وإزاي نبطل تكرار الكود وننظم برامجنا. لو بنكتب كود طويل وبنضطر نعيده كذا مرة التكرار ده بيخلينا نغلط كتير، وهنا بتيجي الكلمة السحرية def عشان تعرف الدالة؛ نكتب الكود مرة واحدة زي زرار الآلة الحاسبة ونستخدمه مرات كتير.\n' +
              'التشبيه ده بيفكرني بماكينة القهوة؛ الماكينة متبرمجة تعمل قهوة بس بتطلب نوع القهوة كمعطيات، وده اللي بنسميه المعاملات أو Parameters. لو عندنا دالة add_numbers(a, b) بنديها المعاملين a و b فتاخد أي رقمين نبعتهم وتجمعهم، وبنفس المرونة في مثال مساحة الدائرة ندخل radius ونحسب pi * radius * radius. بس استني: جوه الدالة عرفنا المتغير pi = 3.14، لو حاولنا نطبعه بره الدالة Python هيعترض فورًا ويطلع NameError بسبب النطاق المحلي Local Scope لأن المتغيرات جوه الدالة محبوسة جواها.\n' +
              'وده مفيد عشان الكود ما ينهارش وما تتدخلش أسماء متغيرات الدوال في بعض. طيب إزاي أستفيد من النتيجة؟ هنا بتيجي المعركة الحاسمة بين print() و return. لأن print() بتعرض الناتج على الشاشة فقط وترجع None زي صورة ساندويتش ما يتاكلش، لكن return بترجع القيمة الحقيقية عشان تتخزن في متغير ونكمل بيها حسابات.\n' +
              'يبقى الدوال بتنظم الكود وتمنع التكرار وترجع القيم، وكل دالة بتعيش في النطاق المحلي بتاعها بسلام. وده بيطرح سؤال عميق يا متعلم: لو المتغيرات جوه الدالة محبوسة عن العالم الخارجي كده، إزاي مئات الدوال في البرامج الضخمة بتتواصل وتشارك المعلومات مع بعض من غير ما الكود ينهار؟',
          },
        },
        {
          id: 'ict-t-u1-l4-s7-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'الشرح المرئي للدرس الرابع: احتراف دوال بايثون',
            src: 'ict/u1/video-l4.mp4',
            vttSrc: 'ict/u1/video-l4.vtt',
            poster: 'ict/u1/cover-l4.png',
            durationSec: 425,
            aspect: 'landscape',
            transcript:
              'يا أهلًا بكم في درس احتراف دوال بايثون! النهاردة هنتعلم نكون مهندسين أذكياء نبني المخطط الأساسي للأكواد بحيث يطلع كودنا منظم وسريع والأهم مش متكرر. ليه نعيد الشغل من الصفر كل مرة؟ في المطبخ مش بنزرع طماطم أو نصنع السكينة عند كل طبخة، وفي البرمجة مينفعش نكتب نفس الأكواد عشرات المرات. عشان كده نمشي على القاعدة الذهبية DRY (لا تكرر نفسك): الدالة تُكتب مرة واحدة وتُستخدم عدة مرات بدون أي تعب إضافي.\n' +
              'القسم الأول: وداعًا للتكرار باستخدام الدوال Functions. الدالة هي بلوك كود نكتبه مرة ونشغله كتير زي زرار الجمع أو الضرب في الآلة الحاسبة: ندوس وهو ينفذ الأوامر المخفية ويطلع النتيجة. القسم الثاني: شكل الدالة في Python بأربع خطوات: نكتب الكلمة المفتاحية def (اختصار define)، ثم اسم الدالة المعبر، ثم قوسين () للمعاملات Parameters، ثم ننزل سطرًا بمسافة بادئة Indentation لكتابة الأكواد. القسم الثالث: المعاملات Parameters هي المدخلات المتغيرة التي تعتمد عليها الدالة لتعمل على بيانات مختلفة؛ فبدل جمع 3 و5 دائمًا تمرر أي رقمين وتجمعهم بمرونة.\n' +
              'القسم الرابع: تطبيق عملي مهم لحساب مساحة الدائرة. المكونات ثلاثة: المعامل radius، والثابت المحلي pi = 3.14، ومعادلة area = pi * radius * radius. عند استدعاء الدالة circle_area(5) يضع بايثون 5 مكان radius ويحسب الناتج 78.5؛ ولو احتجنا دائرة نصف قطرها 10 نغير الرقم فقط ونستدعي circle_area(10) فيحسبها في ثانية.\n' +
              'القسم الخامس: إرجاع القيمة أم طباعتها (print مقابل return). دالة تعتمد على print() تعرض الناتج على الشاشة فقط كطبق جاهز للنظر لكن المتغير يفضل فاضي؛ أما return فترجع القيمة الفعلية لتتخزن في متغير مثل result = circle_area(5) ونعيد استخدامها لاحقًا. القسم السادس: النطاق المحلي للمتغيرات Local Scope. المتغير pi = 3.14 معرف داخل الدالة ويعمل بأمان؛ لكن محاولة طباعته خارجها تطلق خطأ NameError لأن المتغير المحلي غير معرّف خارج الدالة. في النهاية صارت الدوال أداة قوية في إيديكم؛ فكروا كم مهمة متكررة ومملة يمكننا أتمتتها الآن باستخدام دوال بايثون؟ طبقوا ده في مشاريعكم، وبالتوفيق لكم جميعًا!',
          },
        },
      ],
    },
  ],
};
