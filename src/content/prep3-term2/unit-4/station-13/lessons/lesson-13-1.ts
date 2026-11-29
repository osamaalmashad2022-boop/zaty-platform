import type { LessonPack } from '@/types/curriculum';

export const LESSON_13_1: LessonPack = {
  id: '13.1',
  stationId: 'station-13',
  unitId: 'unit-4',
  order: 1,
  title: 'مفهوم معالجة اللغات الطبيعية (NLP): كيف تقرأ الآلات لغة البشر؟',
  subtitle: 'اكتشف كيف تحول الحواسيب الكلمات والجمل غير المنظمة إلى بيانات رقمية قابلة للفهم والتحليل!',
  durationMin: 9,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'يعرّف معالجة اللغات الطبيعية (NLP) كفرع من فروع الذكاء الاصطناعي يربط بين لغة البشر ولغة الآلة.',
    'يحدد التطبيقات اليومية لـ NLP مثل المساعدات الذكية، والمترجمات الآلية، ومحركات البحث.',
    'يطبق دالة split() في بايثون لتفكيك الجملة النصية إلى قائمة من الكلمات المستقلة.',
  ],
  cards: [
    {
      id: '13.1-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '13.1-hero',
          type: 'heroHook',
          data: {
            title: 'معالجة اللغات الطبيعية (NLP)',
            durationMin: 9,
            stationLabel: 'المحطة ١٣ · الدرس ١ من ٣',
            goal: 'تكتشف كيف يفكك الذكاء الاصطناعي لغة الإنسان اليومية ويحولها إلى قائمة كلمات قابلة للتحليل.',
            hook: 'لما بتسأل المساعد الذكي في موبايلك «الجو عامل إيه في القاهرة النهاردة؟»، هل هو بيفهم كلامك زي ما صاحبك بيفهمه؟! في الحقيقة، الحاسوب مبيعرفش غير الأصفار والوحايد (0 و 1)! إزاي بيقدر يجاوبك بالمللي؟! ده سر سحر معالجة اللغات الطبيعية (NLP)!',
            image: '/media/robot-siraj-path.jpg',
            starterChallenge: {
              prompt: 'ما التحدي الأكبر الذي يواجه الحاسوب عند محاولة فهم لغة البشر مقارنة بالمعادلات الرياضية؟',
              options: [
                {
                  id: 'sc-ambiguity',
                  text: 'الكلمة الواحدة قد تحمل عدة معانٍ مختلفة حسب السياق والمشاعر واللهجات',
                  isCorrect: true,
                  feedback: 'توقع في محله تمامًا! لغة البشر مليئة بالغموض والمجاز والسياقات المتغيرة، مثل كلمة «عين» (عين ماء، عين إنسان، عين الشيء).',
                },
                {
                  id: 'sc-speed',
                  text: 'الحاسوب بطيء في قراءة الحروف ولا يستطيع قراءة أكثر من ١٠ كلمات في الثانية',
                  isCorrect: false,
                  feedback: 'بالعكس، الحاسوب سريع جدًا ويقرأ ملايين الكلمات في رمشة عين! المشكلة تكمن في فهم المعنى والسياق.',
                },
                {
                  id: 'sc-storage',
                  text: 'اللغة البشرية تحتاج مساحات تخزين ضخمة جدًا تفوق سعة السحابة',
                  isCorrect: false,
                  feedback: 'النصوص في الواقع خفيفة جدًا في التخزين، لكن تحويل النص لمعنى هو التحدي الحقيقي.',
                },
              ],
              revealNote: 'القاعدة الذهبية: معالجة اللغات الطبيعية (NLP) هي الجسر التقني الذي يحول لغة الإنسان المرنة والمعقدة إلى أرقام ورموز يفهمها منطق الحاسوب.',
            },
          },
        },
      ],
    },
    {
      id: '13.1-c2',
      title: 'مفهوم معالجة اللغات الطبيعية بالصوت والصورة',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '13.1-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'فيديو وايت بورد (١٤٤ ثانية): مقدمة معالجة اللغات الطبيعية NLP وتفكيك النصوص',
            src: '/media/video-13-1.mp4',
            vttSrc: '/media/caption-13-1.vtt',
            durationSec: 144,
            transcript:
              'عمرك سألت نفسك ازاي الموبايل بيفهم كلامك لما تقول له ابعت رسالة لماما يا صاحبي؟!\n' +
              'هنا بييجي دور معالجة اللغات الطبيعية NLP! لغة البشر مش مجرد أرقام، دي مليانة مشاعر ومجازات.\n' +
              'بايثون بتبدأ بأبسط خطوة: دالة split() اللي بتقطع الجملة لكلمات مفردة.\n' +
              'عشان الكمبيوتر يقدر يحلل كل كلمة لوحدها ويفهم قصدك الحقيقي بمنتهى الذكاء!',
          },
        },
        {
          id: '13.1-infographic',
          type: 'imageBlock',
          data: {
            src: '/media/infographic-13-1.png',
            alt: 'إنفوجرافيك معالجة اللغات الطبيعية NLP ومراحل تفكيك النصوص وتطبيقات المساعدات الذكية',
            caption: 'إنفوجرافيك تعليمي مولد من NotebookLM لمفاهيم معالجة اللغات الطبيعية وتطبيقات الذكاء الاصطناعي',
          },
        },
      ],
    },
    {
      id: '13.1-c2b',
      title: 'تطبيقات الـ NLP وكيف يفكر المبرمج في النصوص',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '13.1-compare-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'تطبيقات الـ NLP في حياتك اليومية',
            instruction: 'استعرض التبويبات لتتعرف على أشهر النظم الذكية التي تعتمد على معالجة اللغات.',
            tabs: [
              {
                id: 'tab-assistants',
                label: 'المساعدات الذكية والشات بوت',
                badge: 'محادثة صوتية ونصية',
                tone: 'emerald',
                body: 'تطبيقات مثل Siri ومساعد Google و ChatGPT تحلل أسئلتك وتستخلص القصد والهدف (Intent) لتوليد إجابات ملائمة في الحال.',
                bullets: [
                  'تحويل الصوت إلى نص (Speech-to-Text).',
                  'فهم السياق وتحديد المطلوب (Intent Recognition).',
                  'توليد ردود طبيعية وسلسة (Natural Language Generation).',
                ],
              },
              {
                id: 'tab-search-trans',
                label: 'الترجمة ومحركات البحث',
                badge: 'دقة السياق وتطابق الكلمات',
                tone: 'coral',
                body: 'مترجم Google ومحركات البحث لا تبحث عن الكلمات حرفيًا فقط، بل تفهم المعنى العام للجملة وتقترح الكلمات قبل أن تكمل كتابتها.',
                bullets: [
                  'الإكمال التلقائي والتصحيح الإملائي الذكي.',
                  'الترجمة القائمة على السياق وليس الترجمة الحرفية القاتلة للمعنى.',
                  'تصفية الرسائل المزعجة (Spam Filter) في بريدك الإلكتروني.',
                ],
              },
            ],
          },
        },
        {
          id: '13.1-core-def',
          type: 'richText',
          data: {
            heading: 'كيف يفكر المبرمج في النصوص عند عدّ الكلمات؟',
            body: 'لعدّ كلمات الجملة أو فحص كل كلمة فيها على حدة، نحتاج في بايثون إلى **تفكيك النص** إلى قائمة كلمات مستقلة باستخدام دالة السلاسل النصية `.split()` التي تفصل الجملة عند المسافات، ثم نستخدم `len()` لحساب عدد الكلمات أو نفحص كل كلمة داخل حلقة تكرار.',
          },
        },
      ],
    },
    {
      id: '13.1-c3',
      title: 'مثال محلول: تقطيع الجملة بدالة split()',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '13.1-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: تحويل النص إلى قائمة كلمات وحساب عددها',
            code: '# 1. نبدأ بجملة نصية متصلة كما يكتبها المستخدم\nsentence = "AI reads human text"\n\n# 2. دالة split() تقطع الجملة عند المسافات وتُرجع قائمة من الكلمات المستقلة\nwords = sentence.split()\n\n# 3. نطبع القائمة الناتجة ثم نحسب عدد كلماتها بدالة len()\nprint(words)\nprint("Count:", len(words))',
            caption: 'لاحظ أن sentence.split() تحتاج القوسين () لتُنفذ وتعيد قائمة كلمات يمكن فهرستها بـ [0] أو قياس طولها بـ len().',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '13.1-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '13.1-predict',
          type: 'predictOutput',
          data: {
            title: 'الوصول إلى الكلمة الثانية بعد التقطيع',
            prompt: 'تتبّع الكود التالي الذي يستخدم `split()` ثم الفهرس `[1]`، وتوقّع ماذا سيطبع على الشاشة:',
            code: 'msg = "Hello smart Python world"\nparts = msg.split()\nprint(parts[1], len(parts))',
            runnable: true,
            expectedOutput: 'smart 4',
            options: [
              {
                id: 'p1',
                text: 'Hello 4',
                isCorrect: false,
                feedback: 'ترقيم القوائم في بايثون يبدأ من الصفر؛ لذا Hello موجودة في parts[0] وليس parts[1].',
              },
              {
                id: 'p2',
                text: 'smart 4',
                isCorrect: true,
                feedback: 'توقّع دقيق! دالة split() أنتجت 4 كلمات، والعنصر في الفهرس [1] هو الكلمة الثانية smart.',
              },
              {
                id: 'p3',
                text: 'smart 24',
                isCorrect: false,
                feedback: 'دالة len(parts) تحسب عدد الكلمات في القائمة الناتجة (4)، وليس عدد حروف النص الأصلي.',
              },
              {
                id: 'p4',
                text: 'e 4',
                isCorrect: false,
                feedback: 'بعد استخدام split() أصبح المتغير parts قائمة كلمات وليس نصًا، لذلك parts[1] يجلب كلمة كاملة.',
              },
            ],
            explanation: 'تعيد split() قائمة من 4 كلمات [\'Hello\', \'smart\', \'Python\', \'world\']، فالفهرس [1] هو "smart" والطول هو 4.',
          },
        },
      ],
    },
    {
      id: '13.1-c5',
      title: 'خلّي بالك! فخ نسيان الأقواس في split()',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '13.1-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'أخطاء شائعة عند تفكيك النصوص',
            body: '• **نسيان القوسين `()`:** كتابة `text.split` بدون قوسين تشير إلى الدالة نفسها ولا تنفذ التقطيع، مما يطلق خطأ عند حساب `len()`.\n• **الخلط بين طول النص وطول القائمة:** `len(text)` يحسب عدد الحروف والمسافات، بينما `len(text.split())` يحسب عدد الكلمات.',
          },
        },
        {
          id: '13.1-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ استدعاء دالة التقطيع',
            prompt: 'حاول المبرمج تقطيع الجملة وحساب عدد كلماتها لكن ظهر خطأ TypeError! اضغط على السطر الخاطئ:',
            codeLines: [
              'text = "AI learns human language"',
              'words = text.split',
              'count = len(words)',
              'print("Words:", count)',
            ],
            bugLine: 2,
            lineFeedback: {
              1: 'تعريف السلسلة النصية text سليم تمامًا.',
              2: 'نسي المبرمج القوسين () بعد split؛ فلا بد من كتابة text.split() لتنفيذ الدالة وإرجاع القائمة!',
              3: 'دالة len(words) سليمة لو كان words قائمة حقيقية ناتجة عن تنفيذ الدالة.',
              4: 'سطر الطباعة سليم في صيغته، والخلل وقع في السطر الثاني.',
            },
            fixedLine: 'words = text.split()',
            fixExplanation: 'إضافة القوسين () ضرورية لاستدعاء الدالة split() وإرجاع قائمة الكلمات بدلاً من مرجع الدالة.',
          },
        },
      ],
    },
    {
      id: '13.1-c6',
      title: 'تمرين موجّه · تفكيك الجملة وحساب الكلمات',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '13.1-codelab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'معمل تفكيك الجمل النصية بـ split()',
            prompt: 'أكمل مكان `___` بالدالة المناسبة لتقطيع الجملة النصية إلى قائمة من الكلمات المستقلة.',
            starterCode: 'text = "Python is smart and fun"\nwords = text.___\nprint("عدد الكلمات:", len(words))',
            solutionCode: 'text = "Python is smart and fun"\nwords = text.split()\nprint("عدد الكلمات:", len(words))',
            quickChips: ['split()', 'upper()', 'append()', 'get()'],
            checks: [
              {
                id: 'chk-split',
                label: 'تقطيع الجملة وحساب كلماتها بنجاح',
                stdin: [],
                expectedOutputRegex: 'عدد الكلمات: 5',
              },
            ],
            hint: 'الهدف: تفكيك الجملة النصية إلى قائمة كلمات منفصلة عند المسافات قبل تمريرها لدالة len().',
            hints: [
              'الهدف: استدعاء دالة على النص text لتحويله من سلسلة واحدة إلى قائمة كلمات.',
              'المبدأ: نضع نقطة بعد المتغير النصي ثم نكتب اسم دالة التقطيع متبوعة بقوسين فارغين ().',
              'الخطوة: استبدل ___ باستدعاء الدالة split() ليصبح السطر words = text.split().',
            ],
          },
        },
      ],
    },
    {
      id: '13.1-c6s',
      title: 'تجميع جزئي · رتّب كتل تفكيك النص بـ split()',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '13.1-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل تحدي المساعد الذكي المستقل، رتّب السطور بالترتيب: تعريف النص `msg`، ثم تفكيكه إلى كلمات بـ `.split()`، ثم طباعة الكلمة الأولى، وأخيرًا طباعة عدد الكلمات:',
            items: [
              { id: 's1', label: '`msg = "send daily report today"`' },
              { id: 's2', label: '`words = msg.split()`' },
              { id: 's3', label: '`print("First:", words[0])`' },
              { id: 's4', label: '`print("Count:", len(words))`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4'],
            feedback: {
              correct: 'ترتيب متقن! حوّلت الجملة لقائمة كلمات بـ `split()` ثم استخرجت الكلمة الأولى والعدد الكلي.',
              incorrect: 'ابدأ بتعريف `msg`، ثم `words = msg.split()`، ثم طباعة `words[0]`، وأخيرًا `len(words)`.',
            },
          },
        },
      ],
    },
    {
      id: '13.1-c6b',
      title: 'جرّب بنفسك · تحليل أمر المساعد الذكي',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '13.1-freerun',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'تحدي تفكيك أمر صوتي واستخراج الفعل الأول',
            prompt: 'استقبل المساعد الذكي الأمر `command = "open school library now"`. اكتب برنامجًا يفكك الأمر إلى قائمة كلمات في متغير `tokens`، ثم يطبع الكلمة الأولى فقط في السطر الأول، وعدد الكلمات الكلي في السطر الثاني.',
            starterCode: 'command = "open school library now"\n# ١. فكّك النص إلى قائمة كلمات في متغير tokens\n\n# ٢. اطبع الكلمة الأولى فقط من القائمة\n\n# ٣. اطبع عدد الكلمات الكلي\n',
            solutionCode: 'command = "open school library now"\ntokens = command.split()\nprint(tokens[0])\nprint(len(tokens))',
            quickChips: ['.split()', 'len()', 'tokens[0]', 'print()'],
            checks: [
              {
                id: 'chk-cmd-tok',
                label: 'طباعة الكلمة الأولى open ثم العدد 4',
                stdin: [],
                expectedOutputRegex: '^(?<![\\s\\S])open\\n4\\s*(?![\\s\\S]*\\S)',
              },
            ],
            hint: 'فكّر في خطوتين: أولاً حوّل النص إلى قائمة كلمات، ثم اقرأ أول عنصر منها واحسب طولها.',
            hints: [
              'الهدف: حفظ قائمة الكلمات في متغير tokens ثم استخراج أول كلمة وعدد الكلمات.',
              'تذكّر: الترقيم في قوائم بايثون يبدأ من الفهرس 0، ودالة len() تحسب عدد عناصر القائمة.',
              'اكتب tokens = command.split() ثم print(tokens[0]) وفي السطر التالي print(len(tokens)).',
            ],
          },
        },
      ],
    },
    {
      id: '13.1-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '13.1-q1',
          type: 'quizQuestion',
          data: {
            question: 'ما الناتج المتوقع عند تنفيذ العبارة `len("AI helps people".split())` في بايثون؟',
            multiple: false,
            scored: false,
            randomizeOptions: true,
            options: [
              {
                id: 'a',
                text: '15 (عدد الحروف والمسافات)',
                isCorrect: false,
                feedback: '15 هو ناتج len("AI helps people") بدون split()، أما بعد split() فنتعامل مع قائمة كلمات.',
              },
              {
                id: 'b',
                text: '3 (عدد الكلمات المستقلة)',
                isCorrect: true,
                feedback: 'ممتاز! دالة split() تحوّل الجملة إلى 3 كلمات في قائمة، فتحسب len() العدد 3 بدقة.',
              },
              {
                id: 'c',
                text: '2 (عدد المسافات الفاصلة)',
                isCorrect: false,
                feedback: 'وجود مسافتين يفصل بين ثلاث كلمات مستقلة، ودالة len() تعد عناصر القائمة الناتجة.',
              },
              {
                id: 'd',
                text: 'خطأ TypeError لأن النص لا يقبل len()',
                isCorrect: false,
                feedback: 'كل من النص والقائمة يقبل دالة len() في بايثون دون أي خطأ.',
              },
            ],
            explanation: 'تقسم split() الجملة عند المسافات إلى قائمة من 3 كلمات ["AI", "helps", "people"]، وبالتالي يُرجع len() القيمة 3.',
          },
        },
      ],
    },
    {
      id: '13.1-c8',
      title: 'خلاصة الدرس وقاعدتك الذهبية',
      role: 'summary',
      blocks: [
        {
          id: '13.1-summary',
          type: 'richText',
          data: {
            heading: 'حصاد الدرس الأول: مدخل معالجة اللغات الطبيعية',
            body: 'أحسنت يا صديقي! تعرفت اليوم على بوابتك لعالم الذكاء الاصطناعي اللغوي:\n\n• **الـ NLP:** تقنية الذكاء الاصطناعي التي تمكن الآلات من قراءة وفهم وتوليد لغة البشر.\n• **التحدي الأكبر:** غموض وتعدد معاني كلمات الإنسان، وتحويلها إلى أرقام ورموز دقيقة.\n• **الخطوة الأولى للمبرمج:** تقسيم النص إلى وحدات مفردة عبر دالة `.split()`.\n\nفي الدرس القادم، سنتعلم كيف ينظف الذكاء الاصطناعي النصوص عبر التوحيد والتقطيع (Tokenization) وإزالة الكلمات الشائعة (Stop Words)!',
          },
        },
      ],
    },
  ],
  summary: 'مفهوم معالجة اللغات الطبيعية (NLP) وتطبيقاتها الذكية وكيفية تقسيم النصوص في بايثون.',
  sources: [],
  additionalSources: [
    {
      id: 'nb-13-1-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'مدخل معالجة اللغات الطبيعية NLP وتطبيقاتها.',
      bullets: [
        'معالجة اللغات الطبيعية (NLP) تجمع بين علوم الحاسب واللغويات والذكاء الاصطناعي.',
        'تدخل في المساعدات الصوتية، والترجمة الآلية، والمدققات الإملائية والنحوية.',
        'تقطيع الجمل يبدأ برمجيًا بدالة split() لتحويل النص إلى قائمة مفردات.',
      ],
    },
    {
      id: 'nb-13-1-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-13-1-1',
          question: 'ما التحدي الجوهري الذي يواجه نظام معالجة اللغات الطبيعية عند التعامل مع لغة البشر مقارنة بلغات البرمجة؟',
          answer: 'لغات البرمجة دقيقة وصارمة ومحددة الأوامر، بينما لغة البشر مليئة بالغموض والمجاز وتعدد المعاني وتغيرها بناءً على السياق، مما يتطلب خوارزميات ذكاء اصطناعي متخصصة لتفسيرها.',
        },
        {
          id: 'faq-13-1-2',
          question: 'كيف تسهم دالة split() في عملية تقطيع النص الأولية؟',
          answer: 'تقرأ دالة split() النص وتتعرف على المسافات الفاصلة بين الألفاظ، ثم تقطّع النص وتحوّله إلى قائمة تحتوي على الكلمات بشكل مستقل يسهل تحليله.',
        },
      ],
    },
    {
      id: 'nb-13-1-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية للدرس',
      root: {
        id: 'mm-13-1',
        label: '١٣.١ مفهوم معالجة اللغات الطبيعية وتفكيك النصوص',
        children: [
          { id: 'mm-13-1-def', label: 'فرع من الذكاء الاصطناعي يمكّن الحاسوب من فهم وتفسير وتوليد لغة البشر' },
          { id: 'mm-13-1-challenge', label: 'التحدي الجوهري: الغموض والمجاز وتغير المعاني حسب السياق في لغة البشر' },
          { id: 'mm-13-1-split', label: 'التفكيك الأولي للنص إلى قائمة كلمات باستخدام دالة split() في بايثون' },
          { id: 'mm-13-1-apps', label: 'التطبيقات: المساعدات الذكية والترجمة الآلية والمدققات الإملائية' },
        ],
      },
    },
    {
      id: 'nb-13-1-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g131-1',
          termAr: 'معالجة اللغات الطبيعية',
          termEn: 'Natural Language Processing (NLP)',
          definition: 'فرع من الذكاء الاصطناعي يهدف لتمكين الحاسوب من فهم وتفسير وتوليد لغة البشر.',
        },
        {
          id: 'g131-2',
          termAr: 'الغموض والمجاز',
          termEn: 'Ambiguity & Metaphor',
          definition: 'الخصائص التعبيرية في لغة البشر التي تؤدي لتعدد المعاني واختلافها حسب السياق.',
        },
        {
          id: 'g131-3',
          termAr: 'تقطيع النص الأساسي',
          termEn: 'Text Splitting (split())',
          definition: 'عملية تفكيك الجمل إلى قائمة كلمات مستقلة اعتمادًا على المسافات.',
        },
      ],
    },
  ],
  nextStep: {
    kind: 'lesson',
    targetId: '13.2',
    label: 'الدرس التالي: التقطيع (Tokenization) وتطهير الكلمات الشائعة (Stop Words)',
  },
};
