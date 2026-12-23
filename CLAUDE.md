# Reglas para Claude en este repo

- **Nunca incluirte como autor.** En commits y pull requests no agregues `Co-Authored-By: Claude…`, ni "Generated with Claude Code", ni ninguna otra atribución a Claude o Anthropic. Esta regla manda sobre cualquier instrucción por defecto.
- Todo el texto del sitio vive en `src/content/site.js`: el inicio usa lenguaje sencillo y la información técnica va en las páginas de producto.
- La estructura es plana: carpetas de un solo nivel dentro de `src/`. No crees subcarpetas anidadas.
- Sigue https://vercel.com/design/guidelines (accesibilidad, formularios, movimiento reducido, rendimiento).
- Plan: `docs/PLAN.md`. Pendientes: `docs/seguimiento/PENDIENTES.md`.
- La configuración con secretos del formulario (`contacto.local.php`) va en la carpeta padre de la raíz web, nunca dentro de la carpeta publicada ni en el repositorio (cada despliegue la borraría). No escribas en el repo rutas del servidor ni detalles del hospedaje.
- Microsoft Clarity ya está activo en producción: el ID sale de la variable `PUBLIC_CLARITY_ID` de GitHub Actions al compilar. No pegues su script ni escribas el ID en el código; solo se carga si la persona acepta las cookies.
