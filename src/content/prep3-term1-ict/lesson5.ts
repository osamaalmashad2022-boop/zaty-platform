import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  ICT_SOURCE_TAG_MCQ_PREFIX,
  ICT_SOURCE_TAG_TF_PREFIX,
} from './constants';
import { ICT_U1_L5_FLASHCARDS } from './flashcards';

export const ICT_L5_RUBRIC_ACTIVITY: QuestionRubric = {
  questionId: 'ict-q-l5-s4-try-except',
  courseId: 'prep3-term1-ict',
  lessonId: 'ict-p3t1-u1-l5',
  sectionId: 'ict-p3t1-u1-l5-s4',
  prompt:
    'قارن بين خطأ `ValueError` وخطأ `ZeroDivisionError` مع توضيح ما يحدث عند إدخال `"0"` في `100 / int(input())`، ثم اذكر القاعدة الصحيحة لترتيب كتل `except` وموضع `break` في حلقة `while True`، واكتب مثالًا لدالة `safe_divide(a, b)` محمية بـ `try / except` وتعيد الناتج بـ `return`.',
  modelAnswer:
    '١. يحدث خطأ ValueError عندما تفشل دالة int() في تحويل نص غير رقمي مثل "ahmed" إلى عدد صحيح؛ بينما ينجح int("0") في تحويل النص إلى العدد 0 ثم يحدث خطأ ZeroDivisionError عند القسمة على الصفر في 100 / 0.\n٢. يجب كتابة كتل except المخصصة أولًا (مثل except ValueError: وexcept ZeroDivisionError:) قبل كتلة except: العامة، كما يوضع أمر break في نهاية كتلة try عند نجاح الإدخال فقط لا داخل except حتى يتمكن المتعلم من إعادة المحاولة في حلقة while True.\n٣. المثال الصحيح لدالة محمية بـ try / except:\ndef safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "Cannot divide by zero!"',
  requiredConcepts: [
    'تفسير سبب حدوث ValueError عند تمرير نص غير رقمي إلى int() مقابل ZeroDivisionError عند القسمة على صفر',
    'توضيح أن إدخال "0" يعبر int("0") بنجاح ويطلق ZeroDivisionError عند القسمة وليس ValueError',
    'تحديد الترتيب الصحيح لكتل except (المخصصة قبل العامة) وموضع break في نهاية try داخل حلقة while True',
    'كتابة دالة صحيحة safe_divide(a, b) تدمج def وreturn مع كتلة try وexcept ZeroDivisionError',
  ],
  acceptedFormulas: [
    'def safe_divide(a, b):',
    'try:',
    'return a / b',
    'except ZeroDivisionError:',
    'ValueError',
    'while True',
    'break',
  ],
  commonMisconceptions: [
    'الاعتقاد بأن إدخال النص "0" في int(input()) يطلق خطأ ValueError قبل القسمة',
    'وضع كتلة except: العامة قبل كتل except المحددة مثل except ValueError:',
    'وضع أمر break داخل كتلة except مما يُخرج البرنامج من الحلقة بعد أول خطأ',
  ],
  gradeLevel: 'prep3',
};

