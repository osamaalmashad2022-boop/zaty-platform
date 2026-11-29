import type { LessonPack } from '@/types/curriculum';

export const LESSON_12_2: LessonPack = {
  id: '12.2',
  stationId: 'station-12',
  unitId: 'unit-3',
  order: 2,
  title: 'الدالة البنائية والمُعامل السحري: سر دالة __init__ ومعامل self',
  subtitle: 'تخلص من إسناد الخصائص اليدوي واجعل كائناتك تولد جاهزة بالبيانات فور إنشائها!',
  durationMin: 9,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'تدرك وظيفة دالة البناء __init__ التي تُستدعى آليًا وفوريًا عند ولادة أي كائن جديد.',
    'تفهم دور المعامل السحري self كإشارة مباشرة للكائن الحالي المُنشأ في الذاكرة.',
    'تمرر السمات الأولية (مثل الاسم، الطاقة) داخل أقواس الفئة عند الإنشاء.',
  ],
  cards: [
    {
      id: '12.2-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '12.2-hero',
          type: 'heroHook',
          data: {
            title: 'دالة البناء __init__ والمعامل self',
            durationMin: 9,
            stationLabel: 'المحطة ١٢ · الدرس ٢ من ٣',
            goal: 'تتقن بناء كائنات مهيأة ذاتيًا بالبيانات من اللحظة الأولى لتأسيسها.',
            hook: 'تخيل كل ما تشتري موبايل جديد تضطر تفتحه بمفك وتركب البطارية والشاشة يدويًا سطر سطر! ده اللي كنا بنعمله لما نكتب robot.name و robot.battery يدويًا.. لكن مع دالة البناء __init__، الموبايل بيخرج من المصنع جاهز وشغال بأول ضغطة زر!',
            image: '/media/robot-siraj-path.jpg',
            starterChallenge: {
              prompt: 'متى يتم تنفيذ الكود المكتوب داخل دالة `__init__` في بايثون؟',
              options: [
                {
                  id: 'sc-call',
                  text: 'فقط لو نادينا عليها بالاسم صراحة: r.__init__()',
                  isCorrect: false,
                  feedback: 'لا نحتاج لمناداتها يدويًا أبدًا؛ بايثون تستدعيها بنفسها في الخفاء أول ما نطلب إنشاء كائن جديد.',
                },
                {
                  id: 'sc-auto',
                  text: 'تلقائيًا وفوريًا أول ما ننشئ الكائن مثل: r = Robot("Zaki")',
                  isCorrect: true,
                  feedback: 'عين مبرمج ثاقبة! دالة __init__ تسمى الدالة البنائية Constructor لأنها تبني وتجهز الكائن آليًا في لحظة ولادته.',
                },
                {
                  id: 'sc-end',
                  text: 'في نهاية البرنامج قبل ما يغلق الجهاز',
                  isCorrect: false,
                  feedback: 'دالة البناء تعمل في البداية عند الإنشاء، وليس عند إغلاق البرنامج.',
                },
              ],
              revealNote: 'القاعدة الذهبية: دالة `__init__` هي المشرف التلقائي الذي يستقبل الكائن في لحظة ولادته ويملأ بياناته عبر معامل `self`.',
            },
          },
        },
      ],
    },
    {
      id: '12.2-c2',
      title: 'تشريح دالة البناء: سر self والشرطتان السفليتان',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '12.2-podcast',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'بودكاست حواري (١٠٨ ثوانٍ): دالة البناء __init__ ولغز معامل self',
            src: '/media/podcast-12-2.mp3',
            vttSrc: '/media/caption-12-2.vtt',
            durationSec: 108,
            transcript:
              'سألت نفسك قبل كده إيه حكاية دالة __init__ ومعامل self الغريب في كلاسات بايثون يا صاحبي؟!\n' +
              'دالة __init__ هي دالة البناء؛ أول ما بتنشئ كائن جديد بتشتغل تلقائياً عشان تديه خصائصه وهويته الأولية.\n' +
              'أما self فهو الضمير اللي الكائن بيشاور بيه على نفسه عشان بياناته متختلطش بالكائنات التانية.\n' +
              'لما تكتب self.name كأنك بتقول لبايثون: احفظي الاسم في درج الكائن ده تحديداً!',
          },
        },
        {
          id: '12.2-accordion',
          type: 'accordionBlock',
          data: {
            heading: 'أسرار كتابة دالة البناء في بايثون',
            openMode: 'multiple',
            items: [
              {
                id: 'acc-dunder',
                title: '١. ما سر الشرطتين السفليتين في __init__؟',
                body: 'تسمى هذه الدوال في بايثون دوال Dunder (اختصارًا لـ Double Underscore). وجود شرطتين قبلهما وشرطتين بعدهما يخبر مفسر بايثون أن هذه دالة خاصة وسحرية لها معاملة استثنائية وتُستدعى تلقائيًا.',
                code: 'def __init__(self, name, battery):',
              },
              {
                id: 'acc-self',
                title: '٢. ما هو المعامل self ولماذا نضعه دائمًا أولاً؟',
                body: 'المعامل self يمثل «الكائن نفسه» أو «أنا شخصيًا»! عندما ننشئ الكائن r1، كلمة self تشير لـ r1. وعندما ننشئ r2، كلمة self تشير لـ r2. لذلك نكتب self.name لكي نحفظ الاسم في خزنة هذا الكائن تحديدًا دون الخلط بين الكائنات.',
                code: 'self.name = name\nself.battery = battery',
              },
              {
                id: 'acc-calling',
                title: '٣. كيف نمرر القيم دون أن نكتب self؟',
                body: 'عند إنشاء الكائن نكتب: r1 = Robot("Zaki", 100). بايثون تأخذ "Zaki" لمعامل name، وتأخذ 100 لمعامل battery، وتمرر الكائن r1 تلقائيًا للمعامل الأول self في الخفاء دون أي مجهود منك!',
                code: 'r1 = Robot("Zaki", 100)\nprint(r1.name)     # Zaki\nprint(r1.battery)  # 100',
              },
            ],
          },
        },
      ],
    },
    {
      id: '12.2-c3',
      title: 'مثال محلول: تهيئة كائنين بـ __init__ و self',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '12.2-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: استخدام __init__ لتجهيز الروبوت فور إنشائه',
            code: 'class Robot:\n    # 1. دالة البناء تبدأ بـ self كأول معامل وتتهيأ تلقائيًا عند الإنشاء\n    def __init__(self, name, battery):\n        self.name = name        # ربط الاسم بهذا الكائن تحديدًا\n        self.battery = battery  # ربط البطارية بهذا الكائن تحديدًا\n\n# 2. نمرر البيانات مباشرة داخل أقواس الفئة دون كتابة self\nr1 = Robot("Atlas", 100)\nr2 = Robot("Nova", 65)\n\nprint(r1.name, r1.battery)\nprint(r2.name, r2.battery)',
            caption: 'لاحظ أن كل كائن احتفظ بقيمه الخاصة فور إنشائه في سطر واحد منظم دون تكرار الأسطر.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '12.2-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '12.2-predict',
          type: 'predictOutput',
          data: {
            title: 'تتبع تمرير الوسائط لدالة البناء',
            prompt: 'تتبّع الكود التالي وتوقّع المخرجات التي ستظهر على الشاشة:',
            code: 'class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n\nb1 = Book("Python", 120)\nb2 = Book("AI", 90)\n\nprint(b1.title, b2.pages)',
            runnable: true,
            expectedOutput: 'Python 90',
            options: [
              {
                id: 'p1',
                text: 'Python 120',
                isCorrect: false,
                feedback: 'طلبنا b1.title من الكتاب الأول، ثم b2.pages من الكتاب الثاني وليس b1.pages.',
              },
              {
                id: 'p2',
                text: 'AI 90',
                isCorrect: false,
                feedback: 'عنوان الكتاب الأول b1 هو "Python" وليس "AI".',
              },
              {
                id: 'p3',
                text: 'Python 90',
                isCorrect: true,
                feedback: 'توقّع دقيق! b1.title تساوي "Python"، و b2.pages تساوي 90 بفضل فصل البيانات عبر self.',
              },
              {
                id: 'p4',
                text: 'خطأ TypeError',
                isCorrect: false,
                feedback: 'تمرير وسيطين فقط لـ Book("Python", 120) سليم لأن بايثون تمرر self تلقائيًا.',
              },
            ],
            explanation: 'بفضل self، يربط كل كائن بياناته بنفسه؛ فيحفظ b1 العنوان "Python" ويحفظ b2 عدد الصفحات 90.',
          },
        },
      ],
    },
    {
      id: '12.2-c5',
      title: 'خلّي بالك! فخ نسيان self أو كتابة _init_ بشرطة واحدة',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '12.2-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'فخّان مشهوران في دالة البناء',
            body: '• **نسيان `self`:** يجب أن يكون `self` دائمًا أول معامل في `def __init__(self, ...):` لأن بايثون تمرر الكائن تلقائيًا كأول وسيط.\n• **الشرطة المفردة:** اكتب شرطتين سفليتين قبل وبعد `init` (`__init__`) وليس واحدة (`_init_`).',
          },
        },
        {
          id: '12.2-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ نسيان المعامل self في دالة البناء',
            prompt: 'هذا الكود يتوقف بخطأ `TypeError` عند إنشاء الكائن! اضغط على السطر الذي سبّب المشكلة:',
            codeLines: [
              'class Hero:',
              '    def __init__(name, battery):',
              '        self.name = name',
              '        self.battery = battery',
              'h = Hero("Zaty", 100)',
            ],
            bugLine: 2,
            lineFeedback: {
              1: 'تعريف الفئة Hero سليم.',
              2: 'هنا الخطأ! غياب المعامل self كأول معامل في __init__ يجعل بايثون تفشل عند تمرير الكائن تلقائيًا!',
              3: 'سطر self.name = name سليم لو كان self معرفًا في رأس الدالة.',
              4: 'سطر self.battery = battery سليم لو كان self معرفًا في رأس الدالة.',
              5: 'استدعاء Hero("Zaty", 100) صحيح، والخلل في رأس دالة __init__ بالسطر الثاني.',
            },
            fixedLine: '    def __init__(self, name, battery):',
            fixExplanation: 'إضافة self كأول معامل في تعريف def __init__(self, name, battery): هو شرط أساسي لتمرير الكائن الحالي تلقائيًا.',
          },
        },
      ],
    },
    {
      id: '12.2-c6',
      title: 'تمرين موجّه · أكمل ربط الخصائص بـ self',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '12.2-codelab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'معمل دالة البناء وربط الخصائص بـ self',
            prompt: 'أكمل مكان `___` داخل دالة البناء لربط خاصية الطاقة `battery` بالكائن الحالي باستخدام معامل الذات.',
            starterCode: 'class Hero:\n    def __init__(self, name, battery):\n        self.name = name\n        ___ = battery\n\nh = Hero("Zaty", 100)\nprint("Hero:", h.name, "- Battery:", h.battery)',
            solutionCode: 'class Hero:\n    def __init__(self, name, battery):\n        self.name = name\n        self.battery = battery\n\nh = Hero("Zaty", 100)\nprint("Hero:", h.name, "- Battery:", h.battery)',
            quickChips: ['self.battery', 'battery', 'Hero.battery', 'self.name'],
            checks: [
              {
                id: 'chk-init',
                label: 'تهيئة الكائن وطباعة خصائصه بنجاح',
                stdin: [],
                expectedOutputRegex: 'Hero: Zaty - Battery: 100',
              },
            ],
            hint: 'الهدف: حفظ قيمة المعامل الثاني داخل سمة مرتبطة بالكائن نفسه بنفس أسلوب السطر الذي يسبقه.',
            hints: [
              'الهدف: ربط قيمة battery بالكائن الحالي حتى نستطيع قراءتها عبر h.battery.',
              'لاحظ كيف رُبطت السمة الأولى بوضع كلمة self ونقطة قبل اسم السمة.',
              'اكتب مرجع الكائن الحالي متبوعًا بنقطة واسم سمة الطاقة (battery) مكان ___ ثم شغّل وتحقق.',
            ],
          },
        },
      ],
    },
    {
      id: '12.2-c6s',
      title: 'تجميع جزئي · رتّب كتل دالة البناء __init__ وإنشاء كائن',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '12.2-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل تصميم فئة `Learner` من الصفر، رتّب سطور فئة `Player` بالترتيب: الفئة ودالة `__init__`، ثم حفظ `alias` فـ `level` عبر `self`، ثم إنشاء `p1` وطباعته:',
            items: [
              { id: 's1', label: '`class Player:`' },
              { id: 's2', label: '`    def __init__(self, alias, level):`' },
              { id: 's3', label: '`        self.alias = alias`' },
              { id: 's4', label: '`        self.level = level`' },
              { id: 's5', label: '`p1 = Player("Zaki", 3)`' },
              { id: 's6', label: '`print(p1.alias, p1.level)`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5', 's6'],
            feedback: {
              correct: 'ممتاز! هكذا تربط `__init__` السمات بكل كائن عبر `self` لحظة استدعاء `Player("Zaki", 3)`.',
              incorrect: 'عرّف `class Player:` ثم `def __init__(...):` واحفظ `self.alias` ثم `self.level` بإزاحة مضاعفة، وبعدها أنشئ `p1` واطبعه.',
            },
          },
        },
      ],
    },
    {
      id: '12.2-c6b',
      title: 'جرّب بنفسك · صمّم فئة Learner بدالة بناء',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '12.2-freerun',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'بناء فئة Learner مهيأة بـ __init__ و self',
            prompt: 'عرّف فئة باسم `Learner` تحتوي على دالة البناء `__init__(self, name, score)` لحفظ السمتين `self.name` و `self.score`، ثم أنشئ كائنًا `s = Learner("Nour", 95)` واطبع `"Learner:", s.name, s.score`.',
            starterCode: '# ١. عرّف الفئة Learner ودالة __init__\n\n# ٢. أنشئ الكائن s واطبع اسمه ودرجته\n',
            solutionCode: 'class Learner:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\n\ns = Learner("Nour", 95)\nprint("Learner:", s.name, s.score)',
            quickChips: ['class Learner:', '    def __init__(self, name, score):', '    def __init__(name, score):', '        self.name = name', 's = Learner("Nour", 95)'],
            checks: [
              {
                id: 'chk-learner-init',
                label: 'طباعة Learner: Nour 95',
                stdin: [],
                expectedOutputRegex: 'Learner: Nour 95',
              },
            ],
            hint: 'لا تنسَ الشرطتين السفليتين المزدوجتين حول init ووضع self أول معامل ثم إسناد القيم إلى self.',
            hints: [
              'الهدف: تعريف فئة بدالة بناء تربط الاسم والدرجة بالكائن الحالي ثم إنشاء نسخة منها.',
              'اكتب داخل class Learner: دالة __init__ بالمعاملات (self, name, score) وأسند كل قيمة لسمة في self.',
              'أنشئ s = Learner("Nour", 95) ثم اطبع ("Learner:", s.name, s.score).',
            ],
          },
        },
      ],
    },
    {
      id: '12.2-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '12.2-q1',
          type: 'quizQuestion',
          data: {
            question: 'لماذا يُعد المعامل `self` ضروريًا في تعريف دالة البناء `__init__`؟',
            multiple: false,
            scored: false,
            options: [
              {
                id: 'a',
                text: 'لأنه يحذف الكائنات القديمة من الذاكرة تلقائيًا',
                isCorrect: false,
                feedback: 'لا يقوم self بحذف الكائنات، بل يربط البيانات بالكائن الحالي.',
              },
              {
                id: 'b',
                text: 'لأنه كلمة اختيارية يمكن حذفها دون أي تأثير',
                isCorrect: false,
                feedback: 'حذف self يسبب خطأ TypeError لأن بايثون تمرر الكائن الحالي تلقائيًا كأول معامل.',
              },
              {
                id: 'c',
                text: 'لأنه يمثل الكائن الحالي نفسه ويربط السمات به لمنع اختلاط بيانات النسخ',
                isCorrect: true,
                feedback: 'إجابة نموذجية! معامل self يشير إلى الكائن الحالي ويحفظ سماته في مساحته المستقلة.',
              },
              {
                id: 'd',
                text: 'لأنه يطبع اسم الفئة على الشاشة عند تشغيل البرنامج',
                isCorrect: false,
                feedback: 'معامل self لا يطبع أي شيء من تلقاء نفسه، بل يوفر مرجعًا للكائن داخل الفئة.',
              },
            ],
            explanation: 'يمثل self الكائن الحالي داخل الفئة، ويضمن ربط المتغيرات والسمات بالنسخة المحددة دون اختلاط.',
          },
        },
      ],
    },
    {
      id: '12.2-c8',
      title: 'خلاصة الدرس وقاعدتك الذهبية',
      role: 'summary',
      blocks: [
        {
          id: '12.2-summary',
          type: 'richText',
          data: {
            heading: 'حصاد الدرس الثاني: الولادة الذكية للكائنات',
            calloutStyle: 'summary',
            body: 'رائع جدًا يا صديقي! أصبحت الآن تفهم روح البرمجة كائنية التوجه:\n\n• **دالة البناء `__init__`:** تتولى تجهيز كل كائن فور إنشائه دون أي كود مكرر.\n• **المعامل السحري `self`:** يضمن أن كل كائن يحتفظ ببياناته في مساحته الخاصة دون التأثير على بقية الكائنات.\n• **الإنشاء الأنيق:** كتابة `Robot("Titan", 95)` تجعل كودك نظيفًا ومحترفًا.\n\nفي الدرس القادم، سنتعلم كيف نعطي كائناتنا أفعالًا حقيقية عبر الوظائف (Methods) ونفهم مبدأ التغليف (Encapsulation)!',
          },
        },
      ],
    },
  ],
  summary: 'شرح دالة البناء __init__ والمعامل self ودورهما في التجهيز التلقائي لخصائص الكائنات.',
  sources: [],
  additionalSources: [
    {
      id: 'nb-12-2-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'الدالة البنائية __init__ والمعامل self.',
      bullets: [
        'دالة __init__ تُنفّذ تلقائيًا وفوريًا عند ولادة الكائن في الذاكرة.',
        'المعامل self يمثل الكائن الحالي ويوجه حفظ الخصائص لحسابه الخاص.',
        'تمرير وسائط الإنشاء يتم مباشرة بين أقواس الفئة: Robot("Zaki", 100).',
      ],
    },
    {
      id: 'nb-12-2-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-12-2-1',
          question: 'ما وظيفة المعامل الأول في دوال الفئة، ولماذا يُسمى `self`؟',
          answer: 'تستقبل دوال الفئة النسخة أو الكائن الحالي تلقائيًا في معاملها الأول؛ وجرى العرف القياسي على تسميته `self` (ولا تشترط بايثون تقنيًا هذا الاسم بعينه ما دام المعامل الأول متسقًا، مثل `current`)، وبفضله ترتبط السمات بكل كائن دون اختلاط.',
        },
        {
          id: 'faq-12-2-2',
          question: 'متى تُستدعى دالة البناء __init__ وما وظيفتها الأساسية؟',
          answer: 'تُستدعى دالة __init__ تلقائيًا وفورًا بمجرد إنشاء كائن جديد من الفئة، وتتولى وظيفة تهيئة وتعيين السمات الأولية الخاصة بهذا الكائن.',
        },
      ],
    },
    {
      id: 'nb-12-2-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية للدرس',
      root: {
        id: 'mm-12-2',
        label: '١٢.٢ دالة البناء __init__ ومعامل self',
        children: [
          { id: 'mm-12-2-init', label: 'دالة البناء __init__() تُستدعى تلقائياً عند إنشاء الكائن لتهيئة سماته' },
          { id: 'mm-12-2-self', label: 'المعامل self (الاسم القياسي للمعامل الأول) يمثل الكائن الحالي ويربط بياناته لمنع اختلاط النسخ' },
          { id: 'mm-12-2-first-param', label: 'يستقبل أي أسلوب داخل الفئة الكائن في معامله الأول (ويُسمى اصطلاحًا self)' },
          { id: 'mm-12-2-dot', label: 'معامل النقطة (.) للوصول إلى سمات الكائن مثل r1.name' },
        ],
      },
    },
    {
      id: 'nb-12-2-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g122-1',
          termAr: 'دالة البناء',
          termEn: 'Constructor (__init__)',
          definition: 'دالة خاصة تُستدعى تلقائيًا عند إنشاء الكائن لتعيين سماته الأولية.',
        },
        {
          id: 'g122-2',
          termAr: 'معامل الذات',
          termEn: 'self Parameter',
          definition: 'الاسم القياسي المتعارف عليه لأول معامل يمثل الكائن الحالي ويربط المتغيرات به لمنع اختلاط البيانات.',
        },
        {
          id: 'g122-3',
          termAr: 'علامة النقطة',
          termEn: 'Dot notation',
          definition: 'طريقة وصول برمجية تُستخدم للوصول إلى سمات الكائن وأساليبه (مثل obj.attr).',
        },
      ],
    },
  ],
  nextStep: {
    kind: 'lesson',
    targetId: '12.3',
    label: 'الدرس التالي: وظائف الكائنات (Methods) والتغليف (Encapsulation)',
  },
};
