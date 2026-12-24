import { utils } from 'animejs';
import { Check, KeyRound, Lock, MousePointer2, User, VenetianMask } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Singularity Identity: dos directorios con sus cuentas. Se corrigen dos cuentas mal configuradas, las que más busca un
// intruso se voltean y dejan ver un señuelo, el intruso (el cursor) lo toca y se delata; al final se frena un acceso robado.
// Cada cuenta lleva sus `estados` en orden; `senuelo` es el reverso de la tarjeta. --on: encendido.
const CARD = 'flex h-[2.9em] items-center gap-[.5em] rounded-[.9em] px-[.55em]';

// Renglón que cambia: todos los textos ocupan el mismo lugar y se ve el último.
const States = ({ list, className = 'text-muted-foreground' }) => (
  <span className="grid text-[.75em]">
    {list.map((s, i) => <span className={`col-start-1 row-start-1 truncate ${className} ${i < list.length - 1 ? 'opacity-0' : ''}`} data-part="state" key={s}>{s}</span>)}
  </span>
);
const Name = ({ children }) => <b className="truncate text-[.875em] font-semibold" translate="no">{children}</b>;

function Account({ id, nombre, estados, corregir, senuelo }) {
  const blocked = id === 'robada';
  return (
    <li className="relative [perspective:30em]" data-part={`card-${id}`}>
      <div className={`${CARD} relative bg-background ${senuelo ? 'opacity-0' : ''} ${blocked ? '[--on:1]' : ''}`} data-part="front">
        {blocked && <i className="absolute inset-0 rounded-[inherit] bg-foreground opacity-(--on)" />}
        <Dot className="relative bg-secondary">
          <User className="size-[.85em]" />
          {blocked && <Lock className="absolute inset-0 size-full rounded-full bg-primary p-[.35em] text-primary-foreground opacity-(--on)" strokeWidth={2.5} />}
        </Dot>
        <span className={`relative grid min-w-0 flex-1 leading-tight ${blocked ? 'text-[color:color-mix(in_srgb,var(--background)_calc(var(--on)*100%),var(--foreground))]' : ''}`}>
          <Name>{nombre}</Name><States list={estados} className={blocked ? 'opacity-80' : undefined} />
        </span>
        {corregir && (
          <Dot className="absolute -right-[.3em] -top-[.3em] size-[1.3em] bg-foreground text-background">
            <b className="text-[.85em] leading-none" data-part="find">!</b>
            <i className="absolute inset-0 grid place-items-center rounded-full bg-primary text-primary-foreground" data-part="fixed"><Check className="size-[.75em]" strokeWidth={3} /></i>
          </Dot>
        )}
      </div>
      {senuelo && (
        <div className={`${CARD} absolute inset-0 bg-card outline-[.12em] -outline-offset-[.12em] outline-dashed outline-signal ${id === 'trampa' ? '[--on:1]' : '[--on:0]'}`} data-part="back">
          <i className="absolute inset-0 rounded-[inherit] bg-primary opacity-(--on)" />
          <Dot className="relative bg-primary text-primary-foreground"><VenetianMask className="size-[.95em]" /></Dot>
          <span className="relative grid min-w-0 flex-1 leading-tight text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--foreground))]">
            <Name>{senuelo[0]}</Name><States list={senuelo.slice(1)} className="" />
          </span>
        </div>
      )}
    </li>
  );
}

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={KeyRound} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="relative grid grid-cols-2 gap-x-[.7em]">
          {e.directorios.map(({ nombre, cuentas }) => (
            <div className="min-w-0" key={nombre}>
              <p className="h-[1.9em] truncate px-[.2em] text-[.8125em] font-medium text-muted-foreground">{nombre}</p>
              <ul className="grid gap-[.55em]">{cuentas.map((c) => <Account {...c} key={c.id} />)}</ul>
            </div>
          ))}
          <span className="pointer-events-none absolute left-[calc(var(--x)*1%)] top-[calc(var(--y)*1em)] z-2 flex items-start opacity-0 [--x:38] [--y:3.3]" data-part="intruder">
            <MousePointer2 className="size-[1.7em] fill-foreground stroke-card" strokeWidth={1.5} />
            <span className="mt-[1.2em] rounded-full bg-foreground px-[.7em] py-[.2em] text-[.75em] font-medium text-background">{e.intruso}</span>
          </span>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const one = (el, name) => parts(el, name)[0];
  const card = (id) => one(root, `card-${id}`);
  const [intruder] = parts(root, 'intruder');
  const to = status(root, tl);
  const states = (el) => {
    const list = parts(el, 'state');
    list.forEach((s, i) => utils.set(s, { opacity: i ? 0 : 1 }));
    return (n, p) => tl.add(list[n - 1], { opacity: [1, 0], duration: 15 }, k(p)).add(list[n], { opacity: [0, 1], duration: 20 }, k(p + 0.01));
  };
  utils.set(intruder, { opacity: 0, '--x': 88, '--y': 11 });

  // 1. la revisión encuentra dos cuentas por corregir…
  ['servicio', 'externa'].forEach((id, i) => {
    const front = one(card(id), 'front');
    const mark = one(front, 'find').parentElement;
    const fixed = one(front, 'fixed');
    const say = states(front);
    utils.set(mark, { opacity: 0, scale: 0.5 });
    utils.set(fixed, { opacity: 0 });
    tl.add(mark, { opacity: [0, 1], scale: [0.5, 1], duration: 30, ease: 'out(3)' }, k(0.07 + i * 0.03));
    say(1, 0.07 + i * 0.03);
    say(2, 0.18 + i * 0.02);
    tl.add(fixed, { opacity: [0, 1], duration: 20 }, k(0.18 + i * 0.02));
  });
  to(1, 0.08);
  to(2, 0.2);
  // 2. las cuentas que busca un intruso se voltean: queda a la vista el señuelo
  ['trampa', 'servicio'].forEach((id, i) => {
    const front = one(card(id), 'front');
    const back = one(card(id), 'back');
    utils.set(front, { opacity: 1, rotateX: 0 });
    utils.set(back, { opacity: 0, rotateX: -90, '--on': 0 });
    tl.add(front, { opacity: [1, 0], rotateX: [0, 90], duration: 35, ease: 'in(2)' }, k(0.29 + i * 0.04))
      .add(back, { opacity: [0, 1], rotateX: [-90, 0], duration: 45, ease: 'out(3)' }, k(0.325 + i * 0.04));
  });
  to(3, 0.32);
  // 3. entra el intruso, va por el administrador y toca el señuelo
  const trap = one(card('trampa'), 'back');
  const caught = states(trap);
  tl.add(intruder, { opacity: [0, 1], duration: 25 }, k(0.44))
    .add(intruder, { '--x': [88, 38], '--y': [11, 3.3], duration: 120, ease: 'inOut(2)' }, k(0.46))
    .add(trap, { scale: [1, 0.95], duration: 12 }, k(0.58))
    .add(trap, { scale: [0.95, 1], duration: 25 }, k(0.592))
    .add(trap, ON, k(0.592));
  caught(1, 0.592);
  to(4, 0.6);
  tl.add(intruder, { opacity: [1, 0], duration: 25 }, k(0.73));
  // 4. alguien usa una contraseña robada: se le pide otra prueba y, sin ella, no entra
  const stolen = one(card('robada'), 'front');
  const say = states(stolen);
  utils.set(stolen, { '--on': 0 });
  say(1, 0.76);
  say(2, 0.81);
  say(3, 0.87);
  tl.add(stolen, ON, k(0.87));
  to(5, 0.77);
  to(6, 0.87);
}

export default { View, build };
