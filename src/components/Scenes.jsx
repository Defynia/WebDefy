import { utils } from 'animejs';
import Icon from './Icon.jsx';

// Escenas de los capítulos sin render (SentinelOne y Veeam): una «consola» dibujada con HTML que cuenta, con el
// scroll, lo mismo que los textos del capítulo. ProductStory las monta en lugar de los cuadros de Blender.
// Cada escena es { View, build }: View dibuja el estado FINAL (así se ve sin script o con movimiento reducido) y
// build(root, tl) pone el estado inicial y agrega a `tl` los pasos; `tl` dura 1000 = todo el recorrido del capítulo.
// Los tiempos siguen las ventanas `steps` de cada marca en site.js, para que la escena y los textos cambien juntos.
// Sin color de semáforo: la amenaza va punteada y con ✕; lo protegido o recuperado, en morado.

const k = (p) => p * 1000;
const $ = (s, r) => r.querySelector(s);
const $$ = (s, r) => [...r.querySelectorAll(s)];
const ON = { '--on': [0, 1], duration: 30 };

// Rótulo de estado: muestra uno a la vez. to(n, p) cambia al estado n en el momento p.
function status(root, tl) {
  const spans = $$('.sc-status span', root);
  utils.set(spans, { opacity: (_, i) => (i ? 0 : 1) });
  return (n, p) => tl.add(spans[n - 1], { opacity: [1, 0], duration: 20 }, k(p)).add(spans[n], { opacity: [0, 1], duration: 20 }, k(p));
}

const Bar = ({ icon, name, estados }) => (
  <div className="sc__bar">
    <Icon name={icon} />
    <span className="sc__name">{name}</span>
    <span className="sc-status mono">{estados.map((s) => <span key={s}>{s}</span>)}</span>
  </div>
);

// ── SentinelOne: 24 archivos de una computadora. Los que el ransomware alcanza a cifrar antes de que lo detengan:
const FILES = 24;
const HIT = [1, 2, 4, 7, 8, 9, 11, 13, 14, 16, 18, 19, 21, 22];

function SentinelView({ scene }) {
  const e = scene.data;
  return (
    <div className="sc sc--sentinel">
      <div className="sc__art" role="img" aria-label={e.label}>
        <Bar icon="laptop" name={e.equipo} estados={e.estados} />
        <div className="sc-files">
          {Array.from({ length: FILES }, (_, i) => <i className={`sc-file${HIT.includes(i) ? ' sc-file--hit' : ''}`} key={i} />)}
          <i className="sc-scan" />
          <div className="sc-access">
            <span className="sc-access__swap">
              <span className="sc-access__try"><Icon name="user" />{e.acceso.title}</span>
              <span className="sc-access__result"><Icon name="lock" />{e.acceso.result}</span>
            </span>
            <span className="sc-chips">{e.acceso.chips.map((c) => <span className="sc-chip mono" key={c}>{c}</span>)}</span>
          </div>
        </div>
      </div>
      <ul className="sc-list">
        {scene.lista.map((x) => <li key={x}><Icon name="check" />{x}</li>)}
      </ul>
    </div>
  );
}

function sentinelBuild(root, tl) {
  const hit = $$('.sc-file--hit', root);
  const items = $$('.sc-list li', root);
  const scan = $('.sc-scan', root);
  const card = $('.sc-access', root);
  const attempt = $('.sc-access__try', root);
  const result = $('.sc-access__result', root);
  const to = status(root, tl);
  utils.set(hit, { '--enc': 0, '--safe': 0 });
  utils.set([...items, card], { '--on': 0 });
  utils.set(scan, { opacity: 0, '--y': 0 });
  utils.set(card, { opacity: 0, y: 16 });
  utils.set(attempt, { opacity: 1 });
  utils.set(result, { opacity: 0 });
  const sweep = (a, b) => tl
    .add(scan, { opacity: [0, 1], duration: 20 }, k(a))
    .add(scan, { '--y': [0, 1], duration: k(b - a), ease: 'linear' }, k(a))
    .add(scan, { opacity: [1, 0], duration: 20 }, k(b));

  sweep(0.06, 0.18);                                                        // 1. el agente revisa el equipo
  hit.forEach((f, i) => tl.add(f, { '--enc': [0, 1], duration: 20 }, k(0.2 + i * 0.01))); // 2. el ransomware cifra…
  to(1, 0.21);
  sweep(0.34, 0.44);                                                        //    …y SentinelOne lo detiene
  to(2, 0.4);
  tl.add(items[0], ON, k(0.45));
  [...hit].reverse().forEach((f, i) => tl.add(f, { '--enc': [1, 0], '--safe': [0, 1], duration: 20 }, k(0.54 + i * 0.01))); // 3. regresa al estado anterior
  to(3, 0.68);
  tl.add(items[1], ON, k(0.7));
  tl.add(card, { opacity: [0, 1], y: [16, 0], duration: 40 }, k(0.76))      // 4. el acceso a deshoras…
    .add(card, ON, k(0.86))                                                 //    …termina con la cuenta bloqueada
    .add(attempt, { opacity: [1, 0], duration: 20 }, k(0.86))
    .add(result, { opacity: [0, 1], duration: 30 }, k(0.87))
    .add(items[2], ON, k(0.92));
}

