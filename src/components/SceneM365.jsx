import { utils } from 'animejs';
import { Check, DatabaseBackup, FileText, Mail, MessagesSquare, Trash } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Veeam Backup for Microsoft 365: arriba lo que está en uso, en medio la papelera con su cuenta regresiva y abajo la copia
// aparte. Un archivo cae a la papelera, se le acaba el plazo y desaparece; el mismo archivo sube desde la copia.
// Todo mide en em para que las distancias entre filas sean fijas. --n: días que quedan en la papelera.
const DAYS = 93;
const TILE = 4.5;                             // alto de un elemento
const BIN = 3.4;                              // alto de la papelera
const TAG = 1.7;                              // alto de un rótulo
const GAP = 0.45;
const TO_BIN = TILE / 2 + GAP + BIN / 2;      // del archivo al centro de la papelera
const TO_COPY = TILE + GAP + BIN + GAP + TAG + GAP; // del archivo a su copia
const ICONS = [Mail, FileText, MessagesSquare];
const BOX = 'grid h-[4.5em] content-center justify-items-center gap-[.35em] rounded-[.9em] text-center leading-tight';
const ROW = 'grid grid-cols-3 gap-[.45em]';

const Item = ({ i, name, className = '', children, ...rest }) => {
  const Icon = ICONS[i];
  return <div className={`${BOX} ${className}`} {...rest}><Icon className="size-[1.5em]" strokeWidth={1.75} /><span className="text-[.8125em] font-medium">{name}</span>{children}</div>;
};
const Tag = ({ children }) => <p className="flex h-[1.7em] items-end justify-between gap-[.6em] px-[.2em] text-[.8125em] font-medium leading-tight text-muted-foreground">{children}</p>;

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={FileText} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="grid gap-[.45em]">
          <div className={`${ROW} relative z-1`}>
            {e.elementos.map((name, i) => i !== 1 ? <Item i={i} name={name} className="bg-background" key={name} /> : (
              <div className="relative rounded-[.9em] outline-[.12em] -outline-offset-[.12em] outline-dashed outline-border" key={name}>
                <Item i={i} name={name} className="absolute inset-0 bg-popover opacity-0 shadow-lg ring-1 ring-border" data-part="live" />
                <Item i={i} name={name} className="absolute inset-0 bg-primary text-primary-foreground" data-part="back">
                  <Dot className="absolute -right-[.35em] -top-[.35em] size-[1.45em] bg-foreground text-background ring-[.2em] ring-card"><Check className="size-[.8em]" strokeWidth={3} data-part="ok" /></Dot>
                </Item>
              </div>
            ))}
          </div>

          <div className="grid h-[3.4em] grid-cols-3 items-center gap-[.45em] rounded-[.9em] bg-background">
            <span className="flex items-center gap-[.5em] pl-[.8em] text-[.8125em] font-medium leading-tight text-muted-foreground"><Trash className="size-[1.4em] flex-none" />{e.papelera}</span>
            <span />
            <span className="grid justify-items-end pr-[.7em]">
              <span className="col-start-1 row-start-1 flex items-center gap-[.5em] opacity-0" data-part="clock">
                <span className="text-[.8125em] leading-tight text-muted-foreground">{e.dias}</span>
                <i className="grid size-[2.5em] place-items-center rounded-full bg-[conic-gradient(var(--foreground)_calc(var(--n)/93*360deg),var(--secondary)_0)] not-italic [--n:0]" data-part="ring">
                  <b className="grid size-[2.05em] place-items-center rounded-full bg-background font-semibold tabular-nums [counter-reset:dias_var(--n)] before:text-[.9em] before:content-[counter(dias)]" />
                </i>
              </span>
              <span className="col-start-1 row-start-1 self-center text-right text-[.8125em] font-medium leading-tight" data-part="gone">{e.vencido}</span>
            </span>
          </div>

          <Tag><span className="text-foreground">{e.copia}</span><span className="text-right">{e.plazo}</span></Tag>
          <div className={ROW}>
            {e.elementos.map((name, i) => (
              <div className="relative rounded-[.9em] bg-background [--on:1]" data-part="copy" key={name}>
                <Item i={i} name={name} className="text-subtle opacity-[calc(1-var(--on))]" />
                <Item i={i} name={name} className="absolute inset-0 bg-secondary text-signal opacity-(--on)" />
                <DatabaseBackup className="absolute right-[.6em] top-[.6em] size-[.95em] text-signal opacity-(--on)" />
              </div>
            ))}
          </div>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const [live] = parts(root, 'live');
  const [back] = parts(root, 'back');
  const [ring] = parts(root, 'ring');
  const [clock] = parts(root, 'clock');
  const [gone] = parts(root, 'gone');
  const ok = parts(root, 'ok')[0].parentElement; // el círculo de la palomita
  const copies = parts(root, 'copy');
  const to = status(root, tl);
  utils.set(live, { opacity: 1, y: '0em', scale: 1 });
  utils.set(back, { opacity: 0, y: `${TO_COPY}em` });
  utils.set(ok, { opacity: 0, scale: 0.5 });
  utils.set(ring, { '--n': DAYS });
  utils.set([clock, gone], { opacity: 0 });
  utils.set(copies, { '--on': 0 });

  copies.forEach((c, i) => tl.add(c, ON, k(0.08 + i * 0.05)));                                          // 1. se copia todo
  tl.add(live, { y: ['0em', `${TO_BIN}em`], scale: [1, 0.62], duration: 80, ease: 'inOut(2)' }, k(0.3)) // 2. el archivo cae a la papelera
    .add(clock, { opacity: [0, 1], duration: 30 }, k(0.36));
  to(1, 0.31);
  tl.add(ring, { '--n': { from: DAYS, to: 0, modifier: Math.round }, duration: 160, ease: 'linear' }, k(0.47)) // 3. corre el plazo y se acaba
    .add(live, { opacity: [1, 0], scale: [0.62, 0.4], duration: 30 }, k(0.63))
    .add(clock, { opacity: [1, 0], duration: 20 }, k(0.64))
    .add(gone, { opacity: [0, 1], duration: 30 }, k(0.66));
  to(2, 0.63);
  tl.add(back, { opacity: [0, 1], duration: 20 }, k(0.76))                                              // 4. sube desde la copia
    .add(back, { y: [`${TO_COPY}em`, '0em'], duration: 110, ease: 'inOut(2)' }, k(0.78))
    .add(ok, { opacity: [0, 1], scale: [0.5, 1], duration: 30, ease: 'out(3)' }, k(0.89));
  to(3, 0.88);
}

export default { View, build };
