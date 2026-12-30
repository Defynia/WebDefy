// Pruebas del sitio (rediseño v2). Corren en escritorio y en celular (playwright.config.js).
// Buscan por id, rol, nombre accesible y texto de site.js, nunca por clases de estilo: así sobreviven a un cambio de
// CSS (p. ej. la migración a Tailwind) y sirven de red de seguridad mientras se hace.
import { test, expect } from '@playwright/test';
import * as site from '../src/content/site.js';

const PAGES = ['/', '/nosotros/', '/servicios/', ...site.solutions.map((s) => `/${s.slug}/`), ...site.products.map((p) => `/${p.slug}/`),
  ...site.modules.map((m) => `/${m.marca}/${m.slug}/`),
  '/evaluacion/', '/preguntas-frecuentes/', '/equipos/', '/aviso-de-privacidad/'];
// Página de solución donde vive el capítulo (animación) de cada marca: la primera que la incluye.
const homeOf = (slug) => site.solutions.find((s) => s.marcas.includes(slug)).slug;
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
// Turnstile (captcha) es un servicio externo y su clave solo acepta defynia.com: en las pruebas su script se sustituye
// por uno que da por buena la verificación (el servidor real es quien la revisa).
test.beforeEach(({ page }) => page.route(/challenges\.cloudflare\.com/, (route) => route.fulfill({ contentType: 'application/javascript',
  body: `document.querySelector('.cf-turnstile').insertAdjacentHTML('beforeend', '<input type="hidden" name="cf-turnstile-response" value="prueba">')` })));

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

// ¿El elemento y todos sus ancestros tienen opacidad 1? (las entradas animadas parten de 0)
const opaque = (el) => el.evaluate((e) => { for (let n = e; n; n = n.parentElement) if (getComputedStyle(n).opacity !== '1') return false; return true; });
// Lleva el scroll a una fracción del recorrido fijo de un capítulo (0 = recién fijado, 1 = a punto de soltarse).
const scrollChapter = (page, id, f) => page.evaluate(([id, f]) => {
  document.documentElement.style.scrollBehavior = 'auto';
  const c = document.getElementById(id);
  scrollTo(0, c.offsetTop + (c.offsetHeight - innerHeight) * f);
}, [id, f]);
const overflowX = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

test.beforeEach(async ({ page }) => { await stubClarity(page); });

test('1. Al cargar se ven el titular y el subtítulo del hero', async ({ page }) => {
  await rejectCookies(page);
  await page.goto('/');
  expect(await page.evaluate(() => scrollY)).toBe(0);
  const h1 = page.locator('h1');
  const sub = page.getByText(site.hero.sub, { exact: true });
  await expect(h1).toHaveText(site.hero.title);
  for (const el of [h1, sub]) {
    await expect(el).toBeInViewport();
    await expect.poll(() => opaque(el)).toBe(true);
  }
  // Cada verbo del titular lleva a la página de su solución.
  for (const v of site.chapters.verbos) {
    await expect(h1.getByRole('link', { name: v.dice, exact: true })).toHaveAttribute('href', `/${v.solucion}/`);
  }
});

