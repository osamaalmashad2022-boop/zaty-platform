/* eslint-disable no-undef */
/**
 * Web Worker that executes Python 3 code offline using local Skulpt bundles.
 * Keeps UI responsive on mobile devices with a 3-second CPU execution limit
 * and async Console Terminal input() support.
 */

let skulptReady = false;
let skulptInitError = null;

try {
  importScripts('/vendor/skulpt/skulpt.min.js', '/vendor/skulpt/skulpt-stdlib.js');
  skulptReady = typeof Sk !== 'undefined';
} catch (err) {
  skulptInitError = err && err.message ? err.message : String(err);
}

const pendingInputs = new Map();
let inputSeq = 0;

function adjustExecStartForPause(pausedAt) {
  const elapsed = Date.now() - pausedAt;
  if (elapsed <= 0) return;
  if (typeof Sk !== 'undefined') {
    if (Sk.execStart instanceof Date) {
      Sk.execStart = new Date(Sk.execStart.getTime() + elapsed);
    } else if (typeof Sk.execStart === 'number') {
      Sk.execStart += elapsed;
    }
  }
}

function rejectPendingInputsForRun(runId, reason) {
  for (const [reqId, entry] of pendingInputs.entries()) {
    if (entry.runId === runId) {
      pendingInputs.delete(reqId);
      entry.reject(new Error(reason));
    }
  }
}

function formatSkulptError(err) {
  if (!err) return 'RuntimeError: Unknown error';
  if (typeof err.toString === 'function') {
    const str = err.toString();
    if (str && str !== '[object Object]') {
      return str;
    }
  }
  if (err.args && err.args.v && err.args.v[0] && err.args.v[0].v) {
    return `${err.tp$name || 'Error'}: ${err.args.v[0].v}`;
  }
  return String(err);
}

const ALLOWED_OPEN_MODES = new Set(['r', 'rb', 'w', 'wb', 'a', 'ab']);

function normalizeOpenMode(rawMode) {
  if (rawMode === 'rt') return 'r';
  if (rawMode === 'wt') return 'w';
  if (rawMode === 'at') return 'a';
  return rawMode;
}

function ensureFileNotFoundError(sk) {
  if (!sk.builtin.FileNotFoundError) {
    const FileNotFoundErrorClass = sk.abstr.buildNativeClass('FileNotFoundError', {
      constructor: function (...args) {
        sk.builtin.IOError.apply(this, args);
      },
      base: sk.builtin.IOError,
    });
    sk.builtin.FileNotFoundError = FileNotFoundErrorClass;
  }
  sk.builtins.FileNotFoundError = sk.builtin.FileNotFoundError;
  return sk.builtin.FileNotFoundError;
}

function createSkulptVfs(sk, initialFiles) {
  const vfs = Object.create(null);
  if (initialFiles && typeof initialFiles === 'object') {
    for (const [name, content] of Object.entries(initialFiles)) {
      vfs[name] = String(content);
    }
  }

  const FileNotFoundError = ensureFileNotFoundError(sk);

  if (!sk.__serajOrigOpen) {
    sk.__serajOrigOpen = sk.builtin.open;
  }
  sk.__serajPendingOpenMode = null;

  sk.builtins.open = new sk.builtin.sk_method(
    {
      $name: 'open',
      $meth: function (file, mode, buffering, _encoding) {
        if (!sk.builtin.checkString(file)) {
          throw new sk.builtin.TypeError('expected str for file path');
        }
        const rawMode =
          mode === undefined || mode === null || mode === sk.builtin.none.none$
            ? 'r'
            : sk.builtin.checkString(mode)
              ? String(sk.ffi.remapToJs(mode))
              : (() => {
                  throw new sk.builtin.TypeError('open() mode must be str');
                })();

        const modeStr = normalizeOpenMode(rawMode);
        if (!ALLOWED_OPEN_MODES.has(modeStr)) {
          throw new sk.builtin.ValueError(`invalid mode: '${rawMode}'`);
        }

        const prevMode = sk.__serajPendingOpenMode || null;
        sk.__serajPendingOpenMode = modeStr;
        try {
          return sk.__serajOrigOpen(
            file,
            new sk.builtin.str(modeStr),
            buffering !== undefined && buffering !== null ? buffering : sk.builtin.none.none$
          );
        } finally {
          sk.__serajPendingOpenMode = prevMode;
        }
      },
      $flags: {
        NamedArgs: ['file', 'mode', 'buffering', 'encoding'],
        Defaults: [
          new sk.builtin.str('r'),
          sk.builtin.none.none$,
          sk.builtin.none.none$,
        ],
      },
    },
    null
  );

  return {
    files: vfs,
    nonreadopen: true,
    read: function (filename) {
      const activeMode = sk.__serajPendingOpenMode || null;
      if (activeMode === 'w' || activeMode === 'wb') {
        vfs[filename] = '';
        return '';
      }
      if (activeMode === 'a' || activeMode === 'ab') {
        if (!Object.prototype.hasOwnProperty.call(vfs, filename)) {
          vfs[filename] = '';
        }
        return vfs[filename];
      }
      if (activeMode === 'r' || activeMode === 'rb') {
        if (Object.prototype.hasOwnProperty.call(vfs, filename)) {
          return vfs[filename];
        }
        throw new FileNotFoundError(`[Errno 2] No such file or directory: '${filename}'`);
      }

      if (
        sk.builtinFiles &&
        sk.builtinFiles.files &&
        Object.prototype.hasOwnProperty.call(sk.builtinFiles.files, filename)
      ) {
        return sk.builtinFiles.files[filename];
      }
      if (Object.prototype.hasOwnProperty.call(vfs, filename)) {
        return vfs[filename];
      }
      throw new FileNotFoundError(`[Errno 2] No such file or directory: '${filename}'`);
    },
    fileopen: function (fileObj) {
      if (!fileObj) return;
      const modeStr =
        fileObj.mode && typeof fileObj.mode === 'object' && 'v' in fileObj.mode
          ? String(fileObj.mode.v || 'r')
          : String(fileObj.mode || 'r');

      if (
        (modeStr === 'r' || modeStr === 'rb') &&
        typeof fileObj.data$ === 'string' &&
        fileObj.data$.length > 0 &&
        !fileObj.data$.endsWith('\n')
      ) {
        const parts = fileObj.data$.split('\n');
        const repaired = parts.slice(0, -1).map((line) => `${line}\n`);
        const lastPart = parts[parts.length - 1];
        if (lastPart.length > 0) {
          repaired.push(lastPart);
        }
        fileObj.lineList = repaired;
      }
    },
    filewrite: function (fileObj, pyStr) {
      if (!sk.builtin.checkString(pyStr)) {
        throw new sk.builtin.TypeError('write() argument must be str');
      }
      const chunk = String(sk.ffi.remapToJs(pyStr));
      const existing = Object.prototype.hasOwnProperty.call(vfs, fileObj.name)
        ? vfs[fileObj.name]
        : '';
      const updated = existing + chunk;
      vfs[fileObj.name] = updated;
      fileObj.data$ = updated;
      fileObj.pos$ = updated.length;
    },
  };
}

