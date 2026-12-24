import { utils } from 'animejs';
import { CalendarClock, Check, Database, FlaskConical } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Nutanix Database Service: la historia de una base de datos en una línea de tiempo (círculo = instantánea del día,
// raya = cambios registrados). De un punto entre dos instantáneas sale una rama: la copia para pruebas.
// --f: avance de una línea · --on: encendido.
const DAYS = [6, 36, 66, 94];                                  // lugar de cada instantánea, en % de la línea
const LOGS = [12, 18, 24, 30, 42, 48, 54, 60, 72, 78, 84, 89]; // cambios entre una y otra
const POINT = 18;                                              // el momento elegido: lunes, 14:30
const CELL = 'col-start-1 row-start-1';

// Ícono de una base de datos con su marca de «parche aplicado».
const Base = ({ icon: Icon, name }) => (
  <span className="relative flex-none justify-self-start [--on:1]" data-part={name}>
    <span className="relative grid size-[3em] place-items-center overflow-clip rounded-[.95em] bg-background">
      <i className="absolute inset-0 bg-primary opacity-(--on)" />
      <Icon className="relative size-[1.4em] text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--subtle))]" strokeWidth={1.75} />
    </span>
    <Dot className="absolute -right-[.45em] -top-[.45em] size-[1.35em] bg-foreground text-background ring-[.2em] ring-card"><Check className="size-[.8em]" strokeWidth={3} data-part="patched" /></Dot>
  </span>
);
const Swap = ({ before, after }) => (
  <span className="grid text-[.8125em] leading-tight">
    <span className={`${CELL} text-muted-foreground opacity-0`} data-part="before">{before}</span>
    <span className={`${CELL} font-medium text-signal`} data-part="after">{after}</span>
  </span>
);

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={Database} name={e.titulo} estados={e.estados} label={e.label}>
        <ul className="flex flex-wrap gap-[.4em] text-[.875em] font-medium">
          {e.perfil.map((x) => (
            <li className="flex items-center gap-[.45em] rounded-full bg-background py-[.3em] pl-[.35em] pr-[.8em] [--on:1]" data-part="profile" key={x}>
              <Dot className="size-[1.35em] bg-secondary"><span className="grid size-full place-items-center rounded-full bg-primary text-primary-foreground opacity-(--on)"><Check className="size-[.8em]" strokeWidth={3} /></span></Dot>{x}
            </li>
          ))}
        </ul>

        <div className="mt-[1.2em] grid grid-cols-[6.6em_minmax(0,1fr)] gap-x-[.6em]">
          <div className="grid content-start gap-[.45em]" data-part="prod">
            <Base icon={Database} name="main" />
            <span className="grid gap-[.1em]"><b className="font-semibold leading-tight">{e.produccion.nombre}</b><Swap before={e.produccion.antes} after={e.produccion.despues} /></span>
          </div>
          <div className="relative h-[5.6em]">
            {/* La línea de producción sale de la base de datos y avanza con los días. */}
            <i className="absolute -left-[3.6em] right-0 top-[1.5em] h-[.22em] -translate-y-1/2 rounded-full bg-background" />
            <i className="absolute -left-[3.6em] right-0 top-[1.5em] h-[.22em] origin-left -translate-y-1/2 scale-x-(--f) rounded-full bg-primary [--f:1]" data-part="line" />
            {LOGS.map((x) => <i className="absolute top-[1.5em] h-[.9em] w-[.18em] -translate-1/2 rounded-full bg-subtle" style={{ left: `${x}%` }} data-part="log" key={x} />)}
            {DAYS.map((x, i) => (
              <span className="absolute top-[1.5em] grid -translate-x-1/2 -translate-y-[.65em] justify-items-center gap-[.5em]" style={{ left: `${x}%` }} data-part="day" key={x}>
                <i className="size-[1.3em] rounded-full border-[.28em] border-primary bg-card" />
                <span className="text-[.8125em] leading-none text-muted-foreground">{e.dias[i]}</span>
              </span>
            ))}
            {/* La rama: baja del momento elegido hacia la copia. */}
            <i className="absolute top-[1.5em] h-[6.7em] w-[.22em] origin-top -translate-x-1/2 scale-y-(--f) bg-signal [--f:1]" style={{ left: `${POINT}%` }} data-part="branch" />
            <span className="absolute top-[1.5em] -translate-1/2" style={{ left: `${POINT}%` }}><i className="block size-[1em] rounded-full bg-signal ring-[.25em] ring-card" data-part="point" /></span>
            <span className="absolute top-[4.5em] whitespace-nowrap rounded-full bg-primary px-[.75em] py-[.3em] text-[.875em] font-medium leading-none text-primary-foreground" style={{ left: `calc(${POINT}% + .7em)` }} data-part="pick">{e.punto}</span>
          </div>

          <div className="grid content-center gap-[.15em] text-[.8125em] leading-tight" data-part="window">
            <CalendarClock className="size-[1.5em] text-signal" /><span className="text-muted-foreground">{e.ventana[0]}</span><b className="font-semibold">{e.ventana[1]}</b>
          </div>
          <div className="relative h-[4.4em]">
            <i className="absolute top-[2.5em] h-[.22em] w-[12%] origin-left scale-x-(--f) bg-signal [--f:1]" style={{ left: `${POINT}%` }} data-part="reach" />
            <div className="absolute inset-y-0 left-[28%] right-0 flex items-center gap-[1em] rounded-[1.1em] bg-popover px-[.7em] shadow-xl ring-1 ring-border" data-part="copy">
              <Base icon={FlaskConical} name="test" />
              <span className="grid min-w-0 gap-[.1em]"><b className="font-semibold leading-tight">{e.copia.nombre}</b><Swap before={e.copia.antes} after={e.copia.despues} /></span>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const profile = parts(root, 'profile');
  const [prod] = parts(root, 'prod');
  const [main] = parts(root, 'main');
  const [test] = parts(root, 'test');
  const [line] = parts(root, 'line');
  const [branch] = parts(root, 'branch');
  const [reach] = parts(root, 'reach');
  const [point] = parts(root, 'point');
  const [pick] = parts(root, 'pick');
  const [copy] = parts(root, 'copy');
  const [slot] = parts(root, 'window');
  const days = parts(root, 'day');
  const logs = parts(root, 'log');
  const mark = (el) => parts(el, 'patched')[0].parentElement; // el círculo de la marca
  const to = status(root, tl);
  utils.set([...profile, main], { '--on': 0 });
  utils.set([line, branch, reach], { '--f': 0 });
  utils.set(prod, { opacity: 0.4 });
  utils.set([...days, ...logs, pick, slot], { opacity: 0 });
  utils.set([point, mark(main), mark(test)], { opacity: 0, scale: 0.5 });
  utils.set(copy, { opacity: 0, y: 14 });
  utils.set(parts(root, 'before'), { opacity: 1 });
  utils.set(parts(root, 'after'), { opacity: 0 });
  const fill = (el, a, b, ease = 'linear') => tl.add(el, { '--f': [0, 1], duration: k(b - a), ease }, k(a));
  const pop = (el, p) => tl.add(el, { opacity: [0, 1], scale: [0.5, 1], duration: 30, ease: 'out(3)' }, k(p));
  const patch = (box, el, p) => {
    pop(mark(el), p);
    tl.add(parts(box, 'before'), { opacity: [1, 0], duration: 20 }, k(p)).add(parts(box, 'after'), { opacity: [0, 1], duration: 20 }, k(p + 0.01));
  };

  // 1. se elige el perfil y se crea la base
  profile.forEach((x, i) => tl.add(x, ON, k(0.03 + i * 0.025)));
  tl.add(prod, { opacity: [0.4, 1], duration: 30 }, k(0.11)).add(main, ON, k(0.11));
  to(1, 0.12);
  // 2. la línea avanza: instantáneas y, entre ellas, los cambios
  const time = (x) => 0.29 + (x / 100) * 0.15;
  fill(line, 0.26, 0.45);
  days.forEach((d, i) => tl.add(d, { opacity: [0, 1], duration: 20 }, k(time(DAYS[i]))));
  logs.forEach((l, i) => tl.add(l, { opacity: [0, 0.6], duration: 15 }, k(time(LOGS[i]))));
  to(2, 0.36);
  // 3. se elige un momento y de ahí sale la copia
  pop(point, 0.51);
  tl.add(pick, { opacity: [0, 1], duration: 30 }, k(0.53));
  fill(branch, 0.54, 0.58);
  fill(reach, 0.58, 0.6);
  tl.add(copy, { opacity: [0, 1], y: [14, 0], duration: 40 }, k(0.59));
  to(3, 0.61);
  // 4. el parche: primero en la copia, después en producción
  patch(copy, test, 0.78);
  tl.add(slot, { opacity: [0, 1], duration: 30 }, k(0.84));
  patch(prod, main, 0.89);
  to(4, 0.89);
}

export default { View, build };
