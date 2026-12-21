'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Copy,
  Download,
  HardDriveDownload,
  Loader2,
  Trash2,
  Upload,
} from 'lucide-react';
import { MindsmithLibrarySidebar } from '@/components/mindsmith/MindsmithLibrarySidebar';
import { SectionProgressRing } from '@/components/mindsmith/SectionProgressRing';
import {
  clearAllProgress,
  exportProgressBackup,
  getCourseProgressSummary,
  importProgressBackup,
} from '@/lib/storage/progress';
import type {
  CourseBundle,
  CourseManifest,
  CoursePack,
  CourseProgressSummary,
} from '@/types/curriculum';
import {
  buildCourseScopedHref,
  computeUnitPercent,
  getCourseMediaUrls,
  getUnitMediaUrls,
  toArabicDigits,
} from './unitUtils';
import { useResolvedCourseBundle } from './useResolvedCourseBundle';

export interface ProgressClientProps {
  coursePack: CoursePack;
  courseBundles?: CourseBundle[];
  catalogCourses?: CourseManifest[];
}

export function ProgressClient({
  coursePack: defaultCoursePack,
  courseBundles,
  catalogCourses,
}: ProgressClientProps) {
  const { activeBundle, selectCourse } = useResolvedCourseBundle(
    {
      coursePack: defaultCoursePack,
      flashcards: [],
      examBank: [],
    },
    courseBundles,
    { catalogCourses },
  );

  return (
    <ProgressClientContent
      key={activeBundle.coursePack.courseId}
      coursePack={activeBundle.coursePack}
      catalogCourses={catalogCourses}
      onSelectCourse={selectCourse}
    />
  );
}

