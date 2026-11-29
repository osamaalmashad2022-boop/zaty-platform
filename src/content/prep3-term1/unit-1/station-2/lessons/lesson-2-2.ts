import type { LessonPack } from '@/types/curriculum';

export const LESSON_2_2: LessonPack = {
  id: '2.2',
  stationId: 'station-2',
  unitId: 'unit-1',
  order: 2,
  title: 'خوارزميات التكرار والبحث والترتيب',
  subtitle: 'افتح الأنواع الخمسة كلها في بطاقات منظمة وتعرّف على خرائط تدفق التكرار وشروط البحث والترتيب',
  durationMin: 8,
  contentVersion: 3,
  access: 'free',
  status: 'ready',
  objectives: [
    'تستعرض أنواع الخوارزميات التقليدية الخمسة وتفهم دور كل نوع.',
    'تميّز مسار الخوارزمية التكرارية (Loop) ومفهوم خوارزميتي البحث والترتيب في خرائط التدفق.',
    'تطبّق خوارزميات التكرار والبحث البسيطة بلغة Python وفق خرائط التدفق القياسية.',
  ],
  cards: [
    {
      id: '2.2-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '2.2-hero',
          type: 'heroHook',
          data: {
            title: 'الخوارزميات الخمس في حياتنا والكود',
            durationMin: 8,
            stationLabel: 'المحطة ٢ · الدرس ٢ من ٤',
            goal: 'تميّز بين الأنواع الخمسة للخوارزميات التقليدية وتفهم مسارات التكرار والبحث والترتيب في خرائط التدفق.',
            hook: 'لما بتدوّر على اسمك في كشف درجات المدرسة (دي خوارزمية بحث Search)، ولما بترتّب الكشف حسب الدرجات من الصغير للكبير (دي خوارزمية ترتيب Sorting)!',
            image: '/media/robot-puzzle.png',
            starterChallenge: {
              prompt: 'في خريطة تدفق لطباعة كلمة "Hello" ٥ مرات، ما الرمز الهندسي المسؤول عن فحص شرط استمرار التكرار أو إنهائه؟',
              options: [
                {
                  id: 'sc-a',
                  text: 'المستطيل — لأنه ينفذ أمر الطباعة في كل خطوة متتالية',
                  isCorrect: false,
                  feedback: 'المستطيل للعمليات الحسابية وزيادة العداد فقط وليس لفحص شرط التفرع والتكرار.',
                },
                {
                  id: 'sc-b',
                  text: 'المعيّن — لأنه يفحص شرط العداد ويتفرع للتكرار أو النهاية',
                  isCorrect: true,
                  feedback: 'تفكير سليم! المعيّن هو شكل اتخاذ القرار الذي يتفرع منه مسار العودة لتكرار الأوامر.',
                },
                {
                  id: 'sc-c',
                  text: 'الشكل البيضاوي — لأنه يتكرر في كل مرة نعيد فيها الخطوة',
                  isCorrect: false,
                  feedback: 'الشكل البيضاوي للبداية والنهاية العامة للخريطة فقط وليس لتكرار الخطوات.',
                },
              ],
              revealNote: 'الخوارزمية التكرارية (Loop) بتوفر الوقت والجهد بإعادة توجيه مسار التدفق لنفس الخطوة بعدد محدد من المرات!',
            },
          },
        },
      ],
    },
    {
      id: '2.2-c2',
      title: 'الأنواع الخمسة للخوارزميات التقليدية',
      role: 'concept',
      blocks: [
        {
          id: '2.2-acc',
          type: 'accordionBlock',
          data: {
            heading: 'اضغط على أي نوع لاستعراض شرحه وكوده من الكتاب',
            openMode: 'multiple',
            items: [
              {
                id: 'alg-1',
                title: '١. الخوارزميات التسلسلية (Sequential)',
                body: 'بتتنفذ خطوة بعد خطوة بترتيب ثابت من فوق لتحت، وكل خطوة معتمدة على اللي قبلها (زي قراءة كتاب من الصفحة الأولى للأخيرة).',
                code: 'name = input("Enter your name: ")\nprint("Hello", name)',
              },
              {
                id: 'alg-2',
                title: '٢. الخوارزميات الشرطية (Conditional)',
                body: 'بتعتمد على جملة الشرط `if / else` لتحديد المسار حسب الشرط (زي فحص هل الرقم موجب أم سالب).',
                code: 'num = int(input("Enter a number: "))\nif num > 0:\n    print("Positive number")\nelse:\n    print("Negative number")',
              },
              {
                id: 'alg-3',
                title: '٣. الخوارزميات التكرارية (Loop)',
                body: 'بتكرر نفس العملية عدد محدد من المرات عشان توفر الوقت والمجهود بدل تكرار السطور (زي طباعة Hello خمس مرات).',
                code: 'for i in range(5):\n    print("Hello")',
              },
              {
                id: 'alg-4',
                title: '٤. خوارزميات البحث (Search)',
                body: 'بتُستخدم عشان نلاقي عنصر معين بالتحقق من مطابقته للشرط (زي فحص هل الرقم المدخل هو 10 وطباعة Found لو تطابق).',
                code: 'target = 10\nnum = int(input("Enter number: "))\nif num == target:\n    print("Found")\nelse:\n    print("Not found")',
              },
              {
                id: 'alg-5',
                title: '٥. خوارزميات الترتيب (Sorting)',
                body: 'بترتّب البيانات تصاعديًا من الأصغر للأكبر بمقارنة القيم وإعادة تنظيمها، كالمقارنة بين قيمتين لتحديد أيهما يسبق الآخر.',
                code: 'a = int(input("First: "))\nb = int(input("Second: "))\nif a > b:\n    print(b, a)\nelse:\n    print(a, b)',
              },
            ],
          },
        },
      ],
    },
    {
      id: '2.2-c3',
      title: 'جرّب بنفسك: طابق كل خوارزمية بمثالها',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '2.2-match',
          type: 'matchingPairs',
          data: {
            prompt: 'طابق كل مثال من أمثلة الكتاب بنوع الخوارزمية اللي بيمثله:',
            pairs: [
              { id: 'm1', left: 'إدخال الاسم ثم طباعته مسبوقًا بكلمة Hello', right: 'الخوارزمية التسلسلية' },
              { id: 'm2', left: 'إدخال رقم وتحديد هل هو موجب أم سالب', right: 'الخوارزمية الشرطية' },
              { id: 'm3', left: 'طباعة كلمة Hello خمس مرات', right: 'الخوارزمية التكرارية' },
              { id: 'm4', left: 'فحص ومطابقة الرقم 10 لمعرفة وجوده', right: 'خوارزمية البحث' },
              { id: 'm5', left: 'مقارنة وتنظيم الأرقام من الأصغر إلى الأكبر', right: 'خوارزمية الترتيب' },
            ],
            feedback: {
              correct: 'عاش! ربطت الخوارزميات الخمس بأمثلتها الرسمية كلها بشكل دقيق.',
              incorrect: 'راجع التمييز بين التكرار (إعادة Hello بحلقة)، والبحث (فحص وجود 10)، والترتيب (تنظيم القيم من الأصغر للأكبر).',
            },
          },
        },
      ],
    },
    {
      id: '2.2-c4',
      title: 'مثال محلول: خوارزمية البحث في Python',
      role: 'example',
      blocks: [
        {
          id: '2.2-search-view',
          type: 'codeView',
          data: {
            title: 'مثال محلول: البحث داخل نطاق أعداد (ص ٢١–٢٢)',
            code: 'target = 3\nfor i in range(1, 5):\n    if i == target:\n        print("Found:", i)',
            caption: 'لاحظ استخدام == داخل if للمقارنة مع القيمة المستهدفة، ووضع print بمسافة بادئة تحت الشرط لتعمل فقط عند التطابق.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '2.2-c4b',
      title: 'توقّع قبل التشغيل: شرط البحث داخل التكرار',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '2.2-predict',
          type: 'predictOutput',
          data: {
            title: 'توقّع مخرجات شرط البحث داخل التكرار',
            prompt: 'اقرأ الكود التالي وتتبّع تنفيذ الحلقة، وتوقّع متى يتحقق شرط البحث وطباعة كلمة "Found":',
            code: 'target = 2\nfor i in range(1, 4):\n    if i == target:\n        print("Found")',
            expectedOutput: 'Found',
            options: [
              {
                id: 'p1',
                text: 'Found (مرة واحدة عند i = 2)',
                isCorrect: true,
                feedback: 'ممتاز! الحلقة تمر على 1 و 2 و 3، وفقط عندما تصبح i مساوية 2 يتحقق الشرط ويطبع Found.',
              },
              {
                id: 'p2',
                text: 'Found ثلاث مرات (في كل دورة)',
                isCorrect: false,
                feedback: 'أمر الطباعة داخل شرط if i == target، فلا يُنفذ إلا إذا تحقق التساوي فقط.',
              },
              {
                id: 'p3',
                text: '2',
                isCorrect: false,
                feedback: 'الكود يطبع النص "Found" وليس قيمة المتغير i.',
              },
              {
                id: 'p4',
                text: 'لن يطبع شيئًا',
                isCorrect: false,
                feedback: 'الرقم 2 موجود ضمن النطاق range(1, 4)، لذا سيتحقق الشرط عند الدورة الثانية.',
              },
            ],
            explanation: 'في خوارزمية البحث، يتحقق شرط المقارنة i == target عند الدورة التي تتطابق فيها قيمة العداد مع القيمة المستهدفة فيُطبع Found.',
          },
        },
      ],
    },
    {
      id: '2.2-c5',
      title: 'اكتشف الفخ: المقارنة في خوارزمية البحث',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '2.2-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'فخ معامل المقارنة في خوارزمية البحث',
            prompt: 'أراد مبرمج فحص هل الرقم المدخل يطابق الرقم 10، لكنه وقع في خطأ صياغة شهير! اضغط على السطر الذي يحتوي على الخطأ:',
            codeLines: [
              'target = 10',
              'num = int(input("Enter number: "))',
              'if num = target:',
              '    print("Found")',
            ],
            bugLine: 3,
            lineFeedback: {
              1: 'تعريف المتغير target سليم تمامًا.',
              2: 'قراءة الرقم بدالة input() وتحويله بـ int() صحيحة.',
              4: 'أمر الطباعة مع المسافة البادئة سليم.',
            },
            fixedLine: 'if num == target:',
            fixExplanation: 'في بايثون، المعامل `=` مخصص لتعيين القيم للمتغيرات، بينما للمقارنة والبحث في الشرط يجب استخدام معامل المساواة `==`.',
          },
        },
      ],
    },
    {
      id: '2.2-c6',
      title: 'نقطة فحص: رموز خريطة التكرار',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '2.2-q1',
          type: 'quizQuestion',
          data: {
            question: 'في خريطة تدفق الخوارزمية التكرارية (Loop)، ما الشكل الهندسي المسؤول عن فحص شرط استمرار التكرار؟',
            multiple: false,
            scored: false,
            sourceTag: 'كتاب الوزارة ص ٢١–٢٢',
            options: [
              {
                id: 'a',
                text: 'المعيّن (Diamond)',
                isCorrect: true,
                feedback: 'صح! المعيّن مخصص لاتخاذ القرار وفحص شرط العداد مثل counter <= 5 ويتفرع منه مسار نعم ولا.',
              },
              {
                id: 'b',
                text: 'المستطيل (Rectangle)',
                isCorrect: false,
                feedback: 'المستطيل للعمليات الحسابية مثل counter = counter + 1.',
              },
              {
                id: 'c',
                text: 'الشكل البيضاوي (Oval)',
                isCorrect: false,
                feedback: 'الشكل البيضاوي للبداية والنهاية العامة للخريطة فقط.',
              },
              {
                id: 'd',
                text: 'متوازي الأضلاع (Parallelogram)',
                isCorrect: false,
                feedback: 'متوازي الأضلاع لقراءة المدخلات أو طباعة المخرجات.',
              },
            ],
            explanation: 'المعيّن (Decision) يُستخدم في خرائط التدفق لفحص شرط استمرار التكرار، ويتفرع منه مسار للعودة لخطوات الحلقة ومسار للنهاية.',
          },
        },
      ],
    },
    {
      id: '2.2-c7',
      title: 'تطبيق Python: بناء خوارزمية البحث',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '2.2-lab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'أكمل خوارزمية البحث',
            prompt: 'استبدل علامة `___` بشرط المقارنة الصحيح لمطابقة الرقم المدخل `num` بالرقم المستهدف `target` وطباعة `"Found"`:',
            starterCode:
              'target = 10\nnum = int(input("Enter number: "))\nif ___:\n    print("Found")\nelse:\n    print("Not found")',
            solutionCode:
              'target = 10\nnum = int(input("Enter number: "))\nif num == target:\n    print("Found")\nelse:\n    print("Not found")',
            quickChips: ['num == target', 'num = target', 'num > target', 'num < target'],
            checks: [
              {
                id: 'found',
                label: 'إدخال الرقم 10 -> Found',
                stdin: ['10'],
                expectedOutputRegex: '^Found',
              },
              {
                id: 'not-found',
                label: 'إدخال الرقم 7 -> Not found',
                stdin: ['7'],
                expectedOutputRegex: '^Not found',
              },
            ],
            hint: 'قارن بين num و target باستخدام معامل المساواة == داخل جملة if.',
            hints: [
              'الهدف: فحص هل القيمة المدخلة num تساوي تمامًا القيمة المستهدفة target.',
              'للمقارنة في بايثون نستخدم == وليس =.',
              'استبدل ___ بالعبارة num == target ليصبح السطر: if num == target:.',
            ],
          },
        },
      ],
    },
    {
      id: '2.2-c7s',
      title: 'تجميع جزئي · رتّب خطوات مقارنة القيمتين',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '2.2-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'رتّب سطور البرنامج التالية لترتيب الرقمين `a` و `b` تصاعديًا قبل كتابته بنفسك:',
            items: [
              { id: 's1', label: '`a = int(input("First: "))` ثم `b = int(input("Second: "))`' },
              { id: 's2', label: '`if a > b:`' },
              { id: 's3', label: '`    print(b, a)`' },
              { id: 's4', label: '`else:`' },
              { id: 's5', label: '`    print(a, b)`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5'],
            feedback: {
              correct: 'أحسنت! عندما يكون الأول أكبر تبدأ بطباعة الأصغر أولًا.',
              incorrect: 'ابدأ بقراءة القيمتين، ثم اختبار هل a > b لطباعة b قبل a، وإلا اطبع a ثم b.',
            },
          },
        },
      ],
    },
    {
      id: '2.2-c7b',
      title: 'تحدي مستقل: خوارزمية ترتيب رقمين تصاعديًا',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '2.2-free-lab',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'اكتب خوارزمية الترتيب بالمقارنة بين قيمتين',
            prompt:
              'اقرأ الرقمين `a` و `b` ثم رتب طباعتهما تصاعديًا (الأصغر أولًا): إذا كان `a > b` اطبع `print(b, a)`، وإلا اطبع `print(a, b)`.',
            starterCode:
              'a = int(input("First: "))\nb = int(input("Second: "))\n# ١. قارن بين a و b باستخدام if\n# ٢. اطبع الأصغر أولًا ثم الأكبر\n',
            solutionCode:
              'a = int(input("First: "))\nb = int(input("Second: "))\nif a > b:\n    print(b, a)\nelse:\n    print(a, b)',
            quickChips: [
              '    print(a, b)',
              'if a > b:',
              '    print(b, a)',
              'else:',
              'if a == b:',
            ],
            checks: [
              { id: 'sort-1', label: 'الرقمان 9 ثم 4 -> يطبع 4 9', stdin: ['9', '4'], expectedOutputRegex: '^4 9$' },
              { id: 'sort-2', label: 'الرقمان 3 ثم 8 -> يطبع 3 8', stdin: ['3', '8'], expectedOutputRegex: '^3 8$' },
            ],
            hint: 'استخدم if a > b: لطباعة b ثم a عند كون a أكبر، وelse: لطباعة a ثم b.',
            hints: [
              'الهدف: عرض القيمة الأصغر أولًا متبوعة بالقيمة الأكبر أيًا كان ترتيب إدخالهما.',
              'المبدأ: إذا كان الأول أكبر من الثاني (a > b)، يكون الثاني b هو الأصغر فيُطبع أولًا.',
              'الخطوة: اكتب if a > b: وتحتها     print(b, a)، ثم else: وتحتها     print(a, b).',
            ],
          },
        },
      ],
    },
    {
      id: '2.2-c8',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '2.2-q2',
          type: 'quizQuestion',
          data: {
            question: 'ما النتيجة المتوقعة عند تشغيل الكود `for i in range(3): print("Hello")`؟',
            multiple: false,
            scored: false,
            sourceTag: 'كتاب الوزارة ص ٢٨',
            options: [
              {
                id: 'a',
                text: 'طباعة Hello مرة واحدة',
                isCorrect: false,
                feedback: 'range(3) تولّد ٣ قيم هي 0 و 1 و 2، لذلك تنفّذ الحلقة ٣ مرات.',
              },
              {
                id: 'b',
                text: 'طباعة Hello أربع مرات',
                isCorrect: false,
                feedback: 'range(3) تتوقف قبل الرقم 3، أي تعد من 0 إلى 2 فقط (٣ دورات).',
              },
              {
                id: 'c',
                text: 'طباعة Hello ثلاث مرات',
                isCorrect: true,
                feedback: 'ممتاز! الأرقام 0، 1، 2 تعطي ٣ دورات فتُطبع Hello ثلاث مرات متتالية.',
              },
              {
                id: 'd',
                text: 'حدوث خطأ في البرنامج',
                isCorrect: false,
                feedback: 'صياغة الحلقة سليمة تمامًا سواء كتبنا الأمر على نفس السطر أو في سطر تالٍ بمسافة بادئة.',
              },
            ],
            explanation: 'range(3) تولد الأعداد 0 و1 و2 (٣ عناصر)، فتُطبع Hello ثلاث مرات.',
          },
        },
      ],
    },
    {
      id: '2.2-c9',
      title: 'الخلاصة والمصادر الإضافية',
      role: 'summary',
      blocks: [
        {
          id: '2.2-sum-img',
          type: 'imageBlock',
          data: {
            src: '/media/infographic-2-2.png',
            alt: 'إنفوجرافيك أنواع الخوارزميات التقليدية الخمسة',
            caption: 'لوحة تعليمية تلخص الخوارزميات التسلسلية والتكرارية والبحث والترتيب.',
            aspectRatio: '16/9',
          },
        },
        {
          id: '2.2-sum',
          type: 'richText',
          data: {
            heading: 'الخلاصة في فقرة',
            calloutStyle: 'summary',
            body: 'الخوارزميات التقليدية خمسة أنواع: **التسلسلية** (ترتيب ثابت)، **الشرطية** (`if`)، **التكرارية** (`for`)، **البحث** (لإيجاد عنصر)، و**الترتيب** (بالمقارنة والتنظيم). في الدرس الجاي هنتعرف على الجيل الجديد: خوارزميات الذكاء الاصطناعي اللي بتتعلم لوحدها من البيانات!',
          },
        },
      ],
    },
  ],
  summary:
    'استعرضنا أنواع الخوارزميات التقليدية الخمسة (التسلسلية، الشرطية، التكرارية، البحث، الترتيب) ومفاهيمها في خرائط التدفق وكود بايثون.',
  additionalSources: [
    {
      id: 'nb-2-2-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'كل خوارزميات البرمجة الكلاسيكية بترجع لواحد من ٥ أنواع أساسية بتحل بيهم معظم المسائل.',
      bullets: [
        'التسلسلية: خطوة ورا خطوة بالترتيب.',
        'الشرطية: اختيار مسار بـ if / else.',
        'التكرارية: إعادة الأوامر بـ for / range.',
        'البحث: فحص ومطابقة العناصر لإيجاد قيمة محددة؛ والترتيب: تنظيمها بالمقارنة.',
      ],
    },
    {
      id: 'nb-2-2-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-2-2-1',
          question: 'ليه الترتيب (Sorting) مهم قبل البحث أحيانًا؟',
          answer: 'لأن البيانات المرتبة (تصاعديًا أو أبجديًا) بتخلي الوصول لأي معلومة أسرع وأسهل بكثير زي دليل التليفون.',
        },
        {
          id: 'faq-2-2-2',
          question: 'إيه الفرق بين خوارزمية البحث وخوارزمية الترتيب؟',
          answer: 'خوارزمية البحث تهدف للعثور على عنصر محدد (زي البحث عن الرقم 10)، أما خوارزمية الترتيب فتنظم جميع البيانات تصاعديًا أو تنازليًا ليسهل الوصول إليها.',
        },
      ],
    },
    {
      id: 'nb-2-2-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية',
      root: {
        id: 'mm-2-2',
        label: 'الخوارزميات التقليدية الخمسة',
        children: [
          { id: 'mm-2-2-1', label: '١. التسلسلية (Sequential)' },
          { id: 'mm-2-2-2', label: '٢. الشرطية (if / else)' },
          { id: 'mm-2-2-3', label: '٣. التكرارية (for / range)' },
          { id: 'mm-2-2-4', label: '٤. البحث (Search)' },
          { id: 'mm-2-2-5', label: '٥. الترتيب (Sorting)' },
        ],
      },
    },
    {
      id: 'nb-2-2-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        { id: 'g22-1', termAr: 'خوارزمية البحث', termEn: 'Search Algorithm', definition: 'خطوات للعثور على عنصر محدد داخل مجموعة بيانات.' },
        { id: 'g22-2', termAr: 'خوارزمية الترتيب', termEn: 'Sorting Algorithm', definition: 'خطوات لتنظيم البيانات تصاعديًا أو تنازليًا.' },
        { id: 'g22-3', termAr: 'الخوارزمية التكرارية', termEn: 'Loop Algorithm', definition: 'خوارزمية تعيد تنفيذ مجموعة أوامر لعدد محدد من المرات أو حتى تحقق شرط.' },
      ],
    },
  ],
  sources: [
    { id: 's22-tb', kind: 'textbook', label: 'كتاب الوزارة — ICT الصف الثالث الإعدادي', detail: 'أنواع الخوارزميات التقليدية الخمسة', pages: 'ص 20–24' },
    { id: 's22-nb', kind: 'notebooklm', label: 'مصادر NotebookLM للدرس ٢.٢', detail: 'ملخص الأنواع الخمسة وأكواد البحث والترتيب' },
  ],
  nextStep: {
    kind: 'lesson',
    targetId: '2.3',
    label: 'الدرس الجاي: تعلم الآلة والتعلم العميق',
    description: 'اكتشف إزاي الكمبيوتر بيتعلم من البيانات بدل الأوامر الثابتة.',
  },
};
