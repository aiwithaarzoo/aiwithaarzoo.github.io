import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Relative base so the build works at username.github.io/ and at username.github.io/<repo>/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});