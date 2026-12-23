// Todo el texto del sitio vive aquí. Se trata de «usted» al visitante.
// Inicio: lenguaje para cualquier persona. Páginas de marca (/fortinet, /sentinelone…): lo técnico.
//
// Regla de pendientes (docs/seguimiento/PENDIENTES.md): un dato con `pendiente: true` no se muestra.
// Para confirmarlo, se llena el valor y se quita la marca. Nada más.
export const visible = (d) => Boolean(d) && !d.pendiente;

export const seo = {
  home: {
    title: 'DEFYNIA: ciberseguridad, redes y TI para empresas',
    description: 'Integrador de tecnología con oficinas en Zapopan y Ciudad de México: ciberseguridad, redes, servidores, respaldo y soporte 8x5 o 24/7. Fortinet, SentinelOne, HPE Aruba Networking, Nutanix y Veeam.',
  },
  privacy: {
    title: 'Aviso de privacidad: DEFYNIA',
    description: 'Cómo trata DEFYNIA los datos personales que usted comparte en este sitio.',
  },
};

export const contact = {
  email: 'administracion@defynia.com',
  // Teléfonos en formato internacional, p. ej. '+52 33 1234 5678'.
  oficinas: [
    { ciudad: 'Zapopan, Jalisco', telefono: { valor: '', pendiente: true } }, // sin teléfono publicado: solo correo
    { ciudad: 'Ciudad de México', telefono: { valor: '+52 55 2891 9612' } },
  ],
  // Sin WhatsApp hasta definir la línea principal (respuestas, E-6). Sin domicilio fuera del aviso de privacidad (E-4).
  whatsapp: { valor: '', pendiente: true },
  horario: { valor: 'Lunes a viernes, de 9:00 a 17:00 h (hora del centro de México)' },
  redes: [
    { nombre: 'Facebook', url: 'https://www.facebook.com/people/Defynia/61592289274947/' },
    { nombre: 'Instagram', url: 'https://www.instagram.com/defynia_ciberseguridad/' },
    { nombre: 'LinkedIn', url: '', pendiente: true },
  ],
  // Un solo apartado, separado de las oficinas. Sin teléfono: se atiende por correo (el enlace es contact.email).
  emergencias: { titulo: 'Emergencias 24/7', texto: 'Para incidentes graves, escríbanos con «Emergencia» en el asunto:' },
  razonSocial: 'DEFYNIA, S. de R.L. de C.V.',
  turnstileSitekey: '0x4AAAAAAG2bz2SulUUJwLvO',
};

// Menú con cuatro paneles (Nav.astro arma su contenido con los datos de este archivo).
export const nav = {
  soluciones: 'Soluciones',
  servicios: 'Servicios',
  recursos: 'Recursos',
  empresa: 'Empresa',
  fabricantes: 'Por fabricante',
  todosServicios: 'Ver todos los servicios',
  links: [
    ['Nosotros', 'nosotros/', 'Quiénes somos y cómo trabajamos'],
    ['Contacto', '#contacto', 'Escríbanos o pida un diagnóstico'],
  ],
  cta: 'Solicitar diagnóstico',
  ctaShort: 'Diagnóstico', // en teléfono, donde no cabe el texto completo
  menu: 'Menú',
  theme: { dark: 'Cambiar a tema oscuro', light: 'Cambiar a tema claro' },
  home: 'Inicio',
};

// El titular nombra cuatro verbos; cada uno (`chapters.verbos[].dice`) enlaza a la página de su solución.
export const hero = {
  title: 'Protegemos, conectamos, modernizamos y respaldamos la tecnología de su empresa.',
  sub: 'Integramos ciberseguridad, redes, infraestructura y respaldo, desde el diagnóstico hasta el soporte.',
  primary: 'Solicitar diagnóstico',
  secondary: 'Ver soluciones',
  place: 'Integrador de tecnología para empresas',
  brands: 'Marcas que integramos',
  // Mockup después de la entrada del logo: la laptop pasa por los cuatro verbos del titular (en el mismo orden que
  // chapters.verbos), cada uno con lo que hacemos en tres líneas y una ilustración animada.
  mock: {
    escenas: [
      { icon: 'shield-check', items: ['Correo falso bloqueado', 'Equipos con protección al día', 'Firewall actualizado'] },
      { icon: 'wifi', nodos: ['Oficina', 'Sucursal', 'Remoto'], items: ['Oficina y sucursales en una red', 'Acceso seguro para quien trabaja fuera', 'Wi-Fi de visitas separado'] },
      { icon: 'server', items: ['Servidores renovados', 'Cambio sin detener la operación', 'Todo en un solo lugar'] },
      { icon: 'database', items: ['Copia diaria completada', 'Copia guardada fuera de la oficina', 'Recuperación probada'] },
    ],
    chips: ['Ingenieros certificados', 'Soporte 24/7'],
  },
};

// Quiénes somos, en el inicio (justo después del hero) y en /nosotros. Datos del portafolio de la empresa.
// La experiencia es del equipo, no de la empresa: la marca DEFYNIA es reciente.
export const about = {
  title: 'Quiénes somos',
  text: 'Somos un integrador de tecnología con oficinas en Zapopan y Ciudad de México. Ayudamos a empresas de todos los tamaños a proteger, conectar y respaldar su operación: desde el diagnóstico hasta el soporte de todos los días.',
  more: 'Conocer a DEFYNIA',
  cifras: [
    ['+10 años', 'de experiencia de nuestro equipo de ingeniería'],
    ['+10 estados', 'con proyectos, en el centro y occidente del país'],
    ['7 sectores', 'atendidos, de industria y comercio a salud y gobierno'],
    ['24/7', 'atención de emergencias para incidentes graves, todos los días del año'],
  ],
};

