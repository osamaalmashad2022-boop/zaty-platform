# Math M0 — Extraction, Grading Fix, WorkedExample Tile & Interactive Math Sims Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver the complete **M0 foundation** for Prep 3 Term 1 Math (`prep3-term1-math`): Datalab `accurate` extraction + visually audited textbook map, multi-subject grading fix (`src/lib/grading/`), dedicated `workedExample` tile, and all 4 pure React/SVG interactive math simulation modes (`quadraticExplorer`, `trigRightTriangle`, `lineSlopeExplorer`, `dispersionLab` including grouped class intervals `المجموعات`).

**Architecture:** Reuses Zaty's existing `InteractiveSimTileData` union and `validation.ts` pattern so new math sims plug into `InteractiveSimTileView` with zero external charting dependencies. Adds a minimal `workedExample` display tile alongside `codeView` without touching Science's `StaircaseListTileView`. Fixes `src/lib/grading/` backwards-compatibly keyed by `courseId` so Science/ICT/Social tests remain green while Math preserves `=`, `(s)`, `(l)`, `(g)`, `(aq)`, `(v)` and receives a Math-specific Arabic system prompt.

**Tech Stack:** TypeScript 7, Next.js 16 / React 19, KaTeX (`FormulaText`), Vitest 5 + Testing Library, `datalab` MCP, `PyMuPDF` (`fitz`) for visual PDF auditing.

**Spec:** `docs/superpowers/specs/2026-12-24-math-prep3-term1-design.md`

## Global Constraints

- **Terminology (`AGENTS.md`):** Strictly `«متعلم»` — zero `طالب` / `طلاب` / `طالبة` / `طالبات` / `تلميذ` in any authored source, UI copy, prompt, or test fixture.
- **No unverified OCR:** Every equation, exponent, fraction, angle, and table written into `docs/sources/math-prep3-t1-map.md` must be visually verified against `PyMuPDF`-rendered pages of `Math_Ar_prep3_t1.pdf` (`PDF = printed + 5`).
- **Datalab budget:** Free-tier balance is `$3.87` (`387` cents); `accurate` mode on `114` pages ≈ `$1.14`, leaving `~$2.73`. Never print, log, or commit `upload_url` credentials, and save the JSON result to disk rather than dumping it into chat.
- **Zero new dependencies:** Pure React + inline SVG only for the 4 math simulators and `workedExample`.
- **RTL/LTR isolation:** All equations, coordinates, and trig expressions use `dir="ltr"` via `FormulaText` / `InlineFormulaText` or explicit `dir="ltr"` containers.
- **Accessibility:** Every slider/input in `MathSimTiles.tsx` has an Arabic `aria-label`, every SVG chart has `role="img"` + `<title>`/`aria-label`, and interactive controls are keyboard-operable.
- **Backwards compatibility:** Do **not** modify `StaircaseListTileView`, Science/ICT/Social curriculum files, or break existing `normalizeChemicalToken` expectations.
- **Validation gate:** `npm run typecheck`, `npm test`, and `npm run test:e2e` must all pass before committing/opening the M0 PR (`feat/math-extraction-and-sims`).

## Review Focus

