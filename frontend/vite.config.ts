import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  base: mode === 'vercel' ? '/' : '/static/',
  build: {
    outDir: mode === 'vercel' ? 'dist' : '../static',
    emptyOutDir: true,
  },
  server: {
    proxy: {
      '/jobs': 'http://127.0.0.1:8000',
      '/docs': 'http://127.0.0.1:8000',
      '/openapi.json': 'http://127.0.0.1:8000',
      '/redoc': 'http://127.0.0.1:8000',
    },
  },
}));
