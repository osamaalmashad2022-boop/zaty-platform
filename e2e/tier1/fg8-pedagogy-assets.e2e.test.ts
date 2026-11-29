import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  getAllLessons,
  getAllStations,
  getExamQuizPool,
  getStationById,
  getStationQuizItems,
} from '@/content';
import { COURSE_CATALOG } from '@/content/catalog';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';

function parseVttSeconds(ts: string): number {
  const parts = ts.trim().split(':');
  if (parts.length === 3) {
    return Number(parts[0]) * 3600 + Number(parts[1]) * 60 + Number(parts[2]);
  }
  return Number(parts[0]) * 60 + Number(parts[1]);
}

describe('Tier 1 — FG8: Curriculum Pedagogy, Quiz Banks, Media, VTT & Study Guides', () => {
  it('T1.8.1: catalog counts (92 Term 2 quiz items, 32 in Station 10) match real exports with zero authoring leaks', () => {
    const term2Manifest = COURSE_CATALOG.find((c) => c.id === 'prep3-term2-ict')!;
    expect(term2Manifest.quizCount).toBe(92);
    expect(getExamQuizPool(undefined, undefined, 'prep3-term2')).toHaveLength(92);
    expect(getStationQuizItems('station-10')).toHaveLength(32);

    const lesson103 = getStationById('station-10')!.lessons.find((l) => l.id === '10.3')!;
    expect(JSON.stringify(lesson103)).toContain('32');

    for (const lesson of getAllLessons()) {
      const serialized = JSON.stringify(lesson);
      expect(serialized).not.toMatch(/Export\s+[ABC]\b|Mindsmith/i);
    }
  });

  it('T1.8.2: study guides (1..15) contain zero fake Term 2 citations (pp. 4-92) or طالب, and Term 2 + 4/6/9 are in Arabic', () => {
    for (let n = 1; n <= 15; n += 1) {
      const guidePath = path.resolve(process.cwd(), `docs/reports/station-${n}-study-guide.md`);
      expect(fs.existsSync(guidePath), `Missing ${guidePath}`).toBe(true);
      const text = fs.readFileSync(guidePath, 'utf8');
      expect(text, `Forbidden word طالب in station-${n}`).not.toMatch(
        /(?<![\p{L}\p{M}])(?:ال)?(?:طالب|طلاب|طالبة|طالبات)(?![\p{L}\p{M}])/u,
      );

      if (n >= 10) {
        expect(text, `Fake Term 2 textbook citation in station-${n}`).not.toMatch(
          /كتاب الوزارة|صفحة \d+|ص\s*[٠-٩0-9]+|\bpp\.\s*4[–-]92/i,
        );
        expect((text.match(/[\u0600-\u06FF]/g) ?? []).length).toBeGreaterThan(200);
      }
      if (n === 4 || n === 6 || n === 9) {
        expect((text.match(/[\u0600-\u06FF]/g) ?? []).length).toBeGreaterThan(200);
      }
    }
  });

  it('T1.8.3: Term 2 11.1-15.3 exhibit Worked-Example Fading (codeView -> fillLine -> freeRun) + PRIMM + >=4 additionalSources', () => {
    for (const station of getAllStations('prep3-term2')) {
      for (const lesson of station.lessons) {
        expect(lesson.additionalSources.length).toBeGreaterThanOrEqual(4);
        const types = new Set(lesson.additionalSources.map((s) => s.type));
        expect(types.has('summary')).toBe(true);
        expect(types.has('faq')).toBe(true);
        expect(types.has('mindmap')).toBe(true);
        expect(types.has('glossary')).toBe(true);

        if (lesson.stationId !== 'station-10') {
          const blocks = lesson.cards.flatMap((c) => c.blocks);
          const firstCodeViewIdx = blocks.findIndex((b) => b.type === 'codeView');
          const firstFillIdx = blocks.findIndex(
            (b) => b.type === 'codeLab' && b.data.mode === 'fillLine',
          );
          const firstFreeIdx = blocks.findIndex(
            (b) => b.type === 'codeLab' && b.data.mode === 'freeRun',
          );

          expect(firstCodeViewIdx, `${lesson.id} missing codeView`).toBeGreaterThanOrEqual(0);
          expect(firstFillIdx, `${lesson.id} missing fillLine`).toBeGreaterThanOrEqual(0);
          expect(firstFreeIdx, `${lesson.id} missing freeRun`).toBeGreaterThanOrEqual(0);
          expect(firstCodeViewIdx).toBeLessThan(firstFillIdx);
          expect(firstFillIdx).toBeLessThan(firstFreeIdx);
          expect(blocks.some((b) => b.type === 'predictOutput')).toBe(true);
          expect(blocks.some((b) => b.type === 'spotBug')).toBe(true);
        }
      }
    }
  });

  it('T1.8.4: all 15 quiz banks have balanced answer positions (<=40%), >=25-char feedbacks, fixed s9-mcq-1, and Arabic digits in Station 13', () => {
    for (const station of getAllStations()) {
      const staticCounts = [0, 0, 0, 0];
      const runtimeCounts = [0, 0, 0, 0];
      let mcqTotal = 0;

      for (const item of station.quizBank) {
        expect(item.explanation.trim().length).toBeGreaterThanOrEqual(25);
        for (const opt of item.options) {
          expect(opt.feedback.trim().length).toBeGreaterThanOrEqual(25);
        }
        if (item.kind !== 'trueFalse') {
          mcqTotal += 1;
          const sIdx = item.options.findIndex((o) => o.isCorrect);
          staticCounts[sIdx] += 1;
          const rIdx = shuffleOptionsDeterministically(item.id, item.options).findIndex(
            (o) => o.isCorrect,
          );
          runtimeCounts[rIdx] += 1;
        }
      }

      if (mcqTotal >= 3) {
        expect(Math.max(...staticCounts) / mcqTotal).toBeLessThanOrEqual(0.4);
        expect(Math.max(...runtimeCounts) / mcqTotal).toBeLessThanOrEqual(0.4);
      }
    }

    const s9Mcq1 = getStationQuizItems('station-9').find((q) => q.id === 's9-mcq-1')!;
    expect(s9Mcq1).toBeDefined();
    expect(s9Mcq1.question).not.toContain('.replace(');

    const s13Text = JSON.stringify(getStationQuizItems('station-13'));
    expect(s13Text).not.toMatch(/[\u0AB0-\u0ABF\u06F0-\u06F9]/);
  });

  it('T1.8.5: infographics 11-1..15-1 & R1 thumbs are crisp PNGs wired to posters, and all .vtt cues are <=10.5s', () => {
    const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const file of [
      'infographic-11-1.png',
      'infographic-12-1.png',
      'infographic-13-1.png',
      'infographic-14-1.png',
      'infographic-15-1.png',
      'video-1-1-thumb.png',
      'video-2-1-thumb.png',
      'video-4-2-thumb.png',
    ]) {
      const fullPath = path.resolve(process.cwd(), 'public/media', file);
      expect(fs.existsSync(fullPath), `Missing ${file}`).toBe(true);
      const stat = fs.statSync(fullPath);
      expect(stat.size).toBeGreaterThanOrEqual(300 * 1024);
      expect(stat.size).toBeLessThan(25 * 1024 * 1024);
      const head = fs.readFileSync(fullPath).subarray(0, 8);
      expect(head.equals(pngMagic), `${file} invalid PNG magic`).toBe(true);
    }

    const posterCheck = (lessonId: string, expectedPoster: string) => {
      const lesson = getStationById(`station-${lessonId.split('.')[0]}`)!.lessons.find(
        (l) => l.id === lessonId,
      )!;
      const hasPoster = lesson.cards
        .flatMap((c) => c.blocks)
        .some((b) => b.type === 'mediaPlayer' && b.data.poster === expectedPoster);
      expect(hasPoster, `Lesson ${lessonId} missing poster ${expectedPoster}`).toBe(true);
    };
    posterCheck('1.1', '/media/video-1-1-thumb.png');
    posterCheck('2.1', '/media/video-2-1-thumb.png');
    posterCheck('4.2', '/media/video-4-2-thumb.png');

    const mediaDir = path.resolve(process.cwd(), 'public/media');
    const vttFiles = fs.readdirSync(mediaDir).filter((f) => f.endsWith('.vtt'));
    expect(vttFiles.length).toBeGreaterThanOrEqual(34);
    for (const vttFile of vttFiles) {
      const content = fs.readFileSync(path.join(mediaDir, vttFile), 'utf8');
      const lines = content.split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.includes('-->')) continue;
        const match =
          /^((?:\d{2,}:)?\d{2}:\d{2}\.\d{3})\s+-->\s+((?:\d{2,}:)?\d{2}:\d{2}\.\d{3})(?:\s|$)/.exec(
            trimmed,
          );
        expect(match, `${vttFile} malformed VTT cue timing line: ${line}`).not.toBeNull();
        const duration = parseVttSeconds(match![2]!) - parseVttSeconds(match![1]!);
        expect(duration, `${vttFile} cue > 10.5s: ${line}`).toBeLessThanOrEqual(10.5);
        expect(duration, `${vttFile} cue <= 0s: ${line}`).toBeGreaterThan(0);
      }
    }
  });
});