1. **Degenerate `quadraticExplorer` input (`a = 0`):** Adjusting slider `a` to `0` collapses the parabola into a horizontal/linear equation; UI must avoid dividing by zero (`-b/(2a)` / discriminant roots) and display a clear linear notice instead of `NaN`/`Infinity`.
2. **Vertical / identical / perpendicular edge cases in `lineSlopeExplorer`:** Comparing `m1 = 0` with vertical or undefined slope, and floating-point slopes like `m1 = 0.5, m2 = -2` or `m1 = 0.3, m2 = -3.33` must classify `متوازيان` / `متعامدان` with a safe epsilon (`1e-6`), never showing `NaN` or wrong status.
3. **Grouped class-interval edge cases in `dispersionLab`:** Empty groups, `totalFrequency = 0`, single-value dataset (`σ = 0`), or inverted bounds (`upper <= lower`) must render a helpful Arabic validation message without dividing by zero or emitting `NaN`.
4. **Right-triangle bounds in `trigRightTriangle`:** Acute angle $\theta$ clamped to `(0, 90)` (e.g. `1..89`), special angles `30/45/60` exact radical display (`\frac{1}{2}`, `\frac{\sqrt{3}}{2}`, `1`), and positive side lengths so hypotenuse is always strictly greater than legs.
5. **Math token normalization edge cases in `localFallback.ts`:** Expressions like `f(x)=0`, `m1*m2=-1`, `P(s)`, `x^2-4=0`, and Arabic-Indic digits `٢^٣=٨` must match identically under `courseId: 'prep3-term1-math'`, while `courseId: 'prep3-term1-science'` (or omitted) still strips `(s)` and maps `=` to `->`.

---

## File Structure

- **Create:** `docs/sources/math-prep3-t1-map.md` — Audited curriculum map for all 4 units, 15 lessons, Final Assessment (p. 107), OCR corrections log, and diagram/photo inventory.
- **Modify:** `src/lib/grading/providers.ts` — Subject-aware system prompt keyed by `rubric.courseId`.
- **Modify:** `src/lib/grading/localFallback.ts` — Add `normalizeMathToken` and optional `courseId?: string` on `LocalEvaluationInput`.
- **Modify:** `src/components/mindsmith/InteractiveTiles.tsx` — Pass `courseId` to `evaluateShortAnswerLocally`.
- **Modify:** `src/app/api/__tests__/gradeApi.test.ts` — Add Math + multi-subject prompt & `localFallback` tests (plus Science regression check).
- **Modify:** `src/types/curriculum.ts` — Add `WorkedExampleTileData`, `WorkedExampleTile`, and 4 math `InteractiveSimTileData` variants (`InteractiveQuadraticExplorerData`, `InteractiveTrigTriangleData`, `InteractiveLineSlopeData`, `InteractiveDispersionLabData`).
- **Modify:** `src/content/validation.ts` — Add validators for `workedExample` and the 4 math simulation modes, wired into `validateLessonTile`.
- **Modify:** `src/lib/storage/progress.ts` — Register `'workedExample'` in `VALID_BLOCK_TYPES`.
- **Create:** `src/components/mindsmith/WorkedExampleTileView.tsx` — Accessible worked-example display tile rendered via `FormulaText` / `InlineFormulaText`.
- **Create:** `src/components/mindsmith/mathSimCalculators.ts` — Pure TypeScript math/stats calculation helpers (`computeQuadraticMetrics`, `computeTrigMetrics`, `classifyLinePair`, `computeDispersionMetrics`) cleanly separated from React rendering for direct unit testing.
- **Create:** `src/components/mindsmith/MathSimTiles.tsx` — Pure React/SVG implementations of `QuadraticExplorerView`, `TrigRightTriangleView`, `LineSlopeExplorerView`, and `DispersionLabView`.
- **Modify:** `src/components/mindsmith/FlowAndSimTiles.tsx` — Dispatch the 4 new modes from `InteractiveSimTileView`.
- **Modify:** `src/components/mindsmith/LessonTileRenderer.tsx` — Dispatch `case 'workedExample':`.
- **Create:** `src/components/mindsmith/__tests__/MathSimTiles.test.tsx` — Full unit tests covering pure math calculators, validators, `WorkedExampleTileView`, all 4 sim UIs, keyboard sliders, and all 5 Review Focus edge cases.

---

### Task 1: Datalab Extraction & Visually Audited Textbook Map

**Files:**
- Create: `docs/sources/math-prep3-t1-map.md`
- Scratch (not committed): `C:\Users\Osama\.gemini\antigravity\brain\3ef871d1-b868-4c45-a354-a3b13d7e3043\scratch\math-extract\math_raw.json` and `math_u{1..4}.md`

