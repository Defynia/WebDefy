import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// SITE_URL (p. ej. https://defynia.com) activa canonical y og:image. BASE_PATH sirve para publicar en una subcarpeta.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  integrations: [react()],
  build: { assets: 'static' },
  vite: { build: { chunkSizeWarningLimit: 700 } }, // three.js (escudo 3D) se carga aparte y pesa ~620 kB
});
