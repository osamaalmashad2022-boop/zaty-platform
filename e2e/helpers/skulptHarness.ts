import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { vi } from 'vitest';
import { terminateSkulptWorker } from '@/lib/python/skulptRunner';

export interface SkulptWorkerRunResult {
  ok: boolean;
  stdout: string;
  errorRaw?: string;
  durationMs?: number;
}

export interface SkulptWorkerRunOptions {
  stdinQueue?: string[];
  execLimitMs?: number;
  files?: Record<string, string>;
  onInput?: (prompt: string) => Promise<string>;
  onStdout?: (chunk: string) => void;
}

export interface SkulptWorkerControl {
  emitError: (message: string) => void;
  emitInitError: (error: string) => void;
}

export interface SkulptWorkerPolyfillOptions {
  initError?: string;
  workerError?: string;
  onMessageToWorker?: (data: unknown) => void;
  onWorkerCreated?: (control: SkulptWorkerControl) => void;
}

interface WorkerVmContext extends Record<string, unknown> {
  onmessage?: (e: { data: unknown }) => void;
}

function createWorkerVm(onMessageFromWorker: (msg: unknown) => void): {
  ctx: WorkerVmContext;
  readyReceived: boolean;
} {
  const workerPath = path.resolve(process.cwd(), 'public/workers/skulpt-worker.js');
  const skulptMinPath = path.resolve(
    process.cwd(),
    'public/vendor/skulpt/skulpt.min.js',
  );
  const skulptStdlibPath = path.resolve(
    process.cwd(),
    'public/vendor/skulpt/skulpt-stdlib.js',
  );

  let readyReceived = false;

  const ctx: WorkerVmContext = {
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
    MessageChannel,
    TextEncoder,
    TextDecoder,
    URL,
  };
  ctx.global = ctx;
  ctx.self = ctx;
  ctx.importScripts = (...urls: string[]) => {
    for (const url of urls) {
      if (url.endsWith('skulpt.min.js')) {
        vm.runInContext(fs.readFileSync(skulptMinPath, 'utf8'), ctx);
      } else if (url.endsWith('skulpt-stdlib.js')) {
        vm.runInContext(fs.readFileSync(skulptStdlibPath, 'utf8'), ctx);
      } else {
        throw new Error(`Unexpected importScripts url: ${url}`);
      }
    }
  };
  ctx.postMessage = (msg: { type: string }) => {
    if (msg.type === 'ready') {
      readyReceived = true;
    }
    onMessageFromWorker(msg);
  };

  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(workerPath, 'utf8'), ctx);

  return { ctx, readyReceived };
}

export interface SkulptWorkerHarness {
  readyReceived: boolean;
  runSkulptWorker: (
    code: string,
    opts?: SkulptWorkerRunOptions,
  ) => Promise<SkulptWorkerRunResult>;
}

