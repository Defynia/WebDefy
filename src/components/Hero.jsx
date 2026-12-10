import { Fragment, useEffect, useRef } from 'react';
import { reducedMotion, useMedia } from '../scripts/media.js';
import { url } from '../scripts/url.js';
import Button from './Button.jsx';
import Icon from './Icon.jsx';

// Perímetro: los cuatro verbos alrededor del escudo, dos a cada lado. [x, y] del nodo y [x, y] donde su línea toca
// al escudo, en un lienzo de 200 × 200 con el centro en 0,0.
const NODES = [[-85, -30, -62, -22], [-85, 30, -58, 20], [85, -30, 62, -22], [85, 30, 58, 20]];

// GPU por software (máquinas virtuales, escritorio remoto) o sin WebGL: se queda la imagen fija del escudo.
const softGPU = () => {
  if (/[?&]lite=1\b/.test(location.search)) return false;
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    if (!gl) return true;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|Basic Render/i.test(name);
  } catch {
    return true;
  }
};

// El titular, palabra por palabra (cada una sube desde abajo). Las que nombran un capítulo enlazan a ese capítulo.
const words = (title, verbs) => title.split(' ').map((raw) => {
  const [, word, tail] = raw.match(/^(.*?)([.,;:]*)$/);
  const verb = verbs.find((v) => v.dice.toLowerCase() === word.toLowerCase());
  return { word, tail, href: verb && `#${verb.id}` };
});

// Inicio. Primera visita: sale solo el logo (escudo y «defynia») armándose en 3D; después las letras se deshacen, el
// escudo se posa a un lado y aparecen el menú y el mensaje. La fase vive en <html data-phase> (la pone Base.astro antes
// de pintar): «intro» → «enter» → sin atributo. Cualquier gesto (scroll, tecla, clic) salta la entrada.
// Sin WebGL o con movimiento reducido no hay entrada: mensaje completo y el escudo como imagen fija.
// Alrededor del escudo, el perímetro: los cuatro verbos como nodos de una red que llegan a él (decorativo; el
// titular ya enlaza cada verbo a su capítulo).
export default function Hero({ hero, verbs, brands, place }) {
  const ref = useRef(null);
  const pointer = useMedia('(hover: hover) and (pointer: fine)');

  useEffect(() => {
    const el = ref.current;
    const root = document.documentElement;
    const skipOn = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    let shield = null;
    let dead = false;
    let hold = 0;
    const release = () => {
      clearTimeout(hold);
      skipOn.forEach((n) => removeEventListener(n, release));
      if (root.dataset.phase === 'intro') {
        root.dataset.phase = 'enter';
        setTimeout(() => { if (root.dataset.phase === 'enter') delete root.dataset.phase; }, 2600);
      }
      try { sessionStorage.setItem('defy-intro', '1'); } catch {}
      shield?.dock();
    };
    if (reducedMotion() || softGPU()) { el.dataset.three = 'off'; release(); return; }

    skipOn.forEach((n) => addEventListener(n, release, { passive: true }));
    hold = setTimeout(release, 1600); // si el 3D tarda en cargar, el mensaje no espera
    import('../scripts/shield.js').then(({ mountShield, ASSEMBLE_MS }) => {
      if (dead) return;
      shield = mountShield(el.querySelector('.hero__stage'), {
        slot: el.querySelector('.hero__slot'),
        pointer,
        intro: root.dataset.phase === 'intro',
        onReady: () => {
          el.dataset.three = 'ready';
          if (root.dataset.phase === 'intro') { clearTimeout(hold); hold = setTimeout(release, ASSEMBLE_MS + 300); }
        },
        onFail: () => { el.dataset.three = 'off'; release(); },
      });
    });
    return () => {
      dead = true;
      clearTimeout(hold);
      skipOn.forEach((n) => removeEventListener(n, release));
      shield?.dispose();
      delete el.dataset.three;
    };
  }, [pointer]);

  // Los verbos van en grande, uno por línea (la «y» se queda con el verbo que le sigue); lo que viene después del
  // último verbo («la tecnología de su empresa.») va debajo, más chico.
  const all = words(hero.title, verbs);
  const cut = all.findLastIndex((p) => p.href) + 1;
  const word = ({ word: text, tail, href }, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="w"><span className="w__in" style={{ '--i': i }}>{href ? <a href={href}>{text}</a> : text}{tail}</span></span>
    </Fragment>
  );
  const lines = [[]];
  all.slice(0, cut).forEach((p, i) => {
    lines.at(-1).push(word(p, i));
    if (p.href && i < cut - 1) lines.push([]);
  });

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" ref={ref}>
      <div className="hero__stage" aria-hidden="true" />
      <div className="hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow mono">{hero.place}</p>
          <h1 className="hero__title" id="hero-title">
            {lines.map((line, k) => <span className="hero__line" key={k}>{line}</span>)}
            <span className="hero__tail">{all.slice(cut).map((p, i) => word(p, cut + i))}</span>
          </h1>
          <p className="hero__sub">{hero.sub}</p>
          <p className="hero__cta">
            <Button size="lg" href="#contacto" data-tipo="diagnostico" data-interes="diagnostico">{hero.primary}</Button>
            <a className="arrow" href="#soluciones">{hero.secondary}</a>
          </p>
        </div>
        <div className="hero__slot" aria-hidden="true">
          <div className="perimeter">
            <svg viewBox="-100 -100 200 200">
              <circle className="perimeter__ring" r="58" />
              <circle className="perimeter__ring perimeter__ring--dash" r="90" />
              <circle className="perimeter__ring" r="118" />
              {NODES.map(([x1, y1, x2, y2], i) => (
                <g key={i}>
                  <line className="perimeter__link" x1={x1} y1={y1} x2={x2} y2={y2} />
                  <line className="perimeter__pulse" x1={x1} y1={y1} x2={x2} y2={y2} pathLength="1" style={{ '--i': i }} />
                </g>
              ))}
            </svg>
            {verbs.map(({ verbo, icon }, i) => (
              <span className={`perimeter__node perimeter__node--${NODES[i][0] < 0 ? 'l' : 'r'}`} key={verbo} style={{ '--x': NODES[i][0], '--y': NODES[i][1] }}>
                <Icon name={icon} />
                <span className="mono">{verbo}</span>
              </span>
            ))}
          </div>
          <img className="hero__shield-fallback" src={url('assets/logo-shield.svg')} alt="" width="390" height="386" />
        </div>
      </div>
      <div className="hero__foot">
        <p className="hero__foot-label mono">{hero.brands}</p>
        <ul className="hero__brands" aria-label={hero.brands} translate="no">
          {brands.map(({ href, label }) => <li key={href}><a href={href} data-vt="">{label}</a></li>)}
        </ul>
        <p className="hero__place mono">{place}</p>
      </div>
    </section>
  );
}
