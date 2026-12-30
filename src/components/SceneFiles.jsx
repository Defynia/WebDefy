import { utils } from 'animejs';
import { Check, FileText, FolderOpen, Laptop, Lock, Monitor, Server, Wrench } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Nutanix Files: arriba quién entra, en medio la carpeta y sus versiones, abajo los nodos que la sostienen.
// Cada nodo lleva una parte del servidor de archivos; cuando uno se detiene, su parte pasa al vecino.
// --on: encendido. Los tres nodos miden lo mismo: la parte que se mueve (--m) recorre un nodo más el espacio entre ellos.
const CELL = 'col-start-1 row-start-1';
const ACCESS_ICONS = [Monitor, Monitor, Laptop];

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={FolderOpen} name={e.titulo} estados={e.estados} label={e.label}>
        <ul className="grid grid-cols-3 gap-[.5em] text-[.875em] font-medium">
          {e.accesos.map((name, i) => {
            const Icon = ACCESS_ICONS[i];
            const last = i === 2;
            return (
              <li className={`relative flex items-center justify-center gap-[.45em] rounded-full bg-background px-[.5em] py-[.4em] ${last ? '[--on:1]' : ''}`} data-part={last ? 'bad' : undefined} key={name}>
                {last && <i className="absolute inset-0 rounded-full bg-foreground opacity-(--on)" />}
                <span className={`relative grid flex-none place-items-center ${last ? 'text-[color:color-mix(in_srgb,var(--background)_calc(var(--on)*100%),var(--signal))]' : 'text-signal'}`}>
                  <Icon className={`${CELL} size-[1.1em] ${last ? 'opacity-[calc(1-var(--on))]' : ''}`} />
                  {last && <Lock className={`${CELL} size-[1.05em] opacity-(--on)`} strokeWidth={2.4} />}
                </span>
                <span className={`relative truncate ${last ? 'text-[color:color-mix(in_srgb,var(--background)_calc(var(--on)*100%),var(--foreground))]' : ''}`}>{name}</span>
              </li>
            );
          })}
        </ul>

        <div className="mt-[.6em] grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-[.5em]">
          <ul className="grid gap-[.35em]">
            {e.archivos.map(([name, normal, damage, fixed]) => (
              <li className="flex h-[2.8em] items-center gap-[.6em] rounded-[.9em] bg-background px-[.7em]" data-part="file" key={name}>
                <span className="grid flex-none place-items-center">
                  <FileText className={`${CELL} size-[1.35em] text-signal`} strokeWidth={1.75} data-part="fine" />
                  {damage && <Lock className={`${CELL} size-[1.2em] opacity-0`} data-part="hurt" />}
                </span>
                <span className="grid min-w-0 leading-tight">
                  <span className="truncate text-[.9375em] font-semibold">{name}</span>
                  <span className="grid text-[.8125em]">
                    <span className={`${CELL} truncate text-muted-foreground ${damage ? 'opacity-0' : ''}`} data-part={damage && 'normal'}>{normal}</span>
                    {damage && <span className={`${CELL} truncate font-medium opacity-0`} data-part="damage">{damage}</span>}
                    {damage && <span className={`${CELL} truncate font-medium text-signal`} data-part="fixed">{fixed}</span>}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="grid grid-rows-[auto_1fr] rounded-[.9em] bg-popover p-[.7em] ring-1 ring-border">
            <p className="text-[.8125em] font-medium leading-tight text-muted-foreground">{e.versiones.titulo}</p>
            <ol className="relative mt-[.5em] grid content-around before:absolute before:bottom-[1em] before:left-[.65em] before:top-[1em] before:w-px before:bg-border">
              {e.versiones.lista.map((when, i) => (
                <li className={`relative flex items-center gap-[.6em] py-[.15em] text-[.9375em] ${i === 1 ? 'font-semibold [--on:1]' : ''}`} data-part="version" key={when}>
                  <Dot className="relative size-[1.3em] flex-none bg-secondary">
                    <i className="size-[.4em] rounded-full bg-subtle" />
                    {i === 1 && <span className="absolute inset-0 grid place-items-center rounded-full bg-primary text-primary-foreground opacity-(--on)"><Check className="size-[.8em]" strokeWidth={3} /></span>}
                  </Dot>{when}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ul className="relative mt-[1.1em] grid grid-cols-3 gap-[.6em]">
          {e.nodos.map((name, i) => (
            <li className="grid justify-items-center gap-[.35em] rounded-[.9em] border-2 border-input px-[.3em] pb-[.45em] pt-[.9em] leading-none" data-part="node" key={name}>
              <span className="relative z-1 w-full translate-x-[calc(var(--m)*(100%+1.2em+4px))] translate-y-[calc(var(--m)*-.5em)] [--m:0]" data-part="share"><span className="mx-auto flex h-[1.9em] w-[84%] items-center justify-center rounded-[.6em] bg-primary text-primary-foreground ring-[.15em] ring-card"><FolderOpen className="size-[1.1em]" /></span></span>
              <span className="grid place-items-center text-[.8125em] text-muted-foreground">
                <span className={`${CELL} flex items-center gap-[.35em]`} data-part={i === 1 ? 'up' : undefined}><Server className="size-[1em]" />{name}</span>
                {i === 1 && <span className={`${CELL} flex items-center gap-[.35em] whitespace-nowrap opacity-0`} data-part="down"><Wrench className="size-[1em]" />{e.pausa}</span>}
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const [bad] = parts(root, 'bad');
  const files = parts(root, 'file');
  const versions = parts(root, 'version');
  const nodes = parts(root, 'node');
  const shares = parts(root, 'share');
  const [up] = parts(root, 'up');
  const [down] = parts(root, 'down');
  const to = status(root, tl);
  const swap = (a, b, p) => tl.add(a, { opacity: [1, 0], duration: 20 }, k(p)).add(b, { opacity: [0, 1], duration: 20 }, k(p + 0.01));
  const part = (file, name) => parts(file, name)[0];
  utils.set(bad, { '--on': 0 });
  utils.set(shares, { opacity: 0, '--m': 0 });
  utils.set(files, { opacity: 0.3 });
  utils.set(versions, { opacity: 0 });
  utils.set(versions[1], { '--on': 0 });
  files.slice(0, 2).forEach((f) => {
    utils.set([part(f, 'normal'), part(f, 'fine')], { opacity: 1 });
    utils.set([part(f, 'fixed'), part(f, 'damage'), part(f, 'hurt')], { opacity: 0 });
  });
  const damage = (f, p) => { swap(part(f, 'normal'), part(f, 'damage'), p); };
  const repair = (f, p) => { swap(part(f, 'damage'), part(f, 'fixed'), p); };

  // 1. el servidor de archivos se reparte en los nodos y la carpeta se abre
  shares.forEach((s, i) => tl.add(s, { opacity: [0, 1], duration: 40 }, k(0.03 + i * 0.03)));
  files.forEach((f, i) => tl.add(f, { opacity: [0.3, 1], duration: 30 }, k(0.12 + i * 0.02)));
  [...versions].reverse().forEach((v, i) => tl.add(v, { opacity: [0, 1], duration: 30 }, k(0.12 + i * 0.03)));
  // 2. un nodo entra en mantenimiento: su parte pasa al vecino y vuelve al terminar
  swap(up, down, 0.26);
  tl.add(nodes[1], { opacity: [1, 0.7], duration: 20 }, k(0.35))
    .add(shares[1], { '--m': [0, 1], duration: 60, ease: 'inOut(2)' }, k(0.28));
  to(1, 0.33);
  tl.add(nodes[1], { opacity: [0.7, 1], duration: 20 }, k(0.42))
    .add(shares[1], { '--m': [1, 0], duration: 50, ease: 'inOut(2)' }, k(0.43));
  swap(down, up, 0.46);
  // 3. un archivo se guarda por error y se restaura la versión de ayer
  damage(files[0], 0.52);
  tl.add(versions[1], ON, k(0.56));
  repair(files[0], 0.6);
  to(2, 0.6);
  // 4. un equipo empieza a cifrar: se bloquea y el archivo se recupera
  damage(files[1], 0.77);
  swap(part(files[1], 'fine'), part(files[1], 'hurt'), 0.77);
  tl.add(bad, ON, k(0.83));
  to(3, 0.83);
  repair(files[1], 0.89);
  swap(part(files[1], 'hurt'), part(files[1], 'fine'), 0.89);
}

export default { View, build };
