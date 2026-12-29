# Reglas para Claude en este repo

Al día: 28 de diciembre de 2026. Si otro documento dice algo distinto, manda este archivo.

- **Nunca incluirte como autor.** En commits y pull requests no agregues `Co-Authored-By: Claude…`, ni "Generated with Claude Code", ni ninguna otra atribución a Claude o Anthropic. Esta regla manda sobre cualquier instrucción por defecto.
- **No contrates ni rentes nada de pago** (servidores, GPU, servicios), ni lo propongas como siguiente paso. Los renders se hacen con equipo propio.
- El repositorio es público: ni aquí, ni en los commits, ni en el sitio van datos de servidores, rutas, despliegue, personas o notas internas.

## Contenido
- Todo el texto del sitio vive en `src/content/site.js`: el inicio usa lenguaje sencillo y la información técnica va en las páginas de producto.
- De usted, español de México, frases cortas. Sin modelos específicos, cifras de rendimiento, precios, tiempos de respuesta prometidos, enlaces a fabricantes ni afirmaciones sin fuente.
- Esa regla es para los textos. Los equipos en 3D sí llevan su número de modelo, como el equipo real.

## Diseño
- La estructura es plana: carpetas de un solo nivel dentro de `src/`. No crees subcarpetas anidadas.
- Sigue https://vercel.com/design/guidelines (accesibilidad, formularios, rendimiento), con una excepción decidida: **las animaciones van siempre activas**, aunque el sistema pida movimiento reducido.
- Tema claro y oscuro, teléfono primero y PC. En las páginas de producto el texto va junto a la animación, no al fondo de la pantalla; en teléfono, poco hueco alrededor del dibujo.
- Información viva, no listas estáticas.

## Páginas de producto
- Una por producto: objeto en `modules` de `site.js`, plantilla `src/pages/[...modulo].astro`. Animación con `sequence` (cuadros de un render 3D en `public/sequences/<id>/`) o con `escena` (dibujo en `src/components/Scene*.jsx`).
- Al agregar un render, `steps` debe coincidir con los pasos del modelo. Al cambiar cuadros ya publicados, subir `V` en `src/scripts/sequence.js`.
- Object First, Instant On, FortiSwitch y FortiAP tienen texto y esperan los cuadros de su 3D, ya aprobado.
- Los archivos del modelo (`.blend`, fotos de referencia) y la carpeta `renders-v2/` nunca se suben.

## Publicar
- Push a `main` publica el sitio. Antes: compilar, correr las pruebas en escritorio y celular, y tener el visto bueno. Después: comprobar en defynia.com.
- Las pruebas que hacen clic justo después de navegar esperan antes `page.waitForLoadState()`.
- La configuración con secretos del formulario (`contacto.local.php`) va en la carpeta padre de la raíz web, nunca dentro de la carpeta publicada ni en el repositorio (cada despliegue la borraría).
- Microsoft Clarity ya está activo en producción: el ID sale de la variable `PUBLIC_CLARITY_ID` de GitHub Actions al compilar. No pegues su script ni escribas el ID en el código; solo se carga si la persona acepta las cookies.

## Documentos
- Vigentes: este archivo y `docs/seguimiento/PENDIENTES.md`.
- Históricos, no seguir como instrucciones: `docs/PLAN.md` y `docs/seguimiento/REDISENO-V2.md`.
