import { utils } from 'animejs';
import { ArrowRight, Building2, Check, SlidersHorizontal, Store, Warehouse } from 'lucide-react';
import { ON, Dot, Panel, SCENE, SHORT, k, parts, status } from './SceneKit.jsx';

// FortiManager: arriba la política central; se cambia una regla, se aprueba y baja por el árbol a cada sede,
// que pasa de una versión a la siguiente. Al final se suma una sede nueva y recibe la misma política.
// --on: encendido · --f: avance de una línea.
const SITE_ICONS = [Building2, Store, Store, Warehouse, Store];
const CELL = 'col-start-1 row-start-1';
// Tramos horizontales del árbol en % del ancho: el centro de cada sede está en 10, 30, 50, 70 y 90.
const BUS = ['left-[10%] w-[40%] origin-right', 'left-1/2 w-[20%] origin-left', 'left-[70%] w-[20%] origin-left'];
const LINE = 'bg-primary [--f:1]';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={SlidersHorizontal} name={e.titulo} estados={e.estados} label={e.label}>
        <ul className="grid gap-[.35em] rounded-[1.1em] bg-background p-[.5em]">
          {e.reglas.map(([de, a, accion, nueva]) => (
            <li className={`relative flex items-center gap-[.5em] rounded-[.7em] px-[.6em] py-[.45em] leading-tight ${nueva ? '' : SHORT}`} key={de}>
              {nueva && <i className="absolute inset-0 rounded-[.7em] ring-2 ring-signal" data-part="edit" />}
              <span className="font-medium">{de}</span>
              <ArrowRight className="size-[1em] flex-none text-subtle" />
              <span className="mr-auto">{a}</span>
              {nueva ? (
                <span className="grid justify-items-end font-medium">
                  <span className={`${CELL} text-muted-foreground opacity-0`} data-part="old">{accion}</span>
                  <span className={`${CELL} text-signal`} data-part="new">{nueva}</span>
                </span>
              ) : <span className="text-muted-foreground">{accion}</span>}
            </li>
          ))}
        </ul>

        <ol className="mt-[.8em] flex items-center justify-between gap-[.5em] px-[.3em] text-[.875em] font-medium">
          {e.pasos.map((paso, i) => (
            <li className="flex items-center gap-[.45em] opacity-[calc(.5+var(--on)*.5)] [--on:1]" data-part="step" key={paso}>
              <Dot className="relative bg-secondary font-semibold">
                <span className="text-[.8em] leading-none opacity-[calc(1-var(--on))]">{i + 1}</span>
                <span className="absolute inset-0 grid place-items-center rounded-full bg-primary text-primary-foreground opacity-(--on)"><Check className="size-[.85em]" strokeWidth={3} /></span>
              </Dot>{paso}
            </li>
          ))}
        </ol>

        {/* El árbol: tronco, tramo horizontal y una bajada por sede. Debajo de cada línea encendida hay una apagada. */}
        <div className="relative mt-[.8em] h-[2.4em]" aria-hidden="true">
          <i className="absolute left-1/2 top-0 h-1/2 w-[.2em] -translate-x-1/2 bg-background" />
          <i className="absolute left-[10%] top-1/2 h-[.2em] w-[80%] -translate-y-1/2 bg-background" />
          {SITE_ICONS.map((_, i) => <i className="absolute bottom-0 h-1/2 w-[.2em] -translate-x-1/2 bg-background" style={{ left: `${10 + i * 20}%` }} key={i} />)}
          <i className={`absolute left-1/2 top-0 h-1/2 w-[.2em] -translate-x-1/2 origin-top scale-y-(--f) ${LINE}`} data-part="trunk" />
          {BUS.map((pos) => <i className={`absolute top-1/2 h-[.2em] -translate-y-1/2 scale-x-(--f) ${pos} ${LINE}`} data-part="bus" key={pos} />)}
          {SITE_ICONS.map((_, i) => <i className={`absolute bottom-0 h-1/2 w-[.2em] -translate-x-1/2 origin-top scale-y-(--f) ${LINE}`} style={{ left: `${10 + i * 20}%` }} data-part="drop" key={i} />)}
        </div>
        <ul className="grid grid-cols-5">
          {e.sedes.map((name, i) => {
            const Icon = SITE_ICONS[i];
            const isNew = i === e.sedes.length - 1;
            return (
              <li className="grid content-start justify-items-center gap-[.45em] text-center [--on:1]" data-part="site" key={name}>
                <span className="relative grid size-[3.2em] place-items-center overflow-clip rounded-[1em] bg-background">
                  {isNew && <i className="absolute inset-0 rounded-[1em] border-2 border-dashed border-input" />}
                  <i className="absolute inset-0 bg-primary opacity-(--on)" />
                  <Icon className="relative size-[1.4em] text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--subtle))]" strokeWidth={1.75} />
                </span>
                <span className="grid text-[.8125em] font-semibold tabular-nums leading-none">
                  <span className={`${CELL} text-muted-foreground opacity-[calc(1-var(--on))]`}>{isNew ? e.sinVersion : e.versiones[0]}</span>
                  <span className={`${CELL} text-signal opacity-(--on)`}>{e.versiones[1]}</span>
                </span>
                <span className="text-[.875em] leading-tight text-muted-foreground">{name}</span>
              </li>
            );
          })}
        </ul>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const [edit] = parts(root, 'edit');
  const [old] = parts(root, 'old');
  const [fresh] = parts(root, 'new');
  const [trunk] = parts(root, 'trunk');
  const steps = parts(root, 'step');
  const bus = parts(root, 'bus');
  const drops = parts(root, 'drop');
  const sites = parts(root, 'site');
  const to = status(root, tl);
  utils.set([...steps, ...sites], { '--on': 0 });
  utils.set([trunk, ...bus, ...drops], { '--f': 0 });
  utils.set([edit, fresh], { opacity: 0 });
  utils.set(old, { opacity: 1 });
  const fill = (el, a, b) => tl.add(el, { '--f': [0, 1], duration: k(b - a), ease: 'linear' }, k(a));

  // 1. se cambia una regla, una sola vez
  tl.add(edit, { opacity: [0, 1], duration: 30 }, k(0.08))
    .add(old, { opacity: [1, 0], duration: 20 }, k(0.14))
    .add(fresh, { opacity: [0, 1], duration: 20 }, k(0.16))
    .add(steps[0], ON, k(0.19));
  to(1, 0.19);
  // 2. se revisa y se aprueba
  tl.add(steps[1], ON, k(0.34)).add(steps[2], ON, k(0.42));
  to(2, 0.42);
  // 3. baja a las sedes que ya existen: primero la del centro, luego hacia los lados
  fill(trunk, 0.53, 0.56);
  fill(bus[0], 0.56, 0.64);
  fill(bus[1], 0.56, 0.6);
  [[2, 0.56], [1, 0.6], [3, 0.6], [0, 0.64]].forEach(([i, p]) => {
    fill(drops[i], p, p + 0.02);
    tl.add(sites[i], ON, k(p + 0.02));
  });
  to(3, 0.67);
  // 4. se conecta una sede nueva y recibe lo mismo
  fill(bus[2], 0.77, 0.82);
  fill(drops[4], 0.82, 0.84);
  tl.add(sites[4], ON, k(0.84));
  to(4, 0.86);
}

export default { View, build };
