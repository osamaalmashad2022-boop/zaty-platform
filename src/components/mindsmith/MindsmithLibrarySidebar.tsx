'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Atom,
  BookOpen,
  ClipboardCheck,
  Cpu,
  FlaskConical,
  Globe,
  HardDriveDownload,
  Layers,
  Menu,
  PanelRightClose,
  PanelRightOpen,
  Calculator,
  X,
} from 'lucide-react';
import { ZatyEmblem } from '@/components/brand/ZatyEmblem';
import { getAllCourseManifests, setStoredActiveCourseId } from '@/content/catalog';
import { buildCourseScopedHref } from '@/app/_components/unitUtils';
import type { CourseManifest, CourseSubjectId } from '@/types/curriculum';

const SUBJECT_ICON_MAP: Record<
  CourseSubjectId,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>
> = {
  science: Atom,
  ict: Cpu,
  math: Calculator,
  social: Globe,
  arabic: BookOpen,
  english: BookOpen,
};

const QUIET_TOOL_LINKS = [
  {
    href: '/',
    label: 'مكتبة الدروس',
    icon: FlaskConical,
    match: (p: string) => p === '/',
  },
  {
    href: '/review',
    label: 'المراجعة بالبطاقات',
    icon: Layers,
    match: (p: string) => p.startsWith('/review'),
  },
  {
    href: '/exam',
    label: 'اختبار الوحدة',
    icon: ClipboardCheck,
    match: (p: string) => p.startsWith('/exam'),
  },
  {
    href: '/progress',
    label: 'حفظ التقدم والأوفلاين',
    icon: HardDriveDownload,
    match: (p: string) => p.startsWith('/progress'),
  },
];

export interface MindsmithLibrarySidebarProps {
  activeCourseId?: string;
  courses?: CourseManifest[];
  onSelectCourse?: (courseId: string) => void;
  pageTitle?: string;
  children: React.ReactNode;
}

/**
 * Shared Mindsmith Orchid Model B layout:
 * - Right RTL collapsible sidebar (w-72 desktop + mobile slide-over drawer)
 * - No global top navbar, no mobile bottom bar, no XP/streaks/badges/login
 */
