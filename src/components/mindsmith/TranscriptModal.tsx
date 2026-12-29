'use client';

import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FileText, X } from 'lucide-react';
import { FormulaText, InlineFormulaText } from '@/components/math/FormulaText';
import { getTextAlignClass, resolveTileDir, type TextDirection } from '@/lib/bidi';

export interface TranscriptModalProps {
  isOpen: boolean;
  title: string;
  transcript: string;
  dir?: TextDirection;
  onClose: () => void;
}

/**
 * Accessible transcript modal («النص المكتوب») for audio/video summaries and offline fallback.
 */
export function TranscriptModal({
  isOpen,
  title,
  transcript,
  dir,
  onClose,
}: TranscriptModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const contentDir = resolveTileDir(dir, transcript || title);
  const titleDir = resolveTileDir(dir, title);
  const formulaDir = dir === 'auto' ? 'auto' : contentDir;

  const modal = (
    <div
      role="dialog"
      dir="rtl"
      aria-modal="true"
      aria-label={`النص المكتوب: ${title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#163A3A]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[82dvh] flex flex-col bg-white rounded-[12px] border border-[#E2ECE9] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[#E2ECE9] bg-[#F6FAF9]">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-5 h-5 text-[#009179] shrink-0" aria-hidden="true" />
            <h3 className="text-base font-bold text-[#163A3A] truncate">
              <span>النص المكتوب — </span>
              <InlineFormulaText text={title} dir={titleDir} />
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النص المكتوب"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-[#163A3A] hover:bg-[#E5F1EE] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div
          dir={contentDir}
          className={`p-5 overflow-y-auto text-[16px] text-[#3B5A58] ${getTextAlignClass(contentDir)}`}
        >
          <FormulaText text={transcript} dir={formulaDir} />
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal;
}
