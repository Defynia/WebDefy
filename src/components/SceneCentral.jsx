import { utils } from 'animejs';
import { Check, CloudCog, EthernetPort, Globe, Laptop, Lightbulb, MapPin, UserX, Wifi, X } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Aruba Central: tres sedes con sus equipos (un switch y sus puntos de acceso) se registran en la consola. En una, varias
// personas se quedan sin conexión; se sigue el camino de esa conexión, etapa por etapa, hasta la que falla y luego hasta internet.
// --on: encendido · --fail: sin conexión · --f: avance de la línea del camino.
const DEVICES = 8; // por sede; el primero es el switch
const BAD = 1;     // la sede que falla
const DOWN = [2, 3, 6, 7]; // sus puntos de acceso con personas sin conexión
const STOPS = [Laptop, Wifi, EthernetPort, MapPin, Globe];
const NOTICES = [UserX, Lightbulb, Check];
const CELL = 'col-start-1 row-start-1';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={CloudCog} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="grid grid-cols-3 gap-[.5em]">
          {e.sedes.map((name, s) => (
            <div className="relative grid gap-[.55em] rounded-[1em] bg-background p-[.7em]" data-part="site" key={name}>
              {s === BAD && <i className="absolute inset-0 rounded-[1em] opacity-0 ring-2 ring-foreground" data-part="ring" />}
              <span className="truncate text-[.875em] font-medium leading-tight">{name}</span>
              <span className="grid grid-cols-4 gap-[.35em]">
                {Array.from({ length: DEVICES }, (_, i) => {
                  const Icon = i ? Wifi : EthernetPort;
                  const down = s === BAD && DOWN.includes(i);
                  return (
                    <span className="relative grid aspect-square place-items-center rounded-[.4em] bg-secondary text-subtle [--fail:0] [--on:1]" data-part={down ? 'down' : 'device'} key={i}>
                      <i className="absolute inset-0 rounded-[.4em] bg-primary opacity-(--on)" />
                      {down && <i className="absolute inset-0 rounded-[.4em] bg-foreground opacity-(--fail)" />}
                      <Icon className="relative size-[62%] text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--subtle))] opacity-[calc(1-var(--fail))]" strokeWidth={2} />
                      {down && <X className="absolute size-[62%] text-background opacity-(--fail)" strokeWidth={3} />}
                    </span>
                  );
                })}
              </span>
            </div>
          ))}
        </div>

        {/* El camino de la conexión: la línea pasa por el centro de las cinco etapas (10 % a 90 % del ancho). */}
        <div className="relative mt-[1.1em] grid grid-cols-5" data-part="path">
          <i className="absolute inset-x-[10%] top-[1.2em] h-[.25em] -translate-y-1/2 rounded-full bg-background">
            <i className="absolute inset-0 origin-left scale-x-(--f) rounded-full bg-primary [--f:1]" data-part="line" />
          </i>
          {e.camino.map((name, i) => {
            const Icon = STOPS[i];
            return (
              <span className="relative grid justify-items-center gap-[.4em] text-center" key={name}>
                <span className="relative grid size-[2.4em] place-items-center rounded-full bg-background text-subtle ring-[.25em] ring-card [--on:1]" data-part="stop">
                  <i className="absolute inset-0 rounded-full bg-primary opacity-(--on)" />
                  <Icon className="relative size-[1.15em] text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--subtle))]" />
                  {i === e.falla && <i className="absolute inset-0 grid place-items-center rounded-full bg-foreground text-background opacity-0" data-part="fault"><X className="size-[1.2em]" strokeWidth={3} /></i>}
                </span>
                <span className="text-[.8125em] leading-tight text-muted-foreground">{name}</span>
              </span>
            );
          })}
        </div>

        <div className="mt-[.9em] grid rounded-[1.1em] bg-popover p-[.8em] shadow-xl ring-1 ring-border" data-part="card">
          {e.avisos.map(([title, text], i) => {
            const Icon = NOTICES[i];
            return (
              <span className={`${CELL} flex items-center gap-[.7em] leading-tight ${i < 2 ? 'opacity-0' : ''}`} data-part="notice" key={title}>
                <Dot className={`size-[1.9em] ${i ? 'bg-primary text-primary-foreground' : 'bg-foreground text-background'}`}><Icon className="size-[1.05em]" strokeWidth={2.25} /></Dot>
                <span className="grid gap-[.1em]"><b className="font-semibold">{title}</b><span className="text-[.8125em] text-muted-foreground">{text}</span></span>
              </span>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const sites = parts(root, 'site');
  const down = parts(root, 'down');
  const stops = parts(root, 'stop');
  const notices = parts(root, 'notice');
  const [ring] = parts(root, 'ring');
  const [path] = parts(root, 'path');
  const [line] = parts(root, 'line');
  const [fault] = parts(root, 'fault');
  const [card] = parts(root, 'card');
  const to = status(root, tl);
  const others = sites.filter((_, i) => i !== BAD);
  const swap = (n, p) => tl.add(notices[n - 1], { opacity: [1, 0], duration: 20 }, k(p)).add(notices[n], { opacity: [0, 1], duration: 20 }, k(p + 0.015));
  utils.set([...parts(root, 'device'), ...down, ...stops], { '--on': 0 });
  utils.set(down, { '--fail': 0 });
  utils.set(line, { '--f': 0 });
  utils.set(path, { opacity: 0.35 });
  utils.set(card, { opacity: 0, y: 16 });
  utils.set(notices, { opacity: (_, i) => (i ? 0 : 1) });
  utils.set([ring, fault], { opacity: 0 });

  // 1. los equipos de cada sede se registran en la consola
  sites.forEach((site, s) => [...site.querySelectorAll('[data-part="device"],[data-part="down"]')]
    .forEach((d, i) => tl.add(d, ON, k(0.03 + s * 0.045 + i * 0.012))));
  to(1, 0.21);
  // 2. en una sede hay personas sin conexión
  down.forEach((d, i) => tl.add(d, { '--fail': [0, 1], duration: 25 }, k(0.28 + i * 0.015)));
  tl.add(ring, { opacity: [0, 1], duration: 30 }, k(0.32))
    .add(others, { opacity: [1, 0.45], duration: 40 }, k(0.32))
    .add(card, { opacity: [0, 1], y: [16, 0], duration: 40 }, k(0.34));
  to(2, 0.3);
  // 3. se revisa el camino de la conexión, etapa por etapa, hasta la que falla
  tl.add(path, { opacity: [0.35, 1], duration: 30 }, k(0.48))
    .add(line, { '--f': [0, 0.75], duration: 80, ease: 'linear' }, k(0.5));
  stops.slice(0, 3).forEach((s, i) => tl.add(s, ON, k(0.5 + i * 0.027)));
  tl.add(fault, { opacity: [0, 1], scale: [0.6, 1], duration: 30, ease: 'out(3)' }, k(0.58));
  swap(1, 0.6);
  to(3, 0.6);
  // 4. se corrige y la conexión llega a internet
  tl.add(fault, { opacity: [1, 0], duration: 25 }, k(0.86))
    .add(stops[3], ON, k(0.86))
    .add(line, { '--f': [0.75, 1], duration: 30, ease: 'linear' }, k(0.87))
    .add(stops[4], ON, k(0.895));
  down.forEach((d, i) => tl.add(d, { '--fail': [1, 0], duration: 25 }, k(0.89 + i * 0.01)));
  tl.add(ring, { opacity: [1, 0], duration: 30 }, k(0.92)).add(others, { opacity: [0.45, 1], duration: 40 }, k(0.92));
  swap(2, 0.9);
  to(4, 0.92);
}

export default { View, build };