**Interfaces:**
- Produces: Verified unit/lesson/page map, exact bilingual vocabulary lists, OCR correction log, and diagram/context-photo inventory consumed by M1–M4.

- [ ] **Step 1: Verify branch & Datalab account before billed upload**
  - Create branch `feat/math-extraction-and-sims` from `main` (`134d3f9`).
  - Call `datalab:get_account` (already verified: `$3.87` remaining, `us` region).
- [ ] **Step 2: Upload `Math_Ar_prep3_t1.pdf` and submit `accurate` convert job**
  - Call `datalab:upload_file(filename="Math_Ar_prep3_t1.pdf", content_type="application/pdf")`.
  - Send raw bytes via `curl --fail -sS -X PUT -H "Content-Type: application/pdf" --data-binary @Math_Ar_prep3_t1.pdf "<upload_url>"` without logging `upload_url`.
  - Call `datalab:confirm_upload(file_id=<id>)`.
  - Call `datalab:submit_convert(file="datalab://<ref>", mode="accurate", output_format=["markdown"], paginate=true)`.
- [ ] **Step 3: Poll status and download result locally**
  - Poll `datalab:get_request_status(request_id=<id>)` until `status === "complete"`.
  - Call `datalab:get_request_result(request_id=<id>)`, download `download_url` to `scratch/math-extract/math_raw.json`, and split into `math_u1.md`..`math_u4.md` + `math_final_exam.md` by printed page markers (`PDF = printed + 5`).
- [ ] **Step 4: Visually audit unit opener pages, TOC, Unit 1 pages, and Final Assessment (p. 107) with `PyMuPDF`**
  - Render key pages (TOC p. `iv`, unit openers, Unit 1 p. `2–13`, sample p. `14, 48, 96, 106, 107`) at `150 DPI` and confirm exact titles, page ranges, formulas, and OCR discrepancies.
- [ ] **Step 5: Write `docs/sources/math-prep3-t1-map.md`**
  - Follow the structure of `docs/sources/social-studies-map.md`: book metadata, 4 units / 15 lessons + p. 107 Final Assessment table, OCR corrections log, bilingual vocabulary anchors, and SVG vs. cropped `.jpg` asset plan per unit.
  - Check zero banned terms (`طالب`/`طلاب`/`تلميذ`) inside `docs/sources/math-prep3-t1-map.md`.
- [ ] **Step 6: Commit**
  - `git add docs/sources/math-prep3-t1-map.md && git commit -m "docs(math): add audited Prep 3 Term 1 textbook map from Datalab"`

---

### Task 2: Subject-Aware Grading Pipeline (`src/lib/grading/`)

**Files:**
- Modify: `src/lib/grading/providers.ts:50-85`
- Modify: `src/lib/grading/localFallback.ts:40-100`
- Modify: `src/components/mindsmith/InteractiveTiles.tsx:740-750`
- Test: `src/app/api/__tests__/gradeApi.test.ts`

**Interfaces:**
- Produces:
  - `export function normalizeMathToken(raw: string): string` in `src/lib/grading/localFallback.ts`
  - `LocalEvaluationInput.courseId?: string` (backwards-compatible; Science/legacy default unchanged)
  - Subject-aware `buildPrompts(rubric: QuestionRubric, answer: string)` in `src/lib/grading/providers.ts` mapping `'prep3-term1-science'` → `'العلوم'`, `'prep3-term1-ict'` → `'الكمبيوتر وتكنولوجيا المعلومات'`, `'prep3-term1-social'` → `'الدراسات الاجتماعية'`, `'prep3-term1-math'` → `'الرياضيات'`.

