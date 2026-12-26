import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U3_L2_FLASHCARDS } from './u3-flashcards';

export const MATH_U3_L2_RUBRIC_Q11: QuestionRubric = {
  questionId: 'math-q-u3-l2-q11',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l2',
  sectionId: 'math-p3t1-u3-l2-s3',
  prompt:
    'س١١ (كتاب الوزارة ص ٦١): $ABCD$ متوازي أضلاع فيه $BC = 15$ سم، و$E \\in \\overrightarrow{CD}$ بحيث تقاطع $AD$ و$BE$ في $F$؛ إذا كان $DF = 5$ سم، $DE = 6$ سم، $EF = 7$ سم، فأثبت تشابه $\\triangle ABF \\sim \\triangle DEF$ وأوجد محيط $\\triangle ABF$.',
  modelAnswer:
    'بما أن $ABCD$ متوازي أضلاع فإن $AD = BC = 15$ سم و$AB \\parallel DE$.\nإذن $AF = AD - DF = 15 - 5 = 10$ سم.\nوبالتبادل (أو التناظر): $\\angle A = \\angle EDF$ و$\\angle ABF = \\angle E$، إذن $\\triangle ABF \\sim \\triangle DEF$ (حالة $AA$).\nنسبة التشابه $= \\frac{AF}{DF} = \\frac{10}{5} = 2$.\nمحيط $\\triangle DEF = 5 + 6 + 7 = 18$ سم $\\implies$ محيط $\\triangle ABF = 2 \\times 18 = 36$ سم.',
  requiredConcepts: [
    'حساب $AF = 15 - 5 = 10$ سم واستنتاج نسبة التشابه $\\frac{10}{5} = 2$',
    'حساب محيط $\\triangle DEF = 18$ سم ثم محيط $\\triangle ABF = 36$ سم',
  ],
  acceptedFormulas: ['AF=10', '18', '36'],
  commonMisconceptions: [
    'استخدام نسبة $\\frac{15}{5} = 3$ بدل $\\frac{AF}{DF} = \\frac{10}{5} = 2$',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U3_L2_RUBRIC_Q15: QuestionRubric = {
  questionId: 'math-q-u3-l2-q15',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l2',
  sectionId: 'math-p3t1-u3-l2-s3',
  prompt:
    'س١٥ سياحة (كتاب الوزارة ص ٦١): لقياس ارتفاع تمثال رمسيس الثاني بالمتحف المصري الكبير، وُضعت مرآة أفقية على بُعد $12$ م من قاعدة التمثال، وتراجع رجل طوله $1.9$ م مسافة $2$ م خلفها فرأى قمة التمثال في المرآة ($\\angle 1 = \\angle 2$). احسب ارتفاع التمثال.',
  modelAnswer:
    'المثلثان القائمان متشابهان بحالة $AA$ (زاويتا قائمة + تساوي زاويتي السقوط والانعكاس $\\angle 1 = \\angle 2$).\nبالتناسب: $\\frac{h}{1.9} = \\frac{12}{2} = 6 \\implies h = 6 \\times 1.9 = 11.4$ مترًا.',
  requiredConcepts: [
    'تكوين التناسب $\\frac{h}{1.9} = \\frac{12}{2}$ من تشابه المثلثين القائمين ($AA$)',
    'حساب ارتفاع التمثال $h = 11.4$ مترًا',
  ],
  acceptedFormulas: ['12/2=6', 'h=11.4'],
  commonMisconceptions: [
    'عكس النسبة وحساب $\\frac{1.9 \\times 2}{12}$ بدل $\\frac{1.9 \\times 12}{2}$',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U3_LESSON_2: LessonPack = {
  id: 'math-p3t1-u3-l2',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u3',
  order: 2,
  title: 'تشابه المثلثات',
  subtitle: 'الوحدة الثالثة: الهندسة — الحالات الثلاث (AA · SSS · SAS) والمثلث القائم والتطبيقات (كتاب الوزارة ص ٥٥–٦١)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'math/u3/cover-u3-l2.jpg',
  summary:
    'يتعلّم المتعلم حالات تشابه مثلثين الثلاث ($AA$, $SSS$, $SAS$)، والتشابه في المثلث القائم عند رسم العمود من رأس القائمة على الوتر (علاقات إقليدس)، وتطبيقات الظل والمرآة وقياس عرض البحيرات.',
  objectives: [
    'إثبات تشابه مثلثين باستخدام الحالات الثلاث: $AA$ و$SSS$ و$SAS$.',
    'توظيف نتائج تشابه المثلث القائم (العمود على الوتر) في حساب الأطوال المجهولة.',
    'حل مشكلات حياتية وهندسية بالظل والمرآة والتوازي.',
  ],
  prevLessonId: 'math-p3t1-u3-l1',
  nextLessonId: 'math-p3t1-u3-l3',
  mediaAssets: [
    'math/u3/cover-u3-l2.jpg',
    'math/u3/fig-u3-l2-cases.svg',
    'math/u3/fig-u3-l2-euclid.svg',
    'math/u3/fig-u3-l2-applications.svg',
    'math/u3/infographic-u3-l2.png',
    'math/u3/summary-u3-l2.mp3',
    'math/u3/summary-u3-l2.vtt',
  ],
  flashcards: MATH_U3_L2_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u3-l2-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u3-l2-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ٣-٢: تشابه المثلثات (Similarity of Triangles)',
            subtitle: 'الوحدة الثالثة: الهندسة (كتاب الوزارة ص ٥٥–٦١)',
            badge: 'الدرس ٢ من ٧',
            durationMin: 25,
            image: 'math/u3/cover-u3-l2.jpg',
            body: 'كان المصريون القدماء أول الشعوب استخدامًا للظل في قياس الارتفاعات العالية! في الصورة، عصا طولها $2$ م تصنع ظلًا طوله $1.2$ م، ونخلة تصنع ظلًا طوله $3.6$ م عند نفس زاوية الشمس $\\theta$ $\\implies$ ارتفاع النخلة $= \\frac{2 \\times 3.6}{1.2} = 6$ أمتار!',
          },
        },
        {
          id: 'math-t-u3-l2-s1-prereq',
          type: 'richText',
          data: {
            heading: 'معلومة سابقة — لماذا تكفي شروط أقل في المثلثات؟',
            variant: 'callout',
            body: 'في المضلعات العامة (الدرس ٣-١) نحتاج للشرطين معًا: الزوايا المتساوية **و**الأضلاع المتناسبة. لكن في **المثلث**، تتحقق خاصية فريدة:\n- مجموع قياسات زوايا المثلث $= 180^\\circ$، لذا فإن تساوي **زاويتين فقط** يضمن تلقائيًا تساوي الثالثة.\n- **فكّر وناقش! (ص ٥٥):** إذا وازى $ED$ القاعدة $BC$ داخل $\\triangle ABC$ وكان $ED = 4$ و$BC = 14$ ومحيط $\\triangle ABC = 49$ سم، فإن محيط $\\triangle AED = 49 \\times \\frac{4}{14} = 14$ سم (مريم على صواب، وعلي أخطأ لأن $49 - 14 = 35$!).',
          },
        },
        {
          id: 'math-t-u3-l2-s1-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l2-cases.svg',
            alt: 'ملخص الحالات الثلاث لتشابه مثلثين: AA و SSS و SAS',
            caption: 'اختر الحالة الأنسب حسب المعطيات: زاويتان ($AA$)، أم ثلاثة أضلاع ($SSS$)، أم ضلعان وزاوية محصورة ($SAS$).',
            kind: 'diagram',
            zoomable: true,
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l2-s2',
      title: 'الأمثلة المحلولة والمثلث القائم (ص ٥٦–٥٨)',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u3-l2-s2-we1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٥ (ص ٥٨): قياس ارتفاع سارية العلم بالظل',
            problem: 'متعلم طوله $1.6$ م وطول ظله $1.5$ م؛ في اللحظة نفسها كان طول ظل سارية العلم $2.4$ م. ما ارتفاع السارية؟',
            steps: [
              { id: 'u3l2-ex5-s1', label: 'أثبت تشابه المثلثين القائمين ($AA$)', formula: 'm(\\angle B) = m(\\angle M) = 90^\\circ, \\quad m(\\angle A) = m(\\angle N) \\implies \\triangle ABC \\sim \\triangle NML', justification: 'أشعة الشمس تسقط بنفس زاوية الميل على الأرض.' },
              { id: 'u3l2-ex5-s2', label: 'طبّق التناسب لإيجاد ارتفاع السارية $ML$', formula: '\\frac{1.5}{2.4} = \\frac{1.6}{ML} \\implies ML = \\frac{2.4 \\times 1.6}{1.5} = 2.56\\text{ م}', justification: 'طول ظل المتعلم إلى طول ظل السارية يساوي طوله إلى ارتفاعها.' },
            ],
            finalAnswer: '$ML = 2.56\\text{ مترًا}$',
          },
        },
        {
          id: 'math-t-u3-l2-s2-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l2-euclid.svg',
            alt: 'مثلث ABC قائم عند B مع العمود BD على AC وعلاقة إقليدس BD^2 = AD × DC',
            caption: 'العمود المرسوم من رأس القائمة يقسم المثلث إلى مثلثين متشابهين يشابهان المثلث الأصلي (س١٢ ص ٦١).',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-t-u3-l2-s2-we2',
          type: 'workedExample',
          data: {
            title: 'مثال محلول: حساب الأضلاع في المثلث القائم (س١٢ ص ٦١ وتقييم ذاتي ④ ص ٥٨)',
            problem: 'في $\\triangle ABC$ القائم عند $B$، رسمنا $BD \\perp AC$. إذا كان $AD = 6.4$ سم و$BD = 4.8$ سم، فأوجد $DC$.',
            steps: [
              { id: 'u3l2-q12-s1', label: 'استنتج التناسب من $\\triangle ADB \\sim \\triangle BDC$', formula: '\\frac{AD}{BD} = \\frac{BD}{DC} \\implies BD^2 = AD \\times DC', justification: 'مربع طول العمود يساوي حاصل ضرب طولَي مسقطَي الضلعين على الوتر.' },
              { id: 'u3l2-q12-s2', label: 'عوّض وحل لإيجاد $DC$', formula: '(4.8)^2 = 6.4 \\times DC \\implies DC = \\frac{23.04}{6.4} = 3.6\\text{ سم}', justification: 'لاحظ أيضًا أن $BC^2 = DC \\times AC$ (تُفيد في س٦ ص ٥٩).' },
            ],
            finalAnswer: '$DC = 3.6\\text{ سم}$',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l2-s3',
      title: 'التدرج التطبيقي والتطبيقات الحياتية',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u3-l2-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب خطوات إثبات $DE \\parallel AB$ في $\\triangle ABC$ ($AB = 7.5, BE = 3, EC = 6, DE = 5, DC = 2AD$):',
            items: [
              { id: 'o1', label: 'حساب $BC = 3 + 6 = 9$ سم ونسبة $\\frac{DC}{AC} = \\frac{2}{3}$' },
              { id: 'o2', label: 'التحقق من تساوي النسب الثلاث: $\\frac{DE}{AB} = \\frac{EC}{BC} = \\frac{DC}{AC} = \\frac{2}{3}$' },
              { id: 'o3', label: 'الاستنتاج أن $\\triangle DEC \\sim \\triangle ABC$ بحالة $SSS$' },
              { id: 'o4', label: 'استنتاج $\\angle DEC = \\angle B$ بالتناظر $\\implies DE \\parallel AB$' },
            ],
            correctOrder: ['o1', 'o2', 'o3', 'o4'],
            feedback: {
              correct: 'ممتاز يا متعلم! تناسب الأضلاع الثلاثة ($SSS$) يثبت التشابه، ومنه يثبت التوازي بالتناظر.',
              incorrect: 'احسب أولًا طول $BC$ ونسبة $DC/AC$ ثم تحقق من تساوي النسب الثلاث.',
            },
          },
        },
        {
          id: 'math-t-u3-l2-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ! — فخ استخدام جزء من الضلع في س١١ ص ٦١',
            prompt: 'في متوازي الأضلاع $ABCD$ ($BC = AD = 15$ سم)، قُطع $AD$ عند $F$ بحيث $DF = 5$ سم، ومحيط $\\triangle DEF = 18$ سم. أين الخطأ في إيجاد محيط $\\triangle ABF$؟',
            items: [
              { id: 'b1', text: 'لأن $AB \\parallel DE$ فإن $\\triangle ABF \\sim \\triangle DEF$ بحالة $AA$.', wrongFeedback: 'هذه الخطوة صحيحة تمامًا بفضل التوازي.' },
              { id: 'b2', text: 'نسبة التشابه $= \\frac{AD}{DF} = \\frac{15}{5} = 3$.' },
              { id: 'b3', text: 'ضرب محيط $\\triangle DEF$ في نسبة التشابه الصحيحة.', wrongFeedback: 'القانون نفسه صحيح، لكن الخطأ في قيمة نسبة التشابه.' },
            ],
            bugItemId: 'b2',
            fixedLine: 'نسبة التشابه $= \\frac{AF}{DF} = \\frac{15 - 5}{5} = \\frac{10}{5} = 2 \\implies$ محيط $\\triangle ABF = 36$ سم.',
            fixExplanation: 'الضلع المناظر لـ $DF$ في $\\triangle ABF$ هو $AF = AD - DF = 10$ سم وليس $AD = 15$ سم.',
          },
        },
        {
          id: 'math-t-u3-l2-s3-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l2-applications.svg',
            alt: 'شكلا عرض البحيرة (تقييم ذاتي 5 ص 58) والقطعة المتوسطة PQ في س16 ص 61',
            caption: 'من التشابه نحسب عرض البحيرة ($90$ م) دون عبورها، والقطعة المتوازية $PQ = 6$ سم في س١٦.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-q-u3-l2-q11',
          type: 'shortAnswer',
          data: {
            prompt: 'س١١ (ص ٦١): احسب طول $AF$ ومحيط $\\triangle DEF$ ثم محيط $\\triangle ABF$ في متوازي الأضلاع الموصوف أعلاه.',
            placeholder: 'مثال: AF=10 ومحيط DEF=18 ومحيط ABF=36',
            hint: 'اطرح $DF = 5$ من $AD = 15$ لتحصل على $AF$، ثم اضرب محيط $\\triangle DEF$ في نسبة التشابه.',
            quickChips: ['AF=10', '18', '36'],
            questionId: 'math-q-u3-l2-q11',
            modelAnswer: '$AF = 15 - 5 = 10$ سم، محيط $\\triangle DEF = 18$ سم، نسبة التشابه $= 2 \\implies$ محيط $\\triangle ABF = 36$ سم.',
            localFormulaTokens: ['AF=10', '18', '36'],
            localRequiredFormulaTokens: ['36'],
          },
        },
        {
          id: 'math-q-u3-l2-q15',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٥ سياحة (ص ٦١): مرآة على بُعد $12$ م من تمثال رمسيس الثاني و$2$ م من رجل طوله $1.9$ م ($\\angle 1 = \\angle 2$). احسب ارتفاع التمثال $h$.',
            placeholder: 'مثال: 12/2=6 إذن h=11.4 م',
            hint: 'استخدم التناسب $\\frac{h}{1.9} = \\frac{12}{2}$.',
            quickChips: ['12/2=6', 'h=11.4', 'h=9.5'],
            questionId: 'math-q-u3-l2-q15',
            modelAnswer: '$\\frac{h}{1.9} = \\frac{12}{2} = 6 \\implies h = 11.4$ مترًا.',
            localFormulaTokens: ['12/2=6', 'h=11.4'],
            localRequiredFormulaTokens: ['h=11.4'],
          },
        },
        {
          id: 'math-t-u3-l2-s3-hints',
          type: 'accordion',
          data: {
            heading: 'حلول التقييم الذاتي ١–٥ وس٩ (ص ٥٦–٦٠)',
            openMode: 'multiple',
            items: [
              { id: 'u3l2-se', title: 'تقييم ذاتي ①–⑤ (ص ٥٦–٥٨)', body: '- **①:** $\\frac{AD}{AB} = \\frac{3}{5} \\implies AB=6.5 \\implies BD=2.6$ سم، و$\\frac{AE}{AE+2} = \\frac{3}{5} \\implies AE=3$ سم.\n- **③ (ص ٥٧):** $\\frac{BE}{DE} = \\frac{9}{15} = \\frac{3}{5}$ و$\\frac{AE}{CE} = \\frac{18}{30} = \\frac{3}{5}$ وزاويتا تقابل بالرأس ($SAS$) $\\implies \\triangle ABE \\sim \\triangle CDE \\implies DC = \\frac{5}{3} \\times 12 = 20$ سم.\n- **④:** $AC = 5$ سم $\\implies AD = \\frac{3^2}{5} = 1.8$ سم و$DC = \\frac{4^2}{5} = 3.2$ سم.\n- **⑤ (البحيرة):** $\\frac{AB}{30} = \\frac{60}{20} = 3 \\implies AB = 90$ مترًا.' },
              { id: 'u3l2-q9', title: 'س٩ مختارات (ص ٦٠)', body: '- **⑤:** $AE/AB = 4/6 = 2/3$ و$AD/AC = 8/12 = 2/3$ ($SAS$) $\\implies x = \\frac{20}{3}$ سم.\n- **⑥:** $\\frac{x+3}{2x-8} = \\frac{5}{3} \\implies 7x = 49 \\implies x = 7$ سم.' },
            ],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l2-s4',
      title: 'اختبار سريع على تشابه المثلثات (ص ٥٩)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u3-l2-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. (س٥ ص ٥٩) إذا كان $\\triangle ABC \\sim \\triangle EBD$ حيث $CB = 6$ سم، $BD = 3$ سم، ومحيط $\\triangle ABC = 24$ سم، فما محيط $\\triangle EBD$؟',
            sourceTag: 'ص ٥٩ س٥',
            options: [
              { id: 'a', text: '$8$ سم', isCorrect: false, feedback: 'النسبة هي $\\frac{3}{6} = \\frac{1}{2}$ وليست $\\frac{1}{3}$.' },
              { id: 'b', text: '$12$ سم', isCorrect: true, feedback: 'ممتاز! نسبة التشابه $\\frac{3}{6} = \\frac{1}{2}$ إذن محيط $\\triangle EBD = \\frac{1}{2} \\times 24 = 12$ سم.' },
              { id: 'c', text: '$24$ سم', isCorrect: false, feedback: 'هذا محيط المثلث الأكبر نفسه.' },
              { id: 'd', text: '$48$ سم', isCorrect: false, feedback: 'أنت ضاعفت المحيط بدل تنصيفه.' },
            ],
            explanation: 'بما أن $\\angle ABC = \\angle EBD = 90^\\circ$ و$\\angle C = \\angle D$ فإن نسبة التشابه $\\frac{BD}{CB} = \\frac{3}{6} = \\frac{1}{2}$، لذا محيط $\\triangle EBD = 12$ سم.',
          },
        },
        {
          id: 'math-t-u3-l2-s4-q2',
          type: 'mcqQuestion',
          data: {
            question: '٢. (س٦ ص ٥٩) إذا كان $\\triangle BDC \\sim \\triangle ABC$ وكان $AD = 9$ سم و$DC = 3$ سم، فما طول $BC$؟',
            sourceTag: 'ص ٥٩ س٦',
            options: [
              { id: 'a', text: '$6$ سم', isCorrect: true, feedback: 'صحيح! $BC^2 = DC \\times AC = 3 \\times 12 = 36 \\implies BC = 6$ سم.' },
              { id: 'b', text: '$3\\sqrt{3}$ سم', isCorrect: false, feedback: 'هذا هو طول العمود $BD = \\sqrt{9 \\times 3} = 3\\sqrt{3}$ وليس $BC$.' },
              { id: 'c', text: '$9$ سم', isCorrect: false, feedback: 'هذه قيمة $AD$ وليست $BC$.' },
              { id: 'd', text: '$2\\sqrt{3}$ سم', isCorrect: false, feedback: 'تذكّر أن $AC = AD + DC = 12$ وليس $4$.' },
            ],
            explanation: 'من $\\triangle BDC \\sim \\triangle ABC$: $\\frac{BC}{AC} = \\frac{DC}{BC} \\implies BC^2 = 3 \\times (9 + 3) = 36 \\implies BC = 6$ سم.',
          },
        },
        {
          id: 'math-t-u3-l2-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. (س١ ص ٥٩) إذا كان $\\triangle ABC \\sim \\triangle DEF$ حيث $\\angle A = 20^\\circ$ و$\\angle E = 100^\\circ$، فما قياس $\\angle F$؟',
            sourceTag: 'ص ٥٩ س١',
            options: [
              { id: 'a', text: '$20^\\circ$', isCorrect: false, feedback: 'هذه قياس $\\angle D$ المناظرة لـ $\\angle A$ وليس $\\angle F$.' },
              { id: 'b', text: '$60^\\circ$', isCorrect: true, feedback: 'أحسنت! $\\angle D = 20^\\circ$، لذا $\\angle F = 180^\\circ - (20^\\circ + 100^\\circ) = 60^\\circ$.' },
              { id: 'c', text: '$80^\\circ$', isCorrect: false, feedback: 'أنت طرحت $100^\\circ$ فقط من $180^\\circ$ ونسيت $\\angle D = 20^\\circ$.' },
              { id: 'd', text: '$100^\\circ$', isCorrect: false, feedback: 'هذه قياس $\\angle E$ وليس $\\angle F$.' },
            ],
            explanation: 'من التشابه $\\angle D = \\angle A = 20^\\circ$، وبمجموع زوايا المثلث: $\\angle F = 180^\\circ - 120^\\circ = 60^\\circ$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l2-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u3-l2-s5-infographic',
          type: 'imageTile',
          data: {
            src: 'math/u3/infographic-u3-l2.png',
            alt: 'إنفوجرافيك شامل لتشابه المثلثات وحالات AA وSAS وSSS ونظرية إقليدس',
            caption: 'خريطة بصرية لتطبيقات الظل والمرآة وحالات تشابه المثلثات وفخ س١١ متوازي الأضلاع',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'math-t-u3-l2-s5-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'ملخص صوتي ذكي: تشابه المثلثات وإقليدس وفخاخ القياس (٧:٠٥ د)',
            src: 'math/u3/summary-u3-l2.mp3',
            vttSrc: 'math/u3/summary-u3-l2.vtt',
            durationSec: 425,
            transcript:
              'استخدام الظل والمرآة يحوّل الهندسة لأداة قياس عملاقة: عصا بطول $2$ م وظل $1.2$ م تكشف ارتفاع نخلة ظلها $3.6$ م ليكون $6$ أمتار، ومرآة على بُعد $12$ م أمام شخص طوله $1.9$ م على بُعد $2$ م تحسب ارتفاع تمثال رمسيس الثاني بدقة $11.4$ م.\n' +
              'للمثلثات حالات تشابه مرنة: تكفي زاويتان متطابقتان (AA)، أو ثلاثة أضلاع متناسبة (SSS)، أو ضلعان متناسبان مع زاوية محصورة بينهما (SAS) تشبه القفل الذي يمنع تحرك المثلث كمفصلة الباب.\n' +
              'وفي مثلث إقليدس القائم يخلق العمود الساقط من القائمة على الوتر $3$ مثلثات متشابهة ($BC^2 = DC \\times AC$). وأهم الفخاخ: في متوازي الأضلاع (س١١ ص ٦١) نأخذ الجزء المتبقي $AF = 10$ لا الضلع الكلي $15$ فتصبح النسبة $10 \\div 5 = 2$ والمحيط $36$ لا $54$؛ وعند تقسيم الوتر نجمع الجزأين قبل الضرب.',
          },
        },
        {
          id: 'math-t-u3-l2-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (٧ بطاقات)',
            cards: MATH_U3_L2_FLASHCARDS.map((c) => ({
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
