# Plan de trabajo: WebDefy, contenido y mensaje

> **Nota (diciembre de 2026).** Este es el plan de la versión anterior del sitio. El rediseño v2 (rama `rediseno-v2`)
> cambia lo que aquí se daba por conservado: el diseño visual, el menú (sección 3), el hero (4.1) y el orden y la
> cantidad de secciones del inicio (4.2 a 4.6), y pasa los estilos a Tailwind con componentes de shadcn. Su estado y
> sus decisiones están en `docs/seguimiento/REDISENO-V2.md`.
> Siguen vigentes las reglas de contenido (sección 2), los textos por marca (4.5 y 5), el aviso de privacidad (7),
> Clarity (8) y la regla de pendientes.

Este documento es el plan completo y cerrado. Reemplaza las secciones 5, 6 y 7 del diagnóstico de la Etapa 0. Todo el contenido necesario está aquí; no hace falta consultar otros archivos.

## 0. Antes de empezar

1. Guarda este plan tal cual en `docs/PLAN.md` y haz un commit que solo contenga ese archivo.
2. No cambies el plan a medio camino. Si algo no está definido aquí:
   - no lo inventes ni detengas el trabajo;
   - aplica la regla de pendientes (sección 2);
   - anótalo en `docs/seguimiento/PENDIENTES.md`.
3. Al terminar cada bloque de la sección 10, haz un commit y reporta en una línea qué quedó.

## 1. Decisiones ya tomadas

- **Se conservan** la estructura actual de animaciones, los renders 3D, el scroll animado y el diseño visual. Cambian el contenido, el orden de las secciones y el mensaje.
- **Problema a resolver:** hoy no queda claro qué hace DEFYNIA, a qué se dedica ni en qué puede ayudar.
- **Prueba de aceptación:** una persona de un despacho contable, sin conocimientos técnicos, entra al sitio. En los primeros segundos debe entender qué es DEFYNIA, para quién es y qué hace. Al bajar, debe entender qué necesidad suya resolvemos y para qué sirve cada marca.
- **El inicio es para personas no técnicas.** Lo técnico (productos, fichas, siglas) vive en las páginas de marca. Cada dato aparece cuando el visitante está listo para leerlo: primero qué es y para qué sirve, después cómo funciona y la ficha.
- **Analítica:** solo Microsoft Clarity (sección 8). Google Analytics no entra en este plan.
- **Fuera de alcance:** hospedaje en Hostinger, dominio, `SITE_URL`, claves de Turnstile y configuración real de `contacto.php`. Se conectan después; el código debe quedar listo para recibirlos.

## 2. Reglas de contenido

1. Todos los textos tratan de **usted** al visitante. Revisa los textos existentes; hoy varios usan tú (por ejemplo, «Tu información…»).
2. **Quita del sitio** estas afirmaciones, porque no tienen respaldo:
   - «Tu información se almacena en servidores en México»;
   - «Un especialista te contacta en menos de un día hábil»;
   - «9× más rendimiento» de Fortinet y la referencia a la gama media;
   - cualquier modelo específico de equipo o cifra de rendimiento en las fichas técnicas (Fortinet, Nutanix y las demás).
3. **Regla de pendientes.** Todo dato marcado PENDIENTE en este plan:
   - se guarda en `src/content/site.js` con `pendiente: true`;
   - no se muestra en el sitio mientras tenga esa marca;
   - no deja huecos, títulos vacíos ni botones sin destino;
   - se lista en `docs/seguimiento/PENDIENTES.md` con quién lo confirma.
   Confirmar un dato debe consistir solo en llenar el valor y quitar la marca.
4. Ningún enlace manda al sitio de un fabricante. No se mencionan clientes, testimonios ni casos de éxito.
5. Nada de cifras sin fuente ni frases imposibles de demostrar, como «somos los mejores».
6. Todo el texto sigue centralizado en `src/content/site.js`.

## 3. Encabezado y menú

