import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U3_L4_FLASHCARDS } from './u3-flashcards';

export const MATH_U3_L4_RUBRIC_Q17: QuestionRubric = {
  questionId: 'math-q-u3-l4-q17',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l4',
  sectionId: 'math-p3t1-u3-l4-s3',
  prompt:
    'س١٧ رادار (كتاب الوزارة ص ٧٣): رُصدت طائرة عند الإحداثيين $(12, 5)$ بالنسبة لمحطة الرادار عند نقطة الأصل. احسب طول الوتر ثم أوجد $\\sin\\theta$ و$\\cos\\theta$ و$\\tan\\theta$.',
  modelAnswer:
    'من نظرية فيثاغورس: الوتر $= \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13$.\nإذن $\\sin\\theta = \\frac{5}{13}$، و$\\cos\\theta = \\frac{12}{13}$، و$\\tan\\theta = \\frac{5}{12}$.',
  requiredConcepts: [
    'حساب الوتر بنظرية فيثاغورس $= 13$',
    'إيجاد النسب الثلاث $\\sin\\theta = \\frac{5}{13}$ و$\\cos\\theta = \\frac{12}{13}$ و$\\tan\\theta = \\frac{5}{12}$',
  ],
  acceptedFormulas: ['13', '5/13', '12/13', '5/12'],
  commonMisconceptions: ['الخلط بين المقابل ($5$) والمجاور ($12$) أو استخدام الوتر مكان المجاور في $\\tan\\theta$'],
  gradeLevel: 'prep3',
};

export const MATH_U3_L4_RUBRIC_Q19: QuestionRubric = {
  questionId: 'math-q-u3-l4-q19',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l4',
  sectionId: 'math-p3t1-u3-l4-s3',
  prompt:
    'س١٩ تفكير إبداعي (كتاب الوزارة ص ٧٣): في المثلث الحاد الزوايا $ABC$ حيث $AC = 12$ سم و$AB = 16$ سم، أوجد قيمة النسبة $\\frac{\\sin C}{\\sin B}$.',
  modelAnswer:
    'نُسقط عمودًا $AD \\perp BC$ طوله $h$.\nفي المثلث القائم $ADC$: $\\sin C = \\frac{h}{12}$.\nفي المثلث القائم $ADB$: $\\sin B = \\frac{h}{16}$.\nبالقسمة: $\\frac{\\sin C}{\\sin B} = \\frac{h/12}{h/16} = \\frac{16}{12} = \\frac{4}{3}$.',
  requiredConcepts: [
    'رسم العمود $AD$ وكتابة $\\sin C = \\frac{h}{12}$ و$\\sin B = \\frac{h}{16}$',
    'اختصار $h$ للوصول إلى $\\frac{4}{3}$',
  ],
  acceptedFormulas: ['16/12', '4/3'],
  commonMisconceptions: ['عكس النسبة لتصبح $\\frac{3}{4}$ بدل $\\frac{4}{3}$'],
  gradeLevel: 'prep3',
};

