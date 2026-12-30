// Barra de navegación. Una sola lista: colapsada es un popover nativo bajo la barra; cuando la fila completa cabe
// pasa a estar en línea (.is-wide) y cada panel (Soluciones, Servicios…) se vuelve un popover flotante. Escape, clic fuera y foco los da el
// navegador; aquí solo se decide la disposición y se sincroniza aria-expanded.
const native = typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');
const isOpen = (el) => (native ? el.matches(':popover-open') : el.classList.contains(':popover-open'));

export function navMenu() {
  const nav = document.getElementById('nav');
  const bar = nav.querySelector('[data-nav="bar"]');
  const toggle = nav.querySelector('[data-nav="toggle"]');
  const menu = document.getElementById('nav-menu');
  const subs = [...nav.querySelectorAll('[data-nav="trigger"]')].map((t) => [t, document.getElementById(t.getAttribute('popovertarget'))]);
  const pairs = [[toggle, menu], ...subs];

  const show = (btn, list, open) => {
    btn.setAttribute('aria-expanded', String(open));
    if (!native) list.classList.toggle(':popover-open', open); // sin Popover: una clase hace de :popover-open (ver CSS)
    else if (list.hasAttribute('popover') && isOpen(list) !== open) open ? list.showPopover() : list.hidePopover();
  };
  for (const [btn, list] of pairs) {
    if (native) list.addEventListener('toggle', (e) => btn.setAttribute('aria-expanded', String(e.newState === 'open')));
    else btn.addEventListener('click', () => show(btn, list, btn.getAttribute('aria-expanded') !== 'true'));
  }
  // Al elegir un enlace se cierra y el navegador sigue con la navegación normal.
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) pairs.forEach(([btn, list]) => show(btn, list, false)); });

  // Sin anchor positioning, cada panel se coloca bajo su botón a mano.
  for (const [trigger, sub] of subs) sub.addEventListener('toggle', (e) => {
    if (e.newState !== 'open' || CSS.supports('position-area', 'block-end')) return;
    const r = trigger.getBoundingClientRect();
    sub.style.left = `${Math.max(0, Math.min(r.left, innerWidth - sub.offsetWidth - 16))}px`;
    sub.style.top = `${r.bottom + 12}px`;
  });

  // ¿Cabe la fila completa? Se mide con la disposición ancha puesta. Colapsada, solo se vuelve a medir si la barra creció.
  let lastW = 0;
  const layout = () => {
    const w = nav.clientWidth;
    if (!nav.classList.contains('is-wide') && w <= lastW) return;
    lastW = w;
    nav.classList.add('is-wide', 'is-measuring');
    const wide = bar.scrollWidth <= bar.clientWidth;
    nav.classList.toggle('is-wide', wide);
    requestAnimationFrame(() => nav.classList.remove('is-measuring'));
    // El menú es popover solo colapsado; los paneles, solo en línea. setAttribute y no la propiedad (ver guía).
    const [on, off] = wide ? [subs, [[toggle, menu]]] : [[[toggle, menu]], subs];
    for (const [btn, list] of off) if (list.hasAttribute('popover')) { show(btn, list, false); list.removeAttribute('popover'); }
    for (const [, list] of on) if (!list.hasAttribute('popover')) list.setAttribute('popover', 'auto');
  };
  new ResizeObserver(layout).observe(nav);
  document.fonts?.ready.then(() => { lastW = 0; layout(); });
}

// Al bajar se esconde la barra y al subir vuelve. Siempre visible arriba de todo, con el menú abierto o con el foco dentro.
export function navAutoHide() {
  const nav = document.getElementById('nav');
  const lists = nav.querySelectorAll('#nav-menu, [data-nav="panel"]');
  let last = scrollY;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('nav--scrolled', y > 8);
    if (nav.hasAttribute('data-hold')) { last = y; return; } // scroll que ajusta el acordeón (accordion.js)
    if (Math.abs(y - last) < 6 && y > 0) return;
    if (y > last && nav.classList.contains('nav--hidden')) { last = y; return; } // ya escondida: medir aquí frenaría el scroll
    const busy = [...lists].some((l) => l.hasAttribute('popover') && isOpen(l)) || nav.contains(document.activeElement);
    nav.classList.toggle('nav--hidden', y > last && y > nav.offsetHeight && !busy);
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  nav.addEventListener('focusin', () => nav.classList.remove('nav--hidden'));
  onScroll();
}

// Tema claro u oscuro. La fuente de verdad es <meta name="color-scheme"> (y html[data-scheme], que lee el CSS): «light dark» sigue al sistema y el botón lo fija
// en «light» o «dark» y lo guarda; si lo elegido coincide con el sistema, se borra lo guardado y se le vuelve a seguir.
// Para los scripts (escudo 3D, renders): html[data-theme] lleva el tema que se ve y cada cambio lanza «defy-theme».
export function themeSwitch() {
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="color-scheme"]');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const seen = () => (meta.content !== 'light dark' ? meta.content : system.matches ? 'dark' : 'light');
  const sync = () => {
    const theme = seen();
    for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.content = theme === 'dark' ? '#111113' : '#ffffff';
    if (root.dataset.theme === theme) return;
    root.dataset.theme = theme;
    dispatchEvent(new Event('defy-theme'));
  };
  const pin = (stored) => {
    const fixed = stored === 'light' || stored === 'dark';
    meta.content = fixed ? stored : 'light dark';
    if (fixed) root.dataset.scheme = stored; else delete root.dataset.scheme;
    sync();
  };
  for (const b of document.querySelectorAll('[data-theme-toggle]')) b.addEventListener('click', () => {
    const target = seen() === 'dark' ? 'light' : 'dark';
    const stored = target === (system.matches ? 'dark' : 'light') ? null : target;
    try { stored ? localStorage.setItem('defy-theme', stored) : localStorage.removeItem('defy-theme'); } catch {}
    pin(stored);
  });
  system.addEventListener('change', sync);
  addEventListener('storage', (e) => { if (e.key === 'defy-theme') pin(e.newValue); }); // otra pestaña cambió el tema
  sync();
}