// Las soluciones, por necesidad y sin tecnicismos. Cada una tiene su página (/ciberseguridad, /redes…) con las
// animaciones de las marcas que la resuelven (marcas: slugs de `products`). Lo técnico sigue en la página de cada marca.
// frase: la necesidad en palabras del visitante. corto: una línea para el menú. hace: qué hacemos, en lenguaje llano.
export const solutionsIntro = {
  title: '¿Qué necesita su empresa?',
  lead: 'Elija lo que más se parezca a su caso. Le explicamos qué hacemos, sin tecnicismos.',
  // En la página de cada solución:
  sintomas: '¿Le pasa algo de esto?',
  hace: 'Qué hacemos',
  como: 'Así funciona',
  comoLead: 'Las marcas con las que lo resolvemos, paso a paso.',
  marcas: 'Con qué marcas',
  cta: 'Solicitar diagnóstico',
  otras: 'Otras soluciones',
};
export const solutions = [
  {
    slug: 'ciberseguridad', icon: 'shield-check',
    nombre: 'Ciberseguridad',
    frase: 'Quiero proteger mi empresa de ataques',
    corto: 'Que nadie entre a su red ni a sus equipos sin permiso',
    que: 'Cerramos las puertas por donde entran los ataques y, si algo pasa, lo detenemos antes de que pare su operación.',
    marcas: ['fortinet', 'sentinelone'],
    sintomas: [
      'Le llegan correos falsos que piden transferencias o contraseñas.',
      'No sabe si su firewall sigue recibiendo actualizaciones, o no tiene uno.',
      'Ya sufrió un virus o un secuestro de información.',
      'Su personal trabaja desde casa y entra a los sistemas de la oficina.',
    ],
    hace: [
      ['Una barrera entre su empresa e internet', 'Instalamos un firewall que decide qué entra y qué sale de su red, y conecta sucursales y personal remoto de forma segura.'],
      ['Protección en cada computadora', 'Cuidamos computadoras y servidores contra virus y secuestro de información, y los regresamos a como estaban si algo pasa.'],
      ['Buscamos los puntos débiles antes que los atacantes', 'Revisamos sus equipos y su red, y simulamos ataques controlados para saber dónde reforzar.'],
      ['Respuesta cuando hay un incidente', 'Detectamos el problema, lo contenemos y le ayudamos a volver a operar.'],
    ],
    guia: 'que-fortigate-necesito',
    equipos: true,
  },
  {
    slug: 'redes', icon: 'wifi',
    nombre: 'Redes e internet',
    frase: 'Necesito conectar mis oficinas y sucursales',
    corto: 'Internet y Wi-Fi estables en todas sus oficinas',
    que: 'Una red que no se cae: Wi-Fi que llega a toda la oficina, sucursales conectadas entre sí e internet que sigue aunque falle un proveedor.',
    marcas: ['aruba', 'fortinet'],
    sintomas: [
      'El Wi-Fi se cae o no llega a toda la oficina.',
      'Cada sucursal trabaja por su lado y la información no llega a tiempo.',
      'Cuando falla el internet, se detiene la operación.',
      'Visitantes, cámaras e impresoras están en la misma red que los equipos de trabajo.',
    ],
    hace: [
      ['La red de su oficina', 'Instalamos switches y Wi-Fi empresarial pensados para el número de personas y equipos que usted tiene.'],
      ['Sucursales conectadas', 'Unimos sus sucursales con la oficina central por conexiones seguras.'],
      ['Internet que no se cae', 'Combinamos dos o más proveedores de internet: si uno falla, el otro sigue.'],
      ['Vigilancia de su red', 'Monitoreamos la red y le avisamos antes de que una falla le detenga.'],
    ],
  },
  {
    slug: 'infraestructura', icon: 'server',
    nombre: 'Servidores e infraestructura',
    frase: 'Mis servidores ya son viejos o caros de mantener',
    corto: 'Sistemas que no se detienen y crecen con su empresa',
    que: 'Renovamos los equipos donde corren sus sistemas para que no se detengan, se administren desde un solo lugar y crezcan cuando usted lo necesite.',
    marcas: ['nutanix'],
    sintomas: [
      'Sus servidores ya no tienen garantía o fallan seguido.',
      'Cada actualización obliga a detener los sistemas.',
      'Le toca renovar licencias caras de virtualización.',
      'Tiene muchos servidores sueltos y nadie sabe bien qué corre en cada uno.',
    ],
    hace: [
      ['Medimos lo que necesita', 'Calculamos cuánta capacidad necesita hoy y en los próximos años, para no comprar de más ni quedarse corto.'],
      ['Renovamos sin detener su operación', 'Instalamos servidores, almacenamiento y virtualización, y pasamos sus sistemas al equipo nuevo.'],
      ['Todo en un solo lugar', 'Juntamos lo que hoy está en muchos equipos para administrarlo desde una sola consola.'],
      ['Crecer por etapas', 'Cuando necesite más capacidad, se agrega un equipo más; no hay que cambiar todo.'],
    ],
  },
  {
    slug: 'respaldo', icon: 'database',
    nombre: 'Respaldo y continuidad',
    frase: 'No quiero perder mi información',
    corto: 'Su información a salvo y su operación de vuelta pronto',
    que: 'Respaldamos su información, guardamos una copia fuera de sus instalaciones y probamos que se puede recuperar, para que un ataque o una falla no detenga a su empresa.',
    marcas: ['veeam'],
    sintomas: [
      'Respalda, pero nunca ha probado recuperar.',
      'Su correo y sus archivos de Microsoft 365 no tienen un respaldo aparte.',
      'Todas sus copias están en el mismo edificio.',
      'No sabe cuánto tardaría en volver a operar si pierde un servidor.',
    ],
    hace: [
      ['Respaldos automáticos', 'Copiamos sus servidores, aplicaciones, correo y archivos sin detener su operación.'],
      ['Una copia fuera de su edificio', 'Si pierde el edificio, no pierde su información.'],
      ['Copias que nadie puede borrar', 'Ni siquiera un secuestro de información puede alterarlas.'],
      ['Plan para volver a operar', 'Definimos qué se recupera primero y en cuánto tiempo, y lo probamos.'],
    ],
    guia: 'cada-cuanto-respaldar',
  },
];

// Verbos del titular: cada uno enlaza a la página de su solución.
export const chapters = {
  verbos: [
    { verbo: 'Proteger', dice: 'Protegemos', solucion: 'ciberseguridad' },
    { verbo: 'Conectar', dice: 'conectamos', solucion: 'redes' },
    { verbo: 'Modernizar', dice: 'modernizamos', solucion: 'infraestructura' },
    { verbo: 'Respaldar', dice: 'respaldamos', solucion: 'respaldo' },
  ],
};

// Se muestran junto al formulario: qué pasa después de escribirnos.
export const steps = {
  title: 'Cómo trabajamos',
  items: [
    'Entendemos lo que necesita',
    'Diseñamos la solución',
    'La implementamos sin detener su operación',
    'La administramos, si usted lo pide',
    'Le acompañamos',
  ],
};

// Servicios: página /servicios (acordeón) y resumen en el inicio. grupo: columna del menú (los grupos del portafolio).
export const services = {
  title: 'Servicios',
  lead: 'Del diagnóstico a la operación de todos los días: diseñamos, implementamos, administramos y damos soporte a su tecnología.',
  description: 'Servicios de TI para empresas: diagnóstico, consultoría, diseño, implementación, servicios administrados, soporte 8x5 o 24/7, mantenimiento, pruebas de seguridad y licenciamiento.',
  cta: 'Solicitar cotización',
  ctaDiagnostico: 'Solicitar diagnóstico',
  // Resumen del inicio: el servicio que más piden. items: [id del servicio, nombre corto].
  home: {
    title: 'Su equipo de TI, sin tener que contratarlo',
    text: 'Cuidamos su tecnología todos los días, en horario de oficina o las 24 horas.',
    items: [
      ['administrados', 'Administración continua'],
      ['soporte', 'Soporte 8x5 o 24/7'],
      ['mantenimiento', 'Mantenimiento preventivo'],
      ['emergencias', 'Emergencias 24/7'],
    ],
    tambien: 'También: diagnóstico, consultoría, diseño, implementación, pruebas de seguridad y licenciamiento.',
    more: 'Ver todos los servicios',
  },
  grupos: { operacion: 'Soporte y operación', proyectos: 'Consultoría y proyectos' },
  // Los servicios propios (respuestas, I-10). Cada uno con un título que se busca tal cual en Google.
  items: [
    {
      id: 'administrados', icon: 'monitor', grupo: 'operacion',
      title: 'Servicios administrados de TI',
      // Sin niveles publicados: el alcance se acuerda con cada cliente (respuestas, I-8).
      text: 'Supervisamos, mantenemos y atendemos la tecnología de su empresa de forma continua, incluida la administración de la protección de sus equipos. Se contrata de forma anual y el alcance lo definimos con usted.',
    },
    { id: 'soporte', icon: 'headset', grupo: 'operacion', title: 'Soporte técnico especializado 8x5 y 24/7', text: 'Atención de fallas y solicitudes por ingenieros certificados, por evento o por póliza, en horario de oficina o las 24 horas, según su contrato.' },
    { id: 'mantenimiento', icon: 'wrench', grupo: 'operacion', title: 'Mantenimiento preventivo', text: 'Revisiones y actualizaciones programadas de sus equipos y sistemas, para evitar fallas antes de que ocurran.' },
    {
      id: 'emergencias', icon: 'zap', grupo: 'operacion',
      title: 'Atención de emergencias 24/7',
      text: 'Respuesta a incidentes graves, como un ataque o la caída de un sistema, a cualquier hora. Escríbanos a administracion@defynia.com con «Emergencia» en el asunto.',
      condiciones: { valor: '', pendiente: true },
    },
    {
      id: 'diagnostico', icon: 'search', grupo: 'proyectos',
      title: 'Diagnóstico tecnológico',
      text: 'Revisamos su situación para identificar riesgos y prioridades: un cuestionario y una entrevista sobre un área o un panorama general. Usted recibe un resumen con hallazgos y recomendaciones.',
      note: 'No es una auditoría completa ni una prueba de ataque simulado, y no incluye configurar ni corregir nada.',
    },
    { id: 'consultoria', icon: 'clipboard-list', grupo: 'proyectos', title: 'Consultoría tecnológica', text: 'Un análisis a fondo de su infraestructura y su seguridad, con entregables y recomendaciones según la necesidad de su empresa.' },
    { id: 'diseno', icon: 'layers', grupo: 'proyectos', title: 'Diseño y dimensionamiento', text: 'Calculamos la capacidad, los equipos y las licencias que su proyecto necesita de verdad, para no invertir ni de menos ni de más.' },
    { id: 'implementacion', icon: 'server', grupo: 'proyectos', title: 'Implementación y migración', text: 'Instalación, configuración, migración y puesta en marcha; por ejemplo, cambiar un firewall sin detener la operación o migrar el correo a Microsoft 365.' },
    { id: 'auditoria', icon: 'shield-check', grupo: 'proyectos', title: 'Evaluaciones y pruebas de seguridad', text: 'Detectamos configuraciones inseguras, equipos desactualizados y accesos mal controlados. Con su autorización, simulamos intentos de ataque para corregir a tiempo.' },
    { id: 'licenciamiento', icon: 'lock', grupo: 'proyectos', title: 'Asesoría en licenciamiento', text: 'Le ayudamos a elegir y renovar las licencias adecuadas y a alinear sus vencimientos, para no pagar funciones que no se usan.' },
  ],
};
export const brandsIntro = {
  also: 'También trabajamos con Microsoft, Lenovo, HPE y Object First.',
  // Al final de los productos de cada marca (respuestas, V-4).
  otros: '¿No encuentra lo que busca? También cotizamos otros equipos y licencias de estas marcas.',
  more: (brand) => `Conocer ${brand}`,
};

