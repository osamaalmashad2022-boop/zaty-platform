# تصميم حزمة وسائط الوحدة الثانية لمادة تكنولوجيا المعلومات — الصف الثالث الإعدادي (الترم الأول)

- **التاريخ:** 2026-12-21
- **الفرع:** `feat/ict-unit2-media` (مبني على `main` @ `3f3e5ec` بعد دمج PR #31)
- **المسار المستهدف للوسائط:** `public/media/ict/u2/`
- **المرجع الموازي:** حزمة وسائط الوحدة الأولى [`2026-12-15-ict-unit1-media-design.md`](./2026-12-15-ict-unit1-media-design.md)

---

## 1. الهدف ونطاق العمل

استكمال الطبقات السمعية والبصرية والتلخيصية للوحدة الثانية من مقرر **الكمبيوتر وتكنولوجيا المعلومات — الصف الثالث الإعدادي (الترم الأول)** (`prep3-term1-ict`، **الذكاء الاصطناعي والأمن السيبراني**، الدروس `2.1` إلى `2.4`، صفحات الكتاب 64–95) لتضاهي تغطية الوحدة الأولى والعلوم:

1. **الانتقال الصارم من المعلوم إلى المجهول (`Known-to-Unknown`):** يلتزم الدرس 2.1 بمفاهيم الوحدة الأولى فقط (`def`, `return`, `*`, `+`, `input()`, `int()`, `print()`) وبالتوحيد الرمزي (`w` للوزن، `b` للانحياز) مع عدم استخدام الحرف المطبعي الشاذ `m` في الكود.
2. **الأمانة الأكاديمية:** تصحيح `Pabg` → `PUBG`، تضمين أدوات الكشف الخمس والعلامات الخمس في الدرس 2.4، والالتزام الحصري بكتاب الوزارة.
3. **التوحيد المصطلحي:** استخدام **`«متعلم»`** حصريًا في كل ملفات `.vtt` و`transcript` و`alt`/`caption` دون أي لفظ من `طالب`/`طلاب`/`طالبة`/`طالبات`.
4. **جاهزية الأوفلاين والنشر:** كل ملف في `public/media/ict/u2/` بحجم `< 25 MB` ومتكامل مع `resolveMediaUrl('ict/u2/...')` و`scripts/upload-r2-media.mjs`.

---

## 2. البنية المعمارية للملفات (٣٦ ملف وسائط فريدًا — ٩ لكل درس)

| النوع | الامتداد / الاسم | لكل درس | للوحدة | أداة الإنتاج | موضع الربط |
| :--- | :--- | :---: | :---: | :--- | :--- |
| غلاف الدرس + بوستر الفيديو | `cover-l{n}.png` | 1 | 4 | HTML/CSS ← Chrome headless PNG (متسق مع الوحدة ١) | `coverImage` + `heroBanner.data.image` + `video.poster` |
| رسوم ومخططات مفاهيمية (`Dual Coding`) | `fig-*.png` | 2 | 8 | HTML/CSS ← Chrome headless PNG | بطاقات `imageTile` داخل أقسام الشرح |
| خريطة ذهنية بصرية | `mindmap-l{n}.png` | 1 | 4 | HTML/CSS ← Chrome headless PNG | قسم المراجعة `reviewMap` مع `branches` |
| إنفوجرافيك شامل للدرس | `infographic-l{n}.png` | 1 | 4 | **Gemini Notebook Studio (`infographic`)** | قسم المراجعة `reviewMap` (`kind: 'infographic'`) |
| ملخص صوتي | `summary-l{n}.mp3` | 1 | 4 | **Gemini Notebook Studio (`audio`)** + `ffmpeg` | قسم المراجعة `reviewMap` (`mediaPlayer` `kind: 'audio'`) |
| ترجمة الملخص الصوتي | `summary-l{n}.vtt` | 1 | 4 | تفريغ زمني مطابق للصوت الفعلي | `vttSrc` في مشغل الصوت |
| شرح مرئي (فيديو) | `video-l{n}.mp4` | 1 | 4 | **Gemini Notebook Studio (`video`)** | قسم المراجعة `reviewMap` (`mediaPlayer` `kind: 'video'`) |
| ترجمة الفيديو | `video-l{n}.vtt` | 1 | 4 | تفريغ زمني مطابق للفيديو الفعلي | `vttSrc` في مشغل الفيديو |
| **الإجمالي** | — | **9** | **36** | — | — |

---

## 3. توزيع الرسوم وأقسام المراجعة لكل درس

### الدرس 2.1: التنبؤ باستخدام نموذج الذكاء الاصطناعي (`ict-p3t1-u2-l1`)
- `cover-l1.png`
- `fig-traditional-vs-ml.png` (في `ict-p3t1-u2-l1-s1`): مقارنة البرمجة بالقواعد الثابتة مقابل التعلّم الآلي والأنماط.
- `fig-linear-model-graph.png` (في `ict-p3t1-u2-l1-s3`): تمثيل النموذج الخطي `y = w * x + b` بنقاط `1→50, 2→60, 3→70` (`w = 10, b = 40`) مع تمييز الوزن والانحياز.
- قسم ختامي `ict-p3t1-u2-l1-s8` (`kind: 'reviewMap'`).

### الدرس 2.2: الذكاء الاصطناعي وحقوق الملكية الفكرية (`ict-p3t1-u2-l2`)
- `cover-l2.png`
- `fig-pii-privacy-shield.png` (في `ict-p3t1-u2-l2-s1`): تشبيه «المنشور العام» وما يصح مشاركته مقابل بيانات `PII` والأسرار وكلمات المرور.
- `fig-three-sources-rule.png` (في `ict-p3t1-u2-l2-s3`): قاعدة المصادر الثلاثة وأركان شروط الاستخدام (`TOS`: 13+، الملكية، حق الحذف `Clear Data`) وصيغة التوثيق.
- قسم ختامي `ict-p3t1-u2-l2-s6` (`kind: 'reviewMap'`).

### الدرس 2.3: الوعي السيبراني والألعاب الإلكترونية الخطرة (`ict-p3t1-u2-l3`)
- `cover-l3.png`
- `fig-dark-patterns-traps.png` (في `ict-p3t1-u2-l3-s2`): الحيل النفسية الأربع (`Dark Patterns`, `Pay to Win`, `Loot Boxes`, `FOMO`).
- `fig-parental-controls-balance.png` (في `ict-p3t1-u2-l3-s3`): الضوابط العالمية (ساعة بعطلة نهاية الأسبوع / ٣ ساعات أسبوعيًا) وأداتا `Google Family Link` و`Apple Screen Time` والبدائل الصحية.
- قسم ختامي `ict-p3t1-u2-l3-s6` (`kind: 'reviewMap'`).

### الدرس 2.4: الذكاء الاصطناعي والتزييف العميق (Deepfake) (`ict-p3t1-u2-l4`)
- `cover-l4.png`
- `fig-gans-duel.png` (في `ict-p3t1-u2-l4-s1`): تنافس الشبكات التوليدية التنافسية (`GANs`: المولّد «مزوّر» مقابل المميّز «محقق»).
- `fig-deepfake-detection-cues.png` (في `ict-p3t1-u2-l4-s2`): العلامات البصرية والصوتية الخمس وأدوات الكشف الخمس (`Deepware Scanner`, `Sensity AI`, `Hive Moderation`, `In VID`, `Microsoft Video Authenticator`).
- قسم ختامي `ict-p3t1-u2-l4-s7` (`kind: 'reviewMap'`).

---

## 4. استراتيجية Gemini Notebook والتحقق
1. إنشاء Notebook مستقل بعنوان: `تكنولوجيا المعلومات 3 إعدادي - الترم الأول: الوحدة الثانية (منصة ذاتي)`.
2. إضافة ٤ مصادر نصية معزولة (`u2_l1.txt` .. `u2_l4.txt`) مستخرجة من `docs/sources/ICT_ARABIC_Prp3_TR1.pdf` (ص 64–95).
3. **بوابة موافقة `studio_create(confirm=True)`:** توليد `4 audio` + `4 video` + `4 infographic` مع تمرير `source_ids` الخاص بكل درس فقط وبعد تأكيد المستخدم الصريح.
4. تحويل `.m4a` → `.mp3` عبر `ffmpeg`، فحص كل الأحجام `< 25 MB`، فحص كل `PNG` بصريًا، مطابقة `.vtt` مع `ffprobe` والمحتوى الصوتي الفعلي (مقاطع `<= 15s` وصفر ألفاظ محظورة).
5. تحديث `u2-lesson1..4.ts` و`unit2.ts` (مع تجمع `ICT_PREP3_TERM1_PACK.mediaAssets` الجاهز مسبقًا لـ `45 + 36 = 81` ملفًا!) وتحديث الاختبارات (`ictCurriculum.test.ts`, `curriculum.test.ts`, `media.test.ts`, `fg8-*`).
6. رفع الملفات الـ 36 إلى Cloudflare R2 (`ict/u2/`) بعد الموافقة/الدمج.
