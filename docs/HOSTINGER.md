# Publicar en Hostinger (defynia.com)

Cada push a `main` compila el sitio para `https://defynia.com` (acción «Compilar para Hostinger») y deja los
archivos listos en la rama **`hostinger`**. Esa rama es lo único que va en `public_html`.

## Una sola vez

1. **Respaldar el sitio actual** de defynia.com (hPanel → Archivos → Respaldos), porque se reemplaza.
2. **Conectar el repositorio** (hPanel → Avanzado → GIT):
   - Repositorio: `git@github.com:Defynia/WebDefy.git` · Rama: `hostinger` · Directorio: vacío (= `public_html`).
   - `public_html` debe estar vacío al crear la conexión.
   - Como el repositorio es privado: copiar la clave SSH que muestra hPanel y agregarla en GitHub →
     WebDefy → Settings → Deploy keys (solo lectura).
   - Activar **Despliegue automático** y pegar la URL del webhook en GitHub → Settings → Webhooks, para que cada
     cambio en `hostinger` se publique solo. Sin webhook, usar el botón «Desplegar» en hPanel.
3. **Correo**: crear `no-reply@defynia.com` (remitente del formulario) y confirmar que existe
   `administracion@defynia.com` (recibe las solicitudes). En hPanel → Correos → DNS, activar SPF, DKIM y DMARC.
4. **Cloudflare Turnstile** (gratis, dash.cloudflare.com → Turnstile → Agregar sitio `defynia.com`):
   - La clave de sitio va en `src/content/site.js` → `contact.turnstileSitekey` (es pública).
   - La clave secreta va en el servidor, en `public_html/contacto.local.php` (nunca en el repositorio):

     ```php
     <?php
     return [
         'mail_from'        => 'no-reply@defynia.com',
         'turnstile_secret' => 'CLAVE_SECRETA',
     ];
     ```
5. **SSL**: hPanel → Seguridad → SSL, activo para `defynia.com` y `www.defynia.com`. El `.htaccess` manda todo a
   `https://defynia.com`.
6. (Opcional) **Clarity**: en GitHub → Settings → Secrets and variables → Actions → Variables, crear
   `PUBLIC_CLARITY_ID` y volver a correr la acción.

## Comprobar después de publicar

- Abrir `https://defynia.com`, `http://www.defynia.com` (debe redirigir) y `https://defynia.com/sitemap.xml`.
- Enviar una solicitud de prueba con el formulario y confirmar que llega a `administracion@defynia.com`.
- Dar de alta el sitio en Google Search Console y Bing Webmaster Tools y enviar el sitemap.