// Por marca: `corto` (una línea para el menú), capa general, ejemplos, productos, capítulo técnico y ficha.
// En la ficha no van modelos específicos ni cifras de rendimiento (plan, regla 2.2).
export const products = [
  {
    slug: 'fortinet',
    brand: 'Fortinet',
    corto: 'Seguridad y conexión de la red',
    sequence: 'fortinet',
    que: 'Protege y conecta su red. Su equipo principal, el firewall, se coloca entre su empresa e internet y decide qué entra y qué sale.',
    para: 'Detener ataques, conectar sucursales y personal remoto de forma segura, y seguir operando aunque falle un proveedor de internet.',
    ejemplo: 'Una cadena con varias sucursales envía sus ventas e inventarios a la oficina central por una conexión cifrada, y cada tienda sigue trabajando si se cae uno de sus enlaces.',
    usos: [
      'Cadenas con sucursales que necesitan conectarlas con la oficina central.',
      'Personal que trabaja desde casa y entra a los sistemas internos.',
      'Áreas de finanzas y compras que reciben correos falsos que piden transferencias.',
      'Firewalls que ya no reciben actualizaciones.',
    ],
    productos: [
      ['FortiGate', 'Firewall, conexión segura entre sucursales (VPN) y combinación de varios enlaces de internet (SD-WAN).'],
      ['FortiSwitch', 'Red cableada que se administra desde el mismo FortiGate.'],
      ['FortiAP', 'Wi-Fi empresarial administrado desde la misma plataforma.'],
      ['FortiMail', 'Filtra los correos falsos, los virus y los enlaces que roban contraseñas.'],
      ['FortiAnalyzer', 'Concentra los registros de la red para saber qué ocurrió y cuándo.'],
      ['FortiManager', 'Administra varios FortiGate desde una sola consola.'],
      ['FortiClient', 'Conexión segura a la red de la empresa desde cualquier lugar, con controles de seguridad en cada computadora.'],
      ['FortiDLP', 'Detecta y controla cuando alguien intenta copiar información confidencial a una memoria USB, un correo personal o aplicaciones externas.'],
      ['FortiWeb', 'Protege las aplicaciones y portales web de la empresa publicados en internet.'],
      ['Servicios FortiGuard y FortiCare', 'Actualizaciones contra amenazas nuevas, garantía y soporte del fabricante.'],
    ],
    steps: [[0.06, 0.241], [0.302, 0.482], [0.518, 0.678], [0.739, 0.94]],
    tech: {
      title: 'FortiGate',
      sub: 'El firewall de Fortinet, por dentro.',
      description: 'Fortinet con DEFYNIA: firewall FortiGate, VPN, SD-WAN, Wi-Fi y switches administrados desde una sola plataforma. Diagnóstico, implementación y soporte.',
      captions: [
        ['Hecho para su gabinete.', 'Un equipo compacto que se instala en el rack de su oficina o centro de datos, con puertos de cobre y de fibra.'],
        ['Procesadores propios.', 'Fortinet diseña sus propios procesadores de seguridad. Aceleran el firewall y la VPN para que proteger su red no la haga más lenta.'],
        ['Revisa lo que entra y sale.', 'Inspecciona el tráfico, incluido el cifrado, y bloquea virus, intrusiones y sitios peligrosos.'],
        ['Lo administramos, si usted lo pide.', 'Políticas, actualizaciones y monitoreo de cada sede.'],
      ],
      layers: [],
    },
    specs: [
      ['Función', 'Firewall de nueva generación, VPN y SD-WAN'],
      ['Procesadores', 'Diseñados por Fortinet para firewall, VPN e inspección de contenido'],
      ['Inspección', 'Incluye el tráfico cifrado'],
      ['Administración', 'El mismo FortiGate administra FortiSwitch y FortiAP'],
      ['Licenciamiento', 'Equipo más suscripción anual a FortiGuard y FortiCare. Sin renovación, el equipo sigue funcionando pero deja de recibir actualizaciones de seguridad'],
    ],
  },
  {
    slug: 'sentinelone',
    brand: 'SentinelOne',
    corto: 'Protección de computadoras y servidores',
    que: 'Protege computadoras, servidores, cuentas de usuario y nube con inteligencia artificial que trabaja en el propio equipo, incluso sin internet.',
    para: 'Detener virus y ransomware, regresar un equipo atacado a como estaba antes del ataque y detectar cuentas robadas.',
    paraLista: ['Detiene virus y ransomware.', 'Regresa un equipo atacado a como estaba antes del ataque.', 'Detecta cuentas robadas y las bloquea.'],
    // Escena del capítulo (Scenes.jsx), ligada al scroll. Sigue los cuatro momentos de `tech.captions`.
    escena: {
      label: 'Animación en cuatro momentos. SentinelOne revisa los archivos de una computadora. Llega un ransomware y empieza a cifrarlos; SentinelOne lo detiene. Los archivos vuelven a como estaban. Después, un acceso a las 23:00 desde otro país termina con la cuenta bloqueada.',
      equipo: 'Computadora de contabilidad',
      estados: ['Protegida', 'Ransomware detectado', 'Ataque detenido', 'Archivos restaurados'],
      acceso: { title: 'Acceso a deshoras', chips: ['23:00', 'Otro país'], result: 'Cuenta bloqueada' },
    },
    ejemplo: 'Alguien entra con la contraseña del contador a las once de la noche y desde otro país; la plataforma lo detecta y bloquea la cuenta.',
    usos: [
      'Empresas sin un equipo de seguridad dedicado.',
      'Empresas que ya sufrieron un ataque.',
      'Equipos de trabajo fuera de la oficina.',
      'Empresas con servidores en AWS, Azure o Google Cloud.',
    ],
    productos: [
      ['Singularity Complete', 'Protección de computadoras y servidores, con respuesta automática y la posibilidad de revertir los cambios de un ataque.'],
      ['Singularity Identity', 'Detecta el uso indebido de cuentas y contraseñas, en Active Directory o en cuentas en la nube como Entra ID u Okta.'],
      ['Singularity Cloud', 'Protege sus servidores y contenedores en la nube y revisa su configuración: le indica qué corregir y muestra su avance hacia normas como ISO 27001.'],
      ['Singularity AI-SIEM', 'Concentra y analiza los datos de seguridad de varias fuentes.'],
      ['Purple AI', 'Asistente que explica en minutos qué pasó en un incidente. Sus datos no se usan para entrenar la IA.'],
      ['SentinelOne MDR', 'Especialistas del fabricante vigilan y responden a las amenazas, según el servicio contratado.'],
    ],
    note: 'Usted puede administrar su propia consola, o DEFYNIA puede administrarla por usted como servicio.',
    steps: [[0.06, 0.24], [0.3, 0.48], [0.54, 0.7], [0.76, 0.94]],
    tech: {
      title: 'SentinelOne',
      sub: 'Así detiene un ataque.',
      description: 'SentinelOne con DEFYNIA: protección con inteligencia artificial para computadoras, servidores, cuentas y nube. Diagnóstico, implementación y administración.',
      captions: [
        ['Inteligencia en el equipo.', 'Un agente revisa lo que ocurre en cada computadora y servidor, incluso sin internet.'],
        ['Detiene el ataque.', 'Si detecta un virus o ransomware, lo detiene y aísla el equipo de la red.'],
        ['Regresa al estado anterior.', 'Revierte los cambios del ataque y deja el equipo como estaba.'],
        ['Cuida las cuentas.', 'Detecta el uso indebido de cuentas y contraseñas, como un acceso a deshoras desde otro país.'],
      ],
      note: 'Representación conceptual.',
      layers: [],
    },
    specs: [
      ['Protege', 'Computadoras, servidores, cuentas de usuario y nube'],
      ['Detección', 'Inteligencia artificial en el propio equipo, también sin internet'],
      ['Respuesta', 'Automática, con reversión de los cambios de un ataque'],
      ['Cuentas', 'Singularity Identity, para Active Directory y cuentas en la nube'],
      ['Consola', 'La administra usted, o DEFYNIA como servicio'],
      ['Niveles', 'EPP previene · EDR detecta y responde · XDR relaciona equipos, usuarios y nube · MDR operado por especialistas'],
      ['Licenciamiento', 'Suscripción anual por equipo protegido; según el paquete, Identity y otras funciones vienen incluidas o se suman'],
    ],
  },
  {
    slug: 'aruba',
    brand: 'HPE Aruba Networking',
    corto: 'Red cableada y Wi-Fi',
    sequence: 'aruba',
    que: 'Arma la red interna de su empresa: cables, switches, Wi-Fi y el control de quién se conecta.',
    para: 'Una red estable que no falla, Wi-Fi separado para empleados y visitantes, y que solo se conecte quien debe.',
    ejemplo: 'Una oficina que crece o cambia de piso rearma su red sin cortes y separa cámaras, impresoras y visitantes de los equipos de trabajo.',
    usos: [
      'Oficinas que crecen o cambian de sede.',
      'Muchos usuarios y dispositivos conectados al mismo tiempo.',
      'Cámaras, sensores e impresoras en la misma red que los equipos de trabajo.',
      'Lentitud que parece culpa del proveedor de internet, pero que está en la red interna.',
    ],
    productos: [
      ['Switches', 'Red cableada para computadoras, servidores, cámaras y puntos de acceso.'],
      ['Puntos de acceso Wi-Fi', 'Cobertura confiable para oficinas, campus y tiendas.'],
      ['Aruba Central', 'Administra y monitorea toda la red desde un solo panel en la nube.'],
      ['ClearPass', 'Decide quién y qué puede conectarse, y con qué permisos.'],
      ['HPE Networking Instant On', 'Switches y Wi-Fi sencillos para oficinas pequeñas.'],
    ],
    steps: [[0.08, 0.302], [0.382, 0.578], [0.618, 0.759], [0.799, 0.96]],
    tech: {
      title: 'HPE Aruba Networking',
      sub: 'Wi-Fi, switches y acceso, desde una sola consola.',
      description: 'HPE Aruba Networking con DEFYNIA: switches, Wi-Fi empresarial, ClearPass y Aruba Central. Diagnóstico, implementación y soporte.',
      captions: [
        ['Wi-Fi empresarial.', 'Puntos de acceso para muchas personas y dispositivos al mismo tiempo, de la recepción a la bodega.'],
        ['Switches CX.', 'Se apilan y alimentan por PoE a puntos de acceso, cámaras y teléfonos.'],
        ['Zero Trust.', 'ClearPass identifica a cada usuario y dispositivo antes de dejarlo entrar a la red.'],
        ['AIOps.', 'Aruba Central detecta anomalías y le indica cómo corregirlas antes de que usted las note.'],
      ],
      layers: ['clearpass', 'central'],
    },
    specs: [
      ['Puntos de acceso', 'Wi-Fi empresarial para oficinas, campus y tiendas'],
      ['Switches', 'CX; según el modelo, apilables y con PoE'],
      ['Control de acceso', 'ClearPass: política por usuario y dispositivo (Zero Trust)'],
      ['Gestión', 'Aruba Central con AIOps'],
      ['Oficinas pequeñas', 'HPE Networking Instant On'],
      ['Licenciamiento', 'Equipos con garantía y soporte del fabricante; Central, por suscripción por equipo (Foundation o Advanced); ClearPass, según los dispositivos conectados al mismo tiempo'],
    ],
  },
  {
    slug: 'nutanix',
    brand: 'Nutanix',
    corto: 'Servidores y almacenamiento',
    sequence: 'nutanix',
    que: 'Junta servidores, almacenamiento y virtualización en una sola plataforma que se administra desde un solo lugar.',
    para: 'Modernizar equipos viejos, actualizar sin detener la operación y crecer por etapas, sin comprar de más.',
    ejemplo: 'Una planta que trabaja tres turnos actualiza sus sistemas sin apagar nada en la noche.',
    usos: [
      'Servidores y almacenamiento al final de su vida útil.',
      'Licencias de virtualización por renovar.',
      'Empresas que quieren la flexibilidad de la nube sin sacar su información de sus instalaciones.',
      'Muchos servidores sueltos que complican la operación.',
    ],
    productos: [
      ['Nutanix Cloud Infrastructure (NCI)', 'La base que une cómputo, almacenamiento y red.'],
      ['AHV', 'Virtualización incluida, sin pagar una licencia aparte.'],
      ['Unified Storage', 'Almacenamiento de bloques, archivos y objetos en la misma plataforma.'],
      ['Nutanix Files', 'Servidor de archivos sin un equipo físico dedicado.'],
      ['Nutanix Database Service', 'Automatiza la creación, copia y actualización de bases de datos.'],
      ['Prism', 'Una sola consola para administrar y supervisar toda la infraestructura.'],
      ['Nutanix Cloud Manager (NCM)', 'Supervisa y administra ambientes en sus instalaciones y en la nube desde un mismo lugar.'],
    ],
    note: 'Validamos que sus servidores Lenovo o HPE sean compatibles antes de comprar.',
    steps: [[0.06, 0.241], [0.281, 0.462], [0.503, 0.658], [0.698, 0.92]],
    tech: {
      title: 'Nutanix',
      sub: 'Servidores, almacenamiento y red, en una sola plataforma.',
      description: 'Nutanix con DEFYNIA: infraestructura hiperconvergente con virtualización AHV y administración con Prism. Diagnóstico, implementación y soporte.',
      captions: [
        ['Todo en un chasis.', 'La hiperconvergencia junta cómputo, almacenamiento y red en un mismo equipo, dividido en nodos.'],
        ['Almacenamiento distribuido.', 'Los discos de todos los nodos trabajan como uno solo, sin un arreglo de almacenamiento aparte.'],
        ['Crece nodo por nodo.', 'Cada nodo trae sus procesadores y su memoria. Para crecer, se agrega otro.'],
        ['Una sola consola.', 'La red viene integrada en cada nodo y Prism administra todo desde un solo lugar.'],
      ],
      layers: ['prism'],
    },
    specs: [
      ['Arquitectura', 'Hiperconvergente: cómputo, almacenamiento y red'],
      ['Almacenamiento', 'Distribuido entre los nodos, sin arreglo externo'],
      ['Crecimiento', 'Nodo por nodo (procesadores y memoria en cada uno)'],
      ['Virtualización', 'AHV, incluida'],
      ['Gestión', 'Prism'],
      ['Licenciamiento', 'Suscripción por plazo según la capacidad de procesamiento de los nodos; la virtualización (AHV) viene incluida'],
      ['Servidores', 'Certificados de Lenovo, HPE, Dell, Cisco o de la propia Nutanix'],
    ],
  },
  {
    slug: 'veeam',
    brand: 'Veeam',
    corto: 'Respaldo y recuperación',
    que: 'Respalda y recupera la información de su empresa: servidores, aplicaciones, correo y archivos.',
    para: 'Recuperar un archivo borrado, un servidor dañado o la operación completa después de un ataque.',
    ejemplo: 'Muchas empresas creen que Microsoft 365 respalda su correo y sus archivos. Nosotros los respaldamos aparte para que pueda recuperarlos.',
    // Escena del capítulo (Scenes.jsx), ligada al scroll. Sigue los cuatro momentos de `tech.captions`.
    escena: {
      label: 'Animación en cuatro momentos. Los servidores y Microsoft 365 se respaldan en una copia local. Otra copia viaja fuera del sitio. La copia externa queda protegida: no se puede modificar. Falla el servidor y la información se recupera desde las copias, con 0 errores.',
      titulo: 'Respaldo de su información',
      estados: ['Respaldando', 'Copia fuera de sitio', 'Copia protegida', 'Falla el servidor', 'Información recuperada'],
      nodos: ['Servidores y Microsoft 365', 'Copia local', 'Copia externa'],
    },
    usos: [
      'Empresas que respaldan, pero nunca han probado recuperar.',
      'Correo y archivos en Microsoft 365 sin un respaldo aparte.',
      'Empresas sin un segundo sitio para recuperarse de un desastre.',
      'Sector regulado que debe demostrar continuidad.',
    ],
    productos: [
      ['Veeam Backup & Replication', 'Respalda y recupera servidores virtuales, físicos y en la nube, desde un archivo suelto hasta un equipo completo.'],
      ['Veeam Data Platform', 'Respaldo, supervisión y recuperación de todos sus ambientes en una sola plataforma.'],
      ['Veeam Backup for Microsoft 365', 'Respaldo adicional del correo, OneDrive, SharePoint, Teams y Entra ID. Se contrata aparte.'],
      ['Veeam Agent', 'Respalda laptops y equipos físicos, incluso los que se conectan de forma remota.'],
      ['Veeam ONE', 'Supervisa que los respaldos se ejecuten bien y avisa cuando algo requiere atención.'],
      ['Respaldo en la nube como servicio', 'Una copia fuera de sus instalaciones sin montar otro centro de datos.'],
      ['Object First (Ootbi)', 'De otro fabricante, hecho para Veeam: almacenamiento donde los respaldos no se pueden modificar ni borrar.'],
    ],
    rule: {
      title: 'La regla 3-2-1-1-0',
      items: [
        ['3', 'copias de su información'],
        ['2', 'medios distintos'],
        ['1', 'copia fuera de sitio'],
        ['1', 'copia que no se puede modificar'],
        ['0', 'errores, porque las copias se prueban'],
      ],
    },
    steps: [[0.06, 0.26], [0.3, 0.48], [0.52, 0.68], [0.72, 0.94]],
    tech: {
      title: 'Veeam',
      sub: 'Su información siempre se puede recuperar.',
      description: 'Veeam con DEFYNIA: respaldo de servidores y Microsoft 365, copia fuera de sitio y copias que no se pueden modificar, con la regla 3-2-1-1-0.',
      captions: [
        ['Respalda.', 'Copias automáticas de sus servidores y de Microsoft 365, sin detener la operación.'],
        ['Replica.', 'Una copia viaja fuera del sitio. Si pierde el edificio, no pierde su información.'],
        ['Inmutable.', 'Nadie, ni siquiera un ransomware, puede alterar o borrar sus respaldos.'],
        ['Recupera.', 'Probamos cada restauración para que funcione el día que la necesite.'],
      ],
      note: 'Representación conceptual de la regla 3-2-1-1-0.',
      layers: [],
    },
    specs: [
      ['Qué respalda', 'Servidores virtuales, físicos y en la nube, y Microsoft 365'],
      ['Réplica', 'Copia fuera del sitio'],
      ['Protección', 'Copias inmutables (resistentes a ransomware)'],
      ['Pruebas', 'Restauraciones probadas'],
      ['Licenciamiento', 'Suscripción por servidor, máquina virtual o equipo protegido; Microsoft 365 por usuario; respaldo en la nube como servicio mensual'],
    ],
  },
];

