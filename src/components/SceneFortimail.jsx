import { utils } from 'animejs';
import { AtSign, Link, Lock, Mail, Paperclip, Send, X } from 'lucide-react';
import { Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// ── FortiMail: cuatro correos por entregar. A cada uno se le revisan remitente, enlace y adjunto; los falsos bajan a
// cuarentena y los limpios se quedan en la bandeja. Al final, un correo de salida con datos sensibles se cifra.
// Los renglones miden lo mismo (en em), así que cada correo sale de su lugar de llegada con un simple desplazamiento.
const ROW = 3.15; // alto de un correo (2.8) más el espacio entre renglones (.35)
const TAG = 2;    // alto de un rótulo (1.65) más el mismo espacio
const CHECKS = [AtSign, Link, Paperclip];
// Orden en pantalla al final: dos limpios, rótulo, dos falsos. `from`: renglones (en em) que lo separan de su lugar al llegar.
const ORDER = [
  { mail: 0, from: 0 },
  { mail: 2, from: ROW },
  { mail: 1, from: -(ROW + TAG) },
  { mail: 3, from: -TAG },
];

const Text = ({ de, before, after }) => (
  <span className="mr-auto grid min-w-0 leading-tight">
    <span className="truncate text-[.9375em] font-semibold">{de}</span>
    <span className="grid text-[.8125em]">
      <span className={`col-start-1 row-start-1 truncate text-muted-foreground ${after ? 'opacity-0' : ''}`} data-part={after && 'before'}>{before}</span>
      {after && <span className="col-start-1 row-start-1 truncate" data-part="after">{after}</span>}
    </span>
  </span>
);
const Tag = ({ children, ...rest }) => <p className="flex h-[1.65em] items-end gap-[.5em] px-[.2em] leading-tight" {...rest}><span className="truncate text-[.8125em] font-medium text-muted-foreground">{children}</span></p>;
const LINE = 'relative flex h-[2.8em] items-center gap-[.7em] rounded-[.9em] bg-background px-[.65em]';

function View({ scene }) {
  const e = scene.data;
  const row = ({ mail }) => {
    const { de, asunto, falla, motivo } = e.correos[mail];
    return (
      <div className={`${LINE} ${motivo ? 'z-1' : ''}`} data-part="mail" key={mail}>
        <Dot className="bg-secondary"><Mail className="size-[.85em]" /></Dot>
        <Text de={de} before={asunto} after={motivo} />
        <span className="flex gap-[.3em]">
          {CHECKS.map((Icon, i) => (
            <Dot className="relative bg-card text-subtle" key={i}>
              <Icon className="size-[.8em]" />
              <i className={`absolute inset-0 grid place-items-center rounded-full ${i === falla ? 'bg-foreground text-background' : 'bg-primary text-primary-foreground'}`} data-part="check">{i === falla ? <X className="size-[.85em]" strokeWidth={3} /> : <Icon className="size-[.8em]" strokeWidth={2.5} />}</i>
            </Dot>
          ))}
        </span>
      </div>
    );
  };
  return (
    <div className={SCENE}>
      <Panel icon={Mail} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="grid gap-[.35em]">
          {ORDER.slice(0, 2).map(row)}
          <Tag data-part="tag">{e.cuarentena}</Tag>
          {ORDER.slice(2).map(row)}
          <Tag>{e.salida}</Tag>
          <div className={LINE} data-part="out">
            <Dot className="bg-secondary"><Send className="size-[.8em]" /></Dot>
            <Text de={e.envio.para} before={e.envio.contiene} after={e.envio.resultado} />
            <Dot className="bg-primary text-primary-foreground"><Lock className="size-[.8em]" data-part="lock" /></Dot>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const rows = parts(root, 'mail');
  const [tag] = parts(root, 'tag');
  const [out] = parts(root, 'out');
  const lock = parts(root, 'lock')[0].parentElement; // el círculo del candado
  const to = status(root, tl);
  const swap = (el, p) => tl
    .add(parts(el, 'before'), { opacity: [1, 0], duration: 20 }, k(p))
    .add(parts(el, 'after'), { opacity: [0, 1], duration: 20 }, k(p + 0.01));
  rows.forEach((r, i) => utils.set(r, { opacity: 0.35, x: '0.8em', y: `${ORDER[i].from}em` }));
  utils.set([...parts(root, 'check'), ...parts(root, 'after'), tag], { opacity: 0 });
  utils.set(parts(root, 'before'), { opacity: 1 });
  utils.set(out, { opacity: 0.35 });
  utils.set(lock, { opacity: 0, scale: 0.5 });

  ORDER.forEach(({ mail, from }, i) => {
    const row = rows[i];
    const fake = parts(row, 'after').length > 0;
    tl.add(row, { opacity: [0.35, 1], x: ['0.8em', '0em'], duration: 40 }, k(0.06 + mail * 0.04)); // 1. llegan y esperan
    const at = 0.28 + mail * 0.05;                                                                 // 2. se revisan uno por uno
    parts(row, 'check').forEach((c, n) => tl.add(c, { opacity: [0, 1], scale: [0.6, 1], duration: 15 }, k(at + n * 0.012)));
    if (fake) swap(row, at + 0.035);
    if (from) tl.add(row, { y: [`${from}em`, '0em'], duration: 70, ease: 'inOut(2)' }, k(0.56 + (mail === 3 ? 0.04 : 0))); // 3. los falsos se apartan
  });
  to(1, 0.28);
  tl.add(tag, { opacity: [0, 1], duration: 40 }, k(0.6));
  to(2, 0.62);
  tl.add(out, { opacity: [0.35, 1], duration: 30 }, k(0.76));                                      // 4. el de salida se cifra
  to(3, 0.76);
  swap(out, 0.86);
  tl.add(lock, { opacity: [0, 1], scale: [0.5, 1], duration: 30, ease: 'out(3)' }, k(0.86));
  to(4, 0.87);
}

export default { View, build };
