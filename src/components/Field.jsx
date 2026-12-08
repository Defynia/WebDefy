import Icon from './Icon.jsx';

// Campo del formulario: etiqueta, control, (opcional) y error ligado con aria-describedby.
// select: agrega la flecha como ícono SVG (el control la tapa con su propio estilo).
export default function Field({ name, label, hint, error, select = false, children }) {
  return (
    <label className={`field${select ? ' field--select' : ''}`} data-invalid={error ? '' : undefined}>
      <span className="field__label">{label}{hint && <em> {hint}</em>}</span>
      <span className="field__control">
        {children}
        {select && <Icon name="chevron-down" className="field__chevron" />}
      </span>
      {error && <span className="field__error" id={`${name}-error`}>{error}</span>}
    </label>
  );
}
