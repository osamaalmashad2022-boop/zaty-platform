'use client';

import React, { useCallback, useEffect, useState } from 'react';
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
import { resolveMediaUrl } from '@/lib/storage/media';
import {
  clearAllProgress,
  exportProgressBackup,
  getCourseProgressSummary,
  importProgressBackup,
} from '@/lib/storage/progress';
import type { CoursePack, CourseProgressSummary } from '@/types/curriculum';

export interface ProgressClientProps {
  coursePack: CoursePack;
}

export function ProgressClient({ coursePack }: ProgressClientProps) {
  const [summary, setSummary] = useState<CourseProgressSummary | null>(null);
  const [backupCode, setBackupCode] = useState('');
  const [importInput, setImportInput] = useState('');
  const [statusMessage, setStatusMessage] = useState<{
    tone: 'success' | 'error';
    text: string;
  } | null>(null);

  const [cachingState, setCachingState] = useState<'idle' | 'caching' | 'done' | 'unsupported'>('idle');
  const [confirmClear, setConfirmClear] = useState(false);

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

  const lessons = coursePack.units[0]?.lessons ?? [];
  const mediaUrls = (coursePack.mediaAssets ?? [])
    .map((p) => resolveMediaUrl(p))
    .filter(Boolean);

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

  const handleCacheOfflineMedia = async () => {
    if (
      typeof window === 'undefined' ||
      !('serviceWorker' in window.navigator)
    ) {
      setCachingState('unsupported');
      return;
    }

    setCachingState('caching');
    try {
      const reg = await window.navigator.serviceWorker.ready;
      const target = window.navigator.serviceWorker.controller ?? reg.active;
      if (!target) {
        setCachingState('unsupported');
        return;
      }
      target.postMessage({
        type: 'CACHE_COURSE_MEDIA',
        urls: mediaUrls,
      });
      setCachingState('done');
    } catch {
      setCachingState('unsupported');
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
            تابع نسبة إنجازك في دروس وأقسام الوحدة الأولى، واحفظ نسخة احتياطية (`SL1:`) أو حمّل وسائط الوحدة للمذاكرة بدون إنترنت.
          </p>
        </header>

        {/* Lesson & Section Progress Summary */}
        <section className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-[#163A3A]">
              ملخص إنجاز الوحدة الأولى
            </h2>
            <span className="text-sm font-bold px-3 py-1 rounded-full bg-[#E5F1EE] text-[#006E5A]">
              الإجمالي: {summary?.overallPercent ?? 0}٪
            </span>
          </div>

          <div className="space-y-4">
            {lessons.map((lesson) => {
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
        </section>

        {/* Weak Spots */}
        <section className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-3">
          <h2 className="text-lg font-bold text-[#163A3A]">نقاط تحتاج إلى مراجعة</h2>
          {summary && summary.weakSpots.length > 0 ? (
            <ul className="space-y-2">
              {summary.weakSpots.slice(0, 6).map((spot) => {
                const targetLesson = lessons.find((l) => l.id === spot.lessonId);
                const sectionId = spot.stationId ?? targetLesson?.sections[0]?.id ?? '';
                const href = targetLesson
                  ? `/lesson/${encodeURIComponent(coursePack.courseId)}/${encodeURIComponent(targetLesson.id)}${sectionId ? `?section=${encodeURIComponent(sectionId)}` : ''}`
                  : '/';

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
        <section className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-3">
          <h2 className="text-lg font-bold text-[#163A3A]">
            المذاكرة بدون إنترنت (الوسائط والملخصات الصوتية)
          </h2>
          <p className="text-sm text-[#3B5A58]">
            اضغط لتحميل جميع صور الدروس والخرائط الذهنية والملخصات الصوتية ({mediaUrls.length} ملفًا) في ذاكرة المتصفح للعمل دون اتصال.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={cachingState === 'caching'}
              onClick={handleCacheOfflineMedia}
              className="orchid-btn-primary text-sm"
            >
              {cachingState === 'caching' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>جارٍ التجهيز...</span>
                </>
              ) : (
                <>
                  <HardDriveDownload className="w-4 h-4" aria-hidden="true" />
                  <span>تنزيل وسائط الوحدة للمذاكرة بدون نت</span>
                </>
              )}
            </button>

            {cachingState === 'done' && (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#006E5A]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>تم إرسال طلب تنزيل الوسائط في الخلفية بنجاح.</span>
              </span>
            )}
            {cachingState === 'unsupported' && (
              <span className="text-xs text-[#3B5A58]">
                ميزة التخزين المسبق عبر Service Worker غير متاحة في نافذة التصفح الحالية.
              </span>
            )}
          </div>
        </section>

        {/* SL1: Backup Export & Import */}
        <section className="bg-white rounded-[12px] border border-[#E2ECE9] p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)] space-y-4">
          <h2 className="text-lg font-bold text-[#163A3A]">
            النسخ الاحتياطي ونقل التقدم (`SL1:`)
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
