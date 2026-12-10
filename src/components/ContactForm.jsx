import { useEffect, useRef, useState } from 'react';
import { url } from '../scripts/url.js';
import { clarityEvent } from '../scripts/clarity.js';
import { Loader2 } from 'lucide-react';
import { Button } from '../ui/button.jsx';
import Field from './Field.jsx';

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

  const check = (input) => setErrors((e) => ({ ...e, [input.name]: errorOf(input) }));
  const onBlur = (e) => { if (e.target.name && e.target.closest('.field')) check(e.target); };
  const onChange = (e) => { if (errors[e.target.name]) check(e.target); };

  async function onSubmit(e) {
    e.preventDefault();
    const fields = [...form.current.querySelectorAll('.field :is(input, select, textarea)')];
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

  // pattern del teléfono: ( ) y - van escapados porque el navegador compila pattern con la bandera v.
  const L = t.labels;
  const P = t.placeholders;
  const field = (name, label, control, hint) => (
    <Field name={name} label={label} hint={hint} error={errors[name]} select={control.type === 'select'}>{control}</Field>
  );
  const aria = (name) => ({ name, 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `${name}-error` : undefined });

  return (
    <form className="form" ref={form} action={url('contacto.php')} method="post" noValidate onSubmit={onSubmit} onBlur={onBlur} onChange={onChange} onInput={onChange}>
      <details className="form__ctx">
        <summary>
          <span className="form__ctx-k mono">{L.context}</span>
          <span className="form__ctx-v">{ctx.tipo} / {ctx.interes}</span>
          <span className="form__ctx-edit mono">{L.change}</span>
        </summary>
        <div className="form__row">
          {field('tipo', L.tipo, (
            <select {...aria('tipo')} required value={ctx.tipo} onChange={(e) => setCtx((c) => ({ ...c, tipo: e.target.value }))}>
              {t.tipos.map((x) => <option key={x}>{x}</option>)}
            </select>
          ))}
          {field('interes', L.interes, (
            <select {...aria('interes')} required value={ctx.interes} onChange={(e) => setCtx((c) => ({ ...c, interes: e.target.value }))}>
              {interests.map((g) => g.group
                ? <optgroup key={g.group} label={g.group}>{g.options.map((o) => <option key={o.id}>{o.label}</option>)}</optgroup>
                : g.options.map((o) => <option key={o.id}>{o.label}</option>))}
            </select>
          ))}
        </div>
      </details>
      <div className="form__row">
        {field('nombre', L.nombre, <input {...aria('nombre')} autoComplete="name" required minLength={2} maxLength={80} placeholder={P.nombre} />)}
        {field('empresa', L.empresa, <input {...aria('empresa')} autoComplete="organization" required minLength={2} maxLength={120} placeholder={P.empresa} />)}
      </div>
      <div className="form__row">
        {field('correo', L.correo, <input {...aria('correo')} type="email" inputMode="email" autoComplete="email" spellCheck={false} required maxLength={160} placeholder={P.correo} />)}
        {field('telefono', L.telefono, <input {...aria('telefono')} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} pattern="[0-9 +\(\)\-]{7,20}" placeholder={P.telefono} />, L.optional)}
      </div>
      {field('mensaje', L.mensaje, <textarea {...aria('mensaje')} rows={4} required minLength={10} maxLength={2000} placeholder={P.mensaje} />)}
      <label className="field field--check" data-invalid={errors.privacidad ? '' : undefined}>
        <span className="check">
          <input type="checkbox" value="si" required {...aria('privacidad')} />
          <span>{t.privacy[0]}<a href={privacyHref}>{t.privacy[1]}</a>{t.privacy[2]}</span>
        </span>
        {errors.privacidad && <span className="field__error" id="privacidad-error">{errors.privacidad}</span>}
      </label>
      {/* Campo trampa: invisible para personas; si un bot lo llena, el servidor descarta el envío. */}
      <label className="form__hp" aria-hidden="true">{t.honeypot}<input name="sitio_web" tabIndex={-1} autoComplete="off" /></label>
      {turnstileSitekey && <div className="cf-turnstile" data-sitekey={turnstileSitekey} data-language="es" />}
      <div className="form__foot">
        <Button size="lg" type="submit" disabled={sending}>
          {sending && <Loader2 className="anim:animate-spin" />}{t.submit}
        </Button>
        <p className="form__status" role="status" aria-live="polite" data-kind={status.kind}>{status.text}</p>
      </div>
    </form>
  );
}
