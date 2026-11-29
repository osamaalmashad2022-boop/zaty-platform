import type { LessonPack } from '@/types/curriculum';

export const LESSON_13_3: LessonPack = {
  id: '13.3',
  stationId: 'station-13',
  unitId: 'unit-4',
  order: 3,
  title: 'تحليل المشاعر (Sentiment Analysis) وتطبيقات الكشف الذكي',
  subtitle: 'اكتشف كيف يقرأ الذكاء الاصطناعي نبرة الإنسان ويكتشف المشاعر الإيجابية والسلبية في التعليقات!',
  durationMin: 9,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'يعرّف تحليل المشاعر (Sentiment Analysis) كأحد أهم فروع NLP لتحديد النبرة العاطفية للنصوص.',
    'يميز التصنيفات الثلاثة الأساسية للمشاعر: إيجابي (Positive)، وسلبي (Negative)، ومحايد (Neutral).',
    'يطبق خوارزمية تسجيل المشاعر المعجمية البسيطة (Lexicon Scoring) باستخدام معاملَي += و -= في بايثون.',
  ],
  cards: [
    {
      id: '13.3-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '13.3-hero',
          type: 'heroHook',
          data: {
            title: 'تحليل المشاعر Sentiment Analysis',
            durationMin: 9,
            stationLabel: 'المحطة ١٣ · الدرس ٣ من ٣',
            goal: 'تبني أول مصنف آلي يحلل تعليقات المستخدمين ويكشف رضاهم عن الخدمة أو المنتج.',
            hook: 'تخيل متجر إلكتروني كبير بيستقبل ١٠٠ ألف تعليق وتقييم في اليوم الواحد! هل في فريق بشري يقدر يقرأهم تعليق تعليق عشان يعرف الناس مبسوطة ولا زعلانة؟! هنا بيتدخل الذكاء الاصطناعي ليفرز المشاعر في ثوانٍ معدودة!',
            image: '/media/robot-siraj-path.jpg',
            starterChallenge: {
              prompt: 'إذا حلل الذكاء الاصطناعي الجملة: «التطبيق رائع وسريع جدًا ولكن السعر مرتفع قليلاً»، فما النبرة العامة للتعليق؟',
              options: [
                {
                  id: 'sc-neg',
                  text: 'سلبية تمامًا لأن فيها كلمة سعر مرتفع',
                  isCorrect: false,
                  feedback: 'وجود نقطة عتاب لا يلغي الإشادة بـ «رائع وسريع»؛ خوارزميات NLP تحسب الرصيد الصافي لمجموع الكلمات.',
                },
                {
                  id: 'sc-error',
                  text: 'الحاسوب سيعجز عن الفهم لأن النص يحتوي على مشاعر متناقضة',
                  isCorrect: false,
                  feedback: 'الحواسيب تحسب الأوزان الرياضية لكل كلمة وتحدد المحصلة النهائية بدقة وسهولة.',
                },
                {
                  id: 'sc-pos',
                  text: 'إيجابية مائلة للرضا (كلمتان إيجابيتان مقابل كلمة سلبية واحدة)',
                  isCorrect: true,
                  feedback: 'تحليل دقيق! الجملة تحتوي على كلمتين إيجابيتين (رائع، سريع) مقابل كلمة سلبية واحدة (مرتفع)، فالرصيد الإجمالي إيجابي.',
                },
              ],
              revealNote: 'القاعدة الذهبية: تحليل المشاعر (Sentiment Analysis) يحول الكلمات الدلالية إلى درجات رقمية (+1 للإيجابي و -1 للسلبي) لمعرفة النبرة العامة للنص.',
            },
          },
        },
      ],
    },
    {
      id: '13.3-c2',
      title: 'مقدمة مرئية: حساب رصيد المشاعر رقميًا',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '13.3-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'فيديو وايت بورد (١٢٨ ثانية): تحليل المشاعر في النصوص وبناء مصنف رقمي',
            src: '/media/video-13-3.mp4',
            vttSrc: '/media/caption-13-3.vtt',
            durationSec: 128,
            transcript:
              'ازاي الشركات بتعرف رأي ملايين الناس في منتجاتها من غير ما تقرأ كل تعليق بالواحدة يا صاحبي؟!\n' +
              'السر في تحليل المشاعر Sentiment Analysis! بنعمل قاموسين في بايثون: إيجابي وسلبي.\n' +
              'بنطرح السلبي من الإيجابي؛ لو الناتج بالموجب يبقى المتعلم مبسوط، ولو بالسالب يبقى زعلان!\n' +
              'خوارزمية ذكية بتفرز آلاف الآراء والتقييمات في ثانية واحدة بدقة متناهية!',
          },
        },
      ],
    },
    {
      id: '13.3-c2b',
      title: 'طرق كشف مشاعر النصوص',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '13.3-compare-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'طرق كشف مشاعر النصوص',
            instruction: 'استعرض الأسلوبين المتبعين في كشف نبرة الكلمات.',
            tabs: [
              {
                id: 'tab-lexicon',
                label: 'أسلوب المعجم الدلالي (Lexicon-based)',
                badge: 'قوائم الكلمات الموزونة',
                tone: 'emerald',
                body: 'يقارن النص بقائمتين مسبقتين: قائمة الكلمات الإيجابية (+1 مثل: ممتاز، سريع، مبدع) وقائمة الكلمات السلبية (-1 مثل: بطيء، سيئ، معطل).',
                bullets: [
                  'بسيط وسريع ولا يتطلب تدريب نماذج ضخمة.',
                  'يحسب المجموع: لو النتيجة أكبر من صفر فالنص إيجابي، وأصغر من صفر فسلبي.',
                  'لو النتيجة تساوي صفرًا فالنص محايد (Neutral).',
                ],
              },
              {
                id: 'tab-ml',
                label: 'أسلوب التعلم الآلي والعميق (Machine Learning)',
                badge: 'فهم السياق والمجاز',
                tone: 'coral',
                body: 'تدريب خوارزميات على ملايين التعليقات السابقة لتتعلم التقاط التهكم (Sarcasm) والنفي المعقد (مثل: «مش بطال» أو «ليس سيئًا»).',
                bullets: [
                  'أكثر دقة وفهمًا للتعابير المجازية واللهجات المحلية.',
                  'يكتشف التناقضات الدقيقة في الجمل الطويلة.',
                  'يُستخدم في المنصات العالمية الكبرى ومراقبة سمعة العلامات التجارية.',
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: '13.3-c2c',
      title: 'التمثيل البرمجي: معامل الإنقاص التراكمي -=',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '13.3-minus-eq-explain',
          type: 'richText',
          data: {
            heading: 'كيف نخصم من الرصيد التراكمي باستخدام -= ؟',
            body: 'تعلّمنا سابقًا أن `score += 1` هي اختصار للعبارة `score = score + 1`، وتُستخدم لزيادة الرصيد التراكمي عند ظهور كلمة إيجابية.\n\nوبالمثل، عندما نجد كلمة سلبية نحتاج إلى **طرح 1 من القيمة الحالية** عبر معامل الإنقاص التراكمي `-=`:\n• العبارة `score -= 1` تعني `score = score - 1` (تنقص 1 من الرصيد دون مسح النقاط السابقة).\n• انتبه للفرق بين `score -= 1` (خصم 1 من الرصيد) و `score = -1` (استبدال الرصيد كله بالرقم -1!).\n• بعد انتهاء الحلقة، نصنّف الرصيد: أكبر من `0` إيجابي (`Positive`)، أصغر من `0` سلبي (`Negative`)، ويساوي `0` محايد (`Neutral`).',
          },
        },
      ],
    },
    {
      id: '13.3-c3',
      title: 'مثال محلول: معامل الإنقاص -= وتصنيف المشاعر',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '13.3-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: حساب درجة القطبية باستخدام += و -=',
            code: '# 1. نجهز قائمة كلمات التعليق وقائمتي المعجم الإيجابي والسلبي\ntokens = ["good", "fast", "slow"]\npos = ["good", "fast", "great"]\nneg = ["slow", "bad"]\n\nscore = 0\nfor w in tokens:\n    if w in pos:\n        score += 1  # يزيد الرصيد بمقدار 1\n    elif w in neg:\n        score -= 1  # معامل -= ينقص 1 من الرصيد الحالي (يعادل score = score - 1)\n\n# 2. نصنّف النتيجة حسب إشارة score\nif score > 0:\n    print("Positive:", score)\nelif score < 0:\n    print("Negative:", score)\nelse:\n    print("Neutral:", score)',
            caption: 'كما يضيف += إلى القيمة الحالية للمتغير، يطرح -= منها مباشرة ويحفظ الناتج في المتغير نفسه.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '13.3-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '13.3-predict',
          type: 'predictOutput',
          data: {
            title: 'تتبّع رصيد القطبية مع -=',
            prompt: 'تتبّع قيمة المتغير `score` في كل دورة من الحلقة، وتوقّع ماذا سيطبع البرنامج في النهاية:',
            code: 'words = ["great", "bad", "slow"]\npos = ["great", "nice"]\nneg = ["bad", "slow"]\nscore = 0\nfor w in words:\n    if w in pos:\n        score += 1\n    elif w in neg:\n        score -= 1\nprint(score)',
            runnable: true,
            expectedOutput: '-1',
            options: [
              {
                id: 'p1',
                text: '1',
                isCorrect: false,
                feedback: 'توجد كلمتان سلبيتان ("bad" و "slow") مقابل كلمة إيجابية واحدة فقط ("great")، فالمجموع النهائي سالب.',
              },
              {
                id: 'p2',
                text: '0',
                isCorrect: false,
                feedback: 'لا يتساوى عدد الكلمات الإيجابية والسلبية هنا؛ +1 ثم -1 ثم -1 ينتج -1.',
              },
              {
                id: 'p3',
                text: '-2',
                isCorrect: false,
                feedback: 'الكلمة الأولى "great" أضافت +1، ثم خُصم 2 من 1 فأصبح الناتج -1 وليس -2.',
              },
              {
                id: 'p4',
                text: '-1',
                isCorrect: true,
                feedback: 'توقّع دقيق! بدأ الرصيد من 0، زاد بمقدار 1 مع great، ثم نقص مرتين (-1 مرتين) ليستقر عند -1.',
              },
            ],
            explanation: 'حساب الرصيد: 0 + 1 ("great") - 1 ("bad") - 1 ("slow") = -1، وهو رصيد سلبي.',
          },
        },
      ],
    },
    {
      id: '13.3-c5',
      title: 'خلّي بالك! فخ -= وفخ الرصيد الصفري',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '13.3-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'فخان شهيران في مصنف المشاعر',
            body: '• **فخ كتابة `=-` بدلًا من `-=`:** عبارة `score = -1` تجعل الرصيد ثابتًا على سالب واحد وتلغي كل ما قبله! بينما `score -= 1` تخصم 1 من الرصيد التراكمي.\n• **فخ الصفر (`score == 0`):** الرصيد الصفري يعني نبرة **محايدة (Neutral)** وليس إيجابية.',
          },
        },
        {
          id: '13.3-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ التحديث التراكمي للرصيد',
            prompt: 'هذا التعليق يحتوي على 3 كلمات إيجابية وكلمة سلبية واحدة (فالمفروض score = 2)، لكن البرنامج طبع -1! اضغط على السطر الخاطئ:',
            codeLines: [
              'words = ["great", "fast", "easy", "bad"]',
              'pos = ["great", "fast", "easy"]',
              'neg = ["bad", "slow"]',
              'score = 0',
              'for w in words:',
              '    if w in pos:',
              '        score += 1',
              '    elif w in neg:',
              '        score = -1',
              'print(score)',
            ],
            bugLine: 9,
            lineFeedback: {
              1: 'قائمة كلمات التعليق سليمة.',
              2: 'قائمة الكلمات الإيجابية سليمة.',
              3: 'قائمة الكلمات السلبية سليمة.',
              4: 'تهيئة المتغير التراكمي بالصفر سليمة.',
              5: 'حلقة التكرار سليمة.',
              6: 'شرط الكلمة الإيجابية سليم.',
              7: 'الزيادة التراكمية score += 1 سليمة.',
              8: 'شرط الكلمة السلبية سليم.',
              9: 'هنا الخطأ! كتابة score = -1 تمسح الرصيد السابق (3) وتستبدله بـ -1؛ الصحيح هو score -= 1.',
              10: 'سطر الطباعة سليم.',
            },
            fixedLine: '        score -= 1',
            fixExplanation: 'معامل الطرح والتخصيص -= ينقص 1 من القيمة التراكمية الحالية للمتغير بدلاً من استبدالها بـ -1.',
          },
        },
      ],
    },
    {
      id: '13.3-c6',
      title: 'تمرين موجّه · مصنف المشاعر لتعليقات المتعلمين',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '13.3-codelab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'مشروع مصنف المشاعر الرقمي',
            prompt: 'أكمل مكان `___` بالمعامل المناسب لخصم نقطة واحدة من رصيد المشاعر التراكمي `score` عند ظهور كلمة سلبية.',
            starterCode: 'feedback = ["great", "easy", "fast", "slow"]\npositive = ["great", "easy", "fast"]\nnegative = ["slow", "hard", "bad"]\n\nscore = 0\nfor word in feedback:\n    if word in positive:\n        score += 1\n    elif word in negative:\n        score ___ 1\n\nprint("Sentiment Score:", score)',
            solutionCode: 'feedback = ["great", "easy", "fast", "slow"]\npositive = ["great", "easy", "fast"]\nnegative = ["slow", "hard", "bad"]\n\nscore = 0\nfor word in feedback:\n    if word in positive:\n        score += 1\n    elif word in negative:\n        score -= 1\n\nprint("Sentiment Score:", score)',
            quickChips: ['-=', '+=', '=', '-'],
            checks: [
              {
                id: 'chk-sentiment',
                label: 'حساب رصيد المشاعر الإجمالي (2) بنجاح',
                stdin: [],
                expectedOutputRegex: 'Sentiment Score: 2',
              },
            ],
            hint: 'الهدف: إنقاص 1 من القيمة التراكمية الحالية للمتغير score عند مطابقة كلمة سلبية.',
            hints: [
              'الهدف: استخدام معامل التحديث التراكمي الذي يطرح 1 من رصيد score بدلاً من استبداله.',
              'المبدأ: كما يضيف += إلى الرصيد الحالي، يطرح -= من الرصيد الحالي ويحفظ الناتج في المتغير نفسه.',
              'الخطوة: استبدل ___ بالمعامل -= ليصبح السطر score -= 1 ويطبع Sentiment Score: 2.',
            ],
          },
        },
      ],
    },
    {
      id: '13.3-c6s',
      title: 'تجميع جزئي · رتّب كتل تصنيف المشاعر من النص',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '13.3-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل بناء مصنف المشاعر المتكامل، رتّب السطور: التوحيد والتقطيع، تصفير `score`، حلقة التقييم (`if` إيجابي ثم `elif` سلبي)، ثم طباعة التصنيف:',
            items: [
              { id: 's1', label: '`tokens = "Great fast helpful".lower().split()`' },
              { id: 's2', label: '`score = 0`' },
              { id: 's3', label: '`for w in tokens:`' },
              { id: 's4', label: '`    if w in ["great", "fast"]: score += 1`' },
              { id: 's5', label: '`    elif w in ["slow", "bad"]: score -= 1`' },
              { id: 's6', label: '`if score > 0:`' },
              { id: 's7', label: '`    print("Positive")`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5', 's6', 's7'],
            feedback: {
              correct: 'تصنيف منظم ودقيق! يقطّع النص أولًا ثم يجمع رصيد الكلمات قبل إطلاق الحكم النهائي.',
              incorrect: 'ابدأ بتقطيع الجملة وتصفير `score`، ثم حلقة `for` بشرطي `if` و `elif`، وأخيرًا فحص `if score > 0:` للطباعة.',
            },
          },
        },
      ],
    },
    {
      id: '13.3-c6b',
      title: 'جرّب بنفسك · تصنيف نص تعليق إلى إيجابي أو سلبي أو محايد',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '13.3-freerun',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'تحدي بناء مصنف مشاعر متكامل من النص الخام',
            prompt: 'لديك التعليق `comment = "Clear and fast but hard"`. اكتب برنامجًا يوحّد حالة الحروف ويقطّع النص بـ `lower().split()`، ثم يحسب `score` باستخدام القائمتين `pos` و `neg`، وأخيرًا يطبع `"Positive"` إذا كان `score > 0` أو `"Negative"` إذا كان `score < 0` أو `"Neutral"` غير ذلك.',
            starterCode: 'comment = "Clear and fast but hard"\npos = ["helpful", "clear", "fast"]\nneg = ["hard", "slow", "broken"]\nscore = 0\n# ١. فكّك التعليق بعد توحيد الحروف إلى قائمة tokens\n\n# ٢. احسب score عبر الحلقة والشرطين (+= 1 و -= 1)\n\n# ٣. اطبع التصنيف النهائي ("Positive" أو "Negative" أو "Neutral")\n',
            solutionCode: 'comment = "Clear and fast but hard"\npos = ["helpful", "clear", "fast"]\nneg = ["hard", "slow", "broken"]\nscore = 0\ntokens = comment.lower().split()\nfor w in tokens:\n    if w in pos:\n        score += 1\n    elif w in neg:\n        score -= 1\nif score > 0:\n    print("Positive")\nelif score < 0:\n    print("Negative")\nelse:\n    print("Neutral")',
            quickChips: ['.lower()', '.split()', '+= 1', '-= 1'],
            checks: [
              {
                id: 'chk-classify',
                label: 'تصنيف التعليق إلى Positive بنجاح',
                stdin: [],
                expectedOutputRegex: '^(?<![\\s\\S])Positive\\s*(?![\\s\\S]*\\S)',
              },
            ],
            hint: 'ادمج ما تعلمته في الدروس الثلاثة: توحيد وتقطيع النص، ثم حساب الرصيد، ثم التصنيف الشرطي.',
            hints: [
              'الهدف: تحويل الجملة إلى كلمات صغيرة مقطّعة، ثم تحديث score لكل كلمة موجودة في pos أو neg.',
              'المبدأ: توجد كلمتان إيجابيتان ("clear", "fast") وكلمة سلبية واحدة ("hard")، لذا يصبح الرصيد أكبر من صفر.',
              'طبّق comment.lower().split() داخل حلقة for مع += 1 و -= 1، ثم اختبر إشارة score لطباعة "Positive".',
            ],
          },
        },
      ],
    },
    {
      id: '13.3-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '13.3-q1',
          type: 'quizQuestion',
          data: {
            question: 'إذا بدأنا برصيد `score = 2` ثم نفّذنا العبارة `score -= 1` مرتين متتاليتين، فما التصنيف الصحيح للنص؟',
            multiple: false,
            scored: false,
            randomizeOptions: true,
            options: [
              {
                id: 'a',
                text: 'محايد (Neutral) لأن الناتج يساوي 0',
                isCorrect: true,
                feedback: 'رائع! 2 ناقص 1 مرتين يساوي 0، وعندما تكون درجة القطبية صفرًا يُصنف النص كمحايد.',
              },
              {
                id: 'b',
                text: 'إيجابي (Positive) لأن الصفر يعني عدم وجود أخطاء',
                isCorrect: false,
                feedback: 'فخ شائع! الصفر يعني تعادل الكلمات الإيجابية والسلبية، لذا التصنيف يكون محايدًا وليس إيجابيًا.',
              },
              {
                id: 'c',
                text: 'سلبي (Negative) لأننا استخدمنا -= مرتين',
                isCorrect: false,
                feedback: 'بما أن الرصيد بدأ من 2، فطرح 1 مرتين يعيده إلى 0 وليس إلى قيمة سالبة.',
              },
              {
                id: 'd',
                text: 'غير محدد لأن score تغيرت قيمته أكثر من مرة',
                isCorrect: false,
                feedback: 'تغيير قيمة المتغير التراكمي أمر طبيعي جدًا، والتصنيف يعتمد على القيمة النهائية بعد انتهاء الحلقة.',
              },
            ],
            explanation: '2 - 1 - 1 = 0، ووفق قواعد التصنيف في تحليل المشاعر، فإن score == 0 تعني أن النص محايد (Neutral).',
          },
        },
      ],
    },
    {
      id: '13.3-c8',
      title: 'خلاصة المحطة وقاعدتك الذهبية',
      role: 'summary',
      blocks: [
        {
          id: '13.3-summary',
          type: 'richText',
          data: {
            heading: 'حصاد المحطة الثالثة عشرة: لغة البشر في عقل الآلة!',
            body: 'مبروك يا صديقي! لقد أتقنت اليوم أهم أسرار معالجة اللغات الطبيعية (NLP):\n\n• **الـ NLP:** تقنية الذكاء الاصطناعي لفهم وتحليل لغة الإنسان.\n• **التقطيع (Tokenization):** تحويل النصوص إلى قوائم من الكلمات والرموز.\n• **الكلمات الشائعة (Stop Words):** استبعاد الزوائد اللغوية لتسريع الفهم والتركيز.\n• **تحليل المشاعر (Sentiment Analysis):** حساب درجة القطبية عبر `+= 1` و `-= 1` لمعرفة انطباعات المستخدمين.\n\nأنت الآن جاهز للاختبار الختامي للمحطة والانطلاق نحو رؤية الكمبيوتر (Computer Vision)!',
          },
        },
      ],
    },
  ],
  summary: 'مفهوم تحليل المشاعر Sentiment Analysis وطريقة المعاجم الدلالية ومشروع مصنف المشاعر في بايثون.',
  sources: [],
  additionalSources: [
    {
      id: 'nb-13-3-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'تطبيقات تحليل المشاعر وكشف آراء المستخدمين.',
      bullets: [
        'تحليل المشاعر يصنف النصوص إلى: إيجابي (+)، سلبي (-)، محايد (0).',
        'المعجم الدلالي يحسب الفارق الحسابي بين الكلمات الإيجابية والسلبية عبر += 1 و -= 1.',
        'يساعد المؤسسات في تحسين المنتجات واكتشاف شكاوى العملاء مبكرًا.',
      ],
    },
    {
      id: 'nb-13-3-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-13-3-1',
          question: 'كيف تحدد طريقة القاموس الدلالي (Lexicon-based) النغمة العاطفية للنص؟',
          answer: 'تعتمد على مقارنة كلمات النص بقائمتين معجميتين مسبقتين: قائمة الكلمات الإيجابية (+1) وقائمة الكلمات السلبية (-1)، ثم حساب صافي درجة القطبية بناءً على الفارق بينهما.',
        },
        {
          id: 'faq-13-3-2',
          question: 'كيف يُصنّف النص برمجيًا إذا أسفر حساب درجة القطبية عن النتيجة صفر؟',
          answer: 'يُصنّف النص على أنه محايد (Neutral)؛ لأن النتيجة الصفرية تعبر عن تساوي عدد الكلمات الإيجابية والسلبية أو خلو النص من كلمات عاطفية.',
        },
      ],
    },
    {
      id: 'nb-13-3-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية للدرس',
      root: {
        id: 'mm-13-3',
        label: '١٣.٣ تحليل المشاعر وبناء المصنف الرقمي',
        children: [
          { id: 'mm-13-3-tones', label: 'تصنيف النغمة العاطفية للنص: إيجابي (Positive) أو سلبي (Negative) أو محايد' },
          { id: 'mm-13-3-lexicon', label: 'طريقة القاموس الدلالي: مقارنة الكلمات بقائمتي الكلمات الإيجابية (+1) والسلبية (-1)' },
          { id: 'mm-13-3-score', label: 'حساب رصيد القطبية: score += 1 للإيجابي و score -= 1 للسلبي' },
          { id: 'mm-13-3-classify', label: 'قواعد التصنيف: score > 0 إيجابي، score < 0 سلبي، score == 0 محايد' },
        ],
      },
    },
    {
      id: 'nb-13-3-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g133-1',
          termAr: 'تحليل المشاعر',
          termEn: 'Sentiment Analysis',
          definition: 'استخراج وتحديد النغمة العاطفية للنص وتصنيفها إلى إيجابي أو سلبي أو محايد.',
        },
        {
          id: 'g133-2',
          termAr: 'القاموس الدلالي',
          termEn: 'Lexicon-based Approach',
          definition: 'استراتيجية تصنيف تعتمد على معاجم وقوائم محددة للكلمات الإيجابية والسلبية.',
        },
        {
          id: 'g133-3',
          termAr: 'درجة القطبية',
          termEn: 'Polarity Score',
          definition: 'القيمة الرقمية الناتجة عن طرح عدد الكلمات السلبية من عدد الكلمات الإيجابية.',
        },
        {
          id: 'g133-4',
          termAr: 'فئات التصنيف',
          termEn: 'Classification Categories',
          definition: 'المخرجات الثلاث الممكنة لتحليل النص: إيجابي (Positive)، سلبي (Negative)، محايد (Neutral).',
        },
      ],
    },
  ],
  nextStep: {
    kind: 'stationQuiz',
    targetId: 'station-13',
    label: 'الاختبار الختامي: قياس إتقان معالجة اللغات الطبيعية',
  },
};
