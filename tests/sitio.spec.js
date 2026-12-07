// Pruebas de la sección 9 de docs/PLAN.md. Corren en escritorio y en celular (playwright.config.js).
import { test, expect } from '@playwright/test';
import * as site from '../src/content/site.js';

const PAGES = ['/', ...site.products.map((p) => `/${p.slug}/`), '/aviso-de-privacidad/'];
const VENDORS = /(^|\.)(fortinet|sentinelone|arubanetworks|hpe|nutanix|veeam|microsoft|lenovo|objectfirst)\.com$/i;

// Clarity nunca sale a internet en las pruebas: se intercepta y se registra.
async function stubClarity(page) {
  const hits = [];
  await page.route(/clarity\.ms/, (route) => {
    hits.push(route.request().url());
    route.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
  });
  return hits;
}
// Para las pruebas que no son de Clarity: el aviso de cookies ya contestado («Rechazar»).
const rejectCookies = (page) => page.addInitScript(() => { try { localStorage.setItem('defy-cookies', 'denied'); } catch {} });

// Texto de la página, incluido el oculto, sin scripts ni estilos.
const pageText = (page) => page.evaluate(() => {
  const body = document.body.cloneNode(true);
  body.querySelectorAll('script, style, template').forEach((n) => n.remove());
  return body.textContent.replace(/\s+/g, ' ');
});

// Textos de todo dato con `pendiente: true` en site.js.
function pendingTexts(node, out = []) {
  if (Array.isArray(node)) node.forEach((n) => pendingTexts(n, out));
  else if (node && typeof node === 'object') {
    if (node.pendiente) for (const k of ['valor', 'incluye', 'title', 'titulo', 'texto', 'url']) if (node[k]) out.push(node[k]);
    Object.values(node).forEach((n) => pendingTexts(n, out));
  }
  return out;
}

test.beforeEach(async ({ page }) => { await stubClarity(page); });

test('1. En scroll 0 se ven el h1 y el subtítulo del hero', async ({ page }) => {
  await rejectCookies(page);
  await page.goto('/');
  expect(await page.evaluate(() => scrollY)).toBe(0);
  const h1 = page.locator('h1');
  await expect(h1).toHaveText(site.hero.title);
  await expect(h1).toBeInViewport();
  await expect(page.locator('.hero__sub')).toHaveText(site.hero.sub);
  await expect(page.locator('.hero__sub')).toBeInViewport();
  for (const el of [h1, page.locator('.hero__sub')]) {
    expect(Number(await el.evaluate((e) => getComputedStyle(e).opacity))).toBe(1);
  }
});

test('2. El menú lleva a cada sección y a las 5 marcas; sin enlaces rotos ni a fabricantes', async ({ page, request, isMobile }) => {
  await rejectCookies(page);
  await page.goto('/');
  // Cada ancla del menú existe en el inicio.
  for (const [, id] of site.nav.links) {
    await expect(page.locator(`#nav-menu a[href="/#${id}"], #nav-menu button[aria-controls="nav-marcas"]`).first()).toHaveCount(1);
    await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
  }
  // Las 5 páginas de marca están en el desplegable.
  const brandHrefs = await page.locator('#nav-marcas a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  for (const p of site.products) expect(brandHrefs).toContain(`/${p.slug}/`);

  // Navegar de verdad con el menú.
  if (isMobile) await page.locator('.nav__toggle').click();
  await page.locator('#nav-menu a[href="/#necesidades"]').click();
  await expect(page).toHaveURL(/#necesidades$/);
  await expect(page.locator('#necesidades h2')).toBeInViewport();
  // La barra se esconde al bajar; un poco de scroll hacia arriba la regresa.
  await page.evaluate(() => scrollBy(0, -120));
  await expect(page.locator('#nav')).not.toHaveClass(/nav--hidden/);
  if (isMobile) await page.locator('.nav__toggle').click();
  await page.locator('.nav__drop-btn').click();
  await page.locator('#nav-marcas a[href="/sentinelone/"]').click();
  await expect(page).toHaveURL(/\/sentinelone\/$/);
  await expect(page.locator('h1')).toHaveText('SentinelOne');

  // Todos los enlaces de todas las páginas.
  const checked = new Map();
  for (const path of PAGES) {
    await page.goto(path);
    const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.href));
    for (const href of hrefs) {
      const u = new URL(href);
      if (u.protocol === 'mailto:' || u.protocol === 'tel:') continue;
      expect(VENDORS.test(u.hostname), `${path} enlaza a un fabricante: ${href}`).toBe(false);
      expect(u.origin, `${path} enlaza fuera del sitio: ${href}`).toBe(new URL(page.url()).origin);
      if (!checked.has(u.pathname)) checked.set(u.pathname, (await request.get(u.pathname)).status());
      expect(checked.get(u.pathname), `enlace roto en ${path}: ${href}`).toBe(200);
      if (u.hash) {
        const target = await request.get(u.pathname).then((r) => r.text());
        expect(target.includes(`id="${decodeURIComponent(u.hash.slice(1))}"`), `ancla rota en ${path}: ${href}`).toBe(true);
      }
    }
  }
});

