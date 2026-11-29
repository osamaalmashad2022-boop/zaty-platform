import type { LessonPack } from '@/types/curriculum';

export const LESSON_5_3: LessonPack = {
  id: '5.3',
  stationId: 'station-5',
  unitId: 'unit-1',
  order: 3,
  title: 'نمط التحقق وإعادة الإدخال اللانهائي (while True + break)',
  subtitle: 'اسمح للمستخدم يعيد المحاولة لحد ما يكتب قيمة سليمة، واحمِ الدوال بـ try/except',
  durationMin: 9,
  contentVersion: 3,
  access: 'free',
  status: 'ready',
  objectives: [
    'تبني حلقة التحقق وإعادة المحاولة باستخدام while True مع try / except و break.',
    'تدمج معالجة الأخطاء داخل الدوال لجعل البرامج احترافية ومقاومة للانهيار.',
    'تراجع نقاط الوحدة الأولى الخمس عبر بطاقات تفاعلية وقائمة تحقق قبل الامتحان.',
  ],
  cards: [
    {
      id: '5.3-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '5.3-hero',
          type: 'heroHook',
          data: {
            title: 'حلقة إعادة المحاولة المقاومة للأخطاء',
            durationMin: 9,
            stationLabel: 'المحطة ٥ · الدرس ٣ من ٣',
            image: '/media/robot-path.png',
            goal: 'تجمع while True و try/except و break علشان البرنامج يطلب الإدخال لحد ما يبقى صحيح.',
            hook: 'أحسن برنامج مش اللي يطبع «غلط» ويقفل — أحسن برنامج هو اللي يقول للمستخدم «حاول تاني» ويستناه يكتب الرقم الصح وبعدين يكمل!',
            starterChallenge: {
              prompt:
                'في نمط `while True` مع `try / except` — نكتب أمر الخروج `break` جوه `try` بعد النجاح ولا جوه `except`؟',
              options: [
                {
                  id: 'sc-exc',
                  text: 'جوه except عشان يخرج لما يغلط',
                  isCorrect: false,
                  feedback:
                    'لو حطينا `break` جوه `except`، البرنامج هيقفل من أول غلطة ومش هيدي المستخدم فرصة يعيد المحاولة!',
                },
                {
                  id: 'sc-out',
                  text: 'خارج while True تمامًا',
                  isCorrect: false,
                  feedback:
                    'لازم `break` يتنفذ من جوه الحلقة نفسها عشان يكسر شرط `while True`، وإلا الحلقة هتفضل شغالة للأبد.',
                },
                {
                  id: 'sc-try',
                  text: 'جوه try بعد ما الإدخال ينجح',
                  isCorrect: true,
                  feedback:
                    'بالظبط! لو غلط هينط على `except` ويلف تاني، ومش هيوصل لـ `break` ويخرج غير لما يكتب رقم سليم.',
                },
              ],
              revealNote:
                'اعتبر `break` بوابة الخروج اللي ما بتتفتحش غير بعد ما كل سطور `try` تنجح بسلام!',
            },
          },
        },
      ],
    },
    {
      id: '5.3-c1b',
      title: 'كيف تعمل حلقة while True مع try و break؟',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '5.3-loop-mechanics',
          type: 'richText',
          data: {
            heading: 'آلية حلقة إعادة المحاولة (while True + try/except + break)',
            body: '1. حلقة `while True:` معناها تكرار الأوامر بداخلها باستمرار ما لم يتوقف التكرار صراحةً.\n2. نضع قراءة المدخلات وتحويلها داخل `try:`، ونضع `break` في **آخر سطر داخل `try:`**.\n3. إذا أدخل المستخدم قيمة خاطئة، يقفز Python فورًا إلى `except:` (متجاوزًا `break`) فيطبع رسالة المحاولة ثم تعود الحلقة للبداية تلقائيًا.\n4. إذا نجحت أوامر `try:` كاملة، يصل التنفيذ إلى `break` فتتوقف `while True:` فورًا وتكمل بقية البرنامج.',
          },
        },
      ],
    },
    {
      id: '5.3-c2',
      title: 'مثال الكتاب + دمج try/except داخل الدوال',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '5.3-code',
          type: 'codeView',
          data: {
            title: 'نمط إعادة المحاولة من الكتاب (ص ٥٦–٥٧)',
            code: 'while True:\n    try:\n        num = int(input("Enter a number: "))\n        print("You entered:", num)\n        break\n    except:\n        print("Invalid input! Try again.")',
            caption: 'الحلقة بتفضل تطلب الإدخال ومش بتقف إلا لما التحويل ينجح ونوصل لأمر break.',
            runnable: true,
          },
        },
        {
          id: '5.3-q1',
          type: 'quizQuestion',
          data: {
            question: 'دمجنا المحطة ٤ مع المحطة ٥ في الدالة التالية — ما الناتج عند الطباعة؟',
            code: 'def safe_int(text):\n    try:\n        return int(text)\n    except ValueError:\n        return 0\n\nprint(safe_int("abc") + 5)',
            multiple: false,
            scored: false,
            sourceTag: 'ربط المحطتين ٤ و ٥ · تحقق وسط الدرس',
            options: [
              {
                id: 'a',
                text: 'خطأ ValueError يوقف البرنامج',
                isCorrect: false,
                feedback:
                  'كتلة `except ValueError:` داخل الدالة اصطادت الخطأ ومنعت توقف البرنامج.',
              },
              {
                id: 'c',
                text: 'خطأ TypeError لأن الدالة ترجع None',
                isCorrect: false,
                feedback:
                  'الدالة تحتوي `return 0` داخل `except ValueError:`، لذا رجّعت رقمًا يمكن جمعه مع `5`.',
              },
              {
                id: 'b',
                text: '5',
                isCorrect: true,
                feedback:
                  'عبقري! `safe_int("abc")` مسكت الخطأ وأرجعت `0` عبر `return`، فطلع الجمع `0 + 5 = 5`.',
              },
              {
                id: 'd',
                text: 'abc5',
                isCorrect: false,
                feedback:
                  'عند فشل `int("abc")` تقفز الدالة لـ `except` وترجع `0` وليس النص `"abc"`.',
              },
            ],
            explanation:
              'وضع `try / except` داخل الدوال مع `return` يجعلها ترجع قيمة افتراضية آمنة بدل انهيار البرنامج.',
          },
        },
      ],
    },
    {
      id: '5.3-c3',
      title: 'توقّع قبل التشغيل · تتبّع حلقة while True',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '5.3-podcast',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'بودكاست سريع (٨٦ ثانية): سر تحالف while True مع درع try / except وتذكرة break',
            src: '/media/podcast-5-3.mp3',
            vttSrc: '/media/caption-5-3.vtt',
            durationSec: 86,
            transcript:
              'يا صاحبي، عمرك شفت مكنة ATM لما تدخّل رقم سري غلط تقوم قالعة الشاشة وطارداك في الشارع؟! أكيد لأ!\n' +
              'بتفضل مستنياك تدخّل الرقم الصح بهدوء.. السر ورا الحركة دي هو تحالف عملاق بين حاجتين: حلقة while True مع درع try و except!\n' +
              'الحلقة بتفضل تلف ومستعدة، والدرع بيصطاد أي إدخال بايظ ويعيد السؤال للمستخدم بلطافة..\n' +
              'وأول ما يكتب رقم صح ومحترم، السطر الأخير بيضرب أمر break زي تذكرة خروج VIP ويكمل باقي البرنامج بأمان! ده بالظبط سر الكود المتين اللي بيخدم الناس صح في العالم الحقيقي!',
          },
        },
        {
          id: '5.3-predict',
          type: 'predictOutput',
          data: {
            title: 'تتبّع محاولتين متتاليتين (PRIMM)',
            prompt: 'لو المستخدم أدخل `"hi"` في المرة الأولى ثم `"5"` في المرة الثانية، ماذا سيطبع الكود؟',
            code: 'while True:\n    try:\n        num = int(input("Enter a number: "))\n        print("You entered:", num)\n        break\n    except:\n        print("Invalid! Try again.")',
            stdin: ['hi', '5'],
            runnable: true,
            expectedOutput: 'Invalid! Try again.\nYou entered: 5',
            options: [
              {
                id: 'o1',
                text: 'You entered: hi ثم يتوقف',
                isCorrect: false,
                feedback:
                  'النص `"hi"` لا يتحول عبر `int()` فيرفع خطأ ويقفز إلى `except` بدل طباعة `You entered`.',
              },
              {
                id: 'o2',
                text: 'Invalid! Try again. ثم يتوقف فورًا',
                isCorrect: false,
                feedback:
                  'كتلة `except` لا تحتوي `break`، لذا تعود الحلقة للدوران وتطلب الإدخال الثاني `"5"`.',
              },
              {
                id: 'o3',
                text: 'Invalid! Try again.\nYou entered: 5',
                isCorrect: true,
                feedback:
                  'تتبع ممتاز! `"hi"` شغّل `except` وأعاد الحلقة، ثم `"5"` نجح في `try` وخرج بـ `break`.',
              },
              {
                id: 'o4',
                text: 'يتوقف البرنامج بخطأ ValueError من غير طباعة',
                isCorrect: false,
                feedback:
                  'وجود `try / except` يمنع الانهيار ويلتقط الـ `ValueError` ليطبع رسالة إعادة المحاولة.',
              },
            ],
            explanation:
              'تستمر حلقة `while True` في تكرار الطلب عند كل استثناء، ولا تتوقف عبر `break` إلا عند نجاح الإدخال داخل `try`.',
          },
        },
      ],
    },
    {
      id: '5.3-c4',
      title: 'خلّي بالك! فخ الحلقة اللانهائية بدون break',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '5.3-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'لا تنسَ break في نهاية try!',
            body: 'لو كتبت `while True:` ونسيت `break` بعد نجاح الإدخال، الحلقة هتفضل تلف للأبد حتى مع البيانات السليمة!',
          },
        },
        {
          id: '5.3-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد الخطأ: الحلقة لا تتوقف بعد الإدخال الصحيح',
            prompt:
              'الحلقة دي بتفضل تطلب العمر للأبد حتى بعد كتابة رقم صحيح! اضغط على آخر سطر داخل `try` حيث ينقص بعده أمر الخروج:',
            codeLines: [
              'while True:',
              '    try:',
              '        age = int(input("Age: "))',
              '        print("Valid age:", age)',
              '    except ValueError:',
              '        print("Numbers only!")',
            ],
            lineFeedback: {
              1: 'شرط `while True:` مقصود عشان يكرر عند الخطأ؛ المشكلة إننا محتاجين نخرج بعد ما الإدخال ينجح في نهاية `try` (راجع سطر ٤).',
              2: 'بداية كتلة `try:` سليمة.',
              3: 'تحويل الإدخال إلى `int` داخل `try` سليم.',
              5: 'كتلة `except ValueError:` سليمة وما ينفعش نحط `break` جواها وإلا قفلنا عند أول غلطة!',
              6: 'رسالة إعادة المحاولة داخل `except` سليمة.',
            },
            bugLine: 4,
            fixedLine: '        print("Valid age:", age)\n        break',
            fixExplanation:
              'حلقة `while True` شرطها صحيح دائمًا؛ بدون `break` بعد السطر الناجح داخل `try` تبقى الحلقة تدور إلى ما لا نهاية.',
          },
        },
      ],
    },
    {
      id: '5.3-c5',
      title: 'جرّب بنفسك: برنامج العمر مع إعادة المحاولة',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '5.3-lab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'أكمل حلقة إعادة المحاولة للعمر',
            prompt:
              'استبدل العلامتين `___` داخل `try:` بطباعة `"Your age is:"` مع `age` ثم أمر الخروج المناسب ليقبل إعادة المحاولة عند `"hello"` ويخرج عند `"15"`.',
            starterCode:
              'while True:\n    try:\n        age = int(input("Enter your age: "))\n        ___\n        ___\n    except:\n        print("Try again!")',
            solutionCode:
              'while True:\n    try:\n        age = int(input("Enter your age: "))\n        print("Your age is:", age)\n        break\n    except:\n        print("Try again!")',
            checks: [
              {
                id: 'retry-flow',
                label: 'إدخال "hello" ثم "15" -> يطلب الإعادة ثم يطبع 15',
                stdin: ['hello', '15'],
                contains: ['Try again!', '15'],
              },
            ],
            quickChips: ['return', 'break', 'print("Your age is:", age)'],
            hint: 'في الفراغ الأول اطبع رسالة العمر المطلوبة مع المتغير، وفي الفراغ الثاني أضف أمر الخروج من الحلقة عند نجاح الإدخال.',
            hints: [
              'الهدف: عرض العمر السليم للمستخدم ثم إيقاف التكرار حتى لا يعيد السؤال مرة أخرى.',
              'كلمة الخروج من حلقة while True تُكتب كأمر مستقل، بينما return تُستخدم داخل الدوال فقط.',
              'ضع print("Your age is:", age) مكان ___ الأولى، وضع break مكان ___ الثانية.',
            ],
          },
        },
      ],
    },
    {
      id: '5.3-c5s',
      title: 'تجميع جزئي · رتّب حلقة التحقق الآمن مع break',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '5.3-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل كتابة التحدي المستقل، رتّب السطور المتداخلة لحلقة `while True` تحمي الإدخال بـ `try / except ValueError` وتخرج عند النجاح:',
            items: [
              { id: 's1', label: '`while True:`' },
              { id: 's2', label: '`    try:`' },
              { id: 's3', label: '`        num = int(input("Count: "))`' },
              { id: 's4', label: '`        print("Saved:", num)`' },
              { id: 's5', label: '`        break`' },
              { id: 's6', label: '`    except ValueError:`' },
              { id: 's7', label: '`        print("Digits only!")`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5', 's6', 's7'],
            feedback: {
              correct: 'إتقان واضح للتداخل! لاحظ أن `break` تأتي بعد نجاح القراءة والطباعة حتى لا تتوقف الحلقة قبل أوانها.',
              incorrect: 'تذكّر الإزاحة: `while True:` ثم `    try:` (قراءة ثم طباعة ثم `break`)، وبعدها `    except ValueError:` ورسالة التنبيه.',
            },
          },
        },
      ],
    },
    {
      id: '5.3-c5b',
      title: 'تحدي مستقل: التحقق المتكرر من إدخال الدرجة',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '5.3-free-lab',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'اكتب حلقة while True مع try / except ValueError و break',
            prompt:
              'داخل `while True:` اقرأ `score = int(input("Score: "))` في كتلة `try:` ثم اطبع `"Accepted:"` مع `score` واخرج بـ `break`؛ وفي `except ValueError:` اطبع `"Digits only!"` لتكرار المحاولة.',
            starterCode:
              'while True:\n    # ١. افتح try: واقرأ score بـ int(input("Score: "))\n    # ٢. اطبع "Accepted:" مع score واخرج بـ break\n    # ٣. في except ValueError: اطبع "Digits only!"\n',
            solutionCode:
              'while True:\n    try:\n        score = int(input("Score: "))\n        print("Accepted:", score)\n        break\n    except ValueError:\n        print("Digits only!")',
            checks: [
              {
                id: 'retry-1',
                label: 'إدخال "abc" ثم "85" -> يعيد المحاولة ويقبل 85',
                stdin: ['abc', '85'],
                contains: ['Digits only!', 'Accepted: 85'],
              },
              {
                id: 'retry-2',
                label: 'إدخال "100" مباشرة -> Accepted: 100',
                stdin: ['100'],
                expectedOutputRegex: '^Accepted: 100$',
              },
            ],
            quickChips: [
              '        break',
              '    except ValueError:',
              '        print("Accepted:", score)',
              '    try:',
              '        score = int(input("Score: "))',
              '        print("Digits only!")',
              '    except ZeroDivisionError:',
            ],
            hint: 'ضع try: وexcept ValueError: بـ 4 مسافات داخل while True:، والأسطر بداخلها بـ 8 مسافات، وضع break في آخر سطر داخل try:.',
            hints: [
              'الهدف: ضمان عدم توقف البرنامج عند إدخال حروف، وتكرار الطلب حتى يدخل المستخدم عددًا صحيحًا.',
              'المبدأ: الخطأ عند int("abc") هو ValueError، ويجب وضع break داخل try: بعد الطباعة لا داخل except.',
              'الخطوة: اكتب     try: وتحتها قراءة score و print("Accepted:", score) و break، ثم     except ValueError: وتحتها print("Digits only!").',
            ],
          },
        },
      ],
    },
    {
      id: '5.3-c6',
      title: 'مراجعة سريعة لأهم محطات الوحدة الأولى',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '5.3-recap-flips',
          type: 'flipCards',
          data: {
            heading: 'خريطة الوحدة الأولى في ٣ بطاقات سريعة',
            instruction: 'اقلب البطاقات الثلاث لتثبيت أهم قواعد الوحدة الأولى قبل اختبار المحطة.',
            cards: [
              {
                id: 'u1-fc1',
                frontLabel: 'المحطتان ١ و ٢',
                frontTitle: 'التفكير الحاسوبي وخرائط التدفق',
                frontHint: 'كيف تخطط للبرنامج قبل كتابة أول سطر كود؟',
                backTitle: 'تفكيك -> خريطة -> كود',
                backBody:
                  'تبدأ بتحديد المدخلات والمخرجات وتمثيلها بالرموز (بيضاوي، متوازي أضلاع، مستطيل، معيّن للشرط) وتنتبه للفرق بين `if` الثابتة والذكاء الاصطناعي المتعلم.',
                backExample: 'اختبار `range(1, 6)` ينتهي عند `5`، و`17 % 5` يساوي `2`.',
              },
              {
                id: 'u1-fc2',
                frontLabel: 'المحطتان ٣ و ٤',
                frontTitle: 'النصوص والقوائم والدوال',
                frontHint: 'ما الفرق بين String و List؟ وبين print و return؟',
                backTitle: 'الفهرسة من 0 و return للحفظ',
                backBody:
                  'النصوص غير قابلة للتعديل المباشر عكس القوائم (`append`)، والفهرسة تبدأ من `0`. والدوال تُعرّف بـ `def` وتُعيد القيم للاستخدام عبر `return` لا `print`.',
                backExample: 'متغيرات الدالة محلية (`Local Scope`) ترفع `NameError` بالخارج.',
              },
              {
                id: 'u1-fc3',
                frontLabel: 'المحطة ٥',
                frontTitle: 'صيد الأخطاء وإعادة المحاولة',
                frontHint: 'كيف تجعل برنامجك مقاومًا لمدخلات المستخدم الخاطئة؟',
                backTitle: 'while True + try / except + break',
                backBody:
                  'نخصّص `except ValueError:` للنصوص غير الرقمية و`except ZeroDivisionError:` للقسمة على صفر قبل `except:` العامة، ونضع `break` في نهاية `try` داخل `while True`.',
                backExample: 'انتبه: `int("123")` سليمة، أما `int("12.5")` فترفع `ValueError`.',
              },
            ],
          },
        },
      ],
    },
    {
      id: '5.3-c7',
      title: 'التحقق السريع · نقل الفهم',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '5.3-q2',
          type: 'quizQuestion',
          data: {
            question: 'نفّذت الكود التالي وأدخلت الرقم السليم `50` — ماذا سيحدث؟',
            code: 'while True:\n    try:\n        price = int(input("Price: "))\n        print("Saved:", price)\n    except ValueError:\n        print("Enter numbers!")',
            multiple: false,
            scored: false,
            sourceTag: 'كتاب الوزارة ص ٥٦–٥٧ · نقل الفهم',
            options: [
              {
                id: 'a',
                text: 'يطبع Saved: 50 ويتوقف البرنامج تلقائيًا',
                isCorrect: false,
                feedback:
                  'حلقة `while True` شرطها صحيح دائمًا ولا تتوقف من تلقاء نفسها لأن أمر `break` غير موجود داخل `try`.',
              },
              {
                id: 'c',
                text: 'يطبع Enter numbers! لأن 50 تحتاج float',
                isCorrect: false,
                feedback:
                  'الرقم `50` عدد صحيح تقبله `int()` تمامًا دون `ValueError`؛ المشكلة فقط في غياب `break`.',
              },
              {
                id: 'd',
                text: 'يظهر خطأ SyntaxError بسبب غياب break',
                isCorrect: false,
                feedback:
                  'غياب `break` ليس خطأً نحويًا يمنع التشغيل، بل خطأ منطقي يُبقي الحلقة مفتوحة للأبد.',
              },
              {
                id: 'b',
                text: 'يطبع Saved: 50 ثم يعود لطلب السعر من جديد إلى ما لا نهاية',
                isCorrect: true,
                feedback:
                  'عين مبرمج! بنسيان `break` في نهاية `try` تستمر الحلقة في التكرار حتى بعد إدخال قيمة سليمة.',
              },
            ],
            explanation:
              'أمر `break` ضروري في نهاية مسار النجاح داخل `try` لكسر حلقة `while True` بمجرد الحصول على قيمة سليمة.',
          },
        },
      ],
    },
    {
      id: '5.3-c8',
      title: 'ختام الوحدة الأولى وقائمة المراجعة',
      role: 'summary',
      blocks: [
        {
          id: '5.3-sum',
          type: 'richText',
          data: {
            heading: 'أنجزت دروس الوحدة الأولى بالكامل!',
            calloutStyle: 'summary',
            body: 'بـ `while True + try / except + break` بقيت تكتب برامج متينة ما تقعش قدام أي إدخال غلط. وبانتهاء المحطة الخامسة تبقى أنهيت كل مفاهيم Python في الوحدة الأولى — جاهز لاختبار المحطة الخامسة (٤٠ سؤالًا) والانتقال للوحدة الثانية!',
          },
        },
        {
          id: '5.3-checklist',
          type: 'listBlock',
          data: {
            heading: 'قائمة المراجعة قبل اختبار الوحدة الأولى',
            mode: 'checkbox',
            items: [
              { id: 'chk1', text: 'أعد حل تحديات CodeLab المستقلة بنفسك دون الاعتماد على التلميح الأخير' },
              { id: 'chk2', text: 'راجع الفرق بين Parameters و Arguments، وبين return و print()' },
              { id: 'chk3', text: 'تتبّع متى يقع ValueError مقابل ZeroDivisionError في القسمة' },
              { id: 'chk4', text: 'تأكد من موضع break الصحيح داخل try وليس داخل except' },
            ],
          },
        },
      ],
    },
  ],
  summary: 'بناء حلقة التحقق وإعادة المحاولة (while True + try/except + break) واستخدامها داخل الدوال.',
  additionalSources: [
    {
      id: 'nb-5-3-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'الجمع بين الحلقة اللانهائية while True ومعالجة الاستثناءات try/except ينشئ برامج قوية تتحمل أخطاء المستخدمين.',
      bullets: [
        'while True: تكرر الطلب تلقائيًا عند حدوث خطأ.',
        'break توضع في نهاية try للخروج فور إدخال قيمة سليمة.',
        'وضع try/except داخل الدوال يجعل الكود أكثر احترافية.',
      ],
    },
    {
      id: 'nb-5-3-audio',
      type: 'audio',
      title: 'بودكاست سريع: سر تحالف while True مع درع try / except وتذكرة break',
      src: '/media/podcast-5-3.mp3',
      durationSec: 86,
      transcript:
        'يا صاحبي، عمرك شفت مكنة ATM لما تدخّل رقم سري غلط تقوم قالعة الشاشة وطارداك في الشارع؟! أكيد لأ!\n' +
        'بتفضل مستنياك تدخّل الرقم الصح بهدوء.. السر ورا الحركة دي هو تحالف عملاق بين حاجتين: حلقة while True مع درع try و except!\n' +
        'الحلقة بتفضل تلف ومستعدة، والدرع بيصطاد أي إدخال بايظ ويعيد السؤال للمستخدم بلطافة..\n' +
        'وأول ما يكتب رقم صح ومحترم، السطر الأخير بيضرب أمر break زي تذكرة خروج VIP ويكمل باقي البرنامج بأمان! ده بالظبط سر الكود المتين اللي بيخدم الناس صح في العالم الحقيقي!',
    },
    {
      id: 'nb-5-3-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-5-3-1',
          question: 'ليه حطينا break جوه try مش جوه except؟',
          answer: 'لأننا عايزين نخرج من الحلقة بس لما المستخدم يكتب قيمة صح في try؛ أما لو غلط ونطّ لـ except فالمفروض الحلقة تلف تاني وتديله فرصة جديدة!',
        },
        {
          id: 'faq-5-3-2',
          question: 'إزاي أدمج try / except مع الدوال من المحطة الرابعة؟',
          answer: 'بتحط كتلة try / except جوه تعريف الدالة def عشان الدالة نفسها تحمي العملية الحسابية وترجع نتيجة أو رسالة واضحة.',
        },
      ],
    },
    {
      id: 'nb-5-3-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية',
      root: {
        id: 'mm-5-3',
        label: 'حلقة إعادة المحاولة',
        children: [
          { id: 'mm-5-3-w', label: 'while True: استمرار الطلب' },
          { id: 'mm-5-3-t', label: 'try: محاولة التحويل + break عند النجاح' },
          { id: 'mm-5-3-e', label: 'except: رسالة خطأ وإعادة المحاولة' },
        ],
      },
    },
    {
      id: 'nb-5-3-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        { id: 'g53-1', termAr: 'حلقة التحقق وإعادة المحاولة', termEn: 'Validation Retry Loop', definition: 'استخدام while True مع try/except و break لإعادة طلب الإدخال حتى يصبح صحيحًا.' },
        { id: 'g53-2', termAr: 'الحلقة اللانهائية المحكومة', termEn: 'while True + break', definition: 'حلقة تستمر في العمل حتى يتحقق شرط نجاح ينفذ break للخروج.' },
      ],
    },
  ],
  sources: [
    { id: 's53-tb', kind: 'textbook', label: 'كتاب الوزارة — ICT الصف الثالث الإعدادي', detail: 'حلقة while True ومعالجة الأخطاء داخل الدوال', pages: 'ص 56–57' },
    { id: 's53-nb', kind: 'notebooklm', label: 'مصادر NotebookLM للدرس ٥.٣', detail: 'نمط التحقق اللانهائي وقائمة مراجعة الوحدة الأولى' },
  ],
  nextStep: {
    kind: 'stationQuiz',
    targetId: 'station-5',
    label: 'ابدأ اختبار المحطة الخامسة',
    description: 'اختبر إتقانك لمعالجة الأخطاء في ٤٠ سؤالًا رسميًا من الكتاب.',
  },
};
