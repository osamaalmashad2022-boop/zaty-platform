import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import { cleanup } from '@testing-library/react';
import { vi } from 'vitest';
import { db } from '@/lib/storage/db';

let scrollToSpy: ReturnType<typeof vi.spyOn> | null = null;

export function installScrollToStub(): void {
  if (scrollToSpy) {
    scrollToSpy.mockRestore();
    scrollToSpy = null;
  }
  if (vi.isMockFunction(window.scrollTo)) {
    (window.scrollTo as unknown as { mockClear: () => void }).mockClear();
    return;
  }
  scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
}

export function restoreScrollToStub(): void {
  if (scrollToSpy) {
    scrollToSpy.mockRestore();
    scrollToSpy = null;
  }
}

export async function resetBrowserState(): Promise<void> {
  cleanup();
  window.localStorage.clear();
  await db.delete();
  await db.open();
  setNavigatorOnline(true);
  installScrollToStub();
}

export async function cleanupBrowserState(): Promise<void> {
  cleanup();
  window.localStorage.clear();
  await db.delete();
  setNavigatorOnline(true);
  restoreScrollToStub();
}

export function setNavigatorOnline(onLine: boolean): void {
  Object.defineProperty(window.navigator, 'onLine', {
    configurable: true,
    get: () => onLine,
  });
}