// Textos de las páginas de marca (/fortinet, /sentinelone…).
export const brandPage = {
  que: 'Qué hace',
  para: 'Para qué sirve',
  ejemplo: 'Un ejemplo',
  usos: 'Ejemplos de uso',
  productos: 'Productos',
  specs: 'Ficha técnica',
  how: 'Cómo lo implementa DEFYNIA',
  howSteps: [
    ['Diagnóstico', 'Revisamos su operación y lo que ya tiene.'],
    ['Diseño y dimensionamiento', 'Nuestros ingenieros eligen y dimensionan la solución.'],
    ['Implementación', 'Sin detener su operación.'],
    ['Administración', 'Si usted la pide.'],
    ['Soporte y renovaciones', 'Le acompañamos después del proyecto.'],
  ],
  cta: (brand) => `Solicitar cotización de ${brand}`,
  others: 'Otras marcas',
};

// Por qué DEFYNIA (respuestas, V-1): los cuatro diferenciadores de más peso comercial.
// La experiencia y el 24/7 ya están en «Quiénes somos»; aquí no se repiten. La tercera tarjeta lleva las insignias.
export const why = {
  title: '¿Por qué elegirnos?',
  items: [
    ['layers', 'Un solo aliado', 'Seguridad, redes, servidores y respaldo con un mismo equipo.'],
    ['clipboard-list', 'A la medida', 'Solo lo que su operación necesita: ni de menos, ni de más.'],
  ],
  certificados: 'Ingeniería certificada',
};
export const sectors = {
  title: 'Sectores que atendemos',
  items: ['Industria', 'Comercio', 'Finanzas', 'Salud', 'Educación', 'Gobierno', 'Transporte'],
  mas: 'y más',
  marcas: 'Fabricantes que nos respaldan',
  marcasLead: 'Somos partners de los fabricantes que integramos: nos dan respaldo técnico y precios para proyectos de cualquier tamaño.',
};

