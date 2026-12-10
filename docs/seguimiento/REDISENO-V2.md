# Rediseño v2: estado y relevo

Estado al 10 de diciembre de 2026. Rama `rediseno-v2`, que sale de `main` en el commit `247f749`.
**El trabajo está en pausa y a medias.** Este archivo sirve para retomarlo en otra sesión sin releer la conversación:
qué se pidió, qué está hecho, qué falta y cómo se trabaja.

El sitio compila (`npm run build`, 7 páginas). Las pruebas de `tests/` **no** se han actualizado ni corrido.

## 1. Qué pidió Axel, en orden

1. **Encargo.** Una versión nueva del sitio, alineada con tecnologías y estilos actuales, tomando como referencia
   animejs.com. Se conservan las animaciones y los modelos 3D. El sitio anterior abrumaba: mucha información, muy general
   («quieren abarcar todo y nada»), lento de leer. Al inicio debe salir el logo (el escudo y las letras de defynia) y
   después, en corto, qué resolvemos y qué hacemos. Quitar el aire de «AI slop» y de copia de Apple; menús limpios.
2. **Al aprobar el plan.** Solo tres colores: blanco, negro y el morado del logo. Subir al repo con la cuenta AxelDefy
   (no con la cuenta global de la máquina). Diseño con esmero.
3. **Durante el trabajo.** Revisar con Playwright lo que se implementa y dejarle un servidor en el navegador integrado.
4. **Corrección tras ver la primera versión** (la más importante):
   - El público principal entra por **teléfono**: se diseña y se revisa primero en teléfono.
   - Los renders empezaban antes y terminaban después de su espacio. Los quiere **como antes**: el capítulo se fija y
     la animación se ve **completa** mientras está fijo.
   - Faltaba **el nombre de la solución**: los capítulos solo decían «Proteger», «Conectar»… El título debe ser la marca.
   - El bloque gigante de la regla **3-2-1-1-0** ocupaba demasiado.
5. **Último pedido, pendiente.** Con el MCP de 21st.dev, usar sus iconos y sus prompts de plantillas para que el sitio
   se vea profesional, y que **Veeam y SentinelOne queden bien representados con una animación**. Las herramientas de
   21st no estaban disponibles en la sesión, así que pidió pausar y dejar este relevo.

## 2. Decisiones de diseño vigentes

- **Color.** `#000`, `#fff` y el morado del escudo `#6610F2` (fondos, botón principal, trazos gruesos). El morado
  aclarado `#9470FF` existe solo para texto y líneas finas sobre negro (el `#6610F2` no da contraste ahí). Los grises
  son blanco con transparencia. Sin rojo ni verde: los errores del formulario van con borde doble, signo y mensaje.
- **Tema.** Solo oscuro, sin interruptor. Hay secciones invertidas (clase `.invert`: papel blanco, texto negro, morado
  del logo para las cifras): «Por qué DEFYNIA» en el inicio y la ficha técnica en las páginas de marca.
- **Tipografía.** Sofia Sans (variable, 400–900) para todo el texto e IBM Plex Mono 500 para etiquetas y datos, en
  versalitas. Las sirve el propio sitio con la API de fuentes de Astro (`astro.config.mjs` → `fonts`); ya no hay Google
  Fonts. El logotipo es SVG (`Logo.astro`), no una fuente.
- **Forma.** Esquinas rectas, líneas finas, sin sombras, desenfoques ni degradados de color. Un solo adorno propio: el
  chaflán del escudo en el botón principal. Solo hay degradados a negro como velo de legibilidad sobre los renders.
- **Interacción.** El puntero recibe respuesta inmediata (0 ms) y la salida dura 125 ms (`--out`).
- **Movimiento.** Un momento orquestado (la entrada del logo). Lo demás responde al scroll o al puntero. Se quitaron
  las cascadas por tarjeta, la luz que seguía al cursor y los títulos palabra por palabra (`reveals.js` se borró).
- **Teléfono primero.** El CSS base es el de teléfono; `@media (min-width: 56.01rem)` cambia a pantalla ancha.
- **Contenido.** Todo sigue en `src/content/site.js`, tratando de «usted». El inicio pasó de unas 1,070 palabras a
  unas 400. Casi todo reutiliza textos ya aprobados; el titular del hero es nuevo y falta que el equipo lo apruebe:
  «Protegemos, conectamos, modernizamos y respaldamos la tecnología de su empresa.»

