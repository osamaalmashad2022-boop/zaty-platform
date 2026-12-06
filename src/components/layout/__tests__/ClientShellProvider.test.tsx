import '@testing-library/jest-dom/vitest';
import React from 'react';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ClientShellProvider } from '../ClientShellProvider';

describe('ClientShellProvider (SW Registration, Offline Banner & Zero Auth Polling)', () => {
  const prevSwDescriptor = Object.getOwnPropertyDescriptor(
    window.navigator,
    'serviceWorker',
  );
  const prevOnLineDescriptor = Object.getOwnPropertyDescriptor(
    window.navigator,
    'onLine',
  );

  beforeEach(() => {
    Object.defineProperty(window.navigator, 'onLine', {
      configurable: true,
      get: () => true,
    });
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    if (prevSwDescriptor) {
      Object.defineProperty(window.navigator, 'serviceWorker', prevSwDescriptor);
    } else {
      delete (window.navigator as unknown as { serviceWorker?: unknown }).serviceWorker;
    }
    if (prevOnLineDescriptor) {
      Object.defineProperty(window.navigator, 'onLine', prevOnLineDescriptor);
    }
  });

  it('registers /sw.js, sends REGISTER_MEDIA_ORIGIN when R2 URL is configured, toggles offline banner, and NEVER polls /api/auth/me', async () => {
    vi.stubEnv('NEXT_PUBLIC_MEDIA_BASE_URL', 'https://media.zaty.example');
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const postMessageMock = vi.fn();
    const registerMock = vi.fn(async () => ({
      active: { postMessage: postMessageMock },
    }));
    Object.defineProperty(window.navigator, 'serviceWorker', {
      configurable: true,
      value: {
        controller: { postMessage: postMessageMock },
        ready: Promise.resolve({ active: { postMessage: postMessageMock } }),
        register: registerMock,
      },
    });

    render(
      <ClientShellProvider>
        <p>محتوى الاختبار</p>
      </ClientShellProvider>,
    );

    await waitFor(() => {
      expect(registerMock).toHaveBeenCalledWith('/sw.js', { scope: '/' });
    });
    await waitFor(() => {
      expect(postMessageMock).toHaveBeenCalledWith({
        type: 'REGISTER_MEDIA_ORIGIN',
        origin: 'https://media.zaty.example',
      });
    });

    // Phase 1 rule: MUST NOT poll /api/auth/me on mount
    expect(fetchSpy).not.toHaveBeenCalled();

    // Online initially -> no offline banner
    expect(screen.queryByTestId('offline-banner')).not.toBeInTheDocument();

    // Simulate going offline and back online
    act(() => {
      Object.defineProperty(window.navigator, 'onLine', {
        configurable: true,
        get: () => false,
      });
      window.dispatchEvent(new Event('offline'));
    });
    expect(screen.getByTestId('offline-banner')).toBeInTheDocument();

    act(() => {
      Object.defineProperty(window.navigator, 'onLine', {
        configurable: true,
        get: () => true,
      });
      window.dispatchEvent(new Event('online'));
    });
    expect(screen.queryByTestId('offline-banner')).not.toBeInTheDocument();
  });
});
