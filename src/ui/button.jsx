import * as React from "react"
import { cva } from "class-variance-authority";
import { cn } from "cn"
import { Slot } from "radix-ui"

// Botón del sitio (shadcn, ajustado): píldora. Con href es un enlace <a>; así sirve también en archivos .astro,
// donde asChild no funciona (los hijos llegan como HTML, no como elementos de React).
// El texto puede partir línea en teléfono: cada tamaño fija el alto mínimo, no el alto.
// El foco usa el contorno global (global.css), no un anillo propio.
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full text-center font-medium text-balance transition-[color,background-color,border-color,box-shadow,translate] duration-300 select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.1em]",
  {
    variants: {
      variant: {
        // Degradado del morado del escudo con un halo suave; con el puntero se eleva un poco.
        default: "bg-[linear-gradient(135deg,#6610f2,#8a3ffc)] text-primary-foreground shadow-[0_10px_24px_-12px_rgb(102_16_242/.75),inset_0_1px_0_rgb(255_255_255/.2)] hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-12px_rgb(102_16_242/.85),inset_0_1px_0_rgb(255_255_255/.25)]",
        outline: "border border-input text-foreground hover:-translate-y-0.5 hover:border-signal hover:text-signal hover:shadow-[0_10px_24px_-16px_rgb(102_16_242/.6)]",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "text-foreground hover:bg-accent",
        link: "rounded-sm text-signal underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-11 px-5 py-2 text-[0.9375rem]",
        sm: "min-h-9 px-4 py-1.5 text-sm",
        lg: "min-h-12 px-7 py-2.5 text-[1.0625rem]",
        icon: "size-10",
      },
    },
    // Enlace de texto («Conocer más ›»): sin relleno lateral y con los íconos pegados al texto.
    compoundVariants: [{ variant: "link", className: "gap-1 px-0" }],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  href,
  type,
  ...props
}) {
  const Comp = asChild ? Slot.Root : href ? "a" : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      href={href}
      type={Comp === "button" ? type ?? "button" : type}
      {...props}
    />
  )
}

export { Button, buttonVariants }
