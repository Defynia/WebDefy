import { useEffect, useRef, useState } from 'react';
import { url } from '../scripts/url.js';
import { clarityEvent } from '../scripts/clarity.js';

// Valida al salir de cada campo y envía a contacto.php, que vuelve a validar todo (la validación real está en el servidor).
// Los enlaces «Solicitar…» eligen el tipo y el interés: ?tipo=…&interes=… en la URL o data-tipo/data-interes en el enlace.

export default function ContactForm({ form: t, interests, turnstileSitekey, privacyHref }) {
  const form = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ text: '', kind: '' });
  const [sending, setSending] = useState(false);

  const errorOf = (input) => {
    if (input.type === 'checkbox') return input.checked ? '' : t.errors.privacy;
    const key = ['valueMissing', 'typeMismatch', 'tooShort', 'patternMismatch', 'tooLong'].find((k) => input.validity[k]);
    return key ? t.errors[key] : '';
  };

  useEffect(() => {
    const el = form.current.elements;
    const label = (id) => interests.flatMap((g) => g.options).find((o) => o.id === id)?.label;
    const choose = ({ tipo, interes }) => {
      if (t.tipoIds[tipo]) el.tipo.value = t.tipoIds[tipo];
      if (label(interes)) el.interes.value = label(interes);
    };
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
    <label className="field" data-invalid={errors[name] ? '' : undefined}>
      <span>{label}{hint && <em> {hint}</em>}</span>
      {control}
      {errors[name] && <span className="field__error" id={`${name}-error`}>{errors[name]}</span>}
    </label>
  );
  const aria = (name) => ({ name, 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `${name}-error` : undefined });

  return (
    <form className="form" ref={form} action={url('contacto.php')} method="post" noValidate onSubmit={onSubmit} onBlur={onBlur} onChange={onChange} onInput={onChange}>
      <div className="form__row">
        {field('tipo', L.tipo, (
          <select {...aria('tipo')} required defaultValue="">
            <option value="" disabled>{L.choose}</option>
            {t.tipos.map((x) => <option key={x}>{x}</option>)}
          </select>
        ))}
        {field('interes', L.interes, (
          <select {...aria('interes')} required defaultValue="">
            <option value="" disabled>{L.choose}</option>
            {interests.map((g) => g.group
              ? <optgroup key={g.group} label={g.group}>{g.options.map((o) => <option key={o.id}>{o.label}</option>)}</optgroup>
              : g.options.map((o) => <option key={o.id}>{o.label}</option>))}
          </select>
        ))}
      </div>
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
        <button className="btn btn--lg" type="submit" disabled={sending}>
          {sending && <span className="spinner" aria-hidden="true" />}{t.submit}
        </button>
        <p className="form__status" role="status" aria-live="polite" data-kind={status.kind}>{status.text}</p>
      </div>
    </form>
  );
}
