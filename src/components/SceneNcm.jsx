import { utils } from 'animejs';
import { ChartSpline, Check, Scale, Store } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Nutanix Cloud Manager: arriba, el pronóstico de capacidad, que choca con el límite y baja al ajustar servidores sobrados;
// en medio, un pedido del catálogo que avanza hasta quedar creado; abajo, el costo de cada área contra su presupuesto.
// Prism muestra el presente; aquí todo mira hacia adelante. --f: avance de una línea o barra · --on: encendido.
// La gráfica mide 100 × 50 y el límite va en y = 10. Hoy es x = 34; el pronóstico original lo toca en x = 50 (junio).
const USED = 'M0 40 L6 37 L12 38 L18 32 L24 30 L29 25 L34 23';
const BEFORE = 'M34 23 L50 10 L58 3.5';
const AFTER = 'M34 23 L40 30 L55 26 L70 21.5 L85 18 L100 14.5';
const LINE = { fill: 'none', strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round', vectorEffect: 'non-scaling-stroke' };
const WIPE = 'absolute inset-0 size-full [--f:1] [clip-path:inset(0_calc((1-var(--f))*100%)_0_0)]';
const FULL = 0.8; // el presupuesto queda al 80 % del ancho de la barra, para que se note cuando se rebasa
const Chart = ({ children, ...rest }) => <svg className={WIPE} viewBox="0 0 100 50" preserveAspectRatio="none" {...rest}>{children}</svg>;
const CHIP = 'absolute flex items-center gap-[.4em] whitespace-nowrap rounded-full px-[.7em] py-[.35em] text-[.8125em] font-medium leading-none';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={ChartSpline} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="rounded-[1.1em] bg-background p-[.7em]">
          <div className="relative h-[7em]">
            <i className="absolute inset-x-0 top-[20%] border-t border-dashed border-input" />
            <span className="absolute left-0 top-[20%] -translate-y-[1.35em] text-[.75em] leading-none text-muted-foreground">{e.limite}</span>
            <Chart data-part="used"><path className="fill-signal opacity-15" d={`${USED} V50 H0 Z`} /><path className="stroke-signal" d={USED} {...LINE} /></Chart>
            <Chart data-part="before" style={{ opacity: 0.35 }}><path className="stroke-foreground" d={BEFORE} {...LINE} strokeDasharray="5 5" /></Chart>
            <Chart data-part="after"><path className="fill-signal opacity-8" d={`${AFTER} V50 H34 Z`} /><path className="stroke-signal" d={AFTER} {...LINE} strokeDasharray="5 5" /></Chart>
            <span className={`${CHIP} left-[53%] top-[20%] -translate-y-1/2 bg-foreground text-background opacity-0`} data-part="full">{e.lleno}</span>
            <span className={`${CHIP} bottom-[.3em] right-0 bg-primary text-primary-foreground`} data-part="fit"><Scale className="size-[1.1em]" />{e.ajuste}</span>
          </div>
          <p className="mt-[.5em] flex justify-between text-[.75em] leading-none text-muted-foreground">{e.meses.map((m) => <span key={m}>{m}</span>)}</p>
        </div>

        <div className="mt-[.5em] grid gap-[.7em] rounded-[1.1em] bg-background p-[.8em]" data-part="order">
          <p className="flex items-center gap-[.5em] font-medium leading-tight"><Store className="size-[1.1em] flex-none text-subtle" />{e.pedido}</p>
          <div className="relative text-[.875em] leading-none">
            <i className="absolute inset-x-[1em] top-1/2 h-[.2em] -translate-y-1/2 bg-secondary"><i className="absolute inset-0 origin-left scale-x-(--f) bg-primary [--f:1]" data-part="track" /></i>
            <ol className="relative flex justify-between">
            {e.pasos.map((name) => (
              <li className="relative flex items-center gap-[.4em] bg-background px-[.4em] first:pl-0 last:pr-0 [--on:1]" data-part="step" key={name}>
                <Dot className="relative bg-secondary"><i className="absolute inset-0 grid place-items-center rounded-full bg-primary text-primary-foreground opacity-(--on)"><Check className="size-[.85em]" strokeWidth={3} /></i></Dot>{name}
              </li>
            ))}
            </ol>
          </div>
        </div>

        <div className="mt-[.5em] rounded-[1.1em] bg-background p-[.8em]" data-part="costs">
          <p className="mb-[.6em] text-[.8125em] leading-none text-muted-foreground">{e.costosTitulo}</p>
          <ul className="grid gap-[.5em]">
            {e.costos.map(([name, pct]) => (
              <li className="grid grid-cols-[5.6em_minmax(0,1fr)_3.4em] items-center gap-[.5em] text-[.875em] leading-none" key={name}>
                <span className="font-medium">{name}</span>
                <span className="relative h-[.7em]">
                  <i className="absolute inset-0 overflow-clip rounded-full bg-secondary"><i className={`absolute inset-y-0 left-0 origin-left scale-x-(--f) rounded-full [--f:1] ${pct > 100 ? 'bg-foreground' : 'bg-signal'}`} style={{ width: `${pct * FULL}%` }} data-part="cost" /></i>
                  <i className="absolute -inset-y-[.2em] w-[.15em] bg-input" style={{ left: `${FULL * 100}%` }} />
                </span>
                <span className="whitespace-nowrap text-right font-medium tabular-nums">{pct} %</span>
              </li>
            ))}
          </ul>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const [used] = parts(root, 'used');
  const [before] = parts(root, 'before');
  const [after] = parts(root, 'after');
  const [full] = parts(root, 'full');
  const [fit] = parts(root, 'fit');
  const [order] = parts(root, 'order');
  const [track] = parts(root, 'track');
  const [costs] = parts(root, 'costs');
  const steps = parts(root, 'step');
  const bars = parts(root, 'cost');
  const to = status(root, tl);
  const fill = (el, a, b, ease = 'linear') => tl.add(el, { '--f': [0, 1], duration: k(b - a), ease }, k(a));
  const pop = { opacity: [0, 1], scale: [0.8, 1], duration: 30, ease: 'out(3)' };
  utils.set([used, before, after, track, ...bars], { '--f': 0 });
  utils.set(before, { opacity: 1 });
  utils.set([full, fit], { opacity: 0 });
  utils.set([order, costs], { opacity: 0.35 });
  utils.set(steps, { '--on': 0 });

  // 1. el consumo hasta hoy y el mes en que se llena
  fill(used, 0.02, 0.09);
  fill(before, 0.09, 0.13);
  tl.add(full, pop, k(0.115));
  // 2. ajustar lo sobrado aleja el límite
  tl.add(fit, pop, k(0.28));
  to(1, 0.28);
  tl.add(full, { opacity: [1, 0], duration: 20 }, k(0.34)).add(before, { opacity: [1, 0.35], duration: 30 }, k(0.34));
  fill(after, 0.34, 0.44);
  to(2, 0.42);
  // 3. un área pide del catálogo y se crea solo
  tl.add(order, { opacity: [0.35, 1], duration: 30 }, k(0.5)).add(steps[0], ON, k(0.53));
  to(3, 0.52);
  fill(track, 0.55, 0.64);
  tl.add(steps[1], ON, k(0.59)).add(steps[2], ON, k(0.64));
  to(4, 0.65);
  // 4. cada costo contra su presupuesto
  tl.add(costs, { opacity: [0.35, 1], duration: 30 }, k(0.73));
  bars.forEach((b, i) => fill(b, 0.75 + i * 0.02, 0.81 + i * 0.02, 'out(2)'));
  to(5, 0.84);
}

export default { View, build };
