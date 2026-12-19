import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use root base path on Netlify, repository subpath on GitHub Pages.
const isNetlify =
  process.env.NETLIFY === 'true' || process.env.DEPLOY_TARGET === 'netlify';

export default defineConfig({
  base: isNetlify ? '/' : '/pace-computers-website/',
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
