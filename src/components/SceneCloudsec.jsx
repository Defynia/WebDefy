import { utils } from 'animejs';
import { Archive, Box, Check, Cloud, Database, Globe, Lock, LockOpen, Pickaxe, Server, X } from 'lucide-react';
import { cn } from '../lib/utils.js';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Singularity Cloud: el mapa de una nube. Se encienden sus recursos, se prueba desde internet qué falla de configuración
// llega de verdad a los datos, se cierra esa entrada y, ya adentro, se detiene un programa intruso en un contenedor.
// Abajo, los controles de la norma se llenan conforme se corrige. El lienzo mide 240 × 128 (viewBox); lo demás va en %.
// --on: encendido · --f: avance de una línea.
const W = 240, H = 128;
const AT = { internet: [16, 36], almacen: [88, 36], datos: [172, 36], servidor: [66, 90], contenedores: [168, 90] };
const RUTA = 'M16 36 V90 H122 V36 H172';
const FALSA = 'M16 36 H62';
const LINE = '[--f:1] [stroke-dasharray:1_2] [stroke-dashoffset:calc(1-var(--f))]';
const CONTROLES = 12;
const ANTES = 6;     // controles cumplidos antes de corregir
const DESPUES = 10;  // y al final: el avance sigue, no queda «completo»

const pos = ([x, y]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });
const TILE = 'relative grid size-[2.7em] place-items-center rounded-[.8em] bg-card';
const Place = ({ id, name, children, ...rest }) => (
  <span className="absolute grid -translate-1/2 place-items-center" style={pos(AT[id])}>
    <span className="grid justify-items-center" {...rest}>
      {children}
      <span className={`absolute whitespace-nowrap ${id === 'internet' ? 'bottom-full mb-[.2em]' : 'top-full mt-[.2em]'} text-[.75em] leading-snug text-muted-foreground`}>{name}</span>
    </span>
  </span>
);
const Mark = ({ at, className, children }) => <span className="absolute -translate-1/2" style={pos(at)}><Dot className={className}>{children}</Dot></span>;