export const MATH_U3_LESSON_4: LessonPack = {
  id: 'math-p3t1-u3-l4',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u3',
  order: 4,
  title: 'النسب المثلثية للزاوية الحادة',
  subtitle: 'الوحدة الثالثة: الهندسة — الجيب وجيب التمام والظل والعلاقات الأساسية (كتاب الوزارة ص ٦٨–٧٣)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'math/u3/cover-u3-l4.jpg',
  summary:
    'يتعلّم المتعلم تعريف النسب المثلثية الثلاث ($\\sin$, $\\cos$, $\\tan$) في المثلث القائم الزاوية، وربطها بالزاويتين المتتامتين وبالمتطابقة الأساسية وبفيثاغورس، مع محاكي مثلث قائم تفاعلي.',
  objectives: [
    'تعيين جيب الزاوية ($\\sin$) وجيب التمام ($\\cos$) والظل ($\\tan$) للزاوية الحادة.',
    'تطبيق علاقتَي $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ والزاويتين المتتامتين.',
    'توظيف النسب المثلثية في حساب الأطوال المجهولة والمشكلات الحياتية.',
  ],
  prevLessonId: 'math-p3t1-u3-l3',
  nextLessonId: 'math-p3t1-u3-l5',
  mediaAssets: [
    'math/u3/cover-u3-l4.jpg',
    'math/u3/fig-u3-l4-ratios.svg',
    'math/u3/fig-u3-l4-radar-q17.svg',
    'math/u3/infographic-u3-l4.png',
    'math/u3/summary-u3-l4.mp3',
    'math/u3/summary-u3-l4.vtt',
  ],
  flashcards: MATH_U3_L4_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u3-l4-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u3-l4-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ٣-٤: النسب المثلثية للزاوية الحادة (Trigonometric Ratios)',
            subtitle: 'الوحدة الثالثة: الهندسة (كتاب الوزارة ص ٦٨–٧٣)',
            badge: 'الدرس ٤ من ٧',
            durationMin: 25,
            image: 'math/u3/cover-u3-l4.jpg',
            body: 'في الصورة، طول خيط الطائرة الورقية $10$ أمتار ونسبة $\\frac{AB}{AC} = \\frac{3}{5}$. إذن $AB = 6$ أمتار — وبإضافة ارتفاع يد الممسك بالخيط ($1$ متر) يكون ارتفاع الطائرة عن سطح الأرض **$7$ أمتار**!',
          },
        },
        {
          id: 'math-t-u3-l4-s1-prereq',
          type: 'richText',
          data: {
            heading: 'معلومة سابقة — نظرية فيثاغورس وتشابه المثلثات القائمة',
            variant: 'callout',
            body: 'لأن جميع المثلثات القائمة التي تشترك في نفس الزاوية الحادة $\\theta$ متشابهة (حالة $AA$ في الدرس ٣-٢)، فإن النسبة بين أي ضلعين تبقى **ثابتة لا تتغير مهما كبر المثلث**!\n- **فيثاغورس:** في مثلث قائم وتره $c$: $c^2 = a^2 + b^2$.\n- **فكّر وناقش! (ص ٦٨):** إذا كان $AB:CB = 4:3$ فالوتر $= 5$ أجزاء؛ وعندما يصبح الوتر $DF = 20$ سم (×$4$) فإن $FE = 4 \\times 4 = 16$ سم.',
          },
        },
        {
          id: 'math-t-u3-l4-s1-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l4-ratios.svg',
            alt: 'مثلث قائم يوضح المقابل والمجاور والوتر وتعريفات sin و cos و tan',
            caption: 'النسبة المثلثية تعتمد على **موقع الضلع بالنسبة للزاوية**، والوتر هو دائمًا الضلع المقابل للزاوية القائمة.',
            kind: 'diagram',
            zoomable: true,
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l4-s2',
      title: 'الأمثلة المحلولة والمحاكي التفاعلي (ص ٦٩–٧٠)',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u3-l4-s2-we1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ١ (ص ٦٩): النسب المثلثية لزاويتين متتامتين',
            problem: 'في $\\triangle ABC$ القائم عند $B$، فيه $AB = 12$ سم و$BC = 5$ سم. أوجد النسب الثلاث للزاويتين $\\theta$ ($=A$) و$\\beta$ ($=C$).',
            steps: [
              { id: 'u3l4-e1-s1', label: 'احسب الوتر $AC$ بنظرية فيثاغورس', formula: 'AC = \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13\\text{ سم}', justification: 'الوتر ثابت لكل من $\\theta$ و$\\beta$.' },
              { id: 'u3l4-e1-s2', label: 'اكتب النسب للزاويتين المتتامتين', formula: '\\sin\\theta = \\cos\\beta = \\frac{5}{13},\\quad \\cos\\theta = \\sin\\beta = \\frac{12}{13},\\quad \\tan\\theta = \\frac{5}{12},\\; \\tan\\beta = \\frac{12}{5}', justification: 'لاحظ تبدّل المقابل والمجاور عند الانتقال من $\\theta$ إلى $\\beta$.' },
            ],
            finalAnswer: '$\\sin\\theta = \\cos\\beta = \\frac{5}{13},\\; \\cos\\theta = \\sin\\beta = \\frac{12}{13}$',
          },
        },
        {
          id: 'math-t-u3-l4-s2-sim',
          type: 'interactiveSim',
          data: {
            mode: 'trigRightTriangle',
            title: 'مختبر النسب المثلثية في المثلث القائم',
            prompt: 'حرّك منزلق الزاوية الحادة $\\theta$ وشاهد كيف تتغير قيم $\\sin\\theta$ و$\\cos\\theta$ و$\\tan\\theta$ تلقائيًا عند ثبات القاعدة.',
            initialAngleDeg: 37,
            initialAdjacent: 4,
            showSpecialPresets: true,
            targetChallenge: {
              prompt: 'اضبط الزاوية $\\theta$ بحيث يصبح $\\sin\\theta = 0.5$ (نصف الوتر).',
              expectedAngleDeg: 30,
              expectedSin: 0.5,
              tolerance: 0.02,
              successFeedback: 'رائع يا متعلم! عند $\\theta = 30^\\circ$ يكون $\\sin 30^\\circ = \\frac{1}{2} = 0.5$.',
            },
          },
        },
        {
          id: 'math-t-u3-l4-s2-we2',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٣ (ص ٧٠): إيجاد جميع النسب من نسبة واحدة',
            problem: 'إذا كان $\\cos\\theta = \\frac{12}{13}$ وكان المجاور $BC = 24$ سم، فأوجد $\\sin\\theta, \\tan\\theta$ وطولي $AC, AB$.',
            steps: [
              { id: 'u3l4-e3-s1', label: 'نفرض $BC = 12k, AC = 13k$ ثم نجد $AB$', formula: 'AB = \\sqrt{(13k)^2 - (12k)^2} = \\sqrt{25k^2} = 5k', justification: 'استخدمنا ثلاثية فيثاغورس $5-12-13$.' },
              { id: 'u3l4-e3-s2', label: 'استنتج النسب والأطوال الحقيقية ($k = 2$)', formula: '\\sin\\theta = \\frac{5}{13},\\; \\tan\\theta = \\frac{5}{12},\\quad AC = 26\\text{ سم},\\; AB = 10\\text{ سم}', justification: 'من $BC = 24 = 12k$ نجد $k = 2$.' },
            ],
            finalAnswer: '$\\sin\\theta=\\frac{5}{13},\\; \\tan\\theta=\\frac{5}{12},\\; AC=26\\text{ سم},\\; AB=10\\text{ سم}$',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l4-s3',
      title: 'التدرج التطبيقي وتدريبات الكتاب',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u3-l4-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب خطوات إيجاد ارتفاع الجبل $h$ (س١٨ ص ٧٣) إذا كان $\\sin\\theta = \\frac{5}{13}$ والمجاور $= 120$ م:',
            items: [
              { id: 'o1', label: 'تمثيل $\\sin\\theta = \\frac{5}{13}$ بفرض المقابل $= 5k$ والوتر $= 13k$' },
              { id: 'o2', label: 'حساب المجاور بنظرية فيثاغورس $= 12k$' },
              { id: 'o3', label: 'تحديد $\\tan\\theta = \\frac{5}{12}$ ثم كتابة $\\frac{h}{120} = \\frac{5}{12}$' },
              { id: 'o4', label: 'إيجاد ارتفاع الجبل: $h = 50$ مترًا' },
            ],
            correctOrder: ['o1', 'o2', 'o3', 'o4'],
            feedback: {
              correct: 'ممتاز يا متعلم! استخدمنا فيثاغورس للانتقال من $\\sin$ إلى $\\tan$ لأن المعطى أفقي (مجاور).',
              incorrect: 'ابدأ باستخراج الضلع الثالث ($12k$) لإيجاد $\\tan\\theta$ قبل الضرب في $120$.',
            },
          },
        },
        {
          id: 'math-t-u3-l4-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ! (س١١ ص ٧٢) — حل وائل مقابل حل سارة',
            prompt: 'في $\\triangle ABC$ القائم عند $B$، فيه $CB = 5$ سم و$\\tan A = \\frac{1}{2}$. أين الخطأ في حل سارة؟',
            items: [
              { id: 'b1', text: 'تعيين المقابل للزاوية $A$ هو $CB = 5$ سم والمجاور هو $AB$.', wrongFeedback: 'هذا صحيح — هذا ما فعله وائل!' },
              { id: 'b2', text: 'كتابة سارة: $\\tan A = \\frac{AB}{BC} = \\frac{AB}{5} = \\frac{1}{2} \\implies AB = 2.5$.' },
              { id: 'b3', text: 'استخدام فيثاغورس لحساب الوتر $AC$ بعد إيجاد $AB$.', wrongFeedback: 'قانون فيثاغورس صحيح لكن قيمة $AB$ الخاطئة أفسدت الناتج.' },
            ],
            bugItemId: 'b2',
            fixedLine: 'الصواب (حل وائل): $\\tan A = \\frac{CB}{AB} = \\frac{5}{AB} = \\frac{1}{2} \\implies AB = 10$ سم، $AC = 5\\sqrt{5}$ سم.',
            fixExplanation: 'الظل هو **المقابل ÷ المجاور** وليس المجاور ÷ المقابل.',
          },
        },
        {
          id: 'math-t-u3-l4-s3-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l4-radar-q17.svg',
            alt: 'مخطط الرادار والطائرة عند النقطة (12, 5) مع الوتر 13 والنسب الثلاث',
            caption: 'س١٧ (ص ٧٣): إحداثيات الطائرة $(12, 5)$ تعطي مباشرةً المجاور $12$ والمقابل $5$.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-q-u3-l4-q17',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٧ رادار (ص ٧٣): من الشكل السابق، اكتب طول الوتر والنسب المثلثية الثلاث $\\sin\\theta, \\cos\\theta, \\tan\\theta$.',
            placeholder: 'مثال: الوتر 13 و sin=5/13 و cos=12/13 و tan=5/12',
            hint: 'الوتر $= \\sqrt{12^2 + 5^2}$.',
            quickChips: ['13', '5/13', '12/13', '5/12'],
            questionId: 'math-q-u3-l4-q17',
            modelAnswer: 'الوتر $= 13$، $\\sin\\theta = \\frac{5}{13}$، $\\cos\\theta = \\frac{12}{13}$، $\\tan\\theta = \\frac{5}{12}$.',
            localFormulaTokens: ['13', '5/13', '12/13', '5/12'],
            localRequiredFormulaTokens: ['5/13', '5/12'],
          },
        },
        {
          id: 'math-q-u3-l4-q19',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٩ تفكير إبداعي (ص ٧٣): في المثلث الحاد الزوايا $ABC$ حيث $AC = 12$ سم و$AB = 16$ سم، ما قيمة $\\frac{\\sin C}{\\sin B}$؟',
            placeholder: 'مثال: 16/12 = 4/3',
            hint: 'أَسقط عمودًا $h$ من $A$ على $BC$ وقارن $\\frac{h}{12}$ بـ $\\frac{h}{16}$.',
            quickChips: ['16/12', '4/3', '3/4'],
            questionId: 'math-q-u3-l4-q19',
            modelAnswer: '$\\frac{\\sin C}{\\sin B} = \\frac{h/12}{h/16} = \\frac{16}{12} = \\frac{4}{3}$.',
            localFormulaTokens: ['4/3|16/12'],
            localRequiredFormulaTokens: ['4/3|16/12'],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l4-s4',
      title: 'اختبار سريع على النسب المثلثية (ص ٧١)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u3-l4-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. (س١ ص ٧١) في $\\triangle ABC$ القائم عند $B$، فيه $AB = 5$ سم و$BC = 12$ سم و$\\theta = \\angle A$. ما قيمة $\\sin\\theta$؟',
            sourceTag: 'ص ٧١ س١',
            options: [
              { id: 'a', text: '$\\frac{5}{12}$', isCorrect: false, feedback: 'هذه $\\cos\\theta$ لا؛ بل $\\frac{\\text{المجاور}}{\\text{المقابل}}$ وليست $\\sin\\theta$.' },
              { id: 'b', text: '$\\frac{12}{13}$', isCorrect: true, feedback: 'صحيح! الوتر $= 13$ والمقابل لـ $A$ هو $12$، إذن $\\sin\\theta = \\frac{12}{13}$.' },
              { id: 'c', text: '$\\frac{5}{13}$', isCorrect: false, feedback: 'هذه قيمة $\\cos\\theta$ (المجاور على الوتر).' },
              { id: 'd', text: '$\\frac{12}{5}$', isCorrect: false, feedback: 'هذه قيمة $\\tan\\theta$ وليست $\\sin\\theta$.' },
            ],
            explanation: 'الوتر $AC = \\sqrt{5^2 + 12^2} = 13$، إذن $\\sin A = \\frac{BC}{AC} = \\frac{12}{13}$.',
          },
        },
        {
          id: 'math-t-u3-l4-s4-q2',
          type: 'mcqQuestion',
          data: {
            question: '٢. (س٤ ص ٧١) إذا كانت $A, B$ زاويتين متتامتين وكان $\\sin A = \\frac{12}{13}$، فما قيمة $\\cos B$؟',
            sourceTag: 'ص ٧١ س٤',
            options: [
              { id: 'a', text: '$\\frac{12}{13}$', isCorrect: true, feedback: 'ممتاز! لأي زاويتين متتامتين فإن $\\cos B = \\sin A = \\frac{12}{13}$.' },
              { id: 'b', text: '$\\frac{5}{13}$', isCorrect: false, feedback: 'هذه قيمة $\\cos A$ و$\\sin B$ وليست $\\cos B$.' },
              { id: 'c', text: '$\\frac{5}{12}$', isCorrect: false, feedback: 'هذه قيمة $\\tan B$ وليست $\\cos B$.' },
              { id: 'd', text: '$\\frac{13}{12}$', isCorrect: false, feedback: 'قيمة $\\cos$ للزاوية الحادة دائمًا أقل من $1$.' },
            ],
            explanation: 'بما أن $A + B = 90^\\circ$ فإن $\\cos B = \\sin A = \\frac{12}{13}$.',
          },
        },
        {
          id: 'math-t-u3-l4-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. (س٨ ص ٧١) في مثلث متساوي الساقين $ABC$ فيه $AC = BC = 13$ سم و$AB = 10$ سم، ما قيمة $\\sin B$؟',
            sourceTag: 'ص ٧١ س٨',
            options: [
              { id: 'a', text: '$\\frac{5}{13}$', isCorrect: false, feedback: 'هذه $\\cos B = \\frac{DB}{BC} = \\frac{5}{13}$ وليست $\\sin B$.' },
              { id: 'b', text: '$\\frac{12}{13}$', isCorrect: true, feedback: 'أحسنت! العمود $CD$ ينصّف القاعدة ($DB = 5$) فطوله $12$، إذن $\\sin B = \\frac{12}{13}$.' },
              { id: 'c', text: '$\\frac{5}{12}$', isCorrect: false, feedback: 'النسبة $\\frac{5}{12}$ لا تتضمن الوتر $13$.' },
              { id: 'd', text: '$\\frac{12}{5}$', isCorrect: false, feedback: 'هذه $\\tan B$ وهي أكبر من $1$ فلا يمكن أن تكون $\\sin$.' },
            ],
            explanation: 'العمود ينصّف القاعدة ($DB = 5$ سم)، والارتفاع $= \\sqrt{13^2 - 5^2} = 12$ سم، إذن $\\sin B = \\frac{12}{13}$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l4-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u3-l4-s5-infographic',
          type: 'imageTile',
          data: {
            src: 'math/u3/infographic-u3-l4.png',
            alt: 'إنفوجرافيك النسب المثلثية للزاوية الحادة وثلاثيات فيثاغورس وتطبيق الرادار',
            caption: 'خريطة بصرية لقواعد جا وجتا وظا والزاويتين المتتامتين وإنزال العمود في المثلث غير القائم',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'math-t-u3-l4-s5-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'ملخص صوتي ذكي: النسب المثلثية للزاوية الحادة وفخ سارة (٦:٠١ د)',
            src: 'math/u3/summary-u3-l4.mp3',
            vttSrc: 'math/u3/summary-u3-l4.vtt',
            durationSec: 361,
            transcript:
              'لماذا يرتفع خيط الطائرة الورقية بمقدار $6$ م بينما ارتفاعها عن الأرض $7$ م؟ لأن المتر الإضافي هو ارتفاع يد الممسك بالخيط عن الأرض! وتعتمد النسب المثلثية على ثبات النسبة مع ثبات الزوايا رغم تغير حجم المثلث، مستفيدةً من ثلاثيات فيثاغورس $(3,4,5)$ و$(5,12,13)$.\n' +
              'لأي زاويتين متتامتين ($A + B = 90^\\circ$) يتساوى جيب الأولى وجيب تمام الثانية ($\\sin A = \\cos B = \\frac{12}{13}$). وفي تطبيق الرادار لطائرة إحداثياتها $(12, 5)$ يكون الوتر $13$ فنجد $\\sin = \\frac{5}{13}$ و$\\cos = \\frac{12}{13}$.\n' +
              'انتبه لفخ سارة حين عكست $\\tan = \\frac{\\text{المجاور}}{\\text{المقابل}}$ فأخرجت $2.5$ سم بدل الحل الصحيح $10$ سم؛ وتذكر أن $\\sin$ و$\\cos$ لأي زاوية حادة أصغر دائمًا من $1$. وفي مثلث حاد غير قائم ضلعاه $12$ و$16$، نسقط عمودًا $h$ فتتلاشى $h$ عند قسمة النسبتين ويبقى $\\frac{\\sin C}{\\sin B} = \\frac{16}{12} = \\frac{4}{3}$.',
          },
        },
        {
          id: 'math-t-u3-l4-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (٦ بطاقات)',
            cards: MATH_U3_L4_FLASHCARDS.map((c) => ({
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
