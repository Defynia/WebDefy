import { utils } from 'animejs';
import { FileText, Laptop, Mail, ScrollText, Shield } from 'lucide-react';
import { ON, Dot, Panel, SCENE, SHORT, k, parts, status } from './SceneKit.jsx';

// FortiAnalyzer: tres equipos mandan sus registros (cada raya es uno); se acomodan por hora en la línea de tiempo,
// tres señales sueltas se unen y abajo los renglones crudos se convierten en un incidente con su reporte.
// --f: de la fila en que llegan (0) a su hora (1) · --on: encendido.
const SOURCE_ICONS = [Mail, Laptop, Shield];
// Lugar de cada registro en su carril, en % del ancho; HITS, el de la señal de cada carril (va en el orden de `eventos`).
const TICKS = [
  [5, 13, 34, 41, 52, 66, 79, 93],
  [8, 19, 27, 39, 61, 70, 84, 95],
  [4, 11, 23, 31, 47, 58, 72, 91],
];
const HITS = [22, 50, 82];
const PLACE = 'absolute top-1/2 left-[calc((var(--from)*(1-var(--f))+var(--to)*var(--f))*1%)] -translate-1/2 [--f:1]';
const queue = (i) => 4 + i * 4;

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={ScrollText} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-[.8em]">
          <ul className="grid gap-[.45em]">
            {e.origenes.map((name, i) => {
              const Icon = SOURCE_ICONS[i];
              return <li className="flex h-[2.5em] items-center gap-[.5em] font-medium" key={name}><Icon className="size-[1.1em] flex-none text-subtle" />{name}</li>;
            })}
          </ul>
          <div className="relative grid gap-[.45em]">
            {TICKS.map((ticks, lane) => (
              <div className="relative h-[2.5em] rounded-[.7em] bg-background" key={lane}>
                {ticks.map((to, i) => (
                  <i className={`${PLACE} h-[1.1em] w-[.25em] rounded-full bg-subtle opacity-30`} style={{ '--from': queue(i), '--to': to }} data-part="tick" key={to} />
                ))}
              </div>
            ))}
            {/* La línea une las tres señales: pasa por el centro de cada carril. */}
            <svg className="absolute inset-0 size-full [--f:1] [clip-path:inset(0_calc((1-var(--f))*100%)_0_0)]" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true" data-part="line">
              <path d={`M${HITS[0]} 15 L${HITS[1]} 50 L${HITS[2]} 85`} className="stroke-signal" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            {HITS.map((to, i) => (
              <div className="absolute inset-x-0 h-[2.5em]" style={{ top: `${i * 2.95}em` }} key={to}>
                <i className={`${PLACE} h-[1.1em] w-[.25em] rounded-full bg-subtle opacity-0`} style={{ '--from': queue(TICKS[i].length), '--to': to }} data-part="raw" />
                <span className="absolute top-1/2 -translate-1/2" style={{ left: `${to}%` }}>
                  <Dot className="scale-(--on) bg-primary text-primary-foreground opacity-(--on) [--on:1]"><b className="text-[.8em] font-semibold leading-none" data-part="hit">{i + 1}</b></Dot>
                </span>
              </div>
            ))}
          </div>
          <p className="col-start-2 mt-[.5em] flex justify-between text-[.8125em] tabular-nums text-muted-foreground" data-part="axis">{e.horas.map((h) => <span key={h}>{h}</span>)}</p>
        </div>

        <div className="mt-[.9em] grid">
          {/* Registros crudos, como llegan: sin orden y de varios equipos. */}
          <ul className="col-start-1 row-start-1 grid content-center gap-[.5em] rounded-[1.1em] px-[.3em] font-mono text-[.8125em] opacity-0" data-part="log">
            {e.registros.map(([hora, origen, texto, senal], i) => (
              <li className={`grid grid-cols-[3.4em_6.2em_minmax(0,1fr)] gap-x-[.6em] leading-snug text-muted-foreground ${i > 2 ? SHORT : ''}`} data-part={senal ? 'signal' : 'noise'} key={hora}>
                <span>{hora}</span><span>{origen}</span><span className="truncate">{texto}</span>
              </li>
            ))}
          </ul>
          <div className="col-start-1 row-start-1 grid gap-[.7em] rounded-[1.1em] bg-popover p-[.9em] shadow-xl ring-1 ring-border" data-part="card">
            <div className="flex flex-wrap items-center gap-x-[.8em] gap-y-[.3em]">
              <span className="mr-auto grid leading-tight"><b className="font-semibold">{e.incidente.titulo}</b><span className="text-[.8125em] text-muted-foreground">{e.incidente.equipo}</span></span>
              <span className="flex items-center gap-[.4em] rounded-full bg-primary px-[.8em] py-[.3em] text-[.8125em] font-medium text-primary-foreground" data-part="report"><FileText className="size-[1.1em]" />{e.incidente.reporte}</span>
            </div>
            <ol className={`grid gap-[.4em] border-t pt-[.6em] text-[.875em] leading-snug ${SHORT}`}>
              {e.incidente.eventos.map((x, i) => (
                <li className="flex items-center gap-[.6em]" key={x}><Dot className="bg-secondary text-[.85em] font-semibold">{i + 1}</Dot>{x}</li>
              ))}
            </ol>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const ticks = parts(root, 'tick');
  const raw = parts(root, 'raw');
  // El número se enciende por su círculo, que es el padre.
  const hits = parts(root, 'hit').map((b) => b.parentElement);
  const [line] = parts(root, 'line');
  const [axis] = parts(root, 'axis');
  const [log] = parts(root, 'log');
  const [card] = parts(root, 'card');
  const [report] = parts(root, 'report');
  const rows = [...log.children];
  const to = status(root, tl);
  utils.set([...ticks, ...raw], { opacity: 0, '--f': 0 });
  utils.set(hits, { '--on': 0 });
  utils.set(line, { '--f': 0 });
  utils.set(axis, { opacity: 0 });
  utils.set(log, { opacity: 1 });
  utils.set(rows, { opacity: 0 });
  utils.set(card, { opacity: 0, y: 16 });
  utils.set(report, { opacity: 0 });

  // 1. llegan los registros de cada equipo, en la fila en que se reciben
  ticks.forEach((t, i) => tl.add(t, { opacity: [0, 0.6], duration: 20 }, k(0.04 + (i % 8) * 0.018 + Math.floor(i / 8) * 0.006)));
  raw.forEach((t, i) => tl.add(t, { opacity: [0, 0.6], duration: 20 }, k(0.184 + i * 0.006)));
  rows.forEach((r, i) => tl.add(r, { opacity: [0, 1], duration: 20 }, k(0.06 + i * 0.03)));
  // 2. cada uno se va a su hora (el último de la fila sale primero)
  tl.add(axis, { opacity: [0, 1], duration: 30 }, k(0.3));
  [...ticks, ...raw].forEach((t, i) => tl.add(t, { '--f': [0, 1], duration: 90, ease: 'inOut(2)' }, k(i < 24 ? 0.3 + (7 - (i % 8)) * 0.008 : 0.3)));
  to(1, 0.34);
  // 3. tres señales se encienden y se unen; lo demás baja de tono
  hits.forEach((h, i) => tl.add(h, ON, k(0.54 + i * 0.035)).add(raw[i], { opacity: [0.6, 0], duration: 20 }, k(0.54 + i * 0.035)));
  tl.add(line, { '--f': [0, 1], duration: 90, ease: 'linear' }, k(0.54))
    .add([...ticks], { opacity: [0.6, 0.3], duration: 40 }, k(0.54))
    .add(parts(root, 'noise'), { opacity: [1, 0.35], duration: 40 }, k(0.54));
  to(2, 0.6);
  // 4. los renglones se vuelven un incidente y sale su reporte
  tl.add(log, { opacity: [1, 0], duration: 30 }, k(0.74))
    .add(card, { opacity: [0, 1], y: [16, 0], duration: 40 }, k(0.76))
    .add(report, { opacity: [0, 1], duration: 30 }, k(0.86));
  to(3, 0.78);
}

export default { View, build };