export function createSkulptWorkerHarness(): SkulptWorkerHarness {
  const listeners = new Map<string, (msg: unknown) => void>();
  const { ctx, readyReceived } = createWorkerVm((rawMsg) => {
    const msg = rawMsg as { runId?: string };
    if (msg.runId && listeners.has(msg.runId)) {
      listeners.get(msg.runId)!(msg);
    }
  });

  function runSkulptWorker(
    code: string,
    opts: SkulptWorkerRunOptions = {},
  ): Promise<SkulptWorkerRunResult> {
    return new Promise((resolve) => {
      const runId = `e2e_sk_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      listeners.set(runId, async (rawMsg) => {
        const msg = rawMsg as {
          type: string;
          runId: string;
          requestId?: string;
          prompt?: string;
          chunk?: string;
          ok?: boolean;
          stdout?: string;
          errorRaw?: string;
          durationMs?: number;
        };

        if (msg.type === 'stdout' && msg.chunk) {
          opts.onStdout?.(msg.chunk);
          return;
        }

        if (msg.type === 'input_request' && msg.requestId) {
          try {
            const val = opts.onInput ? await opts.onInput(msg.prompt ?? '') : '';
            ctx.onmessage?.({
              data: {
                type: 'input_response',
                runId,
                requestId: msg.requestId,
                value: val,
              },
            });
          } catch {
            ctx.onmessage?.({
              data: {
                type: 'input_cancel',
                runId,
                requestId: msg.requestId,
              },
            });
          }
          return;
        }

        if (msg.type === 'result') {
          listeners.delete(runId);
          resolve({
            ok: Boolean(msg.ok),
            stdout: msg.stdout ?? '',
            errorRaw: msg.errorRaw,
            durationMs: msg.durationMs,
          });
        }
      });

      ctx.onmessage?.({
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

  return { readyReceived, runSkulptWorker };
}

/**
 * Installs a genuine Web Worker polyfill on `globalThis.Worker` backed by
 * `public/workers/skulpt-worker.js` so `SkulptWorkerRunner`, `<CodeLabBlock>`,
 * and `<LessonPlayerClient>` execute real Python 3 end-to-end.
 */
export function installSkulptWorkerPolyfill(
  options: SkulptWorkerPolyfillOptions = {},
): () => void {
  class RealSkulptWorker {
    private listeners = new Map<string, Set<(ev: unknown) => void>>();
    private vmCtx: WorkerVmContext | null = null;
    private terminated = false;

    constructor(_scriptUrl: string | URL) {
      const dispatchMessage = (msg: unknown) => {
        if (this.terminated) return;
        const set = this.listeners.get('message');
        if (!set) return;
        const ev = { data: msg } as MessageEvent;
        for (const cb of Array.from(set)) {
          cb(ev);
        }
      };

      const dispatchError = (message: string) => {
        if (this.terminated) return;
        const set = this.listeners.get('error');
        if (!set) return;
        const ev = { message } as ErrorEvent;
        for (const cb of Array.from(set)) {
          cb(ev);
        }
      };

      if (options.initError) {
        queueMicrotask(() => {
          dispatchMessage({ type: 'init_error', error: options.initError });
        });
      } else {
        const { ctx } = createWorkerVm((msg) => {
          const typed = msg as { type?: string };
          if (typed?.type === 'ready' || typed?.type === 'init_error') {
            queueMicrotask(() => dispatchMessage(msg));
            return;
          }
          dispatchMessage(msg);
        });
        this.vmCtx = ctx;
      }

      options.onWorkerCreated?.({
        emitError: dispatchError,
        emitInitError: (error: string) => {
          dispatchMessage({ type: 'init_error', error });
        },
      });
    }

    addEventListener(type: string, cb: (ev: unknown) => void) {
      if (!this.listeners.has(type)) {
        this.listeners.set(type, new Set());
      }
      this.listeners.get(type)!.add(cb);
    }

    removeEventListener(type: string, cb: (ev: unknown) => void) {
      this.listeners.get(type)?.delete(cb);
    }

    postMessage(data: unknown) {
      if (this.terminated) return;
      options.onMessageToWorker?.(data);

      const typed = data as { type?: string };
      if (options.workerError && typed?.type === 'run') {
        queueMicrotask(() => {
          if (this.terminated) return;
          const set = this.listeners.get('error');
          if (!set) return;
          const ev = { message: options.workerError } as ErrorEvent;
          for (const cb of Array.from(set)) {
            cb(ev);
          }
        });
        return;
      }

      queueMicrotask(() => {
        if (!this.terminated) {
          this.vmCtx?.onmessage?.({ data });
        }
      });
    }

    terminate() {
      this.terminated = true;
      this.listeners.clear();
    }
  }

  vi.stubGlobal('Worker', RealSkulptWorker as unknown as typeof Worker);
  return () => {
    terminateSkulptWorker();
    vi.unstubAllGlobals();
  };
}
