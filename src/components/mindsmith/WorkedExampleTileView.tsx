'use client';

import React from 'react';
import { BookOpenCheck, CheckCircle2, ShieldCheck } from 'lucide-react';
import { FormulaText, InlineFormulaText } from '@/components/math/FormulaText';
import { getTextAlignClass, resolveTextDir, resolveTileDir } from '@/lib/bidi';
import type { WorkedExampleTileData } from '@/types/curriculum';

const ARABIC_INDIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

function toArabicIndicNumber(n: number): string {
  return String(n).replace(/\d/g, (d) => ARABIC_INDIC_DIGITS[Number(d)] ?? d);
}

/**
 * Display-only stepped worked example tile for Math and language lessons.
 * Isolates mathematical expressions as LTR inside the RTL Arabic layout,
 * and renders prose formulas (formulaMode: 'prose' or natural-language text)
 * without KaTeX display-math wrapping.
 */
export function WorkedExampleTileView({ data }: { data: WorkedExampleTileData }) {
  const givenItems = data.given?.filter((item) => item.trim().length > 0) ?? [];
  const isAuto = data.dir === 'auto';
  const contentDir = resolveTileDir(data.dir, data.problem || data.title || data.finalAnswer);
  const contentAlign = getTextAlignClass(contentDir);
  const resolveFieldDir = (text: string) =>
    isAuto ? resolveTextDir('auto', text) : contentDir;
  const titleDir = resolveFieldDir(data.title ?? '');
  const problemDir = resolveFieldDir(data.problem);
  const finalAnswerDir = resolveFieldDir(data.finalAnswer);
  const checkNoteDir = resolveFieldDir(data.checkNote ?? '');
  const formulaTextDir = isAuto ? 'auto' : contentDir;

  return (
    <article
      dir="rtl"
      aria-label={data.title ?? 'مثال محلول خطوة بخطوة'}
      className="bg-white rounded-[12px] border border-[#E2ECE9] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
    >
      {/* Header */}
      <div className="px-5 py-3.5 bg-[#F6FAF9] border-b border-[#E2ECE9] flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A] text-xs font-bold shrink-0">
          <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
          <span>مثال محلول</span>
        </span>
        {data.title && (
          <h3
            dir={titleDir}
            className={`text-base sm:text-lg font-bold text-[#163A3A] leading-snug ${getTextAlignClass(titleDir)}`}
          >
            <InlineFormulaText text={data.title} />
          </h3>
        )}
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {/* Problem statement */}
        <div className="rounded-[10px] border border-[#009179]/30 bg-[#E5F1EE]/40 p-4 space-y-1.5">
          <p className="text-xs font-bold text-[#006E5A]">المسألة</p>
          <div
            dir={problemDir}
            className={`text-[16px] sm:text-[17px] font-semibold text-[#163A3A] leading-[1.8] ${getTextAlignClass(problemDir)}`}
          >
            <FormulaText text={data.problem} dir={isAuto ? problemDir : formulaTextDir} />
          </div>
        </div>

        {/* Optional given values */}
        {givenItems.length > 0 && (
          <div className="rounded-[10px] border border-[#E2ECE9] bg-[#F6FAF9] p-4 space-y-2">
            <p className="text-xs font-bold text-[#006E5A]">المعطيات</p>
            <ul
              dir={isAuto ? 'rtl' : contentDir}
              aria-label="المعطيات"
              className={`space-y-1.5 list-disc marker:text-[#009179] text-sm sm:text-[15px] text-[#3B5A58] ${
                isAuto
                  ? 'px-5'
                  : contentDir === 'ltr'
                    ? 'pl-5 text-left'
                    : 'pr-5 text-right'
              }`}
            >
              {givenItems.map((item, idx) => {
                const itemDir = resolveFieldDir(item);
                return (
                  <li
                    key={`given-${idx}`}
                    dir={itemDir}
                    className={`leading-[1.7] ${getTextAlignClass(itemDir)}`}
                  >
                    <InlineFormulaText text={item} />
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Solution steps */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-[#163A3A]">خطوات الحل</h4>
          <ol aria-label="خطوات الحل" className="space-y-3">
            {data.steps.map((step, index) => {
              const labelDir = resolveFieldDir(step.label);
              const justDir = resolveFieldDir(step.justification);
              const formulaText = step.formula?.trim() ?? '';
              const isNaturalProse =
                formulaText.length > 0 &&
                !formulaText.includes('$') &&
                !/[\\^_{}]/.test(formulaText) &&
                (/[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(formulaText) ||
                  /[\u0621-\u064A]/.test(formulaText));
              const renderAsProse =
                data.formulaMode === 'prose' ||
                (data.formulaMode !== 'math' && isNaturalProse);
              const formulaDir = renderAsProse
                ? isAuto
                  ? resolveTextDir('auto', formulaText)
                  : contentDir
                : 'ltr';

              return (
                <li
                  key={step.id}
                  className="rounded-[10px] border border-[#E2ECE9] bg-white p-4 flex items-start gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 rounded-full bg-[#006E5A] text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5"
                  >
                    {toArabicIndicNumber(index + 1)}
                  </span>

                  <div className="min-w-0 flex-1 space-y-2.5">
                    <p
                      dir={labelDir}
                      className={`font-bold text-[15px] sm:text-base text-[#163A3A] leading-snug ${getTextAlignClass(labelDir)}`}
                    >
                      <InlineFormulaText text={step.label} />
                    </p>

                    {formulaText.length > 0 && (
                      <div
                        data-testid="worked-example-formula"
                        dir={formulaDir}
                        style={{ direction: formulaDir, unicodeBidi: 'isolate' }}
                        className={`rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] px-4 py-2.5 text-[#163A3A] overflow-x-auto ${
                          renderAsProse
                            ? `${getTextAlignClass(formulaDir)} text-[15px] leading-[1.7]`
                            : 'text-center'
                        }`}
                      >
                        <FormulaText
                          text={
                            renderAsProse || formulaText.includes('$')
                              ? formulaText
                              : `$$${formulaText}$$`
                          }
                          dir={renderAsProse ? formulaDir : undefined}
                        />
                      </div>
                    )}

                    <p
                      dir={justDir}
                      className={`text-sm sm:text-[15px] text-[#3B5A58] leading-[1.7] ${
                        justDir === 'ltr'
                          ? 'pl-3 border-l-2 border-[#009179] text-left'
                          : 'pr-3 border-r-2 border-[#009179] text-right'
                      }`}
                    >
                      <InlineFormulaText text={step.justification} />
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Final answer badge */}
        <div
          data-testid="worked-example-final-answer"
          className="rounded-[10px] border-2 border-[#009179]/40 bg-[#E5F1EE] px-4 py-3.5 flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#006E5A] shrink-0">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            <span>الإجابة النهائية:</span>
          </span>
          <div
            dir={finalAnswerDir}
            className={`text-[16px] sm:text-lg font-bold text-[#163A3A] min-w-0 ${getTextAlignClass(finalAnswerDir)}`}
          >
            <FormulaText
              text={data.finalAnswer}
              dir={isAuto ? finalAnswerDir : formulaTextDir}
            />
          </div>
        </div>

        {/* Optional check / verification note */}
        {data.checkNote && data.checkNote.trim().length > 0 && (
          <div className="rounded-[10px] border border-[#E2ECE9] bg-[#F6FAF9] px-4 py-3 flex items-start gap-2.5">
            <ShieldCheck
              className="w-4 h-4 text-[#006E5A] shrink-0 mt-1"
              aria-hidden="true"
            />
            <div
              dir={checkNoteDir}
              className={`space-y-0.5 text-sm text-[#3B5A58] leading-[1.7] min-w-0 ${
                isAuto ? getTextAlignClass(checkNoteDir) : contentAlign
              }`}
            >
              <span className="font-bold text-[#006E5A]">التحقق من الحل: </span>
              <InlineFormulaText
                text={data.checkNote}
                dir={isAuto ? checkNoteDir : formulaTextDir}
              />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
