import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { autoEditableTranslationsPlugin } from './vite-plugin-auto-editable-translations.js';

export default defineConfig({
  plugins: [
    react(),
    autoEditableTranslationsPlugin()
  ],
  resolve: {
    alias: [
      { find: '@', replacement: path.resolve(__dirname, './src') }
    ]
  },
  server: {
    watch: {
      usePolling: true,
    },
  },
  assetsInclude: ['**/*.json'],
  // Add environment variable configuration
  envDir: '.',
  envPrefix: 'VITE_'
});