# Arabic & English Prep 3 Term 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship complete, visually textbook-verified **Arabic (`prep3-term1-arabic`)** and **English (`prep3-term1-english`)** Prep 3 Term 1 (2026–2027) courses alongside bilingual RTL/LTR rendering, poetry hemistich display, multi-language media captions, deterministic spelling/harakat + AI essay grading, `9` NLM unit explainer videos, `20` verbatim listening/poetry audio tracks, and Cloudflare Workers/R2 live deployment.

**Architecture:** Build in four stacked PR waves: `M0` adds BiDi/poetry rendering, `<track>` caption metadata, deterministic orthography/essay local+AI grading, SW `zaty-pages-v24` scaling, and catalog registration; `M1–M3` author Arabic Units 1–3 (`12` lessons, `90` exam items, `arabicCurriculum.test.ts`); `M4–M9` author English Units 1–6 (`39` lessons 1:1 incl. `Start Smart` and `Review 1–2`, `125` Glossary entries, `180` exam items, `englishCurriculum.test.ts`); `M10` synthesizes `20` verbatim audio/VTTs (`edge-tts`), generates `9` unit explainer videos & infographics via NotebookLM, uploads to R2, updates E2E/live QA, and deploys.

**Tech Stack:** Next.js 16 + TypeScript, React 19, Tailwind CSS, Vitest + React Testing Library, Turso/LibSQL + Drizzle, Gemini/OpenRouter/Groq/Mistral LLM grading providers, Cloudflare Workers & R2 (`npx wrangler`), Python (`edge-tts`, `PyMuPDF`), `ffmpeg`/`ffprobe`, NotebookLM (`nlm` CLI).

