import type { LessonPack } from '@/types/curriculum';

export const LESSON_13_2: LessonPack = {
  id: '13.2',
  stationId: 'station-13',
  unitId: 'unit-4',
  order: 2,
  title: 'خطوات تجهيز النصوص: التقطيع (Tokenization) وإزالة الكلمات الشائعة (Stop Words)',
  subtitle: 'تعلم كيف ينظف الذكاء الاصطناعي النصوص ليتخلص من الزوائد ويركز على الكلمات ذات المعنى الحقيقي!',
  durationMin: 9,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'يشرح مفهوم التقطيع النصي (Tokenization) كتحويل للنص الخام إلى وحدات بنائية تسمى Tokens.',
    'يعرّف الكلمات الشائعة (Stop Words) وأهمية استبعادها لتسريع المعالجة والتركيز على جوهر المعنى.',
    'يطبق توحيد حالة الحروف بـ lower() وتصفية قائمة الكلمات باستخدام معامل الاستبعاد not in.',
  ],
  cards: [
    {
      id: '13.2-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '13.2-hero',
          type: 'heroHook',
          data: {
            title: 'تنقية النصوص: التقطيع والكلمات الشائعة',
            durationMin: 9,
            stationLabel: 'المحطة ١٣ · الدرس ٢ من ٣',
            goal: 'تتقن تنظيف وتجهيز النصوص لتصبح جاهزة لموديل الذكاء الاصطناعي.',
            hook: 'لو عندك مقال طويل فيه ١٠٠٠ كلمة، هتلاقي أكتر من نصف الكلمات عبارة عن: «في، من، على، و، إلى»! هل الكلمات دي بتساعد الحاسوب يعرف هل المقال بيتكلم عن الطب ولا التكنولوجيا؟! بالتأكيد لأ! التخلص من هذه الزوائد هو سر كفاءة نماذج الذكاء الاصطناعي!',
            image: '/media/robot-siraj-path.jpg',
            starterChallenge: {
              prompt: 'ما المصطلح الذي يُطلق على حروف الجر والروابط الشائعة التي لا تضيف معنى دلالي مميز في خوارزميات NLP؟',
              options: [
                {
                  id: 'sc-tokens',
                  text: 'التوكنات المفردة (Tokens)',
                  isCorrect: false,
                  feedback: 'التوكن (Token) هو اسم كل كلمة أو وحدة بعد التقطيع، سواء كانت كلمة مهمة أو كلمة شائعة.',
                },
                {
                  id: 'sc-stopwords',
                  text: 'الكلمات الشائعة أو المستبعدة (Stop Words)',
                  isCorrect: true,
                  feedback: 'إجابة عبقرية! تُسمى Stop Words لأن خوارزميات الفهرسة والبحث تتوقف عندها وتتجاهلها لتركز على الكلمات المفتاحية الحقيقية.',
                },
                {
                  id: 'sc-syntax',
                  text: 'أخطاء الصياغة (Syntax Errors)',
                  isCorrect: false,
                  feedback: 'هذه ليست أخطاء، بل كلمات طبيعية وصحيحة لغويًا لكنها وظيفية زائدة عن حاجة محركات التحليل.',
                },
              ],
              revealNote: 'القاعدة الذهبية: تجهيز النصوص في الذكاء الاصطناعي يتطلب توحيد النص وتقطيعه إلى Tokens، ثم إزالة الـ Stop Words غير المؤثرة.',
            },
          },
        },
      ],
    },
    {
      id: '13.2-c2',
      title: 'مقدمة صوتية: لماذا ننظف النصوص؟',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '13.2-podcast',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'بودكاست حواري (١٢٢ ثانية): تنظيف النصوص وإزالة الكلمات الشائعة Stop Words',
            src: '/media/podcast-13-2.mp3',
            vttSrc: '/media/caption-13-2.vtt',
            durationSec: 122,
            transcript:
              'يا صاحبي، النصوص اللي بنكتبها بتبقى مليانة حشو وتفاصيل ملهاش لازمة للذكاء الاصطناعي!\n' +
              'خط إنتاج الـ NLP بيعمل حاجتين: التقطيع Tokenization وتوحيد الحروف وإزالة علامات الترقيم.\n' +
              'والتانية هي التخلص من الـ Stop Words؛ زي حروف الجر "في" و"على" و"من" لأنها مبتعبرش عن موضوع النص.\n' +
              'بكده بنسيب بس الكلمات الجوهرية اللي بتعبر عن المعنى الحقيقي، ونوفر وقت وطاقة المعالجة!',
          },
        },
      ],
    },
    {
      id: '13.2-c2b',
      title: 'مراحل خط إنتاج تجهيز النصوص (NLP Pipeline)',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '13.2-stepper',
          type: 'processStepper',
          data: {
            heading: 'رحلة النص من كلام خام إلى بيانات ذكية',
            steps: [
              {
                id: 'p-clean',
                title: '١. التطهير والتوحيد (Normalization)',
                detail:
                  'توحيد حالة الحروف باستخدام lower() (على عكس upper() التي تحوّل للكبير)، وإزالة علامات الترقيم والهمزات المشتتة حتى تطابق الكلمات بدقة.',
                code: 'text = text.lower()',
              },
              {
                id: 'p-token',
                title: '٢. التقطيع اللغوي (Tokenization)',
                detail:
                  'تقسيم الجملة إلى أجزاء دقيقة تسمى Tokens؛ كل كلمة أو مصطلح يصبح عنصرًا مستقلاً داخل قائمة باستخدام split().',
                code: 'tokens = text.split()',
              },
              {
                id: 'p-stop',
                title: '٣. إزالة الكلمات الشائعة (Stop Words Removal)',
                detail:
                  'تصفية القائمة بحذف الكلمات المتكررة بلا فائدة (مثل: في، من، إلى، the, is, at) عبر فحص عدم وجودها في قائمة الاستبعاد.',
                code: 'clean = []\nfor w in tokens:\n    if w not in stop_words:\n        clean.append(w)',
              },
            ],
          },
        },
      ],
    },
    {
      id: '13.2-c3',
      title: 'مثال محلول: توحيد الحروف بـ lower() والاستبعاد بـ not in',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '13.2-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: تهيئة النص وتصفية الكلمات الشائعة',
            code: '# 1. كما تحوّل upper() الحروف إلى كبيرة، تحوّل lower() كل الحروف إلى صغيرة\nraw_text = "AI in School"\ntokens = raw_text.lower().split()\n\n# 2. نحدد قائمة الكلمات الشائعة بحروف صغيرة لتطابق الكلمات الموحدة\nstop_words = ["in", "the", "and"]\nclean = []\n\n# 3. المعامل not in عكس in: يتحقق أن الكلمة غير موجودة في stop_words\nfor w in tokens:\n    if w not in stop_words:\n        clean.append(w)\n\nprint(clean)',
            caption: 'لاحظ الترتيب: lower() أولاً لتوحيد الحروف، ثم split() للتقطيع، ثم حلقة for مع not in لإبقاء الكلمات المفيدة فقط.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '13.2-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '13.2-predict',
          type: 'predictOutput',
          data: {
            title: 'أثر توحيد الحروف مع شرط not in',
            prompt: 'تتبّع الكود التالي الذي يحوّل كل كلمة إلى حروف صغيرة بـ `lower()` قبل فحصها بـ `not in`، وتوقّع المخرجات:',
            code: 'words = ["THE", "Robot", "is", "Smart"]\nstop = ["the", "is"]\nout = []\nfor w in words:\n    low = w.lower()\n    if low not in stop:\n        out.append(low)\nprint(out)',
            runnable: true,
            expectedOutput: "['robot', 'smart']",
            options: [
              {
                id: 'p1',
                text: "['THE', 'Robot', 'Smart']",
                isCorrect: false,
                feedback: 'استدعاء w.lower() حوّل الكلمات إلى حروف صغيرة؛ لذلك طابقت "the" وتم استبعادها، وبقيت الكلمات بالحروف الصغيرة.',
              },
              {
                id: 'p2',
                text: "['the', 'is']",
                isCorrect: false,
                feedback: 'هذا لو استخدمنا in بدلاً من not in! شرط not in يستبعد الكلمات الموجودة في stop.',
              },
              {
                id: 'p3',
                text: "['robot', 'smart']",
                isCorrect: true,
                feedback: 'توقّع خبير! بعد التوحيد إلى أحرف صغيرة، استبعدت not in كلمتي "the" و "is" وأبقت على "robot" و "smart".',
              },
              {
                id: 'p4',
                text: "['Robot', 'Smart']",
                isCorrect: false,
                feedback: 'المتغير المضاف للقائمة هو low (بعد تطبيق lower()) وليس w الأصلي.',
              },
            ],
            explanation: 'يحول lower() الكلمتين "THE" و "is" إلى "the" و "is" فتتم تصفيتهما عبر not in، وتُحفظ بقية الكلمات صغيرة.',
          },
        },
      ],
    },
    {
      id: '13.2-c5',
      title: 'خلّي بالك! فخ عكس الشرط وإهمال التوحيد',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '13.2-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'خطآن يفسدان تصفية الكلمات الشائعة',
            body: '• **فخ إهمال `lower()`:** لو بقيت `"The"` بحرف كبير لن تطابق `"the"` في قائمة الاستبعاد فتتسرب إلى النتائج!\n• **فخ كتابة `in` بدلاً من `not in`:** كتابة `if w in stop_words:` تحذف الكلمات المهمة وتحتفظ بالكلمات الشائعة فقط!',
          },
        },
        {
          id: '13.2-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ عكس منطق الفلترة',
            prompt: 'أراد المبرمج استبعاد كلمات `stop` والاحتفاظ بالكلمات المفيدة فقط، لكن النتيجة أرجعت كلمات stop وحدها! اضغط على السطر الخاطئ:',
            codeLines: [
              'tokens = ["ai", "is", "helpful", "and", "fast"]',
              'stop = ["is", "and"]',
              'result = []',
              'for word in tokens:',
              '    if word in stop:',
              '        result.append(word)',
              'print(result)',
            ],
            bugLine: 5,
            lineFeedback: {
              1: 'قائمة الكلمات سليمة.',
              2: 'قائمة الكلمات الشائعة سليمة.',
              3: 'تهيئة القائمة الفارغة سليمة.',
              4: 'حلقة التكرار for سليمة.',
              5: 'الشرط if word in stop: يضيف الكلمات الشائعة بدلاً من استبعادها! الصحيح استخدام not in.',
              6: 'إضافة الكلمة عند تحقق الشرط سليمة.',
              7: 'سطر الطباعة سليم.',
            },
            fixedLine: '    if word not in stop:',
            fixExplanation: 'معامل not in يعكس الشرط ليقبل فقط الكلمات التي لا تنتمي إلى قائمة الكلمات الشائعة.',
          },
        },
      ],
    },
    {
      id: '13.2-c6',
      title: 'تمرين موجّه · تصفية الكلمات الشائعة بـ not in',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '13.2-codelab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'معمل فلترة الكلمات الشائعة بـ not in',
            prompt: 'أكمل مكان `___` بالمعامل الشرطي المناسب لاستبعاد الكلمات الموجودة في قائمة `stop_words` وإضافة الكلمات المفيدة للقائمة النظيفة:',
            starterCode:
              'stop_words = ["in", "the", "and"]\nwords = ["ai", "is", "fun", "and", "smart"]\nclean_words = []\nfor w in words:\n    if w ___ stop_words:\n        clean_words.append(w)\nprint("Clean Words:", clean_words)',
            solutionCode:
              'stop_words = ["in", "the", "and"]\nwords = ["ai", "is", "fun", "and", "smart"]\nclean_words = []\nfor w in words:\n    if w not in stop_words:\n        clean_words.append(w)\nprint("Clean Words:", clean_words)',
            quickChips: ['not in', 'in', '==', 'for'],
            checks: [
              {
                id: 'chk-filter',
                label: 'تنقية الكلمات وحذف and بنجاح',
                stdin: [],
                expectedOutputRegex: "Clean Words: \\['ai', 'is', 'fun', 'smart'\\]",
              },
            ],
            hint: 'الهدف: الاحتفاظ بالكلمات غير المنتمية إلى قائمة الاستبعاد باستخدام معامل عضوية منفي.',
            hints: [
              'الهدف: التحقق أن الكلمة w ليست عنصرًا داخل القائمة stop_words قبل إضافتها بـ append().',
              'المبدأ: كما يفحص معامل in وجود العنصر في القائمة، يفحص نفيه عدم وجوده.',
              'الخطوة: استبدل ___ بمعامل النفي والعضوية not in ليصبح السطر if w not in stop_words:.',
            ],
          },
        },
      ],
    },
    {
      id: '13.2-c6s',
      title: 'تجميع جزئي · رتّب مراحل خط تنظيف النصوص',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '13.2-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل كتابة خط التجهيز من الصفر، رتّب الخطوات: تعريف النص، التوحيد والتقطيع بـ `lower().split()`، تهيئة `clean = []`، الفلترة بحلقة `for` والشرط، ثم الطباعة:',
            items: [
              { id: 's1', label: '`text = "Quick AND Smart App"`' },
              { id: 's2', label: '`tokens = text.lower().split()`' },
              { id: 's3', label: '`clean = []`' },
              { id: 's4', label: '`for w in tokens:`' },
              { id: 's5', label: '`    if w not in ["and", "the"]:`' },
              { id: 's6', label: '`        clean.append(w)`' },
              { id: 's7', label: '`print(clean)`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5', 's6', 's7'],
            feedback: {
              correct: 'بناء سليم لخط الـ Preprocessing! توحيد ثم تقطيع ثم تصفية ثم طباعة القائمة النظيفة.',
              incorrect: 'ابدأ بـ `text` ثم `tokens = text.lower().split()` ثم `clean = []`، بعدها حلقة `for` مع شرط `not in` و`append`، وأخيرًا `print(clean)`.',
            },
          },
        },
      ],
    },
    {
      id: '13.2-c6b',
      title: 'جرّب بنفسك · خط التجهيز الكامل (توحيد + تقطيع + فلترة)',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '13.2-freerun',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'تحدي تنظيف تعليق نصي كامل',
            prompt: 'لديك التعليق `review = "Fast AND Helpful App"` وقائمة الاستبعاد `stop = ["and", "the"]`. اكتب برنامجًا يوحّد حالة الحروف بـ `lower()` ويقطّع النص بـ `split()`، ثم يحتفظ في القائمة `keywords` بالكلمات غير الموجودة في `stop`، ويطبع `keywords`.',
            starterCode: 'review = "Fast AND Helpful App"\nstop = ["and", "the"]\n# ١. وحّد الحروف إلى صغيرة وقطّع النص إلى كلمات\n\n# ٢. أنشئ قائمة keywords ومرّ على الكلمات لاستبعاد stop\n\n# ٣. اطبع القائمة keywords\n',
            solutionCode: 'review = "Fast AND Helpful App"\nstop = ["and", "the"]\ntokens = review.lower().split()\nkeywords = []\nfor w in tokens:\n    if w not in stop:\n        keywords.append(w)\nprint(keywords)',
            quickChips: ['.lower()', '.split()', 'not in', '.append()'],
            checks: [
              {
                id: 'chk-pipeline',
                label: 'توحيد الحروف وإزالة and من التعليق',
                stdin: [],
                expectedOutputRegex: "\\['fast', 'helpful', 'app'\\]",
              },
            ],
            hint: 'طبّق المراحل الثلاث بالترتيب: توحيد الحروف أولاً، ثم التقطيع، ثم التصفية عبر حلقة تكرار.',
            hints: [
              'الهدف: تحويل "AND" إلى "and" حتى يطابق قائمة stop عند المقارنة، ثم إبقاء الكلمات الأخرى في keywords.',
              'المبدأ: يمكنك استدعاء lower() قبل split() لإنتاج قائمة كلمات بحروف صغيرة جاهزة للفلترة بـ not in.',
              'اكتب tokens = review.lower().split() ثم حلقة for تتحقق if w not in stop: لإضافة w إلى keywords وطباعتها.',
            ],
          },
        },
      ],
    },
    {
      id: '13.2-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '13.2-q1',
          type: 'quizQuestion',
          data: {
            question: 'لماذا نُطبّق دالة `lower()` في مرحلة التوحيد (Normalization) قبل مقارنة الكلمات بقائمة `stop_words`؟',
            multiple: false,
            scored: false,
            randomizeOptions: true,
            options: [
              {
                id: 'a',
                text: 'لأن دالة split() لا تعمل مع الحروف الكبيرة أبدًا',
                isCorrect: false,
                feedback: 'دالة split() تقسم النصوص عند المسافات بغض النظر عن حالة الحروف كبيرة كانت أم صغيرة.',
              },
              {
                id: 'b',
                text: 'لأن lower() تحذف حروف الجر تلقائيًا من الجملة',
                isCorrect: false,
                feedback: 'دالة lower() توحّد حالة الحروف إلى صغيرة فقط ولا تحذف أي كلمات من النص.',
              },
              {
                id: 'c',
                text: 'لترتيب الكلمات أبجديًا قبل طباعتها على الشاشة',
                isCorrect: false,
                feedback: 'توحيد حالة الحروف لا يغيّر ترتيب الكلمات، وإنما يغيّر شكل الحروف الكبيرة إلى صغيرة.',
              },
              {
                id: 'd',
                text: 'لتوحيد صيغة الحروف فتتطابق "The" و"the" عند فحص الاستبعاد',
                isCorrect: true,
                feedback: 'أحسنت! توحيد حالة الحروف يزيل الاختلافات الشكلية ويجعل المقارنة مع قائمة stop_words دقيقة.',
              },
            ],
            explanation: 'تحويل الحروف إلى صغيرة بـ lower() يمنع فشل المطابقة بين كلمات متطابقة المعنى ومختلفة الحالة مثل "The" و"the".',
          },
        },
      ],
    },
    {
      id: '13.2-c8',
      title: 'خلاصة الدرس وقاعدتك الذهبية',
      role: 'summary',
      blocks: [
        {
          id: '13.2-summary',
          type: 'richText',
          data: {
            heading: 'حصاد الدرس الثاني: تنقية الكلمات',
            body: 'عمل ممتاز يا صديقي! أصبحت خطوتك التالية في معالجة اللغات واضحة:\n\n• **التوحيد (Normalization):** توحيد حالة الحروف بـ `lower()` لتسهيل المطابقة.\n• **التقطيع (Tokenization):** تقسيم النص إلى وحدات منفصلة (`Tokens`).\n• **الكلمات الشائعة (Stop Words):** كلمات وظيفية متكررة نستبعدها بشرط `if word not in stop_words`.\n\nفي الدرس القادم، سنتعلم كيف نستخدم هذه الكلمات المنقاة في قياس آراء ومشاعر المستخدمين عبر تحليل المشاعر (Sentiment Analysis)!',
          },
        },
      ],
    },
  ],
  summary: 'مراحل معالجة النصوص في الذكاء الاصطناعي: التوحيد والتقطيع Tokenization وفلترة الكلمات الشائعة Stop Words.',
  sources: [],
  additionalSources: [
    {
      id: 'nb-13-2-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'خطوات تنقية وتجهيز النصوص للذكاء الاصطناعي.',
      bullets: [
        'التوحيد Normalization يزيل علامات الترقيم ويوحد حالة الحروف عبر lower().',
        'التقطيع Tokenization يحول السلسلة إلى قائمة كلمات مستقلة Tokens.',
        'إزالة Stop Words تقلل الضوضاء المعجمية وتسرّع المعالجة دون فقدان المعنى.',
      ],
    },
    {
      id: 'nb-13-2-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-13-2-1',
          question: 'ما السبب العلمي لاستبعاد الكلمات الشائعة (Stop Words) أثناء مرحلة تجهيز النصوص؟',
          answer: 'لأن الكلمات الشائعة مثل حروف الجر والضمائر تتكرر بكثرة عالية داخل النصوص دون أن تضيف محتوى دلاليًا يحدد موضوع النص أو مشاعره، واستبعادها يقلل الضوضاء ويزيد سرعة المعالجة.',
        },
        {
          id: 'faq-13-2-2',
          question: 'ما الفرق بين التوحيد (Normalization) والتقطيع (Tokenization)؟',
          answer: 'التوحيد ينظف النص ويوحد صيغ الحروف عبر إزالة الترقيم وتطبيق lower()، بينما التقطيع يقسم النص الكامل إلى وحدات كلمات مستقلة تُسمى Tokens.',
        },
      ],
    },
    {
      id: 'nb-13-2-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية للدرس',
      root: {
        id: 'mm-13-2',
        label: '١٣.٢ خط تجهيز النصوص وإزالة الكلمات الشائعة',
        children: [
          { id: 'mm-13-2-norm', label: 'التوحيد والتهيئة (Normalization): توحيد الحروف بـ lower() وإزالة الترقيم' },
          { id: 'mm-13-2-tok', label: 'التقطيع (Tokenization): تقسيم الجمل إلى وحدات كلمات مستقلة (Tokens)' },
          { id: 'mm-13-2-stop', label: 'الكلمات الشائعة (Stop Words): حروف الجر والضمائر التي تزيد الضوضاء الدلالية' },
          { id: 'mm-13-2-filter', label: 'التصفية في بايثون بحلقة for وشرط not in لإضافة الكلمات المهمة بـ append()' },
        ],
      },
    },
    {
      id: 'nb-13-2-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g132-1',
          termAr: 'التوحيد والتهيئة',
          termEn: 'Normalization',
          definition: 'تنظيف النص وتوحيد صور الحروف وإزالة علامات الترقيم لتسهيل المطابقة البرمجية.',
        },
        {
          id: 'g132-2',
          termAr: 'التقطيع اللغوي',
          termEn: 'Tokenization',
          definition: 'تقسيم النص إلى وحدات صغرى مستقلة تمثل الكلمات وتُسمى Tokens.',
        },
        {
          id: 'g132-3',
          termAr: 'الكلمات الشائعة',
          termEn: 'Stop Words',
          definition: 'كلمات متكررة كحروف الجر والضمائر لا تحمل دلالة معنوية خاصة بموضوع النص.',
        },
        {
          id: 'g132-4',
          termAr: 'معامل الاستبعاد',
          termEn: 'not in Operator',
          definition: 'أداة شرطية في بايثون تُستخدم للتحقق من عدم وجود الكلمة ضمن قائمة الاستبعاد.',
        },
      ],
    },
  ],
  nextStep: {
    kind: 'lesson',
    targetId: '13.3',
    label: 'الدرس التالي: تحليل المشاعر (Sentiment Analysis) وتطبيقات الكشف الذكي',
  },
};