test('2. El menú lleva a cada sección, solución y marca; sin enlaces rotos ni a fabricantes', async ({ page, request }) => {
  test.setTimeout(240_000); // recorre todas las páginas
  await rejectCookies(page);
  await page.goto('/');
  const menu = page.locator('#nav-menu');
  const sub = page.locator('#nav-soluciones');
  // En pantalla ancha la lista va en línea; en celular es un popover que abre el botón «Menú».
  const openMenu = async () => { if (!(await menu.isVisible())) await page.getByRole('button', { name: site.nav.menu }).click(); };
  // Abre el panel y pulsa el enlace; si la entrada del logo aún mueve la barra, lo reintenta.
  const go = (label, panel, href) => expect(async () => {
    await page.waitForLoadState(); // antes de que cargue nav.js, en pantalla ancha todavía se ve el botón «Menú»
    await openMenu();
    if (!(await panel.isVisible())) await page.getByRole('button', { name: label }).click({ timeout: 2000 });
    await panel.locator(`a[href="${href}"]`).click({ timeout: 2000 });
  }).toPass({ timeout: 30_000 });
  // «Soluciones» lleva a las 4 soluciones y a las 5 marcas.
  const hrefs = await sub.locator('a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  for (const x of [...site.solutions, ...site.products]) expect(hrefs).toContain(`/${x.slug}/`);
  // Las anclas de «Empresa» existen en el inicio.
  for (const [, to] of site.nav.links.filter(([, to]) => to.startsWith('#'))) await expect(page.locator(`[id="${to.slice(1)}"]`)).toHaveCount(1);

  // Navegar de verdad con el menú.
  await go(site.nav.servicios, page.locator('#nav-servicios'), '/servicios/');
  await expect(page).toHaveURL(/\/servicios\/$/);
  await expect(page.locator('h1')).toHaveText(site.services.title);
  await go(site.nav.soluciones, sub, '/sentinelone/');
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
      if (site.contact.redes.some((r) => r.url === href)) continue; // redes sociales de la empresa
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

test('2c. Una dirección que no existe muestra la página de error del sitio', async ({ page }) => {
  await rejectCookies(page);
  expect((await page.goto('/no-existe/')).status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(site.notFound.title);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await page.waitForLoadState();
  await page.getByRole('link', { name: site.notFound.home }).click();
  await expect(page.locator('#hero-title')).toBeVisible();
});

test('2b. La barra se esconde al bajar y vuelve al subir', async ({ page }) => {
  await rejectCookies(page);
  await page.goto('/');
  const nav = page.locator('#nav');
  await expect(nav).toBeInViewport();
  await page.evaluate(() => scrollTo(0, 900));
  await expect(nav).not.toBeInViewport();
  await page.evaluate(() => scrollBy(0, -200));
  await expect(nav).toBeInViewport();
});

test('3. Sin afirmaciones retiradas, sin «Lorem» y sin datos pendientes', async ({ page }) => {
  test.setTimeout(240_000); // recorre todas las páginas
  await rejectCookies(page);
  const banned = ['servidores en México', 'menos de un día hábil', '9×', 'gama media', 'Security Compute Rating', 'Lorem',
    'NP7', 'CP9', 'serie 730', '9.3', '1U', '2U', '4 nodos', 'te contacta', 'Tu información',
    'Best Seller', 'por validar', 'por confirmar']; // «Best Seller» era el equipo más vendido (FortiGate 60F), no un reconocimiento de Fortinet
  const pending = pendingTexts(site);
  for (const path of PAGES) {
    await page.goto(path);
    const text = await pageText(page);
    for (const s of [...banned, ...pending]) expect(text, `«${s}» aparece en ${path}`).not.toContain(s);
  }
});

test('4. El formulario valida, trae elegidos el tipo y el interés, y confirma el envío', async ({ page }) => {
  await rejectCookies(page);
  let sent = null;
  const captcha = [];
  page.on('request', (r) => { if (r.url().includes('challenges.cloudflare.com')) captcha.push(r.url()); });
  await page.route('**/contacto.php', (route) => {
    sent = route.request().postData();
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await page.goto('/#contacto');
  const form = page.locator('#contacto form');
  await page.waitForFunction(() => !document.querySelector('#contacto form').closest('astro-island').hasAttribute('ssr')); // ya hidratado
  const submit = form.getByRole('button', { name: site.form.submit });
  expect(captcha, 'la verificación no se descarga hasta usar el formulario').toEqual([]);
  await form.locator('[name="telefono"]').fill('abc');
  await expect.poll(() => captcha.length).toBe(1);
  await form.locator('[name="telefono"]').blur(); // el error del teléfono aparece al salir y mueve el botón
  await submit.click();
  for (const name of ['interes', 'nombre', 'empresa', 'correo', 'telefono', 'mensaje', 'privacidad']) {
    await expect(form.locator(`#${name}-error`), `sin error en ${name}`).toBeVisible();
  }
  await expect(form.getByRole('status')).toHaveText(site.form.status.check);
  expect(sent).toBeNull();
  // Tipo de solicitud llega elegido (asesoría); el interés se elige tocando una opción.
  await expect(form.locator('[name="tipo"]:checked')).toHaveValue(site.form.tipos[0]);
  // «Otro» abre un campo para escribir lo que busca y se envía como «Otro: …».
  await form.getByText(site.form.labels.other, { exact: true }).click();
  await form.locator('[name="interes_otro"]').fill('Cámaras');
  await expect(form.locator('[name="interes"]:checked')).toHaveValue(`${site.form.labels.other}: Cámaras`);
  await form.getByText('Diagnóstico', { exact: true }).click();
  await form.getByText(site.form.labels.more).click();
  await form.getByText('Fortinet', { exact: true }).click();
  await form.locator('[name="nombre"]').fill('Ana López');
  await form.locator('[name="empresa"]').fill('Despacho López');
  await form.locator('[name="correo"]').fill('ana@despacho.com');
  await form.locator('[name="telefono"]').fill('33 1234 5678');
  await form.locator('[name="mensaje"]').fill('Queremos revisar la seguridad de la oficina.');
  await form.locator('[name="privacidad"]').check();
  await submit.click();
  await expect(form.getByRole('status')).toHaveText(site.form.status.ok);
  for (const v of ['Diagn', 'Fortinet', 'Ana L', 'ana@despacho.com', 'privacidad', 'cf-turnstile-response']) expect(sent).toContain(v);
});

test('4b. «Solicitar cotización de [marca]» llega con la marca elegida', async ({ page }) => {
  await rejectCookies(page);
  await page.goto('/veeam/');
  await page.waitForLoadState('networkidle');
  await page.getByRole('link', { name: site.brandPage.cta('Veeam') }).first().click();
  await expect(page.locator('[name="interes"]:checked')).toHaveValue('Veeam');
  await expect(page.locator('[name="tipo"]:checked')).toHaveValue(site.form.tipoIds.cotizacion);
});

test('4c. Cada servicio lleva al formulario con su interés elegido', async ({ page }) => {
  await rejectCookies(page);
  await page.goto('/servicios/');
  const items = page.locator('#servicios [id^="servicio-"]');
  await expect(items).toHaveCount(site.services.items.length);
  await page.waitForFunction(() => !document.querySelector('#contacto form').closest('astro-island').hasAttribute('ssr'));
  const s = site.services.items.find((x) => x.id === 'soporte');
  // Los servicios son un acordeón: el enlace de cada uno aparece al desplegarlo.
  const ask = async (id) => {
    const item = page.locator(`#servicio-${id}`);
    if (!(await item.getByRole('link').isVisible())) await item.locator('summary').click();
    await item.getByRole('link').click();
  };
  await ask('soporte');
  await expect(page.locator('[name="interes"]:checked')).toHaveValue(s.title);
  await expect(page.locator('[name="tipo"]:checked')).toHaveValue(site.form.tipoIds.cotizacion);
  // El de diagnóstico además cambia el tipo de solicitud.
  await ask('diagnostico');
  await expect(page.locator('[name="tipo"]:checked')).toHaveValue(site.form.tipoIds.diagnostico);
});

test('4d. Servicios: al abrir uno se cierra el anterior y el título pulsado no salta', async ({ page }) => {
  await rejectCookies(page);
  await page.goto('/servicios/');
  await expect(page.locator('[data-accordion] details[name]')).toHaveCount(0); // el script ya tomó el acordeón
  const items = page.locator('[data-accordion] details');
  const open = page.locator('[data-accordion] details[open]');
  for (const i of [2, 5, 1]) {
    // El título a media pantalla; se anota su posición en cada cuadro de la animación.
    const tops = await items.nth(i).evaluate(async (d) => {
      const s = d.querySelector('summary');
      scrollBy({ top: s.getBoundingClientRect().top - innerHeight * 0.4, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 400));
      const seen = [s.getBoundingClientRect().top];
      s.click();
      const end = performance.now() + 900;
      while (performance.now() < end) {
        await new Promise(requestAnimationFrame);
        seen.push(s.getBoundingClientRect().top);
      }
      return seen;
    });
    expect(Math.max(...tops) - Math.min(...tops)).toBeLessThanOrEqual(2);
    await expect(open).toHaveCount(1);
    await expect(items.nth(i)).toHaveAttribute('open');
  }
  // Pulsar el abierto lo cierra; pulsar dos seguidos deja solo el último.
  await items.nth(1).locator('summary').click();
  await expect(open).toHaveCount(0);
  await items.nth(3).evaluate((d) => { d.querySelector('summary').click(); d.nextElementSibling.querySelector('summary').click(); });
  await expect(open).toHaveCount(1);
  await expect(items.nth(4)).toHaveAttribute('open');
});

test('4e. Cada necesidad lleva a la página de su solución; cada servicio del inicio, a su servicio abierto', async ({ page }) => {
  await rejectCookies(page);
  for (const x of site.solutions) {
    await page.goto('/');
    await page.locator('#soluciones').getByRole('link', { name: x.frase }).click();
    await expect(page).toHaveURL(new RegExp(`/${x.slug}/$`));
    await expect(page.locator('h1')).toHaveText(x.nombre);
  }
  await page.goto('/');
  await page.locator('#servicios').getByRole('link', { name: site.services.home.items[0][1] }).click();
  await expect(page.locator('#servicio-administrados summary')).toBeInViewport();
  await expect(page.locator('#servicio-administrados')).toHaveAttribute('open');
});

test('4g. Los títulos del inicio aparecen completos, también su última palabra', async ({ page }) => {
  await rejectCookies(page);
  await page.goto('/');
  await page.waitForLoadState();
  for (const h of await page.locator('main section:not(#top) h2.type-title').all()) {
    const word = h.locator('.rv-word').last();
    if (!(await word.count())) continue;
    // Centrada en su recorte = completa. Se acerca en cada intento: la página cambia de alto cuando el 3D termina de cargar.
    await expect.poll(() => word.evaluate((w) => { w.scrollIntoView({ block: 'center', behavior: 'instant' }); const a = w.getBoundingClientRect(), b = w.parentElement.getBoundingClientRect(); return Math.abs(a.top + a.height / 2 - b.top - b.height / 2) < 2; }), await h.textContent()).toBe(true);
  }
});

test('4f. Los dibujos de las tarjetas del inicio se mueven a la vista y se detienen fuera de pantalla', async ({ page }) => {
  await rejectCookies(page);
  await page.goto('/');
  await page.waitForLoadState();
  await expect(page.locator('.live[aria-hidden="true"]')).toHaveCount(12);
  for (const [dibujo, pieza] of [['sectores', '.lv-wheel'], ['redes', '.lv-packet'], ['administrados', '.lv-sweep']]) {
    const live = page.locator(`[data-dibujo="${dibujo}"]`);
    const at = () => live.locator(pieza).first().evaluate((e) => getComputedStyle(e).transform);
    await live.scrollIntoViewIfNeeded();
    const start = await at();
    await expect.poll(at, dibujo).not.toBe(start);
    await page.locator('footer').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const still = await at();
    await page.waitForTimeout(500);
    expect(await at(), dibujo).toBe(still);
  }
});

test.describe('5. Movimiento reducido en el sistema', () => {
  test.use({ reducedMotion: 'reduce' });
  test('las animaciones siguen activas', async ({ page }) => {
    await rejectCookies(page);
    for (const path of ['/', '/ciberseguridad/', '/fortinet/']) {
      await page.goto(path);
      await expect(page.locator('html')).toHaveClass(/js-anim/);
      await expect(page.locator('html')).not.toHaveClass(/reduce-motion/);
    }
  });
});

test('6. Sin WebGL: carga el texto y aparece el mockup de la laptop, sin 3D', async ({ page }) => {
  await rejectCookies(page);
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) { return /webgl/i.test(type) ? null : get.call(this, type, ...rest); };
  });
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText(site.hero.title);
  await expect(page.locator('#top .mock-laptop')).toBeVisible();
  await page.waitForTimeout(1500);
  await expect(page.locator('#top canvas')).toHaveCount(0);
});

test('6b. Con 3D: el scroll recorre la empresa en miniatura y la barra lleva a cada parada', async ({ page }) => {
  test.setTimeout(90_000); // aquí el 3D lo dibuja el procesador (lite=1 lo permite)
  await rejectCookies(page);
  const modelo = ['empresa.json', 'empresa.bin', 'luz-', 'sombra.webp', 'sueltas.json', 'sueltas.bin', 'sueltas-'].map((f) => page.waitForResponse((r) => r.url().includes(`/empresa/${f}`), { timeout: 60_000 }));
  await page.goto('/?lite=1');
  await expect(page.locator('#top canvas')).toHaveCount(1, { timeout: 30_000 });
  for (const r of await Promise.all(modelo)) expect(r.ok(), r.url()).toBe(true);
  const { viaje } = site.hero;
  const top = page.locator('#top');
  await expect(top.getByRole('heading', { name: viaje.verbos[0] })).toBeHidden();
  for (const i of [1, 3]) {
    await page.evaluate((u) => { const s = document.getElementById('top'); scrollTo({ top: ((s.offsetHeight - innerHeight) * u) / 6.35, behavior: 'instant' }); }, i + 2);
    await expect(top.getByRole('heading', { name: viaje.verbos[i] })).toBeVisible({ timeout: 20_000 });
    await expect(page.locator('h1')).toBeHidden();
  }
  // Salir del recorrido y regresar no lo congela.
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect.poll(() => page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'paused' && !a.effect.target.closest('.hero, [data-off]') && a.effect.target.getBoundingClientRect().top < innerHeight && a.effect.target.getBoundingClientRect().bottom > 0).length), 'al saltar de golpe, lo que se ve no se queda en pausa (invisible)').toBe(0);
  await page.waitForTimeout(500);
  await page.evaluate(() => { const s = document.getElementById('top'); scrollTo({ top: ((s.offsetHeight - innerHeight) * 5) / 6.35, behavior: 'instant' }); });
  await expect(top.getByRole('heading', { name: viaje.verbos[3] })).toBeVisible({ timeout: 20_000 });
  await top.getByRole('button', { name: site.chapters.verbos[0].verbo }).click();
  await expect(top.getByRole('heading', { name: viaje.verbos[0] })).toBeVisible({ timeout: 20_000 });
  await expect(top.getByRole('link', { name: /ciberseguridad/ })).toBeVisible();
});

// Abiertos los 200 cuadros a la vez son más de 1 GB: Safari en iPhone cerraba la página al subir y bajar.
test('6c. Los renders 3D no llenan la memoria al subir y bajar', async ({ page }) => {
  await rejectCookies(page);
  await page.addInitScript(() => {
    const make = createImageBitmap;
    window.__bmp = { now: 0, max: 0 };
    window.createImageBitmap = async (...args) => {
      const bmp = await make(...args);
      const close = bmp.close.bind(bmp);
      __bmp.max = Math.max(__bmp.max, ++__bmp.now);
      bmp.close = () => { __bmp.now--; close(); };
      return bmp;
    };
  });
  await page.goto('/ciberseguridad/');
  const stage = page.locator('.stage').first();
  await stage.evaluate((el) => scrollTo({ top: el.closest('section').getBoundingClientRect().top + scrollY, behavior: 'instant' }));
  await expect(stage).toHaveAttribute('data-state', 'ready', { timeout: 15_000 });
  for (const to of [1, 0, 1, 0]) {
    for (let i = 0; i <= 12; i++) {
      await stage.evaluate((el, q) => { const s = el.closest('section'); scrollTo({ top: s.getBoundingClientRect().top + scrollY + (s.offsetHeight - innerHeight) * q, behavior: 'instant' }); }, to ? i / 12 : 1 - i / 12);
      await page.waitForTimeout(60);
    }
  }
  const { max } = await page.evaluate(() => __bmp);
  expect(max).toBeGreaterThan(0); // el conteo funciona; en una PC lenta se abren pocos
  expect(max).toBeLessThan(40);
});

test('7. Todo se recorre con teclado', async ({ page, isMobile }) => {
  await rejectCookies(page);
  await page.goto('/');
  const skip = page.getByRole('link', { name: 'Saltar al contenido' });
  await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  if (!isMobile) {
    // «Soluciones» abre con Enter, Tab entra a su lista y Escape la cierra y devuelve el foco.
    const trigger = page.getByRole('button', { name: site.nav.soluciones });
    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await expect(page.locator('#nav-soluciones a').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
  }
  // Recorre la página con Tab: cada elemento enfocado se ve, y se llega al formulario y al pie.
  await skip.focus();
  const seen = new Set();
  for (let i = 0; i < 400; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      const r = el.getBoundingClientRect();
      return { key: el.outerHTML.slice(0, 80), w: r.width, h: r.height, submit: el.matches('#contacto form button[type="submit"]'), legal: el.matches('footer a[href$="aviso-de-privacidad/"]') };
    });
    expect(info.w * info.h, `foco sin tamaño visible: ${info.key}`).toBeGreaterThan(0);
    if (info.submit) seen.add('submit');
    if (info.legal) { seen.add('footer'); break; }
  }
  expect([...seen]).toEqual(['submit', 'footer']);
});

