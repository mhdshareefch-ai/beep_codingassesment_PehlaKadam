import { defineConfig } from 'vite';

export default defineConfig({
  base: '/static/',
  build: { outDir: '../static', emptyOutDir: true },
  server: { proxy: { '/jobs': 'http://127.0.0.1:8000', '/docs': 'http://127.0.0.1:8000' } },
});