## 3. Qué está implementado

| Archivo | Qué cambió |
|---|---|
| `astro.config.mjs` | Fuentes alojadas en el sitio (`fonts`) y precarga de enlaces al pasar el puntero (`prefetch`). |
| `src/styles/global.css` | Reescrito completo: tokens, base, botón, menú, hero y fases de entrada, capítulos, secciones, formulario, pie, páginas de marca, diagrama en filas, capas, aviso legal, cookies, transición entre páginas, movimiento reducido. |
| `src/layouts/Base.astro` | Sin tema ni Google Fonts. Marca `data-phase="intro"` antes de pintar (solo en el inicio, una vez por pestaña, nunca con ancla). Nombra el elemento que viaja en la transición entre páginas. |
| `src/components/Logo.astro` | Nuevo. Arma el logotipo en SVG con los trazos de `public/assets` (letras en el color del texto, escudo y punto de la «i» en morado). |
| `src/components/Nav.astro`, `src/scripts/nav.js` | Menú nuevo: logo, «Soluciones» (las cinco marcas con una línea cada una), Servicios, Contacto y el botón de diagnóstico. Una sola lista: sin script es un popover nativo; `nav.js` mide si la fila cabe y la pone en línea (`.is-wide`). En teléfono queda solo el escudo. La barra se esconde al bajar y vuelve al subir. |
| `src/components/Hero.jsx`, `src/scripts/shield.js` | Entrada: el lienzo 3D cubre todo el hero; primero se arma el logo completo al centro, después las letras se deshacen y el escudo se posa en `.hero__slot`. Fases en `<html data-phase>`: `intro` → `enter` → sin atributo. Cualquier gesto la salta; si el 3D tarda más de 1.6 s, el mensaje no espera. Sin WebGL o con movimiento reducido: sin entrada, escudo como imagen. Los cuatro verbos del titular enlazan a su capítulo. |
| `src/components/ProductStory.jsx`, `src/scripts/sequence.js` | Capítulo con render: el contenido se fija y el render corre completo mientras está fijo (`top top` → `bottom bottom`). Variante `home` (etiqueta, marca, qué hace, enlace, contador de cuadros) y `tech` (página de marca, con textos que cambian). Solo variantes oscuras de los cuadros. |
| `src/pages/index.astro` | Inicio nuevo (ver sección 4). |
| `src/components/Contact.astro`, `ContactForm.jsx` | Contacto en tres bloques (título, formulario, «cómo trabajamos» y canales); en teléfono el formulario va justo después del título. Tipo de solicitud e interés llegan elegidos y van plegados («Su solicitud … Cambiar»); `contacto.php` no cambia. |
| `src/pages/[producto].astro` | Páginas de marca con el sistema nuevo: introducción, usos, productos, capítulo, ficha en papel blanco, cómo se implementa, otras marcas. |
| `src/components/RowsStory.jsx` | Ya solo se usa en `/sentinelone` y `/veeam`; se le quitó la variante de inicio. |
| `src/components/Footer.astro` | Logotipo a todo lo ancho, enlaces en dos grupos, nota de marcas. |
| `src/content/site.js` | `nav`, `hero`, `chapters` (los cuatro verbos y a qué marcas agrupan), `steps`, `services.lead`, `corto` por marca, `why` con `cifra`, textos del formulario; el aviso de privacidad ya no menciona Google Fonts ni el tema. Se quitaron `about`, `needs` y textos sin uso. |
| `src/scripts/reveals.js` | Borrado. |

## 4. Estructura del inicio hoy

1. **Entrada y hero.** Logo 3D → titular con los cuatro verbos, una línea, botón «Solicitar diagnóstico» y el escudo.
2. **Soluciones**, un capítulo por marca, con el verbo como etiqueta y la marca como título:
   - Fortinet (Proteger), HPE Aruba Networking (Conectar) y Nutanix (Modernizar): capítulo fijo con su render completo.
   - SentinelOne (Proteger) y Veeam (Respaldar): bloque corto con una lista. **Provisional**: es lo que falta animar.
