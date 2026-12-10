import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';

// SITE_URL (p. ej. https://defynia.com) activa canonical y og:image. BASE_PATH sirve para publicar en una subcarpeta.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  integrations: [react()],
  build: { assets: 'static' },
  // Al pasar el puntero por un enlace interno se descarga su página: la navegación se siente inmediata.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Tipografías: Astro las descarga al compilar y las sirve desde el propio sitio (el navegador no llama a Google Fonts).
  fonts: [
    { provider: fontProviders.fontsource(), name: 'Sofia Sans', cssVariable: '--font-sans', weights: ['400 900'], styles: ['normal'], subsets: ['latin'], fallbacks: ['Arial', 'sans-serif'] },
    { provider: fontProviders.fontsource(), name: 'IBM Plex Mono', cssVariable: '--font-mono', weights: [500], styles: ['normal'], subsets: ['latin'], fallbacks: ['Consolas', 'monospace'] },
  ],
  vite: { build: { chunkSizeWarningLimit: 700 } }, // three.js (escudo 3D) se carga aparte y pesa ~620 kB
});
