// Entradas de las secciones estáticas (títulos, tarjetas, pasos, título de contacto). Solo con movimiento.
import { animate, createDrawable, createTimeline, onScroll, splitText, stagger } from 'animejs';
import { scrub } from './scroll.js';

const $$ = (sel) => [...document.querySelectorAll(sel)];
const once = (target, enter = '88% top') => onScroll({ target, enter, repeat: false });

export function reveals() {
  if (!document.documentElement.classList.contains('js-anim')) return;

  $$('.section__title').forEach((el) => {
    const { words } = splitText(el, { words: { wrap: 'clip', class: 'word' } });
    animate(words, { y: ['100%', '0%'], duration: 800, delay: stagger(40), ease: 'out(3)', autoplay: once(el) });
  });
  $$('[data-reveal]:not(.tile):not(.section__title):not(.steps > li)').forEach((el) => {
    animate(el, { opacity: [0, 1], y: [24, 0], duration: 800, ease: 'out(3)', autoplay: once(el) });
  });
  // Cajas: entran en cascada y después su contenido, línea por línea.
  $$('.tiles, .bento').forEach((grid) => {
    const tiles = [...grid.querySelectorAll('.tile')];
    const tl = createTimeline({ defaults: { ease: 'out(3)' }, autoplay: once(grid, '85% top') })
      .add(tiles, { opacity: [0, 1], y: [48, 0], scale: [0.94, 1], duration: 900, delay: stagger(90) }, 0);
    tiles.forEach((tile, i) => tl.add(tile.children, { opacity: [0, 1], y: [14, 0], duration: 600, delay: stagger(70) }, 180 + i * 90));
  });

  // Franja de marcas: cada nombre sube en cascada.
  $$('.logos').forEach((list) => {
    animate(list.children, { opacity: [0, 1], y: [20, 0], duration: 700, ease: 'out(3)', delay: stagger(80), autoplay: once(list) });
  });

  const steps = document.querySelector('.steps');
  if (steps) {
    const [line] = createDrawable('.steps__line path');
    scrub(createTimeline({ autoplay: false, defaults: { ease: 'inOut(3)' } })
      .add(line, { draw: ['0 0', '0 1'], duration: 1000 }, 0)
      .add($$('.steps > li'), { opacity: [0, 1], y: [24, 0], duration: 220, delay: stagger(230) }, 60),
    steps, { enter: 'bottom top', leave: 'bottom bottom' });
  }

  const title = document.querySelector('.contact__title');
  if (title) {
    const { words } = splitText(title, { words: { wrap: 'clip', class: 'word' } });
    createTimeline({ defaults: { ease: 'outExpo' }, autoplay: once(title, '95% top') })
      .add(title, { opacity: [0, 1], duration: 10 }, 0)
      .add(words, { y: ['110%', '0%'], duration: 1200, delay: stagger(70) }, 0);
  }
}

// La luz de cada caja sigue al puntero (solo con mouse).
export function tileLight() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.addEventListener('pointermove', (e) => {
    const tile = e.target.closest?.('.tile');
    if (!tile) return;
    const r = tile.getBoundingClientRect();
    tile.style.setProperty('--mx', `${e.clientX - r.left}px`);
    tile.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}
