# ICT Prep 3 Term 1 — Unit 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and ship Unit 1 of `prep3-term1-ict` («الذكاء الاصطناعي ولغات البرمجة») as 5 textbook-aligned interactive Mindsmith `LessonPack`s covering 100% of the Ministry textbook's 203 assessment items (99 T/F, 99 MCQ, 5 practical activities), curated Unit Exam bank, flashcards, graded `shortAnswer` rubrics, and automated Skulpt + pedagogical contract verification, and activate `prep3-term1-ict` in the live course catalog.

**Architecture:** Modularize `src/content/prep3-term1-ict/` on the exact `prep3-term1-science` pattern (`lesson1.ts`–`lesson5.ts`, `flashcards.ts`, `examBank.ts`, `unit1.ts`) and register `ICT_PREP3_TERM1_PACK` in `src/content/index.ts`. An automated contract suite (`src/content/__tests__/ictCurriculum.test.ts`) executes every Python tile (`codeView`, `predictOutput`, fixed `spotBug`, `codeLab` solutions + checks) inside the real `public/workers/skulpt-worker.js` VM fixture, verifies cumulative `Known-to-Unknown` token gating per lesson, and audits 100% textbook exercise counts.

**Tech Stack:** TypeScript 5, Next.js 16 (App Router), React 19, Skulpt (`public/workers/skulpt-worker.js`), Vitest, React Testing Library, PyMuPDF (`fitz` for verbatim PDF extraction).

**Spec:** [2026-12-14-ict-unit1-design.md](../specs/2026-12-14-ict-unit1-design.md)

## Global Constraints

- Strictly enforce **Known-to-Unknown** (`AGENTS.md`): never use Python keywords, methods, indexing `[]`, membership `in`, or operators (`elif`, `while`, `len`, `.upper`, `.append`, `.remove`, `list`, `break`, `def`, `return`, `try`, `except`, `ValueError`, `ZeroDivisionError`) in `codeView`, `predictOutput`, `spotBug`, `codeLab` (`starterCode`, `solutionCode`, `quickChips`, `checks`) before their designated lesson/section; precede every `predictOutput` tile with a foundational mental-model card.
- Strictly enforce **Textbook Fidelity** (`AGENTS.md`): use exact Ministry textbook examples/questions (`ICT_ARABIC_Prp3_TR1.pdf`, pp. 4–63); NEVER require non-textbook methods (`isdigit`, `isupper`, `isalpha`, `isnumeric`) in core `codeLab` assertions (optional `Bonus Challenge` note only); ZERO fake Term 2 textbook citations.
- Strictly enforce **Worked-Example Fading** (`AGENTS.md`): progression `codeView` -> `predictOutput` -> `spotBug` -> `codeLab` (`mode: 'fillLine'` -> `mode: 'scaffolded'` -> `mode: 'freeRun'`).
- Use **«متعلم / متعلمين»** exclusively; ZERO occurrences of `طالب`, `الطلاب`, `طالبة`, `طالبات` across `src/` and `public/`.
- All IDs must be unique ASCII strings `<= 64` chars (`ict-p3t1-u1`, `ict-p3t1-u1-l1`..`l5`, `ict-p3t1-u1-l<n>-s<m>`, `ict-t-u1-l<n>-...`, `ict-q-l<n>-...`).
- Preserve discriminated `SpotBugTileData` invariants (`mode: 'code'` needs `code` + `bugLine`; `mode: 'steps'` needs `items` + `bugItemId`), `validateTrapDetectorData` (>= 1 trap), ZERO Safari-unsafe regex lookbehinds (`(?<=`, `(?<!`), and 100% `COURSE_RUBRICS` parity across all registered courses.
- Interactive-first scope: defer heavy binary PNG/MP3/MP4/VTT media files to a follow-up PR.

## Review Focus

1. Empty `coverImage` (`""`) on ICT lessons in `LibraryClient.tsx:477` rendering broken `<img src="">` elements when `prep3-term1-ict` goes live -> guarded in Task 1 with conditional Orchid visual card fallback + unit test checking zero `<img src="">` in DOM.
2. Cumulative `Known-to-Unknown` leakage (e.g., `elif` which never appears in Unit 1 PDF, or `in` membership / `[]` / `def` / `try` leaking into Lesson 1.1 or 1.2 `quickChips` or `codeView`) -> guarded per-lesson in Task 2 contract helper and verified across Tasks 3–7.
3. Non-textbook methods (`isdigit`, `isupper`) sneaking into Lesson 1.3 Password Strength Checker `codeLab.checks` -> asserted in Task 2/5 that core `checks` and `solutionCode` never require `isdigit`/`isupper`/`isalpha`.
4. Headless Skulpt execution failures (`input()` prompts with trailing text, multi-line `stdin`, floating division precision, `ValueError`/`ZeroDivisionError` behavior) -> guarded by executing every lesson's runnable tiles against real `public/workers/skulpt-worker.js` via `createRealSkulptWorkerConstructor` in Tasks 3–7.
5. Textbook coverage drift or `COURSE_RUBRICS` mismatch -> guarded by exact per-lesson T/F + MCQ + Practical source inventory assertions (`20+19+20+20+20 = 99` T/F, `20+20+19+20+20 = 99` MCQ, `5` practical activities = `203`) and multi-course `COURSE_RUBRICS` parity checks in Task 8.

