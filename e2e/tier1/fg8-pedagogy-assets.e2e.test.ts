import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  COURSE_CATALOG,
  COURSE_RUBRICS,
  getAllCoursePacks,
  getAllLessons,
  getCourseMediaAssets,
  getExamBankForCourse,
  getFlashcardsForCourse,
  getLessonPack,
} from '@/content';
import { isSafeBlockId, isSafeCurriculumId } from '@/lib/storage/progress';

const BANNED_TERM_RE = /(?:\u0627\u0644)?\u0637\u0627\u0644\u0628(?:\u0629|\u0627\u062a)?|(?:\u0627\u0644)?\u0637\u0644\u0627\u0628/;

function parseVttSeconds(ts: string): number {
  const parts = ts.trim().split(':');
  if (parts.length === 3) {
    return Number(parts[0]) * 3600 + Number(parts[1]) * 60 + Number(parts[2]);
  }
  return Number(parts[0]) * 60 + Number(parts[1]);
}

function assertVttFilesClean(
  vttRelPaths: string[],
  options: { strictBomAndText?: boolean; forbidFrac?: boolean } = {},
): void {
  for (const rel of vttRelPaths) {
    const raw = fs.readFileSync(path.resolve(process.cwd(), 'public/media', rel), 'utf8');
    if (options.strictBomAndText) {
      expect(raw.charCodeAt(0)).not.toBe(0xfeff);
      expect(BANNED_TERM_RE.test(raw), `Banned term in ${rel}`).toBe(false);
      expect(raw, `Unrendered TeX delimiter in ${rel}`).not.toContain('$');
    }
    if (options.forbidFrac) {
      expect(raw, `Raw \\frac command in ${rel}`).not.toContain('\\frac');
    }
    const content = raw.trimStart();
    expect(content.startsWith('WEBVTT')).toBe(true);
    let prevEnd = -1;
    let cueCount = 0;
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed.includes('-->')) continue;
      const m = /^((?:\d{2,}:)?\d{2}:\d{2}\.\d{3})\s+-->\s+((?:\d{2,}:)?\d{2}:\d{2}\.\d{3})(?:\s|$)/.exec(trimmed);
      expect(m, `Malformed VTT cue in ${rel}: ${line}`).not.toBeNull();
      const start = parseVttSeconds(m![1]!);
      const end = parseVttSeconds(m![2]!);
      expect(end).toBeGreaterThan(start);
      expect(start).toBeGreaterThanOrEqual(prevEnd);
      expect(end - start).toBeLessThanOrEqual(15);
      prevEnd = end;
      cueCount += 1;
    }
    expect(cueCount).toBeGreaterThan(0);
  }
}

function assertCourseAssetsAndVtt(params: {
  courseId: string;
  subjectDir: string;
  unitDirs: string[];
  expectedTotalAssets: number;
  expectedVttCount: number;
  strictBomAndText?: boolean;
  forbidFrac?: boolean;
}): void {
  const declared = getCourseMediaAssets(params.courseId);
  expect(declared).toHaveLength(params.expectedTotalAssets);
  const onDisk = params.unitDirs.flatMap((u) =>
    fs
      .readdirSync(path.resolve(process.cwd(), 'public/media', params.subjectDir, u))
      .map((f) => `${params.subjectDir}/${u}/${f}`),
  );
  expect(new Set(onDisk)).toEqual(new Set(declared));

  for (const rel of declared) {
    const full = path.resolve(process.cwd(), 'public/media', rel);
    const stat = fs.statSync(full);
    expect(stat.size).toBeGreaterThan(0);
    expect(stat.size).toBeLessThan(25 * 1024 * 1024);
  }

  const vtts = onDisk.filter((f) => f.endsWith('.vtt'));
  expect(vtts).toHaveLength(params.expectedVttCount);
  assertVttFilesClean(vtts, {
    strictBomAndText: params.strictBomAndText,
    forbidFrac: params.forbidFrac,
  });
}

