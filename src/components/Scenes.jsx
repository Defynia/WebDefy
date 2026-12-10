import { utils } from 'animejs';
import { Check, Cloud, Database, FileText, Laptop, Lock, Server, User, X } from 'lucide-react';
import { Badge } from '../ui/badge.jsx';
import { cn } from '../lib/utils.js';

// Escenas de los capítulos sin render (SentinelOne y Veeam): un panel dibujado con HTML que cuenta, con el scroll,
// lo mismo que los textos del capítulo. ProductStory las monta en lugar de los cuadros de Blender.
// Cada escena es { View, build }: View dibuja el estado FINAL (así se ve sin script o con movimiento reducido) y
// build(root, tl) pone el estado inicial y agrega a `tl` los pasos; `tl` dura 1000 = todo el recorrido del capítulo.
// Los tiempos siguen las ventanas `steps` de cada marca en site.js, para que la escena y los textos cambien juntos.
// El scroll mueve variables que las utilidades leen: --on (encendido), --enc (cifrado), --safe (restaurado),
// --fail (caído), --f (avance de una línea), --y (barrido). Las piezas se buscan por data-part.
// Tamaños en em: la escena crece con el alto de su lienzo (cqh). compact: en la página de marca, sin la lista.
// Sin color de semáforo: solo los tonos del tema y el morado, para que sirva en claro y en oscuro.

const k = (p) => p * 1000;
const parts = (root, name) => [...root.querySelectorAll(`[data-part="${name}"]`)];
const ON = { '--on': [0, 1], duration: 30 };
const SCENE = 'grid w-[min(100%,36em)] min-w-0 gap-[1.1em] text-[clamp(.75rem,2.9cqh,1.125rem)]';
const SHORT = '[@container(max-height:19rem)]:hidden'; // lienzo bajo (teléfonos chicos): solo el dibujo

// Rótulo de estado: muestra uno a la vez. to(n, p) cambia al estado n en el momento p.
function status(root, tl) {
  const spans = parts(root, 'status');
  utils.set(spans, { opacity: (_, i) => (i ? 0 : 1) });
  return (n, p) => tl.add(spans[n - 1], { opacity: [1, 0], duration: 20 }, k(p)).add(spans[n], { opacity: [0, 1], duration: 20 }, k(p));
}

// El panel: quién es (ícono y nombre), su estado y el dibujo. Es una sola imagen para lectores de pantalla.
const Panel = ({ icon: Icon, name, estados, label, children }) => (
  <div className="relative rounded-[1.75em] bg-card p-[1.1em]" role="img" aria-label={label}>
    <div className="flex flex-wrap items-center gap-x-[.7em] gap-y-[.6em] pb-[1em]">
      <span className="grid size-[2.2em] flex-none place-items-center rounded-full bg-background text-signal"><Icon className="size-[1.1em]" /></span>
      <span className="mr-auto font-semibold leading-tight">{name}</span>
      <Badge variant="secondary" className="grid">
        {estados.map((s) => <span className="col-start-1 row-start-1 text-center [&:not(:last-child)]:opacity-0" data-part="status" key={s}>{s}</span>)}
      </Badge>
    </div>
    {children}
  </div>
);
const Dot = ({ className = '', children }) => (
  <span className={cn('grid size-[1.5em] flex-none place-items-center rounded-full', className)}>{children}</span>
);

// ── SentinelOne: 24 archivos de una computadora. Los que el ransomware alcanza a cifrar antes de que lo detengan:
const FILES = 24;
const HIT = [1, 2, 4, 7, 8, 9, 11, 13, 14, 16, 18, 19, 21, 22];

