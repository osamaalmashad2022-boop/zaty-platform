'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';

export default function GlobalError({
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
    <html lang="ar" dir="rtl">
      <head>
        <title>حدث خطأ غير متوقع | ذاتي (Zaty)</title>
      </head>
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
          backgroundColor: '#F6FAF9',
          color: '#3B5A58',
          fontFamily:
            '"IBM Plex Sans Arabic", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
          direction: 'rtl',
        }}
      >
        <main
          role="alert"
          style={{
            width: '100%',
            maxWidth: '32rem',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2ECE9',
            borderRadius: '1rem',
            padding: '2rem',
            textAlign: 'center',
            boxShadow:
              '0 10px 25px -5px rgba(0, 110, 90, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              width: '3.5rem',
              height: '3.5rem',
              margin: '0 auto 1rem',
              borderRadius: '1rem',
              backgroundColor: '#FBEAEC',
              color: '#B91C3C',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: 700,
            }}
          >
            !
          </div>

          <h1
            style={{
              margin: '0 0 0.75rem',
              fontSize: '1.5rem',
              fontWeight: 700,
              color: '#163A3A',
              lineHeight: 1.4,
            }}
          >
            حدث خطأ غير متوقع
          </h1>

          <p
            style={{
              margin: '0 0 1.5rem',
              fontSize: '0.95rem',
              lineHeight: 1.75,
              color: '#3B5A58',
            }}
          >
            واجه التطبيق مشكلة مفاجئة أثناء العرض، لكن تقدّمك التعليمي محفوظ على
            جهازك. يمكنك المحاولة مرة أخرى أو العودة إلى الصفحة الرئيسية.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              justifyContent: 'center',
            }}
          >
            <button
              type="button"
              onClick={handleRetry}
              style={{
                minHeight: '48px',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.75rem',
                border: 'none',
                backgroundColor: '#006E5A',
                color: '#FFFFFF',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              إعادة المحاولة
            </button>

            <a
              href="/"
              style={{
                minHeight: '48px',
                padding: '0.75rem 1.25rem',
                borderRadius: '0.75rem',
                border: '1px solid #E2ECE9',
                backgroundColor: '#FFFFFF',
                color: '#163A3A',
                fontSize: '0.95rem',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxSizing: 'border-box',
              }}
            >
              العودة للرئيسية
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
