import { useEffect, useRef } from 'react';
import { createTimeline } from 'animejs';
import { scrub, track } from '../scripts/scroll.js';
import { SequenceStage } from '../scripts/sequence.js';
import { buildLayers } from '../scripts/layers.js';
import { reducedMotion, useMedia } from '../scripts/media.js';
import { LAYERS, VeeamDiagram } from './Layers.jsx';

// Un capítulo de producto: render de Blender (o el diagrama de Veeam) ligado al scroll, con 4 textos que cambian con la cámara.
// variant="home": lenguaje sencillo. variant="tech": datos técnicos, capas de software y nota al pie.
export default function ProductStory({ product, variant, alt = false, links = [], level = 2 }) {
  const ref = useRef(null);
  const mobile = useMedia('(max-width: 833px)');
  const s = product[variant];
  const Title = `h${level}`;
  const layers = variant === 'tech' ? s.layers : [];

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
          caps.forEach((li, i) => li.classList.toggle('is-on', p >= product.steps[i][0] && p <= product.steps[i][1]));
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
    return () => offs.forEach((off) => off());
  }, [mobile]);

  return (
    <section className={`chapter${alt ? ' chapter--alt' : ''}`} id={product.slug} aria-labelledby={`${product.slug}-title`} ref={ref}>
      <div className="chapter__pin">
        <header className="chapter__head">
          {product.brand !== s.title && <p className="chapter__eyebrow" translate="no">{product.brand}</p>}
          <Title className="chapter__title" id={`${product.slug}-title`}>{s.title}</Title>
          <p className="chapter__sub">{s.sub}</p>
          <p className="chapter__links">
            {links.map(({ href, label }) => <a className="link-more" href={href} key={href}>{label}</a>)}
          </p>
        </header>
        {product.diagram ? <VeeamDiagram /> : <div className="stage" aria-hidden="true" />}
        {layers.map((name) => { const Layer = LAYERS[name]; return <Layer key={name} />; })}
        <ol className="captions">
          {s.captions.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}
        </ol>
        {variant === 'tech' && s.note && <p className="chapter__note">{s.note}</p>}
      </div>
    </section>
  );
}