test('8. Clarity no se carga sin consentimiento y sí después de aceptar', async ({ page, isMobile }) => {
  const hits = [];
  await page.unrouteAll();
  await page.route(/clarity\.ms/, (route) => { hits.push(route.request().url()); route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }); });
  await page.goto('/');
  const banner = page.locator('#cookies');
  await expect(banner).toBeVisible();
  if (isMobile) for (const [width, height] of [[360, 640], [375, 667], [390, 664], [412, 839]]) { // no tapa el botón principal
    await page.setViewportSize({ width, height });
    await expect.poll(async () => {
      const boton = await page.locator('.hero-cover a[data-tipo="diagnostico"]').boundingBox();
      return (await banner.boundingBox()).y - (boton.y + boton.height);
    }, { message: `${width}×${height}` }).toBeGreaterThan(0);
  }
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

test('La entrada del logo sale en pestaña nueva y al recargar, no al volver al inicio', async ({ page }) => {
  // Anota si la página abrió con la entrada: la fase dura poco y con GPU por software se suelta enseguida.
  await page.addInitScript(() => {
    window.__intro = false;
    new MutationObserver(() => { if (/intro|flat/.test(document.documentElement?.dataset.phase)) window.__intro = true; })
      .observe(document, { subtree: true, attributes: true, attributeFilter: ['data-phase'] });
  });
  const intro = () => page.evaluate(() => window.__intro);
  const logo = page.getByRole('link', { name: 'defynia, inicio' }).first();
  // Baja cuando la entrada ya terminó.
  const scrollDown = async () => {
    await expect(page.locator('html')).not.toHaveAttribute('data-phase', /intro|flat/);
    await page.evaluate(() => scrollTo({ top: 1500, behavior: 'instant' }));
  };
  await rejectCookies(page);

  await page.goto('/');
  expect(await intro()).toBe(true);
  await page.reload();
  expect(await intro()).toBe(true);

  // Al salir y volver con «atrás» no hay entrada y se conserva el lugar.
  await scrollDown();
  await page.goto('/fortinet/');
  await page.goBack();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(1000);

  await page.goto('/fortinet/');
  await logo.click();
  await page.waitForURL((u) => u.pathname === '/');
  expect(await intro()).toBe(false);
});

