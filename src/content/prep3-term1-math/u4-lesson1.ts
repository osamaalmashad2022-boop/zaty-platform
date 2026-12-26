import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U4_L1_FLASHCARDS } from './u4-flashcards';

export const MATH_U4_L1_RUBRIC_Q12: QuestionRubric = {
  questionId: 'math-q-u4-l1-q12',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u4-l1',
  sectionId: 'math-p3t1-u4-l1-s3',
  prompt:
    'تقييم الوحدة ٤ س١٢ (كتاب الوزارة ص ١٠٦): من المدرج التكراري لكتل $50$ لاعبًا بفئات $(50-, 60-, 70-, 80-, 90-, 100-)$ وتكرارات $(4, 10, 14, 12, 6, 4)$، احسب الوسط الحسابي $\\bar{x}$ والانحراف المعياري $\\sigma$.',
  modelAnswer:
    'مراكز الفئات $x_m$: $55, 65, 75, 85, 95, 105$.\nمجموع $f \\cdot x_m = 220 + 650 + 1050 + 1020 + 570 + 420 = 3930$، ومجموع التكرارات $\\sum f = 50$.\nالوسط الحسابي: $\\bar{x} = \\frac{3930}{50} = 78.6$ كجم.\nمجموع $f(x_m - \\bar{x})^2 = 9152$، إذن التباين $= \\frac{9152}{50} = 183.04$، والانحراف المعياري $\\sigma = \\sqrt{183.04} \\approx 13.53$ كجم.',
  requiredConcepts: [
    'تحديد مراكز الفئات $(55, 65, 75, 85, 95, 105)$ وحساب الوسط الحسابي $\\bar{x} = 78.6$ كجم',
    'حساب الانحراف المعياري المجتمعي $\\sigma = \\sqrt{183.04} \\approx 13.53$ كجم',
  ],
  acceptedFormulas: ['78.6', '13.53'],
  commonMisconceptions: [
    'استخدام الحد الأدنى للفئة بدلًا من مركز الفئة $x_m$ في الحساب',
    'القسمة على $n - 1$ بدلًا من $\\sum f = 50$ المعتمد في كتاب الوزارة',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U4_L1_RUBRIC_Q16: QuestionRubric = {
  questionId: 'math-q-u4-l1-q16',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u4-l1',
  sectionId: 'math-p3t1-u4-l1-s3',
  prompt:
    'س١٦ رياضة (كتاب الوزارة ص ١٠٤): إذا كان الوسط الحسابي لأطوال لاعبي كرة السلة $187$ سم بانحراف معياري $7$ سم، وأطوال لاعبي كرة اليد هي $(184:1,\\ 186:4,\\ 188:3,\\ 189:2)$، فاحسب $\\bar{x}$ و$\\sigma$ لفريق كرة اليد وحدّد أي الفريقين أكثر تجانسًا ولماذا؟',
  modelAnswer:
    'مجموع التكرارات $\\sum f = 10$، ومجموع $f \\cdot x = 184 + 744 + 564 + 378 = 1870$، إذن الوسط الحسابي $\\bar{x} = \\frac{1870}{10} = 187$ سم (مساوٍ لكرة السلة).\nمجموع $f(x - 187)^2 = 9 + 4 + 3 + 8 = 24$، إذن الانحراف المعياري $\\sigma = \\sqrt{\\frac{24}{10}} = \\sqrt{2.4} \\approx 1.55$ سم.\nبما أن $1.55 < 7$ رغم تساوي الوسط الحسابي، فإن **فريق كرة اليد أكثر تجانسًا وتقاربًا في الأطوال**.',
  requiredConcepts: [
    'حساب الوسط الحسابي $\\bar{x} = 187$ سم والانحراف المعياري $\\sigma \\approx 1.55$ سم',
    'تحديد أن فريق كرة اليد أكثر تجانسًا لأن انحرافه المعياري أصغر ($1.55 < 7$)',
  ],
  acceptedFormulas: ['187', '1.55'],
  commonMisconceptions: [
    'الاكتفاء بمقارنة الوسط الحسابي المتساوي ($187$ سم) دون حساب التشتت',
    'الاعتقاد بأن الانحراف المعياري الأكبر يدل على تجانس أعلى',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U4_LESSON_1: LessonPack = {
  id: 'math-p3t1-u4-l1',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u4',
  order: 1,
  title: 'مقاييس التشتت',
  subtitle: 'الوحدة الرابعة: الإحصاء — المدى، المدى الربيعي، والانحراف المعياري (كتاب الوزارة ص ٩٥–١٠٧)',
  durationMin: 35,
  contentVersion: 1,
  coverImage: 'math/u4/cover-u4-l1.jpg',
  summary:
    'يتقن المتعلم قياس انتشار البيانات وتجانسها باستخدام المدى ($R$) والربيعات والمدى الربيعي ($IQR$) والانحراف المعياري ($\\sigma$) للمفردات والجداول التكرارية البسيطة وذات المجموعات، مع حلول تقييم الوحدة الرابعة والتقييم النهائي.',
  objectives: [
    'التمييز بين مقاييس النزعة المركزية ومقاييس التشتت وتفسير معنى تجانس البيانات.',
    'حساب المدى ($R$) والمدى الربيعي ($IQR$) من البيانات المفردة ومخططات الصندوق والساق والأوراق.',
    'حساب الانحراف المعياري المجتمعي ($\\sigma$) للمفردات والتوزيع التكراري البسيط وذي المجموعات.',
  ],
  prevLessonId: 'math-p3t1-u3-l7',
  mediaAssets: [
    'math/u4/cover-u4-l1.jpg',
    'math/u4/ctx-u4-l1-sports.jpg',
    'math/u4/fig-u4-l1-boxplot.svg',
    'math/u4/fig-u4-l1-histogram-q12.svg',
    'math/u4/fig-u4-l1-stemleaf.svg',
  ],
  flashcards: MATH_U4_L1_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u4-l1-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u4-l1-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ٤-١: مقاييس التشتت (Measures of Dispersion)',
            subtitle: 'الوحدة الرابعة: الإحصاء (كتاب الوزارة ص ٩٥–١٠٦)',
            badge: 'الوحدة الرابعة كاملة',
            durationMin: 35,
            image: 'math/u4/cover-u4-l1.jpg',
            body: 'سجّل أحمد ساعات نومه يوميًا لمدة أسبوعين: الأسبوع الأول $(8, 7, 7, 6, 7, 6, 8)$ والأسبوع الثاني $(8, 5, 8, 7, 6, 5, 10)$. المتوسط في الأسبوعين هو **$7$ ساعات**، لكن نوم الأسبوع الأول أكثر انتظامًا وتقاربًا! كيف نقيس هذا الفرق رقميًا؟',
          },
        },
        {
          id: 'math-t-u4-l1-s1-prereq',
          type: 'richText',
          data: {
            heading: 'معلومة سابقة — من النزعة المركزية إلى التشتت (ص ٩٦)',
            variant: 'callout',
            body: '- **تذكّر:** الوسط الحسابي $= \\frac{\\text{مجموع القيم}}{\\text{عددها}}$، الوسيط يتوسط القيم بعد ترتيبها، والمنوال أكثر القيم تكرارًا.\n- **فكّر وناقش! (ص ٩٦):** في مجموعتَي درجات من $5$ متعلمين: المجموعة الأولى $(24, 27, 33, 33, 33)$ والمجموعة الثانية $(6, 33, 33, 35, 43)$. لكل منهما نفس الوسط ($30$) ونفس الوسيط ($33$) ونفس المنوال ($33$)! لكن مدى الأولى $R = 33 - 24 = 9$، بينما مدى الثانية $R = 43 - 6 = 37$ — لذا فالأولى أكثر **تجانسًا وتقاربًا**.\n- **قاعدة أساسية:** عند مقارنة مجموعتين يلزم مقياس نزعة مركزية ومقياس تشتت معًا. وإذا تساوت كل القيم فإن التشتت $= 0$.',
          },
        },
        {
          id: 'math-t-u4-l1-s1-boxplot',
          type: 'imageTile',
          data: {
            src: 'math/u4/fig-u4-l1-boxplot.svg',
            alt: 'مقارنة درجتي امتحانين بالمخطط الصندوقي والمدى الربيعي مثال 4 ص 98',
            caption: 'مثال ٤ (ص ٩٨): طول الصندوق في المخطط الصندوقي هو المدى الربيعي $IQR = Q_3 - Q_1$؛ كلما قَصُرَ الصندوق زاد تقارب النصف الأوسط من البيانات.',
            kind: 'diagram',
            zoomable: true,
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u4-l1-s2',
      title: 'الأمثلة المحلولة ومختبر التشتت (ص ٩٧–١٠٠)',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u4-l1-s2-we1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٥ (ص ٩٩): الانحراف المعياري للمفردات',
            problem: 'أوجد الانحراف المعياري للقيم: $13,\\ 15,\\ 17,\\ 18,\\ 12$.',
            steps: [
              { id: 'u4l1-e5-s1', label: 'احسب الوسط الحسابي', formula: '\\bar{x} = \\frac{13 + 15 + 17 + 18 + 12}{5} = \\frac{75}{5} = 15', justification: 'نبدأ دائمًا بمركز البيانات قبل قياس التباعد عنه.' },
              { id: 'u4l1-e5-s2', label: 'احسب مربعات الانحرافات واجمعها', formula: '\\sum (x - \\bar{x})^2 = (-2)^2 + 0^2 + 2^2 + 3^2 + (-3)^2 = 4 + 0 + 4 + 9 + 9 = 26', justification: 'التربيع يحوّل كل الانحرافات إلى قيم موجبة فلا يلغي بعضها بعضًا.' },
              { id: 'u4l1-e5-s3', label: 'طبّق قانون الانحراف المعياري المجتمعي', formula: '\\sigma = \\sqrt{\\frac{26}{5}} = \\sqrt{5.2} \\approx 2.28', justification: 'يعتمد كتاب الوزارة القسمة على $n$ (الانحراف المجتمعي).' },
            ],
            finalAnswer: '$\\sigma \\approx 2.28$',
          },
        },
        {
          id: 'math-t-u4-l1-s2-we2',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٧ (ص ١٠٠): الانحراف المعياري لتوزيع تكراري ذي مجموعات',
            problem: 'كتل $50$ شخصًا بالكيلوجرام: $(60-:5,\\ 70-:11,\\ 80-:18,\\ 90-:9,\\ 100-:7)$. أوجد $\\sigma$.',
            steps: [
              { id: 'u4l1-e7-s1', label: 'أوجد مراكز الفئات والوسط الحسابي', formula: 'x_m = 65,75,85,95,105 \\implies \\bar{x} = \\frac{\\sum f \\cdot x_m}{\\sum f} = \\frac{4270}{50} = 85.4', justification: 'نستبدل كل مجموعة بمركزها $x_m = \\frac{\\text{الأدنى}+\\text{الأعلى}}{2}$.' },
              { id: 'u4l1-e7-s2', label: 'اجمع $f(x_m - \\bar{x})^2$ واقسم على $\\sum f$', formula: '\\sum f(x_m - 85.4)^2 = 6792 \\implies \\sigma = \\sqrt{\\frac{6792}{50}} = \\sqrt{135.84} \\approx 11.66', justification: 'في التوزيعات ذات المجموعات نضرب مربع كل انحراف في تكرار مجموعته.' },
            ],
            finalAnswer: '$\\sigma \\approx 11.66$ كجم',
          },
        },
        {
          id: 'math-t-u4-l1-s2-sim1',
          type: 'interactiveSim',
          data: {
            mode: 'dispersionLab',
            title: 'مختبر التشتت (١): البيانات المفردة (مثال ٥ ص ٩٩)',
            prompt: 'أضف أو عدّل القيم وشاهد كيف يتغير المدى $R$ والربيعات والانحراف المعياري $\\sigma$ لحظيًا، وجرّب إضافة نفس العدد الثابت لجميع القيم لاكتشاف خاصية الثبات!',
            datasetMode: 'raw',
            initialRaw: [13, 15, 17, 18, 12],
            targetChallenge: {
              prompt: 'تأكّد من أن القيم $(13, 15, 17, 18, 12)$ تعطي وسطًا حسابيًا $15$ وانحرافًا معياريًا حوالي $2.28$.',
              expectedMean: 15,
              expectedStdDev: 2.28,
              tolerance: 0.05,
              successFeedback: 'رائع يا متعلم! تطابق تام مع حساب مثال ٥ في كتاب الوزارة.',
            },
          },
        },
        {
          id: 'math-t-u4-l1-s2-sim2',
          type: 'interactiveSim',
          data: {
            mode: 'dispersionLab',
            title: 'مختبر التشتت (٢): جدول المجموعات (تقييم الوحدة ٤ س١٢ ص ١٠٦)',
            prompt: 'استكشف جدول كتل $50$ لاعبًا المستخرج من المدرج التكراري في ص ١٠٦ وتحقّق من حساب مراكز الفئات و$\\bar{x}$ و$\\sigma$.',
            datasetMode: 'grouped',
            initialGrouped: [
              { lower: 50, upper: 60, freq: 4 },
              { lower: 60, upper: 70, freq: 10 },
              { lower: 70, upper: 80, freq: 14 },
              { lower: 80, upper: 90, freq: 12 },
              { lower: 90, upper: 100, freq: 6 },
              { lower: 100, upper: 110, freq: 4 },
            ],
            unitLabel: 'كجم',
            targetChallenge: {
              prompt: 'تحقّق من الوسط الحسابي $78.6$ كجم والانحراف المعياري $13.53$ كجم لكتل اللاعبين الـ $50$.',
              expectedMean: 78.6,
              expectedStdDev: 13.53,
              tolerance: 0.05,
              successFeedback: 'أحسنت يا متعلم! هذا يطابق تمامًا قراءة المدرج التكراري في ص ١٠٦.',
            },
          },
        },
        {
          id: 'math-t-u4-l1-s2-hist',
          type: 'imageTile',
          data: {
            src: 'math/u4/fig-u4-l1-histogram-q12.svg',
            alt: 'المدرج التكراري لتقييم الوحدة الرابعة س12 ص 106 لكتل 50 لاعبًا',
            caption: 'قراءة الأعمدة بدقة من ص ١٠٦: $(4, 10, 14, 12, 6, 4)$ ومجموعها $50$ لاعبًا.',
            kind: 'diagram',
            zoomable: true,
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u4-l1-s3',
      title: 'التدرج التطبيقي، اكتشف الخطأ، والتقييم النهائي',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u4-l1-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب خطوات حساب الانحراف المعياري لتوزيع تكراري ذي مجموعات:',
            items: [
              { id: 'o1', label: 'حساب مركز كل مجموعة: $x_m = \\frac{\\text{الأدنى}+\\text{الأعلى}}{2}$' },
              { id: 'o2', label: 'حساب الوسط الحسابي: $\\bar{x} = \\frac{\\sum f \\cdot x_m}{\\sum f}$' },
              { id: 'o3', label: 'ضرب مربع الانحراف في التكرار وحساب $\\sum f(x_m - \\bar{x})^2$' },
              { id: 'o4', label: 'أخذ الجذر التربيعي الموجب: $\\sigma = \\sqrt{\\frac{\\sum f(x_m - \\bar{x})^2}{\\sum f}}$' },
            ],
            correctOrder: ['o1', 'o2', 'o3', 'o4'],
            feedback: {
              correct: 'ممتاز يا متعلم! هذه الخطوات الأربع المنهجية تضمن حسابًا خاليًا من الأخطاء.',
              incorrect: 'ابدأ بإيجاد مراكز الفئات ثم الوسط الحسابي قبل حساب الانحرافات ومربعاتها.',
            },
          },
        },
        {
          id: 'math-t-u4-l1-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ! — س١٠ (ص ١٠٣): حل وائل مقابل حل هاني',
            prompt: 'لحساب $\\sigma$ للقيم $(8, 12, 6, 10, 4)$ حيث $\\bar{x} = 8$، انقر على الخطوة الخاطئة في حل وائل:',
            items: [
              { id: 'b1', text: 'حساب الوسط الحسابي: $\\bar{x} = \\frac{40}{5} = 8$.', wrongFeedback: 'حساب الوسط الحسابي صحيح.' },
              { id: 'b2', text: 'حساب مربعات الانحرافات: $(-2)^2 = -4$ و $(-4)^2 = -16$ فكان المجموع $= 0$.' },
              { id: 'b3', text: 'كتابة قانون الانحراف المعياري: $\\sigma = \\sqrt{\\frac{\\sum (x - \\bar{x})^2}{n}}$.', wrongFeedback: 'صيغة القانون صحيحة؛ الخطأ في التربيع.' },
            ],
            bugItemId: 'b2',
            fixedLine: '$(-2)^2 = +4$ و $(-4)^2 = +16$ $\\implies \\sum = 40 \\implies \\sigma = \\sqrt{\\frac{40}{5}} = 2\\sqrt{2}$ (حل هاني).',
            fixExplanation: 'مربع أي عدد حقيقي سالب هو **عدد موجب دائمًا**؛ لأن $(-) \\times (-) = (+)$.',
          },
        },
        {
          id: 'math-t-u4-l1-s3-sports',
          type: 'imageTile',
          data: {
            src: 'math/u4/ctx-u4-l1-sports.jpg',
            alt: 'مقارنة تجانس أطوال فريقي كرة السلة وكرة اليد س16 ص 104',
            caption: 'س١٦ (ص ١٠٤): تساوي الوسط الحسابي لا يعني تساوي التجانس — الانحراف المعياري يكشف الفريق الأكثر تقاربًا!',
            kind: 'infographic',
          },
        },
        {
          id: 'math-q-u4-l1-q16',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٦ (ص ١٠٤): لفريق كرة اليد $(184:1,\\ 186:4,\\ 188:3,\\ 189:2)$ مقابل كرة السلة ($\\bar{x}=187, \\sigma=7$)، اكتب $\\bar{x}$ و$\\sigma$ لكرة اليد وحدّد الفريق الأكثر تجانسًا.',
            placeholder: 'مثال: الوسط 187 وσ ≈ 1.55، فريق كرة اليد أكثر تجانسًا',
            hint: 'احسب $\\sum f = 10$ و$\\sum f \\cdot x = 1870$ ثم $\\sum f(x - 187)^2 = 24$.',
            quickChips: ['187', '1.55', '2.4'],
            questionId: 'math-q-u4-l1-q16',
            modelAnswer: '$\\bar{x} = 187$ سم، $\\sigma = \\sqrt{2.4} \\approx 1.55$ سم، وفريق **كرة اليد أكثر تجانسًا** لأن $1.55 < 7$.',
            localFormulaTokens: ['187', '1.55'],
            localRequiredFormulaTokens: ['1.55'],
          },
        },
        {
          id: 'math-q-u4-l1-q12',
          type: 'shortAnswer',
          data: {
            prompt: 'تقييم الوحدة ٤ س١٢ (ص ١٠٦): اعتمادًا على المدرج التكراري أعلاه $(50-60:4,\\ 60-70:10,\\ 70-80:14,\\ 80-90:12,\\ 90-100:6,\\ 100-110:4)$، اكتب $\\bar{x}$ و$\\sigma$.',
            placeholder: 'مثال: الوسط 78.6 كجم والانحراف المعياري 13.53 كجم',
            hint: 'تذكّر استخدام مراكز الفئات $(55, 65, 75, 85, 95, 105)$ والتحقّق في مختبر التشتت (٢).',
            quickChips: ['78.6', '13.53', '13.27'],
            questionId: 'math-q-u4-l1-q12',
            modelAnswer: '$\\bar{x} = \\frac{3930}{50} = 78.6$ كجم، و$\\sigma = \\sqrt{183.04} \\approx 13.53$ كجم.',
            localFormulaTokens: ['78.6', '13.53'],
            localRequiredFormulaTokens: ['78.6', '13.53'],
          },
        },
        {
          id: 'math-t-u4-l1-s3-stem',
          type: 'imageTile',
          data: {
            src: 'math/u4/fig-u4-l1-stemleaf.svg',
            alt: 'مخطط الساق والأوراق للتقييم النهائي س9 ص 107',
            caption: 'التقييم النهائي س٩ (ص ١٠٧): ركّز على مفتاح المخطط ($3|1$ تعني $3.1$) قبل حساب $Q_1$ و$Q_3$ و$IQR$.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-t-u4-l1-s3-accordion',
          type: 'accordion',
          data: {
            heading: 'حلول تقييم الوحدة الرابعة (س٩–س١١) والتقييم النهائي المجموعة الثانية (ص ١٠٥–١٠٧)',
            openMode: 'multiple',
            items: [
              {
                id: 'u4l1-ev-ans',
                title: 'تقييم الوحدة ٤: س٩–س١١ (ص ١٠٥) وتطبيق الإنترنت س١٧–س١٨ (ص ١٠٤)',
                body: '- **س٩ (أهداف $30$ لاعبًا):** $0:1, 1:6, 2:5, 3:5, 4:6, 5:7 \\implies \\bar{x} = 3$, $\\sigma = \\sqrt{2.4} \\approx 1.55$.\n- **س١٠:** $x > 0$ والأصغر $2$ والمدى $20 \\implies 15 + x = 22 \\implies x = 7$.\n- **س١١:** بعد الترتيب $(5, 15, 17, 18, 21, 22, 29)$: $Q_1 = 15, Q_3 = 22 \\implies IQR = 7$.\n- **س١٧ (الإنترنت GB):** $n = 30, \\bar{x} = 18, \\sigma \\approx 3.64$ GB. **س١٨ (الأجور):** $n = 100, \\bar{x} = 147$ جنيهاً, $\\sigma = \\sqrt{258} \\approx 16.06$ جنيهاً.',
              },
              {
                id: 'u4l1-final-g2-1-4',
                title: 'التقييم النهائي ص ١٠٧ — المجموعة الثانية (س١ إلى س٤)',
                body: '- **س١:** المستقيم المار بـ $(-4, 3)$ و$(0, 1)$: $m = -\\frac{1}{2}$، المقطع $1$ $\\implies y = -\\frac{1}{2}x + 1$، وبالصورة القياسية **$x + 2y = 2$**.\n- **س٢:** $\\frac{2\\tan 30^\\circ}{1 - \\tan^2 30^\\circ} = \\frac{2/\\sqrt{3}}{1 - 1/3} = \\frac{2/\\sqrt{3}}{2/3} = \\sqrt{3} = \\tan 60^\\circ$.\n- **س٣:** في المثلث القائم عند $B$ بوتر $10$ سم وزاوية $A = 41^\\circ$: $x = 10\\cos 41^\\circ \\approx 7.5$ سم.\n- **س٤ (برهان تشابه $SSS$):** $D$ منتصف $AB$ و$AC=8, BC=5, AE=2.5, DE=4$؛ نلاحظ $\\frac{AB}{DA} = \\frac{BC}{AE} = \\frac{AC}{DE} = 2$ $\\implies \\triangle ABC \\sim \\triangle DAE$، ومنه $m(\\angle B) = m(\\angle DAE)$ (متناظرتان) $\\implies AE \\parallel BC$.',
              },
              {
                id: 'u4l1-final-g2-5-7',
                title: 'التقييم النهائي ص ١٠٧ — المجموعة الثانية (س٥ إلى س٧)',
                body: '- **س٥:** $f(x) = \\frac{x(x+1)}{(x-1)(x+1)} - \\frac{-(x-5)}{(x-5)(x-1)} = \\frac{x}{x-1} + \\frac{1}{x-1} = \\frac{x+1}{x-1}$، والمجال **$\\mathbb{R} - \\{-1, 1, 5\\}$**.\n- **س٦:** $f(x) = (x - 2)^2 + 3$؛ رأس المنحنى $(2, 3)$، محور التماثل $x = 2$، ولأن معامل $x^2$ موجب فـ **القيمة الصغرى $= 3$**.\n- **س٧ (أعمار $10$ أطفال):** $7:1, 10:2, 11:3, 12:3, 14:1 \\implies n = 10, \\bar{x} = 11$, $\\sum f(x - 11)^2 = 16 + 2 + 0 + 3 + 9 = 30 \\implies \\sigma = \\sqrt{\\frac{30}{10}} = \\sqrt{3} \\approx 1.73$ سنة.',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u4-l1-s4',
      title: 'اختبار سريع على مقاييس التشتت (ص ٩٧–١٠٥)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u4-l1-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. (مثال ٢ ص ٩٧) ما قيمتا $k$ اللتان تجعلان مدى القيم $(17, 12, 19, k, 18, 15, 11)$ يساوي $13$؟',
            sourceTag: 'ص ٩٧ مثال ٢',
            options: [
              { id: 'a', text: '$k = 24$ فقط', isCorrect: false, feedback: 'يوجد حل ثانٍ عندما تكون $k$ أصغر قيمة أقل من $11$.' },
              { id: 'b', text: '$k = 24$ أو $k = 6$', isCorrect: true, feedback: 'أحسنت! إذا كانت $k > 19$ فإن $k - 11 = 13 \\implies 24$، وإذا كانت $k < 11$ فإن $19 - k = 13 \\implies 6$.' },
              { id: 'c', text: '$k = 22$ أو $k = 4$', isCorrect: false, feedback: 'راجِع طرح $11$ من $k$ وطرح $k$ من $19$ بحيث يساوي المدى $13$.' },
              { id: 'd', text: '$k = 13$ فقط', isCorrect: false, feedback: 'إذا كان $11 \\le k \\le 19$ فإن المدى يكون $19 - 11 = 8 \\ne 13$.' },
            ],
            explanation: 'بما أن المدى الحالي $19 - 11 = 8 < 13$، فلا بد أن تكون $k$ إما أكبر قيمة ($24$) أو أصغر قيمة ($6$).',
          },
        },
        {
          id: 'math-t-u4-l1-s4-q2',
          type: 'mcqQuestion',
          data: {
            question: '٢. (تقييم الوحدة ٤ س٦ ص ١٠٥) في المخطط الصندوقي بقيم $(10,\\ k,\\ 24,\\ 40,\\ 55)$، إذا كان $IQR = 22$ فما قيمة الربيع الأدنى $k$؟',
            sourceTag: 'ص ١٠٥ س٦',
            options: [
              { id: 'a', text: '$12$', isCorrect: false, feedback: 'القيمة $12$ تعطي مدى ربيعيًا $40 - 12 = 28$ وليس $22$.' },
              { id: 'b', text: '$16$', isCorrect: false, feedback: 'اطرح المدى الربيعي $22$ من الربيع الأعلى $40$ بدقة.' },
              { id: 'c', text: '$18$', isCorrect: true, feedback: 'صحيح! $IQR = Q_3 - Q_1 \\implies 22 = 40 - k \\implies k = 18$.' },
              { id: 'd', text: '$20$', isCorrect: false, feedback: 'إذا كان $k = 20$ يصبح $IQR = 40 - 20 = 20$ لا $22$.' },
            ],
            explanation: 'الربيع الثالث $Q_3 = 40$ والمدى الربيعي $22$، إذن $Q_1 = k = 40 - 22 = 18$.',
          },
        },
        {
          id: 'math-t-u4-l1-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. (ص ١٠٣ س١٣ ②) إذا أُضيف ثابت $a$ إلى مجموعة القيم $(5, 2, 7, 8, 3)$ فإن انحرافها المعياري:',
            sourceTag: 'ص ١٠٣ س١٣ ②',
            options: [
              { id: 'a', text: 'يزداد بمقدار $a$', isCorrect: false, feedback: 'الوسط الحسابي فقط هو الذي يزداد بمقدار $a$ وليس التشتت.' },
              { id: 'b', text: 'يضرب في $a$', isCorrect: false, feedback: 'الجمع لا يضرب التشتت، بل يحافظ على المسافات بين القيم.' },
              { id: 'c', text: 'يصبح صفرًا', isCorrect: false, feedback: 'الانحراف يساوي صفرًا فقط عند تساوي جميع القيم معًا.' },
              { id: 'd', text: 'يبقى ثابتًا لا يتغير', isCorrect: true, feedback: 'ممتاز! إزاحة كل القيم بمقدار ثابت تحافظ على الانحرافات $(x - \\bar{x})$ دون تغيير.' },
            ],
            explanation: 'عند إضافة ثابت $a$ لكل قيمة فإن $(x + a) - (\\bar{x} + a) = x - \\bar{x}$، فيبقى الانحراف المعياري ثابتًا.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u4-l1-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u4-l1-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (٨ بطاقات)',
            cards: MATH_U4_L1_FLASHCARDS.map((c) => ({
              id: c.id,
              front: `${c.termAr} (${c.termEn})`,
              back: c.definition,
              example: c.example,
            })),
          },
        },
      ],
    },
  ],
};
