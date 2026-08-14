/// <reference types="vitest" />

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'url';
import eslint from 'vite-plugin-eslint';
import StylelintPlugin from 'vite-plugin-stylelint';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    eslint(),
    StylelintPlugin({
      fix: false,
      quiet: false,
    }),
  ],

  // ✅ IMPORTANT: Fix port conflict
  server: {
    port: 5173,
    strictPort: true, // prevents fallback to 3000
  },

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      'test-utils': fileURLToPath(
        new URL('./src/helpers/test-utils.jsx', import.meta.url)
      ),
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        // optional global styles
        // additionalData: `@import "./src/styles/variables";`,
      },
    },
  },

  test: {
    globals: true,
    environment: 'jsdom',
    coverage: {
      reporter: ['text', 'json', 'html'],
    },
    setupFiles: ['./vitest.setup.js'],
  },
});