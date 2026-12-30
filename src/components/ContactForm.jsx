import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Loader2 } from 'lucide-react';
import { url } from '../scripts/url.js';
import { clarityEvent } from '../scripts/clarity.js';
import { Button } from '../ui/button.jsx';
import { Input } from '../ui/input.jsx';
import { Textarea } from '../ui/textarea.jsx';
import Field, { FieldError } from './Field.jsx';

// Valida al salir de cada campo y envía a contacto.php, que vuelve a validar todo (la validación real está en el servidor).
// Dos pasos: «¿En qué le ayudamos?» (tipo e interés, como opciones que se tocan) y «Sus datos». Los enlaces «Solicitar…»
// eligen tipo e interés con ?tipo=…&interes=… en la URL o data-tipo/data-interes en el enlace; sin eso, asesoría y nada.
// interests: el primer grupo (soluciones) va a la vista; los demás (servicios, marcas) en «Ver servicios y marcas».
// «Otro» abre un campo para escribir lo que busca: se envía como «Otro: …» en el mismo campo interes.

export default function ContactForm({ form: t, interests, turnstileSitekey, privacyHref }) {
  const form = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ text: '', kind: '' });
  const [sending, setSending] = useState(false);
  const [ctx, setCtx] = useState({ tipo: t.tipos[0], interes: '' });
  const [otro, setOtro] = useState('');
  const [more, setMore] = useState(false);
  const [used, setUsed] = useState(false); // la verificación antirrobots pesa más que la página: se descarga al usar el formulario
  const [main, ...rest] = interests;

  const errorOf = (input) => {
    if (input.type === 'checkbox') return input.checked ? '' : t.errors.privacy;
    const key = ['valueMissing', 'typeMismatch', 'tooShort', 'patternMismatch', 'tooLong'].find((k) => input.validity[k]);
    return key ? t.errors[key] : '';
  };

  useEffect(() => {
    const label = (id) => interests.flatMap((g) => g.options).find((o) => o.id === id)?.label;
    const choose = ({ tipo, interes }) => {
      const l = interes === 'otro' ? t.labels.other : label(interes);
      setCtx((c) => ({ tipo: t.tipoIds[tipo] ?? c.tipo, interes: l ?? c.interes }));
      if (rest.some((g) => g.options.some((o) => o.label === l))) setMore(true);
    };
    const q = new URLSearchParams(location.search);
    choose({ tipo: q.get('tipo'), interes: q.get('interes') });
    if (q.get('mensaje') && !form.current.elements.mensaje.value) form.current.elements.mensaje.value = q.get('mensaje').slice(0, 2000); // lista «¿Le pasa esto?» de cada producto
    const onClick = (e) => {
      const a = e.target.closest?.('a[data-tipo], a[data-interes]');
      if (a) choose(a.dataset);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (!turnstileSitekey || !used) return;
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    s.async = true;
    document.head.append(s);
    return () => s.remove();
  }, [turnstileSitekey, used]);

  // Los campos que se validan son los controles dentro de un [data-field] (Field.jsx y la casilla de privacidad).
  const check = (input) => setErrors((e) => ({ ...e, [input.name]: errorOf(input) }));
  const onBlur = (e) => { if (e.target.name && e.target.closest('[data-field]')) check(e.target); };
  const onChange = (e) => { if (errors[e.target.name]) check(e.target); };

  async function onSubmit(e) {
    e.preventDefault();
    setUsed(true);
    const fields = [...form.current.querySelectorAll('[data-field] :is(input, select, textarea)')];
    const next = Object.fromEntries(fields.map((f) => [f.name, errorOf(f)]));
    setErrors(next);
    const bad = fields.find((f) => next[f.name]);
    if (bad) { bad.focus(); setStatus({ text: t.status.check, kind: 'error' }); return; }
    setSending(true);
    setStatus({ text: t.status.sending, kind: '' });
    // Si la persona envía antes de que termine la verificación, se le espera hasta 10 s; después responde el servidor.
    for (let i = 0; turnstileSitekey && i < 40 && !form.current.querySelector('[name="cf-turnstile-response"]')?.value; i++) await new Promise((r) => setTimeout(r, 250));
    try {
      const res = await fetch(url('contacto.php'), { method: 'POST', body: new FormData(form.current), headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        form.current.reset();
        setOtro('');
        setStatus({ text: t.status.ok, kind: 'ok' });
        clarityEvent('form_enviado');
      } else {
        setStatus({ text: data.error || t.status.fail, kind: 'error' });
      }
    } catch {
      setStatus({ text: t.status.offline, kind: 'error' });
    } finally {
      setSending(false);
      window.turnstile?.reset();
    }
  }

  const L = t.labels;
  const P = t.placeholders;
  const field = (name, label, control, hint) => <Field name={name} label={label} hint={hint} error={errors[name]}>{control}</Field>;
  // Opción que se toca (radio en forma de píldora). value: lo que se envía, si difiere del texto (el «Otro: …»).
  const chip = (name, x, text, value = x) => (
    <label key={x} className="group/chip inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-input bg-background px-4 text-[0.9375rem] font-medium transition-[translate,border-color,box-shadow,color] duration-300 select-none hover:-translate-y-0.5 hover:border-signal has-checked:border-transparent has-checked:bg-[linear-gradient(135deg,#6610f2,#8a3ffc)] has-checked:text-white has-checked:shadow-[0_10px_22px_-12px_rgb(102_16_242/.9)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring">
      <input className="sr-only" type="radio" name={name} value={value} required checked={ctx[name] === x}
        onChange={() => setCtx((c) => ({ ...c, [name]: x }))} aria-invalid={errors[name] ? true : undefined} />
      <Check className="-ml-1 hidden size-4 group-has-checked/chip:block" aria-hidden="true" />{text}
    </label>
  );
  const aria = (name) => ({ id: name, name, 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `${name}-error` : undefined });

  return (
    <form className="grid gap-5" ref={form} action={url('contacto.php')} method="post" noValidate onSubmit={onSubmit} onBlur={onBlur} onChange={onChange} onInput={onChange} onFocus={() => setUsed(true)} onPointerDown={() => setUsed(true)}>
      <Step n={1} title={L.paso1} />
      <Choices name="tipo" label={L.tipo} error={errors.tipo}>
        {t.tipos.map((x) => chip('tipo', x, x))}
      </Choices>
      <Choices name="interes" label={L.interes} error={errors.interes}>
        {main.options.map((o) => chip('interes', o.label, o.label))}
        {chip('interes', L.other, L.other, otro.trim() ? `${L.other}: ${otro.trim()}` : L.other)}
        <details className="group/more w-full" open={more} onToggle={(e) => setMore(e.currentTarget.open)}>
          <summary className="inline-flex min-h-9 list-none items-center gap-1 rounded-sm type-caption font-medium text-signal hover:underline [&::-webkit-details-marker]:hidden">
            {L.more}<ChevronDown className="size-4 transition-transform group-open/more:rotate-180" aria-hidden="true" />
          </summary>
          {/* hidden mientras está cerrado: sin eso, las auditorías ven sus opciones como etiquetas vacías. */}
          <div className="hidden gap-3 pt-2 group-open/more:grid">
            {rest.map((g) => (
              <div className="grid gap-2" key={g.group}>
                <span className="type-caption text-subtle">{g.group}</span>
                <div className="flex flex-wrap gap-2">{g.options.map((o) => chip('interes', o.label, o.label))}</div>
              </div>
            ))}
          </div>
        </details>
      </Choices>
      {ctx.interes === L.other && field('interes_otro', L.otroTexto, (
        <Input {...aria('interes_otro')} required minLength={2} maxLength={60} placeholder={L.otroPlaceholder} value={otro} onChange={(e) => setOtro(e.target.value)} autoFocus />
      ))}
      <Step n={2} title={L.paso2} />
      <div className="grid gap-5 sm:grid-cols-2">
        {field('nombre', L.nombre, <Input {...aria('nombre')} autoComplete="name" required minLength={2} maxLength={80} placeholder={P.nombre} />)}
        {field('empresa', L.empresa, <Input {...aria('empresa')} autoComplete="organization" required minLength={2} maxLength={120} placeholder={P.empresa} />)}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {field('correo', L.correo, <Input {...aria('correo')} type="email" inputMode="email" autoComplete="email" spellCheck={false} required maxLength={160} placeholder={P.correo} />)}
        {/* pattern del teléfono: ( ) y - van escapados porque el navegador compila pattern con la bandera v. */}
        {field('telefono', L.telefono, <Input {...aria('telefono')} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} pattern="[0-9 +\(\)\-]{7,20}" placeholder={P.telefono} />, L.optional)}
      </div>
      {field('mensaje', L.mensaje, <Textarea {...aria('mensaje')} rows={4} required minLength={10} maxLength={2000} placeholder={P.mensaje} />)}
      <div className="grid gap-2" data-field>
        <label className="flex items-start gap-3 type-caption">
          <input className="mt-0.5 size-5 shrink-0 accent-primary" type="checkbox" value="si" required {...aria('privacidad')} />
          <span>{t.privacy[0]}<a className="rounded-sm underline underline-offset-4 hover:text-signal" href={privacyHref}>{t.privacy[1]}</a>{t.privacy[2]}</span>
        </label>
        <FieldError id="privacidad-error" error={errors.privacidad} />
      </div>
      {/* Campo trampa: invisible para personas; si un bot lo llena, el servidor descarta el envío. */}
      <label className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden="true">{t.honeypot}<input name="sitio_web" tabIndex={-1} autoComplete="off" /></label>
      {turnstileSitekey && used && <div className="cf-turnstile min-h-[65px]" data-sitekey={turnstileSitekey} data-language="es" />}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
        <Button size="lg" type="submit" disabled={sending}>
          {sending && <Loader2 className="anim:animate-spin" />}{t.submit}
        </Button>
        <p className="type-caption text-muted-foreground data-[kind=error]:font-medium data-[kind=error]:text-foreground data-[kind=ok]:font-medium data-[kind=ok]:text-signal" role="status" aria-live="polite" data-kind={status.kind}>{status.text}</p>
      </div>
    </form>
  );
}

// Título de cada paso del formulario, con su número en un círculo morado.
function Step({ n, title }) {
  return (
    <h3 className="flex items-center gap-3 pt-1 font-semibold first:pt-0">
      <span className="grid size-8 place-items-center rounded-full bg-[linear-gradient(135deg,#6610f2,#8a3ffc)] text-sm text-white" aria-hidden="true">{n}</span>{title}
    </h3>
  );
}

// Grupo de opciones (radios): fieldset con su leyenda y su error.
function Choices({ name, label, error, children }) {
  return (
    <fieldset className="grid gap-2.5" data-field aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-2.5 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
      <FieldError id={`${name}-error`} error={error} />
    </fieldset>
  );
}
