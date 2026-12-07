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
  $$('.tiles, .bento').forEach((grid) => {
    animate(grid.querySelectorAll('.tile'), { opacity: [0, 1], y: [32, 0], scale: [0.97, 1], duration: 700, ease: 'out(3)', delay: stagger(70, { from: 'center' }), autoplay: once(grid, '85% top') });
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
