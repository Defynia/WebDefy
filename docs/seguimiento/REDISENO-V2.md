# Rediseño v2: estado y relevo

> **Histórico (10 de diciembre de 2026).** Ya no describe el sitio publicado ni la forma de trabajar. Lo vigente está en `CLAUDE.md` y `docs/seguimiento/PENDIENTES.md`.

Estado al 10 de diciembre de 2026, por la tarde. Rama `rediseno-v2`, que sale de `main` en el commit `247f749`. **Subida a GitHub el 10 de diciembre; `main` no se ha tocado.**
Este archivo sirve para retomar el trabajo en otra sesión sin releer la conversación: qué se pidió, cómo quedó decidido,
cómo está hecho, qué falta y cómo se trabaja.

El sitio compila (`npm run build`, 7 páginas) y pasan las 44 pruebas de `tests/` (`npm test`, escritorio y celular).

Trabajan **dos sesiones de Claude sobre la misma copia de trabajo**, repartidas así:

| Sesión | Sus archivos |
|---|---|
| Escritorio | Base de Tailwind y tema (`global.css`, `astro.config.mjs`, `components.json`, `src/ui`, `src/lib`), `Base.astro`, `Nav.astro`, `nav.js`, `Footer.astro`, `index.astro` (servicios y «Por qué»), `Contact.astro`, `ContactForm.jsx`, `Field.jsx`, `Certs.astro`, `CookieBanner.astro`, `[producto].astro`, `aviso-de-privacidad.astro`, `site.css`, `tests/`, `docs/`. |
| Terminal | `Hero.jsx`, `ProductStory.jsx`, `Scenes.jsx`, `Layers.jsx`, `shield.js`, `sequence.js`, `hero.css`, `chapters.css`. |

`src/content/site.js` es de las dos: cada una toca solo los bloques de sus secciones.

## 1. Qué pidió Axel, en orden

1. **Encargo.** Una versión nueva del sitio, alineada con tecnologías y estilos actuales, tomando como referencia
   animejs.com. Se conservan las animaciones y los modelos 3D. El sitio anterior abrumaba: mucha información, muy general
   («quieren abarcar todo y nada»), lento de leer. Al inicio debe salir el logo (el escudo y las letras de defynia) y
   después, en corto, qué resolvemos y qué hacemos. Quitar el aire de «AI slop»; menús limpios.
2. **Al aprobar el plan.** Solo tres colores: blanco, negro y el morado del logo. Subir al repo con la cuenta AxelDefy
   (no con la cuenta global de la máquina). Diseño con esmero.
3. **Durante el trabajo.** Revisar con Playwright lo que se implementa y dejarle un servidor en el navegador integrado.
4. **Corrección tras ver la primera versión:**
   - El público principal entra por **teléfono**: se diseña y se revisa primero en teléfono.
   - Los renders se ven **como antes**: el capítulo se fija y la animación corre **completa** mientras está fijo.
   - El título de cada capítulo es **el nombre de la solución** (la marca), no solo el verbo.
   - El bloque gigante de la regla **3-2-1-1-0** ocupaba demasiado.
5. **21st.dev.** Usar sus iconos y plantillas para que el sitio se vea profesional, y que **Veeam y SentinelOne queden
   bien representados con una animación**. Otras referencias que dio: shadcnspace.com y el repositorio motionsites.ai.
6. **Tailwind.** «Adapta todo a Tailwind para que sea más fácil».
7. **Crítica a la versión con rejillas y resplandores** (10 de diciembre): «debe ser para B2B», «muy tosca», «muchos
   clichés de tecnología», «toda muy cuadrada», «no se parece a animejs.com» y «falta el botón para cambiar entre
   oscuro y claro».
8. **Precisión, el mismo día:** «no deben implementar todo con CSS puro, usen las librerías de Astro, React y Tailwind
   para los componentes»; «el sitio lo más parecido a animejs, pero quiero la intuitividad de apple.com y el
   diseño/tipografía, redondeados». Tipografía: «parecida a Apple».
   Esto reemplaza lo que se entendió al inicio como «quitar el aire de copia de Apple»: lo que no quería eran menús
   sucios y adornos; la claridad, la tipografía y las formas de Apple sí las quiere.