**Spec:** [docs/superpowers/specs/2026-12-27-arabic-english-prep3-term1-design.md](file:///c:/Users/Osama/Desktop/SL/docs/superpowers/specs/2026-12-27-arabic-english-prep3-term1-design.md)
**Curriculum Maps:** [arabic-prep3-t1-map.md](file:///c:/Users/Osama/Desktop/SL/docs/sources/arabic-prep3-t1-map.md) · [english-prep3-t1-map.md](file:///c:/Users/Osama/Desktop/SL/docs/sources/english-prep3-t1-map.md)

## Global Constraints

- **Learner Terminology Invariant (`AGENTS.md`):** Exclusively `«متعلم»` / `«متعلمين»` across all `src/`, `public/`, metadata, AI prompts, and `.vtt` files — ZERO occurrences of `طالب|طلاب|طالبة|طالبات|تلميذ` (use `Learner A / Learner B` in English role-plays; adapt non-verse Ministry listening prose smoothly without altering morphological/spelling targets).
- **Strict Known-to-Unknown & Worked-Example Fading (`AGENTS.md`):** Prerequisite concepts appear before applications; grammar/spelling/writing progress through explanation card → `workedExample` / analyzed model → `orderFlowBuilder` / `spotBug` → `shortAnswer` / `checklist` free production.
- **2026–2027 Ministry Textbook Fidelity:** Every Arabic poem, diacritic, grammar rule, listening passage, English dialog, `Audioscript`, Story Ch. 1–6, and `125`-word `Glossary` must match the verified curriculum maps and PyMuPDF visual checks; zero Term 2 or pre-2026 legacy content.
- **Curriculum ID & Parity Contracts:** All `id`, `questionId`, `reflectionKey` values must pass `isSafeCurriculumId` / `isSafeBlockId` (`<= 64` ASCII chars, globally unique); every non-`ungraded` `shortAnswer` must map to `COURSE_RUBRICS`; every `UnitPack` exam bank holds `30` unique verified questions (`90` Arabic, `180` English).
- **Cloudflare & R2 Budget Discipline:** Never auto-download heavy media on SW install; keep `public/sw.js` `zaty-pages-v24` cache-on-demand LRU limits at `260` pages / `500` media entries / `900 MB`; deploy strictly via project-local `npx wrangler` (`wrangler.jsonc`).

## Review Focus

1. **Diacritized Long Essays vs. `GRADE_MAX_ANSWER_LENGTH` (`Task 2`):** A `200`-word Arabic essay with full tashkeel (`~2,100` chars / `~4,200` bytes) submitted to `/api/grade` must succeed (`<= 2500` chars & `<= 8192` bytes) and pass to the LLM without truncating its conclusion, while `2501+` chars still rejects with HTTP 400.
2. **Mixed English/Arabic BiDi Punctuation & `∴` Poetry Lines (`Task 1`):** English passages/MCQs ending in `?`/`!`/`.` or `"Speaker: text"` rendered inside a `dir="rtl"` app shell must render isolated `dir="ltr"` with `text-left`, while `variant: 'poetry'` splits `∴` lines cleanly into right (`الصدر`) and left (`العجز`) hemistichs.
3. **Strict Arabic Orthography Online/Offline Parity (`Task 2` & `Task 3`):** Answers differing only in hamza (`أكرم`/`اكرم`, `تبدأ`/`تبدء`, `مؤهل`/`مأهل`), final alef (`هدى`/`هدا`, `دعا`/`دعى`), or critical harakat (`مُحْسِن`/`مُحْسَن`) must fail under `strictSpelling`/`strictHarakat` both online (bypassing forgiving LLM prompts) and offline.
4. **Graded Writing Draft Recovery & Offline Structural Evaluation (`Task 2` & `Task 3`):** Guided/free writing `shortAnswer` tiles with BOTH `questionId` and `reflectionKey` must save/restore drafts in IndexedDB and evaluate `minWordCount` + `localKeywords` offline rather than defaulting short/empty structure to `0.5`.
5. **Learner-Term Compliance Across Bilingual Assets, `.vtt`, and `SW` Upgrades (`Tasks 4–14`):** Zero banned Arabic terms across all TS packs, rubrics, AI feedback sanitizer, `.mp3`/`.mp4` transcripts, and `.vtt` files; `swCache.test.ts` confirms `zaty-pages-v24` stale-route cleanup and limits cleanly.

---

## Milestone M0: Shared Language UX, BiDi/Poetry, Grading & SW Scaling

### Task 1: Add BiDi Direction Helper, Poetry Verse Layout & Multi-Language Media Captions

**Files:**
- Create: `src/lib/bidi.ts`
- Modify: `src/types/curriculum.ts`
- Modify: `src/components/math/FormulaText.tsx`
- Modify: `src/components/mindsmith/ContentTiles.tsx`
- Modify: `src/components/mindsmith/InteractiveTiles.tsx`
- Modify: `src/components/mindsmith/HeroBannerTileView.tsx`
- Modify: `src/components/mindsmith/WorkedExampleTileView.tsx`
- Modify: `src/app/_components/ReviewClient.tsx`
- Modify: `src/app/_components/ExamClient.tsx`
- Test: `src/components/mindsmith/__tests__/LanguageBidiTiles.test.tsx`

**Interfaces:**
- Produces:
  - `export type TextDirection = 'rtl' | 'ltr' | 'auto'`
  - `resolveTextDir(explicit?: TextDirection, sampleText?: string): 'rtl' | 'ltr'` in `src/lib/bidi.ts`
  - `dir?: 'rtl' | 'ltr' | 'auto'` on text/interactive tile data interfaces in `src/types/curriculum.ts`
  - `RichTextTileData.variant?: 'default' | 'callout' | 'quote' | 'warning' | 'tip' | 'poetry'`
  - `MediaPlayerTileData.captionLang?: 'ar' | 'en'`, `MediaPlayerTileData.captionLabel?: string`
  - `ShortAnswerTileData.localExactMode?: 'default' | 'arabicSpelling' | 'arabicHarakat' | 'english' | 'essayStructure'`
  - `ShortAnswerTileData.minWordCount?: number`
  - `QuestionRubric.gradingPolicy?: 'semantic' | 'strictSpelling' | 'strictHarakat' | 'englishGrammar' | 'essay'`

- [ ] **Step 1: Write failing BiDi, poetry, and `<track>` caption component tests**

Create `src/components/mindsmith/__tests__/LanguageBidiTiles.test.tsx` exercising:
- `resolveTextDir`: `'ltr'` explicit, `'auto'` with English text `"Who am I? Honestly!"` -> `'ltr'`, `'auto'` with Arabic `"مرحبًا يا متعلم"` -> `'rtl'`, `'auto'` with short English word alongside Arabic hint.
- `RichTextTileView` with `dir: 'ltr'` renders wrapper/prose with `dir="ltr"` and `text-left` while `variant: 'poetry'` renders each `∴` line as right (`الصدر`) and left (`العجز`) spans.
- `McqQuestionTileView` with `dir: 'ltr'` renders question + options with `dir="ltr"` and `text-left` while keeping Arabic submit/feedback chrome RTL.
- `MediaPlayerTileView` with `captionLang: 'en'` and `captionLabel: 'English Captions'` passes `srcLang="en"` and `label="English Captions"` on `<track>`; omitting them preserves `srcLang="ar"` default.

- [ ] **Step 2: Run component test to confirm failure**

Run: `npx vitest run src/components/mindsmith/__tests__/LanguageBidiTiles.test.tsx`
Expected: FAIL because `src/lib/bidi.ts`, `poetry` variant, `dir`, and `captionLang` do not exist yet.

- [ ] **Step 3: Implement `src/lib/bidi.ts`, extend `src/types/curriculum.ts`, and wire BiDi/poetry/`captionLang` across tile views + `ReviewClient` / `ExamClient`**

- In `src/lib/bidi.ts`, implement deterministic Latin-vs-Arabic script counting inside `resolveTextDir(explicit, sampleText)` (Latin threshold when Latin letters outnumber Arabic or explicit `'ltr'`; fallback `'rtl'` for empty/Arabic strings).
- In `src/types/curriculum.ts`, add optional `dir?: 'rtl' | 'ltr' | 'auto'` cleanly across `HeroBannerTileData`, `RichTextTileData` (plus `'poetry'` variant), `DataTableTileData`, `AccordionTileData`, `TabsTileData`, `ChecklistTileData`, `FlashcardsTileData`, `SortingBucketsTileData`, `MatchingPairsTileData`, `McqQuestionTileData`, `ShortAnswerTileData` (+ `localExactMode`, `minWordCount`), `WorkedExampleTileData`, `OrderFlowBuilderTileData`, `SpotBugBaseTileData`, `MediaPlayerTileData` (+ `captionLang`, `captionLabel`), and `QuestionRubric` (+ `gradingPolicy`), keeping `ExamQuestion` (`src/types/curriculum.ts`) optionally supporting `dir?: 'rtl' | 'ltr' | 'auto'`.
- In `FormulaText.tsx` (`InlineFormulaText` and `FormulaText`), accept optional `dir?: 'rtl' | 'ltr' | 'auto'` applying `dir={resolvedDir}` + `unicodeBidi: 'isolate'`; for multi-line blocks under `dir="auto"`, inspect each paragraph independently cleanly.
- In `ContentTiles.tsx` (`RichTextTileView`, `DataTableTileView`, `AccordionTileView`, `TabsTileView`, `ChecklistTileView`, `FlashcardsTileView`, `MediaPlayerTileView`), `InteractiveTiles.tsx` (`McqQuestionTileView`, `ShortAnswerTileView`, `SortingBucketsTileView`, `MatchingPairsTileView`), `HeroBannerTileView`, `WorkedExampleTileView`, `ReviewClient.tsx`, and `ExamClient.tsx`, honor `dir` / `resolveTextDir` (`dir="ltr" text-left` for English text and textareas, while keeping RTL chrome headers/buttons RTL!), implement `poetry` hemistich grid for `∴` lines, and read `captionLang`/`captionLabel` in `<track>`.

- [ ] **Step 4: Run Vitest on BiDi tests + existing tile/screen tests**

Run: `npx vitest run src/components/mindsmith/__tests__/LanguageBidiTiles.test.tsx src/components/mindsmith/__tests__/MindsmithTiles.test.tsx src/components/math/__tests__/FormulaText.test.tsx src/app/__tests__/assessmentScreens.test.tsx`
Expected: PASS cleanly.

- [ ] **Step 5: Commit Task 1**

```powershell
git add src/lib/bidi.ts src/types/curriculum.ts src/components/ src/app/_components/ReviewClient.tsx src/app/_components/ExamClient.tsx
git commit -m "feat(m0): add BiDi LTR/RTL support, poetry verse view, and captionLang tracks"
```

---

### Task 2: Extend Local & Server Grading Engine (`localExactMode`, `minWordCount`, `gradingPolicy`, Essay Prompts, `2500` Char Limit)

**Files:**
- Modify: `src/lib/grading/types.ts`
- Modify: `src/lib/grading/localFallback.ts`
- Modify: `src/lib/grading/providers.ts`
- Modify: `src/lib/grading/rubrics.ts`
- Modify: `src/lib/grading/index.ts`
- Modify: `src/app/api/grade/route.ts`
- Test: `src/app/api/__tests__/gradeApi.test.ts`
- Create: `src/lib/grading/__tests__/languageGrading.test.ts`

**Interfaces:**
- Consumes: `LocalExactMode` / `GradingPolicy` from `src/types/curriculum.ts`
- Produces:
  - Updated `GRADE_MAX_ANSWER_LENGTH = 2500`
  - `normalizeArabicSpelling(raw: string): string` & `normalizeArabicHarakat(raw: string): string` & `normalizeEnglishText(raw: string): string`
  - Updated `evaluateShortAnswerLocally(input: LocalEvaluationInput): GradeResponse` handling `'default' | 'arabicSpelling' | 'arabicHarakat' | 'english' | 'essayStructure'`
  - Exported `evaluateStrictRubricLocally(rubric: QuestionRubric, answer: string): GradeResponse | null` (shared between `route.ts` and `ShortAnswerTileView` for strict parity!)

- [ ] **Step 1: Write failing tests covering all 4 grading modes and the 2500-char limit**

Create `src/lib/grading/__tests__/languageGrading.test.ts` + add assertions in `src/app/api/__tests__/gradeApi.test.ts`:
- `arabicSpelling`: `'هدى'` matches `'هدى'` (`correct`), rejects `'هدا'` (`incorrect`); `'أكرم'` rejects `'اكرم'`; `'تبدأ'` rejects `'تبدء'`.
- `arabicHarakat`: `'مُحْسِن'` matches `'مُحْسِن'` and rejects `'مُحْسَن'`!
- `english`: `"I've lived in Cairo since 2017."` matches `"I have lived in Cairo since 2017"` (contraction + case normalization) cleanly.
- `essayStructure`: with `minWordCount: 90` and `localKeywords: ['identity', 'values', 'confident']`, a 95-word paragraph matching keywords gets `correct`; a 30-word answer missing keywords gets `partial`/`incorrect` with constructive length/keyword guidance instead of flat `0.5`.
- `/api/grade` with `2,100`-char diacritized Arabic essay succeeds (`200` mocked provider, not clipped mid-essay), while `2,501`-char answer returns `400`.
- `/api/grade` on a `gradingPolicy: 'strictSpelling'` rubric returns deterministic local evaluation (`'هدا'` -> `incorrect`) without invoking `fetch`!

- [ ] **Step 2: Run grading tests to verify failure**

Run: `npx vitest run src/lib/grading/__tests__/languageGrading.test.ts src/app/api/__tests__/gradeApi.test.ts`
Expected: FAIL on missing modes, old `1500` limit, and LLM fallback missing.

- [ ] **Step 3: Implement `types.ts`, `localFallback.ts`, `providers.ts`, and `route.ts`**

- In `src/lib/grading/types.ts`, set `GRADE_MAX_ANSWER_LENGTH = 2500` (`GRADE_MAX_BODY_BYTES` stays `8 * 1024`).
- In `src/lib/grading/localFallback.ts`, add `localExactMode` and `minWordCount` to `LocalEvaluationInput`; implement `normalizeArabicSpelling`, `normalizeArabicHarakat`, `normalizeEnglishText` (contraction expansions sorted cleanly, lowercase, punctuation strip), and `essayStructure` (counts words vs `minWordCount` and blends structural completeness + keyword match); export `evaluateStrictRubricLocally(rubric, answer)` so client and server execute the identical rule.
- In `src/lib/grading/providers.ts`: add `'prep3-term1-arabic': 'اللغة العربية'` and `'prep3-term1-english': 'اللغة الإنجليزية'` to `SUBJECT_LABEL_BY_COURSE_ID`; align `sanitizeLearnerAnswerForPrompt` slice to `GRADE_MAX_ANSWER_LENGTH` (`2500`); branch `buildPrompts(rubric, answer)` on `rubric.gradingPolicy` (`'englishGrammar'` checks exact English tense/structure with Arabic encouragement; `'essay'` evaluates structure/vocabulary/cohesion for Arabic persuasive/journalistic reports or English compositions while keeping concise Arabic `feedback`).
- In `src/app/api/grade/route.ts`, short-circuit cleanly via `evaluateStrictRubricLocally` whenever `rubric.gradingPolicy === 'strictSpelling' || rubric.gradingPolicy === 'strictHarakat'`.

- [ ] **Step 4: Run all API and grading unit tests**

Run: `npx vitest run src/lib/grading/__tests__/languageGrading.test.ts src/app/api/__tests__/gradeApi.test.ts src/app/api/__tests__/apiHardening.test.ts src/app/api/__tests__/gradeSanitizationRegression.test.ts`
Expected: PASS cleanly.

- [ ] **Step 5: Commit Task 2**

```powershell
git add src/lib/grading/ src/app/api/grade/ src/app/api/__tests__/
git commit -m "feat(m0): add deterministic Arabic spelling/harakat, English, and essay grading"
```

---

### Task 3: Wire Client Determinism & Graded Essay Draft Persistence in `ShortAnswerTileView`

**Files:**
- Modify: `src/components/mindsmith/InteractiveTiles.tsx`
- Modify: `src/components/mindsmith/__tests__/LanguageBidiTiles.test.tsx` (or `MindsmithTiles.test.tsx`)

**Interfaces:**
- Consumes: `evaluateShortAnswerLocally`, `ShortAnswerTileData` (`localExactMode`, `minWordCount`, `reflectionKey`, `questionId`), `saveReflectionResponse`, `getReflectionResponse`

- [ ] **Step 1: Write failing test for graded draft persistence & strict client-side short-circuit**

Verify in RTL test:
- A `shortAnswer` tile with `questionId`, `reflectionKey`, `minWordCount: 5`, and `localExactMode: 'essayStructure'` loads & persists drafts via IndexedDB even though `ungraded` is `false`.
- A `shortAnswer` tile with `questionId` and `localExactMode: 'arabicSpelling'` evaluates immediately via `evaluateShortAnswerLocally` without calling `fetch('/api/grade')`, even when `navigator.onLine === true`.
- A `shortAnswer` tile with `dir: 'ltr'` renders `<textarea dir="ltr" className="... text-left">` and LTR `quickChips`.

- [ ] **Step 2: Run test to verify failure**

Run: `npx vitest run src/components/mindsmith/__tests__/LanguageBidiTiles.test.tsx`
Expected: FAIL on draft load/save and `fetch` bypass.

- [ ] **Step 3: Update `ShortAnswerTileView` in `InteractiveTiles.tsx`**

- Restore saved text whenever `data.reflectionKey` exists (drop `!data.ungraded` guard on load/save; trigger `void saveReflectionResponse(data.reflectionKey, trimmed)` cleanly on submit as well as Save button / debounced change if helpful).
- When `data.localExactMode === 'arabicSpelling' || data.localExactMode === 'arabicHarakat'`, grade synchronously via `runLocalFallback` without hitting `/api/grade`.
- Pass `localExactMode: data.localExactMode` and `minWordCount: data.minWordCount` into `evaluateShortAnswerLocally`.
- Apply resolved `dir` (`dir={resolvedDir}`) to prompt, `quickChips`, `textarea`, and feedback box safely.

- [ ] **Step 4: Run component tests**

Run: `npx vitest run src/components/mindsmith/__tests__/LanguageBidiTiles.test.tsx src/components/mindsmith/__tests__/MindsmithTiles.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit Task 3**

```powershell
git add src/components/mindsmith/InteractiveTiles.tsx src/components/mindsmith/__tests__/LanguageBidiTiles.test.tsx
git commit -m "feat(m0): persist graded essay drafts and enforce local determinism for strict spelling"
```

---

### Task 4: Scale `public/sw.js` (`v24`), Scaffold Catalog Stubs & Update Contract Tests

**Files:**
- Modify: `public/sw.js`
- Verify via `rg -n "CourseSubjectId" src/`: any map/switch missing `'arabic' | 'english'` (currently `MindsmithLibrarySidebar.tsx` handles them; check `LibraryClient`, `ProgressClient`, `ExamClient`, `ReviewClient`)
- Modify: `src/lib/storage/__tests__/swCache.test.ts`
- Modify: `src/content/__tests__/curriculum.test.ts`

**Interfaces:**
- Produces: Clean SW limits (`PAGES_CACHE = 'zaty-pages-v24'`, `MAX_PAGES_CACHE_ENTRIES = 260`, `MAX_MEDIA_CACHE_ENTRIES = 500`, `MAX_MEDIA_CACHE_BYTES = 900 * 1024 * 1024`), subject manifests ready for M1–M9 activation (`coming_soon` in M0 until populated, or populated progressively per stacked PR so `COURSE_CATALOG` stays truthful at every commit!).

- [ ] **Step 1: Update failing expectation in `swCache.test.ts` & add limit test**

- Update `PAGES_CACHE = 'zaty-pages-v24'` in `swCache.test.ts` and add a test verifying `MAX_PAGES_CACHE_ENTRIES = 260`, `MAX_MEDIA_CACHE_ENTRIES = 500`, and `900 MB` media LRU eviction behaves cleanly.

- [ ] **Step 2: Run `swCache.test.ts` to verify failure**

Run: `npx vitest run src/lib/storage/__tests__/swCache.test.ts`
Expected: FAIL against `'zaty-pages-v23'`.

- [ ] **Step 3: Update `public/sw.js` (`v24`, `260`/`500`/`900 MB`, keep `PRECACHE_URLS` bounded) & verify Arabic/English icon/label coverage across UI**

- Update `PAGES_CACHE`, `MAX_PAGES_CACHE_ENTRIES`, `MAX_MEDIA_CACHE_ENTRIES`, `MAX_MEDIA_CACHE_BYTES` in `public/sw.js`.
- Verify every component handling `CourseSubjectId` (`LibraryClient`, `ProgressClient`, `ExamClient`, `ReviewClient`, `MindsmithLibrarySidebar`) handles `'arabic'` & `'english'` cleanly. Keep `prep3-term1-arabic` & `prep3-term1-english` out of `available` until M1–M9 populate real packs (or add `'coming_soon'` manifests in `COURSE_CATALOG` if helper guards allow — verify `coreScreens.test.tsx` & `curriculum.test.ts` stay 100% green!).

- [ ] **Step 4: Run full Vitest + `tsc --noEmit`**

Run: `npx tsc --noEmit && npx vitest run`
Expected: `0` TypeScript errors, all existing suites + new M0 tests pass!

- [ ] **Step 5: Commit Task 4 (`M0` PR checkpoint)**

```powershell
git add public/sw.js src/lib/storage/__tests__/swCache.test.ts
git commit -m "chore(m0): upgrade service worker cache limits to zaty-pages-v24 for Arabic and English"
```

---

## Milestones M1–M3: Arabic Language (`prep3-term1-arabic`)

> **Content Rules for Tasks 5–7:** Verify every poem verse, diacritic, `كلماتي الجديدة` entry, grammar weight, spelling rule, listening comprehension item, and writing model directly against [arabic-prep3-t1-map.md](file:///c:/Users/Osama/Desktop/SL/docs/sources/arabic-prep3-t1-map.md) + rendered PNGs. Each `u{k}-examBank.ts` contains **30** unique questions covering Reading/Listening comprehension, Vocabulary, Grammar, Spelling, Poetry/Rhetoric, and Writing structure. Adapt `طالب/طلاب/تلميذ` in prose drills to `متعلم/متعلمين`. Media placeholders point cleanly to R2/public `/media/arabic/u{k}/...` paths verified in M10 (`text` fallback until M10 uploads MP3/MP4/PNG, or add `mediaAssets` accurately in M10 / `UnitPack` as done in Social Studies).

### Task 5: Build Arabic Unit 1 (`قِيَمٌ تَحْمِي شَبَابَنَا` — Pre-Unit Foundation + Lessons 1–4 + Flashcards + 30 Exam Items)

**Files:**
- Create: `src/content/prep3-term1-arabic/u1-lesson1.ts` (`ar-p3t1-u1-l1`: تأسيس المراجعة العامة ص 7–13 + نص استماع `آداب التعامل مع الوالدين` ص 15–19 & نص ص 149–150)
- Create: `src/content/prep3-term1-arabic/u1-lesson2.ts` (`ar-p3t1-u1-l2`: `أغلى من الذهب` ص 20–35 + `اسم الفاعل` + `الألف اللينة` + `النص الإقناعي` [Essay Rubric])
- Create: `src/content/prep3-term1-arabic/u1-lesson3.ts` (`ar-p3t1-u1-l3`: `الصداقة` لشوقي ضيف ص 36–48 + `اسم المفعول` [أجوف/ناقص/التفريق بالسياق] + تطبيقات الألف اللينة والإقناعي [Essay Rubric])
- Create: `src/content/prep3-term1-arabic/u1-lesson4.ts` (`ar-p3t1-u1-l4`: نص شعري `تحية للشباب` لأحمد شوقي ٧ أبيات بوضع `poetry` + الجماليات + استماع تقييم الوحدة ص 155 + الحصاد)
- Create: `src/content/prep3-term1-arabic/u1-flashcards.ts` (`>= 35` بطاقة تغطي جميع `كلماتي الجديدة` في الدروس ٢–٤)
- Create: `src/content/prep3-term1-arabic/u1-examBank.ts` (`UNIT1_ARABIC_EXAM_BANK` — 30 سؤالًا)
- Create: `src/content/prep3-term1-arabic/unit1.ts` (exports `UNIT1_ARABIC_PACK` & provisional `ARABIC_PREP3_TERM1_PACK`)
- Test: `src/content/__tests__/arabicCurriculum.test.ts`

**Interfaces:**
- Produces: `UNIT1_ARABIC_PACK`, `ALL_ARABIC_U1_FLASHCARDS`, `UNIT1_ARABIC_EXAM_BANK`, U1 Rubrics (`gradingPolicy: 'strictSpelling' | 'strictHarakat' | 'essay' | 'semantic'`)

- [ ] **Step 1: Write failing test assertions in `src/content/__tests__/arabicCurriculum.test.ts`**

Assert:
- `ar-p3t1-u1` has 4 lessons (`ar-p3t1-u1-l1..l4`) passing `validateCoursePack`.
- Known-to-Unknown order: General Review foundation (`الفعل اللازم والمتعدي` / `المجرد والمزيد` / `الصحيح والمعتل`) appears before `اسم الفاعل` (`L2`) and `اسم المفعول` (`L3`).
- Verbatim checks: `محمد رشوان` (`١٩٨٤م`), `١٩٨٥م`, `شوقي ضيف`, all 7 verses of `تحية للشباب` with `∴`, all 35 vocab entries, `30` unique `UNIT1_ARABIC_EXAM_BANK` items, ZERO `BANNED_TERM_RE` hits.

- [ ] **Step 2: Run test to verify failure**

Run: `npx vitest run src/content/__tests__/arabicCurriculum.test.ts`
Expected: FAIL (`UNIT1_ARABIC_PACK` missing).

- [ ] **Step 3: Author `u1-lesson1..4.ts`, `u1-flashcards.ts`, `u1-examBank.ts`, `unit1.ts` with Worked-Example Fading (`richText -> workedExample -> orderFlowBuilder/spotBug -> shortAnswer/mcqQuestion`) and register rubrics cleanly**

- Use `localExactMode: 'arabicSpelling'` + `gradingPolicy: 'strictSpelling'` on all `الألف اللينة` spelling checks (`دعا`, `هدى`, `سجايا`, `يحيى`, `يحيا`, `إلى`, `على`, `موسى`).
- Use `localExactMode: 'essayStructure'` + `gradingPolicy: 'essay'` + `reflectionKey` + `minWordCount: 150` + accompanying `checklist` for `كتابة نص إقناعي` tasks (`170–200` words).

- [ ] **Step 4: Run `arabicCurriculum.test.ts` & `npx tsc --noEmit`**

Run: `npx tsc --noEmit && npx vitest run src/content/__tests__/arabicCurriculum.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit Task 5**

```powershell
git add src/content/prep3-term1-arabic/ src/content/__tests__/arabicCurriculum.test.ts
git commit -m "feat(arabic-u1): add Unit 1 (Qiyam Tahmi Shababana) lessons, flashcards, rubrics, and 30 exam items"
```

---

### Task 6: Build Arabic Unit 2 (`نَحْوُ تَفْكِيرٍ سَلِيمٍ` — Lessons 1–4 + Flashcards + 30 Exam Items)

**Files:**
- Create: `src/content/prep3-term1-arabic/u2-lesson1.ts` (`ar-p3t1-u2-l1`: `ثمرة القراءة` + وهم المعرفة ص 60–62 & 151–152)
- Create: `src/content/prep3-term1-arabic/u2-lesson2.ts` (`ar-p3t1-u2-l2`: `أفضل النعم` + `صيغ المبالغة` [الأوزان الخمسة + مِعوان] + `كتابة الهمزة في بداية الكلمة ووسطها` + `التقرير الصحفي` [Essay Rubric])
- Create: `src/content/prep3-term1-arabic/u2-lesson3.ts` (`ar-p3t1-u2-l3`: `خير جليس` للدكتور أحمد زكي + `اسم المكان` [`مَفْعِل / مَفْعَل` + غير الثلاثي] + تطبيقات الهمزة والتقرير الصحفي `حين تزهر الرمال`)
- Create: `src/content/prep3-term1-arabic/u2-lesson4.ts` (`ar-p3t1-u2-l4`: نص شعري `تاج الفضائل` للإمام علي رضي الله عنه ٦ أبيات + تقييم الوحدة ص 155 + الحصاد ص 104)
- Create: `src/content/prep3-term1-arabic/u2-flashcards.ts`, `src/content/prep3-term1-arabic/u2-examBank.ts`, `src/content/prep3-term1-arabic/unit2.ts`
- Modify: `src/content/__tests__/arabicCurriculum.test.ts`

- [ ] **Step 1: Extend `arabicCurriculum.test.ts` with Unit 2 assertions (`صيغ المبالغة`, `الهمزة المتوسطة`, `اسم المكان`, all 6 verses of `تاج الفضائل`, `رضي الله عنه`, `30` U2 exam items, ZERO banned terms)**
- [ ] **Step 2: Run test to verify failure** — `npx vitest run src/content/__tests__/arabicCurriculum.test.ts`
- [ ] **Step 3: Author Unit 2 files cleanly using verified map & `ar_p71, 73, 74, 87, 88, 96, 97` PNG checks**
- [ ] **Step 4: Run `npx tsc --noEmit && npx vitest run src/content/__tests__/arabicCurriculum.test.ts`** -> Expected: PASS.
- [ ] **Step 5: Commit Task 6** (`git commit -m "feat(arabic-u2): add Unit 2 (Nahw Tafkir Salim) with Mubalagha, Hamza, and Ism Makan"`)

---

### Task 7: Build Arabic Unit 3 (`أَنَا وَالْمُسْتَقْبَلُ` — Lessons 1–4 + Catalog Registration + Full Arabic Activation)

**Files:**
- Create: `src/content/prep3-term1-arabic/u3-lesson1.ts` (`ar-p3t1-u3-l1`: `بناء المستقبل في عصر الآلة` ص 106–109 & 153–154)
- Create: `src/content/prep3-term1-arabic/u3-lesson2.ts` (`ar-p3t1-u3-l2`: `حِرْفَتُكَ بَيْنَ يَدَيْكَ` + ابن خلدون وإديسون + `اسم الزمان` + `الهمزة المتطرفة` + تطبيقات النص الإقناعي)
- Create: `src/content/prep3-term1-arabic/u3-lesson3.ts` (`ar-p3t1-u3-l3`: `مستقبل مصر في الزراعة` ٢٠٢٢م / ٤٫٥ مليون فدان + `اسم الآلة` [قياسي قديم/حديث + جامد] + تطبيقات الهمزة المتطرفة والتقرير الصحفي)
- Create: `src/content/prep3-term1-arabic/u3-lesson4.ts` (`ar-p3t1-u3-l4`: نص شعري `اصنع بيدك مجدك` لمعروف الرصافي ٨ أبيات + تقييم الوحدة ص 156 + الحصاد)
- Create: `src/content/prep3-term1-arabic/u3-flashcards.ts`, `src/content/prep3-term1-arabic/u3-examBank.ts`, `src/content/prep3-term1-arabic/unit3.ts`, `src/content/prep3-term1-arabic/index.ts`
- Modify: `src/content/catalog.ts`, `src/content/index.ts`, `src/lib/grading/rubrics.ts`, `src/content/__tests__/curriculum.test.ts`, `src/content/__tests__/arabicCurriculum.test.ts`

- [ ] **Step 1: Update tests asserting complete 3-unit / 12-lesson / 90-exam-item `prep3-term1-arabic` catalog entry, chain `u1-l1..u3-l4`, `حِرْفَتُكَ بَيْنَ يَدَيْكَ`, `اسم الزمان`, `الهمزة المتطرفة`, `اسم الآلة`, and all 8 verses of الرصافي**
- [ ] **Step 2: Run tests to confirm failure** — `npx vitest run src/content/__tests__/arabicCurriculum.test.ts src/content/__tests__/curriculum.test.ts`
- [ ] **Step 3: Author Unit 3 files & wire `prep3-term1-arabic` live into `COURSE_CATALOG`, `src/content/index.ts`, and `COURSE_RUBRICS`**
- [ ] **Step 4: Run full Vitest + `npx tsc --noEmit` across repo** — verify zero regressions in Science/ICT/Social/Math + full Arabic passing!
- [ ] **Step 5: Commit Task 7 (`M1–M3` Arabic PR checkpoint)** (`git commit -m "feat(arabic): complete Unit 3 and activate prep3-term1-arabic course bundle"`)

---

## Milestones M4–M9: English Language (`prep3-term1-english`)

> **Content Rules for Tasks 8–13:** Verify every reading text, dialog, Tip box, Story Ch. 1–6, Role-Play (`Learner A / Learner B`), Writing rubric, `Audioscript`, `Review 1–2`, and `Glossary` definition directly against [english-prep3-t1-map.md](file:///c:/Users/Osama/Desktop/SL/docs/sources/english-prep3-t1-map.md). Apply `dir: 'ltr'` cleanly to English reading passages, dialogues, grammar boxes, vocabulary MCQs, matching exercises, and writing textareas while keeping Arabic scaffold headings/rubrics RTL! Pair each grammar item with `'englishGrammar'` and each `90–110`-word writing task with `localExactMode: 'essayStructure'`, `gradingPolicy: 'essay'`, `reflectionKey`, `minWordCount: 85`, and a self-check `checklist`. Split large lessons cleanly if helpful; export every unit cleanly.

### Task 8: Build English Unit 1 (`Start Smart` + Unit 1 `Personal Identity` — 7 Lessons + Vocabulary + 30 Exam Items)

**Files:**
- Create: `src/content/prep3-term1-english/u1-startSmart.ts` (`en-p3t1-start-l1`: Dialog Laila & Hany, *Sahara Desert* passage, 14 diagnostic grammar/vocab items, 90-word `"Your school"` essay)
- Create: `src/content/prep3-term1-english/u1-lessons.ts` (cleanly split if needed into `u1-l1-3.ts` + `u1-l4-6.ts`: *Beyond My Looks*, *Self-Discovery* [Leila + Dr. Magdi Yacoub + Present Perfect Active/Passive & `since`/`for`], *The Mirror Moment*, *Story Ch. 1 A New Challenge*, *Let's Talk* Hala & Omar + Mariam & Salma, *This Is Me* 110-word Descriptive Paragraph + Assessment Corner)
- Create: `src/content/prep3-term1-english/u1-flashcards.ts` (Unit 1 + Start Smart words matching `Glossary` definitions)
- Create: `src/content/prep3-term1-english/u1-examBank.ts` (`UNIT1_ENGLISH_EXAM_BANK` — 30 items)
- Create: `src/content/prep3-term1-english/unit1.ts`
- Test: `src/content/__tests__/englishCurriculum.test.ts`

- [ ] **Step 1: Write failing Unit 1 + Start Smart tests in `englishCurriculum.test.ts`** (7 lessons `en-p3t1-start-l1`, `en-p3t1-u1-l1..l6`, Present Perfect Active/Passive, Dr. Magdi Yacoub `1935`, Story Ch. 1 Zeina & Nancy, Descriptive Paragraph rubric, 30 exam items, `dir: 'ltr'` coverage, ZERO Arabic banned terms)
- [ ] **Step 2: Run test to verify failure** — `npx vitest run src/content/__tests__/englishCurriculum.test.ts`
- [ ] **Step 3: Author Unit 1 modules + register Unit 1 rubrics cleanly**
- [ ] **Step 4: Run tests + typecheck** — `npx tsc --noEmit && npx vitest run src/content/__tests__/englishCurriculum.test.ts`
- [ ] **Step 5: Commit Task 8**

---

### Task 9: Build English Unit 2 (`Communication with Family and Friends` — 6 Lessons + 30 Exam Items)

**Files:**
- Create: `src/content/prep3-term1-english/u2-l1-3.ts`, `u2-l4-6.ts` (`Stay Connected`, *Mariam* listening & Third Conditional, *The Silent Dinner*, *Story Ch. 2* Ms. Hoda/Nancy/Noha/Amal/Sarah, *Let's Talk* Mona & Naglaa, *Staying Close* Opinion Paragraph + Assessment Corner)
- Create: `src/content/prep3-term1-english/u2-flashcards.ts`, `u2-examBank.ts`, `unit2.ts`
- Modify: `src/content/__tests__/englishCurriculum.test.ts`

- [ ] **Step 1: Add Unit 2 assertions (`Third Conditional`, `siblings/awkward/reconnect`, Story Ch. 2 characters, `Opinion Paragraph`, 30 exam items) to `englishCurriculum.test.ts`**
- [ ] **Step 2: Run test to confirm failure**
- [ ] **Step 3: Author Unit 2 files & rubrics cleanly**
- [ ] **Step 4: Run `npx tsc --noEmit && npx vitest run src/content/__tests__/englishCurriculum.test.ts`** -> PASS
- [ ] **Step 5: Commit Task 9**

---

### Task 10: Build English Unit 3 (`Artificial Intelligence` + `Review 1` — 7 Lessons + 30 Exam Items)

**Files:**
- Create: `src/content/prep3-term1-english/u3-l1-3.ts`, `u3-l4-6.ts`, `u3-review1.ts` (L1–L6 incl. Adham/Lina + Future Technology audioscripts, Future Simple Passive `will be + p.p.`, *A Robot Teacher* Sara & Nader, Story Ch. 3 donations/rain, *Let's Talk* Eman & Ali Fluency vs Accuracy, *Smart Robots* Email to Sandy; + `en-p3t1-rev1-l1`: Review 1 complete w/ *"Egypt – Where the Past Meets the Future"* listening & Units 1–3/Ch. 1–3 consolidation)
- Create: `src/content/prep3-term1-english/u3-flashcards.ts`, `u3-examBank.ts`, `unit3.ts`
- Modify: `src/content/__tests__/englishCurriculum.test.ts`

- [ ] **Step 1: Add Unit 3 + Review 1 assertions (7 lessons `u3-l1..l6` + `rev1-l1`, `Future Simple Passive`, Email rubric, Review 1 listening, 30 exam items) & check visually audited U3L6 Assessment Corner `.....` gaps (`en_p54.png`)**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Author Unit 3 + Review 1 & rubrics cleanly**
- [ ] **Step 4: Run `npx tsc --noEmit && npx vitest run src/content/__tests__/englishCurriculum.test.ts`** -> PASS
- [ ] **Step 5: Commit Task 10**

---

### Task 11: Build English Unit 4 (`Screen Time` — 6 Lessons + 30 Exam Items)

**Files:**
- Create: `src/content/prep3-term1-english/u4-l1-3.ts`, `u4-l4-6.ts`, `u4-flashcards.ts`, `u4-examBank.ts`, `unit4.ts` (`Screen Time` <=2 hrs entertainment, *Egypt's Smart Future* New Administrative Capital/Monorail/Green River + Modal Verbs `must/should/can't` & Contrast Connectors `While/Although/Even though`, *Balancing Screen Time*, Story Ch. 4 `eco-friendly methods/natural fertilizers`, *Let's Talk* Mother & Son / Nader & Gamal, *Small Change* Blog Post about Grand Egyptian Museum + Assessment Corner)
- Modify: `src/content/__tests__/englishCurriculum.test.ts`

- [ ] **Step 1–5 (strict TDD cycle):** Write assertions -> fail -> author Unit 4 -> pass `typecheck` & `englishCurriculum.test.ts` -> commit.

---

### Task 12: Build English Unit 5 (`Design Thinking` — 6 Lessons + 30 Exam Items)

**Files:**
- Create: `src/content/prep3-term1-english/u5-l1-3.ts`, `u5-l4-6.ts`, `u5-flashcards.ts`, `u5-examBank.ts`, `unit5.ts` (`Think Like a Designer`, *Dream It, Build It* Sarah's 5-day Design Sprint + Sequence Adverbs + Imperatives, *See through Their Eyes* Omar/Karim *Welcome Buddy*, Story Ch. 5 *The Impact of Growth*, *Let's Talk* Amir & Magdy / Layla & Omar, *Try, Learn, and Improve* Design Process Review + visually verified Assessment Corner `en_p84.png`)
- Modify: `src/content/__tests__/englishCurriculum.test.ts`

- [ ] **Step 1–5 (strict TDD cycle):** Write assertions -> fail -> author Unit 5 -> pass `typecheck` & `englishCurriculum.test.ts` -> commit.

---

### Task 13: Build English Unit 6 (`Why Do We Like Stories?` + `Review 2` — 7 Lessons + Full 125-Word Glossary Coverage + Catalog Activation)

**Files:**
- Create: `src/content/prep3-term1-english/u6-l1-3.ts`, `u6-l4-6.ts`, `u6-review2.ts`, `u6-flashcards.ts` (ensuring ALL 125 Glossary entries across U1–U6 have exact English official definitions!), `u6-examBank.ts`, `unit6.ts`, `index.ts`
- Modify: `src/content/catalog.ts`, `src/content/index.ts`, `src/lib/grading/rubrics.ts`, `src/content/__tests__/curriculum.test.ts`, `src/content/__tests__/englishCurriculum.test.ts`

- [ ] **Step 1: Extend tests asserting complete 6-unit / 39-lesson / 180-exam-item `prep3-term1-english` catalog entry, chain `start-l1..rev2-l1`, ALL `125` Glossary words covered across U1–U6 flashcards, Story Ch. 6 + *"The Clever Fox"* + *"The Dog and his Shadow"* (`en_p97.png`) + Review 2 Sarah & Ahmed schedules (`en_p101.png`), `Reported Speech`, and `curriculum.test.ts` 6-course registry match**
- [ ] **Step 2: Run tests to confirm failure**
- [ ] **Step 3: Author Unit 6 + Review 2 + wire `prep3-term1-english` live into `COURSE_CATALOG`, `src/content/index.ts`, and `COURSE_RUBRICS`**
- [ ] **Step 4: Run `npx tsc --noEmit && npx vitest run`** — verify ALL Vitest suites across all 6 subjects pass `0` failures!
- [ ] **Step 5: Commit Task 13 (`M4–M9` English PR checkpoint)**

---

## Milestone M10: Verbatim Audio (`20`), NLM Unit Videos (`9`) & Infographics, R2 Upload, E2E & Deploy

### Task 14: Produce & Verify Verbatim Audio (`edge-tts` + `.vtt`), NLM Explainer Videos (`9`) & Lesson Infographics/Covers, Upload to R2 & Wire `mediaAssets`

**Files:**
- Create under `public/media/arabic/u{1..3}/` & `public/media/english/u{1..6}/`:
  - `20` verbatim `MP3` + `WEBVTT` files (`6` Arabic listening texts + `3` Arabic poems + `11` English `Audioscripts`) via Python `edge-tts` (`ar-EG-*`, `ar-SA-*`, `en-GB-*`/`en-US-*` multi-voice) + `ffmpeg` (`64 kbps` mono MP3) + exact phrase timing `.vtt` + `ffprobe` actual `durationSec`
  - `9` compressed `Explainer Whiteboard` unit videos (`MP4` + synced `.vtt` via `nlm` Studio: `3` Arabic units in Arabic; `6` English units in **100% English immersion** with `captionLang: 'en'`)
  - Covers & Lesson Infographics (`nlm` Studio infographics + inspected visually via `read_file` for zero spelling/diacritic/RTL corruption)
- Modify: `src/content/prep3-term1-arabic/*.ts` & `src/content/prep3-term1-english/*.ts` (`mediaPlayer` `src`, `vttSrc`, `durationSec`, `captionLang`, `captionLabel`, `poster`, `mediaAssets` arrays)
- Modify: `public/sw.js` (update `PRECACHE_URLS` cleanly with core entry routes for Arabic & English without breaching cache limits)

- [ ] **Step 1: Verify `edge-tts` installation & generate verbatim Arabic/English audio + VTT batch, aurally spot-check + `ffprobe` durations**
- [ ] **Step 2: Create NLM notebooks cleanly per unit (respecting `nlm-skill`), generate `9` unit Explainer Whiteboard videos + infographics, inspect visuals via `read_file`, watch/transcribe videos for accurate `.vtt`, and compress with `ffmpeg`**
- [ ] **Step 3: Wire exact `mediaAssets`, `src`, `vttSrc`, `durationSec`, `captionLang: 'en'` (English) / `'ar'` (Arabic), and `PRECACHE_URLS` routes**
- [ ] **Step 4: Upload all new Arabic/English media assets cleanly to R2 `zaty-media` via `npx wrangler r2 object put --remote` and verify `HTTP 200` + `Range 206` headers + run media invariant tests**
- [ ] **Step 5: Commit Task 14 (without bloated scratch binaries, code & VTT/media references cleanly committed)**

---

### Task 15: Multi-Subject E2E Suite, Full Verification Gate, Live Cloudflare Deployment & Browser QA

**Files:**
- Modify: `e2e/tier1/fg1-catalog-routes.e2e.test.tsx` (add `prep3-term1-arabic` & `prep3-term1-english` rendering + course switching checks)
- Modify: `e2e/tier1/fg5-sw-media.e2e.test.tsx` (verify `zaty-pages-v24` Arabic & English precached routes + Range 206 media streaming)
- Modify: `e2e/tier1/fg8-pedagogy-assets.e2e.test.ts` (verify Arabic/English pedagogy, `COURSE_RUBRICS` parity, zero banned terms, and R2 media URL resolution)
- Create/Update: `e2e/tier1/fg7-arabic-english-grading.e2e.test.ts` (or extend `fg7` if present — inspect `e2e/tier1/` before naming exact file!)

- [ ] **Step 1: Update E2E tests covering Arabic (`12` lessons) & English (`39` lessons), LTR/BiDi, poetry verses, strict spelling/harakat, essay `/api/grade`, and `v24` SW caching**
- [ ] **Step 2: Run full project gate (`npx tsc --noEmit`, `npx vitest run`, full E2E suite, `npm run build` / build script)**
- [ ] **Step 3: Push stacked PR -> wait/verify GitHub CI & reviews -> merge cleanly to `main` -> deploy live (`npm run deploy:vinext`)**
- [ ] **Step 4: Run live Browser QA via `browser` subagent on `https://zaty.zaty-learn.workers.dev/` checking course switcher, Arabic Poetry & Spelling drill, English BiDi reading/dialogue & Listening audio/MP4 video playback (`0` console errors)**
- [ ] **Step 5: Ask user permission before cleaning up any temporary NLM notebooks (preserving ICT Term 2 `0fb6c524-0f90-4e87-a8f1-878edfa17c5f` per `nlm-skill` Rule #4) & commit final E2E updates.**