// /nosotros
export const aboutPage = {
  title: 'Nosotros',
  description: 'DEFYNIA es un integrador de tecnología con oficinas en Zapopan y Ciudad de México y proyectos en más de 10 estados: ciberseguridad, redes, infraestructura, respaldo y soporte.',
  mision: 'Nuestra misión es ser el aliado que su empresa necesita para proteger su información y crecer con tecnología confiable y hecha a su medida.',
  presencia: 'Dónde estamos',
  presenciaTexto: 'Oficinas en Zapopan, Jalisco, y en Ciudad de México. Proyectos en más de 10 estados del centro y occidente del país.',
};

// Equipos más pedidos (/equipos y el inicio). Ejemplos del mockup: el tamaño recomendado lo confirma ingeniería.
export const devices = {
  title: 'Equipos más pedidos',
  corto: 'Los firewalls que más instalamos',
  lead: 'Los firewalls FortiGate que más instalamos. Le ayudamos a elegir el que corresponde a su empresa: lo medimos, no lo adivinamos.',
  description: 'Los FortiGate más pedidos: 40F, 60F, 100F y 200F. Para qué tamaño de empresa es cada uno y cómo elegir. Cotización e instalación con DEFYNIA.',
  destacado: 'El más pedido',
  incluye: 'Todos incluyen firewall, conexión segura para sucursales y personal remoto, y combinación de varios proveedores de internet.',
  cta: 'Solicitar cotización',
  guia: '¿No sabe cuál elegir? Lea la guía',
  items: [
    { slug: 'fortigate-40f', nombre: 'FortiGate 40F', para: 'Oficinas pequeñas y sucursales', texto: 'Para una sucursal o una oficina con pocas personas que necesita navegar segura y conectarse con la oficina central.' },
    { slug: 'fortigate-60f', nombre: 'FortiGate 60F', destacado: true, para: 'Oficinas medianas', texto: 'El punto de partida más común: una oficina que necesita protección completa, conectar sucursales y dar acceso a personal remoto.' },
    { slug: 'fortigate-100f', nombre: 'FortiGate 100F', para: 'Oficinas centrales', texto: 'Para la oficina que concentra la conexión de varias sucursales y necesita más capacidad de revisión.' },
    { slug: 'fortigate-200f', nombre: 'FortiGate 200F', para: 'Corporativos y centros de datos', texto: 'Para corporativos con mucho tráfico, varias redes internas y la necesidad de revisar todo lo que entra y sale.' },
  ],
};

// Autoevaluación (/evaluacion y el inicio): el gancho del sitio. Preguntas de sí o no, resultado por área al momento,
// sin pedir correo; cada punto débil lleva a su solución y el resultado viaja al formulario.
// Preguntas y calificación de ejemplo: las valida ingeniería antes de publicar.
export const assessment = {
  title: '¿Qué tan protegida está su empresa?',
  corto: '10 preguntas, resultado al momento',
  nav: 'Autoevaluación',
  lead: 'Diez preguntas de sí o no, sin tecnicismos. Al terminar verá qué está bien cubierto y qué conviene revisar. No pedimos su correo.',
  description: 'Autoevaluación de 2 minutos: protección, red, respaldo y soporte de su empresa. Resultado inmediato y sin registro.',
  start: 'Empezar la evaluación',
  minutos: '2 minutos · sin registro',
  respuestas: { si: 'Sí', no: 'No', nose: 'No sé' },
  comenzar: 'Comenzar el test',
  comenzarLead: 'Una pregunta a la vez. Conteste lo que sepa: «No sé» también cuenta.',
  pregunta: 'Pregunta',
  anterior: 'Anterior',
  resultado: 'Su resultado',
  de: 'de',
  cubiertos: 'puntos cubiertos',
  niveles: { bien: 'Bien cubierto', mejorar: 'Puede mejorar', atencion: 'Requiere atención' },
  // Mensaje general según el puntaje (8 o más: bien; 5 o más: mejorar; menos: atención).
  global: {
    bien: 'Su empresa tiene una base sólida.',
    mejorar: 'Buena base, con puntos que conviene reforzar.',
    atencion: 'Hay riesgos que conviene atender pronto.',
  },
  revisar: 'Lo que conviene revisar',
  todoBien: 'Todo lo que preguntamos está cubierto. Una revisión periódica ayuda a que siga así.',
  ver: 'Ver cómo se resuelve',
  cta: 'Solicitar asesoría',
  ctaTitle: '¿Lo revisamos juntos?',
  ctaLead: 'Un ingeniero revisa su resultado con usted, sin costo. Lo enviamos junto con la solicitud para que la llamada empiece por lo importante.',
  repetir: 'Contestar de nuevo',
  mensaje: 'Hice la autoevaluación del sitio. Puntos a revisar:',
  areas: {
    proteccion: { nombre: 'Protección', ir: 'ciberseguridad/', icon: 'shield-check' },
    red: { nombre: 'Red e internet', ir: 'redes/', icon: 'wifi' },
    respaldo: { nombre: 'Respaldo', ir: 'respaldo/', icon: 'database' },
    soporte: { nombre: 'Soporte', ir: 'servicios/#servicio-administrados', icon: 'headset' },
  },
  // pregunta: se contesta «Sí» cuando está cubierto; debil: la línea que se muestra si no (o si «No sé»).
  preguntas: [
    { area: 'proteccion', pregunta: '¿Su empresa tiene un firewall que recibe actualizaciones de seguridad?', debil: 'Un firewall sin actualizaciones no reconoce las amenazas nuevas.' },
    { area: 'proteccion', pregunta: '¿Todas las computadoras tienen una protección que alguien revisa desde un solo lugar?', debil: 'Si cada equipo se protege por su cuenta, nadie se entera cuando uno falla.' },
    { area: 'proteccion', pregunta: '¿Su personal sabe reconocer un correo falso que pide contraseñas o pagos?', debil: 'La mayoría de los ataques empiezan con un correo que alguien abre.' },
    { area: 'red', pregunta: 'Si se cae el internet, ¿su empresa puede seguir trabajando?', debil: 'Una segunda conexión evita que un corte detenga la operación.' },
    { area: 'red', pregunta: '¿Los visitantes usan una red Wi-Fi separada de la de la empresa?', debil: 'Un visitante en la misma red puede llegar a sus equipos y archivos.' },
    { area: 'respaldo', pregunta: '¿La información importante se respalda al menos una vez al día?', debil: 'Lo que no se respalda a diario puede perderse con una falla o un ataque.' },
    { area: 'respaldo', pregunta: '¿Hay una copia guardada fuera de la oficina o en la nube?', debil: 'Si la única copia está en la oficina, un robo o un incendio se lleva todo.' },
    { area: 'respaldo', pregunta: '¿Han probado recuperar un respaldo en el último año?', debil: 'Un respaldo que nunca se ha probado puede no servir cuando se necesita.' },
    { area: 'soporte', pregunta: 'Si algo falla de noche o en fin de semana, ¿alguien lo atiende?', debil: 'Sin atención fuera de horario, una falla del viernes se resuelve hasta el lunes.' },
    { area: 'soporte', pregunta: '¿Sus servidores y equipos de red tienen garantía y soporte del fabricante?', debil: 'Un equipo sin soporte del fabricante tarda más en repararse y deja de recibir parches.' },
  ],
};

