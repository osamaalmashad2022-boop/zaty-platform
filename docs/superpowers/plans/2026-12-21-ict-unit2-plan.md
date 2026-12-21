# ICT Prep 3 Term 1 Unit 2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (with TDD & subagent reviews) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Author, verify, and activate Unit 2 (`الذكاء الاصطناعي والأمن السيبراني`, Lessons `2.1`–`2.4`, pp. 64–95, 102 textbook items) of `prep3-term1-ict`, reaching full 305-item Term 1 textbook coverage while reusing existing `linearModel`, `trapDetector`, and `gansArena` interactive simulations.

**Architecture:** Mirror Science Units 2–4 layout by placing Unit 2 files under `src/content/prep3-term1-ict/unit2/`, exporting `UNIT2_ICT_PACK`, appending it to `ICT_PREP3_TERM1_PACK.units`, registering 5 graded rubrics in `COURSE_RUBRICS`, precaching the 4 new lesson routes in `public/sw.js`, and extending `ictCurriculum.test.ts` with real Skulpt execution for Lesson 2.1 plus structural/pedagogical/terminology checks for all 4 lessons.

**Tech Stack:** TypeScript, React 19, Next.js 16 App Router, Vitest (`npm test`, `npm run test:e2e`), Skulpt worker (`skulpt-worker.js`).

**Spec:** [`docs/superpowers/specs/2026-12-21-ict-unit2-design.md`](../specs/2026-12-21-ict-unit2-design.md)

## Global Constraints

- Exact textbook item counts: L2.1 (`20 T/F + 20 MCQ + 1 graded SA = 41`), L2.2 (`0 T/F + 10 MCQ + 1 graded SA = 11`), L2.3 (`0 T/F + 10 MCQ + 1 graded SA = 11`), L2.4 (`18 T/F + 19 MCQ + 2 graded SA = 39`) → **Unit 2 total = 102**, **ICT Term 1 total = 305**.
- Zero banned learner terms (`طالب`/`طلاب`/`طالبة`/`طالبات`); exclusively `«متعلم»`. Zero fake Term 2 references. Zero Safari regex lookbehinds (`(?<=`, `(?<!`).
- Lesson 2.1 Python code (`predict_grade`) uses only taught Unit 1 constructs (`def`, `return`, `*`, `+`, variables, `print()`), never `elif`, `while`, `try/except`, `[]`, or non-textbook methods (`.isdigit`/`.isupper`). Consistently use `w` (weight) and `b` (bias), never the PDF's stray `m` typo.
- Every `linearModel`, `trapDetector`, and `gansArena` tile must pass `validateLessonTile` (`validateTrapDetectorData` requires >= 1 trap; `validateGansArenaData` requires >= 1 round).
- Feature branch `feat/ict-unit2` + PR to `main` per `D27`.

---

### Task 1: Lesson 2.1 (`u2-lesson1.ts`) — AI Prediction & Linear Model (41 items)
- [ ] Write `src/content/prep3-term1-ict/unit2/u2-lesson1.ts` (`ict-p3t1-u2-l1`, pp. 65–75) with Rule-Based vs ML `dataTable`, `interactiveSim` (`mode: 'linearModel'`), worked `codeView` (`predict_grade(x)`), `predictOutput`, `spotBug`, faded `codeLab` (`fillLine -> scaffolded -> freeRun`), graded `shortAnswer` rubric activity (`ICT_U2_L1_RUBRIC_ACTIVITY`), all 20 textbook T/F, and all 20 textbook MCQ (with Q16 `y = 8x + 20` and visually-verified Q20 `w = 5, b = 30`).
- [ ] Verify `u2-lesson1.ts` runs live in `skulpt-worker.js` via `verifyIctLessonContract`.

### Task 2: Lesson 2.2 (`u2-lesson2.ts`) — Intellectual Property & Privacy (11 items)
- [ ] Write `src/content/prep3-term1-ict/unit2/u2-lesson2.ts` (`ict-p3t1-u2-l2`, pp. 76–80) with `PII` / `TOS` (age 13+, ownership, Clear Data / right to delete), `interactiveSim` (`mode: 'trapDetector'`, `scene: 'aiChat'` / `'privacyAlert'`), `sortingBuckets`, `orderFlowBuilder` (Three Sources Rule), citation `accordion`, graded `shortAnswer` scenario (`ICT_U2_L2_RUBRIC_ACTIVITY`), and all 10 textbook MCQ.

### Task 3: Lesson 2.3 (`u2-lesson3.ts`) — Cyber Awareness & Risky Games (11 items)
- [ ] Write `src/content/prep3-term1-ict/unit2/u2-lesson3.ts` (`ict-p3t1-u2-l3`, pp. 81–86) with game categories & benefits `tabs`, `interactiveSim` (`mode: 'trapDetector'`, `scene: 'gamePopup'` covering Dark Patterns, Pay to Win, Loot Boxes, FOMO), global limits (1h weekend / 3h week), Parental Controls (`Google Family Link`, `Apple Screen Time` — fixing `Pabg` → `PUBG`), `checklist` of healthy alternatives, graded `shortAnswer` activity (`ICT_U2_L3_RUBRIC_ACTIVITY`), and all 10 textbook MCQ.

### Task 4: Lesson 2.4 (`u2-lesson4.ts`) — Deepfake & GANs (39 items)
- [ ] Write `src/content/prep3-term1-ict/unit2/u2-lesson4.ts` (`ict-p3t1-u2-l4`, pp. 87–95) with `interactiveSim` (`mode: 'gansArena'` Generator vs Discriminator rounds), `interactiveSim` (`mode: 'trapDetector'`, `scene: 'newsPost'`), all 5 visual/audio cues, all 5 detection tools (`Deepware Scanner`, `Sensity AI`, `Hive Moderation`, `In VID`, `Microsoft Video Authenticator`), risks & protection rules, 2 graded `shortAnswer` activities (p. 90 training + p. 90 analysis), all 18 textbook T/F, and all 19 textbook MCQ.

### Task 5: Flashcards, Exam Bank & Unit Pack Wiring
- [ ] Create `src/content/prep3-term1-ict/unit2/u2-flashcards.ts` (33 bilingual cards: 9 + 8 + 8 + 8).
- [ ] Create `src/content/prep3-term1-ict/unit2/u2-examBank.ts` (32 objective items: 24 `mcq`, 4 `matching`, 4 `sorting`, >= 25-char diagnostic feedback).
- [ ] Create `src/content/prep3-term1-ict/unit2/unit2.ts` (`UNIT2_ICT_PACK`, `mediaAssets: []`).
- [ ] Update `unit1.ts` (`ICT_PREP3_TERM1_PACK.units: [UNIT1_ICT_PACK, UNIT2_ICT_PACK]`, `prevLessonId`/`nextLessonId` linking `u1-l5` ↔ `u2-l1`), `src/content/catalog.ts`, `src/content/index.ts`, `src/content/rubrics.ts`, and `public/sw.js`.

### Task 6: Tests, Whole-Branch Review & PR
- [ ] Extend `ictCurriculum.test.ts`, `curriculum.test.ts`, `swCache.test.ts`, and affected UI/E2E tests (`coreScreens.test.tsx`, `multiCourseSwitching.test.tsx`, `fg1-catalog-routes.e2e.test.tsx`, `fg8-*`).
- [ ] Run `npm run typecheck`, `npm test`, `npm run test:e2e`, `npm run build`.
- [ ] Dispatch fresh-context code review subagent, fix findings, commit on `feat/ict-unit2`, push, open PR to `main`, trigger `@coderabbitai review`.
