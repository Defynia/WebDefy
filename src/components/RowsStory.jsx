import { useEffect, useRef } from 'react';
import { createTimeline, utils } from 'animejs';
import { scrub } from '../scripts/scroll.js';
import { reducedMotion } from '../scripts/media.js';
import { clarityEvent } from '../scripts/clarity.js';
import { brandPage } from '../content/site.js';

// Capítulo de marca con diagrama en filas (SentinelOne y Veeam): a la izquierda el texto, a la derecha el diagrama.
// Cada fila del diagrama queda a la altura del texto que la explica (fila 1 = «Para qué sirve», fila 2 = «Un ejemplo»).
// El estado final está en el CSS; anime.js solo lo construye con el scroll. Con movimiento reducido no se anima.

const ICONS = {
  ransomware: <><path d="M7 3h7l4 4v14H7z" /><path d="M12.5 9v5" /><path d="M12.5 17.2v.1" /></>,
  laptop: <><rect x="4" y="5" width="16" height="11" rx="1.5" /><path d="M2 19h20" /></>,
  restore: <><path d="M6.5 13.5a6 6 0 1 0 1.6-5.6" /><path d="M7 4.5v3.8h3.8" /></>,
  user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c0-4 3-6.5 7-6.5s7 2.5 7 6.5" /></>,
  lock: <><path d="M8 11V8a4 4 0 0 1 8 0v3" /><rect x="5.5" y="11" width="13" height="9.5" rx="2" /></>,
  vault: <><path d="M8 11V8a4 4 0 0 1 8 0v3" /><rect x="5.5" y="11" width="13" height="9.5" rx="2" /></>,
  server: <><rect x="4" y="4" width="16" height="5" rx="1.2" /><rect x="4" y="10.5" width="16" height="5" rx="1.2" /><path d="M4 19h16" /><path d="M16.5 6.5v.1M16.5 13v.1" /></>,
  disk: <><ellipse cx="12" cy="6" rx="7" ry="2.5" /><path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" /><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" /></>,
  cloud: <path d="M7.5 18h9.5a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8 9.5 4.3 4.3 0 0 0 7.5 18z" />,
};
const Icon = ({ name, className = '' }) => <svg className={`rs-icon ${className}`} viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>;

function Card({ c }) {
  return (
    <div className={`rs-card${c.tone ? ` rs-card--${c.tone}` : ''}`}>
      <span className="rs-card__icon">
        <Icon name={c.icon} />
        {c.lock && <Icon name={c.icon} className="rs-icon--on" />}
        {c.status && <svg className="rs-enc" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="6" width="14" height="9" rx="1" /><path d="M10.2 10.5V9.6a1.8 1.8 0 0 1 3.6 0v.9" /><rect x="9.3" y="10.5" width="5.4" height="3.2" rx=".6" /></svg>}
      </span>
      <span className="rs-card__body">
        <span className="rs-card__title">{c.title}{c.status && <> <span className="rs-status">{c.status}</span></>}</span>
        {c.step && <span className="rs-card__step">{c.step}</span>}
        {c.chips && <span className="rs-chips">{c.chips.map((x) => <span className="rs-chip" key={x}>{x}</span>)}</span>}
      </span>
      {c.check && <svg className="rs-check" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="14" /><path d="M8.5 14.2l3.6 3.6 7.4-7.6" /></svg>}
    </div>
  );
}

const Link = ({ tone }) => (
  <span className={`rs-link rs-link--${tone}`}>
    <i />
    {tone === 'block' && <svg className="rs-x" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" /><path d="M8 8l8 8M16 8l-8 8" /></svg>}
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
              <a className="btn" href={first.href}>{first.label}</a>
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
