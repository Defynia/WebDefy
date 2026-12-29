import path from 'node:path';
import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL (p. ej. https://defynia.com) activa canonical y og:image. BASE_PATH sirve para publicar en una subcarpeta.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  integrations: [react()],
  build: { assets: 'static' },
  // Al pasar el puntero por un enlace interno se descarga su página: la navegación se siente inmediata.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Tipografías: Astro las descarga al compilar y las sirve desde el propio sitio (el navegador no llama a Google Fonts).
  // El tema de Tailwind las toma de estas variables (global.css: font-sans y font-mono).
  fonts: [
    { provider: fontProviders.fontsource(), name: 'Inter', cssVariable: '--font-inter', weights: ['400 700'], styles: ['normal'], subsets: ['latin'], fallbacks: ['Arial', 'sans-serif'] },
    { provider: fontProviders.fontsource(), name: 'IBM Plex Mono', cssVariable: '--font-plex', weights: [500], styles: ['normal'], subsets: ['latin'], fallbacks: ['Consolas', 'monospace'] },
  ],
  // Tailwind 4: sin tailwind.config.js; el tema está en src/styles/global.css.
  // @insignias: imágenes de certificaciones (Certs.astro); las pruebas usan otra carpeta con CERTS_DIR.
  vite: { resolve: { alias: { '@insignias': path.resolve(process.env.CERTS_DIR || 'src/certificaciones') } }, plugins: [tailwindcss()], build: { chunkSizeWarningLimit: 700 } }, // three.js (escudo 3D) se carga aparte y pesa ~620 kB
});
