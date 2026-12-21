# ICT Prep 3 Term 1 Unit 2 Media Package Implementation Plan

**Goal:** Produce and integrate all 36 unique media assets (9 per lesson × 4 lessons) for `prep3-term1-ict` Unit 2 (Lessons 2.1–2.4) under `public/media/ict/u2/`, wiring them into `u2-lesson1..4.ts`, `unit2.ts`, and test suites.

**Spec:** [`docs/superpowers/specs/2026-12-21-ict-unit2-media-design.md`](../specs/2026-12-21-ict-unit2-media-design.md)

## Tasks

- [x] **Task 1: Isolated Sources & Notebook Setup**
  - Slice `ict_u2_verbatim.txt` (PDF pp. 64–95) into 4 isolated sources (`u2_l1.txt`..`u2_l4.txt`), fixing `m`→`w`, `Pabg`→`PUBG`, and `طالب`→`متعلم`.
  - Create Notebook `تكنولوجيا المعلومات 3 إعدادي - الترم الأول: الوحدة الثانية (منصة ذاتي)` and upload all 4 sources with `wait=true`.
- [x] **Task 2: Local Visual Diagrams (16 PNGs)**
  - Render 4 `cover-l{1..4}.png`, 8 `fig-*.png`, and 4 `mindmap-l{1..4}.png` via headless Chrome HTML→PNG matching Unit 1 brand design (`#006E5A`, `#FF6B4A`, `#FAF8F5`), visually inspect every PNG via `read_file`.
- [x] **Task 3: Gemini Notebook Studio Media (12 Artifacts — after user confirmation)**
  - Generate 4 `infographic`, 4 `audio` (`deep_dive`/`short`, `ar`), and 4 `video` (`explainer`, `ar`) using per-lesson `source_ids`.
  - Download, convert `.m4a`→`.mp3` via `ffmpeg`, verify `< 25 MB`, visually inspect all 4 infographics.
- [x] **Task 4: Accurate VTT Subtitles & Transcripts (8 `.vtt` files)**
  - Probe real durations with `ffprobe`, transcribe real audio/video speech strictly to `«متعلم»`, author monotonic `WEBVTT` files (`<= 15s` per cue).
- [x] **Task 5: Wire Code & Update Tests**
  - Update `u2-lesson1..4.ts` (`coverImage`, `heroBanner.data.image`, 2 `fig-*.png`, closing `reviewMap` section, 9 `mediaAssets`), `unit2.ts` (`ALL_UNIT2_ICT_MEDIA_ASSETS`, 36 files; `ICT_PREP3_TERM1_PACK` totals 81).
  - Update `ictCurriculum.test.ts`, `curriculum.test.ts`, `media.test.ts`, `fg8-pedagogy-assets.e2e.test.ts`, `fg8-pedagogy-assets.edge.e2e.test.ts`.
- [x] **Task 6: Verify, Review, PR & R2 Upload**
  - Run `npm run typecheck`, `npm test`, `npm run test:e2e`, `npm run build` (all passed).
  - Run whole-branch review, push `feat/ict-unit2-media`, open PR #32, resolve CodeRabbit review (`SUCCESS`, merged at `4be0735`).
  - Upload all 36 files in `public/media/ict/u2/` to Cloudflare R2 (`zaty-media`, verified `36/36` HTTP `200`, `8/8` HTTP `206`).
  - Deploy live Worker `zaty` (`6e059d2f-3ad3-417c-b5e5-808ebd7e1bb1`) at `https://zaty.zaty-learn.workers.dev`.
