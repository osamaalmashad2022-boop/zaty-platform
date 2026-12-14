'use client';

import React, { useEffect, useState } from 'react';
import { AlertTriangle, CornerDownLeft, Terminal, X } from 'lucide-react';
import type { PythonErrorInfo } from '@/lib/python/skulptRunner';
import { toArabicDigits } from '@/app/_components/unitUtils';

export interface PendingPythonInput {
  prompt: string;
  resolve: (value: string) => void;
  reject: (reason?: unknown) => void;
}

export interface PythonTerminalProps {
  title?: string;
  stdout: string;
  isRunning?: boolean;
  runError?: PythonErrorInfo | null;
  pendingInput?: PendingPythonInput | null;
  onSubmitInput?: (value: string) => void;
  onCancelInput?: () => void;
  emptyOutputLabel?: string;
}

/**
 * Displays offline Skulpt Python stdout, Arabic diagnostic errors,
 * and interactive stdin prompts inside an LTR-isolated dark Orchid panel.
 */
export function PythonTerminal({
  title = 'الطرفية (Output)',
  stdout,
  isRunning = false,
  runError = null,
  pendingInput = null,
  onSubmitInput,
  onCancelInput,
  emptyOutputLabel = 'لم يتم طباعة أي مخرجات نصية.',
}: PythonTerminalProps) {
  const [draftState, setDraftState] = useState<{
    request: PendingPythonInput | null;
    value: string;
  }>({ request: null, value: '' });

  const inputDraft =
    pendingInput && draftState.request === pendingInput ? draftState.value : '';

  useEffect(() => {
    if (!pendingInput) {
      setDraftState({ request: null, value: '' });
    }
  }, [pendingInput]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingInput || !onSubmitInput) return;
    const submitted = inputDraft;
    setDraftState({ request: null, value: '' });
    onSubmitInput(submitted);
  };

  return (
    <div
      data-surface="dark"
      className="overflow-hidden rounded-xl border border-[#1E4745] bg-[#0F2929] text-white"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E4745] bg-[#163A3A] px-4 py-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#8CE9C8]">
          <Terminal className="h-4 w-4 text-[#2EC4B6]" aria-hidden="true" />
          <span>{title}</span>
        </div>
        {isRunning && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#006E5A] px-2.5 py-0.5 text-[11px] font-bold text-white">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#8CE9C8]" />
            <span>قيد التشغيل...</span>
          </span>
        )}
      </div>

      <div className="space-y-3 p-4">
        <pre
          dir="ltr"
          style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
          aria-live="polite"
          className="min-h-[3.5rem] max-h-64 overflow-auto whitespace-pre-wrap break-words font-mono text-sm leading-relaxed text-[#F4F9FC]"
        >
          {stdout.length > 0 ? stdout : isRunning ? '...' : emptyOutputLabel}
        </pre>

        {pendingInput && (
          <form
            onSubmit={handleFormSubmit}
            className="rounded-lg border border-[#2EC4B6]/50 bg-[#163A3A] p-3 space-y-2.5"
          >
            <label
              htmlFor="skulpt-stdin-input"
              className="block text-xs sm:text-sm font-bold text-[#8CE9C8]"
            >
              البرنامج يطلب إدخالًا عبر{' '}
              <code dir="ltr" className="font-mono text-white">
                input()
              </code>
              {pendingInput.prompt ? `: ${pendingInput.prompt}` : ':'}
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <input
                id="skulpt-stdin-input"
                type="text"
                dir="auto"
                autoFocus
                value={inputDraft}
                onChange={(e) =>
                  setDraftState({ request: pendingInput, value: e.target.value })
                }
                placeholder="اكتب القيمة واضغط Enter..."
                className="min-h-[44px] flex-1 rounded-lg border border-[#2EC4B6]/40 bg-[#0F2929] px-3 text-sm text-white placeholder:text-white/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EC4B6]"
              />
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#006E5A] px-4 text-xs sm:text-sm font-bold text-white hover:bg-[#007a66]"
              >
                <CornerDownLeft className="h-4 w-4" aria-hidden="true" />
                <span>إدخال</span>
              </button>
              {onCancelInput && (
                <button
                  type="button"
                  onClick={() => {
                    setDraftState({ request: null, value: '' });
                    onCancelInput();
                  }}
                  aria-label="إلغاء الإدخال"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-bold text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>إلغاء</span>
                </button>
              )}
            </div>
          </form>
        )}

        {runError && (
          <div
            role="alert"
            className="rounded-lg border border-[#B91C3C]/60 bg-[#3B101C] p-3.5 text-right space-y-1.5"
          >
            <div className="flex items-start gap-2">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FDA4AF]"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-sm font-bold text-white">
                  {runError.friendlyMessageAr}
                  {runError.line !== undefined && (
                    <span className="mr-1.5 rounded bg-[#B91C3C] px-1.5 py-0.5 text-xs">
                      السطر {toArabicDigits(runError.line)}
                    </span>
                  )}
                </p>
                {runError.hintAr && (
                  <p className="text-xs leading-relaxed text-[#FECDD3]">{runError.hintAr}</p>
                )}
                <p
                  dir="ltr"
                  style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
                  className="pt-1 font-mono text-[11px] text-[#FDA4AF]/90 break-words"
                >
                  {runError.rawMessage}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
