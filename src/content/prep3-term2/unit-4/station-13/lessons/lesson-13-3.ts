import type { LessonPack } from '@/types/curriculum';

export const LESSON_13_3: LessonPack = {
  id: '13.3',
  stationId: 'station-13',
  unitId: 'unit-4',
  order: 3,
  title: 'تحليل المشاعر (Sentiment Analysis) وتطبيقات الكشف الذكي',
  subtitle: 'اكتشف كيف يقرأ الذكاء الاصطناعي نبرة الإنسان ويكتشف المشاعر الإيجابية والسلبية في التعليقات!',
  durationMin: 9,
  contentVersion: 1,
  access: 'free',
  status: 'ready',
  objectives: [
    'يعرّف تحليل المشاعر (Sentiment Analysis) كأحد أهم فروع NLP لتحديد النبرة العاطفية للنصوص.',
    'يميز التصنيفات الثلاثة الأساسية للمشاعر: إيجابي (Positive)، وسلبي (Negative)، ومحايد (Neutral).',
    'يطبق خوارزمية تسجيل المشاعر المعجمية البسيطة (Lexicon Scoring) بلغة بايثون.',
  ],
  cards: [
    {
      id: '13.3-c1',
      title: 'البداية والهدف',
      role: 'hero',
      requireInteraction: true,
      blocks: [
        {
          id: '13.3-hero',
          type: 'heroHook',
          data: {
            title: 'تحليل المشاعر Sentiment Analysis',
            durationMin: 9,
            stationLabel: 'المحطة ١٣ · الدرس ٣ من ٣',
            goal: 'تبني أول مصنف آلي يحلل تعليقات المستخدمين ويكشف رضاهم عن الخدمة أو المنتج.',
            hook: 'تخيل متجر إلكتروني كبير بيستقبل ١٠٠ ألف تعليق وتقييم في اليوم الواحد! هل في فريق بشري يقدر يقرأهم تعليق تعليق عشان يعرف الناس مبسوطة ولا زعلانة؟! هنا بيتدخل الذكاء الاصطناعي ليفرز المشاعر في ثوانٍ معدودة!',
            image: '/media/robot-siraj-path.jpg',
            starterChallenge: {
              prompt: 'إذا حلل الذكاء الاصطناعي الجملة: «التطبيق رائع وسريع جدًا ولكن السعر مرتفع قليلاً»، فما النبرة العامة للتعليق؟',
              options: [
                {
                  id: 'sc-pos',
                  text: 'إيجابية مائلة للرضا (كلمتان إيجابيتان مقابل كلمة سلبية واحدة)',
                  isCorrect: true,
                  feedback: 'تحليل دقيق! الجملة تحتوي على كلمتين إيجابيتين (رائع، سريع) مقابل كلمة سلبية واحدة (مرتفع)، فالرصيد الإجمالي إيجابي.',
                },
                {
                  id: 'sc-neg',
                  text: 'سلبية تمامًا لأن فيها كلمة سعر مرتفع',
                  isCorrect: false,
                  feedback: 'وجود نقطة عتاب لا يلغي الإشادة بـ «رائع وسريع»؛ خوارزميات NLP تحسب الرصيد الصافي لمجموع الكلمات.',
                },
                {
                  id: 'sc-error',
                  text: 'الحاسوب سيعجز عن الفهم لأن النص يحتوي على مشاعر متناقضة',
                  isCorrect: false,
                  feedback: 'الحواسيب تحسب الأوزان الرياضية لكل كلمة وتحدد المحصلة النهائية بدقة وسهولة.',
                },
              ],
              revealNote: 'القاعدة الذهبية: تحليل المشاعر (Sentiment Analysis) يحول الكلمات الدلالية إلى درجات رقمية (+1 للإيجابي و -1 للسلبي) لمعرفة النبرة العامة للنص.',
            },
          },
        },
      ],
    },
    {
      id: '13.3-c2',
      title: 'كيف يعمل محرك تحليل المشاعر؟',
      role: 'concept',
      requireInteraction: true,
      blocks: [
        {
          id: '13.3-video',
          type: 'mediaPlayer',
          data: {
            kind: 'video',
            title: 'فيديو وايت بورد (١٢٨ ثانية): تحليل المشاعر في النصوص وبناء مصنف رقمي',
            src: '/media/video-13-3.mp4',
            vttSrc: '/media/caption-13-3.vtt',
            durationSec: 128,
            transcript:
              'ازاي الشركات بتعرف رأي ملايين الناس في منتجاتها من غير ما تقرأ كل تعليق بالواحدة يا صاحبي؟!\n' +
              'السر في تحليل المشاعر Sentiment Analysis! بنعمل قاموسين في بايثون: إيجابي وسلبي.\n' +
              'بنطرح السلبي من الإيجابي؛ لو الناتج بالموجب يبقى المتعلم مبسوط، ولو بالسالب يبقى زعلان!\n' +
              'خوارزمية ذكية بتفرز آلاف الآراء والتقييمات في ثانية واحدة بدقة متناهية!',
          },
        },
        {
          id: '13.3-compare-tabs',
          type: 'comparisonTabs',
          data: {
            heading: 'طرق كشف مشاعر النصوص',
            instruction: 'استعرض الأسلوبين المتبعين في كشف نبرة الكلمات.',
            tabs: [
              {
                id: 'tab-lexicon',
                label: 'أسلوب المعجم الدلالي (Lexicon-based)',
                badge: 'قوائم الكلمات الموزونة',
                tone: 'emerald',
                body: 'يقارن النص بقائمتين مسبقتين: قائمة الكلمات الإيجابية (+1 مثل: ممتاز، سريع، مبدع) وقائمة الكلمات السلبية (-1 مثل: بطيء، سيئ، معطل).',
                bullets: [
                  'بسيط وسريع ولا يتطلب تدريب نماذج ضخمة.',
                  'يحسب المجموع: لو النتيجة أكبر من صفر فالنص إيجابي.',
                  'لو النتيجة تساوي صفرًا فالنص محايد (Neutral).',
                ],
              },
              {
                id: 'tab-ml',
                label: 'أسلوب التعلم الآلي والعميق (Machine Learning)',
                badge: 'فهم السياق والمجاز',
                tone: 'coral',
                body: 'تدريب خوارزميات على ملايين التعليقات السابقة لتتعلم التقاط التهكم (Sarcasm) والنفي المعقد (مثل: «مش بطال» أو «ليس سيئًا»).',
                bullets: [
                  'أكثر دقة وفهمًا للتعابير المجازية واللهجات المحلية.',
                  'يكتشف التناقضات الدقيقة في الجمل الطويلة.',
                  'يُستخدم في المنصات العالمية الكبرى ومراقبة سمعة العلامات التجارية.',
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: '13.3-c3',
      title: 'معمل بايثون: مصنف المشاعر لتعليقات المتعلمين',
      role: 'tryIt',
      requireInteraction: true,
      blocks: [
        {
          id: '13.3-codelab',
          type: 'codeLab',
          data: {
            mode: 'fillLine',
            title: 'مشروع مصنف المشاعر الرقمي',
            prompt: 'أكمل مكان `___` بالرقم المناسب لخصم نقطة واحدة من رصيد المشاعر عند ظهور كلمة سلبية.',
            starterCode: 'feedback = ["great", "easy", "slow"]\npositive = ["great", "easy", "fast"]\nnegative = ["slow", "hard", "bad"]\n\nscore = 0\nfor word in feedback:\n    if word in positive:\n        score += 1\n    elif word in negative:\n        score -= ___\n\nprint("Sentiment Score:", score)',
            solutionCode: 'feedback = ["great", "easy", "slow"]\npositive = ["great", "easy", "fast"]\nnegative = ["slow", "hard", "bad"]\n\nscore = 0\nfor word in feedback:\n    if word in positive:\n        score += 1\n    elif word in negative:\n        score -= 1\n\nprint("Sentiment Score:", score)',
            quickChips: ['1', '2', '0', 'score'],
            checks: [
              {
                id: 'chk-sentiment',
                label: 'حساب رصيد المشاعر الإجمالي بنجاح',
                stdin: [],
                expectedOutputRegex: 'Sentiment Score: 1',
              },
            ],
            hint: 'عند العثور على كلمة سلبية، نخصم 1 من الرصيد التراكمي: score -= 1.',
            hints: [
              'الهدف: إنقاص درجة واحدة من المتغير التراكمي score عند العثور على كلمة سلبية.',
              'المبدأ: العملية score -= 1 تطرح 1 من القيمة الحالية للمتغير score وتحدّثه مباشرة.',
              'الخطوة: استبدل ___ بالرقم 1 ليصبح السطر: score -= 1.',
            ],
          },
        },
      ],
    },
    {
      id: '13.3-c4',
      title: 'خلاصة المحطة وقاعدتك الذهبية',
      role: 'summary',
      blocks: [
        {
          id: '13.3-summary',
          type: 'richText',
          data: {
            heading: 'حصاد المحطة الثالثة عشرة: لغة البشر في عقل الآلة!',
            body: 'مبروك يا صديقي! لقد أتقنت اليوم أهم أسرار معالجة اللغات الطبيعية (NLP):\n\n• **الـ NLP:** تقنية الذكاء الاصطناعي لفهم وتحليل لغة الإنسان.\n• **التقطيع (Tokenization):** تحويل النصوص إلى مصفوفات من الكلمات والرموز.\n• **الكلمات الشائعة (Stop Words):** استبعاد الزوائد اللغوية لتسريع الفهم والتركيز.\n• **تحليل المشاعر (Sentiment Analysis):** تحويل الكلمات إلى أوزان رقمية لمعرفة انطباعات المستخدمين.\n\nأنت الآن جاهز للاختبار الختامي للمحطة والانطلاق نحو رؤية الكمبيوتر (Computer Vision)!',
          },
        },
      ],
    },
  ],
  summary: 'مفهوم تحليل المشاعر Sentiment Analysis وطريقة المعاجم الدلالية ومشروع مصنف المشاعر في بايثون.',
  sources: [],
  additionalSources: [
    {
      id: 'nb-13-3-summary',
      type: 'summary',
      title: 'ملخص سريع (NotebookLM)',
      content: 'تطبيقات تحليل المشاعر وكشف آراء المستخدمين.',
      bullets: [
        'تحليل المشاعر يصنف النصوص إلى: إيجابي (+)، سلبي (-)، محايد (0).',
        'المعجم الدلالي يحسب الفارق الحسابي بين الكلمات الإيجابية والسلبية.',
        'يساعد المؤسسات في تحسين المنتجات واكتشاف شكاوى العملاء مبكرًا.',
      ],
    },
  ],
  nextStep: {
    kind: 'stationQuiz',
    targetId: 'station-13',
    label: 'الاختبار الختامي: قياس إتقان معالجة اللغات الطبيعية',
  },
};
