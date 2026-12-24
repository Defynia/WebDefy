import { utils } from 'animejs';
import { ChartNoAxesColumn, Check, Laptop, Lock, ReceiptText, ShieldCheck, Wifi, X } from 'lucide-react';
import { Dot, ON, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// FortiClient: una laptop fuera de la oficina llega a una puerta cerrada. Pasa tres revisiones, la puerta se abre y su
// conexión cifrada llega solo a la aplicación autorizada. Si una revisión falla, la puerta se cierra hasta corregirla.
// --f: avance del túnel · --open: puerta · --fail: revisión que dejó de cumplirse.
const TILE = 'relative grid size-[3.8em] flex-none place-items-center overflow-clip rounded-[1.1em] bg-background';
const NAME = 'text-[.8125em] leading-snug text-muted-foreground';
const MARK = 'absolute -right-[.4em] -top-[.4em] size-[1.45em] bg-secondary ring-[.2em] ring-card';
const LEAF = 'absolute inset-x-0 h-1/2 rounded-[.3em] bg-foreground';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={ShieldCheck} name={e.equipo} estados={e.estados} label={e.label}>
        <div className="grid grid-cols-[6em_minmax(0,1fr)_6em] gap-y-[1em] [@container_capitulo_(max-width:56rem)_and_(max-height:42rem)]:gap-y-[.4em]">
          <div className="grid content-start justify-items-center gap-[.5em] text-center">
            <span className="relative">
              <span className={TILE}><Laptop className="size-[1.8em] text-signal" strokeWidth={1.75} /></span>
              <Dot className={MARK}><Wifi className="size-[.85em]" strokeWidth={2.5} /></Dot>
            </span>
            <span className={NAME}>{e.red}</span>
          </div>
          {/* El túnel y, a la mitad, la puerta: dos hojas que se separan al abrir. */}
          <div className="relative h-[3.8em]">
            <i className="absolute inset-x-[-.6em] top-1/2 h-[1.5em] -translate-y-1/2 overflow-clip rounded-full bg-background">
              <i className="absolute inset-0 origin-left scale-x-(--f) bg-primary [--f:1]" data-part="tunnel" />
            </i>
            <Lock className="absolute left-[18%] top-1/2 size-[.85em] -translate-x-1/2 -translate-y-1/2 text-primary-foreground opacity-(--on) [--on:1]" strokeWidth={2.5} data-part="cipher" />
            <Lock className="absolute left-[82%] top-1/2 size-[.85em] -translate-x-1/2 -translate-y-1/2 text-primary-foreground opacity-(--on) [--on:1]" strokeWidth={2.5} data-part="cipher" />
            <i className="absolute inset-y-0 left-1/2 w-[.6em] -translate-x-1/2 [--open:1]" data-part="door">
              <i className={`${LEAF} top-0 origin-top scale-y-[calc(1-var(--open)*.6)]`} />
              <i className={`${LEAF} bottom-0 origin-bottom scale-y-[calc(1-var(--open)*.6)]`} />
            </i>
            <span className={`${NAME} absolute inset-x-0 top-full pt-[.6em] text-center`} translate="no">{e.puerta}</span>
          </div>
          <div className="grid content-start justify-items-center gap-[.5em] text-center [--on:1]" data-part="app">
            <span className={TILE}>
              <i className="absolute inset-0 bg-primary opacity-(--on)" />
              <ChartNoAxesColumn className="relative size-[1.6em] text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--subtle))]" strokeWidth={1.75} />
            </span>
            <span className={NAME}>{e.permitida}</span>
          </div>
          {/* Revisiones del equipo y, a la derecha, la aplicación que no le corresponde. */}
          <ul className="col-span-2 grid content-center gap-[.5em] pr-[1em] [@container_capitulo_(max-width:56rem)_and_(max-height:42rem)]:gap-[.3em]">
            {e.revisiones.map((x) => (
              <li className="flex items-center gap-[.6em] rounded-[.8em] bg-background px-[.7em] py-[.45em] leading-tight [@container_capitulo_(max-width:56rem)_and_(max-height:42rem)]:py-[.2em] [--fail:0] [--on:1]" data-part="check" key={x}>
                <Dot className="relative size-[1.4em] bg-secondary">
                  <i className="absolute inset-0 rounded-full bg-primary opacity-(--on)" />
                  <i className="absolute inset-0 rounded-full bg-foreground opacity-(--fail)" />
                  <Check className="absolute size-[.85em] text-primary-foreground opacity-(--on)" strokeWidth={3} />
                  <X className="absolute size-[.85em] text-background opacity-(--fail)" strokeWidth={3} />
                </Dot>
                {x}
              </li>
            ))}
          </ul>
          <div className="grid content-center justify-items-center gap-[.5em] text-center">
            <span className="relative">
              <span className={TILE}><ReceiptText className="size-[1.6em] text-subtle" strokeWidth={1.75} /></span>
              <Dot className={MARK}><Lock className="size-[.75em]" strokeWidth={2.5} /></Dot>
            </span>
            <span className={NAME}>{e.restringida}</span>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const [tunnel] = parts(root, 'tunnel');
  const [door] = parts(root, 'door');
  const [app] = parts(root, 'app');
  const checks = parts(root, 'check');
  const ciphers = parts(root, 'cipher');
  const to = status(root, tl);
  utils.set(tunnel, { '--f': 0 });
  utils.set(door, { '--open': 0 });
  utils.set([app, ...checks, ...ciphers], { '--on': 0 });
  const move = (el, name, from, end, a, b) => tl.add(el, { [name]: [from, end], duration: k(b - a), ease: 'inOut(2)' }, k(a));
  const off = { '--on': [1, 0], duration: 20 };

  move(tunnel, '--f', 0, 0.5, 0.06, 0.18);                                  // 1. intenta entrar y topa con la puerta
  to(1, 0.3);
  checks.forEach((c, i) => tl.add(c, ON, k(0.33 + i * 0.05)));              // 2. tres revisiones
  move(door, '--open', 0, 1, 0.54, 0.58);                                   // 3. se abre: conexión cifrada a su aplicación
  move(tunnel, '--f', 0.5, 1, 0.57, 0.63);
  tl.add(app, ON, k(0.63)).add(ciphers, ON, k(0.63));
  to(2, 0.63);
  tl.add(checks[1], { '--on': [1, 0], '--fail': [0, 1], duration: 20 }, k(0.76)) // 4. el antivirus se apaga: se cierra…
    .add(app, off, k(0.78)).add(ciphers, off, k(0.78));
  move(tunnel, '--f', 1, 0.5, 0.78, 0.81);
  move(door, '--open', 1, 0, 0.8, 0.82);
  to(3, 0.8);
  tl.add(checks[1], { '--fail': [1, 0], '--on': [0, 1], duration: 20 }, k(0.87)); //    …y se corrige: vuelve a abrir
  move(door, '--open', 0, 1, 0.885, 0.905);
  move(tunnel, '--f', 0.5, 1, 0.9, 0.92);
  tl.add(app, { ...ON, duration: 15 }, k(0.92)).add(ciphers, { ...ON, duration: 15 }, k(0.92));
  to(4, 0.92);
}

export default { View, build };
