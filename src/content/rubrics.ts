import type { QuestionRubric } from '@/types/curriculum';

export const COURSE_RUBRICS: Record<string, QuestionRubric> = {
  'sci-q-l1-s2-hgo': {
    questionId: 'sci-q-l1-s2-hgo',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s2',
    prompt:
      'أكمل المعادلة الموزونة التالية واذكر لون الناتج الصلب/السائل المتكون: 2HgO(s) -> ...',
    modelAnswer:
      '2Hg(l) + O2(g)↑ — يتكوّن زئبق فضي اللون سائل ويتصاعد غاز الأكسجين.',
    requiredConcepts: [
      'زئبق فضي اللون (Hg)',
      'تصاعد غاز الأكسجين (O2)',
      'توازن المعادلة: 2Hg + O2',
    ],
    acceptedFormulas: ['2HgO -> 2Hg + O2', '2Hg + O2'],
    commonMisconceptions: [
      'كتابة O بدلًا من جزيء O2 ثنائي الذرة',
      'نسيان اللون الفضي للزئبق السائل',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-l1-s3-na-water': {
    questionId: 'sci-q-l1-s3-na-water',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s3',
    prompt:
      'علّل لما يأتي: تطفو قطعة صغيرة من الصوديوم فوق سطح الماء وتتحرك بسرعة عند وضعها في حوض به ماء؟',
    modelAnswer:
      'يطفو الصوديوم لأن كثافته أقل من كثافة الماء، وتتحرك القطعة بسرعة لأنه يتفاعل فوريًا وبشدة مع الماء مكوّنًا NaOH وغاز H2 وحرارة.',
    requiredConcepts: [
      'كثافة الصوديوم أقل من كثافة الماء (يطفو)',
      'يتفاعل فوريًا وبشدة مع الماء (يتحرك بسرعة)',
    ],
    acceptedFormulas: ['2Na + 2H2O -> 2NaOH + H2'],
    commonMisconceptions: [
      'الاكتفاء بذكر الطفو دون تفسير الحركة السريعة بشدة التفاعل الفوري',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-l1-s5-na2co3-hcl': {
    questionId: 'sci-q-l1-s5-na2co3-hcl',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s5',
    prompt:
      'اكتب المعادلة الكيميائية الرمزية الموزونة لتفاعل ملح كربونات الصوديوم (Na2CO3) مع حمض الهيدروكلوريك المخفف (HCl)، ثم صنّف نوع التفاعل واذكر أثر الغاز الناتج على ماء الجير الرائق.',
    modelAnswer:
      'Na2CO3(s) + 2HCl(aq) -> 2NaCl(aq) + H2O(l) + CO2(g)↑ — تفاعل إحلال مزدوج، ويعكّر غاز CO2 ماء الجير الرائق لتكوّن راسب أبيض غير ذائب من كربونات الكالسيوم CaCO3↓.',
    requiredConcepts: [
      'المعادلة الموزونة: Na2CO3 + 2HCl -> 2NaCl + H2O + CO2',
      'نوع التفاعل: إحلال مزدوج',
      'يعكّر ماء الجير الرائق لتكوّن راسب أبيض غير ذائب من CaCO3',
    ],
    acceptedFormulas: ['Na2CO3 + 2HCl -> 2NaCl + H2O + CO2', 'CaCO3'],
    commonMisconceptions: [
      'نسيان موازنة 2HCl و2NaCl',
      'نسيان ذكر تكوّن كربونات الكالسيوم CaCO3 غير الذائبة عند تعكّر ماء الجير',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-l1-s7-ag-hcl': {
    questionId: 'sci-q-l1-s7-ag-hcl',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s7',
    prompt: 'علّل: لا تتفاعل الفضة (Ag) مع حمض الهيدروكلوريك المخفف (HCl)؟',
    modelAnswer:
      'لأن الفضة (Ag) تلي الهيدروجين (H) في متسلسلة النشاط الكيميائي (أقل منه نشاطًا)، فلا يمكنها أن تحل محل هيدروجين الحمض المخفف.',
    requiredConcepts: [
      'الفضة تلي الهيدروجين في متسلسلة النشاط الكيميائي',
      'الفضة أقل نشاطًا فلا تحل محل هيدروجين الحمض',
    ],
    acceptedFormulas: ['Ag', 'HCl'],
    commonMisconceptions: [
      'القول إن الفضة تسبق الهيدروجين أو أن الحمض لا يتفاعل مع أي فلز',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-l1-s7-hard-water': {
    questionId: 'sci-q-l1-s7-hard-water',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u1-l1',
    sectionId: 'sci-p3t1-u1-l1-s7',
    prompt: 'اشرح كيف تُستخدم تفاعلات الترسيب في إزالة أملاح الماء العسر؟',
    modelAnswer:
      'تُضاف كربونات الصوديوم (Na2CO3) إلى الماء العسر فتحدث تفاعلات ترسيب ترتبط فيها أيونات الكالسيوم (Ca2+) والمغنسيوم (Mg2+) بأيونات الكربونات مكونةً رواسب صلبة غير ذائبة في الماء يسهل فصلها والتخلص منها.',
    requiredConcepts: [
      'إضافة كربونات الصوديوم (Na2CO3)',
      'ارتباط أيونات الكالسيوم والمغنسيوم بأيونات الكربونات',
      'تكوّن رواسب صلبة غير ذائبة يسهل التخلص منها',
    ],
    acceptedFormulas: ['Na2CO3', 'Ca2+', 'Mg2+'],
    commonMisconceptions: [
      'ذكر الغليان فقط دون استخدام تفاعل الترسيب بكربونات الصوديوم',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-l2-s2-ch4-complete': {
    questionId: 'sci-q-l2-s2-ch4-complete',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u1-l2',
    sectionId: 'sci-p3t1-u1-l2-s2',
    prompt:
      'اكتب المعادلة الكيميائية الرمزية الموزونة للاحتراق التام لغاز الميثان (CH4) في وفرة من الأكسجين:',
    modelAnswer: 'CH4(g) + 2O2(g) -> CO2(g) + 2H2O(v) + heat',
    requiredConcepts: [
      'تفاعل CH4 مع 2O2 بالحرارة',
      'تكوّن CO2 وبخار الماء 2H2O وطاقة حرارية (+heat)',
    ],
    acceptedFormulas: ['CH4 + 2O2 -> CO2 + 2H2O + heat', 'CH4+2O2->CO2+2H2O'],
    commonMisconceptions: [
      'كتابة CO بدلًا من CO2 في الاحتراق التام',
      'نسيان معامل 2 أمام O2 وH2O',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-l2-s5-co-danger': {
    questionId: 'sci-q-l2-s5-co-danger',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u1-l2',
    sectionId: 'sci-p3t1-u1-l2-s5',
    prompt: 'علّل: يُعد غاز أول أكسيد الكربون (CO) غازًا خطيرًا على الإنسان؟',
    modelAnswer:
      'لأنه غاز سام، وعديم اللون والرائحة فلا يشعر الإنسان بوجوده عند استنشاقه (كما يرتبط بالهيموجلوبين أسرع من الأكسجين ويقلل نقل الأكسجين في الدم).',
    requiredConcepts: [
      'غاز سام',
      'عديم اللون والرائحة فلا يسهل اكتشافه',
    ],
    acceptedFormulas: ['CO'],
    commonMisconceptions: [
      'الخلط بين CO السام وCO2 الذي يتسبب في تعكير ماء الجير والاحتباس الحراري',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-l2-s5-ng-vs-coal': {
    questionId: 'sci-q-l2-s5-ng-vs-coal',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u1-l2',
    sectionId: 'sci-p3t1-u1-l2-s5',
    prompt: 'علّل: يُفضّل استخدام الغاز الطبيعي كوقود مقارنةً بالفحم الحجري؟',
    modelAnswer:
      'لأن احتراق الغاز الطبيعي أقل إضرارًا بالبيئة؛ حيث تكون انبعاثات CO2 منه قليلة، وانبعاثات أكاسيد الكبريت ودقائق الكربون منخفضة جدًا مقارنة باحتراق الفحم الحجري.',
    requiredConcepts: [
      'انبعاثات ثاني أكسيد الكربون أقل',
      'انبعاثات أكاسيد الكبريت ودقائق الكربون منخفضة جدًا',
      'أقل إضرارًا بالبيئة مقارنة بالفحم الحجري',
    ],
    acceptedFormulas: ['CO2', 'SO2'],
    commonMisconceptions: [
      'القول إن الغاز الطبيعي لا يُنتج أي CO2 نهائيًا عند احتراقه',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-l3-s4-vaping': {
    questionId: 'sci-q-l3-s4-vaping',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u1-l3',
    sectionId: 'sci-p3t1-u1-l3-s4',
    prompt:
      'علّل: لا يُعد تدخين السجائر الإلكترونية بديلًا آمنًا عن تدخين السجائر العادية؟',
    modelAnswer:
      'لأن البخار الناتج عنها يحتوي على جزيئات دقيقة ومواد سامة تتصاعد من ملف التسخين، كما تؤدي النسبة المرتفعة من النيكوتين إلى سرعة الإدمان وقد تسبب اضطرابات حادة في وظائف القلب والجهاز العصبي.',
    requiredConcepts: [
      'احتواء البخار على جزيئات دقيقة ومواد سامة من ملف التسخين',
      'نسبة مرتفعة من النيكوتين تسرّع الإدمان',
      'اضطرابات حادة في القلب والجهاز العصبي',
    ],
    acceptedFormulas: [],
    commonMisconceptions: [
      'الاعتقاد بأن بخار السجائر الإلكترونية مجرد بخار ماء غير ضار',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-l3-s4-dyspnea': {
    questionId: 'sci-q-l3-s4-dyspnea',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u1-l3',
    sectionId: 'sci-p3t1-u1-l3-s4',
    prompt:
      'فسّر: يعاني المدخن من نقص في نسبة الأكسجين المحمولة في الدم وصعوبة مزمنة في التنفس؟',
    modelAnswer:
      'لأن أول أكسيد الكربون (CO) يرتبط بهيموجلوبين الدم أسرع من الأكسجين فتقل نسبة O2 في الدم، كما يترسب القطران على الحويصلات الهوائية فيمزّق جدرها (النفاخ الرئوي) ويقلل مساحة سطح تبادل الغازات.',
    requiredConcepts: [
      'ارتباط أول أكسيد الكربون (CO) بالهيموجلوبين أسرع من الأكسجين',
      'ترسب القطران وتمزّق جدر الحويصلات الهوائية (النفاخ الرئوي)',
      'نقص مساحة سطح تبادل الغازات',
    ],
    acceptedFormulas: ['CO', 'O2'],
    commonMisconceptions: [
      'ذكر أثر القطران على الرئة فقط وإغفال ارتباط CO بالهيموجلوبين في الدم',
    ],
    gradeLevel: 'prep3',
  },
};
