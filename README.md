# ذاتي (`Zaty`) — منصة التعلّم الذاتي التفاعلي

منصة تعلّم ذاتي عربية أصيلة (`RTL`) مصمّمة لمتعلمي **الصف الثالث الإعدادي — الفصل الدراسي الأول (٢٠٢٦/٢٠٢٧م)** بنهج تفاعلي يجمع بين التعلّم دون إنترنت (`Offline-First PWA`)، والالتزام بالمعايير التربوية وبنيتها الصارمة في [AGENTS.md](AGENTS.md) من الانتقال من المعلوم للمجهول والتلاشي التدريجي للأمثلة المحلولة (`Worked-Example Fading`).

**النسخة الحية المنشورة:** [zaty.zaty-learn.workers.dev](https://zaty.zaty-learn.workers.dev)

---

## المنهج والمقررات المتاحة (١٤ وحدة · ٤٥ درسًا · ٣٦٦ سؤالًا)

| المعرّف (`courseId`) | المادة | الوحدات | الدروس | بنك الأسئلة | بطاقات المراجعة | أصول الوسائط | أبرز المزايا التفاعلية |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `prep3-term1-science` | **العلوم** | ٤ | ١٠ | ٦٠ | ٧٢ | ٨٨ | رسوم توضيحية، ملخصات صوتية وفيديو بترجمة `.vtt`، خرائط ذهنية، وتقييم مقالي ذكي |
| `prep3-term1-ict` | **الكمبيوتر وتكنولوجيا المعلومات (ICT)** | ٢ | ٩ | ٧٢ | ٧٨ | ٨١ | محرر وبيئة تشغيل Python حية دون إنترنت (`Skulpt` داخل `Web Worker`) وتدريبات متدرّجة |
| `prep3-term1-math` | **الرياضيات** | ٤ | ١٥ | ١١٤ | ١٠٦ | ١٠٩ | معادلات `KaTeX` معزولة `LTR`، ٤ محاكيات تفاعلية، ٣٧ رسم `SVG`، ١٥ صوتًا وإنفوجرافيك، و٤ فيديوهات `Explainer Whiteboard` للوحدات |
| `prep3-term1-social` | **الدراسات الاجتماعية** | ٤ | ١١ | ١٢٠ | ١١٤ | ٨٤ | خرائط وجداول تاريخية وجغرافية، ١١ ملخصًا صوتيًا وإنفوجرافيك، و٤ فيديوهات `Explainer Whiteboard` بترجمة `.vtt` |
| **الإجمالي** | **٤ مقررات كاملة** | **١٤** | **٤٥** | **٣٦٦** | **٣٧٠** | **٣٦٢** | — |

---

## المزايا التعليمية والتقنية الأساسية

- **مسارات التعلّم (`src/app/`):**
  - `/` — مكتبة المواد والوحدات والدروس مع التصفية حسب الحالة والبحث، دون بوابات تسجيل إجبارية أو شارات `XP`.
  - `/lesson/[courseId]/[lessonId]` — مشغّل الدروس التفاعلي بأقسام مفتوحة التنقل، وتلاشي أمثلة `WorkedExampleTileView` (`codeView` / أمثلة محلولة ← إكمال جزئي ← تطبيق حر).
  - `/review` — مراجعة ذكية بالبطاقات الثنائية اللغة قابلة للتصفية حسب الوحدة والدرس.
  - `/exam` — اختبار شامل للمنهج أو محصور بوحدة مع تصحيح فوري وتغذية راجعة تشخيصية.
  - `/progress` — متابعة الإنجاز، تنزيل الوسائط للمذاكرة دون إنترنت، وتصدير/استيراد النسخ الاحتياطية محليًا (`SL1:`).
- **محاكيات الرياضيات التفاعلية (`MathSimTiles.tsx`):**
  - `QuadraticExplorerView` (رسم الدالة التربيعية وصيغة الرأس ومحور التماثل).
  - `TrigRightTriangleView` (المثلث القائم والنسب المثلثية $\sin, \cos, \tan$ والزوايا الخاصة).
  - `LineSlopeExplorerView` (ميل الخط المستقيم وعلاقات التوازي والتعامد والمقاطع).
  - `DispersionLabView` (المدى، المدى الربيعي ومخطط الصندوق، والانحراف المعياري للمفردات والبيانات المجمّعة).
- **بنية التخزين والعمل دون إنترنت (`Offline-First PWA`):**
  - تخزين محلي للأحداث والبطاقات في المتصفح عبر `Dexie` (`IndexedDB`) مع مزامنة وحسابات اختيارية عبر `/api/auth/*` و`/api/sync` و`/api/activate` بقاعدة `Turso / libSQL`.
  - Service Worker في [`public/sw.js`](public/sw.js) للتخزين المسبق لهيكل المنصة والدروس (`zaty-shell-v5`, `zaty-pages-v23`) وتخزين الوسائط عند الطلب مع دعم `Range 206` للصوت والفيديو عبر Cloudflare R2 (`zaty-media` — مضبوط في `zaty-media-v4` بحد `240` عنصرًا / `450 MB` لكل متصفح).
  - تصحيح الإجابات المقالية في `/api/grade` عبر سلسلة مزودين مجانيين (`Gemini` ← `Groq` ← `Mistral` ← `OpenRouter`) مع تراجع تلقائي فوري للتقييم المحلي الدقيق عند غياب الاتصال.

---

## هيكل المستودع

```text
src/
  app/                 # صفحات App Router ومسارات API (/api/grade, /api/auth/*, /api/sync, /api/activate)
  components/
    brand/             # شعار وهوية ذاتي (ZatyEmblem / ZatyLogo)
    layout/            # ClientShellProvider وتسجيل Service Worker
    math/              # عارض صيغ KaTeX المعزول LTR داخل RTL (FormulaText)
    mindsmith/         # بلاطات الدروس، محرر Skulpt، عارض الوسائط والترجمة، ومحاكيات الرياضيات
  content/             # حزم المناهج (science, ict, math, social) والاختبارات الوحدوية للمحتوى
  lib/                 # التخزين (Dexie / SW / media)، التقييم المحلي، الأمان، والمزامنة
public/
  media/               # وسائط المقررات (science/, ict/, math/, social/) متطابقة 1:1 مع R2
  sw.js                # Service Worker بآلية الترحيل الذكي للنسخ القديمة
docs/
  sources/             # الخرائط المرجعية وكتب الوزارة PDF المحلية
  superpowers/         # مواصفات التصميم وخطط التنفيذ
scripts/               # أداة رفع R2 (upload-r2-media.mjs) وفحوصات المحتوى
e2e/                   # اختبارات End-to-End (Tier 1 & Tier 2 عبر Vitest + jsdom + fake-indexeddb)
```

---

## التشغيل المحلي والإعداد

1. انسخ ملف البيئة المرجعي وأعدّه محليًا (اترك `NEXT_PUBLIC_MEDIA_BASE_URL` فارغًا محليًا للقراءة من `/media/...`، وضع رابط R2 العام في `.env.production` فقط):

```bash
cp .env.example .env.local
npm install
npm run dev
```

2. افتح `http://localhost:3000` (أو استخدم `npm run dev:vinext` لتشغيل بيئة Cloudflare Vite على المنفذ `3001`).

---

## التحقق والنشر

```bash
npm run typecheck     # فحص أنواع TypeScript (tsc --noEmit)
npm test              # اختبارات الوحدة والتكامل (23 ملفًا / 211 اختبارًا عبر Vitest)
npm run test:e2e      # اختبارات E2E Tier 1 & Tier 2 (19 ملفًا / 104 اختبارات)
npm run build         # بناء Next.js للإنتاج
npm run build:vinext  # بناء حزمة Cloudflare Workers
npm run deploy:vinext # نشر التطبيق على Cloudflare Workers (wrangler.jsonc)
```

*(لرفع أو تحديث أصول الوسائط إلى R2 عبر Wrangler مع الحفاظ على حد الباقة المجانية، راجع `node scripts/upload-r2-media.mjs --help`).*
