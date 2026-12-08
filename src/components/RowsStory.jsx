import { useEffect, useRef } from 'react';
import { createTimeline, utils } from 'animejs';
import { scrub } from '../scripts/scroll.js';
import { reducedMotion } from '../scripts/media.js';
import { clarityEvent } from '../scripts/clarity.js';
import { brandPage } from '../content/site.js';
import Icon from './Icon.jsx';
import Button from './Button.jsx';

// Capítulo de marca con diagrama en filas (SentinelOne y Veeam): a la izquierda el texto, a la derecha el diagrama.
// Cada fila del diagrama queda a la altura del texto que la explica (fila 1 = «Para qué sirve», fila 2 = «Un ejemplo»).
// El estado final está en el CSS; anime.js solo lo construye con el scroll. Con movimiento reducido no se anima.

function Card({ c }) {
  return (
    <div className={`rs-card${c.tone ? ` rs-card--${c.tone}` : ''}`}>
      <span className="rs-card__icon">
        <Icon name={c.icon} className="rs-icon" />
        {c.lock && <Icon name={c.icon} className="rs-icon rs-icon--on" />}
        {c.status && <Icon name="lock" className="rs-enc" />}
      </span>
      <span className="rs-card__body">
        <span className="rs-card__title">{c.title}{c.status && <> <span className="rs-status">{c.status}</span></>}</span>
        {c.step && <span className="rs-card__step">{c.step}</span>}
        {c.chips && <span className="rs-chips">{c.chips.map((x) => <span className="rs-chip" key={x}>{x}</span>)}</span>}
      </span>
      {c.check && <Icon name="circle-check" className="rs-check" />}
    </div>
  );
}

const Link = ({ tone }) => (
  <span className={`rs-link rs-link--${tone}`}>
    <Icon name="move-right" className="rs-arrow" />
    {tone === 'block' && <Icon name="circle-x" className="rs-x" />}
  </span>
);

// Línea → (✕) → la tarjeta siguiente se enciende (estado «cifrada», candado a color o palomita).
function rowTimeline(row) {
  const cards = [...row.querySelectorAll('.rs-card')];
  const links = [...row.querySelectorAll('.rs-link')];
  const late = (sel) => cards.slice(1).flatMap((c) => [...c.querySelectorAll(sel)]);
  utils.set(cards.slice(1), { opacity: 0.35 });
  utils.set(links, { '--draw': 0 });
  utils.set([...row.querySelectorAll('.rs-x, .rs-check')], { opacity: 0, scale: 0.5 });
  utils.set([...late('.rs-icon--on'), ...late('.rs-status'), ...late('.rs-enc')], { opacity: 0 });
  const tl = createTimeline({ autoplay: false, defaults: { ease: 'inOut(2)' } });
  let t = 0;
  links.forEach((link, i) => {
    const next = cards[i + 1];
    tl.add(link, { '--draw': [0, 1], duration: 260 }, t);
    t += 260;
    const x = link.querySelector('.rs-x');
    if (x) { tl.add(x, { opacity: [0, 1], scale: [0.5, 1], duration: 120, ease: 'out(3)' }, t); t += 100; }
    tl.add(next, { opacity: [0.35, 1], duration: 120 }, t);
    const lit = [...next.querySelectorAll('.rs-status, .rs-enc, .rs-icon--on')];
    if (lit.length) tl.add(lit, { opacity: [0, 1], duration: 160 }, t + 40);
    const check = next.querySelector('.rs-check');
    if (check) tl.add(check, { opacity: [0, 1], scale: [0.5, 1], duration: 140, ease: 'out(3)' }, t + 80);
    t += 200;
  });
  return tl;
}

export default function RowsStory({ product, variant, alt = false, links = [], level = 2 }) {
  const ref = useRef(null);
  const home = variant === 'home';
  const id = home ? product.slug : `${product.slug}-detalle`;
  const Title = `h${level}`;
  const Sub = `h${level + 1}`;
  const d = product.diagrama;
  const [first, ...rest] = links;

  useEffect(() => {
    const section = ref.current;
    const offs = [];
    if (!reducedMotion()) {
      section.querySelectorAll('.rs-row').forEach((row) => {
        const tl = rowTimeline(row);
        offs.push(scrub(tl, row, { enter: '95% top', leave: '65% top' }), () => tl.revert());
      });
    }
    if (home) {
      const seen = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { clarityEvent(`capitulo_${product.slug}`); seen.disconnect(); }
      }, { rootMargin: '-50% 0px' });
      seen.observe(section);
      offs.push(() => seen.disconnect());
    }
    return () => offs.forEach((off) => off());
  }, []);

  return (
    <section className={`rs${alt ? ' rs--alt' : ''}`} id={id} aria-labelledby={`${id}-title`} ref={ref}>
      <div className="rs__grid">
        <header className="rs__head">
          <Title className="rs__title" id={`${id}-title`} translate="no">{product.brand}</Title>
          <p className="rs__que">{product.que}</p>
        </header>
        <div className="rs__text rs__text--1" data-reveal>
          <Sub className="rs__sub">{brandPage.para}</Sub>
          {product.paraLista
            ? <ul className="rs__list">{product.paraLista.map((x) => <li key={x}>{x}</li>)}</ul>
            : <p>{product.para}</p>}
        </div>
        <div className="rs__text rs__text--2" data-reveal>
          <Sub className="rs__sub">{brandPage.ejemplo}</Sub>
          <p>{product.ejemplo}</p>
          {first && (
            <p className="rs__links">
              <Button href={first.href}>{first.label}</Button>
              {rest.map(({ href, label }) => <a className="link-more" href={href} key={href}>{label}</a>)}
            </p>
          )}
        </div>
        <div className="rs__diagram" role="img" aria-label={d.label}>
          {d.filas.map((fila, i) => (
            <div className={`rs-row rs-row--${i + 1}`} key={i}>
              {fila.cards.map((c, j) => [
                <Card c={c} key={`c${j}`} />,
                fila.links[j] && <Link tone={fila.links[j]} key={`l${j}`} />,
              ])}
            </div>
          ))}
        </div>
        {!home && product.tech.note && <p className="rs__note">{product.tech.note}</p>}
      </div>
    </section>
  );
}
