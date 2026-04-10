import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    alias: {
      '@core': path.resolve(process.cwd(), 'core'),
    },
  },
});