async function handleRun(message) {
  const { runId, code, execLimitMs = 3000, stdinQueue, files } = message;

  if (!skulptReady || skulptInitError) {
    self.postMessage({
      type: 'result',
      runId,
      ok: false,
      stdout: '',
      errorRaw: skulptInitError || 'Skulpt engine failed to initialize in worker.',
      durationMs: 0,
    });
    return;
  }

  let stdout = '';
  let stdinIndex = 0;
  const hasFixedStdin = Array.isArray(stdinQueue);
  const startedAt = Date.now();
  const vfs = createSkulptVfs(Sk, files);

  Sk.configure({
    output: function (text) {
      stdout += text;
      self.postMessage({
        type: 'stdout',
        runId,
        chunk: text,
      });
    },
    nonreadopen: vfs.nonreadopen,
    read: vfs.read,
    fileopen: vfs.fileopen,
    filewrite: vfs.filewrite,
    __future__: Sk.python3,
    execLimit: execLimitMs,
    inputfunTakesPrompt: true,
    inputfun: function (prompt) {
      if (hasFixedStdin) {
        const nextVal = stdinIndex < stdinQueue.length ? String(stdinQueue[stdinIndex]) : '';
        stdinIndex += 1;
        return Promise.resolve(nextVal);
      }

      inputSeq += 1;
      const requestId = `${runId}_in_${inputSeq}`;
      const pausedAt = Date.now();

      return new Promise((resolve, reject) => {
        pendingInputs.set(requestId, {
          runId,
          pausedAt,
          resolve,
          reject,
        });

        self.postMessage({
          type: 'input_request',
          runId,
          requestId,
          prompt: prompt === undefined || prompt === null ? '' : String(prompt),
        });
      });
    },
  });

  Sk.execStart = new Date();

  try {
    await Sk.misceval.asyncToPromise(function () {
      return Sk.importMainWithBody('<stdin>', false, code, true);
    });

    self.postMessage({
      type: 'result',
      runId,
      ok: true,
      stdout,
      durationMs: Date.now() - startedAt,
    });
  } catch (err) {
    rejectPendingInputsForRun(runId, 'Execution ended');
    self.postMessage({
      type: 'result',
      runId,
      ok: false,
      stdout,
      errorRaw: formatSkulptError(err),
      durationMs: Date.now() - startedAt,
    });
  }
}

self.onmessage = function (event) {
  const data = event.data;
  if (!data || typeof data !== 'object') return;

  if (data.type === 'run') {
    void handleRun(data);
    return;
  }

  if (data.type === 'input_response') {
    const entry = pendingInputs.get(data.requestId);
    if (entry && entry.runId === data.runId) {
      pendingInputs.delete(data.requestId);
      adjustExecStartForPause(entry.pausedAt);
      entry.resolve(data.value === undefined || data.value === null ? '' : String(data.value));
    }
    return;
  }

  if (data.type === 'input_cancel') {
    const entry = pendingInputs.get(data.requestId);
    if (entry && entry.runId === data.runId) {
      pendingInputs.delete(data.requestId);
      adjustExecStartForPause(entry.pausedAt);
      entry.reject(new Error('Input cancelled by learner'));
    }
  }
};

if (skulptReady) {
  self.postMessage({ type: 'ready' });
} else {
  self.postMessage({ type: 'init_error', error: skulptInitError || 'Skulpt failed to load' });
}
