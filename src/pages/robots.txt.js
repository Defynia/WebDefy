import { url } from '../scripts/url.js';

export function GET({ site }) {
  const map = site ? `\nSitemap: ${new URL(url('sitemap.xml'), site).href}` : '';
  return new Response(`User-agent: *\nAllow: /${map}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