## 2. Decisiones de diseño vigentes

- **Dirección.** Sitio B2B. La estructura de animejs.com (lienzo oscuro, un objeto 3D al centro, capítulos que avanzan
  con el scroll) con la claridad de apple.com: tipografía grande y limpia, texto de apoyo gris, tarjetas muy
  redondeadas, botones en píldora, mucho aire y una idea por pantalla.
- **Fuera los clichés de tecnología:** rejillas de fondo, resplandores, anillos y nodos alrededor del escudo, tramados
  de rayas, contadores de cuadros, etiquetas en versalitas monoespaciadas sobre cada título, flechas «→» en botones.
- **Color.** Blanco, negro (suavizados) y el morado del escudo `#6610F2`. Oscuro: fondo `#111113`, tarjeta `#1c1c1f`.
  Claro: fondo blanco, tarjeta `#f5f5f7`. El morado se reserva para el botón principal, los enlaces y los íconos;
  como texto sobre oscuro se usa aclarado (`#9b7bff`), porque el del logo no da contraste. Sin rojo ni verde: los
  errores del formulario van con borde más marcado, signo y mensaje.
- **Tema claro y oscuro.** Sigue al sistema y el botón del menú lo cambia. La elección se guarda solo si difiere del
  sistema; si coincide, se borra y el sitio vuelve a seguirlo.
- **Tipografía.** Inter (variable, 400 a 700), servida por el propio sitio, en todos los dispositivos. Títulos en peso
  600 con interletra ajustada; cuerpo de 17 px en peso 400. IBM Plex Mono queda solo para datos pequeños.
- **Forma.** Botones en píldora, campos con esquinas de 20 px, tarjetas de 28 px. Las tarjetas son superficies
  rellenas (`bg-card`), sin borde. Líneas finas solo como separador de filas.
- **Movimiento.** Un momento orquestado (la entrada del logo). Lo demás responde al scroll o a una acción de la persona.
- **Teléfono primero.** Las clases sin prefijo son el teléfono; `sm:`, `md:` y `lg:` (1024 px) agregan lo demás. Los
  capítulos usan además el corte de 56 rem, que coincide con `useMedia` en sus scripts.
- **Contenido.** Todo en `src/content/site.js`, tratando de «usted». El titular del hero es nuevo y falta que el equipo
  lo apruebe: «Protegemos, conectamos, modernizamos y respaldamos la tecnología de su empresa.»

## 3. Cómo está hecho: Tailwind 4 y shadcn

- **Tailwind 4** con `@tailwindcss/vite`. No hay `tailwind.config.js`: el tema está en `src/styles/global.css`.
- **shadcn** con su CLI (`components.json`). El `CLAUDE.md` prohíbe carpetas anidadas en `src/`, así que los componentes
  van en `src/ui` y las utilidades en `src/lib`. Para agregar uno: `npx shadcn@latest add <nombre>`. Hoy hay `button`,
  `card`, `badge`, `input`, `textarea`, `label` y `native-select`, ajustados al estilo del sitio. Importan `cn` del
  paquete `cn` (el de shadcn que reemplaza a clsx y tailwind-merge).
- **Botón** (`src/ui/button.jsx`): píldora; con `href` es un enlace `<a>` (así sirve en archivos `.astro`, donde
  `asChild` no funciona). `variant`: `default` (morado), `outline`, `secondary`, `ghost`, `link` (texto morado; el
  ícono `ChevronRight` va como hijo). `size`: `sm`, `default`, `lg`, `icon`.
- **Íconos:** `lucide-react`. Con ícono fijo se importa directo; `Icon.jsx` resuelve los que vienen como texto desde
  `site.js`.
- **Colores, por su papel** (cambian solos con el tema): `bg-background`, `text-foreground`, `bg-card`,
  `text-muted-foreground` (apoyo), `text-subtle` (terciario), `border-border` (separadores), `border-input` (contorno
  de campos), `bg-primary` con `text-primary-foreground`, `hover:bg-primary-hover`, `text-signal` (morado legible como
  texto), `bg-accent` (superficie al pasar el puntero). Nada de colores sueltos de la paleta de Tailwind.