// ── Veeam: origen → copia local → copia externa (inmutable); falla el origen y la información regresa.
// Debajo, la regla 3-2-1-1-0 se enciende cuando cada cifra ya es cierta en el dibujo.
const NODE_ICONS = ['server', 'database', 'cloud'];
const Beam = () => <i className="sc-beam"><i className="sc-beam__go" /><i className="sc-beam__back" /></i>;

function VeeamView({ scene }) {
  const e = scene.data;
  return (
    <div className="sc sc--veeam">
      <div className="sc__art" role="img" aria-label={e.label}>
        <Bar icon="database" name={e.titulo} estados={e.estados} />
        <div className="sc-flow">
          {e.nodos.flatMap((name, i) => [
            i > 0 && <Beam key={`b${i}`} />,
            <div className="sc-node" key={name}>
              <span className="sc-node__icon">
                <Icon name={NODE_ICONS[i]} />
                {i === 0 && <><Icon name="x" className="sc-node__x" /><Icon name="check" className="sc-node__ok" /></>}
                {i === 2 && <Icon name="lock" className="sc-node__lock" />}
              </span>
              <span className="sc-node__t">{name}</span>
            </div>,
          ])}
        </div>
      </div>
      <ol className="sc-tally" aria-label={scene.rule.title}>
        {scene.rule.items.map(([n, text], i) => <li key={i}><b>{n}</b><span>{text}</span></li>)}
      </ol>
    </div>
  );
}

function veeamBuild(root, tl) {
  const [src, local, ext] = $$('.sc-node', root);
  const go = $$('.sc-beam__go', root);
  const back = $$('.sc-beam__back', root);
  const tally = $$('.sc-tally li', root);
  const badge = (sel) => $(sel, root);
  const pop = { opacity: [0, 1], scale: [0.5, 1], duration: 30, ease: 'out(3)' };
  const to = status(root, tl);
  utils.set([local, ext, ...tally], { '--on': 0 });
  utils.set(src, { '--fail': 0 });
  utils.set([...go, ...back], { '--f': 0 });
  utils.set([badge('.sc-node__x'), badge('.sc-node__ok'), badge('.sc-node__lock')], { opacity: 0, scale: 0.5 });
  const fill = (el, a, b) => tl.add(el, { '--f': [0, 1], duration: k(b - a), ease: 'inOut(2)' }, k(a));

  fill(go[0], 0.06, 0.2);                                                   // 1. respalda: copia local
  tl.add(local, ON, k(0.2));
  to(1, 0.3);
  fill(go[1], 0.3, 0.42);                                                   // 2. replica: copia fuera del sitio
  tl.add(ext, ON, k(0.42)).add(tally[0], ON, k(0.44)).add(tally[1], ON, k(0.46)).add(tally[2], ON, k(0.48));
  to(2, 0.54);
  tl.add(badge('.sc-node__lock'), pop, k(0.54)).add(tally[3], ON, k(0.6)); // 3. inmutable
  to(3, 0.72);
  tl.add(src, { '--fail': [0, 1], duration: 30 }, k(0.72))                  // 4. falla el servidor…
    .add(badge('.sc-node__x'), pop, k(0.72))
    .add(go, { '--f': [1, 0], duration: 30 }, k(0.72));
  fill(back[1], 0.76, 0.82);                                                //    …y la información regresa
  fill(back[0], 0.82, 0.88);
  tl.add(badge('.sc-node__x'), { opacity: [1, 0], duration: 20 }, k(0.88))
    .add(src, { '--fail': [1, 0], duration: 30 }, k(0.88))
    .add(badge('.sc-node__ok'), pop, k(0.9))
    .add(tally[4], ON, k(0.92));
  to(4, 0.9);
}

export const SCENES = {
  sentinelone: { View: SentinelView, build: sentinelBuild },
  veeam: { View: VeeamView, build: veeamBuild },
};
