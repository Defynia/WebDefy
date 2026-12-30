import { Fragment, useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronRight } from 'lucide-react';
import { reducedMotion, useMedia } from '../scripts/media.js';
import { url } from '../scripts/url.js';
import { Button } from '../ui/button.jsx';
import Icon from './Icon.jsx';

// Abre WebGL una sola vez (tarda): el mismo contexto pasa a shield.js. null si no hay o si la GPU es por software (máquinas
// virtuales, escritorio remoto): se queda la imagen fija del escudo.
const closeGL = (gl) => gl.getExtension('WEBGL_lose_context')?.loseContext();
const openGL = () => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'high-performance' });
    if (!gl || /[?&]lite=1\b/.test(location.search)) return gl;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    if (!/SwiftShader|llvmpipe|Basic Render/i.test(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '')) return gl;
    closeGL(gl);
  } catch { /* sin WebGL */ }
  return null;
};

// El titular, palabra por palabra (cada una sube desde abajo). Las que nombran una solución enlazan a su página.
const words = (title, verbs) => title.split(' ').map((raw) => {
  const [, word, tail] = raw.match(/^(.*?)([.,;:]*)$/);
  const verb = verbs.find((v) => v.dice.toLowerCase() === word.toLowerCase());
  return { word, tail, href: verb?.href };
});