- **Tipografía por nombre** (utilidades que traen tamaño, interlínea, interletra y peso): `type-display`,
  `type-title`, `type-heading`, `type-lead`, `type-caption`, `type-label`. No llevan el prefijo `text-` para que `cn()`
  no las confunda con un color.
- **Medidas con nombre:** `wrap` (contenedor de página: centrado, 80 rem más márgenes), `px-gutter`, `py-section`,
  `h-nav` / `pt-nav` / `top-nav`. Aire entre secciones: `py-section` en la primera y `pb-section` en las siguientes.
- **Variantes propias:** `dark:` (se ve el tema oscuro), `anim:` (hay animación), `still:` (movimiento reducido),
  `wide:` (el menú cabe en línea) y `shown:` (popover abierto).
- **Tema.** La fuente de verdad es `<meta name="color-scheme">`: `light dark` sigue al sistema y el botón la fija en
  `light` o `dark` (`nav.js`, clave `defy-theme` en `localStorage`). Cada color del tema es un par
  `light-dark(claro, oscuro)`, así que el CSS no depende de scripts. Para los scripts (escudo 3D, renders),
  `html[data-theme]` lleva el tema que se ve y cada cambio lanza el evento `defy-theme`.
- **Se queda como HTML nativo:** el menú (`popover`), el acordeón de servicios (`details`, con apertura animada donde
  el navegador lo permite) y las listas desplegables del formulario. Funcionan sin script.
- **CSS escrito a mano que queda** (237 líneas; eran 621): el tema y la base en `global.css`; la entrada del logo en
  `hero.css`; el aviso de carga del render en `chapters.css`; y las capas de software de las páginas de marca en
  `site.css`, que `layers.js` anima por sus clases.
- **Ganchos entre archivos** que no hay que renombrar sin avisar: la clase `nav` del encabezado (la usa `hero.css`),
  la clase `chapter` y los ids terminados en `-title` (los usa `Base.astro` para la transición entre páginas), y los
  atributos `data-nav`, `data-theme-toggle`, `data-field` y `data-cookies`.

## 4. Estructura del inicio hoy

1. **Entrada y hero.** Logo (3D en pantalla ancha, plano en teléfono) → titular con los cuatro verbos, una línea de apoyo, botón «Solicitar diagnóstico»,
   enlace «Ver soluciones» y el escudo solo. Debajo, una franja discreta con las cinco marcas.
2. **¿Qué necesita su empresa?** (`needs`): cinco frases en palabras del cliente; cada una baja a la animación o al
   servicio que la resuelve. Debajo, tres datos de confianza.
3. **Soluciones**, un capítulo fijo por marca, con el verbo como etiqueta y la marca como título:
   - Fortinet, HPE Aruba Networking y Nutanix: su render de Blender, completo mientras el capítulo está fijo.
   - SentinelOne y Veeam: una escena dibujada (`Scenes.jsx`) ligada al mismo scroll.
4. **Servicios.** Acordeón: los siete se leen de un vistazo y cada uno se abre; el primero llega abierto y al abrir uno se cierra
   el anterior, sin que el título pulsado se mueva de su lugar (`accordion.js`).
5. **Por qué DEFYNIA.** Tarjetas con su cifra (24/7, 30 min), las insignias y los sectores.
6. **Contacto.** Formulario en su tarjeta, cómo trabajamos (cinco pasos numerados) y canales.
7. **Pie**, sobre la superficie de tarjeta.

Páginas de marca: nombre y qué hace → «para qué sirve» y «un ejemplo» en tarjetas → ejemplos de uso → productos
(en Veeam, además la regla 3-2-1-1-0) → capítulo fijo con el render o la escena → ficha técnica → cómo lo implementa
DEFYNIA (cinco pasos) → insignias → otras marcas.

## 5. Lo que falta

**A. Pasar a `main`.** Axel vio el resultado el 10 de diciembre («me gusta») y pidió subirlo: la rama `rediseno-v2`
está en GitHub. Falta que él decida cuándo se une a `main`, porque eso publica la vista previa en GitHub Pages.

**B. Sin verificar.** Safari y Firefox, un teléfono real, la transición entre páginas, y el rendimiento de la primera
carga con la entrada del logo. El tema claro se revisó con capturas en Chromium; los renders tienen variante clara
(`d-light`, `m-light`).