- **Logo a la izquierda:** escudo + palabra «defynia».
- **Menú** (anclas del inicio): Qué hacemos · Necesidades · Servicios · Marcas (desplegable con Fortinet, SentinelOne, HPE Aruba Networking, Nutanix y Veeam) · Por qué DEFYNIA · Contacto.
- **Botón fijo:** «Solicitar diagnóstico», que lleva al formulario.
- En celular se usa el mismo orden dentro del menú actual.

## 4. Inicio, sección por sección

### 4.1 Hero: el gancho de los primeros segundos

Conserva la animación del escudo, pero el mensaje debe verse completo desde el primer cuadro (scroll 0). Hoy el h1 es solo «defynia» y la frase aparece al 40 % del recorrido; eso es lo que se corrige.

- **Etiqueta superior:** Integrador de tecnología para empresas
- **h1:** Protegemos su operación. Impulsamos su crecimiento.
- **Subtítulo:** Integramos ciberseguridad, redes, infraestructura y respaldo para su empresa, desde el diagnóstico hasta el soporte.
- **Línea de apoyo:** Para empresas que dependen de su tecnología y no pueden detenerse.
- **Botones:** «Solicitar diagnóstico» (al formulario) y «Ver cómo le ayudamos» (a Necesidades).

### 4.2 Qué hacemos

**Título:** Qué hacemos

**Texto:**
> DEFYNIA es una empresa mexicana de integración de soluciones de tecnologías de la información. Ayudamos a las organizaciones a proteger, conectar, modernizar y administrar su tecnología. No solo vendemos equipos: entendemos cómo opera su empresa, le recomendamos la tecnología adecuada, la implementamos y le acompañamos después del proyecto.

**Cómo trabajamos** (reutiliza el componente de etapas que ya existe, ahora con 5 pasos):

| Paso | Qué recibe usted |
|---|---|
| 1. Entendemos lo que necesita | Un diagnóstico con hallazgos y prioridades |
| 2. Diseñamos la solución | Una propuesta técnica y económica a su medida |
| 3. La implementamos sin detener su operación | La solución instalada, configurada y probada |
| 4. La administramos, si usted lo pide | Nos encargamos de la operación diaria |
| 5. Le acompañamos | Soporte, mantenimiento y renovaciones |

### 4.3 Necesidades: qué resolvemos y cómo le ayudamos

**Título:** ¿Qué necesita su empresa?

Son 5 tarjetas. Cada una lleva la necesidad en palabras del cliente, cómo le ayudamos y un enlace al destino.

1. **«Quiero proteger mi empresa de ataques»**
   - Cómo le ayudamos: detenemos ataques en la entrada de su red, en el correo y en cada computadora y servidor.
   - Enlaces: Fortinet y SentinelOne.
2. **«Necesito conectar mis oficinas y sucursales»**
   - Cómo le ayudamos: conectamos sus sitios y a su personal remoto de forma segura, con una red cableada y un Wi-Fi confiables.
   - Enlaces: Fortinet y HPE Aruba Networking.
3. **«Mis servidores ya son viejos o caros de mantener»**
   - Cómo le ayudamos: modernizamos servidores y almacenamiento en una sola plataforma que se actualiza sin detener la operación.
   - Enlace: Nutanix.
4. **«No quiero perder mi información»**
   - Cómo le ayudamos: respaldamos servidores, nube y Microsoft 365, y comprobamos que la información se pueda recuperar.
   - Enlace: Veeam.
5. **«No tengo un equipo de TI que se encargue»**
   - Cómo le ayudamos: administramos su tecnología día a día y le damos soporte cuando lo necesita.
   - Enlace: sección Servicios (servicios administrados).

**Línea al pie:** Trabajamos con empresas de manufactura, comercio, logística, servicios financieros, educación y gobierno, entre otras.

### 4.4 Servicios

**Título:** Servicios

Los servicios administrados van destacados, en primer lugar y con más espacio.

