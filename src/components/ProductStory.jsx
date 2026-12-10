import { useEffect, useRef } from 'react';
import { createTimeline } from 'animejs';
import { scrub, track } from '../scripts/scroll.js';
import { SequenceStage } from '../scripts/sequence.js';
import { buildLayers } from '../scripts/layers.js';
import { reducedMotion, useMedia } from '../scripts/media.js';
import { LAYERS } from './Layers.jsx';
import { SCENES } from './Scenes.jsx';
import { clarityEvent } from '../scripts/clarity.js';

// Un capítulo ligado al scroll: con un render de Blender (`sequence`) o, en las marcas sin render, con una escena
// dibujada (`scene`: { kind, data, lista, rule }, ver Scenes.jsx). El capítulo se fija a la pantalla y el render corre completo
// mientras está fijo: empieza cuando el capítulo llega arriba y termina justo antes de soltarse.
// variant="home" (inicio): etiqueta (el verbo), nombre de la solución, qué hace y el enlace a su página, con un contador de cuadros.
// variant="tech" (página de marca): además, textos (captions) que cambian con la cámara en las ventanas de recorrido
//   `steps`, capas de software (layers) y nota al pie.
// links: [{ href, label, vt? }] · event: evento de Clarity al llegar al capítulo (una vez por visita).
export default function ProductStory({ id, variant, title, sub, eyebrow, sequence, scene, links = [], captions = [], steps = [], layers = [], note, event, level = 2 }) {
  const ref = useRef(null);
  const mobile = useMedia('(max-width: 56rem)');
  const home = variant === 'home';
  const Title = `h${level}`;
  const Cap = `h${level + 1}`;
  const Scene = scene && SCENES[scene.kind];

  useEffect(() => {
    const chapter = ref.current;
    const stage = chapter.querySelector('.stage');
    const caps = [...chapter.querySelectorAll('.captions li')];
    const meter = chapter.querySelector('.chapter__meter');
    const reduce = reducedMotion();
    const state = { p: 0, view: null };
    const offs = [];

    if (!reduce) {
      // Mientras el capítulo sube a fijarse, entran el encabezado y el render.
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
          if (meter) {
            const n = state.view?.tl?.frames ?? 200;
            meter.style.setProperty('--p', p.toFixed(3));
            meter.firstElementChild.textContent = String(Math.round(p * (n - 1)) + 1).padStart(3, '0');
          }
        },
      }));
      if (layers.length) offs.push(buildLayers(chapter));
      if (Scene) {
        const tl = createTimeline({ autoplay: false, defaults: { ease: 'out(2)' } });
        Scene.build(stage, tl);
        tl.add({ duration: 1 }, 999);
        offs.push(scrub(tl, chapter, { enter: 'top top', leave: 'bottom bottom' }), () => tl.revert());
      }
    }

    // Los cuadros se cargan solo cerca de la pantalla y se liberan al alejarse.
    const io = new IntersectionObserver(([entry]) => {
      if (Scene) return;
      if (entry.isIntersecting && !state.view) {
        state.view = new SequenceStage(stage, sequence, { mobile, staticOnly: reduce });
        state.view.setProgress(state.p, true);
        state.view.mount().then((ok) => { if (!ok) stage.dataset.state = 'error'; });
      } else if (!entry.isIntersecting && state.view) {
        state.view.dispose();
        state.view = null;
      }
    }, { rootMargin: '60% 0px' });
    io.observe(chapter);
    offs.push(() => { io.disconnect(); state.view?.dispose(); });

    if (event) {
      const seen = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { clarityEvent(event); seen.disconnect(); }
      }, { rootMargin: '-50% 0px' }); // cuando el capítulo cruza la mitad de la pantalla
      seen.observe(chapter);
      offs.push(() => seen.disconnect());
    }
    return () => offs.forEach((off) => off());
  }, [mobile]);

  return (
    <section className={`chapter chapter--${variant}`} id={id} aria-labelledby={`${id}-title`} ref={ref}>
      <div className="chapter__pin">
        <header className="chapter__head">
          {eyebrow && <p className="chapter__eyebrow mono" translate={home ? undefined : 'no'}>{eyebrow}</p>}
          <Title className="chapter__title" id={`${id}-title`} translate="no">{title}</Title>
          <p className="chapter__sub">{sub}</p>
          <p className="chapter__links">
            {links.map(({ href, label, vt }) => <a className="arrow" href={href} key={href} data-vt={vt ? '' : undefined}>{label}</a>)}
          </p>
        </header>
        {Scene
          ? <div className="stage stage--scene" data-state="ready"><Scene.View scene={scene} /></div>
          : <div className="stage" aria-hidden="true" />}
        {layers.map((name) => { const Layer = LAYERS[name]; return <Layer key={name} />; })}
        {captions.length > 0 && (
          <ol className="captions">
            {captions.map(([h, p]) => <li key={h}><Cap>{h}</Cap><p>{p}</p></li>)}
          </ol>
        )}
        {home && !Scene && <p className="chapter__meter mono" aria-hidden="true"><b>001</b><span>/ 200</span></p>}
        {note && <p className="chapter__note mono">{note}</p>}
      </div>
    </section>
  );
}
