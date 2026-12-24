import { utils } from 'animejs';
import { Building, Check, CloudUpload, Lock, Server, Snowflake, Warehouse, X, Zap } from 'lucide-react';
import { Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Respaldo en la nube como servicio: el plano de un segundo centro de datos se tacha y en su lugar aparece una nube dividida
// en espacios separados. Los bloques de la empresa bajan cifrados al suyo y, cuando falla el sitio, suben de regreso.
// Alturas fijas en em: DROP es la distancia entre un bloque y su copia.
const BLOCKS = 8;
const SITE = 4.6;   // alto de «Su empresa»
const PIPE = 2;     // alto del paso entre la empresa y la nube
const DROP = SITE / 2 + PIPE + 3.7; // 3.7: del borde de la nube al centro de los bloques
const EXIT = SITE / 2 + PIPE;       // de regreso, los bloques salen por el borde de la nube
const PLAN = [Warehouse, Zap, Snowflake, Server];
const SQUARES = 'grid grid-cols-4 gap-[.3em]';
const NAME = 'text-[.8125em] font-medium leading-tight';
const CELL = 'grid h-[2.8em] place-items-center rounded-[.7em] bg-background text-subtle';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={CloudUpload} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="relative z-1 grid h-[4.6em] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-[.6em] rounded-[1.1em] bg-background px-[.9em]">
          <span className={`${NAME} flex items-center gap-[.5em]`}><Building className="size-[1.5em] flex-none text-subtle" strokeWidth={1.75} />{e.empresa}</span>
          <div className={SQUARES}>
            {Array.from({ length: BLOCKS }, (_, i) => (
              <i className="grid size-[1.5em] rounded-[.4em] bg-secondary" key={i}><i className="rounded-[.4em] bg-primary" data-part="block" /></i>
            ))}
          </div>
          <span className="relative justify-self-end">
            <Dot className="absolute inset-0 size-[1.8em] bg-foreground text-background opacity-0"><X className="size-[1em]" strokeWidth={3} data-part="down" /></Dot>
            <Dot className="size-[1.8em] bg-primary text-primary-foreground"><Check className="size-[1em]" strokeWidth={3} data-part="up" /></Dot>
          </span>
        </div>

        <div className="relative h-[2em]">
          <i className="absolute inset-y-0 left-1/2 w-[7.4em] -translate-x-1/2 bg-background" data-part="pipe" />
          <span className={`${NAME} absolute inset-y-0 left-[calc(50%+4.2em)] right-0 flex items-center gap-[.4em] text-muted-foreground`} data-part="pipe"><Lock className="size-[1.1em] flex-none" />{e.paso}</span>
        </div>

        <div className="grid">
          {/* La nube del proveedor: su espacio al centro, separado de los demás. */}
          <div className="col-start-1 row-start-1 grid grid-cols-6 gap-[.35em]" data-part="cloud">
            <div className="col-span-2 col-start-3 row-span-2 row-start-1 grid h-[5.95em] content-center justify-items-center gap-[.45em] rounded-[.9em] ring-[.15em] ring-signal" data-part="mine">
              <span className={`${NAME} text-signal`}>{e.espacio}</span>
              <div className={SQUARES}>
                {Array.from({ length: BLOCKS }, (_, i) => (
                  <i className="grid size-[1.5em] place-items-center rounded-[.4em] bg-primary text-primary-foreground" data-part="copy" key={i}><Lock className="size-[.8em]" strokeWidth={2.75} /></i>
                ))}
              </div>
            </div>
            {[1, 2, 5, 6, 1, 2, 5, 6].map((col, i) => <i className={CELL} style={{ gridColumn: col, gridRow: i < 4 ? 1 : 2 }} key={i}><Lock className="size-[.9em]" /></i>)}
            <p className={`${NAME} col-span-6 pt-[.4em] text-center text-muted-foreground`}>{e.nube}</p>
          </div>
          {/* El plano de lo que ya no hay que construir. */}
          <div className="col-start-1 row-start-1 grid content-center gap-[.7em] rounded-[1.1em] border-[.12em] border-dashed border-subtle/60 px-[.8em] opacity-0" data-part="plan">
            <p className={`${NAME} text-center`}>{e.plano.titulo}</p>
            <ul className="grid grid-cols-4 gap-[.5em]">
              {e.plano.partes.map((name, i) => {
                const Icon = PLAN[i];
                return (
                  <li className="relative grid justify-items-center gap-[.35em] text-center" key={name}>
                    <Icon className="size-[1.7em] text-subtle" strokeWidth={1.5} /><span className="text-[.8125em] leading-tight text-muted-foreground">{name}</span>
                    <Dot className="absolute left-[calc(50%+.5em)] -top-[.4em] size-[1.3em] bg-foreground text-background"><X className="size-[.75em]" strokeWidth={3} data-part="cross" /></Dot>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const [cloud] = parts(root, 'cloud');
  const [plan] = parts(root, 'plan');
  const [mine] = parts(root, 'mine');
  const blocks = parts(root, 'block');
  const copies = parts(root, 'copy');
  const pipe = parts(root, 'pipe');
  // Las marcas se animan por su círculo, que es el padre del ícono.
  const circle = (name) => parts(root, name).map((x) => x.parentElement);
  const crosses = circle('cross');
  const [down] = circle('down');
  const [up] = circle('up');
  const pop = { opacity: [0, 1], scale: [0.5, 1], duration: 30, ease: 'out(3)' };
  const to = status(root, tl);
  utils.set(plan, { opacity: 1 });
  utils.set([cloud, ...pipe], { opacity: 0 });
  utils.set(mine, { scale: 0.85 });
  utils.set([...crosses, down], { opacity: 0, scale: 0.5 });
  utils.set(up, { opacity: 1, scale: 1 });
  utils.set(copies, { opacity: 0, y: `${-DROP}em` });
  utils.set(blocks, { opacity: 1, y: '0em' });

  crosses.forEach((c, i) => tl.add(c, pop, k(0.08 + i * 0.035)));           // 1. lo que no hay que construir
  tl.add(plan, { opacity: [1, 0], duration: 30 }, k(0.25))                  // 2. un espacio propio en la nube
    .add(cloud, { opacity: [0, 1], duration: 40 }, k(0.28))
    .add(mine, { scale: [0.85, 1], duration: 50, ease: 'out(3)' }, k(0.31));
  to(1, 0.29);
  tl.add(pipe, { opacity: [0, 1], duration: 30 }, k(0.46));                 // 3. los bloques bajan cifrados
  copies.forEach((c, i) => tl
    .add(c, { opacity: [0, 1], duration: 12 }, k(0.49 + i * 0.014))
    .add(c, { y: [`${-DROP}em`, '0em'], duration: 70, ease: 'inOut(2)' }, k(0.49 + i * 0.014)));
  to(2, 0.52);
  tl.add(blocks, { opacity: [1, 0], duration: 30 }, k(0.73))                // 4. falla el sitio…
    .add(up, { opacity: [1, 0], duration: 20 }, k(0.73))
    .add(down, pop, k(0.73));
  to(3, 0.73);
  blocks.forEach((b, i) => tl                                               // …y la información sube de regreso
    .add(b, { opacity: [0, 1], duration: 12 }, k(0.79 + i * 0.008))
    .add(b, { y: [`${EXIT}em`, '0em'], duration: 60, ease: 'inOut(2)' }, k(0.79 + i * 0.008)));
  tl.add(down, { opacity: [1, 0], duration: 20 }, k(0.9)).add(up, pop, k(0.9));
  to(4, 0.9);
}

export default { View, build };
