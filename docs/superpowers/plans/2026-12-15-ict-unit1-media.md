# ICT Prep 3 Term 1 Unit 1 Media Package Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (with `image-generator` & subagent code/test reviews) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce and integrate all 45 unique Science-parity media assets (9 per lesson: `cover-l{n}.png` reused as video poster, 2 `fig-*.png`, `mindmap-l{n}.png`, `infographic-l{n}.png`, `summary-l{n}.mp3/.vtt`, `video-l{n}.mp4/.vtt`) for `prep3-term1-ict` Unit 1 (Lessons 1.1–1.5) into `public/media/ict/u1/`, TypeScript lesson packs, and pedagogy/asset test suites.

**Architecture:** Use a single dedicated NotebookLM notebook (`تكنولوجيا المعلومات 3 إعدادي - الترم الأول: الوحدة الأولى (منصة ذاتي)`) populated with 5 isolated lesson text sources (`L1`..`L5`) derived from textbook pages 4–63 plus pedagogical boundaries. Generate all 5 audios (`m4a → mp3` via `ffmpeg`), 5 explainer videos (`mp4`), and 5 Arabic infographics (`png`) via `gemini-notebook-mcp` using strict per-lesson `source_ids`, while generating all 5 lesson covers (`cover-l1..l5.png`), 10 Dual-Coding diagrams (`fig-*.png`), and 5 mindmap posters (`mindmap-l1..l5.png`) via `image-generator` (Nano Banana), visually inspecting every PNG before wiring into `lesson1.ts`–`lesson5.ts`, `unit1.ts`, and test gates.

**Tech Stack:** Gemini Notebook MCP (`gemini-notebook-mcp`), `image-generator` subagent, `ffmpeg` / `ffprobe`, TypeScript (`prep3-term1-ict`), Vitest (`npm test`, `npm run test:e2e`), Next.js (`npm run build`).

**Spec:** [`docs/superpowers/specs/2026-12-15-ict-unit1-media-design.md`](../specs/2026-12-15-ict-unit1-media-design.md)

## Global Constraints

- Strict Known-to-Unknown isolation per lesson: L1 covers computational thinking + `input()`/`int()`/`float()`/`if-else`/`for..range` (never `[]`, `def`, `while`, `elif`); L2 covers flowcharts + algorithms + AI/ML/DL (`for` search); L3 covers Strings + Lists (`append`, `remove`, `len`, indexing, no mandatory `isdigit`/`isupper`); L4 covers `def` + `return` + local scope; L5 covers `try`/`except ValueError`/`ZeroDivisionError` + `while True`/`break`.
- Zero banned learner terms: exclusively `«متعلم»` across `src/`, `public/`, `.vtt`, and `transcript` (never `طالب`/`طلاب`/`طالبة`/`طالبات`).
- File size cap: every file under `public/media/ict/u1/` must satisfy `0 < size < 25 * 1024 * 1024` bytes (25 MB Cloudflare Pages cap), valid PNG (`89 50 4E 47 0D 0A 1A 0A`) or MP4 (`ftyp`) headers.
- VTT validity: every `.vtt` file starts with `WEBVTT`, has monotonic non-decreasing cue start timestamps, `end > start`, and every cue duration `<= 15` seconds, matching `durationSec` and `transcript`.
- Parity rule: `new Set(onDisk under public/media/ict/u1)` MUST exactly equal `new Set(getCourseMediaAssets('prep3-term1-ict'))`.

## Review Focus

- Stale pre-media assertions in `ictCurriculum.test.ts`, `media.test.ts`, and `fg8-pedagogy-assets.edge.e2e.test.ts` expecting `mediaAssets: []`, `coverImage: ''`, or `mediaRoot: ['science']` — update alongside tests for all 45 ICT assets.
- Safari regex lookbehinds (`(?<=`, `(?<!`) accidentally introduced when editing scripts or tests — verify clean via existing `fg8` check.
- Video `.mp4` downloads exceeding 25 MB — check file sizes immediately after download and re-encode via `ffmpeg` (`-c:v libx264 -crf 26 -preset medium -movflags +faststart`) if any file reaches `>= 23 MB`.
- Garbled Arabic glyphs or Known-to-Unknown code leaks inside AI-generated PNGs (`cover-*`, `fig-*`, `mindmap-*`, `infographic-*`) — visually inspect every PNG with `read_file` and regenerate if defective.
- Audio/video duration & `.vtt` drift — probe real media duration via `ffprobe` and align `.vtt` cues + `transcript` strictly to the real spoken content.

---

### Task 1: Create Isolated Lesson Sources & NotebookLM Studio Media (5 Audios + 5 Videos + 5 Infographics)

