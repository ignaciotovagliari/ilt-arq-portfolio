import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const hasPortrait = fs.existsSync(path.resolve(__dirname, 'public/portrait.jpg'));

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/ilt-arq-portfolio/' : '/',
  define: {
    __HAS_PORTRAIT__: JSON.stringify(hasPortrait),
  },
  plugins: [react(), tailwindcss()],
}));
