import { utils } from 'animejs';
import { BellRing, Cloud, FolderOpen, KeyRound, Languages, Lock, Mail, Shield, Sparkles } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Singularity AI-SIEM: cada fuente escribe en su propio formato; una barra recorre el renglón y lo traduce a las mismas
// columnas. Con todo en el mismo idioma se ve que tres renglones son de la misma cuenta, y arranca el flujo de respuesta.
// --f: avance de la traducción (y de las líneas del flujo) · --on: encendido.
const SOURCE_ICONS = [Shield, Mail, KeyRound, Cloud];
const FLOW_ICONS = [FolderOpen, Lock, BellRing];
const COLS = 'grid grid-cols-[5.9em_minmax(0,1fr)] items-center gap-x-[.5em] px-[.65em]';
const CELLS = 'grid grid-cols-[5.6em_minmax(0,1fr)] items-center gap-x-[.5em]';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={Languages} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="grid gap-[.4em]">
          <p className={`${COLS} text-muted-foreground *:leading-tight`}>
            <span className="text-[.8125em]">{e.columnas[0]}</span>
            <span className={CELLS} data-part="head"><span className="pl-[.65em] text-[.8125em]">{e.columnas[1]}</span><span className="text-[.8125em]">{e.columnas[2]}</span></span>
          </p>
          {e.registros.map(({ origen, crudo, quien, que, senal }, i) => {
            const Icon = SOURCE_ICONS[i];
            return (
              <div className={`${COLS} h-[2.6em] rounded-[.8em] bg-background`} data-part="row" key={origen}>
                <span className="flex items-center gap-[.5em] font-medium"><Icon className="size-[1.1em] flex-none text-subtle" />{origen}</span>
                <span className="relative grid h-full items-center [--f:1]" data-part="cell">
                  <span className="col-start-1 row-start-1 truncate font-mono text-[.8125em] text-muted-foreground [clip-path:inset(0_0_0_calc(var(--f)*100%))]">{crudo}</span>
                  <span className={`${CELLS} col-start-1 row-start-1 [clip-path:inset(0_calc((1-var(--f))*100%)_0_0)]`}>
                    <span className="relative justify-self-start px-[.55em] py-[.15em] text-[.9375em] font-semibold">
                      {senal && <i className="absolute inset-0 rounded-full bg-primary opacity-(--on) [--on:1]" data-part="who" />}
                      <span className={senal ? 'relative text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--foreground))] [--on:1]' : 'relative'} data-part={senal && 'name'}>{quien}</span>
                    </span>
                    <span className="truncate text-[.875em]">{que}</span>
                  </span>
                  <i className="absolute inset-y-[.45em] left-[calc(var(--f)*100%)] w-[.2em] rounded-full bg-signal opacity-0" data-part="bar" />
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-[.8em] grid *:col-start-1 *:row-start-1">
          <p className="grid place-items-center rounded-[1.1em] border border-dashed text-[.9375em] text-muted-foreground opacity-0" data-part="doubt">{e.duda}</p>
          <div className="grid gap-[.9em] rounded-[1.1em] bg-popover p-[.9em] shadow-xl ring-1 ring-border" data-part="card">
            <p className="flex items-center gap-[.6em] font-semibold leading-tight"><Dot className="bg-secondary text-signal"><Sparkles className="size-[.85em]" /></Dot>{e.hallazgo}</p>
            <ol className="grid grid-cols-3">
              {e.flujo.map((x, i) => {
                const Icon = FLOW_ICONS[i];
                return (
                  <li className="relative grid justify-items-center gap-[.4em] text-center text-[.8125em] leading-tight" key={x}>
                    {i > 0 && <i className="absolute right-1/2 top-[.95em] h-[.2em] w-full bg-secondary"><i className="absolute inset-0 origin-left scale-x-(--f) bg-primary [--f:1]" data-part="link" /></i>}
                    <span className="relative grid size-[2.1em] place-items-center rounded-full bg-secondary">
                      <i className="absolute inset-0 rounded-full bg-primary opacity-(--on) [--on:1]" data-part="step" />
                      <Icon className="relative size-[1.05em] text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--subtle))] [--on:1]" data-part="step" />
                    </span>
                    {x}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const rows = parts(root, 'row');
  const cells = parts(root, 'cell');
  const bars = parts(root, 'bar');
  const who = parts(root, 'who');
  const names = parts(root, 'name');
  const links = parts(root, 'link');
  const steps = parts(root, 'step'); // dos por paso: el fondo y el ícono
  const [head] = parts(root, 'head');
  const [doubt] = parts(root, 'doubt');
  const [card] = parts(root, 'card');
  const to = status(root, tl);
  utils.set(rows, { opacity: 0.25 });
  utils.set([...cells, ...links], { '--f': 0 });
  utils.set([...who, ...names, ...steps], { '--on': 0 });
  utils.set(bars, { opacity: 0 });
  utils.set(head, { opacity: 0 });
  utils.set(doubt, { opacity: 1 });
  utils.set(card, { opacity: 0, y: 16 });

  // 1. llegan los registros, cada uno en su formato
  rows.forEach((r, i) => tl.add(r, { opacity: [0.25, 1], duration: 40 }, k(0.05 + i * 0.035)));
  // 2. la barra recorre cada renglón y lo pasa a las mismas columnas
  tl.add(head, { opacity: [0, 1], duration: 40 }, k(0.28));
  cells.forEach((c, i) => {
    const at = 0.28 + i * 0.03;
    tl.add(bars[i], { opacity: [0, 1], duration: 10 }, k(at))
      .add(c, { '--f': [0, 1], duration: 90, ease: 'inOut(2)' }, k(at))
      .add(bars[i], { opacity: [1, 0], duration: 15 }, k(at + 0.09));
  });
  to(1, 0.32);
  // 3. se enciende la cuenta que se repite; el otro renglón baja de tono
  who.forEach((w, i) => tl.add([w, names[i]], ON, k(0.54 + i * 0.025)));
  rows.filter((r) => !parts(r, 'who').length).forEach((r) => tl.add(r, { opacity: [1, 0.65], duration: 40 }, k(0.54)));
  tl.add(doubt, { opacity: [1, 0], duration: 25 }, k(0.57)).add(card, { opacity: [0, 1], y: [16, 0], duration: 40 }, k(0.59));
  to(2, 0.58);
  // 4. corre el flujo de respuesta, paso por paso
  [0, 1, 2].forEach((i) => {
    if (i) tl.add(links[i - 1], { '--f': [0, 1], duration: 30, ease: 'linear' }, k(0.76 + i * 0.05 - 0.03));
    tl.add(steps.slice(i * 2, i * 2 + 2), ON, k(0.76 + i * 0.05));
  });
  to(3, 0.86);
}

export default { View, build };
