'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { InlineFormulaText } from '@/components/math/FormulaText';
import { getTextAlignClass, resolveTileDir } from '@/lib/bidi';
import { MindsmithLibrarySidebar } from '@/components/mindsmith/MindsmithLibrarySidebar';
import { shuffleOptionsDeterministically } from '@/lib/quiz/shuffle';
import { recordQuizSubmitted } from '@/lib/storage/progress';
import type {
  CourseBundle,
  CourseManifest,
  CoursePack,
  ExamQuestion,
} from '@/types/curriculum';
import {
  buildUnitLessonMap,
  getArabicUnitOrdinal,
  getArabicUnitsCountPhrase,
  toArabicDigits,
} from './unitUtils';
import { useResolvedCourseBundle } from './useResolvedCourseBundle';

export interface ExamClientProps {
  coursePack: CoursePack;
  examBank: ExamQuestion[];
  initialUnitId?: string;
  courseBundles?: CourseBundle[];
  catalogCourses?: CourseManifest[];
}

type McqAnswers = Record<string, string[]>;
type MatchingAnswers = Record<string, Record<string, string>>;
type SortingAnswers = Record<string, Record<string, string>>;

function evaluateExamQuestion(
  q: ExamQuestion,
  mcqAns: McqAnswers,
  matchAns: MatchingAnswers,
  sortAns: SortingAnswers,
): boolean {
  if (q.kind === 'mcq') {
    const selected = mcqAns[q.id] ?? [];
    const correctIds = q.options.filter((o) => o.isCorrect).map((o) => o.id);
    return (
      selected.length === correctIds.length &&
      selected.every((id) => correctIds.includes(id))
    );
  }
  if (q.kind === 'matching') {
    const chosen = matchAns[q.id] ?? {};
    return q.pairs.every((p) => chosen[p.id] === p.id);
  }
  const chosen = sortAns[q.id] ?? {};
  return q.items.every((it) => chosen[it.id] === it.bucketId);
}

export function ExamClient({
  coursePack: defaultCoursePack,
  examBank: defaultExamBank,
  initialUnitId,
  courseBundles,
  catalogCourses,
}: ExamClientProps) {
  const { activeBundle, selectCourse } = useResolvedCourseBundle(
    {
      coursePack: defaultCoursePack,
      flashcards: [],
      examBank: defaultExamBank,
    },
    courseBundles,
    { catalogCourses, unitId: initialUnitId },
  );

  return (
    <ExamClientContent
      key={activeBundle.coursePack.courseId}
      coursePack={activeBundle.coursePack}
      examBank={activeBundle.examBank}
      initialUnitId={initialUnitId}
      catalogCourses={catalogCourses}
      onSelectCourse={selectCourse}
    />
  );
}

