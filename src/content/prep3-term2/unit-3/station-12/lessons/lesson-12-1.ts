import type { LessonPack } from '@/types/curriculum';

export const LESSON_12_1: LessonPack = {
  id: '12.1',
  stationId: 'station-12',
  unitId: 'unit-3',
  order: 1,
  title: 'مفهوم الفئات والكائنات: القالب العام والنسخ الفعلية (Classes & Objects)',
  subtitle: 'افهم سر النقلة الكبرى في البرمجة: من السطور المتفرقة إلى كائنات حية تجمع البيانات والوظائف!',
  durationMin: 9,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'تفرّق بين الفئة (Class) كمخطط أو قالب نظري، والكائن (Object) كنسخة حية وملموسة في الذاكرة.',
    'تكتب تعريف فئة بسيطة في لغة بايثون باستخدام الكلمة المحجوزة class وتسمية CamelCase.',
    'تنشئ كائنات متعددة من نفس الفئة وتحدد خصائصها الفردية باستخدام معامل النقطة (.).',
  ],
  cards: [
    {
      id: '12.1-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '12.1-hero',
          type: 'heroHook',
          data: {
            title: 'أساسيات البرمجة كائنية التوجه (OOP)',
            durationMin: 9,
            stationLabel: 'المحطة ١٢ · الدرس ١ من ٣',
            goal: 'تدرك فلسفة الكائنات وتصنع أول فئة وكائن خاص بك في بايثون.',
            hook: 'تخيل مهندس معماري رسم رسمة هندسية واحدة لعمارة سكنية.. هل نقدر نسكن جوه ورقة الرسمة؟! مستحيل! لكن نقدر نبني من نفس الرسمة 10 عمارات حقيقية على أرض الواقع! ده بالظبط الفرق بين الفئة والكائن في البرمجة!',
            image: '/media/robot-siraj-path.jpg',
            starterChallenge: {
              prompt: 'لو عندنا قالب بسكويت على شكل نجمة وصنعنا منه ٥ قطع بسكويت، مين فيهم يمثل الـ Class ومين يمثل الـ Object؟',
              options: [
                {
                  id: 'sc-mold',
                  text: 'القالب المعدني هو الـ Class، وكل قطعة بسكويت مخبوزة هي Object',
                  isCorrect: true,
                  feedback: 'تشبيه ذهبي ودقيق! القالب هو التصميم والمخطط (Class)، وقطع البسكويت هي النسخ الحقيقية الناتجة في الواقع (Objects).',
                },
                {
                  id: 'sc-cookie',
                  text: 'قطع البسكويت هي الـ Class، والقالب هو الـ Object',
                  isCorrect: false,
                  feedback: 'العكس تمامًا يا صديقي! المخطط والقالب هو الفئة Class، وما ننتجه منه هو الكائن Object.',
                },
                {
                  id: 'sc-same',
                  text: 'الاثنين حاجة واحدة تمامًا ومفيش أي فرق بينهم في بايثون',
                  isCorrect: false,
                  feedback: 'هناك فرق جوهري: الفئة فكرة وتصميم نظري، بينما الكائن هو الشيء الفعلي اللي بيحجز مكان في الذاكرة.',
                },
              ],
              revealNote: 'القاعدة الذهبية: الفئة (Class) هي القالب أو المخطط، والكائن (Object) هو النسخة الحية التي نصنعها في الذاكرة.',
            },
          },
        },
      ],
    },
    {
      id: '12.1-c2',
      title: 'مفهوم القالب والكائن بالصورة والفيديو',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '12.1-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'فيديو وايت بورد (٢٤٩ ثانية): قالب الفئة والكائنات في البرمجة كائنية التوجه',
            src: '/media/video-12-1.mp4',
            vttSrc: '/media/caption-12-1.vtt',
            durationSec: 249,
            transcript:
              'لو طلبت منك تعمل 50 روبوت أو عربية في بايثون، هتعمل 50 كود منفصل؟! أكيد لأ يا صاحبي!\n' +
              'هنا بتيجي قوة البرمجة كائنية التوجه: الفئة Class هي قالب الكعك والتصميم الهندسي العام.\n' +
              'ومن القالب الواحد، تقدر تستخرج عدد لا نهائي من الكائنات الحقيقية المستقلة ببياناتها الخاصة في الذاكرة.\n' +
              'كود منظم وقابل لإعادة الاستخدام، بيخليك تبني ألعاب وبرمجيات عملاقة بمنتهى السهولة!',
          },
        },
        {
          id: '12.1-infographic',
          type: 'imageBlock',
          data: {
            src: '/media/infographic-12-1.png',
            alt: 'إنفوجرافيك مفهوم الفئات والكائنات في بايثون والفرق بين القالب Class والنسخة الحية Object',
            caption: 'إنفوجرافيك تعليمي مولد من NotebookLM لأساسيات البرمجة كائنية التوجه (OOP) وبناء الكائنات',
          },
        },
      ],
    },
    {
      id: '12.1-c2b',
      title: 'المقارنة الفاصلة: الفئة (Class) مقابل الكائن (Object)',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '12.1-compare-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'ما الفرق بين الفئة والكائن؟',
            instruction: 'استعرض التبويبين لتكتشف العلاقة بين المخطط الهندسي والمنتج الفعلي.',
            tabs: [
              {
                id: 'tab-class',
                label: 'الفئة (Class) - المخطط',
                badge: 'قالب وتصميم نظري',
                tone: 'emerald',
                body: 'الفئة هي النموذج أو القالب (Blueprint) الذي يحدد الصفات والوظائف التي ستشترك فيها جميع الكائنات الناتجة عنه.',
                bullets: [
                  'تُعرّف بالكلمة المحجوزة class تليها التسمية بحرف كبير (مثل Car أو Robot).',
                  'الكلمة المفتاحية `pass` تُكتب مؤقتًا داخل جسم الفئة الفارغة لتفادي خطأ الصياغة حتى نملأها لاحقًا.',
                  'لا تحجز مساحة تخزين للبيانات بنفسها، بل ترسم الخريطة فقط.',
                  'نكتبها مرة واحدة وننشئ منها كائنات بعدد لا نهائي.',
                  'تُعد الوحدة البنائية الأساسية لمنهجية OOP.',
                ],
                code: 'class Robot:\n    pass  # كلمة pass تعني قالب فارغ مؤقتًا',
              },
              {
                id: 'tab-object',
                label: 'الكائن (Object) - النسخة الحية',
                badge: 'كائن فعلي بالذاكرة',
                tone: 'coral',
                body: 'الكائن (أو Instance) هو الكيان الفعلي الحقيقي الذي نُنشئه من الفئة، وله خصائصه المستقلة في ذاكرة الحاسب.',
                bullets: [
                  'يُنشأ بكتابة اسم الفئة مع أقواس: r1 = Robot().',
                  'يحجز مساحة فعلية في الذاكرة لتخزين بياناته.',
                  'يمكن إنشاء r1 و r2 من نفس الفئة وكل منهما له اسمه وسرعته الخاصة.',
                  'نتعامل معه في البرنامج للقيام بالأعمال الفعلية.',
                ],
                code: 'r1 = Robot()\nr1.name = "Flash"\n\nr2 = Robot()\nr2.name = "Titan"',
              },
            ],
          },
        },
        {
          id: '12.1-dot-explain',
          type: 'richText',
          data: {
            heading: 'كلمة pass ومعامل النقطة (.) بوابة الوصول لخصائص الكائن',
            body: '• **الكلمة المفتاحية `pass`:** نكتبها مؤقتًا داخل جسم الفئة (أو الدالة) عندما نريد تركه فارغًا دون أن ترفع بايثون خطأ صياغة (`SyntaxError` / `IndentationError`)؛ فهي تعمل كحافظ مكان يتجاوزه المفسر بهدوء.\n• **معامل النقطة (`.` - Dot Notation):** عندما نضع نقطة بعد اسم الكائن مثل `r1.name`، فنحن نخبر بايثون: «ادخلي داخل الكائن `r1` وأحضري أو عدّلي الخاصية (السمة `Attribute`) التي تسمى `name`».',
          },
        },
      ],
    },
    {
      id: '12.1-c3',
      title: 'مثال محلول: إنشاء كائنين مستقلين من نفس الفئة',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '12.1-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: فئة Robot مع كائنين مستقلين بالذاكرة',
            code: '# 1. نرسم القالب العام (Class) باسم يبدأ بحرف كبير\nclass Robot:\n    pass\n\n# 2. ننشئ كائنين حقيقيين (Objects) من نفس القالب\nr1 = Robot()\nr1.name = "Flash"\nr1.speed = 90\n\nr2 = Robot()\nr2.name = "Titan"\nr2.speed = 65\n\n# 3. كل كائن يحتفظ بسماته الخاصة دون اختلاط\nprint(r1.name, r1.speed)\nprint(r2.name, r2.speed)',
            caption: 'رغم أن r1 و r2 من نفس الفئة Robot، يحتفظ كل منهما ببياناته المستقلة في الذاكرة.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '12.1-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '12.1-predict',
          type: 'predictOutput',
          data: {
            title: 'استقلالية سمات الكائنات',
            prompt: 'تتبّع الكود التالي وتوقّع ماذا سيطبع البرنامج على الشاشة:',
            code: 'class Learner:\n    pass\n\ns1 = Learner()\ns2 = Learner()\ns1.name = "Omar"\ns2.name = "Laila"\n\nprint(s1.name, "-", s2.name)',
            runnable: true,
            expectedOutput: 'Omar - Laila',
            options: [
              {
                id: 'p1',
                text: 'Laila - Laila',
                isCorrect: false,
                feedback: 'تعديل s2.name لا يؤثر على s1 لأن كل كائن له مساحته المستقلة في الذاكرة.',
              },
              {
                id: 'p2',
                text: 'Omar - Laila',
                isCorrect: true,
                feedback: 'توقّع دقيق! الكائنان s1 و s2 مستقلان تمامًا؛ كل واحد يحتفظ بسمته name الخاصة.',
              },
              {
                id: 'p3',
                text: 'Omar - Omar',
                isCorrect: false,
                feedback: 'السطر s2.name = "Laila" أسند القيمة "Laila" للكائن الثاني s2.',
              },
              {
                id: 'p4',
                text: 'خطأ SyntaxError',
                isCorrect: false,
                feedback: 'تعريف الفئة مع pass وإنشاء الكائنين بأقواس Learner() وتعيين السمة سليم تمامًا ولا يسبب خطأ صياغة.',
              },
            ],
            explanation: 'كل كائن (Instance) يُنشأ من الفئة يحجز مساحة مستقلة لسماته، فلا يؤثر تعديل s2.name على s1.name.',
          },
        },
      ],
    },
    {
      id: '12.1-c5',
      title: 'خلّي بالك! فخ نسيان الأقواس عند إنشاء الكائن',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '12.1-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'فخ شائع: الخلط بين الفئة نفسها وإنشاء كائن بأقواس ()',
            body: '• لكي نصنع كائنًا حقيقيًا من الفئة نكتب أقواسًا بعد اسم الفئة: `r1 = Robot()`.\n• أما كتابة `r1 = Robot` بدون أقواس فلا تنشئ كائنًا جديدًا، بل تشير إلى القالب نفسه!',
          },
        },
        {
          id: '12.1-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد أول خطأ استدعاء الفئة بدون أقواس ()',
            prompt: 'أراد المبرمج إنشاء كائنين مستقلين من الفئة `Bot` لكنه نسي أقواس الإنشاء فاختلطت البيانات في الفئة نفسها! اضغط على **أول سطر** وقع فيه هذا الخطأ:',
            codeLines: [
              'class Bot:',
              '    pass',
              'b1 = Bot',
              'b2 = Bot',
              'b1.name = "Alpha"',
              'b2.name = "Beta"',
              'print(b1.name)',
            ],
            bugLine: 3,
            lineFeedback: {
              1: 'تعريف الفئة Bot سليم تمامًا.',
              2: 'كلمة pass داخل الفئة سليمة.',
              3: 'أصبت! هذا أول سطر نسي فيه المبرمج الأقواس () عند كتابة b1 = Bot؛ فأشار b1 إلى الفئة نفسها وليس إلى كائن مستقل!',
              4: 'نعم، السطر b2 = Bot أيضًا بدون أقواس، لكن المطلوب تحديد أول سطر (السطر 3) الذي بدأ منه خطأ نسيان الأقواس.',
              5: 'تعيين السمة باستخدام النقطة صحيح لو كان b1 كائنًا فعليًا.',
              6: 'تعيين السمة باستخدام النقطة صحيح لو كان b2 كائنًا فعليًا.',
              7: 'الطباعة ستطبع Beta بدلاً من Alpha لأن b1 و b2 أشارا لنفس الفئة!',
            },
            fixedLine: 'b1 = Bot()\nb2 = Bot()',
            fixExplanation: 'إضافة الأقواس المستديرة Bot() ضرورية لإنشاء نسخة كائن مستقلة لكل متغير.',
          },
        },
      ],
    },
    {
      id: '12.1-c6',
      title: 'تمرين موجّه · أكمل إنشاء الكائن',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '12.1-codelab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'معمل إنشاء الكائنات وضبط الخصائص',
            prompt: 'أكمل مكان `___` لإنشاء كائن جديد (Instance) باسم `robot1` مشتق من فئة `Robot`.',
            starterCode: 'class Robot:\n    pass\n\nrobot1 = ___\nrobot1.name = "Flash"\nprint("اسم الآلي:", robot1.name)',
            solutionCode: 'class Robot:\n    pass\n\nrobot1 = Robot()\nrobot1.name = "Flash"\nprint("اسم الآلي:", robot1.name)',
            quickChips: ['Robot()', 'Robot', 'class Robot', 'pass'],
            checks: [
              {
                id: 'chk-instance',
                label: 'إنشاء الكائن وطباعة الاسم بنجاح',
                stdin: [],
                expectedOutputRegex: 'اسم الآلي: Flash',
              },
            ],
            hint: 'الهدف: توليد نسخة فعلية (Object) من القالب المعرّف أعلاه باستخدام اسم الفئة مع أقواس الاستدعاء.',
            hints: [
              'الهدف: إنشاء كائن مستقل في الذاكرة من الفئة Robot قبل إسناد السمة name إليه.',
              'في بايثون ننشئ الكائن بكتابة اسم الفئة متبوعًا بقوسين مستديرين فارغين دون كلمة new.',
              'استبدل ___ باستدعاء الفئة Robot مع الأقواس المستديرة ثم شغّل وتحقق.',
            ],
          },
        },
      ],
    },
    {
      id: '12.1-c6s',
      title: 'تجميع جزئي · رتّب خطوات تعريف الفئة وإنشاء كائن',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '12.1-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل تصميم فئة `Car` بنفسك، رتّب السطور لتعريف فئة فارغة `Device` وإنشاء كائن وتعيين سمة له ثم طباعتها:',
            items: [
              { id: 's1', label: '`class Device:`' },
              { id: 's2', label: '`    pass`' },
              { id: 's3', label: '`d1 = Device()`' },
              { id: 's4', label: '`d1.model = "Tab"`' },
              { id: 's5', label: '`print(d1.model)`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5'],
            feedback: {
              correct: 'ترتيب متقن! عرّفت القالب أولًا مع `pass` ثم صنعت الكائن `d1` بالأقواس `()` وضبطت سمته قبل الطباعة.',
              incorrect: 'ابدأ بـ `class Device:` ثم `pass`، ثم أنشئ الكائن `d1 = Device()`، ثم أسند `d1.model` واطبعه.',
            },
          },
        },
      ],
    },
    {
      id: '12.1-c6b',
      title: 'جرّب بنفسك · صمّم فئة Car وأنشئ سيارتك',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '12.1-freerun',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'بناء فئة Car وكائن يحمل علامة وسنة الصنع',
            prompt: 'اكتب فئة فارغة باسم `Car` (باستخدام `pass`)، ثم أنشئ منها كائنًا باسم `c1`، وأسند له السمتين `c1.brand = "Toyota"` و `c1.year = 2026`، ثم اطبع `"Car:", c1.brand, c1.year`.',
            starterCode: '# ١. عرّف الفئة Car\n\n# ٢. أنشئ الكائن c1 وحدد سمتي brand و year\n\n# ٣. اطبع النتيجة بالشكل المطلوب\n',
            solutionCode: 'class Car:\n    pass\n\nc1 = Car()\nc1.brand = "Toyota"\nc1.year = 2026\nprint("Car:", c1.brand, c1.year)',
            quickChips: ['class Car:', 'pass', 'Car()', '.brand', '.year'],
            checks: [
              {
                id: 'chk-car-obj',
                label: 'طباعة Car: Toyota 2026',
                stdin: [],
                expectedOutputRegex: 'Car: Toyota 2026',
              },
            ],
            hint: 'ابدأ بتعريف الفئة بكلمة class مع pass، ثم أنشئ النسخة بالأقواس، ثم اضبط السمات بمعامل النقطة.',
            hints: [
              'الهدف: تطبيق خطوات OOP الثلاث: تعريف الفئة، إنشاء الكائن، وتعيين السمات بمعامل النقطة.',
              'اكتب class Car: وتحتها مسافة بادئة ثم pass، وبعدها أنشئ c1 باستدعاء Car().',
              'أسند "Toyota" إلى c1.brand و 2026 إلى c1.year ثم نفّذ print("Car:", c1.brand, c1.year).',
            ],
          },
        },
      ],
    },
    {
      id: '12.1-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '12.1-q1',
          type: 'quizQuestion',
          data: {
            question: 'أيٌّ مما يلي يصف الفرق الصحيح بين الفئة (Class) والكائن (Object) في بايثون؟',
            multiple: false,
            scored: false,
            options: [
              {
                id: 'a',
                text: 'الكائن هو المخطط النظري، والفئة هي النسخة المخزنة في الذاكرة',
                isCorrect: false,
                feedback: 'هذا يعكس المفهوم؛ الفئة هي القالب النظري، بينما الكائن هو النسخة الحية الفعلية.',
              },
              {
                id: 'b',
                text: 'الفئة هي القالب والتصميم العام، والكائن هو النسخة الفعلية المنشأة منه في الذاكرة',
                isCorrect: true,
                feedback: 'إجابة ممتازة! الفئة تُعرّف مرة واحدة كقالب، ونشتق منها كائنات متعددة مستقلة في الذاكرة.',
              },
              {
                id: 'c',
                text: 'لا يمكن إنشاء أكثر من كائن واحد من نفس الفئة في البرنامج',
                isCorrect: false,
                feedback: 'على العكس، إحدى أقوى مزايا الفئة إمكانية إنشاء عدد غير محدود من الكائنات المستقلة منها.',
              },
              {
                id: 'd',
                text: 'الفئة لا تُستخدم مع البيانات النصية والرقمية',
                isCorrect: false,
                feedback: 'الكائنات المنشأة من الفئة تخزن مختلف أنواع السمات من نصوص وأرقام وغيرها.',
              },
            ],
            explanation: 'الفئة (Class) هي المخطط الهندسي أو القالب، بينما الكائن (Object) هو النسخة الفعلية المستقلة في الذاكرة.',
          },
        },
      ],
    },
    {
      id: '12.1-c8',
      title: 'خلاصة الدرس وقاعدتك الذهبية',
      role: 'summary',
      blocks: [
        {
          id: '12.1-summary',
          type: 'richText',
          data: {
            heading: 'حصاد الدرس الأول: القالب والنسخ الحية',
            calloutStyle: 'summary',
            body: 'عاش يا صديقي! خطوت أولى خطواتك في عالم البرمجة كائنية التوجه (OOP):\n\n• **الفئة (Class):** المخطط الهندسي العام، نعرّفها بـ `class Name:`.\n• **الكائن (Object):** الشيء الحقيقي الذي يولد في الذاكرة عبر `Name()`.\n• **السمات ومعامل النقطة (.):** مفتاحك لقراءة وكتابة خصائص الكائن مثل `r1.name`.\n\nفي الدرس القادم، سنتعلم كيف نجعل الكائن يولد جاهزًا بجميع بياناته تلقائيًا بفضل المشرف السحري `__init__`!',
          },
        },
      ],
    },
  ],
  summary: 'مفهوم البرمجة كائنية التوجه OOP والفرق بين الفئة Class كقالب والكائن Object كحالة حية بالذاكرة.',
  sources: [],
  additionalSources: [
    {
      id: 'nb-12-1-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'مفهوم الفئات والكائنات: القالب العام والنسخ الفعلية بالذاكرة.',
      bullets: [
        'الفئة Class هي المخطط النظري (Blueprint) وتُعرّف بكلمة class.',
        'الكائن Object هو النسخة الحية الفعلية المشتقة في الذاكرة.',
        'معامل النقطة (.) هو وسيلة الوصول لخصائص ووظائف الكائن.',
      ],
    },
    {
      id: 'nb-12-1-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-12-1-1',
          question: 'ما الفارق الأساسي بين البرمجة كائنية التوجه والبرمجة القائمة على الدوال المنفصلة؟',
          answer: 'البرمجة كائنية التوجه تقوم على تنظيم الكود وتجميعه حول كائنات واقعية تدمج البيانات والوظائف معًا في كيان واحد، بدلاً من كتابة دوال منفصلة ومستقلة عن البيانات.',
        },
        {
          id: 'faq-12-1-2',
          question: 'كيف يتم التمييز بين الفئة (Class) والكائن (Object) من حيث التسمية والإنشاء في بايثون؟',
          answer: 'تُعرّف الفئة باستخدام الكلمة المفتاحية class ويكون اسمها بأسلوب CamelCase وهي بمثابة المخطط أو القالب، بينما يُنشأ الكائن باستدعاء اسم الفئة بأقواس لتمثيل نسخة حقيقية وملموسة (Instance) تحمل بيانات مخصصة.',
        },
      ],
    },
    {
      id: 'nb-12-1-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية للدرس',
      root: {
        id: 'mm-12-1',
        label: '١٢.١ الفئات والكائنات والسمات (Class & Object)',
        children: [
          { id: 'mm-12-1-oop', label: 'نموذج OOP ينظم الكود حول كائنات تجمع البيانات والوظائف في كيان واحد' },
          { id: 'mm-12-1-class', label: 'الفئة (Class) هي القالب والمخطط العام وتُعرّف بكلمة class بأسلوب CamelCase' },
          { id: 'mm-12-1-object', label: 'الكائن (Object) نسخة حية مستقلة في الذاكرة تحمل قيم بياناتها الخاصة' },
          { id: 'mm-12-1-attributes', label: 'السمات (Attributes) هي المتغيرات التي تصف خصائص الكائن كالاسم والطاقة' },
        ],
      },
    },
    {
      id: 'nb-12-1-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g121-1',
          termAr: 'البرمجة كائنية التوجه',
          termEn: 'Object-Oriented Programming (OOP)',
          definition: 'نمط برمجي يقدم تنظيم الكود حول كائنات واقعية تجمع البيانات والوظائف معًا.',
        },
        {
          id: 'g121-2',
          termAr: 'الفئة',
          termEn: 'Class',
          definition: 'المخطط الهندسي أو القالب الأساسي الذي يحدد السمات والسلوكيات العامة.',
        },
        {
          id: 'g121-3',
          termAr: 'الكائن',
          termEn: 'Object',
          definition: 'نموذج حقيقي وملموس مستخرج من الفئة (Instance) يمتلك بيانات خاصة.',
        },
        {
          id: 'g121-4',
          termAr: 'السمات',
          termEn: 'Attributes',
          definition: 'المتغيرات والبيانات التي تصف الكائن وتحدد خصائصه (مثل الاسم واللون).',
        },
      ],
    },
  ],
  nextStep: {
    kind: 'lesson',
    targetId: '12.2',
    label: 'الدرس التالي: الدالة البنائية والمُعامل السحري __init__ و self',
  },
};
