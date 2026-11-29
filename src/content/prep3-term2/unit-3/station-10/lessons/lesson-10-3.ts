import type { LessonPack } from '@/types/curriculum';

export const LESSON_10_3: LessonPack = {
  id: '10.3',
  stationId: 'station-10',
  unitId: 'unit-3',
  order: 3,
  title: 'دوال فحص القاموس وحلقات التكرار ومشروع سجل الدرجات',
  subtitle: 'استخرج المفاتيح والقيم معًا في حلقة واحدة ونفّذ مشروع سجل المتعلمين الذكي',
  durationMin: 10,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'تستخدم الدوال المنهجية الثلاث: keys() و values() و items() لفحص محتويات القاموس.',
    'تستخدم دالة sum() مع values() ودالة len() لحساب المجموع والمتوسط الحسابي للدرجات.',
    'تكرر على القاموس بحلقة for لاستخراج كل زوج (مفتاح وقيمة) معًا في مشروع سجل الدرجات.',
  ],
  cards: [
    {
      id: '10.3-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '10.3-hero',
          type: 'heroHook',
          data: {
            title: 'دوال القاموس ومشروع السجل الرقمي',
            durationMin: 10,
            stationLabel: 'المحطة ١٠ · الدرس ٣ من ٣',
            goal: 'تتقن استخدام keys() و values() و items() وتبني مشروع حساب معدل المتعلم.',
            hook: 'تخيل عندك قاموس فيه درجات 10 مواد دراسية! هل هتكتب كود يجمع كل مادة باسمها يدويًا؟ أكيد لأ! حلقة for مع دالة سحرية واحدة هتحسب لك المجموع والمتوسط وتطبع النتيجة في غمضة عين!',
            image: '/media/robot-siraj-puzzle.jpg',
            starterChallenge: {
              prompt: 'في القاموس `scores = {"math": 90, "eng": 80}`، ما الذي تُرجعه الدالة `scores.keys()`؟',
              options: [
                {
                  id: 'sc-k',
                  text: 'كائن عرض للمفاتيح فقط: dict_keys(["math", "eng"])',
                  isCorrect: true,
                  feedback: 'صح تمامًا! دالة keys() تستخلص المفاتيح كلها في كائن عرض (dict_keys) يمكن المرور عليه بـ for أو تحويله لقائمة عبر list(scores.keys()).',
                },
                {
                  id: 'sc-v',
                  text: 'كائن عرض للأرقام والدرجات: dict_values([90, 80])',
                  isCorrect: false,
                  feedback: 'الدرجات هي القيم (Values)، وتُستخرج بدالة values() وليس keys().',
                },
                {
                  id: 'sc-all',
                  text: 'تطبع القاموس كاملًا على الشاشة',
                  isCorrect: false,
                  feedback: 'الدالة تُرجع كائنًا بالمفاتيح فقط ولا تطبع القاموس بأكمله.',
                },
              ],
              revealNote: 'القاعدة الذهبية: keys() للمفاتيح، values() للقيم، و items() للاثنين معًا!',
            },
          },
        },
      ],
    },
    {
      id: '10.3-c2',
      title: 'الثلاثي المرح ودالة sum() لحساب المجموع',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '10.3-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'فيديو وايت بورد (٧٨ ثانية): الثلاثي المرح keys() و values() و items() ومشروع السجل الرقمي',
            src: '/media/video-10-3.mp4',
            vttSrc: '/media/caption-10-3.vtt',
            durationSec: 78,
            transcript:
              'لو عندك قاموس فيه درجات 10 مواد دراسية، هتقعد تكتب كود يجمع كل مادة باسمها يدويًا؟! أكيد لأ يا صاحبي!\n' +
              'بايثون بتديك 3 دوال سحرية: keys() بتجيب لك أسماء المواد بس، و values() بتجيب لك الدرجات والأرقام بس عشان تجمعها بـ sum().\n' +
              'أما البطلة الحقيقية فهي دالة items()! بتطلعلك المفتاح وقيمته مع بعض في حلقة for واحدة!\n' +
              'تقدر تطبع تقرير كامل، تحسب المجموع، وتجيب المتوسط بقسمة المجموع على عدد المواد len()!\n' +
              'وبعدها بشروط if/else بسيطة بتحدد تقدير المتعلم؛ كود ذكي ومنظم يشتغل على أي عدد من المواد!',
          },
        },
        {
          id: '10.3-sum-intro',
          type: 'richText',
          data: {
            heading: 'تعرّف على دالة الجمع sum() قبل استخدامها',
            body: 'لدينا في بايثون دالة مدمجة اسمها **`sum()`** وظيفتها جمع أي مجموعة أرقام دفعة واحدة بدل كتابة حلقة جمع يدوية:\n\n• **مثال مع قائمة أرقام:** `sum([10, 20, 30])` يُرجع `60`.\n• **مثال مع القاموس:** نستخرج القيم الرقمية أولاً عبر `scores.values()` ثم نمررها إلى `sum(scores.values())` لنحصل على مجموع الدرجات!\n• **حساب المتوسط:** نقسم ناتج `sum(scores.values())` على عدد المواد `len(scores)`.',
          },
        },
      ],
    },
    {
      id: '10.3-c2b',
      title: 'بطاقات دوال القاموس الأربع',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '10.3-methods-flips',
          type: 'flipCards',
          data: {
            heading: 'دوال استخراج المحتويات في بايثون',
            instruction: 'اقلب البطاقات لتتعرف على وظيفة كل دالة وكيفية استخدامها في الحلقات.',
            cards: [
              {
                id: 'fc-keys',
                frontLabel: 'الدالة ١',
                frontTitle: 'dict.keys()',
                frontHint: 'ماذا تستخرج؟',
                backTitle: 'استخراج كافة المفاتيح',
                backBody: 'تُرجع كائنًا يحتوي على جميع مفاتيح القاموس فقط دون قيمها، وممتازة لمعرفة أسماء الحقول أو البحث فيها.',
                backExample: 'for subject in scores.keys(): print(subject)',
              },
              {
                id: 'fc-values',
                frontLabel: 'الدالة ٢',
                frontTitle: 'dict.values()',
                frontHint: 'ماذا تستخرج؟',
                backTitle: 'استخراج كافة القيم',
                backBody: 'تُرجع كائنًا يحتوي على جميع القيم فقط دون مفاتيحها، وهي الأنسب لحساب المجموع بـ sum() والمتوسط.',
                backExample: 'total = sum(scores.values())',
              },
              {
                id: 'fc-items',
                frontLabel: 'الدالة ٣',
                frontTitle: 'dict.items()',
                frontHint: 'الأقوى والأشمل!',
                backTitle: 'استخراج الأزواج (Key, Value)',
                backBody: 'تُرجع كائنًا يحتوي على أزواج (المفتاح، القيمة) معًا، وتسمح بفك الحزمة في حلقة for بمتغيرين اثنين!',
                backExample: 'for sub, deg in scores.items(): print(sub, "=", deg)',
              },
              {
                id: 'fc-len',
                frontLabel: 'الدالة ٤',
                frontTitle: 'len(dict)',
                frontHint: 'كم عدد العناصر؟',
                backTitle: 'حساب عدد الأزواج',
                backBody: 'دالة len(dict) تُرجع عدد أزواج المفاتيح والقيم الموجودة داخل القاموس، وتفيد في حساب المتوسط.',
                backExample: 'count = len(scores) # عدد المواد',
              },
            ],
          },
        },
      ],
    },
    {
      id: '10.3-c3',
      title: 'مثال محلول: المرور على القاموس بحلقة for',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '10.3-loop-code',
          type: 'codeView',
          data: {
            title: 'فك الحزمة الثنائي باستخدام items() وحساب المتوسط بـ sum()',
            code: 'grades = {\n    "Arabic": 95,\n    "English": 90,\n    "Math": 100,\n    "Science": 85\n}\n\n# 1. طباعة شهادة درجات باستخدام items()\nprint("--- شهادة الدرجات ---")\nfor subject, score in grades.items():\n    print(subject, ":", score, "درجة")\n\n# 2. حساب المجموع بـ sum() والمتوسط بـ len()\ntotal = sum(grades.values())\naverage = total / len(grades)\nprint("المجموع:", total, "| المتوسط:", average)',
            caption: 'دالة items() تعطينا اسم المادة subject ودرجتها score معًا، ودالة sum(grades.values()) تجمع كل الدرجات في سطر واحد!',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '10.3-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '10.3-predict',
          type: 'predictOutput',
          data: {
            title: 'فلترة المواد المتميزة',
            prompt: 'تتبع الكود التالي: أي مواد سيطبعها البرنامج عندما نفحص الشرط `val >= 90`؟',
            code: 'scores = {"Math": 95, "Art": 70, "Science": 92, "History": 88}\n\nfor sub, val in scores.items():\n    if val >= 90:\n        print(sub)',
            runnable: true,
            expectedOutput: 'Math\nScience',
            options: [
              {
                id: 'p2',
                text: 'Math 95\nScience 92',
                isCorrect: false,
                feedback: 'أمر الطباعة هو print(sub) فقط، لذلك يطبع اسم المادة دون رقم درجتها.',
              },
              {
                id: 'p3',
                text: 'يطبع جميع المواد الأربعة',
                isCorrect: false,
                feedback: 'جملة الشرط if val >= 90 فلترت المواد ولم تسمح إلا لمن حقق الشرط.',
              },
              {
                id: 'p4',
                text: 'Math فقط',
                isCorrect: false,
                feedback: 'لا تنسَ مادة Science التي حصلت على 92 وهي أكبر من أو تساوي 90 أيضًا.',
              },
              {
                id: 'p1',
                text: 'Math\nScience',
                isCorrect: true,
                feedback: 'توقّع ممتاز! Math درجتها 95 و Science درجتها 92 وكلاهما >= 90، بينما تم استبعاد Art و History.',
              },
            ],
            explanation: 'حلقة for مع items() تتيح فحص كل قيمة واستخدام المفتاح المقابل لها في اتخاذ القرارات والطباعة.',
          },
        },
      ],
    },
    {
      id: '10.3-c5',
      title: 'خلّي بالك! فخ التكرار على القاموس مباشرة',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '10.3-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'فخ شائع: التكرار بـ for x in dict يرجع المفاتيح فقط!',
            body: '• لو كتبت `for x in my_dict:` بدون تحديد، المتغير `x` هياخد **المفاتيح** بس مش القيم!\n• لو محتاج القيم: استخدم `my_dict.values()`، ولو محتاج الاثنين معًا: استخدم `my_dict.items()`.',
          },
        },
        {
          id: '10.3-spotbug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ حساب مجموع التبرعات',
            prompt: 'الكود ده كان المفروض يجمع مبالغ التبرعات لكنه جمع نصوص أو انهار! اضغط على السطر الذي سبّب الخطأ:',
            codeLines: [
              'donations = {"Ahmed": 50, "Mona": 100, "Ali": 75}',
              'total = 0',
              'for item in donations:',
              '    total = total + item',
              'print("Total:", total)',
            ],
            bugLine: 4,
            lineFeedback: {
              1: 'تعريف القاموس donations سليم.',
              2: 'تهيئة المتغير التراكمي total = 0 سليم.',
              3: 'حلقة for item in donations تأخذ أسماء الأشخاص ("Ahmed", "Mona") كنصوص!',
              4: 'محاولة جمع رقم مع نص total + "Ahmed" تسبب TypeError لأن item يحمل المفتاح وليس القيمة!',
              5: 'أمر الطباعة يعتمد على ناتج الجمع.',
            },
            fixedLine: 'for item in donations.values():\n    total = total + item',
            fixExplanation: 'لحساب المجموع يجب التكرار على donations.values() أو كتابة donations[item] لقراءة المبلغ الرقمي.',
          },
        },
      ],
    },
    {
      id: '10.3-c6',
      title: 'تمرين موجّه · أكمل حساب المجموع بالقاموس',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '10.3-codelab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'أكمل معادلة مجموع الدرجات',
            prompt: 'استبدل `___` لكي تحسب مجموع درجات القاموس `scores` باستخدام دالة `sum()` ودالة استخراج القيم، ثم احسب المتوسط واطبعه.',
            starterCode: 'scores = {"Arabic": 40, "Math": 60, "English": 50}\n\n# ١. احسب مجموع القيم الرقمية داخل القاموس\ntotal = ___\n\n# ٢. احسب المتوسط بالقسمة على عدد المواد len(scores)\navg = total / len(scores)\n\nprint("Total:", total, "- Average:", avg)',
            solutionCode: 'scores = {"Arabic": 40, "Math": 60, "English": 50}\ntotal = sum(scores.values())\navg = total / len(scores)\nprint("Total:", total, "- Average:", avg)',
            checks: [
              {
                id: 'chk-avg',
                label: 'Total: 150 - Average: 50.0',
                stdin: [],
                expectedOutputRegex: 'Total: 150 - Average: 50',
              },
            ],
            quickChips: ['sum(scores.values())', 'sum(scores.keys())', 'len(scores)', 'scores.values()'],
            hint: 'الهدف: استخلاص الأرقام من القاموس أولاً ثم جمعها بدالة التجميع المدمجة.',
            hints: [
              'الهدف: حساب مجموع القيم الرقمية المخزنة داخل القاموس scores دون مفاتيحه النصية.',
              'نستخرج القيم الرقمية عبر دالة values()، ثم نمرر النتيجة لدالة الجمع sum().',
              'استبدل ___ باستدعاء دالة sum حول scores.values() ليصبح المجموع 150.',
            ],
          },
        },
      ],
    },
    {
      id: '10.3-c6s',
      title: 'تجميع جزئي · رتّب مراحل تقرير القاموس والمعدل',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '10.3-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل كتابة المشروع بنفسك، رتّب سطور تقرير الدرجات: تعريف القاموس، ثم حلقة `items()` وطباعة كل زوج، فحساب المتوسط `avg`، وأخيرًا شرط التقدير:',
            items: [
              { id: 's1', label: '`marks = {"Tech": 90, "Science": 80}`' },
              { id: 's2', label: '`for subj, val in marks.items():`' },
              { id: 's3', label: '`    print(subj, ":", val)`' },
              { id: 's4', label: '`avg = sum(marks.values()) / len(marks)`' },
              { id: 's5', label: '`if avg >= 85:`' },
              { id: 's6', label: '`    print("Status: Excellent")`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5', 's6'],
            feedback: {
              correct: 'بناء متكامل سليم! أصبحت خطوات المرور على `.items()` ثم حساب `.values()` واضحًة للتطبيق الحر.',
              incorrect: 'ابدأ بالقاموس، ثم حلقة `items()` والطباعة المزاحة، ثم حساب `avg` من `values()`، وأخيرًا جملة `if avg >= 85:`.',
            },
          },
        },
      ],
    },
    {
      id: '10.3-c6b',
      title: 'مشروع السجل الرقمي · طبّق بنفسك',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '10.3-project',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'مشروع: تقرير سجل الدرجات والتقدير',
            prompt: 'اكتب برنامجًا يمر على القاموس `grades` لطباعة كل مادة ودرجتها بصيغة `Subject : Score` (مثل: `Math : 90` عبر `print(subject, ":", score)`)، ثم يحسب المجموع `total` والمتوسط `avg` ويطبعهما بالصيغة الدقيقة `Total: 270 - Average: 90.0` (عبر `print("Total:", total, "- Average:", avg)`)، وأخيرًا يطبع `"Status: Excellent"` إذا كان المتوسط `>= 85` وإلا يطبع `"Status: Pass"`.',
            starterCode: 'grades = {"Math": 90, "Science": 80, "Arabic": 100}\n\n# ١. اطبع كل مادة ودرجتها بصيغة Subject : Score باستخدام items()\n\n# ٢. احسب total و avg واطبع "Total:", total, "- Average:", avg ثم التقدير\n',
            solutionCode: 'grades = {"Math": 90, "Science": 80, "Arabic": 100}\nfor subject, score in grades.items():\n    print(subject, ":", score)\ntotal = sum(grades.values())\navg = total / len(grades)\nprint("Total:", total, "- Average:", avg)\nif avg >= 85:\n    print("Status: Excellent")\nelse:\n    print("Status: Pass")',
            checks: [
              {
                id: 'chk-subj',
                label: 'طباعة مادة Math ودرجتها 90 بصيغة Math : 90',
                stdin: [],
                expectedOutputRegex: 'Math\\s*:\\s*90',
              },
              {
                id: 'chk-sci',
                label: 'طباعة مادة Science ودرجتها 80 بصيغة Science : 80',
                stdin: [],
                expectedOutputRegex: 'Science\\s*:\\s*80',
              },
              {
                id: 'chk-arabic',
                label: 'طباعة مادة Arabic ودرجتها 100 بصيغة Arabic : 100',
                stdin: [],
                expectedOutputRegex: 'Arabic\\s*:\\s*100',
              },
              {
                id: 'chk-proj-avg',
                label: 'طباعة Total: 270 - Average: 90',
                stdin: [],
                expectedOutputRegex: 'Total: 270 - Average: 90',
              },
              {
                id: 'chk-status',
                label: 'طباعة التقدير Status: Excellent',
                stdin: [],
                expectedOutputRegex: 'Status: Excellent',
              },
            ],
            quickChips: [
              'for subject, score in grades.items():',
              '    print(subject, ":", score)',
              'total = sum(grades.values())',
              'avg = total / len(grades)',
              'print("Total:", total, "- Average:", avg)',
            ],
            hint: 'قسّم الحل إلى ثلاث مراحل: حلقة للمرور على الأزواج وطباعة subject : score، ثم حساب المجموع والمتوسط وطباعتهما بصيغة Total: ... - Average: ...، ثم جملة شرطية لطباعة Status: Excellent أو Status: Pass.',
            hints: [
              'الهدف: بناء تقرير متكامل يقرأ المفاتيح والقيم معًا ثم يلخص الأرقام ويقيّم النتيجة بالصيغة المطلوبة.',
              'استخدم items() للطباعة داخل حلقة for بصيغة print(subject, ":", score)، ثم values() مع sum() و len() لحساب المتوسط.',
              'تأكد من طباعة سطر "Total:", total, "- Average:", avg ثم فحص avg >= 85 لطباعة "Status: Excellent" وإلا "Status: Pass".',
            ],
          },
        },
      ],
    },
    {
      id: '10.3-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '10.3-q1',
          type: 'quizQuestion',
          data: {
            question: 'إذا أردت طباعة كل مفتاح وبجواره قيمته في سطر واحد داخل حلقة `for`، ما الطريقة المثلى لكتابة الحلقة؟',
            multiple: false,
            scored: false,
            options: [
              {
                id: 'b',
                text: 'for key, value in my_dict.keys():',
                isCorrect: false,
                feedback: 'دالة keys() ترجع المفاتيح فقط ولا يمكن فك حزمتها لمتغيرين اثنين وتسبب ValueError.',
              },
              {
                id: 'c',
                text: 'for key, value in my_dict.values():',
                isCorrect: false,
                feedback: 'دالة values() ترجع القيم فقط ولا يمكن فك حزمتها لمتغيرين اثنين.',
              },
              {
                id: 'a',
                text: 'for key, value in my_dict.items():',
                isCorrect: true,
                feedback: 'إجابة نموذجية! items() هي الطريقة القياسية المعتمدة لاستخراج المفتاح والقيمة معًا في متغيرين منفصلين.',
              },
              {
                id: 'd',
                text: 'for key, value in len(my_dict):',
                isCorrect: false,
                feedback: 'دالة len ترجع رقمًا صحيحًا واحدًا (عدد العناصر) ولا يمكن التكرار عليه مباشرة بمتغيرين.',
              },
            ],
            explanation: 'دالة dict.items() تُرجع كلاً من المفتاح والقيمة معًا كزوج يمكن استقباله بـ for k, v in dict.items().',
          },
        },
      ],
    },
    {
      id: '10.3-c8',
      title: 'الخلاصة والمصادر الإضافية',
      role: 'summary',
      blocks: [
        {
          id: '10.3-sum',
          type: 'richText',
          data: {
            heading: 'الخلاصة في فقرة',
            calloutStyle: 'summary',
            body: 'أتقنا استخدام دوال القاموس الثلاث: `keys()` لاستخراج المفاتيح، و `values()` للقيم الرقمية والنصية، و `items()` لفك الحزمة الزوجية `(key, value)` داخل حلقة `for`، وطبقنا مشروع سجل درجات وحساب المتوسط باستخدام `sum()` و `len()`. مبروك! أتقنت المحطة العاشرة وأولى محطات الترم الثاني بنجاح!',
          },
        },
      ],
    },
  ],
  summary: 'دوال فحص القاموس keys() و values() و items() والتكرار بحلقة for وبناء مشروع سجل درجات المتعلمين.',
  additionalSources: [
    {
      id: 'nb-10-3-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'دوال القاموس الأساسية وحلقات التكرار.',
      bullets: [
        'dict.keys(): تستخلص كافة المفاتيح.',
        'dict.values(): تستخلص كافة القيم.',
        'dict.items(): تفك الحزمة إلى (مفتاح، قيمة) معًا.',
        'len(dict): تحسب عدد الأزواج المسجلة.',
      ],
    },
    {
      id: 'nb-10-3-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-10-3-1',
          question: 'لماذا يُفضل استخدام sum(dict.values()) بدل جمع المفاتيح؟',
          answer: 'لأن المفاتيح غالبًا نصوص ولا تقبل الجمع الرياضي، بينما القيم هي الأرقام التي يمكن حساب مجموعها ومتوسطها.',
        },
        {
          id: 'faq-10-3-2',
          question: 'هل ترتيب العناصر في القاموس يضمن بقاء نفس الترتيب أثناء الدوران؟',
          answer: 'نعم، في إصدارات بايثون الحديثة (3.7+) يحتفظ القاموس بترتيب إدخال العناصر.',
        },
      ],
    },
    {
      id: 'nb-10-3-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية',
      root: {
        id: 'mm-10-3',
        label: 'دوال القاموس التكرارية',
        children: [
          { id: 'mm-10-3-k', label: 'keys(): المفاتيح فقط' },
          { id: 'mm-10-3-v', label: 'values(): القيم والمجموع' },
          { id: 'mm-10-3-i', label: 'items(): الأزواج (k, v)' },
          { id: 'mm-10-3-proj', label: 'مشروع: سجل الدرجات' },
        ],
      },
    },
    {
      id: 'nb-10-3-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g103-1',
          termAr: 'دالة items()',
          termEn: 'dict.items()',
          definition: 'دالة تُرجع أزواج المفاتيح والقيم معًا لتمكين فك الحزمة الثنائي في الحلقات.',
        },
        {
          id: 'g103-2',
          termAr: 'دالة values()',
          termEn: 'dict.values()',
          definition: 'دالة تُرجع جميع القيم المخزنة في القاموس لاستخدامها في الحسابات أو المعالجة.',
        },
        {
          id: 'g103-3',
          termAr: 'دالة keys()',
          termEn: 'dict.keys()',
          definition: 'دالة تُرجع جميع المفاتيح التعريفية للقاموس دون قيمها المقابلة.',
        },
      ],
    },
  ],
  sources: [],
  nextStep: {
    kind: 'stationQuiz',
    targetId: 'station-10',
    label: 'ابدأ اختبار المحطة العاشرة',
    description: 'اختبر فهمك للقواميس والمفاتيح والقيم ودوالها (32 سؤالاً منهجياً).',
  },
};