test('9. Sin errores en la consola', async ({ page }) => {
  test.setTimeout(120_000); // recorre todas las páginas
  await rejectCookies(page);
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${page.url()}: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${page.url()}: ${e.message}`));
  for (const path of PAGES) {
    await page.goto(path);
    // Recorre la página para que carguen los capítulos, renders y escenas.
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = 'auto';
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
const badges = (scope) => scope.locator('img[tabindex="0"]'); // las insignias son las únicas imágenes enfocables

test('10. Insignias: en gris y a color con hover y con foco (escritorio); a color en celular', async ({ page, isMobile }) => {
  await rejectCookies(page);
  await page.goto('/');
  const why = page.locator('#por-que');
  const imgs = badges(why);
  // Solo las que tienen imagen: falta la de HPE Aruba, no queda hueco.
  await expect(imgs).toHaveCount(site.certificaciones.length - 1);
  await expect(why.getByText(site.certificacionesTexto, { exact: true })).toHaveCount(1);
  for (const c of site.certificaciones.filter((x) => x.archivo !== 'hpe-clearpass')) {
    await expect(page.getByAltText(c.nombre, { exact: true })).toHaveCount(1);
  }
  if (isMobile) {
    expect(await style(imgs.first())).toEqual(COLOR);
    return;
  }
  // En el inicio la fila se desliza sola; el globo con el nombre y el foco se prueban en /nosotros, donde está quieta.
  await page.goto('/nosotros/');
  const still = badges(page.locator('main'));
  const [first, second] = [still.nth(0), still.nth(1)];
  const tip = (img) => img.locator('xpath=following-sibling::*[1]'); // el globo con el nombre
  await first.scrollIntoViewIfNeeded();
  expect(await style(first)).toEqual(GRAY);
  await first.hover();
  await expect.poll(() => style(first)).toEqual(COLOR);
  await expect(tip(first)).toBeVisible();
  // Con el teclado: Tab desde la primera insignia enfoca la segunda, que pasa a color y muestra su nombre.
  await page.mouse.move(0, 0);
  await first.focus();
  await page.keyboard.press('Tab');
  await expect(second).toBeFocused();
  await expect.poll(() => style(second)).toEqual(COLOR);
  await expect(tip(second)).toBeVisible();
});

test('10b. Insignias por marca; sin imágenes no hay franja ni imágenes rotas', async ({ page }) => {
  test.setTimeout(240_000); // recorre todas las páginas
  await rejectCookies(page);
  const count = { fortinet: 2, nutanix: 3, aruba: 0, sentinelone: 0, veeam: 0 };
  for (const [slug, n] of Object.entries(count)) {
    await page.goto(`/${slug}/`);
    await expect(badges(page.locator('main'))).toHaveCount(n);
    await expect(page.getByText(site.certificacionesTexto, { exact: true })).toHaveCount(n ? 1 : 0);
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

test('11. Cada solución muestra un capítulo por marca, con su nombre como título', async ({ page }) => {
  await rejectCookies(page);
  for (const x of site.solutions) {
    await page.goto(`/${x.slug}/`);
    const ids = await page.locator('.chapters > section, .chapters > astro-island > section').evaluateAll((els) => els.map((e) => e.id));
    expect(ids).toEqual(x.marcas);
    for (const p of site.products.filter((q) => x.marcas.includes(q.slug))) {
      const ch = page.locator(`[id="${p.slug}"]`);
      await expect(page.locator(`[id="${p.slug}-title"]`)).toHaveText(p.brand);
      await expect(ch.getByText(p.que, { exact: true })).toHaveCount(1);
      await expect(ch.getByRole('link', { name: site.brandsIntro.more(p.brand) })).toHaveAttribute('href', `/${p.slug}/`);
    }
  }
  // Todas las marcas tienen su animación en alguna solución.
  for (const p of site.products) expect(homeOf(p.slug), p.slug).toBeTruthy();
});

test('11b. Cada capítulo se queda fijo durante todo su recorrido', async ({ page }) => {
  await rejectCookies(page);
  for (const p of site.products) {
    await page.goto(`/${homeOf(p.slug)}/`);
    const title = page.locator(`[id="${p.slug}-title"]`);
    // De recién fijado a punto de soltarse, el título no sale de la pantalla: la animación se ve completa en su espacio.
    for (const f of [0.02, 0.5, 0.98]) {
      await scrollChapter(page, p.slug, f);
      await expect(title, `${p.brand} al ${f * 100} %`).toBeInViewport({ ratio: 1 });
      await expect.poll(() => opaque(title)).toBe(true);
    }
    // El recorrido fijo mide al menos una pantalla y media.
    const travel = await page.evaluate((id) => (document.getElementById(id).offsetHeight - innerHeight) / innerHeight, p.slug);
    expect(travel).toBeGreaterThan(1.5);
  }
});

test.describe('11c. Escenas de SentinelOne y Veeam', () => {
  test.use({ reducedMotion: 'reduce' });
  test('se describen para lectores de pantalla y se ven, aunque el sistema pida movimiento reducido', async ({ page }) => {
    await rejectCookies(page);
    for (const p of site.products.filter((x) => x.escena)) {
      for (const [path, id] of [[`/${homeOf(p.slug)}/`, p.slug], [`/${p.slug}/`, `${p.slug}-detalle`]]) {
        await page.goto(path);
        const art = page.locator(`[id="${id}"]`).getByRole('img');
        await expect(art, `${path} #${id}`).toHaveAttribute('aria-label', p.escena.label);
        await expect(art).toBeVisible();
      }
    }
    // La regla 3-2-1-1-0 acompaña a Veeam.
    await page.goto('/respaldo/');
    await expect(page.locator('#veeam').getByRole('list', { name: site.products.find((x) => x.slug === 'veeam').rule.title }).getByRole('listitem')).toHaveCount(5);
  });
});

