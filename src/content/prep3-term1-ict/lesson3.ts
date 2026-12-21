import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import {
  ICT_SOURCE_TAG_MCQ_PREFIX,
  ICT_SOURCE_TAG_TF_PREFIX,
} from './constants';
import { ICT_U1_L3_FLASHCARDS } from './flashcards';

export const ICT_L3_RUBRIC_ACTIVITY: QuestionRubric = {
  questionId: 'ict-q-l3-s4-lists-strings',
  courseId: 'prep3-term1-ict',
  lessonId: 'ict-p3t1-u1-l3',
  sectionId: 'ict-p3t1-u1-l3-s4',
  prompt:
    'قارن بين السلسلة النصية (String) والقائمة (List) من حيث الأقواس المحيطة ونوع البيانات والقابلية للتعديل، ثم اشرح وظيفة الدالة `list(text)` مع مثال، وكيف تحوّل النص `"ali"` إلى قائمة حروف معدَّلة يكون حرفها الأول `"A"` (`[\'A\', \'l\', \'i\']`) رغم أن النصوص غير قابلة للتعديل؟',
  modelAnswer:
    '١. السلسلة النصية (String) تُحاط بعلامتي تنصيص `" "` أو `\' \'` وتخزن حروفًا وأرقامًا ورموزًا كنص موحد، وهي غير قابلة للتعديل (Immutable) فلا يُسمح بتغيير حرف فيها مباشرة.\n٢. القائمة (List) تُحاط بقوسين مربعين `[ ]` وتقبل أي نوع من البيانات (أرقام، نصوص، قيم منطقية)، وهي قابلة للتعديل (Mutable) وتدعم تغيير العناصر وإضافة عنصر بـ `append()` أو حذفه بـ `remove()`.\n٣. تحوّل الدالة `list(text)` السلسلة النصية إلى قائمة من الحروف المنفصلة لتسهيل التعامل معها وفحصها وتعديلها، مثل `list("hello")` التي تعطي `[\'h\', \'e\', \'l\', \'l\', \'o\']`.\n٤. لتحويل `"ali"` إلى قائمة حروف معدَّلة نكتب `chars = list("ali")`، ثم نعدّل العنصر الأول مباشرة عبر `chars[0] = "A"` لتصبح القائمة `[\'A\', \'l\', \'i\']`.',
  requiredConcepts: [
    'المقارنة بين السلسلة النصية (علامتا تنصيص، حروف/نص موحد، غير قابلة للتعديل Immutable) والقائمة (أقواس مربعة [ ]، أي نوع بيانات، قابلة للتعديل Mutable)',
    'ذكر دوال القائمة append() للإضافة في النهاية وremove() للحذف',
    'توضيح وظيفة list(text) في تحويل السلسلة النصية إلى قائمة من الحروف المنفصلة مع مثال',
    'تطبيق التحويل لتعديل الحرف الأول في قائمة حروف "ali" عبر chars = list("ali") ثم chars[0] = "A" لتنتج [\'A\', \'l\', \'i\']',
  ],
  acceptedFormulas: [
    'chars = list("ali")',
    'chars[0] = "A"',
    'list(text)',
    'Immutable',
    'Mutable',
  ],
  commonMisconceptions: [
    'الاعتقاد بأن السلسلة النصية قابلة للتعديل المباشر مثل word[0] = "A"',
    'الخلط بين علامتي التنصيص للسلسلة النصية والأقواس المربعة [ ] للقائمة',
    'الاعتقاد بأن list("hello") تضع الكلمة كلها كعنصر واحد ["hello"] بدل تفكيكها إلى حروف',
  ],
  gradeLevel: 'prep3',
};