- [ ] **Step 1: Write failing tests in `src/app/api/__tests__/gradeApi.test.ts`**
  - Test `normalizeMathToken('f(x) = x² - 4; m₁*m₂ = -1; P(s)')` preserves `=`, `(s)`, `(x)` and normalizes superscripts/subscripts & Arabic-Indic digits (`'٢^٣=٨'` → `'2^3=8'`).
  - Test `evaluateShortAnswerLocally({ courseId: 'prep3-term1-math', answer: 'f(x)=0 و P(s)', localFormulaTokens: ['f(x)=0', 'P(s)'] })` returns `status: 'correct', score: 1` (and does NOT match `'f(x)->0'` or `'P'`).
  - Test `evaluateShortAnswerLocally({ answer: '2Mg(s) + O₂(g) → 2MgO(s)' , localFormulaTokens: ['2Mg+O2->2MgO'] })` (omitted `courseId`) still passes via `normalizeChemicalToken`.
  - Test LLM provider prompt sent by `gradeShortAnswer` with `courseId: 'prep3-term1-math'` contains `'الرياضيات'` and does NOT contain `'العلوم'`; with `'prep3-term1-social'` contains `'الدراسات الاجتماعية'`; with `'prep3-term1-ict'` contains `'الكمبيوتر وتكنولوجيا المعلومات'`; with `'prep3-term1-science'` retains `'العلوم'`.
- [ ] **Step 2: Run targeted test and confirm failure**
  - Run: `npx vitest run src/app/api/__tests__/gradeApi.test.ts`
  - Expected: FAIL (`normalizeMathToken` not exported, Math system prompt still says `'العلوم'`).
- [ ] **Step 3: Implement minimal edits in `providers.ts`, `localFallback.ts`, and `InteractiveTiles.tsx`**
  - In `providers.ts`, map `rubric.courseId` via `getSubjectLabel(courseId)` (fallback `'العلوم'`).
  - In `localFallback.ts`, implement `normalizeMathToken(raw)` (maps `SUBSCRIPT_MAP`, Arabic-Indic/Persian digits, `−`→`-`, `×`→`*`, `÷`→`/`, strips whitespace, lowercases; **keeps** `=`, `(s)`, `(l)`, `(g)`, `(aq)`, `(v)`). In `evaluateShortAnswerLocally`, pick `normalizeMathToken` when `input.courseId === 'prep3-term1-math'`, else `normalizeChemicalToken`.
  - In `InteractiveTiles.tsx:743`, pass `courseId` to `evaluateShortAnswerLocally`.
- [ ] **Step 4: Run `gradeApi.test.ts` and confirm PASS**
  - Run: `npx vitest run src/app/api/__tests__/gradeApi.test.ts`
  - Expected: PASS (all existing + new tests green).
- [ ] **Step 5: Commit**
  - `git add src/lib/grading/providers.ts src/lib/grading/localFallback.ts src/components/mindsmith/InteractiveTiles.tsx src/app/api/__tests__/gradeApi.test.ts && git commit -m "fix(grading): add course-aware prompts and math-safe token normalization"`

---

### Task 3: Dedicated `workedExample` Tile

**Files:**
- Modify: `src/types/curriculum.ts` (add `WorkedExampleStep`, `WorkedExampleTileData`, `WorkedExampleTile`, add to `LessonTile` union)
- Modify: `src/content/validation.ts` (add `validateWorkedExampleData` and branch in `validateLessonTile`)
- Modify: `src/lib/storage/progress.ts` (add `'workedExample'` to `VALID_BLOCK_TYPES`)
- Create: `src/components/mindsmith/WorkedExampleTileView.tsx`
- Modify: `src/components/mindsmith/LessonTileRenderer.tsx` (add `case 'workedExample':`)
- Test: `src/components/mindsmith/__tests__/MathSimTiles.test.tsx` (first suite in this test file)

**Interfaces:**
- Produces:
  ```ts
  export interface WorkedExampleStep {
    id: string;
    label: string;          // e.g. 'الخطوة ١: طبّق قانون قوة القوة'
    formula?: string;       // KaTeX-ready string e.g. '$(2^3)^4 = 2^{3 \\times 4} = 2^{12}$'
    justification: string;  // Arabic reasoning supporting the step
  }
  export interface WorkedExampleTileData {
    title?: string;
    problem: string;        // FormulaText-enabled statement
    given?: string[];
    steps: [WorkedExampleStep, ...WorkedExampleStep[]];
    finalAnswer: string;
    checkNote?: string;
  }
  export type WorkedExampleTile = BaseLessonTile<'workedExample', WorkedExampleTileData>;
  ```
  `WorkedExampleTile` is display-only (like `codeView`: rejects `trackProgress` override in `validateLessonTile`).

