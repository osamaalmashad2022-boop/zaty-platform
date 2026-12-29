'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Check,
  Layers,
  RotateCcw,
  RotateCw,
} from 'lucide-react';
import { InlineFormulaText } from '@/components/math/FormulaText';
import { getTextAlignClass, resolveTextDir } from '@/lib/bidi';
import { MindsmithLibrarySidebar } from '@/components/mindsmith/MindsmithLibrarySidebar';
import {
  getCourseProgressSummary,
  recordFlashcardReviewed,
} from '@/lib/storage/progress';
import type {
  CourseBundle,
  CourseManifest,
  CoursePack,
  FlashcardItem,
  FlashcardReviewState,
} from '@/types/curriculum';
import { buildUnitLessonMap, toArabicDigits } from './unitUtils';
import { useResolvedCourseBundle } from './useResolvedCourseBundle';

export interface ReviewClientProps {
  coursePack: CoursePack;
  flashcards: FlashcardItem[];
  initialUnitId?: string;
  courseBundles?: CourseBundle[];
  catalogCourses?: CourseManifest[];
}

function sortCardsByPriority(
  cards: FlashcardItem[],
  states: Record<string, FlashcardReviewState>,
): FlashcardItem[] {
  const priorityRank = (cardId: string): number => {
    const state = states[cardId];
    if (!state) return 1; // unseen
    if (state.status === 'review_again') return 0; // highest priority
    return 2; // known
  };

  return [...cards].sort((a, b) => {
    const ra = priorityRank(a.id);
    const rb = priorityRank(b.id);
    if (ra !== rb) return ra - rb;
    return a.id.localeCompare(b.id);
  });
}

export function ReviewClient({
  coursePack: defaultCoursePack,
  flashcards: defaultFlashcards,
  initialUnitId,
  courseBundles,
  catalogCourses,
}: ReviewClientProps) {
  const { activeBundle, selectCourse } = useResolvedCourseBundle(
    {
      coursePack: defaultCoursePack,
      flashcards: defaultFlashcards,
      examBank: [],
    },
    courseBundles,
    { catalogCourses, unitId: initialUnitId },
  );

  return (
    <ReviewClientContent
      key={activeBundle.coursePack.courseId}
      coursePack={activeBundle.coursePack}
      flashcards={activeBundle.flashcards}
      initialUnitId={initialUnitId}
      catalogCourses={catalogCourses}
      onSelectCourse={selectCourse}
    />
  );
}