// Guías (/guias y /[guia]): una pregunta real de clientes, la respuesta corta primero, después el detalle.
// Pensadas para que buscadores y asistentes de IA las entiendan y las citen. Autor y revisión: por confirmar.
// Ocultas hasta definir quién las escribe y firma (respuestas, I-11 e I-12): con `pendiente` no se generan ni se enlazan.
// Para activarlas: quitar `pendiente` y renombrar src/pages/_guias.astro a guias.astro.
export const guidesPage = {
  pendiente: true,
  title: 'Guías',
  corto: 'Respuestas claras antes de cotizar',
  lead: 'Respuestas claras a las preguntas que más nos hacen antes de cotizar. Escritas por nuestro equipo de ingeniería.',
  description: 'Guías de DEFYNIA para elegir firewall, planear respaldos y tomar decisiones de tecnología en su empresa, sin tecnicismos.',
  corta: 'Respuesta corta',
  faq: 'Preguntas frecuentes',
  autor: 'Escrita por',
  actualizada: 'Actualizada el',
  leer: 'Leer la guía',
  cta: '¿Quiere que lo revisemos con usted?',
  ctaBoton: 'Solicitar diagnóstico',
  todas: 'Todas las guías',
};
export const guides = [
  {
    slug: 'que-fortigate-necesito',
    title: '¿Qué FortiGate necesita mi empresa?',
    description: 'Cómo elegir entre FortiGate 40F, 60F, 100F y 200F según el tamaño de su empresa, su internet y sus sucursales. Guía sin tecnicismos.',
    corta: 'Depende de cuántas personas y equipos se conectan, de cuánto internet contrata, de si conecta sucursales y de qué tanta revisión de seguridad activa. Para una sucursal pequeña suele bastar un FortiGate 40F; el 60F es el punto de partida más común en oficinas medianas, y el 100F y el 200F van en oficinas centrales y corporativos. El modelo final se elige midiendo, no a ojo.',
    autor: '[Nombre del ingeniero, certificaciones]',
    fecha: '2026-12-16',
    secciones: [
      { h: 'Lo que define el tamaño', list: [
        'Cuántas personas y equipos se conectan a la vez, incluidos teléfonos, cámaras e impresoras.',
        'La velocidad de internet que contrata hoy y la que planea contratar.',
        'Si va a revisar el tráfico cifrado, que es la mayor parte del tráfico actual y exige más capacidad.',
        'Cuántas sucursales y personas remotas se conectan a la oficina.',
        'Si necesita un segundo equipo de respaldo para no detenerse si uno falla.',
      ] },
      { h: 'Qué modelo va con cada caso', table: {
        head: ['Modelo', 'Para quién', 'Usuarios'],
        rows: [
          ['FortiGate 40F', 'Sucursal u oficina pequeña', '[por confirmar]'],
          ['FortiGate 60F', 'Oficina mediana; el más pedido', '[por confirmar]'],
          ['FortiGate 100F', 'Oficina central con varias sucursales', '[por confirmar]'],
          ['FortiGate 200F', 'Corporativo o centro de datos', '[por confirmar]'],
        ],
      } },
      { h: 'Errores comunes', list: [
        'Comprar el más chico por precio y que se quede corto en cuanto se activa la protección completa.',
        'No contar el crecimiento de los próximos tres a cinco años.',
        'Olvidar las licencias: sin ellas el equipo deja de recibir actualizaciones contra amenazas nuevas.',
      ] },
    ],
    faq: [
      ['¿Necesito una licencia además del equipo?', 'Sí. Las suscripciones de Fortinet mantienen al día la protección contra amenazas nuevas y dan soporte y garantía del fabricante. Se contratan por uno o varios años y se renuevan.'],
      ['¿Puedo empezar con uno pequeño y cambiarlo después?', 'Sí, la configuración se puede pasar a un modelo mayor. Aun así, conviene elegir bien desde el principio para no comprar dos veces.'],
      ['¿Qué pasa si el equipo se descompone?', 'Con el soporte del fabricante vigente, el equipo se reemplaza. Para no detenerse mientras tanto, se pueden instalar dos equipos que trabajan en pareja.'],
    ],
  },
  {
    slug: 'cada-cuanto-respaldar',
    title: '¿Cada cuánto debo respaldar la información de mi empresa?',
    description: 'Cada cuánto respaldar, dónde guardar las copias y cómo saber que funcionan. La regla 3-2-1-1-0 explicada sin tecnicismos.',
    corta: 'Tan seguido como información esté dispuesto a perder. Si perder un día de trabajo es aceptable, un respaldo diario basta; si no, se respalda cada hora o de forma continua. Además, guarde al menos una copia fuera de sus instalaciones y una que nadie pueda modificar, y pruebe con regularidad que puede recuperar.',
    autor: '[Nombre del ingeniero, certificaciones]',
    fecha: '2026-12-16',
    secciones: [
      { h: 'Dos preguntas que definen su plan', list: [
        '¿Cuánta información puede perder? Si el último respaldo fue anoche, todo lo de hoy se pierde. Eso marca cada cuánto respaldar.',
        '¿En cuánto tiempo debe volver a operar? Eso marca dónde guardar las copias y con qué herramientas recuperarlas.',
      ] },
      { h: 'Un punto de partida común', table: {
        head: ['Información', 'Frecuencia sugerida'],
        rows: [
          ['Sistema de ventas, facturación o bases de datos', 'Cada hora o de forma continua'],
          ['Archivos compartidos', 'Diaria, o varias veces al día'],
          ['Correo y archivos de Microsoft 365', 'Diaria'],
          ['Laptops y computadoras', 'Diaria o semanal'],
        ],
      } },
      { h: 'La regla 3-2-1-1-0', list: [
        '3 copias de su información.',
        '2 medios distintos.',
        '1 copia fuera de sus instalaciones.',
        '1 copia que no se puede modificar.',
        '0 errores, porque las copias se prueban.',
      ] },
      { h: 'Errores comunes', list: [
        'Respaldar y nunca probar que se puede recuperar.',
        'Guardar el respaldo en el mismo servidor o en el mismo edificio.',
        'Suponer que Microsoft 365 respalda su correo y sus archivos por usted.',
      ] },
    ],
    faq: [
      ['¿El respaldo en la nube es suficiente?', 'Es una buena copia fuera de sus instalaciones, pero conviene tener también una copia local para recuperar rápido.'],
      ['¿Cuánto tiempo debo guardar los respaldos?', 'Depende de sus obligaciones legales y de su negocio. Lo definimos con usted y con su área legal o contable.'],
      ['¿Cómo sé que mi respaldo funciona?', 'Solo probando: programamos restauraciones de prueba y le entregamos el resultado.'],
    ],
  },
];