## File Structure Map

- **Modify:** `src/app/_components/LibraryClient.tsx` — add graceful fallback cover banner when `coverSrc` is empty.
- **Create:** `src/content/__tests__/ictContractHelpers.ts` & `src/content/__tests__/ictCurriculum.test.ts` — Skulpt VM runner, cumulative token gate, textbook count audit.
- **Create:** `src/content/prep3-term1-ict/flashcards.ts` — `ICT_U1_L1_FLASHCARDS`..`ICT_U1_L5_FLASHCARDS`, `ALL_ICT_U1_FLASHCARDS`.
- **Create:** `src/content/prep3-term1-ict/examBank.ts` — `UNIT1_ICT_EXAM_BANK` (40 balanced `mcq`/`matching`/`sorting` items).
- **Create:** `src/content/prep3-term1-ict/lesson1.ts`..`lesson5.ts` — `ICT_LESSON_1`..`ICT_LESSON_5`.
- **Create:** `src/content/prep3-term1-ict/unit1.ts` — `UNIT1_ICT_PACK`, `ICT_PREP3_TERM1_PACK`.
- **Modify:** `src/content/rubrics.ts` — register 5 ICT Unit 1 `QuestionRubric` entries (`ict-q-l1-s5-ct-activity`, `ict-q-l2-s4-ai-vs-trad`, `ict-q-l3-s4-lists-strings`, `ict-q-l4-s4-return-scope`, `ict-q-l5-s4-try-except`).
- **Modify:** `src/content/index.ts`, `src/content/catalog.ts`, `public/sw.js` — register pack, set `prep3-term1-ict` `status: 'available'` (`unitsCount: 1`, `lessonsCount: 5`, `quizCount: 40`), precache ICT lesson routes.
- **Modify:** `src/content/__tests__/curriculum.test.ts`, `src/app/__tests__/coreScreens.test.tsx`, `src/app/__tests__/multiCourseSwitching.test.tsx`, `e2e/tier1/fg1-catalog-routes.e2e.test.tsx` (plus ICT Unit 1 live flow coverage) — update outdated `coming_soon` expectations and verify multi-course live experience.

---

### Task 1: Verbatim PDF Reference Extraction & `LibraryClient` Empty-Cover Guard

**Files:**
- Modify: `src/app/_components/LibraryClient.tsx:470-485`
- Test: `src/app/__tests__/coreScreens.test.tsx`

**Interfaces:**
- Produces: Scratch verbatim textbook map `<appDataDir>/brain/fd2edc3e-17b8-4c9b-a0f2-b5b23bf01e51/scratch/ict_unit1_verbatim.txt` (cleaned UTF-8 text per page 4–63 of `docs/sources/ICT_ARABIC_Prp3_TR1.pdf`) & safe fallback cover UI in `LibraryClient` when `lesson.coverImage === ''`.

- [ ] **Step 1: Extract clean page-indexed UTF-8 verbatim text for Lessons 1.1–1.5 into scratch**

Run a PyMuPDF script exporting PDF pages 4–63 (with explicit section markers around Exercises/Activities per lesson) into `C:\Users\Osama\.gemini\antigravity\brain\fd2edc3e-17b8-4c9b-a0f2-b5b23bf01e51\scratch\ict_unit1_verbatim.txt` and verify each lesson's 20/19 T/F & MCQ stems are readable.

- [ ] **Step 2: Write the failing unit test for empty `coverImage` in `LibraryClient`**

In `src/app/__tests__/coreScreens.test.tsx`, add test `'renders Orchid fallback banner without broken img tags when lesson coverImage is empty'`:
Pass a `CoursePack` clone whose first lesson has `coverImage: ''`, render `<LibraryClient coursePack={pack} />`, and assert `container.querySelectorAll('img[src=""]').length === 0` and the lesson card still displays its unit/lesson badge (`و١ · الدرس 1`).

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run src/app/__tests__/coreScreens.test.tsx -t "coverImage is empty"`
Expected: FAIL because `LibraryClient.tsx:477` currently renders `<img src="" ... />`.

- [ ] **Step 4: Guard `coverSrc` in `src/app/_components/LibraryClient.tsx:476-483`**

Conditionally render `<img src={coverSrc} alt={lesson.title} ... />` only when `coverSrc` is truthy; otherwise render a clean dark `#163A3A` gradient visual card with `<BookOpen>` icon (`aria-hidden="true"`) and coral accent strip.

