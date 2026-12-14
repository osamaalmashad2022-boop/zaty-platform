import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  SkulptWorkerRunner,
  composeCodeWithPrefix,
  evaluateStdoutCheck,
  formatPythonErrorAr,
} from '../skulptRunner';
import { createSkulptVfs, type SkulptRuntimeLike } from '../skulptVfs';
import { createRealSkulptWorkerContext } from './skulptWorkerFixture';

function createRealWorkerHarness() {
  const listeners = new Map<string, (msg: unknown) => void>();
  const { ctx, isReadyReceived } = createRealSkulptWorkerContext((rawMsg) => {
    const msg = rawMsg as { runId?: string };
    if (msg?.runId && listeners.has(msg.runId)) {
      listeners.get(msg.runId)!(msg);
    }
  });

  function runInWorker(
    code: string,
    opts: {
      stdinQueue?: string[];
      execLimitMs?: number;
      files?: Record<string, string>;
      onInput?: (prompt: string) => Promise<string>;
    } = {},
  ): Promise<{ ok: boolean; stdout: string; errorRaw?: string }> {
    return new Promise((resolve) => {
      const runId = `wtest_${Math.random().toString(36).slice(2)}`;
      listeners.set(runId, async (rawMsg) => {
        const msg = rawMsg as {
          type: string;
          runId: string;
          requestId?: string;
          prompt?: string;
          ok?: boolean;
          stdout?: string;
          errorRaw?: string;
        };

        if (msg.type === 'input_request' && msg.requestId) {
          const val = opts.onInput ? await opts.onInput(msg.prompt ?? '') : '';
          (ctx.onmessage as (e: { data: unknown }) => void)({
            data: {
              type: 'input_response',
              runId,
              requestId: msg.requestId,
              value: val,
            },
          });
          return;
        }

        if (msg.type === 'result') {
          listeners.delete(runId);
          resolve({
            ok: Boolean(msg.ok),
            stdout: msg.stdout ?? '',
            errorRaw: msg.errorRaw,
          });
        }
      });

      (ctx.onmessage as (e: { data: unknown }) => void)({
        data: {
          type: 'run',
          runId,
          code,
          execLimitMs: opts.execLimitMs ?? 3000,
          stdinQueue: opts.stdinQueue,
          files: opts.files,
        },
      });
    });
  }

  return { readyReceived: isReadyReceived(), runInWorker };
}

function createDirectSkulptVfsHarness() {
  const skulptMinPath = path.resolve(process.cwd(), 'public/vendor/skulpt/skulpt.min.js');
  const skulptStdlibPath = path.resolve(process.cwd(), 'public/vendor/skulpt/skulpt-stdlib.js');

  const ctx: Record<string, unknown> = {
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    Date,
    Promise,
    Error,
    Math,
    RegExp,
    Array,
    Object,
    String,
    Number,
    Boolean,
    JSON,
    Map,
    Set,
    Uint8Array,
  };
  ctx.global = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(skulptMinPath, 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(skulptStdlibPath, 'utf8'), ctx);

  const Sk = ctx.Sk as SkulptRuntimeLike & {
    configure: (opts: Record<string, unknown>) => void;
    python3: unknown;
    execStart: Date;
    misceval: {
      asyncToPromise: (fn: () => unknown) => Promise<unknown>;
    };
    importMainWithBody: (name: string, dumpJS: boolean, body: string, canSuspend: boolean) => unknown;
  };

  async function runWithVfs(
    code: string,
    opts: { files?: Record<string, string>; stdinQueue?: string[] } = {},
  ): Promise<{ ok: boolean; stdout: string; errorRaw?: string }> {
    let stdout = '';
    let stdinIndex = 0;
    const stdinQueue = opts.stdinQueue ?? [];
    const vfs = createSkulptVfs(Sk, opts.files);

    Sk.configure({
      output: (text: string) => {
        stdout += text;
      },
      nonreadopen: vfs.nonreadopen,
      read: vfs.read,
      fileopen: vfs.fileopen,
      filewrite: vfs.filewrite,
      __future__: Sk.python3,
      execLimit: 3000,
      inputfunTakesPrompt: true,
      inputfun: () => {
        const val = stdinIndex < stdinQueue.length ? stdinQueue[stdinIndex] : '';
        stdinIndex += 1;
        return Promise.resolve(val);
      },
    });
    Sk.execStart = new Date();

    try {
      await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, code, true));
      return { ok: true, stdout };
    } catch (err) {
      const errorRaw =
        err && typeof (err as { toString?: () => string }).toString === 'function'
          ? (err as { toString: () => string }).toString()
          : String(err);
      return { ok: false, stdout, errorRaw };
    }
  }

  return { runWithVfs };
}

