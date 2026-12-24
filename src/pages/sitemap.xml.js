// Sitemap con todas las páginas. Necesita SITE_URL (URLs absolutas); sin él sale vacío, igual que el sitio sale con noindex.
import { products, modules, solutions, guides, guidesPage, visible } from '../content/site.js';
import { url } from '../scripts/url.js';

export function GET({ site }) {
  const paths = ['', 'nosotros/', 'servicios/', ...solutions.map((s) => `${s.slug}/`), ...products.map((p) => `${p.slug}/`),
    ...modules.map((m) => `${m.marca}/${m.slug}/`),
    'evaluacion/', 'preguntas-frecuentes/', 'equipos/', ...(visible(guidesPage) ? ['guias/', ...guides.map((g) => `${g.slug}/`)] : []),
    'aviso-de-privacidad/'];
  const urls = site ? paths.map((p) => `  <url><loc>${new URL(url(p), site).href}</loc></url>`).join('\n') : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