test('2b. La barra se esconde al bajar y vuelve al subir', async ({ page }) => {
  await rejectCookies(page);
  await page.goto('/');
  const nav = page.locator('#nav');
  await page.evaluate(() => scrollTo(0, 900));
  await expect(nav).toHaveClass(/nav--hidden/);
  await expect(nav).not.toBeInViewport();
  await page.evaluate(() => scrollBy(0, -200));
  await expect(nav).not.toHaveClass(/nav--hidden/);
  await expect(nav).toBeInViewport();
});

test('3. Sin afirmaciones retiradas, sin «Lorem» y sin datos pendientes', async ({ page }) => {
  await rejectCookies(page);
  const banned = ['servidores en México', 'menos de un día hábil', '9×', 'gama media', 'Security Compute Rating', 'Lorem',
    'NP7', 'CP9', 'serie 730', '9.3', '1U', '2U', '4 nodos', 'te contacta', 'Tu información'];
  const pending = pendingTexts(site);
  expect(pending).toContain('10 años de experiencia');
  for (const path of PAGES) {
    await page.goto(path);
    const text = await pageText(page);
    for (const s of [...banned, ...pending]) expect(text, `«${s}» aparece en ${path}`).not.toContain(s);
  }
});

test('4. El formulario valida sus 8 campos y confirma el envío', async ({ page }) => {
  await rejectCookies(page);
  let sent = null;
  await page.route('**/contacto.php', (route) => {
    sent = route.request().postData();
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await page.goto('/#contacto');
  const form = page.locator('form.form');
  await page.waitForFunction(() => !document.querySelector('form.form').closest('astro-island').hasAttribute('ssr')); // ya hidratado
  await form.locator('[name="telefono"]').fill('abc');
  await form.locator('[name="telefono"]').blur(); // el error del teléfono aparece al salir y mueve el botón
  await form.getByRole('button', { name: site.form.submit }).click();
  for (const name of ['tipo', 'interes', 'nombre', 'empresa', 'correo', 'telefono', 'mensaje', 'privacidad']) {
    await expect(form.locator(`#${name}-error`), `sin error en ${name}`).toBeVisible();
  }
  await expect(form.locator('.form__status')).toHaveText(site.form.status.check);
  expect(sent).toBeNull();

  await form.locator('[name="tipo"]').selectOption('Diagnóstico');
  await form.locator('[name="interes"]').selectOption('Fortinet');
  await form.locator('[name="nombre"]').fill('Ana López');
  await form.locator('[name="empresa"]').fill('Despacho López');
  await form.locator('[name="correo"]').fill('ana@despacho.com');
  await form.locator('[name="telefono"]').fill('33 1234 5678');
  await form.locator('[name="mensaje"]').fill('Queremos revisar la seguridad de la oficina.');
  await form.locator('[name="privacidad"]').check();
  await form.getByRole('button', { name: site.form.submit }).click();
  await expect(form.locator('.form__status')).toHaveText(site.form.status.ok);
  for (const v of ['Diagn', 'Fortinet', 'Ana L', 'ana@despacho.com', 'privacidad']) expect(sent).toContain(v);
});

test('4b. «Solicitar asesoría sobre [marca]» llega con la marca elegida', async ({ page }) => {
  await rejectCookies(page);
  await page.goto('/veeam/');
  await page.waitForLoadState('networkidle');
  await page.getByRole('link', { name: site.brandPage.cta('Veeam') }).first().click();
  await expect(page.locator('[name="interes"]')).toHaveValue('Veeam');
  await expect(page.locator('[name="tipo"]')).toHaveValue('Asesoría');
});

test.describe('5. Movimiento reducido', () => {
  test.use({ reducedMotion: 'reduce' });
  test('el contenido se ve completo sin animación', async ({ page }) => {
    await rejectCookies(page);
    for (const path of ['/', '/sentinelone/']) {
      await page.goto(path);
      await expect(page.locator('html')).toHaveClass(/reduce-motion/);
      const hidden = await page.evaluate(() => [...document.querySelectorAll('main h1, main h2, main h3, main h4, main p, main li, .tile')]
        .filter((el) => el.getClientRects().length && !el.closest('[aria-hidden="true"], .form__hp'))
        .filter((el) => { for (let e = el; e; e = e.parentElement) if (getComputedStyle(e).opacity === '0') return true; return false; })
        .map((el) => el.textContent.trim().slice(0, 60)));
      expect(hidden, `elementos invisibles en ${path}`).toEqual([]);
    }
  });
});

test('6. Sin WebGL: carga el texto y el escudo se queda como imagen fija', async ({ page }) => {
  await rejectCookies(page);
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) { return /webgl/i.test(type) ? null : get.call(this, type, ...rest); };
  });
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText(site.hero.title);
  await expect(page.locator('.hero__shield-fallback')).toBeVisible();
  await page.waitForTimeout(1500);
  await expect(page.locator('.hero__stage canvas')).toHaveCount(0);
});

