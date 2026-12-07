// Inicio: escudo → «defynia» → qué hacemos → sectores → marcas, todo ligado al scroll.
// El escudo 3D (shield.js) usa las mismas ventanas (HERO), así texto y 3D nunca se desfasan.
import { animate, createTimeline, splitText, stagger, utils } from 'animejs';
import { scrub } from './scroll.js';

export const HERO = {
  still: 0.05,
  morph: [0.05, 0.4],
  brand: [0.01, 0.12],
  what: [0.4, 0.5],
  sectors: [[0.5, 0.6], [0.6, 0.7], [0.7, 0.8]],
  products: 0.82,
};

export function heroTimeline(root) {
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const split = splitText($('.hero__word'), { chars: { wrap: 'clip', class: 'char' } });
  const { brand, what, sectors, products } = HERO;
  const k = (p) => p * 1000; // el timeline dura 1000 unidades = progreso 0–1

  utils.set([...$$('.sector'), $('.hero__what'), $('.hero__products')], { opacity: 0 });
  const tl = createTimeline({ defaults: { ease: 'linear', composition: 'none' }, autoplay: false })
    .add($('.scroll-cue'), { opacity: [1, 0], y: [0, 16], duration: k(0.04), ease: 'inOut(3)' }, 0)
    .add($('.hero__tagline'), { opacity: [1, 0], y: [0, -30], duration: k(0.06), ease: 'inOut(3)' }, 0)
    .add($('.hero__brand'), { opacity: [1, 0], y: [0, -60], duration: k(brand[1] - brand[0]), ease: 'inOut(3)' }, k(brand[0]))
    .add($('.hero__what'), { opacity: [0, 1], y: [40, 0], duration: 35, ease: 'out(3)' }, k(what[0]) + 5)
    .add($('.hero__what'), { opacity: [1, 0], y: [0, -40], duration: 25, ease: 'in(2)' }, k(what[1]) - 25);
  $$('.sector').forEach((el, i) => {
    const [a, b] = sectors[i];
    tl.add(el, { opacity: [0, 1], y: [50, 0], duration: 30, ease: 'out(3)' }, k(a))
      .add(el, { opacity: [1, 0], y: [0, -50], duration: 25, ease: 'in(2)' }, k(b) - 25);
  });
  tl.add($('.hero__products'), { opacity: [0, 1], y: [50, 0], duration: 60, ease: 'out(3)' }, k(products))
    .add($$('.hero__brands li'), { opacity: [0, 1], y: [30, 0], duration: 40, delay: stagger(10), ease: 'out(3)' }, k(products) + 15)
    .add({ duration: 1 }, 999); // fija la duración en 1000

  let unlink = null;
  const link = () => { unlink ??= scrub(tl, root, { enter: 'top top', leave: 'bottom bottom' }); };

  // Entrada por tiempo: las letras de «defynia» suben mientras el escudo se arma.
  const intro = createTimeline({ defaults: { ease: 'outExpo' }, onComplete: link })
    .add($('.hero__word'), { opacity: [0, 1], duration: 10 }, 0)
    .add(split.chars, { y: ['110%', '0%'], duration: 1400, delay: stagger(60) }, 1100)
    .add($('.hero__tagline'), { opacity: [0, 1], y: [12, 0], duration: 900, ease: 'out(3)' }, 1900)
    .add($$('.scroll-cue__text, .scroll-cue__line'), { opacity: [0, 1], duration: 700, ease: 'out(2)' }, 2300);
  const skip = () => intro.complete();
  addEventListener('scroll', skip, { once: true, passive: true });
  if (scrollY > 40) intro.complete();
  const nudge = setTimeout(() => {
    if (scrollY < 4) animate($('.scroll-cue__text'), { y: [0, -6, 0], opacity: [1, 0.55, 1], duration: 1100, ease: 'inOut(3)' });
  }, 4000 + 2300);

  return () => {
    removeEventListener('scroll', skip);
    clearTimeout(nudge);
    intro.revert();
    unlink?.();
    tl.revert();
    split.revert();
  };
}
