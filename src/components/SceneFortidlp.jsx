import { utils } from 'animejs';
import { FileText, ListChecks, Mail, Sparkles, Usb } from 'lucide-react';
import { Badge } from '../ui/badge.jsx';
import { Dot, ON, Panel, SCENE, SHORT, k, parts, status } from './SceneKit.jsx';

// FortiDLP: una hoja con datos confidenciales y tres salidas (USB, correo personal, app externa). Cada intento sale de la
// hoja, topa con una barrera y regresa; el registro de abajo guarda los tres.
// --on: encendido · --x: avance de la copia hacia la salida.
const ICONS = [Usb, Mail, Sparkles];
const LINES = [[70], [92, 1], [84], [64, 1], [88], [76, 1], [52]]; // ancho en %, y 1 si el renglón es un dato confidencial

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={FileText} name={e.archivo} estados={e.estados} label={e.label}>
        <div className="grid grid-cols-[7.6em_minmax(0,1fr)] gap-[.6em] @min-[30rem]:grid-cols-[8.5em_minmax(0,1fr)]">
          <div className="relative grid content-between gap-[.6em] overflow-clip rounded-[1.1em] bg-background p-[.8em] [--on:1] @min-[30rem]:p-[1em]" data-part="sheet">
            {LINES.map(([w, secret], i) => (
              <i className="relative block h-[.5em] overflow-clip rounded-full bg-secondary" style={{ width: `${w}%` }} key={i}>
                {secret && <i className="absolute inset-0 origin-left scale-x-(--on) bg-primary" />}
              </i>
            ))}
            <Badge className="text-[.8125em] opacity-(--on)">{e.marca}</Badge>
            <i className="pointer-events-none absolute inset-x-0 top-[calc(var(--y)*100%)] h-[3px] bg-signal opacity-0 [--y:0]" data-part="scan" />
          </div>
          <ul className="grid gap-[.6em]">
            {e.salidas.map(([name, result], i) => {
              const Icon = ICONS[i];
              return (
                <li className="grid grid-cols-[minmax(3.6em,.3fr)_minmax(0,1fr)] @min-[30rem]:grid-cols-[minmax(0,.55fr)_minmax(0,1fr)] items-center gap-[.5em] [--on:1]" data-part="exit" key={name}>
                  <span className="relative h-[2.4em]">
                    <i className="absolute inset-x-0 top-1/2 border-t-2 border-dotted border-input opacity-60" />
                    <span className="absolute left-[calc(var(--x)*(100%-2.5em))] top-[.25em] grid size-[1.9em] place-items-center rounded-[.5em] bg-popover text-signal shadow-md ring-1 ring-border [--x:0]" data-part="copy"><FileText className="size-[1.05em]" /></span>
                    <i className="absolute inset-y-0 right-0 w-[.35em] origin-center scale-y-(--on) rounded-full bg-primary" />
                  </span>
                  <span className="flex min-h-[4em] items-center [@container_capitulo_(max-width:56rem)_and_(max-height:42rem)]:min-h-[3.2em] gap-[.6em] rounded-[1.1em] bg-background px-[.7em] py-[.4em] leading-tight">
                    <Dot className="size-[2em] bg-secondary"><Icon className="size-[1.05em]" /></Dot>
                    <span className="grid min-w-0 gap-[.2em]">
                      <b className="font-semibold">{name}</b>
                      <span className="grid text-[.8125em]">
                        <span className="col-start-1 row-start-1 text-muted-foreground opacity-[calc(1-var(--on)*2)]">{e.vigilada}</span>
                        <span className="col-start-1 row-start-1 font-medium text-signal opacity-[calc(var(--on)*2-1)]">{result}</span>
                      </span>
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
          <div className={`col-span-2 flex items-center gap-[.6em] px-[.3em] pt-[.3em] text-muted-foreground ${SHORT}`}>
            <ListChecks className="size-[1.2em] flex-none" /><span className="mr-auto leading-tight">{e.registro}</span>
            {e.salidas.map(([name]) => <i className="size-[.7em] rounded-full bg-[color:color-mix(in_srgb,var(--signal)_calc(var(--on)*100%),var(--secondary))] [--on:1]" data-part="log" key={name} />)}
          </div>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const [sheet] = parts(root, 'sheet');
  const [scan] = parts(root, 'scan');
  const exits = parts(root, 'exit');
  const copies = parts(root, 'copy');
  const logs = parts(root, 'log');
  const to = status(root, tl);
  utils.set([sheet, ...exits, ...logs], { '--on': 0 });
  utils.set(copies, { opacity: 0, '--x': 0 });
  utils.set(scan, { opacity: 0, '--y': 0 });

  tl.add(scan, { opacity: [0, 1], duration: 20 }, k(0.06))                  // 1. reconoce los datos confidenciales
    .add(scan, { '--y': [0, 1], duration: 110, ease: 'linear' }, k(0.06))
    .add(scan, { opacity: [1, 0], duration: 20 }, k(0.17))
    .add(sheet, { '--on': [0, 1], duration: 50 }, k(0.14));
  to(1, 0.17);
  [0.3, 0.54, 0.76].forEach((p, i) => {                                     // 2, 3 y 4. cada salida: sale, topa y regresa
    tl.add(copies[i], { opacity: [0, 1], duration: 20 }, k(p))
      .add(copies[i], { '--x': [0, 1], duration: 60, ease: 'in(2)' }, k(p + 0.01))
      .add(exits[i], ON, k(p + 0.065))
      .add(copies[i], { '--x': [1, 0], duration: 50, ease: 'out(3)' }, k(p + 0.08))
      .add(logs[i], ON, k(p + 0.11));
    to(i + 2, p + 0.07);
  });
}

export default { View, build };
