import { utils } from 'animejs';
import { BrickWallFire, Bug, Check, LifeBuoy, ShieldCheck, X } from 'lucide-react';
import { Badge } from '../ui/badge.jsx';
import { Dot, ON, Panel, SCENE, SHORT, k, parts, status } from './SceneKit.jsx';

// FortiGuard y FortiCare: arriba, un radar que encuentra una amenaza nueva; la protección baja a los equipos de cada sede.
// Después falla un equipo y FortiCare (abajo) da seguimiento hasta su reemplazo.
// --r: alcance del radar · --f: avance de la actualización · --on: al día · --fail: equipo con falla.
const SIGNALS = [[12, 30], [24, 72], [35, 22], [66, 78], [95, 80], [92, 22]]; // actividad normal: posición en %
const FAILS = 1; // la sede cuyo equipo se reemplaza
const RING = 'absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-border';
const MARK = 'absolute -right-[.5em] -top-[.5em] size-[1.45em] ring-[.2em] ring-card';

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={ShieldCheck} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="relative h-[9.5em] overflow-clip [@container_capitulo_(max-width:56rem)_and_(max-height:42rem)]:h-[5em] rounded-[1.1em] bg-background">
          {[9, 17, 25].map((d) => <i className={RING} style={{ width: `${d}em` }} key={d} />)}
          <i className="absolute left-1/2 top-1/2 size-[30em] -translate-x-1/2 -translate-y-1/2 scale-(--r) rounded-full border-2 border-signal bg-signal/10 opacity-0 [--r:1]" data-part="wave" />
          {SIGNALS.map(([x, y]) => <i className="absolute size-[.5em] rounded-full bg-input opacity-60" style={{ left: `${x}%`, top: `${y}%` }} key={x} />)}
          <span className="absolute left-1/2 top-1/2 grid size-[3.4em] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground"><ShieldCheck className="size-[1.7em]" strokeWidth={1.75} /></span>
          <span className="absolute left-[79%] top-1/2 grid -translate-y-1/2 justify-items-center gap-[.35em] -translate-x-1/2" data-part="threat">
            <Dot className="size-[2em] bg-foreground text-background"><Bug className="size-[1.15em]" /></Dot>
            <Badge variant="outline" className="bg-popover text-[.8125em] opacity-(--on) [--on:1]" data-part="tag">{e.amenaza}</Badge>
          </span>
        </div>
        <ul className="grid grid-cols-3">
          {e.sedes.map((name, i) => (
            <li className="grid justify-items-center gap-[.5em] text-center [--fail:0] [--on:1]" data-part="site" key={name}>
              <i className="relative mb-[.2em] h-[2.2em] [@container_capitulo_(max-width:56rem)_and_(max-height:42rem)]:h-[1.2em] w-[.3em] overflow-clip rounded-b-full bg-background">
                <i className="absolute inset-0 origin-top scale-y-(--f) bg-primary [--f:1]" data-part="update" />
              </i>
              <span className="relative translate-y-(--drop) [--drop:0em]" data-part="unit">
                <span className="grid h-[3em] w-[4.6em] place-items-center rounded-[.9em] bg-background opacity-[calc(1-var(--fail)*.55)]"><BrickWallFire className="size-[1.6em] text-[color:color-mix(in_srgb,var(--signal)_calc(var(--on)*100%),var(--subtle))]" strokeWidth={1.75} /></span>
                <Dot className={`${MARK} bg-primary text-primary-foreground opacity-(--on)`}><Check className="size-[.8em]" strokeWidth={3} /></Dot>
                {i === FAILS && <Dot className={`${MARK} bg-foreground text-background opacity-(--fail)`}><X className="size-[.8em]" strokeWidth={3} /></Dot>}
              </span>
              <span className="text-[.8125em] leading-snug text-muted-foreground">{name}</span>
            </li>
          ))}
        </ul>
        <div className={`mt-[1em] flex items-center gap-[.7em] rounded-[1.1em] bg-background p-[.7em] leading-tight ${SHORT}`}>
          <Dot className="size-[2em] bg-secondary text-signal"><LifeBuoy className="size-[1.1em]" /></Dot>
          <b className="font-semibold" translate="no">{e.soporte}</b>
          <span className="ml-auto grid text-right text-muted-foreground">
            {e.seguimiento.map((s) => <span className="col-start-1 row-start-1 [&:not(:last-child)]:opacity-0" data-part="case" key={s}>{s}</span>)}
          </span>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const [wave] = parts(root, 'wave');
  const [threat] = parts(root, 'threat');
  const [tag] = parts(root, 'tag');
  const updates = parts(root, 'update');
  const sites = parts(root, 'site');
  const unit = parts(root, 'unit')[FAILS];
  const cases = parts(root, 'case');
  const to = status(root, tl);
  const next = (n, p) => tl.add(cases[n - 1], { opacity: [1, 0], duration: 15 }, k(p)).add(cases[n], { opacity: [0, 1], duration: 15 }, k(p + 0.01));
  utils.set(wave, { '--r': 0, opacity: 0 });
  utils.set(threat, { opacity: 0, scale: 0.5 });
  utils.set([tag, ...sites], { '--on': 0 });
  utils.set(updates, { '--f': 0 });
  utils.set(cases, { opacity: (_, i) => (i ? 0 : 1) });

  tl.add(threat, { opacity: [0, 1], scale: [0.5, 1], duration: 40, ease: 'out(3)' }, k(0.1)); // 1. aparece algo nuevo
  tl.add(wave, { opacity: [0, 1], duration: 20 }, k(0.3))                   // 2. FortiGuard lo identifica
    .add(wave, { '--r': [0, 1], duration: 130, ease: 'linear' }, k(0.3))
    .add(wave, { opacity: [1, 0], duration: 40 }, k(0.4))
    .add(tag, ON, k(0.37));
  to(1, 0.37);
  updates.forEach((u, i) => tl                                              // 3. la protección baja a cada equipo
    .add(u, { '--f': [0, 1], duration: 50, ease: 'inOut(2)' }, k(0.54 + i * 0.03))
    .add(sites[i], ON, k(0.59 + i * 0.03)));
  to(2, 0.62);
  tl.add(sites[FAILS], { '--on': [1, 0], '--fail': [0, 1], duration: 20 }, k(0.76)); // 4. falla un equipo; FortiCare lo reemplaza
  to(3, 0.76);
  next(1, 0.79);
  tl.add(unit, { opacity: [1, 0], '--drop': ['0em', '1.2em'], duration: 20 }, k(0.84))
    .add(sites[FAILS], { '--fail': [1, 0], '--on': [0, 1], duration: 10 }, k(0.865))
    .add(unit, { opacity: [0, 1], '--drop': ['-1.2em', '0em'], duration: 25 }, k(0.875));
  next(2, 0.88);
  to(4, 0.9);
}

export default { View, build };
