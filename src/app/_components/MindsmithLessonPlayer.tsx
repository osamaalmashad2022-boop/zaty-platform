'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  Menu,
  PanelRightClose,
  PanelRightOpen,
  Search,
  X,
} from 'lucide-react';
import { LessonTileRenderer } from '@/components/mindsmith/LessonTileRenderer';
import { SectionProgressRing } from '@/components/mindsmith/SectionProgressRing';
import type { TileAttemptHandler } from '@/components/mindsmith/InteractiveTiles';
import {
  getCourseProgressSummary,
  recordLessonCompleted,
  recordSectionViewed,
  recordTileAttempt,
  syncLessonCache,
} from '@/lib/storage/progress';
import type {
  CoursePack,
  CourseProgressSummary,
  LessonPack,
} from '@/types/curriculum';
import { buildCourseScopedHref, getArabicUnitOrdinal } from './unitUtils';

export interface MindsmithLessonPlayerProps {
  coursePack: CoursePack;
  lesson: LessonPack;
}

/**
 * Mindsmith Model A Standalone Distraction-Free Lesson Player:
 * - No app header, no mobile bottom nav, no XP/streaks/badges
 * - Collapsible right RTL section sidebar with open navigation (zero locking) & SVG progress rings
 * - Centered max-w-[900px] reading canvas with LessonTile stack & Prev/Continue footer
 */