test('7. Todo se recorre con teclado', async ({ page, isMobile }) => {
  await rejectCookies(page);
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  if (!isMobile) {
    await page.locator('.nav__drop-btn').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.nav__drop-btn')).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await expect(page.locator('#nav-marcas a').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.locator('.nav__drop-btn')).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('.nav__drop-btn')).toBeFocused();
  }
  // Recorre la página con Tab: cada elemento enfocado se ve, y se llega al formulario y al pie.
  await page.locator('.skip').focus();
  const seen = new Set();
  for (let i = 0; i < 400; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      const r = el.getBoundingClientRect();
      return { key: el.outerHTML.slice(0, 80), w: r.width, h: r.height, submit: el.matches('form.form button[type="submit"]'), legal: el.matches('.footer__legal') };
    });
    expect(info.w * info.h, `foco sin tamaño visible: ${info.key}`).toBeGreaterThan(0);
    if (info.submit) seen.add('submit');
    if (info.legal) { seen.add('footer'); break; }
  }
  expect([...seen]).toEqual(['submit', 'footer']);
});

test('8. Clarity no se carga sin consentimiento y sí después de aceptar', async ({ page }) => {
  const hits = [];
  await page.unrouteAll();
  await page.route(/clarity\.ms/, (route) => { hits.push(route.request().url()); route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }); });
  await page.goto('/');
  const banner = page.locator('#cookies');
  await expect(banner).toBeVisible();
  await page.waitForTimeout(1000);
  expect(hits).toEqual([]);
  expect(await page.evaluate(() => typeof window.clarity)).toBe('undefined');

  await banner.getByRole('button', { name: site.cookies.accept }).click();
  await expect(banner).toBeHidden();
  await expect.poll(() => hits.length).toBeGreaterThan(0);
  expect(hits[0]).toContain('clarity.ms/tag/prueba');

  // La elección se recuerda; desde el pie se puede retirar.
  hits.length = 0;
  await page.reload();
  await expect(banner).toBeHidden();
  await expect.poll(() => hits.length).toBeGreaterThan(0);
  await page.locator('[data-cookies="open"]').click();
  await banner.getByRole('button', { name: site.cookies.reject }).click();
  expect(await page.evaluate(() => localStorage.getItem('defy-cookies'))).toBe('denied');
  hits.length = 0;
  await page.reload();
  await page.waitForTimeout(1000);
  expect(hits).toEqual([]);
});