for (const marca of site.products) test(`11f. Productos de ${marca.brand}: la lista enlaza a cada página y su dibujo se ve igual al bajar que al regresar`, async ({ page }) => {
  test.slow();
  await rejectCookies(page);
  const suyos = site.modules.filter((m) => m.marca === marca.slug);
  await page.goto(`/${marca.slug}/`);
  expect(suyos.map((m) => m.nombre).sort()).toEqual(marca.productos.map(([nombre]) => nombre).sort());
  for (const m of suyos) await expect(page.getByRole('link', { name: m.nombre, exact: true }).first()).toHaveAttribute('href', new RegExp(`/${m.marca}/${m.slug}/$`));
  for (const m of suyos.filter((x) => x.escena)) {
    await page.goto(`/${m.marca}/${m.slug}/`);
    const id = `${m.slug}-detalle`;
    const status = () => page.evaluate((id) => [...document.getElementById(id).querySelectorAll('[data-part="status"]')].map((e) => Math.round(getComputedStyle(e).opacity)).join(''), id);
    const last = `${'0'.repeat(m.escena.estados.length - 1)}1`;
    await expect.poll(status, m.slug).toBe(`1${'0'.repeat(m.escena.estados.length - 1)}`); // ya arrancó: primer estado
    await scrollChapter(page, id, 1);
    await expect.poll(status, m.slug).toBe(last);
    await scrollChapter(page, id, 0);
    await expect.poll(status, m.slug).toBe(`1${'0'.repeat(m.escena.estados.length - 1)}`);
  }
});