- [ ] **Step 1: Write failing tests for `validateWorkedExampleData` and `WorkedExampleTileView`**
  - Rejects empty `steps`, duplicate step `id`s, empty `problem`/`finalAnswer`, and `trackProgress` override.
  - Renders problem, numbered Arabic steps, RTL-isolated KaTeX formulas, justifications, and final answer badge with zero banned terms.
- [ ] **Step 2: Run test to verify failure**
  - Run: `npx vitest run src/components/mindsmith/__tests__/MathSimTiles.test.tsx`
  - Expected: FAIL (`workedExample` not defined).
- [ ] **Step 3: Implement types, validator, `VALID_BLOCK_TYPES` entry, `WorkedExampleTileView.tsx`, and renderer switch**
  - Keep `StaircaseListTileView` untouched.
  - Use theme palette (`#006E5A`, `#009179`, `#E5F1EE`, `#163A3A`, `#E2ECE9`) and `FormulaText` / `InlineFormulaText`.
- [ ] **Step 4: Run test to verify PASS**
  - Run: `npx vitest run src/components/mindsmith/__tests__/MathSimTiles.test.tsx src/content/__tests__/curriculum.test.ts`
  - Expected: PASS.
- [ ] **Step 5: Commit**
  - `git add src/types/curriculum.ts src/content/validation.ts src/lib/storage/progress.ts src/components/mindsmith/WorkedExampleTileView.tsx src/components/mindsmith/LessonTileRenderer.tsx src/components/mindsmith/__tests__/MathSimTiles.test.tsx && git commit -m "feat(tiles): add dedicated workedExample tile for Math lessons"`

---

### Task 4: Pure Math Calculators & Validation Contracts

**Files:**
- Modify: `src/types/curriculum.ts` (add the 4 new `InteractiveSimTileData` union members)
- Create: `src/components/mindsmith/mathSimCalculators.ts`
- Modify: `src/content/validation.ts` (add `validateQuadraticExplorerData`, `validateTrigTriangleData`, `validateLineSlopeData`, `validateDispersionLabData`, wire into `validateLessonTile`)
- Test: `src/components/mindsmith/__tests__/MathSimTiles.test.tsx`

**Interfaces:**
- Produces in `src/types/curriculum.ts`:
  - `InteractiveQuadraticExplorerData` (`mode: 'quadraticExplorer'`, `initialA/H/K` or `min/max/step`, `targetChallenge?: { prompt, expectedA?, expectedH?, expectedK?, tolerance?, successFeedback }`)
  - `InteractiveTrigTriangleData` (`mode: 'trigRightTriangle'`, `initialAngleDeg`, `initialAdjacent`, `showSpecialPresets?: boolean`, `targetChallenge?: { prompt, expectedAngleDeg?, expectedSin?, expectedTan?, tolerance?, successFeedback }`)
  - `InteractiveLineSlopeData` (`mode: 'lineSlopeExplorer'`, `initialM1/C1/M2/C2`, `min/max/step`, `targetChallenge?: { prompt, relation?: 'parallel' | 'perpendicular', expectedM2?, expectedC2?, tolerance?, successFeedback }`)
  - `InteractiveDispersionLabData` (`mode: 'dispersionLab'`, `datasetMode: 'raw' | 'discrete' | 'grouped'`, `initialRaw?: number[]`, `initialDiscrete?: { value: number; freq: number }[]`, `initialGrouped?: { lower: number; upper: number; freq: number }[]`, `unitLabel?: string`, `targetChallenge?: { prompt, expectedMean?, expectedStdDev?, tolerance?, successFeedback }`)
