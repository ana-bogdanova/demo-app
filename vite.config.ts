import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Cloudflare Workers Static Assets serves whatever is in this directory
    // (see wrangler.toml -> [assets].directory).
    outDir: 'dist',
  },
});