- **Servicios administrados de TI.** Nos encargamos de la operación diaria de su tecnología, en dos niveles: Advance y +. Qué incluye cada nivel: PENDIENTE (lo confirma el equipo DEFYNIA).
- **Diagnóstico tecnológico.** Un cuestionario y una entrevista para revisar un área o un panorama general. Usted recibe un resumen con hallazgos y recomendaciones. Debe decir claramente: «No es una auditoría completa ni una prueba de penetración, y no incluye configurar ni corregir nada».
- **Consultoría tecnológica.** Un análisis a fondo con recomendaciones y un plan de trabajo.
- **Diseño e implementación.** Planeamos, instalamos, configuramos y probamos la solución.
- **Soporte técnico especializado.** Prevención y atención de fallas y solicitudes.
- **Mantenimiento de infraestructura.** Revisiones y actualizaciones programadas.
- **Atención de emergencias 24/7.** Respuesta a incidentes graves a cualquier hora. Condiciones y número de emergencias: PENDIENTE.

Cada servicio termina con «Solicitar información», que lleva al formulario con el servicio ya elegido.

### 4.5 Marcas: los capítulos animados

**Introducción de la sección:**
- **Título:** Las marcas con las que trabajamos
- **Texto:** Representamos a fabricantes líderes y los integramos en una sola solución para su empresa.
- **Franja de logos:** Fortinet, SentinelOne, HPE Aruba Networking, Nutanix, Veeam. Debajo, en texto: «También trabajamos con Microsoft, Lenovo, HPE y Object First».

**Los capítulos de scroll animado se quedan.** Se agrega SentinelOne como capítulo nuevo, usando un diagrama en lugar de render, igual que Veeam. Orden de los capítulos:

1. Fortinet
2. SentinelOne
3. HPE Aruba Networking
4. Nutanix
5. Veeam

Cada capítulo abre con esta capa general, en lenguaje llano, y cierra con el botón «Conocer [marca]», que lleva a su página.

**Fortinet**
- **Se llama:** Fortinet.
- **Qué hace:** protege y conecta su red. Su equipo principal, el firewall, se coloca entre su empresa e internet y decide qué entra y qué sale.
- **Para qué sirve:** detener ataques, conectar sucursales y personal remoto de forma segura, y seguir operando aunque falle un proveedor de internet.
- **Ejemplo:** una cadena con varias sucursales envía sus ventas e inventarios a la oficina central por una conexión cifrada, y cada tienda sigue trabajando si se cae uno de sus enlaces.

**SentinelOne**
- **Se llama:** SentinelOne.
- **Qué hace:** protege computadoras, servidores, cuentas de usuario y nube con inteligencia artificial que trabaja en el propio equipo, incluso sin internet.
- **Para qué sirve:** detener virus y ransomware, regresar un equipo atacado a como estaba antes del ataque y detectar cuentas robadas.
- **Ejemplo:** alguien entra con la contraseña del contador a las once de la noche y desde otro país; la plataforma lo detecta y bloquea la cuenta.

**HPE Aruba Networking**
- **Se llama:** HPE Aruba Networking.
- **Qué hace:** arma la red interna de su empresa: cables, switches, Wi-Fi y el control de quién se conecta.
- **Para qué sirve:** una red estable que no falla, Wi-Fi separado para empleados y visitantes, y que solo se conecte quien debe.
- **Ejemplo:** una oficina que crece o cambia de piso rearma su red sin cortes y separa cámaras, impresoras y visitantes de los equipos de trabajo.

**Nutanix**
- **Se llama:** Nutanix.
- **Qué hace:** junta servidores, almacenamiento y virtualización en una sola plataforma que se administra desde un solo lugar.
- **Para qué sirve:** modernizar equipos viejos, actualizar sin detener la operación y crecer por etapas, sin comprar de más.
- **Ejemplo:** una planta que trabaja tres turnos actualiza sus sistemas sin apagar nada en la noche.

**Veeam**
- **Se llama:** Veeam.
- **Qué hace:** respalda y recupera la información de su empresa: servidores, aplicaciones, correo y archivos.
- **Para qué sirve:** recuperar un archivo borrado, un servidor dañado o la operación completa después de un ataque.
- **Ejemplo:** muchas empresas creen que Microsoft 365 respalda su correo y sus archivos. Nosotros los respaldamos aparte para que pueda recuperarlos.

