import type { LessonPack } from '@/types/curriculum';

export const LESSON_11_1: LessonPack = {
  id: '11.1',
  stationId: 'station-11',
  unitId: 'unit-3',
  order: 1,
  title: 'فتح وقراءة الملفات النصية: دالة open() وأنماط القراءة',
  subtitle: 'كيف تجعل برنامج بايثون يقرأ البيانات المحفوظة على جهازك بذكاء وأمان',
  durationMin: 9,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'تستخدم دالة open() مع وضع القراءة \'r\' للوصول لمحتوى الملفات النصية.',
    'تفرّق بين قراءة كامل الملف دفعة واحدة بـ read() وقراءة سطر بسطر بـ readline().',
    'تتعرف على خطأ FileNotFoundError وأهمية إغلاق الملف بدالة close().',
  ],
  cards: [
    {
      id: '11.1-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '11.1-hero',
          type: 'heroHook',
          data: {
            title: 'قراءة الملفات في Python',
            durationMin: 9,
            stationLabel: 'المحطة ١١ · الدرس ١ من ٣',
            goal: 'تفتح أول ملف نصي في بايثون وتقرأ محتوياته بسلاسة وأمان.',
            hook: 'كل البرامج اللي كتبناها قبل كده كانت بتمسح بياناتها أول ما تقفل البرنامج! تخيل لو لعبة قفلت ومسحت سكورك ومستواك؟! هنا بييجي دور الملفات النصية (Files) عشان نخزن بياناتنا للأبد!',
            image: '/media/robot-siraj-puzzle.jpg',
            starterChallenge: {
              prompt: 'لو نفّذنا الكود: `f = open("scores.txt", "r")` وكان الملف `scores.txt` مش موجود على الكمبيوتر، إيه اللي هيحصل؟',
              options: [
                {
                  id: 'sc-err',
                  text: 'خطأ FileNotFoundError يوقف البرنامج',
                  isCorrect: true,
                  feedback: 'توقع في محله تمامًا! وضع القراءة "r" يشترط وجود الملف مسبقًا، وإلا فبايثون تعلن أن الملف غير موجود.',
                },
                {
                  id: 'sc-create',
                  text: 'بايثون هتنشئ الملف فاضي تلقائيًا بدون أخطاء',
                  isCorrect: false,
                  feedback: 'فخ شهير! وضع القراءة "r" لا ينشئ ملفات جديدة، بل يبحث عن ملف موجود فقط.',
                },
                {
                  id: 'sc-none',
                  text: 'هترجع قيمة None بهدوء',
                  isCorrect: false,
                  feedback: 'بايثون تطلق خطأ صريحًا FileNotFoundError لتنبهك أن المسار غير موجود.',
                },
              ],
              revealNote: 'القاعدة الذهبية: وضع القراءة "r" يتطلب وجود الملف مسبقًا، وإلا تطلق بايثون خطأ FileNotFoundError.',
            },
          },
        },
      ],
    },
    {
      id: '11.1-c2',
      title: 'مفهوم فتح وقراءة الملفات النصية',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '11.1-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'فيديو وايت بورد (١٢٩ ثانية): فتح وقراءة الملفات النصية وتفادي FileNotFoundError',
            src: '/media/video-11-1.mp4',
            vttSrc: '/media/caption-11-1.vtt',
            durationSec: 129,
            transcript:
              'عايز تقرأ ملف نصي في بايثون يا صاحبي؟ دالة open() هي المفتاح السحري والوضع الافتراضي بتاعها هو القراءة \'r\'.\n' +
              'لو الملف موجود، دالة read() هتجيبلك محتواه كله دفعة واحدة، أو readline() تقرأ سطر بسطر.\n' +
              'بس خلي بالك.. لو طلبت ملف مش موجود على القرص الصلب، البرنامج هيصرخ بـ FileNotFoundError!\n' +
              'وأهم نصيحة لمبرمج شاطر: متنساش تقفل الملف بـ close() عشان تفضي الرامات وتحمي موارد نظامك!',
          },
        },
        {
          id: '11.1-infographic',
          type: 'imageBlock',
          data: {
            src: '/media/infographic-11-1.png',
            alt: 'إنفوجرافيك فتح وقراءة الملفات النصية في بايثون ودوال open و read و readline وتفادي FileNotFoundError',
            caption: 'إنفوجرافيك تعليمي مولد من NotebookLM لأنماط قراءة الملفات النصية ومعالجة مسار الملف بأمان',
          },
        },
      ],
    },
    {
      id: '11.1-c2b',
      title: 'طرق القراءة: read() مقابل readline()',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '11.1-compare-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'كيف تقرأ محتويات الملف النصي؟',
            instruction: 'استعرض التبويبين لتعرف متى تقرأ الملف دفعة واحدة ومتى تقرأه سطرًا بسطر.',
            tabs: [
              {
                id: 'tab-read',
                label: 'الدالة read()',
                badge: 'قراءة شاملة دفعة واحدة',
                tone: 'emerald',
                body: 'تقرأ محتوى الملف كاملاً من أوله لآخره وترجعه كنص واحد كبير (String).',
                bullets: [
                  'ممتازة للملفات الصغيرة وسريعة القراءة.',
                  'ترجع نصًا واحدًا يضم جميع أسطر الملف من البداية للنهاية.',
                  'مثال: `content = f.read()`',
                  'تحذير: لو الملف ضخم جدًا قد تستهلك ذاكرة الجهاز!',
                ],
                code: 'f = open("story.txt", "r")\nall_text = f.read()\nprint(all_text)\nf.close()',
              },
              {
                id: 'tab-readline',
                label: 'الدالة readline()',
                badge: 'قراءة سطر بسطر',
                tone: 'coral',
                body: 'تقرأ سطرًا واحدًا فقط في كل مرة يُنادى عليها، وتنتقل تلقائيًا لبداية السطر التالي.',
                bullets: [
                  'مثالية لمعالجة الملفات الكبيرة وسجلات البيانات.',
                  'كل استدعاء يجلب السطر التالي حتى نهاية الملف.',
                  'مثال: `first_line = f.readline()`',
                  'عند وصولها لنهاية الملف ترجع نصًا فارغًا `""`.',
                ],
                code: 'f = open("users.txt", "r")\nline1 = f.readline()\nline2 = f.readline()\nf.close()',
              },
            ],
          },
        },
      ],
    },
    {
      id: '11.1-c3',
      title: 'مثال محلول: دورة فتح وقراءة وإغلاق ملف حقيقي',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '11.1-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: فتح ملف نصي وقراءته ثم إغلاقه',
            files: {
              'notes.txt': 'Python Files\nRead Mode',
            },
            hiddenPrefix: 'with open("notes.txt", "w") as _seed:\n    _seed.write("Python Files\\nRead Mode")',
            code: '# 1. نفتح الملف الموجود مسبقًا في وضع القراءة الافتراضي "r"\nf = open("notes.txt", "r")\n\n# 2. نقرأ كامل المحتوى بدالة read() ثم نغلقه بـ close()\ncontent = f.read()\nprint(content)\nf.close()',
            caption: 'لاحظ الترتيب المنهجي: فتح الملف بالوضع "r"، ثم القراءة بـ read()، ثم تحرير الموارد بـ close().',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '11.1-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '11.1-predict',
          type: 'predictOutput',
          data: {
            title: 'الفرق العملي بين read() و readline()',
            prompt: 'الملف `"story.txt"` موجود بالفعل ويحتوي على سطرين؛ ماذا سيطبع البرنامج عند استدعاء `readline()` مرة واحدة؟',
            files: {
              'story.txt': 'Line 1\nLine 2\n',
            },
            hiddenPrefix: 'with open("story.txt", "w") as _seed:\n    _seed.write("Line 1\\nLine 2\\n")',
            code: 'f = open("story.txt", "r")\nfirst = f.readline()\nprint(first)\nf.close()',
            runnable: true,
            expectedOutput: 'Line 1',
            options: [
              {
                id: 'p2',
                text: 'Line 1 ثم Line 2 معًا',
                isCorrect: false,
                feedback: 'قراءة كامل الملف دفعة واحدة هي وظيفة read()، أما readline() فتقرأ سطرًا واحدًا فقط.',
              },
              {
                id: 'p1',
                text: 'Line 1 فقط',
                isCorrect: true,
                feedback: 'توقّع دقيق! استدعاء readline() مرة واحدة يقرأ السطر الأول فقط ويتوقف عنده.',
              },
              {
                id: 'p3',
                text: 'Line 2 فقط',
                isCorrect: false,
                feedback: 'مؤشر القراءة يبدأ دائمًا من أول الملف، لذلك الاستدعاء الأول يجلب السطر الأول.',
              },
              {
                id: 'p4',
                text: 'FileNotFoundError',
                isCorrect: false,
                feedback: 'الملف "story.txt" موجود بالفعل في بيئة التمرين، لذلك فتحه بوضع القراءة "r" ينجح دون أخطاء.',
              },
            ],
            explanation: 'تقرأ الدالة readline() سطرًا واحدًا في كل استدعاء، وتبدأ من أول الملف فتُرجع "Line 1" فقط.',
          },
        },
      ],
    },
    {
      id: '11.1-c5',
      title: 'خلّي بالك! فخ FileNotFoundError ونسيان close()',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '11.1-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'فخ الامتحان: مسار ملف خاطئ أو نسيان إغلاق الملف',
            body: '• عند فتح ملف غير موجود في وضع القراءة `"r"` ينهار البرنامج فورًا بخطأ `FileNotFoundError`.\n• تأكد من مطابقة اسم الملف وامتداده بدقة (مثل `scores.txt` وليس `score.txt`)، وتذكر استدعاء `f.close()` دائمًا لتحرير الذاكرة.',
          },
        },
        {
          id: '11.1-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ FileNotFoundError',
            prompt: 'يوجد ملف محفوظ باسم `"scores.txt"`، لكن الكود التالي انهار بـ `FileNotFoundError` عند محاولة قراءته! اضغط على السطر الذي سبّب الخطأ:',
            codeLines: [
              'print("Reading scores.txt")',
              'f_read = open("score.txt", "r")',
              'content = f_read.read()',
              'print(content)',
              'f_read.close()',
            ],
            bugLine: 2,
            lineFeedback: {
              1: 'سطر الطباعة الأول سليم تمامًا ويعرض اسم الملف المطلوب قراءته.',
              2: 'اسم الملف هنا "score.txt" بدون حرف s، وهو غير موجود فيطلق خطأ FileNotFoundError!',
              3: 'دالة read() سليمة، لكنها لم تُنفّذ لأن السطر السابق توقف بخطأ عدم وجود الملف.',
              4: 'سطر الطباعة سليم، لكنه لم يُنفّذ بسبب توقف الكود عند فتح الملف.',
              5: 'استدعاء close() لإغلاق الملف خطوة صحيحة، لكنها لم تُنفّذ بعد الخطأ.',
            },
            fixedLine: 'f_read = open("scores.txt", "r")',
            fixExplanation: 'يجب أن يطابق اسم الملف في open(..., "r") الاسم الحقيقي المحفوظ على النظام ("scores.txt") حرفيًا.',
          },
        },
      ],
    },
    {
      id: '11.1-c6',
      title: 'تمرين موجّه · أكمل قراءة الملف بـ read()',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '11.1-fill',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'معمل قراءة كامل محتوى الملف النصي',
            prompt: 'الملف `"notes.txt"` موجود بالفعل ويحتوي على سطرين. أكمل مكان `___` بالدالة التي تقرأ كامل محتوى الملف دفعة واحدة، ثم اطبعه وأغلق الملف.',
            files: {
              'notes.txt': 'Python Files\nRead Mode',
            },
            hiddenPrefix: 'with open("notes.txt", "w") as _seed:\n    _seed.write("Python Files\\nRead Mode")',
            starterCode: 'f = open("notes.txt", "r")\ncontent = f.___()\nprint(content)\nf.close()',
            solutionCode: 'f = open("notes.txt", "r")\ncontent = f.read()\nprint(content)\nf.close()',
            quickChips: ['read', 'readline', 'open', 'close'],
            checks: [
              {
                id: 'chk-read-all',
                label: 'قراءة كامل محتوى notes.txt بنجاح',
                stdin: [],
                expectedOutputRegex: 'Python Files\\nRead Mode',
              },
            ],
            hint: 'الهدف: استدعاء الدالة التي تجلب كل محتويات الملف النصي دفعة واحدة في متغير نصي واحد.',
            hints: [
              'الهدف: استخراج السطرين معًا من الكائن f بعد فتحه في وضع القراءة "r".',
              'الدالة المطلوبة تتكون من أربع حروف وتعني "اقرأ" باللغة الإنجليزية دون إضافة كلمة line.',
              'استبدل ___ باسم الدالة read ثم شغّل الكود وتحقق من النتيجة.',
            ],
          },
        },
      ],
    },
    {
      id: '11.1-c6s',
      title: 'تجميع جزئي · رتّب دورة فتح الملف وقراءة سطر واحد وإغلاقه',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '11.1-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل تحدي `scores.txt` المستقل، رتّب خطوات دورة حياة قراءة السطر الأول من ملف ثم إغلاقه بأمان:',
            items: [
              { id: 's1', label: '`f = open("data.txt", "r")`' },
              { id: 's2', label: '`line1 = f.readline()`' },
              { id: 's3', label: '`print(line1)`' },
              { id: 's4', label: '`f.close()`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4'],
            feedback: {
              correct: 'ترتيب سليم! نفتح الملف بوضع `"r"` ثم نقرأ بـ `readline()` ونطبع، ولا نغلق الملف بـ `close()` إلا بعد انتهاء القراءة.',
              incorrect: 'تذكّر الدورة الصحيحة: فتح بـ `open()`، قراءة بـ `readline()`، طباعة السطر، ثم `f.close()` في النهاية.',
            },
          },
        },
      ],
    },
    {
      id: '11.1-c6b',
      title: 'جرّب بنفسك · قراءة السطر الأول فقط بـ readline()',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '11.1-codelab',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'تحدي open() لقراءة السطر الأول فقط',
            prompt: 'يوجد ملف محفوظ باسم `"scores.txt"` يحتوي على سطرين. افتحه بوضع القراءة `"r"`، واقرأ **السطر الأول فقط** باستخدام `readline()` واطبعه، ثم أغلق الملف بـ `close()`.',
            files: {
              'scores.txt': 'Math: 95\nScience: 90\n',
            },
            hiddenPrefix: 'with open("scores.txt", "w") as _seed:\n    _seed.write("Math: 95\\nScience: 90\\n")',
            starterCode: '# ١. افتح الملف "scores.txt" بوضع القراءة\n\n# ٢. اقرأ السطر الأول فقط واطبعه\n\n# ٣. أغلق الملف لتحرير الموارد\n',
            solutionCode: 'f = open("scores.txt", "r")\nfirst_line = f.readline()\nprint(first_line)\nf.close()',
            quickChips: ['f = open("scores.txt", "r")', 'f = open("scores.txt", "w")', 'print(f.readline())', 'print(f.read())', 'f.close()'],
            checks: [
              {
                id: 'chk-first-line',
                label: 'طباعة السطر الأول Math: 95 فقط',
                stdin: [],
                expectedOutputRegex: '^(?<![\\s\\S])Math: 95\\s*(?![\\s\\S]*\\S)',
              },
            ],
            hint: 'افتح الملف أولاً في متغير، ثم استدعِ دالة قراءة السطر الواحد عليه، ولا تنسَ الطباعة وإغلاق الملف.',
            hints: [
              'الهدف: فتح "scores.txt" بوضع "r" وجلب السطر الأول دون قراءة السطر الثاني.',
              'تذكر الفرق: دالة read() تطبع كل السطور، بينما readline() تطبع السطر الأول فقط.',
              'أنشئ المتغير f عبر open("scores.txt", "r") ثم اطبع f.readline() وأغلق الملف بدالة close().',
            ],
          },
        },
      ],
    },
    {
      id: '11.1-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '11.1-q1',
          type: 'quizQuestion',
          data: {
            question: 'ما الدالة التي تقرأ سطرًا واحدًا فقط في كل استدعاء من ملف نصي مفتوح بوضع القراءة؟',
            multiple: false,
            scored: false,
            options: [
              {
                id: 'a',
                text: 'f.read()',
                isCorrect: false,
                feedback: 'الدالة read() تقرأ كامل محتوى الملف دفعة واحدة وليس سطرًا واحدًا.',
              },
              {
                id: 'b',
                text: 'f.open()',
                isCorrect: false,
                feedback: 'الدالة open() تُستدعى مباشرة باسمها لفتح الملف قبل القراءة، وليست دالة لقراءة السطر.',
              },
              {
                id: 'c',
                text: 'f.readline()',
                isCorrect: true,
                feedback: 'ممتاز! دالة readline() تقرأ سطرًا واحدًا في كل استدعاء وتنتقل تلقائيًا للسطر التالي.',
              },
              {
                id: 'd',
                text: 'f.close()',
                isCorrect: false,
                feedback: 'الدالة close() تغلق الملف وتحرر موارده ولا تقرأ البيانات.',
              },
            ],
            explanation: 'تُستخدم f.readline() لقراءة سطر واحد في كل مرة وتحريك مؤشر القراءة إلى السطر التالي.',
          },
        },
      ],
    },
    {
      id: '11.1-c8',
      title: 'خلاصة الدرس وقاعدتك الذهبية',
      role: 'summary',
      blocks: [
        {
          id: '11.1-summary',
          type: 'richText',
          data: {
            heading: 'ثلاث حقائق جوهرية عن قراءة الملفات في بايثون',
            calloutStyle: 'summary',
            body: '١. **وضع القراءة الافتراضي (`"r"`):** هو الوضع المخصص للقراءة فقط، ويتطلب وجود الملف مسبقًا وإلا يحدث خطأ `FileNotFoundError`.\n\n٢. **الاختيار بين `read()` و `readline()`:** استخدم `read()` للملفات الصغيرة لتحصل على النص كاملاً، واستخدم `readline()` لقراءة سطر بسطر باحترافية.\n\n٣. **إغلاق الملف (`f.close()`):** تذكر دائمًا إغلاق الملف بعد فتحه لتحرير موارد الذاكرة، وفي الدرس القادم سنتعلم كيفية الكتابة والإلحاق داخل الملفات!',
          },
        },
      ],
    },
  ],
  summary: 'فتح وقراءة الملفات النصية في بايثون بدالة open() والفرق بين read() و readline() وخطأ FileNotFoundError.',
  additionalSources: [
    {
      id: 'nb-11-1-summary',
      type: 'summary',
      title: 'ملخص سريع للملفات النصية',
      content: 'الملفات النصية تحفظ البيانات على وسائط التخزين الدائمة وتُفتح بوضع القراءة "r".',
      bullets: [
        'وضع القراءة الافتراضي هو "r".',
        'دالة read() تقرأ الملف كاملاً، و readline() تقرأ سطرًا بسطر.',
        'غياب الملف عند الفتح بوضع "r" يطلق خطأ FileNotFoundError.',
      ],
    },
    {
      id: 'nb-11-1-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-11-1-1',
          question: 'ما الفرق التشغيلي الأساسي بين دالة read() ودالة readline()؟',
          answer: 'تقرأ دالة read() محتوى الملف كاملاً دفعة واحدة كنص كبير، بينما تقرأ دالة readline() سطرًا واحدًا فقط في كل استدعاء وتحرك المؤشر للسطر التالي.',
        },
        {
          id: 'faq-11-1-2',
          question: 'ما هو الوضع الافتراضي لدالة open() إذا لم نحدده صراحة؟',
          answer: 'الوضع الافتراضي لدالة open() هو وضع القراءة "r" (Read)، ويشترط وجود الملف مسبقًا وإلا ظهر FileNotFoundError.',
        },
      ],
    },
    {
      id: 'nb-11-1-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية للدرس',
      root: {
        id: 'mm-11-1',
        label: '١١.١ فتح وقراءة الملفات النصية (open / read / readline)',
        children: [
          { id: 'mm-11-1-open', label: 'دالة open(filename, mode) وتكون القراءة \'r\' هي الوضع الافتراضي' },
          { id: 'mm-11-1-read', label: 'read() تقرأ كامل الملف دفعة واحدة وreadline() تقرأ سطراً واحداً فقط' },
          { id: 'mm-11-1-error', label: 'خطأ FileNotFoundError يحدث عند فتح ملف غير موجود في وضع القراءة \'r\'' },
          { id: 'mm-11-1-close', label: 'دالة close() ضرورية لتحرير موارد النظام وتفريغ الذاكرة المؤقتة' },
        ],
      },
    },
    {
      id: 'nb-11-1-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g111-1',
          termAr: 'التعامل مع الملفات',
          termEn: 'File Handling',
          definition: 'العمليات البرمجية المتعلقة بفتح وقراءة وكتابة وإغلاق الملفات النصية.',
        },
        {
          id: 'g111-2',
          termAr: 'وضع القراءة',
          termEn: 'Read Mode ("r")',
          definition: 'الوضع الافتراضي لفتح الملفات النصية للقراءة فقط، ويشترط وجود الملف مسبقًا.',
        },
        {
          id: 'g111-3',
          termAr: 'خطأ عدم وجود الملف',
          termEn: 'FileNotFoundError',
          definition: 'خطأ وقت تشغيل يظهر عند محاولة قراءة ملف غير موجود في المسار المحدد.',
        },
        {
          id: 'g111-4',
          termAr: 'إغلاق الملف',
          termEn: 'File Closing (close())',
          definition: 'عملية تحرير موارد النظام وتفريغ الذاكرة المؤقتة عن طريق استدعاء دالة close().',
        },
      ],
    },
  ],
  sources: [],
  nextStep: {
    kind: 'lesson',
    targetId: '11.2',
    label: 'الدرس الجاي: كتابة البيانات في الملفات وأنماط w و a',
    description: 'تعلّم كيف تحفظ البيانات وتفرّق بين الكتابة الشاملة والإلحاق.',
  },
};
