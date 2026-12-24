import { utils } from 'animejs';
import { AppWindow, CalendarDays, Check, FileCode, FileText, Globe, Laptop, Lock, Mail, SlidersHorizontal, X } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Singularity Complete: el árbol de programas de una computadora. Un correo abre dos ramas: la normal y la del ataque.
// La historia se traza hacia atrás, hasta el correo; se corta solo la rama mala y, al final, el equipo vuelve a como estaba.
// El lienzo mide 240 × 128 (viewBox); los nodos van en % de esas medidas para caer siempre sobre las líneas.
// --on: encendido (alarma) · --cut: detenido · --f: avance de una línea.
const W = 240, H = 128;
const ICONS = { correo: Mail, documento: FileText, script: FileCode, archivos: Lock, arranque: SlidersHorizontal, internet: Globe, navegador: AppWindow, agenda: CalendarDays };
const AT = { correo: [18, 60], documento: [78, 34], script: [138, 34], archivos: [212, 14], arranque: [212, 57], internet: [212, 100], navegador: [78, 100], agenda: [138, 100] };
const BAD = ['documento', 'script', 'archivos', 'arranque', 'internet'];
const LINKS = [['correo', 'navegador'], ['navegador', 'agenda'], ['correo', 'documento'], ['documento', 'script'], ['script', 'archivos'], ['script', 'arranque'], ['script', 'internet']];
const curve = ([a, b]) => {
  const [x1, y1] = AT[a], [x2, y2] = AT[b], m = (x1 + x2) / 2;
  return `M${x1} ${y1} C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
};
const LINE = '[--f:1] [stroke-dasharray:1_2] [stroke-dashoffset:calc(1-var(--f))]';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={Laptop} name={e.equipo} estados={e.estados} label={e.label}>
        <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg className="absolute inset-0 size-full" viewBox={`0 0 ${W} ${H}`} fill="none" aria-hidden="true">
            {LINKS.map((l) => <path d={curve(l)} pathLength="1" className={`stroke-subtle opacity-50 ${LINE}`} strokeWidth="1.2" data-part={`link-${l[1]}`} key={l[1]} />)}
            {/* La historia: el mismo camino, en morado y del final al origen. */}
            {LINKS.slice(2).map((l) => <path d={curve([l[1], l[0]])} pathLength="1" className={`stroke-signal opacity-30 ${LINE}`} strokeWidth="2.6" data-part="trace" data-depth={l[0] === 'script' ? 0 : l[0] === 'documento' ? 1 : 2} key={l[1]} />)}
          </svg>
          {Object.entries(AT).map(([id, [x, y]]) => {
            const Icon = ICONS[id];
            const bad = BAD.includes(id);
            return (
              <span className={`absolute grid -translate-1/2 place-items-center ${bad ? '[--cut:1] [--on:0]' : ''}`} style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }} key={id}>
                <span className="grid justify-items-center" data-part={`node-${id}`}>
                  <span className="relative grid size-[2.5em] place-items-center rounded-[.8em] bg-background ring-[.25em] ring-card">
                    {bad && <i className="absolute inset-0 rounded-[inherit] bg-primary opacity-(--on)" />}
                    <Icon className={`relative size-[1.15em] ${bad ? 'text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--subtle))] opacity-[calc(1-var(--cut)*.5)]' : 'text-foreground'}`} strokeWidth={1.75} />
                    {bad && <Dot className="absolute -right-[.5em] -top-[.3em] size-[1.2em] scale-(--cut) bg-foreground text-background opacity-(--cut)"><X className="size-[.75em]" strokeWidth={3} /></Dot>}
                    {id === 'agenda' && <Dot className="absolute -right-[.45em] -top-[.45em] size-[1.2em] bg-primary text-primary-foreground"><Check className="size-[.75em]" strokeWidth={3} data-part="fine" /></Dot>}
                  </span>
                  <span className="absolute top-full whitespace-nowrap rounded-full bg-card px-[.3em] text-[.75em] leading-snug text-muted-foreground">{e.nodos[id]}</span>
                </span>
              </span>
            );
          })}
        </div>
        {/* Lo que el ataque cambió en el equipo, y cómo queda. */}
        <dl className="mt-[.9em] grid grid-cols-3 gap-[.45em]">
          {e.cambios.map(([name, ...estados]) => (
            <div className="relative overflow-clip rounded-[.9em] bg-background px-[.7em] py-[.55em] leading-tight" data-part="change" key={name}>
              <dt className="text-[.75em] text-muted-foreground">{name}</dt>
              <dd className="mt-[.15em] grid text-[.875em] font-semibold">
                {estados.map((s, i) => <span className={`col-start-1 row-start-1 ${i === 2 ? 'text-signal' : 'opacity-0'}`} data-part="state" key={s}>{s}</span>)}
              </dd>
            </div>
          ))}
        </dl>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const one = (name) => parts(root, name)[0];
  const node = (id) => one(`node-${id}`);
  const fine = one('fine').parentElement;
  const changes = parts(root, 'change').map((c) => parts(c, 'state'));
  const traces = parts(root, 'trace');
  const to = status(root, tl);
  const swap = (i, n, p) => tl.add(changes[i][n - 1], { opacity: [1, 0], duration: 20 }, k(p)).add(changes[i][n], { opacity: [0, 1], duration: 20 }, k(p + 0.01));
  utils.set(Object.keys(AT).filter((id) => !['correo', 'navegador'].includes(id)).map(node), { opacity: 0, scale: 0.6 });
  utils.set(BAD.map(node), { '--on': 0, '--cut': 0 });
  utils.set(LINKS.slice(1).map((l) => one(`link-${l[1]}`)), { '--f': 0 });
  utils.set(traces, { '--f': 0, opacity: 1 });
  utils.set(fine, { opacity: 0, scale: 0.5 });
  changes.forEach((s) => s.forEach((x, i) => utils.set(x, { opacity: i ? 0 : 1 })));
  const open = (id, p) => tl
    .add(one(`link-${id}`), { '--f': [0, 1], duration: 40 }, k(p))
    .add(node(id), { opacity: [0, 1], scale: [0.6, 1], duration: 30, ease: 'out(3)' }, k(p + 0.02));

  open('agenda', 0.04); open('documento', 0.1); open('script', 0.16);                             // 1. se anota quién abrió a quién
  open('archivos', 0.28); open('arranque', 0.3); open('internet', 0.32);                          // 2. el script ataca…
  swap(0, 1, 0.31); swap(1, 1, 0.33);
  to(1, 0.34);
  traces.forEach((t) => tl.add(t, { '--f': [0, 1], duration: 40, ease: 'linear' }, k(0.35 + t.dataset.depth * 0.04))); //    …y la historia se une hacia atrás
  ['archivos', 'arranque', 'internet'].forEach((id) => tl.add(node(id), ON, k(0.34)));
  tl.add(node('script'), ON, k(0.39)).add(node('documento'), ON, k(0.43));
  to(2, 0.54);                                                                                    // 3. se detiene solo esa rama y el equipo sale de la red
  ['documento', 'script', 'archivos', 'arranque', 'internet'].forEach((id, i) => tl.add(node(id), { '--cut': [0, 1], '--on': [1, 0], duration: 30 }, k(0.54 + i * 0.015)));
  tl.add(traces, { opacity: [1, 0.3], duration: 40 }, k(0.58))
    .add(fine, { opacity: [0, 1], scale: [0.5, 1], duration: 30, ease: 'out(3)' }, k(0.64));
  swap(2, 1, 0.56);
  swap(0, 2, 0.77); swap(1, 2, 0.81); swap(2, 2, 0.87);                                           // 4. los cambios se deshacen y vuelve a la red
  to(3, 0.88);
}

export default { View, build };