// Certificaciones personales de los ingenieros (no un nivel de partner). Sin fechas.
// Imagen en public/certificaciones/[archivo].png o .webp; si falta, esa insignia no se muestra.
// Preguntas frecuentes (/preguntas-frecuentes, respuestas V-7): respuesta corta, por tipo de empresa y por sector.
// Se publican con datos estructurados (FAQPage).
export const faq = {
  title: 'Preguntas frecuentes',
  corto: 'Respuestas cortas a las dudas de siempre',
  lead: 'Lo que más nos preguntan antes de empezar un proyecto, en respuestas cortas y sin tecnicismos.',
  description: 'Preguntas frecuentes sobre ciberseguridad, redes, servidores, respaldo y soporte de TI para empresas: precios, diagnóstico, emergencias, sucursales, Microsoft 365 y más.',
  todas: 'Ver todas las preguntas',
  cta: '¿No encontró su pregunta?',
  grupos: [
    ['Para cualquier empresa', [
      ['¿Tengo que ser una empresa grande para trabajar con ustedes?', 'No. Atendemos desde negocios con pocas computadoras hasta empresas con varias sucursales. La solución se ajusta a su tamaño y a su presupuesto.'],
      ['No sé qué necesito, ¿por dónde empiezo?', 'Con un diagnóstico: conocemos cómo opera su empresa, revisamos su situación general y le decimos qué conviene atender primero.'],
      ['¿Necesito saber de tecnología para hablar con ustedes?', 'No. Usted nos cuenta cómo trabaja y qué le preocupa; nosotros lo traducimos a soluciones y se lo explicamos en lenguaje claro.'],
      ['¿Por qué no publican precios?', 'Los precios dependen de los fabricantes y del tipo de cambio, y varían constantemente. Le cotizamos con precios vigentes y solo lo que realmente necesita.'],
      ['¿Solo venden equipos o también los instalan?', 'Hacemos todo el proceso: diagnóstico, diseño, instalación, configuración y soporte posterior.'],
      ['¿Atienden fuera de Jalisco?', 'Sí. Tenemos oficinas en Zapopan y en la Ciudad de México y atendemos proyectos en más de diez estados.'],
      ['¿Qué hago si tengo una emergencia fuera de horario?', 'Escríbanos a administracion@defynia.com con «Emergencia» en el asunto.'],
      ['¿Puedo conservar los equipos que ya tengo?', 'Muchas veces sí. Revisamos lo que tiene y aprovechamos lo que sigue siendo útil: modernizar no siempre significa cambiarlo todo.'],
    ]],
    ['Negocios pequeños y medianos', [
      ['Tengo pocas computadoras, ¿de verdad necesito protección?', 'Sí. Los ataques no distinguen tamaño y un negocio pequeño suele tener menos defensas. Basta con lo esencial, bien implementado.'],
      ['Ya tengo antivirus, ¿no es suficiente?', 'Un antivirus tradicional solo reconoce amenazas que ya conoce. Las soluciones actuales detectan comportamientos sospechosos y pueden revertir los daños de un ataque.'],
      ['Cuando se cae el internet, se detienen mis ventas. ¿Se puede evitar?', 'Sí. Se pueden contratar dos servicios de internet de compañías distintas y un equipo que los use juntos: si uno falla, el otro sigue funcionando y su operación no se detiene.'],
      ['¿Cómo evito que me roben dinero con correos falsos?', 'Con un filtro que revisa los correos antes de que lleguen a su personal y detecta mensajes que se hacen pasar por proveedores, bancos o directivos, además de enlaces y archivos peligrosos.'],
      ['Uso Outlook, OneDrive y Teams. ¿Mi información ya está respaldada?', 'Microsoft mantiene el servicio funcionando, pero no guarda un respaldo permanente de su información. Si algo se borra o un ataque la daña, un respaldo independiente le permite recuperarla.'],
      ['¿Puedo dar Wi-Fi a mis visitantes sin que entren a mis sistemas?', 'Sí. Se crea una red separada: los visitantes navegan en internet y sus sistemas internos quedan fuera de su alcance.'],
    ]],
    ['Empresas con sucursales o en crecimiento', [
      ['¿Cómo conecto mis sucursales de forma segura?', 'Con un equipo de seguridad en cada sucursal que envía la información a la oficina central por un canal protegido, y todo se administra desde un solo lugar.'],
      ['Mi personal trabaja desde casa, ¿es seguro que entre a nuestros sistemas?', 'Sí, siempre que se conecte por un acceso protegido que verifique quién es y desde qué equipo entra.'],
      ['Vamos a cambiarnos de oficina o crecer a otro piso. ¿Pueden hacer la red?', 'Sí. Diseñamos e instalamos la red de cables y de Wi-Fi con la capacidad para las personas y equipos que tendrá.'],
      ['¿Cómo sé si alguien se lleva información de la empresa?', 'Hay soluciones que detectan y controlan cuando alguien intenta copiar información confidencial a una memoria USB, a un correo personal o a aplicaciones externas.'],
    ]],
    ['Por sector', [
      ['Somos una caja de ahorro o financiera y nos piden cumplir normas de seguridad. ¿Pueden ayudarnos?', 'Sí. Implementamos controles de protección, respaldo y monitoreo, cuyos reportes sirven como evidencia en revisiones y auditorías.'],
      ['En nuestra clínica manejamos expedientes de pacientes. ¿Cómo los protegemos?', 'Con protección en computadoras y servidores, control de quién accede a cada información y respaldos que no se pueden alterar, para recuperar la operación ante un ataque.'],
      ['En la escuela se conectan muchos alumnos al mismo tiempo y el Wi-Fi no da abasto. ¿Qué hacemos?', 'Diseñamos la red inalámbrica según el número de personas y espacios, y separamos las redes de alumnos, personal y administración.'],
      ['Nuestra operación no puede detenerse ni para dar mantenimiento. ¿Hay opción?', 'Hay plataformas que permiten actualizar los servidores sin apagarlos, y redes diseñadas para no fallar.'],
      ['Tengo varias tiendas. ¿Puedo administrar la tecnología de todas desde un solo lugar?', 'Sí. La red, la seguridad y el Wi-Fi de todas sus tiendas se supervisan desde una sola pantalla, sin enviar a alguien a cada sitio.'],
      ['¿Trabajan con dependencias públicas?', 'Sí. Nuestra trayectoria incluye proyectos para el sector gobierno.'],
    ]],
    ['Preguntas técnicas, explicadas en sencillo', [
      ['¿Qué pasa si no renuevo las licencias de mi firewall?', 'El equipo sigue funcionando, pero deja de recibir actualizaciones para reconocer ataques nuevos y, con el tiempo, queda desprotegido.'],
      ['¿Cómo sé qué modelo de equipo necesito?', 'Se calcula con el número de usuarios, sucursales, servicios que utiliza y el crecimiento esperado. Lo definimos en el diagnóstico, para que no compre ni de menos ni de más.'],
      ['¿Qué significa que un respaldo no se pueda borrar?', 'Que nadie puede modificarlo ni eliminarlo durante un periodo definido, ni siquiera alguien con contraseña de administrador. Es la última defensa si secuestran su información.'],
      ['¿Cada cuánto debo comprobar que mis respaldos funcionan?', 'De forma regular. Tener copias no sirve de nada si nunca se ha comprobado que se pueden recuperar.'],
      ['Si un virus secuestra la información de un equipo, ¿se puede recuperar?', 'Con la protección adecuada, en muchos casos el equipo regresa en minutos al estado previo al ataque, y con respaldos protegidos la información se recupera sin tener que pagar un rescate.'],
      ['Mis servidores ya son viejos, ¿tengo que cambiarlos todos?', 'No necesariamente. Evaluamos su capacidad actual y proponemos un plan por etapas; muchas veces conviene reunir varios servidores en una sola plataforma.'],
      ['¿Qué es la virtualización y por qué me conviene?', 'Es usar un servidor físico como si fueran varios independientes. Aprovecha mejor el equipo y, si uno de esos sistemas falla, los demás siguen funcionando.'],
      ['¿Pueden administrar nuestra tecnología por nosotros?', 'Sí, con nuestros servicios administrados: supervisamos, mantenemos y atendemos su tecnología de forma continua, según el nivel contratado.'],
    ]],
  ],
};

