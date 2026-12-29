# Pendientes

Al 28 de diciembre de 2026. Los datos sin confirmar viven en `src/content/site.js` con `pendiente: true` y no se muestran mientras tengan esa marca.
Para confirmarlos: llenar el valor y quitar `pendiente: true`.

## Datos del sitio

| Dato | Dónde |
|---|---|
| WhatsApp empresarial | `contact.whatsapp` |
| Enlace a LinkedIn | `contact.redes` |
| Condiciones de la atención de emergencias 24/7 | `services.items` (id `emergencias`) → `condiciones` |
| Quién escribe y firma las guías (ocultas hasta definirlo) | `guidesPage` |

## Animaciones 3D

Object First, Instant On, FortiSwitch y FortiAP: modelos aprobados el 28 de diciembre de 2026. Faltan sus cuadros finales (200 por variante, 4 variantes cada uno).
Al tenerlos: convertir, copiar a `public/sequences/<id>/`, agregar `sequence` al producto en `site.js`, igualar `steps`, probar y publicar.

## Contenido por confirmar

- FortiGate: aclarar en la ficha de Fortinet y en Preguntas frecuentes qué funciones se detienen al vencer la suscripción.
- Paquetes y mínimos de licencia de los productos de Fortinet, SentinelOne, HPE Aruba Networking, Nutanix y Veeam.
- Visto bueno a las preguntas frecuentes y a las preguntas y umbrales de la autoevaluación.

## Decisiones vigentes

- **Formulario siempre activo.** Se quitó `formEnabled`: el formulario siempre envía a `contacto.php`. Mientras el servidor no esté configurado (sin Turnstile), `contacto.php` responde «El formulario todavía no está configurado. Escríbanos por correo.».
- **Interés del formulario.** `contacto.php` valida el tipo de solicitud contra la lista fija y el interés solo por forma (texto de 2 a 80 caracteres), para no duplicar el catálogo de servicios y marcas.
- **Clarity y consentimiento.** Sin `PUBLIC_CLARITY_ID` no se carga Clarity ni se muestra el aviso de cookies ni el enlace «Preferencias de cookies». Con el ID, Clarity se carga solo tras «Aceptar» y se le avisa con `clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' })` (el sitio no hace publicidad). Al retirar el consentimiento se llama `clarity('consent', false)`.
- **Franja de logos en texto.** No hay archivos oficiales de logos en el repo; se muestran los nombres. Para usar logos, agregar los SVG que entregue cada fabricante.
- **Sitemap y robots.** Se generan en la compilación; necesitan `SITE_URL` para llevar URLs (sin él, el sitemap sale vacío y el sitio con `noindex`).
