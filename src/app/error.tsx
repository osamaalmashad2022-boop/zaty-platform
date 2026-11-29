'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import * as Sentry from '@sentry/nextjs';
import { AlertTriangle, ArrowRight, RotateCcw } from 'lucide-react';

export default function ErrorBoundary({
  error,
  reset,
  retry,
}: {
  error: Error & { digest?: string };
  reset?: () => void;
  retry?: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  const handleRetry = () => {
    if (typeof retry === 'function') {
      retry();
    } else if (typeof reset === 'function') {
      reset();
    } else if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  return (
    <div
      dir="rtl"
      role="alert"
      className="orchid-card p-6 sm:p-8 text-center space-y-5 max-w-lg mx-auto my-10"
    >
      <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FBEAEC] text-[#B91C3C] flex items-center justify-center">
        <AlertTriangle className="w-7 h-7" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-[#163A3A]">
          حدث عطل غير متوقع
        </h1>
        <p className="text-sm sm:text-base text-[#3B5A58] leading-relaxed">
          توقّف تحميل هذا الجزء مؤقتًا، لكن تقدّمك محفوظ محليًا على جهازك. يمكنك
          إعادة المحاولة الآن أو العودة إلى المسار الرئيسي.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={handleRetry}
          className="orchid-btn-primary w-full sm:w-auto"
        >
          <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>إعادة المحاولة</span>
        </button>

        <Link href="/" className="orchid-btn-secondary w-full sm:w-auto">
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>العودة للرئيسية</span>
        </Link>
      </div>
    </div>
  );
}
