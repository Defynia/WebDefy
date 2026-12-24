import { utils } from 'animejs';
import { ArrowRight, FileText, Headset, Lock, Moon, Siren } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// SentinelOne MDR: la oficina cerrada, de noche. Una ventana da la alerta, la señal llega a la analista de guardia, su
// respuesta regresa y aísla el equipo; amanece, se encienden las ventanas y la bitácora ya es el informe del caso.
// La noche es oscura en los dos temas; el amanecer usa el fondo del tema. Sin horas: no se prometen tiempos.
// --on: encendido · --f: avance de la señal.
const WINDOWS = 12;
const HOT = 5; // la ventana con la alerta: segunda fila, a la derecha, a la altura de la señal
const STARS = [[36, 14], [42, 38], [54, 12], [60, 30], [68, 10], [90, 14], [96, 40], [40, 66]];
const LOG_ICONS = [Siren, Headset, Lock, ArrowRight];
const BEAM = 'absolute inset-0 rounded-full scale-x-(--f)';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={Headset} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="relative h-[10.5em] overflow-clip rounded-[1.1em] bg-background">
          <i className="absolute inset-0 bg-linear-to-t from-primary/35 to-transparent" />
          <i className="absolute -bottom-[2.6em] left-[45%] size-[5.2em] -translate-x-1/2 rounded-full bg-primary" data-part="sun" />
          <i className="absolute inset-0 bg-[#141417] opacity-0" data-part="night" />
          <div className="absolute inset-0 text-white opacity-0" data-part="sky">
            {STARS.map(([x, y]) => <i className="absolute size-[.2em] rounded-full bg-white/60" style={{ left: `${x}%`, top: `${y}%` }} key={x} />)}
            <Moon className="absolute left-[45%] top-[1.1em] size-[1.9em] fill-current" strokeWidth={1} />
          </div>

          <div className="absolute bottom-0 left-[7%] grid h-[8.2em] w-[6.2em] grid-cols-3 gap-[.5em] rounded-t-[.7em] bg-[#33333b] p-[.7em]">
            {Array.from({ length: WINDOWS }, (_, i) => (
              <span className="relative rounded-[.25em] bg-white/12" key={i}><i className="absolute inset-0 rounded-[.25em] bg-white/85 opacity-(--on) [--on:1]" data-part="window" /></span>
            ))}
          </div>
          <i className="absolute left-[calc(7%+5.9em)] right-[calc(4%+6.3em)] top-[5.4em] h-[.22em] rounded-full bg-[#8e8e98]/40">
            <i className={`${BEAM} origin-left bg-[#8e8e98] [--f:0]`} data-part="go" />
            <i className={`${BEAM} origin-right bg-[#8a3ffc] [--f:1]`} data-part="back" />
          </i>
          <span className="absolute left-[calc(7%+4.05em)] top-[4.45em] grid *:col-start-1 *:row-start-1">
            <Dot className="size-[2.1em] bg-white text-[#141417] opacity-0"><Siren className="size-[1.1em]" data-part="alert" /></Dot>
            <Dot className="size-[2.1em] bg-primary text-primary-foreground ring-[.2em] ring-[#33333b]"><Lock className="size-[1em]" data-part="lock" /></Dot>
          </span>

          <div className="absolute right-[4%] top-[3.7em] grid w-[9em] justify-items-center gap-[.5em]">
            <span className="relative grid size-[3.6em] place-items-center">
              <i className="absolute inset-0 rounded-full bg-[#8a3ffc] opacity-0" data-part="pulse" />
              <span className="relative grid size-full place-items-center rounded-full bg-[linear-gradient(135deg,#6610f2,#8a3ffc)] text-white"><Headset className="size-[1.7em]" strokeWidth={1.75} /></span>
            </span>
            <span className="whitespace-nowrap rounded-full bg-popover px-[.8em] py-[.25em] text-[.75em] font-medium text-foreground shadow-sm">{e.analista}</span>
          </div>
        </div>

        <div className="mt-[.8em]">
          <p className="grid px-[.2em] pb-[.5em] font-semibold leading-tight">
            <span className="col-start-1 row-start-1 opacity-0" data-part="log">{e.bitacora}</span>
            <span className="col-start-1 row-start-1 flex items-center gap-[.5em]" data-part="report"><FileText className="size-[1.1em] text-signal" />{e.informe}</span>
          </p>
          <ol className="grid gap-[.35em]">
            {e.pasos.map(([que, texto], i) => {
              const Icon = LOG_ICONS[i];
              return (
                <li className="h-[2.3em] rounded-[.8em] bg-background px-[.6em]" key={que}>
                  <span className="flex h-full items-center gap-[.6em]" data-part="line">
                    <Dot className={i === 2 ? 'bg-primary text-primary-foreground' : 'bg-secondary'}><Icon className="size-[.85em]" /></Dot>
                    <span className="flex-none text-[.8125em] text-muted-foreground">{que}</span>
                    <span className="ml-auto truncate text-[.9375em] font-medium">{texto}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const one = (name) => parts(root, name)[0];
  // Los círculos de alerta y candado se animan por el padre del ícono.
  const alert = one('alert').parentElement;
  const lock = one('lock').parentElement;
  const windows = parts(root, 'window');
  const lines = parts(root, 'line');
  const [night, sky, sun, go, back, pulse, log, report] = ['night', 'sky', 'sun', 'go', 'back', 'pulse', 'log', 'report'].map(one);
  const to = status(root, tl);
  const pop = { opacity: [0, 1], scale: [0.5, 1], duration: 30, ease: 'out(3)' };
  const beat = (p) => tl.add(pulse, { opacity: [0.6, 0], scale: [1, 1.7], duration: 70 }, k(p));
  const line = (i, p) => tl.add(lines[i], { opacity: [0, 1], duration: 30 }, k(p));
  utils.set([night, sky, log], { opacity: 1 });
  utils.set([report, pulse, ...lines], { opacity: 0 });
  utils.set([alert, lock], { opacity: 0, scale: 0.5 });
  utils.set(windows, { '--on': 0 });
  utils.set([go, back], { '--f': 0 });
  utils.set(sun, { y: '3em' });

  // 1. noche: una ventana da la alerta
  tl.add(windows[HOT], ON, k(0.05)).add(alert, pop, k(0.08));
  line(0, 0.1);
  to(1, 0.09);
  tl.add(go, { '--f': [0, 1], duration: 100, ease: 'inOut(2)' }, k(0.17));
  // 2. la analista la toma y revisa
  beat(0.28);
  beat(0.37);
  line(1, 0.33);
  to(2, 0.3);
  // 3. su respuesta regresa y aísla el equipo
  tl.add(back, { '--f': [0, 1], duration: 60, ease: 'inOut(2)' }, k(0.52))
    .add(alert, { opacity: [1, 0], duration: 20 }, k(0.58))
    .add(lock, pop, k(0.58));
  line(2, 0.6);
  to(3, 0.6);
  // 4. amanece y el informe está listo
  tl.add([night, sky], { opacity: [1, 0], duration: 90, ease: 'inOut(2)' }, k(0.73))
    .add(sun, { y: ['3em', '0em'], duration: 120, ease: 'out(2)' }, k(0.75))
    .add(log, { opacity: [1, 0], duration: 20 }, k(0.8))
    .add(report, { opacity: [0, 1], duration: 30 }, k(0.81));
  windows.forEach((w, i) => i !== HOT && tl.add(w, ON, k(0.79 + ((i * 5) % WINDOWS) * 0.008)));
  line(3, 0.84);
  to(4, 0.81);
}

export default { View, build };