function ExamClientContent({
  coursePack,
  examBank,
  initialUnitId,
  catalogCourses,
  onSelectCourse,
}: {
  coursePack: CoursePack;
  examBank: ExamQuestion[];
  initialUnitId?: string;
  catalogCourses?: CourseManifest[];
  onSelectCourse: (courseId: string) => void;
}) {
  const searchParams = useSearchParams();
  const unitParam = initialUnitId ?? searchParams?.get('unit') ?? '';

  const units = coursePack.units;
  const unitLessonMap = useMemo(() => buildUnitLessonMap(units), [units]);
  const validUnitIds = useMemo(() => new Set(units.map((u) => u.id)), [units]);

  const [selectedScope, setSelectedScope] = useState<string>(() =>
    unitParam && units.some((u) => u.id === unitParam) ? unitParam : 'all',
  );
  const [mcqAnswers, setMcqAnswers] = useState<McqAnswers>({});
  const [matchingAnswers, setMatchingAnswers] = useState<MatchingAnswers>({});
  const [activeMatchLeft, setActiveMatchLeft] = useState<Record<string, string>>({});
  const [sortingAnswers, setSortingAnswers] = useState<SortingAnswers>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (unitParam && validUnitIds.has(unitParam)) {
      setSelectedScope(unitParam);
      setMcqAnswers({});
      setMatchingAnswers({});
      setActiveMatchLeft({});
      setSortingAnswers({});
      setSubmitted(false);
    }
  }, [unitParam, validUnitIds]);

  const allUnitsTitle =
    units.length === 2 ? 'الاختبار الشامل للوحدتين' : 'الاختبار الشامل للمنهج';

  const scopeOptions = useMemo(() => {
    const options: Array<{ id: string; label: string; count: number }> = [];
    if (units.length > 1) {
      options.push({
        id: 'all',
        label: allUnitsTitle,
        count: examBank.length,
      });
    }
    for (const unit of units) {
      const lessonIds = unitLessonMap.get(unit.id);
      const count = lessonIds
        ? examBank.filter((q) => lessonIds.has(q.lessonId)).length
        : 0;
      options.push({
        id: unit.id,
        label: `اختبار الوحدة ${getArabicUnitOrdinal(unit.number)}`,
        count,
      });
    }
    if (options.length === 0) {
      options.push({
        id: 'all',
        label: 'الاختبار الشامل',
        count: examBank.length,
      });
    }
    return options;
  }, [units, unitLessonMap, examBank, allUnitsTitle]);

  const activeUnit = useMemo(() => {
    if (selectedScope === 'all') {
      return units.length === 1 ? units[0] : undefined;
    }
    return units.find((u) => u.id === selectedScope);
  }, [selectedScope, units]);

  const scopedQuestions = useMemo(() => {
    if (selectedScope === 'all') return examBank;
    const lessonIds = unitLessonMap.get(selectedScope);
    if (!lessonIds) return examBank;
    return examBank.filter((q) => lessonIds.has(q.lessonId));
  }, [selectedScope, examBank, unitLessonMap]);

  const preparedBank = useMemo(() => {
    return scopedQuestions.map((q) => {
      if (q.kind === 'mcq') {
        return {
          ...q,
          options: shuffleOptionsDeterministically(q.id, q.options),
        };
      }
      if (q.kind === 'matching') {
        return {
          ...q,
          shuffledRight: shuffleOptionsDeterministically(
            `${q.id}:right`,
            q.pairs.map((p) => ({ id: p.id, right: p.right })),
          ),
        };
      }
      return {
        ...q,
        shuffledItems: shuffleOptionsDeterministically(q.id, q.items),
      };
    });
  }, [scopedQuestions]);

  const answeredCount = useMemo(() => {
    return preparedBank.filter((q) => {
      if (q.kind === 'mcq') {
        return (mcqAnswers[q.id]?.length ?? 0) > 0;
      }
      if (q.kind === 'matching') {
        const chosen = matchingAnswers[q.id] ?? {};
        return q.pairs.every((p) => Boolean(chosen[p.id]));
      }
      const chosen = sortingAnswers[q.id] ?? {};
      return q.items.every((it) => Boolean(chosen[it.id]));
    }).length;
  }, [preparedBank, mcqAnswers, matchingAnswers, sortingAnswers]);

  const results = useMemo(() => {
    if (!submitted) return null;
    let score = 0;
    const byId: Record<string, boolean> = {};
    const wrongIds: string[] = [];
    const wrongLessonIds = new Set<string>();

    for (const q of scopedQuestions) {
      const ok = evaluateExamQuestion(q, mcqAnswers, matchingAnswers, sortingAnswers);
      byId[q.id] = ok;
      if (ok) {
        score += 1;
      } else {
        wrongIds.push(q.id);
        wrongLessonIds.add(q.lessonId);
      }
    }

    const total = scopedQuestions.length;
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

    return {
      score,
      total,
      percentage,
      byId,
      wrongIds,
      wrongLessonIds: Array.from(wrongLessonIds),
    };
  }, [submitted, scopedQuestions, mcqAnswers, matchingAnswers, sortingAnswers]);

  const handleSelectScope = (nextScope: string) => {
    if (nextScope === selectedScope) return;
    setSelectedScope(nextScope);
    setMcqAnswers({});
    setMatchingAnswers({});
    setActiveMatchLeft({});
    setSortingAnswers({});
    setSubmitted(false);
  };

  const handleSubmitExam = async () => {
    if (scopedQuestions.length === 0) return;
    setSubmitted(true);
    let score = 0;
    const wrongQuestionIds: string[] = [];
    const wrongMicroLessonIds = new Set<string>();

    for (const q of scopedQuestions) {
      const ok = evaluateExamQuestion(q, mcqAnswers, matchingAnswers, sortingAnswers);
      if (ok) {
        score += 1;
      } else {
        wrongQuestionIds.push(q.id);
        wrongMicroLessonIds.add(q.lessonId);
      }
    }

    const total = scopedQuestions.length;
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

    // Must satisfy SAFE_CURRICULUM_ID_RE (/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/)
    const scopeUnitId =
      selectedScope === 'all'
        ? units.length > 1
          ? `${coursePack.courseId}-all`
          : (units[0]?.id ?? 'sci-p3t1-u1')
        : selectedScope;

    await recordQuizSubmitted(
      scopeUnitId,
      scopeUnitId,
      {
        mode: 'exam',
        stationId: scopeUnitId,
        score,
        total,
        percentage,
        wrongQuestionIds,
        wrongMicroLessonIds: Array.from(wrongMicroLessonIds),
      },
      undefined,
      undefined,
      coursePack.courseId,
    ).catch(() => undefined);

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReset = () => {
    setMcqAnswers({});
    setMatchingAnswers({});
    setActiveMatchLeft({});
    setSortingAnswers({});
    setSubmitted(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const headingTitle = activeUnit
    ? `اختبار الوحدة ${getArabicUnitOrdinal(activeUnit.number)} الشامل`
    : allUnitsTitle;

  const headingDescription = activeUnit
    ? `يغطي دروس الوحدة ${getArabicUnitOrdinal(activeUnit.number)} (${scopedQuestions.length} سؤالًا موضوعيًا متنوعًا: اختيار من متعدد، مطابقة، وتصنيف) مع تصحيح فوري وروابط مباشرة لأقسام المراجعة.`
    : `يغطي جميع دروس ${getArabicUnitsCountPhrase(units.length, 'genitive')} (${scopedQuestions.length} سؤالًا موضوعيًا متنوعًا: اختيار من متعدد، مطابقة، وتصنيف) مع تصحيح فوري وروابط مباشرة لأقسام المراجعة.`;

  return (
    <MindsmithLibrarySidebar
      activeCourseId={coursePack.courseId}
      courses={catalogCourses}
      onSelectCourse={onSelectCourse}
      pageTitle={headingTitle}
    >
      <div className="space-y-6">
        <header className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
            <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>اختبار موضوعي شامل — يعمل بدون إنترنت</span>
          </span>
          <h1 className="text-2xl sm:text-[30px] font-bold text-[#163A3A]">
            {headingTitle}
          </h1>
          <p className="text-[15px] text-[#3B5A58]">{headingDescription}</p>
        </header>

        {/* Unit / Scope Selector Pills */}
        <div
          role="group"
          aria-label="نطاق الاختبار"
          className="flex flex-wrap gap-2"
        >
          {scopeOptions.map((opt) => {
            const isSingleUnitOnly = units.length === 1 && selectedScope === 'all' && opt.id === units[0]?.id;
            const active = selectedScope === opt.id || isSingleUnitOnly;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectScope(opt.id)}
                className={`min-h-[42px] px-4 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                  active
                    ? 'bg-[#006E5A] text-white shadow-xs'
                    : 'bg-white border border-[#E2ECE9] text-[#3B5A58] hover:bg-[#E5F1EE] hover:text-[#163A3A]'
                }`}
              >
                {opt.label} ({toArabicDigits(opt.count)})
              </button>
            );
          })}
        </div>

        {/* Score Summary Banner */}
        {submitted && results && (
          <section
            role="status"
            className="bg-white rounded-[12px] border-2 border-[#009179] p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <p className="text-xs font-bold text-[#006E5A]">نتيجة التقييم الفوري</p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#163A3A]">
                حصلت على {results.score} من {results.total} ({results.percentage}٪)
              </h2>
              <p className="text-sm text-[#3B5A58]">
                {results.wrongIds.length === 0
                  ? activeUnit
                    ? `أداء متميز يا متعلم! أتقنت جميع مفاهيم الوحدة ${getArabicUnitOrdinal(activeUnit.number)} ومعادلاتها.`
                    : `أداء متميز يا متعلم! أتقنت جميع مفاهيم ${getArabicUnitsCountPhrase(units.length, 'genitive')} بنجاح.`
                  : `لديك ${results.wrongIds.length} سؤالًا يحتاج إلى مراجعة؛ اضغط على «راجع القسم في الدرس» أسفل كل سؤال للتثبيت.`}
              </p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="orchid-btn-secondary text-sm shrink-0"
            >
              <RotateCcw className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
              <span>إعادة الاختبار</span>
            </button>
          </section>
        )}

        {/* Questions Stack */}
        {preparedBank.length === 0 ? (
          <div className="bg-white rounded-[12px] border border-[#E2ECE9] p-8 text-center text-sm text-[#3B5A58]">
            لا توجد أسئلة متاحة لهذا النطاق حاليًا.
          </div>
        ) : (
          <div className="space-y-5">
            {preparedBank.map((q, qIdx) => {
              const isCorrect = results?.byId[q.id];
              const sectionHref = `/lesson/${encodeURIComponent(coursePack.courseId)}/${encodeURIComponent(q.lessonId)}?section=${encodeURIComponent(q.sectionId)}`;
              const qDir = resolveTileDir(
                q.dir,
                q.kind === 'mcq' ? q.question : q.prompt,
              );
              const qAlign = getTextAlignClass(qDir);

              return (
                <article
                  key={q.id}
                  dir="rtl"
                  className={`bg-white rounded-[12px] border p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4 ${
                    submitted
                      ? isCorrect
                        ? 'border-[#009179]'
                        : 'border-[#B91C3C]/60'
                      : 'border-[#E2ECE9]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
                      سؤال {qIdx + 1} من {preparedBank.length}
                    </span>
                    {q.sourceTag && (
                      <span className="text-xs text-[#3B5A58]">{q.sourceTag}</span>
                    )}
                  </div>

                  {q.kind === 'mcq' && (
                    <>
                      <h2
                        dir={qDir}
                        className={`text-lg font-bold text-[#163A3A] leading-snug ${qAlign}`}
                      >
                        <InlineFormulaText text={q.question} />
                      </h2>
                      <div className="space-y-2">
                        {q.options.map((opt) => {
                          const selected = (mcqAnswers[q.id] ?? []).includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              dir={qDir}
                              disabled={submitted}
                              onClick={() => {
                                setMcqAnswers((prev) => {
                                  if (q.multiple) {
                                    const curr = prev[q.id] ?? [];
                                    return {
                                      ...prev,
                                      [q.id]: curr.includes(opt.id)
                                        ? curr.filter((x) => x !== opt.id)
                                        : [...curr, opt.id],
                                    };
                                  }
                                  return { ...prev, [q.id]: [opt.id] };
                                });
                              }}
                              aria-pressed={selected}
                              className={`w-full min-h-[46px] rounded-lg border px-4 py-3 flex items-center justify-between gap-3 transition-colors ${qAlign} ${
                                submitted && opt.isCorrect
                                  ? 'bg-[#E5F1EE] border-[#009179] text-[#163A3A]'
                                  : submitted && selected && !opt.isCorrect
                                    ? 'bg-[#FBEAEC] border-[#B91C3C] text-[#B91C3C]'
                                    : selected
                                      ? 'bg-[#E5F1EE]/60 border-2 border-[#006E5A] text-[#163A3A]'
                                      : 'bg-[#F6FAF9]/60 border-[#E2ECE9] text-[#163A3A] hover:bg-[#E5F1EE]/30'
                              }`}
                            >
                              <span className="text-[15px] font-medium">
                                <InlineFormulaText text={opt.text} />
                              </span>
                              {submitted && opt.isCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-[#006E5A] shrink-0" aria-hidden="true" />
                              )}
                              {submitted && selected && !opt.isCorrect && (
                                <XCircle className="w-4 h-4 text-[#B91C3C] shrink-0" aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {q.kind === 'matching' && (
                    <>
                      <h2
                        dir={qDir}
                        className={`text-lg font-bold text-[#163A3A] leading-snug ${qAlign}`}
                      >
                        <InlineFormulaText text={q.prompt} />
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="space-y-2">
                          {q.pairs.map((pair, idx) => {
                            const currentLeft =
                              activeMatchLeft[q.id] ?? q.pairs[0]?.id;
                            const isSelected = !submitted && currentLeft === pair.id;
                            const chosenRightId = matchingAnswers[q.id]?.[pair.id];
                            const chosenRightText = q.shuffledRight.find(
                              (r) => r.id === chosenRightId,
                            )?.right;

                            return (
                              <button
                                key={pair.id}
                                type="button"
                                dir={qDir}
                                disabled={submitted}
                                onClick={() =>
                                  setActiveMatchLeft((prev) => ({
                                    ...prev,
                                    [q.id]: pair.id,
                                  }))
                                }
                                className={`w-full rounded-lg border p-3 transition-colors space-y-1 ${qAlign} ${
                                  submitted && chosenRightId === pair.id
                                    ? 'bg-[#E5F1EE] border-[#009179]'
                                    : submitted && chosenRightId !== pair.id
                                      ? 'bg-[#FBEAEC] border-[#B91C3C]'
                                      : isSelected
                                        ? 'bg-[#E5F1EE]/60 border-2 border-[#006E5A]'
                                        : 'bg-[#F6FAF9]/60 border-[#E2ECE9]'
                                }`}
                              >
                                <p className="text-sm font-bold text-[#163A3A]">
                                  {idx + 1}. <InlineFormulaText text={pair.left} />
                                </p>
                                {chosenRightText && (
                                  <p className="text-xs font-semibold text-[#006E5A] bg-white rounded px-2 py-1 border border-[#E2ECE9]">
                                    {qDir === 'ltr' ? '→ ' : '← '}
                                    <InlineFormulaText text={chosenRightText} />
                                  </p>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        <div className="space-y-2">
                          {q.shuffledRight.map((choice) => {
                            const currentMap = matchingAnswers[q.id] ?? {};
                            const ownerEntry = Object.entries(currentMap).find(
                              ([, rId]) => rId === choice.id,
                            );
                            const ownerIdx = ownerEntry
                              ? q.pairs.findIndex((p) => p.id === ownerEntry[0]) + 1
                              : null;

                            return (
                              <button
                                key={choice.id}
                                type="button"
                                dir={qDir}
                                disabled={submitted}
                                onClick={() => {
                                  const currentLeft =
                                    activeMatchLeft[q.id] ??
                                    q.pairs.find((p) => !currentMap[p.id])?.id ??
                                    q.pairs[0]?.id;
                                  if (!currentLeft) return;

                                  const nextMap = { ...currentMap };
                                  for (const [k, v] of Object.entries(nextMap)) {
                                    if (v === choice.id) delete nextMap[k];
                                  }
                                  nextMap[currentLeft] = choice.id;

                                  setMatchingAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: nextMap,
                                  }));

                                  const nextLeft = q.pairs.find(
                                    (p) => p.id !== currentLeft && !nextMap[p.id],
                                  );
                                  if (nextLeft) {
                                    setActiveMatchLeft((prev) => ({
                                      ...prev,
                                      [q.id]: nextLeft.id,
                                    }));
                                  }
                                }}
                                className={`w-full min-h-[46px] rounded-lg border p-3 flex items-center justify-between gap-2 transition-colors ${qAlign} ${
                                  ownerIdx
                                    ? 'bg-[#E5F1EE] border-[#009179] text-[#163A3A]'
                                    : 'bg-white border-[#E2ECE9] text-[#3B5A58] hover:bg-[#F6FAF9]'
                                }`}
                              >
                                <span className="text-sm font-medium">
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
                    </>
                  )}

                  {q.kind === 'sorting' && (
                    <>
                      <h2
                        dir={qDir}
                        className={`text-lg font-bold text-[#163A3A] leading-snug ${qAlign}`}
                      >
                        <InlineFormulaText text={q.prompt} />
                      </h2>
                      <div className="space-y-2">
                        {q.shuffledItems.map((item) => {
                          const chosenBucket = sortingAnswers[q.id]?.[item.id];
                          return (
                            <div
                              key={item.id}
                              className={`rounded-lg border p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                                submitted && chosenBucket === item.bucketId
                                  ? 'bg-[#E5F1EE]/60 border-[#009179]'
                                  : submitted && chosenBucket !== item.bucketId
                                    ? 'bg-[#FBEAEC]/60 border-[#B91C3C]'
                                    : 'bg-[#F6FAF9]/50 border-[#E2ECE9]'
                              }`}
                            >
                              <span
                                dir={qDir}
                                className={`text-sm font-semibold text-[#163A3A] ${qAlign}`}
                              >
                                <InlineFormulaText text={item.text} />
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {q.buckets.map((bucket) => {
                                  const isChosen = chosenBucket === bucket.id;
                                  return (
                                    <button
                                      key={`${item.id}-${bucket.id}`}
                                      type="button"
                                      dir={qDir}
                                      disabled={submitted}
                                      onClick={() =>
                                        setSortingAnswers((prev) => ({
                                          ...prev,
                                          [q.id]: {
                                            ...(prev[q.id] ?? {}),
                                            [item.id]: bucket.id,
                                          },
                                        }))
                                      }
                                      className={`min-h-[38px] px-3 py-1 rounded-md text-xs font-bold transition-colors ${
                                        isChosen
                                          ? 'bg-[#006E5A] text-white'
                                          : 'bg-white border border-[#E2ECE9] text-[#3B5A58] hover:bg-[#E5F1EE]'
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
                    </>
                  )}

                  {/* Diagnostic Feedback & Direct Section Link after Submission */}
                  {submitted && (
                    <div
                      className={`rounded-lg border p-4 space-y-2 text-sm ${
                        isCorrect
                          ? 'bg-[#E5F1EE]/60 border-[#009179] text-[#163A3A]'
                          : 'bg-[#FBEAEC]/60 border-[#B91C3C]/40 text-[#163A3A]'
                      }`}
                    >
                      <p className="font-bold">
                        {isCorrect ? 'إجابة صحيحة' : 'تحتاج لمراجعة'}
                      </p>
                      <p className="leading-relaxed">
                        <InlineFormulaText text={q.explanation} />
                      </p>
                      {!isCorrect && (
                        <div className="pt-1">
                          <Link
                            href={sectionHref}
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#006E5A] hover:underline"
                          >
                            <span>راجع القسم في الدرس</span>
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Submit Bar */}
        {!submitted && preparedBank.length > 0 && (
          <div className="sticky bottom-4 z-10 bg-white/95 backdrop-blur rounded-[12px] border border-[#E2ECE9] px-4 py-3.5 shadow-md flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-semibold text-[#163A3A]">
              أجبت عن {answeredCount} من {preparedBank.length} سؤالًا
            </span>
            <button
              type="button"
              disabled={answeredCount === 0}
              onClick={handleSubmitExam}
              className="orchid-btn-primary text-sm"
            >
              تصحيح الاختبار الفوري
            </button>
          </div>
        )}
      </div>
    </MindsmithLibrarySidebar>
  );
}
