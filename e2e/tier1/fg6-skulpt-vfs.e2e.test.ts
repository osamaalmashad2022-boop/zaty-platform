import { describe, expect, it } from 'vitest';
import { getAllLessons, getCoursePackById, getLessonPack } from '@/content';
import {
  composeCodeWithPrefix,
  evaluateStdoutCheck,
  formatPythonErrorAr,
} from '@/lib/python/skulptRunner';
import { createSkulptWorkerHarness } from '../helpers/skulptHarness';

describe('Tier 1 — FG6: Preserved Skulpt Python VFS Engine & Phase 1 LessonPack Topology', () => {
  const worker = createSkulptWorkerHarness();

  it('T1.6.1: real Skulpt worker executes open("w") -> write() -> close() -> open("r").read() cleanly', async () => {
    expect(worker.readyReceived).toBe(true);
    const res = await worker.runSkulptWorker(
      [
        'f = open("notes.txt", "w")',
        'f.write("Hello\\n")',
        'f.write("Zaty")',
        'f.close()',
        'r = open("notes.txt", "r")',
        'print(r.read())',
        'r.close()',
      ].join('\n'),
    );
    expect(res.ok).toBe(true);
    expect(res.stdout).toBe('Hello\nZaty\n');
  });

  it('T1.6.2: real Skulpt worker executes with open(..., "a") appending to seeded files and preserves final line without trailing newline', async () => {
    const res = await worker.runSkulptWorker(
      [
        'with open("log.txt", "a") as f:',
        '    f.write("line2")',
        'with open("log.txt", "r") as r:',
        '    lines = r.readlines()',
        'print(lines)',
      ].join('\n'),
      { files: { 'log.txt': 'line1\n' } },
    );
    expect(res.ok).toBe(true);
    expect(res.stdout.trim()).toBe("['line1\\n', 'line2']");
  });

  it('T1.6.3: real Skulpt errors for FileNotFoundError, KeyError, and AttributeError produce distinct Arabic translations & hints', async () => {
    const fnf = await worker.runSkulptWorker('open("missing.txt", "r")');
    expect(fnf.ok).toBe(false);
    const fnfAr = formatPythonErrorAr(fnf.errorRaw ?? '');
    expect(fnfAr.errorType).toBe('FileNotFoundError');
    expect(fnfAr.friendlyMessageAr).toContain('الملف');

    const keyErr = await worker.runSkulptWorker('d = {"a": 1}\nprint(d["missing"])');
    expect(keyErr.ok).toBe(false);
    const keyAr = formatPythonErrorAr(keyErr.errorRaw ?? '');
    expect(keyAr.errorType).toBe('KeyError');
    expect(keyAr.hintAr).toContain('d.get');

    const attrErr = await worker.runSkulptWorker('"abc".missing_method()');
    expect(attrErr.ok).toBe(false);
    const attrAr = formatPythonErrorAr(attrErr.errorRaw ?? '');
    expect(attrAr.errorType).toBe('AttributeError');
    expect(attrAr.friendlyMessageAr.length).toBeGreaterThan(10);
  });

  it('T1.6.4: composeCodeWithPrefix & evaluateStdoutCheck integrate cleanly with Skulpt worker', async () => {
    const { fullCode } = composeCodeWithPrefix('print(x * 2)', 'x = 21');
    const res = await worker.runSkulptWorker(fullCode);
    expect(res.ok).toBe(true);
    const evaluation = evaluateStdoutCheck(
      res.stdout,
      { id: 'c1', stdin: [], contains: '42' },
      res.ok,
    );
    expect(evaluation.passed).toBe(true);
  });

  it('T1.6.5: CoursePack & LessonPack.sections topology exposes Unit 1 & Unit 2 Science lessons cleanly', () => {
    const pack = getCoursePackById('prep3-term1-science');
    expect(pack).toBeDefined();
    const lessons = getAllLessons('prep3-term1-science');
    expect(lessons).toHaveLength(6);
    for (const lesson of lessons) {
      const resolved = getLessonPack('prep3-term1-science', lesson.id);
      expect(resolved?.sections.length).toBeGreaterThanOrEqual(6);
      expect(resolved?.sections.every((s) => s.tiles.length >= 1)).toBe(true);
    }
  });
});
