import { CircleAlert } from 'lucide-react';
import { Label } from '../ui/label.jsx';

// Campo del formulario: etiqueta, control (el hijo, con id = name) y su error, ligado con aria-describedby.
export default function Field({ name, label, hint, error, children }) {
  return (
    <div className="grid content-start gap-2" data-field>
      <Label htmlFor={name}>{label}{hint && <span className="font-normal text-subtle">{hint}</span>}</Label>
      {children}
      <FieldError id={`${name}-error`} error={error} />
    </div>
  );
}

// El error no depende del color: lleva signo y mensaje, y el campo engrosa su borde (aria-invalid).
export function FieldError({ id, error }) {
  if (!error) return null;
  return (
    <p className="flex items-start gap-2 type-caption font-medium" id={id}>
      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{error}
    </p>
  );
}
