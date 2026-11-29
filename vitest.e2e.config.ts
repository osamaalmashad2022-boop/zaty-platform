import path from 'node:path';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['e2e/helpers/setupE2e.ts'],
    testTimeout: 20000,
    include: ['e2e/**/*.e2e.test.ts', 'e2e/**/*.e2e.test.tsx'],
  },
});
