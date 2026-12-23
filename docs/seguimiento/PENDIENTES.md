# Pendientes

Cada dato vive en `src/content/site.js` con `pendiente: true` y no se muestra mientras tenga esa marca.
Para confirmarlo: llenar el valor y quitar `pendiente: true` (o ponerlo en `false`). Nada más.

«Sin asignar» = el plan no dice quién lo confirma.

## Datos de contenido (`src/content/site.js`)

| Dato | Dónde | Quién lo confirma |
|---|---|---|
| Qué incluye el nivel Advance de servicios administrados | `services.items` (id `administrados`) → `niveles[0]` | Equipo DEFYNIA |
| Qué incluye el nivel + de servicios administrados | `services.items` (id `administrados`) → `niveles[1]` | Equipo DEFYNIA |
| Condiciones de la atención de emergencias 24/7 | `services.items` (id `emergencias`) → `condiciones` | Sin asignar |
| Número de emergencias 24/7 (bloque aparte del contacto comercial) | `contact.emergencias` | Sin asignar |
| «10 años de experiencia» | `why.items` | Raúl |
| Teléfono de la oficina de Zapopan | `contact.oficinas[0].telefono` | Sin asignar |
| Teléfono de la oficina de Ciudad de México | `contact.oficinas[1].telefono` | Sin asignar |
| WhatsApp empresarial | `contact.whatsapp` | Sin asignar |
| Horario de atención | `contact.horario` | Sin asignar |
| Enlace a Facebook | `contact.redes[0].url` | Sin asignar |
| Enlace a Instagram | `contact.redes[1].url` | Sin asignar |

## Aviso de privacidad (`src/content/site.js` → `privacy`)

| Dato | Quién lo confirma |
|---|---|
| Razón social | Equipo DEFYNIA |
| Domicilio | Equipo DEFYNIA |
| Correo para derechos ARCO | Equipo DEFYNIA |
| Fecha de última actualización | Equipo DEFYNIA (al publicar) |
| Nombre del proveedor de hospedaje y correo | Equipo DEFYNIA (al contratar Hostinger) |

Mientras falten razón social, domicilio o correo ARCO, el aviso se publica sin esos datos: no se inventan.

## Fuera de alcance de este plan (se conectan al publicar)

- `SITE_URL` del dominio final: activa canonical, og:image, sitemap e indexación.
- `PUBLIC_CLARITY_ID`: hecho (18 dic 2026), como variable de GitHub Actions. Verificado: Clarity recibe datos después de «Aceptar».
- Turnstile: `contact.turnstileSitekey` (sitio, ya puesta) y `turnstile_secret` (en `contacto.local.php`).
- `contacto.local.php` en la carpeta padre de public_html, fuera de git y de la web (también se lee junto a contacto.php) con `turnstile_secret`, `mail_from`
  (`noreply@defynia.com`) y, para enviar por Microsoft 365, `graph_tenant`, `graph_client_id` y `graph_secret`.
- Microsoft 365: aplicación en Entra ID con el permiso de aplicación Mail.Send (consentimiento de administrador),
  limitada con una directiva de acceso de Exchange a enviar solo como `noreply@defynia.com`.

## Decisiones que el plan no define (tomadas para no detener el trabajo)

- **Formulario siempre activo.** Se quitó `formEnabled`: el formulario siempre envía a `contacto.php`. Mientras el servidor no esté configurado (sin Turnstile), `contacto.php` responde «El formulario todavía no está configurado. Escríbanos por correo.».
- **Interés del formulario.** `contacto.php` valida el tipo de solicitud contra la lista fija y el interés solo por forma (texto de 2 a 80 caracteres), para no duplicar el catálogo de servicios y marcas.
- **Clarity y consentimiento.** Sin `PUBLIC_CLARITY_ID` no se carga Clarity ni se muestra el aviso de cookies ni el enlace «Preferencias de cookies». Con el ID, Clarity se carga solo tras «Aceptar» y se le avisa con `clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' })` (el sitio no hace publicidad). Al retirar el consentimiento se llama `clarity('consent', false)`.
- **Franja de logos en texto.** No hay archivos oficiales de logos en el repo; se muestran los nombres. Para usar logos, agregar los SVG que entregue cada fabricante.
- **Sitemap y robots.** Se generan en la compilación; necesitan `SITE_URL` para llevar URLs (sin él, el sitemap sale vacío y el sitio con `noindex`).
