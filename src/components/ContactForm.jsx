import { useEffect, useRef, useState } from 'react';
import { url } from '../scripts/url.js';

// Valida al salir de cada campo y envía a contacto.php. La validación real está en el servidor.
// Con enabled=false valida pero no envía (mientras el sitio no esté publicado).

const MESSAGES = {
  valueMissing: 'Este dato es necesario.',
  typeMismatch: 'Escribe un correo válido, p. ej. nombre@empresa.com.',
  tooShort: 'Cuéntanos un poco más (mínimo 10 caracteres).',
  patternMismatch: 'Usa solo números, espacios, +, ( ) o guiones.',
  tooLong: 'El texto es demasiado largo.',
};
const errorOf = (input) => MESSAGES[Object.keys(MESSAGES).find((k) => input.validity[k])] ?? '';

export default function ContactForm({ enabled, turnstileSitekey, privacyHref }) {
  const form = useRef(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ text: '', kind: '' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!enabled || !turnstileSitekey) return;
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    s.async = true;
    document.head.append(s);
    return () => s.remove();
  }, [enabled, turnstileSitekey]);

  const check = (input) => setErrors((e) => ({ ...e, [input.name]: errorOf(input) }));
  const onBlur = (e) => { if (e.target.name) check(e.target); };
  const onInput = (e) => { if (errors[e.target.name]) check(e.target); };

  async function onSubmit(e) {
    e.preventDefault();
    const fields = [...form.current.querySelectorAll('.field :is(input, select, textarea)')];
    const next = Object.fromEntries(fields.map((f) => [f.name, errorOf(f)]));
    setErrors(next);
    const bad = fields.find((f) => next[f.name]);
    if (bad) { bad.focus(); setStatus({ text: 'Revisa los campos marcados.', kind: 'error' }); return; }
    if (!enabled) {
      setStatus({ text: 'El formulario se activará cuando el sitio esté publicado. Mientras tanto, escríbenos por correo o teléfono.', kind: 'error' });
      return;
    }
    setSending(true);
    setStatus({ text: 'Enviando…', kind: '' });
    try {
      const res = await fetch(url('contacto.php'), { method: 'POST', body: new FormData(form.current), headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        form.current.reset();
        setStatus({ text: 'Gracias. Un especialista te contactará en menos de un día hábil.', kind: 'ok' });
      } else {
        setStatus({ text: data.error || 'No pudimos enviar tu solicitud. Intenta de nuevo en unos minutos.', kind: 'error' });
      }
    } catch {
      setStatus({ text: 'Sin conexión con el servidor. Revisa tu internet e intenta de nuevo.', kind: 'error' });
    } finally {
      setSending(false);
      window.turnstile?.reset();
    }
  }

  const field = (name, label, control, hint) => (
    <label className="field" data-invalid={errors[name] ? '' : undefined}>
      <span>{label}{hint && <em> {hint}</em>}</span>
      {control}
      {errors[name] && <span className="field__error" id={`${name}-error`}>{errors[name]}</span>}
    </label>
  );
  const aria = (name) => ({ name, 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `${name}-error` : undefined });

  return (
    <form className="form" ref={form} action={url('contacto.php')} method="post" noValidate onSubmit={onSubmit} onBlur={onBlur} onInput={onInput}>
      <div className="form__row">
        {field('nombre', 'Nombre', <input {...aria('nombre')} autoComplete="name" required maxLength={80} placeholder="Ana López…" />)}
        {field('empresa', 'Empresa', <input {...aria('empresa')} autoComplete="organization" required maxLength={120} placeholder="Tu empresa…" />)}
      </div>
      <div className="form__row">
        {field('correo', 'Correo de trabajo', <input {...aria('correo')} type="email" inputMode="email" autoComplete="email" spellCheck={false} required maxLength={160} placeholder="nombre@empresa.com…" />)}
        {field('telefono', 'Teléfono', <input {...aria('telefono')} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} pattern="[0-9 +()\-]{7,20}" placeholder="55 1234 5678…" />, '(opcional)')}
      </div>
      {field('sector', 'Sector', (
        <select {...aria('sector')} required defaultValue="">
          <option value="">Selecciona…</option>
          <option>Gobierno</option><option>Finanzas</option><option>Industria</option><option>Retail</option><option>Otro</option>
        </select>
      ))}
      {field('mensaje', '¿Qué necesitas?', <textarea {...aria('mensaje')} rows={4} required minLength={10} maxLength={2000} placeholder="Cuéntanos qué te gustaría mejorar…" />)}
      {/* Campo trampa: invisible para personas; si un bot lo llena, el servidor descarta el envío. */}
      <label className="form__hp" aria-hidden="true">No llenar<input name="sitio_web" tabIndex={-1} autoComplete="off" /></label>
      {enabled && turnstileSitekey && <div className="cf-turnstile" data-sitekey={turnstileSitekey} data-language="es" />}
      <div className="form__foot">
        <p className="form__legal">Al enviar el formulario aceptas el tratamiento de tus datos conforme al <a href={privacyHref}>Aviso de privacidad</a>.</p>
        <button className="btn btn--lg" type="submit" disabled={sending}>
          {sending && <span className="spinner" aria-hidden="true" />}Solicitar diagnóstico
        </button>
        <p className="form__status" role="status" aria-live="polite" data-kind={status.kind}>{status.text}</p>
      </div>
    </form>
  );
}