export function MindsmithLibrarySidebar({
  activeCourseId = 'prep3-term1-science',
  courses: coursesProp,
  onSelectCourse,
  pageTitle,
  children,
}: MindsmithLibrarySidebarProps) {
  const pathname = usePathname() || '/';
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const courses: CourseManifest[] = coursesProp ?? getAllCourseManifests();
  const activeCourseManifest = courses.find((c) => c.id === activeCourseId);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-l border-[#E2ECE9]">
      {/* Brand Header */}
      <div className="px-4 py-4 border-b border-[#E2ECE9] flex items-center justify-between gap-2">
        <Link
          href="/"
          className="flex items-center gap-2.5 min-w-0 rounded-lg focus-visible:outline-2"
        >
          <ZatyEmblem size={36} />
          <div className="min-w-0">
            <p className="text-base font-bold text-[#163A3A] leading-tight truncate">
              ذاتي · ٣ إعدادي
            </p>
            <p className="text-xs text-[#3B5A58] truncate">
              تعلّم ذاتي بدون إنترنت
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setDesktopCollapsed(true)}
          aria-label="طي القائمة الجانبية"
          className="hidden lg:inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#3B5A58] hover:bg-[#E5F1EE] hover:text-[#163A3A] transition-colors"
        >
          <PanelRightClose className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="إغلاق القائمة الجانبية"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#3B5A58] hover:bg-[#E5F1EE] hover:text-[#163A3A] transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Subjects Section */}
        <section aria-label="المواد الدراسية">
          <h2 className="px-2 mb-2 text-xs font-bold text-[#3B5A58] tracking-wide">
            المواد الدراسية
          </h2>
          <ul className="space-y-1">
            {courses.map((course) => {
              const Icon = SUBJECT_ICON_MAP[course.subjectId] ?? BookOpen;
              const isAvailable = course.status === 'available';
              const isSelected = isAvailable && activeCourseId === course.id;

              if (!isAvailable) {
                return (
                  <li key={course.id}>
                    <div
                      aria-disabled="true"
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm text-[#3B5A58]/70 bg-[#F6FAF9] border border-transparent cursor-not-allowed"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-4 h-4 shrink-0 text-[#3B5A58]/60" aria-hidden="true" />
                        <span className="truncate font-medium">{course.subjectName}</span>
                      </span>
                      <span className="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#E2ECE9] text-[#163A3A]">
                        {course.badgeText ?? 'قريبًا'}
                      </span>
                    </div>
                  </li>
                );
              }

              return (
                <li key={course.id}>
                  <Link
                    href={buildCourseScopedHref('/', course.id)}
                    prefetch={false}
                    onClick={() => {
                      setStoredActiveCourseId(course.id, courses);
                      onSelectCourse?.(course.id);
                    }}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors min-h-[44px] ${
                      isSelected && pathname === '/'
                        ? 'bg-[#E5F1EE] text-[#006E5A] border border-[#009179]/25'
                        : 'text-[#163A3A] hover:bg-[#F6FAF9]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0 text-[#009179]" aria-hidden="true" />
                      <span className="truncate">{course.subjectName}</span>
                    </span>
                    <span className="shrink-0 w-2 h-2 rounded-full bg-[#009179]" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Quiet Tools Section */}
        <section aria-label="أدوات المراجعة">
          <h2 className="px-2 mb-2 text-xs font-bold text-[#3B5A58] tracking-wide">
            أدوات المراجعة
          </h2>
          <nav aria-label="أدوات المراجعة والتقييم">
            <ul className="space-y-1">
              {QUIET_TOOL_LINKS.map((item) => {
                const Icon = item.icon;
                const active = item.match(pathname);
                return (
                  <li key={item.href}>
                    <Link
                      href={buildCourseScopedHref(item.href, activeCourseId)}
                      prefetch={false}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors min-h-[44px] ${
                        active
                          ? 'bg-[#E5F1EE] text-[#006E5A] border border-[#009179]/25'
                          : 'text-[#3B5A58] hover:bg-[#F6FAF9] hover:text-[#163A3A]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${active ? 'text-[#009179]' : 'text-[#3B5A58]'}`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </section>
      </div>

      {/* Quiet Footer Note */}
      <div className="px-4 py-3 border-t border-[#E2ECE9] text-xs text-[#3B5A58]">
        <p className="font-semibold text-[#163A3A]">
          {activeCourseManifest ? `${activeCourseManifest.subjectName} · ٢٠٢٧` : 'منصة ذاتي ٢٠٢٧'}
        </p>
        <p className="mt-0.5 leading-relaxed">
          الدروس والمراجعة والتقييم متاحة كاملة للمتعلم بدون حساب أو اتصال دائم.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh flex bg-[#F6FAF9]" dir="rtl">
      {/* Desktop Sticky Sidebar */}
      {!desktopCollapsed && (
        <aside
          aria-label="القائمة الجانبية للمنصة"
          className="hidden lg:block w-72 shrink-0 sticky top-0 h-dvh z-20"
        >
          {sidebarContent}
        </aside>
      )}

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="القائمة الجانبية">
          <div className="w-72 max-w-[85vw] h-full shadow-xl z-10">
            {sidebarContent}
          </div>
          <button
            type="button"
            aria-label="إغلاق القائمة"
            onClick={() => setMobileOpen(false)}
            className="flex-1 bg-black/40 backdrop-blur-[1px]"
          />
        </div>
      )}

      {/* Main Content Canvas */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Minimal Mobile & Collapsed-Desktop Trigger Bar (Not a global navbar) */}
        <div className="px-4 sm:px-6 pt-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="فتح قائمة المواد والأدوات"
              className="lg:hidden inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg bg-white border border-[#E2ECE9] text-sm font-semibold text-[#163A3A] hover:bg-[#E5F1EE] transition-colors"
            >
              <Menu className="w-4 h-4 text-[#009179]" aria-hidden="true" />
              <span>القائمة</span>
            </button>

            {desktopCollapsed && (
              <button
                type="button"
                onClick={() => setDesktopCollapsed(false)}
                aria-label="إظهار القائمة الجانبية"
                className="hidden lg:inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg bg-white border border-[#E2ECE9] text-sm font-semibold text-[#163A3A] hover:bg-[#E5F1EE] transition-colors"
              >
                <PanelRightOpen className="w-4 h-4 text-[#009179]" aria-hidden="true" />
                <span>إظهار القائمة</span>
              </button>
            )}

            {pageTitle && (
              <span className="lg:hidden text-sm font-bold text-[#163A3A] truncate">
                {pageTitle}
              </span>
            )}
          </div>
        </div>

        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-14">
          {children}
        </main>
      </div>
    </div>
  );
}