export const ICT_LESSON_3: LessonPack = {
  id: 'ict-p3t1-u1-l3',
  courseId: 'prep3-term1-ict',
  unitId: 'ict-p3t1-u1',
  order: 3,
  title: 'السلاسل النصية Strings والقوائم Lists في لغة Python',
  subtitle:
    'الفهرسة الموجبة والسالبة، عمليات النصوص والقوائم، التحويل بـ list()، وكسر الحلقة بـ break في مشاريع الكتاب',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'ict/u1/cover-l3.png',
  summary:
    'يتعلّم المتعلم التعامل مع السلاسل النصية (Strings) عبر حساب الطول len() والفهرسة الموجبة والسالبة [0] و[-1] والتكرار بـ for والبحث بـ in والتحويل بـ upper() وlower()، ثم ينتقل إلى القوائم (Lists) القابلة للتعديل [ ] وعملياتها append() وremove() والربط بينها وبين النصوص بدالة list(text)، وصولًا إلى تنفيذ مشروعي الكتاب (فلترة الأسماء وفحص قوة كلمة المرور) باستخدام أدوات المنهج الأساسية فقط.',
  objectives: [
    'يشرح معنى السلاسل النصية (Strings) والقوائم (Lists) ويميّز بين خصائص كل منهما.',
    'يستخدم الفهرسة الموجبة والسالبة ودوال len() وin وupper() وlower() وappend() وremove() وlist() بدقة.',
    'يكتب برامج عملية باستخدام الحلقات التكرارية مع النصوص والقوائم وكلمة break لتنفيذ مشاريع الكتاب.',
  ],
  prevLessonId: 'ict-p3t1-u1-l2',
  nextLessonId: 'ict-p3t1-u1-l4',
  mediaAssets: [
    'ict/u1/cover-l3.png',
    'ict/u1/fig-indexing-immutability.png',
    'ict/u1/fig-list-operations.png',
    'ict/u1/mindmap-l3.png',
    'ict/u1/infographic-l3.png',
    'ict/u1/summary-l3.mp3',
    'ict/u1/summary-l3.vtt',
    'ict/u1/video-l3.mp4',
    'ict/u1/video-l3.vtt',
  ],
  flashcards: ICT_U1_L3_FLASHCARDS,
  sections: [
    // =======================================================================
    // Section 1: Intro & Concept — السلاسل النصية Strings وفهرسة الحروف
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l3-s1',
      title: 'أولًا: السلاسل النصية Strings وفهرسة الحروف',
      kind: 'intro',
      tiles: [
        {
          id: 'ict-t-u1-l3-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس الثالث: السلاسل النصية Strings والقوائم Lists في Python',
            subtitle: 'الوحدة الأولى: الذكاء الاصطناعي ولغات البرمجة (كتاب الوزارة ص ٣١–٤٢)',
            badge: 'الدرس ٣ من ٥',
            durationMin: 25,
            image: 'ict/u1/cover-l3.png',
            body: 'تعلّمنا في الدروس السابقة كيف نخزّن قيمة واحدة داخل المتغير، وكيف نبني الشروط والحلقات. أما اليوم فننتقل إلى خطوة جديدة أساسية في البرمجة: **كيف نتعامل مع النصوص وحروفها (Strings)**، و**كيف نخزّن مجموعة من القيم داخل متغير واحد قابل للتعديل باستخدام القوائم (Lists)**.',
          },
        },
        {
          id: 'ict-t-u1-l3-s1-objectives',
          type: 'checklist',
          data: {
            heading: 'أهداف الدرس (كتاب الوزارة ص ٣٢)',
            intro: 'بنهاية هذا الدرس ستكون قادرًا على تحقيق الأهداف التالية:',
            items: [
              {
                id: 'ict-l3-obj-1',
                text: 'فهم معنى السلسلة النصية (String) والقائمة (List) والفرق الجوهري بينهما.',
              },
              {
                id: 'ict-l3-obj-2',
                text: 'الوصول إلى الحروف والعناصر بالفهرسة الموجبة [0] والسالبة [-1]، وحساب الطول بـ len()، والبحث بـ in.',
              },
              {
                id: 'ict-l3-obj-3',
                text: 'تعديل القوائم بـ append() وremove()، وتحويل النص إلى قائمة حروف عبر list(text)، والتحكم بالحلقة بـ break.',
              },
            ],
          },
        },
        {
          id: 'ict-t-u1-l3-s1-str-model',
          type: 'richText',
          data: {
            heading: 'النموذج الذهني: السلسلة النصية وعملياتها الخمس (ص ٣٢–٣٣)',
            variant: 'callout',
            body: '**التعريف:** السلسلة النصية (`String`) هي مجموعة من الحروف والأرقام والرموز محاطة بعلامتي تنصيص مزدوجتين `" "` أو مفردتين `\' \'`، مثل `name = "Ahmed"`. وهي **غير قابلة للتعديل (`Immutable`)** بعد إنشائها.\n\n**العمليات الأساسية على السلاسل النصية:**\n١. **حساب الطول `len(text)`:** تُرجع عدد الحروف والمسافات والرموز داخل النص (ففي `"hello"` الناتج `5`).\n٢. **الوصول للحروف (`Index`):** يبدأ العدّ الموجب دائمًا من **`0`** لا من `1`؛ وآخر فهرس موجب لأي نص طوله `n` هو `n - 1` (وطلب `text[n]` يُطلق خطأ **`IndexError`**). كما يبدأ العدّ السالب من **`-1`** للوصول إلى الحرف الأخير من اليمين.\n٣. **التكرار بالحلقة (`for letter in text:`):** يمرّ على حروف النص حرفًا تلو الآخر.\n٤. **البحث بالمعامل `in`:** يتحقق هل الحرف موجود داخل النص، ويُرجع قيمة منطقية **`True`** أو **`False`**.\n٥. **تحويل حالة الحروف (`.upper()` و`.lower()`):** تُرجع `text.upper()` نسخة جديدة بحروف كبيرة، و`text.lower()` نسخة بحروف صغيرة دون تغيير المتغير الأصلي.',
          },
        },
        {
          id: 'ict-t-u1-l3-s1-index-table',
          type: 'dataTable',
          data: {
            heading: 'خريطة الفهرسة الموجبة والسالبة لكلمة "hello" (كتاب الوزارة ص ٣٣)',
            caption: 'العدّ الموجب يبدأ من 0 من اليسار، والعدّ السالب يبدأ من -1 من اليمين:',
            headers: ['نوع الترقيم', 'الحرف ١', 'الحرف ٢', 'الحرف ٣', 'الحرف ٤', 'الحرف ٥'],
            highlightColumn: 1,
            rows: [
              ['الحروف', 'h', 'e', 'l', 'l', 'o'],
              ['الترقيم الموجب', '0', '1', '2', '3', '4'],
              ['الترقيم السالب', '-5', '-4', '-3', '-2', '-1'],
            ],
          },
        },
        {
          id: 'ict-t-u1-l3-s1-fig-index',
          type: 'imageTile',
          data: {
            src: 'ict/u1/fig-indexing-immutability.png',
            alt: 'خريطة الفهرسة الموجبة والسالبة لكلمة hello والفرق بين ثبات النصوص ومرونة القوائم',
            caption: 'الفهرسة من اليسار (0..4) ومن اليمين (-1..-5) لكلمة "hello"، ولماذا يرفع تعديل النص TypeError بينما تقبل القائمة التعديل (ص ٣٢–٣٥).',
            aspectRatio: '16/10',
            zoomable: true,
            kind: 'diagram',
          },
        },
        {
          id: 'ict-t-u1-l3-s1-cv-ops',
          type: 'codeView',
          data: {
            title: 'مثال محلول (ص ٣٢–٣٣): الطول والفهرسة والبحث وتحويل الحروف',
            code: 'text = "hello"\nprint("Length:", len(text))\nprint("First:", text[0])\nprint("Last:", text[-1])\nprint("Has h:", "h" in text)\nprint("Upper:", text.upper())\nprint("Lower:", text.lower())',
            runnable: true,
            highlightLines: [2, 3, 4, 5, 6, 7],
            caption:
              'جرّب تشغيل الكود: طول "hello" هو 5، وtext[0] هي h، وtext[-1] هي o، و"h" in text تعطي True، وtext.upper() تعطي HELLO.',
          },
        },
        {
          id: 'ict-t-u1-l3-s1-cv-loop',
          type: 'codeView',
          data: {
            title: 'مثال محلول (ص ٣٣): التكرار على حروف السلسلة النصية بحلقة for',
            code: 'for letter in "hello":\n    print(letter)',
            runnable: true,
            caption:
              'تمرّ الحلقة على حروف الكلمة واحدًا تلو الآخر وتطبع كل حرف في سطر مستقل: h ثم e ثم l ثم l ثم o.',
          },
        },
        {
          id: 'ict-t-u1-l3-s1-po-str',
          type: 'predictOutput',
          data: {
            title: 'توقّع المخرج: الطول والفهرس السالب وتحويل الحروف',
            prompt: 'تتبّع السلسلة النصية `"Cairo"` وتوقّع المخرج الدقيق عند تشغيل الكود التالي:',
            code: 'city = "Cairo"\nprint(len(city))\nprint(city[-1])\nprint(city.upper())',
            runnable: true,
            expectedOutput: '5\no\nCAIRO',
            options: [
              {
                id: 'po-s1-a',
                text: '5 ثم o ثم CAIRO',
                expectedOutput: '5\no\nCAIRO',
                isCorrect: true,
                feedback:
                  'توقّع ممتاز يا متعلم! طول "Cairo" يساوي 5 حروف، وcity[-1] يرجع آخر حرف وهو "o"، وcity.upper() تحوّل الحروف كلها إلى كبيرة "CAIRO".',
              },
              {
                id: 'po-s1-b',
                text: '4 ثم C ثم Cairo',
                isCorrect: false,
                feedback:
                  'انتبه: len() تحسب عدد الحروف الفعلي (5 حروف) وليس أعلى فهرس (4)، و[-1] يرجع آخر حرف لا الأول.',
              },
              {
                id: 'po-s1-c',
                text: '5 ثم r ثم CAIRO',
                isCorrect: false,
                feedback:
                  'الحرف "r" يقع في الفهرس [-2] قبل الأخير، أما الفهرس [-1] فيشير دائمًا إلى آخر حرف وهو "o".',
              },
              {
                id: 'po-s1-d',
                text: 'خطأ IndexError لأن الفهرس -1 سالب',
                isCorrect: false,
                feedback:
                  'الفهارس السالبة صحيحة تمامًا في Python وتبدأ من -1 للحرف الأخير من اليمين.',
              },
            ],
            explanation:
              'الدالة len("Cairo") تعطي 5، والفهرس [-1] يصل إلى الحرف الأخير "o"، والدالة .upper() تُرجع "CAIRO".',
          },
        },
        {
          id: 'ict-t-u1-l3-s1-sb-index',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'اكتشف خطأ تجاوز الفهرس (IndexError)',
            prompt:
              'يحاول هذا الكود طباعة الحرف الأخير من الكلمة `"Egypt"`، لكنه يتوقف بخطأ `IndexError: string index out of range`! اضغط على السطر الخاطئ وأصلحه:',
            code: 'word = "Egypt"\nprint("Length:", len(word))\nprint(word[5])',
            bugLine: 3,
            fixedLine: 'print(word[-1])',
            lineFeedback: {
              1: 'السطر ١ سليم: تعريف السلسلة النصية "Egypt" صحيح.',
              2: 'السطر ٢ سليم: len(word) يحسب عدد الحروف وهو 5.',
            },
            fixExplanation:
              'بما أن العدّ يبدأ من صفر، فإن كلمة "Egypt" المكوّنة من 5 حروف فهارسها الموجبة هي 0 و1 و2 و3 و4 فقط؛ لذلك طلب word[5] يخرج عن النطاق ويسبب IndexError. للوصول إلى آخر حرف بأمان نستخدم الفهرس السالب word[-1] (أو word[4]).',
          },
        },
        {
          id: 'ict-t-u1-l3-s1-cl-fill',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'تدريب موجّه (١): إكمال فحص الحرف الأخير من النص',
            prompt:
              'أكمل موضع `___` في السطر الثالث ليطبع البرنامج الحرف الأخير من الكلمة المدخلة `word` باستخدام الفهرس السالب:',
            starterCode:
              'word = input()\nprint(len(word))\nprint(___)\nprint("a" in word.lower())',
            solutionCode:
              'word = input()\nprint(len(word))\nprint(word[-1])\nprint("a" in word.lower())',
            checks: [
              {
                id: 'ict-c-l3-s1-sara',
                label: 'النص "Sara" يطبع 4 ثم a ثم True',
                stdin: ['Sara'],
                expectedOutputRegex: '^4\\na\\nTrue$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l3-s1-ahmed',
                label: 'النص "Ahmed" يطبع 5 ثم d ثم True',
                stdin: ['Ahmed'],
                expectedOutputRegex: '^5\\nd\\nTrue$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l3-s1-python',
                label: 'النص "Python" يطبع 6 ثم n ثم False',
                stdin: ['Python'],
                expectedOutputRegex: '^6\\nn\\nFalse$',
                fullStdout: true,
              },
            ],
            hint: 'استخدم الفهرس السالب [-1] للوصول إلى آخر حرف في word بغض النظر عن طولها.',
            hints: [
              'تذكّر جدول الفهرسة في ص ٣٣: الفهرس [0] للحرف الأول، أما الحرف الأخير فله فهرس سالب ثابت.',
              'الفهرس السالب للحرف الأخير هو -1.',
              'استبدل ___ بالعبارة: word[-1]',
            ],
            quickChips: ['word[-1]', 'word[0]', 'word.upper()'],
          },
        },
      ],
    },

    // =======================================================================
    // Section 2: Concept — القوائم Lists والربط بينها وبين النصوص
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l3-s2',
      title: 'ثانيًا: القوائم Lists والربط بينها وبين النصوص',
      kind: 'concept',
      tiles: [
        {
          id: 'ict-t-u1-l3-s2-list-model',
          type: 'richText',
          data: {
            heading: 'النموذج الذهني: القوائم القابلة للتعديل وربطها بالنصوص (ص ٣٤–٣٦)',
            variant: 'callout',
            body: '**تعريف القائمة (`List`):** هي مجموعة مرتبة من القيم داخل قوسين مربعين `[ ]`، ويمكن أن تحتوي على أي نوع من البيانات (أرقام صحيحة، عشرية، نصوص، قيم منطقية `True / False`)، وهي **قابلة للتعديل (`Mutable`)** بعد إنشائها.\n\n**أهم عمليات القوائم والتحكم بالحلقة:**\n١. **الوصول والتعديل بالفهرس:** `names[0]` تُرجع العنصر الأول، ويمكن تعديل عنصر موجود مباشرة عبر `names[0] = "Omar"`.\n٢. **الإضافة والحذف:** `names.append("Sara")` تضيف عنصرًا جديدًا في **نهاية** القائمة، بينما `names.remove("Ali")` تحذف العنصر المحدد من القائمة.\n٣. **تحويل النص إلى قائمة حروف (`list(text)`):** تفكّك السلسلة النصية إلى قائمة من الحروف المنفصلة لتسهيل الفحص والتعديل، مثل `letters = list("hello")`.\n٤. **التكرار وكسر الحلقة (`break`):** نمرّ على عناصر القائمة عبر `for item in items:`، وعند تحقق شرط البحث نستخدم **`break`** للتوقف فورًا وتجنب الفحص الزائد.',
          },
        },
        {
          id: 'ict-t-u1-l3-s2-compare-table',
          type: 'dataTable',
          data: {
            heading: 'جدول المقارنة الجوهري: السلسلة النصية (String) مقابل القائمة (List) (ص ٣٥)',
            caption: 'أوجه الاختلاف الأساسية بين النوعين وفق كتاب الوزارة:',
            headers: ['الخاصية', 'القائمة (List)', 'السلسلة النصية (String)'],
            highlightColumn: 1,
            rows: [
              ['نوع البيانات', 'أي نوع (أرقام، نصوص، قيم منطقية)', 'حروف وأرقام ورموز كنص موحد'],
              ['القابلية للتعديل', 'قابلة للتعديل (Mutable)', 'غير قابلة للتعديل (Immutable)'],
              ['علامة الإحاطة', 'قوسان مربعان [ ]', 'علامتا تنصيص " " أو \' \''],
              ['تغيير عنصر مباشر', 'مسموح (items[0] = "new")', 'غير مسموح (يسبب TypeError)'],
            ],
          },
        },
        {
          id: 'ict-t-u1-l3-s2-fig-list',
          type: 'imageTile',
          data: {
            src: 'ict/u1/fig-list-operations.png',
            alt: 'عمليات القوائم الأساسية list وappend وremove والمرور بـ for والتوقف المبكر بـ break',
            caption: 'تفكيك النص بـ list()، الإضافة في النهاية بـ append()، الحذف بـ remove()، والتوقف الفوري عند أول تطابق بـ break (ص ٣٤–٣٧).',
            aspectRatio: '16/10',
            zoomable: true,
            kind: 'diagram',
          },
        },
        {
          id: 'ict-t-u1-l3-s2-cv-list',
          type: 'codeView',
          data: {
            title: 'مثال محلول (ص ٣٤–٣٥): الإضافة بـ append والحذف بـ remove والتحويل بـ list()',
            code: 'names = ["Ahmed", "Ali"]\nnames.append("Sara")\nprint(names)\nnames.remove("Ali")\nprint(names)\nletters = list("hi")\nprint(letters)',
            runnable: true,
            highlightLines: [2, 4, 6],
            caption:
              'تضيف append("Sara") الاسم في نهاية القائمة فتصبح ["Ahmed", "Ali", "Sara"]، ثم تحذف remove("Ali") فتبقى ["Ahmed", "Sara"]، وتحوّل list("hi") النص إلى [\'h\', \'i\'].',
          },
        },
        {
          id: 'ict-t-u1-l3-s2-cv-break',
          type: 'codeView',
          data: {
            title: 'مثال محلول (ص ٣٤ و٣٦): التكرار على القائمة والتوقف المبكر بـ break',
            code: 'numbers = [4, 10, 22, 8]\nfor num in numbers:\n    print("Checking:", num)\n    if num == 10:\n        print("Found 10!")\n        break',
            runnable: true,
            highlightLines: [4, 5, 6],
            caption:
              'لاحظ أن الحلقة توقفت عند الرقم 10 بفضل break ولم تكمل فحص الرقمين 22 و8.',
          },
        },
        {
          id: 'ict-t-u1-l3-s2-po-list',
          type: 'predictOutput',
          data: {
            title: 'توقّع المخرج: تحويل النص لقائمة وتعديل عنصر وإضافة آخر',
            prompt:
              'لاحظ كيف نستخدم `list()` لتحويل النص إلى قائمة قابلة للتعديل! ما الناتج المتوقع للكود التالي؟',
            code: 'letters = list("cat")\nletters[0] = "b"\nletters.append("s")\nprint(letters)',
            runnable: true,
            expectedOutput: "['b', 'a', 't', 's']",
            options: [
              {
                id: 'po-s2-a',
                text: "['b', 'a', 't', 's']",
                isCorrect: true,
                feedback:
                  'توقّع دقيق يا متعلم! حوّلت list("cat") النص إلى [\'c\', \'a\', \'t\']، ثم تغيّر العنصر [0] إلى "b" وأضيفت "s" في النهاية.',
              },
              {
                id: 'po-s2-b',
                text: "['cat', 's']",
                isCorrect: false,
                feedback:
                  'الدالة list("cat") تفكّك الكلمة إلى حروف منفصلة لا عنصرًا واحدًا، لذا تمكنّا من تعديل letters[0].',
              },
              {
                id: 'po-s2-c',
                text: "['s', 'b', 'a', 't']",
                isCorrect: false,
                feedback:
                  'الدالة append("s") تضيف العنصر الجديد دائمًا في نهاية القائمة وليس في بدايتها.',
              },
              {
                id: 'po-s2-d',
                text: 'خطأ TypeError لأن السلسلة النصية غير قابلة للتعديل',
                isCorrect: false,
                feedback:
                  'المتغير letters لم يعد سلسلة نصية بل صار قائمة بفضل list("cat")، والقائمة قابلة للتعديل.',
              },
            ],
            explanation:
              'تحويل "cat" بدالة list() ينتج قائمة من ٣ حروف قابلة للتعديل، فيتبدل الحرف الأول إلى "b" ثم تضاف "s" في آخر القائمة.',
          },
        },
        {
          id: 'ict-t-u1-l3-s2-sb-append',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'اكتشف الخطأ عند إضافة عنصر جديد لقائمة',
            prompt:
              'أراد المبرمج إضافة `"Sara"` كعنصر ثالث في نهاية القائمة، لكن البرنامج توقف بخطأ `IndexError`! اضغط على السطر الخاطئ وأصلحه:',
            code: 'names = ["Ahmed", "Ali"]\nnames[2] = "Sara"\nprint(names)',
            bugLine: 2,
            fixedLine: 'names.append("Sara")',
            lineFeedback: {
              1: 'السطر ١ سليم: القائمة تضم عنصرين في الفهرسين 0 و1.',
              3: 'السطر ٣ سليم: طباعة القائمة بعد التعديل صحيحة.',
            },
            fixExplanation:
              'القائمة ["Ahmed", "Ali"] طولها 2 وفهارسها الموجودة هي 0 و1 فقط؛ فلا يمكن إنشاء خانة جديدة بـ names[2] = "Sara". لإضافة عنصر جديد في نهاية القائمة نستخدم الدالة المخصصة: names.append("Sara").',
          },
        },
        {
          id: 'ict-t-u1-l3-s2-cl-scaff',
          type: 'codeLab',
          data: {
            mode: 'scaffolded',
            title: 'تدريب التجميع الموجّه (٢): تعديل قائمة الأسماء بـ append() وremove()',
            prompt:
              'أكمل موضعي `___` لإضافة الاسم المدخل `new_name` في نهاية قائمة `names`، ثم حذف الاسم `drop_name` من القائمة قبل طباعتها وطباعة طولها:',
            starterCode:
              'names = ["Ahmed", "Ali", "Sara"]\nnew_name = input()\ndrop_name = input()\n___\n___\nprint(names)\nprint(len(names))',
            solutionCode:
              'names = ["Ahmed", "Ali", "Sara"]\nnew_name = input()\ndrop_name = input()\nnames.append(new_name)\nnames.remove(drop_name)\nprint(names)\nprint(len(names))',
            checks: [
              {
                id: 'ict-c-l3-s2-case1',
                label: 'إضافة Alaa وحذف Ali تُبقي 3 أسماء',
                stdin: ['Alaa', 'Ali'],
                expectedOutputRegex: "^\\['Ahmed', 'Sara', 'Alaa'\\]\\n3$",
                fullStdout: true,
              },
              {
                id: 'ict-c-l3-s2-case2',
                label: 'إضافة Nour وحذف Sara تُبقي 3 أسماء',
                stdin: ['Nour', 'Sara'],
                expectedOutputRegex: "^\\['Ahmed', 'Ali', 'Nour'\\]\\n3$",
                fullStdout: true,
              },
            ],
            hint: 'استدعِ names.append(new_name) أولًا ثم names.remove(drop_name).',
            hints: [
              'تذكّر صيغة الإضافة في القائمة: اسم_القائمة.append(القيمة).',
              'وصيغة الحذف بالقيمة: اسم_القائمة.remove(القيمة).',
              'استبدل السطرين الفارغين بـ:\nnames.append(new_name)\nnames.remove(drop_name)',
            ],
            quickChips: [
              'names.append(new_name)',
              'names.remove(drop_name)',
              'print(names)',
            ],
          },
        },
      ],
    },

    // =======================================================================
    // Section 3: Activity — مشاريع الكتاب التطبيقية (أدوات الكتاب فقط + تحدٍ إضافي)
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l3-s3',
      title: 'ثالثًا: مشاريع الكتاب التطبيقية (فلترة الأسماء وفحص كلمة المرور)',
      kind: 'activity',
      tiles: [
        {
          id: 'ict-t-u1-l3-s3-model',
          type: 'richText',
          data: {
            heading: 'النموذج الذهني: دمج الحلقات والشروط مع القوائم والنصوص (ص ٣٥–٣٧)',
            variant: 'callout',
            body: 'نطبّق في هذا القسم مشروعي كتاب الوزارة بأدوات المنهج الأساسية التي درسناها حتى الآن:\n\n١. **فلترة الأسماء التي تبدأ بحرف `"A"` (ص ٣٦–٣٧):** نمرّ على كل اسم في القائمة عبر `for name in names:` ونختبر الحرف الأول `name[0] == "A"` (أو `name[0].upper() == "A"` ليطابق الحرفين الكبير والصغير معًا).\n\n٢. **برنامج فحص قوة كلمة المرور بأدوات المنهج الأساسية (ص ٣٥–٣٦ وص ٤١–٤٢):** نتحقق من 4 معايير لحساب النقاط `score`:\n- طول كلمة المرور: `len(password) >= 8`\n- وجود رقم: البحث بالمعامل `in` داخل `"0123456789"`\n- وجود حرف كبير: البحث بالمعامل `in` داخل `"ABCDEFGHIJKLMNOPQRSTUVWXYZ"`\n- وجود رمز خاص: البحث بالمعامل `in` داخل `symbols = "@#$%&"`\n\n**لماذا نضع `break` داخل كل حلقة `for ch in password:`؟** لأننا نريد زيادة `score` **مرة واحدة فقط** عند أول حرف يطابق الشرط! فلو كتبت كلمة مرور فيها 3 رموز مثل `"hi@#$"`, بدون `break` سيزيد العداد 3 نقاط بدل نقطة واحدة.',
          },
        },
        {
          id: 'ict-t-u1-l3-s3-order-pw',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب خطوات خوارزمية فحص قوة كلمة المرور كما وردت في كتاب الوزارة (ص ٣٥):',
            items: [
              { id: 'pw-1', label: 'إدخال كلمة المرور (password) وتصفير score = 0' },
              { id: 'pw-2', label: 'تحويل النص إلى قائمة حروف باستخدام chars = list(password)' },
              { id: 'pw-3', label: 'فحص الشروط (الطول، الأرقام، الحروف الكبيرة، الرموز) مع break' },
              { id: 'pw-4', label: 'حساب قيمة score النهائية بناءً على الشروط المتحققة' },
              { id: 'pw-5', label: 'عرض النتيجة وتقييم قوة كلمة المرور على الشاشة' },
            ],
            correctOrder: ['pw-1', 'pw-2', 'pw-3', 'pw-4', 'pw-5'],
            feedback: {
              correct:
                'ترتيب خوارزمي متقن يا متعلم! هذه هي الخطوات الخمس المتسلسلة في ص ٣٥.',
              incorrect:
                'راجع التسلسل المنطقي: نقرأ كلمة المرور أولًا، ثم نحولها لقائمة حروف، ثم نفحص الشروط، ثم نحسب score ونعرض النتيجة.',
            },
          },
        },
        {
          id: 'ict-t-u1-l3-s3-cv-names',
          type: 'codeView',
          data: {
            title: 'مثال الكتاب (ص ٣٧): طباعة الأسماء التي تبدأ بحرف "A"',
            code: 'names = ["Ahmed", "Ali", "Sara", "Alaa"]\nfor name in names:\n    if name[0] == "A":\n        print(name)',
            runnable: true,
            highlightLines: [2, 3, 4],
            caption:
              'يمرّ البرنامج على عناصر names واحدًا تلو الآخر، فيطبع Ahmed وAli وAlaa ويتخطى Sara لأن name[0] لها هو "S".',
          },
        },
        {
          id: 'ict-t-u1-l3-s3-cv-pw',
          type: 'codeView',
          data: {
            title: 'تطبيق الكتاب (ص ٣٥–٣٦): فحص قوة كلمة المرور بأدوات المنهج الأساسية',
            code: 'password = input("Enter password: ")\nchars = list(password)\ndigits = "0123456789"\nuppers = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"\nsymbols = "@#$%&"\nscore = 0\n\nif len(chars) >= 8:\n    score += 1\nfor ch in chars:\n    if ch in digits:\n        score += 1\n        break\nfor ch in chars:\n    if ch in uppers:\n        score += 1\n        break\nfor ch in chars:\n    if ch in symbols:\n        score += 1\n        break\n\nprint("Score:", score)\nif score == 4:\n    print("Very Strong")\nif score == 3:\n    print("Strong")\nif score == 2:\n    print("Medium")\nif score < 2:\n    print("Weak")',
            runnable: true,
            highlightLines: [8, 11, 13, 15, 17, 19, 21],
            caption:
              'تطبيق عملي متكامل يعتمد كليًا على ما درسناه في هذا الدرس: list() وlen() وin وحلقة for وbreak وجمل if الشرطية.',
          },
        },
        {
          id: 'ict-t-u1-l3-s3-po-break',
          type: 'predictOutput',
          data: {
            title: 'توقّع المخرج: تأثير break عند تكرار الرموز الخاصة',
            prompt:
              'ما قيمة `score` التي سيطبعها البرنامج عند إدخال `"Sara@@"` (لاحظ وجود رمزين خاصين متتاليين `@@`)؟',
            code: 'password = "Sara@@"\nsymbols = "@#$%&"\nscore = 0\nif len(password) >= 6:\n    score += 1\nfor ch in password:\n    if ch in symbols:\n        score += 1\n        break\nprint(score)',
            runnable: true,
            expectedOutput: '2',
            options: [
              {
                id: 'po-s3-a',
                text: '1',
                isCorrect: false,
                feedback:
                  'تحقّق من الشرطين: طول "Sara@@" هو 6 (>= 6) فيعطي نقطة، كما أن "@" موجود في symbols فيعطي نقطة ثانية.',
              },
              {
                id: 'po-s3-b',
                text: '2',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! أضاف شرط الطول نقطة واحدة، وعند أول "@" زاد score بمقدار 1 ثم أوقفت break الحلقة فورًا فلم يُحسب الرمز "@" الثاني.',
              },
              {
                id: 'po-s3-c',
                text: '3',
                isCorrect: false,
                feedback:
                  'كان الناتج ليصبح 3 فقط لو نسينا كتابة break؛ لكن وجود break أوقف الحلقة بعد أول رمز.',
              },
              {
                id: 'po-s3-d',
                text: '0',
                isCorrect: false,
                feedback: 'كلا الشرطين (الطول والرمز) تحققا في "Sara@@".',
              },
            ],
            explanation:
              'بفضل break يتوقف الفحص عند أول رمز خاص مطابق، فيُحسب المعيار مرة واحدة ويصبح الناتج النهائي 2.',
          },
        },
        {
          id: 'ict-t-u1-l3-s3-sb-names',
          type: 'spotBug',
          data: {
            mode: 'code',
            title: 'اكتشف الخطأ المنطقي في فلترة الأسماء بحرف "A"',
            prompt:
              'هذا الكود مأخوذ من مثال ص ٣٧ لطباعة الأسماء التي تبدأ بحرف `"A"`، لكنه لا يطبع شيئًا عند تشغيله! اضغط على السطر الخاطئ وأصلحه:',
            code: 'names = ["Ahmed", "Ali", "Sara", "Alaa"]\nfor name in names:\n    if name == "A":\n        print(name)',
            bugLine: 3,
            fixedLine: '    if name[0] == "A":',
            lineFeedback: {
              1: 'السطر ١ سليم: تعريف قائمة الأسماء صحيح.',
              2: 'السطر ٢ سليم: الحلقة تمرّ على كل اسم في القائمة.',
              4: 'السطر ٤ سليم: الطباعة مزاحة بمسافة بادئة داخل كتلة if.',
            },
            fixExplanation:
              'السطر ٣ قارن الاسم كاملًا بالحرف "A" (name == "A") بدل فحص الحرف الأول فقط! للتحقق من بداية الاسم نستخدم الفهرس [0] مع الحفاظ على المسافة البادئة (4 مسافات):     if name[0] == "A":',
          },
        },
        {
          id: 'ict-t-u1-l3-s3-cl-names',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'مشروع تطبيقي حر (١): فلترة الأسماء التي تبدأ بحرف "A" وتجميعها',
            prompt:
              'اكتب برنامجًا يبدأ بالقائمة `names = ["Ahmed", "Ali", "Sara", "Alaa"]`، ويقرأ اسمًا جديدًا `new_name = input()` ويضيفه إلى `names` باستخدام `.append()`، ثم ينشئ قائمة فارغة `a_names = []` ويضيف إليها جميع الأسماء التي يبدأ حرفها الأول بـ `"A"` أو `"a"` (باستخدام `name[0].upper() == "A"` و`a_names.append(name)`)، وأخيرًا يطبع قائمة `a_names`.',
            starterCode:
              'names = ["Ahmed", "Ali", "Sara", "Alaa"]\nnew_name = input()\n',
            solutionCode:
              'names = ["Ahmed", "Ali", "Sara", "Alaa"]\nnew_name = input()\nnames.append(new_name)\na_names = []\nfor name in names:\n    if name[0].upper() == "A":\n        a_names.append(name)\nprint(a_names)',
            checks: [
              {
                id: 'ict-c-l3-names-upper',
                label: 'عند إدخال Amr تُضاف إلى قائمة A-names',
                stdin: ['Amr'],
                expectedOutputRegex: "^\\['Ahmed', 'Ali', 'Alaa', 'Amr'\\]$",
                fullStdout: true,
              },
              {
                id: 'ict-c-l3-names-lower',
                label: 'عند إدخال amal بحرف صغير تُقبل وتُضاف لقائمة A-names',
                stdin: ['amal'],
                expectedOutputRegex: "^\\['Ahmed', 'Ali', 'Alaa', 'amal'\\]$",
                fullStdout: true,
              },
              {
                id: 'ict-c-l3-names-skip',
                label: 'عند إدخال Omar يُستبعد وتُطبع الأسماء الثلاثة فقط',
                stdin: ['Omar'],
                expectedOutputRegex: "^\\['Ahmed', 'Ali', 'Alaa'\\]$",
                fullStdout: true,
              },
            ],
            hint: 'أضف new_name إلى names أولًا، ثم أنشئ a_names = [] وافحص داخل حلقة for الشرط name[0].upper() == "A".',
            hints: [
              'استعمل names.append(new_name) لإدخال الاسم الجديد قبل حلقة الفلترة.',
              'أنشئ قائمة فارغة a_names = []، ثم مرّ بـ for name in names: وتحقق من الحرف الأول عبر name[0].upper() == "A".',
              'أضف الكود:\nnames.append(new_name)\na_names = []\nfor name in names:\n    if name[0].upper() == "A":\n        a_names.append(name)\nprint(a_names)',
            ],
            quickChips: [
              'names.append(new_name)',
              'a_names = []',
              'for name in names:',
              '    if name[0].upper() == "A":',
              '        a_names.append(name)',
              'print(a_names)',
            ],
          },
        },
        {
          id: 'ict-t-u1-l3-s3-cl-pw',
          type: 'codeLab',
          data: {
            mode: 'freeRun',
            title: 'مشروع تطبيقي حر (٢): فاحص قوة كلمة المرور (أدوات الكتاب فقط)',
            prompt:
              'اكتب برنامج فحص قوة كلمة المرور باستخدام أدوات الكتاب الأساسية فقط: اقرأ `password = input()`، واحسب `score` (يبدأ من `0`) بزيادة `1` لكل شرط متحقق مرة واحدة فقط (باستخدام `len(password) >= 8` و`for ch in password:` مع `in` و`break`):\n١. الطول >= 8\n٢. وجود رقم من `digits = "0123456789"`\n٣. وجود حرف كبير من `uppers = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"`\n٤. وجود رمز من `symbols = "@#$%&"`\nثم اطبع `score` في سطر، وفي السطر التالي اطبع `"Very Strong"` إذا كان `score == 4`، أو `"Strong"` إذا كان `3`، أو `"Medium"` إذا كان `2`، أو `"Weak"` إذا كان أقل من `2`.',
            starterCode:
              'password = input()\ndigits = "0123456789"\nuppers = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"\nsymbols = "@#$%&"\nscore = 0\n',
            solutionCode:
              'password = input()\ndigits = "0123456789"\nuppers = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"\nsymbols = "@#$%&"\nscore = 0\nif len(password) >= 8:\n    score += 1\nfor ch in password:\n    if ch in digits:\n        score += 1\n        break\nfor ch in password:\n    if ch in uppers:\n        score += 1\n        break\nfor ch in password:\n    if ch in symbols:\n        score += 1\n        break\nprint(score)\nif score == 4:\n    print("Very Strong")\nif score == 3:\n    print("Strong")\nif score == 2:\n    print("Medium")\nif score < 2:\n    print("Weak")',
            checks: [
              {
                id: 'ict-c-l3-pw-4',
                label: 'كلمة Ahmed@2026 تحقق المعايير الأربعة وتطبع 4 ثم Very Strong',
                stdin: ['Ahmed@2026'],
                expectedOutputRegex: '^4\\nVery Strong$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l3-pw-3',
                label: 'كلمة Cairo2026 تحقق 3 معايير وتطبع 3 ثم Strong',
                stdin: ['Cairo2026'],
                expectedOutputRegex: '^3\\nStrong$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l3-pw-2-repeat',
                label: 'كلمة hi@#$99 برموز مكررة تعطي 2 ثم Medium (تتحقق من break)',
                stdin: ['hi@#$99'],
                expectedOutputRegex: '^2\\nMedium$',
                fullStdout: true,
              },
              {
                id: 'ict-c-l3-pw-0',
                label: 'كلمة abc الضعيفة تعطي 0 ثم Weak',
                stdin: ['abc'],
                expectedOutputRegex: '^0\\nWeak$',
                fullStdout: true,
              },
            ],
            hint: 'افحص كل معيار في حلقة مستقلة for ch in password: مع if ch in ...: وscore += 1 ثم break، واطبع التقدير بجمل if مستقلة.',
            hints: [
              'ابدأ بشرط الطول: if len(password) >= 8: score += 1، ثم أنشئ 3 حلقات for ch in password: لفحص digits وuppers وsymbols.',
              'لا تنس كتابة break داخل كل if ch in ...: حتى لا تُحتسب الرموز أو الأرقام المتكررة أكثر من مرة.',
              'في النهاية اطبع score ثم استخدم ٤ جمل if:\nif score == 4: ... / if score == 3: ... / if score == 2: ... / if score < 2: ...',
            ],
            quickChips: [
              'if len(password) >= 8:',
              'for ch in password:',
              '    if ch in digits:',
              '    if ch in uppers:',
              '    if ch in symbols:',
              '        break',
            ],
          },
        },
        {
          id: 'ict-t-u1-l3-s3-bonus',
          type: 'accordion',
          data: {
            heading: 'تحدٍ إضافي للمتميزين (Bonus Challenge) — إثرائي غير إلزامي',
            openMode: 'single',
            items: [
              {
                id: 'ict-l3-bonus-methods',
                title: 'طرق إضافية لفحص الحروف في Python: isdigit() وisupper() (ص ٣٥ إثرائي)',
                body: 'ورد في المربع الإثرائي بكتاب الوزارة (ص ٣٥) مثال مطوّر يختصر فحص الأرقام والحروف الكبيرة بدوال جاهزة لسلاسل النصوص، وهي **غير مطلوبة إطلاقًا** في المشروع الأساسي أو الامتحانات، ولكنها إضافة رائعة للمتعلم الشغوف:\n\n- **`ch.isdigit()`:** تُرجع `True` إذا كان الحرف `ch` رقمًا من `0` إلى `9` (بدل كتابة `ch in "0123456789"`).\n- **`ch.isupper()`:** تُرجع `True` إذا كان الحرف `ch` حرفًا إنجليزيًا كبيرًا (بدل كتابة `ch in "ABCDEFGHIJKLMNOPQRSTUVWXYZ"`).\n\nجرّب في محرر الأكواد الحر استبدال فحص `digits` و`uppers` بهاتين الدالتين وقارن النتيجة مع الحل الأساسي!',
              },
            ],
          },
        },
      ],
    },

    // =======================================================================
    // Section 4: Activity — مقارنة Strings و Lists + تلخيص + التقييم التحريري (Rubric)
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l3-s4',
      title: 'رابعًا: المقارنة الشاملة والتقييم التحريري',
      kind: 'activity',
      tiles: [
        {
          id: 'ict-t-u1-l3-s4-match',
          type: 'matchingPairs',
          data: {
            prompt: 'صِل كل تعليمة برمجية في Python بوظيفتها أو ناتجها الصحيح:',
            pairs: [
              { id: 'l3-m-1', left: 'len("hello")', right: '5' },
              { id: 'l3-m-2', left: '"hello"[-1]', right: '"o"' },
              { id: 'l3-m-3', left: 'list("hi")', right: "['h', 'i']" },
              {
                id: 'l3-m-4',
                left: 'names.append("Sara")',
                right: 'تضيف "Sara" في نهاية القائمة',
              },
              {
                id: 'l3-m-5',
                left: 'break',
                right: 'توقف الحلقة فور تحقق الشرط وتمنع الفحص الزائد',
              },
            ],
            feedback: {
              correct:
                'ربط متقن يا متعلم! جمعت بنجاح بين عمليات النصوص وعمليات القوائم والتحكم بالحلقة.',
              incorrect:
                'راجع الدوال: len تحسب الطول، [-1] تجلب الحرف الأخير، list() تفكك النص لحروف، وappend تضيف في النهاية.',
            },
          },
        },
        {
          id: 'ict-t-u1-l3-s4-sort',
          type: 'sortingBuckets',
          data: {
            prompt: 'صنّف الخصائص والدوال التالية إلى ما يميّز «السلسلة النصية (String)» أو «القائمة (List)»:',
            buckets: [
              { id: 'str', label: 'السلسلة النصية (String)', description: 'محاطة بـ " " أو \' \'' },
              { id: 'lst', label: 'القائمة (List)', description: 'محاطة بـ [ ]' },
            ],
            items: [
              { id: 'sl-1', text: 'غير قابلة للتعديل (Immutable) بعد إنشائها', bucketId: 'str' },
              { id: 'sl-2', text: 'قابلة للتعديل (Mutable) وتدعم تغيير العناصر', bucketId: 'lst' },
              { id: 'sl-3', text: 'تُحاط بعلامتي تنصيص " " أو \' \'', bucketId: 'str' },
              { id: 'sl-4', text: 'تُحاط بقوسين مربعين [ ] وتضم أنواع بيانات متنوعة', bucketId: 'lst' },
              { id: 'sl-5', text: 'تدعم .upper() و .lower() لتكبير الحروف وتصغيرها', bucketId: 'str' },
              { id: 'sl-6', text: 'تدعم .append() و .remove() لإضافة وحذف العناصر', bucketId: 'lst' },
            ],
            feedback: {
              correct:
                'أحسنت يا متعلم! تفرّق الآن بدقة تامة بين String (Immutable) وList (Mutable).',
              incorrect:
                'تذكّر جدول ص ٣٥: القائمة [ ] قابلة للتعديل وتقبل append/remove، أما النص "" فغير قابل للتعديل.',
            },
          },
        },
        {
          id: 'ict-t-u1-l3-s4-sa',
          type: 'shortAnswer',
          data: {
            questionId: 'ict-q-l3-s4-lists-strings',
            prompt:
              'قارن بين السلسلة النصية (String) والقائمة (List) من حيث الأقواس المحيطة ونوع البيانات والقابلية للتعديل، ثم اشرح وظيفة الدالة `list(text)` مع مثال، وكيف تحوّل النص `"ali"` إلى قائمة حروف معدَّلة يكون حرفها الأول `"A"` (`[\'A\', \'l\', \'i\']`) رغم أن النصوص غير قابلة للتعديل؟',
            placeholder: 'اكتب المقارنة، ثم دور list(text)، ثم خطوات تعديل قائمة حروف "ali"...',
            hint: 'اذكر علامتي التنصيص مقابل [ ]، وImmutable مقابل Mutable، ودوال append/remove، والتحويل بـ chars = list("ali") ثم chars[0] = "A" لتنتج القائمة [\'A\', \'l\', \'i\'].',
            quickChips: [
              'علامتي تنصيص',
              'أقواس مربعة [ ]',
              'غير قابلة للتعديل (Immutable)',
              'قابلة للتعديل (Mutable)',
              'chars = list("ali")',
              'chars[0] = "A"',
            ],
            modelAnswer:
              '١. السلسلة النصية (String) تُحاط بعلامتي تنصيص " " أو \' \' وتخزن حروفًا وأرقامًا ورموزًا كنص موحد، وهي غير قابلة للتعديل (Immutable).\n٢. القائمة (List) تُحاط بقوسين مربعين [ ] وتقبل أي نوع من البيانات، وهي قابلة للتعديل (Mutable) وتدعم append() وremove().\n٣. الدالة list(text) تحوّل النص إلى قائمة من الحروف المنفصلة مثل list("hello") -> [\'h\', \'e\', \'l\', \'l\', \'o\'].\n٤. لتحويل "ali" إلى قائمة حروف معدَّلة نكتب chars = list("ali") ثم نعدّل العنصر الأول chars[0] = "A" لتنتج القائمة [\'A\', \'l\', \'i\'].',
            localKeywords: [
              'تنصيص',
              'مربعين',
              'غير قابلة للتعديل',
              'قابلة للتعديل',
              'append',
              'remove',
              'list',
            ],
            localFormulaTokens: [
              'chars = list("ali")',
              'chars[0] = "A"',
              'Immutable',
              'Mutable',
            ],
          },
        },
      ],
    },

    // =======================================================================
    // Section 5: تدريبات الكتاب الكاملة (١): صواب أم خطأ (20 سؤالًا — ص ٣٧)
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l3-s5',
      title: 'تدريبات الكتاب الكاملة (١): صواب أم خطأ (٢٠ سؤالًا)',
      kind: 'assessment',
      tiles: [
        {
          id: 'ict-t-u1-l3-s5-tf01',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question:
              '١. السلسلة النصية (String) هي مجموعة من الحروف والأرقام والرموز داخل علامتي تنصيص.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'أحسنت يا متعلم! هذا هو التعريف الأساسي للسلسلة النصية في كتاب الوزارة ص ٣٢.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ راجع تعريف السلسلة النصية في بداية الدرس الثالث (ص ٣٢).',
              },
            ],
            explanation:
              'السلسلة النصية (String) تضم حروفًا وأرقامًا ورموزًا محاطة بعلامتي تنصيص مزدوجتين أو مفردتين.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf02',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question:
              '٢. يمكن استخدام علامتي تنصيص مزدوجتين " " أو مفردتين \' \' لتعريف السلسلة النصية.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'صحيح يا متعلم! في Python يتساوى استخدام " " أو \' \' عند تعريف النص (ص ٣٢).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ تتيح Python كلا النوعين من علامات التنصيص لتعريف السلاسل النصية.',
              },
            ],
            explanation:
              'يمكن كتابة السلسلة النصية بين علامتي تنصيص مزدوجتين "Ahmed" أو مفردتين \'Ahmed\'.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf03',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '٣. دالة len() تُستخدم لحساب عدد الحروف في السلسلة النصية.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'ممتاز! الدالة len() تحسب طول السلسلة النصية (مثل len("hello") = 5) (ص ٣٢).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ دالة len() هي الدالة المخصصة لحساب الطول في Python.',
              },
            ],
            explanation: 'تُستخدم الدالة len() لمعرفة عدد الحروف والرموز داخل السلسلة النصية.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf04',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '٤. في السلسلة النصية "hello"، فإن text[1] يُرجع الحرف "h".',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'فخ الفهرسة! العدّ يبدأ من الصفر لا من 1؛ لذلك text[0] يُرجع "h"، بينما text[1] يُرجع الحرف الثاني "e".',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! لأن العدّ يبدأ من 0، فإن text[0] هي "h" أما text[1] فهي "e".',
              },
            ],
            explanation:
              'الفهرس 0 يشير إلى الحرف الأول "h"، والفهرس 1 يشير إلى الحرف الثاني "e" في "hello".',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf05',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '٥. العد داخل السلسلة النصية يبدأ من الرقم 1 وليس من صفر.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'غير صحيح! كما يؤكد الكتاب في ص ٣٢–٣٣: «العد يبدأ من صفر» وليس من 1.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'صحيح يا متعلم! الفهرسة الموجبة في Python تبدأ دائمًا من الرقم 0 للحرف الأول.',
              },
            ],
            explanation:
              'يبدأ الترقيم الموجب للحروف داخل السلسلة النصية من 0 (وليس 1).',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf06',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '٦. يمكن استخدام الأرقام السالبة للوصول إلى الحروف من نهاية السلسلة النصية.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'ممتاز! الترقيم السالب يبدأ من -1 للحرف الأخير ويتجه لليسار (ص ٣٣).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ تدعم Python الفهرسة السالبة بدءًا من -1 من نهاية النص.',
              },
            ],
            explanation:
              'تسمح Python باستخدام الأرقام السالبة مثل -1 و-2 للوصول إلى الحروف من نهاية السلسلة النصية.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf07',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '٧. text[-1] يُرجع الحرف الأخير في السلسلة النصية.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'صحيح! الفهرس -1 يشير دائمًا إلى الحرف الأول من اليمين (الحرف الأخير) (ص ٣٣).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ راجع جدول الفهرسة السالبة في ص ٣٣.',
              },
            ],
            explanation: 'الفهرس السالب text[-1] يرجع آخر حرف في السلسلة النصية.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf08',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question:
              '٨. يمكن استخدام الحلقة for للمرور على جميع حروف السلسلة النصية واحدًا تلو الآخر.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'أحسنت! مثل for letter in "hello": print(letter) في ص ٣٣.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ السلسلة النصية قابلة للتكرار المباشر باستخدام حلقة for.',
              },
            ],
            explanation: 'تمرّ حلقة for على كل حرف داخل السلسلة النصية بالترتيب واحدًا تلو الآخر.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf09',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '٩. عملية البحث داخل النص باستخدام in تُرجع إما True أو False.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'صحيح يا متعلم! المعامل in يُرجع قيمة منطقية: True عند الوجود وFalse عند الغياب (ص ٣٣).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ نتيجة التعبير "h" in text تكون دائمًا True أو False.',
              },
            ],
            explanation: 'يُرجع معامل البحث in قيمة منطقية (True أو False) تدل على وجود الحرف أو عدمه.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf10',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '١٠. دالة upper() تُحول جميع حروف السلسلة النصية إلى حروف صغيرة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'انتبه! دالة upper() تحوّل الحروف إلى حروف **كبيرة** (مثل "HELLO")، أما الصغيرة فتُحوّل بـ lower().',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! upper() تحوّل جميع الحروف إلى حروف كبيرة (Uppercase) وليس صغيرة.',
              },
            ],
            explanation:
              'تُستخدم upper() لتحويل الحروف إلى كبيرة (مثل "hello".upper() -> "HELLO")، وليس إلى صغيرة.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf11',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '١١. القائمة (List) هي مجموعة مرتبة من القيم داخل قوسين مربعين [ ].',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'أحسنت! هذا هو تعريف القائمة في ص ٣٤: مجموعة مرتبة داخل [ ] وقابلة للتعديل.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ القوائم في Python تُحاط دائمًا بقوسين مربعين [ ].',
              },
            ],
            explanation: 'تُعرَّف القائمة في Python كمجموعة مرتبة من القيم محاطة بقوسين مربعين [ ].',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf12',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '١٢. القائمة يمكن أن تحتوي على أي نوع من البيانات (أرقام، نصوص، إلخ).',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'صحيح! وفق جدول ص ٣٥ تقبل القائمة «أي نوع» من البيانات معًا (مثل [1, "two", 3.0, True]).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ يمكن للقائمة أن تجمع أرقامًا ونصوصًا وقيمًا منطقية في وقت واحد.',
              },
            ],
            explanation: 'بخلاف السلاسل النصية، تقبل القائمة تخزين أنواع بيانات مختلفة في عناصرها.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf13',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '١٣. السلسلة النصية قابلة للتعديل (Mutable) بعد إنشائها.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'خطأ! راجع جدول ص ٣٥: السلسلة النصية **غير قابلة للتعديل (Immutable)**؛ الذي يقبل التعديل هو القائمة.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! السلسلة النصية غير قابلة للتعديل (Immutable) بعد إنشائها.',
              },
            ],
            explanation:
              'السلسلة النصية غير قابلة للتعديل (Immutable) ولا يُسمح بتغيير حرف داخلها مباشرة.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf14',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '١٤. القائمة قابلة للتعديل (Mutable) ويمكن إضافة أو حذف عناصر منها.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'صحيح! القائمة Mutable ويمكن تعديل عناصرها أو الإضافة بـ append() والحذف بـ remove() (ص ٣٤–٣٥).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ المرونة وقابلية التعديل هما السمة المميزة للقائمة.',
              },
            ],
            explanation: 'القائمة (List) كائن قابل للتعديل (Mutable) يدعم إضافة العناصر وحذفها وتعديلها.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf15',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '١٥. دالة append() تُستخدم لإضافة عنصر جديد إلى نهاية القائمة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'أحسنت! تضيف append() العنصر الجديد دائمًا في نهاية القائمة (ص ٣٤).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ راجع مثال names.append("Sara") في ص ٣٤.',
              },
            ],
            explanation: 'تُلحق الدالة append() العنصر الجديد بآخر القائمة.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf16',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '١٦. دالة remove() تُستخدم لحذف عنصر محدد من القائمة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'صحيح يا متعلم! مثل names.remove("Ali") في ص ٣٤.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ تُستخدم remove() لحذف القيمة المحددة من القائمة.',
              },
            ],
            explanation: 'تبحث الدالة remove() عن العنصر المحدد وتزيله من القائمة.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf17',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '١٧. يمكن تحويل السلسلة النصية إلى قائمة من الحروف باستخدام دالة list().',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'ممتاز! مثل letters = list("hello") في ص ٣٥.',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ الدالة list(text) تفكك النص إلى قائمة حروف.',
              },
            ],
            explanation: 'تحوّل دالة list() السلسلة النصية إلى قائمة تضم كل حرف كعنصر مستقل.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf18',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '١٨. في القائمة names = ["Ahmed", "Ali", "Sara"]، فإن names[0] تُرجع "Ali".',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'انتبه! العدّ يبدأ من صفر في القوائم أيضًا؛ لذا names[0] تُرجع "Ahmed"، أما "Ali" فموقعه names[1].',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'أحسنت يا متعلم! العنصر الأول في الفهرس [0] هو "Ahmed" وليس "Ali".',
              },
            ],
            explanation: 'في names = ["Ahmed", "Ali", "Sara"] يرجع names[0] العنصر الأول "Ahmed".',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf19',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '١٩. يمكن استخدام break داخل الحلقة التكرارية للتوقف عند أول تحقق للشرط.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: true,
                feedback: 'صحيح! توقف break الحلقة فورًا عند تحقق الشرط لتجنب الفحص الزائد (ص ٣٦).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: false,
                feedback: 'العبارة صحيحة؛ وهو الاستخدام الأساسي لأمر break في برنامج فحص كلمة المرور.',
              },
            ],
            explanation: 'تُستخدم كلمة break داخل الحلقة التكرارية للخروج منها فور تحقق الشرط.',
          },
        },
        {
          id: 'ict-t-u1-l3-s5-tf20',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_TF_PREFIX} (ص ٣٧)`,
            randomizeOptions: false,
            question: '٢٠. القائمة والسلسلة النصية يستخدمان نفس نوع الأقواس للإحاطة.',
            options: [
              {
                id: 't',
                text: 'صواب',
                isCorrect: false,
                feedback:
                  'خطأ! القائمة تُحاط بقوسين مربعين [ ]، بينما السلسلة النصية تُحاط بعلامتي تنصيص " " أو \' \' (ص ٣٥).',
              },
              {
                id: 'f',
                text: 'خطأ',
                isCorrect: true,
                feedback:
                  'ممتاز يا متعلم! لكل منهما علامة إحاطة مختلفة: [ ] للقائمة مقابل " " أو \' \' للنص.',
              },
            ],
            explanation: 'تُحاط القائمة بـ [ ]، أما السلسلة النصية فتُحاط بعلامتي تنصيص " " أو \' \'.',
          },
        },
      ],
    },

    // =======================================================================
    // Section 6: تدريبات الكتاب الكاملة (٢): اختر الإجابة الصحيحة (19 سؤالًا — ص ٣٨–٤٢)
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l3-s6',
      title: 'تدريبات الكتاب الكاملة (٢): اختر الإجابة الصحيحة (١٩ سؤالًا)',
      kind: 'assessment',
      tiles: [
        {
          id: 'ict-t-u1-l3-s6-mcq01',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٣٨)`,
            question: '١. ما هو التعريف الصحيح للسلسلة النصية (String) في بايثون؟',
            options: [
              {
                id: 'opt-a',
                text: 'متغير يخزن قيمة رقمية واحدة',
                isCorrect: false,
                feedback: 'القيم الرقمية تمثل الأعداد الصحيحة أو العشرية، لا السلسلة النصية.',
              },
              {
                id: 'opt-b',
                text: 'مجموعة من الحروف والأرقام والرموز داخل علامتي تنصيص',
                isCorrect: true,
                feedback: 'أحسنت يا متعلم! هذا هو التعريف الحرفي للسلسلة النصية في ص ٣٢.',
              },
              {
                id: 'opt-c',
                text: 'قائمة من الأرقام فقط',
                isCorrect: false,
                feedback: 'القائمة تُحاط بـ [ ] ويمكن أن تحتوي على أي نوع، وليست السلسلة النصية.',
              },
              {
                id: 'opt-d',
                text: 'دالة مدمجة في بايثون',
                isCorrect: false,
                feedback: 'السلسلة النصية نوع بيانات (Data Type) وليست دالة مدمجة.',
              },
            ],
            explanation:
              'السلسلة النصية هي مجموعة من الحروف والأرقام والرموز محاطة بعلامتي تنصيص " " أو \' \'.',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq02',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٣٨)`,
            question: '٢. أي من الأقواس التالية يُستخدم لإحاطة القائمة (List) في بايثون؟',
            options: [
              {
                id: 'opt-a',
                text: '( ) أقواس دائرية',
                isCorrect: false,
                feedback: 'الأقواس الدائرية ( ) تُستخدم لاستدعاء الدوال وتحديد أولوية العمليات الحسابية.',
              },
              {
                id: 'opt-b',
                text: '{ } أقواس معقوفة',
                isCorrect: false,
                feedback: 'ليست الأقواس المخصصة لتعريف القوائم في هذا المنهج.',
              },
              {
                id: 'opt-c',
                text: '[ ] أقواس مربعة',
                isCorrect: true,
                feedback: 'صحيح! تُعرَّف القائمة دائمًا داخل قوسين مربعين [ ] (ص ٣٤–٣٥).',
              },
              {
                id: 'opt-d',
                text: '" " علامتي تنصيص',
                isCorrect: false,
                feedback: 'علامتا التنصيص تُستخدمان لتعريف السلاسل النصية (Strings) لا القوائم.',
              },
            ],
            explanation: 'تُحاط القوائم في Python بقوسين مربعين [ ].',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq03',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٣٨)`,
            question: '٣. ما النتيجة المتوقعة للكود التالي؟ `text = "Python"` ثم `print(len(text))`',
            options: [
              {
                id: 'opt-a',
                text: '5',
                isCorrect: false,
                feedback: 'انتبه: كلمة "Python" تحتوي على 6 حروف، وليس 5 (5 هو أعلى فهرس موجب).',
              },
              {
                id: 'opt-b',
                text: '6',
                isCorrect: true,
                feedback: 'ممتاز يا متعلم! الدالة len() تعدّ حروف P-y-t-h-o-n فتُرجع 6.',
              },
              {
                id: 'opt-c',
                text: '7',
                isCorrect: false,
                feedback: 'تتكوّن كلمة "Python" من 6 حروف فقط لا 7.',
              },
              {
                id: 'opt-d',
                text: 'خطأ في البرنامج',
                isCorrect: false,
                feedback: 'الكود سليم تمامًا ولا يحتوي على أي خطأ.',
              },
            ],
            explanation: 'تحسب len("Python") عدد حروف الكلمة وهو 6.',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq04',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٣٨)`,
            question: '٤. في السلسلة النصية `text = "hello"`، ما الحرف الذي تُرجعه `text[0]`؟',
            options: [
              {
                id: 'opt-a',
                text: '"e"',
                isCorrect: false,
                feedback: 'الحرف "e" يقع في الفهرس [1] لأن الترقيم يبدأ من 0.',
              },
              {
                id: 'opt-b',
                text: '"l"',
                isCorrect: false,
                feedback: 'الحرف "l" يقع في الفهرسين [2] و[3].',
              },
              {
                id: 'opt-c',
                text: '"h"',
                isCorrect: true,
                feedback: 'أحسنت! العدّ يبدأ من الصفر؛ لذا text[0] يُرجع الحرف الأول "h" (ص ٣٢–٣٣).',
              },
              {
                id: 'opt-d',
                text: '"o"',
                isCorrect: false,
                feedback: 'الحرف "o" هو الحرف الأخير ويقع في الفهرس [4] أو [-1].',
              },
            ],
            explanation: 'يشير الفهرس [0] إلى الحرف الأول من النص وهو "h".',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq05',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٣٨)`,
            question: '٥. ما النتيجة المتوقعة للكود التالي؟ `text = "hello"` ثم `print(text[-1])`',
            options: [
              {
                id: 'opt-a',
                text: '"h"',
                isCorrect: false,
                feedback: 'الحرف "h" في الفهرس الموجب [0] أو السالب [-5].',
              },
              {
                id: 'opt-b',
                text: '"e"',
                isCorrect: false,
                feedback: 'الحرف "e" في الفهرس السالب [-4].',
              },
              {
                id: 'opt-c',
                text: '"l"',
                isCorrect: false,
                feedback: 'الحرف "l" في الفهرسين السالبين [-2] و[-3].',
              },
              {
                id: 'opt-d',
                text: '"o"',
                isCorrect: true,
                feedback: 'صحيح يا متعلم! الفهرس السالب -1 يُرجع الحرف الأول من اليمين وهو "o" (ص ٣٣).',
              },
            ],
            explanation: 'تبدأ الفهارس السالبة من -1 في نهاية السلسلة النصية، فيرجع text[-1] الحرف "o".',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq06',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٣٩)`,
            question: '٦. أي دالة تُستخدم لتحويل جميع حروف السلسلة النصية إلى حروف كبيرة؟',
            options: [
              {
                id: 'opt-a',
                text: 'lower()',
                isCorrect: false,
                feedback: 'دالة lower() تحوّل الحروف إلى صغيرة (Lowercase) لا كبيرة.',
              },
              {
                id: 'opt-b',
                text: 'small()',
                isCorrect: false,
                feedback: 'لا توجد دالة مدمجة في السلاسل النصية باسم small().',
              },
              {
                id: 'opt-c',
                text: 'capitalize()',
                isCorrect: false,
                feedback: 'دالة capitalize() تكبّر أول حرف فقط من النص ولا تكبّر جميع الحروف.',
              },
              {
                id: 'opt-d',
                text: 'upper()',
                isCorrect: true,
                feedback: 'ممتاز! دالة upper() تحوّل جميع حروف السلسلة النصية إلى حروف كبيرة (ص ٣٣–٣٤).',
              },
            ],
            explanation: 'تُرجع الدالة .upper() نسخة من السلسلة النصية بجميع حروفها كبيرة.',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq07',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٣٩)`,
            question: '٧. ما النتيجة المتوقعة للكود التالي؟ `text = "hello"` ثم `print("z" in text)`',
            options: [
              {
                id: 'opt-a',
                text: 'True',
                isCorrect: false,
                feedback: 'هل يوجد الحرف "z" داخل كلمة "hello"؟ لا، لذلك لا تكون النتيجة True.',
              },
              {
                id: 'opt-b',
                text: 'False',
                isCorrect: true,
                feedback: 'أحسنت يا متعلم! الحرف "z" غير موجود في "hello"، لذا يرجع معامل in القيمة False.',
              },
              {
                id: 'opt-c',
                text: 'خطأ في البرنامج',
                isCorrect: false,
                feedback: 'عدم وجود الحرف لا يسبّب خطأ عند استخدام معامل البحث in، بل يرجع False.',
              },
              {
                id: 'opt-d',
                text: '"z"',
                isCorrect: false,
                feedback: 'معامل in يرجع قيمة منطقية (True أو False) وليس الحرف نفسه.',
              },
            ],
            explanation: 'تبحث "z" in "hello" عن الحرف "z" داخل النص وتُرجع False لعدم وجوده.',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq08',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٣٩)`,
            question:
              '٨. ما النتيجة المتوقعة للكود التالي؟ `names = ["Ahmed", "Ali"]` ثم `names.append("Sara")` ثم `print(names)`',
            options: [
              {
                id: 'opt-a',
                text: '["Ahmed", "Ali"]',
                isCorrect: false,
                feedback: 'الأمر names.append("Sara") عدّل القائمة بإضافة عنصر ثالث.',
              },
              {
                id: 'opt-b',
                text: '["Sara", "Ahmed", "Ali"]',
                isCorrect: false,
                feedback: 'دالة append() تضيف العنصر الجديد في نهاية القائمة لا في بدايتها.',
              },
              {
                id: 'opt-c',
                text: '["Ahmed", "Ali", "Sara"]',
                isCorrect: true,
                feedback: 'صحيح يا متعلم! أُضيفت "Sara" إلى نهاية القائمة (ص ٣٤).',
              },
              {
                id: 'opt-d',
                text: 'خطأ في البرنامج',
                isCorrect: false,
                feedback: 'القائمة قابلة للتعديل واستدعاء append() سليم تمامًا.',
              },
            ],
            explanation: 'تضيف names.append("Sara") العنصر الجديد في آخر القائمة.',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq09',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٣٩)`,
            question:
              '٩. ما النتيجة المتوقعة للكود التالي؟ `names = ["Ahmed", "Ali", "Sara"]` ثم `names.remove("Ali")` ثم `print(names)`',
            options: [
              {
                id: 'opt-a',
                text: '["Ahmed", "Ali", "Sara"]',
                isCorrect: false,
                feedback: 'تم استدعاء remove("Ali")، فحُذف الاسم "Ali" من القائمة.',
              },
              {
                id: 'opt-b',
                text: '["Ahmed", "Sara"]',
                isCorrect: true,
                feedback: 'ممتاز! حذفت remove("Ali") الاسم المحدد وبقيت "Ahmed" و"Sara" (ص ٣٤).',
              },
              {
                id: 'opt-c',
                text: '["Ali", "Sara"]',
                isCorrect: false,
                feedback: 'حُذف الاسم "Ali" وليس "Ahmed".',
              },
              {
                id: 'opt-d',
                text: 'خطأ في البرنامج',
                isCorrect: false,
                feedback: 'القيمة "Ali" موجودة فعلًا في القائمة، لذا ينفذ remove() بلا خطأ.',
              },
            ],
            explanation: 'تزيل names.remove("Ali") العنصر "Ali" من القائمة فتبقى ["Ahmed", "Sara"].',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq10',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤٠)`,
            question: '١٠. في القائمة `numbers = [10, 20, 30, 40]`، ما القيمة التي تُرجعها `numbers[2]`؟',
            options: [
              {
                id: 'opt-a',
                text: '10',
                isCorrect: false,
                feedback: 'العنصر 10 يقع في الفهرس [0] لأنه الأول.',
              },
              {
                id: 'opt-b',
                text: '20',
                isCorrect: false,
                feedback: 'العنصر 20 يقع في الفهرس [1] لأنه الثاني.',
              },
              {
                id: 'opt-c',
                text: '30',
                isCorrect: true,
                feedback: 'أحسنت يا متعلم! الترتيب يبدأ من صفر: 0: 10، 1: 20، 2: 30.',
              },
              {
                id: 'opt-d',
                text: '40',
                isCorrect: false,
                feedback: 'العنصر 40 يقع في الفهرس [3] (أو [-1]).',
              },
            ],
            explanation: 'الفهرس [2] يشير إلى العنصر الثالث في القائمة وهو 30.',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq11',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤٠)`,
            question: '١١. أي من الخيارات التالية يُمثل خاصية القائمة (List) الصحيحة؟',
            options: [
              {
                id: 'opt-a',
                text: 'غير قابلة للتعديل بعد الإنشاء',
                isCorrect: false,
                feedback: 'عدم القابلية للتعديل خاصية السلسلة النصية (String) لا القائمة.',
              },
              {
                id: 'opt-b',
                text: 'قابلة للتعديل (Mutable) ويمكن إضافة وحذف عناصر',
                isCorrect: true,
                feedback: 'صحيح! القائمة قابلة للتعديل وتسمح بالإضافة والحذف والتغيير (ص ٣٤–٣٥).',
              },
              {
                id: 'opt-c',
                text: 'تحتوي على حروف فقط',
                isCorrect: false,
                feedback: 'القائمة تقبل أي نوع بيانات وليس الحروف فقط.',
              },
              {
                id: 'opt-d',
                text: 'لا يمكن التكرار عليها باستخدام for',
                isCorrect: false,
                feedback: 'يمكن التكرار على عناصر القائمة بسهولة عبر حلقة for.',
              },
            ],
            explanation: 'القائمة قابلة للتعديل (Mutable) وتدعم إضافة العناصر وحذفها وتعديلها.',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq12',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤٠)`,
            question:
              '١٢. ما النتيجة المتوقعة للكود التالي؟ `text = "hello"` ثم `letters = list(text)` ثم `print(letters)`',
            options: [
              {
                id: 'opt-a',
                text: '["hello"]',
                isCorrect: false,
                feedback: 'الدالة list(text) تفكك النص إلى حروف منفصلة، لا تضع الكلمة كعنصر واحد.',
              },
              {
                id: 'opt-b',
                text: "['h', 'e', 'l', 'l', 'o']",
                isCorrect: true,
                feedback: 'ممتاز يا متعلم! تحوّل list(text) السلسلة إلى قائمة تضم كل حرف على حدة (ص ٣٥).',
              },
              {
                id: 'opt-c',
                text: '("h", "e", "l", "l", "o")',
                isCorrect: false,
                feedback: 'ناتج list() يكون قائمة داخل أقواس مربعة [ ] وليس أقواسًا دائرية.',
              },
              {
                id: 'opt-d',
                text: 'خطأ في البرنامج',
                isCorrect: false,
                feedback: 'تحويل السلسلة النصية إلى قائمة عبر list() عملية صحيحة ومقررة.',
              },
            ],
            explanation: 'تفصل list("hello") النص إلى قائمة حروف: [\'h\', \'e\', \'l\', \'l\', \'o\'].',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq13',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤٠)`,
            question: '١٣. ما هو الفرق الأساسي بين السلسلة النصية (String) والقائمة (List)؟',
            options: [
              {
                id: 'opt-a',
                text: 'السلسلة النصية تستخدم [ ] والقائمة تستخدم " "',
                isCorrect: false,
                feedback: 'الوضع معكوس! القائمة هي التي تستخدم [ ]، بينما النص يستخدم " " أو \' \'.',
              },
              {
                id: 'opt-b',
                text: 'القائمة قابلة للتعديل (Mutable) والسلسلة النصية غير قابلة (Immutable)',
                isCorrect: true,
                feedback: 'دقيق جدًا يا متعلم! هذا هو الفارق الجوهري الموضح في جدول ص ٣٥.',
              },
              {
                id: 'opt-c',
                text: 'السلسلة النصية تحتوي على أرقام فقط',
                isCorrect: false,
                feedback: 'السلسلة النصية تضم حروفًا وأرقامًا ورموزًا كنص موحد، وليست أرقامًا فقط.',
              },
              {
                id: 'opt-d',
                text: 'القائمة لا يمكن أن تحتوي على نصوص',
                isCorrect: false,
                feedback: 'تستطيع القائمة تخزين النصوص والأرقام والقيم المنطقية معًا.',
              },
            ],
            explanation:
              'القائمة قابلة للتعديل (Mutable) وتُحاط بـ [ ]، أما السلسلة النصية فغير قابلة للتعديل (Immutable).',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq14',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤٠)`,
            question: '١٤. في برنامج فحص قوة كلمة المرور، ما الغرض من السطر `chars = list(password)`؟',
            options: [
              {
                id: 'opt-a',
                text: 'طباعة كلمة المرور',
                isCorrect: false,
                feedback: 'الطباعة تتم بدالة print() وليس بتحويل النص إلى قائمة.',
              },
              {
                id: 'opt-b',
                text: 'حساب طول كلمة المرور',
                isCorrect: false,
                feedback: 'حساب الطول يتم بدالة len() لا بدالة list().',
              },
              {
                id: 'opt-c',
                text: 'تحويل النص إلى قائمة من الحروف لتسهيل التعامل مع كل حرف',
                isCorrect: true,
                feedback: 'أحسنت! هذا هو الشرح الحرفي في ص ٣٥–٣٦ لتسهيل فحص الحروف في القائمة.',
              },
              {
                id: 'opt-d',
                text: 'تشفير كلمة المرور',
                isCorrect: false,
                feedback: 'دالة list() تفكك الحروف ولا تشفّر كلمة المرور.',
              },
            ],
            explanation:
              'السطر chars = list(password) يحوّل كلمة المرور إلى قائمة حروف لتسهيل التعامل مع كل حرف وفحصه.',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq15',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤١)`,
            question:
              '١٥. ما الغرض من استخدام `break` داخل الحلقة التكرارية في برنامج فحص كلمة المرور؟',
            options: [
              {
                id: 'opt-a',
                text: 'تكرار الحلقة بلا نهاية',
                isCorrect: false,
                feedback: 'على العكس، break تخرج من الحلقة وتنهي التكرار فورًا.',
              },
              {
                id: 'opt-b',
                text: 'التوقف عند أول تحقق للشرط وتجنب الفحص الزائد',
                isCorrect: true,
                feedback: 'ممتاز يا متعلم! وجود break يمنع احتساب نفس المعيار أكثر من مرة (ص ٣٦).',
              },
              {
                id: 'opt-c',
                text: 'حذف العنصر من القائمة',
                isCorrect: false,
                feedback: 'حذف عنصر من القائمة يتم بدالة remove() وليس بـ break.',
              },
              {
                id: 'opt-d',
                text: 'إضافة عنصر جديد للقائمة',
                isCorrect: false,
                feedback: 'إضافة عنصر للقائمة تتم بدالة append().',
              },
            ],
            explanation: 'تُوقف break الحلقة عند أول تحقق للشرط لتجنب الفحص الزائد وتكرار الزيادة.',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq16',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤١)`,
            question:
              '١٦. ما النتيجة المتوقعة للكود التالي؟\n`names = ["Ahmed", "Ali", "Sara", "Alaa"]`\n`for name in names:`\n`    if name[0] == "A":`\n`        print(name)`',
            options: [
              {
                id: 'opt-a',
                text: 'Sara, Alaa',
                isCorrect: false,
                feedback: 'الاسم "Sara" يبدأ بحرف "S" لا "A"، لذا لن يُطبع.',
              },
              {
                id: 'opt-b',
                text: 'Ahmed, Ali, Alaa',
                isCorrect: true,
                feedback: 'صحيح يا متعلم! الأسماء الثلاثة تبدأ بحرف "A" فتُطبع كلها ما عدا Sara (ص ٣٧).',
              },
              {
                id: 'opt-c',
                text: 'Ahmed فقط',
                isCorrect: false,
                feedback: 'الحلقة تستمر لجميع عناصر القائمة وتطبع "Ali" و"Alaa" أيضًا لعدم وجود break.',
              },
              {
                id: 'opt-d',
                text: 'جميع الأسماء',
                isCorrect: false,
                feedback: 'الاسم "Sara" لا يحقق الشرط name[0] == "A" فيُستبعد.',
              },
            ],
            explanation:
              'تطبع الحلقة كل اسم حرفه الأول "A"، وهي Ahmed وAli وAlaa، وتتجاهل Sara.',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq17',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤١)`,
            question: '١٧. أي من الكود التالي يُحقق نفس نتيجة `text.upper()` للسلسلة `text = "abc"`؟',
            options: [
              {
                id: 'opt-a',
                text: 'text.lower()',
                isCorrect: false,
                feedback: 'الدالة lower() تُرجع "abc" بحروف صغيرة لا كبيرة.',
              },
              {
                id: 'opt-b',
                text: 'text.capitalize()',
                isCorrect: false,
                feedback: 'الدالة capitalize() تُرجع "Abc" بتكبير الحرف الأول فقط.',
              },
              {
                id: 'opt-c',
                text: '"ABC"',
                isCorrect: true,
                feedback: 'أحسنت يا متعلم! ناتج "abc".upper() هو السلسلة "ABC" بحروفها كلها كبيرة.',
              },
              {
                id: 'opt-d',
                text: 'text.replace("a", "A")',
                isCorrect: false,
                feedback: 'هذا يبدّل "a" فقط فيُرجع "Abc" ولا يحوّل "b" و"c".',
              },
            ],
            explanation: 'تُحوّل "abc".upper() جميع الحروف إلى كبيرة فتكون النتيجة هي "ABC".',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq18',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤١)`,
            question:
              '١٨. في القائمة `items = [1, "two", 3.0, True]`، أي خاصية تُظهرها هذه القائمة؟',
            options: [
              {
                id: 'opt-a',
                text: 'القائمة يمكن أن تحتوي على أرقام فقط',
                isCorrect: false,
                feedback: 'انظر للعنصر "two" (نص) وTrue (قيمة منطقية) داخل نفس القائمة.',
              },
              {
                id: 'opt-b',
                text: 'القائمة يمكن أن تحتوي على نصوص فقط',
                isCorrect: false,
                feedback: 'تضم القائمة هنا عددًا صحيحًا 1 وعشريًا 3.0 مع النص.',
              },
              {
                id: 'opt-c',
                text: 'القائمة يمكن أن تحتوي على أنواع مختلفة من البيانات',
                isCorrect: true,
                feedback: 'ممتاز يا متعلم! جمعت القائمة عددًا صحيحًا ونصًا وعشريًا وقيمة منطقية في آن واحد.',
              },
              {
                id: 'opt-d',
                text: 'القائمة لا يمكن أن تحتوي على قيم منطقية',
                isCorrect: false,
                feedback: 'القيمة True في آخر القائمة قيمة منطقية (Boolean) ومقبولة تمامًا.',
              },
            ],
            explanation:
              'تضم القائمة عددًا صحيحًا (1) ونصًا ("two") وعشريًا (3.0) وقيمة منطقية (True)، ما يثبت قبولها أنواعًا متعددة.',
          },
        },
        {
          id: 'ict-t-u1-l3-s6-mcq19',
          type: 'mcqQuestion',
          data: {
            sourceTag: `${ICT_SOURCE_TAG_MCQ_PREFIX} (ص ٤١–٤٢)`,
            question:
              '١٩. ما النتيجة المتوقعة للكود التالي؟\n`password = "Hello1"`\n`symbols = "@#$%&"`\n`score = 0`\n`if len(password) >= 6:`\n`    score += 1`\n`for ch in password:`\n`    if ch in symbols:`\n`        score += 1`\n`        break`\n`print(score)`',
            options: [
              {
                id: 'opt-a',
                text: '0',
                isCorrect: false,
                feedback: 'طول "Hello1" يساوي 6، لذلك يتحقق شرط len(password) >= 6 ويزيد score بمقدار 1.',
              },
              {
                id: 'opt-b',
                text: '1 (الطول >= 6 يُعطي 1، لكن لا يوجد رمز من symbols)',
                isCorrect: true,
                feedback:
                  'إجابة دقيقة يا متعلم! شرط الطول أعطى نقطة واحدة، ولم يُعثر على أي رمز من "@#$%&" في "Hello1" فبقيت النتيجة 1.',
              },
              {
                id: 'opt-c',
                text: '2',
                isCorrect: false,
                feedback: 'هذا البرنامج يفحص الطول والرموز الخاصة فقط؛ وكلمة "Hello1" لا تحتوي على رمز من symbols.',
              },
              {
                id: 'opt-d',
                text: 'خطأ في البرنامج',
                isCorrect: false,
                feedback: 'الكود صحيح تمامًا ويعمل في Python بدون أي أخطاء.',
              },
            ],
            explanation:
              'طول "Hello1" يساوي 6 فيتحقق شرط الطول (+1)، وعند مرور الحلقة على الحروف لا يوجد رمز من "@#$%&"، فيُطبع 1.',
          },
        },
      ],
    },
    // =======================================================================
    // Section 7: Review Map, Infographic, Audio & Video Summary
    // =======================================================================
    {
      id: 'ict-p3t1-u1-l3-s7',
      title: 'خريطة مراجعة ووسائط الدرس الثالث',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'ict-t-u1-l3-s7-mindmap',
          type: 'imageTile',
          data: {
            src: 'ict/u1/mindmap-l3.png',
            alt: 'الخريطة الذهنية للدرس الثالث: السلاسل النصية Strings والقوائم Lists',
            caption: 'خريطة مراجعة الدرس الثالث: الفهرسة الموجبة والسالبة، ثبات النصوص، مرونة القوائم، ومشاريع الكتاب.',
            aspectRatio: '16/10',
            zoomable: true,
            kind: 'mindmap',
            branches: [
              {
                id: 'ict-u1-l3-b1',
                title: 'السلاسل النصية الثابتة',
                badge: 'Immutable String',
                tone: 'emerald',
                summary: 'حروف وأرقام ورموز داخل علامتي تنصيص لا تُعدَّل مباشرة.',
                points: [
                  'تُحاط بـ `" "` أو `\' \'` وتخزّن نصًا موحدًا.',
                  'محاولة `text[0] = "H"` تطلق خطأ `TypeError`.',
                ],
              },
              {
                id: 'ict-u1-l3-b2',
                title: 'الفهرسة الموجبة والسالبة',
                badge: '[0] · [-1]',
                tone: 'teal',
                summary: 'يبدأ العدّ الموجب من 0 يسارًا، والسالب من -1 يمينًا.',
                points: [
                  'للكلمة `"hello"`: `text[0]` يعيد `\'h\'` و`text[-1]` يعيد `\'o\'`.',
                  'أعلى فهرس موجب هو `len - 1` وتجاوزه يطلق `IndexError`.',
                ],
                formulas: [
                  '`text[0]`',
                  '`text[-1]`',
                  '`len(text)`',
                ],
              },
              {
                id: 'ict-u1-l3-b3',
                title: 'دوال النصوص والتكرار',
                badge: 'len · in · upper',
                tone: 'amber',
                summary: 'قياس الطول والبحث الحرفي وتحويل حالة الحروف.',
                points: [
                  '`len()` تحسب الحروف والمسافات؛ و`in` ترجع `True / False`.',
                  '`.upper()` و`.lower()` تعيدان نسخة جديدة؛ و`for ch in text:` تمر بالحروف.',
                ],
                formulas: [
                  '`\'h\' in text`',
                  '`text.upper()`',
                ],
              },
              {
                id: 'ict-u1-l3-b4',
                title: 'القوائم القابلة للتعديل',
                badge: 'Mutable List [ ]',
                tone: 'coral',
                summary: 'مجموعة مرتبة من القيم داخل [ ] تقبل كل أنواع البيانات.',
                points: [
                  'تجمع أرقامًا ونصوصًا وقيمًا منطقية في متغير واحد.',
                  'تسمح بتعديل العناصر مباشرة مثل `names[0] = "Omar"`.',
                ],
              },
              {
                id: 'ict-u1-l3-b5',
                title: 'عمليات القوائم و break',
                badge: 'list · append · remove',
                tone: 'emerald',
                summary: 'تفكيك النص لقائمة وتعديل العناصر وإيقاف التكرار مبكرًا.',
                points: [
                  '`list("hi")` تحوّل النص لـ `[\'h\', \'i\']` للتعديل.',
                  '`.append()` تضيف في النهاية، و`.remove()` تحذف، و`break` توقف الحلقة.',
                ],
                formulas: [
                  '`list(word)`',
                  '`items.append(x)`',
                ],
              },
              {
                id: 'ict-u1-l3-b6',
                title: 'تطبيقات ومشاريع الكتاب',
                badge: 'ص ٣٥–٣٧',
                tone: 'teal',
                summary: 'ربط النصوص والقوائم والشروط في برامج عملية.',
                points: [
                  'فلترة الأسماء البادئة بـ `"A"` عبر `if name[0] == "A":`.',
                  'فحص قوة كلمة المرور عبر الطول والمرور على الحروف بـ `break`.',
                ],
              },
            ],
          },
        },
        {
          id: 'ict-t-u1-l3-s7-infographic',
          type: 'imageTile',
          data: {
            src: 'ict/u1/infographic-l3.png',
            alt: 'إنفوجرافيك الدرس الثالث: السلاسل النصية والقوائم في Python',
            caption: 'إنفوجرافيك الدرس الثالث: مقارنة String وList ودوال len/in/upper/append/remove/list وbreak.',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'ict-t-u1-l3-s7-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'الملخص الصوتي للدرس الثالث: السلاسل النصية والقوائم',
            src: 'ict/u1/summary-l3.mp3',
            vttSrc: 'ict/u1/summary-l3.vtt',
            durationSec: 225,
            transcript:
              'يا هلا بكل متعلم بيسمعنا في رحلة بحث جديدة في مصادرنا؛ النهاردة الموضوع شيق جدًا وهنتكلم عن عالم Python المليان أسرار وتفاصيل ممتعة. وتحديدًا إزاي الكمبيوتر بيفهم النصوص ويتعامل معاها؛ الموضوع عامل زي عقد لولي وعلبة سحرية، السلاسل النصية Strings والقوائم Lists. الهدف من دردشتنا النهاردة إننا نفهم الفرق الجوهري بين البيانات الثابتة والبيانات المرنة، وإزاي نستخدمهم عشان نكتب أكواد ذكية وعملية.\n' +
              'طب السلاسل النصية اللي بين علامات تنصيص دي ليه Python بيبدا العد فيها من صفر مش واحد؟ وليه بنستخدم سالب واحد عشان نجيب آخر حرف؟ الفهرسة من صفر منطقية جدًا؛ الصفر هنا بيعبّر عن الإزاحة أو المسافة من نقطة البداية في الذاكرة. أول حرف مسافته صفر لأنه البداية نفسها. آه فهمتك، واستخدام سالب واحد كطريق مختصر بيوفر علينا نعد النص كله، كأننا بنقول له هات من الآخر. — صح جدًا. وهنا نقطة محورية: السلاسل دي بيانات ثابتة Immutable يعني مستحيل تتعدل بعد ما تتخزن، زي الكتاب المطبوع لو فيه غلطة مش هينفع تمسح الحبر؛ لازم تطبع صفحة جديدة.\n' +
              'طيب بما إن النصوص ثابتة، هنا ييجي دور القوائم اللي بين الأقواس المربعة [ ]؛ القوائم بتفتح باب التعديل بـ append() عشان نضيف أو remove() عشان نحذف براحتنا. والأجمل إزاي نربطهم ببعض: دالة list() بتفكك النص الثابت لعناصر متفرقة ونقدر نغيّر فيها زي ما إحنا عايزين. — دي مرونة رهيبة بصراحة. تعال نشوف أمثلة عملية: فلترة الأسماء بحلقة for ... in بنمر على كل اسم ونفحص أول حرف عند الفهرس 0 لو يساوي \'A\' نطبع الاسم ده بس.\n' +
              'ولو ربطنا ده بالصورة الأكبر، في فحص قوة كلمة المرور بنمشي حرف حرف ندور على أرقام أو رموز، ولما الشرط يتحقق نستخدم أمر break عشان نوقف البحث فورًا ونوفر وقت وجهد المعالج. إذن السلاسل النصية تحفظ بياناتك بأمان والقوائم تديك حرية التعديل، ومع list() نقدر نكسر ثبات النص. تفتكر يا ترى إيه القيود التانية في البرمجة اللي ممكن نتجاوزها لو غيرنا نظرتنا لنوع البيانات؟',
          },
        },
        {
          id: 'ict-t-u1-l3-s7-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'الشرح المرئي للدرس الثالث: السلاسل النصية والقوائم في بايثون',
            src: 'ict/u1/video-l3.mp4',
            vttSrc: 'ict/u1/video-l3.vtt',
            poster: 'ict/u1/cover-l3.png',
            durationSec: 577,
            aspect: 'landscape',
            transcript:
              'يا أهلًا بكل متعلم شغوف، وأهلًا بيك يا صديقي في شرح النصوص والقوائم في بايثون. النهاردة هنفهم الأساس المنطقي اللي بيتبني عليه أي برنامج قوي؛ وخريطة طريقنا بتضم السلاسل النصية، التعامل مع النصوص، القوائم، مقارنتها بالسلاسل، فلترة الأسماء، وفحص كلمة المرور. القسم الأول: السلاسل النصية String كعناصر داخل علامتي تنصيص مثل name = \'Ahmed\'. بايثون تتعامل مع النص كشريط مفهرس من اليسار بدءًا من الصفر 0 وليس 1؛ ففي كلمة \'hello\' يقعد الحرف \'h\' عند الفهرس 0. وإذا أردنا الحرف الأخير بسرعة دون عد طول النص، نستخدم الفهرسة السالبة بدءًا من -1 للحرف الأخير \'o\' وصولًا إلى -5 في كلمة \'hello\'.\n' +
              'القسم الثاني: التعامل مع النصوص. دالة الطول len() تعد كل حروف النص فترجع 5 لكلمة \'hello\'، وهي مفيدة للتحقق من أن كلمة المرور ليست قصيرة زيادة عن اللزوم. كمان نقدر نبحث جوه النص بـ in فترجع True أو False مثل وجود \'h\' في \'hello\'، ونوحد شكل الحروف بدالة upper() اللي تحول \'hello\' إلى \'HELLO\'. القسم الثالث: استخدام القوائم Lists لتخزين قيم متعددة مرتبة داخل قوسين مربعين [ ] وقابلة للتعديل؛ فنضيف اسم \'Sara\' في نهاية قائمة فيها Ahmed وAli بدالة append(). وبنفس السهولة نحذف قيمة محددة بدالة remove() مثل حذف \'Ali\' لتعود القائمة وفيها Ahmed وSara فقط.\n' +
              'القسم الرابع: السلاسل ضد القوائم. السلاسل النصية غير قابلة للتعديل Immutable ومحاطة بعلامتي تنصيص، أما القوائم فهي مرنة Mutable وتقبل أي نوع بيانات داخل [ ]. وللربط بينهما نستخدم أمر list() الذي يفكك السلسلة الثابتة \'hello\' إلى قائمة حروف مرنة [\'h\', \'e\', \'l\', \'l\', \'o\'] نقدر نعدل كل حرف فيها بحرية. القسم الخامس: تطبيق فلترة الأسماء. الخطوات أربع: إنشاء قائمة أسماء، التكرار بحلقة for name in names:، فحص أول حرف عند الفهرس 0 هل يساوي \'A\'، ثم طباعة الأسماء المطابقة مثل Ahmed وAli وتخطي Sara.\n' +
              'القسم السادس: فحص كلمة المرور بتجميع كل المفاهيم: نستقبل كلمة المرور، نحولها بقائمة حروف عبر list()، نفحص طولها بـ len() والرموز، ونستخدم أمر break لإيقاف الحلقة فور أول تحقق وتجنب الفحص الزائد. على عكس break التي توقف الحلقة تمامًا، أمر continue يتخطى الدورة الحالية فقط وينتقل للعنصر التالي مثل تجاوز المسافة الفاضية أثناء فحص الحروف؛ وبدمج list(password) مع for ch in chars نقيم قوة كلمة المرور بسهولة. وبكده امتلكت مهارات تقطيع النصوص وتجميع القوائم والتحكم بالتكرار؛ السؤال الآن: ما هي أول أداة بايثون هتفكر تبنيها بإيدك بهذه المهارات؟ أشوفكم في شرح جديد، سلام!',
          },
        },
      ],
    },
  ],
};
