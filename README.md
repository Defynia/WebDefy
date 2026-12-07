# defynia: sitio web

Astro + Vite + React. El inicio usa lenguaje sencillo; cada producto tiene su página técnica.

```
src/
  content/site.js      ← TODO el texto del sitio (inicio, fichas técnicas, contacto)
  pages/               ← una ruta por archivo: index, [producto] (/fortinet, /aruba, /nutanix, /veeam), aviso-de-privacidad
  layouts/Base.astro   ← <head>, tema, navegación y pie
  components/          ← Hero (escudo 3D), ProductStory (renders con scroll), Layers, ContactForm, Nav, Footer, Contact
  scripts/             ← lógica de animación (anime.js, three.js, secuencias de cuadros)
  styles/global.css    ← diseño
public/
  sequences/           ← renders de Blender (fortinet, aruba, nutanix), 4 variantes cada uno
  assets/              ← logo, wordmark, favicon, og.jpg
  contacto.php         ← procesa el formulario (Hostinger)
```

## Comandos

- `npm run dev`: desarrollo en http://localhost:4321
- `npm run build`: genera `dist/` (eso es lo que se sube al servidor)
- `npm run preview`: sirve `dist/`

`?motion=1` fuerza las animaciones aunque el sistema pida movimiento reducido.

## Antes de publicar

- Revisar `docs/seguimiento/PENDIENTES.md` (datos con `pendiente: true` en `src/content/site.js`, `turnstileSitekey`).
- Completar los `[datos entre corchetes]` del aviso de privacidad.
- Compilar con `SITE_URL=https://dominio npm run build` para tener canonical, og:image e indexación (sin `SITE_URL` sale `noindex`).
- Subir `contacto.local.php` a mano al servidor.