test('11h. Producto con un tramo del render: solo pide sus cuadros', async ({ page }) => {
  await rejectCookies(page);
  for (const m of site.modules.filter((x) => x.cuadros)) {
    const pedidos = new Set();
    page.on('request', (r) => { const n = r.url().match(/\/(\d{4})\.(avif|webp)/); if (n) pedidos.add(Number(n[1])); });
    await page.goto(`/${m.marca}/${m.slug}/`);
    await scrollChapter(page, `${m.slug}-detalle`, 0.5);
    const [a, b] = m.cuadros;
    await expect.poll(() => [...pedidos].filter((n) => n >= a && n <= b).length, m.slug).toBe(b - a + 1);
    expect([...pedidos].filter((n) => n !== 1 && (n < a || n > b)), m.slug).toEqual([]); // el 0001 solo comprueba si abre AVIF
    page.removeAllListeners('request');
  }
});

test('11g. Producto: el texto del paso queda junto al dibujo y lo marcado en «¿Le pasa esto?» llega escrito al formulario', async ({ page }) => {
  await rejectCookies(page);
  const m = site.modules.find((x) => x.slug === 'fortimail');
  await page.goto(`/${m.marca}/${m.slug}/`);
  await scrollChapter(page, `${m.slug}-detalle`, 0.42);
  const gap = () => page.evaluate((id) => {
    const box = (q) => document.querySelector(`#${id} ${q}`)?.getBoundingClientRect();
    const [head, art, cap] = [box('header'), box('.stage > *'), box('[data-caption].is-on')];
    return cap ? Math.round(cap.top - (art.left > head.right ? head : art).bottom) : 999; // al lado (ancha) o debajo (teléfono)
  }, `${m.slug}-detalle`);
  await expect.poll(gap).toBeLessThan(48);
  await page.locator('.check-card', { hasText: m.casos[2] }).click(); // la tarjeta, como la persona: espera a que termine de entrar
  await expect(page.getByRole('checkbox', { name: m.casos[2] })).toBeChecked();
  await expect(page.locator('[data-total]')).toHaveText(site.modulePage.marcados(1, m.casos.length));
  await page.getByRole('link', { name: site.modulePage.casosCta }).click();
  await expect(page.locator('textarea[name="mensaje"]')).toHaveValue(new RegExp(m.casos[2].slice(0, 30)));
});