export const certificacionesTexto = 'Nuestro equipo cuenta con certificaciones de los fabricantes que integramos.';
export const certificaciones = [
  { nombre: 'Fortinet Certified Professional – Secure Networking', marca: 'Fortinet', archivo: 'fcp-secure-networking' },
  { nombre: 'Fortinet NSE 5 Certified in Secure Networking', marca: 'Fortinet', archivo: 'nse5-secure-networking' },
  { nombre: 'HPE Advanced Product Certified – HPE Aruba Networking ClearPass', marca: 'HPE Aruba Networking', archivo: 'hpe-clearpass' },
  { nombre: 'Nutanix Certified Professional – Multicloud Infrastructure 6', marca: 'Nutanix', archivo: 'ncp-mci-6' },
  { nombre: 'Nutanix Certified Systems Engineer – Core', marca: 'Nutanix', archivo: 'ncse-core' },
  { nombre: 'Nutanix Sizing Professional', marca: 'Nutanix', archivo: 'nutanix-sizing-professional' },
];

export const contactSection = {
  title: 'Hablemos de su operación',
  text: 'Cuéntenos qué necesita y le proponemos por dónde empezar.',
  email: 'Correo',
  phone: 'Teléfono',
  whatsapp: 'WhatsApp',
  hours: 'Horario',
  emailSubject: 'Solicitud de información',
};

export const form = {
  tipos: ['Asesoría', 'Cotización', 'Diagnóstico', 'Soporte'],
  // Atajos de los enlaces «Solicitar…» (?tipo=diagnostico, data-tipo="diagnostico").
  tipoIds: { asesoria: 'Asesoría', cotizacion: 'Cotización', diagnostico: 'Diagnóstico', soporte: 'Soporte' },
  labels: {
    tipo: 'Tipo de solicitud',
    nombre: 'Nombre completo',
    empresa: 'Empresa',
    correo: 'Correo empresarial',
    telefono: 'Teléfono',
    interes: 'Solución o servicio de interés',
    mensaje: 'Descripción breve',
    // El tipo y el interés llegan elegidos según el botón que trajo a la persona; aquí se pueden cambiar.
    // El formulario va en dos pasos con título; el tipo y el interés llegan elegidos según el botón que trajo a la persona.
    paso1: '¿En qué le ayudamos?',
    paso2: 'Sus datos',
    more: 'Ver servicios y marcas',
    otroTexto: 'Cuéntenos qué busca',
    otroPlaceholder: 'Ej. cámaras, telefonía, licencias…',
    optional: '(opcional)',
    choose: 'Seleccione…',
    servicesGroup: 'Servicios',
    solutionsGroup: 'Soluciones',
    brandsGroup: 'Marcas',
    other: 'Otro',
  },
  placeholders: {
    nombre: 'Ana López…',
    empresa: 'Nombre de su empresa…',
    correo: 'nombre@empresa.com…',
    telefono: '33 1234 5678…',
    mensaje: 'Cuéntenos qué le gustaría resolver…',
  },
  privacy: ['He leído y acepto el ', 'Aviso de privacidad', '.'],
  submit: 'Enviar solicitud',
  errors: {
    valueMissing: 'Este dato es necesario.',
    typeMismatch: 'Escriba un correo válido, p. ej. nombre@empresa.com.',
    tooShort: 'Cuéntenos un poco más (mínimo 10 caracteres).',
    patternMismatch: 'Use solo números, espacios, +, ( ) o guiones.',
    tooLong: 'El texto es demasiado largo.',
    privacy: 'Para enviar la solicitud, acepte el aviso de privacidad.',
  },
  status: {
    check: 'Revise los campos marcados.',
    sending: 'Enviando…',
    ok: 'Gracias. Recibimos su solicitud y le responderemos por correo.',
    disabled: 'El formulario se activará cuando el sitio esté publicado. Mientras tanto, escríbanos por correo.',
    fail: 'No pudimos enviar su solicitud. Intente de nuevo en unos minutos.',
    offline: 'Sin conexión con el servidor. Revise su internet e intente de nuevo.',
  },
  honeypot: 'No llenar',
};

export const cookies = {
  text: 'Usamos Microsoft Clarity para entender cómo se navega el sitio (mapas de calor y grabaciones de sesión anónimas). Solo se activa si usted lo acepta.',
  accept: 'Aceptar',
  reject: 'Rechazar',
  more: 'Aviso de privacidad',
  change: 'Preferencias de cookies',
};

export const footer = {
  about: 'Integrador de tecnología para empresas.',
  site: 'Sitio',
  privacy: 'Aviso de privacidad',
  trademarks: 'Fortinet, FortiGate, SentinelOne, HPE Aruba Networking, Nutanix, Veeam, Microsoft, Lenovo, HPE y Object First son marcas de sus respectivos dueños.',
};

// Aviso de privacidad. Los datos con `pendiente: true` no se publican (no se inventan); su frase se omite.
export const privacy = {
  title: 'Aviso de privacidad',
  updatedLabel: 'Última actualización:',
  updated: { valor: '16 de diciembre de 2026' },
  // El domicilio solo va aquí, porque la ley lo pide (respuestas, E-15); el resto del sitio solo nombra las ciudades.
  razonSocial: { valor: 'DEFYNIA, S. de R.L. de C.V.' },
  domicilio: { valor: 'Calle Ometusco 35, Col. Hipódromo, Alcaldía Cuauhtémoc, C.P. 06100, Ciudad de México' },
  correoArco: { valor: 'privacidad@defynia.com' },
  hosting: { valor: 'Hostinger' },
  responsable: {
    title: 'Quién es responsable de sus datos',
    // Con razón social y domicilio confirmados: «{razón social} ("DEFYNIA"), con domicilio en {domicilio}, es responsable…».
    text: (rs, dom) => `${rs ? `${rs} («DEFYNIA»)` : 'DEFYNIA'}${dom ? `, con domicilio en ${dom},` : ''} es responsable del tratamiento de los datos personales que usted nos comparte por este sitio, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.`,
  },
  sections: [
    {
      title: 'Qué datos recabamos',
      items: [
        ['Por el formulario de contacto:', 'tipo de solicitud, nombre completo, empresa, correo empresarial, teléfono (opcional), la solución o el servicio de su interés y la descripción que usted escriba.'],
        ['Por seguridad:', 'una huella cifrada (hash) de su dirección IP para limitar los intentos de envío. No guardamos la IP en claro y la huella se borra en 24 horas.'],
        ['Por Microsoft Clarity, solo si usted lo acepta:', 'cómo navega el sitio (clics, desplazamiento y páginas visitadas), de forma anónima.'],
      ],
      text: ['No le pedimos datos personales sensibles. Por favor no los incluya en su mensaje.'],
    },
    {
      title: 'Para qué los usamos',
      text: [
        'Para responder su solicitud y darle seguimiento. Esta finalidad es necesaria para atenderle.',
        'Los datos de Microsoft Clarity se usan solo para entender cómo se navega el sitio y mejorarlo.',
        'No usamos sus datos para otros fines, no los vendemos y no los compartimos para publicidad.',
      ],
    },
    {
      title: 'Con quién se comparten',
      text: ['Solo con proveedores que nos ayudan a operar el sitio y que tratan los datos por nuestra cuenta:'],
      items: [
        ['Proveedor de hospedaje y correo:', 'recibe el formulario y nos entrega el mensaje.'],
        ['Cloudflare Turnstile:', 'verifica que el envío lo hace una persona y no un programa automático.'],
        ['Microsoft Clarity:', 'mide cómo se navega el sitio, solo si usted lo acepta.'],
      ],
    },
    {
      title: 'Cookies y almacenamiento en su navegador',
      text: [
        'El sitio guarda en su navegador el tema que usted elige (claro u oscuro), su respuesta al aviso de cookies y, solo mientras dura su visita, que ya vio la animación de inicio.',
        'Usamos Microsoft Clarity para entender cómo se navega el sitio, con mapas de calor y grabaciones de sesión anónimas. Clarity solo se activa si usted lo acepta en el aviso de cookies; si lo rechaza, no se carga.',
        'Usted puede retirar su consentimiento cuando quiera desde «Preferencias de cookies», al pie de cada página. Al retirarlo, Clarity deja de medir y se borran sus cookies.',
        'Cloudflare Turnstile puede usar cookies técnicas propias para la verificación.',
      ],
    },
  ],
  arco: {
    title: 'Sus derechos (ARCO) y cómo revocar su consentimiento',
    text: 'Usted puede pedir acceso a sus datos, corregirlos, cancelarlos u oponerse a su uso, y también revocar su consentimiento.',
    // Solo con el correo ARCO confirmado:
    how: (correo) => `Escríbanos a ${correo} con su nombre, el derecho que quiere ejercer y un medio para responderle. Le contestamos en un máximo de 20 días hábiles.`,
  },
  changes: {
    title: 'Cambios a este aviso',
    text: 'Si cambiamos este aviso, publicaremos la versión nueva en esta misma página con su fecha de actualización.',
  },
  back: 'Volver al formulario',
};
