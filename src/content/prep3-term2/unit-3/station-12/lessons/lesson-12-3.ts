import type { LessonPack } from '@/types/curriculum';

export const LESSON_12_3: LessonPack = {
  id: '12.3',
  stationId: 'station-12',
  unitId: 'unit-3',
  order: 3,
  title: 'وظائف الكائنات (Methods) والتغليف (Encapsulation)',
  subtitle: 'اجمع البيانات والوظائف في كبسولة واحدة متكاملة وابنِ كائنًا ذكيًا يتفاعل وينفذ المهام!',
  durationMin: 10,
  contentVersion: 2,
  access: 'free',
  status: 'ready',
  objectives: [
    'تعرّف وظيفة الكائن (Method) كدالة تعيش داخل الفئة وتتحكم في بيانات الكائن وسلوكياته.',
    'تستدعي الوظائف باستخدام صيغة النقطة object.method() مع تمرير المعاملات المطلوبة.',
    'تطبق مفهوم التغليف (Encapsulation) وتعديل حالة الكائن الداخلية بأمان عبر الأساليب المخصصة.',
  ],
  cards: [
    {
      id: '12.3-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '12.3-hero',
          type: 'heroHook',
          data: {
            title: 'وظائف الكائنات Methods والتغليف Encapsulation',
            durationMin: 10,
            stationLabel: 'المحطة ١٢ · الدرس ٣ من ٣',
            goal: 'تمنح كائناتك القدرة على تنفيذ الأفعال وتغلف بياناتها لتحميها من التعديل العشوائي.',
            hook: 'حتى الآن كائناتنا كانت مجرد صناديق بيانات صامتة عندها اسم وطاقة.. لكن إيه رأيك نخلي الكائن يتحرك، يتكلم، ويشحن طاقته بنفسه داخل كبسولة تحمي بياناته؟! ده سحر الوظائف (Methods) والتغليف (Encapsulation)!',
            image: '/media/robot-siraj-path.jpg',
            starterChallenge: {
              prompt: 'لو عندنا كائن اسمه `car` وجواه وظيفة اسمها `honk()`، إزاي نخليه يطلق الصوت؟',
              options: [
                {
                  id: 'sc-func',
                  text: 'honk(car) — كدالة عادية خارجية',
                  isCorrect: false,
                  feedback: 'لو كتبناها كدالة عادية خارجية نكون رجعنا للبرمجة الإجرائية القديمة وضيعنا ميزة ارتباط الوظيفة بالكائن.',
                },
                {
                  id: 'sc-arrow',
                  text: 'car -> honk() — بأسهم التوجيه',
                  isCorrect: false,
                  feedback: 'لغة بايثون تستخدم معامل النقطة (.) البسيط والأنيق للوصول لجميع الخصائص والوظائف.',
                },
                {
                  id: 'sc-dot',
                  text: 'car.honk() — ننادي على الوظيفة عبر اسم الكائن والنقطة',
                  isCorrect: true,
                  feedback: 'إجابة عبقرية! الوظيفة Method مملوكة للكائن، لذلك ننادي عليها بنقطة من الكائن: car.honk().',
                },
              ],
              revealNote: 'القاعدة الذهبية: الوظائف داخل الكائنات تُستدعى بكتابة اسم الكائن ثم نقطة ثم اسم الوظيفة مع الأقواس: `object.method()`.',
            },
          },
        },
      ],
    },
    {
      id: '12.3-c2',
      title: 'كيف نكتب Method داخل الفئة؟',
      role: 'concept',
      requireInteraction: false,
      blocks: [
        {
          id: '12.3-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'فيديو وايت بورد (٢٣١ ثانية): وظائف الكائنات والكبسولة الواقية في بايثون',
            src: '/media/video-12-3.mp4',
            vttSrc: '/media/caption-12-3.vtt',
            durationSec: 231,
            transcript:
              'الكائن في بايثون مش مجرد كيس بيانات يا صاحبي، ده كمان عنده عضلات وأفعال بيقدر يعملها!\n' +
              'الأفعال دي بنسميها أساليب أو Methods؛ دوال داخل الكلاس بتتحكم في بيانات الكائن وتعدلها بـ self.\n' +
              'ومفهوم الكبسولة Encapsulation بيحمي البيانات جوه الكائن ويمنع التعديل العشوائي من برة.\n' +
              'بكده بتضمن إن برنامجك يفضل قوي ومستقر ومستحيل يبوظ بأخطاء غير مقصودة!',
          },
        },
        {
          id: '12.3-stepper',
          type: 'processStepper',
          data: {
            heading: 'خطوات بناء الوظائف واستدعائها في الكائنات',
            steps: [
              {
                id: 'st-def',
                title: '١. كتابة الدالة مع self',
                detail:
                  'نكتب def داخل الفئة ولا بد أن يكون أول معامل هو self حتى تتمكن الوظيفة من معرفة الكائن الذي يناديها والوصول لبياناته.',
                code: 'def speak(self):\n    print("مرحبًا، أنا الآلي:", self.name)',
              },
              {
                id: 'st-state',
                title: '٢. تعديل خصائص الكائن من الداخل',
                detail:
                  'تستطيع الوظيفة تعديل متغيرات الكائن، مثل زيادة الطاقة أو إنقاصها، مباشرة عبر self.energy.',
                code: 'def charge(self, amount):\n    self.energy += amount',
              },
              {
                id: 'st-call',
                title: '٣. استدعاء الوظيفة في البرنامج',
                detail:
                  'نستخدم معامل النقطة مع اسم الكائن المنشأ، وبايثون تمرر الكائن آليًا إلى self دون الحاجة لكتابته بالأقواس.',
                code: 'b = Bot("Atlas", 50)\nb.charge(30)  # أصبحت طاقته 80!',
              },
            ],
          },
        },
      ],
    },
    {
      id: '12.3-c2b',
      title: 'مفهوم التغليف (Encapsulation): كبسولة حماية البيانات',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '12.3-encap-text',
          type: 'richText',
          data: {
            heading: 'ما هو التغليف (Encapsulation) ولماذا نحمي بيانات الكائن؟',
            body: '**التغليف (Encapsulation)** هو أحد أهم مبادئ البرمجة كائنية التوجه، ويعني **تجميع البيانات (السمات Attributes) والوظائف التي تعمل عليها (الأساليب Methods) داخل وحدة واحدة هي الفئة (Class)**.\n\nوتسمح بايثون تقنيًا للشفرة الخارجية بتعديل السمات مباشرة (مثل `bot.energy = -200`)، لذا لا يمنع التجميع ذلك بالقوة، بل يوجّه الاستخدام المنضبط عبر أسلوب مخصص داخل الفئة مثل `charge()` يتحقق من القيمة أولاً ويحفظ اتساق الكائن.',
          },
        },
        {
          id: '12.3-encap-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'التعديل العشوائي مقابل التغليف الآمن عبر الأساليب',
            instruction: 'استعرض التبويبين لترى كيف يحمي التغليف بيانات الكائن من القيم غير المنطقية.',
            tabs: [
              {
                id: 'tab-unsafe',
                label: 'تعديل عشوائي من الخارج',
                badge: 'يعرض البيانات للخطأ',
                tone: 'coral',
                body: 'عندما نعدل السمات مباشرة دون ضوابط، قد يُدخل أحدهم قيمة سالبة أو خاطئة تفسد حالة الكائن.',
                bullets: [
                  'لا يوجد فحص للشروط قبل التعديل.',
                  'تنفصل البيانات عن القواعد المنطقية التي تحكمها.',
                  'يصعب صيانة الكود عندما يكبر البرنامج.',
                ],
                code: 'bot = Bot("Atlas", 50)\nbot.energy = -200  # قيمة غير منطقية بلا أي حماية!',
              },
              {
                id: 'tab-encap',
                label: 'التغليف عبر أسلوب مخصص (Encapsulation)',
                badge: 'حماية وتنظيم داخل الكبسولة',
                tone: 'emerald',
                body: 'نضع السمات والسلوك معًا داخل الفئة، وتمر تعديلات الحالة عبر أسلوب يتحقق من الشروط.',
                bullets: [
                  'تُحزم البيانات والعمليات معًا داخل فئة واحدة.',
                  'يرفض الأسلوب القيم غير الصالحة (مثل شحن سالب).',
                  'يحافظ الكائن على اتزانه وسلامة بياناته دائمًا.',
                ],
                code: 'def charge(self, amount):\n    if amount > 0:\n        self.energy += amount  # تعديل آمن ومضبوط!',
              },
            ],
          },
        },
      ],
    },
    {
      id: '12.3-c3',
      title: 'مثال محلول: فئة متكاملة تجمع السمات والأساليب والتغليف',
      role: 'example',
      requireInteraction: false,
      blocks: [
        {
          id: '12.3-codeview',
          type: 'codeView',
          data: {
            title: 'مثال محلول: نظام تقرير المتعلم (Learner Class)',
            code: 'class Learner:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\n\n    def calculate_grade(self):\n        # أسلوب يقرأ سمة الكائن عبر self ويحدد التقدير\n        if self.score >= 90:\n            return "ممتاز"\n        elif self.score >= 75:\n            return "جيد جداً"\n        else:\n            return "مقبول"\n\n    def print_report(self):\n        # استدعاء أسلوب آخر داخل نفس الكائن عبر self\n        grade = self.calculate_grade()\n        print("المتعلم:", self.name, "| الدرجة:", self.score, "| التقدير:", grade)\n\nlearner1 = Learner("أحمد", 92)\nlearner1.print_report()',
            caption: 'البيانات (name, score) والعمليات (calculate_grade, print_report) مغلفة معًا في فئة Learner.',
            runnable: true,
          },
        },
      ],
    },
    {
      id: '12.3-c4',
      title: 'توقّع قبل التشغيل (PRIMM)',
      role: 'example',
      requireInteraction: true,
      blocks: [
        {
          id: '12.3-predict',
          type: 'predictOutput',
          data: {
            title: 'تتبع تغيّر حالة الكائن عبر الأساليب المغلّفة',
            prompt: 'تتبّع تنفيذ الكود التالي بدقة: ماذا سيطبع على الشاشة؟',
            code: 'class Bot:\n    def __init__(self, name, energy):\n        self.name = name\n        self.energy = energy\n\n    def charge(self, amount):\n        if amount > 0:\n            self.energy = self.energy + amount\n\nb = Bot("Nova", 40)\nb.charge(35)\nb.charge(-10)\nprint(b.name, b.energy)',
            runnable: true,
            expectedOutput: 'Nova 75',
            options: [
              {
                id: 'p1',
                text: 'Nova 65',
                isCorrect: false,
                feedback: 'أسلوب charge() يحمي الطاقة بشرط if amount > 0، لذلك تجاهل القيمة السالبة -10.',
              },
              {
                id: 'p2',
                text: 'Nova 40',
                isCorrect: false,
                feedback: 'استدعاء b.charge(35) زاد الطاقة من 40 إلى 75 بنجاح.',
              },
              {
                id: 'p3',
                text: 'Nova 30',
                isCorrect: false,
                feedback: 'الاستدعاء الأول أضاف 35، والاستدعاء الثاني بقيمة سالبة تم رفضه بفضل التغليف.',
              },
              {
                id: 'p4',
                text: 'Nova 75',
                isCorrect: true,
                feedback: 'توقّع ممتاز! أضافت charge(35) الطاقة لتصبح 75، ثم حمى شرط التغليف الطاقة من القيمة السالبة -10.',
              },
            ],
            explanation: 'الأسلوب المغلّف charge() سمح بزيادة 35 (40 + 35 = 75) ومنع القيمة السالبة -10 من إفساد الطاقة.',
          },
        },
      ],
    },
    {
      id: '12.3-c5',
      title: 'خلّي بالك! فخ نسيان self في تعريف الـ Method',
      role: 'warning',
      requireInteraction: true,
      blocks: [
        {
          id: '12.3-warn',
          type: 'calloutWarning',
          data: {
            variant: 'warning',
            title: 'قواعد ذهبية عند كتابة وظائف الكائنات',
            body: '• كل أسلوب (Method) داخل الفئة يجب أن يبدأ بالمعامل `self` حتى لو لم يأخذ أي معاملات أخرى، مثل `def speak(self):`.\n• للوصول لسمة الكائن داخل الأسلوب نكتب `self.energy` وليس `energy` وحدها.',
          },
        },
        {
          id: '12.3-bug',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'صيد خطأ نسيان self داخل Method',
            prompt: 'عند استدعاء `r.speak()` ينهار الكود بخطأ `TypeError`! اضغط على السطر الذي سبّب الخطأ:',
            codeLines: [
              'class Bot:',
              '    def __init__(self, name):',
              '        self.name = name',
              '    def speak():',
              '        print("Hello!")',
              'r = Bot("Atlas")',
              'r.speak()',
            ],
            bugLine: 4,
            lineFeedback: {
              1: 'تعريف الفئة Bot سليم.',
              2: 'دالة البناء __init__(self, name) مكتوبة بشكل سليم.',
              3: 'حفظ الاسم في self.name سليم.',
              4: 'هنا الخطأ! تعريف def speak(): بدون self يجعل بايثون تفشل عند استدعاء r.speak() لأنها تمرر r تلقائيًا!',
              5: 'سطر الطباعة سليم في ذاته.',
              6: 'إنشاء الكائن r سليم.',
              7: 'استدعاء r.speak() صحيح، لكنه كشف غياب self في السطر الرابع.',
            },
            fixedLine: '    def speak(self):',
            fixExplanation: 'يجب وضع self كأول معامل في أي Method داخل الفئة حتى تستقبل الكائن الممرر تلقائيًا عند الاستدعاء.',
          },
        },
      ],
    },
    {
      id: '12.3-c6',
      title: 'تمرين موجّه · أكمل تحديث طاقة الآلي',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '12.3-codelab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'مشروع محاكي شاحن طاقة الآلي',
            prompt: 'أكمل مكان `___` داخل دالة `charge()` لزيادة طاقة الآلي الحالية بمقدار `amount` المضاف.',
            starterCode: 'class Bot:\n    def __init__(self, name, energy):\n        self.name = name\n        self.energy = energy\n    def charge(self, amount):\n        self.energy = ___\n\nb = Bot("Atlas", 50)\nb.charge(30)\nprint("Final Energy:", b.energy)',
            solutionCode: 'class Bot:\n    def __init__(self, name, energy):\n        self.name = name\n        self.energy = energy\n    def charge(self, amount):\n        self.energy = self.energy + amount\n\nb = Bot("Atlas", 50)\nb.charge(30)\nprint("Final Energy:", b.energy)',
            quickChips: ['self.energy + amount', 'amount', 'self.energy', 'energy + 30'],
            checks: [
              {
                id: 'chk-charge',
                label: 'شحن طاقة الآلي وطباعة المجموع بنجاح',
                stdin: [],
                expectedOutputRegex: 'Final Energy: 80',
              },
            ],
            hint: 'الهدف: حساب الطاقة الجديدة بجمع الطاقة المخزنة داخل الكائن الحالي مع مقدار الشحن الممرر للدالة.',
            hints: [
              'الهدف: تحديث سمة الطاقة الحالية بحيث تزيد بمقدار amount دون أن تُستبدل به.',
              'نصل لطاقة الكائن الحالية عبر معامل الذات (self) ونقطة، ثم نجمع عليها المعامل amount.',
              'اكتب عبارة الجمع بين سمة طاقة الكائن الحالي والمعامل amount مكان ___ ثم شغّل وتحقق.',
            ],
          },
        },
      ],
    },
    {
      id: '12.3-c6s',
      title: 'تجميع جزئي · رتّب كتل الفئة وأسلوب التحديث المحمي',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '12.3-scaffold',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt:
              'قبل بناء محفظتك `Wallet` من الصفر، رتّب السطور لبناء فئة `Bank` فيها `__init__` وأسلوب `add(self, cash)` يحمي من القيم السالبة، ثم إنشاء كائن واستدعاء الأسلوب:',
            items: [
              { id: 's1', label: '`class Bank:`' },
              { id: 's2', label: '`    def __init__(self, total):`' },
              { id: 's3', label: '`        self.total = total`' },
              { id: 's4', label: '`    def add(self, cash):`' },
              { id: 's5', label: '`        if cash > 0:`' },
              { id: 's6', label: '`            self.total += cash`' },
              { id: 's7', label: '`acc = Bank(50)`' },
              { id: 's8', label: '`acc.add(25)`' },
            ],
            correctOrder: ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8'],
            feedback: {
              correct: 'إتقان واضح لهيكل OOP! أصبحت الإزاحة بين الفئة والدوال والشرط داخل الأسلوب واستدعاؤه واضحة تمامًا.',
              incorrect: 'تذكّر الإزاحة المتدرجة: `class Bank:` ثم `__init__` وسطرها، ثم `add` وشرطه `if cash > 0:` وزيادة `self.total`، وأخيرًا إنشاء `acc` ثم `acc.add(25)`.',
            },
          },
        },
      ],
    },
    {
      id: '12.3-c6b',
      title: 'جرّب بنفسك · بناء محفظة إلكترونية بتغليف آمن',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '12.3-freerun',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'مشروع المحطة: فئة Wallet بأسلوب الإيداع المغلّف',
            prompt: 'صمّم فئة `Wallet` تحتوي على `__init__(self, owner, balance)`، وأسلوب `deposit(self, amount)` يزيد الرصيد فقط إذا كان `amount > 0` (ويتجاهل القيم السالبة)، وأسلوب `show(self)` يطبع `"Balance:", self.balance`. أنشئ `w = Wallet("Salma", 100)`، ثم استدعِ `w.deposit(50)` و `w.show()`، ثم استدعِ `w.deposit(-20)` و `w.show()` مرة أخرى للتأكد من بقاء الرصيد `150`.',
            starterCode: '# ١. عرّف الفئة Wallet مع __init__ و deposit و show\n\n# ٢. أنشئ w وأودع 50 ثم اعرض الرصيد، ثم جرّب w.deposit(-20) واعرض الرصيد مجددًا\n',
            solutionCode: 'class Wallet:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.balance = balance\n    def deposit(self, amount):\n        if amount > 0:\n            self.balance = self.balance + amount\n    def show(self):\n        print("Balance:", self.balance)\n\nw = Wallet("Salma", 100)\nw.deposit(50)\nw.show()\nw.deposit(-20)\nw.show()',
            quickChips: ['    def __init__(self, owner, balance):', '    def __init__(owner, balance):', '    def deposit(self, amount):', '        if amount > 0:', 'w = Wallet("Salma", 100)'],
            checks: [
              {
                id: 'chk-wallet-balance',
                label: 'طباعة Balance: 150 بعد إيداع 50',
                stdin: [],
                expectedOutputRegex: 'Balance: 150',
              },
              {
                id: 'chk-wallet-guard',
                label: 'تجاهل الإيداع السالب w.deposit(-20) وبقاء Balance: 150',
                stdin: [],
                expectedOutputRegex: 'Balance:\\s*150\\s*\\n\\s*Balance:\\s*150',
              },
            ],
            hint: 'اجمع السمات والأساليب داخل فئة واحدة: التهيئة في __init__، وفحص amount > 0 داخل deposit، والطباعة داخل show، ثم اختبر الإيداع الموجب والسالب بـ w.show().',
            hints: [
              'الهدف: تطبيق التغليف بحيث يمر تعديل الرصيد عبر أسلوب deposit الآمن الذي يرفض القيم السالبة.',
              'تذكر وضع self كأول معامل في __init__ و deposit و show، وإحاطة تحديث self.balance بالشرط if amount > 0:.',
              'أنشئ w = Wallet("Salma", 100)، واستدعِ w.deposit(50) ثم w.show()، ثم w.deposit(-20) ثم w.show() للتحقق من بقاء Balance: 150.',
            ],
          },
        },
      ],
    },
    {
      id: '12.3-c7',
      title: 'التحقق السريع',
      role: 'quickCheck',
      requireInteraction: true,
      blocks: [
        {
          id: '12.3-q1',
          type: 'quizQuestion',
          data: {
            question: 'ماذا يعني مبدأ التغليف (Encapsulation) في البرمجة كائنية التوجه؟',
            multiple: false,
            scored: false,
            options: [
              {
                id: 'a',
                text: 'كتابة جميع أوامر البرنامج داخل دالة واحدة طويلة بدون فئات',
                isCorrect: false,
                feedback: 'هذا هو الأسلوب الإجرائي التقليدي، وليس مبدأ التغليف في OOP.',
              },
              {
                id: 'b',
                text: 'منع إنشاء أكثر من كائن واحد من نفس الفئة',
                isCorrect: false,
                feedback: 'يمكن إنشاء كائنات متعددة بحرية من نفس الفئة؛ التغليف يتعلق بحماية وتنظيم البيانات والأساليب.',
              },
              {
                id: 'c',
                text: 'تحويل الأرقام إلى نصوص قبل طباعتها على الشاشة',
                isCorrect: false,
                feedback: 'تحويل الأنواع (Type Casting) مفهوم مختلف تمامًا عن التغليف الكائني.',
              },
              {
                id: 'd',
                text: 'تجميع البيانات والأساليب المرتبطة بها داخل الفئة لتوجيه التعديل عبر أساليب منضبطة',
                isCorrect: true,
                feedback: 'إجابة دقيقة! التغليف يجمع السمات والأساليب داخل كبسولة واحدة وينظّم طرق تعديل البيانات عبر أساليب موثّقة (بينما يظل التعديل المباشر متاحًا تقنيًا في بايثون إذا لم نستخدم أساليب الفحص).',
              },
            ],
            explanation: 'التغليف (Encapsulation) هو تجميع البيانات (السمات) والعمليات (الأساليب) داخل وحدة واحدة لتوجيه تعديل البيانات عبر أساليب منضبطة بدل التعديل المباشر العشوائي من الخارج.',
          },
        },
      ],
    },
    {
      id: '12.3-c8',
      title: 'خلاصة المحطة وقاعدتك الذهبية',
      role: 'summary',
      blocks: [
        {
          id: '12.3-summary',
          type: 'richText',
          data: {
            heading: 'حصاد المحطة الثانية عشرة: كائنات بايثون في قبضتك!',
            calloutStyle: 'summary',
            body: 'مبروك يا صديقي البطل! لقد أتممت بنجاح أهم ركائز البرمجة الحديثة (OOP):\n\n• **الفئة (Class):** القالب العام ومصنع الكائنات.\n• **الكائن (Object):** الكيان الحي الحقيقي المستقل في الذاكرة.\n• **دالة البناء (`__init__`) والمعامل `self`:** إعداد بيانات كل كائن في لحظة ولادته دون اختلاط.\n• **الوظائف (Methods) والتغليف (Encapsulation):** حزم البيانات وسلوكياتها داخل الفئة لحمايتها وتعديلها بأمان عبر `object.method()`.\n\nأنت الآن جاهز للاختبار الختامي للمحطة وتثبيت كل هذه المفاهيم في جيبك البرمجي!',
          },
        },
      ],
    },
  ],
  summary: 'شرح وظائف الكائنات Methods ومفهوم التغليف Encapsulation وبناء مشروع محاكي الآلي والمحفظة.',
  sources: [],
  additionalSources: [
    {
      id: 'nb-12-3-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'وظائف الكائنات Methods والتغليف ومحاكي الآلي.',
      bullets: [
        'الوظيفة Method دالة داخل الفئة تتحكم في سلوكيات الكائن وتعديل بياناته.',
        'أول معامل في أي Method يستقبل الكائن المستهدف (ويُسمى اصطلاحًا self).',
        'الاستدعاء يتم عبر النقطة: bot.charge(30).',
        'مبدأ التغليف Encapsulation يجمع البيانات مع أساليبها الموثّقة لتشجيع التعديل المنضبط بدل التعديل الخارجي المباشر.',
      ],
    },
    {
      id: 'nb-12-3-faq',
      type: 'faq',
      title: 'أسئلة شائعة',
      items: [
        {
          id: 'faq-12-3-1',
          question: 'كيف يُمكّن المعامل self الأساليب (Methods) من تعديل سلوك الكائن وبياناته؟',
          answer: 'يتيح self للأسلوب المعرّف داخل الفئة الوصول المباشر لسمات الكائن الحالي وتعديل قيمها (مثل التعديل على self.score) وانعكاس ذلك السلوك على الكائن نفسه.',
        },
        {
          id: 'faq-12-3-2',
          question: 'ما المبدأ البرمجي الذي ينظّم حماية البيانات عبر جمعها مع أساليبها داخل الكائن؟',
          answer: 'هو مبدأ التغليف أو كبسولة البيانات (Encapsulation)، والذي يجمع البيانات والأساليب المرتبطة بها في وحدة واحدة لتوجيه التعديلات عبر دوال الفئة المتحققة؛ مع الانتباه إلى أن بايثون تسمح تقنيًا بالوصول المباشر للسمات من الخارج مثل obj.attr = ... لذا يُنصح بالالتزام باستخدام الأساليب.',
        },
      ],
    },
    {
      id: 'nb-12-3-mindmap',
      type: 'mindmap',
      title: 'خريطة ذهنية للدرس',
      root: {
        id: 'mm-12-3',
        label: '١٢.٣ الوظائف والتغليف (Methods & Encapsulation)',
        children: [
          { id: 'mm-12-3-methods', label: 'الأساليب/الوظائف (Methods) هي دوال داخل الفئة تعبّر عن سلوك الكائن' },
          { id: 'mm-12-3-self-access', label: 'تستخدم الأساليب self للوصول لسمات الكائن وتعديل حالتها مثل r1.charge(20)' },
          { id: 'mm-12-3-encapsulation', label: 'كبسولة البيانات (Encapsulation) تجمع السمات والأساليب وتوجّه التحديثات عبر دوال منضبطة' },
          { id: 'mm-12-3-app', label: 'تطبيق عملي: نظام إدارة بيانات المتعلم لحساب التقدير وطباعة التقرير' },
        ],
      },
    },
    {
      id: 'nb-12-3-glossary',
      type: 'glossary',
      title: 'أهم المصطلحات',
      terms: [
        {
          id: 'g123-1',
          termAr: 'الأسلوب / الوظيفة',
          termEn: 'Method',
          definition: 'دالة معرّفة داخل الفئة تمثل سلوكًا أو فعلاً يطبقه الكائن وتستقبل الكائن في معاملها الأول (اصطلاحًا self).',
        },
        {
          id: 'g123-2',
          termAr: 'السلوك',
          termEn: 'Behavior',
          definition: 'الأفعال والعمليات البرمجية التي ينفذها الكائن اعتمادًا على سماته.',
        },
        {
          id: 'g123-3',
          termAr: 'كبسولة البيانات (التغليف)',
          termEn: 'Encapsulation',
          definition: 'جمع البيانات والأساليب داخل فئة واحدة لتشجيع التعديل المنضبط عبر أساليبها بدل التعديل العشوائي المباشر من الخارج.',
        },
      ],
    },
  ],
  nextStep: {
    kind: 'stationQuiz',
    targetId: 'station-12',
    label: 'الاختبار الختامي: قياس إتقان أساسيات OOP',
  },
};