test('11d. Preguntas frecuentes a la vista y en datos estructurados; la empresa, en el inicio; guías ocultas', async ({ page, request }) => {
  await rejectCookies(page);
  const all = site.faq.grupos.flatMap(([, items]) => items);
  await page.goto('/preguntas-frecuentes/');
  await expect(page.locator('main dt').filter({ hasText: all[0][0] }).first()).toBeVisible();
  const ld = (p) => p.locator('script[type="application/ld+json"]').evaluateAll((s) => s.map((x) => JSON.parse(x.textContent)));
  const [faq] = await ld(page);
  expect(faq['@type']).toBe('FAQPage');
  expect(faq.mainEntity.map((q) => q.name)).toEqual(all.map(([q]) => q));
  await page.goto('/');
  const [org] = await ld(page);
  expect(org['@type']).toBe('Organization');
  expect(org.contactPoint.find((c) => c.contactType === 'emergency').email).toBe(site.contact.email);
  expect(JSON.stringify(org)).not.toContain('3664'); // el número anterior de Zapopan ya no se publica
  expect(org.contactPoint.map((c) => c.telephone)).toContain(site.contact.oficinas[0].telefono.valor);
  expect(JSON.stringify(org)).not.toContain('Ometusco'); // el domicilio solo va en el aviso de privacidad
  for (const path of ['/guias/', ...site.guides.map((g) => `/${g.slug}/`)]) expect((await request.get(path)).status(), path).toBe(404);
});

