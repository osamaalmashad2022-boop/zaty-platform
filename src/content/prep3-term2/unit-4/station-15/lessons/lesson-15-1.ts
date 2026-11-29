import type { LessonPack } from '@/types/curriculum';

export const LESSON_15_1: LessonPack = {
  id: '15.1',
  stationId: 'station-15',
  unitId: 'unit-4',
  order: 1,
  title: 'إنترنت الأشياء (IoT): عندما تتحدث الأجهزة مع بعضها عبر الحساسات',
  subtitle: 'من المنازل الذكية إلى ري المزارع آليًا: اكتشف كيف تصبح الأشياء العادية أجهزة ذكية متصلة بالشبكة!',
  durationMin: 9,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'يعرّف إنترنت الأشياء (IoT) كشبكة تربط الأجهزة والأدوات المادية بالإنترنت لتبادل البيانات دون تدخل بشري مباشر.',
    'يميز المكونات الثلاثة لمنظومة IoT: الحساسات (Sensors) لجمع البيانات، وشبكة الاتصال، والمشغلات (Actuators) لتنفيذ الأوامر.',
    'يطبق منطق التحكم في الحساسات وتشغيل الأجهزة الذكية عبر شروط بايثون البرمجية.',
  ],
  cards: [
    {
      id: '15.1-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '15.1-hero',
          type: 'heroHook',
          data: {
            title: 'إنترنت الأشياء (Internet of Things)',
            durationMin: 9,
            stationLabel: 'المحطة ١٥ · الدرس ١ من ٣',
            goal: 'تكتشف كيف تتصل الأجهزة من حولك بالإنترنت وتتخذ قرارات تلقائية تجعل حياتنا أسهل وأكثر أمانًا.',
            hook: 'تخيل تصحى الصبح على رنة المنبه، فتلاقي ستائر الأوضة بتفتح لوحدها، والتكييف بيهدي حرارته، وماكينة القهوة بدأت تجهز الفطار تلقائيًا! مفيش ساحر في البيت.. دي أجهزة بتكلم بعضها عبر الإنترنت! ده عالم إنترنت الأشياء (IoT)!',
            image: '/media/robot-siraj-shield.jpg',
            starterChallenge: {
              prompt: 'ما العنصر الأساسي المسؤول عن «الإحساس» بالبيئة المحيطة (مثل قياس الحرارة أو الرطوبة أو الحركة) في أجهزة إنترنت الأشياء؟',
              options: [
                {
                  id: 'sc-screen',
                  text: 'شاشة العرض الملونة فقط',
                  isCorrect: false,
                  feedback: 'الشاشة تُظهر النتائج للمستخدم، لكنها لا تقيس الحرارة أو الرطوبة في الجو.',
                },
                {
                  id: 'sc-sensor',
                  text: 'الحساسات الرقمية (Sensors)',
                  isCorrect: true,
                  feedback: 'إصابة دقيقة للهدف! الحساسات تمثل الحواس الخمس للأجهزة الذكية؛ تقيس الضوء والحرارة والحركة وترسلها للمعالج.',
                },
                {
                  id: 'sc-cable',
                  text: 'كابل الكهرباء المغذي للجهاز',
                  isCorrect: false,
                  feedback: 'كابل الكهرباء يمد الجهاز بالطاقة فقط، ولا يجمع بيانات بيئية.',
                },
              ],
              revealNote: 'القاعدة الذهبية: منظومة IoT تبدأ دائمًا بحساس (Sensor) يجمع البيانات، وعقل برمجي يحللها، ومشغل (Actuator) ينفذ الأمر.',
            },
          },
        },
      ],
    },
    {
      id: '15.1-c2',
      title: 'مفهوم إنترنت الأشياء بالصوت والصورة',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '15.1-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'فيديو وايت بورد (١٤٦ ثانية): إنترنت الأشياء والحساسات والمشغلات والمدن الذكية IoT',
            src: '/media/video-15-1.mp4',
            vttSrc: '/media/caption-15-1.vtt',
            durationSec: 146,
            transcript:
              'تخيل إن تكييف بيتك يعرف إنك في الطريق فيشغل نفسه، وإن أعمدة الإنارة تطفي لما الصبح يطلع!\n' +
              'ده إنترنت الأشياء IoT يا صاحبي! شبكة أجهزة ذكية متصلة بالنت.\n' +
              'فيها حساسات Sensors كعينين وآذان بتقيس البيئة، ومشغلات Actuators كعضلات بتنفذ الحركة.\n' +
              'ونموذجها الحي في مصر هي العاصمة الإدارية الجديدة اللي بتدار بالكامل كمدينة ذكية متكاملة!',
          },
        },
        {
          id: '15.1-infographic',
          type: 'imageBlock',
          data: {
            src: '/media/infographic-15-1.png',
            alt: 'إنفوجرافيك منظومة إنترنت الأشياء IoT والحساسات وشبكات الاتصال والمشغلات الذكية',
            caption: 'إنفوجرافيك تعليمي مولد من NotebookLM لدورة عمل إنترنت الأشياء وتطبيقات المنازل والمدن الذكية',
          },
        },
      ],
    },
    {
      id: '15.1-c2b',
      title: 'دورة العمل الثلاثية في منظومة IoT',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '15.1-stepper',
          type: 'processStepper',
          data: {
            heading: 'كيف تدور دورة العمل في إنترنت الأشياء؟',
            steps: [
              {
                id: 'st-sense',
                title: '١. الاستشعار (Sensing)',
                detail:
                  'حساس الرطوبة في التربة أو حساس الحرارة في الغرفة يقرأ القيمة الفيزيائية بدقة على مدار الساعة ويحولها إلى بيانات رقمية.',
                code: 'sensor_reading = 32  # درجة مئوية',
              },
              {
                id: 'st-connect',
                title: '٢. الاتصال والمعالجة (Connectivity & Decision)',
                detail:
                  'إرسال القراءة عبر شبكة Wi-Fi أو شبكات 5G إلى المعالج أو السحابة لمقارنتها بالحدود الآمنة المبرمجة.',
                code: 'if sensor_reading > 28:\n    action = "COOLING_ON"',
              },
              {
                id: 'st-act',
                title: '٣. التنفيذ والتشغيل (Actuation)',
                detail:
                  'المشغل (Actuator) يستقبل الأمر الرقمي ويترجمه إلى حركة فعلية: يفتح صمام مياه الري أو يُشغل الموتور أو التكييف.',
                code: 'action = "VALVE_OPEN"',
              },
            ],
          },
        },
      ],
    },
    {
      id: '15.1-c2c',
      title: 'أشهر ميادين إنترنت الأشياء في حياتنا',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '15.1-compare-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'أشهر ميادين إنترنت الأشياء في حياتنا',
            instruction: 'استعرض التبويبات لتشاهد تحول العالم نحو الذكاء والأتمتة.',
            tabs: [
              {
                id: 'tab-home',
                label: 'المنازل والمدن الذكية (Smart Cities)',
                badge: 'راحة وتوفير طاقة',
                tone: 'emerald',
                body: 'نموذجها الحي في مصر العاصمة الإدارية الجديدة، حيث تُدار الإنارة والمرور والمرافق عبر شبكات الحساسات لتوفير الطاقة والوقت.',
                bullets: [
                  'أعمدة إنارة تعدل شدتها تلقائيًا عند مرور السيارات والمشاة.',
                  'عدادات مياه وكهرباء ذكية ترسل القراءات تلقائيًا لشركات الخدمات.',
                  'إشارات مرور ذكية تتكيف مع كثافة الزحام لحظيًا.',
                ],
              },
              {
                id: 'tab-agri',
                label: 'الزراعة والصحة الذكية (AgriTech & Health)',
                badge: 'دقة وإنقاذ موارد',
                tone: 'coral',
                body: 'حساسات في التربة تقيس الرطوبة وتفتح صمام الري بالقدر المطلوب فقط، وساعات ذكية تراقب نبضات القلب وترسل تنبيهًا عند الطوارئ.',
                bullets: [
                  'توفير استهلاك مياه الري بنسبة كبيرة وحماية المحاصيل.',
                  'مراقبة علامات المريض الحيوية وإبلاغ الطبيب عن بُعد.',
                  'مزارع ذكية تتحكم في درجة حرارة الصوب الزراعية آليًا.',
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: '15.1-c3',
      title: 'مثال محلول: ربط الحساس بالمشغّل في نظام ري ذكي',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '15.1-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: دالة التحكم الآلي في مضخة الري حسب قراءة الحساس',
            code: '# 1. الدالة تستقبل قراءة حساس رطوبة التربة (نسبة مئوية)\ndef check_soil(moisture):\n    if moisture < 30:\n        return "PUMP_ON"   # التربة جافة: أمر للمشغل بفتح المضخة\n    else:\n        return "PUMP_OFF"  # الرطوبة كافية: إيقاف المضخة\n\n# 2. نختبر قراءة حساس عند 22%\nprint("Irrigation:", check_soil(22))',
            caption: 'قراءة الحساس (moisture) تدخل كمدخل، والشرط البرمجي يتخذ القرار، ثم يرجع الأمر الذي ينفذه المشغّل (Actuator).',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '15.1-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '15.1-predict',
          type: 'predictOutput',
          data: {
            title: 'تتبّع استجابة منظم الحرارة الذكي',
            prompt: 'تقرأ الدالة درجة حرارة الغرفة وتقرر تشغيل التكييف عند تجاوز 28 درجة. ماذا سيطبع البرنامج عند `temp = 26`؟',
            code: 'def ac_control(temp):\n    if temp > 28:\n        return "COOL_ON"\n    else:\n        return "COOL_OFF"\n\nprint("AC:", ac_control(26))',
            runnable: true,
            expectedOutput: 'AC: COOL_OFF',
            options: [
              {
                id: 'p1',
                text: 'AC: COOL_ON',
                isCorrect: false,
                feedback: 'الشرط يشترط أن تكون درجة الحرارة أكبر من 28، بينما 26 أقل من 28.',
              },
              {
                id: 'p2',
                text: 'AC: COOL_OFF',
                isCorrect: true,
                feedback: 'توقّع دقيق! القيمة 26 ليست أكبر من 28، لذا ينفذ البرنامج فرع else ويطبع AC: COOL_OFF.',
              },
              {
                id: 'p3',
                text: '26',
                isCorrect: false,
                feedback: 'الدالة تُرجع نص الحالة ("COOL_ON" أو "COOL_OFF") ولا تُرجع رقم درجة الحرارة.',
              },
              {
                id: 'p4',
                text: 'AC: 28',
                isCorrect: false,
                feedback: 'العدد 28 هو حد المقارنة داخل الشرط وليس القيمة المطبوعة.',
              },
            ],
            explanation: 'بما أن 26 > 28 خطأ، ينفّذ البرنامج فرع else وتُرجع الدالة "COOL_OFF" ليُطبع AC: COOL_OFF.',
          },
        },
      ],
    },
    {
      id: '15.1-c5',
      title: 'خلّي بالك! فخ الخلط بين الحساس والمشغّل وعكس المقارنة',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '15.1-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'فخان أساسيان في أنظمة إنترنت الأشياء',
            body: '• **الخلط بين الوظيفتين:** الحساس (`Sensor`) **يقرأ ويستشعر** البيئة فقط، بينما المشغّل (`Actuator`) **ينفذ الحركة** الفعلية.\n• **عكس إشارة المقارنة (`>` و `<`):** عكس الإشارة في شرط منظم الحرارة يجعل التكييف يعمل في البرد ويتوقف في الحر!',
          },
        },
        {
          id: '15.1-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ عكس شرط التبريد',
            prompt: 'أراد المبرمج تشغيل التبريد عندما تتجاوز الحرارة 28 مئوية، لكن التكييف اشتغل عند درجة حرارة 15! اضغط على السطر الخاطئ:',
            codeLines: [
              'def thermostat(temp):',
              '    if temp < 28:',
              '        return "COOL_ON"',
              '    else:',
              '        return "COOL_OFF"',
              'print(thermostat(15))',
            ],
            bugLine: 2,
            lineFeedback: {
              1: 'تعريف الدالة سليم.',
              2: 'إشارة < هنا تعني «أقل من 28»! لتشغيل التبريد في الجو الحار فوق 28 يجب استخدام الإشارة >.',
              3: 'سطر إرجاع COOL_ON سليم لو كان الشرط صحيحًا.',
              4: 'فرع else سليم.',
              5: 'سطر إرجاع COOL_OFF سليم.',
              6: 'استدعاء الدالة سليم.',
            },
            fixedLine: '    if temp > 28:',
            fixExplanation: 'إشارة أكبر من (>) تتأكد أن درجة الحرارة تجاوزت 28 قبل تشغيل التكييف.',
          },
        },
      ],
    },
    {
      id: '15.1-c6',
      title: 'تمرين موجّه · محاكي منظم الحرارة الذكي',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '15.1-codelab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'محاكي قرار التكييف الذكي في المنزل',
            prompt: 'أكمل مكان `___` بالشرط المناسب لتشغيل التبريد "COOL_ON" إذا زادت درجة الحرارة عن ٢٨ مئوية.',
            starterCode: 'def thermostat(temp_celsius):\n    if temp_celsius ___ 28:\n        return "COOL_ON"\n    else:\n        return "COOL_OFF"\n\nprint("AC State:", thermostat(31))',
            solutionCode: 'def thermostat(temp_celsius):\n    if temp_celsius > 28:\n        return "COOL_ON"\n    else:\n        return "COOL_OFF"\n\nprint("AC State:", thermostat(31))',
            quickChips: ['>', '<', '==', '<='],
            checks: [
              {
                id: 'chk-ac',
                label: 'تشغيل التكييف بنجاح عند حرارة ٣١ مئوية',
                stdin: [],
                expectedOutputRegex: 'AC State: COOL_ON',
              },
            ],
            hint: 'الهدف: التأكد من أن درجة الحرارة الحالية تتجاوز الحد 28 قبل إصدار أمر التبريد.',
            hints: [
              'الهدف: تشغيل التبريد فقط عندما تكون قيمة temp_celsius أعلى من 28.',
              'المبدأ: نحتاج معامل مقارنة يعبّر عن "أكبر من" تمامًا دون مساواة.',
              'الخطوة: استبدل ___ بعلامة أكبر من > ليتحقق الشرط عند القيمة 31.',
            ],
          },
        },
      ],
    },
    {
      id: '15.1-c6s',
      title: 'تجميع جزئي · رتّب كتل دالة التحكم في جهاز IoT',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '15.1-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل برمجة عمود الإنارة الذكي، رتّب سطور دالة `smart_fan(temp)` التي تشغّل المروحة عند تجاوز 30 درجة ثم استدعاؤها:',
            items: [
              { id: 's1', label: '`def smart_fan(temp):`' },
              { id: 's2', label: '`    if temp > 30:`' },
              { id: 's3', label: '`        return "FAN_ON"`' },
              { id: 's4', label: '`    else:`' },
              { id: 's5', label: '`        return "FAN_OFF"`' },
              { id: 's6', label: '`print("Fan:", smart_fan(34))`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5', 's6'],
            feedback: {
              correct: 'ممتاز! أصبحت قاعدة IoT التلقائية (حساس -> شرط عتبة -> قرار تشغيل/إيقاف) جاهزة للتنفيذ الحر.',
              incorrect: 'رتّب تعريف `smart_fan(temp)`، ثم كتلة `if temp > 30:` و`return`، ثم `else:` و`return`، وأخيرًا `print`.',
            },
          },
        },
      ],
    },
    {
      id: '15.1-c6b',
      title: 'جرّب بنفسك · عمود الإنارة الذكي في الشوارع',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '15.1-freerun',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'تحدي أتمتة إنارة الشوارع في المدن الذكية',
            prompt: 'لترشيد الكهرباء، يقرأ حساس الإضاءة مستوى الضوء `light_level`. اكتب دالة باسم `street_light(light_level)` تُرجع `"LIGHT_ON"` إذا كان `light_level` أقل من `30` (حلول الظلام)، وتُرجع `"LIGHT_OFF"` في غير ذلك، ثم اطبع `"Lamp:"` متبوعة بنتيجة `street_light(15)`.',
            starterCode: '# ١. عرّف الدالة street_light(light_level)\n\n# ٢. إذا كان الضوء < 30 أرجع "LIGHT_ON" وإلا أرجع "LIGHT_OFF"\n\n# ٣. اطبع "Lamp:" مع نتيجة street_light(15)\n',
            solutionCode: 'def street_light(light_level):\n    if light_level < 30:\n        return "LIGHT_ON"\n    else:\n        return "LIGHT_OFF"\n\nprint("Lamp:", street_light(15))',
            quickChips: ['def', 'if', 'else:', 'return'],
            checks: [
              {
                id: 'chk-lamp',
                label: 'إضاءة العمود تلقائيًا عند انخفاض الضوء إلى 15',
                stdin: [],
                expectedOutputRegex: 'Lamp: LIGHT_ON',
              },
            ],
            hint: 'صمّم دالة تختبر مستوى الإضاءة مقارنة بالحد 30 وتعيد حالة المصباح المناسبة.',
            hints: [
              'الهدف: تفعيل المصباح عند حلول الظلام (مستوى ضوء أقل من 30) وإطفاؤه نهارًا.',
              'المبدأ: القيمة 15 أقل من 30، لذلك يجب أن يعيد الشرط "LIGHT_ON".',
              'اكتب def street_light(light_level): وبداخلها if light_level < 30: return "LIGHT_ON" else: return "LIGHT_OFF" ثم print("Lamp:", street_light(15)).',
            ],
          },
        },
      ],
    },
    {
      id: '15.1-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '15.1-q1',
          type: 'quizQuestion',
          data: {
            question: 'في منظومة الري الذكي عبر إنترنت الأشياء، ما المكوّن الذي يفتح صمام المياه فعليًا بعد صدور الأمر البرمجي؟',
            multiple: false,
            scored: false,
            randomizeOptions: true,
            options: [
              {
                id: 'a',
                text: 'الحساس الرقمي (Sensor)',
                isCorrect: false,
                feedback: 'الحساس وظيفته قياس رطوبة التربة وتحويلها إلى رقم، وليس فتح الصمام ميكانيكيًا.',
              },
              {
                id: 'b',
                text: 'المشغّل أو المنفّذ (Actuator)',
                isCorrect: true,
                feedback: 'إجابة دقيقة! المشغّل هو "عضلات" النظام الذي يحوّل الأمر الرقمي إلى حركة فيزيائية فعلية كفتح الصمام.',
              },
              {
                id: 'c',
                text: 'كلمة pass في بايثون',
                isCorrect: false,
                feedback: 'كلمة pass تعليمة برمجية لترك قالب فارغ ولا تنفذ أي حركة ميكانيكية في الأجهزة.',
              },
              {
                id: 'd',
                text: 'شاشة عرض المتصفح',
                isCorrect: false,
                feedback: 'شاشة العرض تعرض البيانات للمستخدم ولا تتحكم ميكانيكيًا في صمامات المياه.',
              },
            ],
            explanation: 'تستشعر الحساسات (Sensors) البيئة، بينما تنفذ المشغلات (Actuators) الأوامر الفعلية كفتح الصمامات وتشغيل المحركات.',
          },
        },
      ],
    },
    {
      id: '15.1-c8',
      title: 'خلاصة الدرس وقاعدتك الذهبية',
      role: 'summary',
      blocks: [
        {
          id: '15.1-summary',
          type: 'richText',
          data: {
            heading: 'حصاد الدرس الأول: شبكة الأشياء المتصلة',
            body: 'رائع يا صديقي! تعرفت اليوم على الثورة التي تجعل الجمادات تتواصل بذكاء:\n\n• **إنترنت الأشياء (IoT):** ربط الأجهزة المادية بالشبكة لتتبادل البيانات وتنفذ المهام ذاتيًا.\n• **المثلث الذهبي:** الحساس (`Sensor`) يستشعر، والمعالج يقرر، والمشغل (`Actuator`) ينفذ.\n• **تطبيقات واقعية في مصر:** العاصمة الإدارية الجديدة والعدادات الذكية للكهرباء والمياه.\n\nفي الدرس القادم، سنتعلم أين تُخزن كل هذه البيانات الهائلة وكيف تديرها الحوسبة السحابية (`Cloud Computing`)!',
          },
        },
      ],
    },
  ],
  summary: 'مفهوم إنترنت الأشياء IoT ودور الحساسات والمشغلات وتطبيقات المنازل والمدن الذكية.',
  sources: [],
  additionalSources: [
    {
      id: 'nb-15-1-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'أساسيات إنترنت الأشياء IoT وتطبيقاته.',
      bullets: [
        'أجهزة IoT تجمع البيانات بفضل الحساسات المدمجة وتتحكم آليًا عبر المشغلات.',
        'تسهم في ترشيد الكهرباء والمياه وتنظيم المرور في المدن الذكية مثل العاصمة الإدارية الجديدة.',
        'العدادات الذكية تنقل القراءات تلقائيًا لشركات الخدمات دون تدخل يدوي.',
      ],
    },
    {
      id: 'nb-15-1-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-15-1-1',
          question: 'ما الفرق الجوهري بين الحساسات والمشغلات داخل أنظمة إنترنت الأشياء؟',
          answer: 'الحساسات تُعد بمثابة الأعين والآذان للنظام الذكي؛ حيث تتولى قياس العوامل البيئية الفيزيائية (كالضوء والحرارة والحركة) وتحويلها إلى بيانات رقمية. أما المشغلات فتمثّل عضلات النظام، إذ تستقبل الأوامر الرقمية وتحوّلها إلى حركة فيزيائية فعلية.',
        },
        {
          id: 'faq-15-1-2',
          question: 'كيف تسهم الحساسات في إدارة المدن الذكية مثل العاصمة الإدارية الجديدة؟',
          answer: 'تسهم الحساسات من خلال الربط الشبكي للأجهزة والتحكم الآلي دون تدخل بشري دائم، مما يتيح ترشيد استهلاك الكهرباء، وتنظيم حركة المرور، وإدارة أنظمة الري الذكي، ونقل قراءات العدادات الذكية للكهرباء والمياه تلقائيًا.',
        },
      ],
    },
    {
      id: 'nb-15-1-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية للدرس',
      root: {
        id: 'mm-15-1',
        label: '١٥.١ إنترنت الأشياء (IoT) والمدن الذكية',
        children: [
          { id: 'mm-15-1-iot', label: 'شبكة عالمية من الأجهزة المادية المتصلة تجمع البيانات وتتحكم آلياً' },
          { id: 'mm-15-1-sensors', label: 'الحساسات (Sensors): أعين وآذان النظام تقيس الحرارة والرطوبة والحركة رقمياً' },
          { id: 'mm-15-1-actuators', label: 'المشغلات (Actuators): عضلات النظام تنفذ أوامر فعلية كتشغيل الموتور أو الصمام' },
          { id: 'mm-15-1-egypt', label: 'نماذج في مصر: العاصمة الإدارية الجديدة والعدادات الذكية للكهرباء والمياه' },
        ],
      },
    },
    {
      id: 'nb-15-1-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g151-1',
          termAr: 'إنترنت الأشياء',
          termEn: 'Internet of Things (IoT)',
          definition: 'شبكة عالمية من الأجهزة المادية المتصلة بالإنترنت للقراءة والجمع والتحكم الآلي دون تدخل بشري دائم.',
        },
        {
          id: 'g151-2',
          termAr: 'الحساسات',
          termEn: 'Sensors',
          definition: 'أعين وآذان النظام الذكي؛ تقيس عوامل البيئة الفيزيائية وتحولها إلى بيانات رقمية.',
        },
        {
          id: 'g151-3',
          termAr: 'المشغلات',
          termEn: 'Actuators',
          definition: 'عضلات النظام الذكي؛ تستقبل الأوامر الرقمية وتنفذ حركة فيزيائية فعلية كفتح صمام أو تشغيل موتور.',
        },
      ],
    },
  ],
  nextStep: {
    kind: 'lesson',
    targetId: '15.2',
    label: 'الدرس التالي: الحوسبة السحابية (Cloud Computing) وقوة الخوادم العملاقة',
  },
};
