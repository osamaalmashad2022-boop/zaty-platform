'use client';

import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { InlineFormulaText } from '@/components/math/FormulaText';

export interface MediaLightboxProps {
  isOpen: boolean;
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}

/**
 * Accessible click-to-zoom Lightbox modal with Esc and backdrop close.
 */
export function MediaLightbox({
  isOpen,
  src,
  alt,
  caption,
  onClose,
}: MediaLightboxProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#163A3A]/85 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-[12px] border border-[#E2ECE9] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2ECE9] bg-[#F6FAF9]">
          <p className="text-sm font-bold text-[#163A3A] truncate">{alt}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق العرض المكبر"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-[#163A3A] hover:bg-[#E5F1EE] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-3 sm:p-5 bg-white flex items-center justify-center max-h-[75dvh] overflow-auto">
          <img
            src={src}
            alt={alt}
            className="max-w-full max-h-[68dvh] object-contain rounded-lg"
          />
        </div>

        {caption && (
          <div className="px-4 py-3 border-t border-[#E2ECE9] bg-[#F6FAF9] text-sm text-[#3B5A58]">
            <InlineFormulaText text={caption} />
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal;
}