- [ ] **Step 5: Run `coreScreens.test.tsx` to verify pass**

Run: `npx vitest run src/app/__tests__/coreScreens.test.tsx`
Expected: PASS (all assertions pass).

- [ ] **Step 6: Commit**

```bash
git add src/app/_components/LibraryClient.tsx src/app/__tests__/coreScreens.test.tsx
git commit -m "fix(ui): render accessible fallback cover banner when lesson coverImage is empty"
```

---

### Task 2: Automated ICT Pedagogical Contract & Skulpt Harness + Flashcards & Unit Exam Bank

**Files:**
- Create: `src/content/__tests__/ictContractHelpers.ts`
- Create: `src/content/prep3-term1-ict/flashcards.ts`
- Create: `src/content/prep3-term1-ict/examBank.ts`
- Test: `src/content/__tests__/ictCurriculum.test.ts`

**Interfaces:**
- Produces:
  - `verifyIctLessonContract(lesson: LessonPack, options: { order: number; forbiddenRegexes: RegExp[]; expectedTfCount: number; expectedMcqCount: number; forbidNonTextbookMethodsInCoreChecks?: boolean }): Promise<void>` in `ictContractHelpers.ts`
  - `ICT_U1_L1_FLASHCARDS`, `ICT_U1_L2_FLASHCARDS`, `ICT_U1_L3_FLASHCARDS`, `ICT_U1_L4_FLASHCARDS`, `ICT_U1_L5_FLASHCARDS`, `ALL_ICT_U1_FLASHCARDS` in `flashcards.ts`
  - `UNIT1_ICT_EXAM_BANK: ExamQuestion[]` (40 items spanning `ict-p3t1-u1-l1`..`l5`, mixing `mcq`, `matching`, `sorting`) in `examBank.ts`

- [ ] **Step 1: Write failing test for flashcards & exam bank structural contracts**

