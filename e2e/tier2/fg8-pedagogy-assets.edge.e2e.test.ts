import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getAllLessons, getFlashcardsByStation, getStationById } from '@/content';

describe('Tier 2 — FG8 Edge: Known-to-Unknown, Anti-Spoiler Chips/Hints, VTT Integrity & R1 Assets', () => {
  it('T2.8.1: zero Known-to-Unknown violations in Station 1-3 flashcards/early lessons and Station 13-14 Term 2 flashcards', () => {
    const earlyLesson12 = JSON.stringify(getStationById('station-1')!.lessons.find((l) => l.id === '1.2')!);
    expect(earlyLesson12).not.toMatch(/\bwhile\b|\belif\b|\.sort\(/);

    const s3Cards = JSON.stringify(getFlashcardsByStation('station-3'));
    expect(s3Cards).not.toMatch(/isdigit|isupper|\bTuple\b|\bDictionary\b/);

    const s13Cards = JSON.stringify(getFlashcardsByStation('station-13'));
    expect(s13Cards).not.toMatch(/import\s+nltk|import\s+cv2/);

    const s14Cards = JSON.stringify(getFlashcardsByStation('station-14'));
    expect(s14Cards).not.toMatch(/import\s+cv2|import\s+nltk/);
  });

  it('T2.8.2: codeLab blocks never leak verbatim multi-line solutionCode inside quickChips or hints[0]', () => {
    for (const lesson of getAllLessons()) {
      for (const card of lesson.cards) {
        for (const block of card.blocks) {
          if (block.type !== 'codeLab') continue;
          const sol = block.data.solutionCode.trim();
          const chips = block.data.quickChips ?? [];
          if (sol.includes('\n') || block.data.mode === 'freeRun') {
            expect(
              chips.some((chip) => chip.trim() === sol),
              `Solution leaked verbatim in quickChips on ${lesson.id}/${block.id}`,
            ).toBe(false);
          }
          if (block.data.hints && block.data.hints.length > 0 && sol.length >= 12) {
            expect(
              block.data.hints[0]!.includes(sol),
              `Full solution leaked in hints[0] on ${lesson.id}/${block.id}`,
            ).toBe(false);
          }
        }
      }
    }
  });

  it('T2.8.3: zero forbidden word طالب/طلاب/طالبة/طالبات appears in all 47 lessons or all 15 study guides', () => {
    const forbiddenLearnerRegex =
      /(?<![\p{L}\p{M}])(?:ال)?(?:طالب|طلاب|طالبة|طالبات)(?![\p{L}\p{M}])/u;

    const allLessons = getAllLessons();
    expect(allLessons).toHaveLength(47);
    for (const lesson of allLessons) {
      expect(JSON.stringify(lesson), `Forbidden word in lesson ${lesson.id}`).not.toMatch(
        forbiddenLearnerRegex,
      );
    }

    for (let n = 1; n <= 15; n += 1) {
      const guide = fs.readFileSync(
        path.resolve(process.cwd(), `docs/reports/station-${n}-study-guide.md`),
        'utf8',
      );
      expect(guide, `Forbidden word in station-${n}-study-guide.md`).not.toMatch(
        forbiddenLearnerRegex,
      );
    }
  });

  it('T2.8.4: all .vtt files have valid WEBVTT headers and strictly monotonic start < end timestamps', () => {
    const parseMs = (ts: string): number => {
      const [hms, ms] = ts.split('.');
      const parts = hms!.split(':').map(Number);
      const [h, m, s] = parts.length === 3 ? parts : [0, parts[0]!, parts[1]!];
      return ((h! * 60 + m!) * 60 + s!) * 1000 + Number(ms);
    };

    const mediaDir = path.resolve(process.cwd(), 'public/media');
    const vtts = fs.readdirSync(mediaDir).filter((f) => f.endsWith('.vtt'));
    expect(vtts.length).toBeGreaterThanOrEqual(34);

    for (const file of vtts) {
      const raw = fs.readFileSync(path.join(mediaDir, file), 'utf8').trimStart();
      expect(raw.startsWith('WEBVTT'), `${file} missing WEBVTT header`).toBe(true);

      let prevStart = -1;
      for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed.includes('-->')) continue;
        const m =
          /^((?:\d{2,}:)?\d{2}:\d{2}\.\d{3})\s+-->\s+((?:\d{2,}:)?\d{2}:\d{2}\.\d{3})(?:\s|$)/.exec(
            trimmed,
          );
        expect(m, `${file} malformed VTT cue timing line: ${line}`).not.toBeNull();
        const start = parseMs(m![1]!);
        const end = parseMs(m![2]!);
        expect(start, `${file} start >= end`).toBeLessThan(end);
        expect(start, `${file} non-monotonic cue`).toBeGreaterThanOrEqual(prevStart);
        prevStart = start;
      }
    }
  });

  it('T2.8.5: R1 video thumbnails remain intact and non-empty while Term 2 lessons keep sources: [] (no fake textbook citations)', () => {
    for (const thumb of ['video-1-1-thumb.png', 'video-2-1-thumb.png', 'video-4-2-thumb.png']) {
      const p = path.resolve(process.cwd(), 'public/media', thumb);
      expect(fs.existsSync(p)).toBe(true);
      expect(fs.statSync(p).size).toBeGreaterThan(100_000);
    }

    for (const lesson of getAllLessons('prep3-term2')) {
      expect(lesson.sources, `Term 2 lesson ${lesson.id} must have sources: []`).toEqual([]);
    }
  });
});
