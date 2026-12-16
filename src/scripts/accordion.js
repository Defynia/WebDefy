import { animate } from 'animejs';
import { reducedMotion } from './media.js';

// Acordeón de <details>: al abrir uno se cierra el que estaba abierto, los dos en la misma animación. El título que se
// pulsó no se mueve de su lugar aunque se cierre algo más arriba; la página solo sube lo necesario para que lo que se
// abre quepa en la pantalla. Se anima con script porque Safari y Firefox no animan todavía hacia height: auto.
// El contenido va en el último hijo de cada <details>, sin relleno propio, para poder llegar a 0.
// Sin script queda el atributo name: el navegador abre uno a la vez, sin animación.
export function accordion(list) {
  const items = [...list.querySelectorAll('details')];
  const nav = document.getElementById('nav');
  const main = document.getElementById('contenido');
  let run = null;
  // Con name, el navegador cerraría el anterior de golpe.
  items.forEach((d) => d.removeAttribute('name'));

  const toggle = (item) => {
    run?.pause();
    const opening = !item.open || item.hasAttribute('data-closing');
    const parts = items.filter((d) => d.open || d === item).map((d) => {
      const body = d.lastElementChild;
      const from = d.open ? body.offsetHeight : 0;
      const open = d === item && opening;
      d.open = true;
      d.toggleAttribute('data-closing', !open);
      return { d, body, from, to: open ? body.scrollHeight : 0, open };
    });
    const top = item.getBoundingClientRect().top;
    const room = Math.max(0, top - nav.offsetHeight); // lo que puede subir el título sin meterse bajo la barra
    let y = scrollY;
    let pinned = true;
    nav.toggleAttribute('data-hold', true); // este scroll no es de la persona: la barra no aparece ni se esconde
    main.style.overflowAnchor = 'none'; // ni el navegador corrige por su cuenta

    const step = (p) => {
      if (Math.abs(scrollY - y) > 1) pinned = false; // la persona se desplazó: manda ella
      for (const { body, from, to } of parts) body.style.height = `${from + (to - from) * p}px`;
      if (!pinned) return;
      const r = item.getBoundingClientRect();
      const moved = r.top - top;
      const hidden = opening ? Math.max(0, r.bottom - moved + 16 - innerHeight) : 0;
      scrollBy({ top: moved + Math.min(hidden, room), behavior: 'instant' });
      y = scrollY;
    };
    const done = () => {
      step(1);
      for (const { d, body, open } of parts) {
        d.open = open;
        d.removeAttribute('data-closing');
        body.style.height = '';
      }
      main.style.overflowAnchor = '';
      requestAnimationFrame(() => requestAnimationFrame(() => nav.removeAttribute('data-hold')));
    };
    step(0);
    if (reducedMotion()) return done();
    const state = { p: 0 };
    run = animate(state, { p: 1, duration: 420, ease: 'inOut(2.5)', onUpdate: () => step(state.p), onComplete: done });
  };

  // Al llegar desde otra página con #servicio-…, ese servicio abierto.
  if (location.hash) items.forEach((d) => { d.open = `#${d.id}` === location.hash; });
  // Un enlace de la página a un servicio cerrado (#servicio-…) lo abre antes de que el navegador baje hasta él.
  document.addEventListener('click', (e) => {
    const hash = e.target.closest?.('a[href^="#servicio-"]')?.hash;
    if (hash) items.forEach((d) => { d.open = `#${d.id}` === hash; });
  });
  for (const item of items) item.querySelector('summary').addEventListener('click', (e) => { e.preventDefault(); toggle(item); });
}
