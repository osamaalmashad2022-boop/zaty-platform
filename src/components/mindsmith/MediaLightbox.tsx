'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ExternalLink,
  Maximize2,
  Move,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { InlineFormulaText } from '@/components/math/FormulaText';

export interface MediaLightboxProps {
  isOpen: boolean;
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.35;

/**
 * Accessible full-viewport Pan & Zoom Lightbox modal for inspecting
 * dense mind maps, infographics, and scientific diagrams effortlessly.
 */
export function MediaLightbox({
  isOpen,
  src,
  alt,
  caption,
  onClose,
}: MediaLightboxProps) {
  const [zoomMode, setZoomMode] = useState<'fit' | 'custom'>('fit');
  const [zoom, setZoom] = useState<number>(1.5);
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    scrollLeft: number;
    scrollTop: number;
  }>({ active: false, startX: 0, startY: 0, scrollLeft: 0, scrollTop: 0 });

  const clampZoom = useCallback(
    (val: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(val.toFixed(2)))),
    [],
  );

  const zoomIn = useCallback(() => {
    setZoomMode('custom');
    setZoom((prev) => clampZoom((zoomMode === 'fit' ? 1.25 : prev) + ZOOM_STEP));
  }, [clampZoom, zoomMode]);

  const zoomOut = useCallback(() => {
    if (zoomMode === 'fit') return;
    setZoom((prev) => {
      const next = clampZoom(prev - ZOOM_STEP);
      if (next <= 1.0) {
        setZoomMode('fit');
        return 1.5;
      }
      return next;
    });
  }, [clampZoom, zoomMode]);

  const resetFit = useCallback(() => {
    setZoomMode('fit');
    setZoom(1.5);
  }, []);

  const setExactPercent = useCallback((factor: number) => {
    setZoomMode('custom');
    setZoom(clampZoom(factor));
  }, [clampZoom]);

  useEffect(() => {
    if (!isOpen) return;
    setZoomMode('fit');
    setZoom(1.5);
    setIsDragging(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        zoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        resetFit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, resetFit, zoomIn, zoomOut]);

  if (!isOpen) return null;

  const displayPercent = zoomMode === 'fit' ? 'ملائمة' : `${Math.round(zoom * 100)}٪`;

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || zoomMode === 'custom') {
      e.preventDefault();
      if (e.deltaY < 0) {
        zoomIn();
      } else {
        zoomOut();
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoomMode !== 'custom' || !viewportRef.current) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      scrollLeft: viewportRef.current.scrollLeft,
      scrollTop: viewportRef.current.scrollTop,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || !viewportRef.current) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    viewportRef.current.scrollLeft = dragStateRef.current.scrollLeft - dx;
    viewportRef.current.scrollTop = dragStateRef.current.scrollTop - dy;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#163A3A]/90 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-[96vw] max-w-[1440px] h-[92dvh] flex flex-col bg-white rounded-[14px] border border-[#E2ECE9] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 border-b border-[#E2ECE9] bg-[#F6FAF9]">
          <p className="text-sm sm:text-base font-bold text-[#163A3A] truncate max-w-full sm:max-w-[38%]">
            {alt}
          </p>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={zoomOut}
              disabled={zoomMode === 'fit'}
              aria-label="تصغير الصورة"
              className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg border border-[#D4E4DF] bg-white text-[#163A3A] hover:bg-[#E5F1EE] disabled:opacity-40 transition-colors"
            >
              <ZoomOut className="w-4 h-4" aria-hidden="true" />
            </button>

            <span
              aria-live="polite"
              aria-label="نسبة التكبير الحالية"
              className="inline-flex items-center justify-center min-w-[66px] px-2.5 py-1.5 rounded-lg bg-[#E5F1EE] text-xs font-extrabold text-[#163A3A]"
            >
              {displayPercent}
            </span>

            <button
              type="button"
              onClick={zoomIn}
              disabled={zoomMode === 'custom' && zoom >= MAX_ZOOM}
              aria-label="تكبير الصورة"
              className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg border border-[#D4E4DF] bg-white text-[#163A3A] hover:bg-[#E5F1EE] disabled:opacity-40 transition-colors"
            >
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setExactPercent(1.75)}
              className={`hidden sm:inline-flex items-center gap-1 px-2.5 min-h-[40px] rounded-lg border text-xs font-bold transition-colors ${
                zoomMode === 'custom' && zoom >= 1.65 && zoom <= 1.85
                  ? 'bg-[#006E5A] text-white border-[#006E5A]'
                  : 'bg-white text-[#163A3A] border-[#D4E4DF] hover:bg-[#E5F1EE]'
              }`}
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>قراءة مريحة</span>
            </button>

            <button
              type="button"
              onClick={resetFit}
              aria-label="إعادة الضبط لملائمة الشاشة"
              className="inline-flex items-center gap-1 px-2.5 min-h-[40px] rounded-lg border border-[#D4E4DF] bg-white text-xs font-bold text-[#163A3A] hover:bg-[#E5F1EE] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden md:inline">ملائمة</span>
            </button>

            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 min-h-[40px] rounded-lg border border-[#D4E4DF] bg-white text-xs font-bold text-[#006E5A] hover:bg-[#E5F1EE] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">فتح الأصل</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق العرض المكبر"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-[#163A3A] hover:bg-[#E5F1EE] transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={viewportRef}
          dir="ltr"
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDoubleClick={() => {
            if (zoomMode === 'fit') {
              setExactPercent(1.85);
            } else {
              resetFit();
            }
          }}
          className={`flex-1 bg-[#F8FBF9] overflow-auto select-none ${
            zoomMode === 'custom'
              ? isDragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
              : 'flex items-center justify-center p-2 sm:p-4 cursor-zoom-in'
          }`}
        >
          <img
            src={src}
            alt={alt}
            draggable={false}
            style={
              zoomMode === 'custom'
                ? { width: `${Math.round(zoom * 100)}%`, maxWidth: 'none' }
                : undefined
            }
            className={
              zoomMode === 'fit'
                ? 'max-w-full max-h-full object-contain rounded-lg shadow-xs'
                : 'block h-auto m-auto rounded-lg shadow-sm'
            }
          />
        </div>

        <div className="px-4 py-2.5 border-t border-[#E2ECE9] bg-[#F6FAF9] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#3B5A58]">
          <div className="min-w-0 flex-1">
            {caption ? <InlineFormulaText text={caption} /> : null}
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#5A7573] shrink-0">
            <Move className="w-3.5 h-3.5" aria-hidden="true" />
            <span>انقر مرتين للتكبير • اسحب للتحريك عند التكبير</span>
          </span>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal;
}
