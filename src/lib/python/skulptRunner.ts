import type { CodeLabCheck } from '@/types/curriculum';

export type PythonErrorType =
  | 'SyntaxError'
  | 'IndentationError'
  | 'ValueError'
  | 'ZeroDivisionError'
  | 'NameError'
  | 'TypeError'
  | 'IndexError'
  | 'KeyError'
  | 'FileNotFoundError'
  | 'AttributeError'
  | 'TimeLimitError'
  | 'RuntimeError';

export interface PythonErrorInfo {
  errorType: PythonErrorType;
  line?: number;
  rawMessage: string;
  friendlyMessageAr: string;
  hintAr: string;
}

export interface PythonRunOptions {
  execLimitMs?: number;
  hiddenPrefix?: string;
  files?: Record<string, string>;
  stdinQueue?: string[];
  onStdout?: (chunk: string, fullStdout: string) => void;
  onInputRequest?: (prompt: string) => Promise<string>;
  signal?: AbortSignal;
}

export interface PythonRunResult {
  ok: boolean;
  unavailable?: boolean;
  stdout: string;
  durationMs: number;
  error?: PythonErrorInfo;
}

export interface CodeLabCheckResult {
  checkId: string;
  label?: string;
  passed: boolean;
  stdout: string;
  error?: PythonErrorInfo;
  reasonAr?: string;
}

export interface CodeLabEvaluationResult {
  allPassed: boolean;
  unavailable?: boolean;
  passedCount: number;
  totalCount: number;
  results: CodeLabCheckResult[];
}

