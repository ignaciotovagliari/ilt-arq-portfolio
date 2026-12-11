import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/ilt-arq-portfolio/' : '/',
  plugins: [react(), tailwindcss()],
}));
