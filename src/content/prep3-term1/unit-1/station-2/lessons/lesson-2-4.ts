import type { LessonPack } from '@/types/curriculum';

export const LESSON_2_4: LessonPack = {
  id: '2.4',
  stationId: 'station-2',
  unitId: 'unit-1',
  order: 4,
  title: 'المقارنة بين الخوارزميات التقليدية والذكاء الاصطناعي',
  subtitle: 'متى يكون البرنامج تقليديًا ومتى يكون ذكاءً اصطناعيًا؟ + تحدي ترتيب elif',
  durationMin: 8,
  contentVersion: 3,
  access: 'free',
  status: 'ready',
  objectives: [
    'تقارن بدقة بين خصائص الخوارزميات التقليدية وخوارزميات الذكاء الاصطناعي.',
    'تحكم على كود مثل `if score >= 50` بأنه تقليدي شرطي وليس ذكاءً اصطناعيًا.',
    'تتجنب فخ ترتيب `if / elif / else` وتكتب برنامج التقديرات متعددة المستويات في Python.',
  ],
  cards: [
    {
      id: '2.4-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '2.4-hero',
          type: 'heroHook',
          data: {
            title: 'التقليدية ضد الذكاء الاصطناعي',
            durationMin: 8,
            stationLabel: 'المحطة ٢ · الدرس ٤ من ٤',
            goal: 'تفرّق بين البرمجة الثابتة والتعلم من البيانات، وتنفّذ تحدي التقديرات بالكتاب.',
            hook: 'سؤال مهم: لو كتبنا برنامج بيفحص درجة المتعلم بجملة `if score >= 50` ويطبع «ناجح».. هل ده كده بقى ذكاء اصطناعي؟ خلّي بالك — ده سؤال امتحان مشهور بيقع فيه ناس كتير!',
            starterChallenge: {
              prompt: 'لو كتبنا برنامج تقييم درجات يعتمد على حدود ثابتة وضعها المبرمج (>= 85 ممتاز، >= 65 جيد، وإلا ضعيف) — ده ذكاء اصطناعي ولا خوارزمية تقليدية؟',
              options: [
                {
                  id: 'sc-a',
                  text: 'ذكاء اصطناعي — لأنه يتخذ قرارًا ويقيّم مستوى المتعلم',
                  isCorrect: false,
                  feedback: 'اتخاذ القرار بشروط مكتوبة يدويًا لا يجعله ذكاءً اصطناعيًا؛ القواعد هنا ثابتة لا تتعلم من البيانات.',
                },
                {
                  id: 'sc-b',
                  text: 'تعلم عميق — لأنه يحتوي على أكثر من مستوى تقييم',
                  isCorrect: false,
                  feedback: 'تعدد مستويات الشروط يظل برمجة تقليدية، أما التعلم العميق فيعتمد على الشبكات العصبية والتدريب على البيانات.',
                },
                {
                  id: 'sc-c',
                  text: 'خوارزمية تقليدية شرطية — لأن القواعد ثابتة كتبها المبرمج',
                  isCorrect: true,
                  feedback: 'صحيح تمامًا! أي قاعدة يكتبها المبرمج مثل >= 85 أو >= 50 هي خوارزمية تقليدية شرطية.',
                },
              ],
              revealNote: 'المعيار الحاسم في الامتحان: هل البرنامج بيتعلم ويتحسن لوحده من البيانات، ولا بينفذ شروط ثابتة؟ وهنتعلّم بعد شوية إزاي نكتب الشروط المتعددة بـ if / elif / else.',
            },
          },
        },
      ],
    },
    {
      id: '2.4-c2',
      title: 'المقارنة الجوهرية: التقليدية مقابل الذكاء الاصطناعي',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '2.4-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'الفرق بين الخوارزميات التقليدية والذكاء الاصطناعي (ص ٢٥–٢٦)',
            instruction: 'تصفّح التبويبين لتقارن طريقة عمل وتطور كل نوع.',
            tabs: [
              {
                id: 'trad',
                label: 'الخوارزميات التقليدية',
                badge: 'قواعد ثابتة',
                tone: 'neutral',
                body: 'تعتمد على تعليمات وشروط دقيقة يكتبها المبرمج بالكامل قبل تشغيل البرنامج.',
                bullets: [
                  'خطوات ثابتة ومحددة مسبقًا.',
                  'لا تتغير ولا تتحسن وحدها مع الوقت.',
                  'مثال: كود `if score >= 50:` لفحص النجاح.',
                ],
              },
              {
                id: 'ai',
                label: 'خوارزميات الذكاء الاصطناعي',
                badge: 'تتعلم ذاتيًا',
                tone: 'emerald',
                body: 'أنظمة تتدرب على كمية كبيرة من البيانات لاستخراج الأنماط وتطوير أدائها مع التجربة.',
                bullets: [
                  'تتعلم من البيانات والأمثلة بدل كتابة كل قاعدة يدويًا.',
                  'تتحسن وتطور أداءها مع الوقت والتدريب المستمر.',
                  'مثال: التعرف على الوجوه وتصنيف البريد المزعج.',
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: '2.4-c3',
      title: 'جرّب بنفسك: صنّف الخوارزميات',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '2.4-sort',
          type: 'sortingBuckets',
          data: {
            prompt: 'صنّف كل وصف أو مثال للنوع المناسب:',
            buckets: [
              { id: 'trad', label: 'خوارزمية تقليدية' },
              { id: 'ai', label: 'ذكاء اصطناعي' },
            ],
            items: [
              { id: 'it1', text: 'خطوات ثابتة مبرمجة بالكامل', bucketId: 'trad' },
              { id: 'it2', text: 'كود if score >= 50: للنجاح', bucketId: 'trad' },
              { id: 'it3', text: 'تتعلم من البيانات وتتحسن بالوقت', bucketId: 'ai' },
              { id: 'it4', text: 'التعرف على الوجوه بالشبكات العصبية', bucketId: 'ai' },
            ],
            feedback: {
              correct: 'ممتاز! فاهم الفارق الجوهري بين القواعد الثابتة والتعلم من البيانات ١٠٠٪.',
              incorrect: 'تذكّر: أي قاعدة ثابتة يكتبها المبرمج (حتى if score >= 50) هي خوارزمية تقليدية، أما التعلم من البيانات فهو AI.',
            },
          },
        },
      ],
    },
    {
      id: '2.4-c4',
      title: 'نقطة فحص: جوهر الفارق بين النوعين',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '2.4-q1',
          type: 'quizQuestion',
          data: {
            question: 'ما الفرق الأساسي بين الخوارزميات التقليدية وخوارزميات الذكاء الاصطناعي؟',
            multiple: false,
            scored: false,
            sourceTag: 'كتاب الوزارة ص ٢٩',
            options: [
              {
                id: 'a',
                text: 'الخوارزميات التقليدية دائمًا أسرع ولا تستخدم شروطًا',
                isCorrect: false,
                feedback: 'السرعة ليست المعيار، وكلاهما قد ينفذ قرارات؛ الفارق في مصدر القواعد (مبرمج أم تعلم من بيانات).',
              },
              {
                id: 'b',
                text: 'خوارزميات الذكاء الاصطناعي تتعلم من البيانات وتتحسن بالتدريب',
                isCorrect: true,
                feedback: 'صح! الذكاء الاصطناعي يستخلص القواعد من البيانات ويتطور بالتدريب، بينما التقليدية خطواتها ثابتة.',
              },
              {
                id: 'c',
                text: 'خوارزميات الذكاء الاصطناعي لا تحتاج لبيانات لتعمل',
                isCorrect: false,
                feedback: 'العكس تمامًا، البيانات والأمثلة هي الوقود الأساسي لتدريب نماذج الذكاء الاصطناعي.',
              },
              {
                id: 'd',
                text: 'الخوارزميات التقليدية تتغير وحدها بعد كل تشغيل',
                isCorrect: false,
                feedback: 'التقليدية ثابتة ولا تتغير وحدها أبدًا إلا إذا قام المبرمج بتعديل الكود بنفسه.',
              },
            ],
            explanation: 'خوارزميات الذكاء الاصطناعي تتعلم من البيانات وتتحسن بالتدريب، بينما التقليدية تعتمد على خطوات ثابتة يكتبها المبرمج.',
          },
        },
      ],
    },
    {
      id: '2.4-c4b',
      title: 'الشروط المتعددة (if / elif / else) وترتيب الحدود',
      role: 'concept',
      blocks: [
        {
          id: '2.4-elif-concept',
          type: 'richText',
          data: {
            heading: 'إزاي نختبر أكتر من مستوى بالترتيب؟',
            calloutStyle: 'note',
            body: 'في المحطة الأولى تعلمنا مسارين بس (`if` و `else`). لما يكون عندنا **٣ مستويات أو أكثر** (ممتاز / جيد / ضعيف)، نضيف كلمة **`elif`** (اختصار else if):\n• `if score >= 85:` ← الشرط الأعلى أولًا\n• `elif score >= 65:` ← شرط إضافي يُفحص فقط لو الأول طلع `False`\n• `else:` ← الحالة المتبقية لو كل الشروط السابقة لم تتحقق\n**قاعدة ذهبية**: رتب الحدود الرقمية **تنازليًا** (من الأكبر للأصغر) لأن Python يقف عند أول شرط يتحقق!',
          },
        },
      ],
    },
    {
      id: '2.4-c5',
      title: 'مثال محلول: تقييم الدرجات بـ if / elif / else',
      role: 'example',
      blocks: [
        {
          id: '2.4-elif-view',
          type: 'codeView',
          data: {
            title: 'مثال محلول: التقديرات بالترتيب التنازلي الصحيح (ص ٢٦)',
            code: 'score = int(input("Enter score: "))\nif score >= 85:\n    print("Excellent")\nelif score >= 65:\n    print("Good")\nelse:\n    print("Weak")',
            caption: 'لاحظ التدرج من الأعلى (>= 85) للأقل (>= 65) ثم else، مع نقطتين : وأربع مسافات قبل كل print().',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '2.4-c6',
      title: 'توقّع قبل التشغيل: فخ ترتيب elif',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '2.4-predict',
          type: 'predictOutput',
          data: {
            title: 'لماذا يهم ترتيب شروط if / elif؟',
            prompt: 'المتعلم جاب `90`. توقّع الكود التالي هيطبع له إيه لما يشتغل؟',
            code: 'score = 90\nif score >= 65:\n    print("Good")\nelif score >= 85:\n    print("Excellent")\nelse:\n    print("Weak")',
            expectedOutput: 'Good',
            options: [
              {
                id: 'p1',
                text: 'Excellent',
                isCorrect: false,
                feedback: 'Python يفحص الشروط من فوق لتحت؛ الشرط الأول 90 >= 65 صحيح فعلًا فيتوقف عنده ولا يصل لـ >= 85!',
              },
              {
                id: 'p2',
                text: 'Good',
                isCorrect: true,
                feedback: 'صحيح! لأن الشرط >= 65 وُضع أولًا وتحقق مع 90، يطبع Good ويتجاهل باقي شروط elif.',
              },
              {
                id: 'p3',
                text: 'Good ثم Excellent',
                isCorrect: false,
                feedback: 'في سلسلة if / elif، يُنفذ أول فرع صحيح فقط ثم تخرج باقي الفروع من السلسلة.',
              },
              {
                id: 'p4',
                text: 'Weak',
                isCorrect: false,
                feedback: 'الدرجة 90 أكبر من 65، فلا يصل التنفيذ إلى فرع else.',
              },
            ],
            explanation: 'في سلسلة if / elif / else يجب ترتيب الحدود الرقمية من الأكبر للأصغر (>= 85 قبل >= 65) حتى لا يبتلع الشرط الأوسع الدرجات الأعلى.',
          },
        },
      ],
    },
    {
      id: '2.4-c6b',
      title: 'اكتشف الفخ في ترتيب التقديرات',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '2.4-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صلّح برنامج التقديرات',
            prompt: 'المتعلم جاب `90` والبرنامج طبع له `"Good"` بدل `"Excellent"`! اضغط على السطر الذي سبّب خطأ الترتيب:',
            codeLines: [
              'score = 90',
              'if score >= 65:',
              '    print("Good")',
              'elif score >= 85:',
              '    print("Excellent")',
            ],
            bugLine: 2,
            lineFeedback: {
              1: 'تخزين الدرجة score = 90 سليم.',
              3: 'أمر الطباعة صحيح كصياغة، لكن الشرط اللي فوقه هو اللي دخلنا هنا بدري!',
              4: 'كتابة elif score >= 85: سليمة نحويًا، لكن مكانها المفروض يكون الأول بدل التاني.',
              5: 'سطر الطباعة سليم في مكانه.',
            },
            fixedLine: 'if score >= 85:\n    print("Excellent")\nelif score >= 65:\n    print("Good")',
            fixExplanation: 'نضع الشرط الأعلى (>= 85) أولًا في if، ثم الشرط الأدنى (>= 65) في elif حتى تحصل الدرجة 90 على "Excellent".',
          },
        },
      ],
    },
    {
      id: '2.4-c6c',
      title: 'أكمل السطر الناقص في elif',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '2.4-elif-fill',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'أكمل شرط التقدير الثاني باستخدام elif',
            prompt: 'استبدل `___` في السطر ٤ بالكلمة المفتاحية المناسبة لاختبار شرط ثانٍ (`score >= 70`) بعد `if`:',
            starterCode:
              'score = int(input("Enter score: "))\nif score >= 90:\n    print("Top")\n___ score >= 70:\n    print("Pass")\nelse:\n    print("Retry")',
            solutionCode:
              'score = int(input("Enter score: "))\nif score >= 90:\n    print("Top")\nelif score >= 70:\n    print("Pass")\nelse:\n    print("Retry")',
            quickChips: ['elif', 'if', 'else', 'for'],
            checks: [
              { id: 'f24-1', label: 'الدرجة 95 -> Top فقط', stdin: ['95'], expectedOutputRegex: '^Top(?![\\s\\S]*\\S)' },
              { id: 'f24-2', label: 'الدرجة 75 -> Pass فقط', stdin: ['75'], expectedOutputRegex: '^Pass(?![\\s\\S]*\\S)' },
              { id: 'f24-3', label: 'الدرجة 50 -> Retry فقط', stdin: ['50'], expectedOutputRegex: '^Retry(?![\\s\\S]*\\S)' },
            ],
            hint: 'نحتاج الكلمة المفتاحية التي تختبر شرطًا إضافيًا بعد if وقبل else.',
            hints: [
              'الهدف: ربط الشرط الثاني score >= 70 بسلسلة الشروط نفسها بحيث لا يُفحص إلا إذا فشل الأول.',
              'المبدأ: استخدام if ثانية سيجعلها سلسلة مستقلة؛ نحتاج اختصار else if في Python.',
              'الخطوة: استبدل ___ بالكلمة elif.',
            ],
          },
        },
      ],
    },
    {
      id: '2.4-c6s',
      title: 'تجميع جزئي · رتّب سلسلة if / elif / else',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '2.4-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'رتّب الكتل التالية تنازليًا لبناء متدرج التقديرات (`Excellent` ثم `Good` ثم `Weak`):',
            items: [
              { id: 's1', label: '`score = int(input("Enter score: "))`' },
              { id: 's2', label: '`if score >= 85:` ← `print("Excellent")`' },
              { id: 's3', label: '`elif score >= 65:` ← `print("Good")`' },
              { id: 's4', label: '`else:` ← `print("Weak")`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4'],
            feedback: {
              correct: 'ترتيب تنازلي مثالي! الآن اكتب التحدي بنفسك في البطاقة التالية.',
              incorrect: 'القاعدة: الإدخال أولًا، ثم الشرط الأعلى بـ `if >= 85`، يليه `elif >= 65`، وأخيرًا `else`.',
            },
          },
        },
      ],
    },
    {
      id: '2.4-c7',
      title: 'تحدي الكتاب (ص ٢٦): برنامج التقديرات المتعددة',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '2.4-code-challenge',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'طوّر برنامج النجاح لتقديرات متعددة (if / elif / else)',
            prompt:
              'طوّر الكود علشان يقرأ الدرجة `score`: لو `>= 85` يطبع `"Excellent"`، ولو `>= 65` يطبع `"Good"`، ولو أقل يطبع `"Weak"`.',
            starterCode: 'score = int(input("Enter score: "))\nif score >= 85:\n    print("Excellent")\n',
            solutionCode:
              'score = int(input("Enter score: "))\nif score >= 85:\n    print("Excellent")\nelif score >= 65:\n    print("Good")\nelse:\n    print("Weak")',
            quickChips: [
              '    print("Weak")',
              'elif score >= 65:',
              'if score >= 65:',
              'else:',
              '    print("Good")',
              'elif score >= 85:',
            ],
            checks: [
              { id: 'g-ex', label: 'الدرجة 90 -> Excellent فقط', stdin: ['90'], expectedOutputRegex: '^Excellent(?![\\s\\S]*\\S)' },
              { id: 'g-gd', label: 'الدرجة 70 -> Good فقط', stdin: ['70'], expectedOutputRegex: '^Good(?![\\s\\S]*\\S)' },
              { id: 'g-wk', label: 'الدرجة 40 -> Weak فقط', stdin: ['40'], expectedOutputRegex: '^Weak(?![\\s\\S]*\\S)' },
            ],
            hint: 'أضف فرعًا ثانيًا بـ elif لاختبار الحد الأدنى للتقدير Good (>= 65)، ثم اختم بـ else للحالات الأقل.',
            hints: [
              'الهدف: إضافة فرعين بعد >= 85 — فرع للتقدير "Good" وفرع أخير لما دون ذلك "Weak".',
              'نستخدم elif لشرط جديد بعد if بترتيب تنازلي (>= 65)، ونختم السلسلة بـ else: دون شرط.',
              'اكتب elif score >= 65: وتحتها بمسافة بادئة print("Good")، ثم else: وتحتها print("Weak").',
            ],
          },
        },
      ],
    },
    {
      id: '2.4-c8',
      title: 'خلّي بالك!',
      role: 'warning',
      blocks: [
        {
          id: '2.4-podcast',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'بودكاست سريع (١٠٠ ثانية): ليه كود if مش ذكاء اصطناعي؟',
            src: '/media/podcast-2-4.mp3',
            vttSrc: '/media/caption-2-4.vtt',
            durationSec: 100,
            transcript:
              'كود بيفحص كلمة free في الرسالة ويطبع Spam وكود تاني بيفحص الدرجة أكبر من 85 ويطبع ممتاز.\n' +
              'أنهي فيهم يعتبر ذكاء اصطناعي وأنهي برمجة تقليدية؟\n' +
              'المفاجأة إن الاتنين برمجة تقليدية شرطية مية في المية لأن المبرمج هو اللي كتب الشرط بإيده.\n' +
              'البرنامج هنا بينفذ شروط ثابتة مسبقة ومش هيتعلم ولا هيتحسن لوحده مع الوقت.\n' +
              'المعيار الحاسم للامتحان هو مين اللي استنتج القاعدة المبرمج ولا النموذج من آلاف الأمثلة؟\n' +
              'في الذكاء الاصطناعي النموذج بيتدرب على البيانات ويستخرج أوزان الكلمات بنفسه.\n' +
              'تنبيه سريع لترتيب شروط elif في التقديرات دائمًا نفحص من الأعلى للأدنى.\n' +
              'لو فحصت الدرجة الأقل أولاً الشرط الأول هيبتلع الدرجات الأعلى ويطلع النتيجة غلط.\n' +
              'الخوارزميات التقليدية قواعدها ثابتة ومحددة بدقة بينما الذكاء الاصطناعي بيتعلم ويتطور من التجربة.\n' +
              'خلّي بالك من التفرقة دي في الامتحان وركّز دائمًا على مصدر استنتاج القاعدة وطريقة التعلم.\n' +
              'الذكاء الاصطناعي محتاج تدريب مستمر على البيانات بينما البرمجة التقليدية محتاجة مبرمج يحدد كل خطوة يدويًا.',
          },
        },
        {
          id: '2.4-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'فخ الامتحان: برنامج `if score >= 50` مش ذكاء اصطناعي!',
            body: 'رغم إن الدرس مسمّيه «فحص وتوقع النجاح»، لكن بما إنه بيعتمد على شرط ثابت كتبه المبرمج (`if score >= 50`) ومش بيتعلم من بيانات، فهو **خوارزمية تقليدية شرطية** مش ذكاءً اصطناعيًا!',
          },
        },
      ],
    },
    {
      id: '2.4-c9',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '2.4-q2',
          type: 'quizQuestion',
          data: {
            question: 'في برنامج فحص نجاح المتعلم باستخدام `if score >= 50`، ما النوع الذي يمثّله؟',
            multiple: false,
            scored: false,
            sourceTag: 'كتاب الوزارة ص ٣٠',
            options: [
              {
                id: 'a',
                text: 'خوارزمية ذكاء اصطناعي',
                isCorrect: false,
                feedback: 'لا يتعلم من بيانات ولا يتحسن مع الوقت؛ هذه قاعدة ثابتة برمجها الإنسان.',
              },
              {
                id: 'b',
                text: 'خوارزمية تكرارية',
                isCorrect: false,
                feedback: 'لا توجد حلقة تكرار (Loop) تكرر التنفيذ؛ البرنامج يختار مسارًا واحدًا.',
              },
              {
                id: 'c',
                text: 'خوارزمية تعلم عميق',
                isCorrect: false,
                feedback: 'التعلم العميق يعتمد على شبكات عصبية ومدخلات ضخمة، وليس جملة if بسيطة.',
              },
              {
                id: 'd',
                text: 'خوارزمية تقليدية شرطية',
                isCorrect: true,
                feedback: 'بالظبط! يعتمد على شرط ثابت مبرمج مسبقًا ويتفرع عنده لنجاح أو رسوب.',
              },
            ],
            explanation: 'بما أنه يعتمد على قاعدة شرطية ثابتة `if score >= 50`، فهو خوارزمية تقليدية شرطية.',
          },
        },
      ],
    },
    {
      id: '2.4-c10',
      title: 'ختام المحطة الثانية والمصادر الإضافية',
      role: 'summary',
      blocks: [
        {
          id: '2.4-sum-img',
          type: 'imageBlock',
          data: {
            src: '/media/infographic-2-4.png',
            alt: 'إنفوجرافيك مقارنة الخوارزميات التقليدية وخوارزميات الذكاء الاصطناعي',
            caption: 'لوحة تعليمية تلخص الفروق الجوهرية بين البرمجة الشرطية الثابتة ونماذج الذكاء الاصطناعي المتعلمة من البيانات.',
            aspectRatio: '16/9',
          },
        },
        {
          id: '2.4-sum',
          type: 'richText',
          data: {
            heading: 'الخلاصة في فقرة',
            calloutStyle: 'summary',
            body: 'الخوارزمية التقليدية بتنفذ أوامر ثابتة مبرمجة بالكامل وما بتتغيرش وحدها، أما خوارزمية الذكاء الاصطناعي فبتتعلم من البيانات وتتحسن بالتدريب. وبـ `if / elif / else` المرتبة من الأعلى للأدنى قدرنا نبني نظام تقديرات متعدد. جاهز لاختبار المحطة الثانية (٣٩ سؤالًا رسميًا)؟',
          },
        },
      ],
    },
  ],
  summary:
    'قارنّا بين الخوارزميات التقليدية الثابتة وخوارزميات الذكاء الاصطناعي التي تتعلم من البيانات، وطوّرنا برنامج التقديرات.',
  additionalSources: [
    {
      id: 'nb-2-4-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'الفرق الجوهري بين النوعين: القواعد الثابتة المكتوبة مسبقًا في التقليدية مقابل التعلم المستمر من البيانات في الذكاء الاصطناعي.',
      bullets: [
        'الخوارزمية التقليدية: خطوات ثابتة لا تتغير بمرور الوقت.',
        'خوارزمية الذكاء الاصطناعي: تتدرب على البيانات وتتحسن نتائجها.',
        'برنامج if score >= 50 يعتبر خوارزمية تقليدية شرطية.',
      ],
    },
    {
      id: 'nb-2-4-audio',
      type: 'audio',
      title: 'بودكاست سريع: ليه كود if مش ذكاء اصطناعي؟',
      src: '/media/podcast-2-4.mp3',
      durationSec: 100,
      transcript:
        'كود بيفحص كلمة free في الرسالة ويطبع Spam وكود تاني بيفحص الدرجة أكبر من 85 ويطبع ممتاز.\n' +
        'المفاجأة إن الاتنين برمجة تقليدية شرطية مية في المية لأن المبرمج هو اللي كتب الشرط بإيده.\n' +
        'المعيار الحاسم للامتحان هو مين اللي استنتج القاعدة المبرمج ولا النموذج من آلاف الأمثلة؟',
      notes: [
        'المبرمج يكتب الشروط = برمجة تقليدية.',
        'النموذج يستخرج الأوزان من البيانات = ذكاء اصطناعي.',
      ],
    },
    {
      id: 'nb-2-4-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-2-4-1',
          question: 'ليه كود if score >= 50 مش ذكاء اصطناعي؟',
          answer: 'لأن المبرمج هو اللي كتب قاعدة النجاح الثابتة (50) بإيده، والبرنامج مش بيتعلم من درجات سابقة.',
        },
        {
          id: 'faq-2-4-2',
          question: 'إزاي أعمل أكتر من شرط متتالي في Python؟',
          answer: 'باستخدام if لأول شرط (الأكبر)، و elif لأي شروط تانية بالترتيب التنازلي، و else في الآخر لو ولا شرط اتحقق.',
        },
      ],
    },
    {
      id: 'nb-2-4-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية',
      root: {
        id: 'mm-2-4',
        label: 'التقليدية مقابل الذكاء الاصطناعي',
        children: [
          {
            id: 'mm-2-4-trad',
            label: 'خوارزميات تقليدية',
            children: [
              { id: 'mm-2-4-t1', label: 'أوامر ثابتة يكتبها المبرمج' },
              { id: 'mm-2-4-t2', label: 'لا تتعلم من البيانات (مثال: if score >= 50)' },
            ],
          },
          {
            id: 'mm-2-4-ai',
            label: 'خوارزميات الذكاء الاصطناعي',
            children: [
              { id: 'mm-2-4-a1', label: 'تتعلم من البيانات والأمثلة' },
              { id: 'mm-2-4-a2', label: 'تتحسن وتتطور بالتدريب' },
            ],
          },
        ],
      },
    },
    {
      id: 'nb-2-4-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        { id: 'g24-1', termAr: 'الخوارزميات التقليدية', termEn: 'Traditional Algorithms', definition: 'خوارزميات تعتمد على قواعد وخطوات ثابتة كتبها المبرمج ولا تتعلم ذاتيًا.' },
        { id: 'g24-2', termAr: 'خوارزميات الذكاء الاصطناعي', termEn: 'AI Algorithms', definition: 'أنظمة تتعلم الأنماط من البيانات وتتحسن بالتدريب دون برمجة كل قاعدة يدويًا.' },
        { id: 'g24-3', termAr: 'الشرط المتعدد', termEn: 'if / elif / else', definition: 'سلسلة شروط لاختيار مسار واحد من عدة احتمالات متدرجة.' },
      ],
    },
  ],
  sources: [
    { id: 's24-tb', kind: 'textbook', label: 'كتاب الوزارة — ICT الصف الثالث الإعدادي', detail: 'مقارنة الخوارزميات التقليدية بالذكاء الاصطناعي + تحدي التقديرات', pages: 'ص 25–26' },
    { id: 's24-nb', kind: 'notebooklm', label: 'مصادر NotebookLM للدرس ٢.٤', detail: 'جدول المقارنة الجوهري وتحليل فخ if score >= 50' },
  ],
  nextStep: {
    kind: 'stationQuiz',
    targetId: 'station-2',
    label: 'ابدأ اختبار المحطة الثانية',
    description: 'اختبر معلوماتك في الخوارزميات والذكاء الاصطناعي (٣٩ سؤالًا من الكتاب).',
  },
};