3. **Servicios.** Los siete en una lista que se expande (`details` con el mismo `name`).
4. **Por qué DEFYNIA.** Tres cifras (24/7, 30 min, Best Seller), una frase, las insignias y los sectores.
5. **Contacto.** Formulario, cómo trabajamos (cinco pasos numerados) y canales.
6. **Pie.**

## 5. Lo que falta

**A. Animación de SentinelOne y Veeam (pedido de Axel, con 21st.dev).** Hoy son una lista. Quedó pensada, sin
implementar, esta propuesta: que sean capítulos fijos igual que los de render, con una escena en lugar de los cuadros
(un `scene` en `ProductStory` en vez de `sequence`), ligada al mismo progreso de scroll:

- *SentinelOne:* una rejilla de archivos que se va cifrando, un barrido morado que detiene el ataque, los archivos que
  vuelven a su estado, y un intento de acceso (23:00, otro país) que termina en cuenta bloqueada.
- *Veeam:* origen → copia local → copia externa con candado; falla el origen y la información regresa desde la copia;
  la regla 3-2-1-1-0 se va encendiendo en chico.

Los datos ya existen en `site.js`: `diagrama`, `paraLista`, `rule`, `tech.captions` y `steps` de cada marca. Los iconos
actuales son de Lucide (`Icon.jsx`). Si se usan componentes de 21st.dev, revisar antes qué dependencias traen: este
proyecto no usa Tailwind ni shadcn.

**B. Páginas de marca.** Solo se revisaron por encima (Fortinet en escritorio, Veeam en teléfono). `/sentinelone` y
`/veeam` siguen con el diagrama en filas; si la escena nueva lo reemplaza, se pueden borrar `RowsStory.jsx`, los datos
`diagrama`, los estilos `.rs*` y las pruebas 11 y 11b.

**C. Pruebas.** `tests/sitio.spec.js` describe la estructura anterior y no se ha corrido. Leyendo el código, fallarán
la 2 y la 7 (buscan `#nav-marcas` y `.nav__drop-btn`, que ya no existen), la 4 (espera error en tipo e interés, que
ahora vienen elegidos) y las 11 y 11b (los diagramas ya no están en el inicio y solo hay tema oscuro). La 1 puede
fallar porque el mensaje del hero entra con una transición. Hay que reescribirlas contra la estructura nueva y correr
`npm test`.

**D. Documentos.** `docs/PLAN.md` es el plan anterior («cerrado») y contradice este rediseño: falta el plan v2 o una
nota que lo reemplace. `PENDIENTES.md` tiene rutas que cambiaron: el año del Best Seller ahora es `why.items[2].dato`
y «10 años de experiencia» es `why.items[3]`. El `README.md` aún describe el tema claro/oscuro y `reveals`.

**E. Sin verificar.** Transición entre páginas, menú con teclado, movimiento reducido, Safari y Firefox, un teléfono
real, y el rendimiento de la primera carga con la entrada del logo (el mensaje aparece unos 2.3 s después de que el
3D está listo).

**F. Limpieza posible.** Las variantes claras de los renders (`d-light`, `m-light`, unos 120 MB) ya no se usan; Axel
aceptó dejarlas en el repo por ahora.

## 5 bis. Migración a Tailwind (decidida el 10 de diciembre)

Axel decidió pasar el sitio a Tailwind («adapta todo a tailwind para que sea más fácil») para que los componentes de
21st.dev y shadcnspace.com entren casi tal cual. Reglas comunes para quien migre, de modo que dos sesiones escriban igual:

- **Instalación.** Tailwind 4 con `@tailwindcss/vite` (sin `tailwind.config.js`: el tema va en CSS, en `@theme`).
  shadcn se configura con `components.json` a mano. El `CLAUDE.md` prohíbe carpetas anidadas en `src/`, así que los
  componentes de shadcn van en `src/ui` y las utilidades en `src/lib` (alias `@/ui`, `@/lib`), no en `components/ui`.
  Componentes en `.jsx` (`"tsx": false`).