### 4.6 Por qué DEFYNIA

**Título:** Por qué DEFYNIA

**Se muestran:**
- **Certificados por las marcas que representamos.** Nombres, niveles y cantidad de certificaciones: PENDIENTE (lo confirma Santiago). Mientras tanto se muestra solo el enunciado general.
- **Otras empresas del sector nos subcontratan para sus implementaciones.** Sin nombres.
- **Capacitación constante** de nuestro equipo en cada fabricante.
- **Atención personalizada:** le acompañamos antes, durante y después del proyecto.
- **Tiempos de respuesta acordados por contrato (SLA).** Sin cifras. Los tiempos son PENDIENTE.

**Oculto hasta confirmar:**
- «10 años de experiencia»: PENDIENTE (lo confirma Raúl).

### 4.7 Llamada final y contacto

- **Título:** Hablemos de su operación
- **Texto:** Cuéntenos qué necesita y le proponemos por dónde empezar.
- **Datos que se muestran:**
  - correo: administracion@defynia.com;
  - oficinas: Zapopan, Jalisco, y Ciudad de México, sin domicilio ni mapa.
- **Datos PENDIENTE:** teléfono de cada oficina, WhatsApp empresarial, horario, enlaces a Facebook e Instagram, y número de emergencias 24/7. Este último va en un bloque aparte del contacto comercial.
- **Formulario**, con estos campos:
  1. tipo de solicitud: asesoría, cotización, diagnóstico o soporte;
  2. nombre completo;
  3. empresa;
  4. correo empresarial;
  5. teléfono (opcional);
  6. solución o servicio de interés;
  7. descripción breve;
  8. aceptación del aviso de privacidad.
- **Botón del formulario:** «Solicitar asesoría». Al enviar, se muestra un mensaje de confirmación.
- **Backend:** actualiza la validación de `contacto.php` a estos campos. El destinatario se lee de la configuración (administracion@defynia.com) y se mantiene Turnstile.
- **Configuración con secretos (decisión del 18 dic 2026):** `contacto.local.php` vive en la carpeta padre de la raíz web, fuera de git y de la web, porque cada despliegue reconstruye la carpeta publicada y borra lo que no viene en el repositorio. `contacto.php` lo busca primero ahí. Nunca se sube al repositorio.

## 5. Páginas de marca

Aplica a `/fortinet`, `/aruba`, `/nutanix` y `/veeam`, y a la nueva `/sentinelone`. Todas siguen el mismo orden:

1. **Se llama, qué hace y para qué sirve:** la misma capa general del capítulo del inicio.
2. **Ejemplos de uso:** de 3 a 4 situaciones del cliente (abajo, por marca).
3. **Productos:** cada uno con una línea en lenguaje llano.
4. **Render o diagrama y ficha técnica actuales,** quitando modelos y cifras (regla 2.2).
5. **Cómo lo implementa DEFYNIA:** diagnóstico → diseño y dimensionamiento por nuestros ingenieros → implementación sin detener la operación → administración, si usted la pide → soporte y renovaciones.
6. **Botón:** «Solicitar asesoría sobre [marca]», que lleva al formulario con la marca ya elegida.

### Fortinet

**Ejemplos de uso:**
- Cadenas con sucursales que necesitan conectarlas con la oficina central.
- Personal que trabaja desde casa y entra a los sistemas internos.
- Áreas de finanzas y compras que reciben correos falsos que piden transferencias.
- Firewalls que ya no reciben actualizaciones.

**Productos:**
- **FortiGate:** firewall, conexión segura entre sucursales (VPN) y combinación de varios enlaces de internet (SD-WAN).
- **FortiSwitch:** red cableada que se administra desde el mismo FortiGate.
- **FortiAP:** Wi-Fi empresarial administrado desde la misma plataforma.
- **FortiMail:** filtra los correos falsos, los virus y los enlaces que roban contraseñas.
- **FortiAnalyzer:** concentra los registros de la red para saber qué ocurrió y cuándo.
- **Servicios FortiGuard y FortiCare:** actualizaciones contra amenazas nuevas, garantía y soporte del fabricante.

