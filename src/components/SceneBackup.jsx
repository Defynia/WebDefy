import { utils } from 'animejs';
import { Check, FileText, Folder, Mail, RotateCcwClock, X } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Veeam Backup & Replication: una línea con un punto de recuperación por noche. Hoy falta un archivo: el anillo regresa
// noche por noche hasta donde sí estaba, se elige cuánto recuperar y el archivo vuelve a hoy sin tocar lo demás.
// --d: día en que está el anillo (0 = primer punto, 4 = hoy) · --p: opción elegida · --on: punto guardado.
const AT = 'left-[calc((var(--d)+.5)*20%)]';
const Ring = ({ className = '', ...rest }) => <i className={`pointer-events-none absolute rounded-[.8em] ring-[.16em] ring-signal ${className}`} data-part="ring" {...rest} />;
const Row = ({ icon: Icon, children, ...rest }) => (
  <span className="relative flex h-[1.9em] items-center gap-[.5em] rounded-[.6em] px-[.45em]" {...rest}><Icon className="size-[1em] flex-none text-subtle" />{children}</span>
);
const Box = ({ icon: Icon, name, children }) => (
  <div className="grid content-start gap-[.15em] rounded-[.9em] bg-card p-[.5em]">
    <span className="flex items-center gap-[.5em] px-[.45em] pb-[.1em] text-[.8125em] text-muted-foreground"><Icon className="size-[1em] flex-none" />{name}</span>
    {children}
  </div>
);

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={RotateCcwClock} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="relative grid grid-cols-5 [--d:4]" data-part="line">
          <i className="absolute inset-x-[10%] top-[.9em] h-[.2em] rounded-full bg-background" />
          <i className="absolute left-[10%] top-[.9em] h-[.2em] w-[calc(var(--d)*20%)] rounded-full bg-primary" />
          {e.puntos.map((dia, i) => (
            <span className="relative grid justify-items-center gap-[.35em] [--on:1]" data-part="point" key={dia}>
              <span className="grid size-[2em] place-items-center">
                <i className={`grid size-[.9em] rounded-full ${i < 4 ? 'bg-secondary' : 'bg-card ring-[.18em] ring-subtle'}`}>{i < 4 && <i className="rounded-full bg-primary opacity-(--on)" />}</i>
              </span>
              <span className="text-[.8125em] text-muted-foreground">{dia}</span>
            </span>
          ))}
          <i className={`absolute top-0 size-[2em] -translate-x-1/2 rounded-full ring-[.16em] ring-signal ${AT}`} />
        </div>

        <div className="relative mt-[.8em] grid gap-[.6em] rounded-[1.1em] bg-background p-[.7em]">
          <p className="flex items-center justify-between gap-[.8em] px-[.2em] text-[.8125em]">
            <span className="text-muted-foreground">{e.contenido}</span>
            <span className="grid text-right font-semibold tabular-nums">
              <span className="col-start-1 row-start-1" data-part="today">{e.hoy}</span>
              {e.antes.map((x) => <span className="col-start-1 row-start-1 opacity-0" data-part="past" key={x}>{x}</span>)}
            </span>
          </p>
          <div className="grid grid-cols-2 gap-[.5em]">
            <Box icon={Mail} name={e.correo.nombre}>
              <Row icon={Mail}><span className="truncate text-[.875em]">{e.correo.fijo}</span><Ring className="inset-0 opacity-0" /></Row>
              <Row icon={Mail} data-part="new"><span className="truncate text-[.875em]">{e.correo.nuevo}</span></Row>
            </Box>
            <Box icon={Folder} name={e.archivos.nombre}>
              <Row icon={FileText}><span className="truncate text-[.875em]">{e.archivos.fijo}</span></Row>
              <span className="relative grid">
                <span className="col-start-1 row-start-1 flex h-[1.9em] items-center gap-[.5em] rounded-[.6em] border border-dashed border-input px-[.45em] text-muted-foreground opacity-0" data-part="lost"><X className="size-[1em] flex-none" /><span className="truncate text-[.875em]">{e.archivos.falta}</span></span>
                <span className="col-start-1 row-start-1 flex h-[1.9em] items-center gap-[.5em] px-[.45em]" data-part="file">
                  <FileText className="size-[1em] flex-none text-signal" /><span className="mr-auto truncate text-[.875em] font-semibold">{e.archivos.perdido}</span>
                  <Dot className="size-[1.3em] bg-primary text-primary-foreground"><Check className="size-[.8em]" strokeWidth={3} data-part="ok" /></Dot>
                </span>
                <Ring className="inset-0" />
              </span>
            </Box>
          </div>
          <Ring className="inset-0 rounded-[1.1em] opacity-0" />
        </div>

        <div className="relative mt-[.8em] grid grid-cols-3 rounded-full bg-background text-center text-[.8125em] font-medium [--p:2]" data-part="scope">
          <i className="absolute inset-y-0 left-[calc(var(--p)*100%/3)] w-1/3 rounded-full bg-primary" data-part="pill" />
          {e.opciones.map((o, i) => (
            <span className="relative grid py-[.5em]" key={o}>
              <span className="col-start-1 row-start-1 text-muted-foreground">{o}</span>
              <span className={`col-start-1 row-start-1 text-primary-foreground ${i < 2 ? 'opacity-0' : ''}`} data-part="on">{o}</span>
            </span>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const [line] = parts(root, 'line');
  const [scope] = parts(root, 'scope');
  const [pill] = parts(root, 'pill');
  const [today] = parts(root, 'today');
  const [thursday, wednesday] = parts(root, 'past');
  const [fresh] = parts(root, 'new');
  const [lost] = parts(root, 'lost');
  const [file] = parts(root, 'file');
  const ok = parts(root, 'ok')[0].parentElement;
  const points = parts(root, 'point').slice(0, 4);
  const names = parts(root, 'on');
  const [mail, item, whole] = parts(root, 'ring');
  const to = status(root, tl);
  const show = (el, p, duration = 25) => tl.add(el, { opacity: [0, 1], duration }, k(p));
  const hide = (el, p, duration = 25) => tl.add(el, { opacity: [1, 0], duration }, k(p));
  const move = (a, b, p, duration) => tl.add(line, { '--d': [a, b], duration, ease: 'inOut(2)' }, k(p));
  utils.set(line, { '--d': 0 });
  utils.set(scope, { '--p': 0, opacity: 0.45 });
  utils.set(points, { '--on': 0 });
  utils.set([fresh, lost, thursday, wednesday, ok, pill, ...names, mail, item, whole], { opacity: 0 });

  // 1. cada noche queda un punto
  tl.add(line, { '--d': [0, 4], duration: 170, ease: 'linear' }, k(0.05));
  points.forEach((x, i) => tl.add(x, ON, k(0.05 + i * 0.0425)));
  show(fresh, 0.21);
  // 2. falta un archivo: el jueves tampoco está, el miércoles sí
  hide(file, 0.26); show(lost, 0.27);
  to(1, 0.27);
  move(4, 3, 0.32, 40); hide(fresh, 0.33); hide(today, 0.33, 15); show(thursday, 0.345, 15);
  move(3, 2, 0.39, 40); hide(thursday, 0.405, 15); show(wednesday, 0.42, 15);
  hide(lost, 0.42); show(file, 0.43);
  to(2, 0.43);
  // 3. cuánto recuperar: todo, un correo o un archivo
  tl.add(scope, { opacity: [0.45, 1], duration: 20 }, k(0.51));
  show(pill, 0.51); show(whole, 0.51); show(names[0], 0.51);
  to(3, 0.51);
  [[whole, mail], [mail, item]].forEach(([a, b], i) => {
    const p = 0.58 + i * 0.07;
    hide(a, p); show(b, p + 0.01);
    hide(names[i], p); show(names[i + 1], p + 0.01);
    tl.add(scope, { '--p': [i, i + 1], duration: 30, ease: 'inOut(2)' }, k(p));
  });
  // 4. el archivo vuelve a hoy; lo de hoy sigue en su lugar
  move(2, 4, 0.75, 70);
  hide(wednesday, 0.77, 15); show(today, 0.79, 15); show(fresh, 0.79);
  tl.add(ok, { opacity: [0, 1], scale: [0.5, 1], duration: 30, ease: 'out(3)' }, k(0.81));
  to(4, 0.81);
}

export default { View, build };
