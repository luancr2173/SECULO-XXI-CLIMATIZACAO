import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      three: resolve(process.cwd(), 'vendor/three/three.module.js'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        index: resolve(process.cwd(), 'index.html'),
        servicos: resolve(process.cwd(), 'servicos.html'),
        planos: resolve(process.cwd(), 'planos.html'),
        contato: resolve(process.cwd(), 'contato.html'),
        sobre: resolve(process.cwd(), 'sobre.html'),
      },
    },
  },
});
