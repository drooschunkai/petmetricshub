import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig} from 'vite';

// Dynamically discover all .html files in the root folder so Vercel / vite build includes them
const htmlInputs = fs
  .readdirSync(__dirname)
  .filter((file) => file.endsWith('.html'))
  .reduce((acc, file) => {
    const name = file === 'index.html' ? 'main' : file.replace('.html', '');
    acc[name] = path.resolve(__dirname, file);
    return acc;
  }, {} as Record<string, string>);

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: htmlInputs,
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
