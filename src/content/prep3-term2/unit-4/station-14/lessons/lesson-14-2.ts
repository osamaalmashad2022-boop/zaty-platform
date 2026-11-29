import type { LessonPack } from '@/types/curriculum';

export const LESSON_14_2: LessonPack = {
  id: '14.2',
  stationId: 'station-14',
  unitId: 'unit-4',
  order: 2,
  title: 'اكتشاف الوجوه وتتبع الأجسام: رحلة الخوارزمية من البكسل إلى الملامح',
  subtitle: 'تعلم كيف تفرق الكاميرات الذكية بين مجرد ألوان عشوائية وملامح وجه بشري أو سيارة متحركة!',
  durationMin: 9,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'يفرّق بدقة بين تصنيف الصور (Classification)، واكتشاف الأجسام (Detection)، والتعرف على الهوية (Recognition).',
    'يشرح مفهوم مستطيل الإحاطة (Bounding Box) وإحداثيات تحديد موضع الأجسام (x, y, w, h).',
    'يطبّق المعامل المنطقي and في بايثون للتحقق من وقوع نقطة داخل حدود مستطيل الإحاطة.',
  ],
  cards: [
    {
      id: '14.2-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '14.2-hero',
          type: 'heroHook',
          data: {
            title: 'اكتشاف الوجوه والأجسام (Detection)',
            durationMin: 9,
            stationLabel: 'المحطة ١٤ · الدرس ٢ من ٣',
            goal: 'تفهم كيف ترسم خوارزميات الذكاء الاصطناعي مستطيلات الكشف حول الوجوه والأشياء وتحدد مواقعها بدقة.',
            hook: 'لما بتفتح كاميرا موبايلك وتوجّهها لأصحابك، بتلاقي فجأة مربعات خضراء أو صفراء ظهرت تلقائيًا على وجوههم وبتتحرك معاهم مهما اتحركوا! إزاي الكاميرا عرفت إن ده «وجه إنسان» وسط ملايين البكسلات المعقدة؟! ده إنجاز خوارزميات اكتشاف الوجوه!',
            image: '/media/robot-siraj-shield.jpg',
            starterChallenge: {
              prompt: 'ما الفرق الجوهري بين «اكتشاف الوجه Face Detection» و «التعرف على الوجه Face Recognition»؟',
              options: [
                {
                  id: 'sc-same',
                  text: 'المصطلحان يعبران عن نفس الشيء بالضبط ولا يوجد أي اختلاف بينهما',
                  isCorrect: false,
                  feedback: 'هناك فرق تقني كبير؛ كاميرا التصوير العادية تكتشف وجود وجه لضبط الإضاءة دون أن تعرف من هو الشخص.',
                },
                {
                  id: 'sc-camera',
                  text: 'الاكتشاف يتم بالعين البشرية، أما التعرف فيتم بواسطة كاميرا الهاتف فقط',
                  isCorrect: false,
                  feedback: 'كلاهما عمليتان برمجيتان تنفذهما خوارزميات رؤية الكمبيوتر.',
                },
                {
                  id: 'sc-diff',
                  text: 'الاكتشاف يقول «هنا يوجد وجه إنسان»، بينما التعرف يقول «هذا وجه أحمد تحديدًا»',
                  isCorrect: true,
                  feedback: 'تمييز عبقري! الاكتشاف (Detection) يحدد فقط وجود ومكان الوجه في الكادر، بينما التعرف (Recognition) يطابق الملامح مع قاعدة بيانات ليكشف هوية الشخص.',
                },
              ],
              revealNote: 'القاعدة الذهبية: اكتشاف الأجسام (Detection) يحدد مكان الكائن برسم Bounding Box حوله، بينما التعرف (Recognition) يحدد هويته وشخصيته.',
            },
          },
        },
      ],
    },
    {
      id: '14.2-c2',
      title: 'مقدمة صوتية: التصنيف مقابل الاكتشاف',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '14.2-podcast',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'بودكاست حواري (٧٦ ثانية): كشف الأجسام وصناديق التحديد Bounding Boxes',
            src: '/media/podcast-14-2.mp3',
            vttSrc: '/media/caption-14-2.vtt',
            durationSec: 76,
            transcript:
              'يا صاحبي، في فرق كبير بين إنك تقول "الصورة دي فيها عربية" وبين إنك تحدد مكانها بالمللي!\n' +
              'تصنيف الصور Classification بيقولك الكائن موجود ولا لأ، لكن كشف الأجسام Object Detection بيرسم صندوق مستطيل ذكي.\n' +
              'الصندوق ده اسمه Bounding Box بأربع إحداثيات ومعه نسبة تأكد Confidence Score زي Car: 97%!\n' +
              'ده نفس التكنيك اللي بيفتح موبايلك ببصمة الوش وبيخلي عربيات القيادة الذاتية تشوف المشاة!',
          },
        },
      ],
    },
    {
      id: '14.2-c2b',
      title: 'المهام الثلاث الكبرى لرؤية الكمبيوتر',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '14.2-compare-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'التصنيف مقابل الاكتشاف مقابل التعرف',
            instruction: 'استعرض التبويبات لتتبين كيف تتدرج خوارزميات الرؤية من التعميم إلى التحديد الفائق.',
            tabs: [
              {
                id: 'tab-class',
                label: '١. تصنيف الصور (Classification)',
                badge: 'سؤال: ما هذا الكائن؟',
                tone: 'neutral',
                body: 'تحديد الفئة العامة للصورة بأكملها (مثل: هذه صورة سيارة، أو شجرة، أو قطة) دون تحديد مكانها بدقة على الشاشة.',
                bullets: [
                  'يعطي تصنيفًا واحدًا لكل الصورة.',
                  'لا يحدد إحداثيات المكان داخل الكادر.',
                  'يُستخدم في أرشفة الصور وفرزها التلقائي.',
                ],
              },
              {
                id: 'tab-det',
                label: '٢. اكتشاف الأجسام (Detection)',
                badge: 'سؤال: أين يقع الكائن؟',
                tone: 'emerald',
                body: 'رسم مستطيل إحاطة (Bounding Box) حول كل جسم مكتشف، وتحديد إحداثياته الأربعة: نقطة البداية (x, y) والعرض والارتفاع (w, h) أو إحداثيات الركنين (x1, y1) و(x2, y2).',
                bullets: [
                  'يكتشف أكثر من جسم في نفس الصورة (عدة وجوه، عدة سيارات).',
                  'يُستخدم في كاميرات المراقبة وعدّ السيارات والمشاة.',
                  'الأساس الذي تعتمد عليه السيارات ذاتية القيادة.',
                ],
              },
              {
                id: 'tab-rec',
                label: '٣. التعرف على الهوية (Recognition)',
                badge: 'سؤال: من هو تحديدًا؟',
                tone: 'coral',
                body: 'استخلاص ملامح فريدة (Facial Landmarks) مثل المسافة بين بؤبؤي العينين وعرض الأنف، ومطابقتها مع هوية مسجلة مسبقًا.',
                bullets: [
                  'فتح قفل الهواتف الذكية بالوجه (Face Unlock).',
                  'بوابات الجوازات والمطارات الإلكترونية الحديثة.',
                  'يتطلب تأمينًا عاليًا لحماية خصوصية البيانات الحيوية للمستخدمين.',
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: '14.2-c2c',
      title: 'التمثيل البرمجي: الربط المنطقي بالمعامل and',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '14.2-and-concept',
          type: 'richText',
          data: {
            heading: 'كيف نتحقق من شرطين معًا باستخدام and ؟',
            body: 'لكي تقع نقطة `x` داخل حدود مستطيل الإحاطة، لا يكفي أن تكون أكبر من البداية `x_min` وحدها أو أصغر من النهاية `x_max` وحدها، بل يجب أن **يتحقق الشرطان معًا في الوقت نفسه**.\n\n• **المعامل المنطقي `and`:** يربط بين شرطين منطقيين، ويُرجع `True` **فقط** عندما يكون الشرط الأيمن والأيسر صحيحين معًا (`True and True` ← `True`).\n• إذا كان أحد الشرطين خطأ (أو كلاهما خطأ)، يُرجع المعامل `and` النتيجة `False` فورًا.\n• **مثال:** للنطاق من `10` إلى `50`، التعبير `x >= 10 and x <= 50` يعطي `True` عند `x = 30`، ويعطي `False` عند `x = 70` لأن `70 <= 50` غير صحيح.',
          },
        },
      ],
    },
    {
      id: '14.2-c3',
      title: 'مثال محلول: فحص الحدود بالمعامل المنطقي and',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '14.2-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: التحقق من وقوع نقطة داخل مستطيل الإحاطة',
            code: '# 1. نعرف المتغيرات بأسطر واضحة ومستقلة لحدود المستطيل\nbox_x = 100\nbox_w = 50\npoint_x = 120\n\n# 2. المعامل المنطقي and يشترط تحقق الشرطين معًا في الوقت نفسه\nin_left = point_x >= box_x\nin_right = point_x <= box_x + box_w\ninside = in_left and in_right\n\nprint("Inside box:", inside)',
            caption: 'لا بد أن تقع النقطة بعد البداية (>= box_x) وقبل النهاية (<= box_x + box_w) في الوقت نفسه، لذلك نربطهما بـ and.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '14.2-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '14.2-predict',
          type: 'predictOutput',
          data: {
            title: 'اختبار نقطة خارج مستطيل الإحاطة',
            prompt: 'تتبّع قيمة `px` مقارنةً بالحدّين `x_min` و `x_max` مع المعامل `and`، وتوقّع ماذا سيطبع البرنامج:',
            code: 'x_min = 20\nx_max = 60\npx = 70\nhit = px >= x_min and px <= x_max\nprint(hit)',
            runnable: true,
            expectedOutput: 'False',
            options: [
              {
                id: 'p1',
                text: 'True',
                isCorrect: false,
                feedback: 'مع المعامل and يجب تحقق الشرطين معًا؛ صحيح أن 70 >= 20، لكن 70 <= 60 غير صحيح!',
              },
              {
                id: 'p2',
                text: '70',
                isCorrect: false,
                feedback: 'النتيجة المنطقية لربط مقارنتين بمعامل and هي قيمة منطقية (True أو False) وليست رقمًا.',
              },
              {
                id: 'p3',
                text: 'خطأ NameError',
                isCorrect: false,
                feedback: 'جميع المتغيرات x_min و x_max و px معرّفة بأسمائها الصحيحة قبل استخدامها.',
              },
              {
                id: 'p4',
                text: 'False',
                isCorrect: true,
                feedback: 'توقّع خبير! لأن الشرط الثاني px <= x_max خاطئ (70 أكبر من 60)، فالمعامل and يُرجع False.',
              },
            ],
            explanation: 'بما أن 70 <= 60 خطأ، يُرجع المعامل المنطقي and القيمة False لأن الشرطين لم يتحققا معًا.',
          },
        },
      ],
    },
    {
      id: '14.2-c5',
      title: 'خلّي بالك! فخ عكس حدود المستطيل مع and',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '14.2-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'خطآن شائعان في فحص مستطيل الإحاطة',
            body: '• **عكس إشارة الحد الأقصى:** كتابة `x >= x_max` بدلًا من `x <= x_max` تجعل النقطة `30` داخل النطاق `[10, 50]` تفشل؛ لأن المعامل `and` يشترط صحة الشرطين معًا!\n• **التفريق بين المهام:** الاكتشاف (`Detection`) يحدد الموضع، أما التعرف (`Recognition`) فيحدد الهوية.',
          },
        },
        {
          id: '14.2-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ اتجاه المقارنة في حدود المستطيل',
            prompt: 'النقطة `x = 30` تقع تمامًا داخل المستطيل `[10, 50]`، ومع ذلك طبع البرنامج False! اضغط على السطر الخاطئ:',
            codeLines: [
              'x_min = 10',
              'x_max = 50',
              'x = 30',
              'inside = x >= x_min and x >= x_max',
              'print(inside)',
            ],
            bugLine: 4,
            lineFeedback: {
              1: 'تحديد الحد الأدنى سليم.',
              2: 'تحديد الحد الأقصى سليم.',
              3: 'إسناد قيمة النقطة x سليم.',
              4: 'عكس المبرمج إشارة الحد الأقصى فكتب x >= x_max بدلاً من x <= x_max، ومع and يكفي خطأ شرط واحد لتصبح النتيجة False!',
              5: 'سطر الطباعة سليم.',
            },
            fixedLine: 'inside = x >= x_min and x <= x_max',
            fixExplanation: 'إشارة <= تتأكد من أن النقطة لا تتجاوز الحد الأقصى x_max، ليتحقق الشرطان معًا بالمعامل and.',
          },
        },
      ],
    },
    {
      id: '14.2-c6',
      title: 'تمرين موجّه · فحص وقوع النقطة داخل مستطيل الإحاطة',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '14.2-codelab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'معمل خوارزمية مستطيل الإحاطة (Bounding Box)',
            prompt: 'أكمل مكان `___` بالمعامل المنطقي المناسب للربط بين شرطَي الحد الأدنى `x_min` والحد الأقصى `x_max` معًا.',
            starterCode: 'x_min = 10\nx_max = 50\nx_target = 30\n\nis_inside_x = x_target >= x_min ___ x_target <= x_max\nprint("Target in boundary:", is_inside_x)',
            solutionCode: 'x_min = 10\nx_max = 50\nx_target = 30\n\nis_inside_x = x_target >= x_min and x_target <= x_max\nprint("Target in boundary:", is_inside_x)',
            quickChips: ['and', '==', 'in', '>'],
            checks: [
              {
                id: 'chk-bbox',
                label: 'التحقق من وقوع الهدف داخل المستطيل بنجاح',
                stdin: [],
                expectedOutputRegex: 'Target in boundary: True',
              },
            ],
            hint: 'الهدف: اشتراط أن تكون النقطة أكبر من أو تساوي x_min وأصغر من أو تساوي x_max في الوقت نفسه.',
            hints: [
              'الهدف: ربط مقارنتَي الحد الأدنى والحد الأقصى بحيث لا تكون النتيجة True إلا إذا تحقق الشرطان معًا.',
              'المبدأ: المعامل المنطقي الذي يفرض تحقق الشرطين معًا في بايثون هو معامل الربط (و).',
              'الخطوة: استبدل ___ بالمعامل المنطقي and ليصبح الناتج Target in boundary: True.',
            ],
          },
        },
      ],
    },
    {
      id: '14.2-c6s',
      title: 'تجميع جزئي · رتّب كتل فحص الإحداثي داخل مستطيل الإحاطة',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '14.2-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل تحدي المحور الرأسي Y المستقل، رتّب سطور دالة تفحص وجود الإحداثي `x` بين `x_min` و `x_max` باستخدام `and` ثم تطبع النتيجة:',
            items: [
              { id: 's1', label: '`def is_inside_x(x, x_min, x_max):`' },
              { id: 's2', label: '`    in_x = x >= x_min and x <= x_max`' },
              { id: 's3', label: '`    return in_x`' },
              { id: 's4', label: '`print("Inside X:", is_inside_x(55, 20, 100))`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4'],
            feedback: {
              correct: 'ترتيب سليم! ربطت طرفي النطاق بمعامل `and` وأرجعت القيمة المنطقية قبل طباعتها.',
              incorrect: 'ابدأ بتعريف الدالة، ثم حساب `in_x` بشرطي `>=` و `<=` مع `and`، ثم `return in_x`، وأخيرًا استدعاؤها في `print`.',
            },
          },
        },
      ],
    },
    {
      id: '14.2-c6b',
      title: 'جرّب بنفسك · فحص المحور الرأسي Y لمستطيل الإحاطة',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '14.2-freerun',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'تحدي فحص الإحداثي الرأسي y داخل الكادر',
            prompt: 'لرصد وجود وجه داخل النطاق الرأسي للكاميرا بين `y_min = 40` و `y_max = 120` عند النقطة `y_point = 85`، اكتب برنامجًا يفحص باستخدام `and` هل `y_point` محصورة بين `y_min` و `y_max` (شاملاً الحدين)، ويطبع `"Inside Y:"` متبوعة بالنتيجة المنطقية.',
            starterCode: 'y_min = 40\ny_max = 120\ny_point = 85\n# ١. افحص بالمعامل and هل y_point داخل [y_min, y_max]\n\n# ٢. اطبع "Inside Y:" متبوعة بالنتيجة المنطقية\n',
            solutionCode: 'y_min = 40\ny_max = 120\ny_point = 85\nin_y = y_point >= y_min and y_point <= y_max\nprint("Inside Y:", in_y)',
            quickChips: ['and', '>=', '<=', 'print()'],
            checks: [
              {
                id: 'chk-y-axis',
                label: 'التحقق من وقوع y_point داخل الحدود الرأسية',
                stdin: [],
                expectedOutputRegex: 'Inside Y: True',
              },
            ],
            hint: 'اكتب شرطين للمقارنة مع الحدين الأدنى والأعلى واربط بينهما بالمعامل المنطقي المناسب.',
            hints: [
              'الهدف: التحقق من أن 85 أكبر من أو تساوي 40، وأصغر من أو تساوي 120 في الوقت نفسه.',
              'المبدأ: المعامل and يُرجع True فقط إذا صحّ الشرطان معًا.',
              'احسب in_y = y_point >= y_min and y_point <= y_max ثم اطبع print("Inside Y:", in_y).',
            ],
          },
        },
      ],
    },
    {
      id: '14.2-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '14.2-q1',
          type: 'quizQuestion',
          data: {
            question: 'أي مهمة من مهام رؤية الكمبيوتر تجيب عن السؤالين: «ما الكائن الموجود؟ وأين يقع داخل الصورة؟» معًا؟',
            multiple: false,
            scored: false,
            randomizeOptions: true,
            options: [
              {
                id: 'a',
                text: 'تصنيف الصور (Image Classification)',
                isCorrect: false,
                feedback: 'التصنيف يحدد الفئة العامة للصورة كلها فقط دون تحديد إحداثيات موقع الكائن.',
              },
              {
                id: 'b',
                text: 'اكتشاف الأجسام (Object Detection)',
                isCorrect: true,
                feedback: 'ممتاز! الاكتشاف يحدد فئة الكائن وموقعه الدقيق برسم مستطيل الإحاطة Bounding Box حوله.',
              },
              {
                id: 'c',
                text: 'ضغط الصور (Image Compression)',
                isCorrect: false,
                feedback: 'ضغط الصور يقلل حجم الملف التخزيني ولا يكتشف الكائنات أو يحدد مواقعها.',
              },
              {
                id: 'd',
                text: 'التحويل إلى التدرج الرمادي (Grayscale)',
                isCorrect: false,
                feedback: 'التحويل الرمادي يغير تمثيل الألوان من 3 قنوات إلى قناة واحدة ولا يحدد مواقع الأجسام.',
              },
            ],
            explanation: 'تتجاوز مهمة اكتشاف الأجسام (Object Detection) مجرد التصنيف العام لتحدد موقع الكائن عبر مستطيل الإحاطة.',
          },
        },
      ],
    },
    {
      id: '14.2-c8',
      title: 'خلاصة الدرس وقاعدتك الذهبية',
      role: 'summary',
      blocks: [
        {
          id: '14.2-summary',
          type: 'richText',
          data: {
            heading: 'حصاد الدرس الثاني: صيد الوجوه والأجسام',
            body: 'إنجاز ممتاز يا صديقي! أصبحت الآن تفرّق بوضوح بين مستويات الإدراك البصري:\n\n• **التصنيف:** معرفة نوع الشيء الموجود في الصورة بشكل عام.\n• **الاكتشاف:** تحديد مكان الكائن وموقعه بدقة داخل مستطيل إحاطة (`Bounding Box`)، وفحص حدوده في بايثون بالمعامل المنطقي `and`.\n• **التعرف:** مطابقة الملامح الدقيقة (`Landmarks`) لتأكيد الهوية الشخصية.\n\nفي الدرس القادم، سنتعرف على أضخم تطبيقات رؤية الكمبيوتر: السيارات ذاتية القيادة والأشعة الطبية والتحديات الأخلاقية!',
          },
        },
      ],
    },
  ],
  summary: 'الفرق بين تصنيف الصور واكتشاف الأجسام والتعرف على الوجوه ومستطيلات الإحاطة Bounding Boxes.',
  sources: [],
  additionalSources: [
    {
      id: 'nb-14-2-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'اكتشاف وتتبع الأجسام والملامح الوجهية.',
      bullets: [
        'مستطيل الإحاطة Bounding Box يحدد موضع الكائن بأربعة أرقام مثل (x, y, w, h) أو إحداثيي الركنين (x1, y1) و(x2, y2).',
        'اكتشاف الوجه يبحث عن الأنماط العامة (العينين والأنف والفم) دون كشف الهوية الشخصية.',
        'التعرف على الوجه يستخرج بصمة وجه حيوية فريدة لمطابقتها مع قاعدة بيانات رسمية.',
      ],
    },
    {
      id: 'nb-14-2-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-14-2-1',
          question: 'ما الفارق المنهجي بين التصنيف (Classification) والاكتشاف (Detection)؟',
          answer: 'التصنيف يكتفي بتحديد نوع الفئة العامة الموجودة في الصورة، بينما يحدد الاكتشاف نوع العنصر وموقعه المكاني الدقيق داخل الصورة باستخدام مستطيل الإحاطة (Bounding Box).',
        },
        {
          id: 'faq-14-2-2',
          question: 'ما هو مستطيل الإحاطة (Bounding Box) وكيف تُحدد إحداثياته؟',
          answer: 'هو إطار مستطيل الشكل يحدد موقع الكائن المكتشف داخل الصورة، ويُمثَّل برمجيًا إما بنقطة البداية والعرض والارتفاع (x, y, w, h) أو بإحداثيات الزاوية العلوية اليسرى (x1, y1) والزاوية السفلية اليمنى (x2, y2).',
        },
      ],
    },
    {
      id: 'nb-14-2-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية للدرس',
      root: {
        id: 'mm-14-2',
        label: '١٤.٢ مهام الرؤية الحاسوبية ومستطيل الإحاطة',
        children: [
          { id: 'mm-14-2-classify', label: 'التصنيف (Classification): تحديد الفئة العامة للصورة دون تحديد موقعها' },
          { id: 'mm-14-2-detect', label: 'الاكتشاف (Detection): تحديد نوع العنصر وموقعه الدقيق ونسبة الثقة' },
          { id: 'mm-14-2-bbox', label: 'مستطيل الإحاطة (Bounding Box): إحداثيات علوي أيسر (x1, y1) وسفلي أيمن (x2, y2)' },
          { id: 'mm-14-2-face', label: 'التعرف على الوجوه (Face Recognition): تحليل الملامح لمطابقة الهوية' },
        ],
      },
    },
    {
      id: 'nb-14-2-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g142-1',
          termAr: 'تصنيف الصور',
          termEn: 'Image Classification',
          definition: 'عملية تحديد الفئة العامة للصور أو الكائنات دون تحديد موقعها المكاني.',
        },
        {
          id: 'g142-2',
          termAr: 'اكتشاف العناصر',
          termEn: 'Object Detection',
          definition: 'تحديد نوع الكائن وموقعه الدقيق داخل الصورة بواسطة إطار إحاطة محدد.',
        },
        {
          id: 'g142-3',
          termAr: 'مستطيل الإحاطة',
          termEn: 'Bounding Box',
          definition: 'إطار مستطيل يحدد موقع الكائن المكتشف إما بنقطة البداية والأبعاد (x, y, w, h) أو بإحداثيات الركنين (x1, y1) و(x2, y2).',
        },
        {
          id: 'g142-4',
          termAr: 'التعرف على الوجوه',
          termEn: 'Face Recognition',
          definition: 'تقنية مطابقة ملامح الوجه مع قاعدة بيانات مخزنة لتحديد هوية الأشخاص وتأكيدها.',
        },
      ],
    },
  ],
  nextStep: {
    kind: 'lesson',
    targetId: '14.3',
    label: 'الدرس التالي: السيارات ذاتية القيادة والتطبيقات الطبية والأخلاقية',
  },
};