export const ICT_LESSON_5: LessonPack = {
  id: 'ict-p3t1-u1-l5',
  courseId: 'prep3-term1-ict',
  unitId: 'ict-p3t1-u1',
  order: 5,
  title: 'معالجة أخطاء مدخلات المستخدم في لغة Python',
  subtitle:
    'استكشاف أخطاء وقت التشغيل، الحماية بـ try / except، التمييز بين ValueError وZeroDivisionError، حلقات التحقق while True + break، وحماية الدوال',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'ict/u1/cover-l5.png',
  summary:
    'يتعلّم المتعلم سبب توقف البرامج المفاجئ عند إدخال المستخدم لبيانات غير متوقعة رغم سلامة قواعد كتابة الكود، ويستخدم كتلتَي try وexcept لالتقاط الأخطاء ومنع انهيار البرنامج وإظهار رسائل واضحة، ثم يميّز بين ValueError عند تحويل النصوص غير الرقمية بـ int() وZeroDivisionError عند القسمة على الصفر، ويطبّق نمط التحقق وإعادة المحاولة باستخدام while True وbreak، وصولًا إلى دمج معالجة الأخطاء داخل الدوال التي تعلّمها في الدرس الرابع.',
  objectives: [
    'يشرح سبب حدوث الأخطاء عند إدخال البيانات غير المتوقعة في لغة Python.',
    'يستخدم try وexcept لمعالجة أخطاء الإدخال والعمليات الحسابية وتخصيص رسائل مناسبة.',
    'يكتب برامج ودوال بسيطة لا تتوقف عند حدوث خطأ وتسمح بإعادة المحاولة حتى صحة الإدخال.',
  ],
  prevLessonId: 'ict-p3t1-u1-l4',
  nextLessonId: 'ict-p3t1-u2-l1',
  mediaAssets: [
    'ict/u1/cover-l5.png',
    'ict/u1/fig-try-except-flow.png',
    'ict/u1/fig-while-true-loop.png',
    'ict/u1/mindmap-l5.png',
    'ict/u1/infographic-l5.png',
    'ict/u1/summary-l5.mp3',
    'ict/u1/summary-l5.vtt',
    'ict/u1/video-l5.mp4',
    'ict/u1/video-l5.vtt',
  ],
  flashcards: ICT_U1_L5_FLASHCARDS,
  sections: [
    // =======================================================================
    // Section 1: Intro — لماذا تتوقف البرامج؟ وصياد الأخطاء (try / except)
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l5-s1',
      title: 'أولًا: لماذا تتوقف البرامج؟ وصياد الأخطاء (try / except)',
      kind: 'intro',
      tiles: [
        {
          id: 'ict-t-u1-l5-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس الخامس: معالجة أخطاء مدخلات المستخدم في لغة Python',
            subtitle: 'الوحدة الأولى: الذكاء الاصطناعي ولغات البرمجة (كتاب الوزارة ص ٥٣–٦٣)',
            badge: 'الدرس ٥ من ٥',
            durationMin: 25,
            image: 'ict/u1/cover-l5.png',
            body: 'تعلّمنا في الدروس السابقة استقبال المدخلات بـ `input()` وتحويلها بـ `int()` واستخدام الشروط والحلقات والدوال. لكن ماذا يحدث إذا طلب البرنامج عمرًا أو رقمًا فأدخل المستخدم كلمة مثل `"ahmed"`؟ بدلاً من أن يتوقف البرنامج فجأة برسالة خطأ معقدة، نتعلّم اليوم كيف نجعله ذكيًا وهادئًا باستخدام **`try` و`except`**!',
          },
        },
        {
          id: 'ict-t-u1-l5-s1-objectives',
          type: 'checklist',
          data: {
            heading: 'أهداف الدرس وتهيئة المعرفة السابقة (كتاب الوزارة ص ٥٤)',
            intro: 'بنهاية هذا الدرس ستكون قادرًا على تحقيق الأهداف التالية:',
            items: [
              {
                id: 'ict-l5-obj-1',
                text: 'شرح سبب حدوث الأخطاء عند إدخال المستخدم لبيانات غير متوقعة أثناء التشغيل.',
              },
              {
                id: 'ict-l5-obj-2',
                text: 'استخدام كتلتي try وexcept لمعالجة الأخطاء ومنع توقف البرنامج المفاجئ.',
              },
              {
                id: 'ict-l5-obj-3',
                text: 'كتابة برامج ودوال بسيطة تستمر في العمل وتطلب إعادة المحاولة عند الخطأ.',
              },
            ],
          },
        },
        {
          id: 'ict-t-u1-l5-s1-model',
          type: 'richText',
          data: {
            heading: 'النموذج الذهني: أخطاء الكتابة مقابل أخطاء وقت التشغيل (ص ٥٤–٥٥)',
            variant: 'callout',
            body: '١. **المشكلة (ص ٥٤–٥٥):**\nعندما نكتب `age = int(input("Enter your age: "))` يكون الكود سليمًا تمامًا من حيث قواعد اللغة (لا يوجد `SyntaxError`)؛ لكن إذا كتب المستخدم كلمة مثل `"ahmed"`، تعجز دالة `int()` عن تحويل الحروف إلى رقم، فيقع خطأ وقت التشغيل يُسمى **`ValueError`** ويتوقف البرنامج فورًا!\n\n`input → "ahmed" → int("ahmed") → خطأ (لا يمكن تحويل كلمة إلى رقم)`\n\n٢. **درع الحماية (`try` و`except` — ص ٥٥):**\n```python\ntry:\n    # الكود الذي قد يسبب خطأ\nexcept:\n    # ماذا نفعل إذا حدث خطأ\n```\n- **`try`:** جرّب تنفيذ الأسطر المحمية بداخلها (يمكن أن تحتوي على سطر واحد أو عدة أسطر).\n- **`except`:** لا تُنفّذ إطلاقًا إذا سارت `try` بسلام؛ وتعمل فقط عند وقوع خطأ داخل `try` لتعرض رسالة واضحة للمستخدم دون توقف البرنامج.\n- **قاعدة أساسية:** لا يجوز كتابة `except` وحدها دون `try` قبلها.',
          },
        },
        {
          id: 'ict-t-u1-l5-s1-sort',
          type: 'sortingBuckets',
          data: {
            prompt:
              'صنّف المواقف البرمجية التالية إلى «خطأ قواعد كتابة (SyntaxError)» أو «خطأ وقت التشغيل بسبب المدخلات/الحساب»:',
            buckets: [
              {
                id: 'syntax-err',
                label: 'خطأ قواعد كتابة (SyntaxError)',
                description: 'خلل في صياغة الأوامر أو الأقواس أو النقطتين قبل بدء التشغيل',
              },
              {
                id: 'runtime-err',
                label: 'خطأ وقت التشغيل (Runtime Error)',
                description: 'كود سليم نحويًا يتعثر أثناء التشغيل بسبب مدخل غير صالح أو قسمة على صفر',
              },
            ],
            items: [
              {
                id: 'l5-s1-sort-1',
                text: 'إدخال الكلمة "ahmed" داخل دالة int(input())',
                bucketId: 'runtime-err',
              },
              {
                id: 'l5-s1-sort-2',
                text: 'نسيان النقطتين : في نهاية سطر try أو except',
                bucketId: 'syntax-err',
              },
              {
                id: 'l5-s1-sort-3',
                text: 'قسمة العدد 10 على المدخل 0 في أثناء التشغيل',
                bucketId: 'runtime-err',
              },
              {
                id: 'l5-s1-sort-4',
                text: 'نسيان إغلاق القوس ) في السطر print("Error"',
                bucketId: 'syntax-err',
              },
              {
                id: 'l5-s1-sort-5',
                text: 'تمرير النص "hello" إلى int() عند طلب رقم',
                bucketId: 'runtime-err',
              },
              {
                id: 'l5-s1-sort-6',
                text: 'كتابة except: منفردة في البرنامج بدون try: قبلها',
                bucketId: 'syntax-err',
              },
            ],
            feedback: {
              correct:
                'تصنيف ممتاز يا متعلم! تميّز الآن بين أخطاء القواعد التي يكتشفها المفسر قبل التشغيل، وأخطاء وقت التشغيل التي نحميها بـ try / except.',
              incorrect:
                'تذكّر: نسيان النقطتين أو الأقواس أو كتابة except بلا try هي أخطاء قواعد (SyntaxError)، أما إدخال نصوص لـ int() أو القسمة على صفر فهي أخطاء وقت التشغيل.',
            },
          },
        },
        {
          id: 'ict-t-u1-l5-s1-cv-crash',
          type: 'codeView',
          data: {
            title: 'مثال الكتاب بدون معالجة أخطاء (ص ٥٤–٥٥): توقف البرنامج عند إدخال نص',
            code: '# بدون حماية try / except ينهار البرنامج عند تمرير نص غير رقمي\nage = int("ahmed")\nprint("Next year you will be:", age + 1)',
            runnable: false,
            highlightLines: [2],
            caption:
              'تنبيه: هذا المثال التوضيحي لا يُنفذ بنجاح عمدًا؛ لأن int("ahmed") تُطلق خطأ ValueError وتُوقف البرنامج فورًا لعدم وجود كتلة try / except.',
          },
        },
        {
          id: 'ict-t-u1-l5-s1-cv-try',
          type: 'codeView',
          data: {
            title: 'مثال ١ بالكتاب (ص ٥٥): حماية إدخال العمر باستخدام try و except',
            code: 'try:\n    age = int(input("Enter your age: "))\n    print("Next year you will be:", age + 1)\nexcept:\n    print("Please enter a valid number!")',
            runnable: true,
            highlightLines: [1, 2, 4, 5],
            caption:
              'إذا أدخل المستخدم رقمًا مثل 5 يطبع البرنامج Next year you will be: 6 ويتخطى except؛ وإذا أدخل نصًا ينتقل إلى except ويطبع رسالة لطيفة دون أن يتوقف.',
          },
        },
      ],
    },

    // =======================================================================
    // Section 2: Concept — تخصيص معالجة الأخطاء (ValueError مقابل ZeroDivisionError)
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l5-s2',
      title: 'ثانيًا: تخصيص معالجة الأخطاء (ValueError مقابل ZeroDivisionError)',
      kind: 'concept',
      tiles: [
        {
          id: 'ict-t-u1-l5-s2-model',
          type: 'richText',
          data: {
            heading: 'النموذج الذهني: المعالجة العامة مقابل تحديد نوع الخطأ بدقة (ص ٥٥–٥٦)',
            variant: 'callout',
            body: '١. **كتلة `except:` العامة (مثال ٢ — ص ٥٥–٥٦):**\nتعترض جميع أنواع الأخطاء داخل `try` وتعرض رسالة واحدة عامة (مثل `"Error! Invalid input or division by zero."`). لكنها لا تخبر المستخدم هل أخطأ في كتابة نص أم قسم على صفر!\n\n٢. **تخصيص أكثر من كتلة `except` (مثال ٣ — ص ٥٦):**\nيمكننا كتابة كتلة لكل نوع خطأ لتقديم رسالة دقيقة ومفيدة:\n- **`except ValueError:`** يُنفذ عند فشل تحويل القيمة (مثل إدخال `"ahmed"` إلى `int()`). انتبه: `int("50")` و`int("0")` نصوص رقمية صالحة لا تسبب `ValueError`!\n- **`except ZeroDivisionError:`** يُنفذ فقط عند القسمة على الصفر (مثل `10 / 0` أو إدخال `"0"` في برنامج يقسم على المدخل).\n\n٣. **قاعدة الترتيب الصارمة (مهم للامتحان!):**\nتُكتب الكتل المخصصة (`except ValueError:` و`except ZeroDivisionError:`) **أولًا**، وإذا أردنا كتلة `except:` عامة لالتقاط أي خطأ آخر فتُكتب **في النهاية فقط**.',
          },
        },
        {
          id: 'ict-t-u1-l5-s2-table',
          type: 'dataTable',
          data: {
            heading: 'جدول مقارنة أنواع الأخطاء الشائعة في الوحدة الأولى',
            caption: 'كيف تميّز كل خطأ وتتعامل معه بالطريقة المعتمدة في المنهج:',
            headers: ['نوع الخطأ', 'متى يحدث؟', 'مثال مباشر', 'طريقة المعالجة'],
            highlightColumn: 3,
            rows: [
              [
                'SyntaxError',
                'مخالفة قواعد كتابة Python قبل التشغيل',
                'نسيان : أو كتابة except بدون try',
                'مراجعة الكود وتصحيح الصياغة',
              ],
              [
                'ValueError',
                'تمرير نص غير رقمي إلى دالة int()',
                'int("ahmed") أو int("five")',
                'الحماية بـ try مع except ValueError:',
              ],
              [
                'ZeroDivisionError',
                'محاولة قسمة أي عدد على صفر',
                '10 / 0 أو القسمة على المدخل "0"',
                'الحماية بـ try مع except ZeroDivisionError:',
              ],
              [
                'NameError',
                'استخدام متغير غير معرّف أو محلي خارج دالة',
                'print(area) خارج الدالة',
                'تهيئة المتغير أو إرجاعه بـ return',
              ],
            ],
          },
        },
        {
          id: 'ict-t-u1-l5-s2-fig-try',
          type: 'imageTile',
          data: {
            src: 'ict/u1/fig-try-except-flow.png',
            alt: 'مخطط مسارات التنفيذ داخل try وexcept والتمييز بين ValueError وZeroDivisionError وقواعد الترتيب',
            caption: 'تتبّع الإدخالات الصالحة والنصية والصفرية داخل try / except، وقاعدة كتابة الكتل المخصصة قبل العامة (ص ٥٥–٥٨).',
            aspectRatio: '16/10',
            zoomable: true,
            kind: 'diagram',
          },
        },
        {
          id: 'ict-t-u1-l5-s2-cv-div-gen',
          type: 'codeView',
          data: {
            title: 'مثال ٢ بالكتاب (ص ٥٥–٥٦): التحقق من القسمة باستخدام except العامة',
            code: 'try:\n    num1 = int(input("Enter number 1: "))\n    num2 = int(input("Enter number 2: "))\n    result = num1 / num2\n    print("Result =", result)\nexcept:\n    print("Error! Invalid input or division by zero.")',
            runnable: true,
            highlightLines: [2, 3, 4, 6],
            caption:
              'تضم كتلة try هنا أربعة أسطر: قراءة رقمين ثم القسمة والطباعة؛ وأي خطأ في الإدخال أو القسمة على صفر ينتقل إلى except.',
          },
        },
        {
          id: 'ict-t-u1-l5-s2-cv-specific',
          type: 'codeView',
          data: {
            title: 'مثال ٣ بالكتاب (ص ٥٦): تخصيص رسالة لكل نوع خطأ',
            code: 'try:\n    num = int(input("Enter a number: "))\n    result = 10 / num\n    print(result)\nexcept ValueError:\n    print("Please enter numbers only!")\nexcept ZeroDivisionError:\n    print("You cannot divide by zero!")',
            runnable: true,
            highlightLines: [5, 7],
            caption:
              'الآن أصبح البرنامج أذكى: يميّز بين إدخال الحروف (ValueError) وبين القسمة على الصفر (ZeroDivisionError) برسالة مخصصة لكل حالة.',
          },
        },
        {
          id: 'ict-t-u1-l5-s2-po-valid',
          type: 'predictOutput',
          data: {
            title: 'توقّع المخرج (١): مسار النجاح عند إدخال رقم صحيح غير الصفر ("25")',
            prompt:
              'تتبّع تنفيذ الكود التالي في Python إذا أدخل المستخدم القيمة `"25"`، وتوقّع المخرج الدقيق:',
            code: 'try:\n    num = int(input("Enter: "))\n    result = 100 / num\n    print(result)\nexcept ValueError:\n    print("Please enter numbers only!")\nexcept ZeroDivisionError:\n    print("You cannot divide by zero!")',
            stdin: ['25'],
            runnable: true,
            expectedOutput: '4.0',
            options: [
              {
                id: 'po-s2v-a',
                text: '4.0',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! تتحول "25" إلى العدد 25 بنجاح، وناتج القسمة العادية 100 / 25 في Python هو 4.0، ويتجاهل البرنامج كتلتي except.',
              },
              {
                id: 'po-s2v-b',
                text: 'Please enter numbers only!',
                isCorrect: false,
                feedback:
                  'النص "25" يمثل عددًا صحيحًا صالحًا؛ لذا تنجح int("25") ولا يحدث ValueError.',
              },
              {
                id: 'po-s2v-c',
                text: 'You cannot divide by zero!',
                isCorrect: false,
                feedback:
                  'المقام يساوي 25 وليس صفرًا؛ لذا تتم القسمة بنجاح ولا يعمل except ZeroDivisionError.',
              },
              {
                id: 'po-s2v-d',
                text: '4.0 ثم Please enter numbers only!',
                isCorrect: false,
                feedback:
                  'لا تُنفذ كتل except إطلاقًا إذا انتهت كتلة try دون أخطاء.',
              },
            ],
            explanation:
              'عند إدخال "25" تنجح عملية التحويل والقسمة معًا ويُطبع 4.0 وتُتجاهل كتل except بالكامل.',
          },
        },
        {
          id: 'ict-t-u1-l5-s2-po-text',
          type: 'predictOutput',
          data: {
            title: 'توقّع المخرج (٢): إدخال كلمة نصية ("five") بدل رقم',
            prompt:
              'في الكود نفسه، ماذا يطبع البرنامج إذا أدخل المستخدم كلمة `"five"`؟',
            code: 'try:\n    num = int(input("Enter: "))\n    result = 100 / num\n    print(result)\nexcept ValueError:\n    print("Please enter numbers only!")\nexcept ZeroDivisionError:\n    print("You cannot divide by zero!")',
            stdin: ['five'],
            runnable: true,
            expectedOutput: 'Please enter numbers only!',
            options: [
              {
                id: 'po-s2t-a',
                text: 'Please enter numbers only!',
                isCorrect: true,
                feedback:
                  'توقّع دقيق يا متعلم! تفشل int("five") وتطلق ValueError قبل الوصول إلى سطر القسمة، فينتقل التنفيذ مباشرة إلى except ValueError.',
              },
              {
                id: 'po-s2t-b',
                text: 'You cannot divide by zero!',
                isCorrect: false,
                feedback:
                  'الخطأ حدث عند تحويل الكلمة "five" في int()، أي ValueError، ولم يصل البرنامج أصلًا إلى سطر القسمة.',
              },
              {
                id: 'po-s2t-c',
                text: 'خطأ ويتوقف البرنامج',
                isCorrect: false,
                feedback:
                  'البرنامج محمي بـ except ValueError؛ لذا لن يتوقف بل يطبع الرسالة المناسبة.',
              },
              {
                id: 'po-s2t-d',
                text: 'لا يطبع شيئًا',
                isCorrect: false,
                feedback:
                  'عند وقوع ValueError يقفز البرنامج فورًا إلى كتلة except ValueError وينفذ أمر print بداخلها.',
              },
            ],
            explanation:
              'تمرير نص غير رقمي مثل "five" إلى int() يطلق ValueError، فتتولّى كتلة except ValueError طباعة الرسالة المخصصة.',
          },
        },
        {
          id: 'ict-t-u1-l5-s2-po-zero',
          type: 'predictOutput',
          data: {
            title: 'توقّع المخرج (٣): فخ إدخال الصفر ("0") في عملية القسمة',
            prompt:
              'انتبه لهذا الفخ المتكرر في الامتحانات! إذا أدخل المستخدم `"0"` في الكود التالي، ماذا سيُطبع؟',
            code: 'try:\n    num = int(input("Enter: "))\n    result = 10 / num\n    print(result)\nexcept ValueError:\n    print("Please enter numbers only!")\nexcept ZeroDivisionError:\n    print("You cannot divide by zero!")',
            stdin: ['0'],
            runnable: true,
            expectedOutput: 'You cannot divide by zero!',
            options: [
              {
                id: 'po-s2z-a',
                text: 'You cannot divide by zero!',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! لم تنخدع! النص "0" يتحوّل بنجاح إلى العدد 0 عبر int("0")، ثم عند تنفيذ 10 / 0 يقع ZeroDivisionError!',
              },
              {
                id: 'po-s2z-b',
                text: 'Please enter numbers only!',
                isCorrect: false,
                feedback:
                  'فخ شائع! "0" رقم صحيح صالح في int("0") ولا يسبب ValueError؛ المشكلة تقع في السطر التالي عند القسمة 10 / 0.',
              },
              {
                id: 'po-s2z-c',
                text: '0',
                isCorrect: false,
                feedback:
                  'القسمة على صفر غير ممكنة رياضيًا وتطلق استثناء ZeroDivisionError.',
              },
              {
                id: 'po-s2z-d',
                text: '10',
                isCorrect: false,
                feedback:
                  'عند حدوث خطأ في السطر الثالث ينتقل التنفيذ إلى except ZeroDivisionError ولا يطبع 10.',
              },
            ],
            explanation:
              'تنجح int("0") في تحويل النص إلى 0، ثم يُطلق السطر result = 10 / num خطأ ZeroDivisionError فيُنفذ الفرع المخصص له.',
          },
        },
        {
          id: 'ict-t-u1-l5-s2-sb-order',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'اصطد خطأ ترتيب كتل except قبل التشغيل',
            prompt:
              'أراد المبرمج معالجة إدخال النص غير الرقمي والقسمة على الصفر برسالتين مختلفتين، لكنه وضع `except:` العامة في السطر ٤ قبل `except ZeroDivisionError:` مما يسبب خطأ قواعد كتابة (`SyntaxError`)! اضغط على السطر الخاطئ وأصلحه:',
            code: 'try:\n    num = int(input("Enter a number: "))\n    print(10 / num)\nexcept:\n    print("Please enter numbers only!")\nexcept ZeroDivisionError:\n    print("Cannot divide by zero!")',
            bugLine: 4,
            fixedLine: 'except ValueError:',
            lineFeedback: {
              1: 'السطر ١ سليم: بداية كتلة try صحيحة.',
              2: 'السطر ٢ سليم: تحويل المدخل عبر int(input(...)) صحيح.',
              3: 'السطر ٣ سليم: حساب وطباعة 10 / num صحيح داخل try.',
              6: 'السطر ٦ سليم: تخصيص except ZeroDivisionError: صحيح متى سبقته كتل مخصصة أو خلا مما يلتهم كل الأخطاء قبله.',
            },
            fixExplanation:
              'وضع except: العامة قبل except ZeroDivisionError: يلتقط كل الأخطاء مبكرًا ويمنعه Python بـ SyntaxError! التصحيح هو تخصيص السطر ٤ لالتقاط أخطاء التحويل أولًا: except ValueError:',
          },
        },
        {
          id: 'ict-t-u1-l5-s2-trap',
          type: 'interactiveSim',
          data: {
            mode: 'trapDetector',
            scene: 'aiChat',
            title: 'صائد الخدع: فخاخ الامتحان في try / except وأنواع الأخطاء',
            prompt:
              'افحص الادعاءات البرمجية الخمسة التالية، واضغط على العبارات الخاطئة لكشف الفخاخ الثلاثة الشائعة:',
            cardTitle: 'تدقيق شيفرات معالجة الأخطاء (ص ٥٥–٦٣)',
            cardSubtitle: 'هل تفرّق بين الاستخدام الصحيح والفخاخ الامتحانية؟',
            cardBody:
              'بعض العبارات تبدو مقنعة لكنها تخفي خطأً فادحًا في ترتيب except أو سبب ValueError أو عمل try. اكشف الفخاخ الثلاثة!',
            items: [
              {
                id: 'l5-trap-zero-val',
                label: 'إدخال "0" في السطر result = 10 / int(input()) يُطلق خطأ ValueError',
                detail: 'تدّعي العبارة أن الصفر يسبب فشل دالة int().',
                isTrap: true,
                trapTag: 'فخ إدخال الصفر',
                clueAr:
                  'أحسنت في كشف الفخ! دالة int("0") تنجح وتُرجع 0، والخطأ الذي يقع بعدها عند 10 / 0 هو ZeroDivisionError وليس ValueError.',
              },
              {
                id: 'l5-safe-multi-lines',
                label: 'يمكن أن تحتوي كتلة try على عدة أسطر برمجية مترابطة وليست مقيدة بسطر واحد',
                detail: 'مثل قراءة num1 وnum2 وحساب القسمة وطباعة الناتج داخل نفس try.',
                isTrap: false,
                clueAr:
                  'هذه عبارة سليمة تمامًا! كما رأينا في مثال ٢ ومثال ٣ بالكتاب (ص ٥٥–٥٦)، تضم try عدة أسطر برمجية.',
              },
              {
                id: 'l5-trap-bare-first',
                label: 'وضع except: العامة قبل except ValueError: يجعل الكود أكثر دقة في رسائل الخطأ',
                detail: 'تزعم أن الترتيب بين الكتلة العامة والكتلة المخصصة لا يهم.',
                isTrap: true,
                trapTag: 'فخ ترتيب except',
                clueAr:
                  'فخ امتحاني خطير! كتابة except: العامة قبل الكتل المخصصة تسبب SyntaxError في Python؛ يجب وضع الكتل المخصصة أولًا.',
              },
              {
                id: 'l5-safe-int-str',
                label: 'تنفيذ int("123") ينجح ويعيد العدد الصحيح 123 دون إطلاق ValueError',
                detail: 'النص يتكون بالكامل من أرقام صالحة للتحويل.',
                isTrap: false,
                clueAr:
                  'عبارة صحيحة! عند استخدام int() يحدث خطأ ValueError عند تمرير نص لا يمثل عددًا صحيحًا مثل "abc"، أما "123" فتتحول بنجاح إلى 123 (ص ٥٨).',
              },
              {
                id: 'l5-trap-except-always',
                label: 'كتلة except تُنفذ دائمًا في كل تشغيل، ويمكن كتابتها وحدها دون try',
                detail: 'تدّعي أن البرنامج يدخل إلى except حتى مع المدخلات الصحيحة.',
                isTrap: true,
                trapTag: 'فخ تشغيل except',
                clueAr:
                  'كشفت الفخ بذكاء! كتلة except لا تُنفذ إلا عند حدوث خطأ داخل try، ولا يمكن استخدامها إطلاقًا بدون try قبلها (ص ٥٧).',
              },
            ],
            completionNote:
              'أبدعت يا متعلم! تمكّنت من كشف جميع الفخاخ الثلاثة وإثبات فهمك الدقيق لقواعد try / except.',
          },
        },
      ],
    },

    // =======================================================================
    // Section 3: Concept — حلقة إعادة المحاولة (while True + try/except + break)
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l5-s3',
      title: 'ثالثًا: حلقة التحقق وإعادة المحاولة (while True + try / except + break)',
      kind: 'concept',
      tiles: [
        {
          id: 'ict-t-u1-l5-s3-model',
          type: 'richText',
          data: {
            heading: 'النموذج الذهني: كيف نُعيد طلب الإدخال حتى يصبح صحيحًا؟ (ص ٥٦–٥٧)',
            variant: 'callout',
            body: 'في الأمثلة السابقة عرض البرنامج رسالة الخطأ وانتهى فورًا. لكن البرنامج الاحترافي يعطي المستخدم فرصة لإعادة المحاولة حتى يُدخل قيمة صحيحة!\n\n**آلية عمل نمط `while True` + `try / except` + `break`:**\n١. تفتح حلقة **`while True:`** تكرارًا مستمرًا لطلب الإدخال.\n٢. داخل **`try:`** نقرأ القيمة ونحوّلها؛ فإذا نجح التحويل تُنفّذ جملة **`break`** في نهاية `try` فتكسر الحلقة وتُخرج البرنامج فورًا.\n٣. إذا أخطأ المستخدم، يقفز التنفيذ من سطر الخطأ مباشرة إلى **`except:`** متجاوزًا `break`، فيطبع رسالة التنبيه ثم تعود `while True:` لطلب الإدخال من جديد.\n\n**تحذير مهم:**\n- وضع `break` داخل `except:` خطأ منطقي يُخرج الحلقة بعد أول خطأ ويمنع إعادة المحاولة.\n- نسيان `break` داخل `try:` يوقع البرنامج في حلقة لانهائية لا تتوقف حتى بعد إدخال رقم صحيح!',
          },
        },
        {
          id: 'ict-t-u1-l5-s3-fig-while',
          type: 'imageTile',
          data: {
            src: 'ict/u1/fig-while-true-loop.png',
            alt: 'دورة حلقة التحقق while True مع try وexcept وموضع break الصحيح مع دالة safe_divide',
            caption: 'آلية حلقة التحقق وإعادة المحاولة: تنفيذ break عند نجاح try للخروج، أو القفز لـ except عند الخطأ لإعادة الطلب (ص ٥٦–٥٧).',
            aspectRatio: '16/10',
            zoomable: true,
            kind: 'diagram',
          },
        },
        {
          id: 'ict-t-u1-l5-s3-cv-retry',
          type: 'codeView',
          data: {
            title: 'مثال ٤ بالكتاب (ص ٥٦–٥٧): حلقة إعادة المحاولة باستخدام while True و break',
            code: 'while True:\n    try:\n        num = int(input("Enter a number: "))\n        print("You entered:", num)\n        break\n    except:\n        print("Invalid input! Try again.")',
            runnable: true,
            highlightLines: [1, 2, 5, 6],
            caption:
              'ما دام المستخدم يكتب نصًا غير رقمي يستمر البرنامج في طباعة Invalid input! Try again. ويطلب الإدخال من جديد؛ وفور إدخال رقم صحيح ينفذ break ويخرج بأمان.',
          },
        },
        {
          id: 'ict-t-u1-l5-s3-po-retry',
          type: 'predictOutput',
          data: {
            title: 'توقّع المخرج: تتبع حلقة while True مع محاولة خاطئة ثم محاولة صحيحة (ص ٦١)',
            prompt:
              'تتبّع تنفيذ مثال الكتاب التالي خطوة بخطوة إذا أدخل المستخدم `"hello"` في المرة الأولى ثم `"5"` في المرة الثانية:',
            code: 'while True:\n    try:\n        num = int(input("Enter: "))\n        print("You entered:", num)\n        break\n    except:\n        print("Invalid! Try again.")',
            stdin: ['hello', '5'],
            runnable: true,
            expectedOutput: 'Invalid! Try again.\nYou entered: 5',
            options: [
              {
                id: 'po-s3-a',
                text: 'Invalid! Try again. ثم You entered: 5 ويتوقف',
                expectedOutput: 'Invalid! Try again.\nYou entered: 5',
                isCorrect: true,
                feedback:
                  'تتبع مثالي يا متعلم! تفشل "hello" فيطبع البرنامج Invalid! Try again. وتستمر الحلقة؛ وفي المرة الثانية ينجح الرقم 5 فيطبع You entered: 5 ثم ينفذ break ويتوقف.',
              },
              {
                id: 'po-s3-b',
                text: 'You entered: hello ثم يتوقف',
                isCorrect: false,
                feedback:
                  'الكلمة "hello" لا تمر من int() أصلًا، بل ترفع ValueError وتنتقل إلى except قبل سطر الطباعة.',
              },
              {
                id: 'po-s3-c',
                text: 'Invalid! Try again. ثم يتوقف فورًا',
                isCorrect: false,
                feedback:
                  'لا يتوقف البرنامج بعد except لأن break مكتوبة في نهاية try، ولذلك تطلب while True الإدخال للمرة الثانية.',
              },
              {
                id: 'po-s3-d',
                text: 'يتوقف البرنامج بخطأ غير معالج عند إدخال hello',
                isCorrect: false,
                feedback:
                  'وجود try وexcept يعترض الخطأ داخل الحلقة دون أن ينهار البرنامج.',
              },
            ],
            explanation:
              'تنتقل المحاولة الأولى ("hello") إلى except لطباعة Invalid! Try again.، ثم تعود الحلقة لقراءة "5" فتطبع You entered: 5 وتخرج عبر break.',
          },
        },
        {
          id: 'ict-t-u1-l5-s3-sb-break',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'اصطد خطأ الحلقة التي لا تتوقف عند نجاح الإدخال',
            prompt:
              'كتب مبرمج حلقة `while True` لطلب عدد صحيح، لكنه طبع `"Done"` في السطر ٥ داخل `try:` ونسي كتابة أمر الخروج `break`، فأصبح البرنامج يعيد الطلب للأبد حتى عند إدخال رقم صحيح! اضغط على السطر الخاطئ وأصلحه بـ `break`:',
            code: 'while True:\n    try:\n        num = int(input("Enter: "))\n        print("Valid:", num)\n        print("Done")\n    except ValueError:\n        print("Try again")',
            bugLine: 5,
            fixedLine: '        break',
            lineFeedback: {
              1: 'السطر ١ سليم: فتح حلقة while True: لتكرار الطلب صحيح.',
              2: 'السطر ٢ سليم: وضع كتلة try: داخل الحلقة صحيح.',
              3: 'السطر ٣ سليم: قراءة وتحويل الرقم بـ int(input()) صحيح.',
              4: 'السطر ٤ سليم: طباعة الرقم الصالح قبل إنهاء الحلقة صحيح.',
              6: 'السطر ٦ سليم: اعتراض ValueError عند إدخال نص غير رقمي صحيح.',
              7: 'السطر ٧ سليم: طباعة رسالة إعادة المحاولة عند وقوع خطأ.',
            },
            cleanLineFeedback:
              'هذا السطر سليم؛ ابحث عن السطر الذي لم ينهِ حلقة while True بعد نجاح الإدخال.',
            fixExplanation:
              'طباعة "Done" وحدها لا توقف حلقة while True، فتستمر الحلقة في طلب الإدخال حتى بعد النجاح! يجب استبدال السطر ٥ بأمر الخروج مع الحفاظ على الإزاحة (٨ مسافات):         break',
          },
        },
        {
          id: 'ict-t-u1-l5-s3-cl-fill',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'تدريب موجّه (١): إكمال معالجة القسمة على صفر (fillLine)',
            prompt:
              'أكمل موضع `___` في الشيفرة التالية لالتقاط خطأ القسمة على صفر وتخصيص رسالة `"Cannot divide by zero"` له:',
            starterCode:
              'try:\n    n = int(input())\n    print(100 / n)\nexcept ValueError:\n    print("Not a number")\n___:\n    print("Cannot divide by zero")',
            solutionCode:
              'try:\n    n = int(input())\n    print(100 / n)\nexcept ValueError:\n    print("Not a number")\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")',
            checks: [
              {
                id: 'ict-c-l5-s3-fill-1',
                label: 'إدخال 4 يطبع 25.0',
                stdin: ['4'],
                expectedOutputRegex: '^25\\.0$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l5-s3-fill-2',
                label: 'إدخال نص abc يطبع Not a number',
                stdin: ['abc'],
                expectedOutputRegex: '^Not a number$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l5-s3-fill-3',
                label: 'إدخال 0 يطبع Cannot divide by zero',
                stdin: ['0'],
                expectedOutputRegex: '^Cannot divide by zero$',
                fullStdout: true,
              },
            ],
            hint: 'استبدل ___ بعبارة except الخاصة بخطأ القسمة على الصفر مع مراعاة كتابة الحروف الكبيرة بدقة.',
            hints: [
              'الخطأ الأول ValueError مُعالج بالفعل؛ المطلوب معالجة خطأ القسمة على صفر قبل النقطتين :.',
              'في Python يُكتب اسم خطأ القسمة على صفر بصيغة ZeroDivisionError.',
              'استبدل ___ بالسطر: except ZeroDivisionError',
            ],
            quickChips: [
              'except ZeroDivisionError',
              'except ValueError',
              'except',
            ],
          },
        },
        {
          id: 'ict-t-u1-l5-s3-cl-scaff',
          type: 'codeLab',
          data: {
            mode: 'scaffolded',
            title: 'تدريب التجميع الموجّه (٢): بناء حلقة التحقق وإعادة المحاولة',
            prompt:
              'أكمل موضعي `___` داخل حلقة `while True` بحيث تخرج الحلقة فور نجاح تحويل العمر وطباعته، وتعترض خطأ `ValueError` لطباعة `"Try again"` وإعادة المحاولة:',
            starterCode:
              'while True:\n    try:\n        age = int(input())\n        print("Age:", age)\n        ___\n    ___:\n        print("Try again")',
            solutionCode:
              'while True:\n    try:\n        age = int(input())\n        print("Age:", age)\n        break\n    except ValueError:\n        print("Try again")',
            checks: [
              {
                id: 'ict-c-l5-s3-scaff-1',
                label: 'إدخال صحيح مباشر 20 يطبع Age: 20 ويتوقف',
                stdin: ['20'],
                expectedOutputRegex: '^Age: 20$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l5-s3-scaff-2',
                label: 'إدخال five ثم 15 يطبع Try again ثم Age: 15',
                stdin: ['five', '15'],
                expectedOutputRegex: '^Try again\\nAge: 15$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l5-s3-scaff-3',
                label: 'إدخالان خاطئان abc و xyz ثم 18 يطبع Try again مرتين ثم Age: 18',
                stdin: ['abc', 'xyz', '18'],
                expectedOutputRegex: '^Try again\\nTry again\\nAge: 18$',
                fullStdout: true,
              },
            ],
            hint: 'ضع أمر الخروج break في السطر الأول بعد print("Age:", age) داخل try، واكتب except ValueError في الموضع الثاني.',
            hints: [
              'يجب كسر الحلقة فور طباعة العمر الصالح داخل كتلة try حتى لا تتحول إلى حلقة لانهائية.',
              'السطر الأول المطلوب يتكون من كلمة مفتاحية واحدة هي break (بنفس إزاحة ٨ مسافات)، والسطر الثاني يعترض ValueError.',
              'استبدل الموضع الأول بـ break والموضع الثاني بـ except ValueError',
            ],
            quickChips: ['break', 'except ValueError', 'except'],
          },
        },
      ],
    },

    // =======================================================================
    // Section 4: Activity — دمج معالجة الأخطاء داخل الدوال والتطبيق العملي + Rubric
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l5-s4',
      title: 'رابعًا: دمج معالجة الأخطاء داخل الدوال والتطبيق العملي والتقييم',
      kind: 'activity',
      tiles: [
        {
          id: 'ict-t-u1-l5-s4-model',
          type: 'richText',
          data: {
            heading: 'النموذج الذهني: ربط الدوال (الدرس ٤) بمعالجة الأخطاء (الدرس ٥ — ص ٥٧)',
            variant: 'callout',
            body: 'يشير كتاب الوزارة في ختام الدرس (ص ٥٧) إلى إمكانية **دمج `try` و`except` داخل الدوال (`Functions`)** التي تعلّمناها في الدرس الرابع؛ وبذلك تصبح الدالة أكثر قوة واحترافية ولا ينهار البرنامج إذا مرّرنا لها قيمًا غير صالحة مثل `0` في المقام:\n\n- نعرّف الدالة بـ **`def`** كالمعتاد.\n- نضع العملية الحرجة (مثل `return a / b`) داخل كتلة **`try:`**.\n- نُعيد رسالة آمنة بـ **`return`** داخل **`except ZeroDivisionError:`** بدل أن يتوقف البرنامج.\n- وخارج الدالة نستخدم **`while True`** مع **`try / except ValueError`** لضمان قراءة أعداد صحيحة من المستخدم قبل تمريرها للدالة.',
          },
        },
        {
          id: 'ict-t-u1-l5-s4-cv-func',
          type: 'codeView',
          data: {
            title: 'مثال تطبيقي: دالة safe_divide(a, b) المحمية بـ try / except',
            code: 'def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "Cannot divide by zero!"\n\nprint(safe_divide(20, 4))\nprint(safe_divide(10, 0))',
            runnable: true,
            highlightLines: [2, 3, 4, 5],
            caption:
              'الاستدعاء الأول safe_divide(20, 4) يطبع 5.0؛ والاستدعاء الثاني safe_divide(10, 0) يعترض القسمة على صفر ويعيد الرسالة الآمنة دون توقف البرنامج.',
          },
        },
        {
          id: 'ict-t-u1-l5-s4-cl-free',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'مشروع تطبيقي حر: دالة القسمة الآمنة مع حلقة التحقق من المدخلات',
            prompt:
              'طبّق الربط بين الدرس الرابع والخامس (ص ٥٧): اكتب دالة باسم `safe_divide(a, b)` تستخدم `try` لإرجاع `a / b` بـ `return`، و`except ZeroDivisionError:` لإرجاع النص `"Zero Error"`. ثم استخدم حلقة `while True:` مع `try / except ValueError:` لقراءة عددين صحيحين `x = int(input())` و`y = int(input())` (وتطبع `"Numbers only"` عند خطأ الإدخال وتعيد المحاولة)، وعند نجاح الإدخال تنفذ `break` وتطبع `safe_divide(x, y)`.',
            starterCode:
              '# عرّف الدالة safe_divide(a, b) ثم اكتب حلقة while True لقراءة عددين صحيحين وطباعة ناتج القسمة الآمن\n',
            solutionCode:
              'def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "Zero Error"\n\nwhile True:\n    try:\n        x = int(input())\n        y = int(input())\n        break\n    except ValueError:\n        print("Numbers only")\n\nprint(safe_divide(x, y))',
            checks: [
              {
                id: 'ict-c-l5-s4-free-1',
                label: 'إدخال 8 ثم 4 يطبع 2.0',
                stdin: ['8', '4'],
                expectedOutputRegex: '^2\\.0$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l5-s4-free-2',
                label: 'إدخال 10 ثم 0 يطبع Zero Error دون انهيار',
                stdin: ['10', '0'],
                expectedOutputRegex: '^Zero Error$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l5-s4-free-3',
                label: 'إدخال abc ثم 12 ثم 3 يطبع Numbers only ثم 4.0',
                stdin: ['abc', '12', '3'],
                expectedOutputRegex: '^Numbers only\\n4\\.0$',
                fullStdout: true,
              },
            ],
            hint: 'عرّف def safe_divide(a, b): مع try / except ZeroDivisionError وreturn، ثم ضع قراءة x وy وbreak داخل try في حلقة while True مع except ValueError: print("Numbers only").',
            hints: [
              'ابدأ بتعريف الدالة: داخل try: اكتب return a / b، وداخل except ZeroDivisionError: اكتب return "Zero Error".',
              'بعد الدالة افتح while True: وبداخلها try: لقراءة x = int(input()) وy = int(input()) ثم break، وفي except ValueError: اطبع "Numbers only".',
              'بعد الخروج من الحلقة نفّذ print(safe_divide(x, y)). تأكد من مطابقة النصين "Zero Error" و"Numbers only" تمامًا.',
            ],
            quickChips: [
              'def safe_divide(a, b):',
              '    try:',
              '        return a / b',
              '    except ZeroDivisionError:',
              '        return "Zero Error"',
              'while True:',
              '        break',
              '    except ValueError:',
              '        print("Numbers only")',
            ],
          },
        },
        {
          id: 'ict-t-u1-l5-s4-match',
          type: 'matchingPairs',
          data: {
            prompt: 'صِل كل أداة أو خطأ من الدرس الخامس بوظيفته الدقيقة في لغة Python:',
            pairs: [
              {
                id: 'l5-m-1',
                left: 'try:',
                right: 'كتلة نضع بداخلها الكود الذي قد يسبب خطأ أثناء التشغيل',
              },
              {
                id: 'l5-m-2',
                left: 'except ValueError:',
                right: 'يعالج فشل تحويل نص غير رقمي مثل "ahmed" داخل int()',
              },
              {
                id: 'l5-m-3',
                left: 'except ZeroDivisionError:',
                right: 'يعالج محاولة القسمة على العدد 0 دون انهيار البرنامج',
              },
              {
                id: 'l5-m-4',
                left: 'while True + break',
                right: 'تكرار طلب الإدخال عند الخطأ والخروج فور نجاح الإدخال',
              },
              {
                id: 'l5-m-5',
                left: 'try/except داخل def',
                right: 'حماية الدوال من المدخلات غير المتوقعة لزيادة احترافيتها',
              },
            ],
            feedback: {
              correct:
                'ربط ممتاز يا متعلم! أصبحت تميّز بدقة بين كل أداة من أدوات معالجة الأخطاء.',
              incorrect:
                'راجع الفرق بين ValueError وZeroDivisionError، ودور break في كسر حلقة while True عند النجاح.',
            },
          },
        },
        {
          id: 'ict-t-u1-l5-s4-sa',
          type: 'shortAnswer',
          data: {
            questionId: 'ict-q-l5-s4-try-except',
            prompt:
              'قارن بين خطأ `ValueError` وخطأ `ZeroDivisionError` مع توضيح ما يحدث عند إدخال `"0"` في `100 / int(input())`، ثم اذكر القاعدة الصحيحة لترتيب كتل `except` وموضع `break` في حلقة `while True`، واكتب مثالًا لدالة `safe_divide(a, b)` محمية بـ `try / except` وتعيد الناتج بـ `return`.',
            placeholder:
              'اكتب الفرق بين ValueError وZeroDivisionError، وأثر إدخال "0"، وترتيب except وموضع break، ومثال safe_divide...',
            hint: 'وضّح أن ValueError يقع عند إدخال نص مثل "ahmed" لـ int()، وأن "0" ينجح في int("0") فيطلق ZeroDivisionError عند القسمة، وأن الكتل المخصصة تسبق except العامة، وأن break يوضع في نهاية try، ثم اكتب def safe_divide(a, b):.',
            quickChips: [
              'ValueError عند إدخال نص لـ int()',
              'إدخال "0" يطلق ZeroDivisionError عند القسمة',
              'الكتل المخصصة تسبق except العامة',
              'break في نهاية try داخل while True',
              'def safe_divide(a, b):',
              'try:',
              'return a / b',
              'except ZeroDivisionError:',
            ],
            modelAnswer:
              '١. يحدث خطأ ValueError عندما تفشل دالة int() في تحويل نص غير رقمي مثل "ahmed" إلى عدد صحيح؛ بينما ينجح int("0") في تحويل النص إلى العدد 0 ثم يحدث خطأ ZeroDivisionError عند القسمة على الصفر في 100 / 0.\n٢. يجب كتابة كتل except المخصصة أولًا (مثل except ValueError: وexcept ZeroDivisionError:) قبل كتلة except: العامة، كما يوضع أمر break في نهاية كتلة try عند نجاح الإدخال فقط لا داخل except حتى يتمكن المتعلم من إعادة المحاولة في حلقة while True.\n٣. المثال الصحيح لدالة محمية بـ try / except:\ndef safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "Cannot divide by zero!"',
            localKeywords: [
              'ValueError',
              'ZeroDivisionError',
              'نص',
              'القسمة',
              'break',
              'while True',
            ],
            localFormulaTokens: [
              'def safe_divide(a, b):',
              'try:',
              'except ZeroDivisionError:',
              'return',
            ],
          },
        },
      ],
    },

    // =======================================================================
    // Section 5: تدريبات الكتاب الكاملة (١): صواب أم خطأ (20 سؤالًا — ص ٥٧–٥٨)
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l5-s5',
      title: 'خامسًا: تدريبات الكتاب الكاملة (١): صواب أم خطأ (٢٠ سؤالًا)',
      kind: 'assessment',
      tiles: [
        {
          id: 'ict-t-u1-l5-s5-tf01',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٧)`,
            randomizeOptions: false,
            question:
              '١. عند إدخال المستخدم لنص بدلاً من رقم في `int(input())`، يظهر خطأ `ValueError`.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! دالة int() تعجز عن تحويل الحروف فتطلق خطأ ValueError (ص ٥٥).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ راجع مخطط ValueError عند إدخال "ahmed" إلى int() في ص ٥٥.',
              },
            ],
            explanation:
              'إدخال نص غير رقمي لدالة int(input()) يؤدي إلى إطلاق خطأ ValueError.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf02',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٧)`,
            randomizeOptions: false,
            question: '٢. الكلمة المفتاحية `try` تُستخدم لتجربة تنفيذ كود قد يسبب خطأ.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'صحيح! نضع الأوامر المعرضة للأخطاء داخل كتلة try: (ص ٥٥).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ فوظيفة try هي تجربة الكود الذي قد يسبب خطأ.',
              },
            ],
            explanation:
              'تُستخدم الكلمة المفتاحية try لاحتواء وتجربة الكود الذي قد ينتج عنه خطأ وقت التشغيل.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf03',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٧)`,
            randomizeOptions: false,
            question: '٣. الكود داخل `except` يُنفذ فقط إذا لم يحدث أي خطأ في `try`.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'بالعكس تمامًا! الكود داخل except لا يُنفذ إلا عند حدوث خطأ داخل try؛ وإذا لم يحدث خطأ يتم تجاهل except.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! كتلة except تعمل فقط عندما يقع خطأ داخل try، ولا تُنفذ عند نجاحها.',
              },
            ],
            explanation:
              'تُنفذ كتلة except فقط عند وقوع خطأ داخل كتلة try، بينما تُتجاهل إذا نُفذت try دون أخطاء.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf04',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٧)`,
            randomizeOptions: false,
            question: '٤. القسمة على صفر في بايثون تُنتج خطأ `ZeroDivisionError`.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'صحيح يا متعلم! مثل 10 / 0 التي تطلق ZeroDivisionError (ص ٥٦).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ القسمة على الصفر تنتج دائمًا خطأ ZeroDivisionError في Python.',
              },
            ],
            explanation: 'أي عملية قسمة على العدد 0 في Python تنتج خطأ ZeroDivisionError.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf05',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٧)`,
            randomizeOptions: false,
            question: '٥. `try` و `except` يُستخدمان لجعل البرنامج يتوقف عند حدوث خطأ.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'فخ شائع! الهدف من try وexcept هو منع توقف البرنامج وإظهار رسالة واضحة للمستخدم (ص ٥٥).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'أحسنت! نستخدم try وexcept لمنع انهيار البرنامج وتوقفه عند وقوع الخطأ لا لإيقافه.',
              },
            ],
            explanation:
              'تُستخدم try وexcept لمنع توقف البرنامج المفاجئ وعرض رسالة مناسبة بدلاً من الانهيار.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf06',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٧)`,
            randomizeOptions: false,
            question: '٦. يمكن استخدام `except` بدون `try` في نفس البرنامج.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'غير صحيح! كتلة except لا تعمل مستقلة؛ لا بد أن تسبقها كتلة try مرتبطة بها وإلا ظهر SyntaxError.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! لا يجوز كتابة except دون try تسبقها مباشرة.',
              },
            ],
            explanation:
              'لا يمكن استخدام except بدون try؛ فكتلة except تابعة دائمًا لكتلة try تسبقها.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf07',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٧)`,
            randomizeOptions: false,
            question: '٧. يمكن تحديد نوع الخطأ بعد `except` مثل: `except ValueError`.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'أحسنت! تمامًا مثل مثال ٣ في كتاب الوزارة ص ٥٦: except ValueError: وexcept ZeroDivisionError:.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ راجع مثال ٣ (تحديد نوع الخطأ) في ص ٥٦.',
              },
            ],
            explanation:
              'يدعم بايثون تحديد نوع الخطأ بعد except مثل except ValueError: لإظهار رسالة دقيقة.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf08',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٧)`,
            randomizeOptions: false,
            question: '٨. الكود `except:` بدون تحديد نوع الخطأ يُعالج جميع أنواع الأخطاء.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! كتلة except: العامة تعالج أي خطأ يقع داخل try برسالة موحدة (ص ٥٥–٥٦).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ الصيغة except: بدون اسم خطأ تلتقط جميع أنواع الأخطاء داخل try.',
              },
            ],
            explanation:
              'استخدام except: دون تحديد نوع الخطأ يعالج مختلف الأخطاء المحتملة داخل try برسالة واحدة.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf09',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٧)`,
            randomizeOptions: false,
            question:
              '٩. استخدام `while True` مع `try` و `except` يتيح للمستخدم إعادة المحاولة حتى إدخال قيمة صحيحة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'ممتاز! هذا هو نمط التحقق وإعادة المحاولة في مثال ٤ بالكتاب ص ٥٦–٥٧.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ فحلقة while True تعيد طلب الإدخال كلما حدث خطأ في try.',
              },
            ],
            explanation:
              'الجمع بين while True وtry / except يعيد طلب الإدخال حتى ينجح المستخدم في كتابة قيمة صحيحة.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf10',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٨)`,
            randomizeOptions: false,
            question: '١٠. `break` داخل `try` يُوقف الحلقة `while` عند نجاح الإدخال.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'صحيح جدًا يا متعلم! عند نجاح int(input()) لا يقع خطأ، فيصل التنفيذ إلى break وتخرج الحلقة (ص ٥٧).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ جملة break في نهاية try تكسر حلقة while True بمجرد نجاح الإدخال.',
              },
            ],
            explanation:
              'عند نجاح التحويل داخل try يتواصل التنفيذ إلى break التي توقف الحلقة التكرارية while فورًا.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf11',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٨)`,
            randomizeOptions: false,
            question: '١١. البرنامج يتوقف تلقائياً عند حدوث خطأ إذا لم نستخدم `try` و `except`.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'صحيح! دون حماية try وexcept يتوقف البرنامج مباشرة ويعرض رسالة الخطأ الافتراضية (ص ٥٤).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ الأخطاء غير المعالجة توقف تشغيل البرنامج فورًا.',
              },
            ],
            explanation:
              'عند غياب try وexcept يتوقف البرنامج تلقائيًا بمجرد وقوع خطأ وقت التشغيل.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf12',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٨)`,
            randomizeOptions: false,
            question: '١٢. `ValueError` يحدث فقط عند القسمة على صفر.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'انتبه! القسمة على صفر تنتج ZeroDivisionError، أما ValueError فيحدث عند فشل تحويل قيمة مثل تمرير نص لـ int().',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! الخطأ الخاص بالقسمة على صفر هو ZeroDivisionError وليس ValueError.',
              },
            ],
            explanation:
              'القسمة على صفر تُطلق ZeroDivisionError، بينما ValueError يحدث عند تمرير قيمة غير صالحة مثل نص لـ int().',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf13',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٨)`,
            randomizeOptions: false,
            question: '١٣. يمكن استخدام `try` و `except` داخل الدوال (Functions).',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'ممتاز! هذا ما أكده كتاب الوزارة في ص ٥٧ لجعل الدوال أكثر قوة واحترافية.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ يمكن تضمين try وexcept داخل أي دالة لحمايتها من المدخلات غير المتوقعة.',
              },
            ],
            explanation:
              'يمكن استخدام كتلتي try وexcept داخل الدوال لتعزيز قوتها ومنع توقفها عند المدخلات الخاطئة.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf14',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٨)`,
            randomizeOptions: false,
            question:
              '١٤. الكود التالي صحيح: `try: print (100/)except: print("Error"(`',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'غير صحيح! الكود مليء بأخطاء قواعد الكتابة: قسمة ناقصة 100/ بلا مقام، وقوس مفتوح غير مغلق ( في print("Error"(، ودمج try: وexcept: في سطر واحد دون سطر جديد وإزاحة.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! الكود خاطئ نحويًا لغياب المقسوم عليه بعد / وعدم إغلاق القوس ) وعدم فصل try وexcept بأسطر وإزاحة سليمة.',
              },
            ],
            explanation:
              'الكود غير صحيح لوجود أخطاء تركيبية: تعبير القسمة الناقص 100/، والقوس غير المغلق، وكتابة try وexcept في سطر واحد.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf15',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٨)`,
            randomizeOptions: false,
            question: '١٥. `ZeroDivisionError` يحدث عند إدخال المستخدم لكلمة بدلاً من رقم.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'خطأ! إدخال كلمة بدل رقم في int() يسبب ValueError؛ أما ZeroDivisionError فيحدث عند القسمة على 0 فقط.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! إدخال كلمة بدل رقم ينتج ValueError، بينما ZeroDivisionError خاص بالقسمة على الصفر.',
              },
            ],
            explanation:
              'إدخال نص غير رقمي يطلق ValueError، بينما ZeroDivisionError يطلق عند القسمة على صفر.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf16',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٨)`,
            randomizeOptions: false,
            question: '١٦. الرسالة داخل `except` تُعرض للمستخدم بدلاً من رسالة الخطأ الافتراضية.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'صحيح! بدل رسالة الخطأ المعقدة باللون الأحمر يظهر للمستخدم نص واضح مثل "Please enter a valid number!" (ص ٥٥).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ كتلة except تمنع ظهور رسالة الخطأ الافتراضية وتعرض الرسالة البديلة للمستخدم.',
              },
            ],
            explanation:
              'عند التقاط الخطأ في except تُعرض رسالتنا الودية للمستخدم بدل رسالة الخطأ الافتراضية الموقفة للبرنامج.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf17',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٨)`,
            randomizeOptions: false,
            question: '١٧. الكود `int("123")` يُنتج خطأ `ValueError`.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'فخ شائع! النص "123" يحتوي على أرقام صالحة فقط، لذا تحوّله int("123") بنجاح إلى العدد الصحيح 123 دون أي خطأ.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! "123" نص رقمي سليم يُحول إلى 123 بلا أخطاء؛ وإنما يقع ValueError مع مثل int("abc").',
              },
            ],
            explanation:
              'النص "123" يمثل رقمًا صالحًا، فتعيد int("123") القيمة 123 بنجاح دون حدوث ValueError.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf18',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٨)`,
            randomizeOptions: false,
            question:
              '١٨. يمكن معالجة أكثر من نوع خطأ في نفس الكتلة `try` باستخدام `except` متعددة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'صحيح جدًا! كما في مثال ٣ ص ٥٦ حيث استخدمنا except ValueError: ثم except ZeroDivisionError:.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ يمكن إلحاق أكثر من كتلة except مخصصة لكتلة try واحدة.',
              },
            ],
            explanation:
              'يمكن كتابة عدة كتل except متتابعة بعد try واحدة لمعالجة أنواع مختلفة من الأخطاء.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf19',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٨)`,
            randomizeOptions: false,
            question: '١٩. `try` يجب أن يحتوي على سطر واحد فقط من الكود.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'غير صحيح! انظر مثال ٢ بالكتاب ص ٥٦: احتوت try على ٤ أسطر كاملة (قراءة رقمين وحساب القسمة والطباعة).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! تستطيع كتلة try أن تضم سطرًا واحدًا أو عدة أسطر برمجية مترابطة.',
              },
            ],
            explanation:
              'لا يشترط في كتلة try أن تقتصر على سطر واحد؛ بل يمكنها ضم أي عدد من الأسطر المعرضة للخطأ.',
          },
        },
        {
          id: 'ict-t-u1-l5-s5-tf20',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٥٨)`,
            randomizeOptions: false,
            question:
              '٢٠. استخدام `try` و `except` يجعل البرنامج أكثر ذكاءً ويُعطي رسائل واضحة للمستخدم.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! هذا هو الهدف الأساسي الذي انطلق منه الدرس الخامس في ص ٥٤–٥٦.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback:
                  'العبارة صحيحة؛ معالجة الأخطاء تجعل البرنامج ذكيًا ومرنًا وواضح الرسائل للمستخدم.',
              },
            ],
            explanation:
              'تمنح كتل try وexcept البرنامج ذكاءً في تجنب التوقف وتقديم رسائل توجيهية واضحة للمستخدم.',
          },
        },
      ],
    },

    // =======================================================================
    // Section 6: تدريبات الكتاب الكاملة (٢): اختيار من متعدد (20 سؤالًا — ص ٥٨–٦٣)
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l5-s6',
      title: 'سادسًا: تدريبات الكتاب الكاملة (٢): اختيار من متعدد (٢٠ سؤالًا)',
      kind: 'assessment',
      tiles: [
        {
          id: 'ict-t-u1-l5-s6-mcq01',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٨)`,
            question:
              '١. ما هو الخطأ الذي يظهر عند إدخال المستخدم لكلمة بدلاً من رقم في `int(input())`؟',
            options: [
              {
                id: 'opt-a',
                text: '`TypeError`',
                isCorrect: false,
                feedback: 'TypeError يحدث عند عدم توافق نوعي بيانات (مثل جمع نص ورقم)، لا في تحويل int("abc").',
              },
              {
                id: 'opt-b',
                text: '`NameError`',
                isCorrect: false,
                feedback: 'NameError يقع عند استخدام اسم متغير أو دالة غير معرّف.',
              },
              {
                id: 'opt-c',
                text: '`ValueError`',
                isCorrect: true,
                feedback:
                  'إجابة صحيحة يا متعلم! تعجز دالة int() عن تحويل الكلمة إلى رقم فتطلق ValueError (ص ٥٥).',
              },
              {
                id: 'opt-d',
                text: '`SyntaxError`',
                isCorrect: false,
                feedback: 'SyntaxError خطأ في قواعد كتابة الكود نفسه قبل بدء التشغيل.',
              },
            ],
            explanation: 'إدخال نص غير رقمي إلى int(input()) ينتج عنه خطأ ValueError.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq02',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٨)`,
            question: '٢. ما هي الكلمتان المفتاحيتان المستخدمتان لمعالجة الأخطاء في بايثون؟',
            options: [
              {
                id: 'opt-a',
                text: '`if` و `else`',
                isCorrect: false,
                feedback: 'تُستخدم if وelse للتفرع الشرطي وليس لاصطياد الاستثناءات.',
              },
              {
                id: 'opt-b',
                text: '`for` و `while`',
                isCorrect: false,
                feedback: 'تُستخدم for وwhile لإنشاء الحلقات التكرارية.',
              },
              {
                id: 'opt-c',
                text: '`try` و `except`',
                isCorrect: true,
                feedback: 'ممتاز يا متعلم! نضع الكود داخل try ونعالج الخطأ داخل except.',
              },
              {
                id: 'opt-d',
                text: '`def` و `return`',
                isCorrect: false,
                feedback: 'تُستخدم def وreturn لتعريف الدوال وإرجاع القيم.',
              },
            ],
            explanation: 'الكلمتان المفتاحيتان المخصصتان لمعالجة الأخطاء في Python هما try وexcept.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq03',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٨–٥٩)`,
            question: '٣. ما هو الهدف الرئيسي من استخدام `try` و `except`؟',
            options: [
              {
                id: 'opt-a',
                text: 'تسريع تنفيذ البرنامج',
                isCorrect: false,
                feedback: 'لا تهدف try وexcept لتسريع الكود، بل لحماية البرنامج من الانهيار.',
              },
              {
                id: 'opt-b',
                text: 'منع توقف البرنامج عند حدوث خطأ وإعطاء رسالة مناسبة',
                isCorrect: true,
                feedback:
                  'صحيح جدًا يا متعلم! تلتقط try / except الخطأ وتعرض رسالة واضحة دون توقف البرنامج.',
              },
              {
                id: 'opt-c',
                text: 'إنشاء متغيرات جديدة',
                isCorrect: false,
                feedback: 'إنشاء المتغيرات يتم بالإسناد = ولا علاقة له بمعالجة الأخطاء.',
              },
              {
                id: 'opt-d',
                text: 'تكرار الكود عدة مرات',
                isCorrect: false,
                feedback: 'التكرار وظيفة الحلقات (for وwhile) وليس وظيفة try / except.',
              },
            ],
            explanation:
              'الهدف الرئيسي من try وexcept هو منع توقف البرنامج عند حدوث خطأ وإظهار رسالة مناسبة للمستخدم.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq04',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٩)`,
            question: '٤. أي من الأخطاء التالية يحدث عند القسمة على صفر؟',
            options: [
              {
                id: 'opt-a',
                text: '`ValueError`',
                isCorrect: false,
                feedback: 'ValueError يحدث عند فشل تحويل قيمة غير مناسبة مثل نص في int().',
              },
              {
                id: 'opt-b',
                text: '`TypeError`',
                isCorrect: false,
                feedback: 'TypeError ينتج عن تعارض أنواع البيانات في عملية واحدة.',
              },
              {
                id: 'opt-c',
                text: '`ZeroDivisionError`',
                isCorrect: true,
                feedback: 'أحسنت يا متعلم! القسمة على صفر تطلق خطأ ZeroDivisionError.',
              },
              {
                id: 'opt-d',
                text: '`IndexError`',
                isCorrect: false,
                feedback: 'IndexError يقع عند تجاوز حدود الفهرسة في نص أو قائمة.',
              },
            ],
            explanation: 'القسمة على صفر في لغة Python تطلق خطأ ZeroDivisionError.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq05',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٩)`,
            question: '٥. ما الصيغة الصحيحة لاستخدام `try` و `except`؟',
            options: [
              {
                id: 'opt-a',
                text: '`except: ... try: ...`',
                isCorrect: false,
                feedback: 'لا يمكن وضع except قبل try أبدًا؛ المحاولة try تأتي أولًا ثم المعالجة except.',
              },
              {
                id: 'opt-b',
                text: '`try: ... except: ...`',
                isCorrect: true,
                feedback: 'صحيح يا متعلم! نبدأ بـ try: متبوعة بالكود، ثم except: متبوعة بالمعالجة.',
              },
              {
                id: 'opt-c',
                text: '`try: ... else: ...`',
                isCorrect: false,
                feedback: 'لا تكفي try وحدها مع else دون وجود كتلة except لالتقاط الخطأ.',
              },
              {
                id: 'opt-d',
                text: '`if try: ... except: ...`',
                isCorrect: false,
                feedback: 'لا تسبق كلمة if كتلة try: في بناء معالجة الاستثناءات.',
              },
            ],
            explanation: 'الصيغة القياسية في Python هي بدء الكتلة بـ try: ثم إلحاقها بـ except:.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq06',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٩)`,
            question:
              '٦. ما النتيجة المتوقعة للكود التالي؟\n`try:`\n`    num = int("abc")`\n`except:`\n`    print("Error!")`',
            options: [
              {
                id: 'opt-a',
                text: '`abc`',
                isCorrect: false,
                feedback: 'لا يوجد أمر يطبع المتغير num أو النص "abc" أصلًا، كما أن التحويل يفشل.',
              },
              {
                id: 'opt-b',
                text: 'لا يطبع شيئًا',
                isCorrect: false,
                feedback: 'عند فشل int("abc") ينتقل البرنامج لـ except ويطبع الرسالة بداخلها.',
              },
              {
                id: 'opt-c',
                text: '`Error!`',
                isCorrect: true,
                feedback: 'ممتاز يا متعلم! تطلق int("abc") خطأ فينتقل التنفيذ إلى except ويطبع Error!.',
              },
              {
                id: 'opt-d',
                text: 'خطأ ويتوقف البرنامج',
                isCorrect: false,
                feedback: 'وجود كتلة except يمنع توقف البرنامج ويعرض "Error!" بدل الانهيار.',
              },
            ],
            explanation: 'يفشل تحويل "abc" بـ int() فيدخل البرنامج كتلة except ويطبع Error! دون توقف.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq07',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٥٩)`,
            question:
              '٧. في الكود التالي، متى يُنفذ الكود داخل `except`؟\n`try:`\n`    age = int(input("Enter age: "))`\n`except:`\n`    print("Invalid input!")`',
            options: [
              {
                id: 'opt-a',
                text: 'دائمًا عند تشغيل البرنامج',
                isCorrect: false,
                feedback: 'إذا أدخل المستخدم رقمًا صحيحًا فلا يعمل الكود داخل except إطلاقًا.',
              },
              {
                id: 'opt-b',
                text: 'فقط عند إدخال رقم صحيح',
                isCorrect: false,
                feedback: 'عند إدخال رقم صحيح تنجح try ويتجاوز البرنامج كتلة except.',
              },
              {
                id: 'opt-c',
                text: 'عند إدخال المستخدم لبيانات غير صحيحة',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! عند إدخال نص غير رقمي تفشل int() فينتقل البرنامج إلى except.',
              },
              {
                id: 'opt-d',
                text: 'عند إدخال رقم أكبر من 100',
                isCorrect: false,
                feedback: 'الرقم 150 مثلًا عدد صحيح صالح في int() ولا يسبب خطأ هنا.',
              },
            ],
            explanation: 'تُنفذ كتلة except فقط إذا أدخل المستخدم بيانات غير صالحة للتحويل إلى int.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq08',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦٠)`,
            question:
              '٨. ما النتيجة المتوقعة للكود التالي؟\n`try:`\n`    result = 10 / 0`\n`    print(result)`\n`except:`\n`    print("Cannot divide!")`',
            options: [
              {
                id: 'opt-a',
                text: '`0`',
                isCorrect: false,
                feedback: 'القسمة على صفر تسبب خطأ في السطر الأول داخل try قبل الوصول إلى print(result).',
              },
              {
                id: 'opt-b',
                text: '`10`',
                isCorrect: false,
                feedback: 'لا يتم إرجاع البسط عند القسمة على الصفر بل يقع ZeroDivisionError.',
              },
              {
                id: 'opt-c',
                text: '`Cannot divide!`',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! ينتقل التنفيذ من 10 / 0 إلى except فيطبع Cannot divide!.',
              },
              {
                id: 'opt-d',
                text: '`result = 10`',
                isCorrect: false,
                feedback: 'هذا نص تعليمة إسناد غير موجودة ولا يُطبع.',
              },
            ],
            explanation: 'العملية 10 / 0 تُطلق ZeroDivisionError فتعمل كتلة except وتطبع Cannot divide!.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq09',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦٠)`,
            question: '٩. أي من الكود التالي يُعالج نوعين مختلفين من الأخطاء بشكل منفصل؟',
            options: [
              {
                id: 'opt-a',
                text: '`try: ... except: ...`',
                isCorrect: false,
                feedback: 'هذه الصيغة تعالج كل الأخطاء معًا بكتلة واحدة عامة دون فصل.',
              },
              {
                id: 'opt-b',
                text: '`try: ... except Error: ...`',
                isCorrect: false,
                feedback: 'هذه تعالج نوعًا واحدًا افتراضيًا ولا تفصل بين نوعين مختلفين.',
              },
              {
                id: 'opt-c',
                text: '`try: ... except ValueError: ... except ZeroDivisionError: ...`',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! تخصيص كتلة لـ ValueError وأخرى لـ ZeroDivisionError يعالج كل خطأ على حدة.',
              },
              {
                id: 'opt-d',
                text: '`try: ... finally: ...`',
                isCorrect: false,
                feedback: 'finally لا تميّز بين أنواع الأخطاء المنفصلة ولا تحل محل كتل except المخصصة.',
              },
            ],
            explanation:
              'لفصل معالجة نوعين من الأخطاء نكتب except محددة لكل نوع مثل except ValueError: ثم except ZeroDivisionError:.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq10',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦٠)`,
            question:
              '١٠. ما النتيجة المتوقعة للكود التالي؟\n`try:`\n`    num = int("50")`\n`    print(num * 2)`\n`except ValueError:`\n`    print("Wrong input!")`',
            options: [
              {
                id: 'opt-a',
                text: '`Wrong input!`',
                isCorrect: false,
                feedback: 'النص "50" رقمي صالح للتحويل عبر int("50") ولا يطلق ValueError.',
              },
              {
                id: 'opt-b',
                text: '`50`',
                isCorrect: false,
                feedback: 'السطر الثالث يضرب num في 2 قبل الطباعة: print(num * 2).',
              },
              {
                id: 'opt-c',
                text: '`100`',
                isCorrect: true,
                feedback: 'ممتاز يا متعلم! تتحول "50" إلى 50 ثم يُطبع 50 * 2 = 100 وتُتجاهل except.',
              },
              {
                id: 'opt-d',
                text: 'خطأ ويتوقف البرنامج',
                isCorrect: false,
                feedback: 'وظيفة int() هي تحويل النصوص الرقمية مثل "50" إلى أعداد صحيحة دون خطأ.',
              },
            ],
            explanation: 'تنجح int("50") وتعيد 50 ثم يطبع البرنامج ناتج 50 * 2 وهو 100.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq11',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦٠)`,
            question: '١١. ما الغرض من استخدام `while True` مع `try` و `except`؟',
            options: [
              {
                id: 'opt-a',
                text: 'تنفيذ الكود مرة واحدة فقط',
                isCorrect: false,
                feedback: 'التنفيذ لمرة واحدة لا يحتاج حلقة while True بل يكفي try / except فقط.',
              },
              {
                id: 'opt-b',
                text: 'إعادة طلب الإدخال من المستخدم حتى إدخال قيمة صحيحة',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! تكرر while True الطلب بعد كل خطأ حتى يدخل المستخدم قيمة صالحة.',
              },
              {
                id: 'opt-c',
                text: 'إيقاف البرنامج فورًا',
                isCorrect: false,
                feedback: 'على العكس، تهدف الحلقة لاستمرار البرنامج في العمل وإعادة المحاولة.',
              },
              {
                id: 'opt-d',
                text: 'تسريع تنفيذ البرنامج',
                isCorrect: false,
                feedback: 'الغرض هو التحقق من صحة المدخلات وإعادة طلبها عند الخطأ وليس التسريع.',
              },
            ],
            explanation:
              'نستخدم while True مع try وexcept لإعادة طلب الإدخال من المستخدم حتى يدخل قيمة صحيحة.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq12',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦١)`,
            question:
              '١٢. ما دور `break` في الكود التالي؟\n`while True:`\n`    try:`\n`        num = int(input("Enter number: "))`\n`        break`\n`    except:`\n`        print("Try again!")`',
            options: [
              {
                id: 'opt-a',
                text: 'إيقاف البرنامج بالكامل',
                isCorrect: false,
                feedback: 'جملة break تخرج من الحلقة التكرارية فقط، ليكمل البرنامج ما بعدها إن وُجد.',
              },
              {
                id: 'opt-b',
                text: 'الانتقال إلى except',
                isCorrect: false,
                feedback: 'الانتقال إلى except يحدث عند وقوع خطأ، أما break فتُنفذ عند نجاح السطر السابق لها.',
              },
              {
                id: 'opt-c',
                text: 'الخروج من الحلقة while عند نجاح الإدخال',
                isCorrect: true,
                feedback:
                  'دقيق تمامًا يا متعلم! عند نجاح int(input()) تنفذ break وتخرج من حلقة while.',
              },
              {
                id: 'opt-d',
                text: 'تكرار الحلقة مرة أخرى',
                isCorrect: false,
                feedback:
                  'تكرار الحلقة يحدث عند وقوع خطأ والانتقال إلى except أو عند غياب break، بينما break تنهي الحلقة فور نجاح الإدخال.',
              },
            ],
            explanation: 'تخرج جملة break من حلقة while True فور نجاح تحويل المدخل إلى عدد صحيح.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq13',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦١)`,
            question:
              '١٣. ما النتيجة المتوقعة للكود التالي إذا أدخل المستخدم `"hello"` ثم `5`؟\n`while True:`\n`    try:`\n`        num = int(input("Enter: "))`\n`        print("You entered:", num)`\n`        break`\n`    except:`\n`        print("Invalid! Try again.")`',
            options: [
              {
                id: 'opt-a',
                text: '`You entered: hello` ثم يتوقف',
                isCorrect: false,
                feedback: 'الكلمة "hello" تفشل في int() ولا تصل لسطر print("You entered:", num).',
              },
              {
                id: 'opt-b',
                text: '`Invalid! Try again.` ثم يتوقف',
                isCorrect: false,
                feedback: 'لا يتوقف البرنامج بعد except، بل تعود الحلقة وتطلب الإدخال الثاني "5".',
              },
              {
                id: 'opt-c',
                text: '`Invalid! Try again.` ثم `You entered: 5`',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! تطبع المحاولة الأولى Invalid! Try again. ثم تطبع المحاولة الثانية You entered: 5 وتخرج.',
              },
              {
                id: 'opt-d',
                text: 'يتوقف فورًا عند أول خطأ',
                isCorrect: false,
                feedback: 'كتلة try / except تحمي البرنامج من التوقف وتتيح المحاولة الثانية.',
              },
            ],
            explanation:
              'عند إدخال "hello" يُطبع Invalid! Try again. وتستمر الحلقة، ثم عند إدخال 5 يُطبع You entered: 5 وتخرج عبر break.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq14',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦١)`,
            question: '١٤. في برنامج القسمة، ما الأخطاء المحتملة التي يجب معالجتها؟',
            options: [
              {
                id: 'opt-a',
                text: 'خطأ في كتابة print فقط',
                isCorrect: false,
                feedback: 'أخطاء كتابة print أخطاء تركيبية يصححها المبرمج قبل التشغيل وليست أخطاء مدخلات.',
              },
              {
                id: 'opt-b',
                text: 'إدخال نص بدلاً من رقم، والقسمة على صفر',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! هما تحديدًا الخطآن اللذان درسهما الكتاب في مثال ٢ و٣ (ص ٥٦): ValueError وZeroDivisionError.',
              },
              {
                id: 'opt-c',
                text: 'خطأ في تهجئة المتغيرات فقط',
                isCorrect: false,
                feedback: 'تهجئة المتغيرات يصححها المبرمج في الكود قبل تسليمه للمستخدم.',
              },
              {
                id: 'opt-d',
                text: 'استخدام int بدلاً من str',
                isCorrect: false,
                feedback: 'نحن نحتاج int() للتحويل الحسابي، لكننا نحميها بـ try / except عند إدخال نص.',
              },
            ],
            explanation:
              'في برنامج القسمة يجب معالجة خطأ إدخال نص بدل رقم (ValueError) وخطأ القسمة على صفر (ZeroDivisionError).',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq15',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦٢)`,
            question:
              '١٥. ما النتيجة المتوقعة للكود التالي؟\n`try:`\n`    num1 = int("10")`\n`    num2 = int("2")`\n`    print(num1 / num2)`\n`except:`\n`    print("Error")`',
            options: [
              {
                id: 'opt-a',
                text: '`Error`',
                isCorrect: false,
                feedback: 'النصان "10" و"2" عددان صالحان والمقام 2 ليس صفرًا، لذا لا يحدث خطأ.',
              },
              {
                id: 'opt-b',
                text: '`5`',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! ناتج قسمة 10 على 2 هو 5 (وتظهر في Python 3 بصيغة 5.0)، ولا يُنفذ فرع except.',
              },
              {
                id: 'opt-c',
                text: '`102`',
                isCorrect: false,
                feedback: 'بفضل int() نُفّذت عملية قسمة حسابية لا دمج نصوص.',
              },
              {
                id: 'opt-d',
                text: '`20`',
                isCorrect: false,
                feedback: 'العملية هنا قسمة / وليست ضربًا *.',
              },
            ],
            explanation:
              'ينجح تحويل "10" إلى 10 و"2" إلى 2، وتكون نتيجة القسمة 10 / 2 هي 5 (أو 5.0 في Python 3).',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq16',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦٢)`,
            question: '١٦. أي من الكود التالي يُعطي رسالة مختلفة لكل نوع خطأ؟',
            options: [
              {
                id: 'opt-a',
                text: '`try: ... except: print("Error")`',
                isCorrect: false,
                feedback: 'هذا يعرض رسالة واحدة "Error" مهما اختلف نوع الخطأ.',
              },
              {
                id: 'opt-b',
                text: '`try: ... except ValueError: print("Numbers only!") except ZeroDivisionError: print("No zero!")`',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! فصل except ValueError عن except ZeroDivisionError يتيح رسالة مختلفة لكل حالة.',
              },
              {
                id: 'opt-c',
                text: '`try: ... print("Error")`',
                isCorrect: false,
                feedback: 'لا توجد كتلة except هنا أصلًا لإعطاء رسائل للأخطاء.',
              },
              {
                id: 'opt-d',
                text: '`if error: print("Error")`',
                isCorrect: false,
                feedback: 'هذه ليست صيغة معالجة الاستثناءات في Python.',
              },
            ],
            explanation:
              'إرفاق كتلة except محددة لكل نوع خطأ مثل ValueError وZeroDivisionError يتيح إظهار رسالة مختلفة لكل منهما.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq17',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦٢)`,
            question:
              '١٧. ما الخطأ في الكود التالي؟\n`try:`\n`    x = int(input("Enter:"))`\n`except ValueError:`\n`    print("Not a number!")`\n`except:`\n`    print("Error!")`',
            options: [
              {
                id: 'opt-a',
                text: 'لا يوجد خطأ، الكود صحيح',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! الكود سليم تمامًا؛ لأن except ValueError: المخصصة جاءت قبل except: العامة.',
              },
              {
                id: 'opt-b',
                text: '`except:` يجب أن يأتي قبل `except ValueError:`',
                isCorrect: false,
                feedback:
                  'بالعكس؛ في Python يجب وضع الكتل المخصصة أولًا ثم except: العامة في النهاية وإلا وقع SyntaxError.',
              },
              {
                id: 'opt-c',
                text: '`try:` يجب أن يحتوي على `else:`',
                isCorrect: false,
                feedback: 'وجود else بعد try ليس إلزاميًا، وتعمل try وexcept بدونه بشكل سليم.',
              },
              {
                id: 'opt-d',
                text: '`int(input())` غير صحيحة',
                isCorrect: false,
                feedback: 'الدالة int(input("Enter:")) هي الصيغة المعتمدة لقراءة رقم صحيح من المستخدم.',
              },
            ],
            explanation:
              'الكود صحيح تمامًا لأن الكتلة المخصصة except ValueError: تسبق كتلة except: العامة بالترتيب السليم.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq18',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦٣)`,
            question:
              '١٨. ما النتيجة المتوقعة للكود التالي إذا أدخل المستخدم `0`؟\n`try:`\n`    num = int(input("Enter: "))`\n`    result = 100 / num`\n`    print(result)`\n`except ValueError:`\n`    print("Enter numbers only!")`\n`except ZeroDivisionError:`\n`    print("Cannot divide by zero!")`',
            options: [
              {
                id: 'opt-a',
                text: '`100`',
                isCorrect: false,
                feedback: 'القسمة على صفر تسبب خطأً ولا ترجع الرقم 100.',
              },
              {
                id: 'opt-b',
                text: '`Enter numbers only!`',
                isCorrect: false,
                feedback: 'المدخل "0" يتحوّل بنجاح بـ int("0") إلى الرقم 0 فلا يقع ValueError.',
              },
              {
                id: 'opt-c',
                text: '`Cannot divide by zero!`',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! بعد نجاح int("0") تقع القسمة 100 / 0 فتستجيب كتلة except ZeroDivisionError.',
              },
              {
                id: 'opt-d',
                text: '`0`',
                isCorrect: false,
                feedback: 'القسمة على صفر لا تساوي صفرًا بل تطلق ZeroDivisionError.',
              },
            ],
            explanation:
              'إدخال "0" يعبر int() بنجاح إلى العدد 0 ثم يطلق ZeroDivisionError عند 100 / 0 فتُطبع Cannot divide by zero!.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq19',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦٣)`,
            question:
              '١٩. في الكود التالي، ما الرسالة التي تظهر إذا أدخل المستخدم `"abc"`؟\n`try:`\n`    age = int(input("Enter age: "))`\n`    print("Next year:", age + 1)`\n`except ValueError:`\n`    print("Please enter a valid number!")`\n`except:`\n`    print("Unknown error!")`',
            options: [
              {
                id: 'opt-a',
                text: '`Next year: abc1`',
                isCorrect: false,
                feedback: 'تتعثر int("abc") قبل تنفيذ سطر الجمع age + 1.',
              },
              {
                id: 'opt-b',
                text: '`Unknown error!`',
                isCorrect: false,
                feedback: 'بما أن except ValueError: محددة أولًا وتطابق الخطأ، فهي التي تُنفذ لا العامة.',
              },
              {
                id: 'opt-c',
                text: '`Please enter a valid number!`',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! فشل int("abc") يطلق ValueError فتلتقطه كتلة except ValueError وتطبع رسالتها.',
              },
              {
                id: 'opt-d',
                text: 'يتوقف البرنامج بدون رسالة',
                isCorrect: false,
                feedback: 'وجود كتلتي except يمنع توقف البرنامج ويطبع الرسالة المناسبة.',
              },
            ],
            explanation:
              'إدخال "abc" يسبب ValueError، فيلتقطه أول معالج مطابق (except ValueError) ويطبع Please enter a valid number!.',
          },
        },
        {
          id: 'ict-t-u1-l5-s6-mcq20',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٦٣)`,
            question:
              '٢٠. ما الفائدة الرئيسية من استخدام `try` و `except` داخل الدوال (Functions)؟',
            options: [
              {
                id: 'opt-a',
                text: 'جعل الدالة أبطأ',
                isCorrect: false,
                feedback: 'إضافة الحماية تزيد موثوقية الدالة وجودتها لا إبطاءها.',
              },
              {
                id: 'opt-b',
                text: 'إنشاء متغيرات عالمية',
                isCorrect: false,
                feedback: 'تظل المتغيرات داخل الدالة محلية النطاق حتى مع استخدام try / except.',
              },
              {
                id: 'opt-c',
                text: 'جعل الدالة أكثر قوة واحترافية وقادرة على التعامل مع مدخلات غير متوقعة',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! هذا هو الاستنتاج الختامي لكتاب الوزارة في ص ٥٧ و٦٣.',
              },
              {
                id: 'opt-d',
                text: 'إزالة الحاجة لاستخدام `return`',
                isCorrect: false,
                feedback: 'لا تزال الدالة تستخدم return لإعادة القيم والنتائج عند استدعائها.',
              },
            ],
            explanation:
              'دمج try وexcept داخل الدوال يجعلها أكثر قوة واحترافية وقدرة على التعامل مع المدخلات غير المتوقعة دون توقف.',
          },
        },
      ],
    },
    // =======================================================================
    // Section 7: Review Map, Infographic, Audio & Video Summary
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l5-s7',
      title: 'خريطة مراجعة ووسائط الدرس الخامس',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'ict-t-u1-l5-s7-mindmap',
          type: 'imageTile',
          data: {
            src: 'ict/u1/mindmap-l5.png',
            alt: 'الخريطة الذهنية للدرس الخامس: معالجة أخطاء مدخلات المستخدم في Python',
            caption: 'خريطة مراجعة الدرس الخامس: درع try / except، التمييز بين ValueError وZeroDivisionError، وحلقة while True + break.',
            aspectRatio: '16/10',
            zoomable: true,
            kind: 'mindmap',
            branches: [
              {
                id: 'ict-u1-l5-b1',
                title: 'أخطاء الكتابة مقابل التشغيل',
                badge: 'Syntax vs Runtime',
                tone: 'emerald',
                summary: 'الكود السليم نحويًا قد يتعثر أثناء التشغيل بسبب مدخل غير متوقع.',
                points: [
                  '`SyntaxError` خلل صياغة قبل التشغيل مثل نسيان `:`.',
                  'تمرير نص مثل `"ahmed"` لـ `int()` يسبب خطأ تشغيل.',
                ],
              },
              {
                id: 'ict-u1-l5-b2',
                title: 'درع الحماية try / except',
                badge: 'ص ٥٥',
                tone: 'teal',
                summary: 'التقاط الخطأ وعرض رسالة واضحة بدل توقف البرنامج المفاجئ.',
                points: [
                  'لا تُنفّذ `except` إطلاقًا إذا نجحت أوامر `try`.',
                  'قاعدة: لا يجوز كتابة `except` وحدها بدون `try` قبلها.',
                ],
              },
              {
                id: 'ict-u1-l5-b3',
                title: 'ValueError مقابل ZeroDivisionError',
                badge: 'فخ الصفر "0"',
                tone: 'amber',
                summary: 'تحديد نوع الخطأ بدقة يوجّه المستخدم برسالة واضحة.',
                points: [
                  '`ValueError`: عند فشل `int()` مع نص غير رقمي.',
                  '`"0"` ينجح في `int("0")` ثم يطلق `ZeroDivisionError` عند القسمة.',
                ],
                formulas: [
                  '`except ValueError:`',
                  '`except ZeroDivisionError:`',
                ],
              },
              {
                id: 'ict-u1-l5-b4',
                title: 'قاعدة ترتيب كتل except',
                badge: 'المخصص أولًا',
                tone: 'coral',
                summary: 'الكتل المخصصة تُكتب قبل `except:` العامة دائمًا.',
                points: [
                  'تُكتب `except ValueError:` و`ZeroDivisionError` أولًا.',
                  'وضع `except:` العامة قبل المخصصة يسبب `SyntaxError`.',
                ],
              },
              {
                id: 'ict-u1-l5-b5',
                title: 'حلقة التحقق while True',
                badge: 'while True + break',
                tone: 'emerald',
                summary: 'منح المتعلم فرصة إعادة المحاولة حتى يدخل قيمة سليمة.',
                points: [
                  'توضع `break` في نهاية `try:` للخروج عند النجاح فقط.',
                  'وضعها في `except` يمنع التكرار، ونسيانها يصنع حلقة لانهائية.',
                ],
                formulas: [
                  '`while True:`',
                  '`break`',
                ],
              },
              {
                id: 'ict-u1-l5-b6',
                title: 'دمج الحماية داخل الدوال',
                badge: 'def safe_divide',
                tone: 'teal',
                summary: 'بناء دوال قوية تجمع بين `def` و`return` و`try / except`.',
                points: [
                  'ترجع `safe_divide(a, b)` الناتج أو رسالة أمان بدون انهيار.',
                  'ختام الوحدة الأولى: برامج ذكية وآمنة وقابلة لإعادة الاستخدام.',
                ],
              },
            ],
          },
        },
        {
          id: 'ict-t-u1-l5-s7-infographic',
          type: 'imageTile',
          data: {
            src: 'ict/u1/infographic-l5.png',
            alt: 'إنفوجرافيك الدرس الخامس: معالجة أخطاء المدخلات وحلقة التحقق الآمنة',
            caption: 'إنفوجرافيك الدرس الخامس: جدول الأخطاء، قواعد ترتيب except، وحلقة التحقق while True + break ودمجها مع الدوال.',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'ict-t-u1-l5-s7-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'الملخص الصوتي للدرس الخامس: معالجة أخطاء مدخلات المستخدم',
            src: 'ict/u1/summary-l5.mp3',
            vttSrc: 'ict/u1/summary-l5.vtt',
            durationSec: 332,
            transcript:
              'يا متعلم، أهلًا بيك في رحلة غوص جديدة في تفاصيل Python. تخيل بنعمل برنامج بيسأل عن العمر، المفروض يتكتب رقم، بس اتكتب اسم زي أحمد؛ البرنامج بينهار وتطلع شاشة حمرا بتخض! مهمتنا النهاردة نفهم إزاي نحمي برامجنا من الانهيار ده ونخليها ذكية.\n' +
              'لما الكود يحاول يحول نص لرقم ويفشل، Python بيعمل رمي استثناء Throwing an Exception؛ ولو ما لقاش حد يتعامل معاه النظام بيفقد السيطرة والبرنامج بيكراش. الفكرة دي بتفكرني بشبكة الأمان بتاعة لاعب السيرك: كتل try و except. بنحط الكود الخطير جوه try، ولو حصل خطأ الشبكة except بتلحقنا وتطبع رسالة شيك والبرنامج يكمل عادي. يعني بنسحب السيطرة وقت الأزمات وننفذ الخطة البديلة. بس ليه ما نستخدمش except واحدة عامة تصطاد أي حاجة وخلاص؟ إيه الفرق بين ValueError و ZeroDivisionError؟\n' +
              'استخدام except عامة تصميم ضعيف؛ الدقة بتفرق! ValueError بيحصل لما البيانات نوعها غلط زي حروف مكان أرقام، أما ZeroDivisionError فمشكلة رياضية لو الكود قسم على صفر. تحديد الأخطاء بيخلي البرنامج يرد بوعي: لو ValueError يقول «برجاء إدخال أرقام فقط»، ولو ZeroDivisionError يقول «القسمة على صفر غير ممكنة». بس حتى مع الشبكة دي في تحدي تاني: بعد ما except تطبع الرسالة البرنامج بيكمل للي بعده أو يقفل وإحنا لسه ما أخدناش الإدخال الصح!\n' +
              'الحل هو دمج try و except جوه حلقة while True: بنطلب الإدخال في try، ولو سليم ننفذ break ونخرج بأمان؛ ولو غلط except تطبع رسالة الخطأ والحلقة تلف وتطلب الإدخال تاني بدون أي انهيار. الدورة دي مش بتتكسر إلا لما الإدخال يكون سليم ١٠٠٪؛ كده تحولنا من برنامج ضعيف بيعطل من كلمة لبرنامج احترافي ومرن ينقل الكود لمستوى الاحتراف الحقيقي. وقبل ما نختم يا متعلم فكر بره الصندوق: لو حلقة while True بتفضل تسأل لحد ما الإدخال يبقى صح، إيه اللي يحصل لو المستخدم زهق وعاوز يقفل البرنامج؟ إزاي نبرمج مخرج طوارئ آمن من الحلقة؟',
          },
        },
        {
          id: 'ict-t-u1-l5-s7-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'الشرح المرئي للدرس الخامس: تطبيقات بايثون المضادة للرصاص',
            src: 'ict/u1/video-l5.mp4',
            vttSrc: 'ict/u1/video-l5.vtt',
            poster: 'ict/u1/cover-l5.png',
            durationSec: 464,
            aspect: 'landscape',
            transcript:
              'يا أهلًا بكم في شرح تطبيقات بايثون المضادة للرصاص! أحيانًا الكود يشتغل مثاليًا على جهازنا لكنه ينهار بشاشة حمراء عند أول مستخدم؛ النهاردة هنتعلم نبني برامج تتوقع الأخطاء وتتعامل معها بسلاسة. لماذا ينهار التطبيق فجأة؟ لأننا نتوقع من المستخدم رقمًا مثل 20 فتحوّله int() إلى 20 ثم نضيف واحدًا ويطبع 21، لكن في الواقع قد يسرح المستخدم ويكتب اسمه «أحمد»، فتفشل دالة التحويل وينهار التطبيق فورًا.\n' +
              'خط الدفاع الأول هو درع كتل try و except: نضع الكود الذي قد يسبب خطأ داخل كتلة try، وإذا حدث خطأ يقفز بايثون فورًا إلى كتلة except كشبكة أمان تطبع رسالة واضحة مثل «لو سمحت أدخل رقمًا صحيحًا» وتمنع التوقف. لكن ماذا لو التزم المستخدم بإدخال رقم وحاول القسمة على صفر؟ الصفر رقم ممنوع تمامًا في المقام رياضيًا، ويسبب طوارئ من نوع مختلف تتطلب استجابة أذكى.\n' +
              'عشان كده نحدد الأعداء بالاسم: ValueError يظهر عند إدخال نص مثل «أحمد» بدلًا من رقم، بينما ZeroDivisionError ينتج عند محاولة القسمة على صفر مثل 10 / 0. بترتيب كتل except ValueError ثم except ZeroDivisionError، يرد الدرع بوعي: «أرقام فقط من فضلك» للنص، و«لا يمكن القسمة على صفر» عند الصفر. لكن مجرد منع الانهيار لا يكفي لو أغلق البرنامج بعد الرسالة وأصبح المستخدم عالقًا دون فرصة لتصحيح خطئه؛ هدفنا أن يظل البرنامج شغالًا.\n' +
              'الحل النهائي هو الحلقة التي لا تنكسر: نضع try و except داخل حلقة while True:، وعند نجاح الإدخال في try ننفذ break للخروج بأمان؛ أما عند الخطأ فتتولى except التنبيه وتعيد الحلقة الطلب بلا توقف، عكس الكود الهش الذي يغلق من أول غلطة. ولمنع تكرار هذا المنطق نغلف حلقة التحقق الآمنة داخل دالة احترافية نستدعيها في أي مشروع لتعود ببيانات موثوقة ١٠٠٪. الكود الجيد يعمل في ظروف مثالية، لكن الكود العظيم يتوقع أخطاء البشر. بامتلاك عقلية المبرمج المدافع، فكّر كيف يمكن اختبار حدود كودك وحماية تطبيقاتك دائمًا. شكرًا لكم وخلوا كودكم عظيم!',
          },
        },
      ],
    },
  ],
};