describe('python/skulptRunner helpers', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('produces friendly Arabic error messages and hints for SyntaxError, ValueError, ZeroDivisionError, and more', () => {
    const syntax = formatPythonErrorAr('SyntaxError: bad input on line 4', 1);
    expect(syntax.errorType).toBe('SyntaxError');
    expect(syntax.line).toBe(3);
    expect(syntax.hintAr).toContain(':');

    const val = formatPythonErrorAr("ValueError: invalid literal for int() with base 10: 'abc' on line 2");
    expect(val.errorType).toBe('ValueError');
    expect(val.line).toBe(2);
    expect(val.hintAr).toContain('try / except');

    const zero = formatPythonErrorAr('ZeroDivisionError: integer division or modulo by zero on line 1');
    expect(zero.errorType).toBe('ZeroDivisionError');
    expect(zero.friendlyMessageAr).toContain('صفر');

    const name = formatPythonErrorAr("NameError: name 'area' is not defined on line 5");
    expect(name.errorType).toBe('NameError');

    const timeout = formatPythonErrorAr('TimeLimitError: Program exceeded run time limit.');
    expect(timeout.errorType).toBe('TimeLimitError');
    expect(timeout.friendlyMessageAr).toContain('٣ ثوانٍ');

    const keyErr = formatPythonErrorAr('KeyError: missing on line 2');
    expect(keyErr.errorType).toBe('KeyError');
    expect(keyErr.line).toBe(2);
    expect(keyErr.hintAr).toContain('d.get');

    const fnfErr = formatPythonErrorAr(
      "FileNotFoundError: [Errno 2] No such file or directory: 'missing.txt' on line 1",
    );
    expect(fnfErr.errorType).toBe('FileNotFoundError');
    expect(fnfErr.line).toBe(1);

    const ioFnfErr = formatPythonErrorAr(
      "IOError: [Errno 2] No such file or directory: 'missing.txt' on line 3",
    );
    expect(ioFnfErr.errorType).toBe('FileNotFoundError');
    expect(ioFnfErr.line).toBe(3);

    const ioNotDirErr = formatPythonErrorAr(
      "IOError: [Errno 20] Not a directory: 'foo.txt/bar' on line 2",
    );
    expect(ioNotDirErr.errorType).toBe('RuntimeError');
    expect(ioNotDirErr.line).toBe(2);

    const multiLineContinuationErr = formatPythonErrorAr(
      'Traceback (most recent call last):\n  File "<stdin>", line 1\nValueError: invalid input\nTypeError: expected an integer',
    );
    expect(multiLineContinuationErr.errorType).toBe('ValueError');

    const extFnfErr = formatPythonErrorAr(
      "ExternalError: Error: File not found: 'missing.txt' on line 1",
    );
    expect(extFnfErr.errorType).toBe('FileNotFoundError');

    const attrErr = formatPythonErrorAr(
      "AttributeError: 'str' object has no attribute 'nonexistent' on line 1",
    );
    expect(attrErr.errorType).toBe('AttributeError');
    expect(attrErr.line).toBe(1);

    // Must NOT misclassify NameError mentioning 'FileNotFoundError'
    const nameFileNotFound = formatPythonErrorAr(
      "NameError: name 'FileNotFoundError' is not defined on line 2",
    );
    expect(nameFileNotFound.errorType).toBe('NameError');
    expect(nameFileNotFound.line).toBe(2);

    const nameFileNotFoundTypo = formatPythonErrorAr(
      "NameError: name 'FileNotFoundError_typo' is not defined on line 2",
    );
    expect(nameFileNotFoundTypo.errorType).toBe('NameError');
    expect(nameFileNotFoundTypo.line).toBe(2);

    // Must NOT misclassify when key, filename, or attribute contains another error name
    const keyWithValueErr = formatPythonErrorAr('KeyError: ValueError on line 2');
    expect(keyWithValueErr.errorType).toBe('KeyError');
    expect(keyWithValueErr.line).toBe(2);

    const fnfWithTypeErr = formatPythonErrorAr(
      "FileNotFoundError: [Errno 2] No such file or directory: 'TypeError.txt' on line 1",
    );
    expect(fnfWithTypeErr.errorType).toBe('FileNotFoundError');
    expect(fnfWithTypeErr.line).toBe(1);

    const attrWithIndexErr = formatPythonErrorAr(
      "AttributeError: 'str' object has no attribute 'IndexError' on line 2",
    );
    expect(attrWithIndexErr.errorType).toBe('AttributeError');
    expect(attrWithIndexErr.line).toBe(2);

    // Unlisted leading Python exceptions with embedded error names must map to RuntimeError, not fall through
    expect(formatPythonErrorAr('ImportError: No module named KeyError on line 1').errorType).toBe(
      'RuntimeError',
    );
    expect(formatPythonErrorAr('ImportError: No module named ValueError on line 1').errorType).toBe(
      'RuntimeError',
    );
    expect(formatPythonErrorAr('AssertionError: KeyError: fake on line 1').errorType).toBe(
      'RuntimeError',
    );
    expect(formatPythonErrorAr('Exception: TypeError: fake on line 1').errorType).toBe(
      'RuntimeError',
    );
    expect(formatPythonErrorAr('StopIteration: KeyError: done on line 1').errorType).toBe(
      'RuntimeError',
    );
    expect(formatPythonErrorAr('LookupError: ValueError: miss on line 1').errorType).toBe(
      'RuntimeError',
    );
    expect(formatPythonErrorAr('ExternalError: Error: KeyError: fake on line 1').errorType).toBe(
      'RuntimeError',
    );
    expect(formatPythonErrorAr('ExternalError: TypeError: bad arg on line 2').errorType).toBe(
      'TypeError',
    );

    // Multiline tracebacks must classify from the final exception line, ignoring filenames with error names
    const multilineTrace = formatPythonErrorAr(
      'Traceback (most recent call last):\n  File "KeyError:1.py", line 1\nValueError: invalid literal',
    );
    expect(multilineTrace.errorType).toBe('ValueError');
    expect(multilineTrace.line).toBe(1);

    const multilineUnlistedTrace = formatPythonErrorAr(
      'Traceback (most recent call last):\n  File "KeyError:1.py", line 1\nAssertionError: TypeError: fake',
    );
    expect(multilineUnlistedTrace.errorType).toBe('RuntimeError');

    // Multiline SyntaxError traceback with preceding unindented source/caret lines must pick trailing exception
    const trailingSyntaxTrace = formatPythonErrorAr(
      'Traceback (most recent call last):\n  File "<stdin>", line 1\nKeyError: 1\n^\nSyntaxError: invalid syntax',
    );
    expect(trailingSyntaxTrace.errorType).toBe('SyntaxError');

    // Embedded \nTraceback inside an exception message must not override the outer exception header
    const embeddedTracebackRuntime = formatPythonErrorAr(
      'RuntimeError: prefix\nTraceback (most recent call last):\nKeyError: fake on line 1',
    );
    expect(embeddedTracebackRuntime.errorType).toBe('RuntimeError');
  });

  it('extracts line strictly from innermost frame of final traceback block without leaking outer lines', () => {
    const chainedNoFinalLine = [
      'Traceback (most recent call last):',
      '  File "outer.py", line 12, in <module>',
      'ValueError: outer error',
      'Traceback (most recent call last):',
      "KeyError: 'missing'",
    ].join('\n');
    const parsedNoLine = formatPythonErrorAr(chainedNoFinalLine);
    expect(parsedNoLine.errorType).toBe('KeyError');
    expect(parsedNoLine.line).toBeUndefined();

    const trailingEmptyBlock = [
      'Traceback (most recent call last):',
      '  File "outer.py", line 4, in <module>',
      'KeyError: "x"',
      'Traceback (most recent call last):',
      '   ',
    ].join('\n');
    const parsedEmpty = formatPythonErrorAr(trailingEmptyBlock);
    expect(parsedEmpty.errorType).toBe('RuntimeError');
    expect(parsedEmpty.line).toBeUndefined();

    const multiFrame = [
      'Traceback (most recent call last):',
      '  File "<stdin>", line 2, in <module>',
      '  File "<stdin>", line 9, in inner',
      'ValueError: bad text on line 1',
    ].join('\n');
    const parsedMulti = formatPythonErrorAr(multiFrame);
    expect(parsedMulti.errorType).toBe('ValueError');
    expect(parsedMulti.line).toBe(9);

    const skulptOnLine = formatPythonErrorAr('ValueError: bad text on line 1 on line 5');
    expect(skulptOnLine.errorType).toBe('ValueError');
    expect(skulptOnLine.line).toBe(5);

    const truncatedFileOnly = formatPythonErrorAr(
      'Traceback (most recent call last):\n  File "KeyError:1.py", line 1',
    );
    expect(truncatedFileOnly.errorType).toBe('RuntimeError');
    expect(truncatedFileOnly.line).toBe(1);
  });

  it('classifies multiline exception messages and UnboundLocalError accurately', () => {
    const multilineAssertionTrace = [
      'Traceback (most recent call last):',
      '  File "<stdin>", line 3, in <module>',
      'AssertionError: failed because',
      'KeyError was not raised',
    ].join('\n');
    const parsedAssert = formatPythonErrorAr(multilineAssertionTrace);
    expect(parsedAssert.errorType).toBe('RuntimeError');
    expect(parsedAssert.line).toBe(3);

    const multilineAssertionRaw = 'AssertionError: failed because\nKeyError was not raised on line 4';
    const parsedAssertRaw = formatPythonErrorAr(multilineAssertionRaw);
    expect(parsedAssertRaw.errorType).toBe('RuntimeError');
    expect(parsedAssertRaw.line).toBe(4);

    const multilineValueTrace = [
      'Traceback (most recent call last):',
      '  File "<stdin>", line 6, in <module>',
      'ValueError: bad value',
      'expected integer input',
    ].join('\n');
    const parsedVal = formatPythonErrorAr(multilineValueTrace);
    expect(parsedVal.errorType).toBe('ValueError');
    expect(parsedVal.line).toBe(6);

    const unbound = formatPythonErrorAr(
      "UnboundLocalError: local variable 'x' referenced before assignment on line 3",
    );
    expect(unbound.errorType).toBe('NameError');
    expect(unbound.line).toBe(3);
    expect(unbound.hintAr).toContain('محلية');

    const unboundTrace = [
      'Traceback (most recent call last):',
      '  File "<stdin>", line 4, in f',
      "UnboundLocalError: local variable 'count' referenced before assignment",
    ].join('\n');
    const parsedUnboundTrace = formatPythonErrorAr(unboundTrace);
    expect(parsedUnboundTrace.errorType).toBe('NameError');
    expect(parsedUnboundTrace.line).toBe(4);
  });

  it('composes hiddenPrefix and adjusts line offsets cleanly', () => {
    const composed = composeCodeWithPrefix('print(x)', 'x = 10\ny = 20');
    expect(composed.prefixLines).toBe(2);
    expect(composed.fullCode).toBe('x = 10\ny = 20\nprint(x)');
  });

  it('evaluates stdout checks using regex and contains rules', () => {
    const passRegex = evaluateStdoutCheck(
      'المتوسط = 85.5\n',
      { id: 'c1', stdin: ['80', '90', '86.5'], expectedOutputRegex: '85\\.5' },
      true,
    );
    expect(passRegex.passed).toBe(true);

    const passContains = evaluateStdoutCheck(
      'الرقم زوجي\n',
      { id: 'c2', stdin: ['8'], contains: ['زوجي'] },
      true,
    );
    expect(passContains.passed).toBe(true);

    const failContains = evaluateStdoutCheck(
      'الرقم فردي\n',
      { id: 'c3', stdin: ['8'], contains: 'زوجي' },
      true,
    );
    expect(failContains.passed).toBe(false);
    expect(failContains.reasonAr).toContain('زوجي');

    // Backward compatibility: default (!fullStdout) keeps multiline 'm' matching
    const legacyMultiline = evaluateStdoutCheck(
      'Not found\nFound\n',
      { id: 'legacy-m', stdin: [], expectedOutputRegex: '^Found$' },
      true,
    );
    expect(legacyMultiline.passed).toBe(true);

    // fullStdout: true disables 'm' flag and strips a single trailing newline
    const fullExactPass = evaluateStdoutCheck(
      'Found\n',
      { id: 'full-pass', stdin: [], expectedOutputRegex: '^Found$', fullStdout: true },
      true,
    );
    expect(fullExactPass.passed).toBe(true);

    const fullExtraLineFail = evaluateStdoutCheck(
      'Not found\nFound\n',
      { id: 'full-extra-line', stdin: [], expectedOutputRegex: '^Found$', fullStdout: true },
      true,
    );
    expect(fullExtraLineFail.passed).toBe(false);

    const fullTrailingBlankFail = evaluateStdoutCheck(
      'Found\n\n',
      { id: 'full-blank-line', stdin: [], expectedOutputRegex: '^Found$', fullStdout: true },
      true,
    );
    expect(fullTrailingBlankFail.passed).toBe(false);

    const fullHello5Pass = evaluateStdoutCheck(
      'Hello\n'.repeat(5),
      {
        id: 'full-hello5-pass',
        stdin: [],
        expectedOutputRegex: '^(?:Hello\\n){4}Hello$',
        fullStdout: true,
      },
      true,
    );
    expect(fullHello5Pass.passed).toBe(true);

    const fullHello6Fail = evaluateStdoutCheck(
      'Hello\n'.repeat(6),
      {
        id: 'full-hello6-fail',
        stdin: [],
        expectedOutputRegex: '^(?:Hello\\n){4}Hello$',
        fullStdout: true,
      },
      true,
    );
    expect(fullHello6Fail.passed).toBe(false);

    // Unanchored pattern with fullStdout: true must still require matching the entire stdout
    const unanchoredFullPass = evaluateStdoutCheck(
      'Found\n',
      { id: 'full-unanchored-pass', stdin: [], expectedOutputRegex: 'Found', fullStdout: true },
      true,
    );
    expect(unanchoredFullPass.passed).toBe(true);

    const unanchoredFullExtraLineFail = evaluateStdoutCheck(
      'Not found\nFound\n',
      { id: 'full-unanchored-fail-line', stdin: [], expectedOutputRegex: 'Found', fullStdout: true },
      true,
    );
    expect(unanchoredFullExtraLineFail.passed).toBe(false);

    const unanchoredFullPartialFail = evaluateStdoutCheck(
      'Found extra\n',
      { id: 'full-unanchored-fail-partial', stdin: [], expectedOutputRegex: 'Found', fullStdout: true },
      true,
    );
    expect(unanchoredFullPartialFail.passed).toBe(false);

    const unanchoredLegacyPass = evaluateStdoutCheck(
      'Not found\nFound\n',
      { id: 'legacy-unanchored-pass', stdin: [], expectedOutputRegex: 'Found' },
      true,
    );
    expect(unanchoredLegacyPass.passed).toBe(true);
  });

  it('returns passed: false instead of throwing when expectedOutputRegex is invalid', () => {
    const invalidRegexResult = evaluateStdoutCheck(
      '42\n',
      {
        id: 'bad-regex',
        label: 'فحص النمط',
        stdin: [],
        expectedOutputRegex: '[unclosed(',
      },
      true,
    );
    expect(invalidRegexResult).toEqual({
      checkId: 'bad-regex',
      label: 'فحص النمط',
      passed: false,
      stdout: '42\n',
      reasonAr: 'تعذر التحقق من نمط الإجابة المتوقع في هذا التمرين.',
    });
  });

  it('bridges Worker messages for interactive input(), stdout streaming, and runCodeLabChecks', async () => {
    class MockWorker {
      private listeners = new Map<string, Set<(ev: unknown) => void>>();
      terminated = false;

      addEventListener(type: string, cb: (ev: unknown) => void) {
        if (!this.listeners.has(type)) this.listeners.set(type, new Set());
        this.listeners.get(type)!.add(cb);
      }

      removeEventListener(type: string, cb: (ev: unknown) => void) {
        this.listeners.get(type)?.delete(cb);
      }

      emit(type: string, data: unknown) {
        for (const cb of this.listeners.get(type) ?? []) {
          cb({ data });
        }
      }

      postMessage(msg: {
        type: string;
        runId: string;
        requestId?: string;
        stdinQueue?: string[];
        files?: Record<string, string>;
        value?: string;
      }) {
        if (msg.type === 'run') {
          if (msg.files && msg.files['data.txt']) {
            const out = `file=${msg.files['data.txt']}\n`;
            this.emit('message', { type: 'stdout', runId: msg.runId, chunk: out });
            this.emit('message', { type: 'result', runId: msg.runId, ok: true, stdout: out, durationMs: 4 });
            return;
          }
          if (msg.stdinQueue && msg.stdinQueue.length > 0) {
            const out = `sum=${Number(msg.stdinQueue[0]) + Number(msg.stdinQueue[1])}\n`;
            this.emit('message', { type: 'stdout', runId: msg.runId, chunk: out });
            this.emit('message', { type: 'result', runId: msg.runId, ok: true, stdout: out, durationMs: 5 });
          } else {
            this.emit('message', {
              type: 'input_request',
              runId: msg.runId,
              requestId: 'req_1',
              prompt: 'Enter name:',
            });
          }
        } else if (msg.type === 'input_response') {
          const out = `أهلاً ${msg.value}\n`;
          this.emit('message', { type: 'stdout', runId: msg.runId, chunk: out });
          this.emit('message', { type: 'result', runId: msg.runId, ok: true, stdout: out, durationMs: 8 });
        }
      }

      terminate() {
        this.terminated = true;
      }
    }

    vi.stubGlobal('Worker', MockWorker as unknown as typeof Worker);

    const runner = new SkulptWorkerRunner();
    const streamed: string[] = [];
    const interactiveRes = await runner.run('name = input("Enter name:")', {
      onStdout: (chunk) => streamed.push(chunk),
      onInputRequest: async (prompt) => {
        expect(prompt).toBe('Enter name:');
        return 'سارة';
      },
    });
    expect(interactiveRes.ok).toBe(true);
    expect(interactiveRes.stdout).toBe('أهلاً سارة\n');
    expect(streamed).toEqual(['أهلاً سارة\n']);

    const evalRes = await runner.runCodeLabChecks('print(a + b)', [
      { id: 't1', stdin: ['3', '4'], contains: 'sum=7' },
      { id: 't2', stdin: ['10', '5'], expectedOutputRegex: 'sum=15' },
    ]);
    expect(evalRes.allPassed).toBe(true);
    expect(evalRes.passedCount).toBe(2);

    const fileRunRes = await runner.run('print(open("data.txt").read())', {
      files: { 'data.txt': 'hello_vfs' },
    });
    expect(fileRunRes.ok).toBe(true);
    expect(fileRunRes.stdout).toBe('file=hello_vfs\n');

    const fileChecksRes = await runner.runCodeLabChecks(
      'print(open("data.txt").read())',
      [{ id: 'f1', stdin: [], contains: 'file=seeded' }],
      undefined,
      3000,
      { 'data.txt': 'seeded' },
    );
    expect(fileChecksRes.allPassed).toBe(true);
  });

  it('serializes concurrent SkulptWorkerRunner.run() calls, aborts queued runs without killing active worker, and settles on terminate()', async () => {
    const createdWorkers: ControlledMockWorker[] = [];
    const postedRuns: Array<{
      workerIndex: number;
      runId: string;
      code: string;
      stdinQueue?: string[];
      files?: Record<string, string>;
    }> = [];

    class ControlledMockWorker {
      private listeners = new Map<string, Set<(ev: unknown) => void>>();
      readonly index: number;
      terminated = false;

      constructor() {
        this.index = createdWorkers.length;
        createdWorkers.push(this);
      }

      addEventListener(type: string, cb: (ev: unknown) => void) {
        if (!this.listeners.has(type)) this.listeners.set(type, new Set());
        this.listeners.get(type)!.add(cb);
      }

      removeEventListener(type: string, cb: (ev: unknown) => void) {
        this.listeners.get(type)?.delete(cb);
      }

      emit(type: string, data: unknown) {
        for (const cb of this.listeners.get(type) ?? []) {
          cb({ data });
        }
      }

      postMessage(msg: {
        type: string;
        runId: string;
        code?: string;
        stdinQueue?: string[];
        files?: Record<string, string>;
      }) {
        if (msg.type === 'run') {
          postedRuns.push({
            workerIndex: this.index,
            runId: msg.runId,
            code: msg.code ?? '',
            stdinQueue: msg.stdinQueue,
            files: msg.files,
          });
        }
      }

      terminate() {
        this.terminated = true;
      }
    }

    vi.stubGlobal('Worker', ControlledMockWorker as unknown as typeof Worker);

    const runner = new SkulptWorkerRunner();
    const ctrl2 = new AbortController();

    const p1 = runner.run('print("first")');
    const p2 = runner.run('print("second")', { signal: ctrl2.signal });
    const p3 = runner.run('print("third")');

    // Only the first run should have been posted to the worker
    expect(createdWorkers).toHaveLength(1);
    expect(postedRuns).toHaveLength(1);
    expect(postedRuns[0].code).toBe('print("first")');

    // Aborting queued run 2 must settle immediately without terminating active run 1's worker
    ctrl2.abort();
    const res2 = await p2;
    expect(res2.ok).toBe(false);
    expect(res2.error?.rawMessage).toBe('Cancelled by learner');
    expect(createdWorkers[0].terminated).toBe(false);
    expect(postedRuns).toHaveLength(1);

    // Complete run 1 -> run 3 starts next on the same worker
    createdWorkers[0].emit('message', {
      type: 'result',
      runId: postedRuns[0].runId,
      ok: true,
      stdout: 'first\n',
      durationMs: 3,
    });
    const res1 = await p1;
    expect(res1.ok).toBe(true);
    expect(res1.stdout).toBe('first\n');

    await vi.waitFor(() => {
      expect(postedRuns).toHaveLength(2);
    });
    expect(postedRuns[1].code).toBe('print("third")');

    createdWorkers[0].emit('message', {
      type: 'result',
      runId: postedRuns[1].runId,
      ok: true,
      stdout: 'third\n',
      durationMs: 4,
    });
    const res3 = await p3;
    expect(res3.ok).toBe(true);
    expect(res3.stdout).toBe('third\n');

    // terminate() settles both active and queued runs safely and allows future runs on a new worker
    const activeP = runner.run('print("active")');
    const queuedP = runner.run('print("queued")');
    expect(postedRuns).toHaveLength(3);

    runner.terminate();
    const [activeRes, queuedRes] = await Promise.all([activeP, queuedP]);
    expect(activeRes.ok).toBe(false);
    expect(queuedRes.ok).toBe(false);
    expect(createdWorkers[0].terminated).toBe(true);
    expect(postedRuns).toHaveLength(3);

    const afterP = runner.run('print("after")');
    expect(createdWorkers).toHaveLength(2);
    expect(postedRuns).toHaveLength(4);
    createdWorkers[1].emit('message', {
      type: 'result',
      runId: postedRuns[3].runId,
      ok: true,
      stdout: 'after\n',
      durationMs: 2,
    });
    const afterRes = await afterP;
    expect(afterRes.ok).toBe(true);
    expect(afterRes.stdout).toBe('after\n');

    // Aborting an active run terminates its worker while allowing a queued run to proceed on a fresh worker
    const abortActiveCtrl = new AbortController();
    const preAbortedCtrl = new AbortController();
    preAbortedCtrl.abort();

    const pActiveToAbort = runner.run('print("abort-me")', { signal: abortActiveCtrl.signal });
    const pPreAborted = runner.run('print("skip")', { signal: preAbortedCtrl.signal });
    const pFollowUp = runner.run('print("follow-up")');

    const preAbortedRes = await pPreAborted;
    expect(preAbortedRes.ok).toBe(false);
    expect(createdWorkers[1].terminated).toBe(false);

    abortActiveCtrl.abort();
    const abortedRes = await pActiveToAbort;
    expect(abortedRes.ok).toBe(false);
    expect(createdWorkers[1].terminated).toBe(true);

    await vi.waitFor(() => {
      expect(createdWorkers).toHaveLength(3);
      expect(postedRuns).toHaveLength(6);
    });
    expect(postedRuns[5].code).toBe('print("follow-up")');
    createdWorkers[2].emit('message', {
      type: 'result',
      runId: postedRuns[5].runId,
      ok: true,
      stdout: 'follow-up\n',
      durationMs: 2,
    });
    const followUpRes = await pFollowUp;
    expect(followUpRes.ok).toBe(true);
    expect(followUpRes.stdout).toBe('follow-up\n');

    // Queued run must snapshot stdinQueue and files at submission time
    const queuedStdin = ['10', '20'];
    const queuedFiles: Record<string, string> = { 'data.txt': 'orig' };
    const q1 = runner.run('print("hold")');
    const q2 = runner.run('print("snap")', {
      stdinQueue: queuedStdin,
      files: queuedFiles,
    });
    queuedStdin[0] = '999';
    queuedFiles['data.txt'] = 'mutated';

    createdWorkers[2].emit('message', {
      type: 'result',
      runId: postedRuns[6].runId,
      ok: true,
      stdout: 'hold\n',
      durationMs: 1,
    });
    await q1;

    await vi.waitFor(() => {
      expect(postedRuns).toHaveLength(8);
    });
    expect(postedRuns[7].stdinQueue).toEqual(['10', '20']);
    expect(postedRuns[7].files).toEqual({ 'data.txt': 'orig' });

    createdWorkers[2].emit('message', {
      type: 'result',
      runId: postedRuns[7].runId,
      ok: true,
      stdout: 'snap\n',
      durationMs: 1,
    });
    await q2;
  });

  it('formats dynamic seconds in watchdog TimeLimitError when execLimitMs differs from default', async () => {
    vi.useFakeTimers();
    try {
      class SilentWorker {
        addEventListener() {}
        removeEventListener() {}
        postMessage() {}
        terminate() {}
      }
      vi.stubGlobal('Worker', SilentWorker as unknown as typeof Worker);

      const runner = new SkulptWorkerRunner();
      const customTimeoutP = runner.run('while True:\n    pass', { execLimitMs: 5000 });
      await vi.advanceTimersByTimeAsync(7500);
      const customRes = await customTimeoutP;
      expect(customRes.ok).toBe(false);
      expect(customRes.error?.errorType).toBe('TimeLimitError');
      expect(customRes.error?.friendlyMessageAr).toContain('5');
      expect(customRes.error?.friendlyMessageAr).not.toContain('٣');

      const defaultTimeoutP = runner.run('while True:\n    pass');
      await vi.advanceTimersByTimeAsync(5500);
      const defaultRes = await defaultTimeoutP;
      expect(defaultRes.ok).toBe(false);
      expect(defaultRes.error?.errorType).toBe('TimeLimitError');
      expect(defaultRes.error?.friendlyMessageAr).toContain('٣ ثوانٍ');
    } finally {
      vi.useRealTimers();
    }
  });

  it('marks Worker creation failures as unavailable and aborts runCodeLabChecks batches per-signal without dropping unrelated queued runs', async () => {
    vi.stubGlobal('Worker', undefined);
    const unavailableRunner = new SkulptWorkerRunner();

    const runRes = await unavailableRunner.run('print(1)');
    expect(runRes.ok).toBe(false);
    expect(runRes.unavailable).toBe(true);
    expect(runRes.error?.rawMessage).toContain('Web Workers');

    const checkUnavailableRes = await unavailableRunner.runCodeLabChecks('print(1)', [
      { id: 'c1', contains: '1' },
      { id: 'c2', contains: '2' },
    ]);
    expect(checkUnavailableRes.allPassed).toBe(false);
    expect(checkUnavailableRes.unavailable).toBe(true);
    expect(checkUnavailableRes.results).toHaveLength(1);

    // Per-batch AbortSignal stops submitting further checks and leaves unrelated queued work intact
    const postedRuns: Array<{ runId: string; code: string }> = [];
    const createdWorkers: Array<{
      emit: (type: string, data: unknown) => void;
      terminated: boolean;
    }> = [];

    class BatchWorker {
      private listeners = new Map<string, Set<(ev: unknown) => void>>();
      terminated = false;

      constructor() {
        createdWorkers.push(this);
      }

      addEventListener(type: string, cb: (ev: unknown) => void) {
        if (!this.listeners.has(type)) this.listeners.set(type, new Set());
        this.listeners.get(type)!.add(cb);
      }

      removeEventListener(type: string, cb: (ev: unknown) => void) {
        this.listeners.get(type)?.delete(cb);
      }

      emit(type: string, data: unknown) {
        for (const cb of this.listeners.get(type) ?? []) {
          cb({ data });
        }
      }

      postMessage(msg: { type: string; runId: string; code?: string }) {
        if (msg.type === 'run') {
          postedRuns.push({ runId: msg.runId, code: msg.code ?? '' });
        }
      }

      terminate() {
        this.terminated = true;
      }
    }

    vi.stubGlobal('Worker', BatchWorker as unknown as typeof Worker);
    const runner = new SkulptWorkerRunner();
    const batchCtrl = new AbortController();

    const batchPromise = runner.runCodeLabChecks(
      'print(input())',
      [
        { id: 'case-1', stdin: ['A'], contains: 'A' },
        { id: 'case-2', stdin: ['B'], contains: 'B' },
        { id: 'case-3', stdin: ['C'], contains: 'C' },
      ],
      undefined,
      3000,
      undefined,
      batchCtrl.signal,
    );
    const unrelatedPromise = runner.run('print("unrelated")');

    expect(postedRuns).toHaveLength(1);
    batchCtrl.abort();

    const batchRes = await batchPromise;
    expect(batchRes.allPassed).toBe(false);
    expect(createdWorkers[0].terminated).toBe(true);

    // Unrelated queued run advances onto a fresh worker and completes normally
    await vi.waitFor(() => {
      expect(createdWorkers).toHaveLength(2);
      expect(postedRuns).toHaveLength(2);
    });
    expect(postedRuns[1].code).toBe('print("unrelated")');
    createdWorkers[1].emit('message', {
      type: 'result',
      runId: postedRuns[1].runId,
      ok: true,
      stdout: 'unrelated\n',
      durationMs: 2,
    });
    const unrelatedRes = await unrelatedPromise;
    expect(unrelatedRes.ok).toBe(true);
    expect(unrelatedRes.stdout).toBe('unrelated\n');
  });
});

