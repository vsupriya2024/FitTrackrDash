import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react() as any],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './client/src/test/setup.ts',
    include: ['client/**/*.{test,spec}.{ts,tsx}', 'shared/**/*.{test,spec}.{ts,tsx}'],
    exclude: ['node_modules', 'dist', '.cache'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json'],
      include: [
        'client/src/**/*.{ts,tsx}',
        'shared/**/*.{ts,tsx}',
      ],
      exclude: [
        'node_modules/',
        'dist/',
        'client/src/test/',
        '**/*.d.ts',
        '**/*.config.*',
        '**/mockData/',
        'client/src/main.tsx',
        'server/index.ts',
        'client/src/components/examples/**',
        '.cache/**',
        '**/*.test.{ts,tsx}',
        '**/*.spec.{ts,tsx}',
      ],
      thresholds: {
        lines: 30,
        functions: 25,
        branches: 25,
        statements: 30,
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './client/src'),
      '@shared': path.resolve(__dirname, './shared'),
    },
  },
});