function ProgressClientContent({
  coursePack,
  catalogCourses,
  onSelectCourse,
}: {
  coursePack: CoursePack;
  catalogCourses?: CourseManifest[];
  onSelectCourse: (courseId: string) => void;
}) {
  const [summary, setSummary] = useState<CourseProgressSummary | null>(null);
  const [backupCode, setBackupCode] = useState('');
  const [importInput, setImportInput] = useState('');
  const [statusMessage, setStatusMessage] = useState<{
    tone: 'success' | 'error';
    text: string;
  } | null>(null);

  const [cachingScope, setCachingScope] = useState<string | null>(null);
  const [cachingResult, setCachingResult] = useState<{
    scope: string;
    requestId?: string;
    status: 'pending' | 'complete' | 'partial' | 'error' | 'timeout' | 'sent' | 'unsupported';
    total?: number;
    cachedCount?: number;
    failedCount?: number;
    evictedCount?: number;
  } | null>(null);
  const activeCacheRequestRef = useRef<{ scope: string; requestId: string } | null>(null);
  const cacheTimeoutRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    isMountedRef.current = true;
    const hasSw =
      typeof window !== 'undefined' &&
      'serviceWorker' in window.navigator &&
      typeof window.navigator.serviceWorker.addEventListener === 'function';

    if (!hasSw) {
      return () => {
        isMountedRef.current = false;
        if (cacheTimeoutRef.current !== null) {
          window.clearTimeout(cacheTimeoutRef.current);
          cacheTimeoutRef.current = null;
        }
      };
    }

    const handleSwMessage = (event: MessageEvent) => {
      if (!isMountedRef.current) return;
      const data = event.data as
        | {
            type?: string;
            requestId?: string | null;
            total?: number;
            cachedCount?: number;
            failedCount?: number;
            evictedCount?: number;
            status?: 'complete' | 'partial' | 'error';
          }
        | undefined;
      if (!data || data.type !== 'CACHE_MEDIA_RESULT') return;
      const activeReq = activeCacheRequestRef.current;
      if (!activeReq || data.requestId !== activeReq.requestId) return;

      if (cacheTimeoutRef.current !== null) {
        window.clearTimeout(cacheTimeoutRef.current);
        cacheTimeoutRef.current = null;
      }
      activeCacheRequestRef.current = null;
      setCachingScope(null);
      setCachingResult({
        scope: activeReq.scope,
        requestId: activeReq.requestId,
        status: data.status ?? 'complete',
        total: typeof data.total === 'number' ? data.total : undefined,
        cachedCount: typeof data.cachedCount === 'number' ? data.cachedCount : undefined,
        failedCount: typeof data.failedCount === 'number' ? data.failedCount : undefined,
        evictedCount: typeof data.evictedCount === 'number' ? data.evictedCount : undefined,
      });
    };

    const sw = window.navigator.serviceWorker;
    sw.addEventListener('message', handleSwMessage);
    return () => {
      isMountedRef.current = false;
      sw.removeEventListener?.('message', handleSwMessage);
      if (cacheTimeoutRef.current !== null) {
        window.clearTimeout(cacheTimeoutRef.current);
        cacheTimeoutRef.current = null;
      }
    };
  }, []);

  const refresh = useCallback(async () => {
    try {
      const next = await getCourseProgressSummary(coursePack);
      setSummary(next);
    } catch {
      // Ignore storage read errors
    }
  }, [coursePack]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const units = coursePack.units;
  const allLessons = useMemo(
    () => units.flatMap((u) => u.lessons),
    [units],
  );
  const allMediaUrls = useMemo(
    () => getCourseMediaUrls(coursePack),
    [coursePack],
  );
  const unitMediaMap = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const unit of units) {
      map.set(unit.id, getUnitMediaUrls(unit));
    }
    return map;
  }, [units]);

  const handleExport = async () => {
    setStatusMessage(null);
    try {
      const code = await exportProgressBackup();
      setBackupCode(code);
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code).catch(() => undefined);
      }
      setStatusMessage({
        tone: 'success',
        text: 'تم إنشاء كود النسخ الاحتياطي (SL1:) ونسخه؛ احتفظ به في مكان آمن.',
      });
    } catch (err) {
      setStatusMessage({
        tone: 'error',
        text: err instanceof Error ? err.message : 'تعذّر تصدير التقدّم المحلي.',
      });
    }
  };

  const handleDownloadBackupFile = () => {
    if (!backupCode) return;
    const blob = new Blob([backupCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zaty-backup-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async () => {
    setStatusMessage(null);
    const trimmed = importInput.trim();
    if (!trimmed) return;
    try {
      const result = await importProgressBackup(trimmed);
      setImportInput('');
      await refresh();
      setStatusMessage({
        tone: 'success',
        text: `تم الاستيراد بنجاح (${result.importedEvents} حدث تعلّم و${result.importedReflections} تأمل محفوظ).`,
      });
    } catch (err) {
      setStatusMessage({
        tone: 'error',
        text: err instanceof Error ? err.message : 'كود النسخة الاحتياطية غير صالح.',
      });
    }
  };

  const handleCacheOfflineMedia = async (scope: string, urls: string[]) => {
    if (
      typeof window === 'undefined' ||
      !('serviceWorker' in window.navigator)
    ) {
      setCachingResult({ scope, status: 'unsupported' });
      return;
    }

    if (cacheTimeoutRef.current !== null) {
      window.clearTimeout(cacheTimeoutRef.current);
      cacheTimeoutRef.current = null;
    }

    const uniqueCount = new Set(urls).size;
    const requestId = `cache-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    activeCacheRequestRef.current = { scope, requestId };
    setCachingScope(scope);
    setCachingResult({
      scope,
      requestId,
      status: 'pending',
      total: uniqueCount,
    });

    try {
      const reg = await window.navigator.serviceWorker.ready;
      if (!isMountedRef.current) return;
      const target = window.navigator.serviceWorker.controller ?? reg.active;
      if (!target) {
        activeCacheRequestRef.current = null;
        setCachingScope(null);
        setCachingResult({ scope, status: 'unsupported' });
        return;
      }
      const canReceiveMessages =
        typeof window.navigator.serviceWorker.addEventListener === 'function';
      target.postMessage({
        type: 'CACHE_COURSE_MEDIA',
        requestId,
        urls,
      });
      if (!canReceiveMessages) {
        activeCacheRequestRef.current = null;
        setCachingScope(null);
        setCachingResult({ scope, requestId, status: 'sent', total: uniqueCount });
        return;
      }
      cacheTimeoutRef.current = window.setTimeout(() => {
        if (!isMountedRef.current) return;
        if (activeCacheRequestRef.current?.requestId === requestId) {
          setCachingScope(null);
          setCachingResult({
            scope,
            requestId,
            status: 'timeout',
            total: uniqueCount,
          });
        }
        cacheTimeoutRef.current = null;
      }, 120_000);
    } catch {
      if (!isMountedRef.current) return;
      activeCacheRequestRef.current = null;
      setCachingScope(null);
      setCachingResult({ scope, status: 'unsupported' });
    }
  };

  const handleClear = async () => {
    await clearAllProgress();
    setConfirmClear(false);
    setBackupCode('');
    await refresh();
    setStatusMessage({
      tone: 'success',
      text: 'تم مسح السجل المحلي من هذا الجهاز بنجاح.',
    });
  };

  return (
    <MindsmithLibrarySidebar
      activeCourseId={coursePack.courseId}
      courses={catalogCourses}
      onSelectCourse={onSelectCourse}
      pageTitle="حفظ التقدم والأوفلاين"
    >
      <div className="space-y-6">
        <header className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
            <HardDriveDownload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>حفظ محلي ١٠٠٪ على جهازك</span>
          </span>
          <h1 className="text-2xl sm:text-[30px] font-bold text-[#163A3A]">
            حفظ التقدم والأوفلاين
          </h1>
          <p className="text-[15px] text-[#3B5A58]">
            تابع نسبة إنجازك في دروس وأقسام الوحدات الدراسية، واحفظ نسخة احتياطية (SL1:) أو حمّل الوسائط للمذاكرة بدون إنترنت.
          </p>
        </header>

        {/* Unit-Grouped Lesson & Section Progress Summary */}
        <section className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-[#163A3A]">
              ملخص إنجاز المنهج
            </h2>
            <span className="text-sm font-bold px-3 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
              الإجمالي: {summary?.overallPercent ?? 0}٪
            </span>
          </div>

          <div className="space-y-6">
            {units.map((unit) => {
              const unitPct = computeUnitPercent(unit, summary);
              const unitArNum = toArabicDigits(unit.number);

              return (
                <div
                  key={unit.id}
                  className="rounded-[12px] border border-[#E2ECE9] bg-white p-4 sm:p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2ECE9]">
                    <h3 className="text-base sm:text-lg font-bold text-[#163A3A]">
                      الوحدة {unitArNum}: {unit.title}
                    </h3>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
                      تقدم الوحدة: {unitPct}٪
                    </span>
                  </div>

                  <div className="space-y-4">
                    {unit.lessons.map((lesson) => {
                      const prog = summary?.lessons[lesson.id];
                      const pct = prog?.percent ?? 0;

                      return (
                        <div
                          key={lesson.id}
                          className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9]/50 p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <Link
                              href={`/lesson/${encodeURIComponent(coursePack.courseId)}/${encodeURIComponent(lesson.id)}`}
                              className="font-bold text-[#163A3A] hover:text-[#006E5A]"
                            >
                              الدرس {lesson.order}: {lesson.title}
                            </Link>
                            <span className="text-xs font-bold text-[#006E5A]">{pct}٪</span>
                          </div>

                          <div className="h-1.5 w-full rounded-full bg-[#E5F1EE] overflow-hidden">
                            <div
                              className="h-full bg-[#009179] rounded-full transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                            {lesson.sections.map((section) => {
                              const secPct = prog?.sections[section.id]?.percent ?? 0;
                              return (
                                <Link
                                  key={section.id}
                                  href={`/lesson/${encodeURIComponent(coursePack.courseId)}/${encodeURIComponent(lesson.id)}?section=${encodeURIComponent(section.id)}`}
                                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border border-[#E2ECE9] hover:border-[#009179] text-xs sm:text-sm text-[#163A3A]"
                                >
                                  <span className="truncate">{section.title}</span>
                                  <SectionProgressRing percent={secPct} size={22} />
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Weak Spots */}
        <section className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-3">
          <h2 className="text-lg font-bold text-[#163A3A]">نقاط تحتاج إلى مراجعة</h2>
          {summary && summary.weakSpots.length > 0 ? (
            <ul className="space-y-2">
              {summary.weakSpots.slice(0, 6).map((spot) => {
                const targetLesson = allLessons.find((l) => l.id === spot.lessonId);
                const sectionId = spot.stationId ?? targetLesson?.sections[0]?.id ?? '';
                const href = targetLesson
                  ? `/lesson/${encodeURIComponent(coursePack.courseId)}/${encodeURIComponent(targetLesson.id)}${sectionId ? `?section=${encodeURIComponent(sectionId)}` : ''}`
                  : buildCourseScopedHref('/', coursePack.courseId);

                return (
                  <li
                    key={`${spot.lessonId}-${spot.blockId}`}
                    className="rounded-lg border border-[#E2ECE9] bg-[#F6FAF9]/60 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm"
                  >
                    <div>
                      <p className="font-bold text-[#163A3A]">
                        {targetLesson?.title ?? spot.lessonId}
                      </p>
                      <p className="text-xs text-[#3B5A58]">
                        محاولات غير صحيحة: {spot.wrongAttempts} من أصل {spot.totalAttempts}
                      </p>
                    </div>
                    <Link
                      href={href}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#006E5A] hover:underline"
                    >
                      <span>راجع القسم</span>
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-sm text-[#3B5A58]">
              لا توجد نقاط ضعف مسجّلة حاليًا؛ استمر في حل الأنشطة والتدريبات.
            </p>
          )}
        </section>

        {/* Cache-on-Demand Offline Media */}
        <section className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4">
          <h2 className="text-lg font-bold text-[#163A3A]">
            المذاكرة بدون إنترنت (الوسائط والملخصات الصوتية)
          </h2>
          <p className="text-sm text-[#3B5A58]">
            اضغط لتحميل جميع صور الدروس والخرائط الذهنية والملخصات الصوتية والفيديوهات ({allMediaUrls.length} ملفًا) في ذاكرة المتصفح للعمل دون اتصال، أو حمّل كل وحدة على حدة لتوفير الباقة. تتسع الذاكرة المشتركة للوسائط حتى ٤٥٠ ميجابايت (نحو ٢٤٠ ملفًا) عبر جميع المواد، وتُخلى الملفات الأقدم تلقائيًا عند الامتلاء.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={cachingScope !== null || allMediaUrls.length === 0}
              onClick={() => void handleCacheOfflineMedia('all', allMediaUrls)}
              className="orchid-btn-primary text-sm"
            >
              {cachingScope === 'all' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>جارٍ التجهيز...</span>
                </>
              ) : (
                <>
                  <HardDriveDownload className="w-4 h-4" aria-hidden="true" />
                  <span>تنزيل وسائط الكورس للمذاكرة بدون نت</span>
                </>
              )}
            </button>

            {units.map((unit) => {
              const unitUrls = unitMediaMap.get(unit.id) ?? [];
              const unitArNum = toArabicDigits(unit.number);
              return (
                <button
                  key={unit.id}
                  type="button"
                  disabled={cachingScope !== null || unitUrls.length === 0}
                  onClick={() => void handleCacheOfflineMedia(unit.id, unitUrls)}
                  className="orchid-btn-secondary text-sm"
                >
                  {cachingScope === unit.id ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#006E5A]" aria-hidden="true" />
                      <span>جارٍ التجهيز...</span>
                    </>
                  ) : (
                    <>
                      <HardDriveDownload className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
                      <span>تنزيل وسائط الوحدة {unitArNum}</span>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          <div role="status" aria-live="polite">
            {cachingResult?.status === 'pending' && (
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#006E5A]">
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>
                  تم إرسال طلب تنزيل الوسائط في الخلفية بنجاح، جارٍ حفظ{' '}
                  {toArabicDigits(cachingResult.total ?? 0)} ملفًا...
                </span>
              </p>
            )}
            {cachingResult?.status === 'sent' && (
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#006E5A]">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>تم إرسال طلب تنزيل الوسائط في الخلفية بنجاح.</span>
              </p>
            )}
            {cachingResult?.status === 'timeout' && (
              <p className="inline-flex flex-wrap items-center gap-1.5 text-sm font-semibold text-[#8A5A00]">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  تم إرسال طلب تنزيل الوسائط في الخلفية بنجاح، وقد يستغرق حفظ{' '}
                  {toArabicDigits(cachingResult.total ?? 0)} ملفًا بضع دقائق إضافية حسب سرعة الاتصال.
                </span>
              </p>
            )}
            {cachingResult?.status === 'complete' && (
              <p className="inline-flex flex-wrap items-center gap-1.5 text-sm font-semibold text-[#006E5A]">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  تم إرسال طلب تنزيل الوسائط في الخلفية بنجاح — اكتمل حفظ{' '}
                  {toArabicDigits(cachingResult.cachedCount ?? 0)} من{' '}
                  {toArabicDigits(cachingResult.total ?? 0)} ملفًا للمذاكرة بدون إنترنت.
                  {(cachingResult.evictedCount ?? 0) > 0
                    ? ` (تم إخلاء ${toArabicDigits(cachingResult.evictedCount ?? 0)} ملفًا أقدم تلقائيًا ضمن سعة ٤٥٠ ميجابايت المشتركة).`
                    : ''}
                </span>
              </p>
            )}
            {cachingResult?.status === 'partial' && (
              <p className="inline-flex flex-wrap items-center gap-1.5 text-sm font-semibold text-[#8A5A00]">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  يتوفر الآن {toArabicDigits(cachingResult.cachedCount ?? 0)} من{' '}
                  {toArabicDigits(cachingResult.total ?? 0)} ملفًا فقط،{' '}
                  {(cachingResult.evictedCount ?? 0) > 0
                    ? `وتعذّر بقاء أو تحميل ${toArabicDigits(cachingResult.failedCount ?? 0)} ملفًا (تم إخلاء ${toArabicDigits(cachingResult.evictedCount ?? 0)} ملفًا ضمن سعة ٤٥٠ ميجابايت المشتركة؛ جرّب تحميل وحدة واحدة على حدة).`
                    : `وتعذّر تحميل ${toArabicDigits(cachingResult.failedCount ?? 0)} ملفًا. يمكنك إعادة المحاولة عند تحسّن الاتصال.`}
                </span>
              </p>
            )}
            {cachingResult?.status === 'error' && (
              <p className="inline-flex flex-wrap items-center gap-1.5 text-sm font-semibold text-[#B42318]">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  تعذّر حفظ الوسائط للمذاكرة بدون إنترنت ({toArabicDigits(cachingResult.failedCount ?? 0)} ملفًا غير متاح حاليًا). تحقق من الاتصال وحاول مجددًا.
                </span>
              </p>
            )}
            {cachingResult?.status === 'unsupported' && (
              <p className="text-xs text-[#3B5A58]">
                ميزة التخزين المسبق عبر Service Worker غير متاحة في نافذة التصفح الحالية.
              </p>
            )}
          </div>
        </section>

        {/* SL1: Backup Export & Import */}
        <section className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4">
          <h2 className="text-lg font-bold text-[#163A3A]">
            النسخ الاحتياطي ونقل التقدم (SL1:)
          </h2>

          {statusMessage && (
            <div
              role="status"
              className={`rounded-lg border px-4 py-3 text-sm flex items-center gap-2 ${
                statusMessage.tone === 'success'
                  ? 'bg-[#E5F1EE] border-[#009179] text-[#163A3A]'
                  : 'bg-[#FBEAEC] border-[#B91C3C]/40 text-[#B91C3C]'
              }`}
            >
              {statusMessage.tone === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-[#006E5A] shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="w-4 h-4 text-[#B91C3C] shrink-0" aria-hidden="true" />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}

          <div className="space-y-3">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleExport}
                className="orchid-btn-secondary text-sm"
              >
                <Copy className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
                <span>تصدير كود التقدّم (SL1:)</span>
              </button>

              {backupCode && (
                <button
                  type="button"
                  onClick={handleDownloadBackupFile}
                  className="orchid-btn-secondary text-sm"
                >
                  <Download className="w-4 h-4 text-[#006E5A]" aria-hidden="true" />
                  <span>تنزيل كملف نصي</span>
                </button>
              )}
            </div>

            {backupCode && (
              <textarea
                readOnly
                rows={3}
                value={backupCode}
                aria-label="كود النسخة الاحتياطية المصدر"
                dir="ltr"
                style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
                className="w-full rounded-lg border border-[#E2ECE9] bg-[#F6FAF9] p-3 text-xs font-mono text-[#163A3A]"
              />
            )}
          </div>

          <div className="border-t border-[#E2ECE9] pt-4 space-y-3">
            <label
              htmlFor="import-backup-input"
              className="block text-sm font-bold text-[#163A3A]"
            >
              استيراد كود محفوظ مسبقًا
            </label>
            <textarea
              id="import-backup-input"
              rows={3}
              value={importInput}
              onChange={(e) => setImportInput(e.target.value)}
              placeholder="ألصق كود النسخة الاحتياطية الذي يبدأ بـ SL1: هنا..."
              dir="ltr"
              style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
              className="w-full rounded-lg border border-[#E2ECE9] bg-white p-3 text-xs font-mono text-[#163A3A]"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={!importInput.trim()}
                onClick={handleImport}
                className="orchid-btn-primary text-sm"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>استيراد التقدّم</span>
              </button>

              {!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="orchid-btn-secondary text-sm text-[#B91C3C] border-[#B91C3C]/30 hover:bg-[#FBEAEC]"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  <span>مسح السجل المحلي</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleClear}
                    className="min-h-[42px] px-4 rounded-lg bg-[#B91C3C] text-white text-xs font-bold"
                  >
                    تأكيد المسح النهائي
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="orchid-btn-secondary text-xs"
                  >
                    إلغاء
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </MindsmithLibrarySidebar>
  );
}