**Files:**
- Scratch: `scratch/sources/l1.txt` .. `l5.txt`
- Create: `public/media/ict/u1/summary-l{1..5}.mp3`
- Create: `public/media/ict/u1/infographic-l{1..5}.png`
- Create: `public/media/ict/u1/video-l{1..5}.mp4`

- [ ] **Step 1:** Extract textbook pages 4–63 from `docs/sources/ICT_ARABIC_Prp3_TR1.pdf` into a local scratch file (outside git, e.g. `scratch/ict_unit1_verbatim.txt`), then slice it cleanly into 5 self-contained source docs (`l1.txt`: pp. 4–17, `l2.txt`: pp. 18–30, `l3.txt`: pp. 31–42, `l4.txt`: pp. 43–52, `l5.txt`: pp. 53–63), each prepended with strict lesson scope boundaries and `متعلم`-only terminology guidance.
- [ ] **Step 2:** Create Gemini Notebook `"تكنولوجيا المعلومات 3 إعدادي - الترم الأول: الوحدة الأولى (منصة ذاتي)"` via `notebook_create` and upload all 5 isolated text sources via `source_add(wait=true)` recording their `source_id`s.
- [ ] **Step 3:** Generate per-lesson `infographic`, `audio` (`deep_dive`/`short`, `language="ar"`), and `video` (`explainer`, `language="ar"`, `visual_style="classic"`) in controlled parallel waves passing ONLY that lesson's `[source_id]` and `confirm=True`, polling via `studio_status` until completed.
- [ ] **Step 4:** Download all 15 Studio artifacts via `download_artifact(wait=true)`, convert `.m4a` audios to `.mp3` via `ffmpeg -y -i input.m4a -codec:a libmp3lame -b:a 96k output.mp3` (keeping < 25 MB, clear speech), verify every MP4 is `< 25 MB` (re-encode with `ffmpeg` only if needed), place all 15 files into `public/media/ict/u1/`, verify binary headers + sizes, and visually inspect all 5 `infographic-l{1..5}.png` files via `read_file`.

---

### Task 2: Generate Custom Covers, Concept Diagrams & Mind Maps via `image-generator` (20 PNGs)

**Files:**
- Create: `public/media/ict/u1/cover-l{1..5}.png` (5 files)
- Create: `public/media/ict/u1/fig-*.png` (10 files: 2 per lesson per spec §3)
- Create: `public/media/ict/u1/mindmap-l{1..5}.png` (5 files)

- [ ] **Step 1:** Invoke `image-generator` in focused waves to generate the 5 lesson covers (`cover-l1..l5.png`, landscape `16:10`, matching `#006E5A` teal + `#FF6B4A` coral + `#FAF8F5` light warm palette, Arabic textbook theme without garbled small body paragraphs).
- [ ] **Step 2:** Invoke `image-generator` to generate the 10 Dual-Coding diagrams (`fig-computational-thinking.png`, `fig-python-io-flow.png`, `fig-flowchart-symbols.png`, `fig-ai-ml-dl-venn.png`, `fig-indexing-immutability.png`, `fig-list-operations.png`, `fig-function-anatomy.png`, `fig-local-scope.png`, `fig-try-except-flow.png`, `fig-while-true-loop.png`), explicitly enforcing Known-to-Unknown Python code rules per lesson.
- [ ] **Step 3:** Invoke `image-generator` to generate the 5 mind map posters (`mindmap-l1..l5.png`, clean central hub + 4–5 color-coded branches matching lesson objectives).
- [ ] **Step 4:** Copy/move validated PNGs directly into `public/media/ict/u1/`, visually inspect EVERY PNG via `read_file` for Arabic legibility and technical accuracy (regenerate any flawed diagram), and verify PNG magic headers + `< 25 MB`.

---

### Task 3: Transcribe & Author Accurate VTT Subtitles + Lesson Transcripts (10 `.vtt` files)

**Files:**
- Create: `public/media/ict/u1/summary-l{1..5}.vtt` (5 files)
- Create: `public/media/ict/u1/video-l{1..5}.vtt` (5 files)
- Scratch: `scratch/ict_media_transcripts.json` (storing exact `durationSec`, `transcript`, and cue arrays per file)

- [ ] **Step 1:** Probe real durations (`durationSec`) of all 5 `.mp3` and 5 `.mp4` files using `ffprobe`.
- [ ] **Step 2:** Inspect/transcribe each `.mp3` and `.mp4` audio track directly (via multimodal `read_file` / audio track check), normalizing any speaker reference strictly to `«متعلم»` (zero `طالب`/`طلاب`/`طالبة`/`طالبات`).
- [ ] **Step 3:** Write all 10 `WEBVTT` files (`summary-l{1..5}.vtt` & `video-l{1..5}.vtt`) with accurate cue timings strictly matching spoken speech (`end > start`, monotonic non-decreasing `start`, each cue `<= 15s`, zero banned terms), and store full plain-text transcripts in `scratch/ict_media_transcripts.json` for Task 4.

