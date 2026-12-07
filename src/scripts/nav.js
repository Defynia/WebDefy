// Barra de navegación: interruptor de tema y menú de celular.
import { animate, stagger } from 'animejs';
import { reducedMotion } from './media.js';

export function themeSwitch() {
  const btn = document.querySelector('.theme-switch');
  const seg = document.querySelectorAll('[data-theme-set]');
  const root = document.documentElement;
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const meta = document.querySelector('meta[name="theme-color"]:not([media])');
  const effective = () => root.dataset.theme || (mq.matches ? 'dark' : 'light');
  const paint = () => {
    btn.setAttribute('aria-checked', String(effective() === 'dark'));
    const chosen = root.dataset.theme || 'system';
    seg.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.themeSet === chosen)));
    meta.content = effective() === 'dark' ? '#000000' : '#ffffff';
  };
  const set = (theme) => {
    if (theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = theme;
    try { theme === 'system' ? localStorage.removeItem('defy-theme') : localStorage.setItem('defy-theme', theme); } catch {}
    paint();
    dispatchEvent(new Event('defy-theme'));
  };
  btn.addEventListener('click', () => set(effective() === 'dark' ? 'light' : 'dark'));
  seg.forEach((b) => b.addEventListener('click', () => set(b.dataset.themeSet)));
  mq.addEventListener('change', paint);
  paint();
}

export function navMenu() {
  const nav = document.getElementById('nav');
  const btn = nav.querySelector('.nav__toggle');
  const menu = nav.querySelector('.nav__menu');
  const items = () => menu.querySelectorAll('.nav__links li, .nav__extra > *');
  const outside = document.querySelectorAll('main, footer, .skip');
  const desktop = matchMedia('(min-width: 834px)');
  let anim = [];

  const set = (open, { instant = false, focus = true } = {}) => {
    if (open === nav.classList.contains('is-open')) return;
    anim.forEach((a) => a.revert());
    anim = [];
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    outside.forEach((el) => { el.inert = open; });
    if (open) {
      nav.classList.add('is-open');
      if (!instant) {
        anim = reducedMotion()
          ? [animate(menu, { opacity: [0, 1], duration: 200, ease: 'linear' })]
          : [
              animate(menu, { clipPath: ['inset(0 0 100% 0)', 'inset(0 0 0% 0)'], duration: 380, ease: 'out(3)' }),
              animate(items(), { opacity: [0, 1], y: [-8, 0], duration: 360, delay: stagger(35, { start: 80 }), ease: 'out(3)' }),
            ];
      }
      if (focus) menu.querySelector('a').focus({ preventScroll: true });
      return;
    }
    const done = () => { nav.classList.remove('is-open'); anim.forEach((a) => a.revert()); anim = []; };
    if (instant) return done();
    anim = reducedMotion()
      ? [animate(menu, { opacity: [1, 0], duration: 160, ease: 'linear', onComplete: done })]
      : [
          animate([...items()].reverse(), { opacity: [1, 0], y: [0, -6], duration: 160, delay: stagger(15), ease: 'in(2)' }),
          animate(menu, { clipPath: ['inset(0 0 0% 0)', 'inset(0 0 100% 0)'], duration: 240, delay: 40, ease: 'in(3)', onComplete: done }),
        ];
    if (focus) btn.focus();
  };

  btn.addEventListener('click', () => set(!nav.classList.contains('is-open')));
  // Al elegir un enlace se cierra al instante y el navegador sigue con la navegación normal.
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false, { instant: true, focus: false })));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) set(false); });
  desktop.addEventListener('change', (e) => { if (e.matches) set(false, { instant: true, focus: false }); });
}
