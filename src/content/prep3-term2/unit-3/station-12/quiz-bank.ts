import type { QuizItem } from '@/types/curriculum';

export const STATION_12_QUIZ_BANK: QuizItem[] = [
  // --- أسئلة الدرس 12.1: مفهوم الفئات والكائنات (Classes & Objects) ---
  {
    id: 'q-12-1',
    stationId: 'station-12',
    microLessonId: '12.1',
    kind: 'trueFalse',
    question: 'الفئة (Class) هي الكائن الفعلي الذي يحجز مساحة بيانات مستقلة في الذاكرة أثناء تشغيل البرنامج.',
    options: [
      {
        id: 't',
        text: 'صواب',
        isCorrect: false,
        feedback: 'انتبه يا صديقي؛ الفئة هي المخطط النظري والقالب فقط، أما الكائن (Object) فهو النسخة الحقيقية التي تحجز الذاكرة.',
      },
      {
        id: 'f',
        text: 'خطأ',
        isCorrect: true,
        feedback: 'رائع! الفئة مجرد قالب عام وتصميم، بينما الكائن هو النسخة الفعلية في ذاكرة الحاسب.',
      },
    ],
    explanation: 'خطأ؛ الفئة (Class) تمثل القالب أو المخطط النظري (Blueprint)، بينما الكائن (Object) هو الحالة الفعلية التي تحجز مكانًا في الذاكرة.',
  },
  {
    id: 'q-12-2',
    stationId: 'station-12',
    microLessonId: '12.1',
    kind: 'trueFalse',
    question: 'يمكن إنشاء أكثر من كائن مستقل (Multiple Instances) من نفس الفئة الواحدة في البرنامج.',
    options: [
      {
        id: 't',
        text: 'صواب',
        isCorrect: true,
        feedback: 'صحيح تمامًا! تمامًا مثل بناء عدة عمارات من نفس الرسم الهندسي، أو صنع عدة سيارات من نفس القالب.',
      },
      {
        id: 'f',
        text: 'خطأ',
        isCorrect: false,
        feedback: 'بالعكس يا صاحبي؛ إحدى أعظم مزايا الـ OOP هي إمكانية تخليق مئات الكائنات من فئة واحدة.',
      },
    ],
    explanation: 'صواب؛ الفئة تُكتب مرة واحدة كمخطط عام، ويمكن توليد عدد غير محدود من الكائنات المستقلة منها.',
  },
  {
    id: 'q-12-3',
    stationId: 'station-12',
    microLessonId: '12.1',
    kind: 'mcq',
    question: 'ما الكلمة المحجوزة في لغة بايثون المستخدمة لبدء تعريف فئة جديدة؟',
    options: [
      { id: 'a', text: 'def', isCorrect: false, feedback: 'كلمة def تُستخدم لتعريف الدوال والأساليب وليس لبدء تعريف الفئات.' },
      { id: 'b', text: 'object', isCorrect: false, feedback: 'object هو الكائن الناتج عن الفئة وليس الكلمة المحجوزة لتعريف الفئة.' },
      { id: 'c', text: 'class', isCorrect: true, feedback: 'إجابة صحيحة! كلمة class هي الأمر المخصص لتعريف الفئات في بايثون.' },
      { id: 'd', text: 'function', isCorrect: false, feedback: 'كلمة function تُستخدم في لغات أخرى مثل JavaScript، بينما بايثون تستخدم class لتعريف الفئة.' },
    ],
    explanation: 'تُعرّف الفئة في بايثون باستخدام الكلمة المحجوزة class تليها التسمية ونقطتان رأسيتان مثل: class Robot:.',
  },
  {
    id: 'q-12-4',
    stationId: 'station-12',
    microLessonId: '12.1',
    kind: 'mcq',
    question: 'للوصول إلى إحدى خصائص الكائن مثل اسمه أو لونه في لغة بايثون، نستخدم:',
    options: [
      { id: 'a', text: 'السهم (->) مثل: robot->name', isCorrect: false, feedback: 'السهم غير مستخدم للوصول لخصائص الكائنات في لغة بايثون.' },
      { id: 'b', text: 'النقطتين الرأسيتين (::)', isCorrect: false, feedback: 'النقطتان المزدوجتان لا تُستخدمان للوصول لسمات الكائنات في بايثون.' },
      { id: 'c', text: 'الأقواس المربعة robot["name"]', isCorrect: false, feedback: 'الأقواس المربعة خاصة بالقواميس والقوائم، أما الكائنات فنستخدم معها النقطة مباشرة.' },
      { id: 'd', text: 'معامل النقطة (.) مثل: robot.name', isCorrect: true, feedback: 'ممتاز! معامل النقطة (Dot Notation) هو بوابة الوصول لبيانات ووظائف الكائن.' },
    ],
    explanation: 'يُستخدم معامل النقطة (Dot Notation) مثل `r1.name` للوصول المباشر لخصائص ووظائف الكائن.',
  },

  // --- أسئلة الدرس 12.2: الدالة البنائية ومفهوم self ---
  {
    id: 'q-12-5',
    stationId: 'station-12',
    microLessonId: '12.2',
    kind: 'trueFalse',
    question: 'دالة البناء __init__ يجب استدعاؤها يدويًا باسمها الصريح في الكود لكي تُسند قيم الخصائص للكائن.',
    options: [
      {
        id: 't',
        text: 'صواب',
        isCorrect: false,
        feedback: 'غير صحيح يا صديقي؛ دالة __init__ دالة سحرية تُنفّذ تلقائيًا وفوريًا عند إنشاء الكائن دون الحاجة لكتابة اسمها.',
      },
      {
        id: 'f',
        text: 'خطأ',
        isCorrect: true,
        feedback: 'إجابة دقيقة! بايثون تستدعي __init__ آليًا في اللحظة التي نكتب فيها اسم الفئة مع الأقواس.',
      },
    ],
    explanation: 'خطأ؛ دالة __init__ تُستدعى تلقائيًا بواسطة مفسر بايثون في لحظة إنشاء الكائن لتأسيس خصائصه الأولية.',
  },
  {
    id: 'q-12-6',
    stationId: 'station-12',
    microLessonId: '12.2',
    kind: 'trueFalse',
    question: 'المعامل self في دوال الفئة يشير دائمًا إلى الكائن الفعلي الحالي الذي يتم التعامل معه في تلك اللحظة.',
    options: [
      {
        id: 't',
        text: 'صواب',
        isCorrect: true,
        feedback: 'صحيح 100%! كلمة self تعني «الكائن نفسه»، وبفضلها يحفظ كل كائن بياناته في مساحته الخاصة.',
      },
      {
        id: 'f',
        text: 'خطأ',
        isCorrect: false,
        feedback: 'انتبه؛ دور self الجوهري هو تمثيل الكائن الحالي وربط الخصائص به.',
      },
    ],
    explanation: 'صواب؛ المعامل self يمثل الكائن الحالي المُنشأ في الذاكرة، ويسمح بالوصول لخصائصه ووظائفه الداخلية.',
  },
  {
    id: 'q-12-7',
    stationId: 'station-12',
    microLessonId: '12.2',
    kind: 'mcq',
    question: 'ما المعامل الإلزامي الذي يجب وضعه كأول معامل في تعريف دالة البناء __init__؟',
    options: [
      { id: 'a', text: 'this', isCorrect: false, feedback: 'this مستخدم في جافا وسكريبت، أما بايثون فتستخدم self رسميًا.' },
      { id: 'b', text: 'self', isCorrect: true, feedback: 'إجابة رائعة! self هو المعامل الأول الإلزامي في دوال فئات بايثون.' },
      { id: 'c', text: 'object', isCorrect: false, feedback: 'object ليس المعامل المطلوب كأول معامل في دوال الفئة.' },
      { id: 'd', text: 'init', isCorrect: false, feedback: 'init هو جزء من اسم الدالة نفسها وليس اسم المعامل الأول.' },
    ],
    explanation: 'يجب أن يكون `self` هو المعامل الأول دائمًا في دالة `__init__` لربط البيانات بالكائن الحالي.',
  },
  {
    id: 'q-12-8',
    stationId: 'station-12',
    microLessonId: '12.2',
    kind: 'mcq',
    question: 'إذا كان تعريف الفئة هو `class Car:` وبه `def __init__(self, color):`، فكيف ننشئ سيارة لونها أحمر؟',
    options: [
      { id: 'a', text: 'my_car = Car("Red")', isCorrect: true, feedback: 'ممتاز! نمرر القيمة "Red" داخل أقواس الفئة، وبايثون تمررها لـ color وتمرر my_car لـ self.' },
      { id: 'b', text: 'my_car = Car(self, "Red")', isCorrect: false, feedback: 'لا نمرر self يدويًا عند الاستدعاء أبدًا، بايثون تمرره آليًا.' },
      { id: 'c', text: 'my_car = Car.__init__("Red")', isCorrect: false, feedback: 'لا نستدعي __init__ مباشرة؛ الاستدعاء الأنيق يكون باسم الفئة Car("Red").' },
      { id: 'd', text: 'my_car = class Car("Red")', isCorrect: false, feedback: 'كلمة class تُستخدم للتعريف فقط وليس لإنشاء الكائنات.' },
    ],
    explanation: 'يتم إنشاء الكائن وتمرير وسائط دالة البناء مباشرة بين أقواس الفئة: `my_car = Car("Red")`.',
  },

  // --- أسئلة الدرس 12.3: وظائف الكائنات (Methods) والتغليف ---
  {
    id: 'q-12-9',
    stationId: 'station-12',
    microLessonId: '12.3',
    kind: 'trueFalse',
    question: 'الوظيفة (Method) هي دالة تُعرّف داخل الفئة وتتحكم في سلوكيات الكائن وتعديل بياناته الداخلية.',
    options: [
      {
        id: 't',
        text: 'صواب',
        isCorrect: true,
        feedback: 'صحيح تمامًا! الوظيفة Method هي دالة مخصصة لكائنات الفئة وتمنحها القدرة على تنفيذ الأفعال.',
      },
      {
        id: 'f',
        text: 'خطأ',
        isCorrect: false,
        feedback: 'بل هذا هو التعريف الدقيق لوظائف الكائنات Methods في البرمجة كائنية التوجه.',
      },
    ],
    explanation: 'صواب؛ وظيفة الكائن (Method) هي دالة تابعة للفئة ومخصصة للتعامل مع بيانات وسلوكيات الكائنات المشتقة منها.',
  },
  {
    id: 'q-12-10',
    stationId: 'station-12',
    microLessonId: '12.3',
    kind: 'trueFalse',
    question: 'إذا كان الكائن bot يملك وظيفة speak(self)، فإننا نستدعيها عبر كتابة speak(bot) كدالة خارجية عادية.',
    options: [
      {
        id: 't',
        text: 'صواب',
        isCorrect: false,
        feedback: 'غير صحيح يا صاحبي؛ الوظائف داخل الكائنات تُستدعى عبر النقطة: bot.speak().',
      },
      {
        id: 'f',
        text: 'خطأ',
        isCorrect: true,
        feedback: 'بطل! نستدعيها بصيغة النقطة bot.speak() لأنها وظيفة مملوكة للكائن bot.',
      },
    ],
    explanation: 'خطأ؛ استدعاء وظائف الكائنات يتم عبر صيغة النقطة `bot.speak()` وليس كدالة عامة منفصلة.',
  },
  {
    id: 'q-12-11',
    stationId: 'station-12',
    microLessonId: '12.3',
    kind: 'mcq',
    question: 'ما المفهوم في البرمجة كائنية التوجه الذي يشير إلى تجميع البيانات والوظائف التي تعمل عليها داخل وحدة واحدة هي الفئة؟',
    options: [
      { id: 'a', text: 'التكرار (Looping)', isCorrect: false, feedback: 'التكرار حلقة زمنية لتكرار الأوامر وليس مبدأ تجميع كائني للبيانات.' },
      { id: 'b', text: 'التغليف (Encapsulation)', isCorrect: true, feedback: 'عين خبير! التغليف يعني حزم المتغيرات والوظائف معًا وحماية البيانات من التلاعب العشوائي.' },
      { id: 'c', text: 'التحويل (Casting)', isCorrect: false, feedback: 'التحويل هو تغيير نوع البيانات (مثل int أو str) وليس حزمها في فئة.' },
      { id: 'd', text: 'الوراثة فقط (Inheritance)', isCorrect: false, feedback: 'الوراثة تعني اشتقاق فئة من فئة، أما حزم البيانات والوظائف داخل فئة واحدة فهو التغليف.' },
    ],
    explanation: 'التغليف (Encapsulation) هو حزم البيانات (السمات) والعمليات (الوظائف) في وحدة واحدة متكاملة لحمايتها وتنظيم الكود.',
  },
  {
    id: 'q-12-12',
    stationId: 'station-12',
    microLessonId: '12.3',
    kind: 'mcq',
    question: 'إذا كان لدينا `class Bot:` به `def charge(self, amount): self.battery += amount`، وكانت طاقته الابتدائية 50 ثم نفذنا `bot.charge(25)`، فما قيمة `bot.battery`؟',
    options: [
      { id: 'a', text: '25', isCorrect: false, feedback: 'الرقم 25 هو مقدار الشحن المضاف فقط، وليس المجموع الكلي للطاقة.' },
      { id: 'b', text: '50', isCorrect: false, feedback: 'الرقم 50 كان قيمة الطاقة الابتدائية قبل تنفيذ أمر الشحن charge().' },
      { id: 'c', text: '75', isCorrect: true, feedback: 'حساب دقيق! الطاقة القديمة 50 + الشحن المضاف 25 = 75!' },
      { id: 'd', text: '100', isCorrect: false, feedback: 'جمع الطاقة الأولية 50 مع الشحن المضاف 25 ينتج 75 وليس 100.' },
    ],
    explanation: 'أمر `self.battery += amount` يزيد القيمة القديمة (50) بمقدار (25) لتصبح القيمة الجديدة 75.',
  },
];