function View({ scene }) {
  const e = scene.data;
  const res = { 'data-part': 'resource' };
  return (
    <div className={SCENE}>
      <Panel icon={Cloud} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg className="absolute inset-0 size-full" viewBox={`0 0 ${W} ${H}`} fill="none" aria-hidden="true">
            <g className="fill-background">
              <rect x="34" y="44" width="206" height="82" rx="38" />
              <circle cx="92" cy="46" r="40" /><circle cx="164" cy="44" r="44" />
            </g>
            <path d={FALSA} pathLength="1" className={`stroke-subtle opacity-60 ${LINE}`} strokeWidth="1.6" data-part="falsa" />
            <path d={RUTA} pathLength="1" className="stroke-subtle opacity-40" strokeWidth="1.6" strokeDasharray=".012 .012" data-part="cerrada" />
            <path d={RUTA} pathLength="1" className={`stroke-signal opacity-0 ${LINE}`} strokeWidth="3.2" strokeLinejoin="round" data-part="ruta" />
          </svg>
          <Place id="internet" name={e.recursos.internet}><span className="grid size-[2.3em] place-items-center rounded-full bg-foreground text-background"><Globe className="size-[1.2em]" strokeWidth={1.75} /></span></Place>
          <Place id="almacen" name={e.recursos.almacen} {...res}><span className={TILE}><Archive className="size-[1.25em]" strokeWidth={1.75} /></span></Place>
          <Place id="servidor" name={e.recursos.servidor} {...res}><span className={TILE}><Server className="size-[1.25em]" strokeWidth={1.75} /></span></Place>
          <Place id="datos" name={e.recursos.datos} {...res}>
            <span className={`${TILE} [--on:0]`} data-part="datos">
              <i className="absolute inset-0 rounded-[inherit] bg-primary opacity-(--on)" />
              <Database className="relative size-[1.25em] text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--foreground))]" strokeWidth={1.75} />
            </span>
          </Place>
          <Place id="contenedores" name={e.recursos.contenedores} {...res}>
            <span className="flex gap-[.3em]">
              {[0, 1, 2].map((i) => (
                <span className={cn(TILE, 'size-[2.1em] rounded-[.65em]')} key={i}>
                  <Box className={`size-[1.1em] ${i === 1 ? 'opacity-35' : ''}`} strokeWidth={1.75} data-part={i === 1 ? 'detenido' : undefined} />
                  {i === 1 && <span className="absolute inset-0 grid place-items-center rounded-[inherit] bg-foreground text-background opacity-0" data-part="miner"><Pickaxe className="size-[1.15em]" /></span>}
                  <Dot className={`absolute -right-[.35em] -top-[.4em] size-[1.15em] ${i === 1 ? 'bg-foreground text-background' : 'bg-primary text-primary-foreground'}`}>
                    {i === 1 ? <X className="size-[.75em]" strokeWidth={3} data-part="killed" /> : <Check className="size-[.75em]" strokeWidth={3} data-part="alive" />}
                  </Dot>
                </span>
              ))}
            </span>
          </Place>
          <Mark at={[62, 36]} className="size-[1.4em] bg-foreground text-background"><X className="size-[.75em]" strokeWidth={3} data-part="tope" /></Mark>
          <Mark at={[36, 90]} className="relative size-[1.6em] bg-foreground text-background">
            <LockOpen className="size-[.85em]" strokeWidth={2.5} data-part="puerta" />
            <i className="absolute inset-0 grid place-items-center rounded-full bg-primary text-primary-foreground" data-part="candado"><Lock className="size-[.8em]" strokeWidth={2.5} /></i>
          </Mark>
        </div>
        <div className="mt-[.8em] flex items-center gap-[.9em] px-[.2em]">
          <span className="flex-none text-[.8125em] font-medium">{e.norma}</span>
          <span className="flex flex-1 gap-[.25em]">
            {Array.from({ length: CONTROLES }, (_, i) => (
              <i className="relative h-[.7em] flex-1 overflow-clip rounded-full bg-background" key={i}>
                {i < DESPUES && <i className="absolute inset-0 rounded-full bg-primary opacity-(--on) [--on:1]" data-part="control" />}
              </i>
            ))}
          </span>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const one = (name) => parts(root, name)[0];
  const resources = parts(root, 'resource');
  const controls = parts(root, 'control');
  // Las marcas se animan por su círculo, que es el padre del ícono.
  const mark = (name) => one(name).parentElement;
  const alive = parts(root, 'alive').map((x) => x.parentElement);
  const pop = { opacity: [0, 1], scale: [0.5, 1], duration: 30, ease: 'out(3)' };
  const to = status(root, tl);
  utils.set(resources, { opacity: 0.25, scale: 0.85 });
  utils.set(controls, { '--on': 0 });
  utils.set(one('detenido'), { opacity: 1 });
  utils.set([one('ruta'), one('falsa')], { '--f': 0 });
  utils.set(one('ruta'), { opacity: 1 });
  utils.set([one('cerrada'), one('candado')], { opacity: 0 });
  utils.set([mark('tope'), mark('puerta'), mark('killed'), ...alive], { opacity: 0, scale: 0.5 });

  resources.forEach((r, i) => tl.add(r, { opacity: [0.25, 1], scale: [0.85, 1], duration: 40, ease: 'out(3)' }, k(0.05 + i * 0.03))); // 1. inventario
  controls.slice(0, ANTES).forEach((c, i) => tl.add(c, ON, k(0.12 + i * 0.012)));
  to(1, 0.19);
  tl.add(one('falsa'), { '--f': [0, 1], duration: 40, ease: 'linear' }, k(0.29))                   // 2. una falla no lleva a nada…
    .add(mark('tope'), pop, k(0.33))
    .add(mark('puerta'), pop, k(0.33))
    .add(one('ruta'), { '--f': [0, 1], duration: 90, ease: 'linear' }, k(0.33))                    //    …la otra llega a los datos
    .add(one('datos'), ON, k(0.42));
  to(2, 0.42);
  tl.add(one('candado'), { opacity: [0, 1], duration: 25 }, k(0.55))                               // 3. se cierra la entrada
    .add(one('ruta'), { opacity: [1, 0], duration: 40 }, k(0.57))
    .add(one('cerrada'), { opacity: [0, 0.4], duration: 40 }, k(0.57))
    .add(one('datos'), { '--on': [1, 0], duration: 40 }, k(0.58));
  controls.slice(ANTES).forEach((c, i) => tl.add(c, ON, k(0.6 + i * 0.015)));
  to(3, 0.57);
  tl.add(one('miner'), { opacity: [0, 1], duration: 25 }, k(0.76));                                // 4. un contenedor hace algo que no debe
  to(4, 0.77);
  tl.add(mark('killed'), pop, k(0.84))
    .add(one('miner'), { opacity: [1, 0], duration: 30 }, k(0.87))
    .add(one('detenido'), { opacity: [1, 0.35], duration: 30 }, k(0.87))
    .add(alive, pop, k(0.88));
  to(5, 0.87);
}

export default { View, build };