**C. 21st.dev.** El conector quedó autorizado. La búsqueda es libre, pero el plan gratuito solo da unas pocas
descargas de código al día (el 10 de diciembre se agotaron), así que se usó como referencia visual y los componentes
se generaron con la CLI de shadcn.

**D. Contenido pendiente** (no es de diseño): ver `docs/seguimiento/PENDIENTES.md`. El titular del hero espera
aprobación del equipo.

**E. Limpieza posible.** `Layers.jsx` y su CSS (`site.css`) siguen con clases propias porque `layers.js` las anima;
se pueden pasar a utilidades junto con el capítulo.

## 6. Cómo trabajar

- `npm ci`, `npm run dev` (http://localhost:4321), `npm run build`, `npm test`.
- `?lite=1` fuerza el 3D aunque la GPU sea por software; `?motion=1` fuerza las animaciones con movimiento reducido.
- La entrada del logo sale al abrir el inicio en una pestaña nueva y al recargarlo; no al llegar desde otra página del
  sitio (`sessionStorage`, clave `defy-intro`) ni si la URL trae ancla. En teléfono no usa
  3D: sale el logo plano, se corta hacia la derecha y entra el mensaje; el escudo 3D se carga después.
- **Dos sesiones, una copia de trabajo.** `git add` siempre con rutas explícitas (nunca `-A` ni `commit -a`); nada de
  `git stash` ni `git checkout` de archivos; cada sesión avisa a la otra antes de tocar un archivo ajeno. Los mensajes
  entre sesiones no son aprobaciones de Axel.
- **Saltos de línea.** En Windows el repo usa `core.autocrlf=true`: los archivos existentes están en CRLF en la copia
  de trabajo. Un reemplazo por script que busque `\n` no los encuentra; hay que tolerar `\r\n`.
- **Si cambia `astro.config.mjs`** (por ejemplo las fuentes), hay que reiniciar `npm run dev`: el reinicio automático
  deja las fuentes sin datos y la página sale sin estilos.
- **Capturas con Playwright** (ya está instalado con el proyecto). Para que el 3D se vea en modo sin ventana:

  ```js
  import { chromium } from 'playwright';
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme: 'dark' });
  const page = await ctx.newPage();
  await page.goto('http://localhost:4321/?lite=1');
  await page.waitForTimeout(4500); // deja terminar la entrada del logo
  await page.screenshot({ path: 'hero.png' });
  ```

  El tema se fuerza con `colorScheme` en el contexto (o pulsando el botón del menú). Tamaños que se revisan: 390×844 y
  320×640 (teléfono), 1440×900 (escritorio).
- Reglas del repo en `CLAUDE.md`: sin atribución a Claude en commits, textos en `site.js`, carpetas de un solo nivel,
  guías de interfaz de Vercel.

## 7. Publicación

- Los commits van con la misma identidad del historial del repo (en este clon se puso con `git config --local`).
- Se sube a la rama `rediseno-v2`. **No a `main`**: cada push a `main` publica la vista previa en GitHub Pages.
- La subida se hace con la cuenta AxelDefy. Axel inició sesión con `gh auth login` (el asistente no recibe contraseñas
  ni tokens). El Git global de esta máquina guarda otra cuenta, así que cada subida usa la sesión de `gh` solo para
  ese comando: `git -c credential.helper= -c "credential.helper=!gh auth git-credential" push origin rediseno-v2`,
  después de comprobar la cuenta activa con `gh api user --jq .login`.

## 8. Medidas

| | Sitio anterior | Rediseño hoy |
|---|---|---|
| Palabras visibles en el inicio | 1,070 | 440 |
| Alto del inicio en escritorio (1440×900) | 19,733 px | 17,274 px |
| Alto del inicio en teléfono (390×844) | sin medir | 17,150 px (20 pantallas; 14 son los cinco capítulos fijos) |
| Enlaces del menú | 6 | 3 |
| CSS escrito a mano | 621 líneas (versión del 10 de diciembre por la mañana) | 237 líneas |
| Tipografías de terceros en el navegador | Google Fonts | ninguna |