describe('public/workers/skulpt-worker.js real Skulpt integration (15 textbook examples + Arabic)', () => {
  const harness = createRealWorkerHarness();

  it('initializes local Skulpt bundles cleanly inside worker', () => {
    expect(harness.readyReceived).toBe(true);
  });

  it('executes all 15 Egyptian Prep 3 Term 1 textbook Python examples accurately', async () => {
    // 1. Add two numbers (Station 1)
    const ex1 = await harness.runInWorker(
      'a = int(input("Num 1: "))\nb = int(input("Num 2: "))\nprint(a + b)',
      { stdinQueue: ['7', '8'] },
    );
    expect(ex1.ok).toBe(true);
    expect(ex1.stdout.trim()).toBe('15');

    // 2. Even or Odd with Arabic output (Station 1)
    const ex2 = await harness.runInWorker(
      'num = int(input("الرقم: "))\nif num % 2 == 0:\n    print("زوجي")\nelse:\n    print("فردي")',
      { stdinQueue: ['14'] },
    );
    expect(ex2.ok).toBe(true);
    expect(ex2.stdout.trim()).toBe('زوجي');

    // 3. Average of 3 grades using float precision (Station 1)
    const ex3 = await harness.runInWorker(
      'a = float(input())\nb = float(input())\nc = float(input())\navg = (a + b + c) / 3\nprint(avg)',
      { stdinQueue: ['80', '90', '85'] },
    );
    expect(ex3.ok).toBe(true);
    expect(ex3.stdout.trim()).toBe('85.0');

    // 4. Rectangle area (Station 1)
    const ex4 = await harness.runInWorker(
      'length = float(input())\nwidth = float(input())\nprint(length * width)',
      { stdinQueue: ['5', '4'] },
    );
    expect(ex4.ok).toBe(true);
    expect(ex4.stdout.trim()).toBe('20.0');

    // 5. Larger of two numbers (Station 1)
    const ex5 = await harness.runInWorker(
      'a = int(input())\nb = int(input())\nif a > b:\n    print(a)\nelse:\n    print(b)',
      { stdinQueue: ['12', '25'] },
    );
    expect(ex5.ok).toBe(true);
    expect(ex5.stdout.trim()).toBe('25');

    // 6. Sum 1..5 using for/range (Station 1)
    const ex6 = await harness.runInWorker(
      'total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)',
    );
    expect(ex6.ok).toBe(true);
    expect(ex6.stdout.trim()).toBe('15');

    // 7. Student pass/fail from 3 grades (Station 1 activity)
    const ex7 = await harness.runInWorker(
      'a = int(input())\nb = int(input())\nc = int(input())\navg = (a + b + c) / 3\nif avg >= 50:\n    print("ناجح")\nelse:\n    print("غير ناجح")',
      { stdinQueue: ['60', '70', '80'] },
    );
    expect(ex7.ok).toBe(true);
    expect(ex7.stdout.trim()).toBe('ناجح');

    // 8. Algorithm: linear search in list (Station 2)
    const ex8 = await harness.runInWorker(
      'nums = [4, 10, 22, 8]\nfound = False\nfor n in nums:\n    if n == 10:\n        found = True\n        break\nif found:\n    print("Found")',
    );
    expect(ex8.ok).toBe(true);
    expect(ex8.stdout.trim()).toBe('Found');

    // 9. Strings: positive/negative indexing, len, upper, in (Station 3)
    const ex9 = await harness.runInWorker(
      'text = "hello"\nprint(len(text), text[0], text[-1], text.upper(), "e" in text)',
    );
    expect(ex9.ok).toBe(true);
    expect(ex9.stdout.trim()).toBe('5 h o HELLO True');

    // 10. Lists: append, remove, list(text) (Station 3)
    const ex10 = await harness.runInWorker(
      'names = ["Ali", "Mona"]\nnames.append("Sara")\nnames.remove("Ali")\nprint(names, list("hi"))',
    );
    expect(ex10.ok).toBe(true);
    expect(ex10.stdout.trim()).toBe("['Mona', 'Sara'] ['h', 'i']");

    // 11. Password strength checker (Station 3 project)
    const ex11 = await harness.runInWorker(
      'pw = input()\nscore = 0\nif len(pw) >= 6:\n    score += 1\nfor ch in pw:\n    if ch in "@#$%&":\n        score += 1\n        break\nprint("score:", score)',
      { stdinQueue: ['Pass@123'] },
    );
    expect(ex11.ok).toBe(true);
    expect(ex11.stdout.trim()).toBe('score: 2');

    // 12. Functions with parameters & return (Station 4)
    const ex12 = await harness.runInWorker(
      'def circle_area(radius):\n    pi = 3.14\n    return pi * radius * radius\nresult = circle_area(10)\nprint(result)',
    );
    expect(ex12.ok).toBe(true);
    expect(ex12.stdout.trim()).toBe('314.0');

    // 13. Exception handling ValueError & ZeroDivisionError (Station 5)
    const ex13 = await harness.runInWorker(
      'try:\n    x = int(input())\n    print(10 / x)\nexcept ValueError:\n    print("اكتب رقم")\nexcept ZeroDivisionError:\n    print("ممنوع القسمة على صفر")',
      { stdinQueue: ['0'] },
    );
    expect(ex13.ok).toBe(true);
    expect(ex13.stdout.trim()).toBe('ممنوع القسمة على صفر');

    // 14. Validation loop while True + try/except + break (Station 5)
    const ex14 = await harness.runInWorker(
      'while True:\n    try:\n        age = int(input())\n        print("العمر:", age)\n        break\n    except ValueError:\n        print("خطأ")',
      { stdinQueue: ['abc', '14'] },
    );
    expect(ex14.ok).toBe(true);
    expect(ex14.stdout).toBe('خطأ\nالعمر: 14\n');

    // 15. AI linear prediction model y = w*x + b (Station 6)
    const ex15 = await harness.runInWorker(
      'def predict_grade(x):\n    w = 5\n    b = 10\n    return w * x + b\nprint(predict_grade(3))',
    );
    expect(ex15.ok).toBe(true);
    expect(ex15.stdout.trim()).toBe('25');
  });

  it('catches SyntaxError, ValueError, ZeroDivisionError, and infinite-loop timeout while allowing slow interactive input()', async () => {
    const syntax = await harness.runInWorker('if True\n    print(1)');
    expect(syntax.ok).toBe(false);
    expect(formatPythonErrorAr(syntax.errorRaw ?? '').errorType).toBe('SyntaxError');

    const valErr = await harness.runInWorker('int("abc")');
    expect(valErr.ok).toBe(false);
    expect(formatPythonErrorAr(valErr.errorRaw ?? '').errorType).toBe('ValueError');

    const zeroErr = await harness.runInWorker('print(10 / 0)');
    expect(zeroErr.ok).toBe(false);
    expect(formatPythonErrorAr(zeroErr.errorRaw ?? '').errorType).toBe('ZeroDivisionError');

    const slowInput = await harness.runInWorker('x = int(input("Num:"))\nprint(x * 2)', {
      execLimitMs: 300,
      onInput: () => new Promise((resolve) => setTimeout(() => resolve('21'), 450)),
    });
    expect(slowInput.ok).toBe(true);
    expect(slowInput.stdout.trim()).toBe('42');

    const infiniteLoop = await harness.runInWorker('while True:\n    pass', {
      execLimitMs: 250,
    });
    expect(infiniteLoop.ok).toBe(false);
    expect(formatPythonErrorAr(infiniteLoop.errorRaw ?? '').errorType).toBe('TimeLimitError');
  });
});

