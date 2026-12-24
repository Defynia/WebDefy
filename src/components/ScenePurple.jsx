import { utils } from 'animejs';
import { CornerDownRight, NotebookPen, Search, Sparkles, User } from 'lucide-react';
import { ON, Dot, Panel, SCENE, k, parts, status } from './SceneKit.jsx';

// Purple AI: una pregunta escrita con palabras normales. Las palabras que importan se encienden y bajan convertidas en
// filtros de una consulta; llegan evidencias numeradas y el resumen cita cada una por su número.
// `pregunta` alterna texto suelto y palabras clave ({ clave }), en el mismo orden que `consulta`. --on: encendido.
const Cita = ({ children }) => <Dot className="mx-[.15em] inline-grid size-[1.35em] bg-primary align-middle text-primary-foreground"><b className="text-[.75em] font-semibold leading-none">{children}</b></Dot>;

function View({ scene }) {
  const e = scene.data;
  return (
    <div className={SCENE}>
      <Panel icon={Sparkles} name={e.titulo} estados={e.estados} label={e.label}>
        <div className="grid gap-[.7em]">
          <div className="flex items-end justify-end gap-[.5em]">
            <p className="rounded-[1.2em] rounded-br-[.3em] bg-background px-[.95em] py-[.65em] font-medium leading-snug" data-part="ask">
              {e.pregunta.map((w, i) => (
                <span className="[--on:1]" data-part="word" key={i}>
                  {w.clave ? <mark className="-mx-[.04em] rounded-[.35em] bg-[color:color-mix(in_srgb,var(--primary)_calc(var(--on)*100%),transparent)] px-[.2em] py-[.05em] text-[color:color-mix(in_srgb,var(--primary-foreground)_calc(var(--on)*100%),var(--foreground))]">{w.clave}</mark> : w}{' '}
                </span>
              ))}
            </p>
            <Dot className="bg-secondary"><User className="size-[.85em]" /></Dot>
          </div>

          <div className="flex min-h-[1.9em] flex-wrap items-center gap-[.4em] font-mono text-[.8125em]">
            <Search className="size-[1.2em] flex-none text-subtle" data-part="search" />
            {e.consulta.map((c) => <span className="rounded-[.5em] border border-signal px-[.45em] py-[.25em]" data-part="filter" key={c}>{c}</span>)}
          </div>

          <ol className="grid gap-[.35em]">
            {e.evidencias.map(([equipo, texto], i) => (
              <li className="h-[2.3em] rounded-[.8em] bg-background px-[.6em]" key={i}>
                <span className="flex h-full items-center gap-[.6em] text-[.9375em]" data-part="proof">
                  <Dot className="size-[1.4em] bg-secondary"><b className="text-[.75em] font-semibold leading-none">{i + 1}</b></Dot>
                  <span className="font-mono text-[.875em]">{equipo}</span>
                  <span className="ml-auto truncate text-[.9em] text-muted-foreground">{texto}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="grid *:col-start-1 *:row-start-1">
            <p className="grid place-items-center rounded-[1.1em] border border-dashed text-[.9375em] text-muted-foreground opacity-0" data-part="wait">{e.resumen.espera}</p>
            <div className="grid gap-[.55em] rounded-[1.1em] bg-popover p-[.9em] shadow-xl ring-1 ring-border" data-part="card">
              <p className="flex items-center gap-[.5em] font-semibold leading-tight"><NotebookPen className="size-[1.1em] text-signal" />{e.resumen.titulo}</p>
              {/* Cada frase termina con el número de su evidencia. */}
              <p className="text-[.9375em] leading-[1.55]">
                {e.resumen.frases.map(([texto, citas]) => <span data-part="line" key={texto}>{texto}{citas.map((n) => <Cita key={n}>{n}</Cita>)}{' '}</span>)}
              </p>
              <p className="flex items-center gap-[.4em] text-[.8125em] leading-snug text-signal" data-part="next"><CornerDownRight className="size-[1.1em] flex-none" />{e.resumen.siguiente}</p>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function build(root, tl) {
  const words = parts(root, 'word');
  const keys = words.filter((w) => w.querySelector('mark'));
  const filters = parts(root, 'filter');
  const proofs = parts(root, 'proof');
  const lines = parts(root, 'line');
  const [ask] = parts(root, 'ask');
  const [search] = parts(root, 'search');
  const [wait] = parts(root, 'wait');
  const [card] = parts(root, 'card');
  const [next] = parts(root, 'next');
  const to = status(root, tl);
  utils.set(ask, { opacity: 0.4 });
  utils.set(words, { opacity: 0, '--on': 0 });
  utils.set(filters, { opacity: 0, y: '-2.6em' });
  utils.set(proofs, { opacity: 0, x: '-1em' });
  utils.set([...lines, next], { opacity: 0 });
  utils.set(search, { opacity: 0.35 });
  utils.set(wait, { opacity: 1 });
  utils.set(card, { opacity: 0, y: 16 });

  // 1. la pregunta se escribe palabra por palabra
  tl.add(ask, { opacity: [0.4, 1], duration: 20 }, k(0.03));
  words.forEach((w, i) => tl.add(w, { opacity: [0, 1], duration: 15 }, k(0.05 + i * 0.022)));
  // 2. las palabras clave bajan y se vuelven filtros
  tl.add(search, { opacity: [0.35, 1], duration: 30 }, k(0.29));
  keys.forEach((w, i) => tl
    .add(w, ON, k(0.28 + i * 0.045))
    .add(filters[i], { opacity: [0, 1], y: ['-2.6em', '0em'], duration: 60, ease: 'out(3)' }, k(0.3 + i * 0.045)));
  to(1, 0.36);
  // 3. llegan las evidencias
  proofs.forEach((p, i) => tl.add(p, { opacity: [0, 1], x: ['-1em', '0em'], duration: 40, ease: 'out(3)' }, k(0.53 + i * 0.035)));
  to(2, 0.58);
  // 4. el resumen cita cada una y propone la siguiente pregunta
  tl.add(wait, { opacity: [1, 0], duration: 25 }, k(0.73)).add(card, { opacity: [0, 1], y: [16, 0], duration: 40 }, k(0.75));
  lines.forEach((l, i) => tl.add(l, { opacity: [0, 1], duration: 30 }, k(0.78 + i * 0.035)));
  tl.add(next, { opacity: [0, 1], duration: 30 }, k(0.88));
  to(3, 0.8);
}

export default { View, build };
