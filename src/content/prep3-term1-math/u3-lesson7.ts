import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U3_L7_FLASHCARDS } from './u3-flashcards';

export const MATH_U3_L7_RUBRIC_Q19: QuestionRubric = {
  questionId: 'math-q-u3-l7-q19',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l7',
  sectionId: 'math-p3t1-u3-l7-s3',
  prompt:
    'س١٩ (كتاب الوزارة ص ٩٢): من الرسم البياني لحركة سيارة بسرعة منتظمة عبر النقطتين $(0, 80)$ و$(5, 280)$، أوجد السرعة، البُعد الابتدائي، معادلة الخط، والمسافة بعد $7$ ساعات.',
  modelAnswer:
    'السرعة (الميل): $v = \\frac{280 - 80}{5 - 0} = \\frac{200}{5} = 40$ كم/ساعة.\nالبُعد الابتدائي (المقطع $y$): $80$ كم.\nالمعادلة: $d = 40t + 80$.\nعند $t = 7$: $d = 40(7) + 80 = 360$ كم.',
  requiredConcepts: [
    'حساب السرعة $40$ كم/ساعة وتحديد المقطع الابتدائي $80$ كم',
    'كتابة المعادلة $d = 40t + 80$ وحساب المسافة $360$ كم',
  ],
  acceptedFormulas: ['40t+80', '360'],
  commonMisconceptions: ['الخلط بين مثال ٦ ($d=80t+100$) وس١٩ ($d=40t+80$)'],
  gradeLevel: 'prep3',
};

export const MATH_U3_L7_RUBRIC_Q20: QuestionRubric = {
  questionId: 'math-q-u3-l7-q20',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l7',
  sectionId: 'math-p3t1-u3-l7-s3',
  prompt:
    'س٢٠ ① تفكير إبداعي (كتاب الوزارة ص ٩٢): مثلث $ABC$ مساحته $12$ وحدة مربعة، رأسه $A(0, 8)$ وقاعدته $BC$ تقع على المستقيم $y = 2$. أوجد إحداثيي $C$ ومعادلة المستقيم $AC$.',
  modelAnswer:
    'الارتفاع $AB = 8 - 2 = 6$.\nمن المساحة: $\\frac{1}{2} \\times BC \\times 6 = 12 \\implies BC = 4 \\implies C(-4, 2)$.\nالميل $m = \\frac{8 - 2}{0 - (-4)} = \\frac{6}{4} = \\frac{3}{2}$ والمقطع $b = 8$، إذن المعادلة: $y = \\frac{3}{2}x + 8$.',
  requiredConcepts: [
    'استخدام مساحة المثلث لإيجاد $BC = 4$ وتحديد $C(-4, 2)$',
    'كتابة معادلة المستقيم $AC$: $y = \\frac{3}{2}x + 8$',
  ],
  acceptedFormulas: ['(-4,2)', 'y=(3/2)x+8'],
  commonMisconceptions: ['وضع $C$ في الربع الأول $(4, 2)$ رغم ظهورها يسار محور $y$'],
  gradeLevel: 'prep3',
};

