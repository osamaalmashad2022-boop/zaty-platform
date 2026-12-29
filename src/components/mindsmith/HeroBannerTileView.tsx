'use client';

import React from 'react';
import { Clock, Sparkles } from 'lucide-react';
import { FormulaText, InlineFormulaText } from '@/components/math/FormulaText';
import { getTextAlignClass, resolveTileDir } from '@/lib/bidi';
import { resolveMediaUrl } from '@/lib/storage/media';
import type { HeroBannerTileData } from '@/types/curriculum';

export interface HeroBannerTileViewProps {
  data: HeroBannerTileData;
}

/**
 * Curved dark Mindsmith Orchid Hero Banner (#163A3A + cover image + #E14B63 accent bar).
 */
export function HeroBannerTileView({ data }: HeroBannerTileViewProps) {
  const imageUrl = data.image ? resolveMediaUrl(data.image) : '';
  const contentDir = resolveTileDir(data.dir, data.title || data.subtitle || data.body);
  const contentAlign = getTextAlignClass(contentDir);

  return (
    <section
      data-surface="dark"
      className="relative overflow-hidden rounded-[12px] rounded-b-[28px] bg-[#163A3A] text-white shadow-md border border-[#163A3A]"
    >
      {/* Decorative Orchid Coral Accent Strip */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-[#E14B63]"
      />

      {imageUrl && (
        <div className="relative h-44 sm:h-56 w-full overflow-hidden bg-[#0F2929]">
          <img
            src={imageUrl}
            alt={data.title}
            className="w-full h-full object-cover opacity-85"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#163A3A] via-[#163A3A]/55 to-transparent"
          />
        </div>
      )}

      <div className={`px-5 sm:px-8 pb-7 ${imageUrl ? '-mt-10 relative z-10' : 'pt-6'}`}>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {data.badge && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#006E5A] text-white text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{data.badge}</span>
            </span>
          )}
          {typeof data.durationMin === 'number' && data.durationMin > 0 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{data.durationMin} دقيقة</span>
            </span>
          )}
        </div>

        <h1
          dir={contentDir}
          className={`text-2xl sm:text-[32px] font-bold text-white leading-[1.3] mb-2 ${contentAlign}`}
        >
          <InlineFormulaText text={data.title} />
        </h1>

        {data.subtitle && (
          <p
            dir={contentDir}
            className={`text-sm sm:text-base text-[#E5F1EE] font-medium mb-4 ${contentAlign}`}
          >
            <InlineFormulaText text={data.subtitle} />
          </p>
        )}

        {data.body && (
          <div
            dir={contentDir}
            className={`text-[16px] sm:text-[17px] text-white/95 leading-[1.7] border-t border-white/15 pt-4 [&_strong]:text-white ${contentAlign}`}
          >
            <FormulaText text={data.body} dir={data.dir === 'auto' ? 'auto' : contentDir} />
          </div>
        )}
      </div>
    </section>
  );
}