### SentinelOne

**Ejemplos de uso:**
- Empresas sin un equipo de seguridad dedicado.
- Empresas que ya sufrieron un ataque.
- Equipos de trabajo fuera de la oficina.
- Empresas con servidores en AWS, Azure o Google Cloud.

**Productos:**
- **Singularity Complete:** protección de computadoras y servidores, con respuesta automática y la posibilidad de revertir los cambios de un ataque.
- **Singularity Identity:** detecta el uso indebido de cuentas y contraseñas. Aplica a empresas con Active Directory.
- **Singularity Cloud:** revisa la configuración de su nube, le indica qué corregir y muestra su avance hacia normas como ISO 27001.
- **Singularity Data Lake:** concentra y analiza los datos de seguridad de varias fuentes.
- **Purple AI:** asistente que explica en minutos qué pasó en un incidente, sin que la información salga de su consola.

**Nota de la página:** «Usted puede administrar su propia consola, o DEFYNIA puede administrarla por usted como servicio».

### HPE Aruba Networking

**Ejemplos de uso:**
- Oficinas que crecen o cambian de sede.
- Muchos usuarios y dispositivos conectados al mismo tiempo.
- Cámaras, sensores e impresoras en la misma red que los equipos de trabajo.
- Lentitud que parece culpa del proveedor de internet, pero que está en la red interna.

**Productos:**
- **Switches:** red cableada para computadoras, servidores, cámaras y puntos de acceso.
- **Puntos de acceso Wi-Fi:** cobertura confiable para oficinas, campus y tiendas.
- **Aruba Central:** administra y monitorea toda la red desde un solo panel en la nube.
- **ClearPass:** decide quién y qué puede conectarse, y con qué permisos.
- **HPE Networking Instant On:** switches y Wi-Fi sencillos para oficinas pequeñas.

### Nutanix

**Ejemplos de uso:**
- Servidores y almacenamiento al final de su vida útil.
- Licencias de virtualización por renovar.
- Empresas que quieren la flexibilidad de la nube sin sacar su información de sus instalaciones.
- Muchos servidores sueltos que complican la operación.

**Productos:**
- **Nutanix Cloud Infrastructure (NCI):** la base que une cómputo, almacenamiento y red.
- **AHV:** virtualización incluida, sin pagar una licencia aparte.
- **Unified Storage:** almacenamiento de bloques, archivos y objetos en la misma plataforma.
- **Nutanix Files:** servidor de archivos sin un equipo físico dedicado.
- **Nutanix Database Service:** automatiza la creación, copia y actualización de bases de datos.

**Nota de la página:** «Validamos que sus servidores Lenovo o HPE sean compatibles antes de comprar».

### Veeam

**Ejemplos de uso:**
- Empresas que respaldan, pero nunca han probado recuperar.
- Correo y archivos en Microsoft 365 sin un respaldo aparte.
- Empresas sin un segundo sitio para recuperarse de un desastre.
- Sector regulado que debe demostrar continuidad.

**Productos:**
- **Veeam Backup & Replication:** respalda y recupera servidores virtuales, físicos y en la nube, desde un archivo suelto hasta un equipo completo.
- **Veeam Data Platform:** todos sus ambientes y Microsoft 365 en una sola plataforma.
- **Veeam Agent:** respalda laptops y equipos físicos, incluso los que se conectan de forma remota.
- **Respaldo en la nube como servicio:** una copia fuera de sus instalaciones sin montar otro centro de datos.
- **Object First (Ootbi):** almacenamiento donde los respaldos no se pueden modificar ni borrar.

**Bloque explicativo: la regla 3-2-1-1-0**
- 3 copias de su información;
- en 2 medios distintos;
- 1 copia fuera de sitio;
- 1 copia que no se puede modificar;
- 0 errores, porque las copias se prueban.

## 6. SentinelOne: página nueva

- Crea `/sentinelone` con la estructura de la sección 5. Usa un diagrama, como Veeam, porque no hay render.
- Agrégala al menú, al capítulo del inicio, a las tarjetas de Necesidades y al sitemap.

