import { utils } from 'animejs';
import { Cctv, CircleHelp, ClipboardCheck, DoorOpen, FingerprintPattern, Laptop, Smartphone, X } from 'lucide-react';
import { Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// ClearPass: cuatro equipos esperan de un lado del muro, que solo tiene una puerta. En la puerta se identifica a cada uno;
// tres la cruzan y terminan cada uno en su red. El desconocido llega, no pasa y regresa afuera; el intento queda registrado.
// --x (en % del ancho) y --y (en em): lugar de cada equipo.
const ICONS = [Laptop, Smartphone, Cctv, CircleHelp];
const H = 15.2;                             // alto del dibujo, en em
const queueY = (i) => 1.9 + i * 3.8;        // centro de cada renglón de la fila (4)
const roomY = (i) => 2.4 + i * 5.2;         // centro de cada red (3)
const QUEUE = 4;
const WALL = 45;
const ROOM = 59;
const GATE = 1.9;                           // media altura de la puerta
const WALL_BIT = 'absolute left-[45%] w-[.4em] -translate-x-1/2 rounded-full bg-subtle';
const CELL = 'col-start-1 row-start-1 truncate';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={DoorOpen} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="relative" style={{ height: `${H}em` }}>
          {e.equipos.map(([name, after], i) => (
            <span className={`absolute left-0 grid w-[40%] -translate-y-1/2 pl-[3.4em] leading-tight ${i < e.redes.length ? 'opacity-0' : ''}`} style={{ top: `${queueY(i)}em` }} data-part="who" key={name}>
              <b className="truncate text-[.9375em] font-semibold">{name}</b>
              <span className="grid text-[.8125em]">
                <span className={`${CELL} text-muted-foreground opacity-0`} data-part="before">{e.espera}</span>
                <span className={`${CELL} text-muted-foreground`} data-part="after">{after}</span>
              </span>
            </span>
          ))}

          <i className={`${WALL_BIT} top-0`} style={{ height: `${H / 2 - GATE}em` }} />
          <i className={`${WALL_BIT} bottom-0`} style={{ height: `${H / 2 - GATE}em` }} />
          <span className="absolute top-1/2 left-[45%] grid z-1 size-[3.2em] -translate-1/2 place-items-center rounded-full bg-card ring-2 ring-signal" data-part="gate">
            <FingerprintPattern className="size-[1.7em] text-signal" strokeWidth={1.75} />
          </span>

          {e.redes.map(([name, text], i) => (
            <span className="absolute right-0 left-[52%] flex h-[4.4em] -translate-y-1/2 items-center rounded-[1em] bg-background pr-[.6em] pl-[calc(7%+1.75em)] ring-1 ring-border" style={{ top: `${roomY(i)}em` }} data-part="room" key={name}>
              <span className="grid min-w-0 leading-tight"><b className="text-[.9375em] font-semibold">{name}</b><span className="text-[.8125em] text-muted-foreground">{text}</span></span>
            </span>
          ))}

          <span className="absolute top-[1em] left-0 grid w-[37%] gap-[.4em] rounded-[1em] bg-popover p-[.7em] leading-tight shadow-xl ring-1 ring-border" data-part="log">
            <ClipboardCheck className="size-[1.4em] text-signal" />
            <span className="grid gap-[.15em]"><b className="text-[.875em] font-semibold">{e.registro[0]}</b><span className="text-[.8125em] text-muted-foreground">{e.registro[1]}</span></span>
          </span>

          {ICONS.map((Icon, i) => {
            const known = i < e.redes.length;
            return (
              <span className="absolute z-1 top-[calc(var(--y)*1em)] left-[calc(var(--x)*1%)] -translate-1/2" style={known ? { '--x': ROOM, '--y': roomY(i) } : { '--x': QUEUE, '--y': queueY(i) }} data-part="device" key={i}>
                <Dot className={`size-[2.3em] ring-[.2em] ring-card ${known ? 'bg-primary text-primary-foreground' : 'bg-foreground text-background'}`}><Icon className="size-[1.2em]" /></Dot>
                {!known && <Dot className="absolute -top-[.45em] -left-[.45em] size-[1.25em] bg-secondary text-foreground ring-[.15em] ring-card"><X className="size-[.8em]" strokeWidth={3} data-part="no" /></Dot>}
              </span>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const devices = parts(root, 'device');
  const who = parts(root, 'who');
  const rooms = parts(root, 'room');
  const [gate] = parts(root, 'gate');
  const [log] = parts(root, 'log');
  const no = parts(root, 'no')[0].parentElement; // el círculo de la ✕
  const last = devices.length - 1;
  const to = status(root, tl);
  utils.set(devices, { '--x': QUEUE, '--y': (_, i) => queueY(i), opacity: 0, x: '-1.5em' });
  utils.set(who, { opacity: 0 });
  utils.set(parts(root, 'before'), { opacity: 1 });
  utils.set(parts(root, 'after'), { opacity: 0 });
  utils.set(rooms, { opacity: 0.4 });
  utils.set(log, { opacity: 0, y: 16 });
  utils.set(no, { opacity: 0, scale: 0.5 });

  // 1. llegan y esperan de este lado del muro
  devices.forEach((d, i) => tl
    .add(d, { opacity: [0, 1], x: ['-1.5em', '0em'], duration: 40 }, k(0.03 + i * 0.035))
    .add(who[i], { opacity: [0, 1], duration: 40 }, k(0.04 + i * 0.035)));
  // 2. la puerta identifica a cada uno
  to(1, 0.25);
  devices.forEach((_, i) => {
    const p = 0.27 + i * 0.045;
    tl.add(gate, { scale: [1, 1.14, 1], duration: 40, ease: 'inOut(2)' }, k(p))
      .add(parts(who[i], 'before'), { opacity: [1, 0], duration: 15 }, k(p + 0.01))
      .add(parts(who[i], 'after'), { opacity: [0, 1], duration: 15 }, k(p + 0.02));
  });
  // 3. los conocidos cruzan la puerta, cada uno a su red
  devices.slice(0, last).forEach((d, i) => {
    const p = 0.49 + i * 0.045;
    tl.add(d, { '--x': [QUEUE, WALL], '--y': [queueY(i), H / 2], duration: 50, ease: 'in(2)' }, k(p))
      .add(d, { '--x': [WALL, ROOM], '--y': [H / 2, roomY(i)], duration: 50, ease: 'out(2)' }, k(p + 0.05))
      .add(who[i], { opacity: [1, 0], duration: 25 }, k(p - 0.01))
      .add(rooms[i], { opacity: [0.4, 1], duration: 30 }, k(p + 0.08));
  });
  to(2, 0.6);
  // 4. el desconocido llega a la puerta, no pasa y regresa; queda el registro
  tl.add(devices[last], { '--x': [QUEUE, WALL - 9], '--y': [queueY(last), H / 2 + 1], duration: 50, ease: 'in(2)' }, k(0.75))
    .add(no, { opacity: [0, 1], scale: [0.5, 1], duration: 25, ease: 'out(3)' }, k(0.805))
    .add(devices[last], { '--x': [WALL - 9, QUEUE], '--y': [H / 2 + 1, queueY(last)], duration: 60 }, k(0.84))
    .add(log, { opacity: [0, 1], y: [16, 0], duration: 40 }, k(0.86));
  to(3, 0.82);
}

export default { View, build };
