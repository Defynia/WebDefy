import { utils } from 'animejs';
import { Archive, Database, FileText, FolderOpen, Layers, Plus } from 'lucide-react';
import { ON, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Unified Storage: tres equipos separados, cada uno con su tipo de dato (cuadro = bloque, hoja = archivo, círculo = objeto).
// Se quitan las paredes, los datos se acomodan y el espacio libre queda junto; al final un nodo agrega un renglón.
// El dibujo es una cuadrícula de 12 × 4: --f lleva cada dato de su equipo (0) al espacio común (1) · --on: su uso ya está conectado.
const USE_ICONS = [Database, FolderOpen, Archive];
const FULL = [12, 4, 7]; // datos en cada equipo, de 12 lugares: el primero está lleno
// Lugar de cada dato [columna, renglón] en el espacio común: los bloques no se mueven, los demás se recorren hacia ellos.
const HOME = [
  Array.from({ length: 12 }, (_, i) => [i % 4, 2 - Math.floor(i / 4)]),
  [[4, 2], [5, 2], [4, 1], [4, 0]],
  [[6, 2], [7, 2], [5, 0], [6, 0], [5, 1], [6, 1], [7, 1]],
];
const CELLS = FULL.flatMap((n, type) => Array.from({ length: n }, (_, i) => ({
  type,
  // En su equipo se llenan de abajo hacia arriba, un poco juntos para no tocar la pared.
  from: [type * 4 + 1.5 + ((i % 4) - 1.5) * 0.88, 1 + (1 - Math.floor(i / 4)) * 0.92],
  to: HOME[type][i],
})));
const EXTRA = [0, 0, 1, 1, 2, 2]; // lo que cada uso guarda ya con el nodo nuevo, en el renglón de abajo
const SHAPES = [
  <i className="size-[66%] rounded-[.35em] bg-current" />,
  <FileText className="size-[80%]" strokeWidth={1.9} />,
  <i className="size-[66%] rounded-full border-[.3em] border-current" />,
];
const CELL = 'absolute grid h-1/4 w-1/12 place-items-center text-[color:color-mix(in_srgb,var(--signal)_calc(var(--on)*100%),var(--subtle))] [--on:1]';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={Layers} name={e.titulo} estados={e.estados} label={e.label}>
        <ul className="grid grid-cols-3">
          {e.usos.map(([name, before, after], i) => {
            const Icon = USE_ICONS[i];
            return (
              <li className="grid justify-items-center text-center leading-tight [--f:1] [--on:1]" data-part="use" key={name}>
                <span className="relative grid size-[2.8em] place-items-center overflow-clip rounded-[.9em] bg-background">
                  <i className="absolute inset-0 bg-primary opacity-(--on)" />
                  <Icon className="relative size-[1.3em] text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--subtle))]" strokeWidth={1.75} />
                </span>
                <span className="mt-[.45em] font-semibold">{name}</span>
                <span className="grid text-[.8125em]">
                  <span className="col-start-1 row-start-1 text-muted-foreground opacity-0" data-part="before">{before}</span>
                  <span className="col-start-1 row-start-1 text-muted-foreground" data-part="after">{after}</span>
                </span>
                <span className="relative mt-[.45em] h-[1.3em] w-[.22em] bg-background"><i className="absolute inset-0 origin-top scale-y-(--f) bg-primary" /></span>
              </li>
            );
          })}
        </ul>
        <div className="relative aspect-[12/4] [--n:1]" data-part="pool">
          {/* El renglón del nodo nuevo, todavía sin conectar. */}
          <span className="absolute inset-x-0 bottom-0 flex h-[calc(25%-.4em)] items-center justify-center gap-[.4em] rounded-[.8em] border-2 border-dashed border-input text-[.875em] font-medium text-muted-foreground opacity-0" data-part="slot"><Plus className="size-[1.1em]" />{e.nodo}</span>
          {FULL.map((_, i) => <i className="absolute top-0 h-3/4 w-[calc(100%/3-.7em)] rounded-[.9em] bg-background opacity-0" style={{ left: `calc(${i} * 100% / 3 + .35em)` }} data-part="silo" key={i} />)}
          <i className="absolute inset-x-0 top-0 h-[calc((75+var(--n)*25)*1%)] rounded-[.9em] bg-background" data-part="shared" />
          <span className="absolute left-2/3 top-0 grid h-[calc((75+var(--n)*25)*1%)] w-1/3 place-items-center px-[.4em] text-center text-[.875em] font-medium leading-tight text-muted-foreground" data-part="free">{e.libre}</span>
          {CELLS.map(({ type, from, to }, i) => (
            <span
              className={`${CELL} left-[calc((var(--x0)*(1-var(--f))+var(--x1)*var(--f))*100%/12)] top-[calc((var(--y0)*(1-var(--f))+var(--y1)*var(--f))*25%)] [--f:1]`}
              style={{ '--x0': from[0], '--y0': from[1], '--x1': to[0], '--y1': to[1] }} data-part="cell" data-type={type} key={i}
            >{SHAPES[type]}</span>
          ))}
          {EXTRA.map((type, i) => <span className={`${CELL} top-3/4`} style={{ left: `${(i * 100) / 12}%` }} data-part="extra" key={i}>{SHAPES[type]}</span>)}
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const uses = parts(root, 'use');
  const cells = parts(root, 'cell');
  const extra = parts(root, 'extra');
  const silos = parts(root, 'silo');
  const [pool] = parts(root, 'pool');
  const [shared] = parts(root, 'shared');
  const [slot] = parts(root, 'slot');
  const [free] = parts(root, 'free');
  const to = status(root, tl);
  utils.set(uses, { '--f': 0, '--on': 0 });
  utils.set(parts(root, 'before'), { opacity: 1 });
  utils.set(parts(root, 'after'), { opacity: 0 });
  utils.set(cells, { '--f': 0, '--on': 0, opacity: 0 });
  utils.set(extra, { opacity: 0, scale: 0.5 });
  utils.set(silos, { opacity: 1 });
  utils.set([shared, slot, free], { opacity: 0 });
  utils.set(pool, { '--n': 0 });

  // 1. cada equipo guarda lo suyo; el primero se llena
  cells.forEach((c, i) => tl.add(c, { opacity: [0, 1], duration: 20 }, k(0.03 + (i < 12 ? i : i < 16 ? i - 12 : i - 16) * 0.011)));
  // 2. desaparecen las paredes y todo se acomoda en un solo espacio
  tl.add(silos, { opacity: [1, 0], duration: 40 }, k(0.31)).add(shared, { opacity: [0, 1], duration: 40 }, k(0.28));
  cells.forEach((c, i) => tl.add(c, { '--f': [0, 1], duration: 80, ease: 'inOut(2)' }, k(0.32 + i * 0.002)));
  tl.add(parts(root, 'before'), { opacity: [1, 0], duration: 20 }, k(0.3)).add(free, { opacity: [0, 1], duration: 30 }, k(0.44));
  to(1, 0.36);
  // 3. cada uso se conecta con su formato y sus datos se encienden
  uses.forEach((u, i) => {
    const at = 0.53 + i * 0.06;
    tl.add(u, { '--on': [0, 1], duration: 25 }, k(at))
      .add(parts(u, 'after'), { opacity: [0, 1], duration: 25 }, k(at))
      .add(u, { '--f': [0, 1], duration: 30, ease: 'linear' }, k(at + 0.01))
      .add(cells.filter((c) => c.dataset.type === String(i)), ON, k(at + 0.035));
  });
  to(2, 0.55);
  // 4. entra un nodo: el espacio crece y los tres usos lo aprovechan
  tl.add(slot, { opacity: [0, 1], duration: 30 }, k(0.75))
    .add(pool, { '--n': [0, 1], duration: 50, ease: 'inOut(2)' }, k(0.81))
    .add(slot, { opacity: [1, 0], duration: 30 }, k(0.82));
  extra.forEach((c, i) => tl.add(c, { opacity: [0, 1], scale: [0.5, 1], duration: 25, ease: 'out(3)' }, k(0.87 + i * 0.012)));
  to(3, 0.84);
}

export default { View, build };
