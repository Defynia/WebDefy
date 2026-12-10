// Barra de navegación. Una sola lista: colapsada es un popover nativo bajo la barra; cuando la fila completa cabe
// pasa a estar en línea (.is-wide) y «Soluciones» se vuelve el popover flotante. Escape, clic fuera y foco los da el
// navegador; aquí solo se decide la disposición y se sincroniza aria-expanded.
const native = typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');
const isOpen = (el) => (native ? el.matches(':popover-open') : el.classList.contains(':popover-open'));

export function navMenu() {
  const nav = document.getElementById('nav');
  const bar = nav.querySelector('.nav__bar');
  const toggle = nav.querySelector('.nav__toggle');
  const trigger = nav.querySelector('.nav__trigger');
  const menu = document.getElementById('nav-menu');
  const sub = document.getElementById('nav-soluciones');
  const pairs = [[toggle, menu], [trigger, sub]];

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

  // Sin anchor positioning, la lista flotante se coloca bajo su botón a mano.
  sub.addEventListener('toggle', (e) => {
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
    // El menú es popover solo colapsado; «Soluciones», solo en línea. setAttribute y no la propiedad (ver guía).
    const [on, off, offBtn] = wide ? [sub, menu, toggle] : [menu, sub, trigger];
    if (off.hasAttribute('popover')) { show(offBtn, off, false); off.removeAttribute('popover'); }
    if (!on.hasAttribute('popover')) on.setAttribute('popover', 'auto');
  };
  new ResizeObserver(layout).observe(nav);
  document.fonts?.ready.then(() => { lastW = 0; layout(); });
}

// Al bajar se esconde la barra y al subir vuelve. Siempre visible arriba de todo, con el menú abierto o con el foco dentro.
export function navAutoHide() {
  const nav = document.getElementById('nav');
  const lists = nav.querySelectorAll('.nav__menu, .nav__sub');
  let last = scrollY;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('nav--scrolled', y > 8);
    if (Math.abs(y - last) < 6 && y > 0) return;
    const busy = [...lists].some((l) => l.hasAttribute('popover') && isOpen(l)) || nav.contains(document.activeElement);
    nav.classList.toggle('nav--hidden', y > last && y > nav.offsetHeight && !busy);
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  nav.addEventListener('focusin', () => nav.classList.remove('nav--hidden'));
  onScroll();
}

// Tema claro u oscuro. El atributo data-theme ya viene puesto desde <head> (Base.astro); aquí el botón lo cambia, guarda
// la elección y avisa con el evento «defy-theme» (lo escuchan el escudo 3D y los renders, que tienen variante por tema).
export function themeSwitch() {
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const btns = document.querySelectorAll('[data-theme-toggle]');
  const set = (theme) => {
    root.dataset.theme = theme;
    meta.content = theme === 'dark' ? '#111113' : '#ffffff';
    btns.forEach((b) => b.setAttribute('aria-checked', String(theme === 'dark')));
    dispatchEvent(new Event('defy-theme'));
  };
  btns.forEach((b) => b.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('defy-theme', theme); } catch {}
    set(theme);
  }));
  // Sin elección guardada, el sitio sigue al sistema si este cambia.
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    try { if (localStorage.getItem('defy-theme')) return; } catch {}
    set(e.matches ? 'dark' : 'light');
  });
  btns.forEach((b) => b.setAttribute('aria-checked', String(root.dataset.theme === 'dark')));
}