- **Colores: solo los tres de la marca.** Se usan por su papel, con los nombres de shadcn, para que cualquier componente
  importado salga ya con la paleta: `background` (negro), `foreground` (blanco), `primary` (#6610F2, con
  `primary-foreground` blanco), `muted-foreground` (texto de apoyo), `border`, `ring`. Además `signal`: el morado
  legible como texto según el fondo (#9470FF sobre negro, #6610F2 sobre blanco). Nada de colores sueltos de la paleta
  de Tailwind (`purple-500`, `zinc-900`…).
- **Sección invertida.** La clase `.invert` solo cambia esas variables; las utilidades son las mismas.
- **Esquinas.** `--radius: 0`: todo recto. El único adorno es el chaflán del botón principal.
- **Tipografía.** `font-sans` es Sofia Sans y `font-mono` es IBM Plex Mono. Los tamaños fluidos del sitio se definen
  una vez en el tema (titular del hero, título de capítulo, título de sección, entrada, etiqueta) y se usan por nombre.
- **Teléfono primero.** Sin prefijo es teléfono; `lg:` (1024 px) es la disposición ancha. No se cambian los cortes de
  Tailwind, para que los componentes importados se comporten como en su origen.
- **Qué se queda como HTML nativo.** El menú (`popover`), el acordeón de servicios (`details`) y la lista desplegable
  del formulario. Funcionan sin script y son accesibles; se les da estilo con utilidades, no se sustituyen por
  componentes con JavaScript.
- **Qué se queda en CSS.** Lo que una utilidad no expresa bien: `@keyframes`, la transición entre páginas, la animación
  ligada al scroll, las fases de la entrada del logo (`html[data-phase]`) y el anclaje del menú flotante.
- **Sin degradados de color ni resplandores** como decoración (fue una de las quejas de Axel sobre la versión
  anterior: «AI slop»). Solo velos a negro para que el texto se lea sobre los renders.

## 6. Cómo trabajar

- `npm ci`, `npm run dev` (http://localhost:4321), `npm run build`, `npm test`.
- `?lite=1` fuerza el 3D aunque la GPU sea por software; `?motion=1` fuerza las animaciones con movimiento reducido.
- La entrada del logo sale una vez por pestaña (`sessionStorage`, clave `defy-intro`) y nunca si la URL trae ancla.
  Para verla otra vez: pestaña nueva o borrar esa clave.
- **Saltos de línea.** En Windows el repo usa `core.autocrlf=true`: los archivos existentes están en CRLF en la copia
  de trabajo. Un reemplazo por script que busque `\n` no los encuentra; hay que tolerar `\r\n`.
- **Capturas con Playwright** (ya está instalado con el proyecto). Para que el 3D se vea en modo sin ventana:

  ```js
  import { chromium } from 'playwright';
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
  await page.goto('http://localhost:4321/?lite=1');
  await page.waitForTimeout(4500); // deja terminar la entrada del logo
  await page.screenshot({ path: 'hero.png' });
  // Un capítulo fijo a la mitad de su recorrido:
  await page.evaluate(() => { const c = document.querySelector('#fortinet'); scrollTo(0, c.offsetTop + (c.offsetHeight - innerHeight) * 0.5); });
  ```

  Tamaños que se revisaron: 390×844 y 320×640 (teléfono), 1440×900 (escritorio).
- Reglas del repo en `CLAUDE.md`: sin atribución a Claude en commits, textos en `site.js`, carpetas de un solo nivel,
  guías de interfaz de Vercel.

## 7. Publicación

- Los commits van con la misma identidad del historial del repo (en este clon se puso con `git config --local`).
- Se sube a la rama `rediseno-v2`. **No a `main`**: cada push a `main` publica la vista previa en GitHub Pages.
- La subida debe hacerse con la cuenta AxelDefy. En esta máquina la sesión guardada de `gh` es de otra cuenta y su
  token está vencido. El inicio de sesión lo hace Axel; el asistente no recibe contraseñas ni tokens.
- El MCP de 21st.dev quedó agregado a la configuración de usuario de Claude Code, pendiente de autorizar. Sus
  herramientas solo aparecen en una sesión nueva, ya autorizado.

## 8. Medidas

| | Sitio anterior | Rediseño hoy |
|---|---|---|
| Palabras en el inicio | 1,070 | unas 400 |
| Alto del inicio en escritorio (1440×900) | 19,733 px | 14,837 px |
| Enlaces del menú | 6 | 3 |
| Tipografías de terceros en el navegador | Google Fonts | ninguna |
