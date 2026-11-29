import type { LessonPack } from '@/types/curriculum';

export const LESSON_15_3: LessonPack = {
  id: '15.3',
  stationId: 'station-15',
  unitId: 'unit-4',
  order: 3,
  title: 'مستقبل الوظائف والمهارات الرقمية في عصر الذكاء الاصطناعي',
  subtitle: 'كيف تستعد لعالم الغد؟ تعرف على الوظائف الصاعدة، والمهارات الإنسانية التي لا يمكن للآلة استبدالها!',
  durationMin: 10,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'يحلل التحول في سوق العمل: تطوير المهام وبروز أربع وظائف ناشئة (مهندس الأوامر، مسؤول أخلاقيات AI، متخصص أمن السحابة، ومحلل البيانات الضخمة).',
    'يحدد المهارات الإنسانية الجوهرية التي لا تستطيع الآلات استبدالها (التفكير النقدي، والتعاطف والذكاء العاطفي، والتعلم المستمر).',
    'يطبق مقارنة النصوص بالمعامل == والربط المنطقي بالمعامل or لبناء مرشد للمسارات التقنية بلغة بايثون.',
  ],
  cards: [
    {
      id: '15.3-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '15.3-hero',
          type: 'heroHook',
          data: {
            title: 'مستقبل العمل والمهارات الرقمية',
            durationMin: 10,
            stationLabel: 'المحطة ١٥ · الدرس ٣ من ٣ (ختام المنهج)',
            goal: 'ترسم خريطتك المستقبلية وتكتشف كيف تصبح مبرمجًا ومفكرًا رائدًا لا يمكن للذكاء الاصطناعي استبداله.',
            hook: 'تسمع كتير ناس بتقول: «الذكاء الاصطناعي هياخد كل الشغل وهيقعد الناس في البيوت!».. هل الكلام ده حقيقي يا صديقي؟! الحقيقة العلمية اللي بيعلمها لنا التاريخ هي إن التكنولوجيا مش بتاخد الوظائف، لكن الشخص اللي بيعرف يستخدم التكنولوجيا والذكاء الاصطناعي هو اللي هياخد وظيفة الشخص اللي مبيعرفش!',
            image: '/media/robot-siraj-shield.jpg',
            starterChallenge: {
              prompt: 'ما المهارة التي تظل حكرًا على العقل البشري ويعجز أعتى نماذج الذكاء الاصطناعي عن امتلاكها الحقيقي؟',
              options: [
                {
                  id: 'sc-creativity',
                  text: 'التفكير النقدي الأخلاقي، والإبداع الأصيل، والتعاطف والذكاء العاطفي الإنساني',
                  isCorrect: true,
                  feedback: 'إجابة ذهبية تعبر عن وعي عميق! الآلات تقلد وتكرر الأنماط السابقة، لكن الشرارة الإبداعية والوازع الأخلاقي والتعاطف الإنساني صفات بشرية خالصة.',
                },
                {
                  id: 'sc-calc',
                  text: 'حفظ آلاف الأرقام والعمليات الحسابية السريعة',
                  isCorrect: false,
                  feedback: 'الحواسيب تتفوق على الإنسان في الحفظ والحسابات المليونية، لكن الميزة البشرية هي الحكمة والإبداع.',
                },
                {
                  id: 'sc-repeat',
                  text: 'القيام بنفس المهمة الروتينية المتكررة دون تعب',
                  isCorrect: false,
                  feedback: 'المهام الروتينية المتكررة هي أول ما تؤتمته الآلات؛ التميز البشري يكمن في حل المشكلات غير المتوقعة.',
                },
              ],
              revealNote: 'القاعدة الذهبية: الذكاء الاصطناعي أداة فائقة القوة تضاعف إنتاجية الإنسان المبدع، ولا تستبدل الحكمة والوعي البشري.',
            },
          },
        },
      ],
    },
    {
      id: '15.3-c2',
      title: 'مقدمة مرئية: كيف يتغير سوق العمل؟',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '15.3-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'فيديو وايت بورد (١٦٨ ثانية): الذكاء الاصطناعي ومستقبل الوظائف والمهارات الإنسانية',
            src: '/media/video-15-3.mp4',
            vttSrc: '/media/caption-15-3.vtt',
            durationSec: 168,
            transcript:
              'الذكاء الاصطناعي مش جاي ياخد مكانك يا صاحبي، جاي ياخد مكان اللي مبيعرفش يستخدم الذكاء الاصطناعي!\n' +
              'سوق العمل بيتغير وبيخلق وظائف جديدة: زي مهندس الأوامر Prompt Engineer وأخصائي أمن السحابة.\n' +
              'والأهم من كل الأكواد: مهاراتك الإنسانية اللي مستحيل أي روبوت يقلدها: تفكيرك النقدي وتعاطفك.\n' +
              'وشغفك بالتعلم المستمر وتطوير نفسك كل يوم عشان تفضل دايماً في الصدارة!',
          },
        },
      ],
    },
    {
      id: '15.3-c2b',
      title: 'خريطة وظائف الغد والمهارات الإنسانية التي لا تقهر',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '15.3-compare-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'المهن الصاعدة مقابل المهارات الأساسية',
            instruction: 'استعرض التبويبين لتشاهد الفرص الذهبية المتاحة أمامك.',
            tabs: [
              {
                id: 'tab-jobs',
                label: 'الوظائف الرقمية الصاعدة',
                badge: 'أربعة أدوار مستقبلية',
                tone: 'emerald',
                body: 'يعيد الذكاء الاصطناعي هيكلة سوق العمل ويستحدث مهامًا جديدة تتطلب مهارات رقمية متقدمة.',
                bullets: [
                  'مهندس أوامر الذكاء الاصطناعي (Prompt Engineer): صياغة توجيهات دقيقة للنماذج.',
                  'مسؤول أخلاقيات الذكاء الاصطناعي (AI Ethics Officer): مراقبة عدالة الخوارزميات وحماية الخصوصية.',
                  'متخصص أمن الحوسبة السحابية (Cloud Security Specialist): حماية البيانات السحابية.',
                  'محلل البيانات الضخمة (Data Analyst): استخلاص قرارات ذكية من البيانات.',
                ],
              },
              {
                id: 'tab-skills',
                label: 'المهارات البشرية الجوهرية',
                badge: 'قوتك الخارقة التي لا تُستبدل',
                tone: 'coral',
                body: 'مهارات إنسانية أصيلة لا تستطيع الخوارزميات محاكاتها أو الاستغناء عنها.',
                bullets: [
                  '١. التفكير النقدي وحل المشكلات غير المألوفة.',
                  '٢. التعاطف والذكاء العاطفي والقيادة الإنسانية.',
                  '٣. التعلّم المستمر مدى الحياة (Lifelong Learning) ومواكبة المستجدات.',
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: '15.3-c2c',
      title: 'التمثيل البرمجي: المعامل المنطقي or والفرق بينه وبين and',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '15.3-or-concept',
          type: 'richText',
          data: {
            heading: 'متى نستخدم المعامل المنطقي or بدلاً من and ؟',
            body: 'تعرّفنا في المحطة السابقة على المعامل المنطقي `and` لربط شرطين، واليوم نضيف أداة الربط المنطقية الثانية **`or` (أو)** لقبول أكثر من خيار صحيح في الشرط نفسه:\n\n• **المعامل `and`:** يشترط أن يتحقق **كلا الشرطين معًا** ليعطي `True` (مثل التحقق أن النقطة داخل بداية المستطيل ونهايته معًا).\n• **المعامل `or`:** يكتفي بتحقق **شرط واحد على الأقل** من الشرطين ليعطي `True` (`True or False` ← `True`، و`False or True` ← `True`)، ولا يعطي `False` إلا إذا كان الشرطان معًا خطأ!\n• **قاعدة الكتابة الصحيحة:** نكرر اسم المتغير والمقارنة في طرفي `or` هكذا: `if skill == "prompts" or skill == "ai":`؛ حتى يختبر بايثون كلا التطابقين بوضوح.',
          },
        },
      ],
    },
    {
      id: '15.3-c3',
      title: 'مثال محلول: توجيه المسار المهني باستخدام == و or',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '15.3-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: دالة اقتراح الدور التقني لأكثر من شغف',
            code: '# 1. نستخدم == لمطابقة النص، و or لقبول أكثر من قيمة تقود لنفس المسار\ndef match_role(skill):\n    if skill == "prompts" or skill == "ai":\n        return "Prompt Engineer"\n    elif skill == "cloud" or skill == "security":\n        return "Cloud Security Specialist"\n    else:\n        return "Data Analyst"\n\n# 2. نختبر الدالة: يكفي تحقق أحد طرفي or لإرجاع المسار المناسب\nprint("Role:", match_role("ai"))\nprint("Other:", match_role("cloud"))',
            caption: 'لاحظ أن == تفحص تطابق القيمتين، بينما or تقبل المسار إذا تطابق الشرط الأول أو الثاني دون اشتراط تحققهما معًا.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '15.3-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '15.3-predict',
          type: 'predictOutput',
          data: {
            title: 'تتبّع اختيار المسار الوظيفي مع المعامل or',
            prompt: 'تفحص الدالة `pick_role` قيمة `focus` باستخدام `==` و `or`؛ ماذا سيطبع البرنامج عند تمرير `"privacy"`؟',
            code: 'def pick_role(focus):\n    if focus == "ethics" or focus == "privacy":\n        return "AI Ethics Officer"\n    elif focus == "data":\n        return "Data Analyst"\n    else:\n        return "Prompt Engineer"\n\nprint(pick_role("privacy"))',
            runnable: true,
            expectedOutput: 'AI Ethics Officer',
            options: [
              {
                id: 'p1',
                text: 'Prompt Engineer',
                isCorrect: false,
                feedback: 'لا يصل التنفيذ إلى else لأن الشرط الأول حقّق أحد طرفَي المعامل or بالفعل.',
              },
              {
                id: 'p2',
                text: 'Data Analyst',
                isCorrect: false,
                feedback: 'فرع Data Analyst يتحقق فقط عندما تكون قيمة focus مساوية للنص "data".',
              },
              {
                id: 'p3',
                text: 'privacy',
                isCorrect: false,
                feedback: 'الدالة تُرجع المسمى الوظيفي المرتبط بالتخصص وليس كلمة الإدخال نفسها.',
              },
              {
                id: 'p4',
                text: 'AI Ethics Officer',
                isCorrect: true,
                feedback: 'توقّع خبير! بما أن focus == "privacy" صحيح، يكفي تحقق طرف واحد من or ليعيد "AI Ethics Officer".',
              },
            ],
            explanation: 'في الشرط الأول focus == "ethics" خطأ، لكن focus == "privacy" صحيح؛ وبما أنهما مربوطان بـ or يكون الشرط صحيحًا وتُرجع الدالة AI Ethics Officer.',
          },
        },
      ],
    },
    {
      id: '15.3-c5',
      title: 'خلّي بالك! فخ = vs == وفخ استبدال الإنسان',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '15.3-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'انتبه لخطأ برمجي واعتقاد شائع في المستقبل',
            body: '• **الفرق بين `=` و `==`:** كتابة `if focus = "ethics":` يطلق خطأ `SyntaxError`؛ لأن `=` للإسناد بينما `==` للمقارنة.\n• **مفهوم سوق العمل:** الذكاء الاصطناعي لا يلغي دور الإنسان بالكامل، بل يعيد هيكلة الوظائف ويجعل التعلم المستمر ضرورة.',
          },
        },
        {
          id: '15.3-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ معامل المساواة داخل الشرط',
            prompt: 'أراد المبرمج التحقق من تطابق التخصص، لكن بايثون أطلقت خطأ SyntaxError قبل تشغيل البرنامج! اضغط على السطر الخاطئ:',
            codeLines: [
              'def pick_role(focus):',
              '    if focus = "ethics":',
              '        return "AI Ethics Officer"',
              '    else:',
              '        return "Data Analyst"',
            ],
            bugLine: 2,
            lineFeedback: {
              1: 'تعريف الدالة سليم.',
              2: 'استُخدمت علامة التخصيص = داخل شرط if بدلاً من علامة المقارنة ==، وهذا يسبب SyntaxError!',
              3: 'سطر الإرجاع سليم.',
              4: 'فرع else سليم.',
              5: 'سطر الإرجاع سليم.',
            },
            fixedLine: '    if focus == "ethics":',
            fixExplanation: 'تتطلب شروط المقارنة في بايثون استخدام علامتي يساوي (==) لاختبار التطابق.',
          },
        },
      ],
    },
    {
      id: '15.3-c6',
      title: 'تمرين موجّه · مرشد المسارات التقنية الذكي',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '15.3-codelab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'مشروع مرشد التخصصات التقنية المستقبلية',
            prompt: 'أكمل مكان `___` بالمعامل المنطقي المناسب لقبول اهتمام `"ai"` أو `"prompts"` وإرجاع مسار `"AI Engineer"`.',
            starterCode: 'def recommend_career(interest):\n    if interest == "ai" ___ interest == "prompts":\n        return "AI Engineer"\n    elif interest == "security":\n        return "Cybersecurity Specialist"\n    else:\n        return "Software Developer"\n\nprint("Recommended Career:", recommend_career("prompts"))',
            solutionCode: 'def recommend_career(interest):\n    if interest == "ai" or interest == "prompts":\n        return "AI Engineer"\n    elif interest == "security":\n        return "Cybersecurity Specialist"\n    else:\n        return "Software Developer"\n\nprint("Recommended Career:", recommend_career("prompts"))',
            quickChips: ['or', 'and', '==', 'in'],
            checks: [
              {
                id: 'chk-career',
                label: 'تحديد مسار AI Engineer بنجاح',
                stdin: [],
                expectedOutputRegex: 'Recommended Career: AI Engineer',
              },
            ],
            hint: 'الهدف: ربط شرطَي المساواة بمعامل منطقي يكتفي بتحقق أحد الخيارين ("ai" أو "prompts").',
            hints: [
              'الهدف: تشغيل فرع AI Engineer إذا تطابقت قيمة interest مع أي من النصين.',
              'المبدأ: المعامل and يشترط تحقق الخيارين معًا وهذا مستحيل لمتغير واحد، بينما المعامل المطلوب يكتفي بأحدهما.',
              'الخطوة: استبدل ___ بالمعامل المنطقي or ليطبع Recommended Career: AI Engineer.',
            ],
          },
        },
      ],
    },
    {
      id: '15.3-c6s',
      title: 'تجميع جزئي · رتّب كتل دالة تمييز المهارات بـ or',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '15.3-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل التحدي المستقل الأخير، رتّب سطور دالة `check_task(task)` التي تتحقق من مهارتين بشريتين باستخدام `or`:',
            items: [
              { id: 's1', label: '`def check_task(task):`' },
              { id: 's2', label: '`    if task == "design" or task == "mentor":`' },
              { id: 's3', label: '`        return "Human Lead"`' },
              { id: 's4', label: '`    else:`' },
              { id: 's5', label: '`        return "Automated"`' },
              { id: 's6', label: '`print("Role:", check_task("design"))`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5', 's6'],
            feedback: {
              correct: 'ترتيب ممتاز! شرط `== ... or ... ==` مهيأ الآن تمامًا للتطبيق الحر في `skill_check`.',
              incorrect: 'ابدأ بتعريف `check_task(task)`، ثم شرط `if` مع `or` وإرجاعه، يليه `else:` وإرجاعه، وأخيرًا `print`.',
            },
          },
        },
      ],
    },
    {
      id: '15.3-c6b',
      title: 'جرّب بنفسك · تصنيف المهارات البشرية والأدوات الرقمية',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '15.3-freerun',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'تحدي تمييز المهارات البشرية غير القابلة للاستبدال',
            prompt: 'اكتب دالة باسم `skill_check(skill)` تُرجع `"Human Core"` إذا كانت المهارة تساوي `"empathy"` أو `"critical"` (باستخدام `==` و `or`)، وتُرجع `"Digital Tool"` في غير ذلك، ثم اطبع `"Type:"` متبوعة بنتيجة `skill_check("empathy")`.',
            starterCode: '# ١. عرّف الدالة skill_check(skill)\n\n# ٢. اختبر هل skill تساوي "empathy" أو "critical"\n\n# ٣. اطبع "Type:" مع نتيجة skill_check("empathy")\n',
            solutionCode: 'def skill_check(skill):\n    if skill == "empathy" or skill == "critical":\n        return "Human Core"\n    else:\n        return "Digital Tool"\n\nprint("Type:", skill_check("empathy"))',
            quickChips: ['def', '==', 'or', 'return'],
            checks: [
              {
                id: 'chk-skill-type',
                label: 'تصنيف التعاطف كمهارة بشرية Human Core',
                stdin: [],
                expectedOutputRegex: 'Type: Human Core',
              },
            ],
            hint: 'اربط بين مقارنتَي نصين باستخدام المعامل المنطقي الذي يقبل تحقق أيٍّ منهما.',
            hints: [
              'الهدف: إرجاع "Human Core" عندما تكون المهارة إحدى مهارتَي التعاطف أو التفكير النقدي.',
              'المبدأ: نربط شرطَي التساوي بـ or لأن المهارة الواحدة قد تكون هذه أو تلك.',
              'اكتب if skill == "empathy" or skill == "critical": return "Human Core" else: return "Digital Tool" ثم print("Type:", skill_check("empathy")).',
            ],
          },
        },
      ],
    },
    {
      id: '15.3-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '15.3-q1',
          type: 'quizQuestion',
          data: {
            question: 'ما الدور الوظيفي الناشئ المختص بمراقبة عدالة الخوارزميات وضمان حماية خصوصية المستخدمين؟',
            multiple: false,
            scored: false,
            randomizeOptions: true,
            options: [
              {
                id: 'a',
                text: 'مهندس أوامر الذكاء الاصطناعي (Prompt Engineer)',
                isCorrect: false,
                feedback: 'مهندس الأوامر يختص بصياغة التوجيهات والأسئلة الدقيقة للنماذج اللغوية لتحسين مخرجاتها.',
              },
              {
                id: 'b',
                text: 'محلل البيانات الضخمة (Data Analyst)',
                isCorrect: false,
                feedback: 'محلل البيانات الضخمة يركّز على قراءة وتحليل البيانات لتوجيه القرارات الإدارية بذكاء.',
              },
              {
                id: 'c',
                text: 'متخصص أمن الحوسبة السحابية (Cloud Security Specialist)',
                isCorrect: false,
                feedback: 'متخصص أمن السحابة يحمي البيانات والتطبيقات السحابية من الاختراقات والهجمات السيبرانية.',
              },
              {
                id: 'd',
                text: 'مسؤول أخلاقيات الذكاء الاصطناعي (AI Ethics Officer)',
                isCorrect: true,
                feedback: 'ممتاز! هذا الدور الوظيفي الناشئ يراقب عدالة الخوارزميات ويحمي حقوق وخصوصية المستخدمين.',
              },
            ],
            explanation: 'يتولى مسؤول أخلاقيات الذكاء الاصطناعي (AI Ethics Officer) مراقبة عدالة النماذج ومنع التحيز وحماية الخصوصية.',
          },
        },
      ],
    },
    {
      id: '15.3-c8',
      title: 'حصاد المنهج وقاعدتك الذهبية الخالدة',
      role: 'summary',
      blocks: [
        {
          id: '15.3-summary',
          type: 'richText',
          data: {
            heading: 'تهانينا يا بطل! أتممت منهج تكنولوجيا المعلومات بالكامل!',
            body: 'يا له من إنجاز رائع! قطعت رحلة ملهمة عبر ١٥ محطة تعليمية كاملة:\n\n• **في الترم الأول:** بدأت بحل المشكلات ورسم خرائط التدفق، وأتقنت متغيرات بايثون وشروطها وحلقات التكرار والقوائم والسلاسل، ودخلت عالم الذكاء الاصطناعي والأمن السيبراني.\n• **في الترم الثاني:** طورت مهاراتك بالقواميس، وتعلمت قراءة وكتابة الملفات، وبنيت كائناتك الخاصة في البرمجة كائنية التوجه (OOP)، وتعمقت في معالجة اللغات الطبيعية (NLP)، ورؤية الكمبيوتر (Computer Vision)، وإنترنت الأشياء (IoT)، والحوسبة السحابية (Cloud)، ومستقبل العمل.\n\n**رسالتنا الذهبية لك:** أنت لست مجرد مستهلك للتكنولوجيا، بل أنت المبرمج والمبتكر وقائد المستقبل! استمر في التفكير النقدي والتعلم المستمر، فالأفضل دائمًا أمامك!',
          },
        },
      ],
    },
  ],
  summary: 'مستقبل الوظائف في عصر الذكاء الاصطناعي والمهارات الإنسانية الثلاث ومشروع مرشد المسارات التقنية.',
  sources: [],
  additionalSources: [
    {
      id: 'nb-15-3-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'مستقبل الوظائف والمهارات الرقمية.',
      bullets: [
        'الذكاء الاصطناعي يطوّر الوظائف ويستحدث مهامًا جديدة بدلاً من إلغائها بالكامل.',
        'المهارات البشرية الجوهرية كالتفكير النقدي والتعاطف والذكاء العاطفي لا يمكن للآلة استبدالها.',
        'التعلم المستمر وتحديث المهارات الرقمية يضمنان التميز الدائم في سوق العمل.',
      ],
    },
    {
      id: 'nb-15-3-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-15-3-1',
          question: 'ما الوظيفة المختصة بمراقبة عدالة الخوارزميات وحماية خصوصية المستخدمين؟',
          answer: 'هي وظيفة "مسؤول أخلاقيات الذكاء الاصطناعي" (AI Ethics Officer)، وهي إحدى الوظائف الناشئة التي تهدف لمراقبة الخوارزميات وضمان عدالتها وحماية حقوق وخصوصية المستخدمين.',
        },
        {
          id: 'faq-15-3-2',
          question: 'لماذا لا يستطيع الذكاء الاصطناعي استبدال مهارات مثل التفكير النقدي والتعاطف؟',
          answer: 'لأنها مهارات بشرية جوهرية يعتمد عليها الإنسان في معالجة المشكلات غير المألوفة، وفي القيادة الإنسانية والذكاء العاطفي، وهي أبعاد تتجاوز قدرة الأدوات الرقمية والخوارزميات التي تعتمد على المعالجة البرمجية الصارمة.',
        },
      ],
    },
    {
      id: 'nb-15-3-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية للدرس',
      root: {
        id: 'mm-15-3',
        label: '١٥.٣ مستقبل الوظائف والمهارات البشرية',
        children: [
          { id: 'mm-15-3-shift', label: 'الذكاء الاصطناعي يطوّر الوظائف ويستحدث مهاماً جديدة ولا يلغي دور الإنسان' },
          { id: 'mm-15-3-roles', label: 'مهن صاعدة: مهندس الأوامر، مسؤول أخلاقيات AI، مختص أمن السحابة، محلل البيانات' },
          { id: 'mm-15-3-skills', label: 'مهارات لا تُستبدل: التفكير النقدي، التعاطف الإنساني والذكاء العاطفي، والتعلم المستمر' },
        ],
      },
    },
    {
      id: 'nb-15-3-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g153-1',
          termAr: 'مهندس أوامر الذكاء الاصطناعي',
          termEn: 'Prompt Engineer',
          definition: 'متخصص في صياغة الأسئلة والتوجيهات الدقيقة للنماذج اللغوية للحصول على أفضل النتائج.',
        },
        {
          id: 'g153-2',
          termAr: 'مسؤول أخلاقيات الذكاء الاصطناعي',
          termEn: 'AI Ethics Officer',
          definition: 'دور وظيفي ينصب على مراقبة عدالة الخوارزميات وحماية حقوق وخصوصية المستخدمين.',
        },
        {
          id: 'g153-3',
          termAr: 'متخصص أمن الحوسبة السحابية',
          termEn: 'Cloud Security Specialist',
          definition: 'خبير مختص بحماية البيانات والأنظمة السحابية من الاختراقات السيبرانية.',
        },
        {
          id: 'g153-4',
          termAr: 'التفكير النقدي',
          termEn: 'Critical Thinking',
          definition: 'مهارة بشرية جوهرية تُستخدم لترجيح الحلول وتحليل المشكلات غير المألوفة.',
        },
        {
          id: 'g153-5',
          termAr: 'التعلم المستمر',
          termEn: 'Lifelong Learning',
          definition: 'قدرة الفرد على تحديث مهاراته ومعارفه باستمرار لمواكبة التطورات التكنولوجية المتسارعة.',
        },
      ],
    },
  ],
  nextStep: {
    kind: 'stationQuiz',
    targetId: 'station-15',
    label: 'الاختبار الختامي للمحطة والمنهج: قياس إتقان إنترنت الأشياء والسحابة ومستقبل الوظائف',
  },
};
