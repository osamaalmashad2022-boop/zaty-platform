<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## المعايير التربوية الإلزامية لمحتوى منصة سراج (Pedagogical Soundness Invariants)

1. **الانتقال الصارم من المعلوم إلى المجهول (Known-to-Unknown):**
   - يُحظر استخدام أي مفهوم برمجي أو دالة أو معامل (مثل `elif`, `while`, `in`, `[]`, `.sort()`) في أي مثال أو تمرين تنبؤ أو `quickChips` قبل شرحه وتأسيسه في درس سابق.
   - تسبق تمارين التنبؤ البرمجي (PRIMM) بطاقة تأسيسية لشرح النموذج الذهني.

2. **الأمانة الأكاديمية ومطابقة كتاب الوزارة:**
   - عدم إلزام الطلاب بدوال لم ترد في كتاب الوزارة (مثل `isdigit`, `isupper`) في المشاريع الأساسية (تُتاح كـ Bonus Challenge فقط).
   - منع الإحالات الوهمية لكتاب الوزارة في الترم الثاني وحذفها بالكامل دون أي استبدال.

3. **التلاشي التدريجي للأمثلة (Worked-Example Fading):**
   - التدرج الإلزامي: مثال محلول (`codeView`) -> إكمال سطر (`fillLine`) -> تجميع جزئي (`scaffolded`) -> برمجة حرة (`freeRun`).

