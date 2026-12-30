'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  HelpCircle,
  Loader2,
  RotateCcw,
  Save,
  Sparkles,
  WifiOff,
  XCircle,
} from 'lucide-react';
import { FormulaText, InlineFormulaText } from '@/components/math/FormulaText';
import { getTextAlignClass, resolveTextDir, resolveTileDir } from '@/lib/bidi';
import { evaluateShortAnswerLocally } from '@/lib/grading/localFallback';
import type { GradeResponse } from '@/lib/grading/types';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';
import {
  getReflectionResponse,
  saveReflectionResponse,
} from '@/lib/storage/progress';
import type {
  BlockType,
  MatchingPairsTileData,
  McqQuestionTileData,
  ReflectionRecallTileData,
  ShortAnswerTileData,
  SortingBucketsTileData,
} from '@/types/curriculum';

export type TileAttemptHandler = (
  tileId: string,
  tileType: BlockType,
  isCorrect: boolean,
  attemptNumber: number,
  errorKind?: string,
) => void;

// ---------------------------------------------------------------------------
// 11. sortingBuckets Tile (Accessible Tap/Button Bucket Assignment)
// ---------------------------------------------------------------------------

export function SortingBucketsTileView({
  tileId,
  data,
  onAttempt,
}: {
  tileId: string;
  data: SortingBucketsTileData;
  onAttempt?: TileAttemptHandler;
}) {
  const shuffledItems = useMemo(
    () => shuffleOptionsDeterministically(tileId, data.items),
    [tileId, data.items],
  );

  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const allAssigned = shuffledItems.every((it) => Boolean(assignments[it.id]));
  const allCorrect =
    allAssigned &&
    shuffledItems.every((it) => assignments[it.id] === it.bucketId);
  const contentDir = resolveTileDir(
    data.dir,
    [data.prompt, ...data.items.map((it) => it.text)].join(' '),
  );
  const contentAlign = getTextAlignClass(contentDir);

  const assignToBucket = (itemId: string, bucketId: string) => {
    setChecked(false);
    setAssignments((prev) => ({ ...prev, [itemId]: bucketId }));
    setSelectedItemId(null);
  };

  const handleCheck = () => {
    const nextAttempt = attempts + 1;
    setAttempts(nextAttempt);
    setChecked(true);
    onAttempt?.(
      tileId,
      'sortingBuckets',
      allCorrect,
      nextAttempt,
      allCorrect ? undefined : 'sorting_mismatch',
    );
  };

  const handleReset = () => {
    setAssignments({});
    setSelectedItemId(null);
    setChecked(false);
  };

  return (
    <section
      dir="rtl"
      className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4"
    >
      <div className="space-y-1">
        <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
          نشاط تصنيف تفاعلي
        </span>
        <h3
          dir={contentDir}
          className={`text-lg font-bold text-[#163A3A] pt-1 ${contentAlign}`}
        >
          <InlineFormulaText text={data.prompt} />
        </h3>
        <p className="text-xs sm:text-sm text-[#3B5A58]">
          اختر التصنيف المناسب لكل عنصر، أو اضغط على العنصر ثم اضغط على المجموعة المستهدفة.
        </p>
      </div>

      {/* Buckets Header */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {data.buckets.map((bucket) => {
          const count = shuffledItems.filter((it) => assignments[it.id] === bucket.id).length;
          return (
            <button
              key={bucket.id}
              type="button"
              dir={contentDir}
              onClick={() => {
                if (selectedItemId) {
                  assignToBucket(selectedItemId, bucket.id);
                }
              }}
              className={`rounded-lg border p-3.5 transition-colors ${contentAlign} ${
                selectedItemId
                  ? 'border-[#009179] bg-[#E5F1EE]/50 hover:bg-[#E5F1EE]'
                  : 'border-[#E2ECE9] bg-[#F6FAF9]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm sm:text-base text-[#163A3A]">
                  <InlineFormulaText text={bucket.label} />
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white border border-[#E2ECE9] text-[#006E5A]">
                  {count}
                </span>
              </div>
              {bucket.description && (
                <p className="text-xs text-[#3B5A58] mt-1">
                  <InlineFormulaText text={bucket.description} />
                </p>
              )}
            </button>
          );
        })}
      </div>

      {/* Items to Sort */}
      <div className="space-y-2.5">
        {shuffledItems.map((item) => {
          const currentBucket = assignments[item.id];
          const isItemCorrect = checked && currentBucket === item.bucketId;
          const isItemWrong = checked && currentBucket !== item.bucketId;
          const isSelected = selectedItemId === item.id;

          return (
            <div
              key={item.id}
              className={`rounded-lg border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                isItemCorrect
                  ? 'bg-[#E5F1EE]/60 border-[#009179]'
                  : isItemWrong
                    ? 'bg-[#FBEAEC]/60 border-[#B91C3C]'
                    : isSelected
                      ? 'bg-[#E5F1EE]/35 border-[#006E5A]'
                      : 'bg-white border-[#E2ECE9]'
              }`}
            >
              <button
                type="button"
                dir={contentDir}
                onClick={() =>
                  setSelectedItemId((prev) => (prev === item.id ? null : item.id))
                }
                className={`font-semibold text-[#163A3A] text-sm sm:text-base ${contentAlign}`}
              >
                <InlineFormulaText text={item.text} />
              </button>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {data.buckets.map((bucket) => {
                  const chosen = currentBucket === bucket.id;
                  return (
                    <button
                      key={`${item.id}-${bucket.id}`}
                      type="button"
                      dir={contentDir}
                      onClick={() => assignToBucket(item.id, bucket.id)}
                      aria-pressed={chosen}
                      className={`min-h-[40px] px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                        chosen
                          ? 'bg-[#006E5A] text-white'
                          : 'bg-[#F6FAF9] text-[#3B5A58] border border-[#E2ECE9] hover:bg-[#E5F1EE]'
                      }`}
                    >
                      <InlineFormulaText text={bucket.label} />
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls & Diagnostic Feedback */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          disabled={!allAssigned}
          onClick={handleCheck}
          className="orchid-btn-primary text-sm"
        >
          تحقق من التصنيف
        </button>

        {Object.keys(assignments).length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="orchid-btn-secondary text-sm"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>إعادة المحاولة</span>
          </button>
        )}
      </div>

      {checked && (
        <div
          role="status"
          className={`rounded-lg border p-4 text-sm flex items-start gap-2.5 ${
            allCorrect
              ? 'bg-[#E5F1EE] border-[#009179] text-[#163A3A]'
              : 'bg-[#FBEAEC] border-[#B91C3C]/40 text-[#B91C3C]'
          }`}
        >
          {allCorrect ? (
            <CheckCircle2 className="w-5 h-5 text-[#006E5A] shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <XCircle className="w-5 h-5 text-[#B91C3C] shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div>
            <InlineFormulaText
              text={allCorrect ? data.feedback.correct : data.feedback.incorrect}
            />
          </div>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// 12. matchingPairs Tile (Accessible Pair Matching)
// ---------------------------------------------------------------------------

export function MatchingPairsTileView({
  tileId,
  data,
  onAttempt,
}: {
  tileId: string;
  data: MatchingPairsTileData;
  onAttempt?: TileAttemptHandler;
}) {
  const rightChoices = useMemo(
    () =>
      shuffleOptionsDeterministically(
        `${tileId}:right`,
        data.pairs.map((p) => ({ id: p.id, right: p.right })),
      ),
    [tileId, data.pairs],
  );

  const [activeLeftId, setActiveLeftId] = useState<string | null>(
    data.pairs[0]?.id ?? null,
  );
  // map leftPairId -> chosenRightPairId
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const allPaired = data.pairs.every((p) => Boolean(matches[p.id]));
  const allCorrect =
    allPaired && data.pairs.every((p) => matches[p.id] === p.id);
  const contentDir = resolveTileDir(
    data.dir,
    [data.prompt, ...data.pairs.map((p) => `${p.left} ${p.right}`)].join(' '),
  );
  const contentAlign = getTextAlignClass(contentDir);

  const handleRightClick = (rightId: string) => {
    setChecked(false);
    const targetLeft =
      activeLeftId ?? data.pairs.find((p) => !matches[p.id])?.id ?? null;
    if (!targetLeft) return;

    setMatches((prev) => {
      const next = { ...prev };
      // Ensure 1-to-1 clean pairing by freeing any previous owner of rightId
      for (const [leftKey, rVal] of Object.entries(next)) {
        if (rVal === rightId) {
          delete next[leftKey];
        }
      }
      next[targetLeft] = rightId;
      return next;
    });

    // Advance activeLeftId to next unpaired item for smooth flow
    const nextUnpaired = data.pairs.find(
      (p) => p.id !== targetLeft && !matches[p.id],
    );
    setActiveLeftId(nextUnpaired ? nextUnpaired.id : null);
  };

  const handleCheck = () => {
    const nextAttempt = attempts + 1;
    setAttempts(nextAttempt);
    setChecked(true);
    onAttempt?.(
      tileId,
      'matchingPairs',
      allCorrect,
      nextAttempt,
      allCorrect ? undefined : 'matching_mismatch',
    );
  };

  const handleReset = () => {
    setMatches({});
    setActiveLeftId(data.pairs[0]?.id ?? null);
    setChecked(false);
  };

  return (
    <section
      dir="rtl"
      className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4"
    >
      <div className="space-y-1">
        <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
          نشاط مطابقة تفاعلي
        </span>
        <h3
          dir={contentDir}
          className={`text-lg font-bold text-[#163A3A] pt-1 ${contentAlign}`}
        >
          <InlineFormulaText text={data.prompt} />
        </h3>
        <p className="text-xs sm:text-sm text-[#3B5A58]">
          اختر عنصرًا من العمود الأيمن ثم اضغط على ما يناسبه من العمود الأيسر.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left Column (Prompts) */}
        <div className="space-y-2.5">
          {data.pairs.map((pair, idx) => {
            const matchedRightId = matches[pair.id];
            const matchedRightText = rightChoices.find(
              (r) => r.id === matchedRightId,
            )?.right;
            const isSelected = activeLeftId === pair.id;
            const isCorrect = checked && matchedRightId === pair.id;
            const isWrong = checked && matchedRightId !== pair.id;

            return (
              <button
                key={pair.id}
                type="button"
                dir={contentDir}
                onClick={() => setActiveLeftId(pair.id)}
                className={`w-full min-h-[52px] rounded-lg border p-3.5 transition-colors space-y-1.5 ${contentAlign} ${
                  isCorrect
                    ? 'bg-[#E5F1EE]/70 border-[#009179]'
                    : isWrong
                      ? 'bg-[#FBEAEC]/70 border-[#B91C3C]'
                      : isSelected
                        ? 'bg-[#E5F1EE]/50 border-2 border-[#006E5A]'
                        : 'bg-[#F6FAF9]/60 border-[#E2ECE9] hover:bg-[#E5F1EE]/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm sm:text-base text-[#163A3A]">
                    <span className={`text-xs text-[#006E5A] ${contentDir === 'ltr' ? 'mr-1.5' : 'ml-1.5'}`}>
                      {idx + 1}.
                    </span>
                    <InlineFormulaText text={pair.left} />
                  </span>
                </div>
                {matchedRightText && (
                  <p className="text-xs text-[#006E5A] font-semibold bg-white rounded px-2 py-1 border border-[#E2ECE9]">
                    {contentDir === 'ltr' ? '→ ' : '← '}
                    <InlineFormulaText text={matchedRightText} />
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column (Matches) */}
        <div className="space-y-2.5">
          {rightChoices.map((choice) => {
            const ownerEntry = Object.entries(matches).find(
              ([, rId]) => rId === choice.id,
            );
            const ownerIdx = ownerEntry
              ? data.pairs.findIndex((p) => p.id === ownerEntry[0]) + 1
              : null;

            return (
              <button
                key={choice.id}
                type="button"
                dir={contentDir}
                onClick={() => handleRightClick(choice.id)}
                className={`w-full min-h-[52px] rounded-lg border p-3.5 flex items-center justify-between gap-3 transition-colors ${contentAlign} ${
                  ownerIdx
                    ? 'bg-[#E5F1EE] border-[#009179] text-[#163A3A]'
                    : 'bg-white border-[#E2ECE9] text-[#3B5A58] hover:bg-[#F6FAF9]'
                }`}
              >
                <span className="text-sm sm:text-[15px] font-medium">
                  <InlineFormulaText text={choice.right} />
                </span>
                {ownerIdx && (
                  <span className="shrink-0 text-xs font-bold px-2 py-0.5 rounded-full bg-[#006E5A] text-white">
                    {ownerIdx}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          disabled={!allPaired}
          onClick={handleCheck}
          className="orchid-btn-primary text-sm"
        >
          تحقق من المطابقة
        </button>

        {Object.keys(matches).length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="orchid-btn-secondary text-sm"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>إعادة المحاولة</span>
          </button>
        )}
      </div>

      {checked && (
        <div
          role="status"
          className={`rounded-lg border p-4 text-sm flex items-start gap-2.5 ${
            allCorrect
              ? 'bg-[#E5F1EE] border-[#009179] text-[#163A3A]'
              : 'bg-[#FBEAEC] border-[#B91C3C]/40 text-[#B91C3C]'
          }`}
        >
          {allCorrect ? (
            <CheckCircle2 className="w-5 h-5 text-[#006E5A] shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <XCircle className="w-5 h-5 text-[#B91C3C] shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div>
            <InlineFormulaText
              text={allCorrect ? data.feedback.correct : data.feedback.incorrect}
            />
          </div>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// 13. mcqQuestion Tile (Diagnostic Feedback + Unlimited Non-Punitive Retry)
// ---------------------------------------------------------------------------

export function McqQuestionTileView({
  tileId,
  data,
  onAttempt,
}: {
  tileId: string;
  data: McqQuestionTileData;
  onAttempt?: TileAttemptHandler;
}) {
  const options = useMemo(
    () =>
      data.randomizeOptions !== false
        ? shuffleOptionsDeterministically(tileId, data.options)
        : data.options,
    [tileId, data.options, data.randomizeOptions],
  );

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const isMultiple = Boolean(data.multiple);

  const toggleOption = (optId: string) => {
    setSubmitted(false);
    if (isMultiple) {
      setSelectedIds((prev) =>
        prev.includes(optId) ? prev.filter((x) => x !== optId) : [...prev, optId],
      );
    } else {
      setSelectedIds([optId]);
    }
  };

  const correctOptionIds = options.filter((o) => o.isCorrect).map((o) => o.id);
  const isAllCorrect =
    selectedIds.length === correctOptionIds.length &&
    selectedIds.every((id) => correctOptionIds.includes(id));
  const contentDir = resolveTileDir(
    data.dir,
    [data.question, ...data.options.map((o) => o.text)].join(' '),
  );
  const contentAlign = getTextAlignClass(contentDir);

  const handleSubmit = () => {
    if (selectedIds.length === 0) return;
    const nextAttempt = attempts + 1;
    setAttempts(nextAttempt);
    setSubmitted(true);
    onAttempt?.(
      tileId,
      'mcqQuestion',
      isAllCorrect,
      nextAttempt,
      isAllCorrect ? undefined : 'mcq_wrong',
    );
  };

  const handleRetry = () => {
    setSelectedIds([]);
    setSubmitted(false);
  };

  return (
    <section
      dir="rtl"
      className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4"
    >
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
            {isMultiple ? 'اختر جميع الإجابات الصحيحة' : 'اختيار من متعدد'}
          </span>
          {data.sourceTag && (
            <span className="text-xs text-[#3B5A58]">{data.sourceTag}</span>
          )}
        </div>
        {(() => {
          const parts = data.question.split(/```(?:[a-zA-Z0-9_+-]+)?\n([\s\S]*?)```/g);
          if (parts.length === 1) {
            return (
              <h3
                dir={contentDir}
                className={`text-lg font-bold text-[#163A3A] pt-1 leading-snug ${contentAlign}`}
              >
                <InlineFormulaText text={data.question} />
              </h3>
            );
          }
          return (
            <div className="space-y-2.5 pt-1">
              {parts.map((part, idx) => {
                const isCode = idx % 2 === 1;
                if (isCode) {
                  return (
                    <pre
                      key={`q-code-${idx}`}
                      dir="ltr"
                      className="overflow-x-auto rounded-lg border border-[#D4E2DE] bg-[#0F2424] px-4 py-3 text-left font-mono text-sm leading-relaxed text-[#E9F5F2]"
                    >
                      <code>{part.replace(/\n$/, '')}</code>
                    </pre>
                  );
                }
                const trimmed = part.trim();
                if (!trimmed) return null;
                return idx === 0 ? (
                  <h3
                    key={`q-txt-${idx}`}
                    dir={contentDir}
                    className={`text-lg font-bold text-[#163A3A] leading-snug ${contentAlign}`}
                  >
                    <InlineFormulaText text={trimmed} />
                  </h3>
                ) : (
                  <p
                    key={`q-txt-${idx}`}
                    dir={contentDir}
                    className={`text-base font-semibold text-[#163A3A] leading-snug ${contentAlign}`}
                  >
                    <InlineFormulaText text={trimmed} />
                  </p>
                );
              })}
            </div>
          );
        })()}
      </div>

      <div className="space-y-2.5">
        {options.map((opt) => {
          const isSelected = selectedIds.includes(opt.id);
          const showCorrect = submitted && isSelected && opt.isCorrect;
          const showWrong = submitted && isSelected && !opt.isCorrect;

          return (
            <div key={opt.id} className="space-y-1.5">
              <button
                type="button"
                role={isMultiple ? 'checkbox' : 'radio'}
                aria-checked={isSelected}
                dir={contentDir}
                onClick={() => toggleOption(opt.id)}
                className={`w-full min-h-[48px] rounded-lg border px-4 py-3 flex items-center justify-between gap-3 transition-colors ${contentAlign} ${
                  showCorrect
                    ? 'bg-[#E5F1EE] border-[#009179] text-[#163A3A]'
                    : showWrong
                      ? 'bg-[#FBEAEC] border-[#B91C3C] text-[#B91C3C]'
                      : isSelected
                        ? 'bg-[#E5F1EE]/55 border-2 border-[#006E5A] text-[#163A3A]'
                        : 'bg-[#F6FAF9]/60 border-[#E2ECE9] text-[#163A3A] hover:bg-[#E5F1EE]/30'
                }`}
              >
                <span className="text-[15px] sm:text-[16px] font-medium">
                  <InlineFormulaText text={opt.text} />
                </span>
                {showCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-[#006E5A] shrink-0" aria-hidden="true" />
                )}
                {showWrong && (
                  <XCircle className="w-5 h-5 text-[#B91C3C] shrink-0" aria-hidden="true" />
                )}
              </button>

              {submitted && isSelected && opt.feedback && (
                <p
                  dir="rtl"
                  className={`text-sm px-3 py-2 rounded-md text-right ${
                    opt.isCorrect
                      ? 'bg-[#E5F1EE]/60 text-[#163A3A]'
                      : 'bg-[#FBEAEC]/70 text-[#B91C3C]'
                  }`}
                >
                  <InlineFormulaText text={opt.feedback} />
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div dir="rtl" className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          disabled={selectedIds.length === 0}
          onClick={handleSubmit}
          className="orchid-btn-primary text-sm"
        >
          تأكد من إجابتك
        </button>

        {submitted && !isAllCorrect && (
          <button
            type="button"
            onClick={handleRetry}
            className="orchid-btn-secondary text-sm"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>حاول مرة أخرى</span>
          </button>
        )}
      </div>

      {submitted && data.explanation && (
        <div
          role="status"
          dir="rtl"
          className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-4 text-sm sm:text-[15px] text-[#3B5A58] text-right"
        >
          <span className="font-bold text-[#163A3A]">التفسير العلمي: </span>
          <InlineFormulaText text={data.explanation} />
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// 14. shortAnswer Tile (Quick Chips + Ungraded Reflection OR /api/grade + Offline Fallback)
// ---------------------------------------------------------------------------

export function ShortAnswerTileView({
  tileId,
  courseId,
  lessonId,
  data,
  onAttempt,
}: {
  tileId: string;
  courseId: string;
  lessonId: string;
  data: ShortAnswerTileData;
  onAttempt?: TileAttemptHandler;
}) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const dirtyRef = useRef(false);
  const editVersionRef = useRef(0);
  const mountedRef = useRef(true);
  const [answer, setAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [savedReflection, setSavedReflection] = useState(false);

  const [isGrading, setIsGrading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [gradeResult, setGradeResult] = useState<GradeResponse | null>(null);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const [modelRevealed, setModelRevealed] = useState(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    dirtyRef.current = false;
    editVersionRef.current += 1;
    const loadVersion = editVersionRef.current;
    if (!data.reflectionKey) return;
    let active = true;
    void getReflectionResponse(data.reflectionKey).then((stored) => {
      if (
        active &&
        stored &&
        !dirtyRef.current &&
        editVersionRef.current === loadVersion
      ) {
        setAnswer(stored);
        setSavedReflection(true);
      }
    });
    return () => {
      active = false;
    };
  }, [data.reflectionKey]);

  const insertChipAtCursor = (chip: string) => {
    dirtyRef.current = true;
    editVersionRef.current += 1;
    const el = textareaRef.current;
    if (!el) {
      setAnswer((prev) => `${prev}${prev && !prev.endsWith(' ') ? ' ' : ''}${chip}`);
      setSavedReflection(false);
      return;
    }
    const start = el.selectionStart ?? answer.length;
    const end = el.selectionEnd ?? answer.length;
    const before = answer.slice(0, start);
    const after = answer.slice(end);
    const needsLeadingSpace =
      before.length > 0 && !/\s$/.test(before) && !/^\s/.test(chip);
    const needsTrailingSpace =
      after.length > 0 && !/^\s/.test(after) && !/\s$/.test(chip);
    const inserted = `${needsLeadingSpace ? ' ' : ''}${chip}${needsTrailingSpace ? ' ' : ''}`;
    const nextVal = before + inserted + after;
    setAnswer(nextVal);
    setSavedReflection(false);

    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        el.focus();
        const cursorPos = start + inserted.length;
        el.setSelectionRange(cursorPos, cursorPos);
      });
    }
  };

  const persistDraft = async (text: string) => {
    const trimmed = text.trim();
    if (!data.reflectionKey) return;
    if (!trimmed && (data.ungraded || !dirtyRef.current)) return;
    const keyAtStart = data.reflectionKey;
    const versionAtStart = editVersionRef.current;
    try {
      const persisted = await saveReflectionResponse(keyAtStart, trimmed);
      if (
        mountedRef.current &&
        editVersionRef.current === versionAtStart &&
        data.reflectionKey === keyAtStart
      ) {
        setSavedReflection(Boolean(trimmed) && persisted);
      }
    } catch {
      // Storage errors (e.g., restricted/full IndexedDB) or invalid keys must not abort grading.
    }
  };

  const handleSaveReflection = () => {
    void persistDraft(answer);
  };

  const runLocalFallback = (trimmed: string, notice?: string) => {
    const localResult = evaluateShortAnswerLocally({
      courseId,
      answer: trimmed,
      localKeywords: data.localKeywords,
      localRequiredKeywords: data.localRequiredKeywords,
      localForbiddenKeywords: data.localForbiddenKeywords,
      localFormulaTokens: data.localFormulaTokens,
      localRequiredFormulaTokens: data.localRequiredFormulaTokens,
      modelAnswer: data.modelAnswer,
      localExactMode: data.localExactMode,
      minWordCount: data.minWordCount,
      preserveOrder: data.preserveOrder,
    });
    setGradeResult(localResult);
    setFallbackNotice(notice ?? null);
    return localResult;
  };

  const handleGradeSubmit = async () => {
    const trimmed = answer.trim();
    if (!trimmed) return;

    const nextAttempt = attempts + 1;
    setAttempts(nextAttempt);
    setFallbackNotice(null);

    const isStrictLocal =
      data.localExactMode === 'arabicSpelling' ||
      data.localExactMode === 'arabicHarakat';
    const isOffline =
      typeof window !== 'undefined' &&
      window.navigator &&
      window.navigator.onLine === false;

    if (isStrictLocal || isOffline || !data.questionId) {
      const localRes = runLocalFallback(
        trimmed,
        !isStrictLocal && isOffline
          ? 'تقييم محلي فوري بدون إنترنت — يمكنك عرض الإجابة النموذجية ومقارنتها فورًا.'
          : undefined,
      );
      onAttempt?.(
        tileId,
        'shortAnswer',
        localRes.status === 'correct' || localRes.status === 'partial',
        nextAttempt,
        localRes.status === 'incorrect' ? 'short_answer_mismatch' : undefined,
      );
      void persistDraft(trimmed);
      return;
    }

    void persistDraft(trimmed);
    setIsGrading(true);
    try {
      const response = await fetch('/api/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId,
          lessonId,
          questionId: data.questionId,
          answer: trimmed,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | (GradeResponse | { ok: false; fallbackRequired?: boolean; error?: string })
        | null;

      if (response.ok && payload && payload.ok) {
        setGradeResult(payload);
        onAttempt?.(
          tileId,
          'shortAnswer',
          payload.status === 'correct' || payload.status === 'partial',
          nextAttempt,
          payload.status === 'incorrect' ? 'short_answer_mismatch' : undefined,
        );
      } else {
        const reasonMsg =
          payload && !payload.ok && payload.error
            ? payload.error
            : 'تم تفعيل التقييم المحلي الفوري لتكمل مذاكرتك بدون انتظار.';
        const localRes = runLocalFallback(trimmed, reasonMsg);
        onAttempt?.(
          tileId,
          'shortAnswer',
          localRes.status === 'correct' || localRes.status === 'partial',
          nextAttempt,
          localRes.status === 'incorrect' ? 'short_answer_mismatch' : undefined,
        );
      }
    } catch {
      const localRes = runLocalFallback(
        trimmed,
        'تعذّر الوصول لخدمة التصحيح؛ تم تفعيل التقييم المحلي الفوري.',
      );
      onAttempt?.(
        tileId,
        'shortAnswer',
        localRes.status === 'correct' || localRes.status === 'partial',
        nextAttempt,
        localRes.status === 'incorrect' ? 'short_answer_mismatch' : undefined,
      );
    } finally {
      setIsGrading(false);
    }
  };

  const canRevealModel =
    Boolean(data.modelAnswer) &&
    (gradeResult?.provider === 'local-offline' ||
      gradeResult?.status === 'correct' ||
      gradeResult?.status === 'partial' ||
      attempts >= 2);
  const contentDir = resolveTileDir(
    data.dir,
    data.prompt || data.placeholder || data.modelAnswer,
  );
  const contentAlign = getTextAlignClass(contentDir);
  const formulaTextDir = data.dir === 'auto' ? 'auto' : contentDir;
  const feedbackDir = gradeResult
    ? resolveTextDir('auto', gradeResult.feedback)
    : 'rtl';
  const hintDir = data.hint ? resolveTileDir(data.dir, data.hint) : 'rtl';

  return (
    <section
      dir="rtl"
      className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4"
    >
      <div className="space-y-1.5">
        <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
          {data.ungraded ? 'وقفة تأمل شخصية (بدون درجات)' : 'إجابة علمية / معادلة'}
        </span>
        <h3
          dir={contentDir}
          className={`text-lg font-bold text-[#163A3A] pt-1 leading-snug ${contentAlign}`}
        >
          <InlineFormulaText text={data.prompt} />
        </h3>
      </div>

      {/* Quick Chips */}
      {data.quickChips && data.quickChips.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#3B5A58]">
            أزرار إدراج سريعة للمعادلات والمصطلحات:
          </p>
          <div dir={contentDir} className="flex flex-wrap gap-1.5">
            {data.quickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                dir={contentDir}
                onClick={() => insertChipAtCursor(chip)}
                className="min-h-[36px] px-2.5 py-1 rounded-md border border-[#E2ECE9] bg-[#F6FAF9] text-sm font-semibold text-[#163A3A] hover:bg-[#E5F1EE] hover:border-[#009179] transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      )}

      <textarea
        id={`short-answer-${tileId}`}
        name={`shortAnswer-${tileId}`}
        ref={textareaRef}
        rows={3}
        dir={contentDir}
        value={answer}
        onChange={(e) => {
          dirtyRef.current = true;
          editVersionRef.current += 1;
          setAnswer(e.target.value);
          setSavedReflection(false);
        }}
        onBlur={() => {
          void persistDraft(answer);
        }}
        placeholder={
          data.placeholder ??
          (contentDir === 'ltr' ? 'Write your answer here...' : 'اكتب إجابتك هنا...')
        }
        aria-label={data.prompt}
        className={`w-full rounded-[12px] border border-[#E2ECE9] bg-white px-4 py-3 text-[16px] text-[#163A3A] placeholder:text-[#3B5A58]/60 focus:border-[#006E5A] ${contentAlign}`}
      />

      <div dir="rtl" className="flex flex-wrap items-center gap-3">
        {data.ungraded ? (
          <button
            type="button"
            disabled={!answer.trim()}
            onClick={handleSaveReflection}
            className="orchid-btn-primary text-sm"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>حفظ موقفي محليًا</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              disabled={!answer.trim() || isGrading}
              onClick={handleGradeSubmit}
              className="orchid-btn-primary text-sm"
            >
              {isGrading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>جارٍ تقييم الإجابة...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>تحقق من الإجابة</span>
                </>
              )}
            </button>

            {data.reflectionKey && (
              <button
                type="button"
                disabled={!answer.trim()}
                onClick={handleSaveReflection}
                className="orchid-btn-secondary text-sm"
              >
                <Save className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
                <span>حفظ المسودة</span>
              </button>
            )}
          </>
        )}

        {data.hint && (
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="orchid-btn-secondary text-sm"
          >
            <HelpCircle className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
            <span>{showHint ? 'إخفاء التلميح' : 'عرض تلميح'}</span>
          </button>
        )}

        {canRevealModel && (
          <button
            type="button"
            onClick={() => setModelRevealed((prev) => !prev)}
            className="orchid-btn-secondary text-sm"
          >
            <Eye className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
            <span>{modelRevealed ? 'إخفاء الإجابة النموذجية' : 'اعرض الإجابة النموذجية'}</span>
          </button>
        )}
      </div>

      {showHint && data.hint && (
        <div className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-3.5 text-sm text-[#3B5A58]">
          <span className="font-bold text-[#163A3A]">تلميح: </span>
          <InlineFormulaText
            text={data.hint}
            dir={hintDir === 'ltr' ? 'ltr' : undefined}
          />
        </div>
      )}

      {data.ungraded && savedReflection && (
        <div
          role="status"
          className="rounded-lg border border-[#009179]/40 bg-[#E5F1EE] px-4 py-3 text-sm font-semibold text-[#163A3A] flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-[#006E5A] shrink-0" aria-hidden="true" />
          <span>تم حفظ موقفك محليًا بنجاح — سنرجع إليه في نهاية الدرس الثالث للمقارنة.</span>
        </div>
      )}

      {!data.ungraded && data.reflectionKey && savedReflection && (
        <p
          role="status"
          aria-live="polite"
          className="text-xs font-semibold text-[#006E5A] flex items-center gap-1.5"
        >
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>تم حفظ المسودة محليًا.</span>
        </p>
      )}

      {fallbackNotice && (
        <div
          role="status"
          className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] px-4 py-2.5 text-xs sm:text-sm text-[#3B5A58] flex items-center gap-2"
        >
          <WifiOff className="w-4 h-4 text-[#009179] shrink-0" aria-hidden="true" />
          <span>{fallbackNotice}</span>
        </div>
      )}

      {gradeResult && (
        <div
          role="status"
          dir="rtl"
          className={`rounded-lg border p-4 space-y-2.5 text-sm ${
            gradeResult.status === 'correct'
              ? 'bg-[#E5F1EE] border-[#009179] text-[#163A3A]'
              : gradeResult.status === 'partial'
                ? 'bg-[#E5F1EE]/50 border-[#009179]/50 text-[#163A3A]'
                : 'bg-[#FBEAEC]/70 border-[#B91C3C]/40 text-[#163A3A]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold">
              {gradeResult.status === 'correct'
                ? 'إجابة دقيقة ومكتملة'
                : gradeResult.status === 'partial'
                  ? 'إجابة جزئية موفقة'
                  : 'تحتاج إلى مراجعة بعض العناصر'}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-white border border-[#E2ECE9] text-[#3B5A58]">
              {gradeResult.provider === 'local-offline' ? 'تقييم محلي فوري' : 'مصحح ذكي'}
            </span>
          </div>

          <p
            dir={feedbackDir}
            className={`leading-relaxed ${getTextAlignClass(feedbackDir)}`}
          >
            <InlineFormulaText text={gradeResult.feedback} />
          </p>

          {gradeResult.matchedConcepts.length > 0 && (
            <p className="text-xs text-[#006E5A] font-semibold">
              عناصر ذكرتها:{' '}
              {gradeResult.matchedConcepts.map((concept, idx) => (
                <React.Fragment key={`${concept}-${idx}`}>
                  {idx > 0 ? ' · ' : null}
                  <span
                    dir={resolveTextDir('auto', concept)}
                    style={{ unicodeBidi: 'isolate' }}
                  >
                    {concept}
                  </span>
                </React.Fragment>
              ))}
            </p>
          )}
          {gradeResult.missingConcepts.length > 0 && (
            <p className="text-xs text-[#B91C3C] font-semibold">
              عناصر مقترحة للإضافة:{' '}
              {gradeResult.missingConcepts.map((concept, idx) => (
                <React.Fragment key={`${concept}-${idx}`}>
                  {idx > 0 ? ' · ' : null}
                  <span
                    dir={resolveTextDir('auto', concept)}
                    style={{ unicodeBidi: 'isolate' }}
                  >
                    {concept}
                  </span>
                </React.Fragment>
              ))}
            </p>
          )}
        </div>
      )}

      {modelRevealed && (gradeResult?.modelAnswer || data.modelAnswer) && (
        <div className="rounded-lg border border-[#009179]/40 bg-[#F6FAF9] p-4 text-sm sm:text-[15px] text-[#163A3A]">
          <p className="font-bold text-[#006E5A] mb-1">الإجابة النموذجية:</p>
          <FormulaText
            text={data.modelAnswer ?? gradeResult?.modelAnswer ?? ''}
            dir={formulaTextDir}
          />
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// 15. reflectionRecall Tile (Recalls Lesson 1 Stance in Lesson 3 Closing)
// ---------------------------------------------------------------------------

export function ReflectionRecallTileView({
  data,
}: {
  data: ReflectionRecallTileData;
}) {
  const [savedText, setSavedText] = useState<string>('');
  const [draft, setDraft] = useState<string>('');
  const [loaded, setLoaded] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    let active = true;
    void getReflectionResponse(data.reflectionKey).then((val) => {
      if (!active) return;
      if (val) {
        setSavedText(val);
        setDraft(val);
      }
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, [data.reflectionKey]);

  const handleSave = async () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    try {
      const persisted = await saveReflectionResponse(data.reflectionKey, trimmed);
      if (persisted) {
        setSavedText(trimmed);
        setJustSaved(true);
      }
    } catch {
      // Storage errors must not leave the button claiming persistence.
    }
  };

  return (
    <section className="bg-white rounded-[12px] border border-[#009179]/40 border-r-4 border-r-[#009179] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4">
      <div className="space-y-1.5">
        <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
          مقارنة التعلّم — من بداية الوحدة إلى ختامها
        </span>
        <h3 className="text-xl font-bold text-[#163A3A]">
          <InlineFormulaText text={data.heading} />
        </h3>
        <p className="text-[15px] text-[#3B5A58]">
          <InlineFormulaText text={data.prompt} />
        </p>
      </div>

      {loaded && savedText ? (
        <div className="space-y-4">
          <div className="rounded-lg bg-[#E5F1EE]/60 border border-[#009179]/30 p-4 space-y-1.5">
            <p className="text-xs font-bold text-[#006E5A]">موقفك المحفوظ:</p>
            <p className="text-[16px] text-[#163A3A] leading-relaxed whitespace-pre-line">
              {savedText}
            </p>
          </div>

          {data.closingPrompt && (
            <div className="rounded-lg bg-[#F6FAF9] border border-[#E2ECE9] p-4 space-y-3">
              <p className="text-[15px] font-semibold text-[#163A3A]">
                <InlineFormulaText text={data.closingPrompt} />
              </p>
              <textarea
                id={`reflection-update-${data.reflectionKey}`}
                name={`reflectionUpdate-${data.reflectionKey}`}
                rows={2}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  setJustSaved(false);
                }}
                placeholder="حدّث موقفك بإضافة سبب علمي مما درسته..."
                aria-label="تحديث موقفك العلمي"
                className="w-full rounded-lg border border-[#E2ECE9] bg-white px-3.5 py-2.5 text-[15px] text-[#163A3A]"
              />
              <button
                type="button"
                disabled={!draft.trim()}
                onClick={handleSave}
                className="orchid-btn-secondary text-sm"
              >
                <Save className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
                <span>تحديث الموقف</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-lg bg-[#F6FAF9] border border-[#E2ECE9] p-4 space-y-3">
          <p className="text-[15px] text-[#3B5A58]">
            <InlineFormulaText text={data.emptyFallbackText} />
          </p>

          <textarea
            id={`reflection-initial-${data.reflectionKey}`}
            name={`reflectionInitial-${data.reflectionKey}`}
            rows={2}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setJustSaved(false);
            }}
            placeholder="اكتب موقفك الآن (لو اقترح عليك صديق تجربة التدخين، ماذا ستقول له؟)..."
            aria-label="كتابة موقفك الشخصي"
            className="w-full rounded-lg border border-[#E2ECE9] bg-white px-3.5 py-2.5 text-[15px] text-[#163A3A]"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={!draft.trim()}
              onClick={handleSave}
              className="orchid-btn-primary text-sm"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>حفظ موقفي الآن</span>
            </button>

            <Link
              href="/lesson/prep3-term1-science/sci-p3t1-u1-l1?section=sci-p3t1-u1-l1-s1"
              className="orchid-btn-secondary text-sm text-[#006E5A]"
            >
              <span>زيارة افتتاح الدرس الأول</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      {justSaved && (
        <p role="status" className="text-sm font-semibold text-[#006E5A]">
          تم حفظ تأملك بنجاح محليًا على جهازك.
        </p>
      )}
    </section>
  );
}
