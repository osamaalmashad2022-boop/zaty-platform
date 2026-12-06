'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  LayoutGrid,
  List,
  Search,
} from 'lucide-react';
import { MindsmithLibrarySidebar } from '@/components/mindsmith/MindsmithLibrarySidebar';
import { resolveMediaUrl } from '@/lib/storage/media';
import { getCourseProgressSummary } from '@/lib/storage/progress';
import type { CoursePack, CourseProgressSummary } from '@/types/curriculum';

type StatusFilter = 'all' | 'in_progress' | 'completed';
type ViewMode = 'grid' | 'list';

export interface LibraryClientProps {
  coursePack: CoursePack;
}

export function LibraryClient({ coursePack }: LibraryClientProps) {
  const [summary, setSummary] = useState<CourseProgressSummary | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  useEffect(() => {
    let active = true;
    void getCourseProgressSummary(coursePack)
      .then((data) => {
        if (active) setSummary(data);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [coursePack]);

  const unit = coursePack.units[0];
  const allLessons = unit?.lessons ?? [];

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allLessons.filter((lesson) => {
      const lessonProg = summary?.lessons[lesson.id];
      const pct = lessonProg?.percent ?? 0;
      const isDone = Boolean(lessonProg?.isCompleted || pct === 100);

      if (statusFilter === 'completed' && !isDone) return false;
      if (statusFilter === 'in_progress' && (isDone || pct === 0)) return false;

      if (!q) return true;
      const haystacks = [
        lesson.title,
        lesson.subtitle ?? '',
        lesson.summary,
        ...lesson.sections.map((s) => s.title),
      ];
      return haystacks.some((text) => text.toLowerCase().includes(q));
    });
  }, [allLessons, searchQuery, statusFilter, summary]);

  const lastVisited = summary?.lastVisited ?? null;
  const resumeLesson = lastVisited
    ? allLessons.find((l) => l.id === lastVisited.lessonId)
    : undefined;
  const resumeSection = resumeLesson?.sections.find(
    (s) => s.id === lastVisited?.sectionId,
  );
  const firstLesson = allLessons[0];

  const resumeHref =
    resumeLesson && resumeSection
      ? `/lesson/${encodeURIComponent(coursePack.courseId)}/${encodeURIComponent(resumeLesson.id)}?section=${encodeURIComponent(resumeSection.id)}`
      : firstLesson
        ? `/lesson/${encodeURIComponent(coursePack.courseId)}/${encodeURIComponent(firstLesson.id)}`
        : '/';

  return (
    <MindsmithLibrarySidebar
      activeCourseId={coursePack.courseId}
      pageTitle="مكتبة العلوم"
    >
      <div className="space-y-6">
        {/* Thin 1-Line Resume Bar (Model B) */}
        <section
          aria-label="متابعة المذاكرة"
          className="bg-white rounded-[12px] border border-[#E2ECE9] px-4 sm:px-5 py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#009179] shrink-0" aria-hidden="true" />
            {resumeLesson && resumeSection ? (
              <p className="text-sm sm:text-[15px] text-[#163A3A] leading-relaxed sm:truncate">
                <span className="font-bold">آخر ما توقفت عنده: </span>
                <span className="font-semibold text-[#006E5A]">
                  {resumeLesson.title}
                </span>
                <span className="mx-1.5 text-[#3B5A58]">·</span>
                <span className="text-[#3B5A58]">{resumeSection.title}</span>
              </p>
            ) : (
              <p className="text-sm sm:text-[15px] text-[#163A3A] leading-relaxed sm:truncate">
                <span className="font-bold">مرحبًا بك يا متعلم: </span>
                <span className="text-[#3B5A58]">
                  الوحدة الأولى جاهزة بدون إنترنت وبدون قيود.
                </span>
              </p>
            )}
          </div>

          <Link
            href={resumeHref}
            className="orchid-btn-primary text-sm shrink-0 min-h-[44px] px-4 py-2"
          >
            <span>{resumeLesson ? 'كمّل الدرس' : 'ابدأ الدرس الأول'}</span>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>

        {/* Unit Header */}
        {unit && (
          <header className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#006E5A]">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E5F1EE]">
                    {coursePack.grade} · {coursePack.term}
                  </span>
                  {unit.textbookPages && (
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E2ECE9] text-[#3B5A58]">
                      كتاب الوزارة: {unit.textbookPages}
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-[30px] font-bold text-[#163A3A]">
                  الوحدة {unit.number}: {unit.title}
                </h1>
              </div>

              <div className="bg-white rounded-[12px] border border-[#E2ECE9] px-4 py-2.5 min-w-[170px]">
                <div className="flex items-center justify-between text-xs font-bold text-[#163A3A] mb-1.5">
                  <span>تقدم الوحدة</span>
                  <span className="text-[#006E5A]">{summary?.overallPercent ?? 0}٪</span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#E5F1EE] overflow-hidden">
                  <div
                    className="h-full bg-[#009179] rounded-full transition-all duration-300"
                    style={{ width: `${summary?.overallPercent ?? 0}%` }}
                  />
                </div>
              </div>
            </div>
            <p className="text-[16px] text-[#3B5A58] leading-relaxed max-w-3xl">
              {unit.description}
            </p>
          </header>
        )}

        {/* Toolbar: Search + Status Filter + View Toggle */}
        <section
          aria-label="أدوات البحث والتصفية"
          className="flex flex-col md:flex-row md:items-center justify-between gap-3"
        >
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#3B5A58] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="library-search"
              name="librarySearch"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن درس أو مفهوم..."
              aria-label="ابحث عن درس أو مفهوم"
              className="w-full min-h-[44px] pr-10 pl-4 rounded-[10px] border border-[#E2ECE9] bg-white text-sm text-[#163A3A] placeholder:text-[#3B5A58]/70 focus:border-[#006E5A]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Status Filter */}
            <div
              role="group"
              aria-label="تصفية الدروس حسب الحالة"
              className="inline-flex items-center rounded-[10px] border border-[#E2ECE9] bg-white p-1 gap-1"
            >
              {(
                [
                  { id: 'all', label: 'الكل' },
                  { id: 'in_progress', label: 'قيد الدراسة' },
                  { id: 'completed', label: 'مكتمل' },
                ] as const
              ).map((item) => {
                const active = statusFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStatusFilter(item.id)}
                    className={`min-h-[36px] px-3 rounded-lg text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[#006E5A] text-white'
                        : 'text-[#3B5A58] hover:bg-[#F6FAF9]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Grid / List View Toggle */}
            <div
              role="group"
              aria-label="طريقة العرض"
              className="inline-flex items-center rounded-[10px] border border-[#E2ECE9] bg-white p-1 gap-1"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'grid'}
                aria-label="عرض شبكي"
                onClick={() => setViewMode('grid')}
                className={`min-h-[36px] px-2.5 rounded-lg inline-flex items-center gap-1 text-xs font-bold transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#E5F1EE] text-[#006E5A]'
                    : 'text-[#3B5A58] hover:bg-[#F6FAF9]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                <span>شبكة</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'list'}
                aria-label="عرض قائمة"
                onClick={() => setViewMode('list')}
                className={`min-h-[36px] px-2.5 rounded-lg inline-flex items-center gap-1 text-xs font-bold transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[#E5F1EE] text-[#006E5A]'
                    : 'text-[#3B5A58] hover:bg-[#F6FAF9]'
                }`}
              >
                <List className="w-4 h-4" aria-hidden="true" />
                <span>قائمة</span>
              </button>
            </div>
          </div>
        </section>

        {/* Lesson Cards */}
        {filteredLessons.length === 0 ? (
          <div className="bg-white rounded-[12px] border border-[#E2ECE9] p-8 text-center space-y-2">
            <p className="text-base font-bold text-[#163A3A]">
              لا توجد دروس مطابقة لبحثك الحالي
            </p>
            <p className="text-sm text-[#3B5A58]">
              جرّب مسح نص البحث أو اختيار «الكل» لعرض جميع دروس الوحدة.
            </p>
          </div>
        ) : (
          <section
            aria-label="دروس الوحدة الأولى"
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'
                : 'space-y-4'
            }
          >
            {filteredLessons.map((lesson) => {
              const prog = summary?.lessons[lesson.id];
              const pct = prog?.percent ?? 0;
              const isCompleted = Boolean(prog?.isCompleted || pct === 100);
              const lessonHref = `/lesson/${encodeURIComponent(coursePack.courseId)}/${encodeURIComponent(lesson.id)}`;
              const coverSrc = resolveMediaUrl(lesson.coverImage);

              return (
                <Link
                  key={lesson.id}
                  href={lessonHref}
                  className={`group bg-white rounded-[12px] border border-[#E2ECE9] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:border-[#009179] hover:shadow-md transition-all flex ${
                    viewMode === 'list' ? 'flex-col sm:flex-row' : 'flex-col'
                  }`}
                >
                  <div
                    className={`relative bg-[#163A3A] overflow-hidden shrink-0 ${
                      viewMode === 'list'
                        ? 'aspect-[1.7/1] sm:w-64'
                        : 'aspect-[1.7/1] w-full'
                    }`}
                  >
                    <img
                      src={coverSrc}
                      alt={lesson.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#163A3A]/85 text-white text-xs font-bold backdrop-blur-xs">
                      الدرس {lesson.order}
                    </span>
                    {isCompleted && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#006E5A] text-white text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>مكتمل</span>
                      </span>
                    )}
                  </div>

                  <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <h2 className="text-lg font-bold text-[#163A3A] group-hover:text-[#006E5A] transition-colors">
                        {lesson.title}
                      </h2>
                      {lesson.subtitle && (
                        <p className="text-sm text-[#3B5A58] line-clamp-2 leading-relaxed">
                          {lesson.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2.5 pt-2 border-t border-[#E2ECE9]">
                      <div className="flex items-center justify-between text-xs text-[#3B5A58]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#009179]" aria-hidden="true" />
                          <span>{lesson.durationMin} دقيقة</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-[#009179]" aria-hidden="true" />
                          <span>{lesson.sections.length} أقسام</span>
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-[#3B5A58]">نسبة الإنجاز</span>
                          <span className="text-[#006E5A]">{pct}٪</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#E5F1EE] overflow-hidden">
                          <div
                            className="h-full bg-[#009179] rounded-full transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </section>
        )}
      </div>
    </MindsmithLibrarySidebar>
  );
}
