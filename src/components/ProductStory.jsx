import { useEffect, useRef } from 'react';
import { createTimeline } from 'animejs';
import { ChevronRight } from 'lucide-react';
import { scrub, track } from '../scripts/scroll.js';
import { SequenceStage } from '../scripts/sequence.js';
import { buildLayers } from '../scripts/layers.js';
import { reducedMotion, useMedia } from '../scripts/media.js';
import { LAYERS } from './Layers.jsx';
import { SCENES } from './Scenes.jsx';
import { clarityEvent } from '../scripts/clarity.js';
import { Button } from '../ui/button.jsx';

// Un capítulo ligado al scroll: con un render de Blender (`sequence`) o, en las marcas sin render, con una escena
// dibujada (`scene`: { kind, data, lista, rule }, ver Scenes.jsx). El capítulo se fija a la pantalla y su animación
// corre completa mientras está fijo: empieza cuando el capítulo llega arriba y termina justo antes de soltarse.
// variant="home" (inicio): el verbo, el nombre de la solución, qué hace y el enlace a su página.
// variant="tech" (página de marca): además, textos (captions) que cambian con la cámara en las ventanas de recorrido
//   `steps`, capas de software (layers) y nota al pie.
// cuadros: [primero, último] (desde 1) si el capítulo usa solo un tramo del render.
// scenes: escenas de los productos de una marca (Story*.jsx); sin él, las de las marcas (Scenes.jsx).
// links: [{ href, label, vt? }] · event: evento de Clarity al llegar al capítulo (una vez por visita).
// Teléfono primero: arriba el texto y, en el resto de la pantalla, la animación en una tarjeta redondeada; desde
// 56rem, texto a la izquierda y el render a todo el cuadro.
// Escena en la página de marca (`beside`): encabezado, texto del paso y nota van juntos al lado del dibujo; en el
// teléfono el dibujo ocupa solo lo que mide y el texto queda justo debajo. El tamaño del dibujo sale del alto de la
// pantalla (contenedor «capitulo»), no del lienzo.
// Las clases chapter, chapter--tech y stage no dan estilo aquí: las buscan layers.js y site.css (capas de software).

// Pantallas de recorrido mientras está fijo. Las escenas tienen cuatro pasos: se leen en menos scroll que un render.
const TRAVEL = {
  sequence: { home: 'h-[300vh] min-[56.01rem]:h-[320vh]', tech: 'h-[320vh] min-[56.01rem]:h-[340vh]' },
  scene: { home: 'h-[260vh]', tech: 'h-[280vh]' },
};
// El borde izquierdo del contenedor de página (wrap), para alinear el texto con el menú.
const EDGE = 'min-[56.01rem]:left-[max(var(--spacing-gutter),calc(50%-40rem))]';
const PIN = {
  over: 'min-[56.01rem]:block min-[56.01rem]:p-0',
  beside: 'justify-center [container:capitulo/size] [--k:1.7] min-[56.01rem]:grid min-[56.01rem]:grid-cols-[5fr_7fr] min-[56.01rem]:grid-rows-[1fr_auto_auto_auto_1fr] min-[56.01rem]:gap-x-16 min-[56.01rem]:px-[max(var(--spacing-gutter),calc(50%-40rem))] min-[56.01rem]:pb-0 min-[56.01rem]:pt-nav min-[56.01rem]:[--k:2.7] still:[container-type:normal]',
};

