// Movimiento de los dibujos de las tarjetas del inicio (Live.jsx), con anime.js. Cada dibujo cuenta una historia corta que
// se repite: tl son sus pasos (en milisegundos) y loop() lo que no se detiene (pulsos, puntos que viajan). loop() usa waapi:
// el navegador lo mueve en la tarjeta gráfica, sin ocupar el hilo principal; por eso ahí va `transform` completo, no x o scale.
// Cada historia termina como empieza, para que la repetición no salte. reveal.js lo carga al acercarse a la primera tarjeta;
// cada dibujo se arma poco antes de verse y se detiene al salir de pantalla.
// Se mueve transform y opacity: no recalcula la página. Medidas en cqw/cqh: el ancho y el alto del dibujo.
import { createTimeline, stagger, utils, waapi } from 'animejs';

const SOFT = 'out(4)';
const hide = (els) => utils.set(els, { opacity: 0 });

// Rótulo de estado: to(n, t) cambia al estado n en el momento t.
const status = ($, tl, name) => {
  const spans = [1, 2, 3].map((n) => $(`.${name}-${n}`)[0]);
  utils.set(spans, { opacity: (_, i) => (i ? 0 : 1) });
  let now = 0;
  return (n, t) => { tl.add(spans[now], { opacity: [1, 0], duration: 180 }, t).add(spans[n], { opacity: [0, 1], y: ['.5em', '0em'], duration: 350 }, t + 120); now = n; };
};
// Puntos que viajan por una línea, uno tras otro; data-x y data-y son su recorrido.
const travel = ($, loop) => $('.lv-packet').forEach((el) => {
  const { x, y, back, ms, wait } = el.dataset;
  const way = ['translate(0cqw, 0cqh)', `translate(${x}cqw, ${y}cqh)`];
  loop(el, { transform: back ? way.reverse() : way, opacity: [0, 1, 1, 1, 1, 0], duration: Number(ms), delay: Number(wait) });
});