test('9. Sin errores en la consola', async ({ page }) => {
  await rejectCookies(page);
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${page.url()}: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${page.url()}: ${e.message}`));
  for (const path of PAGES) {
    await page.goto(path);
    // Recorre la página para que carguen los capítulos, renders y diagramas.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.8) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    });
    await page.waitForTimeout(500);
  }
  expect(errors).toEqual([]);
});

// Insignias: la compilación de prueba usa tests/insignias (todas menos la de HPE Aruba ClearPass).
const style = (loc) => loc.evaluate((e) => { const s = getComputedStyle(e); return { filter: s.filter, opacity: s.opacity }; });
const GRAY = { filter: 'grayscale(1)', opacity: '0.6' };
const COLOR = { filter: 'grayscale(0)', opacity: '1' };

test('10. Insignias: en gris y a color con hover y con foco (escritorio); a color en celular', async ({ page, isMobile }) => {
  await rejectCookies(page);
  await page.goto('/');
  const badges = page.locator('#por-que .cert img');
  // Solo las que tienen imagen: falta la de HPE Aruba, no queda hueco.
  await expect(badges).toHaveCount(site.certificaciones.length - 1);
  await expect(page.locator('#por-que .certs__text')).toHaveText(site.certificacionesTexto);
  for (const c of site.certificaciones.filter((x) => x.archivo !== 'hpe-clearpass')) {
    await expect(page.getByAltText(c.nombre, { exact: true })).toHaveCount(1);
  }
  if (isMobile) {
    expect(await style(badges.first())).toEqual(COLOR);
    return;
  }
  const [first, second] = [badges.nth(0), badges.nth(1)];
  await first.scrollIntoViewIfNeeded();
  expect(await style(first)).toEqual(GRAY);
  await first.hover();
  await expect.poll(() => style(first)).toEqual(COLOR);
  await expect(page.locator('#por-que .cert__tip').first()).toBeVisible();
  // Con el teclado: Tab desde la primera insignia enfoca la segunda, que pasa a color y muestra su nombre.
  await page.mouse.move(0, 0);
  await first.focus();
  await page.keyboard.press('Tab');
  await expect(second).toBeFocused();
  await expect.poll(() => style(second)).toEqual(COLOR);
  await expect(page.locator('#por-que .cert__tip').nth(1)).toBeVisible();
});

test('10b. Insignias por marca; sin imágenes no hay franja ni imágenes rotas', async ({ page }) => {
  await rejectCookies(page);
  const count = { fortinet: 2, nutanix: 3, aruba: 0, sentinelone: 0, veeam: 0 };
  for (const [slug, n] of Object.entries(count)) {
    await page.goto(`/${slug}/`);
    await expect(page.locator('.cert img')).toHaveCount(n);
    await expect(page.locator('.certs')).toHaveCount(n ? 1 : 0);
  }
  // Ninguna imagen rota en el inicio ni en las páginas de marca.
  for (const path of PAGES) {
    await page.goto(path);
    const broken = await page.locator('img').evaluateAll(async (imgs) => {
      await Promise.all(imgs.map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); }));
      return imgs.filter((i) => !i.naturalWidth).map((i) => i.src);
    });
    expect(broken, path).toEqual([]);
  }
});