- Produces in `src/components/mindsmith/mathSimCalculators.ts`:
  - `computeQuadraticMetrics(a: number, h: number, k: number)` → `{ isDegenerate, vertex, axisX, extremumKind: 'min' | 'max' | 'none', extremumValue, roots: number[], samples: { x: number; y: number }[] }`
  - `computeTrigMetrics(angleDeg: number, adjacent: number)` → `{ angleDeg, opposite, adjacent, hypotenuse, sin, cos, tan, exactLabels?: { sin: string; cos: string; tan: string } }`
  - `classifyLinePair(m1: number, c1: number, m2: number, c2: number, eps?: number)` → `'coincident' | 'parallel' | 'perpendicular' | 'intersecting'`
  - `computeDispersionMetrics(input: DispersionInput)` → `{ valid: boolean, error?: string, n, mean, median, mode, range, q1, q3, iqr, variance, stdDev, rows, bins }`

- [ ] **Step 1: Write failing calculator & validator tests (incl. all 5 Review Focus cases)**
  - `computeQuadraticMetrics(0, 2, 1)` returns `isDegenerate: true`, `roots: []`, no `NaN`.
  - `computeQuadraticMetrics(1, 2, -1)` returns `vertex: { x: 2, y: -1 }`, `extremumKind: 'min'`, `roots: [1, 3]`.
  - `computeTrigMetrics(30, 10)` returns `sin ≈ 0.5`, exact label `'1/2'`; clamping rejects `0`/`90` safely.
  - `classifyLinePair(0.5, 1, -2, 3)` → `'perpendicular'`; `classifyLinePair(2, 1, 2, -4)` → `'parallel'`; `classifyLinePair(2, 1, 2, 1)` → `'coincident'`.
  - `computeDispersionMetrics({ kind: 'grouped', groups: [{lower:50,upper:60,freq:4}, {lower:60,upper:70,freq:10}, {lower:70,upper:80,freq:14}, {lower:80,upper:90,freq:12}, {lower:90,upper:100,freq:6}, {lower:100,upper:110,freq:4}] })` (matching PDF p. 106 Q12!) computes exact midpoint mean & population `σ` cleanly; empty / `totalFreq=0` / `upper<=lower` returns `{ valid: false, error: '...' }` without `NaN`; single value returns `stdDev: 0`.
  - Validators reject bad ranges, empty datasets, non-finite numbers, invalid `datasetMode`.
- [ ] **Step 2: Run test to verify failure**
  - Run: `npx vitest run src/components/mindsmith/__tests__/MathSimTiles.test.tsx`
  - Expected: FAIL (`mathSimCalculators` missing).
- [ ] **Step 3: Implement types, `mathSimCalculators.ts`, and `validation.ts` validators**
  - Use population variance ($\frac{\sum f (x - \bar{x})^2}{\sum f}$), which matches the Egyptian Prep 3 curriculum standard ($\sigma = \sqrt{\frac{\sum (x-\bar{x})^2}{n}}$).
  - Exact epsilon `1e-6` for `classifyLinePair` and `computeQuadraticMetrics` degeneracy (`Math.abs(a) < 1e-9`).
- [ ] **Step 4: Run tests to verify PASS**
  - Run: `npx vitest run src/components/mindsmith/__tests__/MathSimTiles.test.tsx`
  - Expected: PASS.
- [ ] **Step 5: Commit**
  - `git add src/types/curriculum.ts src/components/mindsmith/mathSimCalculators.ts src/content/validation.ts src/components/mindsmith/__tests__/MathSimTiles.test.tsx && git commit -m "feat(math): add interactive math sim contracts, validators, and pure calculators"`

---

### Task 5: React/SVG Interactive Sim Components & Dispatch Wiring

**Files:**
- Create: `src/components/mindsmith/MathSimTiles.tsx`
- Modify: `src/components/mindsmith/FlowAndSimTiles.tsx:1255-1280`
- Test: `src/components/mindsmith/__tests__/MathSimTiles.test.tsx`

