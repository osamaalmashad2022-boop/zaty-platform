'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Info,
  Layers,
  Lightbulb,
  Network,
  Quote,
  RotateCw,
  Volume2,
  ZoomIn,
} from 'lucide-react';
import { FormulaText, InlineFormulaText } from '@/components/math/FormulaText';
import { getTextAlignClass, resolveTextDir, resolveTileDir } from '@/lib/bidi';
import { resolveMediaUrl } from '@/lib/storage/media';
import type {
  AccordionTileData,
  ChecklistTileData,
  DataTableTileData,
  FlashcardsTileData,
  ImageTileData,
  MediaPlayerTileData,
  MindMapBranchItem,
  RichTextTileData,
  StaircaseListTileData,
  TabsTileData,
} from '@/types/curriculum';
import { MediaLightbox } from './MediaLightbox';
import { TranscriptModal } from './TranscriptModal';

// ---------------------------------------------------------------------------
// 2. richText Tile
// ---------------------------------------------------------------------------

function renderPoetryBody(body: string, dir: 'rtl' | 'ltr') {
  const lines = body.split('\n');
  const align = getTextAlignClass(dir);

  return (
    <div dir={dir} className="space-y-2.5">
      {lines.map((rawLine, lineIdx) => {
        const trimmed = rawLine.trim();
        if (!trimmed) {
          return <div key={`sp-${lineIdx}`} className="h-2" aria-hidden="true" />;
        }

        const sepIdx = trimmed.indexOf('∴');
        if (sepIdx !== -1) {
          const sadr = trimmed.slice(0, sepIdx).trim();
          const ajz = trimmed.slice(sepIdx + 1).trim();
          return (
            <div
              key={`verse-${lineIdx}`}
              data-poetry-verse="true"
              className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-baseline gap-x-4 gap-y-1 py-2 border-b border-[#E2ECE9]/70 last:border-b-0"
            >
              <span
                data-hemistich="sadr"
                className="text-right text-[18px] sm:text-[19px] font-medium text-[#163A3A] leading-[2]"
              >
                <InlineFormulaText text={sadr} />
              </span>
              <span
                aria-hidden="true"
                className="text-center text-[#006E5A] font-bold text-sm sm:text-base select-none px-1"
              >
                ∴
              </span>
              <span
                data-hemistich="ajz"
                className="text-right sm:text-left text-[18px] sm:text-[19px] font-medium text-[#163A3A] leading-[2]"
              >
                <InlineFormulaText text={ajz} />
              </span>
            </div>
          );
        }

        return (
          <p
            key={`poet-line-${lineIdx}`}
            className={`text-sm sm:text-[15px] text-[#3B5A58] leading-[1.85] pt-1 ${align}`}
          >
            <InlineFormulaText text={trimmed} />
          </p>
        );
      })}
    </div>
  );
}

export function RichTextTileView({ data }: { data: RichTextTileData }) {
  const variant = data.variant ?? 'default';
  const contentDir = resolveTileDir(data.dir, data.body || data.heading);
  const contentAlign = getTextAlignClass(contentDir);
  const accentSideBorder = contentDir === 'ltr' ? 'border-l-4' : 'border-r-4';

  const variantStyles: Record<
    NonNullable<RichTextTileData['variant']>,
    {
      container: string;
      badgeBg: string;
      icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
      iconColor: string;
    }
  > = {
    default: {
      container: 'bg-white border-[#E2ECE9]',
      badgeBg: 'bg-[#E5F1EE]',
      icon: Info,
      iconColor: 'text-[#006E5A]',
    },
    callout: {
      container: `bg-[#FFFFFF] border-[#009179]/35 ${accentSideBorder} ${
        contentDir === 'ltr' ? 'border-l-[#009179]' : 'border-r-[#009179]'
      }`,
      badgeBg: 'bg-[#E5F1EE]',
      icon: Info,
      iconColor: 'text-[#006E5A]',
    },
    quote: {
      container: `bg-[#F6FAF9] border-[#E2ECE9] ${accentSideBorder} ${
        contentDir === 'ltr' ? 'border-l-[#163A3A]' : 'border-r-[#163A3A]'
      }`,
      badgeBg: 'bg-white',
      icon: Quote,
      iconColor: 'text-[#163A3A]',
    },
    warning: {
      container: `bg-[#FBEAEC]/55 border-[#B91C3C]/30 ${accentSideBorder} ${
        contentDir === 'ltr' ? 'border-l-[#B91C3C]' : 'border-r-[#B91C3C]'
      }`,
      badgeBg: 'bg-[#FBEAEC]',
      icon: AlertTriangle,
      iconColor: 'text-[#B91C3C]',
    },
    tip: {
      container: `bg-[#E5F1EE]/55 border-[#009179]/30 ${accentSideBorder} ${
        contentDir === 'ltr' ? 'border-l-[#006E5A]' : 'border-r-[#006E5A]'
      }`,
      badgeBg: 'bg-white',
      icon: Lightbulb,
      iconColor: 'text-[#006E5A]',
    },
    poetry: {
      container: `bg-[#F6FAF9] border-[#009179]/35 ${accentSideBorder} ${
        contentDir === 'ltr' ? 'border-l-[#006E5A]' : 'border-r-[#006E5A]'
      }`,
      badgeBg: 'bg-[#E5F1EE]',
      icon: Quote,
      iconColor: 'text-[#006E5A]',
    },
  };

  const style = variantStyles[variant];
  const Icon = style.icon;

  return (
    <article
      dir={contentDir}
      className={`rounded-[12px] border p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] ${contentAlign} ${style.container}`}
    >
      {data.heading && (
        <div className="flex items-start gap-3 mb-3">
          {variant !== 'default' && (
            <span
              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${style.badgeBg}`}
            >
              <Icon className={`w-5 h-5 ${style.iconColor}`} aria-hidden="true" />
            </span>
          )}
          <h2 className="text-xl sm:text-[22px] font-bold text-[#163A3A] leading-snug pt-0.5">
            <InlineFormulaText text={data.heading} />
          </h2>
        </div>
      )}
      <div
        data-testid="richtext-prose"
        dir={contentDir}
        className={`text-[17px] text-[#3B5A58] leading-[1.75] ${contentAlign}`}
      >
        {variant === 'poetry' ? (
          renderPoetryBody(data.body, contentDir)
        ) : (
          <FormulaText text={data.body} dir={data.dir === 'auto' ? 'auto' : contentDir} />
        )}
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// 3. imageTile (with Pan/Zoom Lightbox + Interactive Mind Map Explorer)
// ---------------------------------------------------------------------------

const BRANCH_TONE_STYLES: Record<
  NonNullable<MindMapBranchItem['tone']>,
  { border: string; headerBg: string; badgeBg: string; dot: string }
> = {
  emerald: {
    border: 'border-[#BFE3D8]',
    headerBg: 'bg-[#F0FAF6]',
    badgeBg: 'bg-[#006E5A] text-white',
    dot: 'bg-[#006E5A]',
  },
  coral: {
    border: 'border-[#F5C6CB]',
    headerBg: 'bg-[#FFF5F5]',
    badgeBg: 'bg-[#D94A4A] text-white',
    dot: 'bg-[#D94A4A]',
  },
  teal: {
    border: 'border-[#CBE2E0]',
    headerBg: 'bg-[#F2F8F7]',
    badgeBg: 'bg-[#163A3A] text-white',
    dot: 'bg-[#163A3A]',
  },
  amber: {
    border: 'border-[#F5DFA6]',
    headerBg: 'bg-[#FFFBEB]',
    badgeBg: 'bg-[#B45309] text-white',
    dot: 'bg-[#D97706]',
  },
};

export function ImageTileView({ data }: { data: ImageTileData }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const branches = data.branches ?? [];
  const hasBranches = branches.length > 0;
  const [viewMode, setViewMode] = useState<'interactive' | 'poster'>(
    hasBranches ? 'interactive' : 'poster',
  );
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    branches.slice(0, 2).map((b) => b.id),
  );

  const resolvedSrc = resolveMediaUrl(data.src);
  const zoomable = data.zoomable !== false;

  const toggleBranch = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allExpanded =
    branches.length > 0 && branches.every((b) => expandedIds.includes(b.id));

  const toggleAllBranches = () => {
    setExpandedIds(allExpanded ? [] : branches.map((b) => b.id));
  };

  return (
    <figure className="bg-white rounded-[12px] border border-[#E2ECE9] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
      {hasBranches && (
        <div className="px-4 py-3 border-b border-[#E2ECE9] bg-[#F6FAF9] flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex rounded-[10px] border border-[#D4E4DF] bg-white p-1 gap-1">
            <button
              type="button"
              onClick={() => setViewMode('interactive')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] text-xs sm:text-sm font-bold transition-colors ${
                viewMode === 'interactive'
                  ? 'bg-[#006E5A] text-white shadow-xs'
                  : 'text-[#163A3A] hover:bg-[#F0F7F5]'
              }`}
            >
              <Network className="w-4 h-4" aria-hidden="true" />
              <span>تصفح تفاعلي واضح</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('poster')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] text-xs sm:text-sm font-bold transition-colors ${
                viewMode === 'poster'
                  ? 'bg-[#006E5A] text-white shadow-xs'
                  : 'text-[#163A3A] hover:bg-[#F0F7F5]'
              }`}
            >
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>اللوحة الكاملة</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {viewMode === 'interactive' && (
              <button
                type="button"
                onClick={toggleAllBranches}
                className="px-3 py-1.5 rounded-lg border border-[#D4E4DF] bg-white text-xs font-bold text-[#163A3A] hover:bg-[#E5F1EE] transition-colors"
              >
                {allExpanded ? 'طي كل الفروع' : 'توسيع كل الفروع'}
              </button>
            )}
            {zoomable && (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`تكبير الصورة: ${data.alt}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#163A3A] text-white text-xs font-bold hover:bg-[#006E5A] transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>تكبير اللوحة (٣٠٠٪)</span>
              </button>
            )}
          </div>
        </div>
      )}

      {hasBranches && viewMode === 'interactive' ? (
        <div className="p-4 sm:p-5 bg-white space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {branches.map((branch, idx) => {
              const tone = BRANCH_TONE_STYLES[branch.tone ?? 'emerald'];
              const isOpen = expandedIds.includes(branch.id);
              return (
                <div
                  key={branch.id}
                  className={`rounded-[11px] border ${tone.border} bg-white overflow-hidden transition-shadow hover:shadow-xs`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleBranch(branch.id)}
                    className={`w-full px-4 py-3 text-right flex items-start justify-between gap-2.5 ${tone.headerBg}`}
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-extrabold shrink-0 ${tone.badgeBg}`}
                        >
                          {idx + 1}
                        </span>
                        <span className="text-sm sm:text-base font-extrabold text-[#163A3A]">
                          <InlineFormulaText text={branch.title} />
                        </span>
                        {branch.badge && (
                          <span className="px-2 py-0.5 rounded-full bg-white/90 border border-[#D4E4DF] text-[11px] font-bold text-[#3B5A58]">
                            {branch.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#3B5A58] leading-relaxed">
                        <InlineFormulaText text={branch.summary} />
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#163A3A] shrink-0 mt-1 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 py-3 border-t border-[#E6F0EC] space-y-2.5 bg-white">
                      <ul className="space-y-2">
                        {branch.points.map((pt, pIdx) => (
                          <li
                            key={`${branch.id}-p-${pIdx}`}
                            className="flex items-start gap-2 text-sm sm:text-[15px] leading-relaxed text-[#1F3A38]"
                          >
                            <span
                              className={`w-2 h-2 rounded-full mt-2 shrink-0 ${tone.dot}`}
                              aria-hidden="true"
                            />
                            <span className="min-w-0 flex-1">
                              <InlineFormulaText text={pt} />
                            </span>
                          </li>
                        ))}
                      </ul>

                      {branch.formulas && branch.formulas.length > 0 && (
                        <div className="pt-1.5 flex flex-wrap gap-2">
                          {branch.formulas.map((f, fIdx) => (
                            <div
                              key={`${branch.id}-f-${fIdx}`}
                              className="px-3 py-1.5 rounded-lg bg-[#F6FAF9] border border-[#DCEAE5] text-sm font-semibold text-[#163A3A]"
                            >
                              <InlineFormulaText text={f} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="relative bg-[#F6FAF9]">
          {zoomable ? (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`تكبير الصورة: ${data.alt}`}
              className="group relative block w-full text-right cursor-zoom-in"
            >
              <img
                src={resolvedSrc}
                alt={data.alt}
                className={`w-full object-contain mx-auto bg-white ${
                  data.kind === 'mindmap' || data.kind === 'infographic'
                    ? 'max-h-[620px]'
                    : 'max-h-[480px]'
                }`}
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#163A3A]/90 text-white text-xs sm:text-sm font-bold shadow-md group-hover:bg-[#006E5A] transition-colors">
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
                <span>تكبير وتصفح حتى ٣٠٠٪</span>
              </span>
            </button>
          ) : (
            <img
              src={resolvedSrc}
              alt={data.alt}
              className="w-full max-h-[480px] object-contain mx-auto bg-white"
            />
          )}
        </div>
      )}

      {(data.caption || !hasBranches) && (
        <figcaption className="px-5 py-3.5 border-t border-[#E2ECE9] text-sm sm:text-[15px] text-[#3B5A58] bg-[#F6FAF9]/70 flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            {data.caption ? <InlineFormulaText text={data.caption} /> : <span>{data.alt}</span>}
          </div>
          {zoomable && (
            <div className="flex items-center gap-2 shrink-0">
              {!hasBranches && (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#CBE2DC] bg-white text-xs font-bold text-[#163A3A] hover:bg-[#E5F1EE] transition-colors"
                >
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>تكبير</span>
                </button>
              )}
              <a
                href={resolvedSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#CBE2DC] bg-white text-xs font-bold text-[#006E5A] hover:bg-[#E5F1EE] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>فتح الأصل</span>
              </a>
            </div>
          )}
        </figcaption>
      )}

      {zoomable && (
        <MediaLightbox
          isOpen={lightboxOpen}
          src={resolvedSrc}
          alt={data.alt}
          caption={data.caption}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </figure>
  );
}

// ---------------------------------------------------------------------------
// 4. mediaPlayer Tile (Audio/Video + .vtt + Transcript Modal + Offline Fallback)
// ---------------------------------------------------------------------------

export function MediaPlayerTileView({ data }: { data: MediaPlayerTileData }) {
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const [mediaError, setMediaError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const resolvedSrc = resolveMediaUrl(data.src);
  const resolvedVtt = data.vttSrc ? resolveMediaUrl(data.vttSrc) : '';
  const resolvedPoster = data.poster ? resolveMediaUrl(data.poster) : undefined;
  const title = data.title ?? 'الملخص الصوتي للدرس';
  const captionLang = data.captionLang ?? 'ar';
  const videoCaptionLabel =
    data.captionLabel ?? (captionLang === 'en' ? 'English Captions' : 'الترجمة العربية');
  const audioCaptionLabel =
    data.captionLabel ?? (captionLang === 'en' ? 'English Captions' : 'النص العربي');
  const contentDir = resolveTileDir(data.dir, data.transcript || data.title);
  const contentAlign = getTextAlignClass(contentDir);

  const mins = Math.floor((data.durationSec || 0) / 60);
  const secs = Math.round((data.durationSec || 0) % 60);
  const durationLabel = `${mins}:${String(secs).padStart(2, '0')}`;

  const handleMediaError = (e: React.SyntheticEvent<HTMLMediaElement>) => {
    if (e.currentTarget.error?.code === 1 /* MEDIA_ERR_ABORTED */) return;
    setMediaError(true);
  };

  return (
    <section
      dir="rtl"
      className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-10 h-10 rounded-lg bg-[#E5F1EE] text-[#006E5A] flex items-center justify-center shrink-0">
            <Volume2 className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3
              dir={contentDir}
              className={`text-base sm:text-lg font-bold text-[#163A3A] truncate ${contentAlign}`}
            >
              <InlineFormulaText text={title} />
            </h3>
            <p className="text-xs text-[#3B5A58]">المدة التقريبية: {durationLabel}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setTranscriptOpen(true)}
          className="orchid-btn-secondary text-sm"
        >
          <FileText className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
          <span>النص المكتوب</span>
        </button>
      </div>

      {!mediaError ? (
        data.kind === 'video' ? (
          <video
            key={retryKey}
            src={resolvedSrc}
            crossOrigin="anonymous"
            controls
            preload="metadata"
            poster={resolvedPoster}
            onError={handleMediaError}
            className="w-full rounded-lg bg-[#0F2929] max-h-[420px]"
          >
            {resolvedVtt && (
              <track
                kind="captions"
                src={resolvedVtt}
                srcLang={captionLang}
                label={videoCaptionLabel}
                default
              />
            )}
          </video>
        ) : (
          <audio
            key={retryKey}
            src={resolvedSrc}
            crossOrigin="anonymous"
            controls
            preload="metadata"
            onError={handleMediaError}
            className="w-full"
          >
            {resolvedVtt && (
              <track
                kind="captions"
                src={resolvedVtt}
                srcLang={captionLang}
                label={audioCaptionLabel}
                default
              />
            )}
          </audio>
        )
      ) : (
        <div className="rounded-lg bg-[#F6FAF9] border border-[#E2ECE9] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-[#163A3A]">
              الملف الصوتي غير محمّل بعد على جهازك في وضع عدم الاتصال؛ يمكنك قراءة النص المكتوب كاملًا أدناه:
            </p>
            <button
              type="button"
              onClick={() => {
                setMediaError(false);
                setRetryKey((k) => k + 1);
              }}
              className="orchid-btn-secondary text-sm shrink-0"
            >
              <RotateCw className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
              <span>إعادة المحاولة</span>
            </button>
          </div>
          <div
            dir={contentDir}
            className={`text-sm text-[#3B5A58] bg-white rounded-lg p-3.5 border border-[#E2ECE9] ${contentAlign}`}
          >
            <FormulaText
              text={data.transcript}
              dir={data.dir === 'auto' ? 'auto' : contentDir}
            />
          </div>
        </div>
      )}

      <TranscriptModal
        isOpen={transcriptOpen}
        title={title}
        transcript={data.transcript}
        dir={data.dir === 'auto' ? 'auto' : contentDir}
        onClose={() => setTranscriptOpen(false)}
      />
    </section>
  );
}

// ---------------------------------------------------------------------------
// 5. dataTable Tile
// ---------------------------------------------------------------------------

export function DataTableTileView({ data }: { data: DataTableTileData }) {
  const sample = [data.heading, ...data.headers, ...(data.rows[0] ?? [])]
    .filter(Boolean)
    .join(' ');
  const contentDir = resolveTileDir(data.dir, sample);
  const contentAlign = getTextAlignClass(contentDir);

  return (
    <section
      dir={contentDir}
      className="bg-white rounded-[12px] border border-[#E2ECE9] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
    >
      {data.heading && (
        <div className={`px-5 py-4 border-b border-[#E2ECE9] bg-[#F6FAF9] ${contentAlign}`}>
          <h3 className="text-lg font-bold text-[#163A3A]">
            <InlineFormulaText text={data.heading} />
          </h3>
          {data.caption && (
            <p className="text-xs sm:text-sm text-[#3B5A58] mt-1">
              <InlineFormulaText text={data.caption} />
            </p>
          )}
        </div>
      )}

      <div className="overflow-x-auto">
        <table dir={contentDir} className={`w-full border-collapse text-sm sm:text-[15px] ${contentAlign}`}>
          <thead>
            <tr className="bg-[#E5F1EE]/70 border-b border-[#E2ECE9]">
              {data.headers.map((header, idx) => (
                <th
                  key={`th-${idx}`}
                  scope="col"
                  className="px-4 py-3 font-bold text-[#163A3A] whitespace-nowrap"
                >
                  <InlineFormulaText text={header} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2ECE9]">
            {data.rows.map((row, rowIdx) => (
              <tr
                key={`row-${rowIdx}`}
                className={rowIdx % 2 === 1 ? 'bg-[#F6FAF9]/50' : 'bg-white'}
              >
                {row.map((cell, cellIdx) => (
                  <td
                    key={`cell-${rowIdx}-${cellIdx}`}
                    className={`px-4 py-3 text-[#3B5A58] align-top ${
                      data.highlightColumn === cellIdx
                        ? 'font-semibold text-[#163A3A] bg-[#E5F1EE]/30'
                        : ''
                    }`}
                  >
                    <InlineFormulaText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 6. accordion Tile
// ---------------------------------------------------------------------------

export function AccordionTileView({ data }: { data: AccordionTileData }) {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    data.items[0] ? [data.items[0].id] : [],
  );
  const isAuto = data.dir === 'auto';
  const contentDir = resolveTileDir(
    data.dir,
    data.items.map((item) => `${item.title} ${item.body}`).join(' '),
  );
  const headingDir = isAuto
    ? resolveTextDir('auto', data.heading ?? '')
    : contentDir;
  const sectionDir = isAuto && data.heading ? headingDir : contentDir;
  const sectionAlign = getTextAlignClass(sectionDir);
  const formulaTextDir = isAuto ? 'auto' : contentDir;

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (data.openMode === 'single') {
        return isOpen ? [] : [id];
      }
      return isOpen ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  return (
    <section
      dir={sectionDir}
      className={`bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${sectionAlign}`}
    >
      {data.heading && (
        <h3
          dir={headingDir}
          className={`text-lg sm:text-xl font-bold text-[#163A3A] ${getTextAlignClass(headingDir)}`}
        >
          <InlineFormulaText text={data.heading} />
        </h3>
      )}

      <div className="space-y-2.5">
        {data.items.map((item) => {
          const isOpen = openIds.includes(item.id);
          const itemTitleDir = isAuto
            ? resolveTextDir('auto', item.title)
            : contentDir;
          const itemBodyDir = isAuto
            ? resolveTextDir('auto', item.body)
            : contentDir;
          return (
            <div
              key={item.id}
              className="rounded-lg border border-[#E2ECE9] overflow-hidden bg-[#F6FAF9]/40"
            >
              <button
                type="button"
                dir={itemTitleDir}
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
                className={`w-full min-h-[48px] px-4 py-3 flex items-center justify-between gap-3 font-bold text-[#163A3A] hover:bg-[#E5F1EE]/55 transition-colors ${getTextAlignClass(itemTitleDir)}`}
              >
                <span className="text-[16px]">
                  <InlineFormulaText text={item.title} />
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#009179] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div
                  dir={itemBodyDir}
                  className={`px-4 py-4 bg-white border-t border-[#E2ECE9] text-[16px] text-[#3B5A58] ${getTextAlignClass(itemBodyDir)}`}
                >
                  <FormulaText text={item.body} dir={formulaTextDir} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 7. tabs Tile
// ---------------------------------------------------------------------------

export function TabsTileView({ data }: { data: TabsTileData }) {
  const [activeId, setActiveId] = useState<string>(data.tabs[0]?.id ?? '');
  const activeTab = data.tabs.find((t) => t.id === activeId) ?? data.tabs[0];

  if (!activeTab) return null;

  const contentDir = resolveTileDir(
    data.dir,
    [data.heading, activeTab.label, activeTab.body].filter(Boolean).join(' '),
  );
  const contentAlign = getTextAlignClass(contentDir);
  const formulaTextDir = data.dir === 'auto' ? 'auto' : contentDir;

  const toneAccent =
    activeTab.tone === 'coral'
      ? 'border-t-4 border-t-[#E14B63]'
      : activeTab.tone === 'emerald'
        ? 'border-t-4 border-t-[#009179]'
        : '';

  return (
    <section
      dir={contentDir}
      className={`bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${contentAlign} ${toneAccent}`}
    >
      {data.heading && (
        <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">
          <InlineFormulaText text={data.heading} />
        </h3>
      )}

      <div
        role="tablist"
        aria-label={data.heading ?? 'تبويبات المقارنة'}
        className="flex flex-wrap gap-2 border-b border-[#E2ECE9] pb-3"
      >
        {data.tabs.map((tab) => {
          const isSelected = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(tab.id)}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                isSelected
                  ? tab.tone === 'coral'
                    ? 'bg-[#FBEAEC] text-[#B91C3C] border border-[#B91C3C]/30'
                    : 'bg-[#006E5A] text-white'
                  : 'bg-[#F6FAF9] text-[#3B5A58] border border-[#E2ECE9] hover:bg-[#E5F1EE]'
              }`}
            >
              <InlineFormulaText text={tab.label} />
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        dir={contentDir}
        className={`text-[16px] text-[#3B5A58] space-y-3 ${contentAlign}`}
      >
        <FormulaText text={activeTab.body} dir={formulaTextDir} />
        {activeTab.bullets && activeTab.bullets.length > 0 && (
          <ul
            className={`space-y-1.5 list-disc marker:text-[#009179] bg-[#F6FAF9] rounded-lg p-4 border border-[#E2ECE9] ${
              contentDir === 'ltr' ? 'pl-8 text-left' : 'pr-8 text-right'
            }`}
          >
            {activeTab.bullets.map((bullet, idx) => (
              <li key={`tb-${idx}`} className="text-[15px] text-[#163A3A]">
                <InlineFormulaText text={bullet} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 8. staircaseList Tile (17-element Reactivity Series with H Reference)
// ---------------------------------------------------------------------------

export function StaircaseListTileView({ data }: { data: StaircaseListTileData }) {
  return (
    <section className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4">
      <div>
        {data.heading && (
          <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">
            <InlineFormulaText text={data.heading} />
          </h3>
        )}
        {data.description && (
          <p className="text-sm sm:text-[15px] text-[#3B5A58] mt-1">
            <InlineFormulaText text={data.description} />
          </p>
        )}
      </div>

      <ol className="space-y-2">
        {data.items.map((item) => {
          const isRef = item.isReference || item.id === data.highlightId;
          return (
            <li
              key={item.id}
              data-reference={isRef ? 'true' : undefined}
              className={`rounded-lg border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 transition-colors ${
                isRef
                  ? 'bg-[#E5F1EE] border-2 border-[#009179] shadow-xs'
                  : 'bg-[#F6FAF9]/60 border-[#E2ECE9]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                    isRef
                      ? 'bg-[#006E5A] text-white'
                      : 'bg-white border border-[#E2ECE9] text-[#163A3A]'
                  }`}
                >
                  {item.rank}
                </span>

                <span
                  className={`min-w-[3rem] px-2 py-1 rounded-md text-center font-bold ${
                    isRef
                      ? 'bg-white text-[#006E5A] border border-[#009179]/40'
                      : 'bg-white text-[#163A3A] border border-[#E2ECE9]'
                  }`}
                >
                  <InlineFormulaText text={`$\\text{${item.symbol}}$`} />
                </span>

                <div className="min-w-0">
                  <p className="font-bold text-[#163A3A] text-sm sm:text-base">
                    {item.nameAr}
                  </p>
                  {item.note && (
                    <p className="text-xs text-[#3B5A58]">
                      <InlineFormulaText text={item.note} />
                    </p>
                  )}
                </div>
              </div>

              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                  isRef
                    ? 'bg-[#006E5A] text-white'
                    : 'bg-white text-[#3B5A58] border border-[#E2ECE9]'
                }`}
              >
                {item.groupLabel}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 9. checklist Tile
// ---------------------------------------------------------------------------

export function ChecklistTileView({ data }: { data: ChecklistTileData }) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const contentDir = resolveTileDir(
    data.dir,
    [data.heading, data.intro, ...data.items.map((i) => i.text)].filter(Boolean).join(' '),
  );
  const contentAlign = getTextAlignClass(contentDir);

  const toggle = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <section
      dir={contentDir}
      className={`bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${contentAlign}`}
    >
      {data.heading && (
        <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">
          <InlineFormulaText text={data.heading} />
        </h3>
      )}
      {data.intro && (
        <p className="text-[15px] text-[#3B5A58]">
          <InlineFormulaText text={data.intro} />
        </p>
      )}

      <ul className="space-y-2.5">
        {data.items.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggle(item.id)}
                className={`w-full min-h-[44px] rounded-lg border px-4 py-3 flex items-start gap-3 transition-colors ${contentAlign} ${
                  checked
                    ? 'bg-[#E5F1EE]/65 border-[#009179]/40 text-[#163A3A]'
                    : 'bg-[#F6FAF9]/60 border-[#E2ECE9] text-[#3B5A58] hover:bg-[#E5F1EE]/30'
                }`}
              >
                <CheckCircle2
                  className={`w-5 h-5 mt-0.5 shrink-0 ${
                    checked ? 'text-[#009179]' : 'text-[#3B5A58]/40'
                  }`}
                  aria-hidden="true"
                />
                <span className="space-y-1">
                  <span className="block font-semibold text-[15px] sm:text-[16px] text-[#163A3A]">
                    <InlineFormulaText text={item.text} />
                  </span>
                  {item.detail && (
                    <span className="block text-sm text-[#3B5A58]">
                      <InlineFormulaText text={item.detail} />
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 10. flashcards Tile (Interactive 3D Flip Deck Inside Lesson)
// ---------------------------------------------------------------------------

export function FlashcardsTileView({ data }: { data: FlashcardsTileData }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const cards = data.cards;
  const current = cards[index];
  if (!current) return null;

  const frontDir = resolveTileDir(data.dir, current.front);
  const backDir = resolveTileDir(data.dir, current.back);
  const exampleDir = resolveTileDir(data.dir, current.example);
  const backAlign = getTextAlignClass(backDir);

  const goTo = (nextIdx: number) => {
    setFlipped(false);
    setIndex(nextIdx);
  };

  return (
    <section
      dir="rtl"
      className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg sm:text-xl font-bold text-[#163A3A]">
          <InlineFormulaText text={data.heading ?? 'بطاقات المراجعة السريعة'} />
        </h3>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
          {index + 1} / {cards.length}
        </span>
      </div>

      <div className="perspective-1000">
        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          aria-pressed={flipped}
          aria-label={flipped ? 'إظهار وجه البطاقة' : 'اقلب البطاقة لعرض التعريف'}
          className="relative w-full min-h-[210px] text-center cursor-pointer rounded-[12px]"
        >
          <div
            className={`relative w-full min-h-[210px] transition-transform duration-300 preserve-3d ${
              flipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front */}
            <div className="absolute inset-0 backface-hidden rounded-[12px] border-2 border-[#009179]/30 bg-[#F6FAF9] p-6 flex flex-col items-center justify-center gap-3">
              <span className="text-xs font-bold text-[#006E5A] bg-[#E5F1EE] px-3 py-1 rounded-full">
                المصطلح العلمي — اضغط لقلب البطاقة
              </span>
              <p dir={frontDir} className="text-xl sm:text-2xl font-bold text-[#163A3A]">
                <InlineFormulaText text={current.front} />
              </p>
            </div>

            {/* Back */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[12px] border-2 border-[#006E5A] bg-white p-5 sm:p-6 flex flex-col items-center justify-center gap-3 overflow-y-auto">
              <div
                dir={backDir}
                className={`w-full text-[15px] sm:text-[16px] text-[#163A3A] leading-relaxed ${backAlign}`}
              >
                <InlineFormulaText text={current.back} />
              </div>
              {current.example && (
                <div
                  dir="rtl"
                  className="w-full text-xs sm:text-sm text-[#3B5A58] bg-[#F6FAF9] rounded-lg p-3 border border-[#E2ECE9] text-right"
                >
                  <span className="font-bold text-[#006E5A]">مثال: </span>
                  <InlineFormulaText text={current.example} dir={exampleDir} />
                </div>
              )}
            </div>
          </div>
        </button>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={() => goTo((index - 1 + cards.length) % cards.length)}
          className="orchid-btn-secondary text-sm"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
          <span>السابقة</span>
        </button>

        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-[#E5F1EE] text-[#006E5A] text-sm font-bold hover:bg-[#d5eae4] transition-colors"
        >
          <RotateCw className="w-4 h-4" aria-hidden="true" />
          <span>اقلب البطاقة</span>
        </button>

        <button
          type="button"
          onClick={() => goTo((index + 1) % cards.length)}
          className="orchid-btn-secondary text-sm"
        >
          <span>التالية</span>
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
