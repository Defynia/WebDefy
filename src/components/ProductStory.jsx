import { useEffect, useRef } from 'react';
import { createTimeline } from 'animejs';
import { scrub, track } from '../scripts/scroll.js';
import { SequenceStage } from '../scripts/sequence.js';
import { buildLayers } from '../scripts/layers.js';
import { reducedMotion, useMedia } from '../scripts/media.js';
import { LAYERS, DIAGRAMS } from './Layers.jsx';
import { brandPage } from '../content/site.js';
import { clarityEvent } from '../scripts/clarity.js';

// Inicio: dos textos (para qué sirve y un ejemplo) en dos ventanas del recorrido.
const HOME_STEPS = [[0.08, 0.46], [0.54, 0.94]];

// Un capítulo de marca: render de Blender (o un diagrama) ligado al scroll, con textos que cambian con la cámara.
// variant="home": capa general en lenguaje llano (se llama, qué hace, para qué sirve, ejemplo).
// variant="tech": datos técnicos, capas de software y nota al pie.
export default function ProductStory({ product, variant, alt = false, links = [], level = 2 }) {
  const ref = useRef(null);
  const mobile = useMedia('(max-width: 833px)');
  const home = variant === 'home';
  const s = home
    ? { title: product.brand, sub: product.que, captions: [[`${brandPage.para}.`, product.para], [`${brandPage.ejemplo}.`, product.ejemplo]] }
    : product.tech;
  const steps = home ? HOME_STEPS : product.steps;
  const Title = `h${level}`;
  const Cap = `h${level + 1}`;
  const layers = home ? [] : s.layers;
  const Diagram = DIAGRAMS[product.diagram];
  const id = home ? product.slug : `${product.slug}-detalle`;

  useEffect(() => {
    const chapter = ref.current;
    const stage = chapter.querySelector('.stage');
    const caps = [...chapter.querySelectorAll('.captions li')];
    const reduce = reducedMotion();
    const state = { p: 0, view: null };
    const offs = [];

    if (!reduce) {
      const intro = createTimeline({ defaults: { ease: 'out(3)' }, autoplay: false })
        .add(chapter.querySelector('.chapter__head'), { opacity: [0, 1], y: [60, 0], duration: 600 }, 300)
        .add(stage, { opacity: [0, 1], scale: [0.94, 1], duration: 700 }, 200)
        .add({ duration: 1 }, 999);
      offs.push(scrub(intro, chapter, { enter: 'bottom top', leave: 'top top' }), () => intro.revert());
      offs.push(track(chapter, {
        enter: 'top top',
        leave: 'bottom bottom',
        onUpdate: (p) => {
          state.p = p;
          state.view?.setProgress(p);
          caps.forEach((li, i) => li.classList.toggle('is-on', p >= steps[i][0] && p <= steps[i][1]));
        },
      }));
      offs.push(buildLayers(chapter));
    }

    if (product.sequence) {
      // Los cuadros se cargan solo cerca de la pantalla y se liberan al alejarse.
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !state.view) {
          state.view = new SequenceStage(stage, product.sequence, { mobile, staticOnly: reduce });
          state.view.setProgress(state.p, true);
          state.view.mount().then((ok) => { if (!ok) stage.dataset.state = 'error'; });
        } else if (!entry.isIntersecting && state.view) {
          state.view.dispose();
          state.view = null;
        }
      }, { rootMargin: '60% 0px' });
      io.observe(chapter);
      offs.push(() => { io.disconnect(); state.view?.dispose(); });
    }
    if (home) {
      // Clarity: qué marca interesa más (una vez por capítulo y visita).
      const seen = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { clarityEvent(`capitulo_${product.slug}`); seen.disconnect(); }
      }, { rootMargin: '-50% 0px' }); // cuando el capítulo cruza la mitad de la pantalla
      seen.observe(chapter);
      offs.push(() => seen.disconnect());
    }
    return () => offs.forEach((off) => off());
  }, [mobile]);

  return (
    <section className={`chapter chapter--${variant}${alt ? ' chapter--alt' : ''}`} id={id} aria-labelledby={`${id}-title`} ref={ref}>
      <div className="chapter__pin">
        <header className="chapter__head">
          {product.brand !== s.title && <p className="chapter__eyebrow" translate="no">{product.brand}</p>}
          <Title className="chapter__title" id={`${id}-title`} translate={home ? 'no' : undefined}>{s.title}</Title>
          <p className="chapter__sub">{s.sub}</p>
          <p className="chapter__links">
            {links.map(({ href, label }) => <a className="link-more" href={href} key={href}>{label}</a>)}
          </p>
        </header>
        {Diagram ? <Diagram /> : <div className="stage" aria-hidden="true" />}
        {layers.map((name) => { const Layer = LAYERS[name]; return <Layer key={name} />; })}
        <ol className="captions">
          {s.captions.map(([h, p]) => <li key={h}><Cap>{h}</Cap><p>{p}</p></li>)}
        </ol>
        {!home && s.note && <p className="chapter__note">{s.note}</p>}
      </div>
    </section>
  );
}
