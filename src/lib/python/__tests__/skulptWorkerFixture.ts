import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const WORKER_PATH = path.resolve(process.cwd(), 'public/workers/skulpt-worker.js');
const SKULPT_MIN_PATH = path.resolve(process.cwd(), 'public/vendor/skulpt/skulpt.min.js');
const SKULPT_STDLIB_PATH = path.resolve(
  process.cwd(),
  'public/vendor/skulpt/skulpt-stdlib.js',
);

let cachedSources: {
  workerSrc: string;
  skulptMinSrc: string;
  skulptStdlibSrc: string;
} | null = null;

function getWorkerSources() {
  if (!cachedSources) {
    cachedSources = {
      workerSrc: fs.readFileSync(WORKER_PATH, 'utf8'),
      skulptMinSrc: fs.readFileSync(SKULPT_MIN_PATH, 'utf8'),
      skulptStdlibSrc: fs.readFileSync(SKULPT_STDLIB_PATH, 'utf8'),
    };
  }
  return cachedSources;
}

export interface WorkerVmContext extends Record<string, unknown> {
  onmessage?: (e: { data: unknown }) => void;
}

export interface RealSkulptWorkerContextResult {
  ctx: WorkerVmContext;
  isReadyReceived: () => boolean;
}

/**
 * Evaluates `public/workers/skulpt-worker.js` and local Skulpt vendor bundles inside
 * an isolated Node `vm` context, forwarding `postMessage` calls to `onWorkerMessage`.
 */
export function createRealSkulptWorkerContext(
  onWorkerMessage: (msg: unknown) => void,
): RealSkulptWorkerContextResult {
  const { workerSrc, skulptMinSrc, skulptStdlibSrc } = getWorkerSources();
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
    importScripts: (...urls: string[]) => {
      for (const url of urls) {
        if (url.endsWith('skulpt.min.js')) {
          vm.runInContext(skulptMinSrc, ctx);
        } else if (url.endsWith('skulpt-stdlib.js')) {
          vm.runInContext(skulptStdlibSrc, ctx);
        } else {
          throw new Error(`Unexpected importScripts url: ${url}`);
        }
      }
    },
    postMessage: (msg: unknown) => {
      if (
        msg &&
        typeof msg === 'object' &&
        (msg as { type?: unknown }).type === 'ready'
      ) {
        readyReceived = true;
      }
      onWorkerMessage(msg);
    },
  };

  ctx.global = ctx;
  ctx.self = ctx;

  vm.createContext(ctx);
  vm.runInContext(workerSrc, ctx);

  return {
    ctx,
    isReadyReceived: () => readyReceived,
  };
}

export interface SkulptWorkerControl {
  emitError: (message: string) => void;
  emitInitError: (error: string) => void;
}

export interface RealSkulptWorkerOptions {
  initError?: string;
  workerError?: string;
  onMessageToWorker?: (data: unknown) => void;
  onWorkerCreated?: (control: SkulptWorkerControl) => void;
}

/**
 * Creates a `Worker`-compatible constructor backed by the real Skulpt worker script
 * in a Node `vm` context, supporting message delivery, termination, and error simulation.
 */
export function createRealSkulptWorkerConstructor(options: RealSkulptWorkerOptions = {}) {
  return class RealSkulptWorker {
    private listeners = new Map<string, Set<(ev: unknown) => void>>();
    private vmCtx: WorkerVmContext | null = null;
    private terminated = false;

    constructor(_scriptUrl?: string | URL) {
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
        const { ctx } = createRealSkulptWorkerContext((msg) => {
          queueMicrotask(() => dispatchMessage(msg));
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
      if (this.terminated) return;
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
  };
}
