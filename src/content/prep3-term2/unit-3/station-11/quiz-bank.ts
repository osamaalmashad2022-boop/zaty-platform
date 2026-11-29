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
      { id: 'c', text: 'open()', isCorrect: false, feedback: 'دالة open() تفتح الملف وتجهزه للتعامل معه فقط، ولا تقرأ سطورًا من محتواه.' },
      { id: 'd', text: 'close()', isCorrect: false, feedback: 'دالة close() تغلق الملف وتحرر موارده ولا تقرأ البيانات.' },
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
      { id: 'a', text: 'خطأ FileNotFoundError', isCorrect: false, feedback: 'هذا الخطأ يظهر فقط عند فتح ملف غير موجود بوضع "r"، وليس عند انتهاء القراءة.' },
      { id: 'b', text: 'القيمة None', isCorrect: false, feedback: 'الدالة لا ترجع None بل ترجع سلسلة نصية فارغة طولها صفر "".' },
      { id: 'c', text: 'نصًا فارغًا ""', isCorrect: true, feedback: 'أحسنت! وصول readline() لنهاية الملف يُرجع نصًا فارغًا "" كإشارة لانتهاء المحتوى.' },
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
    question: 'لإضافة سطر جديد في نهاية ملف موجود دون مسح البيانات السابقة، نستخدم وضع الكتابة ("w").',
    options: [
      { id: 't', text: 'صواب', isCorrect: false, feedback: 'انتبه! وضع الكتابة "w" يمسح البيانات السابقة كلها، وللإضافة الآمنة نستخدم وضع الإلحاق "a".' },
      { id: 'f', text: 'خطأ', isCorrect: true, feedback: 'ممتاز! وضع "w" يمسح القديم تمامًا، بينما وضع الإلحاق "a" (Append) هو الوضع الآمن للإضافة.' },
    ],
    explanation: 'خطأ؛ وضع الكتابة "w" يمحو المحتوى القديم فور فتح الملف، أما وضع الإلحاق "a" فيضيف في النهاية دون حذف السابق.',
  },
  {
    id: 'q-11-7',
    stationId: 'station-11',
    microLessonId: '11.2',
    kind: 'mcq',
    question: 'إذا فتحنا ملفًا باسم "new_log.txt" غير موجود على الجهاز بوضع الإلحاق "a"، ماذا يحدث؟',
    options: [
      { id: 'a', text: 'يحدث خطأ FileNotFoundError', isCorrect: false, feedback: 'خطأ FileNotFoundError يظهر فقط مع وضع القراءة "r"، بينما "a" ينشئ الملف.' },
      { id: 'b', text: 'يتم إغلاق البرنامج دون حفظ', isCorrect: false, feedback: 'بايثون تنشئ الملف وتفتحه للكتابة بكل سلاسة دون توقف.' },
      { id: 'c', text: 'يمتنع النظام عن الكتابة حتى ينشئ المستخدم الملف يدويًا', isCorrect: false, feedback: 'لا تحتاج لإنشائه يدويًا؛ بايثون تتكفل بإنشاء الملف تلقائيًا في وضع الإلحاق "a".' },
      { id: 'd', text: 'تنشئ بايثون الملف تلقائيًا وتبدأ الكتابة فيه', isCorrect: true, feedback: 'إجابة صحيحة! كلا وضعي "w" و "a" ينشئان الملف لو لم يكن موجودًا.' },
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
      { id: 'a', text: '\\n', isCorrect: true, feedback: 'صحيح تمامًا! \\n هو رمز السطر الجديد (Newline) في لغة Python.' },
      { id: 'b', text: '\\t', isCorrect: false, feedback: 'الرمز \\t مخصص للمسافة البادئة الأفقية (Tab) وليس لسطر جديد.' },
      { id: 'c', text: '،', isCorrect: false, feedback: 'الفاصلة العادية تُطبع كحرف عادي ولا تنشئ سطرًا جديدًا.' },
      { id: 'd', text: ';', isCorrect: false, feedback: 'الفاصلة المنقوطة لا تنشئ أسطرًا جديدة في الملفات النصية.' },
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
      { id: 'b', text: 'open with "data.txt" as f:', isCorrect: false, feedback: 'صياغة غير صحيحة لقواعد بايثون؛ تبدأ الجملة بكلمة with أولاً.' },
      { id: 'c', text: 'with f = open("data.txt", "r"):', isCorrect: false, feedback: 'في سياق with نستخدم كلمة as لتعيين المتغير وليس علامة =.' },
      { id: 'd', text: 'if open("data.txt", "r") as f:', isCorrect: false, feedback: 'جملة if للشرط فقط ولا تُنشئ سياق إغلاق تلقائي للملفات.' },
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
      { id: 'b', text: 'الوضع "w" مع دالة write()', isCorrect: false, feedback: 'الوضع "w" سيمسح ملاحظات الأيام السابقة في كل مرة يُفتح فيها الملف!' },
      { id: 'c', text: 'الوضع "r" مع دالة write() داخل سياق with', isCorrect: false, feedback: 'الوضع "r" للقراءة فقط واستدعاء write() معه يسبب خطأ تشغيل.' },
      { id: 'd', text: 'الوضع "a" مع دالة write() داخل سياق with', isCorrect: true, feedback: 'أحسنت! هذا هو الجمع المثالي: وضع "a" يحافظ على الملاحظات القديمة، و with يضمن الإغلاق الآمن.' },
    ],
    explanation: 'وضع الإلحاق "a" داخل سياق with open هو الخيار الأفضل لأنه يحافظ على السجلات المتراكمة ويضمن الإغلاق التلقائي.',
  },
];