const UNINDENTED_COLON_LINE_REGEX = /^[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*\s*:/;
const HEADER_COLON_NAME_REGEX = /^\s*([A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*)\s*:/;

function extractLastCapture(text: string, pattern: RegExp): string | undefined {
  let lastMatch: string | undefined;
  let match: RegExpExecArray | null;
  pattern.lastIndex = 0;
  while ((match = pattern.exec(text)) !== null) {
    lastMatch = match[1];
  }
  return lastMatch;
}

function extractPythonErrorLine(traceBlock: string, lineOffset: number): number | undefined {
  // Prefer the innermost raising frame in a traceback before falling back to "on line N" text
  const frameLine = extractLastCapture(
    traceBlock,
    /File\s+(?:"[^"]*"|'[^']*'),\s*line\s+(\d+)/gi,
  );
  const rawLineStr =
    frameLine ??
    extractLastCapture(traceBlock, /\bon line (\d+)/gi) ??
    extractLastCapture(traceBlock, /\bline\s+(\d+)/gi);
  if (!rawLineStr) return undefined;
  const parsedLine = Number.parseInt(rawLineStr, 10) - lineOffset;
  return parsedLine > 0 ? parsedLine : undefined;
}

function extractExceptionHeaderLine(lastTraceBlock: string): string {
  const nonEmptyLines = lastTraceBlock
    .split(/\r?\n/)
    .map((l) => l.trimEnd())
    .filter((l) => l.trim().length > 0);
  if (nonEmptyLines.length === 0) {
    return '';
  }

  let tailStart = 0;
  for (let i = 0; i < nonEmptyLines.length; i += 1) {
    const line = nonEmptyLines[i]!;
    if (/^\s*File\s+["']/i.test(line) || /^\s*\^+\s*$/.test(line)) {
      tailStart = i + 1;
    }
  }

  const tailLines = nonEmptyLines
    .slice(tailStart)
    .filter((l) => !/^\s*Traceback\b/i.test(l));
  const candidateLines = tailLines.length > 0 ? tailLines : nonEmptyLines;

  const firstUnindentedColon = candidateLines.find((l) => UNINDENTED_COLON_LINE_REGEX.test(l));
  if (firstUnindentedColon) {
    return firstUnindentedColon;
  }

  const reversedLines = [...candidateLines].reverse();
  const unindentedLine = reversedLines.find(
    (l) => !/^\s/.test(l) && !/^File\s+["']/i.test(l.trim()),
  );
  if (unindentedLine) {
    return unindentedLine;
  }

  const indentedColonLine = reversedLines.find((l) => HEADER_COLON_NAME_REGEX.test(l));
  if (indentedColonLine) {
    return indentedColonLine;
  }

  return reversedLines.find((l) => !/^File\s+["']/i.test(l.trim())) ?? '';
}

function normalizeExecLimitMs(execLimitMs?: number): number {
  return typeof execLimitMs === 'number' && Number.isFinite(execLimitMs) && execLimitMs > 0
    ? execLimitMs
    : 3000;
}

function formatTimeLimitFriendlyMessage(execLimitMs: number): string {
  if (execLimitMs === 3000) {
    return 'البرنامج استغرق وقتًا أطول من ٣ ثوانٍ وتوقف تلقائيًا';
  }
  const seconds = execLimitMs / 1000;
  const secondsLabel = Number.isInteger(seconds)
    ? String(seconds)
    : String(Number(seconds.toFixed(2)));
  const unit = Number.isInteger(seconds) && seconds >= 3 && seconds <= 10 ? 'ثوانٍ' : 'ثانية';
  return `البرنامج استغرق وقتًا أطول من ${secondsLabel} ${unit} وتوقف تلقائيًا`;
}

export function formatPythonErrorAr(
  rawError: string,
  lineOffset = 0,
  execLimitMs = 3000,
): PythonErrorInfo {
  const rawMessage = (rawError || 'RuntimeError').trim();
  const effectiveExecLimitMs = normalizeExecLimitMs(execLimitMs);
  // Strip optional leading ExternalError wrapper (Skulpt wraps JS exceptions in ExternalError:)
  const unwrappedMessage = rawMessage.replace(/^ExternalError:\s*/i, '');
  const hasTraceback = /^\s*Traceback\b/i.test(unwrappedMessage);
  const traceBlocks = hasTraceback
    ? unwrappedMessage.split(/^\s*Traceback\b[^\n]*\r?\n?/im)
    : [];
  const lastTraceBlock = hasTraceback
    ? (traceBlocks[traceBlocks.length - 1] ?? '')
    : unwrappedMessage;

  const line = extractPythonErrorLine(lastTraceBlock, lineOffset);

  const makeIndentationError = (): PythonErrorInfo => ({
    errorType: 'IndentationError',
    line,
    rawMessage,
    friendlyMessageAr: 'في خطأ في المسافات البادئة (IndentationError)',
    hintAr:
      'الأسطر اللي جوه if أو for أو def أو try لازم تبدأ بمسافات بادئة متساوية (٤ مسافات مثلًا).',
  });

  const makeSyntaxError = (): PythonErrorInfo => ({
    errorType: 'SyntaxError',
    line,
    rawMessage,
    friendlyMessageAr: 'في خطأ في قواعد كتابة الكود (SyntaxError)',
    hintAr:
      'تأكد من إغلاق الأقواس () وعلامات التنصيص ""، ووجود النقطتين : في نهاية جمل if و for و while و def.',
  });

  const makeValueError = (): PythonErrorInfo => ({
    errorType: 'ValueError',
    line,
    rawMessage,
    friendlyMessageAr: 'القيمة المدخلة مش مناسبة للتحويل (ValueError)',
    hintAr:
      'دالة int() أو float() محتاجة رقم صحيح أو عشري؛ لو أدخلت حروف أو قيمة فاضية بيظهر ValueError. تقدر تحميها بـ try / except.',
  });

  const makeZeroDivisionError = (): PythonErrorInfo => ({
    errorType: 'ZeroDivisionError',
    line,
    rawMessage,
    friendlyMessageAr: 'مينفعش نقسم على صفر! (ZeroDivisionError)',
    hintAr:
      'تأكد إن الرقم اللي بتقسم عليه (المقام) مش بيساوي 0، أو عالج الحالة باستخدام except ZeroDivisionError.',
  });

  const makeNameError = (): PythonErrorInfo => ({
    errorType: 'NameError',
    line,
    rawMessage,
    friendlyMessageAr: 'اسم متغير أو دالة غير متعرّف (NameError)',
    hintAr:
      'تأكد من كتابة اسم المتغير أو الدالة بشكل مطابق، وإنك عرّفته قبل ما تستخدمه (المتغيرات اللي جوه الدالة بتكون محلية جواها بس).',
  });

  const makeTypeError = (): PythonErrorInfo => ({
    errorType: 'TypeError',
    line,
    rawMessage,
    friendlyMessageAr: 'عدم توافق بين أنواع البيانات (TypeError)',
    hintAr:
      'مينفعش تجمع نص مع رقم مباشرة من غير تحويل، وكمان تأكد إنك بتمرر عدد المعاملات الصحيح للدالة.',
  });

  const makeIndexError = (): PythonErrorInfo => ({
    errorType: 'IndexError',
    line,
    rawMessage,
    friendlyMessageAr: 'الفهرس المطلوب بره حدود النص أو القائمة (IndexError)',
    hintAr:
      'تذكر إن العدّ في Python بيبدأ من 0، وآخر عنصر بيكون فهرسه -1 أو len(items) - 1.',
  });

  const makeKeyError = (): PythonErrorInfo => ({
    errorType: 'KeyError',
    line,
    rawMessage,
    friendlyMessageAr: 'المفتاح المطلوب مش موجود في القاموس (KeyError)',
    hintAr:
      'تأكد من كتابة اسم المفتاح بالضبط (ومراعاة حالة الحروف)، أو استخدم d.get("key") علشان تتجنب الخطأ لو المفتاح مش موجود.',
  });

  const makeFileNotFoundError = (): PythonErrorInfo => ({
    errorType: 'FileNotFoundError',
    line,
    rawMessage,
    friendlyMessageAr: 'الملف المطلوب مش موجود (FileNotFoundError)',
    hintAr:
      'تأكد من كتابة اسم الملف والامتداد بشكل صحيح، أو افتح الملف بوضع الكتابة "w" أو الإضافة "a" علشان تنشئه الأول قبل قراءته بوضع "r".',
  });

  const makeAttributeError = (): PythonErrorInfo => ({
    errorType: 'AttributeError',
    line,
    rawMessage,
    friendlyMessageAr: 'الكائن أو النوع ده ما عندوش الخاصية أو الدالة دي (AttributeError)',
    hintAr:
      'راجع اسم الدالة أو الخاصية اللي بعد النقطة (.)، وتأكد من نوع المتغير (مثل str أو list أو dict) قبل استخدام دواله.',
  });

  const makeTimeLimitError = (): PythonErrorInfo => ({
    errorType: 'TimeLimitError',
    line,
    rawMessage,
    friendlyMessageAr: formatTimeLimitFriendlyMessage(effectiveExecLimitMs),
    hintAr:
      'راجع الحلقات التكرارية (زي while True) وتأكد إن في شرط توقف أو break علشان البرنامج ما يلفش للأبد.',
  });

  const makeRuntimeError = (): PythonErrorInfo => ({
    errorType: 'RuntimeError',
    line,
    rawMessage,
    friendlyMessageAr: 'حصل خطأ أثناء تشغيل البرنامج',
    hintAr: 'راجع السطر الموضح في الرسالة وتأكد من المدخلات وأسماء المتغيرات.',
  });

  // 1. Preserve JS-wrapped FileNotFound messages such as "ExternalError: Error: File not found: 'missing.txt'"
  if (/^(?:Error:\s*)?File not found\s*:/i.test(unwrappedMessage)) {
    return makeFileNotFoundError();
  }

  // 2. If rawMessage is a traceback/multi-line trace, inspect the final traceback section's exception line.
  const exceptionHeaderLine = hasTraceback
    ? extractExceptionHeaderLine(lastTraceBlock)
    : unwrappedMessage;

  // 3. Match leading "<ExceptionName>:" on the exception header line.
  //    Known exceptions map to their specific Arabic handlers; ANY other matched "<ExceptionName>:"
  //    (e.g. ImportError, AssertionError, Exception, StopIteration, LookupError) returns
  //    makeRuntimeError() immediately without falling through to embedded substring matching.
  const headerColonMatch = HEADER_COLON_NAME_REGEX.exec(exceptionHeaderLine);
  if (headerColonMatch) {
    const matchedName = headerColonMatch[1].split('.').pop()!.toLowerCase();
    switch (matchedName) {
      case 'indentationerror':
        return makeIndentationError();
      case 'syntaxerror':
      case 'parseerror':
      case 'tokenerror':
        return makeSyntaxError();
      case 'valueerror':
        return makeValueError();
      case 'zerodivisionerror':
        return makeZeroDivisionError();
      case 'nameerror':
      case 'unboundlocalerror':
        return makeNameError();
      case 'typeerror':
        return makeTypeError();
      case 'indexerror':
        return makeIndexError();
      case 'keyerror':
        return makeKeyError();
      case 'filenotfounderror':
        return makeFileNotFoundError();
      case 'ioerror':
        if (/\bIOError\s*:.*(?:Errno\s*2\b|No such file|File not found)/i.test(exceptionHeaderLine)) {
          return makeFileNotFoundError();
        }
        return makeRuntimeError();
      case 'attributeerror':
        return makeAttributeError();
      case 'timelimiterror':
        return makeTimeLimitError();
      case 'runtimeerror':
      default:
        return makeRuntimeError();
    }
  }

  // 4. Last-resort unanchored fallback for bare error strings without colons
  if (/IndentationError/i.test(exceptionHeaderLine)) return makeIndentationError();
  if (/SyntaxError|ParseError|TokenError/i.test(exceptionHeaderLine)) return makeSyntaxError();
  if (/ValueError/i.test(exceptionHeaderLine)) return makeValueError();
  if (/ZeroDivisionError/i.test(exceptionHeaderLine)) return makeZeroDivisionError();
  if (/NameError|UnboundLocalError/i.test(exceptionHeaderLine)) return makeNameError();
  if (/TypeError/i.test(exceptionHeaderLine)) return makeTypeError();
  if (/IndexError/i.test(exceptionHeaderLine)) return makeIndexError();
  if (/KeyError/i.test(exceptionHeaderLine)) return makeKeyError();
  if (/FileNotFoundError/i.test(exceptionHeaderLine)) return makeFileNotFoundError();
  if (/AttributeError/i.test(exceptionHeaderLine)) return makeAttributeError();
  if (/TimeLimitError|exceeded run time limit/i.test(exceptionHeaderLine)) return makeTimeLimitError();

  return makeRuntimeError();
}

export function composeCodeWithPrefix(
  code: string,
  hiddenPrefix?: string,
): { fullCode: string; prefixLines: number } {
  if (!hiddenPrefix || hiddenPrefix.trim().length === 0) {
    return { fullCode: code, prefixLines: 0 };
  }
  const normalizedPrefix = hiddenPrefix.replace(/\r\n/g, '\n').replace(/\n+$/, '');
  const prefixLines = normalizedPrefix.split('\n').length;
  return {
    fullCode: `${normalizedPrefix}\n${code}`,
    prefixLines,
  };
}

export function evaluateStdoutCheck(
  stdout: string,
  check: CodeLabCheck,
  runOk: boolean,
  error?: PythonErrorInfo,
): CodeLabCheckResult {
  if (!runOk) {
    return {
      checkId: check.id,
      label: check.label,
      passed: false,
      stdout,
      error,
      reasonAr: error?.friendlyMessageAr ?? 'توقف البرنامج بسبب خطأ قبل إخراج النتيجة.',
    };
  }

  const normalizedOut = stdout.replace(/\r\n/g, '\n');

  if (check.expectedOutputRegex) {
    const targetOut = check.fullStdout ? normalizedOut.replace(/\n$/, '') : normalizedOut;
    let regex: RegExp;
    try {
      if (check.fullStdout) {
        new RegExp(check.expectedOutputRegex);
        regex = new RegExp(`^(?:${check.expectedOutputRegex})$`);
      } else {
        regex = new RegExp(check.expectedOutputRegex, 'm');
      }
    } catch {
      return {
        checkId: check.id,
        label: check.label,
        passed: false,
        stdout: normalizedOut,
        reasonAr: 'تعذر التحقق من نمط الإجابة المتوقع في هذا التمرين.',
      };
    }
    if (!regex.test(targetOut)) {
      return {
        checkId: check.id,
        label: check.label,
        passed: false,
        stdout: normalizedOut,
        reasonAr: 'المخرجات ما طابقتش النتيجة المطلوبة في الاختبار. راجع المطلوب وجرّب تاني.',
      };
    }
  }

  if (check.contains !== undefined) {
    const needles = Array.isArray(check.contains) ? check.contains : [check.contains];
    const missing = needles.filter((needle) => !normalizedOut.includes(needle));
    if (missing.length > 0) {
      return {
        checkId: check.id,
        label: check.label,
        passed: false,
        stdout: normalizedOut,
        reasonAr: `المخرجات ناقصة القيمة المتوقعة: ${missing.join(' ، ')}`,
      };
    }
  }

  return {
    checkId: check.id,
    label: check.label,
    passed: true,
    stdout: normalizedOut,
  };
}

type WorkerInboundMessage =
  | { type: 'ready' }
  | { type: 'init_error'; error: string }
  | { type: 'stdout'; runId: string; chunk: string }
  | { type: 'input_request'; runId: string; requestId: string; prompt: string }
  | {
      type: 'result';
      runId: string;
      ok: boolean;
      stdout: string;
      errorRaw?: string;
      durationMs: number;
    };

interface QueuedWorkerRun {
  start: () => void;
  cancel: (rawMessage: string) => void;
}

export class SkulptWorkerRunner {
  private worker: Worker | null = null;
  private workerUrl: string;
  private runSeq = 0;
  private isRunActive = false;
  private advancingQueue = false;
  private activeRunCancel: ((rawMessage: string) => void) | null = null;
  private pendingQueue: QueuedWorkerRun[] = [];

  constructor(workerUrl = '/workers/skulpt-worker.js') {
    this.workerUrl = workerUrl;
  }

  private ensureWorker(): Worker {
    if (typeof Worker === 'undefined') {
      throw new Error('Web Workers are only available in browser environments.');
    }
    if (!this.worker) {
      this.worker = new Worker(this.workerUrl);
    }
    return this.worker;
  }

  private resetWorker(): void {
    if (this.worker) {
      try {
        this.worker.terminate();
      } catch {
        // Ignore worker termination errors
      }
      this.worker = null;
    }
  }

  terminate(): void {
    this.resetWorker();
    const queued = this.pendingQueue.splice(0, this.pendingQueue.length);
    for (const entry of queued) {
      entry.cancel('Worker terminated');
    }
    if (this.activeRunCancel) {
      const cancelActive = this.activeRunCancel;
      this.activeRunCancel = null;
      cancelActive('Worker terminated');
    }
  }

  private terminateWorkerInstance(target: Worker): void {
    if (this.worker === target) {
      this.resetWorker();
      return;
    }
    try {
      target.terminate();
    } catch {
      // Ignore worker termination errors
    }
  }

  private makeCancelledResult(rawMessage: string, stdout = ''): PythonRunResult {
    return {
      ok: false,
      stdout,
      durationMs: 0,
      error: {
        errorType: 'RuntimeError',
        rawMessage,
        friendlyMessageAr: 'تم إيقاف تشغيل البرنامج.',
        hintAr: 'تقدر تعدل الكود وتشغّله تاني في أي وقت.',
      },
    };
  }

  private advanceQueue(): void {
    if (this.advancingQueue) return;
    this.advancingQueue = true;
    try {
      while (!this.isRunActive && this.pendingQueue.length > 0) {
        const next = this.pendingQueue.shift()!;
        next.start();
      }
    } finally {
      this.advancingQueue = false;
    }
  }

  run(code: string, options: PythonRunOptions = {}, lineOffset = 0): Promise<PythonRunResult> {
    if (options.signal?.aborted) {
      return Promise.resolve(this.makeCancelledResult('Cancelled by learner'));
    }

    const execLimitMs = normalizeExecLimitMs(options.execLimitMs);
    const composed = options.hiddenPrefix
      ? composeCodeWithPrefix(code, options.hiddenPrefix)
      : { fullCode: code, prefixLines: lineOffset };
    const snapshottedOptions: PythonRunOptions = {
      ...options,
      stdinQueue: options.stdinQueue ? [...options.stdinQueue] : undefined,
      files: options.files ? { ...options.files } : undefined,
    };

    return new Promise<PythonRunResult>((resolve) => {
      let settled = false;
      let started = false;

      const onQueuedAbort = () => {
        if (settled || started) return;
        settled = true;
        const idx = this.pendingQueue.indexOf(entry);
        if (idx !== -1) {
          this.pendingQueue.splice(idx, 1);
        }
        resolve(this.makeCancelledResult('Cancelled by learner'));
      };

      const entry: QueuedWorkerRun = {
        start: () => {
          options.signal?.removeEventListener('abort', onQueuedAbort);
          if (settled) return;
          if (options.signal?.aborted) {
            settled = true;
            resolve(this.makeCancelledResult('Cancelled by learner'));
            return;
          }
          started = true;
          this.executeActiveRun(
            composed.fullCode,
            composed.prefixLines,
            execLimitMs,
            snapshottedOptions,
            (result) => {
              if (settled) return;
              settled = true;
              resolve(result);
            },
          );
        },
        cancel: (rawMessage: string) => {
          options.signal?.removeEventListener('abort', onQueuedAbort);
          if (settled || started) return;
          settled = true;
          resolve(this.makeCancelledResult(rawMessage));
        },
      };

      options.signal?.addEventListener('abort', onQueuedAbort, { once: true });
      this.pendingQueue.push(entry);
      this.advanceQueue();
    });
  }

  private executeActiveRun(
    effectiveCode: string,
    effectiveLineOffset: number,
    execLimitMs: number,
    options: PythonRunOptions,
    onFinish: (result: PythonRunResult) => void,
  ): void {
    let worker: Worker;
    try {
      worker = this.ensureWorker();
    } catch (err) {
      const rawMessage =
        err instanceof Error ? err.message : 'Worker initialization failed';
      onFinish({
        ok: false,
        unavailable: true,
        stdout: '',
        durationMs: 0,
        error: {
          errorType: 'RuntimeError',
          rawMessage,
          friendlyMessageAr: 'تعذّر تشغيل مفسّر Python في هذا المتصفح حاليًا.',
          hintAr: 'تأكد من دعم Web Workers أو أعد تحميل الصفحة وحاول مرة أخرى.',
        },
      });
      this.advanceQueue();
      return;
    }

    this.runSeq += 1;
    const runId = `py_${Date.now()}_${this.runSeq}`;
    this.isRunActive = true;

    let stdout = '';
    let settled = false;
    let waitingForInput = false;
    let watchdogId: ReturnType<typeof setTimeout> | null = null;

    const clearWatchdog = () => {
      if (watchdogId !== null) {
        clearTimeout(watchdogId);
        watchdogId = null;
      }
    };

    const startWatchdog = () => {
      clearWatchdog();
      watchdogId = setTimeout(() => {
        if (settled || waitingForInput) return;
        this.terminateWorkerInstance(worker);
        finish({
          ok: false,
          stdout,
          durationMs: execLimitMs,
          error: formatPythonErrorAr(
            'TimeLimitError: Program exceeded run time limit.',
            effectiveLineOffset,
            execLimitMs,
          ),
        });
      }, execLimitMs + 2500);
    };

    const cleanup = () => {
      clearWatchdog();
      worker.removeEventListener('message', onMessage);
      worker.removeEventListener('error', onError);
      if (options.signal) {
        options.signal.removeEventListener('abort', onAbort);
      }
    };

    const finish = (result: PythonRunResult) => {
      if (settled) return;
      settled = true;
      cleanup();
      if (this.activeRunCancel === cancelActive) {
        this.activeRunCancel = null;
      }
      this.isRunActive = false;
      onFinish(result);
      this.advanceQueue();
    };

    const cancelActive = (rawMessage: string) => {
      finish(this.makeCancelledResult(rawMessage, stdout));
    };

    const postToWorker = (payload: Record<string, unknown>) => {
      try {
        worker.postMessage(payload);
      } catch (err) {
        this.terminateWorkerInstance(worker);
        finish({
          ok: false,
          stdout,
          durationMs: 0,
          error: formatPythonErrorAr(
            err instanceof Error ? err.message : 'Worker communication error',
            effectiveLineOffset,
            execLimitMs,
          ),
        });
      }
    };

    const onAbort = () => {
      this.terminateWorkerInstance(worker);
      cancelActive('Cancelled by learner');
    };

    const onError = (err: ErrorEvent) => {
      this.terminateWorkerInstance(worker);
      finish({
        ok: false,
        stdout,
        durationMs: 0,
        error: formatPythonErrorAr(
          err.message || 'Worker runtime error',
          effectiveLineOffset,
          execLimitMs,
        ),
      });
    };

    const onMessage = async (event: MessageEvent<WorkerInboundMessage>) => {
      const msg = event.data;
      if (!msg || typeof msg !== 'object') return;

      if (msg.type === 'init_error') {
        this.terminateWorkerInstance(worker);
        finish({
          ok: false,
          stdout,
          durationMs: 0,
          error: formatPythonErrorAr(msg.error, effectiveLineOffset, execLimitMs),
        });
        return;
      }

      if (!('runId' in msg) || msg.runId !== runId) {
        return;
      }

      if (msg.type === 'stdout') {
        stdout += msg.chunk;
        try {
          options.onStdout?.(msg.chunk, stdout);
        } catch {
          // Do not let UI stdout listener errors reject the worker message handler
        }
        return;
      }

      if (msg.type === 'input_request') {
        waitingForInput = true;
        clearWatchdog();
        try {
          const value = options.onInputRequest
            ? await options.onInputRequest(msg.prompt)
            : '';
          if (settled) return;
          waitingForInput = false;
          startWatchdog();
          postToWorker({
            type: 'input_response',
            runId,
            requestId: msg.requestId,
            value,
          });
        } catch {
          if (settled) return;
          waitingForInput = false;
          startWatchdog();
          postToWorker({
            type: 'input_cancel',
            runId,
            requestId: msg.requestId,
          });
        }
        return;
      }

      if (msg.type === 'result') {
        if (msg.ok) {
          finish({
            ok: true,
            stdout: msg.stdout,
            durationMs: msg.durationMs,
          });
        } else {
          finish({
            ok: false,
            stdout: msg.stdout,
            durationMs: msg.durationMs,
            error: formatPythonErrorAr(
              msg.errorRaw || 'RuntimeError',
              effectiveLineOffset,
              execLimitMs,
            ),
          });
        }
      }
    };

    this.activeRunCancel = cancelActive;
    options.signal?.addEventListener('abort', onAbort, { once: true });
    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);

    startWatchdog();
    postToWorker({
      type: 'run',
      runId,
      code: effectiveCode,
      execLimitMs,
      stdinQueue: options.stdinQueue,
      files: options.files,
    });
  }

  async runCodeLabChecks(
    code: string,
    checks: CodeLabCheck[],
    hiddenPrefix?: string,
    execLimitMs = 3000,
    files?: Record<string, string>,
    signal?: AbortSignal,
  ): Promise<CodeLabEvaluationResult> {
    const { fullCode, prefixLines } = composeCodeWithPrefix(code, hiddenPrefix);

    if (checks.length === 0) {
      const runRes = await this.run(
        fullCode,
        { execLimitMs, stdinQueue: [], files, signal },
        prefixLines,
      );
      const singleResult: CodeLabCheckResult = {
        checkId: 'default-run',
        passed: runRes.ok,
        stdout: runRes.stdout,
        error: runRes.error,
        reasonAr: runRes.ok ? undefined : runRes.error?.friendlyMessageAr,
      };
      return {
        allPassed: !signal?.aborted && runRes.ok,
        ...(runRes.unavailable ? { unavailable: true } : {}),
        passedCount: runRes.ok ? 1 : 0,
        totalCount: 1,
        results: [singleResult],
      };
    }

    const results: CodeLabCheckResult[] = [];
    for (const check of checks) {
      if (signal?.aborted) break;
      const runRes = await this.run(
        fullCode,
        { execLimitMs, stdinQueue: check.stdin ?? [], files, signal },
        prefixLines,
      );
      if (runRes.unavailable) {
        return {
          allPassed: false,
          unavailable: true,
          passedCount: 0,
          totalCount: checks.length,
          results: [evaluateStdoutCheck(runRes.stdout, check, runRes.ok, runRes.error)],
        };
      }
      results.push(evaluateStdoutCheck(runRes.stdout, check, runRes.ok, runRes.error));
      if (signal?.aborted) break;
    }

    const passedCount = results.filter((r) => r.passed).length;
    return {
      allPassed: !signal?.aborted && passedCount === checks.length,
      passedCount,
      totalCount: checks.length,
      results,
    };
  }
}

let sharedRunner: SkulptWorkerRunner | null = null;

export function getSkulptRunner(): SkulptWorkerRunner {
  if (!sharedRunner) {
    sharedRunner = new SkulptWorkerRunner();
  }
  return sharedRunner;
}

export function runPython(
  code: string,
  options?: PythonRunOptions,
): Promise<PythonRunResult> {
  return getSkulptRunner().run(code, options);
}

export function runCodeLabChecks(
  code: string,
  checks: CodeLabCheck[],
  hiddenPrefix?: string,
  execLimitMs?: number,
  files?: Record<string, string>,
  signal?: AbortSignal,
): Promise<CodeLabEvaluationResult> {
  return getSkulptRunner().runCodeLabChecks(
    code,
    checks,
    hiddenPrefix,
    execLimitMs,
    files,
    signal,
  );
}

export function terminateSkulptWorker(): void {
  if (sharedRunner) {
    sharedRunner.terminate();
  }
}