In `src/content/__tests__/ictCurriculum.test.ts`, assert:
- `ALL_ICT_U1_FLASHCARDS.length >= 45` with every lesson `l1..l5` having `>= 8` flashcards, unique ASCII IDs, zero banned terms (`/طالب|طلاب|طالبة|طالبات/`).
- `UNIT1_ICT_EXAM_BANK.length === 40`, all 5 lessons `ict-p3t1-u1-l1`..`l5` represented (`>= 6` items each), includes `mcq`, `matching`, and `sorting` kinds, valid section references once lessons exist, zero banned terms.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/content/__tests__/ictCurriculum.test.ts`
Expected: FAIL with missing module errors (`flashcards.ts`, `examBank.ts`, `ictContractHelpers.ts`).

- [ ] **Step 3: Implement `ictContractHelpers.ts`, `flashcards.ts`, and `examBank.ts`**

1. **`ictContractHelpers.ts`:**
   - Installs `createRealSkulptWorkerConstructor()` from `src/lib/python/__tests__/skulptWorkerFixture.ts`.
   - Walks every `LessonSection` & `LessonTile` in a `LessonPack`:
     - Calls `assertValidCoursePack` or `validateLessonPack` helpers (`validateSpotBugData`, `validateOrderFlowData`, `validateTrapDetectorData`).
     - Verifies **Worked-Example Fading** ordering (`codeView` precedes first `codeLab`, `fillLine` precedes `scaffolded` precedes `freeRun` inside the lesson) and verifies every `predictOutput` section or preceding section contains a foundational mental-model tile (`richText` / `dataTable` / `tabs` / `staircaseList`).
     - Enforces **Known-to-Unknown** regex checks across Python snippets (`codeView.code`, `predictOutput.code`, `spotBug.code`, `spotBug.fixedLine`, `codeLab.starterCode`, `codeLab.solutionCode`, `codeLab.quickChips`).
     - Verifies non-textbook method ban (`/\b(isdigit|isupper|islower|isalpha|isalnum)\b/`) on core `codeLab` checks and `solutionCode`.
     - Executes EVERY `codeView` (when `runnable !== false`), `predictOutput` (with `stdin`), fixed `spotBug` (`mode: 'code'`), and `codeLab` (`solutionCode` + `checks`) using `runPython` / `runCodeLabChecks` from `src/lib/python/skulptRunner.ts` and asserts `ok: true` / `allPassed: true`!
     - Counts textbook `mcqQuestion` tiles (`sourceTag` matching `/كتاب الوزارة/` or `صواب أو خطأ` / `اختر`) and asserts `expectedTfCount` + `expectedMcqCount` + `shortAnswer` practical activity coverage.
2. **`flashcards.ts`:** Export per-lesson card arrays (`~9` per lesson = `45` total) covering all Unit 1 vocabulary cleanly with bilingual `termAr`/`termEn`, definition, and Skulpt-clean examples.
3. **`examBank.ts`:** Export `UNIT1_ICT_EXAM_BANK` with 40 well-crafted items across Lessons 1.1–1.5 (`30 mcq`, `5 matching`, `5 sorting`) covering core textbook concepts, flowcharts, Python dry runs, lists/strings, functions/scope, and `try/except`, using section IDs `ict-p3t1-u1-l<1..5>-s1..s5` (matched accurately in Tasks 3–7).

- [ ] **Step 4: Run `ictCurriculum.test.ts` to verify flashcards & examBank pass**

Run: `npx vitest run src/content/__tests__/ictCurriculum.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/content/__tests__/ictContractHelpers.ts src/content/__tests__/ictCurriculum.test.ts src/content/prep3-term1-ict/flashcards.ts src/content/prep3-term1-ict/examBank.ts
git commit -m "test(ict): add Skulpt/pedagogical contract harness, Unit 1 flashcards, and exam bank"
```

---

### Task 3: Lesson 1.1 (`lesson1.ts`) — التفكير الحاسوبي وحل المشكلات + Rubric

**Files:**
- Create: `src/content/prep3-term1-ict/lesson1.ts`
- Test: `src/content/__tests__/ictCurriculum.test.ts`

**Interfaces:**
- Consumes: `ICT_U1_L1_FLASHCARDS`, `verifyIctLessonContract`
- Produces: `ICT_LESSON_1: LessonPack` (`id: 'ict-p3t1-u1-l1'`), `ICT_L1_RUBRIC_ACTIVITY: QuestionRubric` (`questionId: 'ict-q-l1-s5-ct-activity'`), section IDs `ict-p3t1-u1-l1-s1`..`s7`.

- [ ] **Step 1: Add failing Lesson 1.1 Skulpt + Known-to-Unknown + 40-question contract test to `ictCurriculum.test.ts`**

Import `ICT_LESSON_1` and call `verifyIctLessonContract(ICT_LESSON_1, { order: 1, expectedTfCount: 20, expectedMcqCount: 20, forbiddenRegexes: [/\belif\b/, /\bwhile\b/, /\bdef\b/, /\btry\s*:/, /\bexcept\b/, /\.append\(/, /\.remove\(/, /\.upper\(/, /\.lower\(/, /\blen\(/, /\[[0-9-]+\]/] })`. Also verify no `in` membership check outside `for <var> in range(...)`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/content/__tests__/ictCurriculum.test.ts -t "Lesson 1.1"`
Expected: FAIL (`Cannot find module '../prep3-term1-ict/lesson1'`).

- [ ] **Step 3: Write `src/content/prep3-term1-ict/lesson1.ts` from verbatim textbook PDF pp. 5–17**

Structure `ICT_LESSON_1` (`coverImage: ''`, `sections`: 7 clean sections):
- `s1` (intro): `heroBanner` + problem definition (هدف + عائق) + `checklist` objectives.
- `s2` (concept): 4 CT pillars (`staircaseList` + `matchingPairs`) & 5 problem-solving steps mapped cleanly (`orderFlowBuilder` mode `'steps'`).
- `s3` (concept): Python I/O & arithmetic (`input()`, `int()`, `float()`, `+ - * / %`, `=` vs `==`, operator precedence) -> mental-model `dataTable` -> `codeView` -> `predictOutput` (`avg = a + b + c / 3` & `int(85.9)`) -> `spotBug` (`mode: 'code'`, `=` vs `==` or missing parens) -> `codeLab` (`mode: 'fillLine'`, parity `% 2` & area/average with strict L1 `quickChips`).
- `s4` (concept): Decisions & Loops (`if / else`, `for ... in range(a, b)`, `total += ...`) -> mental-model `richText` -> `codeView` (`max` of two numbers & sum `1..5`) -> `predictOutput` (`a == b` falling into `else` and `range(3, 3)` executing 0 times!) -> `spotBug` (`mode: 'code'`, indentation of `print("Sum =", total)` inside loop) -> `codeLab` (`mode: 'scaffolded'` then `mode: 'freeRun'` sum/pass checker).
- `s5` (activity): Textbook applied activity (discount/grade problem decomposition + Python solution) + graded `shortAnswer` (`questionId: 'ict-q-l1-s5-ct-activity'`).
- `s6` (assessment): «تدريبات الكتاب الكاملة (١): صواب أم خطأ (٢٠ سؤالًا)» — verbatim 20 textbook T/F questions as `mcqQuestion` tiles with diagnostic feedback on both choices (minus any inline Hinge T/F already placed in `s2–s4`, ensuring exact total `expectedTfCount: 20`).
- `s7` (assessment): «تدريبات الكتاب الكاملة (٢): اختر الإجابة الصحيحة (٢٠ سؤالًا)» — verbatim 20 textbook MCQ items with diagnostic distractor feedback (ensuring total `expectedMcqCount: 20`).

- [ ] **Step 4: Run `ictCurriculum.test.ts` on Lesson 1.1**

Run: `npx vitest run src/content/__tests__/ictCurriculum.test.ts`
Expected: PASS (all Lesson 1.1 Python snippets execute in real Skulpt worker & all 20+20+1 items verify).

- [ ] **Step 5: Commit**

```bash
git add src/content/prep3-term1-ict/lesson1.ts src/content/__tests__/ictCurriculum.test.ts
git commit -m "feat(ict): add Lesson 1.1 computational thinking and Python foundations with full textbook drills"
```

---

### Task 4: Lesson 1.2 (`lesson2.ts`) — خوارزميات الذكاء الاصطناعي + Rubric

**Files:**
- Create: `src/content/prep3-term1-ict/lesson2.ts`
- Test: `src/content/__tests__/ictCurriculum.test.ts`

**Interfaces:**
- Consumes: `ICT_U1_L2_FLASHCARDS`, `verifyIctLessonContract`
- Produces: `ICT_LESSON_2: LessonPack` (`id: 'ict-p3t1-u1-l2'`), `ICT_L2_RUBRIC_ACTIVITY: QuestionRubric` (`questionId: 'ict-q-l2-s4-ai-vs-trad'`).

- [ ] **Step 1: Add failing Lesson 1.2 contract test (`expectedTfCount: 19`, `expectedMcqCount: 20`, L2 token rules)**

Update `ictCurriculum.test.ts` with `ICT_LESSON_2` contract assertions (forbidding `elif`, `while`, `def`, `try`, `except`, `append`, `remove`, `upper`, `len(`, `[]`).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/content/__tests__/ictCurriculum.test.ts -t "Lesson 1.2"`
Expected: FAIL (`Cannot find module '../prep3-term1-ict/lesson2'`).

- [ ] **Step 3: Write `src/content/prep3-term1-ict/lesson2.ts` from verbatim textbook PDF pp. 18–30**

Include:
- `s1` (intro): `heroBanner` + Algorithm concept + Flowchart shapes (`oval`/`parallelogram`/`rectangle`/`diamond` `dataTable` + `sortingBuckets`).
- `s2` (concept): Algorithm types (Sequential, Conditional, Iterative/Loop, Search, Sort) with `tabs`, `orderFlowBuilder` (`mode: 'flowchart'` for `score >= 50` Pass/Fail with diamond/rectangle/parallelogram/oval shapes!), `spotBug` (`mode: 'steps'`).
- `s3` (concept): Traditional Programming vs AI / Machine Learning / Deep Learning / Neural Networks (`dataTable` + `matchingPairs` + `interactiveSim` `mode: 'trapDetector'` analyzing misconceptions in AI vs rule-based algorithms with `>= 1` trap).
- `s4` (activity): Translating flowchart algorithms into Python (`for`, `if/else`, textbook grade/search examples) following `codeView` -> `predictOutput` (`score = 50` boundary) -> `spotBug` (`mode: 'code'`) -> `codeLab` (`fillLine` -> `scaffolded` -> `freeRun`) + graded `shortAnswer` (`questionId: 'ict-q-l2-s4-ai-vs-trad'`).
- `s5` & `s6` (assessment): Remaining textbook T/F (total 19) & MCQ (total 20) from PDF pp. 27–30.

- [ ] **Step 4: Run `ictCurriculum.test.ts` on Lesson 1.2**

Run: `npx vitest run src/content/__tests__/ictCurriculum.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/content/prep3-term1-ict/lesson2.ts src/content/__tests__/ictCurriculum.test.ts
git commit -m "feat(ict): add Lesson 1.2 AI algorithms and flowcharts with full textbook drills"
```

---

### Task 5: Lesson 1.3 (`lesson3.ts`) — السلاسل النصية والقوائم في Python + Rubric

**Files:**
- Create: `src/content/prep3-term1-ict/lesson3.ts`
- Test: `src/content/__tests__/ictCurriculum.test.ts`

**Interfaces:**
- Consumes: `ICT_U1_L3_FLASHCARDS`, `verifyIctLessonContract`
- Produces: `ICT_LESSON_3: LessonPack` (`id: 'ict-p3t1-u1-l3'`), `ICT_L3_RUBRIC_ACTIVITY: QuestionRubric` (`questionId: 'ict-q-l3-s4-lists-strings'`).

- [ ] **Step 1: Add failing Lesson 1.3 contract test (`expectedTfCount: 20`, `expectedMcqCount: 19`, forbid `def`/`try`/`except`/`while`, forbid mandatory `isdigit`/`isupper` in core checks)**

Add Lesson 1.3 verification block in `ictCurriculum.test.ts`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/content/__tests__/ictCurriculum.test.ts -t "Lesson 1.3"`
Expected: FAIL.

- [ ] **Step 3: Write `src/content/prep3-term1-ict/lesson3.ts` from verbatim textbook PDF pp. 31–42**

Include:
- `s1` (intro & concept): `heroBanner` + Strings (`[0]`, `[-1]`, `len()`, `in`, `.upper()`, `.lower()`) mental model -> `codeView` -> `predictOutput` (`text[-1]`, `len(text)`) -> `spotBug` (`IndexError` off-by-one) -> `codeLab` (`mode: 'fillLine'`).
- `s2` (concept): Lists (`[]`, `.append()`, `.remove()`, `list(text)`, `for item in list`, `break`) mental model -> `codeView` -> `predictOutput` -> `spotBug` (`mode: 'code'`) -> `codeLab` (`mode: 'scaffolded'`).
- `s3` (activity): Textbook `"A"`-names filter & Password Strength Checker (`codeLab` `mode: 'freeRun'` checked **strictly via textbook tools**: `len(password) >= 8`, membership check `in`, `for ch in password:`, `break`, `append`; `.isdigit()` / `.isupper()` appear ONLY inside an optional clearly-labeled `accordion`/`richText` «تحدٍ إضافي للمتميزين (Bonus Challenge)» and NEVER in required checks!).
- `s4` (activity): Graded `shortAnswer` (`questionId: 'ict-q-l3-s4-lists-strings'`) comparing Strings vs Lists & `list()` conversion + summary `matchingPairs`.
- `s5` & `s6` (assessment): Remaining textbook T/F (total 20) & MCQ (total 19) from PDF pp. 38–42.

- [ ] **Step 4: Run `ictCurriculum.test.ts` on Lesson 1.3**

Run: `npx vitest run src/content/__tests__/ictCurriculum.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/content/prep3-term1-ict/lesson3.ts src/content/__tests__/ictCurriculum.test.ts
git commit -m "feat(ict): add Lesson 1.3 strings and lists with textbook projects and drills"
```

---

### Task 6: Lesson 1.4 (`lesson4.ts`) — الدوال ذات المعاملات في Python + Rubric

**Files:**
- Create: `src/content/prep3-term1-ict/lesson4.ts`
- Test: `src/content/__tests__/ictCurriculum.test.ts`

**Interfaces:**
- Consumes: `ICT_U1_L4_FLASHCARDS`, `verifyIctLessonContract`
- Produces: `ICT_LESSON_4: LessonPack` (`id: 'ict-p3t1-u1-l4'`), `ICT_L4_RUBRIC_ACTIVITY: QuestionRubric` (`questionId: 'ict-q-l4-s4-return-scope'`).

- [ ] **Step 1: Add failing Lesson 1.4 contract test (`expectedTfCount: 20`, `expectedMcqCount: 20`, forbid `try`/`except`/`while`)**

Add Lesson 1.4 verification block in `ictCurriculum.test.ts`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/content/__tests__/ictCurriculum.test.ts -t "Lesson 1.4"`
Expected: FAIL.

- [ ] **Step 3: Write `src/content/prep3-term1-ict/lesson4.ts` from verbatim textbook PDF pp. 43–52**

Include:
- `s1` (intro): `heroBanner` + why functions matter (reusability, DRY) + `def name(params):` anatomy.
- `s2` (concept): Parameters vs Arguments & `return` vs `print()` (`dataTable` + `codeView` `add_numbers(a, b)` -> `predictOutput` seeing `None` when calling `print()` instead of `return`!).
- `s3` (concept): Local Scope & `NameError` mental model -> `codeView` -> `predictOutput` -> `spotBug` (`mode: 'code'`, missing `return` or accessing local variable outside `def`) -> `codeLab` (`fillLine` -> `scaffolded`).
- `s4` (activity): Textbook practical function practice (`circle_area(r)` / grade evaluator / reusable calculator helper in `codeLab` `mode: 'freeRun'`) + `matchingPairs` + graded `shortAnswer` (`questionId: 'ict-q-l4-s4-return-scope'`).
- `s5` & `s6` (assessment): Remaining textbook T/F (total 20) & MCQ (total 20) from PDF pp. 49–52.

- [ ] **Step 4: Run `ictCurriculum.test.ts` on Lesson 1.4**

Run: `npx vitest run src/content/__tests__/ictCurriculum.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/content/prep3-term1-ict/lesson4.ts src/content/__tests__/ictCurriculum.test.ts
git commit -m "feat(ict): add Lesson 1.4 functions, parameters, return, and scope with textbook drills"
```

---

### Task 7: Lesson 1.5 (`lesson5.ts`) — معالجة أخطاء مدخلات المستخدم + Rubric

**Files:**
- Create: `src/content/prep3-term1-ict/lesson5.ts`
- Test: `src/content/__tests__/ictCurriculum.test.ts`

**Interfaces:**
- Consumes: `ICT_U1_L5_FLASHCARDS`, `verifyIctLessonContract`
- Produces: `ICT_LESSON_5: LessonPack` (`id: 'ict-p3t1-u1-l5'`), `ICT_L5_RUBRIC_ACTIVITY: QuestionRubric` (`questionId: 'ict-q-l5-s4-try-except'`).

- [ ] **Step 1: Add failing Lesson 1.5 contract test (`expectedTfCount: 20`, `expectedMcqCount: 20`, forbid `elif` & mandatory non-textbook methods)**

Add Lesson 1.5 verification block in `ictCurriculum.test.ts`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/content/__tests__/ictCurriculum.test.ts -t "Lesson 1.5"`
Expected: FAIL.

- [ ] **Step 3: Write `src/content/prep3-term1-ict/lesson5.ts` from verbatim textbook PDF pp. 53–63**

Include:
- `s1` (intro & concept): `heroBanner` + SyntaxError vs Runtime Errors (`ValueError`, `ZeroDivisionError`) -> `sortingBuckets` + `codeView` (`try / except`).
- `s2` (concept): Specific `except ValueError:` & `except ZeroDivisionError:` vs bare `except:` -> `predictOutput` (tracing valid numeric input vs `"five"` vs `0`!) -> `spotBug` (`mode: 'code'`) -> `interactiveSim` (`mode: 'trapDetector'` spotting unhandled exception / broad catch / `ValueError` traps).
- `s3` (concept): Input validation loop (`while True:` + `try/except` + `break`) -> `codeView` -> `predictOutput` -> `codeLab` (`fillLine` -> `scaffolded`).
- `s4` (activity): Textbook application integrating `def` (Lesson 1.4) + `try/except` safe input validation (`codeLab` `mode: 'freeRun'`) + graded `shortAnswer` (`questionId: 'ict-q-l5-s4-try-except'`).
- `s5` & `s6` (assessment): Remaining textbook T/F (total 20) & MCQ (total 20) from PDF pp. 59–63.

- [ ] **Step 4: Run `ictCurriculum.test.ts` on Lesson 1.5**

Run: `npx vitest run src/content/__tests__/ictCurriculum.test.ts`
Expected: PASS (all 5 lessons pass Skulpt + pedagogical invariants + 203 textbook item count!).

- [ ] **Step 5: Commit**

```bash
git add src/content/prep3-term1-ict/lesson5.ts src/content/__tests__/ictCurriculum.test.ts
git commit -m "feat(ict): add Lesson 1.5 try/except error handling and validation loops"
```

---

### Task 8: Catalog Activation, Registry, Rubrics, Service Worker & Multi-Course Tests

**Files:**
- Create: `src/content/prep3-term1-ict/unit1.ts`
- Modify: `src/content/index.ts`
- Modify: `src/content/catalog.ts:93-110`
- Modify: `src/content/rubrics.ts`
- Modify: `public/sw.js:9-36`
- Modify: `src/content/__tests__/curriculum.test.ts`
- Modify: `src/app/__tests__/coreScreens.test.tsx`
- Modify: `src/app/__tests__/multiCourseSwitching.test.tsx`
- Modify: `e2e/tier1/fg1-catalog-routes.e2e.test.tsx`

**Interfaces:**
- Consumes: `ICT_LESSON_1`..`ICT_LESSON_5`, `UNIT1_ICT_EXAM_BANK`, `ICT_L1_RUBRIC_ACTIVITY`..`ICT_L5_RUBRIC_ACTIVITY`
- Produces: `UNIT1_ICT_PACK: UnitPack`, `ICT_PREP3_TERM1_PACK: CoursePack` registered under `'prep3-term1-ict'` in `COURSE_PACK_REGISTRY`.

- [ ] **Step 1: Write `src/content/prep3-term1-ict/unit1.ts` and register rubrics, pack, catalog, and SW**

- `unit1.ts`: export `UNIT1_ICT_PACK` (`id: 'ict-p3t1-u1'`, `number: 1`, `textbookPages: 'ص ٤–٦٣ (PDF ٤–٦٣)'`, `lessons: [ICT_LESSON_1, ..., ICT_LESSON_5]`, `examBank: UNIT1_ICT_EXAM_BANK`, `mediaAssets: []`) and `ICT_PREP3_TERM1_PACK` (`id: 'prep3-term1-ict'`, `courseId: 'prep3-term1-ict'`, `units: [UNIT1_ICT_PACK]`, `mediaAssets: []`).
- `src/content/rubrics.ts`: add the 5 ICT `QuestionRubric` objects keyed by `ict-q-l1-s5-ct-activity` .. `ict-q-l5-s4-try-except` into `COURSE_RUBRICS`.
- `src/content/index.ts`: import `ICT_PREP3_TERM1_PACK` + Unit 1 exports, add `'prep3-term1-ict': assertValidCoursePack(ICT_PREP3_TERM1_PACK)` to `COURSE_PACK_REGISTRY`, re-export ICT symbols.
- `src/content/catalog.ts`: update `prep3-term1-ict` entry (`status: 'available'`, `badgeText: 'الوحدة ١ متاحة'`, `unitsCount: 1`, `lessonsCount: 5`, `quizCount: UNIT1_ICT_EXAM_BANK.length`, `packId: 'prep3-term1-ict'`).
- `public/sw.js`: bump `SHELL_CACHE = 'zaty-shell-v5'`, `PAGES_CACHE = 'zaty-pages-v6'`, add `/lesson/prep3-term1-ict/ict-p3t1-u1-l1`..`l5` to `PRECACHE_URLS`.

- [ ] **Step 2: Update affected tests for active `prep3-term1-ict` & expand assertions**

- `src/content/__tests__/curriculum.test.ts`:
  - Expect `ictManifest` to match `{ status: 'available', badgeText: 'الوحدة ١ متاحة', unitsCount: 1, lessonsCount: 5, packId: 'prep3-term1-ict' }`.
  - Expect `getAllCoursePacks().map((p) => p.id)` to equal `['prep3-term1-science', 'prep3-term1-ict']`.
  - Update `COURSE_RUBRICS` parity test to iterate across `getAllCoursePacks().flatMap((p) => getAllLessons(p.id))` (asserting 100% Science + ICT parity!).
- `src/app/__tests__/coreScreens.test.tsx`:
  - Update `badgeText` assertion from `'المرحلة ٢'` to `'الوحدة ١ متاحة'` (and verify `'قريبًا'` badges for math/social still appear).
- `src/app/__tests__/multiCourseSwitching.test.tsx`:
  - Preserve `coming_soon` restoration guard test on default catalog using `'prep3-term1-math'` (still `coming_soon`), while verifying live `'prep3-term1-ict'` switching & persistence using real `ICT_PREP3_TERM1_PACK` / `getCourseBundleById('prep3-term1-ict')`!
- `e2e/tier1/fg1-catalog-routes.e2e.test.tsx`:
  - Update catalog assertion for `prep3-term1-ict` (`status: 'available'`, `badgeText: 'الوحدة ١ متاحة'`), and add `T1.1.4` verifying real `ICT` routes (`/lesson/prep3-term1-ict/ict-p3t1-u1-l1`..`l5`, `/exam?course=prep3-term1-ict`, `/review?course=prep3-term1-ict`).
- Update `src/content/__tests__/ictCurriculum.test.ts` to also cross-check `getAllLessons('prep3-term1-ict')` and assert `ICT_PREP3_TERM1_PACK` total textbook coverage === 203 items (`99 T/F + 99 MCQ + 5 activities`).

- [ ] **Step 3: Run unit & E2E suites covering catalog and ICT**

Run:
`npx vitest run src/content/__tests__/curriculum.test.ts src/content/__tests__/ictCurriculum.test.ts src/app/__tests__/coreScreens.test.tsx src/app/__tests__/multiCourseSwitching.test.tsx`
`npx vitest run --config vitest.e2e.config.ts e2e/tier1/fg1-catalog-routes.e2e.test.tsx`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/content/prep3-term1-ict/unit1.ts src/content/index.ts src/content/catalog.ts src/content/rubrics.ts public/sw.js src/content/__tests__/curriculum.test.ts src/content/__tests__/ictCurriculum.test.ts src/app/__tests__/coreScreens.test.tsx src/app/__tests__/multiCourseSwitching.test.tsx e2e/tier1/fg1-catalog-routes.e2e.test.tsx
git commit -m "feat(ict): activate prep3-term1-ict Unit 1 in catalog, rubrics, SW precache, and course tests"
```

---

### Task 9: Full Repository Verification Gate

**Files:** None modified (verification only)

- [ ] **Step 1: Check for forbidden Arabic terms or Safari lookbehinds across `src/` and `public/`**

Verify via repository search that zero occurrences of `طالب|الطلاب|طالبة|طالبات` and zero regex lookbehind `(?<=|(?<!` exist in `src/` and `public/`.

- [ ] **Step 2: Run full typecheck**

Run: `npm run typecheck`
Expected: Exit code `0`, zero TypeScript errors.

- [ ] **Step 3: Run complete Vitest unit/integration suite**

Run: `npm test`
Expected: Exit code `0`, all tests passing with zero skipped or relaxed assertions.

- [ ] **Step 4: Run complete E2E suite**

Run: `npm run test:e2e`
Expected: Exit code `0`, all Tier 1 & Tier 2 E2E tests passing cleanly.
