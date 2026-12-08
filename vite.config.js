import { defineConfig } from 'vite';

export default defineConfig({
  base: '/GENESIS/',
  server: {
    port: 5188,
    strictPort: false,
    host: '127.0.0.1'
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 0
  }
});
