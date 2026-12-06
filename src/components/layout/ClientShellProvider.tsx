'use client';

import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { requestPersistentStorage } from '@/lib/storage/progress';

export interface ClientShellProviderProps {
  children: React.ReactNode;
}

/**
 * Minimal PWA & offline status provider for Mindsmith Orchid Phase 1.
 * - Registers `/sw.js` and optionally registers `NEXT_PUBLIC_MEDIA_BASE_URL` origin.
 * - Requests persistent storage safely.
 * - Renders a quiet offline indicator banner when `!navigator.onLine`.
 * - Renders NO top navbar, NO bottom bar, NO XP/streaks/badges, and avoids auth fetches on mount.
 */
export function ClientShellProvider({ children }: ClientShellProviderProps) {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateStatus = () => {
      setIsOffline(!window.navigator.onLine);
    };
    updateStatus();

    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);

    if ('serviceWorker' in window.navigator) {
      window.navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .then(async (registration) => {
          const mediaBaseUrl = process.env.NEXT_PUBLIC_MEDIA_BASE_URL?.trim();
          if (!mediaBaseUrl) return;

          const sendOrigin = (target: ServiceWorker | null | undefined) => {
            try {
              target?.postMessage({
                type: 'REGISTER_MEDIA_ORIGIN',
                origin: mediaBaseUrl,
              });
            } catch {
              // Ignore cross-context postMessage errors
            }
          };

          if (window.navigator.serviceWorker.controller) {
            sendOrigin(window.navigator.serviceWorker.controller);
          } else if (registration.active) {
            sendOrigin(registration.active);
          } else if (window.navigator.serviceWorker.ready) {
            const readyReg = await window.navigator.serviceWorker.ready;
            sendOrigin(readyReg.active);
          }
        })
        .catch(() => {
          // Service worker registration may be unavailable in restricted contexts
        });
    }

    void requestPersistentStorage();

    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
    };
  }, []);

  return (
    <div className="min-h-dvh bg-[#F6FAF9] text-[#3B5A58]" dir="rtl">
      {isOffline && (
        <div
          role="status"
          aria-live="polite"
          data-testid="offline-banner"
          className="bg-[#163A3A] text-white text-xs sm:text-sm py-1.5 px-4 flex items-center justify-center gap-2 border-b border-[#009179]/30"
        >
          <WifiOff className="w-4 h-4 text-[#009179] shrink-0" aria-hidden="true" />
          <span>
            وضع المذاكرة بدون إنترنت — الدروس والمعادلات والبطاقات المحفوظة تعمل بشكل طبيعي
          </span>
        </div>
      )}
      {children}
    </div>
  );
}
