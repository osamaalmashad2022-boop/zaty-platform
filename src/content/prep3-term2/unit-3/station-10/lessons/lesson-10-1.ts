import type { LessonPack } from '@/types/curriculum';

export const LESSON_10_1: LessonPack = {
  id: '10.1',
  stationId: 'station-10',
  unitId: 'unit-3',
  order: 1,
  title: 'مفهوم القاموس (Key-Value): وداعًا للفهارس الرقمية المربكة',
  subtitle: 'بدل ما تحفظ الفهرس 0 و 1، نادِ على بياناتك بأسمائها المعنوية!',
  durationMin: 8,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'تعرّف القاموس (Dictionary) كوعاء من أزواج المفاتيح والقيم داخل أقواس معقوفة { }.',
    'تفرّق بين فهرس القائمة الرقمي [0] والمفتاح الدلالي المعنوي [\'name\'].',
    'تصل للقيم المخزنة داخل القاموس باستخدام المفتاح بدقة وبدون أخطاء.',
  ],
  cards: [
    {
      id: '10.1-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '10.1-hero',
          type: 'heroHook',
          data: {
            title: 'القواميس Dictionaries في Python',
            durationMin: 8,
            stationLabel: 'المحطة ١٠ · الدرس ١ من ٣',
            goal: 'تنشئ أول قاموس في بايثون وتصل للبيانات بمفاتيحها الدلالية بدل الأرقام.',
            hook: 'تخيل عندك قائمة بيانات متعلم: [\'Ali\', 15, 98.5]. لو سألتك الرقم 15 ده عمره ولا ترتيبه ولا درجاته؟ هتضطر تخمن! هنا بييجي دور القاموس ليقولك: \'age\': 15 بوضوح تام!',
            image: '/media/robot-siraj-puzzle.jpg',
            starterChallenge: {
              prompt: 'في القاموس `student = {"name": "Sara", "score": 95}`، إزاي نطبع درجة سارة؟',
              options: [
                {
                  id: 'sc-idx',
                  text: 'student[1] — لأن الدرجة هي العنصر الثاني',
                  isCorrect: false,
                  feedback: 'فخ القوائم! القاموس لا يعتمد على الفهارس الرقمية 0 و 1، بل يعتمد على المفتاح المكتوب.',
                },
                {
                  id: 'sc-key',
                  text: 'student["score"] — نستخدم المفتاح المعنوي مباشرة',
                  isCorrect: true,
                  feedback: 'ممتاز! في القاموس ننادي على القيمة باسم مفتاحها student["score"] فيرجع لنا 95 على طول.',
                },
                {
                  id: 'sc-dot',
                  text: 'student.score — زي الدوال',
                  isCorrect: false,
                  feedback: 'استخراج القيم في القاموس بيكون بأقواس مربعة student["score"] مش بنقطة دالة.',
                },
              ],
              revealNote: 'القاعدة الذهبية: القاموس يربط كل قيمة بمفتاح اسمي واضح (Key: Value) داخل أقواس معقوفة { }.',
            },
          },
        },
      ],
    },
    {
      id: '10.1-c2',
      title: 'تشريح القاموس: المفتاح والقيمة',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '10.1-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'فيديو وايت بورد (١٠٠ ثانية): قواميس بايثون ومفهوم Key-Value وتفادي KeyError',
            src: '/media/video-10-1.mp4',
            vttSrc: '/media/caption-10-1.vtt',
            durationSec: 101,
            transcript:
              'تخيل عندك درج مقسم ببطاقات مكتوب عليها الاسم والدرجة والمدينة.. ده القاموس في بايثون يا صاحبي!\n' +
              'بدل الفهارس الرقمية المربكة 0 و 1، القاموس بيربط المفتاح بقيمته داخل أقواس معقوفة: \'name\': \'Sara\'.\n' +
              'لو طلبت مفتاح مش موجود بالأقواس المربعة هينهار بـ KeyError! عشان كده بنستخدم دالة get() السحرية.\n' +
              'دالة get() بترجع قيمة افتراضية بهدوء وبتحمي كودك من أي عطل أو انهيار!',
          },
        },
        {
          id: '10.1-def',
          type: 'richText',
          data: {
            heading: 'ما هو القاموس (Dictionary)؟',
            body: '**القاموس** هو هيكل بيانات قابل للتعديل (`Mutable`) يجمع أزواجًا من **المفاتيح والقيم (`Key: Value`)** بين قوسين معقوفين `{ }`، ويفصل بين كل زوج والآخر بفاصلة `,` وبين المفتاح وقيمته بنقطتين رأسيين `:`.\n\n• **المفتاح (`Key`):** غالبًا نص يميز البيان ويكون فريدًا لا يتكرر.\n• **القيمة (`Value`):** أي نوع من البيانات (نص، رقم، قائمة، أو حتى قاموس آخر).',
          },
        },
      ],
    },
    {
      id: '10.1-c2b',
      title: 'عناصر بناء القاموس وبطاقات المراجعة',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '10.1-infographic',
          type: 'imageBlock',
          data: {
            src: '/media/infographic-10-1.png',
            alt: 'إنفوجرافيك قواميس بايثون وهيكل المفتاح والقيمة والوصول بالمفتاح وتفادي KeyError',
            caption: 'إنفوجرافيك تعليمي مولد من NotebookLM لقواميس بايثون وهيكل Key: Value',
          },
        },
        {
          id: '10.1-flips',
          type: 'flipCards',
          data: {
            heading: 'اقلب البطاقات لتعرف عناصر بناء القاموس',
            instruction: 'كل بطاقة توضح قاعدة أساسية في بناء وقراءة القواميس.',
            cards: [
              {
                id: 'fc-braces',
                frontLabel: 'الأقواس',
                frontTitle: 'الأقواس المعقوفة { }',
                frontHint: 'كيف نعلن عن قاموس؟',
                backTitle: 'أقواس القاموس الرسمية',
                backBody: 'تُستخدم الأقواس المعقوفة { } لتعريف القاموس، بينما تُستخدم الأقواس المربعة [ ] عند القراءة والاستخراج بالفهرس أو المفتاح.',
                backExample: 'user = {"id": 101, "role": "admin"}',
              },
              {
                id: 'fc-key',
                frontLabel: 'المفتاح',
                frontTitle: 'المفتاح (Key)',
                frontHint: 'عنوان البيان',
                backTitle: 'اسم الحقل الفريد',
                backBody: 'المفتاح هو الاسم التعريفي للقيمة، ويجب أن يكون فريدًا داخل القاموس وعادة ما يكون نصًا بين علامتي تنصيص.',
                backExample: '"name": "Ahmed"',
              },
              {
                id: 'fc-value',
                frontLabel: 'القيمة',
                frontTitle: 'القيمة (Value)',
                frontHint: 'البيان الفعلي المخزن',
                backTitle: 'المحتوى المتغير',
                backBody: 'القيمة هي البيانات الفعلية المقترنة بالمفتاح، ويمكن أن تكون أي نوع وتتكرر بحرية بين مفاتيح مختلفة.',
                backExample: '"score": 98',
              },
              {
                id: 'fc-access',
                frontLabel: 'الوصول',
                frontTitle: 'استخراج القيمة [Key]',
                frontHint: 'كيف نقرأ البيان؟',
                backTitle: 'القراءة بالمفتاح',
                backBody: 'نكتب اسم القاموس ومعه المفتاح داخل قوسين مربعين مثل dict[key] لنحصل على القيمة المقترنة به فورًا.',
                backExample: 'print(user["role"]) # يطبع admin',
              },
            ],
          },
        },
      ],
    },
    {
      id: '10.1-c3',
      title: 'المقارنة الجوهرية: القائمة مقابل القاموس',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '10.1-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'الفرق الحاسم بين القائمة (List) والقاموس (Dictionary)',
            instruction: 'استعرض التبويبين لتعرف متى تختار القائمة ومتى تختار القاموس.',
            tabs: [
              {
                id: 'tab-list',
                label: 'القائمة (List)',
                badge: 'فهرسة رقمية مرتبة',
                tone: 'coral',
                body: 'تخزن العناصر بترتيب تسلسلي صارم وتعتمد في الوصول على أرقام الفهارس (0, 1, 2...).',
                bullets: [
                  'تُعرّف بأقواس مربعة: `[item1, item2]`',
                  'الوصول برقم الخانة: `items[0]`',
                  'ممتازة لمجموعات العناصر المتشابهة (قائمة أسماء، درجات، ألوان).',
                  'عيبها: الأرقام لا تشرح معنى البيان.',
                ],
                code: 'person_list = ["Hassan", 16, "Cairo"]\n# شخص يسأل: هو 16 ده عمره ولا رقم جلوسه؟',
              },
              {
                id: 'tab-dict',
                label: 'القاموس (Dictionary)',
                badge: 'مفاتيح دلالية واضحة',
                tone: 'emerald',
                body: 'يخزن البيانات كأزواج دلالية (مفتاح: قيمة)، فلا تحتاج لحفظ أرقام الخانات بل تنادي على البيان باسمه.',
                bullets: [
                  'يُعرّف بأقواس معقوفة: `{"key": "value"}`',
                  'الوصول بالمفتاح الدلالي: `person["age"]`',
                  'ممتاز لبيانات الكيانات المركبة (ملف متعلم، بيانات حساب، منتج في متجر).',
                  'ميزته: الكود يفسر نفسه بنفسه وواضح للجميع.',
                ],
                code: 'person_dict = {"name": "Hassan", "age": 16, "city": "Cairo"}\nprint(person_dict["age"])  # 16 بكل وضوح!',
              },
            ],
          },
        },
      ],
    },
    {
      id: '10.1-c3b',
      title: 'مثال محلول: إنشاء القاموس وقراءة القيم بالمفتاح',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '10.1-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: بطاقة متعلم باستخدام القاموس',
            code: '# 1. نعرّف القاموس بأقواس معقوفة { } لربط كل اسم بمعناه\nlearner = {\n    "name": "Salma",\n    "grade": 96,\n    "city": "Alexandria"\n}\n\n# 2. نقرأ القيم باستخدام المفتاح النصي داخل أقواس مربعة\nprint("الاسم:", learner["name"])\nprint("الدرجة:", learner["grade"])',
            caption: 'لاحظ كيف يشرح الكود نفسه: learner["grade"] أوضح بكثير من تخمين رقم الفهرس في القائمة.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '10.1-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '10.1-predict',
          type: 'predictOutput',
          data: {
            title: 'استخراج عناصر بطاقة سيارة',
            prompt: 'اقرأ كود القاموس التالي وتوقّع ماذا سيطبع البرنامج بالضبط على الشاشة:',
            code: 'car = {\n    "brand": "Toyota",\n    "year": 2024,\n    "electric": False\n}\n\nprint(car["brand"], car["year"])',
            runnable: true,
            expectedOutput: 'Toyota 2024',
            options: [
              {
                id: 'p2',
                text: 'brand year',
                isCorrect: false,
                feedback: 'طلبنا القيم car["brand"] مش المفاتيح نفسها كنصوص؛ الأقواس المربعة تجلب المحتوى.',
              },
              {
                id: 'p1',
                text: 'Toyota 2024',
                isCorrect: true,
                feedback: 'صحيح! car["brand"] رجّع Toyota و car["year"] رجّع 2024 وانطبعوا بجانب بعض بفاصل مسافة.',
              },
              {
                id: 'p3',
                text: '0 1',
                isCorrect: false,
                feedback: 'القاموس لا يطبع فهارس رقمية، بل يرجع القيم المخزنة المقترنة بالمفاتيح.',
              },
              {
                id: 'p4',
                text: 'خطأ SyntaxError',
                isCorrect: false,
                feedback: 'تعريف القاموس بالأقواس المعقوفة والفواصل والنقطتين صحيح 100% وخالٍ من الأخطاء.',
              },
            ],
            explanation: 'في بايثون، استدعاء dict[key] يستخرج القيمة المخزنة وراء هذا المفتاح مباشرة.',
          },
        },
      ],
    },
    {
      id: '10.1-c5',
      title: 'خلّي بالك! فخ المفتاح المفقود',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '10.1-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'فخ الامتحان: طلب مفتاح غير موجود يسبب KeyError!',
            body: '• لو طلبت مفتاح مش موجود جوه القاموس بالأقواس المربعة، البرنامج هينهار فورًا بخطأ وقت التشغيل `KeyError`!\n• مثال: `profile = {"name": "Mona"}` لو كتبت `profile["age"]` هيطلع `KeyError: \'age\'` لأن المفتاح مش موجود أصلاً.',
          },
        },
        {
          id: '10.1-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ KeyError',
            prompt: 'الكود ده بيحاول يطبع سعر الكتاب بس انهار بـ KeyError! اضغط على السطر الذي سبّب الخطأ:',
            codeLines: [
              'book = {"title": "Python 101", "pages": 150}',
              'print("Title:", book["title"])',
              'print("Price:", book["price"])',
            ],
            bugLine: 3,
            lineFeedback: {
              1: 'تعريف القاموس book سليم ويحتوي على مفتاحين: title و pages.',
              2: 'قراءة book["title"] سليمة لأن المفتاح title موجود.',
              3: 'المفتاح price غير معرف داخل القاموس book مما يسبب انهيار البرنامج فورًا بخطأ KeyError!',
            },
            fixedLine: 'print("Pages:", book["pages"])',
            fixExplanation: 'القاموس يحتوي على pages وليس price؛ عند استخدام الأقواس المربعة يجب التأكد من تطابق اسم المفتاح تمامًا.',
          },
        },
      ],
    },
    {
      id: '10.1-c6',
      title: 'جرّب بنفسك: أنشئ بطاقة لاعب',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '10.1-codelab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'أكمل بناء قاموس بطاقة اللاعب',
            prompt: 'أكمل مكان `___` لإنشاء قاموس يحمل المفتاح `"level"` بقيمة `5`، ثم اطبع مستواه على الشاشة.',
            starterCode: 'player = {"name": "Rami", ___: 5}\nprint("Player level:", player["level"])',
            solutionCode: 'player = {"name": "Rami", "level": 5}\nprint("Player level:", player["level"])',
            quickChips: ['"level"', '"score"', '"rank"', '"points"'],
            checks: [
              {
                id: 'chk-level',
                label: 'طباعة مستوى اللاعب 5',
                stdin: [],
                expectedOutputRegex: 'Player level: 5',
              },
            ],
            hint: 'الهدف: إكمال الزوج الثاني في القاموس بمفتاح نصي يطابق المفتاح المطلوب في جملة الطباعة.',
            hints: [
              'الهدف: ربط القيمة 5 باسم المفتاح المطلوب طباعته في السطر الثاني.',
              'المفتاح النصي في القاموس يكتب بين علامتي تنصيص مثل "name" تمامًا.',
              'أدخل المفتاح النصي المطلوب ("level") مكان ___ ثم شغّل وتحقق.',
            ],
          },
        },
      ],
    },
    {
      id: '10.1-c6s',
      title: 'تجميع جزئي · رتّب كتل بناء القاموس وقراءته',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '10.1-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل كتابة قاموس الكتاب من الصفر، رتّب السطور بالترتيب: إنشاء القاموس `movie`، ثم قراءة `"name"`، ثم قراءة `"year"`، وأخيرًا طباعة المتغيرين:',
            items: [
              { id: 's1', label: '`movie = {"name": "AI World", "year": 2026}`' },
              { id: 's2', label: '`m_name = movie["name"]`' },
              { id: 's3', label: '`m_year = movie["year"]`' },
              { id: 's4', label: '`print("Movie:", m_name, m_year)`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4'],
            feedback: {
              correct: 'ترتيب رائع! أنشأت القاموس أولاً ثم استخرجت القيم بمفاتيحها قبل الطباعة.',
              incorrect: 'ابدأ بتعريف القاموس `movie`، ثم استخرج `"name"` فـ `"year"`، وأخيرًا اطبعهما.',
            },
          },
        },
      ],
    },
    {
      id: '10.1-c6b',
      title: 'جرّب بنفسك · أنشئ قاموس الكتاب واطبع بياناته',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '10.1-freerun',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'بناء قاموس book واستخراج قيمه بالمفاتيح',
            prompt: 'أنشئ قاموسًا باسم `book` يحتوي على المفتاح `"title"` بقيمة `"Python"` والمفتاح `"pages"` بقيمة `120`، ثم اطبع `"Book:", book["title"], book["pages"]`.',
            starterCode: '# ١. أنشئ القاموس book بالمفتاحين "title" و "pages"\n\n# ٢. اطبع النتيجة بالصيغة المطلوبة\n',
            solutionCode: 'book = {"title": "Python", "pages": 120}\nprint("Book:", book["title"], book["pages"])',
            quickChips: ['book = {}', '"title": ', '"pages": ', 'book["title"]', 'book["pages"]'],
            checks: [
              {
                id: 'chk-book-dict',
                label: 'طباعة Book: Python 120',
                stdin: [],
                expectedOutputRegex: 'Book:\\s*Python\\s+120',
              },
            ],
            hint: 'ابدأ بإنشاء القاموس book داخل أقواس معقوفة { } مع نقطتين : بين كل مفتاح وقيمته، ثم استخرج القيمتين بالأقواس المربعة داخل print().',
            hints: [
              'الهدف: تخزين عنوان الكتاب وعدد صفحاته في قاموس باسم book ثم طباعتهما بالترتيب.',
              'تُكتب الأزواج داخل { } بصيغة "key": value مع فاصلة بين الزوجين، ونقرأ القيمة عبر book["key"].',
              'اكتب book = {"title": "Python", "pages": 120} ثم print("Book:", book["title"], book["pages"]).',
            ],
          },
        },
      ],
    },
    {
      id: '10.1-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '10.1-q1',
          type: 'quizQuestion',
          data: {
            question: 'أي الأكواد التالية ينشئ قاموسًا صحيحًا يحمل اسم المتعلم ودرجته في بايثون؟',
            multiple: false,
            scored: false,
            options: [
              {
                id: 'b',
                text: 'student = ["name": "Omar", "grade": 90]',
                isCorrect: false,
                feedback: 'الأقواس المربعة [ ] مخصصة للقوائم ولا تقبل النقطتين الرأسيتين للربط.',
              },
              {
                id: 'c',
                text: 'student = ("name" = "Omar", "grade" = 90)',
                isCorrect: false,
                feedback: 'علامة = تستخدم لتخصيص المتغيرات وليس للفصل بين المفتاح والقيمة داخل القاموس.',
              },
              {
                id: 'd',
                text: 'student = {"name", "Omar", "grade", 90}',
                isCorrect: false,
                feedback: 'غياب النقطتين الرأسيتين : يجعل هذا كائن مجموعة (Set) وليس قاموسًا من أزواج المفاتيح والقيم.',
              },
              {
                id: 'a',
                text: 'student = {"name": "Omar", "grade": 90}',
                isCorrect: true,
                feedback: 'إجابة نموذجية! أقواس معقوفة { } ونقطتان رأسيتان بين المفتاح والقيمة وفاصلة بين الأزواج.',
              },
            ],
            explanation: 'القاموس في Python يتكون من أقواس معقوفة { } ومفاتيح مفصولة عن قيمها بنقطتين : وتفصل الأزواج فواصل ,.',
          },
        },
      ],
    },
    {
      id: '10.1-c8',
      title: 'الخلاصة والمصادر الإضافية',
      role: 'summary',
      blocks: [
        {
          id: '10.1-sum',
          type: 'richText',
          data: {
            heading: 'الخلاصة في فقرة',
            calloutStyle: 'summary',
            body: '**القاموس (`Dictionary`)** هو هيكل بيانات متطور يجمع أزواجًا من `Key: Value` داخل `{}`، يتيح لك استدعاء أي بيان باسمه الدلالي `dict[key]` بدل الفهارس الرقمية المرهقة للقوائم. وفي الدرس القادم هنتعلم إزاي نقرأ البيانات بأمان تام ونضيف ونعدل عناصر جديدة!',
          },
        },
      ],
    },
  ],
  summary: 'مفهوم القاموس في Python والفرق بين الفهرسة الرقمية والمفاتيح المعنوية وقواعد استخراج القيم.',
  additionalSources: [
    {
      id: 'nb-10-1-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'القاموس يربط كل قيمة بمفتاح اسمي مميز لسهولة وسرعة الوصول الدلالي.',
      bullets: [
        'أقواس القاموس معقوفة { } وتفصل النقطتان : بين المفتاح وقيمته.',
        'الوصول يتم بالمفتاح: dict["key"].',
        'طلب مفتاح غير موجود يسبب خطأ وقت التشغيل KeyError.',
      ],
    },
    {
      id: 'nb-10-1-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-10-1-1',
          question: 'هل يمكن تكرار المفاتيح داخل القاموس الواحد؟',
          answer: 'لا! كل مفتاح يجب أن يكون فريدًا، وتكرار المفتاح يستبدل قيمته القديمة بالقيمة الجديدة.',
        },
        {
          id: 'faq-10-1-2',
          question: 'ما الفرق بين القاموس والقائمة في تنظيم البيانات؟',
          answer: 'القائمة ترتب العناصر حسب تسلسل الخانات 0, 1, 2... بينما القاموس يعتمد على جدول بحث سريع يربط المفتاح بالقيمة مباشرة.',
        },
      ],
    },
    {
      id: 'nb-10-1-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية',
      root: {
        id: 'mm-10-1',
        label: 'القاموس Dictionary',
        children: [
          { id: 'mm-10-1-braces', label: 'الأقواس المعقوفة { }' },
          { id: 'mm-10-1-pair', label: 'زوج: المفتاح : القيمة' },
          { id: 'mm-10-1-access', label: 'الوصول: dict[key]' },
          { id: 'mm-10-1-error', label: 'التحذير: تجنب KeyError' },
        ],
      },
    },
    {
      id: 'nb-10-1-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g101-1',
          termAr: 'القاموس',
          termEn: 'Dictionary',
          definition: 'هيكل بيانات مرن يربط المفاتيح بالقيم داخل أقواس معقوفة.',
        },
        {
          id: 'g101-2',
          termAr: 'المفتاح',
          termEn: 'Key',
          definition: 'المعرف الفريد الذي نستخدمه للوصول إلى القيمة المقابلة له.',
        },
        {
          id: 'g101-3',
          termAr: 'خطأ المفتاح',
          termEn: 'KeyError',
          definition: 'خطأ تشغيل يظهر عند محاولة طلب مفتاح غير موجود داخل القاموس.',
        },
      ],
    },
  ],
  sources: [],
  nextStep: {
    kind: 'lesson',
    targetId: '10.2',
    label: 'الدرس الجاي: القراءة الآمنة بـ get() والتعديل والإضافة',
    description: 'تعلّم كيف تضيف وتعدل عناصر القاموس وتتجنب KeyError تمامًا.',
  },
};
