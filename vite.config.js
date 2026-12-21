import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'node:path'

// GitHub Pages serves the site at /curate-tile-site/. If a custom domain is
// added later, change BASE to '/'.
const BASE = '/curate-tile-site/';

// Image paths in src are written as "/images/..."; prefix them with BASE.
const prefixImages = {
  name: 'prefix-image-paths',
  enforce: 'pre',
  transform(code, id) {
    if (!id.includes('/src/') || BASE === '/') return null;
    return code.replace(/(["'`])\/images\//g, `$1${BASE}images/`);
  },
};

export default defineConfig({
  base: BASE,
  plugins: [prefixImages, react()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
});