export default function ProductStory({ id, variant, title, sub, eyebrow, sequence, cuadros, scene, scenes = SCENES, links = [], captions = [], steps = [], layers = [], note, event, level = 2 }) {
  const ref = useRef(null);
  const mobile = useMedia('(max-width: 56rem)');
  const home = variant === 'home';
  const Title = `h${level}`;
  const Cap = `h${level + 1}`;
  const Scene = scene && scenes[scene.kind];
  const beside = Scene && !home;

  useEffect(() => {
    const chapter = ref.current;
    const stage = chapter.querySelector('.stage');
    const caps = [...chapter.querySelectorAll('[data-caption]')];
    const reduce = reducedMotion();
    const state = { p: 0, view: null };
    const offs = [];

    if (!reduce) {
      // Mientras el capítulo sube a fijarse, entran el encabezado y la animación.
      const intro = createTimeline({ defaults: { ease: 'out(3)' }, autoplay: false })
        .add(chapter.querySelector('header'), { opacity: [0, 1], y: [60, 0], duration: 600 }, 300)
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
      if (layers.length) offs.push(buildLayers(chapter));
      if (Scene) {
        // composition 'none': sin él, al subir el scroll anime.js no restaura lo que cambia dos veces (p. ej. el rótulo).
        const tl = createTimeline({ autoplay: false, defaults: { ease: 'out(2)', composition: 'none' } });
        Scene.build(stage, tl);
        tl.add({ duration: 1 }, 999);
        offs.push(scrub(tl, chapter, { enter: 'top top', leave: 'bottom bottom' }), () => tl.revert());
      }
    }

    // Los cuadros se cargan solo cerca de la pantalla y se liberan al alejarse.
    const io = new IntersectionObserver(([entry]) => {
      if (Scene) return;
      if (entry.isIntersecting && !state.view) {
        state.view = new SequenceStage(stage, sequence, { mobile, staticOnly: reduce, cuadros });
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
    <section className={`chapter chapter--${variant} relative scroll-mt-0 still:h-auto ${TRAVEL[Scene ? 'scene' : 'sequence'][variant]}`} id={id} aria-labelledby={`${id}-title`} ref={ref}>
      <div className={`sticky top-0 flex h-svh flex-col overflow-clip pb-[calc(1rem+env(safe-area-inset-bottom))] pt-[calc(var(--spacing-nav)+1rem)] ${beside ? PIN.beside : PIN.over} still:static still:flex still:h-auto still:gap-6 still:px-gutter still:pb-16 still:pt-[calc(var(--spacing-nav)+2rem)]`}>
        <header className={`relative z-2 grid justify-items-start gap-2 px-gutter min-[56.01rem]:px-0 still:static still:w-auto still:translate-none still:px-0 ${beside ? 'min-[56.01rem]:row-start-2 min-[56.01rem]:gap-3' : `min-[56.01rem]:absolute ${EDGE}`} ${beside ? '' : home
          ? 'min-[56.01rem]:top-1/2 min-[56.01rem]:w-[min(30rem,36%)] min-[56.01rem]:-translate-y-1/2 min-[56.01rem]:gap-4'
          : 'min-[56.01rem]:top-[calc(var(--spacing-nav)+2.5rem)] min-[56.01rem]:w-[min(27rem,34%)] min-[56.01rem]:gap-3'}`}>
          {eyebrow && <p className="type-caption font-medium text-signal" translate={home ? undefined : 'no'}>{eyebrow}</p>}
          <Title className="type-title" id={`${id}-title`} translate="no">{title}</Title>
          <p className="max-w-[30rem] text-muted-foreground min-[56.01rem]:type-lead [@container_capitulo_(max-width:56rem)_and_(max-height:41rem)]:hidden">{sub}</p>
          <p className="flex flex-wrap gap-x-6">
            {links.map(({ href, label, vt }) => (
              <Button variant={home ? 'link' : 'outline'} className={home ? '' : 'mt-2'} href={href} key={href} data-vt={vt ? '' : undefined}>
                {label}{home && <ChevronRight />}
              </Button>
            ))}
          </p>
        </header>
        {Scene ? (
          <div className={`stage relative mx-gutter mt-4 grid place-items-center min-[56.01rem]:m-0 ${beside
            ? 'shrink-0 [container-type:inline-size] min-[56.01rem]:col-start-2 min-[56.01rem]:row-span-full'
            : 'min-h-0 flex-1 [container-type:size] min-[56.01rem]:absolute min-[56.01rem]:inset-y-0 min-[56.01rem]:left-[44%] min-[56.01rem]:right-[max(var(--spacing-gutter),calc(50%-40rem))] min-[56.01rem]:pt-nav'} still:static still:m-0 still:block still:[container-type:inline-size]`} data-state="ready">
            <Scene.View scene={scene} compact={!home} />
          </div>
        ) : (
          <div className="stage relative mx-gutter mt-4 min-h-0 flex-1 overflow-clip rounded-3xl bg-card min-[56.01rem]:absolute min-[56.01rem]:inset-0 min-[56.01rem]:m-0 min-[56.01rem]:rounded-none min-[56.01rem]:bg-transparent still:static still:mx-0 still:h-[56vh] still:flex-none still:rounded-3xl" aria-hidden="true">
            {/* Velo para que el texto se lea siempre sobre el render (solo en pantalla ancha). */}
            <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-background via-background/85 via-38% to-transparent to-62% min-[56.01rem]:block still:hidden" />
          </div>
        )}
        {layers.map((name) => { const Layer = LAYERS[name]; return <Layer key={name} />; })}
        {captions.length > 0 && (
          <ol className={`relative z-2 mx-gutter grid ${beside ? 'mt-4 min-[56.01rem]:row-start-3 min-[56.01rem]:mx-0 min-[56.01rem]:mt-8' : `mt-3 min-[56.01rem]:absolute min-[56.01rem]:bottom-[14vh] min-[56.01rem]:m-0 min-[56.01rem]:w-[min(24rem,32%)] ${EDGE}`} still:static still:m-0 still:w-auto still:gap-6`}>
            {captions.map(([h, p], i) => (
              <li className={`col-start-1 row-start-1 ${beside ? '' : 'self-end'} transition-[opacity,translate] duration-500 ease-soft anim:translate-y-4 anim:opacity-0 anim:[&.is-on]:translate-y-0 anim:[&.is-on]:opacity-100 still:row-auto`} data-caption key={h}>
                {beside && <span className="mb-3 flex gap-1.5 min-[56.01rem]:mb-4 still:hidden" aria-hidden="true">{captions.map((_, j) => <i className={`h-1 w-8 rounded-full ${j <= i ? 'bg-signal' : 'bg-secondary'}`} key={j} />)}</span>}
                <Cap className="type-heading">{h}</Cap>
                <p className="mt-2 text-muted-foreground">{p}</p>
              </li>
            ))}
          </ol>
        )}
        {note && <p className={`relative z-2 mx-gutter mt-3 type-caption text-subtle ${beside ? 'min-[56.01rem]:row-start-4 min-[56.01rem]:mx-0 min-[56.01rem]:mt-6' : `min-[56.01rem]:absolute min-[56.01rem]:bottom-[4vh] min-[56.01rem]:m-0 min-[56.01rem]:w-[min(24rem,32%)] ${EDGE}`} still:static still:m-0 still:w-auto`}>{note}</p>}
      </div>
    </section>
  );
}
