import type { LessonPack, QuestionRubric } from '@/types/curriculum';
import { MATH_U3_L3_FLASHCARDS } from './u3-flashcards';

export const MATH_U3_L3_RUBRIC_Q12: QuestionRubric = {
  questionId: 'math-q-u3-l3-q12',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l3',
  sectionId: 'math-p3t1-u3-l3-s3',
  prompt:
    'س١٢ علوم (كتاب الوزارة ص ٦٧): عند فحص حشرة تحت المجهر ظهر طولها $3.75$ سم، بينما طولها الحقيقي $2.5$ ملليمتر. ما معامل التمدد المستخدم؟ اشرح خطوة توحيد الوحدات.',
  modelAnswer:
    'أولًا نحوّل الوحدتين لنفس الوحدة: $3.75\\text{ سم} = 3.75 \\times 10 = 37.5\\text{ مم}$.\nإذن معامل التمدد $k = \\frac{\\text{طول الصورة}}{\\text{الطول الحقيقي}} = \\frac{37.5}{2.5} = 15$ (تكبير بمقدار $15$ مرة).',
  requiredConcepts: [
    'تحويل $3.75$ سم إلى $37.5$ مم (أو $2.5$ مم إلى $0.25$ سم)',
    'حساب معامل التمدد $k = 15$',
  ],
  acceptedFormulas: ['37.5', 'k=15'],
  commonMisconceptions: [
    'القسمة مباشرة دون توحيد الوحدات ($3.75 \\div 2.5 = 1.5$) بدل $15$',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U3_L3_RUBRIC_Q14: QuestionRubric = {
  questionId: 'math-q-u3-l3-q14',
  courseId: 'prep3-term1-math',
  lessonId: 'math-p3t1-u3-l3',
  sectionId: 'math-p3t1-u3-l3-s3',
  prompt:
    'س١٤ تفكير إبداعي (كتاب الوزارة ص ٦٧): في الشكل، $\\triangle PSR$ صورة $\\triangle ADB$ بتمدد مركزه $C$. إذا كان $CP = 2$ سم، $CA = 6$ سم، $RS = x + 2$ سم، $BD = 2x + 8$ سم، $\\angle R = (y + 16)^\\circ$، $\\angle B = (3y - 36)^\\circ$، فأوجد $k$ و$x$ و$y$.',
  modelAnswer:
    'معامل التمدد $k = \\frac{CP}{CA} = \\frac{2}{6} = \\frac{1}{3}$ (تصغير).\nمن تناسب الأضلاع: $\\frac{x+2}{2x+8} = \\frac{1}{3} \\implies 3x+6 = 2x+8 \\implies x = 2$.\nومن حفظ التمدد لقياسات الزوايا: $y + 16 = 3y - 36 \\implies 2y = 52 \\implies y = 26^\\circ$.',
  requiredConcepts: [
    'حساب معامل التمدد $k = \\frac{2}{6} = \\frac{1}{3}$',
    'حل المعادلة لإيجاد $x = 2$ ومساواة الزاويتين لإيجاد $y = 26^\\circ$',
  ],
  acceptedFormulas: ['k=1/3', 'x=2', 'y=26'],
  commonMisconceptions: [
    'ضرب الزوايا في معامل التمدد $\\frac{1}{3}$ مع أن التمدد يحافظ على قياسات الزوايا دون تغيير',
  ],
  gradeLevel: 'prep3',
};

export const MATH_U3_LESSON_3: LessonPack = {
  id: 'math-p3t1-u3-l3',
  courseId: 'prep3-term1-math',
  unitId: 'math-p3t1-u3',
  order: 3,
  title: 'التمدد',
  subtitle: 'الوحدة الثالثة: الهندسة — التكبير والتصغير، التمدد في المستوى الإحداثي، والتمدد العكسي (كتاب الوزارة ص ٦٢–٦٧)',
  durationMin: 25,
  contentVersion: 1,
  coverImage: 'math/u3/cover-u3-l3.jpg',
  summary:
    'يتعلّم المتعلم مفهوم التمدد كتحويل هندسي يولّد أشكالًا متشابهة، ويفرّق بين التكبير ($k > 1$) والتصغير ($0 < k < 1$)، ويطبّق قاعدة الإحداثيات $(x, y) \\to (kx, ky)$ والتمدد العكسي وحساب المساحات.',
  objectives: [
    'تعرُّف مفهوم التمدد ومركزه ومعامله الموجب والتمييز بين التكبير والتصغير.',
    'توظيف قاعدة الإحداثيات $(x, y) \\to (kx, ky)$ وحساب الأصل من الصورة.',
    'حل مسائل التكامل مع العلوم (المجهر) والظلال والمساحات.',
  ],
  prevLessonId: 'math-p3t1-u3-l2',
  nextLessonId: 'math-p3t1-u3-l4',
  mediaAssets: [
    'math/u3/cover-u3-l3.jpg',
    'math/u3/ctx-u3-l3-flea.jpg',
    'math/u3/fig-u3-l3-concept.svg',
    'math/u3/fig-u3-l3-coord-ex3.svg',
    'math/u3/fig-u3-l3-q14.svg',
    'math/u3/infographic-u3-l3.png',
    'math/u3/summary-u3-l3.mp3',
    'math/u3/summary-u3-l3.vtt',
  ],
  flashcards: MATH_U3_L3_FLASHCARDS,
  sections: [
    {
      id: 'math-p3t1-u3-l3-s1',
      title: 'مدخل الدرس ومعلومة سابقة',
      kind: 'intro',
      tiles: [
        {
          id: 'math-t-u3-l3-s1-hero',
          type: 'heroBanner',
          data: {
            title: 'الدرس ٣-٣: التمدد (Dilation)',
            subtitle: 'الوحدة الثالثة: الهندسة (كتاب الوزارة ص ٦٢–٦٧)',
            badge: 'الدرس ٣ من ٧',
            durationMin: 25,
            image: 'math/u3/cover-u3-l3.jpg',
            body: 'في الصورة، مجسّم أرنب طوله $20$ سم يبعد $24$ سم عن مصدر الضوء و$36$ سم عن الحائط. **انتبه!** بُعد الظل عن **مركز التمدد (مصدر الضوء)** هو $24 + 36 = 60$ سم، إذن $k = \\frac{60}{24} = 2.5$، وطول ظل الأرنب $= 20 \\times 2.5 = 50$ سم!',
          },
        },
        {
          id: 'math-t-u3-l3-s1-prereq',
          type: 'richText',
          data: {
            heading: 'معلومة سابقة — التحويلات الهندسية ونسبة التشابه',
            variant: 'callout',
            body: 'تعلّمنا سابقًا أن الانعكاس والانتقال والدوران تحافظ على الأطوال والزوايا (تطابق)، أما **التمدد** فيحافظ على **الزوايا والتوازي** ويُغيّر الأطوال بنسبة ثابتة $k > 0$ (تشابه)!\n- **فكّر وناقش! (ص ٦٢):** لتكبير $\\triangle ABC$ الذي رؤوسه $A(0,1), B(4,0.5), C(2,3)$ بمعامل $k = 2$ حول نقطة الأصل نضرب **كل إحداثي** في $2$: $A\'(0,2), B\'(8,1), C\'(4,6)$ (لا نجمع $+2$!).',
          },
        },
        {
          id: 'math-t-u3-l3-s1-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l3-concept.svg',
            alt: 'مقارنة بين التكبير k أكبر من 1 والتصغير k بين 0 و 1 وفخ المسافة الكلية CP',
            caption: 'أهم قاعدة في التمدد: احسب دائمًا المسافة الكلية من المركز $C$ ($k = CP\'/CP$).',
            kind: 'diagram',
            zoomable: true,
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l3-s2',
      title: 'التمدد في المستوى الإحداثي (ص ٦٣–٦٥)',
      kind: 'concept',
      tiles: [
        {
          id: 'math-t-u3-l3-s2-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l3-coord-ex3.svg',
            alt: 'المثلث ABC وصورته بالتمدد الذي مركزه نقطة الأصل ومعامله 2',
            caption: 'مثال ٣ (ص ٦٤): كل ضلع في الصورة يوازي نظيره وطوله ضعف طوله.',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-t-u3-l3-s2-we1',
          type: 'workedExample',
          data: {
            title: 'مثال محلول ٤ (ص ٦٥): تصغير مضلع في المستوى الإحداثي',
            problem: 'المضلع $ABCD$ رؤوسه $A(-3,6), B(0,6), C(3,3), D(-3,-3)$. أوجد صورته بتمدد مركزه الأصل ومعامله $k = \\frac{1}{3}$.',
            steps: [
              { id: 'u3l3-ex4-s1', label: 'اكتب قاعدة التمدد', formula: '(x, y) \\longrightarrow \\left(\\frac{1}{3}x,\\; \\frac{1}{3}y\\right)', justification: 'لأن $0 < \\frac{1}{3} < 1$ فالتمدد **تصغير**.' },
              { id: 'u3l3-ex4-s2', label: 'اضرب إحداثيي كل رأس في $\\frac{1}{3}$', formula: 'A\'(-1, 2),\\quad B\'(0, 2),\\quad C\'(1, 1),\\quad D\'(-1, -1)', justification: 'الأطوال تصبح ثلث الأطوال الأصلية وتظل الأضلاع متوازية.' },
            ],
            finalAnswer: '$A\'(-1,2),\\; B\'(0,2),\\; C\'(1,1),\\; D\'(-1,-1)$',
          },
        },
        {
          id: 'math-t-u3-l3-s2-we2',
          type: 'workedExample',
          data: {
            title: 'مثال محلول: التمدد العكسي (س٧ ص ٦٦)',
            problem: 'إذا كانت $A\'(12, -6)$ صورة $A$ بتمدد مركزه الأصل وقاعدته $(x, y) \\to (\\frac{3}{2}x, \\frac{3}{2}y)$، فأوجد إحداثيي الأصل $A$.',
            steps: [
              { id: 'u3l3-q7-s1', label: 'اقسم على المعامل (أي اضرب في المقلوب $\\frac{2}{3}$)', formula: 'A = \\left(12 \\times \\frac{2}{3},\\; -6 \\times \\frac{2}{3}\\right) = (8, -4)', justification: 'معامل التمدد العكسي هو مقلوب المعامل الأصلي.' },
            ],
            finalAnswer: '$A(8, -4)$',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l3-s3',
      title: 'التدرج التطبيقي وتكامل العلوم',
      kind: 'activity',
      tiles: [
        {
          id: 'math-t-u3-l3-s3-order',
          type: 'orderFlowBuilder',
          data: {
            mode: 'steps',
            prompt: 'رتّب خطوات حساب معامل التكبير في المجهر (س١٢ ص ٦٧) لحشرة طولها بالصورة $3.75$ سم وحقيقيًا $2.5$ مم:',
            items: [
              { id: 'o1', label: 'ملاحظة اختلاف الوحدتين (سم مقابل مم)' },
              { id: 'o2', label: 'تحويل طول الصورة إلى المليمتر: $3.75 \\times 10 = 37.5$ مم' },
              { id: 'o3', label: 'تطبيق القانون $k = \\frac{\\text{طول الصورة}}{\\text{الطول الحقيقي}} = \\frac{37.5}{2.5}$' },
              { id: 'o4', label: 'استنتاج أن معامل التمدد هو $k = 15$ (تكبير)' },
            ],
            correctOrder: ['o1', 'o2', 'o3', 'o4'],
            feedback: {
              correct: 'أحسنت يا متعلم! توحيد الوحدات خطوة إلزامية قبل القسمة في أي نسبة.',
              incorrect: 'ابدأ برصد اختلاف الوحدات ثم حوّل سم إلى مم قبل حساب النسبة.',
            },
          },
        },
        {
          id: 'math-t-u3-l3-s3-bug',
          type: 'spotBug',
          data: {
            mode: 'steps',
            title: 'اكتشف الخطأ! — فخ تغيير الزوايا بالتمدد (س١٤ ص ٦٧)',
            prompt: 'في س١٤ ص ٦٧، $\\triangle PSR$ صورة $\\triangle ADB$ بمركز $C$ ومعامل $k = \\frac{1}{3}$. انقر على الخطوة الخاطئة:',
            items: [
              { id: 'b1', text: 'معامل التمدد هو $k = \\frac{CP}{CA} = \\frac{2}{6} = \\frac{1}{3}$.', wrongFeedback: 'حساب المعامل من نسبة البُعدين عن المركز $C$ صحيح.' },
              { id: 'b2', text: 'إذن $\\frac{x + 2}{2x + 8} = \\frac{1}{3} \\implies x = 2$.', wrongFeedback: 'تناسب الأضلاع المتناظرة بالمعامل $\\frac{1}{3}$ صحيح تمامًا.' },
              { id: 'b3', text: 'ولإيجاد $y$ نضرب الزاوية في المعامل: $y + 16 = \\frac{1}{3}(3y - 36)$.' },
            ],
            bugItemId: 'b3',
            fixedLine: 'التمدد يحفظ قياسات الزوايا: $y + 16 = 3y - 36 \\implies y = 26^\\circ$.',
            fixExplanation: 'التمدد يضرب **الأطوال** فقط في $k$، أما **قياسات الزوايا** فتبقى متساوية تمامًا دون تغيير.',
          },
        },
        {
          id: 'math-t-u3-l3-s3-flea',
          type: 'imageTile',
          data: {
            src: 'math/u3/ctx-u3-l3-flea.jpg',
            alt: 'حشرة تحت المجهر بطول 3.75 سم وطول حقيقي 2.5 ملليمتر',
            caption: 'س١٢ علوم (ص ٦٧): لا تنسَ تحويل $3.75$ سم إلى $37.5$ مم قبل القسمة!',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-q-u3-l3-q12',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٢ علوم (ص ٦٧): حوّل $3.75$ سم إلى ملليمتر ثم احسب معامل التمدد $k$ لحشرة طولها الحقيقي $2.5$ مم.',
            placeholder: 'مثال: 37.5 مم إذن k=15',
            hint: 'تذكّر: $1\\text{ سم} = 10\\text{ مم}$.',
            quickChips: ['37.5', 'k=15', 'k=1.5'],
            questionId: 'math-q-u3-l3-q12',
            modelAnswer: '$3.75\\text{ سم} = 37.5\\text{ مم} \\implies k = \\frac{37.5}{2.5} = 15$.',
            localFormulaTokens: ['37.5', 'k=15'],
            localRequiredFormulaTokens: ['k=15'],
          },
        },
        {
          id: 'math-t-u3-l3-s3-q14-img',
          type: 'imageTile',
          data: {
            src: 'math/u3/fig-u3-l3-q14.svg',
            alt: 'المثلث PSR صورة المثلث ADB بتمدد مركزه C ومعامله 1/3 لحساب x و y',
            caption: 'س١٤ تفكير إبداعي (ص ٦٧): الأضلاع تُضرب في $k = \\frac{1}{3}$ بينما الزوايا تبقى متساوية!',
            kind: 'diagram',
            zoomable: true,
          },
        },
        {
          id: 'math-q-u3-l3-q14',
          type: 'shortAnswer',
          data: {
            prompt: 'س١٤ (ص ٦٧): من الشكل السابق، اكتب معامل التمدد $k$ ثم قيمتي $x$ و$y$.',
            placeholder: 'مثال: k=1/3 و x=2 و y=26',
            hint: 'الأضلاع: $\\frac{x+2}{2x+8} = \\frac{1}{3}$؛ الزوايا: $y + 16 = 3y - 36$.',
            quickChips: ['k=1/3', 'x=2', 'y=26'],
            questionId: 'math-q-u3-l3-q14',
            modelAnswer: '$k = \\frac{2}{6} = \\frac{1}{3}$، ومن الأضلاع $x = 2$، ومن الزوايا $y = 26^\\circ$.',
            localFormulaTokens: ['k=1/3', 'x=2', 'y=26'],
            localRequiredFormulaTokens: ['x=2', 'y=26'],
          },
        },
        {
          id: 'math-t-u3-l3-s3-hints',
          type: 'accordion',
          data: {
            heading: 'حلول التقييم الذاتي ١–٤ وس٩ وس١٣ (ص ٦٣–٦٧)',
            openMode: 'multiple',
            items: [
              { id: 'u3l3-se', title: 'تقييم ذاتي ①–④ وس١٣ (ص ٦٣–٦٧)', body: '- **① (ص ٦٣):** تكبير لأن $B$ بين $C$ و$B\'$؛ $k = \\frac{8}{6} = \\frac{4}{3}$ $\\implies x = \\frac{4}{3} \\times 6.3 = 8.4$.\n- **② (ص ٦٤):** $k = \\frac{DE}{BC} = \\frac{5.4}{12.6} = \\frac{3}{7}$ $\\implies AC = 6 \\times \\frac{7}{3} = 14$ سم.\n- **③ (ص ٦٤):** $A(-2,0), B(2,0), C(0,1) \\xrightarrow{k=2} A\'(-4,0), B\'(4,0), C\'(0,2)$.\n- **④ (ص ٦٥):** $A\'(-2,2), B\'(2,0), C\'(-1,-3)$.\n- **س١٣ (المساحة):** البُعدان الجديدان $\\frac{x}{3}, \\frac{y}{3}$ $\\implies$ المساحة $= \\frac{1}{9}xy$ سم².' },
            ],
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l3-s4',
      title: 'اختبار سريع على التمدد (ص ٦٥–٦٦)',
      kind: 'assessment',
      tiles: [
        {
          id: 'math-t-u3-l3-s4-q1',
          type: 'mcqQuestion',
          data: {
            question: '١. (س١ ص ٦٥) تقع $C, P, P\'$ على استقامة واحدة حيث $CP = 1$ و$PP\' = 3$. إذا كانت $P\'$ صورة $P$ بتمدد مركزه $C$، فما معامل التمدد $k$؟',
            sourceTag: 'ص ٦٥ س١',
            options: [
              { id: 'a', text: '$\\frac{1}{3}$', isCorrect: false, feedback: 'القيمة أقل من $1$ وتصف تصغيرًا، لكن $P\'$ أبعد من $P$ عن $C$.' },
              { id: 'b', text: '$3$', isCorrect: false, feedback: 'انتبه للفخ! العدد $3$ هو $PP\'$ وليس البُعد الكلي $CP\'$.' },
              { id: 'c', text: '$\\frac{1}{4}$', isCorrect: false, feedback: 'هذا مقلوب المعامل الصحيح (أنت قسمت $CP$ على $CP\'$).' },
              { id: 'd', text: '$4$', isCorrect: true, feedback: 'ممتاز! $CP\' = 1 + 3 = 4$ إذن $k = \\frac{CP\'}{CP} = \\frac{4}{1} = 4$.' },
            ],
            explanation: 'معامل التمدد $= \\frac{CP\'}{CP} = \\frac{1 + 3}{1} = 4$.',
          },
        },
        {
          id: 'math-t-u3-l3-s4-q2',
          type: 'mcqQuestion',
          data: {
            question: '٢. (س٤ ص ٦٦) ما صورة النقطة $P(-1, 3)$ بتمدد مركزه نقطة الأصل ومعامله $4$؟',
            sourceTag: 'ص ٦٦ س٤',
            options: [
              { id: 'a', text: '$P\'(3, 7)$', isCorrect: false, feedback: 'أنت جمعت $+4$ إلى الإحداثيين بدل الضرب في $4$.' },
              { id: 'b', text: '$P\'(-4, 7)$', isCorrect: false, feedback: 'ضربت الإحداثي الأول فقط وجمعت على الثاني!' },
              { id: 'c', text: '$P\'(-4, 12)$', isCorrect: true, feedback: 'صحيح! $((-1)\\times 4,\\; 3\\times 4) = (-4, 12)$.' },
              { id: 'd', text: '$P\'(-4, 3)$', isCorrect: false, feedback: 'تذكّر ضرب **كل** من $x$ و$y$ في معامل التمدد $4$.' },
            ],
            explanation: 'بتطبيق $(x, y) \\to (4x, 4y)$ على $(-1, 3)$ نحصل على $(-4, 12)$.',
          },
        },
        {
          id: 'math-t-u3-l3-s4-q3',
          type: 'mcqQuestion',
          data: {
            question: '٣. (س٨ ص ٦٦) أي من النسب الآتية تمثّل معامل تمدد **لتصغير** شكل ما؟',
            sourceTag: 'ص ٦٦ س٨',
            options: [
              { id: 'a', text: '$120\\%$', isCorrect: false, feedback: '$120\\% = 1.2 > 1$ فهي تكبير.' },
              { id: 'b', text: '$\\frac{5}{4}$', isCorrect: false, feedback: '$\\frac{5}{4} = 1.25 > 1$ فهي تكبير.' },
              { id: 'c', text: '$2$', isCorrect: false, feedback: '$2 > 1$ فهي تكبير للضعف.' },
              { id: 'd', text: '$50\\%$', isCorrect: true, feedback: 'صحيح! $50\\% = 0.5$ وتقع بين $0$ و$1$ فهي تصغير للنصف.' },
            ],
            explanation: 'يكون التمدد تصغيرًا فقط عندما $0 < k < 1$، والوحيدة المناسبة هي $50\\% = \\frac{1}{2}$.',
          },
        },
      ],
    },
    {
      id: 'math-p3t1-u3-l3-s5',
      title: 'خريطة المراجعة والبطاقات التعليمية',
      kind: 'reviewMap',
      tiles: [
        {
          id: 'math-t-u3-l3-s5-infographic',
          type: 'imageTile',
          data: {
            src: 'math/u3/infographic-u3-l3.png',
            alt: 'إنفوجرافيك دليل المتعلم في التمدد الهندسي والإحداثيات وثبات الزوايا وتغير المساحة',
            caption: 'خريطة بصرية لقاعدة $(kx, ky)$ وأثر مربع المعامل $k^2$ وتوحيد الوحدات قبل حساب $k$',
            zoomable: true,
            kind: 'infographic',
          },
        },
        {
          id: 'math-t-u3-l3-s5-audio',
          type: 'mediaPlayer',
          data: {
            kind: 'audio',
            title: 'ملخص صوتي ذكي: التمدد الإحداثي وفخاخ المركز والمساحة (٥:٤٢ د)',
            src: 'math/u3/summary-u3-l3.mp3',
            vttSrc: 'math/u3/summary-u3-l3.vtt',
            durationSec: 342,
            transcript:
              'مجسّم الأرنب ($20$ سم) على بُعد $24$ سم من المصباح و$36$ سم من الحائط يكشف أهم قاعدة: القياس يبدأ من مركز التمدد ($24 + 36 = 60$ سم) فينتج $k = \\frac{60}{24} = 2.5$ وطول الظل $50$ سم.\n' +
              'المبدأ نفسه يصحّح فخ ص ٦٥: إذا كان $CP = 1$ و$PP\' = 3$ فإن البعد الكلي عن المركز هو $CP\' = 1 + 3 = 4$ لا $3$. أما المساحات فتتغير بمربع المعامل $k^2$؛ فالتصغير بمعامل $\\frac{1}{3}$ يعطي $\\frac{1}{9}$ المساحة الأصلية.\n' +
              'كذلك لا تتأثر الزوايا بالتمدد، لذا نساوي $(y + 16) = (3y - 36)$ مباشرة لنحصل على $y = 26^\\circ$ دون الضرب في $\\frac{1}{3}$. ومع المجهر نوحّد الوحدات أولًا ($3.75\\text{ سم} = 37.5\\text{ مم} \\implies k = 15$)، وللتمدد العكسي نضرب في مقلوب المعامل.',
          },
        },
        {
          id: 'math-t-u3-l3-s5-fc',
          type: 'flashcards',
          data: {
            heading: 'بطاقات المراجعة ثنائية اللغة (٦ بطاقات)',
            cards: MATH_U3_L3_FLASHCARDS.map((c) => ({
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
