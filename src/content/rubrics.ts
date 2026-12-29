import type { QuestionRubric } from '@/types/curriculum';
import { ICT_L1_RUBRIC_ACTIVITY } from './prep3-term1-ict/lesson1';
import { ICT_L2_RUBRIC_ACTIVITY } from './prep3-term1-ict/lesson2';
import { ICT_L3_RUBRIC_ACTIVITY } from './prep3-term1-ict/lesson3';
import { ICT_L4_RUBRIC_ACTIVITY } from './prep3-term1-ict/lesson4';
import { ICT_L5_RUBRIC_ACTIVITY } from './prep3-term1-ict/lesson5';
import { ICT_U2_L1_RUBRIC_ACTIVITY } from './prep3-term1-ict/unit2/u2-lesson1';
import { ICT_U2_L2_RUBRIC_ACTIVITY } from './prep3-term1-ict/unit2/u2-lesson2';
import { ICT_U2_L3_RUBRIC_ACTIVITY } from './prep3-term1-ict/unit2/u2-lesson3';
import {
  ICT_U2_L4_RUBRIC_ACTIVITY,
  ICT_U2_L4_RUBRIC_TRAINING,
} from './prep3-term1-ict/unit2/u2-lesson4';
import {
  SOC_U1_L1_RUBRIC_GREEN_BLUE,
  SOC_U1_L1_RUBRIC_PANAMA_COASTS,
} from './prep3-term1-social/u1-lesson1';
import {
  SOC_U1_L2_RUBRIC_EGYPT,
  SOC_U1_L2_RUBRIC_MACHU,
} from './prep3-term1-social/u1-lesson2';
import {
  SOC_U1_L3_RUBRIC_MABO_RIGHTS,
  SOC_U1_L3_RUBRIC_MUSLIM_DOUBLE_EDGE,
} from './prep3-term1-social/u1-lesson3';
import {
  SOC_U2_L1_RUBRIC_FRASER_1804,
  SOC_U2_L1_RUBRIC_POPULAR,
} from './prep3-term1-social/u2-lesson1';
import {
  SOC_U2_L2_RUBRIC_LONDON,
  SOC_U2_L2_RUBRIC_MONOPOLY,
} from './prep3-term1-social/u2-lesson2';
import {
  SOC_U2_L3_RUBRIC_DEBT,
  SOC_U2_L3_RUBRIC_SUEZ,
} from './prep3-term1-social/u2-lesson3';
import {
  SOC_U3_L1_RUBRIC_FORESTS,
  SOC_U3_L1_RUBRIC_GRASSLANDS,
} from './prep3-term1-social/u3-lesson1';
import {
  SOC_U3_L2_RUBRIC_FRESHWATER,
  SOC_U3_L2_RUBRIC_MARINE,
} from './prep3-term1-social/u3-lesson2';
import {
  SOC_U3_L3_RUBRIC_CAUSES_IMPACTS,
  SOC_U3_L3_RUBRIC_INDIVIDUAL_ZERO,
} from './prep3-term1-social/u3-lesson3';
import {
  SOC_U4_L1_RUBRIC_CAUSES,
  SOC_U4_L1_RUBRIC_OCCUPATION,
} from './prep3-term1-social/u4-lesson1';
import {
  SOC_U4_L2_RUBRIC_FARID,
  SOC_U4_L2_RUBRIC_KAMIL,
} from './prep3-term1-social/u4-lesson2';
import {
  MATH_U1_L1_RUBRIC_COMPARE,
  MATH_U1_L1_RUBRIC_SIMPLIFY,
} from './prep3-term1-math/u1-lesson1';
import {
  MATH_U1_L2_RUBRIC_FLOWERBED,
  MATH_U1_L2_RUBRIC_POLYGONS,
} from './prep3-term1-math/u1-lesson2';
import {
  MATH_U2_L1_RUBRIC_Q12,
  MATH_U2_L1_RUBRIC_Q13,
} from './prep3-term1-math/u2-lesson1';
import {
  MATH_U2_L2_RUBRIC_Q12,
  MATH_U2_L2_RUBRIC_Q13,
} from './prep3-term1-math/u2-lesson2';
import {
  MATH_U2_L3_RUBRIC_Q15,
  MATH_U2_L3_RUBRIC_Q17,
} from './prep3-term1-math/u2-lesson3';
import {
  MATH_U2_L4_RUBRIC_Q10,
  MATH_U2_L4_RUBRIC_Q11,
} from './prep3-term1-math/u2-lesson4';
import {
  MATH_U2_L5_RUBRIC_Q15,
  MATH_U2_L5_RUBRIC_Q16,
} from './prep3-term1-math/u2-lesson5';
import {
  MATH_U3_L1_RUBRIC_Q10,
  MATH_U3_L1_RUBRIC_Q12,
} from './prep3-term1-math/u3-lesson1';
import {
  MATH_U3_L2_RUBRIC_Q11,
  MATH_U3_L2_RUBRIC_Q15,
} from './prep3-term1-math/u3-lesson2';
import {
  MATH_U3_L3_RUBRIC_Q12,
  MATH_U3_L3_RUBRIC_Q14,
} from './prep3-term1-math/u3-lesson3';
import {
  MATH_U3_L4_RUBRIC_Q17,
  MATH_U3_L4_RUBRIC_Q19,
} from './prep3-term1-math/u3-lesson4';
import {
  MATH_U3_L5_RUBRIC_Q14,
  MATH_U3_L5_RUBRIC_Q17,
} from './prep3-term1-math/u3-lesson5';
import {
  MATH_U3_L6_RUBRIC_Q21,
  MATH_U3_L6_RUBRIC_Q22,
} from './prep3-term1-math/u3-lesson6';
import {
  MATH_U3_L7_RUBRIC_Q19,
  MATH_U3_L7_RUBRIC_Q20,
} from './prep3-term1-math/u3-lesson7';
import {
  MATH_U4_L1_RUBRIC_Q12,
  MATH_U4_L1_RUBRIC_Q16,
} from './prep3-term1-math/u4-lesson1';
import { ALL_ARABIC_RUBRICS } from './prep3-term1-arabic';
import { ALL_ENGLISH_RUBRICS } from './prep3-term1-english';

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
  'sci-q-u2-l1-s3-current': {
    questionId: 'sci-q-u2-l1-s3-current',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u2-l1',
    sectionId: 'sci-p3t1-u2-l1-s3',
    prompt:
      'أكمل الحل خطوة بخطوة: مرّت شحنة كهربائية مقدارها 30 C عبر مقطع موصل خلال زمن قدره 15 s. اكتب القانون، ثم احسب شدة التيار (I) مع ذكر وحدة القياس وجهاز القياس وطريقة توصيله في الدائرة.',
    modelAnswer:
      'القانون: I = Q / t = 30 / 15 = 2 A (أمبير)، ويُقاس بجهاز الأميتر الذي يُوصل على التوالي في الدائرة الكهربية.',
    requiredConcepts: [
      'كتابة القانون I = Q / t',
      'حساب الناتج 2 أمبير (2 A)',
      'الأميتر ويُوصل على التوالي',
    ],
    acceptedFormulas: ['I = Q / t', 'I=Q/t', '2A', '2 A'],
    commonMisconceptions: [
      'الخلط بين الأميتر على التوالي والفولتميتر على التوازي',
      'قسمة الزمن على الشحنة بدل الشحنة على الزمن',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u2-l1-s6-filament': {
    questionId: 'sci-q-u2-l1-s6-filament',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u2-l1',
    sectionId: 'sci-p3t1-u2-l1-s6',
    prompt:
      'علّل في ضوء عوامل المقاومة الكهربية: تُصنع فتيلة المصباح المتوهج من سلك تنجستين رفيع وطويل (ملفوف لولبيًا)، بينما تُصنع أسلاك التوصيل من النحاس السميك القصير؟',
    modelAnswer:
      'لأن مقاومة الموصل تزداد بزيادة الطول ونقص السُمك وتختلف باختلاف نوع المادة؛ فتُصنع فتيلة التنجستين رفيعة وطويلة فتكون مقاومتها عالية لتوليد حرارة وضوء، بينما يُصنع النحاس سميكًا وقصيرًا لتكون مقاومته صغيرة جدًا ليمر التيار بأقل فقد.',
    requiredConcepts: [
      'المقاومة تتناسب طرديًا مع الطول وعكسيًا مع السُمك ونوع المادة',
      'فتيلة التنجستين الرفيعة الطويلة مقاومتها عالية وتولّد حرارة وضوءًا',
      'أسلاك النحاس السميكة القصيرة مقاومتها صغيرة جدًا',
    ],
    acceptedFormulas: ['R'],
    commonMisconceptions: [
      'الظن بأن السلك السميك له مقاومة أعلى من السلك الرفيع',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u2-l1-s7-cells-series-parallel': {
    questionId: 'sci-q-u2-l1-s7-cells-series-parallel',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u2-l1',
    sectionId: 'sci-p3t1-u2-l1-s7',
    prompt:
      'أربعة أعمدة كهربائية متماثلة موصلة على التوالي، فكانت القوة الدافعة الكهربائية الكلية للبطارية تساوي 6 V. احسب القوة الدافعة الكهربائية للعمود الواحد، ثم احسب القوة الدافعة الكلية عند إعادة توصيل الأعمدة الأربعة على التوازي.',
    modelAnswer:
      'في التوالي: قوة العمود الواحد = 6 / 4 = 1.5 V. عند التوصيل على التوازي: القوة الدافعة الكلية تساوي قوة العمود الواحد = 1.5 V.',
    requiredConcepts: [
      'قوة العمود الواحد في التوالي: 6 / 4 = 1.5 V',
      'القوة الدافعة الكلية في التوازي تساوي قوة العمود الواحد (1.5 V)',
    ],
    acceptedFormulas: ['6/4=1.5', '1.5V', '1.5 V'],
    commonMisconceptions: [
      'ضرب 6 × 4 لإيجاد قوة العمود الواحد أو قسمة 1.5 على 4 عند التوصيل على التوازي',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u2-l2-s2-ohm-complete': {
    questionId: 'sci-q-u2-l2-s2-ohm-complete',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u2-l2',
    sectionId: 'sci-p3t1-u2-l2-s2',
    prompt:
      'إذا كانت قراءة الفولتميتر بين طرفي موصل تساوي 12 V وشدة التيار المار به 3 A، فاحسب مقاومة الموصل (R)، ثم احسب شدة التيار المار به إذا ارتفع فرق الجهد إلى 20 V عند ثبوت درجة الحرارة.',
    modelAnswer:
      'R = V / I = 12 / 3 = 4 Ω. وعند ثبوت درجة الحرارة تظل R = 4 Ω ثابتة، فتصبح شدة التيار: I = 20 / 4 = 5 A.',
    requiredConcepts: [
      'حساب المقاومة R = 12 / 3 = 4 أوم',
      'ثبات المقاومة عند ثبوت درجة الحرارة',
      'حساب شدة التيار الجديدة I = 20 / 4 = 5 أمبير',
    ],
    acceptedFormulas: ['R=V/I', '4', 'I=V/R', '5A', '5 A'],
    commonMisconceptions: [
      'تغيير قيمة المقاومة مع تغير فرق الجهد رغم ثبوت درجة الحرارة',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u2-l2-s3-resistors-home': {
    questionId: 'sci-q-u2-l2-s3-resistors-home',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u2-l2',
    sectionId: 'sci-p3t1-u2-l2-s3',
    prompt:
      'ثلاث مقاومات متماثلة موصلة معًا على التوازي فكانت مقاومتها المكافئة R\' = 2 Ω. احسب قيمة المقاومة الواحدة (R) ثم احسب مقاومتها المكافئة عند توصيلها على التوالي، وعلّل لماذا تُوصّل الأجهزة المنزلية على التوازي.',
    modelAnswer:
      'في التوازي R = R\' × N = 2 × 3 = 6 Ω. في التوالي R\' = N × R = 3 × 6 = 18 Ω. وتُوصّل الأجهزة المنزلية على التوازي لتشغيل كل جهاز بمفرده، وإذا تلف أو انطفأ أحدها تستمر بقية الأجهزة في العمل.',
    requiredConcepts: [
      'قيمة المقاومة الواحدة R = 6 أوم',
      'المقاومة المكافئة في التوالي = 18 أوم',
      'تشغيل كل جهاز بمفرده واستمرار البقية عند تلف أحدها',
    ],
    acceptedFormulas: ['R=6', '18', 'R\'=N*R', 'R\'=R/N'],
    commonMisconceptions: [
      'قسمة 2 على 3 لإيجاد R في التوازي بدل ضرب 2 × 3',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u2-l2-s5-kettle-cost': {
    questionId: 'sci-q-u2-l2-s5-kettle-cost',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u2-l2',
    sectionId: 'sci-p3t1-u2-l2-s5',
    prompt:
      'غلاية ماء كهربائية قدرتها 1500 W تعمل لمدة نصف ساعة يوميًا طوال أسبوع (7 أيام). احسب الطاقة الكهربائية المستهلكة بوحدة الكيلووات.ساعة (kW.h)، ثم احسب تكلفة تشغيلها خلال الأسبوع إذا كان سعر الكيلووات.ساعة 1.55 جنيه.',
    modelAnswer:
      'P = 1500 / 1000 = 1.5 kW، وزمن التشغيل الأسبوعي t = 7 × 0.5 = 3.5 h، إذن الطاقة E = 1.5 × 3.5 = 5.25 kW.h، والتكلفة = 5.25 × 1.55 = 8.1375 ≈ 8.14 جنيه.',
    requiredConcepts: [
      'تحويل القدرة إلى 1.5 kW',
      'إجمالي الساعات 3.5 h',
      'الطاقة المستهلكة 5.25 kW.h',
      'التكلفة ≈ 8.14 جنيه (8.1375)',
    ],
    acceptedFormulas: ['1.5', '3.5', '5.25', '8.14', '8.1375'],
    commonMisconceptions: [
      'نسيان تحويل الوات إلى كيلووات بالقسمة على 1000',
      'الحساب ليوم واحد (0.5 ساعة) بدل أسبوع كامل (3.5 ساعات)',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u2-l3-s2-electromagnet': {
    questionId: 'sci-q-u2-l3-s2-electromagnet',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u2-l3',
    sectionId: 'sci-p3t1-u2-l3-s2',
    prompt:
      'علّل اختيار الحديد المطاوع كقلب للمغناطيس الكهربي بدلًا من الحديد الصلب، ثم اذكر عاملين يسببان زيادة عدد الدبابيس المنجذبة إليه.',
    modelAnswer:
      'يُختار الحديد المطاوع لسهولة اكتسابه وفقدانه للمغنطة سريعًا عند غلق الدائرة وفتحها (فيعمل كمغناطيس مؤقت). ويزداد عدد الدبابيس المنجذبة بزيادة عدد لفات الملف وبزيادة شدة التيار المار بالملف.',
    requiredConcepts: [
      'سهولة اكتساب الحديد المطاوع وفقدانه للمغنطة سريعًا',
      'زيادة عدد لفات الملف',
      'زيادة شدة التيار المار بالملف',
    ],
    acceptedFormulas: ['I'],
    commonMisconceptions: [
      'القول إن الحديد المطاوع يحتفظ بالمغنطة بشكل دائم بعد فتح الدائرة',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u2-l3-s4-motor-reverse': {
    questionId: 'sci-q-u2-l3-s4-motor-reverse',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u2-l3',
    sectionId: 'sci-p3t1-u2-l3-s4',
    prompt:
      'فسّر نشأة عزم الازدواج على ضلعي الملف (AB, CD) في المحرك الكهربائي البسيط، ثم اذكر طريقتين لعكس اتجاه دورانه (مع التنبيه لما يحدث لو عُكس الاثنان معًا).',
    modelAnswer:
      'ينشأ عزم الازدواج لتولّد قوتين على الضلعين AB وCD متساويتين في المقدار، متضادتين في الاتجاه، وتختلفان في خط العمل. ويُعكس الدوران بعكس اتجاه التيار (قطبي البطارية) أو عكس قطبي المغناطيس (N, S)؛ أما عكس كليهما معًا فيُبقي الدوران في نفس الاتجاه.',
    requiredConcepts: [
      'قوتان متساويتان في المقدار ومتضادتان في الاتجاه وتختلفان في خط العمل',
      'عكس اتجاه التيار (قطبي البطارية) أو عكس قطبي المغناطيس',
      'عكس كليهما معًا يبقي الدوران في نفس الاتجاه',
    ],
    acceptedFormulas: ['AB', 'CD'],
    commonMisconceptions: [
      'الاعتقاد بأن عكس البطارية والمغناطيس معًا يعكس اتجاه الدوران',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u2-l3-s5-ac-advantages': {
    questionId: 'sci-q-u2-l3-s5-ac-advantages',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u2-l3',
    sectionId: 'sci-p3t1-u2-l3-s5',
    prompt:
      'قارن بين المحرك الكهربائي والمولد الكهربائي من حيث تحول الطاقة، ثم اذكر ميزتي التيار المتردد (AC) اللتين تجعلانه مناسبًا لشبكات المنازل.',
    modelAnswer:
      'المحرك يحوّل الطاقة الكهربية إلى ميكانيكية (حركية)، والمولد يحوّل الطاقة الميكانيكية (الحركية) إلى كهربية. وميزتا التيار المتردد (AC): إمكانية نقله لمسافات بعيدة دون فقد يُذكر في الطاقة، وإمكانية تحويله إلى تيار مستمر.',
    requiredConcepts: [
      'المحرك: كهربية إلى ميكانيكية (حركية)، والمولد: ميكانيكية (حركية) إلى كهربية',
      'إمكانية نقل التيار المتردد لمسافات بعيدة دون فقد يُذكر',
      'إمكانية تحويل التيار المتردد إلى تيار مستمر',
    ],
    acceptedFormulas: ['AC'],
    commonMisconceptions: [
      'الخلط بين تحول الطاقة في المحرك والمولد أو نسيان إمكانية تحويل AC إلى DC',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u3-l1-s4-mendel1': {
    questionId: 'sci-q-u3-l1-s4-mendel1',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u3-l1',
    sectionId: 'sci-p3t1-u3-l1-s4',
    prompt:
      'أجرى مزارع تلقيحًا بين نباتي بسلة كلاهما طويل الساق هجين (Tt × Tt). اكتب أنواع الأمشاج (G) لكل أب، ثم استنتج الطرز الجينية الناتجة ونسبة النباتات طويلة الساق إلى قصيرة الساق.',
    modelAnswer:
      'الأمشاج (G): T و t من كل أب. الطرز الجينية الناتجة: 1 TT (طويل نقي) : 2 Tt (طويل هجين) : 1 tt (قصير). النسبة المظهرية: 3 طويل الساق : 1 قصير الساق (75% إلى 25%).',
    requiredConcepts: [
      'إنتاج الأمشاج T و t من كل أب هجين',
      'الطرز الجينية 1 TT : 2 Tt : 1 tt',
      'النسبة المظهرية 3 طويل : 1 قصير (75% : 25%)',
    ],
    acceptedFormulas: ['TT', 'Tt', 'tt', '3:1', '75%', '25%'],
    commonMisconceptions: [
      'الخلط بين النسبة الجينية (1:2:1) والنسبة المظهرية (3:1)',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u3-l1-s6-carrier-risk': {
    questionId: 'sci-q-u3-l1-s6-carrier-risk',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u3-l1',
    sectionId: 'sci-p3t1-u3-l1-s6',
    prompt:
      'تزوّج شخصان كلاهما سليم ظاهريًا ولكنه حامل لأليل مرض أنيميا البحر المتوسط المتنحي (Rr × Rr). ما احتمال إنجاب طفل مصاب (rr) واحتمال الحامل (Rr)، وكيف يفيد الإرشاد الوراثي؟',
    modelAnswer:
      'احتمال إنجاب طفل مصاب (rr) = 25%، واحتمال طفل حامل سليم ظاهريًا (Rr) = 50% (و25% سليم نقي RR). ويفيد الإرشاد الوراثي والمسح الجيني الشامل في اكتشاف حاملي الأليلات المتنحية قبل الزواج للوقاية وحماية الأبناء.',
    requiredConcepts: [
      'نسبة المصاب rr تساوي 25%',
      'نسبة الحامل Rr تساوي 50%',
      'دور المسح الجيني والإرشاد الوراثي في الوقاية قبل الزواج',
    ],
    acceptedFormulas: ['25%', '50%', 'rr', 'Rr'],
    commonMisconceptions: [
      'الظن بأن الأبوين السليمين ظاهريًا لا يمكنهما إنجاب طفل مصاب بمرض متنحٍ',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u3-l1-s7-dihybrid': {
    questionId: 'sci-q-u3-l1-s7-dihybrid',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u3-l1',
    sectionId: 'sci-p3t1-u3-l1-s7',
    prompt:
      'عند تزاوج نباتي بسلة كلاهما طويل الساق أخضر القرون هجين (TtGg × TtGg)، ما عدد مربعات بانيت، وما نسبة الطويل الساق أخضر القرون، وما أهمية التنوع الوراثي؟',
    modelAnswer:
      'عدد احتمالات مربع بانيت = 16 مربعًا (4 × 4). نسبة النباتات طويلة الساق خضراء القرون معًا = 9/16 (من نسبة 9:3:3:1). وأهمية التنوع الوراثي زيادة قدرة أفراد النوع على التكيف مع تغيرات البيئة واستمرار بقائه.',
    requiredConcepts: [
      'عدد المربعات في مربع بانيت الثنائي يساوي 16',
      'نسبة الصفتين السائدتين معًا تساوي 9/16',
      'التنوع الوراثي يعزز التكيف وبقاء النوع',
    ],
    acceptedFormulas: ['16', '9/16', '9:3:3:1'],
    commonMisconceptions: [
      'كتابة 3/4 أو 12/16 بدلًا من 9/16 عند اجتماع الصفتين السائدتين معًا',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u3-l2-s2-carrying-capacity': {
    questionId: 'sci-q-u3-l2-s2-carrying-capacity',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u3-l2',
    sectionId: 'sci-p3t1-u3-l2-s2',
    prompt:
      'لماذا لا يستمر النمو الأسّي للجماعة الحيوية إلى الأبد، وما السعة التحملية، وما أبرز عوامل المقاومة البيئية؟',
    modelAnswer:
      'لا يستمر النمو الأسّي بسبب المقاومة البيئية التي تبطئ الزيادة عند محدودية الموارد. والسعة التحملية هي أكبر عدد أفراد تستطيع البيئة دعمه بالموارد دون تدهور. ومن عوامل المقاومة البيئية: نقص الغذاء والماء، والتنافس، والافتراس، والأمراض.',
    requiredConcepts: [
      'تدخل المقاومة البيئية ومحدودية الموارد',
      'تعريف السعة التحملية كأقصى عدد تدعمه البيئة دون تدهور',
      'ذكر عاملين للمقاومة البيئية كالتنافس أو الافتراس أو الأمراض',
    ],
    acceptedFormulas: ['2^n'],
    commonMisconceptions: [
      'الاعتقاد بأن النمو الأسّي يتوقف فقط بعد انقراض جميع الأفراد',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u3-l2-s4-moths': {
    questionId: 'sci-q-u3-l2-s4-moths',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u3-l2',
    sectionId: 'sci-p3t1-u3-l2-s4',
    prompt:
      'فسّر ارتفاع نسبة فراش الفلفل الداكن مقارنة بالفاتح بعد الثورة الصناعية، ووضّح ماهية الأشنات ودورها البيئي.',
    modelAnswer:
      'الأشنات تكافل بين فطر وطحلب وحيد الخلية ومؤشر لنقاء الهواء. بعد الثورة الصناعية قتل التلوث الأشنات وسوّد الدخان لحاء الأشجار، فأصبح الفراش الداكن مموهًا يصعب على الطيور افتراسه فزاد بقاؤه وتكاثره مقارنة بالفاتح.',
    requiredConcepts: [
      'الأشنات تكافل فطر وطحلب وتعمل مؤشرًا لنقاء الهواء',
      'موت الأشنات وسواد اللحاء بسبب السخام والدخان',
      'تمويه الفراش الداكن وزيادة نجاته وتكاثره من الافتراس',
    ],
    acceptedFormulas: [],
    commonMisconceptions: [
      'الظن بأن الفراش الفاتح غيّر لون جسمه مباشرة بفعل الدخان',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u3-l2-s6-natural-vs-artificial': {
    questionId: 'sci-q-u3-l2-s6-natural-vs-artificial',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u3-l2',
    sectionId: 'sci-p3t1-u3-l2-s6',
    prompt:
      'قارن بين الانتخاب الطبيعي والانتخاب الصناعي من حيث الموجّه والسرعة والأثر في التنوع الوراثي مع مثال لكل منهما.',
    modelAnswer:
      'الانتخاب الطبيعي توجهه البيئة والبقاء للأصلح، ويحدث ببطء نسبيًا عبر أجيال مع صون التنوع الوراثي (مثل فراش الفلفل والأرانب السريعة). أما الانتخاب الصناعي فيوجهه الإنسان لاحتياجاته، ويحدث في وقت أسرع، لكنه يقلل التنوع الوراثي (مثل أبقار الحليب الوفير).',
    requiredConcepts: [
      'الطبيعي توجهه البيئة وبطيء ويصون التنوع',
      'الصناعي يوجهه الإنسان وأسرع ويقلل التنوع الوراثي',
      'مثال صحيح لكل نوع من الكتاب',
    ],
    acceptedFormulas: [],
    commonMisconceptions: [
      'الظن بأن الانتخاب الصناعي يزيد التنوع الوراثي بدلًا من تقليله',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u4-l1-s4-wadi-el-hitan': {
    questionId: 'sci-q-u4-l1-s4-wadi-el-hitan',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u4-l1',
    sectionId: 'sci-p3t1-u4-l1-s4',
    prompt:
      'ما الدلالة الجيولوجية والبيئية لوجود هياكل حيتان وأسنان قرش في وادي الحيتان بالفيوم، والغابة المتحجرة شرق المعادي؟',
    modelAnswer:
      'تدل حفريات وادي الحيتان بالفيوم على أن المنطقة كانت قاع بحر قديم. وتدل الغابة المتحجرة شرق المعادي على أن البيئة الصحراوية الحالية كانت غابة دافئة مطيرة قديمًا ثم تبدلت عبر الأزمنة الجيولوجية.',
    requiredConcepts: [
      'وادي الحيتان بالفيوم يدل على بيئة بحر قديم',
      'الغابة المتحجرة بالمعادي تدل على غابة دافئة مطيرة قديمة',
      'أهمية السجل الحفري في إعادة بناء البيئات القديمة',
    ],
    acceptedFormulas: [],
    commonMisconceptions: [
      'الاعتقاد بأن الحيتان كانت حيوانات برية صحراوية في الفيوم',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u4-l1-s6-homologous-archaeopteryx': {
    questionId: 'sci-q-u4-l1-s6-homologous-archaeopteryx',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u4-l1',
    sectionId: 'sci-p3t1-u4-l1-s6',
    prompt:
      'فرّق بين الأعضاء المتماثلة والمتناظرة بمثال من الكتاب، وفسّر لماذا يُعد الأركيوبتركس حفرية انتقالية هامة.',
    modelAnswer:
      'الأعضاء المتماثلة تتشابه في البناء العظمي الأساسي وتدل على سلف مشترك رغم اختلاف الوظيفة (ذراع الإنسان وجناح الخفاش وزعنفة الحوت). المتناظرة تتشابه في الوظيفة وتختلف في البناء والأصل (جناح الخفاش العظمي وجناح الفراشة الكيتيني). والأركيوبتركس (١٥٠ مليون سنة) يجمع صفات الزواحف (أسنان، مخالب، ذيل عظمي) وصفات الطيور (الريش وعظم الترقوة).',
    requiredConcepts: [
      'المتماثلة: تشابه البناء العظمي وسلف مشترك مع مثال صحيح',
      'المتناظرة: تشابه الوظيفة واختلاف البناء والأصل مع مثال صحيح',
      'الأركيوبتركس يجمع بين صفات الزواحف والطيور كحفرية انتقالية',
    ],
    acceptedFormulas: [],
    commonMisconceptions: [
      'الخلط بين الأعضاء المتماثلة والمتناظرة باعتبار جناح الفراشة متماثلًا مع الخفاش',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u4-l2-s4-index-fossil': {
    questionId: 'sci-q-u4-l2-s4-index-fossil',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u4-l2',
    sectionId: 'sci-p3t1-u4-l2-s4',
    prompt:
      'اذكر شرطي الحفرية المرشدة مع مثال، ثم فسّر لماذا Y أقدم من X في نشاط (٣) ورتّب الطبقات الأربع من الأقدم للأحدث.',
    modelAnswer:
      'شرطا الحفرية المرشدة: مدى زمني قصير وانتشار جغرافي واسع (مثل ثلاثيات الفصوص والأمونيتات). وتكون Y أقدم من X لوجودها في طبقة سفلية أسفل X وفق قانون التعاقب الطبقي. وترتيب الطبقات من الأقدم للأحدث: B ثم D ثم A ثم C.',
    requiredConcepts: [
      'مدى زمني قصير وانتشار جغرافي واسع ومثال صحيح',
      'تفسير أقدمية Y بقانون التعاقب الطبقي (السفلى أقدم من العليا)',
      'الترتيب الصحيح من الأقدم للأحدث: B ثم D ثم A ثم C',
    ],
    acceptedFormulas: ['B -> D -> A -> C', 'B->D->A->C'],
    commonMisconceptions: [
      'الظن بأن الحفرية المرشدة يجب أن تعيش لمدى زمني طويل أو عكس الترتيب الطبقي إلى C-A-D-B',
    ],
    gradeLevel: 'prep3',
  },
  'sci-q-u4-l2-s6-relative-vs-absolute': {
    questionId: 'sci-q-u4-l2-s6-relative-vs-absolute',
    courseId: 'prep3-term1-science',
    lessonId: 'sci-p3t1-u4-l2',
    sectionId: 'sci-p3t1-u4-l2-s6',
    prompt:
      'قارن بين العمر النسبي والعمر المطلق من حيث المفهوم والأداة، واذكر أهمية بلورات الزركون في چاك هيلز بأستراليا.',
    modelAnswer:
      'العمر النسبي يرتب الطبقات والأحداث من الأقدم إلى الأحدث دون سنوات محددة باستخدام قانون التعاقب الطبقي والحفريات المرشدة. العمر المطلق يحدد العمر الرقمي بالسنوات عبر النشاط الإشعاعي وفترة عمر النصف للنظائر (اليورانيوم-238 والكربون-14). وبلورات الزركون في چاك هيلز (٤.٤ مليار سنة) أقدم معدن أرضي مؤرَّخ وتدعم عمر الأرض البالغ نحو ٤.٦ مليار سنة.',
    requiredConcepts: [
      'العمر النسبي: ترتيب بالتعاقب الطبقي والحفريات المرشدة',
      'العمر المطلق: عمر رقمي بالسنوات بالنشاط الإشعاعي وعمر النصف',
      'أهمية بلورات الزركون بجاك هيلز (4.4 مليار سنة وعمر الأرض ~4.6 مليار سنة)',
    ],
    acceptedFormulas: ['4.4', '4.6'],
    commonMisconceptions: [
      'الخلط بين أدوات العمر النسبي (الصخور/الحفريات) وأدوات العمر المطلق (النظائر المشعة)',
    ],
    gradeLevel: 'prep3',
  },
  [ICT_L1_RUBRIC_ACTIVITY.questionId]: ICT_L1_RUBRIC_ACTIVITY,
  [ICT_L2_RUBRIC_ACTIVITY.questionId]: ICT_L2_RUBRIC_ACTIVITY,
  [ICT_L3_RUBRIC_ACTIVITY.questionId]: ICT_L3_RUBRIC_ACTIVITY,
  [ICT_L4_RUBRIC_ACTIVITY.questionId]: ICT_L4_RUBRIC_ACTIVITY,
  [ICT_L5_RUBRIC_ACTIVITY.questionId]: ICT_L5_RUBRIC_ACTIVITY,
  [ICT_U2_L1_RUBRIC_ACTIVITY.questionId]: ICT_U2_L1_RUBRIC_ACTIVITY,
  [ICT_U2_L2_RUBRIC_ACTIVITY.questionId]: ICT_U2_L2_RUBRIC_ACTIVITY,
  [ICT_U2_L3_RUBRIC_ACTIVITY.questionId]: ICT_U2_L3_RUBRIC_ACTIVITY,
  [ICT_U2_L4_RUBRIC_TRAINING.questionId]: ICT_U2_L4_RUBRIC_TRAINING,
  [ICT_U2_L4_RUBRIC_ACTIVITY.questionId]: ICT_U2_L4_RUBRIC_ACTIVITY,
  [SOC_U1_L1_RUBRIC_GREEN_BLUE.questionId]: SOC_U1_L1_RUBRIC_GREEN_BLUE,
  [SOC_U1_L1_RUBRIC_PANAMA_COASTS.questionId]: SOC_U1_L1_RUBRIC_PANAMA_COASTS,
  [SOC_U1_L2_RUBRIC_MACHU.questionId]: SOC_U1_L2_RUBRIC_MACHU,
  [SOC_U1_L2_RUBRIC_EGYPT.questionId]: SOC_U1_L2_RUBRIC_EGYPT,
  [SOC_U1_L3_RUBRIC_MABO_RIGHTS.questionId]: SOC_U1_L3_RUBRIC_MABO_RIGHTS,
  [SOC_U1_L3_RUBRIC_MUSLIM_DOUBLE_EDGE.questionId]: SOC_U1_L3_RUBRIC_MUSLIM_DOUBLE_EDGE,
  [SOC_U2_L1_RUBRIC_FRASER_1804.questionId]: SOC_U2_L1_RUBRIC_FRASER_1804,
  [SOC_U2_L1_RUBRIC_POPULAR.questionId]: SOC_U2_L1_RUBRIC_POPULAR,
  [SOC_U2_L2_RUBRIC_MONOPOLY.questionId]: SOC_U2_L2_RUBRIC_MONOPOLY,
  [SOC_U2_L2_RUBRIC_LONDON.questionId]: SOC_U2_L2_RUBRIC_LONDON,
  [SOC_U2_L3_RUBRIC_SUEZ.questionId]: SOC_U2_L3_RUBRIC_SUEZ,
  [SOC_U2_L3_RUBRIC_DEBT.questionId]: SOC_U2_L3_RUBRIC_DEBT,
  [SOC_U3_L1_RUBRIC_FORESTS.questionId]: SOC_U3_L1_RUBRIC_FORESTS,
  [SOC_U3_L1_RUBRIC_GRASSLANDS.questionId]: SOC_U3_L1_RUBRIC_GRASSLANDS,
  [SOC_U3_L2_RUBRIC_FRESHWATER.questionId]: SOC_U3_L2_RUBRIC_FRESHWATER,
  [SOC_U3_L2_RUBRIC_MARINE.questionId]: SOC_U3_L2_RUBRIC_MARINE,
  [SOC_U3_L3_RUBRIC_CAUSES_IMPACTS.questionId]: SOC_U3_L3_RUBRIC_CAUSES_IMPACTS,
  [SOC_U3_L3_RUBRIC_INDIVIDUAL_ZERO.questionId]: SOC_U3_L3_RUBRIC_INDIVIDUAL_ZERO,
  [SOC_U4_L1_RUBRIC_CAUSES.questionId]: SOC_U4_L1_RUBRIC_CAUSES,
  [SOC_U4_L1_RUBRIC_OCCUPATION.questionId]: SOC_U4_L1_RUBRIC_OCCUPATION,
  [SOC_U4_L2_RUBRIC_KAMIL.questionId]: SOC_U4_L2_RUBRIC_KAMIL,
  [SOC_U4_L2_RUBRIC_FARID.questionId]: SOC_U4_L2_RUBRIC_FARID,
  [MATH_U1_L1_RUBRIC_SIMPLIFY.questionId]: MATH_U1_L1_RUBRIC_SIMPLIFY,
  [MATH_U1_L1_RUBRIC_COMPARE.questionId]: MATH_U1_L1_RUBRIC_COMPARE,
  [MATH_U1_L2_RUBRIC_FLOWERBED.questionId]: MATH_U1_L2_RUBRIC_FLOWERBED,
  [MATH_U1_L2_RUBRIC_POLYGONS.questionId]: MATH_U1_L2_RUBRIC_POLYGONS,
  [MATH_U2_L1_RUBRIC_Q12.questionId]: MATH_U2_L1_RUBRIC_Q12,
  [MATH_U2_L1_RUBRIC_Q13.questionId]: MATH_U2_L1_RUBRIC_Q13,
  [MATH_U2_L2_RUBRIC_Q12.questionId]: MATH_U2_L2_RUBRIC_Q12,
  [MATH_U2_L2_RUBRIC_Q13.questionId]: MATH_U2_L2_RUBRIC_Q13,
  [MATH_U2_L3_RUBRIC_Q15.questionId]: MATH_U2_L3_RUBRIC_Q15,
  [MATH_U2_L3_RUBRIC_Q17.questionId]: MATH_U2_L3_RUBRIC_Q17,
  [MATH_U2_L4_RUBRIC_Q10.questionId]: MATH_U2_L4_RUBRIC_Q10,
  [MATH_U2_L4_RUBRIC_Q11.questionId]: MATH_U2_L4_RUBRIC_Q11,
  [MATH_U2_L5_RUBRIC_Q15.questionId]: MATH_U2_L5_RUBRIC_Q15,
  [MATH_U2_L5_RUBRIC_Q16.questionId]: MATH_U2_L5_RUBRIC_Q16,
  [MATH_U3_L1_RUBRIC_Q10.questionId]: MATH_U3_L1_RUBRIC_Q10,
  [MATH_U3_L1_RUBRIC_Q12.questionId]: MATH_U3_L1_RUBRIC_Q12,
  [MATH_U3_L2_RUBRIC_Q11.questionId]: MATH_U3_L2_RUBRIC_Q11,
  [MATH_U3_L2_RUBRIC_Q15.questionId]: MATH_U3_L2_RUBRIC_Q15,
  [MATH_U3_L3_RUBRIC_Q12.questionId]: MATH_U3_L3_RUBRIC_Q12,
  [MATH_U3_L3_RUBRIC_Q14.questionId]: MATH_U3_L3_RUBRIC_Q14,
  [MATH_U3_L4_RUBRIC_Q17.questionId]: MATH_U3_L4_RUBRIC_Q17,
  [MATH_U3_L4_RUBRIC_Q19.questionId]: MATH_U3_L4_RUBRIC_Q19,
  [MATH_U3_L5_RUBRIC_Q14.questionId]: MATH_U3_L5_RUBRIC_Q14,
  [MATH_U3_L5_RUBRIC_Q17.questionId]: MATH_U3_L5_RUBRIC_Q17,
  [MATH_U3_L6_RUBRIC_Q21.questionId]: MATH_U3_L6_RUBRIC_Q21,
  [MATH_U3_L6_RUBRIC_Q22.questionId]: MATH_U3_L6_RUBRIC_Q22,
  [MATH_U3_L7_RUBRIC_Q19.questionId]: MATH_U3_L7_RUBRIC_Q19,
  [MATH_U3_L7_RUBRIC_Q20.questionId]: MATH_U3_L7_RUBRIC_Q20,
  [MATH_U4_L1_RUBRIC_Q12.questionId]: MATH_U4_L1_RUBRIC_Q12,
  [MATH_U4_L1_RUBRIC_Q16.questionId]: MATH_U4_L1_RUBRIC_Q16,
  ...ALL_ARABIC_RUBRICS,
  ...ALL_ENGLISH_RUBRICS,
};
