import Icon from './Icon.jsx';

// Botón del sitio: enlace si lleva href, <button> si no. Los de acción («Solicitar…», «Conocer…») llevan flecha.
// size: 'sm' | 'md' | 'lg'. variant: 'primary' | 'ghost'. El resto de props (data-tipo, disabled, type…) pasa tal cual.
export default function Button({ href, size = 'md', variant = 'primary', arrow = !!href, className = '', children, ...rest }) {
  const Tag = href ? 'a' : 'button';
  const cls = ['btn', size !== 'md' && `btn--${size}`, variant !== 'primary' && `btn--${variant}`, className].filter(Boolean).join(' ');
  return (
    <Tag className={cls} href={href} type={href ? undefined : rest.type ?? 'button'} {...rest}>
      {children}
      {arrow && <Icon name="arrow-right" className="btn__arrow" />}
    </Tag>
  );
}
