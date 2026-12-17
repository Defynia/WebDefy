# defynia: sitio web

Astro + Vite + React, con Tailwind 4 y componentes de shadcn. El inicio usa lenguaje sencillo; cada producto tiene su página técnica.
El estado del rediseño y cómo se escribe el diseño (tokens, utilidades, componentes) están en `docs/seguimiento/REDISENO-V2.md`.

```
src/
  content/site.js      ← TODO el texto del sitio (inicio, fichas técnicas, contacto)
  pages/               ← una ruta por archivo: index, [producto] (/fortinet, /sentinelone, /aruba, /nutanix, /veeam), aviso-de-privacidad, sitemap.xml, robots.txt
  layouts/Base.astro   ← <head>, tema claro u oscuro, navegación y pie
  components/          ← Hero (escudo 3D), ProductStory (capítulos con render o escena), Scenes, Layers, ContactForm, Nav, Footer, Contact
  ui/                  ← componentes de shadcn (botón, tarjeta, campos…); se agregan con `npx shadcn@latest add <nombre>`
  lib/utils.js         ← cn(), para unir clases
  scripts/             ← lógica de animación (anime.js, three.js, secuencias de cuadros), menú y tema
  styles/global.css    ← tema de Tailwind (colores, tipografía, medidas) y base; el diseño de cada pieza va en su marcado
public/
  sequences/           ← renders de Blender (fortinet, aruba, nutanix), 4 variantes cada uno
  assets/              ← logo, wordmark, favicon, og.jpg
  contacto.php         ← procesa el formulario (Hostinger)
```

## Comandos

- `npm run dev`: desarrollo en http://localhost:4321
- `npm run build`: genera `dist/` (eso es lo que se sube al servidor)
- `npm run preview`: sirve `dist/`
- `npm test`: pruebas de Playwright (`tests/`) en escritorio y celular; compila y levanta su propio servidor

`?motion=1` fuerza las animaciones aunque el sistema pida movimiento reducido. `?lite=1` fuerza el escudo 3D aunque la GPU sea por software.

## Vista previa

Cada push a `main` publica una vista previa en https://defynia.github.io/WebDefy/ (`.github/workflows/pages.yml`).
El formulario no envía ahí: GitHub Pages no ejecuta PHP. Requiere una vez: Settings → Pages → Source: «GitHub Actions».

## Antes de publicar

- Revisar `docs/seguimiento/PENDIENTES.md` (datos con `pendiente: true` en `src/content/site.js`, `turnstileSitekey`).
- Completar los `[datos entre corchetes]` del aviso de privacidad.
- Compilar con `SITE_URL=https://dominio npm run build` para tener canonical, og:image e indexación (sin `SITE_URL` sale `noindex`).
- Subir `contacto.local.php` a mano al servidor.
- Compilar con `PUBLIC_CLARITY_ID=…` para activar Microsoft Clarity (con aviso de cookies). Sin él no se carga.