---

### Task 4: Wire Media Assets, Concept Figures & `reviewMap` Sections into `prep3-term1-ict`

**Files:**
- Modify: `src/content/prep3-term1-ict/lesson1.ts`
- Modify: `src/content/prep3-term1-ict/lesson2.ts`
- Modify: `src/content/prep3-term1-ict/lesson3.ts`
- Modify: `src/content/prep3-term1-ict/lesson4.ts`
- Modify: `src/content/prep3-term1-ict/lesson5.ts`
- Modify: `src/content/prep3-term1-ict/unit1.ts`

- [ ] **Step 1:** Update each lesson file (`lesson1.ts`..`lesson5.ts`):
  - Set `coverImage: 'ict/u1/cover-l{n}.png'` and `heroBanner.data.image: 'ict/u1/cover-l{n}.png'`.
  - Populate `mediaAssets` with all 9 unique files for that lesson (`cover-l{n}.png` is reused as `video.poster`).
  - Insert the 2 `fig-*.png` `imageTile`s (`zoomable: true`, accurate `alt`/`caption`) into their target `concept` sections per Spec §3.
  - Append a closing `reviewMap` section (`ict-p3t1-u1-l1-s8`, and `ict-p3t1-u1-l{2..5}-s7`) containing:
    1. `mindmap` `imageTile` with `src: 'ict/u1/mindmap-l{n}.png'`, `kind: 'mindmap'`, and rich structured `branches: MindMapBranchItem[]`.
    2. `infographic` `imageTile` with `src: 'ict/u1/infographic-l{n}.png'`, `kind: 'infographic'`.
    3. `mediaPlayer` (`kind: 'audio'`, `summary-l{n}.mp3`, `summary-l{n}.vtt`, real `durationSec`, `transcript`).
    4. `mediaPlayer` (`kind: 'video'`, `video-l{n}.mp4`, `video-l{n}.vtt`, `poster: 'ict/u1/cover-l{n}.png'`, real `durationSec`, `aspect: 'landscape'`, `transcript`).
- [ ] **Step 2:** Update `src/content/prep3-term1-ict/unit1.ts` to aggregate `ALL_UNIT1_ICT_MEDIA_ASSETS` into `UNIT1_ICT_PACK.mediaAssets` and `ICT_PREP3_TERM1_PACK.mediaAssets` (45 unique files).

---

### Task 5: Update Unit, Storage & E2E Pedagogy Asset Tests

**Files:**
- Modify: `src/content/__tests__/ictCurriculum.test.ts`
- Modify: `src/content/__tests__/curriculum.test.ts`
- Modify: `src/lib/storage/__tests__/media.test.ts`
- Modify: `e2e/tier1/fg8-pedagogy-assets.e2e.test.ts`
- Modify: `e2e/tier2/fg8-pedagogy-assets.edge.e2e.test.ts`

- [ ] **Step 1:** Update `ictCurriculum.test.ts` to assert all 5 ICT lessons have non-empty `coverImage`, 9 declared `mediaAssets`, `heroBanner.data.image === coverImage`, 2 `fig-*` `imageTile`s, a `reviewMap` section (`mindmap` + `branches`, `infographic`, `audio`, `video`), and update mock fixtures cleanly (`mediaAssets: []` only on synthetic fixtures if needed).
- [ ] **Step 2:** Update `curriculum.test.ts` and `fg8-pedagogy-assets.e2e.test.ts` / `fg8-pedagogy-assets.edge.e2e.test.ts` and `media.test.ts` so `public/media` allows `['ict', 'science']`, verifies all 45 ICT files exist on disk (`> 0` and `< 25 MB`), verifies PNG/MP4 binary headers for `ict/u1/`, and enforces `WEBVTT` + monotonic `<= 15s` cues + zero banned `طالب` terms across all 10 ICT `.vtt` files.
- [ ] **Step 3:** Also check `scripts/upload-r2-media.mjs` dry-run compatibility with `--dir=public/media/ict` (update help/default documentation only if needed).

---

### Task 6: Full Verification & Open Pull Request

- [ ] **Step 1:** Run `npm run typecheck`, `npm test`, `npm run test:e2e`, and `npm run build` — verify 100% pass with zero failures or skipped assertions.
- [ ] **Step 2:** Commit clean staged changes on `feat/ict-unit1-media`, push branch to origin, and create Pull Request to `main` via `gh pr create`.