const BUILD = {
  // Una línea sale de la oficina, llega a su destino y lo enciende.
  estados($, tl, loop) {
    const arcs = $('.lv-arc');
    const pings = $('.lv-ping');
    utils.set(arcs, { strokeDashoffset: 1 });
    arcs.forEach((arc, i) => {
      const t = i * 550;
      tl.add(arc, { strokeDashoffset: [1, 0], duration: 900, ease: 'inOut(3)' }, t)
        .add(pings[i], { opacity: [0.7, 0], scale: [1, 6], duration: 1300, ease: 'out(3)' }, t + 800)
        .add(arc, { strokeDashoffset: [0, -1], duration: 900, ease: 'inOut(3)' }, t + 2300);
    });
    loop($('.lv-pulse'), { opacity: [0.6, 0], transform: ['scale(1)', 'scale(2.6)'], duration: 2200, ease: 'out(3)', delay: stagger(1100) });
  },
  experiencia($, tl) {
    tl.add($('.lv-ring'), { opacity: [{ from: 0.2, to: 1, duration: 420 }, { to: 0.2, duration: 1300 }], ease: 'inOut(2)' }, stagger(130));
  },
  sectores($, tl, loop) {
    // Dos segundos por sector: 1.2 quieto y 0.8 de paso al siguiente. waapi suaviza el ciclo entero, así que la curva va en los cuadros.
    const stops = Array.from({ length: 141 }, (_, i) => {
      const p = Math.max(0, ((i % 20) - 12) / 8);
      return `translateY(${(-3.4 * (Math.floor(i / 20) + p * p * (3 - 2 * p))).toFixed(3)}em)`;
    });
    loop($('.lv-wheel'), { transform: stops, duration: 14000 });
  },
  dia($, tl, loop) {
    const T = 14000;
    loop($('.lv-orbit'), { transform: ['rotate(0deg)', 'rotate(360deg)'], duration: T });
    loop($('.lv-star'), { transform: ['rotate(0deg)', 'rotate(-360deg)'], duration: T });
    tl.add($('.lv-night'), { opacity: [0, 1], duration: 1700, ease: 'inOut(2)' }, 3000)
      .add($('.lv-windows'), { opacity: [0, 1], duration: 500 }, stagger(170, { start: 3500, from: 'random' }))
      .add($('.lv-windows'), { opacity: [1, 0], duration: 500 }, stagger(120, { start: 9000, from: 'random' }))
      .add($('.lv-night'), { opacity: [1, 0], duration: 1700, ease: 'inOut(2)' }, 9400).add({ duration: 1 }, T - 401); // con la pausa de la repetición, lo mismo que una vuelta
    hide([...$('.lv-night'), ...$('.lv-windows')]);
    loop($('.lv-pulse'), { opacity: [0.6, 0], transform: ['scale(1)', 'scale(2.1)'], duration: 2600, ease: 'out(3)' });
  },

  ciberseguridad($, tl) {
    const to = status($, tl, 'lv-mail');
    hide([...$('.lv-fake'), ...$('.lv-stop'), ...$('.lv-scan')]);
    tl.add($('.lv-fake'), { opacity: [0, 1], y: ['-110%', '0%'], duration: 700 }, 300)
      .add($('.lv-scan'), { y: ['-3em', '11em'], duration: 1900, ease: 'inOut(2)' }, 1500)
      .add($('.lv-scan'), { opacity: [0, 1, 1, 0], duration: 1900, ease: 'linear' }, 1500)
      .add($('.lv-stop'), { opacity: [0, 1], scale: [1.15, 1], duration: 450 }, 3500)
      .add($('.lv-shake'), { x: ['0em', '-.3em', '.3em', '-.15em', '0em'], duration: 420, ease: 'inOut(2)' }, 3500)
      .add($('.lv-fake'), { opacity: [1, 0], x: ['0%', '60%'], duration: 600, ease: 'in(3)' }, 6300);
    to(1, 1500); to(2, 3500); to(0, 7600);
    tl.set($('.lv-stop'), { opacity: 0 }, 7000).set($('.lv-fake'), { x: '0%' }, 7000);
  },
  redes($, tl, loop) {
    const [main, spare, down] = [$('.lv-main'), $('.lv-spare'), [...$('.lv-down'), ...$('.lv-main-off')]];
    hide([...spare, ...down]);
    travel($, loop);
    tl.add(main, { opacity: [1, 0], duration: 300 }, 3200).add(down, { opacity: [0, 1], duration: 300 }, 3200)
      .add(spare, { opacity: [0, 1], duration: 450 }, 3700)
      .add([...spare, ...down], { opacity: [1, 0], duration: 450 }, 9200).add(main, { opacity: [0, 1], duration: 450 }, 9200);
    tl.add({ duration: 1 }, 10500);
  },
  infraestructura($, tl, loop) {
    const apps = $('.lv-app');
    const far = '-46cqw';
    hide(apps);
    loop($('.lv-blink'), { opacity: [1, 0.25], duration: 750, alternate: true, ease: 'inOut(2)', delay: stagger(190) });
    apps.forEach((app, i) => {
      const t = 1100 + i * 850;
      tl.add(app, { opacity: [0, 1], x: [far, far], y: ['0em', '0em'], scale: [0.6, 0.85], duration: 450 }, 200 + i * 120)
        .add(app, { x: [far, '0cqw'], scale: [0.85, 1], duration: 900, ease: 'inOut(3)' }, t)
        .add(app, { y: ['0em', '-1.8em', '0em'], duration: 900, ease: 'inOut(2)' }, t);
    });
    tl.add($('.lv-old'), { opacity: [1, 0.35], duration: 700 }, 4600).add($('.lv-new'), { scale: [1, 1.04, 1], duration: 700, ease: 'inOut(2)' }, 4600)
      .add(apps, { opacity: [1, 0], duration: 400 }, 7800).add($('.lv-old'), { opacity: [0.35, 1], duration: 400 }, 7800);
  },
  respaldo($, tl, loop) {
    const to = status($, tl, 'lv-file');
    const [locks, back, copy] = [$('.lv-lock'), $('.lv-back'), $('.lv-copy')];
    hide([...locks, ...back, ...copy]);
    travel($, loop);
    tl.add(locks, { opacity: [0, 1], scale: [0.5, 1], duration: 350 }, stagger(140, { start: 1500 }))
      .add(copy, { opacity: [0, 1], duration: 400 }, 3300)
      .add(locks, { opacity: [1, 0], duration: 300 }, stagger(260, { start: 4200 }))
      .add(back, { opacity: [{ from: 0, to: 1, duration: 250 }, { to: 0, duration: 1100 }] }, stagger(260, { start: 4200 }))
      .add(copy, { opacity: [1, 0], duration: 500 }, 5900);
    to(1, 1500); to(2, 5500); to(0, 8400);
  },

  administrados($, tl, loop) {
    const checks = $('.lv-checked');
    for (let i = 0; i < 4; i++) {
      tl.add($('.lv-sweep'), { y: [`${100 * i}%`, `${100 * ((i + 1) % 4)}%`], duration: 700, ease: 'inOut(4)' }, 1500 + i * 2000)
        .add(checks[i], { scale: [{ from: 1, to: 0, duration: 200, ease: 'in(2)' }, { to: 1, duration: 600, ease: 'outBack(2.5)' }] }, 500 + i * 2000);
    }
    loop($('.lv-beat'), { transform: ['translateX(0%)', 'translateX(-50%)'], duration: 6000 });
  },
  soporte($, tl, loop) {
    const [typing, b, c, d, done] = ['.lv-typing', '.lv-msg-2', '.lv-msg-3', '.lv-msg-4', '.lv-msg-5'].map((s) => $(s));
    const pop = { opacity: [0, 1], scale: [0.7, 1], duration: 500, ease: 'outBack(1.6)' };
    hide([typing, b, c, d, done].flat()); // el primer mensaje se queda: la tarjeta nunca está vacía
    loop($('.lv-dot'), { transform: ['translateY(.2em)', 'translateY(-.2em)'], duration: 450, alternate: true, ease: 'inOut(2)', delay: stagger(140) });
    tl.add(typing, pop, 700).add(typing, { opacity: [1, 0], duration: 100 }, 2300).add(b, pop, 2350).add(c, pop, 4300).add(d, pop, 6000)
      .add(done, { opacity: [0, 1], y: ['.8em', '0em'], duration: 500 }, 7100)
      .add([b, c, d, done].flat(), { opacity: [1, 0], duration: 400 }, 10800);
  },
  mantenimiento($, tl, loop) {
    const days = $('.lv-day');
    hide(days);
    loop($('.lv-wrench'), { transform: [0, -32, 18, 0, 0, 0].map((a) => `rotate(${a}deg)`), duration: 2400, ease: 'inOut(2)' });
    tl.add(days, { opacity: [0, 1], scale: [0.2, 1], duration: 550, ease: 'outBack(2.5)' }, stagger(420, { start: 300 })).add(days, { opacity: [1, 0], duration: 400 }, 6400);
  },
  emergencias($, tl, loop) {
    const alerts = [1, 2, 3].map((n) => $(`.lv-alert-${n}`));
    hide(alerts.flat());
    loop($('.lv-wave'), { opacity: [0.8, 0], transform: ['scale(1)', 'scale(3.2)'], duration: 2400, ease: 'out(2)', delay: stagger(800) });
    loop($('.lv-bell'), { transform: [0, 14, -14, 14, -14, 0, 0, 0, 0, 0, 0, 0].map((a) => `rotate(${a}deg)`), duration: 2200 });
    alerts.forEach((x, i) => tl.add(x, { opacity: [0, 1], y: ['1.2em', '0em'], duration: 500 }, i * 2900).add(x, { opacity: [1, 0], y: ['0em', '-1em'], duration: 350, ease: 'in(2)' }, i * 2900 + 2550));
  },
};

const running = new Map();
export function play(el, on) {
  if (!running.has(el)) {
    if (!on) return;
    const all = [createTimeline({ autoplay: false, loop: true, loopDelay: 400, defaults: { ease: SOFT } })];
    const loop = (targets, params) => all.push(waapi.animate(targets, { ease: 'linear', autoplay: false, loop: true, ...params }));
    BUILD[el.dataset.dibujo]((s) => [...el.querySelectorAll(s)], all[0], loop);
    running.set(el, all);
  }
  running.get(el).forEach((x) => (on ? x.play() : x.pause()));
}
