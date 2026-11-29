import type { LessonPack } from '@/types/curriculum';

export const LESSON_11_3: LessonPack = {
  id: '11.3',
  stationId: 'station-11',
  unitId: 'unit-3',
  order: 3,
  title: 'إدارة الملفات الاحترافية: سياق with open ومشروع سجل الملاحظات',
  subtitle: 'كيف تدير موارد برنامجك كالمحترفين وتغلق الملفات تلقائيًا وتبني مشروعًا حقيقيًا',
  durationMin: 10,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'تستخدم سياق with open(...) as f لضمان إغلاق الملفات تلقائيًا.',
    'تفهم خطورة نسيان f.close() على تسريب موارد الذاكرة وقفل الملفات في النظام.',
    'تبني مشروعًا برمجيًا متكاملاً لقراءة البيانات من ملف مصدر وكتابة تقرير منسق في ملف هدف.',
  ],
  cards: [
    {
      id: '11.3-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '11.3-hero',
          type: 'heroHook',
          data: {
            title: 'سياق with open ومشروع السجل الرقمي',
            durationMin: 10,
            stationLabel: 'المحطة ١١ · الدرس ٣ من ٣',
            goal: 'تستخدم سياق with open لإدارة الملفات بأمان وتبني مشروع سجل ملاحظات متكامل.',
            hook: 'تخيل دخلت مكتبة، فتحت كتاب وقعدت تقرأ، ولما مشيت سبت باب المكتبة مفتوح وكتابك على الأرض! في البرمجة، نسيان إغلاق الملف بيستهلك ذاكرة الجهاز ويفضل حابس الملف! إزاي المبرمج المحترف بيخلي بايثون تقفل الباب وراه أوتوماتيك؟ بكلمة واحدة: with!',
            image: '/media/robot-siraj-puzzle.jpg',
            starterChallenge: {
              prompt: 'ما الميزة الأهم لاستخدام التركيب البرمجي `with open("notes.txt") as f:` في بايثون؟',
              options: [
                {
                  id: 'sc-speed',
                  text: 'تسريع قراءة الملفات بعشرة أضعاف السرعة العادية',
                  isCorrect: false,
                  feedback: 'سياق with مصمم للأمان وإدارة الموارد (Resource Management) وضمان الإغلاق، وليس لتسريع المعالجة.',
                },
                {
                  id: 'sc-encrypt',
                  text: 'تشفير محتويات الملف بكلمة سر تمنع أي شخص من فتحه',
                  isCorrect: false,
                  feedback: 'سياق with لا يشفّر الملفات، بل يدير دورة حياتها ويغلقها بأمان عند الانتهاء.',
                },
                {
                  id: 'sc-auto-close',
                  text: 'إغلاق الملف تلقائيًا بمجرد الخروج من الكتلة حتى لو حصل خطأ',
                  isCorrect: true,
                  feedback: 'إجابة عبقرية! سياق with open بيضمن إغلاق الملف وتنظيف الذاكرة ذاتيًا بدون أي مخاطرة بنسيان f.close().',
                },
              ],
              revealNote: 'القاعدة الذهبية: سياق with open هو أفضل ممارسة برمجية (Best Practice) لإدارة الملفات وتفادي تسريب الذاكرة.',
            },
          },
        },
      ],
    },
    {
      id: '11.3-c2',
      title: 'دورة حياة الملف النصي الآمنة',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '11.3-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'فيديو وايت بورد (١٤٨ ثانية): سياق with open التلقائي وحماية موارد النظام',
            src: '/media/video-11-3.mp4',
            vttSrc: '/media/caption-11-3.vtt',
            durationSec: 148,
            transcript:
              'ليه كل المبرمجين المحترفين بيعشقوا جملة with open يا صاحبي؟!\n' +
              'لأنك لو نسيت تقفل الملف بـ close() أو الكود عطل، الملف هيفضل محبوس وموارده معلقة في النظام.\n' +
              'مع سياق with، بايثون بتفتح الملف وتضمن إغلاقه تلقائياً 100% فور انتهاء الكتلة البرمجية.\n' +
              'كود أنضف، وأكتر أماناً، وبيحمي بياناتك من أي تسريب أو تلف مفاجئ!',
          },
        },
        {
          id: '11.3-stepper',
          type: 'processStepper',
          data: {
            heading: 'الخطوات الثلاث للتعامل مع أي ملف نصي',
            steps: [
              {
                id: 'step-1',
                title: 'الفتح وتحديد النمط (Open & Mode)',
                detail: 'نحدد مسار الملف والغرض منه: قراءة \'r\'، أو كتابة \'w\'، أو إلحاق \'a\'. سياق with open يدمج هذه الخطوة مع الإغلاق التلقائي.',
              },
              {
                id: 'step-2',
                title: 'المعالجة والقراءة أو الكتابة (Process Data)',
                detail: 'استخدام read() أو readline() لاستخراج البيانات، أو write() لحفظ البيانات داخل كتلة المسافة البادئة.',
              },
              {
                id: 'step-3',
                title: 'الإغلاق وتحرير الموارد (Close & Cleanup)',
                detail: 'إغلاق الملف يحرر الذاكرة ويضمن حفظ البيانات على القرص؛ مع سياق with open يتم ذلك تلقائيًا فور الخروج من الكتلة!',
              },
            ],
          },
        },
      ],
    },
    {
      id: '11.3-c2b',
      title: 'مقارنة احترافية: open/close مقابل with open',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '11.3-compare-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'الفتح والإغلاق اليدوي مقابل سياق الإغلاق التلقائي',
            instruction: 'قارن بين الطريقتين لتعرف لماذا يفضّل المبرمجون سياق with open.',
            tabs: [
              {
                id: 'tab-manual',
                label: 'الطريقة اليدوية (open / close)',
                badge: 'خطر تسريب الموارد',
                tone: 'coral',
                body: 'تتطلب كتابة f.close() يدويًا في نهاية التعامل مع الملف، وقد يُنسى الإغلاق أو يتوقف الكود قبله.',
                bullets: [
                  'إذا نسيت f.close() يبقى الملف محجوزًا في الذاكرة (Resource Leak).',
                  'إذا وقع خطأ قبل سطر close() لا يتم إغلاق الملف وتفريغ الذاكرة المؤقتة.',
                  'تحتاج أسطرًا إضافية للإدارة اليدوية.',
                ],
                code: 'f = open("data.txt", "w")\nf.write("Hello\\n")\nf.close()  # لو نسيتها يحدث تسريب موارد!',
              },
              {
                id: 'tab-with',
                label: 'سياق الإغلاق التلقائي (with open)',
                badge: 'أمان مضمون ١٠٠٪',
                tone: 'emerald',
                body: 'تتولى بايثون فتح الملف وتعيينه للمتغير، ثم تغلقه تلقائيًا فور انتهاء الكتلة ذات المسافة البادئة.',
                bullets: [
                  'لا تحتاج لكتابة f.close() أبدًا.',
                  'يُغلق الملف تلقائيًا حتى لو حدث خطأ مفاجئ داخل الكتلة.',
                  'أقصر وأنظف وأكثر أمانًا في المشاريع الحقيقية.',
                ],
                code: 'with open("data.txt", "w") as f:\n    f.write("Hello\\n")\n# هنا أُغلق الملف تلقائيًا!',
              },
            ],
          },
        },
      ],
    },
    {
      id: '11.3-c3',
      title: 'مثال محلول: مشروع قراءة مصدر وكتابة تقرير بـ with open',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '11.3-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: نقل البيانات من ملف مصدر إلى ملف تقرير',
            code: '# 1. ننشئ ملف المصدر أولاً باستخدام with open\nwith open("source.txt", "w") as f_seed:\n    f_seed.write("Python Report\\n")\n    f_seed.write("Files Mastery\\n")\n\n# 2. نقرأ السطر الأول والثاني من ملف المصدر\nwith open("source.txt", "r") as f_in:\n    title = f_in.readline()\n    content = f_in.readline()\n\n# 3. نكتب التقرير المنسق في ملف جديد دون أي f.close()\nwith open("report.txt", "w") as f_out:\n    f_out.write("--- تقرير البيانات ---\\n")\n    f_out.write("العنوان: " + title)\n    f_out.write("المحتوى: " + content)\n\n# 4. نقرأ التقرير النهائي للتحقق\nwith open("report.txt", "r") as f_view:\n    print(f_view.read())',
            caption: 'تُغلق بايثون كل ملف تلقائيًا بمجرد خروج التنفيذ من كتلة المسافة البادئة التابعة لـ with.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '11.3-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '11.3-predict',
          type: 'predictOutput',
          data: {
            title: 'تتبع الكتابة والإلحاق داخل سياق with open',
            prompt: 'تتبّع الكود التالي خطوة بخطوة: ماذا سيطبع على الشاشة؟',
            code: 'with open("msg.txt", "w") as f:\n    f.write("Line A\\n")\n\nwith open("msg.txt", "a") as f:\n    f.write("Line B\\n")\n\nwith open("msg.txt", "r") as f:\n    print(f.read())',
            runnable: true,
            expectedOutput: 'Line A\nLine B',
            options: [
              {
                id: 'p1',
                text: 'Line A فقط',
                isCorrect: false,
                feedback: 'الكتلة الثانية فتحت الملف بوضع الإلحاق "a" وأضافت سطرًا جديدًا، لم تحذف شيئًا.',
              },
              {
                id: 'p2',
                text: 'Line B فقط',
                isCorrect: false,
                feedback: 'وضع "a" يحافظ على المحتوى السابق ويضيف بعده؛ فقط وضع "w" هو الذي يمسح القديم.',
              },
              {
                id: 'p3',
                text: 'خطأ لأن الملف لم يُغلق بـ close()',
                isCorrect: false,
                feedback: 'سياق with open أغلق الملف تلقائيًا عند نهاية كل كتلة بدون الحاجة إلى close().',
              },
              {
                id: 'p4',
                text: 'Line A ثم Line B',
                isCorrect: true,
                feedback: 'توقّع مثالي! سياق with حفظ وأغلق الملف تلقائيًا في كل خطوة، ووضع "a" حافظ على السطرين معًا.',
              },
            ],
            explanation: 'تُغلق بايثون الملف تلقائيًا عند انتهاء كتلة with، ثم تُضيف كتلة الإلحاق "a" السطر الثاني بعد الأول.',
          },
        },
      ],
    },
    {
      id: '11.3-c5',
      title: 'خلّي بالك! فخ المسافة البادئة وصيغة as',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '11.3-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'متى يُغلق الملف في سياق with open؟',
            body: '• بمجرد الخروج من المسافة البادئة (Indented Block) أسفل `with open(...) as f:` يتم إغلاق الملف **فورًا**.\n• لا تحاول استدعاء `f.read()` أو `f.write()` بعد الخروج من الكتلة؛ يجب أن تكون كل عمليات الملف داخل المسافة البادئة!',
          },
        },
        {
          id: '11.3-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ القراءة بعد إغلاق سياق with',
            prompt: 'المبرمج حاول قراءة الملف بعد انتهاء المسافة البادئة لكتلة `with` فتوقف البرنامج! اضغط على السطر الخاطئ:',
            codeLines: [
              'with open("notes.txt", "w") as f:',
              '    f.write("Saved!\\n")',
              'with open("notes.txt", "r") as r:',
              '    print("Reading notes:")',
              'print(r.read())',
            ],
            bugLine: 5,
            lineFeedback: {
              1: 'صيغة with open(..., "w") as f: سليمة.',
              2: 'الكتابة داخل المسافة البادئة سليمة.',
              3: 'صيغة فتح الملف للقراءة بـ with open سليمة.',
              4: 'الطباعة داخل كتلة with سليمة، وبمجرد انتهاء هذا السطر يُغلق الملف r تلقائيًا!',
              5: 'هنا الخطأ! استدعاء r.read() بدون مسافة بادئة جاء بعد خروج الكتلة وإغلاق الملف.',
            },
            fixedLine: 'with open("notes.txt", "r") as r:\n    print(r.read())',
            fixExplanation: 'يجب وضع r.read() داخل المسافة البادئة التابعة لكتلة with حتى يُقرأ الملف قبل إغلاقه التلقائي.',
          },
        },
      ],
    },
    {
      id: '11.3-c6',
      title: 'تمرين موجّه · أكمل سياق الإغلاق التلقائي',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '11.3-fill',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'أكمل صيغة مدير السياق لقراءة الدرجات',
            prompt: 'الملف `"grades.txt"` موجود بالفعل. أكمل مكان `___` بالكلمة المحجوزة التي تفتح الملف وتغلقه تلقائيًا فور انتهاء الكتلة.',
            files: {
              'grades.txt': 'Arabic: 95\nMath: 98\n',
            },
            hiddenPrefix: 'with open("grades.txt", "w") as _seed:\n    _seed.write("Arabic: 95\\nMath: 98\\n")',
            starterCode: '___ open("grades.txt", "r") as f:\n    text = f.read()\n    print(text)',
            solutionCode: 'with open("grades.txt", "r") as f:\n    text = f.read()\n    print(text)',
            quickChips: ['for', 'while', 'with', 'if'],
            checks: [
              {
                id: 'chk-with-read',
                label: 'قراءة grades.txt بسياق الإغلاق التلقائي',
                stdin: [],
                expectedOutputRegex: 'Arabic: 95\\nMath: 98',
              },
            ],
            hint: 'الهدف: استخدام الكلمة المحجوزة المخصصة لإدارة السياق والإغلاق التلقائي للملفات في بايثون.',
            hints: [
              'الهدف: فتح الملف وتعيينه للمتغير f عبر كلمة as بحيث يُغلق تلقائيًا بعد انتهاء الأسطر المزاحة.',
              'ليست حلقة تكرار ولا جملة شرطية؛ إنها الكلمة التي تسبق open(...) as f: في بايثون.',
              'ضع الكلمة المحجوزة with مكان ___ ثم شغّل وتحقق من النتيجة.',
            ],
          },
        },
      ],
    },
    {
      id: '11.3-c6s',
      title: 'تجميع جزئي · رتّب كتل نسخ ملف بـ with open',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '11.3-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل مشروع التقرير الكامل، رتّب سطور قراءة ملف `"in.txt"` بـ `with open` ثم كتابة العنوان `"Copy:\\n"` متبوعًا بالمحتوى في `"out.txt"`:',
            items: [
              { id: 's1', label: '`with open("in.txt", "r") as f_in:`' },
              { id: 's2', label: '`    text = f_in.read()`' },
              { id: 's3', label: '`with open("out.txt", "w") as f_out:`' },
              { id: 's4', label: '`    f_out.write("Copy:\\n")`' },
              { id: 's5', label: '`    f_out.write(text)`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5'],
            feedback: {
              correct: 'تجميع رائع! `with open` تغلق كل ملف تلقائيًا بمجرد انتهاء الكتلة المزاحة.',
              incorrect: 'اقرأ `text` داخل كتلة `f_in` أولًا، ثم افتح `out.txt` بوضع `"w"` واكتب العنوان `"Copy:\\n"` قبل `text`.',
            },
          },
        },
      ],
    },
    {
      id: '11.3-c6b',
      title: 'جرّب بنفسك · مشروع تقرير الملفات بـ with open',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '11.3-codelab',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'مشروع المحطة: قراءة ملف مصدر وكتابة ملف تقرير',
            prompt: 'يوجد ملف مصدر باسم `"source.txt"` يحتوي على سطرين. استخدم `with open` لقراءة محتواه في متغير، ثم اكتب `"Report:\\n"` متبوعةً بالمحتوى في ملف جديد `"report.txt"`، وأخيرًا اقرأ `"report.txt"` واطبعه.',
            files: {
              'source.txt': 'Python\nFiles\n',
            },
            hiddenPrefix: 'with open("source.txt", "w") as _seed:\n    _seed.write("Python\\nFiles\\n")',
            starterCode: '# ١. اقرأ محتوى "source.txt" داخل سياق with open\n\n# ٢. اكتب "Report:\\n" ثم البيانات في "report.txt" بسياق with open\n\n# ٣. اقرأ "report.txt" واطبع محتواه\n',
            solutionCode: 'with open("source.txt", "r") as f_in:\n    data = f_in.read()\n\nwith open("report.txt", "w") as f_out:\n    f_out.write("Report:\\n")\n    f_out.write(data)\n\nwith open("report.txt", "r") as f_check:\n    print(f_check.read())',
            quickChips: ['with open("source.txt", "r") as f_in:', '    data = f_in.read()', 'with open("report.txt", "w") as f_out:', '    f_out.write("Report:\\n")', 'with open("report.txt", "r") as f_check:', '    print(f_check.read())'],
            checks: [
              {
                id: 'chk-report-header',
                label: 'وجود عنوان Report: في التقرير',
                stdin: [],
                expectedOutputRegex: 'Report:\\nPython\\nFiles',
              },
            ],
            hint: 'قسّم المهمة إلى ثلاث كتل with open متتالية: الأولى للقراءة من المصدر، والثانية للكتابة في التقرير، والثالثة لقراءة التقرير وطباعته.',
            hints: [
              'الهدف: نقل البيانات من ملف "source.txt" إلى "report.txt" مع إضافة عنوان "Report:\\n" في البداية.',
              'تذكر تحديد وضع "r" للقراءة و"w" للكتابة في التقرير، مع الحفاظ على المسافة البادئة داخل كل كتلة with.',
              'اقرأ data من "source.txt" بوضع "r"، ثم اكتب "Report:\\n" و data في "report.txt" بوضع "w"، ثم افتحه بوضع "r" واطبع read().',
            ],
          },
        },
      ],
    },
    {
      id: '11.3-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '11.3-q1',
          type: 'quizQuestion',
          data: {
            question: 'ماذا يحدث للملف المفتوح عبر `with open("data.txt", "w") as f:` إذا وقع خطأ مفاجئ داخل الكتلة؟',
            multiple: false,
            scored: false,
            options: [
              {
                id: 'a',
                text: 'تغلق بايثون الملف تلقائيًا وتحرر موارده بمجرد الخروج من الكتلة',
                isCorrect: true,
                feedback: 'إجابة ممتازة! هذه هي القوة الحقيقية لمدير السياق with open: يضمن الإغلاق وحماية الموارد حتى عند وقوع أخطاء.',
              },
              {
                id: 'b',
                text: 'يبقى الملف مفتوحًا في الذاكرة ويسبب تسريبًا للموارد دائمًا',
                isCorrect: false,
                feedback: 'هذا يحدث مع open()/close() اليدوية لو وقع الخطأ قبل close()، أما with open فيغلق الملف تلقائيًا.',
              },
              {
                id: 'c',
                text: 'تحذف بايثون الملف نهائيًا من القرص الصلب',
                isCorrect: false,
                feedback: 'سياق with يغلق الملف فقط ولا يحذف الملفات من القرص.',
              },
              {
                id: 'd',
                text: 'تتجاهل بايثون الخطأ وتستمر في تنفيذ السطر التالي',
                isCorrect: false,
                feedback: 'مدير السياق لا يخفي الخطأ، بل يضمن إغلاق الملف بأمان أثناء الخروج من الكتلة.',
              },
            ],
            explanation: 'سياق with open يضمن إغلاق الملف وتفريغ الذاكرة المؤقتة تلقائيًا فور الخروج من الكتلة حتى لو حدث خطأ.',
          },
        },
      ],
    },
    {
      id: '11.3-c8',
      title: 'خلاصة المحطة وقاعدتك الذهبية',
      role: 'summary',
      blocks: [
        {
          id: '11.3-summary',
          type: 'richText',
          data: {
            heading: 'حصاد المحطة الحادية عشرة: الملفات النصية في جيبك!',
            calloutStyle: 'summary',
            body: 'تهانينا يا صديقي! أصبحت الآن تتقن حفظ واسترجاع البيانات خارج ذاكرة البرنامج المؤقتة:\n\n• **القراءة الآمنة:** `with open("file.txt", "r") as f:` لقراءة النصوص بـ `read()` أو `readline()` دون قلق.\n• **الكتابة والإلحاق:** اختر `"w"` للمسح والبدء من جديد، أو `"a"` لإضافة السجلات في نهاية الملف.\n• **الإغلاق التلقائي:** سياق `with` هو أفضل صديق للمبرمج المحترف؛ يضمن عدم تسريب أي موارد في الذاكرة.',
          },
        },
      ],
    },
  ],
  summary: 'إدارة الملفات الاحترافية بسياق with open وتفادي تسريب موارد الذاكرة ومشروع سجل الملاحظات.',
  additionalSources: [
    {
      id: 'nb-11-3-summary',
      type: 'summary',
      title: 'ملخص سريع لسياق with open',
      content: 'سياق with open هو المعيار القياسي لإدارة دورة حياة الملفات وإغلاقها تلقائيًا.',
      bullets: [
        'يغلق الملف ذاتيًا بمجرد انتهاء الكتلة البرمجية.',
        'يحمي النظام من أخطاء تسريب الموارد (Resource Leaks).',
        'يضمن حفظ البيانات وتفريغها إلى القرص الصلب بأمان.',
      ],
    },
    {
      id: 'nb-11-3-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-11-3-1',
          question: 'ما الفائدة الأمنية لسياق with open عند وقوع خطأ غير متوقع داخل كود المعالجة؟',
          answer: 'يضمن سياق with open إغلاق الملف وتحرير موارده تلقائيًا وبشكل مضمون فور وقوع الخطأ والخروج من كتلة الكود.',
        },
        {
          id: 'faq-11-3-2',
          question: 'ما هي حالة الملف البرمجية بمجرد الخروج من الكتلة ذات المسافة البادئة الخاصة بـ with open؟',
          answer: 'يكون الملف قد أُغلق تمامًا وتم تحرير موارده وتفريغ الذاكرة المؤقتة الخاصة به تلقائيًا دون حاجة لكتابة close().',
        },
      ],
    },
    {
      id: 'nb-11-3-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية للدرس',
      root: {
        id: 'mm-11-3',
        label: '١١.٣ إدارة الموارد بسياق with open',
        children: [
          { id: 'mm-11-3-leak', label: 'نسيان close() أو وقوع خطأ قبلها يسبب تسريب الموارد (Resource Leak)' },
          { id: 'mm-11-3-context', label: 'سياق with open(...) as f: يغلق الملف تلقائياً فور الخروج من الكتلة' },
          { id: 'mm-11-3-safety', label: 'يضمن إغلاق الملف وحفظ البيانات حتى عند حدوث خطأ مفاجئ' },
          { id: 'mm-11-3-project', label: 'تطبيق عملي: قراءة بيانات من ملف مصدر وتنسيق التقرير في ملف هدف' },
        ],
      },
    },
    {
      id: 'nb-11-3-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g113-1',
          termAr: 'سياق الفتح',
          termEn: 'Context Manager (with open)',
          definition: 'تركيب برمجي يضمن فتح الملف وإغلاقه آليًا بعد الانتهاء من كتلة الكود ذات المسافة البادئة.',
        },
        {
          id: 'g113-2',
          termAr: 'تسريب الموارد',
          termEn: 'Resource Leak',
          definition: 'مشكلة تقع عند عدم إغلاق الملف مما يجعله محجوزًا في نظام التشغيل ويمنع حفظ البيانات بشكل كامل.',
        },
        {
          id: 'g113-3',
          termAr: 'الذاكرة المؤقتة',
          termEn: 'Buffer',
          definition: 'ذاكرة مؤقتة تُخزن فيها البيانات قبل كتابتها الفعلية على القرص أو تفريغها عند الإغلاق.',
        },
        {
          id: 'g113-4',
          termAr: 'الكتلة ذات المسافة البادئة',
          termEn: 'Indented Block',
          definition: 'مجموعة الأسطر البرمجية التابعة لسياق with والتي يتم إغلاق الملف تلقائيًا بعد انتهاء تنفيذها.',
        },
      ],
    },
  ],
  sources: [],
  nextStep: {
    kind: 'stationQuiz',
    targetId: 'station-11',
    label: 'اختبار المحطة الحادية عشرة',
    description: 'تحدَّ معلوماتك في بنك أسئلة التعامل مع الملفات النصية في بايثون.',
  },
};
