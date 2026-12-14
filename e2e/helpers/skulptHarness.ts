import { vi } from 'vitest';
import { terminateSkulptWorker } from '@/lib/python/skulptRunner';
import {
  createRealSkulptWorkerConstructor,
  createRealSkulptWorkerContext,
  type RealSkulptWorkerOptions,
  type SkulptWorkerControl,
} from '@/lib/python/__tests__/skulptWorkerFixture';

export type { SkulptWorkerControl };
export type SkulptWorkerPolyfillOptions = RealSkulptWorkerOptions;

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

export interface SkulptWorkerHarness {
  readyReceived: boolean;
  runSkulptWorker: (
    code: string,
    opts?: SkulptWorkerRunOptions,
  ) => Promise<SkulptWorkerRunResult>;
}

export function createSkulptWorkerHarness(): SkulptWorkerHarness {
  const listeners = new Map<string, (msg: unknown) => void>();
  const { ctx, isReadyReceived } = createRealSkulptWorkerContext((rawMsg) => {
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

  return { readyReceived: isReadyReceived(), runSkulptWorker };
}

/**
 * Installs a genuine Web Worker polyfill on `globalThis.Worker` backed by
 * `public/workers/skulpt-worker.js` so `SkulptWorkerRunner`, `<CodeLabBlock>`,
 * and `<LessonPlayerClient>` execute real Python 3 end-to-end.
 */
export function installSkulptWorkerPolyfill(
  options: SkulptWorkerPolyfillOptions = {},
): () => void {
  const RealSkulptWorker = createRealSkulptWorkerConstructor(options);
  vi.stubGlobal('Worker', RealSkulptWorker as unknown as typeof Worker);
  return () => {
    terminateSkulptWorker();
    vi.unstubAllGlobals();
  };
}