**Interfaces:**
- Consumes: `mathSimCalculators.ts` + validators from Task 4.
- Produces: `QuadraticExplorerView`, `TrigRightTriangleView`, `LineSlopeExplorerView`, `DispersionLabView` dispatched cleanly from `InteractiveSimTileView` in `FlowAndSimTiles.tsx` (preserving `linearModel`, `trapDetector`, and `gansArena`).

- [ ] **Step 1: Write failing React component tests for all 4 sim views**
  - `QuadraticExplorerView`: changes slider `a` to `0` → displays linear notice with no `NaN`; changes `h`/`k` → updates vertex and axis readout; triggers `onAttempt` when `targetChallenge` is checked.
  - `TrigRightTriangleView`: clicks `30°` preset → displays exact `1/2`, `√3/2`, `1/√3` labels and updates SVG triangle; checks keyboard slider `aria-label`.
  - `LineSlopeExplorerView`: adjusts `m2` to match `m1` → displays `'متوازيان'`; adjusts to `-1/m1` → displays `'متعامدان'`.
  - `DispersionLabView`: switches/renders `grouped` mode with `المجموعات` table, updates a frequency input → recalculates `الوسط الحسابي`, `الانحراف المعياري`, and SVG histogram bars; handles `freq = 0` for all rows cleanly with Arabic error message.
  - Verify `InteractiveSimTileView` dispatches all 4 modes and `validateLessonTile` returns `[]` for valid instances.
- [ ] **Step 2: Run test to verify failure**
  - Run: `npx vitest run src/components/mindsmith/__tests__/MathSimTiles.test.tsx`
  - Expected: FAIL (`MathSimTiles` missing).
- [ ] **Step 3: Implement `MathSimTiles.tsx` and wire into `FlowAndSimTiles.tsx`**
  - Theme-matched pure inline SVG (`#006E5A`, `#009179`, `#163A3A`, `#E5F1EE`, `#B91C3C`), `role="img"` + `<title>`/`aria-label`, `<input type="range">` with Arabic `aria-label`, reset button, `dir="ltr"` for math formulas/axes.
  - Keep existing `linearModel`, `trapDetector`, and `gansArena` paths untouched.
- [ ] **Step 4: Run full validation suite (`typecheck`, `npm test`, `npm run test:e2e`)**
  - Run: `npm run typecheck; npm test; npm run test:e2e`
  - Expected: 0 type errors, all unit and E2E suites PASS.
- [ ] **Step 5: Commit, push, and open PR for M0**
  - `git add src/components/mindsmith/MathSimTiles.tsx src/components/mindsmith/FlowAndSimTiles.tsx src/components/mindsmith/__tests__/MathSimTiles.test.tsx && git commit -m "feat(math): implement 4 interactive React/SVG math simulators"`
  - `git push -u origin feat/math-extraction-and-sims`
  - Open PR via `gh pr create --base main --head feat/math-extraction-and-sims` and wait for GitHub Actions `verify` to pass.

---

## Self-Review Check
- **Spec coverage:** Datalab extraction & map → Task 1; Grading fix → Task 2; `workedExample` tile → Task 3; 4 sims (incl. `grouped` class intervals) + validators → Tasks 4 & 5; Review Focus (5 edge cases) → tested in Tasks 2, 4, 5. Unit 1–4 content PRs (`M1–M4`) follow in separate unit plans once M0 lands and the Datalab map is finalized.
- **Type consistency:** Exact names match across tasks (`normalizeMathToken`, `WorkedExampleTileData`, `computeQuadraticMetrics`, `computeTrigMetrics`, `classifyLinePair`, `computeDispersionMetrics`, `QuadraticExplorerView`, `TrigRightTriangleView`, `LineSlopeExplorerView`, `DispersionLabView`).
- **Proportion:** Concise signatures + assertions; zero bloated source dumps.
