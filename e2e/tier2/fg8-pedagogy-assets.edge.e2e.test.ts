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

  it('T2.8.5: PNG/MP4/MP3 assets across public/media/science/u1..u4/ and ict/u1..u2/ have valid headers and clean media root', () => {
    const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const mp4Specs: Array<[string, number, number]> = [
      ['u1', 13, 3],
      ['u2', 15, 3],
      ['u3', 10, 2],
      ['u4', 10, 2],
    ];
    for (const [unitDir, expectedPngs, expectedMp4s] of mp4Specs) {
      const dir = path.resolve(process.cwd(), 'public/media/science', unitDir);
      const pngs = fs.readdirSync(dir).filter((f) => f.endsWith('.png'));
      expect(pngs).toHaveLength(expectedPngs);
      for (const png of pngs) {
        const head = fs.readFileSync(path.join(dir, png)).subarray(0, 8);
        expect(head.equals(pngMagic), `Invalid PNG header on ${unitDir}/${png}`).toBe(true);
      }

      const mp4s = fs.readdirSync(dir).filter((f) => f.endsWith('.mp4'));
      expect(mp4s).toHaveLength(expectedMp4s);
      for (const mp4 of mp4s) {
        const head = fs.readFileSync(path.join(dir, mp4)).subarray(0, 12);
        expect(head.subarray(4, 8).toString('ascii'), `Invalid MP4 ftyp header on ${unitDir}/${mp4}`).toBe('ftyp');
      }
    }

    const mediaRoot = fs.readdirSync(path.resolve(process.cwd(), 'public/media'));
    expect([...mediaRoot].sort()).toEqual(['ict', 'math', 'science', 'social']);

    const socialUnitSpecs: Array<[string, number]> = [['u1', 13], ['u2', 7], ['u3', 16], ['u4', 7]];
    for (const [unitDirName, expectedCount] of socialUnitSpecs) {
      const socialDir = path.resolve(process.cwd(), 'public/media/social', unitDirName);
      const socialFiles = fs.readdirSync(socialDir).filter((f) => f.endsWith('.jpg'));
      expect(socialFiles).toHaveLength(expectedCount);
      for (const f of socialFiles) {
        const fd = fs.openSync(path.join(socialDir, f), 'r');
        const header = Buffer.alloc(3);
        fs.readSync(fd, header, 0, 3, 0);
        fs.closeSync(fd);
        expect(header[0], `Invalid JPEG header in ${unitDirName}/${f}`).toBe(0xff);
        expect(header[1], `Invalid JPEG header in ${unitDirName}/${f}`).toBe(0xd8);
        expect(header[2], `Invalid JPEG header in ${unitDirName}/${f}`).toBe(0xff);
      }
    }

    const ictSpecs: Array<[string, number, number, number]> = [
      ['u1', 25, 5, 5],
      ['u2', 20, 4, 4],
    ];
    for (const [unitDir, expectedPngs, expectedMp4s, expectedMp3s] of ictSpecs) {
      const dir = path.resolve(process.cwd(), 'public/media/ict', unitDir);
      const ictPngs = fs.readdirSync(dir).filter((f) => f.endsWith('.png'));
      expect(ictPngs).toHaveLength(expectedPngs);
      for (const png of ictPngs) {
        const head = fs.readFileSync(path.join(dir, png)).subarray(0, 8);
        expect(head.equals(pngMagic), `Invalid PNG header on ict/${unitDir}/${png}`).toBe(true);
      }

      const ictMp4s = fs.readdirSync(dir).filter((f) => f.endsWith('.mp4'));
      expect(ictMp4s).toHaveLength(expectedMp4s);
      for (const mp4 of ictMp4s) {
        const head = fs.readFileSync(path.join(dir, mp4)).subarray(0, 12);
        expect(head.subarray(4, 8).toString('ascii'), `Invalid MP4 ftyp header on ict/${unitDir}/${mp4}`).toBe('ftyp');
      }

      const ictMp3s = fs.readdirSync(dir).filter((f) => f.endsWith('.mp3'));
      expect(ictMp3s).toHaveLength(expectedMp3s);
      for (const mp3 of ictMp3s) {
        const head = fs.readFileSync(path.join(dir, mp3)).subarray(0, 3);
        const isId3 = head.toString('ascii') === 'ID3';
        const isMpegSync = head[0] === 0xff && (head[1]! & 0xe0) === 0xe0;
        expect(isId3 || isMpegSync, `Invalid MP3 header on ict/${unitDir}/${mp3}`).toBe(true);
      }
    }
  });
});
