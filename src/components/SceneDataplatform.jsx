import { utils } from 'animejs';
import { Boxes, Cloud, Database, Folder, KeyRound, Layers2, ListChecks, MonitorCheck, Server } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Veeam Data Platform: una escalera. El primer escalón es Backup & Replication; encima se apoya Veeam ONE y arriba
// Recovery Orchestrator. Cada columna es una edición: incluye los productos que tiene apilados.
// --on: encendido · --f: avance de la gráfica.
const LOADS = [Layers2, Server, Cloud, Folder];
const STEP = 'flex min-w-0 rounded-[1.1em] p-[.75em]';
const Name = ({ product: [name, line], quiet }) => (
  <span className="mr-auto grid min-w-0 leading-tight"><b className="text-[.875em] font-semibold">{name}</b><span className={`text-[.8125em] ${quiet}`}>{line}</span></span>
);

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={Boxes} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="grid grid-cols-3 gap-[.4em]">
          {/* Los escalones que faltan se ven como contorno hasta que llega su producto. */}
          <i className="col-start-3 row-start-1 rounded-[1.1em] border border-dashed border-input/60" />
          <i className="col-span-2 col-start-2 row-start-2 rounded-[1.1em] border border-dashed border-input/60" />
          <p className="col-span-2 col-start-1 row-start-1 flex items-center gap-[.7em] pr-[.6em]" data-part="license">
            <Dot className="size-[2.2em] bg-background text-signal"><KeyRound className="size-[1.1em]" /></Dot>
            <Name product={e.licencia} quiet="text-muted-foreground" />
          </p>
          <div className={`${STEP} col-start-3 row-start-1 flex-col gap-[.6em] bg-foreground text-background`} data-part="step">
            <ListChecks className="size-[1.2em]" />
            <Name product={e.productos[2]} quiet="opacity-75" />
            <span className="flex gap-[.3em]">
              {[1, 2, 3].map((n) => <Dot className="size-[1.4em] bg-background text-foreground opacity-[calc(.25+var(--on)*.75)] [--on:1]" key={n}><b className="text-[.75em] font-semibold leading-none" data-part="plan">{n}</b></Dot>)}
            </span>
          </div>
          <div className={`${STEP} col-span-2 col-start-2 row-start-2 items-center gap-[.6em] bg-background`} data-part="step">
            <MonitorCheck className="size-[1.2em] flex-none text-signal" />
            <Name product={e.productos[1]} quiet="text-muted-foreground" />
            <svg className="h-[1.8em] w-[4em] flex-none text-signal [--f:1] [clip-path:inset(0_calc((1-var(--f))*100%)_0_0)]" viewBox="0 0 80 36" fill="none" aria-hidden="true" data-part="pulse"><path d="M2 20h16l6-12 10 24 8-18 5 6h31" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div className={`${STEP} col-span-3 items-center gap-[.6em] bg-primary text-primary-foreground`} data-part="step">
            <Database className="size-[1.2em] flex-none" />
            <Name product={e.productos[0]} quiet="opacity-85" />
            <span className="flex gap-[.3em]">
              {LOADS.map((Icon, i) => <Dot className="size-[1.7em] bg-primary-foreground text-primary opacity-[calc(.25+var(--on)*.75)] [--on:1]" key={i}><Icon className="size-[.95em]" data-part="load" /></Dot>)}
            </span>
          </div>
          {e.ediciones.map((name) => (
            <span className="grid gap-[.4em] pt-[.2em] text-center text-[.8125em] font-medium opacity-[calc(.4+var(--on)*.6)] [--on:1]" data-part="edition" key={name}>
              <i className="relative h-[.25em] overflow-clip rounded-full bg-secondary"><i className="absolute inset-0 origin-left scale-x-(--on) rounded-full bg-signal" /></i>{name}
            </span>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const [plan, watch, base] = parts(root, 'step');
  const [license] = parts(root, 'license');
  const [pulse] = parts(root, 'pulse');
  const loads = parts(root, 'load').map((x) => x.parentElement);
  const numbers = parts(root, 'plan').map((x) => x.parentElement);
  const editions = parts(root, 'edition');
  const to = status(root, tl);
  const land = (el, p) => tl.add(el, { opacity: [0, 1], y: ['-1.6em', '0em'], duration: 60, ease: 'out(3)' }, k(p));
  utils.set([plan, watch], { opacity: 0 });
  utils.set(base, { opacity: 0.35 });
  utils.set(license, { opacity: 0 });
  utils.set(pulse, { '--f': 0 });
  utils.set([...loads, ...numbers, ...editions], { '--on': 0 });

  tl.add(base, { opacity: [0.35, 1], duration: 40 }, k(0.05));                       // 1. la base: respaldo
  loads.forEach((x, i) => tl.add(x, ON, k(0.09 + i * 0.03)));
  land(watch, 0.29);                                                                 // 2. encima, la supervisión
  tl.add(pulse, { '--f': [0, 1], duration: 110, ease: 'linear' }, k(0.35));
  to(1, 0.31);
  land(plan, 0.53);                                                                  // 3. arriba, el plan
  numbers.forEach((x, i) => tl.add(x, ON, k(0.6 + i * 0.03)));
  to(2, 0.55);
  editions.forEach((x, i) => tl.add(x, { '--on': [0, 1], duration: 40 }, k(0.76 + i * 0.03))); // 4. ediciones y licencia
  tl.add(license, { opacity: [0, 1], x: ['-1em', '0em'], duration: 40 }, k(0.78));
  to(3, 0.78);
}

export default { View, build };
