'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Layers,
  ClipboardCheck,
  Trophy,
  WifiOff,
  Code2,
  ArrowRight,
  Cloud,
  Crown,
} from 'lucide-react';
import { fetchCurrentUser, type CloudUser } from '@/lib/sync/cloudSync';
import { ZatyEmblem } from '@/components/brand/ZatyEmblem';

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
  match: (pathname: string) => boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    href: '/',
    label: 'الرئيسية',
    icon: Home,
    match: (p) => p === '/' || p.startsWith('/station/'),
  },
  {
    href: '/review',
    label: 'المراجعة',
    icon: Layers,
    match: (p) => p.startsWith('/review'),
  },
  {
    href: '/exam',
    label: 'الامتحان',
    icon: ClipboardCheck,
    match: (p) => p.startsWith('/exam'),
  },
  {
    href: '/progress',
    label: 'تقدمي',
    icon: Trophy,
    match: (p) => p.startsWith('/progress'),
  },
];

export interface AppShellProps {
  children: React.ReactNode;
  title?: string;
  backHref?: string;
  backLabel?: string;
}

export function AppShell({ children, title, backHref, backLabel }: AppShellProps) {
  const pathname = usePathname() || '/';
  const [isOffline, setIsOffline] = useState(false);
  const [cloudUser, setCloudUser] = useState<CloudUser | null>(null);

  // Focused full-screen mode inside the lesson player hides the bottom nav and global header
  // so the learner gets clean RTL card navigation and thumb-friendly Prev/Next controls.
  const isLessonPlayer = pathname.startsWith('/lesson/');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;

    const updateStatus = () => setIsOffline(!window.navigator.onLine);
    updateStatus();

    const refreshUser = () => {
      fetchCurrentUser()
        .then((user) => {
          if (!cancelled) {
            setCloudUser((prev) =>
              prev?.id === user?.id && prev?.tier === user?.tier ? prev : user,
            );
          }
        })
        .catch(() => undefined);
    };
    refreshUser();

    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    window.addEventListener('sl-auth-changed', refreshUser);

    if ('serviceWorker' in window.navigator) {
      window.navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .catch(() => {
          // Service worker registration may be unavailable in restricted contexts
        });
    }

    if (window.navigator.storage?.persist) {
      window.navigator.storage.persist().catch(() => undefined);
    }

    return () => {
      cancelled = true;
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
      window.removeEventListener('sl-auth-changed', refreshUser);
    };
  }, []);

  if (isLessonPlayer) {
    return (
      <div className="min-h-dvh bg-[#F6FAF9] text-[#3B5A58]" dir="rtl">
        {isOffline && (
          <div
            role="status"
            aria-live="polite"
            className="bg-[#163A3A] text-white text-xs sm:text-sm py-1.5 px-4 flex items-center justify-center gap-2"
          >
            <WifiOff className="w-4 h-4 text-[#00D2B2] shrink-0" aria-hidden="true" />
            <span>وضع المذاكرة بدون إنترنت — الكود والبطاقات المحفوظة تعمل بشكل طبيعي</span>
          </div>
        )}
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col bg-[#F6FAF9] text-[#3B5A58]" dir="rtl">
      {/* Desktop & Mobile Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2ECE9]">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 min-h-16 py-2 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 md:flex-initial">
            {backHref ? (
              <Link
                href={backHref}
                className="min-h-[48px] px-2 -mr-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#006E5A] hover:text-[#163A3A] min-w-0"
              >
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{backLabel ?? 'رجوع'}</span>
              </Link>
            ) : (
              <Link
                href="/"
                className="flex items-center gap-2 sm:gap-3 min-h-[48px] min-w-0 max-w-full focus-visible:rounded-lg group"
              >
                <span
                  aria-hidden="true"
                  className="shrink-0 transition-transform group-hover:scale-105 active:scale-95"
                >
                  <ZatyEmblem size={40} withSparkAnimation />
                </span>
                <span className="flex flex-col leading-tight min-w-0">
                  <span className="flex items-center gap-1.5 text-sm sm:text-lg font-bold text-[#163A3A] group-hover:text-[#006E5A] transition-colors min-w-0">
                    {title ? (
                      <span className="truncate">{title}</span>
                    ) : (
                      <>
                        <span className="truncate">ذاتي</span>
                        <span className="shrink-0 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#E5F1EE] text-[#006E5A] uppercase tracking-wider">
                          Zaty
                        </span>
                      </>
                    )}
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#3B5A58] truncate">
                    منصتك للتعلّم الذاتي · ٣ إعدادي
                  </span>
                </span>
              </Link>
            )}
          </div>

          {/* Desktop Navigation */}
          <nav aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const active = item.match(pathname);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[48px] px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#E5F1EE] text-[#006E5A]'
                      : 'text-[#3B5A58] hover:bg-[#F6FAF9] hover:text-[#163A3A]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Cloud / Tier & Offline status pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {cloudUser && (
              <Link
                href="/progress"
                data-testid="shell-tier-pill"
                className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-[#006E5A]/30 bg-[#E5F1EE] text-[#006E5A] px-2 sm:px-3 py-1 text-[11px] sm:text-xs font-bold hover:border-[#006E5A] whitespace-nowrap"
              >
                {cloudUser.tier === 'premium' ? (
                  <>
                    <Crown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>النسخة الكاملة ★</span>
                  </>
                ) : (
                  <>
                    <Cloud className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>مزامنة سحابية</span>
                  </>
                )}
              </Link>
            )}
            {isOffline ? (
              <span
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-[#163A3A] text-white px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium whitespace-nowrap"
              >
                <WifiOff className="w-3.5 h-3.5 text-[#00D2B2] shrink-0" aria-hidden="true" />
                <span>بدون نت</span>
              </span>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#E5F1EE] text-[#006E5A] px-3 py-1 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#006E5A]" aria-hidden="true" />
                <span>جاهز للمذاكرة</span>
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-5 pb-32 md:pb-12">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="شريط التنقل السفلي"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-[#E2ECE9] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4 h-16 max-w-lg mx-auto">
          {NAV_ITEMS.map((item) => {
            const active = item.match(pathname);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 min-h-[48px] text-xs font-semibold transition-colors ${
                  active ? 'text-[#006E5A]' : 'text-[#3B5A58] hover:text-[#163A3A]'
                }`}
              >
                <span
                  className={`px-3 py-1 rounded-full transition-colors ${
                    active ? 'bg-[#E5F1EE]' : 'bg-transparent'
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