## 7. Aviso de privacidad

- Cambia el párrafo que dice «No usamos cookies de publicidad ni de analítica». El nuevo texto debe:
  - explicar que se usa Microsoft Clarity para entender cómo se navega el sitio (mapas de calor y grabaciones de sesión anónimas);
  - aclarar que solo se activa si el visitante lo acepta;
  - decir que el visitante puede retirar su consentimiento.
- Razón social, domicilio y correo ARCO: PENDIENTE (equipo DEFYNIA). Aplica la regla de pendientes: no se publican datos inventados.

## 8. Microsoft Clarity

> **Estado (18 dic 2026): activado en producción.** El ID está en la variable `PUBLIC_CLARITY_ID` de GitHub Actions
> (en *Variables*, no en *Secrets*) y el aviso de cookies ya aparece en defynia.com.
> Verificado después de «Aceptar»: las peticiones POST a `clarity.ms/collect` responden 204. Los navegadores con protección
> contra rastreo (Firefox estricto o privado, bloqueadores) no cargan Clarity aunque se acepte: no es una falla del sitio.

- **Instalación.** Sigue https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-setup.
  - El script va en el `<head>`.
  - El ID del proyecto se lee de la variable `PUBLIC_CLARITY_ID`. Si no existe, no se carga nada.
- **Consentimiento.**
  - Aviso de cookies sencillo, con «Aceptar» y «Rechazar», usando los estilos del sitio.
  - Clarity solo se carga después de «Aceptar».
  - La elección se guarda en `localStorage`, con `try/catch`.
  - Agrega un enlace en el pie para cambiar la elección.
  - Revisa el artículo de *consent mode* de Clarity y aplica su API si corresponde.
- **Eventos personalizados.** Verifica los nombres exactos en la documentación de Clarity.
  - `form_enviado`
  - `clic_whatsapp`, `clic_telefono`, `clic_correo`
  - `clic_diagnostico`
  - `capitulo_[marca]`: se dispara al llegar a cada capítulo de marca del inicio, para saber qué marca interesa más.
  - `visita_pagina_[marca]`
- **Verificación.** Con consentimiento, aparecen peticiones POST a `clarity.ms/collect` en la pestaña Network. Sin consentimiento, no aparece ninguna.

## 9. Pruebas (Playwright dentro del repo, en `tests/`)

En escritorio y en celular:

1. En scroll 0 del inicio se ven el h1 y el subtítulo de la sección 4.1.
2. El menú lleva a cada sección y a las 5 páginas de marca; no hay enlaces rotos ni enlaces a sitios de fabricantes.
3. Ningún texto contiene las afirmaciones de la regla 2.2, ni «Lorem», ni datos con `pendiente: true`.
4. El formulario valida sus 8 campos y muestra el mensaje de confirmación (con el envío simulado).
5. Con movimiento reducido activado, el contenido se ve completo sin animación.
6. Sin WebGL, el sitio carga y muestra el texto; el render se sustituye por una imagen fija.
7. Todo se puede recorrer solo con teclado.
8. Clarity no se carga sin consentimiento y sí se carga después de aceptar.
9. No hay errores en la consola.

## 10. Orden de ejecución, con un commit por bloque

1. `docs/PLAN.md` y `docs/seguimiento/PENDIENTES.md`.
2. Contenido en `site.js`: textos nuevos, trato de usted, afirmaciones retiradas y marcas `pendiente`.
3. Encabezado, menú y hero.
4. Qué hacemos, Necesidades y Servicios.
5. Capítulos de marca del inicio, incluido el nuevo de SentinelOne, y la franja de logos.
6. Por qué DEFYNIA y contacto, con el formulario y `contacto.php`.
7. Páginas de marca y la nueva `/sentinelone`.
8. Aviso de privacidad, aviso de cookies y Clarity.
9. Pruebas de la sección 9 y compilación limpia.

Al final, entrega:
- la lista de lo que quedó;
- la lista de pendientes;
- capturas del hero en escritorio y en celular.
