import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        demoJasa: resolve(__dirname, 'demo-jasa.html'),
        demoKuliner: resolve(__dirname, 'demo-kuliner.html'),
      },
    },
  },
});
