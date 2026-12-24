import { utils } from 'animejs';
import { Check, HardDrive, MapPin, Monitor, Network, PanelsTopLeft, Server, TriangleAlert } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Prism: cuatro ventanas sueltas se acomodan en una sola consola. Sobre ellas pasa lo demás: un aviso con su lugar
// exacto, la actualización nodo por nodo y, al final, las tres sedes, que suman sus datos en las mismas ventanas.
// --on: encendido · --f: avance de una barra.
const ICONS = [Server, Monitor, HardDrive, Network];
// De dónde viene cada ventana, en em y grados: encimadas y chuecas, como herramientas abiertas a la vez.
const LOOSE = [[1.2, 2.6, -5], [-1.6, 4.4, 4], [2.2, 1.1, 5], [-0.8, 3.2, -4]];
const VMS = 14;
const WAVE = 'M0 14 L10 9 L20 12 L30 5 L40 10 L50 7 L60 13 L70 6 L80 9 L90 4 L100 8';
const CELL = 'col-start-1 row-start-1';

// La gráfica de cada ventana: nodos, servidores virtuales, espacio y tráfico.
const Graphic = ({ i }) => [
  <span className="flex h-full gap-[.3em]">{[0, 1, 2].map((n) => <i className="relative h-full flex-1 overflow-clip rounded-[.35em] bg-secondary" key={n}><i className="absolute inset-0 bg-signal opacity-(--on) [--on:1]" data-part="srv" /></i>)}</span>,
  <span className="grid h-full grid-cols-7 content-between justify-items-center">{Array.from({ length: VMS }, (_, n) => <i className="size-[.55em] rounded-[.18em] bg-signal" key={n} />)}</span>,
  <span className="flex h-full items-center"><i className="relative h-[.7em] w-full overflow-clip rounded-full bg-secondary"><i className="absolute inset-y-0 left-0 w-[61%] rounded-full bg-signal" /></i></span>,
  <svg className="size-full" viewBox="0 0 100 18" preserveAspectRatio="none" fill="none"><path className="stroke-signal" d={WAVE} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>,
][i];

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={PanelsTopLeft} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="grid grid-cols-2 gap-[.5em]">
          {e.ventanas.map(([name, one, all], i) => {
            const Icon = ICONS[i];
            return (
              <div className="relative rounded-[1em] bg-background p-[.75em] shadow-lg ring-1 ring-border" data-part="win" key={name}>
                {i === 2 && <i className="absolute inset-0 rounded-[1em] opacity-0 ring-2 ring-foreground" data-part="ring" />}
                <p className="flex items-center gap-[.45em] text-[.875em] font-medium leading-tight"><Icon className="size-[1.1em] flex-none text-subtle" /><span className="truncate">{name}</span></p>
                <div className="my-[.6em] h-[1.5em]"><Graphic i={i} /></div>
                <p className="grid text-[.8125em] leading-none tabular-nums text-muted-foreground">
                  {one !== all && <span className={`${CELL} opacity-0`} data-part="one">{one}</span>}
                  <span className={CELL} data-part={one === all ? undefined : 'all'}>{all}</span>
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-[.5em] grid" data-part="bottom">
          <div className={`${CELL} flex items-center gap-[.8em] rounded-[1em] bg-background p-[.8em] opacity-0`} data-part="alert">
            <Dot className="size-[2em] bg-foreground text-background"><TriangleAlert className="size-[1em]" /></Dot>
            <span className="grid gap-[.2em] leading-tight"><b className="font-semibold">{e.aviso.titulo}</b><span className="text-[.8125em] text-muted-foreground">{e.aviso.detalle}</span></span>
          </div>
          <ul className={`${CELL} grid grid-cols-3 items-center gap-[.8em] rounded-[1em] bg-background p-[.8em] opacity-0`} data-part="update">
            {e.actualizacion.map((name) => (
              <li className="grid gap-[.55em] text-[.875em] font-medium leading-none" key={name}>
                <span className="flex items-center justify-between">{name}<Check className="size-[1em] text-signal" strokeWidth={3} data-part="done" /></span>
                <i className="relative h-[.45em] overflow-clip rounded-full bg-secondary"><i className="absolute inset-0 origin-left scale-x-(--f) rounded-full bg-primary [--f:1]" data-part="bar" /></i>
              </li>
            ))}
          </ul>
          <ul className={`${CELL} grid grid-cols-3 gap-[.5em]`} data-part="sites">
            {e.sedes.map((name) => (
              <li className="grid content-center gap-[.35em] rounded-[1em] bg-background px-[.7em] py-[.6em] leading-tight" data-part="site" key={name}>
                <span className="flex items-center gap-[.35em] text-[.8125em] font-medium"><MapPin className="size-[1.1em] flex-none text-signal" />{name}</span>
                <span className="text-[.8125em] text-muted-foreground">{e.bien}</span>
              </li>
            ))}
          </ul>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const wins = parts(root, 'win');
  const servers = parts(root, 'srv');
  const bars = parts(root, 'bar');
  const done = parts(root, 'done');
  const sites = parts(root, 'site');
  const [ring] = parts(root, 'ring');
  const [alert] = parts(root, 'alert');
  const [update] = parts(root, 'update');
  const to = status(root, tl);
  const show = (el, p) => tl.add(el, { opacity: [0, 1], y: [12, 0], duration: 30 }, k(p));
  const hide = (el, p) => tl.add(el, { opacity: [1, 0], duration: 20 }, k(p));
  wins.forEach((w, i) => { const [x, y, r] = LOOSE[i]; utils.set(w, { x: `${x}em`, y: `${y}em`, rotate: r }); });
  utils.set([ring, alert, update, ...done, ...sites], { opacity: 0 });
  utils.set(bars, { '--f': 0 });
  utils.set(parts(root, 'one'), { opacity: 1 });
  utils.set(parts(root, 'all'), { opacity: 0 });

  // 1. las ventanas sueltas se acomodan
  wins.forEach((w, i) => { const [x, y, r] = LOOSE[i]; tl.add(w, { x: [`${x}em`, '0em'], y: [`${y}em`, '0em'], rotate: [r, 0], duration: 90, ease: 'inOut(3)' }, k(0.06 + i * 0.015)); });
  to(1, 0.18);
  // 2. un aviso: qué pasa y dónde
  tl.add(ring, { opacity: [0, 1], duration: 30 }, k(0.28));
  show(alert, 0.31);
  to(2, 0.3);
  // 3. se actualiza un nodo a la vez; los servidores virtuales siguen en marcha
  hide(alert, 0.47); hide(ring, 0.47);
  show(update, 0.5);
  to(3, 0.5);
  bars.forEach((b, i) => {
    const at = 0.52 + i * 0.055;
    tl.add(servers[i], { '--on': [1, 0.2], duration: 12 }, k(at))
      .add(b, { '--f': [0, 1], duration: 45, ease: 'linear' }, k(at))
      .add(servers[i], ON, k(at + 0.04))
      .add(done[i], { opacity: [0, 1], scale: [0.5, 1], duration: 15 }, k(at + 0.045));
  });
  to(4, 0.69);
  // 4. las demás sedes entran a la misma consola y sus datos se suman
  hide(update, 0.74);
  sites.forEach((s, i) => show(s, 0.76 + i * 0.02));
  tl.add(parts(root, 'one'), { opacity: [1, 0], duration: 20 }, k(0.8)).add(parts(root, 'all'), { opacity: [0, 1], duration: 20 }, k(0.81));
  to(5, 0.8);
}

export default { View, build };
