import { utils } from 'animejs';
import { Bot, Braces, Check, Globe, ShieldCheck, Smartphone, User, X } from 'lucide-react';
import { Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// ── FortiWeb: cuatro solicitudes viajan hacia un portal y todas topan primero con el filtro (la columna morada).
// El cliente y la app pasan; la inyección y los bots se quedan antes. Al final se cubre una falla del propio portal.
// --x: avance de cada solicitud sobre su línea (0 = sale, 1 = llega al portal o al filtro).
const LANES = [
  { Icon: User, pass: true },
  { Icon: Braces, pass: false },
  { Icon: Bot, pass: false, swarm: true },
  { Icon: Smartphone, pass: true },
];
const COLS = 'grid grid-cols-[minmax(0,1fr)_6.8em]';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={Globe} name={e.titulo} estados={e.estados} label={e.label}>
        <div className={`${COLS} pb-[.5em] font-medium leading-tight text-muted-foreground [&_span]:text-[.8125em]`}>
          <p className="flex justify-between pr-[1.2em]"><span>{e.columnas[0]}</span><span className="text-foreground" translate="no">{e.columnas[1]}</span></p>
          <span>{e.columnas[2]}</span>
        </div>
        <div className={COLS}>
          <div className="relative pb-[.45em]">
            <i className="absolute inset-y-0 right-[2em] z-1 w-[2.4em] overflow-clip rounded-[1.1em] bg-secondary [--on:1]" data-part="wall"><i className="absolute inset-0 bg-primary opacity-(--on)" /></i>
            {LANES.map(({ Icon, pass, swarm }, i) => (
              <div className="relative grid h-[4.2em] content-center gap-[.35em] opacity-[calc(.4+var(--on)*.6)] [--on:1]" data-part="lane" key={i}>
                <span className="mr-[4.9em] grid leading-tight">
                  <span className="truncate text-[.9375em] font-semibold">{e.solicitudes[i][0]}</span>
                  <span className="truncate text-[.75em] text-muted-foreground">{e.solicitudes[i][1]}</span>
                </span>
                <span className={`relative h-[1.5em] ${pass ? '' : 'mr-[4.7em]'}`}>
                  <i className="absolute inset-x-0 top-1/2 h-[.2em] -translate-y-1/2 rounded-full bg-background" />
                  <span className="absolute left-[calc(var(--x)*(100%-1.5em))] top-0 [--x:1]" data-part="go">
                    {swarm && [2, 1].map((n) => <Dot className={`absolute top-0 bg-foreground text-background ${n === 2 ? '-left-[1.8em] opacity-20' : '-left-[.9em] opacity-45'}`} key={n} />)}
                    <Dot className={`relative ${pass ? 'bg-primary text-primary-foreground' : 'bg-foreground text-background'}`}><Icon className="size-[.85em]" /></Dot>
                  </span>
                </span>
                <span className="absolute bottom-[.27em] right-[2em] z-2 grid w-[2.4em] place-items-center text-primary-foreground" data-part="mark">
                  {pass ? <Check className="size-[1.2em]" strokeWidth={3} /> : <X className="size-[1.2em]" strokeWidth={3} />}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-[.55em] rounded-[1.1em] bg-background p-[.7em]">
            <span className="flex gap-[.3em]">{[0, 1, 2].map((n) => <i className="size-[.45em] rounded-full bg-secondary" key={n} />)}</span>
            <i className="h-[2.6em] rounded-[.6em] bg-secondary" />
            <i className="h-[.5em] w-4/5 rounded-full bg-secondary" />
            <i className="h-[.5em] w-3/5 rounded-full bg-secondary" />
            {/* Un bloque del portal: normal → falla descubierta → cubierta con el parche virtual. */}
            <span className="relative grid flex-1 place-items-center overflow-clip rounded-[.7em] text-center leading-tight">
              <i className="absolute inset-0 bg-secondary" />
              <span className="absolute inset-0 grid place-items-center rounded-[.7em] border-[.13em] border-dashed border-foreground bg-background p-[.3em] opacity-0" data-part="flaw"><span className="text-[.8125em] font-medium">{e.falla}</span></span>
              <span className="absolute inset-0 grid place-content-center justify-items-center gap-[.4em] bg-primary p-[.3em] text-primary-foreground" data-part="patch"><ShieldCheck className="size-[1.6em]" /><span className="text-[.8125em] font-medium">{e.parche}</span></span>
            </span>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const lanes = parts(root, 'lane');
  const go = parts(root, 'go');
  const mark = parts(root, 'mark');
  const [wall] = parts(root, 'wall');
  const [flaw] = parts(root, 'flaw');
  const [patch] = parts(root, 'patch');
  const to = status(root, tl);
  const start = (i) => (LANES[i].swarm ? 0.2 : 0); // los bots vienen en fila: el primero sale más adelante
  utils.set([...lanes, wall], { '--on': 0 });
  go.forEach((g, i) => utils.set(g, { '--x': start(i) }));
  utils.set(mark, { opacity: 0, scale: 0.5 });
  utils.set(flaw, { opacity: 0 });
  utils.set(patch, { opacity: 0, scale: 0.8 });
  // Una solicitud sale en `a`, llega en `b` y el filtro la resuelve en `m`.
  const send = (i, a, b, m) => tl
    .add(lanes[i], { '--on': [0, 1], duration: 20 }, k(a))
    .add(go[i], { '--x': [start(i), 1], duration: k(b - a), ease: LANES[i].pass ? 'inOut(2)' : 'in(2)' }, k(a))
    .add(mark[i], { opacity: [0, 1], scale: [0.5, 1], duration: 25, ease: 'out(3)' }, k(m));

  tl.add(wall, { '--on': [0, 1], duration: 40 }, k(0.05));                  // 1. el filtro se pone delante y el cliente pasa
  send(0, 0.09, 0.22, 0.17);
  send(1, 0.3, 0.4, 0.4);                                                   // 2. la inyección se detiene
  to(1, 0.41);
  send(2, 0.54, 0.62, 0.62);                                                // 3. los bots también…
  to(2, 0.63);
  send(3, 0.61, 0.72, 0.68);                                                //    …y la app sigue entrando
  tl.add(flaw, { opacity: [0, 1], duration: 25 }, k(0.78));                 // 4. aparece una falla en el portal…
  to(3, 0.78);
  tl.add(patch, { opacity: [0, 1], scale: [0.8, 1], duration: 35, ease: 'out(3)' }, k(0.87)); // …y el parche virtual la cubre
  to(4, 0.88);
}

export default { View, build };
