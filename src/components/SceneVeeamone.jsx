import { utils } from 'animejs';
import { Bell, Check, MonitorCheck, Plus, X } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Veeam ONE: el tablero de la semana, un renglón por equipo y una casilla por noche. La última noche falla uno y llega el
// aviso; después aparece un equipo que nadie respaldaba; al final, la gráfica de espacio dice cuándo se llenará.
// --on: respaldo hecho · --fail: respaldo con falla · --f: avance de la gráfica.
const NIGHTS = 7;
const LAST = NIGHTS - 1;
const CELL = 'relative mx-auto grid size-[1.6em] place-items-center rounded-[.5em]';

const Notice = ({ icon: Icon, data: [title, before, after], ...rest }) => (
  <div className="col-start-1 row-start-1 flex items-center gap-[.8em] rounded-[1.1em] bg-popover p-[.9em] opacity-0 shadow-xl ring-1 ring-border" {...rest}>
    <Dot className="size-[2.2em] bg-foreground text-background"><Icon className="size-[1.1em]" /></Dot>
    <span className="grid min-w-0 leading-snug">
      <b className="font-semibold">{title}</b>
      <span className="grid text-[.875em]">
        <span className="col-start-1 row-start-1 text-muted-foreground opacity-0" data-part="before">{before}</span>
        <span className="col-start-1 row-start-1 flex items-center gap-[.4em] text-signal" data-part="after"><Check className="size-[1em] flex-none" strokeWidth={3} />{after}</span>
      </span>
    </span>
  </div>
);

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={MonitorCheck} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="grid grid-cols-[auto_repeat(7,minmax(0,1fr))] items-center gap-y-[.4em]">
          <span />
          {e.noches.map((n, i) => <span className={`text-center text-[.8125em] ${i === LAST ? 'font-semibold' : 'text-muted-foreground'}`} key={i}>{n}</span>)}
          {e.equipos.map((name, row) => (
            <div className="contents" key={name}>
              <span className="pr-[.6em] text-[.875em] font-medium" data-part={row === 3 ? 'new' : undefined}>{name}</span>
              {e.noches.map((_, i) => (row === 3 && i < LAST
                ? <span className={`${CELL} border border-dashed border-input`} data-part="empty" key={i} />
                : (
                  <span className={`${CELL} ${row === 3 ? 'border border-dashed border-input' : 'bg-background'} [--fail:0] [--on:1]`} data-part={row === 3 ? 'added' : 'cell'} key={i}>
                    <i className={`absolute grid place-items-center rounded-[inherit] bg-primary text-primary-foreground opacity-(--on) ${row === 3 ? '-inset-px' : 'inset-0'}`}><Check className="size-[.85em]" strokeWidth={3} /></i>
                    {row === 0 && i === LAST && <i className="absolute inset-0 grid place-items-center rounded-[inherit] bg-foreground text-background opacity-(--fail)"><X className="size-[.9em]" strokeWidth={3} /></i>}
                  </span>
                )))}
            </div>
          ))}
        </div>
        <div className="mt-[1em] grid">
          <p className="col-start-1 row-start-1 grid place-items-center rounded-[1.1em] border border-dashed border-input text-[.875em] text-muted-foreground opacity-0" data-part="calm">{e.calma}</p>
          <Notice icon={Bell} data={e.falla} data-part="notice" />
          <Notice icon={Plus} data={e.nuevo} data-part="notice" />
          <div className="col-start-1 row-start-1 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-[1em] rounded-[1.1em] bg-background p-[.9em]" data-part="space">
            <span className="grid leading-snug"><span className="text-[.8125em] text-muted-foreground">{e.espacio.nombre}</span><b className="font-semibold">{e.espacio.quedan}</b></span>
            <span className="relative">
              <svg className="h-[3.4em] w-full [--f:1]" viewBox="0 0 100 40" preserveAspectRatio="none" fill="none" aria-hidden="true" data-part="chart">
                <path d="M0 5H100" className="stroke-input" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                <g className="[clip-path:inset(0_calc((1-var(--f))*100%)_0_0)]">
                  <path d="M0 37H100V5L60 19 45 23 30 28 15 31 0 34Z" className="fill-signal opacity-15" />
                  <path d="M0 34 15 31 30 28 45 23 60 19" className="stroke-signal" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                  <path d="M60 19 100 5" className="stroke-signal" strokeWidth="3" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
                </g>
              </svg>
              <span className="absolute left-0 top-[1.05em] text-[.75em] leading-none text-muted-foreground">{e.espacio.limite}</span>
            </span>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const cells = parts(root, 'cell');
  const broken = cells[LAST];
  const [added] = parts(root, 'added');
  const fresh = [...parts(root, 'new'), ...parts(root, 'empty')];
  const notices = parts(root, 'notice');
  const [calm] = parts(root, 'calm');
  const [space] = parts(root, 'space');
  const [chart] = parts(root, 'chart');
  const to = status(root, tl);
  utils.set([...cells, added], { '--on': 0 });
  utils.set([...fresh, added], { opacity: 0.3 });
  utils.set(calm, { opacity: 1 });
  utils.set(space, { opacity: 0 });
  utils.set(chart, { '--f': 0 });
  utils.set(parts(root, 'before'), { opacity: 1 });
  utils.set(parts(root, 'after'), { opacity: 0 });
  // Un aviso entra, se resuelve y sale.
  const notice = (el, a, b, c) => tl
    .add(el, { opacity: [0, 1], y: ['.8em', '0em'], duration: 30 }, k(a))
    .add(parts(el, 'before'), { opacity: [1, 0], duration: 15 }, k(b))
    .add(parts(el, 'after'), { opacity: [0, 1], duration: 15 }, k(b + 0.015))
    .add(el, { opacity: [1, 0], duration: 20 }, k(c));

  // 1. noche por noche; la última de Ventas falla
  cells.forEach((c, i) => c !== broken && tl.add(c, ON, k(0.05 + (i % NIGHTS) * 0.026 + Math.floor(i / NIGHTS) * 0.006)));
  tl.add(broken, { '--fail': [0, 1], duration: 20 }, k(0.26));
  // 2. aviso y corrección
  to(1, 0.27);
  tl.add(calm, { opacity: [1, 0], duration: 15 }, k(0.265));
  notice(notices[0], 0.28, 0.42, 0.5);
  tl.add(broken, { '--fail': [1, 0], '--on': [0, 1], duration: 25 }, k(0.42));
  // 3. el equipo que nadie respaldaba
  tl.add([...fresh, added], { opacity: [0.3, 1], duration: 30 }, k(0.52));
  to(2, 0.52);
  notice(notices[1], 0.53, 0.66, 0.74);
  tl.add(added, ON, k(0.66));
  // 4. cuándo se llena el espacio
  tl.add(space, { opacity: [0, 1], duration: 30 }, k(0.76)).add(chart, { '--f': [0, 1], duration: 120, ease: 'linear' }, k(0.78));
  to(3, 0.77);
}

export default { View, build };
