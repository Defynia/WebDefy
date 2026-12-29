// Dibujos vivos de las tarjetas del inicio (Quiénes somos, ¿Qué necesita su empresa?, Servicios). React
// los arma al compilar (sin hidratar) y live.js los mueve con anime.js, por sus clases lv-*. Son decorativos (aria-hidden): el texto de cada tarjeta ya dice lo mismo.
// Sin animación se ve cada dibujo en su estado final. Textos en site.js → vivo.
import { Archive, ArrowUp, Banknote, BellRing, Building2, CalendarCheck, Check, Cloud, Database, Factory, FileText, Globe, GraduationCap, Headset, HeartPulse, House, Image, Landmark, Laptop, Lock, Mail, Moon, Server, ShieldCheck, Store, Sun, Table2, Truck, User, Users, Wifi, Wrench, X } from 'lucide-react';
import { contact, sectors, vivo } from '../content/site.js';
import { cn } from '../lib/utils.js';

const at = (x, y) => ({ left: `${x}%`, top: `${y}%` });
const PILL = 'inline-flex items-center gap-[.4em] rounded-full px-[.8em] py-[.4em] text-[.8125em] font-medium leading-none whitespace-nowrap';
const WINDOW = 'rounded-[1.25em] border border-border bg-popover shadow-[0_24px_48px_-28px_rgb(0_0_0/.45)]';
const BADGE = 'grid flex-none place-items-center rounded-full';

// Rótulo que cambia de estado: todos ocupan el mismo lugar; live.js muestra uno a la vez.
const States = ({ items, name }) => (
  <span className="grid justify-items-end">
    {items.map(([Icon, text, tone], i) => (
      <span className={cn(PILL, 'col-start-1 row-start-1', tone, `${name}-${i + 1}`, i < items.length - 1 && 'opacity-0')} key={text}><Icon className="size-[1.1em]" />{text}</span>
    ))}
  </span>
);
const CALM = 'bg-secondary text-foreground';
const DARK = 'bg-foreground text-background';
const GOOD = 'bg-primary text-white';

