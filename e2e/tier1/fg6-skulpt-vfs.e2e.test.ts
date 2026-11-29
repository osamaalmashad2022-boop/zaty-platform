import { describe, expect, it } from 'vitest';
import { getAllLessons, getLessonById } from '@/content';
import {
  composeCodeWithPrefix,
  evaluateStdoutCheck,
  formatPythonErrorAr,
} from '@/lib/python/skulptRunner';
import { createSkulptWorkerHarness } from '../helpers/skulptHarness';

describe('Tier 1 — FG6: Skulpt Python VFS open() & Arabic Errors', () => {
  const worker = createSkulptWorkerHarness();

  it('T1.6.1: real Skulpt worker executes open("w") -> write() -> close() -> open("r").read() cleanly', async () => {
    expect(worker.readyReceived).toBe(true);
    const res = await worker.runSkulptWorker(
      [
        'f = open("notes.txt", "w")',
        'f.write("Hello\\n")',
        'f.write("Seraj")',
        'f.close()',
        'r = open("notes.txt", "r")',
        'print(r.read())',
        'r.close()',
      ].join('\n'),
    );
    expect(res.ok).toBe(true);
    expect(res.stdout).toBe('Hello\nSeraj\n');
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

  it('T1.6.4: all Station 11 file-handling codeLab exercises (11.1, 11.2, 11.3) solutionCode pass all checks via real worker', async () => {
    let checkedLabs = 0;
    for (const id of ['11.1', '11.2', '11.3']) {
      const lesson = getLessonById(id)!;
      for (const card of lesson.cards) {
        for (const block of card.blocks) {
          if (block.type !== 'codeLab') continue;
          checkedLabs += 1;
          expect(block.data.solutionCode).toContain('open(');
          const { fullCode } = composeCodeWithPrefix(
            block.data.solutionCode,
            block.data.hiddenPrefix,
          );
          for (const check of block.data.checks) {
            const res = await worker.runSkulptWorker(fullCode, {
              stdinQueue: check.stdin,
              files: block.data.files,
            });
            expect(res.ok, `${id}/${block.id}: ${res.errorRaw}`).toBe(true);
            const evaluation = evaluateStdoutCheck(res.stdout, check, res.ok);
            expect(evaluation.passed, `${id}/${block.id}/${check.id}: ${evaluation.reasonAr}`).toBe(
              true,
            );
          }
        }
      }
    }
    expect(checkedLabs).toBeGreaterThanOrEqual(6);
  });

  it('T1.6.5: representative Term 1 & Term 2 codeLab, codeView, and predictOutput exercises execute cleanly in real Skulpt worker', async () => {
    const sampleLessons = ['1.3', '4.2', '5.3', '6.2', '10.1', '12.2', '14.1', '15.2'];
    let executed = 0;

    for (const id of sampleLessons) {
      const lesson = getLessonById(id);
      expect(lesson).toBeDefined();
      for (const card of lesson!.cards) {
        for (const block of card.blocks) {
          if (block.type === 'codeLab') {
            executed += 1;
            const { fullCode } = composeCodeWithPrefix(
              block.data.solutionCode,
              block.data.hiddenPrefix,
            );
            for (const check of block.data.checks) {
              const res = await worker.runSkulptWorker(fullCode, {
                stdinQueue: check.stdin,
                files: block.data.files,
              });
              expect(res.ok, `${id}/${block.id}: ${res.errorRaw}`).toBe(true);
              expect(evaluateStdoutCheck(res.stdout, check, res.ok).passed).toBe(true);
            }
          } else if (block.type === 'codeView' && block.data.runnable) {
            executed += 1;
            const { fullCode } = composeCodeWithPrefix(
              block.data.code,
              block.data.hiddenPrefix,
            );
            const res = await worker.runSkulptWorker(fullCode, {
              stdinQueue: ['10', '5', 'Pass@123'],
              files: block.data.files,
            });
            expect(res.ok, `${id}/${block.id}: ${res.errorRaw}`).toBe(true);
          } else if (
            block.type === 'predictOutput' &&
            block.data.code &&
            block.data.runnable !== false
          ) {
            executed += 1;
            const { fullCode } = composeCodeWithPrefix(
              block.data.code,
              block.data.hiddenPrefix,
            );
            const res = await worker.runSkulptWorker(fullCode, {
              stdinQueue: block.data.stdin ?? ['10', '5', 'Pass@123'],
              files: block.data.files,
            });
            expect(res.ok, `${id}/${block.id}: ${res.errorRaw}`).toBe(true);
          }
        }
      }
    }

    expect(executed).toBeGreaterThanOrEqual(10);
    expect(getAllLessons()).toHaveLength(47);
  });
});
