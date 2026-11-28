/**
 * Per-run in-memory Virtual File System (VFS) helper for Skulpt 1.2.0.
 *
 * Bridges Skulpt's `open()` / `Sk.builtin.file` hooks (`nonreadopen`, `read`,
 * `fileopen`, `filewrite`) so Python `open("...", "r"|"w"|"a")`,
 * `with open(...)`, `encoding="utf-8"`, `FileNotFoundError` / `IOError`,
 * and `readline()` / `readlines()` without trailing newlines behave faithfully
 * in classic Web Workers and Node/Vitest environments.
 */

export interface SkulptFileObject {
  name: string;
  mode: string | { v?: string };
  data$: string;
  lineList: string[];
  currentLine: number;
  pos$: number;
  closed: boolean;
}

export interface SkulptBuiltinStr {
  v: string;
}

export interface SkulptRuntimeLike {
  __serajOrigOpen?: (file: unknown, mode?: unknown, buffering?: unknown) => unknown;
  __serajPendingOpenMode?: string | null;
  builtinFiles?: {
    files?: Record<string, string>;
  };
  abstr: {
    buildNativeClass: (
      name: string,
      opts: {
        constructor: (...args: unknown[]) => void;
        base: unknown;
      },
    ) => new (...args: unknown[]) => Error;
  };
  ffi: {
    remapToJs: (val: unknown) => unknown;
  };
  builtin: {
    str: new (val: string) => SkulptBuiltinStr;
    none: { none$: unknown };
    sk_method: new (
      def: {
        $name: string;
        $meth: (...args: unknown[]) => unknown;
        $flags: {
          NamedArgs: string[];
          Defaults: unknown[];
        };
      },
      self: unknown,
    ) => unknown;
    open: (file: unknown, mode?: unknown, buffering?: unknown) => unknown;
    checkString: (val: unknown) => boolean;
    IOError: (new (msg?: string) => Error) & { apply: (thisArg: unknown, args: unknown[]) => void };
    ValueError: new (msg?: string) => Error;
    TypeError: new (msg?: string) => Error;
    FileNotFoundError?: new (msg?: string) => Error;
  };
  builtins: Record<string, unknown> & {
    open?: unknown;
    FileNotFoundError?: new (msg?: string) => Error;
  };
}

export interface SkulptVfsInstance {
  files: Record<string, string>;
  nonreadopen: true;
  read: (filename: string) => string;
  fileopen: (fileObj: SkulptFileObject) => void;
  filewrite: (fileObj: SkulptFileObject, pyStr: unknown) => void;
}

const ALLOWED_MODES = new Set(['r', 'rb', 'w', 'wb', 'a', 'ab']);

function normalizeOpenMode(rawMode: string): string {
  if (rawMode === 'rt') return 'r';
  if (rawMode === 'wt') return 'w';
  if (rawMode === 'at') return 'a';
  return rawMode;
}

function ensureFileNotFoundError(Sk: SkulptRuntimeLike): new (msg?: string) => Error {
  if (!Sk.builtin.FileNotFoundError) {
    const FileNotFoundErrorClass = Sk.abstr.buildNativeClass('FileNotFoundError', {
      constructor: function (this: unknown, ...args: unknown[]) {
        Sk.builtin.IOError.apply(this, args);
      },
      base: Sk.builtin.IOError,
    });
    Sk.builtin.FileNotFoundError = FileNotFoundErrorClass;
  }
  Sk.builtins.FileNotFoundError = Sk.builtin.FileNotFoundError;
  return Sk.builtin.FileNotFoundError;
}

export function createSkulptVfs(
  Sk: SkulptRuntimeLike,
  initialFiles?: Record<string, string>,
): SkulptVfsInstance {
  const vfs: Record<string, string> = Object.create(null) as Record<string, string>;
  if (initialFiles && typeof initialFiles === 'object') {
    for (const [name, content] of Object.entries(initialFiles)) {
      vfs[name] = String(content);
    }
  }

  const FileNotFoundError = ensureFileNotFoundError(Sk);

  if (!Sk.__serajOrigOpen) {
    Sk.__serajOrigOpen = Sk.builtin.open;
  }
  Sk.__serajPendingOpenMode = null;

  Sk.builtins.open = new Sk.builtin.sk_method(
    {
      $name: 'open',
      $meth: function (
        file: unknown,
        mode: unknown,
        buffering: unknown,
        _encoding: unknown,
      ): unknown {
        if (!Sk.builtin.checkString(file)) {
          throw new Sk.builtin.TypeError('expected str for file path');
        }
        const rawMode =
          mode === undefined || mode === null || mode === Sk.builtin.none.none$
            ? 'r'
            : Sk.builtin.checkString(mode)
              ? String(Sk.ffi.remapToJs(mode))
              : (() => {
                  throw new Sk.builtin.TypeError('open() mode must be str');
                })();

        const modeStr = normalizeOpenMode(rawMode);
        if (!ALLOWED_MODES.has(modeStr)) {
          throw new Sk.builtin.ValueError(`invalid mode: '${rawMode}'`);
        }

        const prevMode = Sk.__serajPendingOpenMode ?? null;
        Sk.__serajPendingOpenMode = modeStr;
        try {
          return Sk.__serajOrigOpen!(
            file,
            new Sk.builtin.str(modeStr),
            buffering ?? Sk.builtin.none.none$,
          );
        } finally {
          Sk.__serajPendingOpenMode = prevMode;
        }
      },
      $flags: {
        NamedArgs: ['file', 'mode', 'buffering', 'encoding'],
        Defaults: [
          new Sk.builtin.str('r'),
          Sk.builtin.none.none$,
          Sk.builtin.none.none$,
        ],
      },
    },
    null,
  );

  return {
    files: vfs,
    nonreadopen: true,
    read: function (filename: string): string {
      const activeMode = Sk.__serajPendingOpenMode ?? null;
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
        throw new FileNotFoundError(
          `[Errno 2] No such file or directory: '${filename}'`,
        );
      }

      // activeMode === null -> Python import lookup or direct Sk.read
      if (
        Sk.builtinFiles &&
        Sk.builtinFiles.files &&
        Object.prototype.hasOwnProperty.call(Sk.builtinFiles.files, filename)
      ) {
        return Sk.builtinFiles.files[filename];
      }
      if (Object.prototype.hasOwnProperty.call(vfs, filename)) {
        return vfs[filename];
      }
      throw new FileNotFoundError(
        `[Errno 2] No such file or directory: '${filename}'`,
      );
    },
    fileopen: function (fileObj: SkulptFileObject): void {
      if (!fileObj) return;
      const modeStr =
        fileObj.mode && typeof fileObj.mode === 'object' && 'v' in fileObj.mode
          ? String(fileObj.mode.v ?? 'r')
          : String(fileObj.mode ?? 'r');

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
    filewrite: function (fileObj: SkulptFileObject, pyStr: unknown): void {
      if (!Sk.builtin.checkString(pyStr)) {
        throw new Sk.builtin.TypeError('write() argument must be str');
      }
      const chunk = String(Sk.ffi.remapToJs(pyStr));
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
