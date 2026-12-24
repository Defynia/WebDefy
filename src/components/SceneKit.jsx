import { utils } from 'animejs';
import { Badge } from '../ui/badge.jsx';
import { cn } from '../lib/utils.js';

// Piezas comunes de las escenas dibujadas (Scenes.jsx y SceneForti*.jsx). Cómo funcionan: ver Scenes.jsx.

export const k = (p) => p * 1000;
export const parts = (root, name) => [...root.querySelectorAll(`[data-part="${name}"]`)];
export const ON = { '--on': [0, 1], duration: 30 };
export const SCENE = 'grid w-[min(100%,36em)] min-w-0 gap-[1.1em] text-[clamp(.75rem,calc(var(--k,2.9)*1cqh),1.125rem)]';
// Pantalla baja (teléfonos chicos): solo el dibujo. En el inicio manda el alto del lienzo; en la página de marca, el del capítulo.
export const SHORT = `[@container(max-height:19rem)]:hidden [@container_capitulo_(max-width:56rem)_and_(max-height:42rem)]:hidden`;

// Rótulo de estado: muestra uno a la vez. to(n, p) cambia al estado n en el momento p.
export function status(root, tl) {
  const spans = parts(root, 'status');
  utils.set(spans, { opacity: (_, i) => (i ? 0 : 1) });
  return (n, p) => tl.add(spans[n - 1], { opacity: [1, 0], duration: 20 }, k(p)).add(spans[n], { opacity: [0, 1], duration: 20 }, k(p));
}

// El panel: quién es (ícono y nombre), su estado y el dibujo. Es una sola imagen para lectores de pantalla.
export const Panel = ({ icon: Icon, name, estados, label, children }) => (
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
export const Dot = ({ className = '', children }) => (
  <span className={cn('grid size-[1.5em] flex-none place-items-center rounded-full', className)}>{children}</span>
);