describe('Skulpt VFS open() & Term 2 error formatting across worker and skulptVfs.ts', () => {
  const workerHarness = createRealWorkerHarness();
  const vfsHarness = createDirectSkulptVfsHarness();

  const targets: Array<{
    name: string;
    exec: (
      code: string,
      opts?: { files?: Record<string, string>; stdinQueue?: string[] },
    ) => Promise<{ ok: boolean; stdout: string; errorRaw?: string }>;
  }> = [
    {
      name: 'public/workers/skulpt-worker.js',
      exec: (code, opts) => workerHarness.runInWorker(code, opts),
    },
    {
      name: 'src/lib/python/skulptVfs.ts',
      exec: (code, opts) => vfsHarness.runWithVfs(code, opts),
    },
  ];

  for (const target of targets) {
    describe(target.name, () => {
      it('supports open("w"), write(), close(), open("r"), and read()', async () => {
        const res = await target.exec(
          [
            'f = open("notes.txt", "w")',
            'f.write("Hello\\n")',
            'f.write("World")',
            'f.close()',
            'r = open("notes.txt", "r")',
            'print(r.read())',
            'r.close()',
          ].join('\n'),
        );
        expect(res.ok).toBe(true);
        expect(res.stdout).toBe('Hello\nWorld\n');
      });

      it('supports open("a") appending to existing and new files', async () => {
        const res = await target.exec(
          [
            'f1 = open("log.txt", "a")',
            'f1.write("one\\n")',
            'f1.close()',
            'f2 = open("log.txt", "a")',
            'f2.write("two")',
            'f2.close()',
            'print(open("log.txt", "r").read())',
          ].join('\n'),
        );
        expect(res.ok).toBe(true);
        expect(res.stdout).toBe('one\ntwo\n');
      });

      it('supports with open(...) as f: and auto-closes the file handle', async () => {
        const res = await target.exec(
          [
            'with open("auto.txt", "w") as f:',
            '    f.write("done")',
            'try:',
            '    f.write("more")',
            'except ValueError:',
            '    print("WRITE_CLOSED")',
            'with open("auto.txt", "r") as r:',
            '    content = r.read()',
            'try:',
            '    r.read()',
            'except ValueError:',
            '    print(content, "READ_CLOSED")',
          ].join('\n'),
        );
        expect(res.ok).toBe(true);
        expect(res.stdout).toBe('WRITE_CLOSED\ndone READ_CLOSED\n');
      });

      it('preserves final line without trailing newline across read(), readline(), readlines(), and iteration', async () => {
        const res = await target.exec(
          [
            'with open("lines.txt", "w") as f:',
            '    f.write("A\\nB")',
            'r1 = open("lines.txt", "r")',
            'print("READ:", repr(r1.read()))',
            'r1.close()',
            'r2 = open("lines.txt", "r")',
            'print("RL1:", repr(r2.readline()))',
            'print("RL2:", repr(r2.readline()))',
            'r2.close()',
            'r3 = open("lines.txt", "r")',
            'print("RLS:", r3.readlines())',
            'r3.close()',
            'items = []',
            'with open("lines.txt", "r") as r4:',
            '    for line in r4:',
            '        items.append(line)',
            'print("ITER:", items)',
          ].join('\n'),
        );
        expect(res.ok).toBe(true);
        expect(res.stdout).toContain("READ: 'A\\nB'");
        expect(res.stdout).toContain("RL1: 'A\\n'");
        expect(res.stdout).toContain("RL2: 'B'");
        expect(res.stdout).toContain("RLS: ['A\\n', 'B']");
        expect(res.stdout).toContain("ITER: ['A\\n', 'B']");
      });

      it('raises FileNotFoundError (catchable as FileNotFoundError or IOError) when reading a missing file', async () => {
        const caughtFnf = await target.exec(
          [
            'try:',
            '    open("missing.txt", "r")',
            'except FileNotFoundError:',
            '    print("CAUGHT_FNF")',
          ].join('\n'),
        );
        expect(caughtFnf.ok).toBe(true);
        expect(caughtFnf.stdout.trim()).toBe('CAUGHT_FNF');

        const caughtIo = await target.exec(
          [
            'try:',
            '    open("missing.txt", "r")',
            'except IOError:',
            '    print("CAUGHT_IO")',
          ].join('\n'),
        );
        expect(caughtIo.ok).toBe(true);
        expect(caughtIo.stdout.trim()).toBe('CAUGHT_IO');

        const uncaught = await target.exec('open("missing.txt", "r")');
        expect(uncaught.ok).toBe(false);
        expect(formatPythonErrorAr(uncaught.errorRaw ?? '').errorType).toBe('FileNotFoundError');
      });

      it('supports encoding="utf-8" keyword argument and Arabic UTF-8 file contents', async () => {
        const res = await target.exec(
          [
            'with open("ar.txt", "w", encoding="utf-8") as f:',
            '    f.write("مرحبا بايثون")',
            'with open("ar.txt", mode="r", encoding="utf-8") as r:',
            '    print(r.read())',
          ].join('\n'),
        );
        expect(res.ok).toBe(true);
        expect(res.stdout.trim()).toBe('مرحبا بايثون');
      });

      it('seeds pre-existing files and isolates VFS state across separate runs', async () => {
        const seeded = await target.exec('print(open("seed.txt", "r").read())', {
          files: { 'seed.txt': 'initial-content' },
        });
        expect(seeded.ok).toBe(true);
        expect(seeded.stdout.trim()).toBe('initial-content');

        const writeRun = await target.exec(
          'with open("temp.txt", "w") as f:\n    f.write("secret")\nprint("WROTE")',
        );
        expect(writeRun.ok).toBe(true);

        const nextRun = await target.exec('open("temp.txt", "r")');
        expect(nextRun.ok).toBe(false);
        expect(formatPythonErrorAr(nextRun.errorRaw ?? '').errorType).toBe('FileNotFoundError');
      });

      it('formats real Skulpt KeyError and AttributeError into Arabic guidance', async () => {
        const keyRes = await target.exec('d = {"a": 1}\nprint(d["missing"])');
        expect(keyRes.ok).toBe(false);
        expect(formatPythonErrorAr(keyRes.errorRaw ?? '').errorType).toBe('KeyError');

        const attrRes = await target.exec('"abc".nonexistent()');
        expect(attrRes.ok).toBe(false);
        expect(formatPythonErrorAr(attrRes.errorRaw ?? '').errorType).toBe('AttributeError');

        const keyValueErrRes = await target.exec('d = {"a": 1}\nprint(d["ValueError"])');
        expect(keyValueErrRes.ok).toBe(false);
        expect(formatPythonErrorAr(keyValueErrRes.errorRaw ?? '').errorType).toBe('KeyError');

        const fnfTypeErrRes = await target.exec('open("TypeError.txt", "r")');
        expect(fnfTypeErrRes.ok).toBe(false);
        expect(formatPythonErrorAr(fnfTypeErrRes.errorRaw ?? '').errorType).toBe('FileNotFoundError');

        const attrIndexErrRes = await target.exec('x = "hi"\nx.IndexError()');
        expect(attrIndexErrRes.ok).toBe(false);
        expect(formatPythonErrorAr(attrIndexErrRes.errorRaw ?? '').errorType).toBe('AttributeError');
      });

      it('does not misclassify unlisted Skulpt exceptions whose messages mention other error names', async () => {
        const importKeyErr = await target.exec('import KeyError');
        expect(importKeyErr.ok).toBe(false);
        expect(formatPythonErrorAr(importKeyErr.errorRaw ?? '').errorType).toBe('RuntimeError');

        const assertKeyErr = await target.exec('assert False, "KeyError: fake"');
        expect(assertKeyErr.ok).toBe(false);
        expect(formatPythonErrorAr(assertKeyErr.errorRaw ?? '').errorType).toBe('RuntimeError');

        const excTypeErr = await target.exec('raise Exception("TypeError: fake")');
        expect(excTypeErr.ok).toBe(false);
        expect(formatPythonErrorAr(excTypeErr.errorRaw ?? '').errorType).toBe('RuntimeError');

        const lookupValErr = await target.exec('raise LookupError("ValueError: miss")');
        expect(lookupValErr.ok).toBe(false);
        expect(formatPythonErrorAr(lookupValErr.errorRaw ?? '').errorType).toBe('RuntimeError');

        const stopKeyErr = await target.exec('raise StopIteration("KeyError: done")');
        expect(stopKeyErr.ok).toBe(false);
        expect(formatPythonErrorAr(stopKeyErr.errorRaw ?? '').errorType).toBe('RuntimeError');
      });

      it('does not let embedded newline-Traceback inside exception messages override outer error type', async () => {
        const runtimeEmbeddedTrace = await target.exec(
          'raise RuntimeError("\\nTraceback\\nKeyError: fake")',
        );
        expect(runtimeEmbeddedTrace.ok).toBe(false);
        expect(formatPythonErrorAr(runtimeEmbeddedTrace.errorRaw ?? '').errorType).toBe(
          'RuntimeError',
        );

        const valueEmbeddedTrace = await target.exec(
          'raise ValueError("\\nTraceback\\nKeyError: fake")',
        );
        expect(valueEmbeddedTrace.ok).toBe(false);
        expect(formatPythonErrorAr(valueEmbeddedTrace.errorRaw ?? '').errorType).toBe(
          'ValueError',
        );

        const multilineAssert = await target.exec(
          'raise AssertionError("failed because\\nKeyError was not raised")',
        );
        expect(multilineAssert.ok).toBe(false);
        expect(formatPythonErrorAr(multilineAssert.errorRaw ?? '').errorType).toBe('RuntimeError');

        const unboundLocal = await target.exec('def f():\n    x = x + 1\nf()');
        expect(unboundLocal.ok).toBe(false);
        const formattedUnbound = formatPythonErrorAr(unboundLocal.errorRaw ?? '');
        expect(formattedUnbound.errorType).toBe('NameError');
        expect(formattedUnbound.line).toBe(2);
      });
    });
  }
});