test('11e. La autoevaluación va pregunta por pregunta, califica por área y lleva el resultado al formulario', async ({ page }) => {
  await rejectCookies(page);
  const t = site.assessment;
  await page.goto('/');
  await page.getByRole('link', { name: new RegExp(t.start) }).click();
  await expect(page.locator('h1')).toHaveText(t.title);
  await page.waitForLoadState(); // el botón responde cuando ya cargó su script
  await page.getByRole('button', { name: t.comenzar }).click();
  // Todo «Sí» menos la pregunta del respaldo probado (índice 7), que se contesta «No sé». Cada respuesta avanza sola.
  for (let i = 0; i < t.preguntas.length; i++) {
    const step = page.locator(`[data-step="${i}"]`);
    await expect(step).toBeFocused(); // el lector de pantalla anuncia la pregunta
    await step.getByRole('button', { name: i === 7 ? t.respuestas.nose : t.respuestas.si, exact: true }).click();
  }
  const out = page.locator('#resultado');
  await expect(out).toBeFocused();
  await expect(out.getByRole('heading', { level: 2 })).toContainText(`9 ${t.de} ${t.preguntas.length}`);
  await expect(out.locator('[data-area="respaldo"]:not([data-q]) [data-nivel]')).toHaveText(t.niveles.mejorar);
  await expect(out.locator('[data-area="red"]:not([data-q]) [data-nivel]')).toHaveText(t.niveles.bien);
  await expect(out.getByText(t.preguntas[7].debil)).toBeVisible();
  await expect(out.getByText(t.preguntas[0].debil)).toBeHidden();
  await out.getByRole('link', { name: t.cta }).click();
  await expect(page.locator('#mensaje')).toHaveValue(new RegExp(t.preguntas[7].pregunta.replace(/[?¿]/g, '.')));
  await expect(page.locator('[name="tipo"]:checked')).toHaveValue(site.form.tipoIds.asesoria);
});

test('12. Teléfono primero: ninguna página se desborda a lo ancho', async ({ page }) => {
  test.setTimeout(240_000); // recorre todas las páginas
  await rejectCookies(page);
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 700 });
    for (const path of PAGES) {
      await page.goto(path);
      expect(await overflowX(page), `${path} a ${width} px`).toBeLessThanOrEqual(0);
    }
  }
});

test.describe('13. Tema claro y oscuro', () => {
  test.use({ colorScheme: 'light' });
  test('sigue al sistema; el botón del menú lo cambia y lo recuerda', async ({ page }) => {
    await rejectCookies(page);
    await page.goto('/');
    const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const stored = () => page.evaluate(() => localStorage.getItem('defy-theme'));
    // Sin elección guardada manda el sistema.
    const light = await bg();
    await page.emulateMedia({ colorScheme: 'dark' });
    const dark = await bg();
    expect(dark).not.toBe(light);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.emulateMedia({ colorScheme: 'light' });
    expect(await bg()).toBe(light);
    // El botón pasa a oscuro, lo guarda y sigue así al recargar.
    await page.getByRole('button', { name: site.nav.theme.dark }).click();
    expect(await bg()).toBe(dark);
    expect(await stored()).toBe('dark');
    await page.reload();
    expect(await bg()).toBe(dark);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    // Volver al tema del sistema borra lo guardado: el sitio vuelve a seguirlo.
    await page.getByRole('button', { name: site.nav.theme.light }).click();
    expect(await bg()).toBe(light);
    expect(await stored()).toBeNull();
  });
});
