import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const apiTarget = 'http://localhost:8080';

const proxyPrefixes = [
  '/api',
  '/auth',
  '/oauth2',
  '/login/oauth2',
  '/changelog.md',
  '/no-access',
];

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
    proxy: Object.fromEntries(
      proxyPrefixes.map((prefix) => [
        prefix,
        { target: apiTarget, changeOrigin: false },
      ])
    ),
  },
  build: {
    outDir: 'build',
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