export function MindsmithLessonPlayer({
  coursePack,
  lesson,
}: MindsmithLessonPlayerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedSectionId = searchParams.get('section');

  const [activeSectionId, setActiveSectionId] = useState<string>(() => {
    if (
      requestedSectionId &&
      lesson.sections.some((s) => s.id === requestedSectionId)
    ) {
      return requestedSectionId;
    }
    return lesson.sections[0]?.id ?? '';
  });

  const [sectionSearch, setSectionSearch] = useState('');
  const [desktopSidebarCollapsed, setDesktopSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [summary, setSummary] = useState<CourseProgressSummary | null>(null);
  const [lessonCompletedBanner, setLessonCompletedBanner] = useState(false);

  // Sync URL ?section= when query parameter changes
  useEffect(() => {
    if (
      requestedSectionId &&
      lesson.sections.some((s) => s.id === requestedSectionId)
    ) {
      setActiveSectionId(requestedSectionId);
    }
  }, [requestedSectionId, lesson.sections]);

  // Cache lesson pack locally for offline resilience
  useEffect(() => {
    void syncLessonCache(lesson, undefined, coursePack.courseId).catch(() => undefined);
  }, [lesson, coursePack.courseId]);

  const refreshSummary = useCallback(async () => {
    try {
      const next = await getCourseProgressSummary(coursePack);
      setSummary(next);
    } catch {
      // Ignore storage read failures
    }
  }, [coursePack]);

  const activeIndex = Math.max(
    0,
    lesson.sections.findIndex((s) => s.id === activeSectionId),
  );
  const activeSection = lesson.sections[activeIndex] ?? lesson.sections[0];

  // Record section view whenever activeSection changes
  useEffect(() => {
    if (!activeSection) return;
    let active = true;
    void recordSectionViewed(
      coursePack.courseId,
      lesson.id,
      activeSection.id,
      activeIndex,
      lesson.sections.length,
    )
      .then(() => {
        if (active) return refreshSummary();
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, [
    activeSection,
    activeIndex,
    coursePack.courseId,
    lesson.id,
    lesson.sections.length,
    refreshSummary,
  ]);

  // Close mobile drawer on Esc
  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileDrawerOpen]);

  const handleSelectSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    setMobileDrawerOpen(false);
    setLessonCompletedBanner(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    const url = `/lesson/${encodeURIComponent(coursePack.courseId)}/${encodeURIComponent(lesson.id)}?section=${encodeURIComponent(sectionId)}`;
    router.replace(url, { scroll: false });
  };

  const handleTileAttempt: TileAttemptHandler = useCallback(
    (tileId, tileType, isCorrect, attemptNumber, errorKind) => {
      if (!activeSection) return;
      void recordTileAttempt(
        coursePack.courseId,
        lesson.id,
        activeSection.id,
        tileId,
        tileType,
        isCorrect,
        attemptNumber,
        errorKind,
      )
        .then(() => refreshSummary())
        .catch(() => undefined);
    },
    [activeSection, coursePack.courseId, lesson.id, refreshSummary],
  );

  const handlePrev = () => {
    if (activeIndex > 0) {
      handleSelectSection(lesson.sections[activeIndex - 1].id);
    }
  };

  const handleContinue = async () => {
    if (activeIndex < lesson.sections.length - 1) {
      handleSelectSection(lesson.sections[activeIndex + 1].id);
      return;
    }

    // Final section of lesson -> mark lesson completed without locking
    await recordLessonCompleted(
      lesson.id,
      lesson.id,
      {},
      undefined,
      undefined,
      coursePack.courseId,
    ).catch(() => undefined);
    await refreshSummary();
    setLessonCompletedBanner(true);

    if (lesson.nextLessonId) {
      router.push(
        `/lesson/${encodeURIComponent(coursePack.courseId)}/${encodeURIComponent(lesson.nextLessonId)}`,
      );
    }
  };

  const lessonProgress = summary?.lessons[lesson.id];
  const lessonPercent = lessonProgress?.percent ?? 0;

  const filteredSections = useMemo(() => {
    const q = sectionSearch.trim().toLowerCase();
    if (!q) return lesson.sections;
    return lesson.sections.filter((s) => s.title.toLowerCase().includes(q));
  }, [lesson.sections, sectionSearch]);

  const isLastSection = activeIndex >= lesson.sections.length - 1;
  const currentUnitIndex = coursePack.units.findIndex(
    (u) => u.id === lesson.unitId || u.lessons.some((l) => l.id === lesson.id),
  );
  const currentUnit =
    currentUnitIndex >= 0 ? coursePack.units[currentUnitIndex] : coursePack.units[0];
  const nextUnit =
    currentUnitIndex >= 0 ? coursePack.units[currentUnitIndex + 1] : undefined;
  const nextUnitFirstLesson = nextUnit?.lessons[0];
  const currentUnitNumber = currentUnit?.number ?? 1;
  const currentUnitId = currentUnit?.id ?? lesson.unitId;

  const sidebarTreeContent = (
    <div className="flex flex-col h-full bg-white border-l border-[#E2ECE9]">
      {/* Back to Library & Collapse */}
      <div className="px-4 py-3.5 border-b border-[#E2ECE9] flex items-center justify-between gap-2">
        <Link
          href={buildCourseScopedHref('/', coursePack.courseId)}
          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-bold text-[#006E5A] hover:text-[#163A3A] transition-colors"
        >
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>العودة للمكتبة</span>
        </Link>

        <button
          type="button"
          onClick={() => setDesktopSidebarCollapsed(true)}
          aria-label="طي فهرس الدرس"
          className="hidden lg:inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#3B5A58] hover:bg-[#E5F1EE] hover:text-[#163A3A]"
        >
          <PanelRightClose className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setMobileDrawerOpen(false)}
          aria-label="إغلاق فهرس الدرس"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#3B5A58] hover:bg-[#E5F1EE]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Lesson Title & Overall % Bar */}
      <div className="px-4 py-4 border-b border-[#E2ECE9] space-y-2.5 bg-[#F6FAF9]/60">
        <p className="text-xs font-bold text-[#006E5A]">
          الوحدة {currentUnitNumber} · الدرس {lesson.order} · {lesson.durationMin} دقيقة
        </p>
        <h2 className="text-base font-bold text-[#163A3A] leading-snug">
          {lesson.title}
        </h2>
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#3B5A58]">نسبة التقدم</span>
            <span className="text-[#006E5A]">{lessonPercent}٪ مكتمل</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#E5F1EE] overflow-hidden">
            <div
              className="h-full bg-[#009179] rounded-full transition-all duration-300"
              style={{ width: `${lessonPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Section Filter */}
      <div className="px-3 pt-3 pb-2">
        <div className="relative">
          <Search
            className="w-3.5 h-3.5 text-[#3B5A58] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="lesson-section-search"
            name="sectionSearch"
            type="search"
            value={sectionSearch}
            onChange={(e) => setSectionSearch(e.target.value)}
            placeholder="ابحث في أقسام الدرس..."
            aria-label="ابحث في أقسام الدرس"
            className="w-full min-h-[40px] pr-8 pl-3 rounded-lg border border-[#E2ECE9] bg-white text-xs sm:text-sm text-[#163A3A] placeholder:text-[#3B5A58]/70"
          />
        </div>
      </div>

      {/* Open-Navigation Section Tree (Zero Locking) */}
      <nav aria-label="أقسام الدرس" className="flex-1 overflow-y-auto px-3 py-2">
        <ul className="space-y-1">
          {filteredSections.map((section) => {
            const realIndex = lesson.sections.findIndex((s) => s.id === section.id);
            const isActive = section.id === activeSection?.id;
            const secPct = lessonProgress?.sections[section.id]?.percent ?? 0;

            return (
              <li key={section.id}>
                <button
                  type="button"
                  onClick={() => handleSelectSection(section.id)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`w-full min-h-[46px] px-3 py-2 rounded-lg text-right flex items-center justify-between gap-2.5 transition-colors ${
                    isActive
                      ? 'bg-[#E5F1EE] text-[#163A3A] font-bold border border-[#009179]/35'
                      : 'text-[#3B5A58] hover:bg-[#F6FAF9] hover:text-[#163A3A]'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-bold text-[#006E5A] shrink-0">
                      {realIndex + 1}.
                    </span>
                    <span className="text-sm leading-snug">{section.title}</span>
                  </span>
                  <SectionProgressRing percent={secPct} isActive={isActive} />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );

  return (
    <div className="min-h-dvh flex bg-[#F6FAF9]" dir="rtl">
      {/* Desktop Collapsible Right Section Sidebar */}
      {!desktopSidebarCollapsed && (
        <aside
          aria-label="فهرس أقسام الدرس"
          className="hidden lg:block w-72 shrink-0 sticky top-0 h-dvh z-20"
        >
          {sidebarTreeContent}
        </aside>
      )}

      {/* Mobile Drawer */}
      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="فهرس أقسام الدرس"
          className="lg:hidden fixed inset-0 z-50 flex"
        >
          <div className="w-72 max-w-[85vw] h-full shadow-xl z-10">
            {sidebarTreeContent}
          </div>
          <button
            type="button"
            aria-label="إغلاق الفهرس"
            onClick={() => setMobileDrawerOpen(false)}
            className="flex-1 bg-black/40 backdrop-blur-[1px]"
          />
        </div>
      )}

      {/* Main Standalone Canvas */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Minimal Context Strip */}
        <div className="px-4 sm:px-6 pt-3 flex items-center justify-between gap-3 max-w-[960px] w-full mx-auto">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="فتح أقسام الدرس"
              className="lg:hidden inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg bg-white border border-[#E2ECE9] text-sm font-bold text-[#163A3A]"
            >
              <Menu className="w-4 h-4 text-[#009179]" aria-hidden="true" />
              <span>أقسام الدرس</span>
            </button>

            {desktopSidebarCollapsed && (
              <button
                type="button"
                onClick={() => setDesktopSidebarCollapsed(false)}
                aria-label="إظهار فهرس الدرس"
                className="hidden lg:inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg bg-white border border-[#E2ECE9] text-sm font-bold text-[#163A3A]"
              >
                <PanelRightOpen className="w-4 h-4 text-[#009179]" aria-hidden="true" />
                <span>فهرس الدرس</span>
              </button>
            )}

            <Link
              href={buildCourseScopedHref('/', coursePack.courseId)}
              className="lg:hidden inline-flex items-center gap-1 min-h-[44px] px-2.5 text-sm font-semibold text-[#006E5A]"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
              <span>المكتبة</span>
            </Link>
          </div>

          <span className="text-xs font-bold px-3 py-1 rounded-full bg-white border border-[#E2ECE9] text-[#163A3A] shrink-0">
            القسم {activeIndex + 1} من {lesson.sections.length}
          </span>
        </div>

        {/* Centered Reading Canvas (max-w-[900px]) */}
        <main className="flex-1 w-full max-w-[900px] mx-auto px-4 sm:px-6 py-5 pb-16 space-y-5">
          {activeSection && (
            <>
              <header className="space-y-1">
                <p className="text-xs font-bold text-[#006E5A]">
                  الوحدة {currentUnitNumber} · الدرس {lesson.order} — {lesson.title}
                </p>
                <h1 className="text-2xl sm:text-[28px] font-bold text-[#163A3A]">
                  {activeSection.title}
                </h1>
              </header>

              <div className="space-y-5 animate-card-enter" key={activeSection.id}>
                {activeSection.tiles.map((tile) => (
                  <LessonTileRenderer
                    key={tile.id}
                    tile={tile}
                    courseId={coursePack.courseId}
                    lessonId={lesson.id}
                    onAttempt={handleTileAttempt}
                  />
                ))}
              </div>
            </>
          )}

          {lessonCompletedBanner && !lesson.nextLessonId && (
            <section
              role="status"
              className="bg-white rounded-[12px] border-2 border-[#009179] p-6 space-y-4 shadow-sm"
            >
              <div className="flex items-center gap-2.5 text-[#006E5A]">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#163A3A]">
                  أحسنت يا متعلم! أتممت دروس الوحدة {getArabicUnitOrdinal(currentUnitNumber)}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#3B5A58]">
                {nextUnit && nextUnitFirstLesson
                  ? `يمكنك الآن تثبيت المصطلحات والمعادلات عبر البطاقات، أو قياس مستواك في اختبار الوحدة، أو الانتقال مباشرة إلى الوحدة ${getArabicUnitOrdinal(nextUnit.number)}.`
                  : 'يمكنك الآن تثبيت المصطلحات والمعادلات عبر البطاقات، أو قياس مستواك في اختبار الوحدة والاختبار الشامل.'}
              </p>
              <div className="flex flex-wrap gap-3">
                {nextUnit && nextUnitFirstLesson && (
                  <Link
                    href={`/lesson/${encodeURIComponent(coursePack.courseId)}/${encodeURIComponent(nextUnitFirstLesson.id)}`}
                    className="orchid-btn-primary text-sm"
                  >
                    <span>
                      ابدأ الوحدة {getArabicUnitOrdinal(nextUnit.number)}: {nextUnit.title}
                    </span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
                <Link
                  href={buildCourseScopedHref('/review', coursePack.courseId, {
                    unit: currentUnitId,
                  })}
                  className="orchid-btn-secondary text-sm"
                >
                  <Layers className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
                  <span>المراجعة بالبطاقات</span>
                </Link>
                <Link
                  href={buildCourseScopedHref('/exam', coursePack.courseId, {
                    unit: currentUnitId,
                  })}
                  className={
                    nextUnit && nextUnitFirstLesson
                      ? 'orchid-btn-secondary text-sm'
                      : 'orchid-btn-primary text-sm'
                  }
                >
                  <ClipboardCheck
                    className={`w-4 h-4 ${nextUnit && nextUnitFirstLesson ? 'text-[#006E5A]' : ''}`}
                    aria-hidden="true"
                  />
                  <span>ابدأ اختبار الوحدة</span>
                </Link>
                {!nextUnit && coursePack.units.length > 1 && (
                  <Link
                    href={buildCourseScopedHref('/exam', coursePack.courseId)}
                    className="orchid-btn-secondary text-sm"
                  >
                    <ClipboardCheck className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
                    <span>
                      {coursePack.units.length === 2
                        ? 'الاختبار الشامل للوحدتين'
                        : 'الاختبار الشامل للمنهج'}
                    </span>
                  </Link>
                )}
              </div>
            </section>
          )}

          {/* Footer Navigation */}
          <footer className="pt-4 border-t border-[#E2ECE9] flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={activeIndex <= 0}
              onClick={handlePrev}
              className="orchid-btn-secondary text-sm"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
              <span>السابق</span>
            </button>

            <button
              type="button"
              onClick={handleContinue}
              className="orchid-btn-primary text-sm"
            >
              <span>
                {isLastSection
                  ? lesson.nextLessonId
                    ? 'إتمام الدرس والانتقال للتالي'
                    : 'إتمام الدرس'
                  : 'متابعة'}
              </span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </footer>
        </main>
      </div>
    </div>
  );
}