function ReviewClientContent({
  coursePack,
  flashcards,
  initialUnitId,
  catalogCourses,
  onSelectCourse,
}: {
  coursePack: CoursePack;
  flashcards: FlashcardItem[];
  initialUnitId?: string;
  catalogCourses?: CourseManifest[];
  onSelectCourse: (courseId: string) => void;
}) {
  const searchParams = useSearchParams();
  const unitParam = initialUnitId ?? searchParams?.get('unit') ?? '';

  const units = coursePack.units;
  const unitLessonMap = useMemo(() => buildUnitLessonMap(units), [units]);
  const validUnitIds = useMemo(() => new Set(units.map((u) => u.id)), [units]);

  const [selectedUnitId, setSelectedUnitId] = useState<string>(() =>
    unitParam && units.some((u) => u.id === unitParam) ? unitParam : 'all',
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>('all');
  const [flashcardStates, setFlashcardStates] = useState<
    Record<string, FlashcardReviewState>
  >({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (unitParam && validUnitIds.has(unitParam)) {
      setSelectedUnitId(unitParam);
      setSelectedLessonId('all');
    }
  }, [unitParam, validUnitIds]);

  useEffect(() => {
    let active = true;
    void getCourseProgressSummary(coursePack)
      .then((summary) => {
        if (active) setFlashcardStates(summary.flashcardStates);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [coursePack]);

  const cardBelongsToUnit = useMemo(() => {
    return (card: FlashcardItem, unitId: string): boolean => {
      if (card.unitId === unitId) return true;
      return unitLessonMap.get(unitId)?.has(card.lessonId) ?? false;
    };
  }, [unitLessonMap]);

  const unitCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const unit of units) {
      counts.set(
        unit.id,
        flashcards.filter((c) => cardBelongsToUnit(c, unit.id)).length,
      );
    }
    return counts;
  }, [units, flashcards, cardBelongsToUnit]);

  const unitFilteredCards = useMemo(() => {
    if (selectedUnitId === 'all') return flashcards;
    return flashcards.filter((c) => cardBelongsToUnit(c, selectedUnitId));
  }, [flashcards, selectedUnitId, cardBelongsToUnit]);

  const visibleLessons = useMemo(() => {
    const targetUnits =
      selectedUnitId === 'all'
        ? units
        : units.filter((u) => u.id === selectedUnitId);
    return targetUnits.flatMap((unit) =>
      unit.lessons.map((lesson) => ({ unit, lesson })),
    );
  }, [units, selectedUnitId]);

  const lessonUnitNumberMap = useMemo(() => {
    const map = new Map<string, { unitNumber: number; lessonOrder: number }>();
    for (const unit of units) {
      for (const lesson of unit.lessons) {
        map.set(lesson.id, { unitNumber: unit.number, lessonOrder: lesson.order });
      }
    }
    return map;
  }, [units]);

  const orderedCards = useMemo(() => {
    const filtered =
      selectedLessonId === 'all'
        ? unitFilteredCards
        : unitFilteredCards.filter((c) => c.lessonId === selectedLessonId);

    return sortCardsByPriority(filtered, flashcardStates);
  }, [unitFilteredCards, selectedLessonId, flashcardStates]);

  useEffect(() => {
    setCurrentIndex(0);
    setFlipped(false);
  }, [selectedUnitId, selectedLessonId]);

  const safeIndex =
    orderedCards.length > 0 ? currentIndex % orderedCards.length : 0;
  const currentCard = orderedCards[safeIndex];
  const currentCardMeta = currentCard
    ? lessonUnitNumberMap.get(currentCard.lessonId)
    : undefined;

  const stats = useMemo(() => {
    let known = 0;
    let reviewAgain = 0;
    let unseen = 0;
    for (const c of orderedCards) {
      const s = flashcardStates[c.id];
      if (!s) unseen += 1;
      else if (s.status === 'known') known += 1;
      else reviewAgain += 1;
    }
    return { known, reviewAgain, unseen, total: orderedCards.length };
  }, [orderedCards, flashcardStates]);

  const handleSelectUnit = (unitId: string) => {
    setSelectedUnitId(unitId);
    setSelectedLessonId('all');
  };

  const handleReviewDecision = async (result: 'known' | 'review_again') => {
    if (!currentCard) return;

    await recordFlashcardReviewed(
      currentCard.lessonId,
      currentCard.sectionId ?? currentCard.lessonId,
      {
        cardId: currentCard.id,
        stationId: currentCard.sectionId ?? currentCard.lessonId,
        result,
      },
      undefined,
      undefined,
      currentCard.courseId,
    ).catch(() => undefined);

    const nextStates: Record<string, FlashcardReviewState> = {
      ...flashcardStates,
      [currentCard.id]: {
        cardId: currentCard.id,
        status: result,
        reviewCount: (flashcardStates[currentCard.id]?.reviewCount ?? 0) + 1,
        lastReviewedAt: Date.now(),
      },
    };
    setFlashcardStates(nextStates);

    setFlipped(false);
    if (orderedCards.length > 1) {
      const filteredPool =
        selectedLessonId === 'all'
          ? unitFilteredCards
          : unitFilteredCards.filter((c) => c.lessonId === selectedLessonId);
      const nextOrdered = sortCardsByPriority(filteredPool, nextStates);
      const firstUnseenIdx = nextOrdered.findIndex(
        (c) => c.id !== currentCard.id && !nextStates[c.id],
      );
      if (firstUnseenIdx >= 0) {
        setCurrentIndex(firstUnseenIdx);
      } else {
        const nextReviewAgainIdx = nextOrdered.findIndex(
          (c) => c.id !== currentCard.id && nextStates[c.id]?.status === 'review_again',
        );
        if (nextReviewAgainIdx >= 0) {
          setCurrentIndex(nextReviewAgainIdx);
        } else {
          const prevIdxInNext = nextOrdered.findIndex((c) => c.id === currentCard.id);
          setCurrentIndex(
            prevIdxInNext >= 0 ? (prevIdxInNext + 1) % nextOrdered.length : 0,
          );
        }
      }
    }
  };

  return (
    <MindsmithLibrarySidebar
      activeCourseId={coursePack.courseId}
      courses={catalogCourses}
      onSelectCourse={onSelectCourse}
      pageTitle="المراجعة بالبطاقات"
    >
      <div className="space-y-6">
        {/* Header */}
        <header className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>بطاقات المراجعة الذكية</span>
              </span>
              <h1 className="text-2xl sm:text-[30px] font-bold text-[#163A3A]">
                المراجعة بالبطاقات
              </h1>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className="px-3 py-1.5 rounded-lg bg-white border border-[#E2ECE9] text-[#B91C3C]">
                محتاج مراجعة: {stats.reviewAgain}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white border border-[#E2ECE9] text-[#3B5A58]">
                جديدة: {stats.unseen}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#E5F1EE] border border-[#009179]/30 text-[#006E5A]">
                مُتقَنة: {stats.known}
              </span>
            </div>
          </div>
          <p className="text-[15px] text-[#3B5A58]">
            تُرتّب البطاقات تلقائيًا لإعطاء الأولوية للمصطلحات والمعادلات التي تحتاج مراجعة إضافية، وتعمل ١٠٠٪ بدون إنترنت.
          </p>
        </header>

        {/* Unit Filter Pills */}
        {units.length > 0 && (
          <div
            role="group"
            aria-label="تصفية البطاقات حسب الوحدة"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              aria-pressed={selectedUnitId === 'all'}
              onClick={() => handleSelectUnit('all')}
              className={`min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                selectedUnitId === 'all'
                  ? 'bg-[#006E5A] text-white'
                  : 'bg-white border border-[#E2ECE9] text-[#3B5A58] hover:bg-[#E5F1EE]'
              }`}
            >
              كل الوحدات ({flashcards.length})
            </button>

            {units.map((unit) => {
              const active = selectedUnitId === unit.id;
              const count = unitCounts.get(unit.id) ?? 0;
              return (
                <button
                  key={unit.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectUnit(unit.id)}
                  className={`min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                    active
                      ? 'bg-[#006E5A] text-white'
                      : 'bg-white border border-[#E2ECE9] text-[#3B5A58] hover:bg-[#E5F1EE]'
                  }`}
                >
                  الوحدة {toArabicDigits(unit.number)} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Lesson Filter */}
        <div
          role="group"
          aria-label="تصفية البطاقات حسب الدرس"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedLessonId === 'all'}
            onClick={() => setSelectedLessonId('all')}
            className={`min-h-[42px] px-4 rounded-lg text-sm font-bold transition-colors ${
              selectedLessonId === 'all'
                ? 'bg-[#006E5A] text-white'
                : 'bg-white border border-[#E2ECE9] text-[#3B5A58] hover:bg-[#E5F1EE]'
            }`}
          >
            الكل ({unitFilteredCards.length})
          </button>

          {visibleLessons.map(({ unit, lesson }) => {
            const active = selectedLessonId === lesson.id;
            return (
              <button
                key={lesson.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedLessonId(lesson.id)}
                className={`min-h-[42px] px-3.5 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                  active
                    ? 'bg-[#006E5A] text-white'
                    : 'bg-white border border-[#E2ECE9] text-[#3B5A58] hover:bg-[#E5F1EE]'
                }`}
              >
                و{unit.number} · د{lesson.order}: {lesson.title}
              </button>
            );
          })}
        </div>

        {/* 3D Flip Card Stage */}
        {currentCard ? (
          <section className="max-w-2xl mx-auto space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#3B5A58]">
              <span>
                بطاقة {safeIndex + 1} من {orderedCards.length}
                {currentCardMeta
                  ? ` · الوحدة ${toArabicDigits(currentCardMeta.unitNumber)} · الدرس ${toArabicDigits(currentCardMeta.lessonOrder)}`
                  : ''}
              </span>
              {currentCard.sectionId && (
                <Link
                  href={`/lesson/${encodeURIComponent(coursePack.courseId)}/${encodeURIComponent(currentCard.lessonId)}?section=${encodeURIComponent(currentCard.sectionId)}`}
                  className="inline-flex items-center gap-1 text-[#006E5A] hover:underline"
                >
                  <span>راجع القسم في الدرس</span>
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>

            <div className="perspective-1000">
              <button
                type="button"
                onClick={() => setFlipped((prev) => !prev)}
                aria-pressed={flipped}
                aria-label={flipped ? 'إظهار المصطلح' : 'اقلب البطاقة لعرض التعريف'}
                className="w-full min-h-[260px] cursor-pointer rounded-[12px]"
              >
                <div
                  className={`relative w-full min-h-[260px] transition-transform duration-300 preserve-3d ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  {(() => {
                    const termArDir = resolveTextDir('auto', currentCard.termAr);
                    const termEnDir = resolveTextDir('auto', currentCard.termEn);
                    return (
                      <div className="absolute inset-0 backface-hidden bg-white rounded-[12px] border-2 border-[#009179]/35 shadow-sm p-6 sm:p-8 flex flex-col items-center justify-center gap-3 text-center">
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
                          اضغط لقلب البطاقة
                        </span>
                        <h2
                          dir={termArDir}
                          style={{ direction: termArDir, unicodeBidi: 'isolate' }}
                          className="text-xl sm:text-2xl font-bold text-[#163A3A]"
                        >
                          <InlineFormulaText text={currentCard.termAr} />
                        </h2>
                        <p
                          dir={termEnDir}
                          style={{ direction: termEnDir, unicodeBidi: 'isolate' }}
                          className="text-sm font-mono text-[#3B5A58]"
                        >
                          {currentCard.termEn}
                        </p>
                      </div>
                    );
                  })()}

                  {/* Back */}
                  {(() => {
                    const defDir = resolveTextDir('auto', currentCard.definition);
                    const exampleDir = resolveTextDir('auto', currentCard.example);
                    return (
                      <div
                        className={`absolute inset-0 backface-hidden rotate-y-180 bg-white rounded-[12px] border-2 border-[#006E5A] shadow-sm p-6 sm:p-8 flex flex-col justify-center gap-4 overflow-y-auto ${getTextAlignClass(defDir)}`}
                      >
                        <div
                          dir={defDir}
                          style={{ direction: defDir, unicodeBidi: 'isolate' }}
                          className={`text-[16px] sm:text-[17px] text-[#163A3A] leading-relaxed ${getTextAlignClass(defDir)}`}
                        >
                          <InlineFormulaText text={currentCard.definition} />
                        </div>
                        {currentCard.example && (
                          <div
                            dir="rtl"
                            className="rounded-lg bg-[#F6FAF9] border border-[#E2ECE9] p-3.5 text-sm text-[#3B5A58] text-right"
                          >
                            <span className="font-bold text-[#006E5A]">مثال / معادلة: </span>
                            <InlineFormulaText text={currentCard.example} dir={exampleDir} />
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleReviewDecision('review_again')}
                className="orchid-btn-secondary text-sm border-[#B91C3C]/35 text-[#B91C3C] hover:bg-[#FBEAEC]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>لسه محتاج مراجعة</span>
              </button>

              <button
                type="button"
                onClick={() => setFlipped((prev) => !prev)}
                className="orchid-btn-secondary text-sm"
              >
                <RotateCw className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
                <span>اقلب البطاقة</span>
              </button>

              <button
                type="button"
                onClick={() => handleReviewDecision('known')}
                className="orchid-btn-primary text-sm"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>فهمتها</span>
              </button>
            </div>
          </section>
        ) : (
          <div className="bg-white rounded-[12px] border border-[#E2ECE9] p-8 text-center text-sm text-[#3B5A58]">
            لا توجد بطاقات متاحة لهذا التصفية حاليًا.
          </div>
        )}
      </div>
    </MindsmithLibrarySidebar>
  );
}