// ── Quiénes somos ──────────────────────────────────────────────────────────────────────────────────────────────
// Contorno de México a grandes rasgos (longitud, latitud); se rellena con puntos al compilar.
const MEXICO = [-117.1,32.5,-114.7,32.7,-114.8,32.5,-111.1,31.3,-108.2,31.3,-108.2,31.8,-106.5,31.8,-105,30.7,-104.4,29.5,-103.3,29,-102.7,29.7,-101.4,29.8,-100.7,29.1,-100.3,28.3,-99.5,27.5,-99.1,26.4,-97.2,25.9,-97.7,24,-97.8,22.6,-97.3,21.3,-96.5,19.8,-95.6,18.8,-94.4,18.1,-92.7,18.6,-91.2,18.7,-90.7,19.3,-90.4,20.9,-89.8,21.3,-88.5,21.6,-86.8,21.4,-86.9,20.8,-87.5,20,-87.8,18.5,-88.8,18,-89.2,17.8,-91,17.8,-91,17.2,-90.4,16.4,-90.5,16.1,-91.8,16.1,-92.2,14.6,-93,15.3,-94.4,16.2,-95.3,15.9,-96.5,15.7,-98.8,16.5,-101,17.2,-102.1,17.9,-103.4,18.3,-105,19.4,-105.6,20.3,-105.2,21.4,-105.6,22.2,-107.5,24.3,-109.3,25.7,-109.4,26.6,-110.9,27.9,-112.2,29,-112.7,29.9,-113.1,31,-114.8,31.8,-114.6,30,-112.9,28.4,-111.4,26.5,-110.7,24.7,-109.5,23.5,-109.9,22.9,-111.7,24.4,-112.1,25.5,-114,26.9,-115,27.8,-114.1,28.2,-115.7,29.8,-116.6,31.5];
const [MW, MH] = [290, 192];
const xy = (lon, lat) => [(lon + 118) * 9.17, (33.2 - lat) * 10];
const border = Array.from({ length: MEXICO.length / 2 }, (_, i) => xy(MEXICO[i * 2], MEXICO[i * 2 + 1]));
const inside = (x, y) => border.reduce((odd, [ax, ay], i) => {
  const [bx, by] = border[(i || border.length) - 1];
  return (ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !odd : odd;
}, false);
const dots = { on: '', off: '' };
for (let r = 0; r * 5.6 < MH; r++) for (let x = r % 2 ? 3.2 : 0; x < MW; x += 6.5) {
  const y = r * 5.6;
  if (!inside(x, y)) continue;
  const [cx, cy] = xy(-101.9, 20.5); // centro y occidente
  dots[((x - cx) / 38) ** 2 + ((y - cy) / 25) ** 2 < 1 ? 'on' : 'off'] += `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
}
const OFFICES = [xy(-103.4, 20.7), xy(-99.1, 19.4)];
// Destinos ilustrativos dentro de la región (no señalan estados concretos): [oficina, longitud, latitud].
const TRIPS = [[0, -105, 21.7], [0, -102.4, 22.4], [0, -103.9, 19.2], [0, -101.2, 21.2], [0, -104, 22.6], [1, -100.2, 21.3], [1, -98.2, 20.3], [1, -97.7, 19], [1, -99.6, 18.2], [1, -101.5, 19.2]];

function Estados() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative w-[min(97%,calc(96cqh*290/192))]" style={{ aspectRatio: `${MW}/${MH}` }}>
        <svg className="absolute inset-0 size-full" viewBox={`0 0 ${MW} ${MH}`} fill="none" strokeLinecap="round" strokeWidth="3.3">
          <path className="stroke-foreground/20" d={dots.off} /><path className="stroke-signal/60" strokeWidth="4" d={dots.on} />
        </svg>
        <svg className="absolute inset-0 size-full overflow-visible will-change-transform" viewBox={`0 0 ${MW} ${MH}`} fill="none" strokeLinecap="round" strokeWidth="1.4">
          {TRIPS.map(([o, lon, lat], i) => {
            const [[ax, ay], [bx, by]] = [OFFICES[o], xy(lon, lat)];
            return <path className="lv-arc stroke-signal" pathLength="1" strokeDasharray="1 2" strokeLinecap="butt" d={`M${ax} ${ay}Q${(ax + bx) / 2 + (by - ay) * 0.3} ${(ay + by) / 2 - (bx - ax) * 0.3} ${bx} ${by}`} key={i} />;
          })}
        </svg>
        {TRIPS.map(([, lon, lat], i) => {
          const [x, y] = xy(lon, lat);
          return <i className="absolute -m-[3px] size-1.5 rounded-full bg-signal" style={at((x / MW) * 100, (y / MH) * 100)} key={i}><i className="lv-ping absolute inset-0 rounded-full bg-signal opacity-0" /></i>;
        })}
        {OFFICES.map(([x, y], i) => (
          <span className="absolute" style={at((x / MW) * 100, (y / MH) * 100)} key={i}>
            <i className={cn(BADGE, 'absolute -m-[.6em] size-[1.2em] bg-primary ring-[.2em] ring-background')}><i className="lv-pulse absolute inset-0 rounded-full bg-signal opacity-0" /></i>
            <span className={cn(PILL, 'absolute top-0 -translate-y-1/2 bg-foreground text-background', i ? 'left-[1em]' : 'right-[1em]')}>{contact.oficinas[i].ciudad.split(',')[0]}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// Diez escudos, uno dentro de otro: una onda los enciende de adentro hacia afuera.
function Experiencia() {
  return (
    <svg className="absolute inset-0 m-auto h-[88%] w-auto overflow-visible" viewBox="0 0 100 100" fill="none">
      {Array.from({ length: 10 }, (_, i) => (
        <path className="lv-ring stroke-signal" d="M50 3 90 17V49C90 73 73 89 50 97 27 89 10 73 10 49V17Z" transform={`translate(50 50) scale(${(i + 1) / 10}) translate(-50 -50)`}
          fill={i ? 'none' : 'var(--signal)'} strokeWidth="1.5" vectorEffect="non-scaling-stroke" key={i} />
      ))}
    </svg>
  );
}

const SECTOR = [Factory, Store, Banknote, HeartPulse, GraduationCap, Landmark, Truck];
// La misma lista dos veces, en gris y en blanco: la blanca solo se ve dentro de la píldora y las dos giran a la par.
const Wheel = ({ className }) => (
  <ul className={cn('lv-wheel absolute top-1/2 left-1/2 -mt-[25.5em] -ml-[5.6em]', className)}>
    {[...sectors.items, ...sectors.items, ...sectors.items].map((name, i) => {
      const Icon = SECTOR[i % 7];
      return <li className="flex h-[3.4em] w-[12em] items-center gap-[.8em] font-medium" key={i}><Icon className="size-[1.4em]" />{name}</li>;
    })}
  </ul>
);
function Sectores() {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-clip text-[1.125em]">
      <div className="absolute inset-0 [mask-image:linear-gradient(transparent_5%,#000_45%,#000_55%,transparent_95%)]"><Wheel className="text-muted-foreground" /></div>
      <div className="relative h-[3.1em] w-[14em] overflow-clip rounded-full bg-[linear-gradient(135deg,#6610f2,#8a3ffc)]"><Wheel className="text-white" /></div>
    </div>
  );
}

// El sol y la luna giran sobre la ciudad; de noche se encienden las ventanas y la atención sigue ahí.
const CITY = [[9, 34], [12, 52], [9, 42], [13, 66], [10, 48], [12, 58], [9, 38], [11, 50]];
function Dia() {
  return (
    <div className="absolute inset-0 overflow-clip">
      <i className="lv-night absolute inset-0 opacity-0 bg-[linear-gradient(#141030,#2b1a63)]" />
      <div className="lv-orbit absolute top-[92%] left-1/2 size-0">
        {[[Sun, '-translate-y-[68cqh] text-signal'], [Moon, 'translate-y-[68cqh] text-white']].map(([Icon, c], i) => (
          <span className={cn('absolute -m-[1.3em]', c)} key={i}><Icon className="lv-star size-[2.6em]" fill="currentColor" /></span>
        ))}
      </div>
      <div className="absolute inset-x-[6%] bottom-0 flex h-full items-end justify-between">
        {CITY.map(([w, h], i) => (
          <span className="relative rounded-t-[.35em] bg-[light-dark(#d5d2e2,#34303f)]" style={{ width: `${w}%`, height: `${h}%` }} key={i}>
            <i className="lv-windows absolute inset-[.4em] opacity-0 bg-[radial-gradient(circle,#fff_38%,transparent_42%)] bg-[length:.75em_.85em]" />
          </span>
        ))}
      </div>
      <span className={cn(BADGE, 'absolute bottom-[8%] left-1/2 size-[3.6em] -translate-x-1/2 bg-primary text-white ring-[.35em] ring-white/70')}>
        <i className="lv-pulse absolute inset-0 rounded-full bg-primary opacity-0" /><Headset className="relative size-[1.8em]" />
      </span>
    </div>
  );
}

// ── ¿Qué necesita su empresa? ──────────────────────────────────────────────────────────────────────────────────
// Bandeja de correo: llega uno falso, se revisa, se bloquea y sale; los demás siguen.
function Ciberseguridad() {
  const t = vivo.ciberseguridad;
  const row = (icon, [de, asunto], extra, className) => {
    const Icon = icon;
    return (
      <div className={cn('relative flex items-center gap-[.8em] rounded-[.9em] bg-(--tile) p-[.7em]', className)} key={de}>
        <span className={cn(BADGE, 'size-[2.3em] bg-background text-signal')}><Icon className="size-[1.1em]" /></span>
        <span className="grid min-w-0 gap-[.15em] leading-tight"><b className="truncate text-[.9375em] font-semibold">{de}</b><span className="truncate text-[.8125em] text-muted-foreground">{asunto}</span></span>
        {extra}
      </div>
    );
  };
  const ok = <Check className="ml-auto size-[1.2em] flex-none text-signal" strokeWidth={2.5} />;
  return (
    <div className={cn(WINDOW, 'lv-shake relative w-[min(calc(100cqw-2.5em),31em)] p-[1.1em]')}>
      <div className="mb-[.8em] flex items-center gap-[.6em] font-semibold"><Mail className="size-[1.2em] text-signal" />{t.titulo}
        <span className="ml-auto"><States name="lv-mail" items={[[Mail, t.estados[0], CALM], [ShieldCheck, t.estados[1], DARK], [ShieldCheck, t.estados[2], GOOD]]} /></span>
      </div>
      <div className="relative grid gap-[.5em] overflow-clip rounded-[.9em]">
        <div className="lv-fake relative">
          {row(User, t.correos[0], null)}
          <div className="lv-stop absolute inset-0 flex items-center gap-[.7em] rounded-[.9em] bg-foreground px-[1em] font-semibold text-background"><Lock className="size-[1.2em]" />{t.bloqueado}</div>
        </div>
        {row(FileText, t.correos[1], ok)}
        {row(Users, t.correos[2], ok)}
        <i className="lv-scan absolute inset-x-0 top-0 h-[3em] border-b-2 border-signal bg-[linear-gradient(transparent,color-mix(in_oklab,var(--signal)_28%,transparent))] opacity-0" />
      </div>
    </div>
  );
}

// Dos salidas a internet: se cae la principal y la red sigue por la otra.
const NET = { a: [22, 14], b: [78, 14], o: [50, 45], s: [[17, 80], [50, 83], [83, 80]] };
const Packet = ({ from, to, ms, i = 0, back }) => (
  <i className="lv-packet absolute -m-[.28em] size-[.56em] rounded-full bg-signal opacity-0" style={at(...from)}
    data-x={to[0] - from[0]} data-y={to[1] - from[1]} data-ms={ms} data-wait={Math.round(i * 550)} data-back={back ? 1 : undefined} />
);
const Node = ({ pos, icon: Icon, text, big, children }) => (
  <span className="absolute grid -translate-x-1/2 -translate-y-1/2 justify-items-center" style={at(...pos)}>
    <span className={cn(BADGE, 'relative', big ? 'size-[4em] rounded-[1.2em] bg-primary text-white shadow-[0_16px_32px_-14px_rgb(102_16_242/.9)]' : 'size-[2.7em] border border-border bg-popover text-signal')}><Icon className="size-[46%]" />{children}</span>
    <span className="absolute top-full mt-[.4em] rounded-full bg-(--stage) px-[.6em] py-[.15em] text-[.8125em] leading-tight font-medium whitespace-nowrap">{text}</span>
  </span>
);
function Redes() {
  const t = vivo.redes;
  const line = ([ax, ay], [bx, by], c) => <line x1={ax} y1={ay} x2={bx} y2={by} vectorEffect="non-scaling-stroke" className={c} key={`${ax}${bx}${c}`} />;
  return (
    <div className="absolute inset-0">
      <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" strokeWidth="2">
        {line(NET.a, NET.o, 'lv-main stroke-signal/45')}{line(NET.a, NET.o, 'lv-main-off stroke-foreground/35 opacity-0 [stroke-dasharray:5_7]')}{line(NET.b, NET.o, 'stroke-signal/45')}
        {NET.s.map((s) => line(NET.o, s, 'stroke-signal/45'))}
      </svg>
      <div className="lv-main absolute inset-0">{[0, 1, 2].map((i) => <Packet from={NET.a} to={NET.o} ms={1650} i={i} key={i} />)}</div>
      <div className="lv-spare absolute inset-0 opacity-0">{[0, 1, 2].map((i) => <Packet from={NET.b} to={NET.o} ms={1650} i={i} key={i} />)}</div>
      {NET.s.map((s, n) => [0, 1].map((i) => <Packet from={NET.o} to={s} ms={2200} i={i * 2 + n * 0.6} back={i} key={`${n}${i}`} />))}
      <Node pos={NET.a} icon={Globe} text={t.principal}><i className={cn(BADGE, 'lv-down absolute inset-0 bg-foreground text-background opacity-0')}><X className="size-[50%]" strokeWidth={3} /></i></Node>
      <Node pos={NET.b} icon={Globe} text={t.respaldo}><i className="lv-spare absolute -inset-px rounded-full opacity-0 ring-[.2em] ring-signal" /></Node>
      <Node pos={NET.o} icon={Building2} text={t.oficina} big><i className={cn(BADGE, 'absolute -right-[.5em] -top-[.5em] size-[1.7em] bg-foreground text-background ring-[.2em] ring-(--stage)')}><Wifi className="size-[1em]" strokeWidth={2.5} /></i></Node>
      {NET.s.map((s, i) => <Node pos={s} icon={[Store, House, Store][i]} text={t.sedes[i]} key={i} />)}
    </div>
  );
}

// Los sistemas pasan, uno por uno y sin apagarse, de los servidores viejos al equipo nuevo.
const APPS = [Banknote, Users, Mail, Archive];
function Infraestructura() {
  const t = vivo.infraestructura;
  return (
    <div className="absolute inset-0">
      <div className="lv-old absolute top-[47%] left-[6%] grid w-[36cqw] max-w-[15em] -translate-y-1/2 gap-[.5em]">
        {[-2, 3, -1, 2].map((r, i) => (
          <span className="flex h-[2.7em] items-center gap-[.5em] rounded-[.5em] border border-border bg-secondary px-[.7em] text-subtle" style={{ rotate: `${r}deg` }} key={i}>
            <i className="lv-blink size-[.5em] rounded-full bg-foreground/50" /><i className="h-[.3em] flex-1 rounded-full bg-foreground/15" /><Server className="size-[1.1em]" />
          </span>
        ))}
        <span className="justify-self-center text-[.8125em] font-medium text-muted-foreground">{t.antes}</span>
      </div>
      <div className="absolute top-[47%] right-[6%] z-1 grid w-[44cqw] max-w-[18em] -translate-y-1/2 gap-[.5em]">
        <div className="lv-new rounded-[1.2em] bg-[linear-gradient(135deg,#6610f2,#8a3ffc)] p-[.7em] shadow-[0_24px_44px_-20px_rgb(102_16_242/.9)]">
          <div className="grid grid-cols-2 gap-[.5em]">
            {t.sistemas.map((name, i) => {
              const Icon = APPS[i];
              return (
                <span className="rounded-[.8em] bg-white/18" key={name}>
                  <span className="lv-app grid justify-items-center gap-[.35em] rounded-[.8em] bg-white py-[.75em] text-[#1d1d1f] shadow-[0_8px_18px_-10px_rgb(0_0_0/.6)]"><Icon className="size-[1.5em] text-[#6610f2]" /><span className="text-[.75em] font-medium leading-none">{name}</span></span>
                </span>
              );
            })}
          </div>
          <div className="mt-[.7em] flex gap-[.4em]">{[0, 1, 2, 3, 4, 5].map((i) => <i className="lv-blink h-[.3em] flex-1 rounded-full bg-white" key={i} />)}</div>
        </div>
        <span className="justify-self-center text-[.8125em] font-medium text-signal">{t.despues}</span>
      </div>
    </div>
  );
}

// Los archivos se bloquean y vuelven desde la copia que está fuera.
const FILES = [FileText, Table2, Image, Table2, FileText, Image];
function Respaldo() {
  const t = vivo.respaldo;
  return (
    <div className="absolute inset-0">
      <div className={cn(WINDOW, 'absolute top-1/2 left-[5%] w-[56cqw] max-w-[25em] -translate-y-1/2 p-[1em]')}>
        <div className="mb-[.9em] flex min-h-[2em] items-center gap-[.6em] font-semibold"><span className="max-[26rem]:hidden">{t.titulo}</span>
          <span className="ml-auto"><States name="lv-file" items={[[Check, t.estados[0], CALM], [Lock, t.estados[1], DARK], [ShieldCheck, t.estados[2], GOOD]]} /></span>
        </div>
        <div className="grid grid-cols-3 gap-[.5em]">
          {FILES.map((Icon, i) => (
            <span className="relative grid h-[4.2em] place-items-center overflow-clip rounded-[.8em] bg-(--tile) text-signal" key={i}>
              <Icon className="size-[1.7em]" strokeWidth={1.75} />
              <i className="lv-lock absolute inset-0 grid place-items-center rounded-[.8em] bg-foreground text-background opacity-0"><Lock className="size-[1.4em]" /></i>
              <i className="lv-back absolute inset-0 rounded-[.8em] opacity-0 ring-2 ring-signal ring-inset" />
            </span>
          ))}
        </div>
      </div>
      <i className="absolute top-1/2 right-[24%] left-[58%] -z-1 border-t-2 border-dashed border-signal/45" />
      <div className="lv-copy absolute inset-0 opacity-0">{[0, 1, 2].map((i) => <Packet from={[80, 50]} to={[58, 50]} ms={1650} i={i} key={i} />)}</div>
      <div className="absolute top-1/2 left-[83%] grid -translate-x-1/2 -translate-y-1/2 justify-items-center gap-[.6em] text-center">
        <span className={cn(BADGE, 'relative size-[5em] rounded-[1.5em] bg-primary text-white shadow-[0_16px_32px_-14px_rgb(102_16_242/.9)]')}><i className="lv-copy absolute -inset-[.45em] rounded-[1.8em] opacity-0 ring-2 ring-signal" /><Cloud className="size-[2.6em]" /><Database className="absolute -right-[.4em] -bottom-[.4em] size-[1.9em] rounded-full bg-foreground p-[.4em] text-background" /></span>
        <span className="w-[8.5em] text-[.8125em] font-medium leading-tight">{t.copia}</span>
      </div>
    </div>
  );
}

// ── Servicios ──────────────────────────────────────────────────────────────────────────────────────────────────
// Tablero: una revisión pasa por cada equipo y el pulso no se detiene.
const GEAR = [Server, Wifi, Laptop, Database];
const BEAT = 'h34l5-9 7 20 8-34 8 32 6-9h32';
function Administrados() {
  const t = vivo.administrados;
  return (
    <div className="absolute inset-[1.25em] grid items-center gap-[1em] sm:grid-cols-2">
      <div className="relative grid">
        <i className="lv-sweep absolute inset-x-0 top-0 h-1/4 rounded-[.9em] bg-background shadow-[0_12px_24px_-16px_rgb(0_0_0/.5)]" />
        {t.equipos.map((name, i) => {
          const Icon = GEAR[i];
          return (
            <span className="relative flex h-[3.1em] items-center gap-[.8em] px-[.9em]" key={name}>
              <Icon className="size-[1.25em] text-signal" /><span className="font-medium">{name}</span>
              <span className={cn(BADGE, 'lv-checked relative ml-auto size-[1.6em] bg-primary text-white')}><Check className="size-[1em]" strokeWidth={3} /></span>
            </span>
          );
        })}
      </div>
      <div className={cn(WINDOW, 'overflow-clip p-[1em] max-sm:hidden')}>
        <div className="flex items-center justify-between gap-[.6em]"><span className="font-semibold">{t.titulo}</span><span className={cn(PILL, GOOD)}><Check className="size-[1.1em]" />{t.estado}</span></div>
        <div className="mt-[1em] overflow-clip [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
          <svg className="lv-beat block h-[6em] w-[200%]" viewBox="0 0 400 60" preserveAspectRatio="none" fill="none"><path className="stroke-signal" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" d={`M0 34${BEAT.repeat(4)}`} /></svg>
        </div>
      </div>
    </div>
  );
}

function Soporte() {
  const t = vivo.soporte;
  const [a, b, c, d] = t.mensajes;
  const bubble = 'max-w-[85%] rounded-[1.3em] px-[1em] py-[.75em] leading-snug';
  const mine = 'justify-self-end rounded-br-[.35em] bg-[linear-gradient(135deg,#6610f2,#8a3ffc)] text-white';
  return (
    <div className={cn(WINDOW, 'absolute inset-[1.1em] flex flex-col gap-[.7em] p-[1.1em] lg:text-[1.25em]')}>
      <span className="mb-[.3em] flex items-center gap-[.7em] border-b border-border pb-[.9em] font-semibold"><span className={cn(BADGE, 'size-[2.3em] bg-primary text-white')}><Headset className="size-[1.2em]" /></span>{t.titulo}</span>
      <span className={cn(bubble, 'lv-msg-1 self-start rounded-bl-[.35em] bg-(--tile)')}>{a}</span>
      <span className="grid items-start">
        <span className={cn(bubble, mine, 'lv-typing col-start-1 row-start-1 flex gap-[.35em] py-[1.1em] opacity-0')}>{[0, 1, 2].map((i) => <i className="lv-dot size-[.5em] rounded-full bg-white" key={i} />)}</span>
        <span className={cn(bubble, mine, 'lv-msg-2 col-start-1 row-start-1')}>{b}</span>
      </span>
      <span className={cn(bubble, 'lv-msg-3 self-start rounded-bl-[.35em] bg-(--tile)')}>{c}</span>
      <span className={cn(bubble, mine, 'lv-msg-4 self-end')}>{d}</span>
      <span className={cn(PILL, DARK, 'lv-msg-5 mt-[.2em] self-center')}><Check className="size-[1.1em]" />{t.resuelto}</span>
      <span className="mt-auto flex h-[2.6em] items-center rounded-full border border-border pr-[.4em] pl-[1em] max-lg:hidden"><i className="h-[.35em] w-[45%] rounded-full bg-secondary" /><span className={cn(BADGE, 'ml-auto size-[1.8em] bg-primary text-white')}><ArrowUp className="size-[1.1em]" /></span></span>
    </div>
  );
}

const PLAN = [2, 5, 9, 12, 16, 19, 23, 26]; // días con revisión
function Mantenimiento() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className={cn(WINDOW, 'relative grid w-[min(calc(100cqw-4em),20em)] grid-cols-7 gap-[.4em] p-[1.1em]')}>
        {vivo.mantenimiento.dias.map((d, i) => <span className="text-center text-[.75em] font-medium text-subtle" key={i}>{d}</span>)}
        {Array.from({ length: 28 }, (_, i) => {
          const n = PLAN.indexOf(i);
          return (
            <span className="relative h-[1.9em] rounded-[.5em] bg-(--tile)" key={i}>
              {n >= 0 && <i className="lv-day absolute inset-0 grid place-items-center rounded-[.5em] bg-primary text-white"><Check className="size-[1em]" strokeWidth={3} /></i>}
            </span>
          );
        })}
        <span className={cn(BADGE, 'absolute -right-[1.3em] -bottom-[.9em] size-[3em] bg-foreground text-background')}><Wrench className="lv-wrench size-[1.4em]" /></span>
      </div>
    </div>
  );
}

// De madrugada: la alerta suena, alguien la atiende y el sistema vuelve.
function Emergencias() {
  const icons = [BellRing, Headset, Check];
  return (
    <div className="absolute inset-0 overflow-clip rounded-[inherit] bg-[linear-gradient(160deg,#141417,#2b1a63)] text-white">
      <Moon className="absolute top-[1.2em] right-[1.4em] size-[1.6em] text-white/80" fill="currentColor" />
      <span className={cn(BADGE, 'absolute top-[36%] left-1/2 size-[3.8em] -translate-1/2 bg-primary')}>
        {[0, 1, 2].map((i) => <i className="lv-wave absolute inset-0 rounded-full border-2 border-[#b39bff] opacity-0" key={i} />)}
        <BellRing className="lv-bell relative size-[1.9em]" />
      </span>
      <div className="absolute inset-x-[1em] bottom-[1em] grid">
        {vivo.emergencias.avisos.map((x, i) => {
          const Icon = icons[i];
          return <span className={cn(`lv-alert-${i + 1} col-start-1 row-start-1 mx-auto flex w-full max-w-[20em] items-center gap-[.7em] rounded-[1em] bg-white/14 p-[.7em] text-[.9375em] font-medium leading-tight`, i < 2 && 'opacity-0')} key={x}><span className={cn(BADGE, 'size-[2em] bg-white text-[#6610f2]')}><Icon className="size-[1.1em]" /></span>{x}</span>;
        })}
      </div>
    </div>
  );
}

const DRAWINGS = { experiencia: Experiencia, estados: Estados, sectores: Sectores, dia: Dia, ciberseguridad: Ciberseguridad, redes: Redes, infraestructura: Infraestructura, respaldo: Respaldo, administrados: Administrados, soporte: Soporte, mantenimiento: Mantenimiento, emergencias: Emergencias };

export default function Live({ name, className }) {
  const Drawing = DRAWINGS[name];
  return <span className={cn('live', className)} data-dibujo={name} aria-hidden="true"><div className="lv"><Drawing /></div></span>;
}
