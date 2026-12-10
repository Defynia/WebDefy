import { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { url } from '../scripts/url.js';
import { clarityEvent } from '../scripts/clarity.js';
import { Button } from '../ui/button.jsx';
import { Input } from '../ui/input.jsx';
import { Textarea } from '../ui/textarea.jsx';
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '../ui/native-select.jsx';
import Field, { FieldError } from './Field.jsx';

// Valida al salir de cada campo y envía a contacto.php, que vuelve a validar todo (la validación real está en el servidor).
// El tipo de solicitud y el interés llegan elegidos y van plegados («Su solicitud… Cambiar»): los enlaces «Solicitar…»
// los fijan con ?tipo=…&interes=… en la URL o data-tipo/data-interes en el enlace; sin eso, asesoría y «aún no lo sé».

export default function ContactForm({ form: t, interests, turnstileSitekey, privacyHref }) {
  const form = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ text: '', kind: '' });
  const [sending, setSending] = useState(false);
  const [ctx, setCtx] = useState({ tipo: t.tipos[0], interes: t.labels.other });

  const errorOf = (input) => {
    if (input.type === 'checkbox') return input.checked ? '' : t.errors.privacy;
    const key = ['valueMissing', 'typeMismatch', 'tooShort', 'patternMismatch', 'tooLong'].find((k) => input.validity[k]);
    return key ? t.errors[key] : '';
  };

  useEffect(() => {
    const label = (id) => interests.flatMap((g) => g.options).find((o) => o.id === id)?.label;
    const choose = ({ tipo, interes }) => setCtx((c) => ({ tipo: t.tipoIds[tipo] ?? c.tipo, interes: label(interes) ?? c.interes }));
    const q = new URLSearchParams(location.search);
    choose({ tipo: q.get('tipo'), interes: q.get('interes') });
    const onClick = (e) => {
      const a = e.target.closest?.('a[data-tipo], a[data-interes]');
      if (a) choose(a.dataset);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (!turnstileSitekey) return;
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    s.async = true;
    document.head.append(s);
    return () => s.remove();
  }, [turnstileSitekey]);

  // Los campos que se validan son los controles dentro de un [data-field] (Field.jsx y la casilla de privacidad).
  const check = (input) => setErrors((e) => ({ ...e, [input.name]: errorOf(input) }));
  const onBlur = (e) => { if (e.target.name && e.target.closest('[data-field]')) check(e.target); };
  const onChange = (e) => { if (errors[e.target.name]) check(e.target); };

  async function onSubmit(e) {
    e.preventDefault();
    const fields = [...form.current.querySelectorAll('[data-field] :is(input, select, textarea)')];
    const next = Object.fromEntries(fields.map((f) => [f.name, errorOf(f)]));
    setErrors(next);
    const bad = fields.find((f) => next[f.name]);
    if (bad) { bad.focus(); setStatus({ text: t.status.check, kind: 'error' }); return; }
    setSending(true);
    setStatus({ text: t.status.sending, kind: '' });
    try {
      const res = await fetch(url('contacto.php'), { method: 'POST', body: new FormData(form.current), headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        form.current.reset();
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
  const aria = (name) => ({ id: name, name, 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `${name}-error` : undefined });

  return (
    <form className="grid gap-5" ref={form} action={url('contacto.php')} method="post" noValidate onSubmit={onSubmit} onBlur={onBlur} onChange={onChange} onInput={onChange}>
      <details className="group rounded-xl bg-background">
        <summary className="flex list-none flex-wrap items-baseline gap-x-3 gap-y-1 rounded-xl px-4 py-3.5 [&::-webkit-details-marker]:hidden">
          <span className="type-caption text-subtle">{L.context}</span>
          <span className="font-medium">{ctx.tipo} / {ctx.interes}</span>
          <span className="ml-auto type-caption font-medium text-signal underline-offset-4 group-open:hidden hover:underline">{L.change}</span>
        </summary>
        <div className="grid gap-5 px-4 pt-1 pb-4 sm:grid-cols-2">
          {field('tipo', L.tipo, (
            <NativeSelect {...aria('tipo')} required value={ctx.tipo} onChange={(e) => setCtx((c) => ({ ...c, tipo: e.target.value }))}>
              {t.tipos.map((x) => <NativeSelectOption key={x}>{x}</NativeSelectOption>)}
            </NativeSelect>
          ))}
          {field('interes', L.interes, (
            <NativeSelect {...aria('interes')} required value={ctx.interes} onChange={(e) => setCtx((c) => ({ ...c, interes: e.target.value }))}>
              {interests.map((g) => g.group
                ? <NativeSelectOptGroup key={g.group} label={g.group}>{g.options.map((o) => <NativeSelectOption key={o.id}>{o.label}</NativeSelectOption>)}</NativeSelectOptGroup>
                : g.options.map((o) => <NativeSelectOption key={o.id}>{o.label}</NativeSelectOption>))}
            </NativeSelect>
          ))}
        </div>
      </details>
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
      {turnstileSitekey && <div className="cf-turnstile" data-sitekey={turnstileSitekey} data-language="es" />}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
        <Button size="lg" type="submit" disabled={sending}>
          {sending && <Loader2 className="anim:animate-spin" />}{t.submit}
        </Button>
        <p className="type-caption text-muted-foreground data-[kind=error]:font-medium data-[kind=error]:text-foreground data-[kind=ok]:font-medium data-[kind=ok]:text-signal" role="status" aria-live="polite" data-kind={status.kind}>{status.text}</p>
      </div>
    </form>
  );
}
