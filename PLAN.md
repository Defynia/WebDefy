# Plan

## Reglas
- En commits y pull requests no se incluye a Claude como autor (nada de `Co-Authored-By: Claude`, "Generated with Claude Code" ni otra atribución).

## Hecho
- Estructura nueva en Astro + Vite + React. El inicio usa lenguaje sencillo; cada producto tiene su página técnica (`/fortinet`, `/aruba`, `/nutanix`, `/veeam`).
- Renders de Blender, escudo 3D y animaciones portados del proyecto LandingDefy-Anime.

## Pendiente (datos de defynia)
- Correo, teléfono y ciudad de contacto (`src/content/site.js` → `contact`).
- Datos legales del aviso de privacidad (los `[corchetes]`).
- `SITE_URL` del dominio final, para canonical, og:image e indexación.
- Confirmar el Security Compute Rating de FortiGate y el modelo de Nutanix.
- Que el equipo revise los textos sencillos del inicio.
- Al publicar en Hostinger: `formEnabled: true`, `turnstileSitekey` y subir `contacto.local.php` a mano.
