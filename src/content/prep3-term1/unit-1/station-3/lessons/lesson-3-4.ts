import type { LessonPack } from '@/types/curriculum';

export const LESSON_3_4: LessonPack = {
  id: '3.4',
  stationId: 'station-3',
  unitId: 'unit-1',
  order: 4,
  title: 'مشروع عملي: أداة فحص قوة كلمة المرور وفلترة الأسماء',
  subtitle: 'ادمج القوائم والنصوص والحلقات و break في برنامجين حقيقيين من الكتاب',
  durationMin: 10,
  contentVersion: 3,
  access: 'free',
  status: 'ready',
  objectives: [
    'تفهم خطوات مشروع فحص قوة كلمة المرور وفق السؤال ١٩ بكتاب الوزارة (الطول والرموز الخاصة).',
    'تفسّر دور break في إيقاف الحلقة فور تحقق الشرط لمنع تكرار الاحتساب.',
    'تكتب برنامج فحص كلمة المرور وبرنامج فلترة الأسماء وتستكشف تحدي التوسعة الإثرائي (isdigit و isupper).',
  ],
  cards: [
    {
      id: '3.4-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '3.4-hero',
          type: 'heroHook',
          data: {
            title: 'مشروعك الأمني: فاحص كلمة المرور',
            durationMin: 10,
            stationLabel: 'المحطة ٣ · الدرس ٤ من ٤',
            goal: 'تفهم وتجرّب مشروع الكتاب لفحص قوة كلمة المرور، مع استخدام break وفلترة الأسماء.',
            hook: 'شفت قبل كده وإنت بتعمل حساب جديد شريط بيقولك «كلمة المرور ضعيفة» أو «قوية جدًا» لما تحط رمز وحرف كبير ورقم؟ النهاردة هتشوف الكود الحقيقي اللي ورا الميزة دي!',
            image: '/media/robot-shield.png',
            starterChallenge: {
              prompt: 'لو كلمة سر فيها رمزين `@#` وشغّلنا حلقة فحص الرموز بدون `break`، عداد القوة `score` هيزيد نقطة واحدة ولا نقطتين؟',
              options: [
                {
                  id: 'sc-a',
                  text: 'نقطة واحدة فقط — لأن نوع الشرط هو وجود رموز وخلاص',
                  isCorrect: false,
                  feedback: 'الكمبيوتر بينفذ حرفًا حرفًا؛ من غير break الحلقة هتكمل وتشوف @ ثم # وتزيد score مرتين!',
                },
                {
                  id: 'sc-b',
                  text: 'صفر — لأن الحلقة تتوقف لو لم تجد break',
                  isCorrect: false,
                  feedback: 'الحلقة تعمل طبيعيًا بدون break، لكن وظيفة break هي كسرها عند أول تطابق لمنع احتساب الشرط أكثر من مرة.',
                },
                {
                  id: 'sc-c',
                  text: 'نقطتين — نقطة على @ ونقطة إضافية على #',
                  isCorrect: true,
                  feedback: 'نظرة مبرمج! بدون break يتكرر الجمع لكل رمز مطابق، وده السبب إننا بنحط break للخروج فور أول رمز.',
                },
              ],
              revealNote: 'أمر break هنا بيضمن العدل والدقة: لكل شرط نقطة واحدة مهما تكررت الرموز أو الأرقام.',
            },
          },
        },
      ],
    },
    {
      id: '3.4-c2',
      title: 'خريطة شروط كلمة المرور القوية',
      role: 'concept',
      blocks: [
        {
          id: '3.4-steps',
          type: 'processStepper',
          data: {
            heading: 'شروط فحص كلمة المرور الرسمية والتحدي الإثرائي',
            steps: [
              {
                id: 'st-1',
                title: '١. فحص الطول >= 6 (كتاب الوزارة ص ٤١)',
                detail: 'نفحص طول كلمة المرور بواسطة دالة `len(password) >= 6`؛ إذا تحقق الشرط نزيد نقطة لدرجة الأمان `score`.',
                code: 'if len(password) >= 6:\n    score += 1',
              },
              {
                id: 'st-2',
                title: '٢. وجود رمز خاص: in symbols',
                detail: 'نمر على حروف الكلمة ونفحص هل الحرف موجود في قائمة الرموز `"@#$%&"` باستخدام المعامل `in`.',
                code: 'symbols = "@#$%&"\nfor ch in password:\n    if ch in symbols:\n        score += 1\n        break',
              },
              {
                id: 'st-3',
                title: '٣. كسر الحلقة بأمر break فورًا',
                detail: 'نضع `break` فور إيجاد أول رمز خاص حتى نوقف الحلقة ونمنع احتساب درجات متكررة لنفس الشرط.',
                code: 'score += 1\nbreak',
              },
              {
                id: 'st-4',
                title: '٤. تحدي إثرائي اختياري (Bonus): isdigit و isupper',
                detail: 'توسعة للمتفوقين: يمكن فحص الأرقام بـ `ch.isdigit()` والحروف الكبيرة بـ `ch.isupper()` كشروط أمان إضافية.',
                code: '# تحدي إثرائي اختياري\nif ch.isdigit():\n    score += 1\n    break',
              },
            ],
          },
        },
      ],
    },
    {
      id: '3.4-c3',
      title: 'مشروع الكتاب: فاحص قوة كلمة المرور الكامل',
      role: 'example',
      blocks: [
        {
          id: '3.4-pwd-code',
          type: 'codeView',
          data: {
            title: 'مشروع كتاب الوزارة الرسمي (سؤال ١٩ ص ٤١–٤٢): فاحص كلمة المرور',
            code: 'password = input("Enter password: ")\nsymbols = "@#$%&"\nscore = 0\n\n# ١. فحص الطول (٦ حروف على الأقل)\nif len(password) >= 6:\n    score += 1\n\n# ٢. فحص وجود رمز خاص مع break\nfor ch in password:\n    if ch in symbols:\n        score += 1\n        break\n\n# تقييم النتيجة\nif score == 2:\n    print("Strong")\nelif score == 1:\n    print("Medium")\nelse:\n    print("Weak")',
            caption: 'كود السؤال ١٩ الرسمي من كتاب الوزارة (ص ٤١–٤٢): يعتمد على الطول >= 6 والرموز الخاصة مع break، ودوال isdigit و isupper متاحة كتحدٍ إثرائي إضافي.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '3.4-c4',
      title: 'توقّع قبل التشغيل: ماذا يحدث عند نسيان break؟',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '3.4-predict',
          type: 'predictOutput',
          data: {
            title: 'تجربة حلقة فحص الرموز بدون break',
            prompt: 'في الكود التالي نسينا كتابة `break` داخل الحلقة. توقّع قيمة `score` المطبوعة لكلمة `"Hi@#"`:',
            code: 'symbols = "@#$%&"\nscore = 0\nfor ch in "Hi@#":\n    if ch in symbols:\n        score += 1\nprint(score)',
            expectedOutput: '2',
            options: [
              {
                id: 'p1',
                text: '1',
                isCorrect: false,
                feedback: '1 هي النتيجة لو كان في break بعد score += 1؛ هنا الحلقة كملت وفحصت الرمز التاني # كمان.',
              },
              {
                id: 'p2',
                text: '2',
                isCorrect: true,
                feedback: 'صح! الحلقة لقت @ فزادت score إلى 1، ثم كملت ولقت # فزادت score إلى 2!',
              },
              {
                id: 'p3',
                text: '4',
                isCorrect: false,
                feedback: 'الكلمة فيها ٤ حروف لكن H و i ليست في symbols، لذلك يزيد العداد عند @ و # فقط.',
              },
              {
                id: 'p4',
                text: '0',
                isCorrect: false,
                feedback: 'العلامتان @ و # موجودتان داخل "@#$%&"، فيتحقق الشرط مرتين.',
              },
            ],
            explanation: 'نسيان break يسمح للحلقة بالاستمرار وإضافة نقطة لكل رمز متكرر؛ ولهذا نضع break للخروج فور أول تطابق.',
          },
        },
      ],
    },
    {
      id: '3.4-c5',
      title: 'خلّي بالك! فخ الفهرسة في فلترة الأسماء',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '3.4-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'لماذا لم يُطبع أي اسم يبدأ بـ "A"؟',
            prompt: 'أردنا طباعة الأسماء التي تبدأ بحرف `"A"` لكن الكود لم يطبع شيئًا! اضغط على السطر اللي فيه الغلطة:',
            codeLines: [
              'names = ["Ahmed", "Ali", "Sara", "Alaa"]',
              'for name in names:',
              '    if name[1] == "A":',
              '        print(name)',
            ],
            bugLine: 3,
            lineFeedback: {
              1: 'تعريف قائمة الأسماء بأقواس مربعة [ ] سليم تمامًا.',
              2: 'حلقة التكرار for name in names: تمر على كل اسم بالترتيب بشكل سليم.',
              4: 'أمر print(name) سليم في مسافته البادئة.',
            },
            fixedLine: '    if name[0] == "A":',
            fixExplanation: 'name[1] يفحص الحرف الثاني من كل اسم (h في Ahmed و l في Ali)؛ لفحص الحرف الأول يجب استخدام الفهرس [0] دائمًا.',
          },
        },
      ],
    },
    {
      id: '3.4-c6',
      title: 'تطبيق عملي ٢: فلترة الأسماء السليم',
      role: 'example',
      blocks: [
        {
          id: '3.4-filter-view',
          type: 'codeView',
          data: {
            title: 'تطبيق عملي ٢ (ص ٣٦–٣٧): طباعة الأسماء التي تبدأ بحرف "A"',
            code: 'names = ["Ahmed", "Ali", "Sara", "Alaa"]\nfor name in names:\n    if name[0] == "A":\n        print(name)',
            caption: 'name[0] بتفحص أول حرف من كل اسم جوه القائمة وتطبع Ahmed و Ali و Alaa.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '3.4-c7',
      title: 'نقطة فحص: وظيفة break في المشروع',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '3.4-podcast',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'بودكاست سريع (٨٧ ثانية): فخاخ فحص كلمة المرور وسر أمر break',
            src: '/media/podcast-3-4.mp3',
            vttSrc: '/media/caption-3-4.vtt',
            durationSec: 87,
            transcript:
              'بص يا صاحبي، في مشروع فحص قوة كلمة المرور، في فخ كلاسيكي بيقع فيه نص المبرمجين!\n' +
              'لو الباسورد فيها ٣ رموز زي @#$، وحلقة for بتعد، البرنامج ممكن يفضل يعد في كل رمز ويديله درجات زيادة على نفس الشرط!\n' +
              'الحل السحري إيه؟ أول ما تلمح رمز واحد بس باستخدام if char in special_chars، ارفع علم القوة واضرب فرامل بـ break فوراً!\n' +
              'أمر break بيقول للبايثون: شكراً كفاية كده، لقينا الرمز المطلوب، متضيعش وقت في فحص باقي الحروف. خطوة ذكية بتوفر وقت جهازك وتخلي الكود بتاعك محترف ونظيف!',
          },
        },
        {
          id: '3.4-q1',
          type: 'quizQuestion',
          data: {
            question: 'ما الغرض من استخدام `break` داخل الحلقة التكرارية في برنامج فحص كلمة المرور؟',
            multiple: false,
            scored: false,
            sourceTag: 'كتاب الوزارة ص ٤١',
            options: [
              {
                id: 'a',
                text: 'تكرار الحلقة بلا نهاية',
                isCorrect: false,
                feedback: 'العكس تمامًا؛ break توقف الحلقة ولا تجعلها لا نهائية.',
              },
              {
                id: 'b',
                text: 'حذف العنصر من القائمة',
                isCorrect: false,
                feedback: 'الحذف من القائمة يتم بدالة remove() وليس بأمر break.',
              },
              {
                id: 'c',
                text: 'التوقف عند أول تحقق للشرط وتجنب الفحص والاحتساب الزائد',
                isCorrect: true,
                feedback: 'إجابة صحيحة! بمجرد وجود أول رقم أو رمز، نخرج فورًا حتى لا يزداد score أكثر من مرة.',
              },
              {
                id: 'd',
                text: 'إضافة عنصر جديد للقائمة',
                isCorrect: false,
                feedback: 'الإضافة للقائمة تتم بدالة append()، أما break فوظيفته إنهاء الحلقة.',
              },
            ],
            explanation: 'break تنهي الحلقة فور تحقق الشرط لمنع الحساب المتكرر والفحص الزائد لبقية الحروف.',
          },
        },
      ],
    },
    {
      id: '3.4-c7b',
      title: 'أكمل كسر الحلقة في فاحص الرموز',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '3.4-fill-break',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'أوقف الحلقة فور إيجاد أول رمز خاص',
            prompt: 'استبدل `___` بالكلمة المفتاحية التي توقف الحلقة فورًا بعد احتساب نقطة الرمز الخاص الأول حتى تطبع `1` بدل `3`:',
            starterCode:
              'symbols = "@#$%&"\nscore = 0\nfor ch in "Hi@#$":\n    if ch in symbols:\n        score += 1\n        ___\nprint(score)',
            solutionCode:
              'symbols = "@#$%&"\nscore = 0\nfor ch in "Hi@#$":\n    if ch in symbols:\n        score += 1\n        break\nprint(score)',
            quickChips: ['break', 'else:', 'len', 'append'],
            checks: [
              { id: 'brk-1', label: 'التوقف عند أول رمز -> النتيجة 1', stdin: [], expectedOutputRegex: '^1$' },
            ],
            hint: 'نحتاج الأمر البرمجي الذي يخرج من الحلقة فورًا بمجرد زيادة score للمرة الأولى.',
            hints: [
              'الهدف: منع الحلقة من زيادة score مرة ثانية وثالثة عند المرور على الرمزين # و $.',
              'المبدأ: وضع كلمة إيقاف الحلقة أسفل score += 1 بنفس المسافة البادئة (8 مسافات).',
              'الخطوة: استبدل ___ بكلمة break.',
            ],
          },
        },
      ],
    },
    {
      id: '3.4-c7s',
      title: 'تجميع جزئي · رتّب هيكل فاحص كلمة المرور',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '3.4-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل كتابة المختبر الكامل، رتّب السطور بالترتيب: قراءة كلمة المرور `pwd`، ثم تصفير `score`، ثم فحص الطول >= 6، ثم حلقة البحث عن رمز خاص، وأخيرًا طباعة النتيجة:',
            items: [
              { id: 's1', label: '`pwd = input("Password: ")`' },
              { id: 's2', label: '`score = 0`' },
              { id: 's3', label: '`if len(pwd) >= 6:`' },
              { id: 's4', label: '`    score += 1`' },
              { id: 's5', label: '`for ch in pwd:`' },
              { id: 's6', label: '`    if ch in "@#$%&": score += 1; break`' },
              { id: 's7', label: '`print(score)`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5', 's6', 's7'],
            feedback: {
              correct: 'بناء منطقي رائع! أصبحت خطوات فاحص كلمة المرور من الإدخال حتى الطباعة واضحة للتنفيذ الحر.',
              incorrect: 'ابدأ بقراءة `pwd` وتصفير `score`، ثم شرط `len(pwd) >= 6` والمسافة البادئة، ثم حلقة `for`، وأخيرًا `print(score)`.',
            },
          },
        },
      ],
    },
    {
      id: '3.4-c8',
      title: 'مختبر المشروع: اكتب فاحص كلمة مرور مختصر',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '3.4-lab',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'مختبر مشروع كلمة المرور (السؤال ١٩)',
            prompt:
              'اكتب برنامجًا يفحص كلمة سر `pwd = input()` ويحسب `score`: نقطة لو `len(pwd) >= 6`، ونقطة واحدة فقط لو لقى رمزًا من `"@#$%&"` جوه حلقة مع `break`، وفي الآخر اطبع قيمة `score` لوحدها بـ `print(score)`.',
            starterCode: 'pwd = input("Password: ")\nsymbols = "@#$%&"\nscore = 0\n',
            solutionCode:
              'pwd = input("Password: ")\nsymbols = "@#$%&"\nscore = 0\nif len(pwd) >= 6:\n    score += 1\nfor ch in pwd:\n    if ch in symbols:\n        score += 1\n        break\nprint(score)',
            quickChips: [
              '    if ch in symbols:',
              'if len(pwd) > 6:',
              'print(score)',
              '        break',
              'for ch in pwd:',
              'if len(pwd) >= 6:',
              '        score += 1',
              '    score += 1',
            ],
            checks: [
              { id: 'pwd-1', label: 'كلمة Hello1 -> النتيجة 1', stdin: ['Hello1'], expectedOutputRegex: '^1$' },
              { id: 'pwd-2', label: 'كلمة Hello@1 -> النتيجة 2', stdin: ['Hello@1'], expectedOutputRegex: '^2$' },
              { id: 'pwd-3', label: 'كلمة Hi@#$ -> النتيجة 1 (تتطلب break)', stdin: ['Hi@#$'], expectedOutputRegex: '^1$' },
              { id: 'pwd-4', label: 'كلمة abc -> النتيجة 0 (قصيرة وبدون رموز)', stdin: ['abc'], expectedOutputRegex: '^0$' },
            ],
            hint: 'افحص شرط الطول (٦ حروف فأكثر) أولًا، ثم مرّ على حروف الكلمة لاكتشاف أي رمز داخل symbols وأوقف الحلقة فور أول تطابق.',
            hints: [
              'الهدف: منح نقطة لشرط الطول (٦ حروف فأكثر) ونقطة واحدة فقط عند العثور على أي رمز خاص داخل symbols ثم طباعة score.',
              'المبدأ: استخدم دالة الطول مع المقارنة الشاملة (>= 6)، ثم حلقة تمر على كل حرف للتحقق من وجوده في symbols مع كسر الحلقة فور أول تطابق.',
              'اكتب: if len(pwd) >= 6: ثم score += 1، ثم for ch in pwd: وبداخلها if ch in symbols: ثم score += 1 و break، وأخيرًا print(score).',
            ],
          },
        },
      ],
    },
    {
      id: '3.4-c9',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '3.4-q2',
          type: 'quizQuestion',
          data: {
            question: 'في تطبيق فلترة الأسماء: `if name[0] == "A":`، ماذا يختبر هذا الشرط؟',
            multiple: false,
            scored: false,
            sourceTag: 'كتاب الوزارة ص ٣٦–٣٧',
            options: [
              {
                id: 'a',
                text: 'هل الاسم يتكون من حرف واحد فقط',
                isCorrect: false,
                feedback: 'اختبار طول الاسم يكون بدالة len(name) == 1 وليس بالفهرس [0].',
              },
              {
                id: 'b',
                text: 'هل الحرف الأخير من الاسم هو "A"',
                isCorrect: false,
                feedback: 'الحرف الأخير نفحصه بالفهرس السالب name[-1] وليس name[0].',
              },
              {
                id: 'c',
                text: 'هل القائمة كلها اسمها "A"',
                isCorrect: false,
                feedback: 'name متغير حلقة يمثل عنصرًا نصيًا واحدًا في كل دورة، و[0] تأخذ أول حرف منه فقط.',
              },
              {
                id: 'd',
                text: 'هل الحرف الأول من الاسم هو "A"',
                isCorrect: true,
                feedback: 'صح! name[0] تقرأ أول حرف في كل اسم داخل الحلقة وتقارنه بالحرف "A".',
              },
            ],
            explanation: 'الفهرس [0] يشير دائمًا للحرف الأول من السلسلة النصية، لذلك name[0] == "A" تفحص بداية كل اسم.',
          },
        },
      ],
    },
    {
      id: '3.4-c10',
      title: 'ختام المحطة الثالثة والمصادر الإضافية',
      role: 'summary',
      blocks: [
        {
          id: '3.4-sum',
          type: 'richText',
          data: {
            heading: 'الخلاصة في فقرة',
            calloutStyle: 'summary',
            body: 'طبّقنا السلاسل النصية والقوائم والحلقات و `break` مع بعض في مشروع فحص قوة كلمة المرور وفلترة الأسماء. دلوقتي تقدر تبدأ اختبار المحطة الثالثة (٣٩ سؤالًا رسميًا)!',
          },
        },
      ],
    },
  ],
  summary: 'مشروع فحص قوة كلمة المرور وفق كتاب الوزارة (الطول >= 6 والرموز الخاصة مع break) وفلترة الأسماء.',
  additionalSources: [
    {
      id: 'nb-3-4-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'الربط العملي بين Strings و Lists في مشروع أمني وتطبيق فلترة أسماء من الكتاب.',
      bullets: [
        'السؤال ١٩ (ص ٤١–٤٢): التحقق من طول الكلمة len(password) >= 6 ووجود رمز خاص.',
        'break تخرج من حلقة فحص الرموز فور أول تطابق لمنع الحساب المكرر.',
        'تحدي إثرائي (Bonus): دوال isdigit() و isupper() لفحص الأرقام والحروف الكبيرة.',
        'name[0] == "A" تفحص أول حرف في كل اسم داخل القائمة.',
      ],
    },
    {
      id: 'nb-3-4-audio',
      type: 'audio',
      title: 'بودكاست سريع: فخاخ فحص كلمة المرور وسر أمر break',
      src: '/media/podcast-3-4.mp3',
      durationSec: 87,
      transcript:
        'بص يا صاحبي، في مشروع فحص قوة كلمة المرور، في فخ كلاسيكي بيقع فيه نص المبرمجين!\n' +
        'لو الباسورد فيها ٣ رموز زي @#$، وحلقة for بتعد، البرنامج ممكن يفضل يعد في كل رمز ويديله درجات زيادة على نفس الشرط!\n' +
        'الحل السحري إيه؟ أول ما تلمح رمز واحد بس باستخدام if char in special_chars، ارفع علم القوة واضرب فرامل بـ break فوراً!\n' +
        'أمر break بيقول للبايثون: شكراً كفاية كده، لقينا الرمز المطلوب، متضيعش وقت في فحص باقي الحروف. خطوة ذكية بتوفر وقت جهازك وتخلي الكود بتاعك محترف ونظيف!',
    },
    {
      id: 'nb-3-4-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-3-4-1',
          question: 'إيه اللي يحصل لو نسينا break في حلقة فحص الرموز؟',
          answer: 'لو كلمة السر فيها 3 رموز (زي @#$)، العداد score هيزيد 3 نقاط بدل نقطة واحدة، وده غلط في التقييم!',
        },
        {
          id: 'faq-3-4-2',
          question: 'إزاي نفلتر الأسماء اللي تبدأ بحرف تاني غير "A"؟',
          answer: 'بكل بساطة تغيّر الحرف في الشرط، مثل if name[0] == "S": لطباعة الأسماء اللي بتبدأ بـ S.',
        },
      ],
    },
    {
      id: 'nb-3-4-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية',
      root: {
        id: 'mm-3-4',
        label: 'مشاريع النصوص والقوائم',
        children: [
          {
            id: 'mm-3-4-pwd',
            label: 'فاحص كلمة المرور',
            children: [
              { id: 'mm-3-4-p1', label: 'الطول >= 6 + الرموز الخاصة (وتحدي إثرائي للأرقام والكبير)' },
              { id: 'mm-3-4-p2', label: 'استخدام break عند أول تطابق' },
            ],
          },
          {
            id: 'mm-3-4-flt',
            label: 'فلترة الأسماء',
            children: [{ id: 'mm-3-4-f1', label: 'for name in names: if name[0] == "A":' }],
          },
        ],
      },
    },
    {
      id: 'nb-3-4-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        { id: 'g34-1', termAr: 'كسر الحلقة', termEn: 'break', definition: 'أمر برمجي يخرج من الحلقة التكرارية فورًا عند تحقق شرط معين.' },
        { id: 'g34-2', termAr: 'فحص الرقم', termEn: 'isdigit()', definition: 'دالة نصية ترجع True إذا كان الحرف رقمًا من 0 إلى 9 (تحدٍ إثرائي للمتفوقين).' },
        { id: 'g34-3', termAr: 'فحص الحرف الكبير', termEn: 'isupper()', definition: 'دالة نصية ترجع True إذا كان الحرف كبيرًا Capital (تحدٍ إثرائي للمتفوقين).' },
      ],
    },
  ],
  sources: [
    { id: 's34-tb', kind: 'textbook', label: 'كتاب الوزارة — ICT الصف الثالث الإعدادي', detail: 'مشروع فحص كلمة المرور وفلترة الأسماء', pages: 'ص 36–37، 41–42' },
    { id: 's34-nb', kind: 'notebooklm', label: 'مصادر NotebookLM للدرس ٣.٤', detail: 'تحليل كود كلمة المرور ودور break' },
  ],
  nextStep: {
    kind: 'stationQuiz',
    targetId: 'station-3',
    label: 'ابدأ اختبار المحطة الثالثة',
    description: 'اختبر إتقانك للـ Strings و Lists في أسئلة الكتاب الرسمية (٣٩ سؤالًا).',
  },
};
