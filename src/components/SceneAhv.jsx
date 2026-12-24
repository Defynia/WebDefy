import { utils } from 'animejs';
import { AppWindow, HardDrive, Layers, Server, Wrench, X } from 'lucide-react';
import { Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// AHV: tres nodos con dos servidores virtuales cada uno. El nodo 2 se vacía para darle mantenimiento (los suyos viajan
// encendidos), el nodo 3 falla (los suyos se apagan y arrancan en otro) y al final la carga se reparte de nuevo.
// --c, --r: columna (nodo) y renglón de cada servidor virtual · --hot: en movimiento o recién reiniciado · --load: carga del nodo.
const GAP = 0.5;   // separación entre nodos, en em
const HEAD = 2.7;  // alto del encabezado del nodo
const SLOT = 2.35; // alto de un lugar (2) más su separación
const SLOTS = [0, 1, 2];
const LOAD = { 0: 0.04, 2: 0.6, 3: 0.92 }; // según cuántos servidores tenga
const home = (i) => [Math.floor(i / 2), i % 2];

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={Layers} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="relative grid grid-cols-3" style={{ gap: `${GAP}em` }}>
          {e.nodos.map((name) => (
            <div className="rounded-[1.1em] bg-background px-[.4em] pb-[.7em]" data-part="node" key={name}>
              <p className="flex items-center gap-[.45em] px-[.2em] font-semibold leading-none" style={{ height: `${HEAD}em` }}>
                <Server className="size-[1.1em] flex-none text-subtle" /><span className="mr-auto text-[.9375em]">{name}</span>
              </p>
              {SLOTS.map((r) => <i className="mb-[.35em] block h-[2em] rounded-[.7em] border border-dashed border-input opacity-50" key={r} />)}
              <p className="mt-[.6em] flex items-center gap-[.5em] px-[.2em] text-[.8125em] leading-none text-muted-foreground">
                {e.carga}
                <i className="relative h-[.4em] flex-1 overflow-clip rounded-full bg-secondary"><i className="absolute inset-0 origin-left scale-x-(--load) rounded-full bg-signal" style={{ '--load': LOAD[2] }} data-part="load" /></i>
              </p>
            </div>
          ))}
          {/* Marcas del nodo 2 (mantenimiento) y del nodo 3 (falla). */}
          {[Wrench, X].map((Icon, i) => (
            <span className="absolute top-[.6em] opacity-0" style={{ right: i ? '.5em' : `calc((100% + ${GAP}em) / 3 + .5em)` }} data-part="mark" key={i}>
              <Dot className="bg-foreground text-background"><Icon className="size-[.8em]" strokeWidth={2.75} /></Dot>
            </span>
          ))}
          {e.maquinas.map((name, i) => (
            <span
              className="absolute z-1 flex h-[2em] items-center gap-[.45em] overflow-clip rounded-[.7em] bg-secondary px-[.55em] font-medium leading-none [--hot:0]"
              style={{ '--c': home(i)[0], '--r': home(i)[1], width: `calc((100% - ${GAP * 2}em) / 3 - .8em)`, left: `calc(var(--c) * (100% + ${GAP}em) / 3 + .4em)`, top: `calc(${HEAD}em + var(--r) * ${SLOT}em)` }}
              data-part="vm" key={name}
            >
              <i className="absolute inset-0 bg-primary opacity-(--hot)" />
              <AppWindow className="relative size-[1em] flex-none text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--hot)*100%),var(--signal))]" />
              <span className="relative truncate text-[.875em] leading-tight text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--hot)*100%),var(--foreground))]">{name}</span>
            </span>
          ))}
        </div>
        <p className="mt-[.5em] flex items-center justify-center gap-[.5em] rounded-[.9em] bg-background px-[.6em] py-[.6em] text-[.875em] leading-tight text-muted-foreground"><HardDrive className="size-[1.1em] flex-none text-signal" />{e.datos}</p>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const vms = parts(root, 'vm');
  const nodes = parts(root, 'node');
  const loads = parts(root, 'load');
  const [wrench, fail] = parts(root, 'mark');
  const to = status(root, tl);
  // El lugar también se fija aquí: al volver a montar la escena, anime.js borra el que puso React.
  vms.forEach((v, i) => utils.set(v, { opacity: 0, scale: 0.8, '--hot': 0, '--c': home(i)[0], '--r': home(i)[1] }));
  utils.set(loads, { '--load': LOAD[0] });
  utils.set([wrench, fail], { opacity: 0, scale: 0.5 });
  const load = (n, a, b, p) => tl.add(loads[n], { '--load': [LOAD[a], LOAD[b]], duration: 40 }, k(p));
  const mark = (el, a, b) => tl.add(el, { opacity: [0, 1], scale: [0.5, 1], duration: 25, ease: 'out(3)' }, k(a)).add(el, { opacity: [1, 0], scale: [1, 0.5], duration: 25 }, k(b));
  // Migración en vivo: se desliza encendido, por el renglón libre de abajo, para no pasar encima de los demás.
  const move = (i, [c0, r0], [c1, r1], p) => tl
    .add(vms[i], { '--hot': [0, 1], duration: 15 }, k(p))
    .add(vms[i], { '--c': [c0, c1], duration: 35, ease: 'inOut(2)' }, k(r1 > r0 ? p + 0.025 : p))
    .add(vms[i], { '--r': [r0, r1], duration: 25, ease: 'inOut(2)' }, k(r1 > r0 ? p : p + 0.035))
    .add(vms[i], { '--hot': [1, 0], duration: 20 }, k(p + 0.06));

  // 1. se crean los servidores virtuales y cada nodo toma su carga
  vms.forEach((v, i) => tl.add(v, { opacity: [0, 1], scale: [0.8, 1], duration: 25, ease: 'out(3)' }, k(0.04 + i * 0.02)));
  loads.forEach((_, n) => load(n, 0, 2, 0.05 + n * 0.04));
  // 2. el nodo 2 se vacía, recibe mantenimiento y sus servidores regresan
  to(1, 0.24);
  move(3, [1, 1], [2, 2], 0.245);
  move(2, [1, 0], [0, 2], 0.285);
  load(2, 2, 3, 0.29); load(1, 2, 0, 0.3); load(0, 2, 3, 0.33);
  mark(wrench, 0.35, 0.405);
  tl.add(nodes[1], { opacity: [1, 0.5], duration: 20 }, k(0.35)).add(nodes[1], { opacity: [0.5, 1], duration: 20 }, k(0.405));
  move(2, [0, 2], [1, 0], 0.41);
  move(3, [2, 2], [1, 1], 0.44);
  load(0, 3, 2, 0.42); load(1, 0, 2, 0.44); load(2, 3, 2, 0.45);
  // 3. falla el nodo 3: los suyos se apagan ahí y arrancan en los nodos 1 y 2
  to(2, 0.53);
  tl.add(nodes[2], { opacity: [1, 0.4], duration: 20 }, k(0.53)).add(loads[2], { '--load': [LOAD[2], LOAD[0]], duration: 20 }, k(0.53));
  tl.add(fail, { opacity: [0, 1], scale: [0.5, 1], duration: 25, ease: 'out(3)' }, k(0.53));
  [[4, 1], [5, 0]].forEach(([i, n]) => {
    const at = 0.6 + (1 - n) * 0.03;
    tl.add(vms[i], { opacity: [1, 0.3], duration: 20 }, k(0.53))
      .add(vms[i], { opacity: [0.3, 0], duration: 15 }, k(at - 0.02))
      .add(vms[i], { '--c': [2, n], '--r': [home(i)[1], 2], '--hot': [0, 1], duration: 1 }, k(at))
      .add(vms[i], { opacity: [0, 1], scale: [0.8, 1], duration: 30, ease: 'out(3)' }, k(at + 0.005))
      .add(vms[i], { '--hot': [1, 0], duration: 20 }, k(at + 0.06));
    load(n, 2, 3, at);
  });
  to(3, 0.67);
  // 4. el nodo 3 regresa y la carga se reparte
  tl.add(fail, { opacity: [1, 0], scale: [1, 0.5], duration: 20 }, k(0.78)).add(nodes[2], { opacity: [0.4, 1], duration: 30 }, k(0.78));
  move(4, [1, 2], [2, 0], 0.81);
  move(5, [0, 2], [2, 1], 0.85);
  load(1, 3, 2, 0.83); load(2, 0, 2, 0.85); load(0, 3, 2, 0.87);
  to(4, 0.91);
}

export default { View, build };
