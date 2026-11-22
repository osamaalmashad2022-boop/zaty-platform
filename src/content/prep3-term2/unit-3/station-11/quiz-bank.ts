import type { QuizItem } from '@/types/curriculum';

export const STATION_11_QUIZ_BANK: QuizItem[] = [
  // --- أسئلة الدرس 11.1: فتح وقراءة الملفات النصية ---
  {
    id: 'q-11-1',
    stationId: 'station-11',
    microLessonId: '11.1',
    kind: 'trueFalse',
    question: 'إذا لم نحدد وضع الفتح في دالة open()، فإن بايثون تفتح الملف افتراضيًا في وضع القراءة ("r").',
    options: [
      { id: 't', text: 'صواب', isCorrect: true, feedback: 'صحيح تمامًا! وضع القراءة "r" هو الوضع الافتراضي لدالة open().' },
      { id: 'f', text: 'خطأ', isCorrect: false, feedback: 'تذكر أن بايثون تجعل القراءة هي الخيار الافتراضي لحماية الملفات من التعديل غير المقصود.' },
    ],
    explanation: 'صواب؛ وضع القراءة "r" هو الوضع الافتراضي عند استدعاء open("file.txt") دون تحديد وسيط النمط.',
  },
  {
    id: 'q-11-2',
    stationId: 'station-11',
    microLessonId: '11.1',
    kind: 'trueFalse',
    question: 'عند محاولة فتح ملف غير موجود على القرص الصلب باستخدام الوضع "r"، تنشئ بايثون الملف تلقائيًا.',
    options: [
      { id: 't', text: 'صواب', isCorrect: false, feedback: 'غير صحيح؛ وضع القراءة "r" يشترط وجود الملف مسبقًا ويطلق خطأ FileNotFoundError إذا لم يجده.' },
      { id: 'f', text: 'خطأ', isCorrect: true, feedback: 'رائع! وضع القراءة لا ينشئ ملفات بل يطلق خطأ FileNotFoundError إذا كان الملف غير موجود.' },
    ],
    explanation: 'خطأ؛ وضع القراءة "r" يطلق خطأ FileNotFoundError إذا كان الملف مفقودًا، بينما وضعا "w" و "a" هما اللذان ينشئان الملف تلقائيًا.',
  },
  {
    id: 'q-11-3',
    stationId: 'station-11',
    microLessonId: '11.1',
    kind: 'mcq',
    question: 'ما الدالة التي تقرأ سطرًا واحدًا فقط في كل استدعاء وتنتقل للسطر التالي؟',
    options: [
      { id: 'a', text: 'read()', isCorrect: false, feedback: 'الدالة read() تقرأ محتوى الملف كاملاً دفعة واحدة وليس سطرًا واحدًا.' },
      { id: 'b', text: 'readline()', isCorrect: true, feedback: 'ممتاز! الدالة readline() مخصصة لقراءة سطر واحد في كل مرة.' },
      { id: 'c', text: 'getline()', isCorrect: false, feedback: 'لا توجد دالة مدمجة في كائن الملفات باسم getline().' },
      { id: 'd', text: 'scan()', isCorrect: false, feedback: 'دالة scan ليست من دوال قراءة الملفات في Python.' },
    ],
    explanation: 'تُستخدم دالة readline() لقراءة سطر واحد فقط من الملف في كل استدعاء، بينما read() تقرأ كامل المحتوى.',
  },
  {
    id: 'q-11-4',
    stationId: 'station-11',
    microLessonId: '11.1',
    kind: 'mcq',
    question: 'ماذا تُرجع الدالة readline() عندما تصل إلى نهاية الملف النصي؟',
    options: [
      { id: 'a', text: 'نصًا فارغًا ""', isCorrect: true, feedback: 'أحسنت! وصول readline() لنهاية الملف يُرجع نصًا فارغًا "" كإشارة لانتهاء المحتوى.' },
      { id: 'b', text: 'خطأ EOFError', isCorrect: false, feedback: 'الدالة لا تطلق خطأ عند نهاية الملف بل ترجع نصًا فارغًا بهدوء.' },
      { id: 'c', text: 'القيمة None', isCorrect: false, feedback: 'لا ترجع None بل ترجع نصًا فارغًا طوله صفر "".' },
      { id: 'd', text: 'الرقم -1', isCorrect: false, feedback: 'الرقم -1 ليس من قيم الإرجاع في دوال قراءة بايثون النصية.' },
    ],
    explanation: 'عند الوصول لنهاية الملف النصي، ترجع دالة readline() نصًا فارغًا "" ليعرف المبرمج أن الملف انتهى.',
  },

  // --- أسئلة الدرس 11.2: كتابة البيانات وأنماط w و a ---
  {
    id: 'q-11-5',
    stationId: 'station-11',
    microLessonId: '11.2',
    kind: 'trueFalse',
    question: 'فتح ملف موجود مسبقًا بوضع الكتابة ("w") يؤدي لمسح كافة محتوياته القديمة وبدء الملف من الصفر.',
    options: [
      { id: 't', text: 'صواب', isCorrect: true, feedback: 'صحيح تمامًا! وضع "w" يمسح محتويات الملف القديمة فور فتحه.' },
      { id: 'f', text: 'خطأ', isCorrect: false, feedback: 'تذكر أن وضع "w" مدمر للبيانات السابقة ويستبدلها تمامًا.' },
    ],
    explanation: 'صواب؛ وضع "w" يعيد ضبط الملف ويمسح أي نصوص سابقة لكتابة محتوى جديد كليًا.',
  },
  {
    id: 'q-11-6',
    stationId: 'station-11',
    microLessonId: '11.2',
    kind: 'trueFalse',
    question: 'لإضافة سطر جديد دون مسح البيانات السابقة داخل الملف، نستخدم وضع الإلحاق ("a").',
    options: [
      { id: 't', text: 'صواب', isCorrect: true, feedback: 'ممتاز! وضع "a" (Append) يضيف في نهاية الملف ويحافظ على القديم.' },
      { id: 'f', text: 'خطأ', isCorrect: false, feedback: 'وضع الإلحاق "a" هو بالفعل الوضع الآمن المخصص للحفاظ على البيانات القديمة.' },
    ],
    explanation: 'صواب؛ وضع الإلحاق "a" يكتب البيانات الجديدة في نهاية الملف دون حذف أي حرف من المحتوى السابق.',
  },
  {
    id: 'q-11-7',
    stationId: 'station-11',
    microLessonId: '11.2',
    kind: 'mcq',
    question: 'إذا فتحنا ملفًا باسم "new_log.txt" غير موجود على الجهاز بوضع الإلحاق "a"، ماذا يحدث؟',
    options: [
      { id: 'a', text: 'تنشئ بايثون الملف تلقائيًا وتبدأ الكتابة فيه', isCorrect: true, feedback: 'إجابة صحيحة! كلا وضعي "w" و "a" ينشئان الملف لو لم يكن موجودًا.' },
      { id: 'b', text: 'يحدث خطأ FileNotFoundError', isCorrect: false, feedback: 'خطأ FileNotFoundError يظهر فقط مع وضع القراءة "r"، بينما "a" ينشئ الملف.' },
      { id: 'c', text: 'يتم إغلاق البرنامج دون حفظ', isCorrect: false, feedback: 'بايثون تنشئ الملف وتفتحه للكتابة بكل سلاسة.' },
      { id: 'd', text: 'تطلب بايثون من المستخدم إدخال مسار جديد', isCorrect: false, feedback: 'بايثون تتكفل بإنشاء الملف في المسار المحدد تلقائيًا.' },
    ],
    explanation: 'كلا وضعي "w" و "a" يقومان بإنشاء الملف تلقائيًا لو لم يكن موجودًا مسبقًا على القرص.',
  },
  {
    id: 'q-11-8',
    stationId: 'station-11',
    microLessonId: '11.2',
    kind: 'mcq',
    question: 'ما الرمز الذي يجب إضافته لنهاية النص المكتوب بدالة write() لينتقل المؤشر لسطر جديد؟',
    options: [
      { id: 'a', text: '\\t', isCorrect: false, feedback: 'الرمز \\t مخصص للمسافة البادئة (Tab) وليس لسطر جديد.' },
      { id: 'b', text: '\\n', isCorrect: true, feedback: 'صحيح تمامًا! \\n هو رمز السطر الجديد (Newline) في لغة Python.' },
      { id: 'c', text: '\\r', isCorrect: false, feedback: 'رمز \\r هو إرجاع الحامل وليس الرمز القياسي للسطر الجديد في بايثون.' },
      { id: 'd', text: ';', isCorrect: false, feedback: 'الفاصلة المنقوطة لا تنشئ أسطرًا جديدة في الملفات.' },
    ],
    explanation: 'دالة write() لا تضيف سطرًا جديدًا تلقائيًا، لذلك يجب إضافة رمز السطر الجديد "\\n" يدويًا.',
  },

  // --- أسئلة الدرس 11.3: سياق with open وإدارة الموارد ---
  {
    id: 'q-11-9',
    stationId: 'station-11',
    microLessonId: '11.3',
    kind: 'trueFalse',
    question: 'عند استخدام سياق with open(...) as f، يجب كتابة f.close() يدويًا في نهاية الكود.',
    options: [
      { id: 't', text: 'صواب', isCorrect: false, feedback: 'غير صحيح؛ ميزة سياق with open الأساسية هي إغلاق الملف تلقائيًا دون الحاجة لكتابة f.close().' },
      { id: 'f', text: 'خطأ', isCorrect: true, feedback: 'ممتاز! سياق with يتولى إغلاق الملف تلقائيًا بمجرد الخروج من كتلته.' },
    ],
    explanation: 'خطأ؛ من أهم مزايا سياق with open أنه يغلق الملف تلقائيًا حتى لو حدث استثناء أو خطأ أثناء التنفيذ.',
  },
  {
    id: 'q-11-10',
    stationId: 'station-11',
    microLessonId: '11.3',
    kind: 'trueFalse',
    question: 'نسيان إغلاق الملفات المفتوحة يمكن أن يتسبب في تسريب الموارد (Resource Leak) وتعليق الملف في الذاكرة.',
    options: [
      { id: 't', text: 'صواب', isCorrect: true, feedback: 'صحيح تمامًا! إبقاء الملفات مفتوحة يستهلك موارد النظام وقد يمنع برامج أخرى من تعديلها.' },
      { id: 'f', text: 'خطأ', isCorrect: false, feedback: 'الملفات المفتوحة تظل ممسوكة في الذاكرة وتسبب تسريبًا للموارد ما لم تُغلق.' },
    ],
    explanation: 'صواب؛ عدم إغلاق الملفات يستهلك واصفات الملفات في نظام التشغيل ويؤدي لتسريب موارد الذاكرة.',
  },
  {
    id: 'q-11-11',
    stationId: 'station-11',
    microLessonId: '11.3',
    kind: 'mcq',
    question: 'ما الصياغة البرمجية الصحيحة لفتح ملف وقراءته بأمان باستخدام سياق with؟',
    options: [
      { id: 'a', text: 'with open("data.txt", "r") as f:', isCorrect: true, feedback: 'ممتاز! هذه هي الصياغة القياسية الموصى بها في لغة بايثون.' },
      { id: 'b', text: 'open with "data.txt" as f:', isCorrect: false, feedback: 'صياغة غير صحيحة لقواعد بايثون.' },
      { id: 'c', text: 'with f = open("data.txt", "r"):', isCorrect: false, feedback: 'في سياق with نستخدم كلمة as لتعيين المتغير وليس علامة =.' },
      { id: 'd', text: 'using open("data.txt") as f:', isCorrect: false, feedback: 'كلمة using تستخدم في لغات أخرى مثل C#، أما في بايثون فالكلمة المحجوزة هي with.' },
    ],
    explanation: 'الصيغة القياسية في بايثون هي: with open(filename, mode) as f: حيث يضمن السياق الإغلاق التلقائي.',
  },
  {
    id: 'q-11-12',
    stationId: 'station-11',
    microLessonId: '11.3',
    kind: 'mcq',
    question: 'أي من الأنماط التالية هو الأنسب لبناء مشروع سجل يومي يضيف ملاحظات جديدة كل يوم؟',
    options: [
      { id: 'a', text: 'الوضع "r" مع دالة read()', isCorrect: false, feedback: 'الوضع "r" مخصص للقراءة فقط ولا يمكنه إضافة ملاحظات جديدة.' },
      { id: 'b', text: 'الوضع "w" مع دالة write()', isCorrect: false, feedback: 'الوضع "w" سيمسح ملاحظات الأيام السابقة في كل مرة!' },
      { id: 'c', text: 'الوضع "a" مع دالة write() داخل سياق with', isCorrect: true, feedback: 'أحسنت! هذا هو الجمع المثالي: وضع "a" يحافظ على الملاحظات القديمة، و with يضمن الإغلاق الآمن.' },
      { id: 'd', text: 'الوضع "x" مع دالة close()', isCorrect: false, feedback: 'وضع "x" يفشل إذا كان الملف موجودًا بالفعل، ولا يناسب السجلات اليومية المتكررة.' },
    ],
    explanation: 'وضع الإلحاق "a" داخل سياق with open هو الخيار الأفضل لأنه يحافظ على السجلات المتراكمة ويضمن الإغلاق التلقائي.',
  },
];