function SentinelView({ scene, compact }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={Laptop} name={e.equipo} estados={e.estados} label={e.label}>
        <div className="relative grid grid-cols-8 gap-[.4em]">
          {Array.from({ length: FILES }, (_, i) => HIT.includes(i) ? (
            // Archivo atacado: cifrado (candado) → restaurado (en morado).
            <span className="relative grid aspect-square place-items-center rounded-[.55em] bg-background [--enc:0] [--safe:1]" data-part="hit" key={i}>
              <FileText className="size-[52%] text-subtle opacity-[calc(1-var(--enc)-var(--safe))]" strokeWidth={1.5} />
              <FileText className="absolute size-[52%] text-signal opacity-(--safe)" strokeWidth={1.5} />
              <Lock className="absolute size-[46%] opacity-(--enc)" />
            </span>
          ) : (
            <span className="grid aspect-square place-items-center rounded-[.55em] bg-background" key={i}>
              <FileText className="size-[52%] text-subtle" strokeWidth={1.5} />
            </span>
          ))}
          <i className="pointer-events-none absolute inset-x-0 top-[calc(var(--y)*100%)] h-[3px] -translate-y-1/2 rounded-full bg-signal opacity-0 [--y:0]" data-part="scan" />
          {/* Alerta sobre los archivos, como las del sistema: el acceso a deshoras pasa a cuenta bloqueada. */}
          <div className="absolute inset-x-[6%] top-1/2 z-1 flex -translate-y-1/2 flex-wrap items-center gap-x-[.8em] gap-y-[.4em] rounded-[1.1em] bg-popover p-[.7em] shadow-xl ring-1 ring-border" data-part="access">
            <span className="mr-auto grid items-center font-semibold leading-tight">
              <span className="col-start-1 row-start-1 flex items-center gap-[.6em] opacity-0" data-part="try"><Dot className="bg-secondary"><User className="size-[.85em]" /></Dot>{e.acceso.title}</span>
              <span className="col-start-1 row-start-1 flex items-center gap-[.6em]" data-part="blocked"><Dot className="bg-primary text-primary-foreground"><Lock className="size-[.8em]" /></Dot>{e.acceso.result}</span>
            </span>
            <span className="flex gap-[.35em]">{e.acceso.chips.map((c) => <Badge variant="outline" key={c}>{c}</Badge>)}</span>
          </div>
        </div>
      </Panel>
      {!compact && (
        <ul className={`grid gap-[.55em] px-[.4em] text-[1.0625em] ${SHORT}`}>
          {scene.lista.map((x) => (
            <li className="flex items-start gap-[.65em] leading-snug opacity-[calc(.4+var(--on)*.6)] [--on:1]" data-part="item" key={x}>
              <Dot className="mt-[.05em] size-[1.3em] bg-primary text-primary-foreground opacity-(--on)"><Check className="size-[.8em]" strokeWidth={3} /></Dot>{x}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function sentinelBuild(root, tl) {
  const hit = parts(root, 'hit');
  const items = parts(root, 'item');
  const [scan] = parts(root, 'scan');
  const [card] = parts(root, 'access');
  const [attempt] = parts(root, 'try');
  const [blocked] = parts(root, 'blocked');
  const to = status(root, tl);
  const item = (i, p) => items[i] && tl.add(items[i], ON, k(p));
  utils.set(hit, { '--enc': 0, '--safe': 0 });
  utils.set(items, { '--on': 0 });
  utils.set(scan, { opacity: 0, '--y': 0 });
  utils.set(card, { opacity: 0, y: 16 });
  utils.set(attempt, { opacity: 1 });
  utils.set(blocked, { opacity: 0 });
  const sweep = (a, b) => tl
    .add(scan, { opacity: [0, 1], duration: 20 }, k(a))
    .add(scan, { '--y': [0, 1], duration: k(b - a), ease: 'linear' }, k(a))
    .add(scan, { opacity: [1, 0], duration: 20 }, k(b));

  sweep(0.06, 0.18);                                                        // 1. el agente revisa el equipo
  hit.forEach((f, i) => tl.add(f, { '--enc': [0, 1], duration: 20 }, k(0.2 + i * 0.01))); // 2. el ransomware cifra…
  to(1, 0.21);
  sweep(0.34, 0.44);                                                        //    …y SentinelOne lo detiene
  to(2, 0.4);
  item(0, 0.45);
  [...hit].reverse().forEach((f, i) => tl.add(f, { '--enc': [1, 0], '--safe': [0, 1], duration: 20 }, k(0.54 + i * 0.01))); // 3. regresa al estado anterior
  to(3, 0.68);
  item(1, 0.7);
  tl.add(card, { opacity: [0, 1], y: [16, 0], duration: 40 }, k(0.76))      // 4. el acceso a deshoras…
    .add(attempt, { opacity: [1, 0], duration: 20 }, k(0.86))               //    …termina con la cuenta bloqueada
    .add(blocked, { opacity: [0, 1], duration: 30 }, k(0.87));
  item(2, 0.92);
}

// ── Veeam: origen → copia local → copia externa (inmutable); falla el origen y la información regresa.
// Debajo, la regla 3-2-1-1-0 se enciende cuando cada cifra ya es cierta en el dibujo.
const NODE_ICONS = [Server, Database, Cloud];
const MARK = 'absolute -right-[.5em] -top-[.5em] z-1 size-[1.45em] bg-foreground text-background ring-[.2em] ring-card';
const Beam = () => (
  <i className="relative mt-[1.75em] h-[.3em] rounded-full bg-background" data-part="beam">
    <i className="absolute inset-0 origin-left scale-x-(--f) rounded-full bg-primary [--f:1]" data-part="go" />
    <i className="absolute inset-0 origin-right scale-x-(--f) rounded-full bg-primary [--f:0]" data-part="back" />
  </i>
);

function VeeamView({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={Database} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(1.25em,.7fr)_minmax(0,1fr)_minmax(1.25em,.7fr)_minmax(0,1fr)] items-start pb-[.4em] pt-[.6em]">
          {e.nodos.flatMap((name, i) => {
            const Icon = NODE_ICONS[i];
            return [
              i > 0 && <Beam key={`b${i}`} />,
              <div className="grid justify-items-center gap-[.6em] text-center [--fail:0] [--on:1]" data-part="node" key={name}>
                <span className="relative">
                  <span className="relative grid size-[3.8em] place-items-center overflow-clip rounded-[1.1em] bg-background opacity-[calc(1-var(--fail)*.6)]">
                    <i className="absolute inset-0 bg-primary opacity-(--on)" />
                    <Icon className="relative size-[1.6em] text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--subtle))]" strokeWidth={1.75} />
                  </span>
                  {i === 0 && <Dot className={`${MARK} opacity-0`}><X className="size-[.8em]" strokeWidth={3} data-part="x" /></Dot>}
                  {i === 0 && <Dot className={MARK}><Check className="size-[.8em]" strokeWidth={3} data-part="ok" /></Dot>}
                  {i === 2 && <Dot className={MARK}><Lock className="size-[.75em]" strokeWidth={2.5} data-part="lock" /></Dot>}
                </span>
                <span className="text-[.8125em] leading-snug text-muted-foreground">{name}</span>
              </div>,
            ];
          })}
        </div>
      </Panel>
      <ol className={`grid px-[.4em] @min-[40rem]:grid-cols-5 @min-[40rem]:gap-[1em] ${SHORT}`} aria-label={scene.rule.title}>
        {scene.rule.items.map(([n, text], i) => (
          <li className="grid grid-cols-[1.7em_minmax(0,1fr)] items-baseline border-b py-[.4em] leading-tight opacity-[calc(.35+var(--on)*.65)] [--on:1] last:border-b-0 @min-[40rem]:grid-cols-1 @min-[40rem]:content-start @min-[40rem]:gap-[.5em] @min-[40rem]:border-b-0 @min-[40rem]:py-0" data-part="tally" key={i}>
            <b className="text-[1.3em] font-semibold leading-none text-signal @min-[40rem]:text-[2.6em] @min-[40rem]:tracking-[-.03em]">{n}</b>
            <span className="@min-[40rem]:text-[.8125em] @min-[40rem]:text-muted-foreground">{text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function veeamBuild(root, tl) {
  const [src, local, ext] = parts(root, 'node');
  const go = parts(root, 'go');
  const back = parts(root, 'back');
  const tally = parts(root, 'tally');
  // Las marcas (✕, ✓, candado) se animan por su círculo, que es el padre del ícono.
  const mark = (name) => parts(root, name)[0].parentElement;
  const pop = { opacity: [0, 1], scale: [0.5, 1], duration: 30, ease: 'out(3)' };
  const to = status(root, tl);
  utils.set([local, ext, ...tally], { '--on': 0 });
  utils.set(src, { '--fail': 0 });
  utils.set([...go, ...back], { '--f': 0 });
  utils.set([mark('x'), mark('ok'), mark('lock')], { opacity: 0, scale: 0.5 });
  const fill = (el, a, b) => tl.add(el, { '--f': [0, 1], duration: k(b - a), ease: 'inOut(2)' }, k(a));

  fill(go[0], 0.06, 0.2);                                                   // 1. respalda: copia local
  tl.add(local, ON, k(0.2));
  to(1, 0.3);
  fill(go[1], 0.3, 0.42);                                                   // 2. replica: copia fuera del sitio
  tl.add(ext, ON, k(0.42)).add(tally[0], ON, k(0.44)).add(tally[1], ON, k(0.46)).add(tally[2], ON, k(0.48));
  to(2, 0.54);
  tl.add(mark('lock'), pop, k(0.54)).add(tally[3], ON, k(0.6));             // 3. inmutable
  to(3, 0.72);
  tl.add(src, { '--fail': [0, 1], duration: 30 }, k(0.72))                  // 4. falla el servidor…
    .add(mark('x'), pop, k(0.72))
    .add(go, { '--f': [1, 0], duration: 30 }, k(0.72));
  fill(back[1], 0.76, 0.82);                                                //    …y la información regresa
  fill(back[0], 0.82, 0.88);
  tl.add(mark('x'), { opacity: [1, 0], duration: 20 }, k(0.88))
    .add(src, { '--fail': [1, 0], duration: 30 }, k(0.88))
    .add(mark('ok'), pop, k(0.9))
    .add(tally[4], ON, k(0.92));
  to(4, 0.9);
}

export const SCENES = {
  sentinelone: { View: SentinelView, build: sentinelBuild },
  veeam: { View: VeeamView, build: veeamBuild },
};