export const MATH_U3_LESSON_7: LessonPack = {
  id: 'math-p3t1-u3-l7',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u3',
  order: 7,
  title: 'معادلة الخط المستقيم',
  subtitle: 'الوحدة الثالثة: الهندسة — صور الميل والمقطع، الميل ونقطة، والصورة القياسية (كتاب الوزارة ص ٨٦–٩٤)',
  durationMin: 30,
  contentVersion: 1,
  coverImage: 'math/u3/cover-u3-l7.jpg',
  summary:
    'يتقن المتعلم كتابة معادلة الخط المستقيم بالصور الثلاث ($y=mx+b$، $y-y_1=m(x-x_1)$، $Ax+By=C$)، واستخراج الميل والمقطعين، وتطبيق ذلك في نماذج الحركة والمبيعات وتقييم الوحدة الثالثة.',
  objectives: [
    'كتابة معادلة المستقيم بدلالة الميل والمقطع $y$ أو الميل ونقطة أو نقطتين.',
    'التحويل إلى الصورة القياسية $Ax + By = C$ واستخراج الميل والمقطعين منها.',
    'نمذجة مشكلات حياتية (مثل متجر الأقصر وحركة السيارة وباقة الإنترنت).',
  ],
  prevLessonId: 'math-p3t1-u3-l6',
  nextLessonId: 'math-p3t1-u4-l1',
  mediaAssets: [
    'math/u3/cover-u3-l7.jpg',
    'math/u3/fig-u3-l7-forms.svg',
    'math/u3/infographic-u3-l7.png',
    'math/u3/summary-u3-l7.mp3',
    'math/u3/summary-u3-l7.vtt',
    'math/u3/video-u3.mp4',
    'math/u3/video-u3.vtt',
  ],
  flashcards: MATH_U3_L7_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u3-l7-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u3-l7-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ٣-٧: معادلة الخط المستقيم (Equation of the Straight Line)',
            subtitle: 'الوحدة الثالثة: الهندسة (كتاب الوزارة ص ٨٦–٩٤)',
            badge: 'الدرس ٧ من ٧',
            durationMin: 30,
            image: 'math/u3/cover-u3-l7.jpg',
            body: 'في الأقصر، سجّل متجر هدايا تذكارية مبيعات عام ٢٠٢٠ ($x = 0$) بمبلغ $800$ ألف جنيه تزداد بمعدل ثابت $40$ ألف جنيه سنويًا؛ إذن معادلة المبيعات هي **$y = 40x + 800$** (الميل = معدل الزيادة، والمقطع = البداية)!',
          },
        },
        {
          id: 'math-t-u3-l7-s1-prereq',
          type: 'richText',
          data: {
            heading: 'معلومة سابقة — ربط الدرس ٣-٦ بصور المعادلة',
            variant: 'callout',
            body: '- **فكّر وناقش! (ص ٨٦):** خزان وقود به $40$ لترًا يستهلك $1$ لتر لكل $15$ كم $\\implies$ المعادلة **(أ)** $y = 40 - \\frac{x}{15}$ (الميل سالب لأنه تناقص!).\n- **الربط بدرس الميل:** نستخرج ميل المستقيم المعلوم من $m = -\\frac{A}{B}$ ثم نطبّق التوازي ($m_1=m_2$) أو التعامد ($m_1 m_2 = -1$) لكتابة المعادلة الجديدة.',
          },
        },
        {
          id: 'math-t-u3-l7-s1-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l7-forms.svg',
            alt: 'الصور الثلاث لمعادلة الخط المستقيم ومخطط مثلث س20 في ص 92',
            caption: 'اختر الصورة الأنسب للمعطيات، ولا تنسَ في الصورة القياسية $A \\ge 0$ وأعداد صحيحة بلا كسور!',
            kind: 'diagram',
            zoomable: true,
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l7-s2',
      title: 'الأمثلة المحلولة ومختبر المعادلات (ص ٨٧–٨٩)',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u3-l7-s2-we1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٤ (ص ٨٩): الصورة القياسية لمستقيم عمودي',
            problem: 'اكتب الصورة القياسية لمعادلة المستقيم المار بـ $(-4, 3)$ والعمودي على $4x + y + 1 = 0$.',
            steps: [
              { id: 'u3l7-e4-s1', label: 'أوجد ميل المعلوم ثم ميل العمودي', formula: 'm_1 = \\frac{-4}{1} = -4 \\implies m_2 = \\frac{1}{4}', justification: 'شرط التعامد $m_1 \\times m_2 = -1$.' },
              { id: 'u3l7-e4-s2', label: 'طبّق صورة الميل ونقطة ثم حوّل للقياسية', formula: 'y - 3 = \\frac{1}{4}(x + 4) \\implies 4y - 12 = x + 4 \\implies x - 4y = -16', justification: 'ضربنا في $4$ للتخلص من الكسر وجعلنا معامل $x$ موجبًا.' },
            ],
            finalAnswer: '$x - 4y = -16$',
          },
        },
        {
          id: 'math-t-u3-l7-s2-sim',
          type: 'interactiveSim',
          data: {
            mode: 'lineSlopeExplorer',
            title: 'مختبر الميل والمقطع (المستقيمات المتوازية)',
            prompt: 'المستقيم الأول معادلته $y = 1.5x + 1$. حرّك منزلقَي $m_2$ و$c_2$ لإنشاء مستقيم موازٍ له يقطع محور $y$ عند $-2$.',
            initialM1: 1.5,
            initialC1: 1,
            initialM2: 0.5,
            initialC2: 0,
            minM: -3,
            maxM: 3,
            stepM: 0.5,
            minC: -4,
            maxC: 4,
            stepC: 1,
            targetChallenge: {
              prompt: 'اجعل المستقيم الثاني **موازيًا** لـ $l_1$ بمقطع $y = -2$.',
              relation: 'parallel',
              expectedM2: 1.5,
              expectedC2: -2,
              tolerance: 0.05,
              successFeedback: 'رائع يا متعلم! المعادلة $y = 1.5x - 2$ توازي $l_1$ تمامًا.',
            },
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l7-s3',
      title: 'التدرج التطبيقي وتقييم الوحدة الثالثة',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u3-l7-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب خطوات كتابة معادلة مستقيم يمر بـ $(4, 1)$ و$(-4, 5)$ (مثال ٣ ص ٨٨):',
            items: [
              { id: 'o1', label: 'حساب الميل: $m = \\frac{5 - 1}{-4 - 4} = -\\frac{1}{2}$' },
              { id: 'o2', label: 'التعويض في صورة الميل ونقطة: $y - 1 = -\\frac{1}{2}(x - 4)$' },
              { id: 'o3', label: 'فكّ الأقواس: $y - 1 = -\\frac{1}{2}x + 2$' },
              { id: 'o4', label: 'عزل $y$: $y = -\\frac{1}{2}x + 3$' },
            ],
            correctOrder: ['o1', 'o2', 'o3', 'o4'],
            feedback: {
              correct: 'ممتاز يا متعلم! وبالتحقق بالنقطة الثانية $(-4, 5)$: $-\\frac{1}{2}(-4)+3 = 5$ ✓.',
              incorrect: 'ابدأ بحساب الميل ثم عوّض بإحدى النقطتين في $y - y_1 = m(x - x_1)$.',
            },
          },
        },
        {
          id: 'math-t-u3-l7-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ! — خطأ شائع في استخراج الميل من $Ax + By = C$',
            prompt: 'لمعرفة ميل المستقيم $3x - 4y = 7$ (س٢ ص ٩٠)، انقر على الخطوة الخاطئة:',
            items: [
              { id: 'b1', text: 'تحديد معامل $x$ هو $A = 3$ ومعامل $y$ هو $B = -4$.', wrongFeedback: 'تحديد المعاملات بإشاراتها صحيح.' },
              { id: 'b2', text: 'تطبيق القانون: $m = -\\frac{A}{B} = -\\frac{3}{4}$.' },
              { id: 'b3', text: 'التحقق بعزل $y$: $4y = 3x - 7 \\implies y = \\frac{3}{4}x - \\frac{7}{4}$.', wrongFeedback: 'هذا التحقق يكشف خطأ الإشارة فورًا!' },
            ],
            bugItemId: 'b2',
            fixedLine: '$m = -\\frac{3}{-4} = +\\frac{3}{4}$ (السالب ÷ السالب = موجب).',
            fixExplanation: 'تذكّر إدراج إشارة **المقام السالب** $B = -4$ في قانون $m = -\\frac{A}{B}$.',
          },
        },
        {
          id: 'math-q-u3-l7-q19',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٩ (ص ٩٢): من خط حركة السيارة المار بـ $(0, 80)$ و$(5, 280)$، اكتب معادلة المسافة بدلالة الزمن $t$ والمسافة بعد $7$ ساعات.',
            placeholder: 'مثال: d=40t+80 وبعد 7 ساعات 360 كم',
            hint: 'احسب السرعة $v = \\frac{280 - 80}{5 - 0}$ ثم عوّض بـ $t = 7$.',
            quickChips: ['40t+80', '360', '340'],
            questionId: 'math-q-u3-l7-q19',
            modelAnswer: '$v = 40$ كم/س، $d = 40t + 80$، وعند $t = 7$ تكون المسافة $= 360$ كم.',
            localFormulaTokens: ['40t+80', '360'],
            localRequiredFormulaTokens: ['360'],
          },
        },
        {
          id: 'math-q-u3-l7-q20',
          type: 'shortAnswer',
          data: {
            prompt: 'س٢٠ ① تفكير إبداعي (ص ٩٢): في المثلث $ABC$ مساحته $12$، $A(0, 8)$ والقاعدة على $y = 2$. اكتب إحداثيي $C$ ومعادلة المستقيم $AC$.',
            placeholder: 'مثال: C(-4,2) والمعادلة y=(3/2)x+8',
            hint: 'الارتفاع $= 8 - 2 = 6$؛ من المساحة $= 12$ احسب $BC$.',
            quickChips: ['(-4,2)', 'y=(3/2)x+8'],
            questionId: 'math-q-u3-l7-q20',
            modelAnswer: '$C(-4, 2)$ ومعادلة $AC$ هي $y = \\frac{3}{2}x + 8$.',
            localFormulaTokens: ['(-4,2)', 'y=(3/2)x+8|y=1.5x+8|y=3/2x+8|y=1.50x+8'],
            localRequiredFormulaTokens: ['(-4,2)', 'y=(3/2)x+8|y=1.5x+8|y=3/2x+8|y=1.50x+8'],
          },
        },
        {
          id: 'math-t-u3-l7-s3-hints',
          type: 'accordion',
          data: {
            heading: 'حلول س٢٠ ②–③ وتقييم الوحدة الثالثة (ص ٩٢–٩٤)',
            openMode: 'multiple',
            items: [
              { id: 'u3l7-q20', title: 'س٢٠ ② و③ (ص ٩٢)', body: '- **② (المربع):** $D(a, 3a)$ على $y=3x$ إذن طول الضلع $3a$ و$C(4a, 3a)$ $\\implies$ معادلة $l_2$ هي $y = \\frac{3}{4}x$.\n- **③:** $B(0, 1)$ منتصف $AC$ حيث $A(3, 0)$ $\\implies C(-3, 2)$؛ زاوية $45^\\circ$ تعني $m = 1$ $\\implies y = x + 5$.' },
              { id: 'u3l7-ev', title: 'ملخص تقييم الوحدة ٣ (ص ٩٣–٩٤)', body: '- **س٩:** ارتفاع المثلث المتساوي الساقين $= 8$ سم $\\implies \\sin\\frac{A}{2} = \\frac{6}{10} = 0.6$، $\\cos\\frac{A}{2} = 0.8$، و$m(\\angle B) \\approx 53^\\circ 7\' 48\'\'$.\n- **س١١:** $BE = 6, EC = 3, AB = 12, BD = 8, ED = 4$؛ $\\frac{12}{8} = \\frac{9}{6} = \\frac{3}{2}$ ($SAS$) $\\implies \\triangle ABC \\sim \\triangle DBE \\implies x = 6$ سم.' },
            ],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l7-s4',
      title: 'اختبار سريع على معادلة المستقيم (ص ٩٠)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u3-l7-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. (س١ ص ٩٠) ما المقطع $y$ للمستقيم $2x - y - 5 = 0$؟',
            sourceTag: 'ص ٩٠ س١',
            options: [
              { id: 'a', text: '$-5$', isCorrect: true, feedback: 'صحيح! بعزل $y$: $y = 2x - 5$ إذن المقطع $y$ هو $-5$.' },
              { id: 'b', text: '$\\frac{-5}{2}$', isCorrect: false, feedback: 'قسمت على معامل $x$ بدل معامل $y$.' },
              { id: 'c', text: '$\\frac{5}{2}$', isCorrect: false, feedback: 'هذا هو المقطع $x$ عند $y = 0$ وليس المقطع $y$.' },
              { id: 'd', text: '$5$', isCorrect: false, feedback: 'انتبه للإشارة عند نقل $-y$ إلى الطرف الآخر.' },
            ],
            explanation: 'بالتعويض بـ $x = 0$: $-y - 5 = 0 \\implies y = -5$.',
          },
        },
        {
          id: 'math-t-u3-l7-s4-q2',
          type: 'mcqQuestion',
          data: {
            question: '٢. (س٨ ص ٩٠) ما الزاوية الموجبة التي يصنعها المستقيم $y - \\sqrt{3}x + 5 = 0$ مع محور $x$؟',
            sourceTag: 'ص ٩٠ س٨',
            options: [
              { id: 'a', text: '$30^\\circ$', isCorrect: false, feedback: '$\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$ لا $\\sqrt{3}$.' },
              { id: 'b', text: '$45^\\circ$', isCorrect: false, feedback: '$\\tan 45^\\circ = 1$ لا $\\sqrt{3}$.' },
              { id: 'c', text: '$60^\\circ$', isCorrect: true, feedback: 'ممتاز! $y = \\sqrt{3}x - 5 \\implies m = \\sqrt{3} = \\tan 60^\\circ$.' },
              { id: 'd', text: '$75^\\circ$', isCorrect: false, feedback: 'الميل $\\sqrt{3}$ يقابل الزاوية الخاصة $60^\\circ$.' },
            ],
            explanation: 'بعزل $y$ نجد $m = \\sqrt{3}$، وبالتالي $\\theta = \\tan^{-1}(\\sqrt{3}) = 60^\\circ$.',
          },
        },
        {
          id: 'math-t-u3-l7-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. (س١٠ ص ٩٠) ما مساحة المثلث المحدّد بـ $5x - 6y - 30 = 0$ و$x = 0$ و$y = 0$؟',
            sourceTag: 'ص ٩٠ س١٠',
            options: [
              { id: 'a', text: '$7.5$ وحدة مربعة', isCorrect: false, feedback: 'القيمة $7.5$ تنتج من القسمة على $4$ بدل $2$.' },
              { id: 'b', text: '$15$ وحدة مربعة', isCorrect: true, feedback: 'صحيح! المقطعان $|6|$ و$|-5|$ $\\implies \\frac{1}{2} \\times 6 \\times 5 = 15$.' },
              { id: 'c', text: '$30$ وحدة مربعة', isCorrect: false, feedback: 'نسيت الضرب في $\\frac{1}{2}$ في قانون مساحة المثلث.' },
              { id: 'd', text: '$60$ وحدة مربعة', isCorrect: false, feedback: 'اضرب $\\frac{1}{2} \\times 6 \\times 5 = 15$.' },
            ],
            explanation: 'المقطع $x = 6$ والمقطع $y = -5$، إذن المساحة $= \\frac{1}{2} \\times 6 \\times 5 = 15$ وحدة مربعة.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l7-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u3-l7-s5-infographic',
          type: 'imageTile',
          data: {
            src: 'math/u3/infographic-u3-l7.png',
            alt: 'إنفوجرافيك شامل لمعادلة الخط المستقيم وصورها الثلاث ومساحة المثلث مع المحاور',
            caption: 'خريطة بصرية للنمذجة الحياتية وفخ $-a/b$ في الصورة القياسية والقيمة المطلقة لمقاطع المساحة',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'math-t-u3-l7-s5-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'ملخص صوتي ذكي: معادلة الخط المستقيم وفخ الإشارة القياسية (٦:٠٩ د)',
            src: 'math/u3/summary-u3-l7.mp3',
            vttSrc: 'math/u3/summary-u3-l7.vtt',
            durationSec: 369,
            transcript:
              'تصف المعادلة الخطية قصصًا حقيقية: محل هدايا بالأقصر يبدأ بـ $800$ ألف جنيه ويزيد $40$ ألفًا سنويًا ($y = 40x + 800$)، وخزان وقود $40$ لترًا يستهلك لترًا كل $15$ كم ($y = 40 - \\frac{x}{15}$)، وسيارة سرعتها $40$ وبُعدها الابتدائي $80$ ($y = 40t + 80$).\n' +
              'أشهر فخ يظهر في الصورة القياسية مثل $3x - 4y = 7$: يتسرع البعض ليقول الميل $-\\frac{3}{4}$ متجاهلًا السالب الملتصق بـ $y$! بالقانون الصحيح $m = \\frac{-a}{b} = \\frac{-3}{-4} = +\\frac{3}{4}$.\n' +
              'ولحساب مساحة المثلث المحصور بين $5x - 6y - 30 = 0$ والمحاور دون رسم: نوجد المقطعين ($x = 6$ و$y = -5$) ثم نضع القيمة المطلقة لأن الطول لا يكون سالبًا: $\\frac{1}{2} \\times |6| \\times |-5| = 15$ وحدة مربعة. وبمثلث مساحته $12$ ورأسه على $y=8$ وقاعدته على $y=2$ يكون الارتفاع $6$ والقاعدة $4$.',
          },
        },
        {
          id: 'math-t-u3-l7-s5-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'ملخص مرئي بالسبورة البيضاء: الوحدة الثالثة — الهندسة وحساب المثلثات (٨:٥٠ د)',
            src: 'math/u3/video-u3.mp4',
            vttSrc: 'math/u3/video-u3.vtt',
            poster: 'math/u3/cover-u3-l7.jpg',
            durationSec: 530,
            aspect: 'landscape',
            transcript:
              'رحلة بصرية مترابطة بالسبورة البيضاء للوحدة الثالثة (الدروس ٣-١ إلى ٣-٧): من شروط تشابه المضلعات واستحالة تشابه المربع والخماسي وأهمية ترتيب الرؤوس، إلى حالات تشابه المثلثات الثلاث ($AA$ و$SSS$ و$SAS$) وإقليدس، والتمييز الحاسم بين الجزء المقطوع والطول الكلي للضلع ($60 = 24 + 36$).\n' +
              'يتابع الشرح سحر التمدد بين تكبير الأطوال ($k$) وتضاعف المساحة بمربع المعامل ($k^2$) مع حفظ قياسات الزوايا دون تغيير، ثم ثبات النسب المثلثية ($\\sin, \\cos, \\tan$) وزوايا $30^\\circ$ و$45^\\circ$ و$60^\\circ$، وفخ القسمة بدل الضرب في برج القاهرة ($277.2$ م).\n' +
              'وينتقل إلى الميل في عروض الطيران وزاوية $30^\\circ$، والتوازي ($m_1=m_2$) والتعامد (قلب الكسر وعكس الإشارة $\\frac{3}{4} \\to -\\frac{4}{3}$)، وأخيرًا معادلة الخط المستقيم بمتجر الأقصر ($y = 40x + 800$) وتلافي فخ السالب في الصورة القياسية $3x - 4y = 7$.',
          },
        },
        {
          id: 'math-t-u3-l7-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (٦ بطاقات)',
            cards: MATH_U3_L7_FLASHCARDS.map((c) => ({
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
