import type { LessonPack } from '@/types/curriculum';

export const LESSON_11_2: LessonPack = {
  id: '11.2',
  stationId: 'station-11',
  unitId: 'unit-3',
  order: 2,
  title: 'كتابة البيانات في الملفات: الفرق الحاسم بين وضع الكتابة w والإلحاق a',
  subtitle: 'احمِ بياناتك من المسح غير المقصود وتعلّم متى تعيد الكتابة ومتى تلحق بيانات جديدة',
  durationMin: 9,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'تستخدم دالة write() مع رمز السطر الجديد \\n لكتابة نصوص منظمة داخل الملفات.',
    'تفرّق بدقة بين وضع الكتابة الشاملة \'w\' ووضع الإلحاق \'a\' (Append).',
    'تدرك أن كلا الوضعين ينشئ الملف تلقائيًا لو لم يكن موجودًا على الجهاز.',
  ],
  cards: [
    {
      id: '11.2-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '11.2-hero',
          type: 'heroHook',
          data: {
            title: 'الكتابة في الملفات: w مقابل a',
            durationMin: 9,
            stationLabel: 'المحطة ١١ · الدرس ٢ من ٣',
            goal: 'تتقن كتابة وحفظ بياناتك وتختار الوضع المناسب بين الاستبدال والإلحاق.',
            hook: 'تخيل عندك ملف فيه درجات كل أصحابك في الفصل، وفتحت الملف عشان تضيف درجة زميل جديد.. فجأة لقيت كل الدرجات القديمة اتمسحت واختفت! إيه اللي حصل؟! ده فخ وضع "w" الشهير!',
            image: '/media/robot-siraj-puzzle.jpg',
            starterChallenge: {
              prompt: 'لو فتحت ملفًا موجودًا مسبقًا باستخدام الوضع `"w"` وكتبت سطرًا واحدًا، إيه اللي هيحصل للبيانات القديمة؟',
              options: [
                {
                  id: 'sc-add',
                  text: 'السطر الجديد هيتضاف في آخر الملف جنب البيانات القديمة',
                  isCorrect: false,
                  feedback: 'ده بيحصل فقط لو استخدمنا وضع الإلحاق "a" (Append)! أما "w" فيمسح كل القديم فورًا.',
                },
                {
                  id: 'sc-wipe',
                  text: 'هتتمسح كلها ويبدأ الملف من الصفر بالسطر الجديد فقط',
                  isCorrect: true,
                  feedback: 'عين مبرمج خبير! وضع "w" يعني Write من الصفر؛ بيمسح أي محتوى سابق بلا رحمة ويستبدله بالجديد.',
                },
                {
                  id: 'sc-err',
                  text: 'بايثون هتطلع خطأ وترفض الكتابة لأن الملف فيه بيانات',
                  isCorrect: false,
                  feedback: 'بايثون مش هترفض، بل هتنفذ أمرك وتمسح القديم فورًا، عشان كده لازم تكون حذر جداً مع "w".',
                },
              ],
              revealNote: 'القاعدة الذهبية: وضع "w" يستبدل كل المحتوى، بينما وضع "a" يلحق البيانات الجديدة في نهاية الملف بأمان.',
            },
          },
        },
      ],
    },
    {
      id: '11.2-c2',
      title: 'قواعد الكتابة والإلحاق ودالة write()',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '11.2-podcast',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'بودكاست حواري (٩١ ثانية): الفرق الحاسم بين وضع الكتابة w والإلحاق a',
            src: '/media/podcast-11-2.mp3',
            vttSrc: '/media/caption-11-2.vtt',
            durationSec: 91,
            transcript:
              'يا صاحبي، فيه خطأ مرعب في بايثون ممكن يمسح شغلك كله في رمشة عين لو مخدتش بالك!\n' +
              'وضع الكتابة \'w\' بيمسح كل القديم تماماً ويبدأ من الصفر، بينما وضع الإلحاق \'a\' بيضيف في نهاية الملف بأمان.\n' +
              'لو عايز تحافظ على بياناتك وتضيف سطر جديد، استخدم دايماً وضع الإلحاق \'a\' Append.\n' +
              'وحاجة تانية: دالة write() مبتنزلش سطر جديد لوحدها، لازم تكتب رمز السطر الجديد \\n بإيدك!',
          },
        },
        {
          id: '11.2-write-rule',
          type: 'richText',
          data: {
            heading: 'انتبه لقاعدة دالة write() ورمز السطر الجديد \\n',
            body: '• **كلا الوضعين `"w"` و `"a"` ينشئان الملف تلقائيًا** إذا لم يكن موجودًا على الجهاز.\n• **الفرق الجوهري:** `"w"` يمسح المحتوى السابق إذا وُجد الملف، أما `"a"` فيضيف البيانات الجديدة في نهاية الملف دون مسح القديم.\n• **فواصل الأسطر (`\\n`):** دالة `f.write(...)` لا تنزل سطرًا جديدًا مثل `print()`، لذا يجب إضافة `\\n` في نهاية النص يدويًا للفصل بين الأسطر.',
          },
        },
      ],
    },
    {
      id: '11.2-c2b',
      title: 'المقارنة الفاصلة: وضع w مقابل وضع a',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '11.2-compare-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'أي وضع تختار لحفظ بياناتك؟',
            instruction: 'استعرض التبويبين لتعرف الفرق الحاسم بين وضع الكتابة ووضع الإلحاق.',
            tabs: [
              {
                id: 'tab-w',
                label: 'وضع الكتابة "w" (Write)',
                badge: 'استبدال ومسح شامل',
                tone: 'coral',
                body: 'يفتح الملف للكتابة من الصفر. إذا كان الملف موجودًا يمسح كافة محتوياته السابقة، وإذا لم يكن موجودًا ينشئه جديدًا.',
                bullets: [
                  'يكتب من بداية الملف دائمًا.',
                  'يمسح القديم فور الفتح وقبل كتابة أي حرف.',
                  'ينشئ ملفًا جديدًا لو لم يكن موجودًا.',
                  'مناسب للملفات المؤقتة أو حفظ تقرير جديد كليًا.',
                ],
                code: 'f = open("log.txt", "w")\nf.write("تقرير جديد فقط\\n")\nf.close()',
              },
              {
                id: 'tab-a',
                label: 'وضع الإلحاق "a" (Append)',
                badge: 'إضافة آمنة في النهاية',
                tone: 'emerald',
                body: 'يفتح الملف لإضافة بيانات في نهايته دون المساس بالمحتوى القديم. وإذا لم يكن الملف موجودًا ينشئه جديدًا أيضًا.',
                bullets: [
                  'يحافظ على كل البيانات القديمة سليمة 100%.',
                  'يكتب دائمًا في نهاية الملف بعد آخر سطر.',
                  'ينشئ الملف تلقائيًا لو لم يكن موجودًا.',
                  'الخيار المثالي لسجلات النشاط (Logs) ودرجات المتعلمين.',
                ],
                code: 'f = open("log.txt", "a")\nf.write("سطر إضافي جديد\\n")\nf.close()',
              },
            ],
          },
        },
      ],
    },
    {
      id: '11.2-c3',
      title: 'مثال محلول: الكتابة الأولية ثم الإلحاق الآمن',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '11.2-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: إنشاء سجل بـ "w" ثم الإضافة عليه بـ "a"',
            code: '# 1. ننشئ ملف السجل لأول مرة بوضع "w" ونكتب السطر الأول\nf = open("log.txt", "w")\nf.write("Day 1: Start\\n")\nf.close()\n\n# 2. نضيف سطرًا ثانيًا بوضع الإلحاق "a" دون مسح السطر الأول\nf = open("log.txt", "a")\nf.write("Day 2: Progress\\n")\nf.close()\n\n# 3. نقرأ الملف لنتأكد من بقاء السطرين معًا\nr = open("log.txt", "r")\nprint(r.read())\nr.close()',
            caption: 'لاحظ إضافة \\n في نهاية كل write()، واستخدام "a" في الخطوة الثانية للحفاظ على السطر الأول.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '11.2-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '11.2-predict',
          type: 'predictOutput',
          data: {
            title: 'أثر الفتح المتكرر بوضع "w"',
            prompt: 'تتبّع الكود التالي بدقة: ماذا سيطبع البرنامج عند قراءة الملف في النهاية؟',
            code: 'f1 = open("a.txt", "w")\nf1.write("First\\n")\nf1.close()\n\nf2 = open("a.txt", "w")\nf2.write("Second\\n")\nf2.close()\n\nr = open("a.txt", "r")\nprint(r.read())\nr.close()',
            runnable: true,
            expectedOutput: 'Second',
            options: [
              {
                id: 'p1',
                text: 'First ثم Second معًا',
                isCorrect: false,
                feedback: 'لكي يبقى السطران معًا كان يجب فتح الملف في المرة الثانية بوضع الإلحاق "a" وليس "w".',
              },
              {
                id: 'p2',
                text: 'First فقط',
                isCorrect: false,
                feedback: 'الفتح الثاني بوضع "w" مسح "First" وكتب "Second" بدلاً منه.',
              },
              {
                id: 'p3',
                text: 'Second فقط',
                isCorrect: true,
                feedback: 'توقّع خبير! المرة الثانية فتحت الملف بوضع "w" فمسحت كلمة "First" بالكامل وحلّت "Second" محلها.',
              },
              {
                id: 'p4',
                text: 'خطأ FileExistsError',
                isCorrect: false,
                feedback: 'وضع "w" لا يطلق خطأ عند وجود الملف، بل يفتحه ويمسح محتواه القديم بصمت.',
              },
            ],
            explanation: 'فتح ملف موجود مسبقًا بوضع الكتابة "w" يمحو محتواه السابق فورًا؛ لذا بقي النص "Second" فقط.',
          },
        },
      ],
    },
    {
      id: '11.2-c5',
      title: 'خلّي بالك! فخ المسح الشامل بوضع "w" ودمج الأسطر',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '11.2-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'خطآن شائعان عند الكتابة في الملفات',
            body: '• **فخ المسح الشامل:** استخدام `"w"` لإضافة سطر جديد إلى ملف بيانات يمسح كل البيانات القديمة!\n• **فخ التصاق النصوص:** نسيان `\\n` داخل `write()` يدمج الكلمات في سطر واحد متصل (مثل `"AhmadAli"`).',
          },
        },
        {
          id: '11.2-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ مسح بيانات السجل',
            prompt: 'المبرمج يريد إضافة اسم جديد إلى ملف `"diary.txt"` دون مسح الأسماء السابقة، لكن الكود مسح القديم! اضغط على السطر الخاطئ:',
            codeLines: [
              'f = open("diary.txt", "w")',
              'f.write("Sara\\n")',
              'f.close()',
              'f2 = open("diary.txt", "w")',
              'f2.write("Omar\\n")',
              'f2.close()',
            ],
            bugLine: 4,
            lineFeedback: {
              1: 'الإنشاء الأول للملف بوضع "w" سليم.',
              2: 'كتابة "Sara" مع رمز السطر الجديد \\n سليمة.',
              3: 'إغلاق الملف بعد الكتابة الأولى سليم.',
              4: 'هنا الخطأ! فتح الملف مرة أخرى بوضع "w" يمسح "Sara" تمامًا؛ كان يجب استخدام وضع الإلحاق "a".',
              5: 'صيغة write("Omar\\n") سليمة.',
              6: 'إغلاق الملف سليم.',
            },
            fixedLine: 'f2 = open("diary.txt", "a")',
            fixExplanation: 'استخدام وضع الإلحاق "a" في المرة الثانية يحافظ على "Sara" ويضيف "Omar" في نهاية الملف.',
          },
        },
      ],
    },
    {
      id: '11.2-c6',
      title: 'تمرين موجّه · أكمل وضع الإلحاق الآمن',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '11.2-fill',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'أكمل وضع الفتح للحفاظ على محتوى notes.txt',
            prompt: 'الملف `"notes.txt"` يحتوي على `"Day 1\\n"`. استبدل `___` بوضع الفتح الذي يضيف `"Day 2\\n"` في نهاية الملف دون مسح `"Day 1"`.',
            files: {
              'notes.txt': 'Day 1\n',
            },
            hiddenPrefix: 'with open("notes.txt", "w") as _seed:\n    _seed.write("Day 1\\n")',
            starterCode: 'f = open("notes.txt", ___)\nf.write("Day 2\\n")\nf.close()\nr = open("notes.txt", "r")\nprint(r.read())\nr.close()',
            solutionCode: 'f = open("notes.txt", "a")\nf.write("Day 2\\n")\nf.close()\nr = open("notes.txt", "r")\nprint(r.read())\nr.close()',
            quickChips: ['"w"', '"r"', '"a"', '"rw"'],
            checks: [
              {
                id: 'chk-append-day2',
                label: 'الحفاظ على Day 1 وإضافة Day 2',
                stdin: [],
                expectedOutputRegex: 'Day 1\\nDay 2',
              },
            ],
            hint: 'الهدف: اختيار وضع الفتح المخصص للإلحاق (Append) في نهاية الملف دون مسح محتواه السابق.',
            hints: [
              'الهدف: الحفاظ على "Day 1" وإضافة "Day 2" بعدها في نفس الملف.',
              'وضع القراءة لا يسمح بالكتابة، ووضع الكتابة يمسح القديم؛ نحتاج الحرف الأول من كلمة Append بين علامتي تنصيص.',
              'ضع وضع الإلحاق ("a") مكان ___ ثم شغّل وتحقق من ظهور السطرين معًا.',
            ],
          },
        },
      ],
    },
    {
      id: '11.2-c6s',
      title: 'تجميع جزئي · رتّب دورة الإلحاق ثم إعادة الفتح للقراءة',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '11.2-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل العمل على `log.txt` بنفسك، رتّب خطوات إضافة سطر للملف `"notes.txt"` بوضع `"a"` وإغلاقه، ثم إعادة فتحه بـ `"r"` لقراءته:',
            items: [
              { id: 's1', label: '`f = open("notes.txt", "a")`' },
              { id: 's2', label: '`f.write("\\nStep 2")`' },
              { id: 's3', label: '`f.close()`' },
              { id: 's4', label: '`r = open("notes.txt", "r")`' },
              { id: 's5', label: '`print(r.read())`' },
              { id: 's6', label: '`r.close()`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5', 's6'],
            feedback: {
              correct: 'ممتاز! إغلاق الملف بعد الكتابة يضمن حفظ السطر الجديد قبل إعادة فتحه بوضع `"r"` للتحقق.',
              incorrect: 'ابدأ بفتح الملف `"a"` والكتابة ثم الإغلاق `f.close()`، وبعدها افتحه بـ `"r"` واقرأه ثم أغلقه `r.close()`.',
            },
          },
        },
      ],
    },
    {
      id: '11.2-c6b',
      title: 'جرّب بنفسك · إضافة سطر جديد لقائمة المهام',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '11.2-codelab',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'مشروع مصغر: إلحاق سطر في سجل log.txt وقراءته',
            prompt: 'الملف `"log.txt"` يحتوي بالفعل على الكلمة `"Start"` بدون سطر جديد في نهايتها. افتحه بوضع الإلحاق (`Append`) وأضف `"\\nDone"` حتى يُطبع `"Done"` في سطر مستقل ثم أغلقه، وبعدها افتحه بوضع القراءة واطبع كامل محتواه وأغلقه.',
            files: {
              'log.txt': 'Start',
            },
            hiddenPrefix: 'with open("log.txt", "w") as _seed:\n    _seed.write("Start")',
            starterCode: '# ١. افتح "log.txt" بوضع الإلحاق وأضف "\\nDone" ثم أغلقه\n\n# ٢. افتح "log.txt" بوضع القراءة واطبع كامل محتواه ثم أغلقه\n',
            solutionCode: 'f = open("log.txt", "a")\nf.write("\\nDone")\nf.close()\nr = open("log.txt", "r")\nprint(r.read())\nr.close()',
            quickChips: ['f = open("log.txt", "a")', 'f = open("log.txt", "w")', 'f.write("\\nDone")', 'f.close()', 'r = open("log.txt", "r")', 'print(r.read())'],
            checks: [
              {
                id: 'chk-log-append',
                label: 'ظهور Start ثم Done في سطر مستقل في المخرجات',
                stdin: [],
                expectedOutputRegex: 'Start\\nDone',
              },
            ],
            hint: 'نفّذ العملية على مرحلتين: فتح بوضع الإلحاق للكتابة مع إضافة رمز السطر الجديد قبل Done ثم إغلاق، وبعدها فتح بوضع القراءة للطباعة ثم إغلاق.',
            hints: [
              'الهدف: التأكد من بقاء السطر القديم "Start" وإضافة "Done" في سطر مستقل بعده باستخدام رمز السطر الجديد \\n.',
              'تذكّر تمرير وضع الإلحاق "a" لدالة open في المرحلة الأولى وكتابة "\\nDone"، ووضع القراءة "r" مع read() في المرحلة الثانية.',
              'اكتب open("log.txt", "a") ثم write("\\nDone") و close()، ثم open("log.txt", "r") و print(r.read()) و close().',
            ],
          },
        },
      ],
    },
    {
      id: '11.2-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '11.2-q1',
          type: 'quizQuestion',
          data: {
            question: 'ماذا يحدث إذا استخدمنا `f.write("Hello")` ثم `f.write("World")` دون إضافة `\\n`؟',
            multiple: false,
            scored: false,
            options: [
              {
                id: 'a',
                text: 'تُكتب كل كلمة في سطر منفصل تلقائيًا',
                isCorrect: false,
                feedback: 'دالة write() لا تضيف سطرًا جديدًا تلقائيًا مثل print()؛ بل تكتب النصوص متصلة.',
              },
              {
                id: 'b',
                text: 'يحدث خطأ SyntaxError في بايثون',
                isCorrect: false,
                feedback: 'غياب \\n لا يسبب خطأ صياغة، بل يؤدي فقط إلى التصاق النصين في سطر واحد.',
              },
              {
                id: 'c',
                text: 'يتم حذف الكلمة الأولى وتبقى الثانية فقط',
                isCorrect: false,
                feedback: 'الاستدعاءات المتتالية داخل نفس جلسة الفتح تكتب بالتتابع ولا تمسح ما كُتب للتو.',
              },
              {
                id: 'd',
                text: 'تُكتب الكلمتان ملتصقتين في سطر واحد: HelloWorld',
                isCorrect: true,
                feedback: 'إجابة دقيقة! دالة write() لا تنزل سطرًا جديدًا تلقائيًا؛ لذلك يلزم إضافة \\n يدويًا للفصل.',
              },
            ],
            explanation: 'دالة write() تكتب النص حرفيًا عند موضع المؤشر دون إضافة سطر جديد تلقائيًا، لذا تظهر HelloWorld في سطر واحد.',
          },
        },
      ],
    },
    {
      id: '11.2-c8',
      title: 'خلاصة الدرس وقاعدتك الذهبية',
      role: 'summary',
      blocks: [
        {
          id: '11.2-summary',
          type: 'richText',
          data: {
            heading: 'قواعد الكتابة الذهبية في ملفات بايثون',
            calloutStyle: 'summary',
            body: '١. **كلا الوضعين (`"w"` و `"a"`) ينشئان الملف تلقائيًا:** لو الملف غير موجود على جهازك، بايثون ستنشئه فورًا.\n\n٢. **وضع `"w"` خطر على البيانات المتراكمة:** لا تستخدمه إلا إذا كنت تريد مسح القديم والبدء من جديد.\n\n٣. **وضع `"a"` هو الدرع الآمن للإلحاق:** يضمن استمرار السجلات وحفظ كل معلومة جديدة في نهاية الملف.\n\n٤. **فواصل الأسطر (`\\n`):** تذكر كتابة `\\n` يدويًا لأن `write()` تكتب البيانات متصلة ببعضها لو لم تفصل بينها!',
          },
        },
      ],
    },
  ],
  summary: 'كتابة البيانات في الملفات النصية بدالة write() والفرق الحاسم بين وضع الكتابة w ووضع الإلحاق a.',
  additionalSources: [
    {
      id: 'nb-11-2-summary',
      type: 'summary',
      title: 'ملخص سريع لكتابة الملفات',
      content: 'وضع w يستبدل المحتوى بالكامل، بينما وضع a يلحق البيانات الجديدة في نهاية الملف.',
      bullets: [
        'وضع "w" يمسح كل القديم ويبدأ من الصفر.',
        'وضع "a" يضيف السطور الجديدة في آخر الملف ويحافظ على القديم.',
        'كلا الوضعين ينشئ الملف تلقائيًا لو لم يكن موجودًا.',
        'يجب إضافة رمز \\n يدويًا لفصل الأسطر.',
      ],
    },
    {
      id: 'nb-11-2-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-11-2-1',
          question: 'كيف يتم الفصل بين الأسطر المكتوبة داخل الملف عند استخدام دالة write()؟',
          answer: 'يتم الفصل يدويًا عن طريق إضافة رمز السطر الجديد \\n ضمن النص الممرر إلى دالة write().',
        },
        {
          id: 'faq-11-2-2',
          question: 'كيف تتصرف دالة open() إذا فتح المتعلم ملفًا غير موجود باستعمال وضع الإلحاق \'a\'؟',
          answer: 'تقوم الدالة بإنشاء الملف تلقائيًا دون إظهار أخطاء برمجية، وتبدأ الكتابة فيه بأمان.',
        },
      ],
    },
    {
      id: 'nb-11-2-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية للدرس',
      root: {
        id: 'mm-11-2',
        label: '١١.٢ كتابة البيانات والإلحاق (\'w\' مقابل \'a\')',
        children: [
          { id: 'mm-11-2-write-mode', label: 'وضع الكتابة \'w\' ينشئ الملف إن غاب ويمسح المحتوى القديم تماماً إن وُجد' },
          { id: 'mm-11-2-append-mode', label: 'وضع الإلحاق \'a\' ينشئ الملف إن غاب ويضيف في نهايته بأمان دون مسح' },
          { id: 'mm-11-2-newline', label: 'دالة write() لا تضيف سطراً جديداً تلقائياً ويلزم إدراج \\n يدوياً' },
        ],
      },
    },
    {
      id: 'nb-11-2-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g112-1',
          termAr: 'وضع الكتابة',
          termEn: 'Write Mode ("w")',
          definition: 'وضع فتح الملف للكتابة، ينشئ الملف إن لم يوجد، ويمسح محتواه القديم كاملاً إن وُجد.',
        },
        {
          id: 'g112-2',
          termAr: 'وضع الإلحاق',
          termEn: 'Append Mode ("a")',
          definition: 'وضع فتح الملف لإضافة البيانات في نهايته بأمان دون مسح المحتويات القديمة.',
        },
        {
          id: 'g112-3',
          termAr: 'دالة الكتابة',
          termEn: 'write() Function',
          definition: 'دالة تقوم بكتابة النص الممرر إليها مباشرة في الملف دون إضافة سطر جديد تلقائيًا.',
        },
        {
          id: 'g112-4',
          termAr: 'رمز السطر الجديد',
          termEn: 'Newline Character (\\n)',
          definition: 'رمز يُضاف يدويًا إلى النصوص المكتوبة للفصل بين الأسطر والانتقال لسطر جديد.',
        },
      ],
    },
  ],
  sources: [],
  nextStep: {
    kind: 'lesson',
    targetId: '11.3',
    label: 'الدرس الجاي: سياق with open وإدارة الموارد ومشروع السجل',
    description: 'تعلّم الإغلاق التلقائي للملفات وتفادي تسريب الذاكرة وبناء مشروع متكامل.',
  },
};
