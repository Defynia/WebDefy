import { utils } from 'animejs';
import { Check, Clock, Files, Laptop, LaptopMinimal, Wifi, WifiOff, X } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Veeam Agent: el viaje de una laptop por cuatro lugares. Donde hay conexión, su copia baja al respaldo; en el hotel no la
// hay: la copia viaja con ella y se envía desde el aeropuerto. Ahí se pierde y el contenido llega a otro equipo.
// Cuatro columnas: cada copia queda debajo del lugar donde se hizo y el equipo nuevo, debajo del último.
// --x y --y: lugar de la laptop (% del ancho y em) · --f: avance de una línea · --on: encendido.
const X_AT = [12.5, 37.5, 62.5, 87.5];
const Y_AT = [4.7, 3.2, 4.7, 3.2]; // centro de cada lugar, en em
const MAP = 7.6;                   // alto del mapa, en em
const NAME = 'text-[.8125em] leading-tight text-muted-foreground';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={LaptopMinimal} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="relative h-[7.6em]">
          <svg className="absolute inset-0 size-full" viewBox={`0 0 100 ${MAP}`} preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d={`M${X_AT.map((x, i) => `${x} ${Y_AT[i]}`).join(' L')}`} className="stroke-subtle" strokeWidth="1.5" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
            <path d={`M${X_AT[3]} ${Y_AT[3]} L${X_AT[2]} ${MAP}`} className="stroke-primary" strokeWidth="3" vectorEffect="non-scaling-stroke" data-part="late" />
          </svg>
          {e.lugares.map((name, i) => {
            const Icon = i === 2 ? WifiOff : Wifi;
            return (
              <div className="absolute w-1/4 -translate-x-1/2 text-center" style={{ left: `${X_AT[i]}%`, top: `${Y_AT[i] - 1.5}em` }} key={name}>
                <span className={`${NAME} absolute inset-x-0 bottom-full flex items-center justify-center gap-[.35em] pb-[.5em]`}><Icon className={`size-[1.1em] flex-none ${i === 2 ? '' : 'text-signal'}`} strokeWidth={2.25} />{name}</span>
                <i className="mx-auto block size-[3em] rounded-full bg-background" />
              </div>
            );
          })}
          {/* Bajada de las copias de la oficina y la casa. La del hotel sale después, desde el aeropuerto (línea «late»). */}
          {[0, 1].map((i) => (
            <i className="absolute w-[.25em] -translate-x-1/2 rounded-full bg-background" style={{ left: `${X_AT[i]}%`, top: `${Y_AT[i] + 1.75}em`, bottom: '.1em' }} key={i}>
              <i className="absolute inset-0 origin-top scale-y-(--f) rounded-full bg-primary [--f:1]" data-part="drop" />
            </i>
          ))}
          <Dot className="absolute left-[calc(var(--x)*1%)] top-[calc(var(--y)*1em)] z-1 -translate-1/2 bg-primary text-primary-foreground opacity-0 [--x:62.5] [--y:9.3]"><Files className="size-[.85em]" strokeWidth={2.5} data-part="parcel" /></Dot>
          <div className="absolute left-[calc(var(--x)*1%)] top-[calc(var(--y)*1em)] z-1 -translate-1/2 [--x:87.5] [--y:3.2]" data-part="laptop">
            <span className="grid size-[3em] place-items-center rounded-full bg-foreground text-background opacity-35" data-part="body"><Laptop className="size-[1.6em]" strokeWidth={1.75} /></span>
            <Dot className="absolute -right-[.5em] -top-[.4em] size-[1.5em] bg-primary text-primary-foreground opacity-0 ring-[.2em] ring-card"><Clock className="size-[.9em]" strokeWidth={2.5} data-part="wait" /></Dot>
            <Dot className="absolute -right-[.5em] -top-[.4em] size-[1.5em] bg-foreground text-background ring-[.2em] ring-card"><X className="size-[.85em]" strokeWidth={3} data-part="lost" /></Dot>
          </div>
        </div>

        <div className="relative grid grid-cols-4">
          {/* El contenido viaja de las copias al equipo nuevo. */}
          <i className="absolute left-[12.5%] right-[12.5%] top-[1.6em] h-[.3em] rounded-full bg-background"><i className="absolute inset-0 origin-left scale-x-(--f) rounded-full bg-primary [--f:1]" data-part="send" /></i>
          {e.copias.map((name, i) => (
            <div className="relative grid justify-items-center gap-[.45em] text-center [--on:1]" data-part={i < 3 ? 'copy' : 'new'} key={name}>
              <span className="relative">
                <span className={`relative grid size-[3.5em] place-items-center overflow-clip rounded-[1em] bg-background ${i < 3 ? '' : 'ring-[.15em] ring-border'}`}>
                  <i className="absolute inset-0 bg-primary opacity-(--on)" />
                  {i < 3 ? <Files className="relative size-[1.5em] text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--subtle))]" strokeWidth={1.75} />
                    : <Laptop className="relative size-[1.7em] text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--subtle))]" strokeWidth={1.75} />}
                </span>
                {i === 3 && <Dot className="absolute -right-[.5em] -top-[.4em] size-[1.5em] bg-foreground text-background ring-[.2em] ring-card"><Check className="size-[.85em]" strokeWidth={3} data-part="ok" /></Dot>}
              </span>
              <span className={NAME}>{name}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const [laptop] = parts(root, 'laptop');
  const [body] = parts(root, 'body');
  const [send] = parts(root, 'send');
  const [fresh] = parts(root, 'new');
  const [late] = parts(root, 'late');
  const drops = parts(root, 'drop');
  const copies = parts(root, 'copy');
  // Las marcas se animan por su círculo, que es el padre del ícono.
  const mark = (name) => parts(root, name)[0].parentElement;
  const pop = { opacity: [0, 1], scale: [0.5, 1], duration: 30, ease: 'out(3)' };
  const to = status(root, tl);
  utils.set(laptop, { '--x': X_AT[0], '--y': Y_AT[0] });
  utils.set(body, { opacity: 1 });
  utils.set([...drops, send], { '--f': 0 });
  utils.set([...copies, fresh], { '--on': 0 });
  utils.set(late, { opacity: 0 });
  utils.set(mark('parcel'), { '--x': X_AT[3], '--y': Y_AT[3] });
  utils.set([mark('wait'), mark('lost'), mark('ok')], { opacity: 0, scale: 0.5 });
  const go = (i, p) => tl.add(laptop, { '--x': [X_AT[i - 1], X_AT[i]], '--y': [Y_AT[i - 1], Y_AT[i]], duration: 70, ease: 'inOut(2)' }, k(p));
  const save = (i, p) => tl.add(drops[i], { '--f': [0, 1], duration: 40 }, k(p)).add(copies[i], ON, k(p + 0.03));

  save(0, 0.05);                                       // 1. respalda en la oficina y en casa
  go(1, 0.11);
  save(1, 0.19);
  go(2, 0.27);                                         // 2. en el hotel no hay conexión: la copia espera en la laptop
  to(1, 0.33);
  tl.add(mark('wait'), pop, k(0.36));
  go(3, 0.49);                                         // 3. al volver la conexión se envía
  tl.add(mark('wait'), { opacity: [1, 0], duration: 20 }, k(0.57))
    .add(late, { opacity: [0, 1], duration: 30 }, k(0.57))
    .add(mark('parcel'), { opacity: [0, 1], duration: 15 }, k(0.57))
    .add(mark('parcel'), { '--x': [X_AT[3], X_AT[2]], '--y': [Y_AT[3], MAP + 1.7], duration: 70, ease: 'inOut(2)' }, k(0.58))
    .add(copies[2], ON, k(0.64))
    .add(mark('parcel'), { opacity: [1, 0], duration: 15 }, k(0.65));
  to(2, 0.57);
  tl.add(body, { opacity: [1, 0.35], duration: 30 }, k(0.74)) // 4. la laptop se pierde…
    .add(mark('lost'), pop, k(0.74));
  to(3, 0.74);
  tl.add(send, { '--f': [0, 1], duration: 70, ease: 'inOut(2)' }, k(0.79)) // …y su contenido llega a otra
    .add(fresh, ON, k(0.85))
    .add(mark('ok'), pop, k(0.87));
  to(4, 0.87);
}

export default { View, build };