describe('Tier 1 — FG8: Science Units 1–4 Pedagogy, AGENTS.md Invariants, Media & VTT', () => {
  it('T1.8.1: Catalog counts match Science Units 1–4 exports (10 lessons, 60 exam items, >=70 flashcards) with zero authoring leaks', () => {
    const sciManifest = COURSE_CATALOG.find((c) => c.id === 'prep3-term1-science')!;
    const examBank = getExamBankForCourse('prep3-term1-science');
    expect(sciManifest.unitsCount).toBe(4);
    expect(sciManifest.lessonsCount).toBe(10);
    expect(sciManifest.quizCount).toBe(examBank.length);
    expect(examBank).toHaveLength(60);
    expect(getFlashcardsForCourse('prep3-term1-science').length).toBeGreaterThanOrEqual(70);

    for (const lesson of getAllLessons('prep3-term1-science')) {
      expect(JSON.stringify(lesson)).not.toMatch(/Export\s+[ABC]\b|Mindsmith/i);
    }
  });

  it('T1.8.2: Zero occurrences of banned طالب terms across src/ and public/, using متعلم exclusively', () => {
    const walk = (dir: string, exts: ReadonlySet<string>): string[] => {
      if (!fs.existsSync(dir)) return [];
      const out: string[] = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name === 'node_modules' || entry.name === '__tests__' || entry.name === 'vendor') continue;
          out.push(...walk(full, exts));
        } else if (exts.has(path.extname(entry.name).toLowerCase())) {
          out.push(full);
        }
      }
      return out;
    };

    const files = [
      ...walk(path.resolve(process.cwd(), 'src'), new Set(['.ts', '.tsx', '.js', '.mjs'])),
      ...walk(path.resolve(process.cwd(), 'public'), new Set(['.js', '.mjs', '.vtt', '.html', '.svg'])),
    ];

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, `Banned term found in ${file}`).not.toMatch(BANNED_TERM_RE);
    }
  });

  it('T1.8.3: Enforces Known-to-Unknown ordering, Worked-Example Fading, and SPEC §6 textbook accuracy fixes', () => {
    const l1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l1')!;
    const l2 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l2')!;
    const l3 = getLessonPack('prep3-term1-science', 'sci-p3t1-u1-l3')!;

    // Opening reflection -> Lesson 3 closing recall
    expect(l1.sections[0].tiles.some((t) => t.type === 'shortAnswer' && t.data.ungraded && t.data.reflectionKey === 'sci-p3t1-u1-smoking-stance')).toBe(true);
    expect(l3.sections[l3.sections.length - 1].tiles.some((t) => t.type === 'reflectionRecall' && t.data.reflectionKey === 'sci-p3t1-u1-smoking-stance')).toBe(true);

    // Reactivity series (17 elements) taught before reactivity questions
    const s4Idx = l1.sections.findIndex((s) => s.id === 'sci-p3t1-u1-l1-s4');
    expect(s4Idx).toBe(3);
    for (let i = 0; i < s4Idx; i += 1) {
      expect(JSON.stringify(l1.sections[i])).not.toMatch(/تسبق الهيدروجين|تلي الهيدروجين/);
    }

    // Textbook accuracy checks
    const l1Str = JSON.stringify(l1);
    const l2Str = JSON.stringify(l2);
    const l3Str = JSON.stringify(l3);
    expect(l1Str).toContain('نترات الفضة **عديم اللون**');
    expect(l1Str).toContain('راسب أبيض غير ذائب');
    expect(l1Str).toContain('الرمل الجاف');
    expect(l2Str).toContain('مثلث الاحتراق');
    expect(l3Str).toContain('البولونيوم-٢١٠');

    // Unit 2 Known-to-Unknown & accuracy checks
    const u2l1 = getLessonPack('prep3-term1-science', 'sci-p3t1-u2-l1')!;
    const u2l2 = getLessonPack('prep3-term1-science', 'sci-p3t1-u2-l2')!;
    const u2l3 = getLessonPack('prep3-term1-science', 'sci-p3t1-u2-l3')!;
    const u2l1Str = JSON.stringify(u2l1);
    const u2l2Str = JSON.stringify(u2l2);
    const u2l3Str = JSON.stringify(u2l3);

    expect(JSON.stringify(u2l1.sections.slice(1))).not.toContain('قانون أوم');
    expect(u2l1Str).toContain('مثال محلول');
    expect(u2l1Str).toContain('أكمل الحل');
    expect(u2l1Str).toContain('1093');
    expect(u2l2Str).toContain('منظم ضربات القلب');
    expect(u2l2Str).toContain('8.14');
    expect(u2l3Str).toContain('هانز أورستد');
    expect(u2l3Str).toContain('الحديد المطاوع');
    expect(u2l3Str).toContain('عزم الازدواج');
  });

  it('T1.8.4: All exam items across all courses have >=25-char explanations & feedbacks, <=64-char ASCII IDs, and 100% COURSE_RUBRICS parity', () => {
    for (const pack of getAllCoursePacks()) {
      const examBank = getExamBankForCourse(pack.id);
      for (const q of examBank) {
        expect(isSafeBlockId(q.id)).toBe(true);
        expect(q.id.length).toBeLessThanOrEqual(64);
        expect(q.explanation.trim().length).toBeGreaterThanOrEqual(25);
        if (q.kind === 'mcq') {
          for (const o of q.options) {
            expect(o.feedback.trim().length).toBeGreaterThanOrEqual(25);
          }
        }
      }
    }

    const gradedIds = new Set<string>();
    for (const l of getAllCoursePacks().flatMap((p) => getAllLessons(p.id))) {
      expect(isSafeCurriculumId(l.id)).toBe(true);
      for (const s of l.sections) {
        expect(isSafeCurriculumId(s.id)).toBe(true);
        for (const t of s.tiles) {
          expect(isSafeBlockId(t.id)).toBe(true);
          if (t.type === 'shortAnswer' && !t.data.ungraded && t.data.questionId) {
            gradedIds.add(t.data.questionId);
            expect(COURSE_RUBRICS[t.data.questionId]).toBeDefined();
          }
        }
      }
    }
    expect(new Set(Object.keys(COURSE_RUBRICS))).toEqual(gradedIds);
  });

  it('T1.8.5: All 88 Science media files (25 u1 + 27 u2 + 18 u3 + 18 u4) exist under public/media/science/ (<25 MB) and all 20 VTT cues are monotonic & <=15s', () => {
    assertCourseAssetsAndVtt({
      courseId: 'prep3-term1-science',
      subjectDir: 'science',
      unitDirs: ['u1', 'u2', 'u3', 'u4'],
      expectedTotalAssets: 88,
      expectedVttCount: 20,
      strictBomAndText: true,
    });
  });

  it('T1.8.6: All 81 ICT media files (45 u1 + 36 u2) exist under public/media/ict/u1..u2/ (<25 MB) and all 18 VTT cues are monotonic & <=15s with zero banned terms', () => {
    assertCourseAssetsAndVtt({
      courseId: 'prep3-term1-ict',
      subjectDir: 'ict',
      unitDirs: ['u1', 'u2'],
      expectedTotalAssets: 81,
      expectedVttCount: 18,
      strictBomAndText: true,
    });
  });

  it('T1.8.7: All 109 Math media files (21 u1 + 31 u2 + 47 u3 + 10 u4) exist under public/media/math/u1..u4/ (<25 MB) and all 19 VTT cues are monotonic & <=15s cleanly', () => {
    assertCourseAssetsAndVtt({
      courseId: 'prep3-term1-math',
      subjectDir: 'math',
      unitDirs: ['u1', 'u2', 'u3', 'u4'],
      expectedTotalAssets: 109,
      expectedVttCount: 19,
      strictBomAndText: true,
      forbidFrac: true,
    });
  });

  it('T1.8.8: All 76 Social Studies media files (22 u1 + 16 u2 + 25 u3 + 13 u4) exist under public/media/social/u1..u4/ (<25 MB) and all 11 VTT cues are monotonic & <=15s cleanly', () => {
    assertCourseAssetsAndVtt({
      courseId: 'prep3-term1-social',
      subjectDir: 'social',
      unitDirs: ['u1', 'u2', 'u3', 'u4'],
      expectedTotalAssets: 76,
      expectedVttCount: 11,
      strictBomAndText: true,
    });
  });
});
