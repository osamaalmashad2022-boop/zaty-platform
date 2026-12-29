import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  getAllLessons,
  getExamBankForCourse,
  getFlashcardsForCourse,
  getLessonPack,
} from '@/content';
import { COURSE_RUBRICS } from '@/content/rubrics';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';

describe('Tier 2 — FG8 Edge: Known-to-Unknown, Anti-Spoiler Rubrics, Safari Regex & Media Integrity', () => {
  it('T2.8.1: Lesson 1 HgO & reactivity checks strictly follow their respective concept explanations', () => {
    const l1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')!;
    const s2 = l1.sections[1];
    const hgoTeachIdx = s2.tiles.findIndex(
      (t) => t.type === 'tabs' && JSON.stringify(t).includes('HgO'),
    );
    const hgoMcqIdx = s2.tiles.findIndex((t) => t.type === 'mcqQuestion');
    const hgoSaIdx = s2.tiles.findIndex((t) => t.type === 'shortAnswer');
    expect(hgoTeachIdx).toBeGreaterThanOrEqual(0);
    expect(hgoMcqIdx).toBeGreaterThan(hgoTeachIdx);
    expect(hgoSaIdx).toBeGreaterThan(hgoTeachIdx);

    const s4 = l1.sections[3];
    const stairIdx = s4.tiles.findIndex((t) => t.type === 'staircaseList');
    const sortIdx = s4.tiles.findIndex((t) => t.type === 'sortingBuckets');
    const mcqIdx = s4.tiles.findIndex((t) => t.type === 'mcqQuestion');
    expect(stairIdx).toBeGreaterThanOrEqual(0);
    expect(sortIdx).toBeGreaterThan(stairIdx);
    expect(mcqIdx).toBeGreaterThan(stairIdx);
  });

  it('T2.8.2: Graded shortAnswer tiles never leak verbatim modelAnswer in quickChips or hint', () => {
    for (const lesson of getAllLessons('prep3-term1-science')) {
      for (const sec of lesson.sections) {
        for (const tile of sec.tiles) {
          if (tile.type !== 'shortAnswer' || tile.data.ungraded) continue;
          const model = (tile.data.modelAnswer ?? '').trim();
          const chips = tile.data.quickChips ?? [];
          if (model.length >= 10) {
            expect(chips.some((c) => c.trim() === model)).toBe(false);
            if (tile.data.hint) {
              expect(tile.data.hint.includes(model)).toBe(false);
            }
          }
          expect(COURSE_RUBRICS[tile.data.questionId!]).toBeDefined();
        }
      }
    }
  });

  it('T2.8.3: Zero Safari-incompatible regex lookbehinds anywhere in src/ or public/ (outside vendor)', () => {
    const posLookbehind = '(' + '?<=';
    const negLookbehind = '(' + '?<!';

    const walk = (dir: string): string[] => {
      const out: string[] = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name === 'node_modules' || entry.name === 'vendor') continue;
          out.push(...walk(full));
        } else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) {
          out.push(full);
        }
      }
      return out;
    };

    const files = [
      ...walk(path.resolve(process.cwd(), 'src')),
      ...walk(path.resolve(process.cwd(), 'public')),
    ];
    for (const file of files) {
      if (file.endsWith('curriculum.test.ts')) continue;
      const raw = fs.readFileSync(file, 'utf8');
      const stripped = raw
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/^\s*\/\/.*$/gm, '');
      expect(stripped.includes(posLookbehind), `Lookbehind in ${file}`).toBe(false);
      expect(stripped.includes(negLookbehind), `Negative lookbehind in ${file}`).toBe(false);
    }
  });

  it('T2.8.4: Exam MCQ bank has balanced correct option positions (<=45%) and flashcards cover all 6 lessons', () => {
    const exam = getExamBankForCourse('prep3-term1-science');
    const mcqs = exam.filter((q): q is Extract<typeof q, { kind: 'mcq' }> => q.kind === 'mcq');
    const runtimeCounts = [0, 0, 0, 0];
    for (const q of mcqs) {
      const idx = shuffleOptionsDeterministically(q.id, q.options).findIndex((o) => o.isCorrect);
      runtimeCounts[idx] += 1;
    }
    expect(Math.max(...runtimeCounts) / mcqs.length).toBeLessThanOrEqual(0.45);

    for (const lessonId of [
      'sci-p3t1-u1-l1',
      'sci-p3t1-u1-l2',
      'sci-p3t1-u1-l3',
      'sci-p3t1-u2-l1',
      'sci-p3t1-u2-l2',
      'sci-p3t1-u2-l3',
      'sci-p3t1-u3-l1',
      'sci-p3t1-u3-l2',
      'sci-p3t1-u4-l1',
      'sci-p3t1-u4-l2',
    ]) {
      expect(getFlashcardsForCourse('prep3-term1-science', lessonId).length).toBeGreaterThanOrEqual(6);
    }
  });

  it('T2.8.5: PNG/JPG/SVG/MP4/MP3 assets across science, ict, social, math, arabic, and english have valid headers and clean media root', () => {
    const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const bannedRe = /(?:\u0627\u0644)?\u0637\u0627\u0644\u0628(?:\u0629|\u0627\u062a)?|(?:\u0627\u0644)?\u0637\u0644\u0627\u0628/;

    const assertUnitMediaHeaders = (
      subjectDir: string,
      specs: Array<{ unit: string; jpg?: number; png?: number; svg?: number; mp4?: number; mp3?: number }>,
    ) => {
      for (const spec of specs) {
        const dir = path.resolve(process.cwd(), 'public/media', subjectDir, spec.unit);
        const entries = fs.readdirSync(dir);

        if (spec.png !== undefined) {
          const pngs = entries.filter((f) => f.endsWith('.png'));
          expect(pngs).toHaveLength(spec.png);
          for (const f of pngs) {
            const head = fs.readFileSync(path.join(dir, f)).subarray(0, 8);
            expect(head.equals(pngMagic), `Invalid PNG header on ${subjectDir}/${spec.unit}/${f}`).toBe(true);
          }
        }
        if (spec.jpg !== undefined) {
          const jpgs = entries.filter((f) => f.endsWith('.jpg'));
          expect(jpgs).toHaveLength(spec.jpg);
          for (const f of jpgs) {
            const head = fs.readFileSync(path.join(dir, f)).subarray(0, 3);
            expect(head[0], `Invalid JPEG header in ${subjectDir}/${spec.unit}/${f}`).toBe(0xff);
            expect(head[1], `Invalid JPEG header in ${subjectDir}/${spec.unit}/${f}`).toBe(0xd8);
            expect(head[2], `Invalid JPEG header in ${subjectDir}/${spec.unit}/${f}`).toBe(0xff);
          }
        }
        if (spec.mp4 !== undefined) {
          const mp4s = entries.filter((f) => f.endsWith('.mp4'));
          expect(mp4s).toHaveLength(spec.mp4);
          for (const f of mp4s) {
            const head = fs.readFileSync(path.join(dir, f)).subarray(0, 12);
            expect(head.subarray(4, 8).toString('ascii'), `Invalid MP4 ftyp header on ${subjectDir}/${spec.unit}/${f}`).toBe('ftyp');
          }
        }
        if (spec.mp3 !== undefined) {
          const mp3s = entries.filter((f) => f.endsWith('.mp3'));
          expect(mp3s).toHaveLength(spec.mp3);
          for (const f of mp3s) {
            const head = fs.readFileSync(path.join(dir, f)).subarray(0, 3);
            const isId3 = head.toString('ascii') === 'ID3';
            const isMpegSync = head[0] === 0xff && (head[1]! & 0xe0) === 0xe0;
            expect(isId3 || isMpegSync, `Invalid MP3 header on ${subjectDir}/${spec.unit}/${f}`).toBe(true);
          }
        }
        if (spec.svg !== undefined) {
          const svgs = entries.filter((f) => f.endsWith('.svg'));
          expect(svgs).toHaveLength(spec.svg);
          for (const f of svgs) {
            const svg = fs.readFileSync(path.join(dir, f), 'utf8');
            expect(svg, `Missing role="img" on ${subjectDir}/${spec.unit}/${f}`).toContain('role="img"');
            expect(svg, `Missing <title> on ${subjectDir}/${spec.unit}/${f}`).toContain('<title');
            expect(svg, `Unsafe SVG script/handler on ${subjectDir}/${spec.unit}/${f}`).not.toMatch(/<script\b|\bon[a-z]+\s*=/i);
            expect(svg, `Banned term on ${subjectDir}/${spec.unit}/${f}`).not.toMatch(bannedRe);
          }
        }
      }
    };

    const mediaRoot = fs.readdirSync(path.resolve(process.cwd(), 'public/media'));
    expect([...mediaRoot].sort()).toEqual(['arabic', 'english', 'ict', 'math', 'science', 'social']);

    assertUnitMediaHeaders('arabic', [
      { unit: 'u1', jpg: 4, png: 2, mp3: 3, mp4: 1 },
      { unit: 'u2', jpg: 4, png: 2, mp3: 3, mp4: 1 },
      { unit: 'u3', jpg: 4, png: 2, mp3: 3, mp4: 1 },
    ]);
    assertUnitMediaHeaders('english', [
      { unit: 'u1', jpg: 1, png: 1, mp3: 2, mp4: 1 },
      { unit: 'u2', jpg: 1, png: 1, mp3: 1, mp4: 1 },
      { unit: 'u3', jpg: 1, png: 1, mp3: 3, mp4: 1 },
      { unit: 'u4', jpg: 1, png: 1, mp3: 1, mp4: 1 },
      { unit: 'u5', jpg: 1, png: 1, mp3: 1, mp4: 1 },
      { unit: 'u6', jpg: 1, png: 1, mp3: 3, mp4: 1 },
    ]);

    assertUnitMediaHeaders('science', [
      { unit: 'u1', png: 13, mp4: 3 },
      { unit: 'u2', png: 15, mp4: 3 },
      { unit: 'u3', png: 10, mp4: 2 },
      { unit: 'u4', png: 10, mp4: 2 },
    ]);
    assertUnitMediaHeaders('social', [
      { unit: 'u1', jpg: 13, png: 3, mp3: 3, mp4: 1 },
      { unit: 'u2', jpg: 7, png: 3, mp3: 3, mp4: 1 },
      { unit: 'u3', jpg: 16, png: 3, mp3: 3, mp4: 1 },
      { unit: 'u4', jpg: 7, png: 2, mp3: 2, mp4: 1 },
    ]);
    assertUnitMediaHeaders('ict', [
      { unit: 'u1', png: 25, mp4: 5, mp3: 5 },
      { unit: 'u2', png: 20, mp4: 4, mp3: 4 },
    ]);
    assertUnitMediaHeaders('math', [
      { unit: 'u1', jpg: 3, svg: 10, png: 2, mp3: 2, mp4: 1 },
      { unit: 'u2', jpg: 5, svg: 9, png: 5, mp3: 5, mp4: 1 },
      { unit: 'u3', jpg: 9, svg: 15, png: 7, mp3: 7, mp4: 1 },
      { unit: 'u4', jpg: 2, svg: 3, png: 1, mp3: 1, mp4: 1 },
    ]);
  });
});