// Inicio: el titular a la izquierda y el escudo 3D a la derecha; con el scroll, un recorrido.
// Pestaña nueva o recarga: sale solo el logo (escudo y «defynia») armándose en 3D; después las letras se deshacen, el escudo
// se posa en su hueco y aparecen el menú y el mensaje. La fase vive en <html data-phase> (la pone Base.astro antes de
// pintar): «intro» → «enter» → sin atributo; hero.css mueve con ella las piezas marcadas hero-word y hero-late.
// Cualquier gesto (scroll, tecla, clic) salta la entrada.
// Recorrido: la sección es alta y su contenido se queda fijo; shield.js mueve la cámara con el scroll y avisa en qué parada
// va (step): 0 portada, 1 su empresa, 2–5 los cuatro verbos, 6 cierre. Los textos son HTML y se turnan con data-on.
// Sin WebGL o con GPU por software no hay recorrido (data-three="off"): la sección mide una pantalla y en el hueco se abre
// una laptop con los cuatro verbos (<Mockup>, data-mock="on").
export default function Hero({ hero, verbs, brands }) {
  const ref = useRef(null);
  const stage = useRef(null);
  const slot = useRef(null);
  const tags = useRef(null);
  const [step, setStep] = useState(0);
  const pointer = useMedia('(hover: hover) and (pointer: fine)');

  useEffect(() => {
    const el = ref.current;
    const root = document.documentElement;
    const skipOn = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    let shield = null;
    let dead = false;
    let hold = 0;
    const intro = root.dataset.phase === 'intro';
    const release = () => {
      clearTimeout(hold);
      skipOn.forEach((n) => removeEventListener(n, release));
      if (root.dataset.phase === 'intro') {
        root.dataset.phase = 'enter';
        setTimeout(() => { if (root.dataset.phase === 'enter') delete root.dataset.phase; }, 2600);
      }
      shield?.dock();
    };
    const flat = () => { el.dataset.three = 'off'; el.dataset.mock = 'on'; release(); };
    const gl = reducedMotion() ? null : openGL();
    if (!gl) { flat(); return; }

    skipOn.forEach((n) => addEventListener(n, release, { passive: true }));
    hold = setTimeout(release, 3500); // si el 3D tarda más en cargar (red lenta), el mensaje no espera
    import('../scripts/shield.js').then(({ mountShield, ASSEMBLE_MS }) => {
      if (dead) return;
      shield = mountShield(stage.current, {
        gl,
        slot: slot.current,
        pointer,
        section: el,
        onStep: setStep,
        tags: [...tags.current.children].map((tag, i) => ({ el: tag, de: 0, a: 1, ...hero.viaje.etiquetas[i] })),
        intro: root.dataset.phase === 'intro',
        onReady: () => {
          el.dataset.three = 'ready';
          if (root.dataset.phase === 'intro') { clearTimeout(hold); hold = setTimeout(release, ASSEMBLE_MS + 300); }
        },
        onFail: flat,
      });
    }).catch(flat); // sin red para bajar el 3D
    return () => {
      dead = true;
      clearTimeout(hold);
      skipOn.forEach((n) => removeEventListener(n, release));
      if (shield) shield.dispose(); else closeGL(gl);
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
      {/* Caja recortada para que la palabra suba desde abajo; el relleno evita cortar acentos y colas. */}
      <span className="-my-[.16em] inline-block overflow-clip py-[.16em] align-top">
        <span className="hero-word inline-block" style={{ '--i': i }}>
          {href ? <a className="transition-colors hover:text-signal" href={href}>{text}</a> : text}{tail}
        </span>
      </span>
    </Fragment>
  );
  const lines = [[]];
  all.slice(0, cut).forEach((p, i) => {
    lines.at(-1).push(word(p, i));
    if (p.href && i < cut - 1) lines.push([]);
  });

  const { viaje } = hero;
  const stops = [
    viaje.empresa,
    ...verbs.map((v, i) => ({ corto: v.verbo, titulo: viaje.verbos[i], texto: `${v.corto}.`, href: v.href, ver: `${viaje.ver} ${v.nombre.toLowerCase()}` })),
    viaje.cierre,
  ];
  const last = stops.length;
  // Lleva el scroll a una parada (el recorrido mide lo mismo que en shield.js: LAST paradas y un tramo final, TAIL).
  const goTo = (i) => {
    const el = ref.current;
    scrollTo({ top: el.offsetTop + ((el.offsetHeight - innerHeight) * i) / (last + 0.35), behavior: 'smooth' });
  };

  return (
    <section className="hero relative overflow-clip" id="top" aria-labelledby="hero-title" ref={ref} data-step={step}>
      <div className="hero-pin">
        {/* El lienzo 3D cubre toda la pantalla: el logo se arma al centro, el escudo va a su hueco y de ahí al recorrido. */}
        <div className="hero-stage pointer-events-none absolute inset-x-0 top-0 h-lvh [&>canvas]:absolute [&>canvas]:inset-0 [&>canvas]:size-full" aria-hidden="true" ref={stage} />
        <div className="hero-cover relative z-2 grid min-h-svh grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto] pt-nav" data-on={step === 0 ? '' : undefined}>
          <div className="wrap relative grid content-center items-center gap-x-16 min-[56.01rem]:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div className="relative z-2 grid justify-items-start gap-3 pb-3 pt-2 min-[56.01rem]:gap-7 min-[56.01rem]:py-8">
              <h1 className="type-display" id="hero-title">
                {lines.map((line, k) => <span className="block" key={k}>{line}</span>)}
                <span className="mt-[.5em] block text-[.42em] leading-[1.15] tracking-[-.02em]">{all.slice(cut).map((p, i) => word(p, cut + i))}</span>
              </h1>
              <p className="hero-late max-w-[34rem] type-lead text-muted-foreground">{hero.sub}</p>
              <p className="hero-late flex w-full flex-wrap items-center gap-x-6 gap-y-1 [--late:1]">
                <Button size="lg" href="#contacto" data-tipo="diagnostico" data-interes="diagnostico">{hero.primary}</Button>
                <Button variant="link" size="lg" href="#soluciones">{hero.secondary}<ChevronRight /></Button>
              </p>
            </div>
            <div className="hero-slot relative order-first h-[clamp(6.5rem,100svh-34rem,17rem)] min-[56.01rem]:order-none min-[56.01rem]:h-[min(60svh,38rem)]" aria-hidden="true" ref={slot}>
              <img className="hero-fallback absolute inset-0 m-auto h-[62%] w-auto" src={url('assets/logo-shield.svg')} alt="" width="390" height="386" />
              <Mockup t={hero.mock} verbs={verbs.map((v) => v.dice)} />
            </div>
          </div>
          <div className="hero-late wrap relative z-2 [--late:2]">
            <div className="flex items-center gap-x-7 border-t py-1 type-caption text-subtle min-[56.01rem]:py-3">
              <ul className="flex justify-between gap-x-2 whitespace-nowrap text-[clamp(.625rem,2.95vw,.875rem)] max-[56rem]:w-full min-[56.01rem]:gap-x-7" aria-label={hero.brands} translate="no">
                {brands.map(({ href, label }) => (
                  <li key={href}><a className="inline-flex min-h-9 items-center transition-colors hover:text-foreground" href={href} data-vt="">{label}</a></li>
                ))}
              </ul>
              <button type="button" className="hero-cue ml-auto inline-flex min-h-9 items-center gap-2 font-medium text-signal" onClick={() => goTo(1)}><span>{viaje.pista}</span><ArrowDown className="size-4" /></button>
            </div>
          </div>
        </div>

        <div className="trip" ref={tags} aria-hidden="true">
          {viaje.etiquetas.map((t, i) => <span className="trip-tag" key={i}><b>{t.texto}</b></span>)}
        </div>
        {stops.map((s, i) => (
          <div className={`trip trip-panel ${i === last - 1 ? 'trip-panel--end' : ''}`} data-on={step === i + 1 ? '' : undefined} key={s.titulo}>
            <div className="wrap">
              <div className="trip-text">
                <h2 className="type-title text-balance" data-plain>{s.titulo}</h2>
                <p className="mt-3 type-lead text-muted-foreground lg:mt-5">{s.texto}</p>
                {s.href && <Button variant="link" className="mt-1 px-0 text-[1.0625rem] lg:mt-3" href={s.href}>{s.ver}<ChevronRight /></Button>}
                {i === last - 1 && <Button size="lg" className="mt-5" href="#contacto" data-tipo="diagnostico" data-interes="diagnostico">{hero.primary}</Button>}
              </div>
            </div>
          </div>
        ))}
        <nav className="trip trip-steps" aria-label={viaje.pasos} data-on={step > 0 ? '' : undefined}>
          <ol className="wrap">
            {stops.map((s, i) => (
              <li key={s.titulo}><button type="button" aria-current={step === i + 1 ? 'step' : undefined} data-past={step > i + 1 ? '' : undefined} onClick={() => goTo(i + 1)}><span>{s.corto}</span></button></li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}

// Laptop con los cuatro verbos del titular (decorativo; texto en site.js → hero.mock). Lo anima hero.css:
// la tapa se abre, el escudo aparece en la pantalla y da paso a las escenas, una por verbo, en ciclo de 12 s; cada
// escena trae su ilustración animada (<Art>); --k es su lugar en el ciclo. Sin teléfono: la laptop ocupa todo el hueco.
function Mockup({ t, verbs }) {
  const shield = url('assets/logo-shield.svg');
  return (
    <div className="hero-mock">
      <div className="mock">
        <div className="mock-laptop">
          <div className="mock-lid">
            <div className="mock-screen">
              <img className="mock-splash" src={shield} alt="" width="390" height="386" />
              <p className="mock-win"><i /><i /><i /><img src={shield} alt="" width="390" height="386" /><span className="mock-progress" /></p>
              {t.escenas.map((e, k) => (
                <div className="mock-scene" style={{ '--k': k }} key={k}>
                  <div className="mock-scene__txt">
                    <span className="mock-scene__icon"><Icon name={e.icon} /></span>
                    <b className="mock-scene__verb">{verbs[k]}</b>
                    <ul>{e.items.map((x, j) => <li style={{ '--j': j }} key={x}>{x}</li>)}</ul>
                  </div>
                  <Art k={k} shield={shield} nodos={e.nodos} />
                </div>
              ))}
            </div>
          </div>
          <div className="mock-base" />
        </div>
        {t.chips.map((c, k) => <p className={`mock-chip mock-chip--${k}`} key={c}><Icon name={k ? 'headset' : 'shield-check'} />{c}</p>)}
      </div>
    </div>
  );
}

// Ilustración de cada escena, en SVG (viewBox 200×160): radar, red, servidores y nube.
function Art({ k, shield, nodos }) {
  if (k === 0) return (
    <svg className="mock-art art-shield" viewBox="0 0 200 160">
      {[0, 1, 2].map((r) => <circle className="art-ring" style={{ '--r': r }} cx="100" cy="80" r="34" key={r} />)}
      {[[28, 30], [176, 50], [40, 134], [168, 128]].map(([x, y], i) => <circle className="art-threat" style={{ '--i': i, '--x': `${100 - x}px`, '--y': `${80 - y}px` }} cx={x} cy={y} r="5" key={i} />)}
      <image href={shield} x="76" y="56" width="48" height="48" />
    </svg>
  );
  if (k === 1) {
    const pts = [[40, 36], [164, 44], [100, 136]];
    return (
      <svg className="mock-art art-net" viewBox="0 0 200 160">
        {pts.map(([x, y], i) => <path className="art-link" style={{ '--i': i }} d={`M100 84 L${x} ${y}`} key={i} />)}
        {pts.map(([x, y], i) => (
          <g className="art-node" style={{ '--i': i }} key={`n${i}`}>
            <circle cx={x} cy={y} r="13" /><circle className="art-dot" cx={x} cy={y} r="4.5" /><text x={x} y={y + (y > 100 ? 26 : -19)}>{nodos[i]}</text>
          </g>
        ))}
        <circle className="art-hub" cx="100" cy="84" r="21" />
        <image href={shield} x="88" y="72" width="24" height="24" />
      </svg>
    );
  }
  if (k === 2) return (
    <svg className="mock-art art-rack" viewBox="0 0 200 160">
      {[0, 1, 2].map((r) => (
        <g style={{ '--r': r }} className="art-unit" key={r}>
          <rect x="44" y={22 + r * 34} width="112" height="26" rx="6" />
          {[0, 1, 2, 3].map((l) => <rect className="art-slot" x={56 + l * 14} y={32 + r * 34} width="9" height="6" rx="2" key={l} />)}
          <circle className="art-led" style={{ '--l': r }} cx="140" cy={35 + r * 34} r="3.5" />
        </g>
      ))}
      <rect className="art-track" x="44" y="130" width="112" height="7" rx="3.5" />
      <rect className="art-fill" x="44" y="130" width="112" height="7" rx="3.5" />
    </svg>
  );
  return (
    <svg className="mock-art art-cloud" viewBox="0 0 200 160">
      <path className="art-cloud__shape" d="M62 82a26 26 0 0 1 8-50 34 34 0 0 1 63 6 24 24 0 0 1 5 44Z" />
      <path className="art-cloud__check" d="M86 58l10 10 20-20" />
      {[0, 1, 2].map((i) => (
        <g className="art-file" style={{ '--i': i }} key={i}>
          <rect x={58 + i * 32} y="112" width="22" height="28" rx="4" /><path d={`M${63 + i * 32} 122h12M${63 + i * 32} 128h8`} />
        </g>
      ))}
    </svg>
  );
}
