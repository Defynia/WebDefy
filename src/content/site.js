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
    { ciudad: 'Zapopan, Jalisco', telefono: { valor: '+52 33 1656 4169' } },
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

// Una página por producto de una marca (/fortinet/fortigate…). `nombre` es igual al de `productos` de la marca: así se enlazan.
// Animación: `sequence` (render de Blender; `cuadros` si usa solo un tramo) o `escena` (dibujo, Scene*.jsx registrado en el
// Story*.jsx de su marca), con `story` y `steps` como en las marcas.
// Mismas reglas de la ficha: sin modelos específicos ni cifras de rendimiento.
export const modules = [
  {
    slug: 'fortigate',
    icono: 'BrickWallShield',
    marca: 'fortinet',
    nombre: 'FortiGate',
    description: 'FortiGate con DEFYNIA: firewall de nueva generación con VPN y SD-WAN para proteger su red y conectar sucursales. Dimensionamiento, instalación y soporte.',
    que: 'El firewall que se coloca entre su empresa e internet: revisa todo lo que entra y sale, conecta sus sucursales y mantiene la conexión cuando falla un proveedor.',
    para: 'Detener ataques antes de que lleguen a sus equipos, decidir qué puede hacer cada área en internet y unir oficinas y personal remoto por conexiones cifradas.',
    ejemplo: 'Una empresa con oficina central y seis sucursales pone un FortiGate en cada sede. Todas quedan unidas por VPN y, si un enlace falla, el tráfico pasa solo al otro.',
    sequence: 'fortinet',
    story: {
      title: 'Por dentro',
      sub: 'Un equipo hecho para revisar el tráfico sin volverlo lento.',
      captions: [
        ['Hecho para su gabinete.', 'Se instala en el rack de su oficina o centro de datos, con puertos de cobre y de fibra.'],
        ['Procesadores propios.', 'Fortinet diseña los chips que aceleran el firewall y la VPN, para que proteger la red no la haga más lenta.'],
        ['Revisa lo que entra y sale.', 'Inspecciona el tráfico, incluido el cifrado, y bloquea virus, intrusiones y sitios peligrosos.'],
        ['Lo administramos, si usted lo pide.', 'Políticas, actualizaciones y monitoreo de cada sede.'],
      ],
    },
    steps: [[0.06, 0.241], [0.302, 0.482], [0.518, 0.678], [0.739, 0.94]],
    beneficios: [
      ['Menos ataques que atender', 'Bloquea en la entrada virus, intrusiones y sitios peligrosos, antes de que lleguen a una computadora.', 'ShieldCheck'],
      ['Sucursales siempre conectadas', 'Combina varios enlaces de internet y envía cada aplicación por el que mejor funciona en ese momento.', 'BuildingComplex'],
      ['Un equipo en lugar de varios', 'Firewall, VPN, SD-WAN y control de navegación se administran en un solo lugar.', 'Boxes'],
      ['Usted decide las reglas', 'Define qué áreas usan qué aplicaciones y separa la red de invitados, cámaras o producción.', 'SlidersHorizontal'],
    ],
    funciones: [
      ['Firewall de nueva generación', 'Reglas por usuario, aplicación y destino, no solo por dirección y puerto.', 'BrickWallShield'],
      ['Prevención de intrusiones (IPS)', 'Reconoce y corta los intentos de aprovechar fallas conocidas en servidores y equipos.', 'ShieldExclamationPoint'],
      ['Inspección de tráfico cifrado', 'Abre, revisa y vuelve a cifrar las conexiones que usted autorice, donde hoy se esconde buena parte de los ataques.', 'ScanSearch'],
      ['VPN IPsec', 'Túneles cifrados entre sucursales y para el personal que trabaja fuera.', 'LockKeyhole'],
      ['SD-WAN', 'Mide la calidad de cada enlace y mueve las aplicaciones al mejor, sin intervención.', 'Route'],
      ['Filtrado web y control de aplicaciones', 'Permite, limita o bloquea categorías de sitios y programas.', 'Funnel'],
      ['Alta disponibilidad', 'Dos equipos en pareja: si uno falla, el otro toma su lugar.', 'Copy'],
      ['Administración de la red', 'Desde el mismo FortiGate se configuran los FortiSwitch y los FortiAP.', 'Network'],
    ],
    casos: [
      'Su firewall ya no recibe actualizaciones o se vence su licencia.',
      'Va a abrir sucursales y necesita unirlas con la oficina central.',
      'Su internet falla y la operación se detiene.',
      'Tiene personal remoto que entra a sistemas internos.',
    ],
    specs: [
      ['Tipo', 'Firewall de nueva generación (NGFW) con VPN y SD-WAN'],
      ['Presentación', 'Equipo de escritorio o de rack, y máquina virtual'],
      ['Procesadores', 'Diseñados por Fortinet, en los equipos físicos'],
      ['Se integra con', 'FortiSwitch, FortiAP, FortiClient, FortiAnalyzer y FortiManager'],
      ['Licenciamiento', 'Equipo más suscripción a FortiGuard y FortiCare. Sin renovación, el equipo sigue encendido, pero deja de recibir protección nueva y algunas funciones, como el filtrado web, se detienen'],
    ],
    faq: [
      ['¿Cómo sé qué tamaño necesito?', 'Depende de cuántas personas y equipos se conectan, de su internet y de qué funciones de seguridad activa. Nuestros ingenieros lo dimensionan con esos datos.'],
      ['¿Hay que detener la operación para cambiarlo?', 'Preparamos la configuración antes y hacemos el cambio en el horario que usted elija, para que la interrupción sea mínima.'],
      ['¿Reemplaza al antivirus?', 'No. Protege la red; las computadoras y servidores necesitan además su propia protección.'],
    ],
  },
  {
    slug: 'fortiswitch',
    icono: 'EthernetPort',
    marca: 'fortinet',
    nombre: 'FortiSwitch',
    description: 'FortiSwitch con DEFYNIA: la red cableada de su empresa, administrada y protegida desde el mismo FortiGate. Diseño, instalación y soporte en su oficina.',
    que: 'El switch al que se conectan por cable las computadoras, teléfonos, cámaras y puntos de acceso de su empresa. Se administra desde el mismo FortiGate que protege su internet.',
    para: 'Ordenar la red cableada, separar áreas y equipos, y decidir quién puede conectarse a cada puerto, sin aprender a usar otra consola.',
    ejemplo: 'Una empresa con dos pisos pone un FortiSwitch en cada uno. Las cámaras quedan en su propia red, separadas de las computadoras, y todo se configura desde el FortiGate.',
    story: {
      title: 'Por dentro',
      sub: 'Cada cable de su oficina llega aquí.',
      captions: [
        ['Un solo equipo para muchos cables.', 'Cabe en una unidad de su rack y reúne las conexiones de un piso o de toda la oficina.'],
        ['Cada puerto sabe quién se conecta.', 'Reconoce el equipo que llega y le asigna la red que le corresponde, según las reglas que usted defina.'],
        ['Todo pasa por un mismo chip.', 'El chip de conmutación recibe los datos de cada puerto y los entrega solo a su destino.'],
        ['Parte del mismo FortiGate.', 'Se enlaza al firewall y se administra desde ahí, con las mismas reglas de seguridad.'],
      ],
      note: 'El interior del equipo es ilustrativo.',
    },
    steps: [[0.06, 0.22], [0.3, 0.48], [0.55, 0.72], [0.8, 0.96]],
    beneficios: [
      ['Una sola consola', 'El firewall y la red cableada se configuran y se revisan en el mismo lugar.', 'LayoutDashboard'],
      ['Puertos bajo control', 'Un equipo desconocido no entra a su red solo por encontrar un cable libre.', 'EthernetPort'],
      ['Los problemas se contienen', 'Si un equipo se infecta, se puede aislar en su puerto antes de que afecte a los demás.', 'Bandage'],
      ['Crece con su oficina', 'Agregar un piso o una sucursal es sumar un switch que toma su configuración del FortiGate.', 'TrendingUp'],
    ],
    funciones: [
      ['Administración con FortiLink', 'FortiLink es la conexión con la que el FortiGate reconoce al switch y lo controla como parte de sí mismo.', 'Link'],
      ['Redes separadas (VLAN)', 'Divide la misma red física en varias: oficina, invitados, cámaras o producción.', 'Split'],
      ['Control de acceso a la red (NAC)', 'Identifica cada equipo que se conecta y le aplica la regla que le toca.', 'Workflow'],
      ['Autenticación 802.1X', 'Pide usuario o certificado antes de dar acceso al puerto.', 'KeyRound'],
      ['Cuarentena en el puerto', 'Aísla un equipo comprometido desde el mismo FortiGate.', 'ShieldBan'],
      ['Energía por el cable (PoE)', 'En los modelos que la incluyen, alimenta teléfonos, cámaras y puntos de acceso sin otro enchufe.', 'PlugZap'],
      ['Enlaces redundantes', 'Dos switches trabajan en pareja para que la red siga si falla uno de ellos, en los modelos compatibles.', 'Cable'],
      ['Puesta en marcha simple', 'Al autorizarlo en el FortiGate, recibe su configuración sin capturarla puerto por puerto.', 'Sparkles'],
    ],
    casos: [
      'Sus switches son de varias marcas y nadie sabe qué hay conectado en cada puerto.',
      'Tiene cámaras, visitas y computadoras en la misma red.',
      'Ya cuenta con FortiGate y quiere administrar todo desde un solo lugar.',
      'Va a abrir un piso o una sucursal y necesita cablearlo desde cero.',
    ],
    specs: [
      ['Tipo', 'Switch de red administrable'],
      ['Presentación', 'Equipo de escritorio o de rack, con distinto número de puertos'],
      ['Conexiones', 'Puertos de cobre para los equipos y de fibra para los enlaces, según el modelo'],
      ['Administración', 'Desde FortiGate con FortiLink, desde la nube o de forma independiente'],
      ['Se integra con', 'FortiGate, FortiAP, FortiManager y FortiAnalyzer'],
    ],
    faq: [
      ['¿Necesito un FortiGate para usarlo?', 'No es obligatorio: también funciona solo o administrado desde la nube. Con FortiGate se aprovecha mejor, porque la red y la seguridad comparten las mismas reglas.'],
      ['¿Puedo conservar mis switches actuales?', 'En muchos casos sí, y hacer el cambio por etapas. Los equipos de otra marca se siguen administrando por separado.'],
      ['¿Cómo sé cuántos puertos necesito?', 'Contamos los equipos que se conectan por cable, los que requieren energía por el cable y lo que planea crecer. Con eso proponemos el equipo.'],
    ],
  },
  {
    slug: 'fortiap',
    icono: 'Wifi',
    marca: 'fortinet',
    nombre: 'FortiAP',
    description: 'FortiAP con DEFYNIA: Wi-Fi empresarial seguro, administrado desde su FortiGate, con redes separadas para personal e invitados. Diseño e instalación.',
    que: 'El punto de acceso que da Wi-Fi a su oficina, bodega o sucursal. Se administra desde el mismo FortiGate que protege su internet.',
    para: 'Dar una conexión inalámbrica estable al personal, atender a los invitados en una red aparte y aplicar al Wi-Fi las mismas reglas de seguridad que al resto de la red.',
    ejemplo: 'Una clínica coloca un FortiAP en cada área. El personal entra con su propia cuenta, los pacientes usan una red de invitados y ninguno de los dos grupos ve los equipos del otro.',
    story: {
      title: 'Por dentro',
      sub: 'La señal de su oficina empieza aquí.',
      captions: [
        ['Se instala y pasa desapercibido.', 'Va en el techo o en la pared, con tres luces discretas que indican energía, red y Wi-Fi.'],
        ['Antenas y radios bajo la tapa.', 'Las antenas van dentro del equipo; debajo, la placa reúne los radios que atienden cada banda.'],
        ['Cobertura para toda el área.', 'Varias antenas trabajan a la vez para atender a muchos equipos conectados al mismo tiempo.'],
        ['Un solo cable.', 'Por el cable de red llegan los datos y la energía, y el FortiGate le entrega su configuración.'],
      ],
      note: 'El interior del equipo y las ondas son ilustrativos.',
    },
    steps: [[0.05, 0.22], [0.28, 0.5], [0.54, 0.74], [0.82, 0.97]],
    beneficios: [
      ['Una sola consola', 'El firewall, la red cableada y el Wi-Fi se configuran y se revisan en el mismo lugar.', 'LayoutDashboard'],
      ['Invitados en su propia red', 'Sus visitas navegan en una red separada, sin alcanzar los sistemas de la empresa.', 'UserRoundPlus'],
      ['El Wi-Fi también se protege', 'El tráfico inalámbrico pasa por las mismas revisiones del FortiGate: intrusiones, aplicaciones y sitios peligrosos.', 'Wifi'],
      ['Instalación más simple', 'Se alimenta por el cable de red, sin poner un contacto eléctrico junto a cada equipo.', 'Cable'],
    ],
    funciones: [
      ['Administración desde FortiGate', 'El firewall incluye el controlador que configura y vigila todos los puntos de acceso.', 'LayoutDashboard'],
      ['Administración en la nube', 'Donde no hay un FortiGate, los equipos se administran desde el portal en la nube de Fortinet.', 'Cloud'],
      ['Varias redes en un mismo equipo', 'Cada una con su nombre, su contraseña y sus permisos: personal, invitados, cámaras o terminales.', 'Layers'],
      ['Portal para invitados', 'Página de bienvenida con usuario y contraseña, aceptación de condiciones o registro de correo.', 'DoorOpen'],
      ['Acceso por usuario', 'Cifrado WPA3 y WPA2, con contraseña compartida o con la cuenta de cada persona (802.1X).', 'FingerprintPattern'],
      ['Detección de puntos de acceso ajenos', 'Avisa si alguien conecta un equipo Wi-Fi no autorizado o intenta un ataque inalámbrico.', 'Radar'],
      ['Enlace entre puntos de acceso (malla)', 'Extiende la señal a zonas donde no llega el cable de red.', 'Share2'],
      ['Operación sin el controlador', 'Con la configuración adecuada, los usuarios siguen conectados aunque se pierda la comunicación con el FortiGate.', 'LifeBuoy'],
    ],
    casos: [
      'Hay zonas de su oficina o bodega donde el Wi-Fi no llega o se corta.',
      'Visitas y personal comparten la misma contraseña.',
      'Va a abrir una sucursal y quiere el mismo Wi-Fi que en la oficina central.',
      'Ya tiene un FortiGate y su Wi-Fi se administra por separado.',
    ],
    specs: [
      ['Tipo', 'Punto de acceso Wi-Fi empresarial'],
      ['Presentación', 'Equipos para interior, exterior y montaje en pared'],
      ['Alimentación', 'Por el cable de red (PoE); el switch o un inyector debe entregar la energía que pide cada equipo'],
      ['Administración', 'Desde un FortiGate o desde la nube de Fortinet'],
      ['Se integra con', 'FortiGate, FortiSwitch, FortiManager y FortiAnalyzer'],
    ],
    faq: [
      ['¿Cuántos equipos necesito?', 'Depende del tamaño y los muros del lugar, y de cuántas personas se conectan a la vez. Nuestros ingenieros lo definen con esos datos.'],
      ['¿Necesito un FortiGate?', 'No siempre: también se administra desde la nube. Con un FortiGate, el Wi-Fi usa las mismas reglas de seguridad que el resto de su red.'],
      ['¿Sirve con mis switches actuales?', 'Sí, si entregan energía por el cable de red (PoE) suficiente para el equipo elegido. Si no, se agrega un inyector o se cambia el switch.'],
    ],
  },
  {
    slug: 'fortimail',
    icono: 'Mail',
    marca: 'fortinet',
    nombre: 'FortiMail',
    description: 'FortiMail con DEFYNIA: filtro de correo contra mensajes falsos, virus y enlaces peligrosos. Para Microsoft 365, Google Workspace o su propio servidor.',
    que: 'Un filtro que revisa los correos de su empresa: quién los envía de verdad, a dónde llevan sus enlaces y qué traen sus archivos. También cuida lo que sale.',
    para: 'Evitar que su personal caiga en mensajes que piden pagos o contraseñas, detener los virus que llegan en un adjunto y reducir el correo basura.',
    ejemplo: 'Finanzas recibe un correo «del director general» que pide una transferencia urgente. El nombre coincide, la dirección no: FortiMail detecta la suplantación y lo aparta antes de que alguien pague.',
    // Escena (SceneFortimail.jsx). falla: qué revisión no pasa (0 remitente, 1 enlace, 2 adjunto); motivo: por qué se aparta.
    escena: {
      label: 'Animación en cuatro momentos. Llegan cuatro correos a la bandeja de Finanzas. FortiMail revisa el remitente, el enlace y el adjunto de cada uno. Dos son falsos y se apartan a cuarentena; los otros dos se entregan. Después, un correo de salida con datos bancarios se envía cifrado.',
      titulo: 'Correo de Finanzas',
      estados: ['4 correos por revisar', 'Revisando', '2 en cuarentena', 'Correo de salida', 'Envío cifrado'],
      correos: [
        { de: 'Cliente', asunto: 'Orden de compra' },
        { de: 'Dirección General', asunto: 'Transferencia urgente', falla: 0, motivo: 'Remitente falso' },
        { de: 'Proveedor', asunto: 'Factura del mes' },
        { de: 'Paquetería', asunto: 'Su envío está detenido', falla: 1, motivo: 'Enlace que roba contraseñas' },
      ],
      cuarentena: 'En cuarentena',
      salida: 'Correo de salida',
      envio: { para: 'Respuesta a un cliente', contiene: 'Lleva datos bancarios', resultado: 'Cifrado para su destinatario' },
    },
    story: {
      title: 'Cómo trabaja',
      sub: 'Lo que pasa entre que alguien envía un correo y su personal lo abre.',
      captions: [
        ['Cada correo se revisa.', 'FortiMail recibe los mensajes antes que su personal y detiene ahí el correo basura y los virus conocidos.'],
        ['Remitente, enlaces y adjuntos.', 'Comprueba que quien escribe sea quien dice ser, a dónde lleva cada enlace y qué contiene cada archivo.'],
        ['Lo falso se aparta.', 'Los correos limpios se entregan. Los sospechosos quedan en cuarentena, donde se pueden consultar o liberar.'],
        ['También cuida lo que sale.', 'Reconoce datos sensibles en un envío y puede cifrarlo para que solo lo lea su destinatario.'],
      ],
    },
    steps: [[0.06, 0.24], [0.28, 0.5], [0.54, 0.72], [0.76, 0.96]],
    beneficios: [
      ['Menos fraudes por correo', 'Detecta a quien se hace pasar por un directivo o por su propia empresa para pedir pagos o contraseñas.', 'MailExclamationPoint'],
      ['Menos virus en los adjuntos', 'Revisa los archivos con varios métodos, incluso los que vienen comprimidos.', 'Bug'],
      ['Bandejas más limpias', 'Separa el correo basura y los boletines no deseados, para que su gente atienda lo que importa.', 'Inbox'],
      ['Información bajo control', 'Encuentra datos sensibles en los correos de salida y los detiene o los cifra, según sus reglas.', 'Eye'],
    ],
    funciones: [
      ['Antispam y antivirus', 'Revisa la reputación de quien envía y compara el contenido con las amenazas que conoce FortiGuard, el servicio de inteligencia de Fortinet.', 'MailX'],
      ['Verificación del remitente (SPF, DKIM y DMARC)', 'Tres estándares que permiten comprobar si un correo salió de verdad del dominio que dice.', 'BadgeCheck'],
      ['Protección contra suplantación (BEC)', 'Detecta nombres de directivos usados desde otra dirección y dominios casi iguales a los reales. BEC es el fraude por correo empresarial.', 'VenetianMask'],
      ['Revisión de enlaces al abrirlos', 'Reescribe los enlaces del correo y los vuelve a revisar cuando alguien hace clic.', 'MousePointerClick'],
      ['Limpieza de documentos (CDR)', 'Quita las macros y otro contenido activo de los archivos de Office y PDF.', 'FileCheck'],
      ['Análisis en sandbox', 'Prueba los archivos sospechosos en un entorno aislado para ver cómo se comportan.', 'FlaskConical'],
      ['Prevención de fuga de datos (DLP) y cifrado', 'Reconoce información personal, financiera o de salud y cifra el mensaje; quien lo recibe no necesita instalar nada.', 'LockKeyhole'],
      ['Retiro de correos ya entregados', 'Con Microsoft 365 y Google Workspace, saca del buzón un mensaje que resultó peligroso después de llegar.', 'Undo2'],
    ],
    casos: [
      'A su personal le llegan correos que piden transferencias o cambios de cuenta bancaria.',
      'Usa Microsoft 365 o Google Workspace y quiere una capa de protección adicional.',
      'Tiene su propio servidor de correo y su filtro actual deja pasar demasiado.',
      'Envía por correo contratos, estados de cuenta o datos de clientes.',
    ],
    specs: [
      ['Tipo', 'Seguridad del correo electrónico, de entrada y de salida'],
      ['Presentación', 'Equipo físico, máquina virtual o servicio en la nube'],
      ['Formas de instalación', 'Como filtro delante de su correo, conectado por API (enlace directo entre sistemas) a Microsoft 365 o Google Workspace, transparente en la red o como servidor de correo'],
      ['Administración', 'Consola web con cuarentena, reportes y seguimiento de mensajes'],
      ['Se integra con', 'FortiAnalyzer y FortiSandbox'],
      ['Licenciamiento', 'Equipo o máquina virtual más suscripción a FortiGuard y FortiCare; en la nube, por usuario o buzón. Algunas funciones avanzadas dependen del paquete'],
    ],
    faq: [
      ['¿Microsoft 365 no trae ya un filtro?', 'Sí, tiene protección propia. FortiMail agrega una segunda revisión: se coloca delante de Microsoft 365 o se conecta por API, y su personal conserva sus direcciones.'],
      ['¿Qué pasa si detiene un correo bueno?', 'Si se aparta a cuarentena, no se pierde: se puede consultar y liberar. Después se ajustan las reglas para que no se repita.'],
      ['¿Tengo que cambiar de servidor de correo?', 'No. Puede conservar el que ya usa. Si se instala como filtro, se cambia el registro MX de su dominio, que indica a dónde se entrega el correo.'],
    ],
  },
  {
    slug: 'fortianalyzer',
    icono: 'ChartColumn',
    marca: 'fortinet',
    nombre: 'FortiAnalyzer',
    description: 'FortiAnalyzer con DEFYNIA: los registros de su red en un solo lugar, eventos relacionados en un incidente y reportes para dirección y auditorías.',
    que: 'Reúne los registros de su red en un solo lugar, relaciona los eventos y le muestra qué ocurrió, cuándo y en qué equipo.',
    para: 'Investigar un incidente sin revisar equipo por equipo, conservar la evidencia el tiempo que usted defina y entregar reportes a dirección o a una auditoría.',
    ejemplo: 'Una computadora de ventas falla. FortiAnalyzer muestra que ese día recibió un correo con un enlace sospechoso, descargó un archivo malicioso y trató de conectarse a un sitio peligroso: tres registros de tres equipos, una sola historia.',
    // Dibujo (SceneFortianalyzer.jsx). `origenes` y `eventos` van en el mismo orden; en `registros`, true marca las tres señales.
    escena: {
      label: 'Animación en cuatro momentos. Llegan registros del correo, de las computadoras y del firewall. Se acomodan por hora en una línea de tiempo. Tres señales de equipos distintos se unen. El resultado es un incidente con el equipo afectado, sus tres eventos y un reporte.',
      titulo: 'Registros de la red',
      estados: ['Recibiendo', 'Ordenados por hora', '3 señales unidas', 'Incidente listo'],
      origenes: ['Correo', 'Equipos', 'Firewall'],
      horas: ['10:00', '10:05', '10:10', '10:15'],
      registros: [
        ['10:12', 'firewall', 'conexión bloqueada', true],
        ['10:01', 'firewall', 'acceso permitido'],
        ['10:03', 'correo', 'enlace sospechoso', true],
        ['10:09', 'correo', 'mensaje entregado'],
        ['10:07', 'ventas-04', 'archivo malicioso', true],
      ],
      incidente: {
        titulo: 'Equipo comprometido',
        equipo: 'Equipo afectado: ventas-04',
        reporte: 'Reporte listo',
        eventos: ['10:03 · Correo con enlace sospechoso', '10:07 · Archivo malicioso en el equipo', '10:12 · Conexión peligrosa bloqueada'],
      },
    },
    story: {
      title: 'De registros a respuestas',
      sub: 'Cada equipo guarda una parte. FortiAnalyzer arma la historia completa.',
      captions: [
        ['Reúne los registros.', 'Firewall, correo y computadoras envían lo que registran a un solo lugar.'],
        ['Los ordena en el tiempo.', 'Cada registro queda con su hora y su origen, listo para buscarse.'],
        ['Relaciona los eventos.', 'Las reglas de correlación unen señales que por separado dirían poco.'],
        ['Le entrega la historia.', 'Un incidente con el equipo afectado, su línea de tiempo y su reporte.'],
      ],
      note: 'Representación conceptual.',
    },
    steps: [[0.06, 0.24], [0.3, 0.48], [0.54, 0.7], [0.76, 0.94]],
    beneficios: [
      ['Respuestas en un solo lugar', 'Busca por usuario, equipo o fecha sin entrar a la consola de cada producto.', 'Search'],
      ['Ataques que se ven completos', 'Une avisos sueltos de correo, equipos y firewall en un solo incidente, para decidir con la historia completa.', 'Footprints'],
      ['Evidencia conservada', 'Los registros se guardan fuera del equipo que los generó, por el tiempo que usted defina.', 'Archive'],
      ['Reportes sin armarlos a mano', 'Programa los reportes y llegan por correo a quien los necesita.', 'FileText'],
    ],
    funciones: [
      ['Registro central', 'Recibe los registros de los equipos Fortinet y de otras marcas, y los guarda con un formato común.', 'Database'],
      ['Búsqueda y tableros', 'Muestra los usuarios, aplicaciones y amenazas con más actividad, y permite llegar hasta el registro original.', 'ChartColumn'],
      ['Correlación de eventos', 'Genera una alerta cuando varios registros cumplen una secuencia, aunque vengan de equipos distintos.', 'GitMerge'],
      ['Gestión de incidentes', 'Reúne alertas, equipo afectado, línea de tiempo, comentarios y responsable en un mismo expediente.', 'Siren'],
      ['Reportes programados', 'Incluye reportes prediseñados, permite crear los propios y los envía por correo.', 'CalendarClock'],
      ['Indicadores de compromiso (IOC)', 'Compara sus registros con direcciones y sitios maliciosos conocidos, para encontrar equipos ya infectados. Requiere suscripción.', 'Crosshair'],
      ['Respuestas automáticas', 'Ejecuta flujos predefinidos (playbooks): crea el incidente, avisa al responsable o pide el bloqueo al FortiGate, según la licencia.', 'Zap'],
      ['Alta disponibilidad', 'Si el FortiAnalyzer principal falla, otro toma su lugar y conserva los registros.', 'Copy'],
    ],
    casos: [
      'Tiene varios equipos de seguridad y cada uno guarda sus registros por separado.',
      'Tuvo un incidente y no pudo saber por dónde entraron.',
      'Una auditoría o un cliente le pide evidencia y reportes.',
      'Sus equipos borran los registros antes de que alguien los revise.',
    ],
    specs: [
      ['Tipo', 'Plataforma de registros, análisis y reportes de seguridad'],
      ['Presentación', 'Equipo de rack, máquina virtual o servicio en la nube'],
      ['Recibe registros de', 'FortiGate, FortiMail, FortiClient, FortiWeb y otros equipos Fortinet; otras marcas, por syslog (el formato estándar de registros)'],
      ['Conservación', 'Registros en línea para consulta inmediata y archivo comprimido, con los plazos que usted defina'],
      ['Reenvío', 'A otro FortiAnalyzer, a un servidor syslog o a otra plataforma de seguridad'],
      ['Licenciamiento', 'Equipo o licencia de máquina virtual más soporte FortiCare, o suscripción. Se dimensiona por el volumen diario de registros; los indicadores de compromiso y la automatización avanzada son suscripciones que se suman o vienen en paquete'],
    ],
    faq: [
      ['¿FortiAnalyzer bloquea los ataques?', 'No por sí solo. Detecta, relaciona y avisa; quienes bloquean son equipos como el FortiGate, y FortiAnalyzer puede pedirles que lo hagan de forma automática.'],
      ['¿Reemplaza a un SIEM?', 'Un SIEM es el sistema que concentra y relaciona eventos de seguridad. FortiAnalyzer ya incluye esas funciones; si usted usa otro SIEM, trabajan juntos y le reenvía los registros.'],
      ['¿Qué pasa si se corta la conexión con FortiAnalyzer?', 'Con el envío confiable activado, el FortiGate guarda los registros mientras tiene espacio y los manda cuando vuelve la conexión.'],
    ],
  },
  {
    slug: 'fortimanager',
    icono: 'SlidersHorizontal',
    marca: 'fortinet',
    nombre: 'FortiManager',
    description: 'FortiManager con DEFYNIA: administre los FortiGate de todas sus sedes desde una consola, con cambios aprobados, historial y alta sencilla de sucursales.',
    que: 'La consola que administra todos sus FortiGate: usted cambia una política una vez y la instala en las sedes que elija.',
    para: 'Mantener las mismas reglas en todas las sedes, controlar quién cambia qué y preparar sucursales nuevas sin configurar cada equipo a mano.',
    ejemplo: 'Una cadena con veinte tiendas decide que la red de invitados no llegue a las cajas. El cambio se hace una vez, lo aprueba el responsable y se instala en las veinte tiendas esa misma noche.',
    // Dibujo (SceneFortimanager.jsx). En `reglas`, el cuarto dato es la acción nueva de la regla que cambia; la última sede es la nueva.
    escena: {
      label: 'Animación en cuatro momentos. En la política central se cambia una regla: los invitados ya no llegan a las cajas. El cambio se revisa y se aprueba. Baja a la matriz, dos tiendas y la bodega, que pasan de la versión 13 a la 14. Al final se conecta una tienda nueva y recibe la misma versión.',
      titulo: 'Política central',
      estados: ['Vigente', 'Cambio en revisión', 'Cambio aprobado', '4 sedes al día', 'Sede nueva al día'],
      reglas: [
        ['Personal', 'Internet', 'Permitir'],
        ['Invitados', 'Cajas', 'Permitir', 'Bloquear'],
        ['Cámaras', 'Internet', 'Bloquear'],
      ],
      pasos: ['Cambio', 'Revisión', 'Aprobación'],
      sedes: ['Matriz', 'Norte', 'Sur', 'Bodega', 'Nueva'],
      versiones: ['v13', 'v14'],
      sinVersion: 'Pendiente',
    },
    story: {
      title: 'Un cambio, todas las sedes',
      sub: 'La política se edita en el centro y llega igual a cada FortiGate.',
      captions: [
        ['Cambie una sola vez.', 'Las reglas de sus sedes viven en una política central.'],
        ['Revise y apruebe.', 'Con el flujo de aprobación, nada se aplica sin autorización.'],
        ['Instale en todas las sedes.', 'Cada FortiGate recibe solo lo que cambia y la consola muestra el resultado.'],
        ['Sume sedes nuevas.', 'El FortiGate nuevo se conecta y recibe la configuración que usted ya preparó.'],
      ],
      note: 'Representación conceptual.',
    },
    steps: [[0.06, 0.24], [0.3, 0.48], [0.54, 0.7], [0.76, 0.94]],
    beneficios: [
      ['Las mismas reglas en cada sede', 'Todas parten de la misma política central, sin diferencias que nadie recuerda por qué existen.', 'ClipboardCheck'],
      ['Menos errores de captura', 'El cambio se hace una vez y puede verse antes de instalarlo, en lugar de repetirse equipo por equipo.', 'PencilOff'],
      ['Cambios con responsable y fecha', 'Queda registrado quién cambió qué, cuándo y por qué, y se puede regresar a una versión anterior.', 'RotateCcwClock'],
      ['Aperturas más sencillas', 'La configuración de la sucursal queda lista antes de que llegue el equipo.', 'Store'],
    ],
    funciones: [
      ['Políticas centrales', 'Agrupa las reglas en paquetes y los asigna a un equipo, a un grupo o a todas las sedes.', 'ListChecks'],
      ['Flujo de aprobación', 'Quien edita envía el cambio, y los aprobadores lo autorizan o lo rechazan después de ver qué se modifica.', 'CircleCheckBig'],
      ['Vista previa e instalación programada', 'Valida el cambio, muestra lo que se va a instalar y lo aplica en la fecha y hora que usted elija.', 'Eye'],
      ['Historial y reversión', 'Guarda versiones de la configuración de cada equipo, las compara y permite volver a una anterior.', 'Undo2'],
      ['Plantillas', 'Configura VPN, SD-WAN (el uso combinado de varios enlaces de internet) y ajustes generales con datos propios de cada sede.', 'LayoutTemplate'],
      ['Alta de equipos sin intervención', 'Un FortiGate nuevo se conecta y recibe la configuración preparada para él (zero-touch).', 'Rocket'],
      ['Actualizaciones de firmware', 'Programa la actualización del sistema de los equipos y entrega un reporte del resultado.', 'RefreshCw'],
      ['Permisos y áreas separadas', 'Cada administrador ve y cambia solo lo que le corresponde, por función y por dominio de administración (ADOM).', 'Users'],
    ],
    casos: [
      'Administra varios FortiGate y hoy entra a cada uno por separado.',
      'Las reglas cambian de una sede a otra y nadie sabe por qué.',
      'Va a abrir sucursales y quiere que todas queden configuradas igual.',
      'Necesita demostrar quién autorizó cada cambio en la red.',
    ],
    specs: [
      ['Tipo', 'Consola de administración central para equipos Fortinet'],
      ['Presentación', 'Equipo de rack, máquina virtual o servicio en la nube'],
      ['Administra', 'FortiGate y, a través de ellos, FortiSwitch, FortiAP y SD-WAN'],
      ['Alta disponibilidad', 'Un FortiManager de respaldo toma el lugar del principal si este falla'],
      ['Se integra con', 'FortiAnalyzer, y con otros sistemas por medio de su API (la conexión para que los programas intercambien datos)'],
      ['Licenciamiento', 'Equipo o licencia de máquina virtual más soporte FortiCare, o suscripción. Se dimensiona por el número de equipos que administra'],
    ],
    faq: [
      ['¿Desde cuántos FortiGate conviene?', 'Con uno o dos, la consola del propio FortiGate suele bastar. FortiManager conviene cuando ya repite el mismo cambio en varias sedes o planea abrir más.'],
      ['Si FortiManager falla, ¿se detienen mis sedes?', 'No. Cada FortiGate sigue trabajando con la última configuración instalada. Lo que se detiene es la administración central, hasta que se recupera.'],
      ['¿En qué se distingue de FortiAnalyzer?', 'FortiManager configura los equipos; FortiAnalyzer reúne sus registros y explica qué ocurrió. Se complementan, y cada uno se contrata por separado.'],
    ],
  },
  {
    slug: 'forticlient',
    icono: 'Laptop',
    marca: 'fortinet',
    nombre: 'FortiClient',
    description: 'FortiClient con DEFYNIA: conexión cifrada para el personal remoto y revisión de cada computadora antes de darle acceso. Diagnóstico, instalación y soporte.',
    que: 'El programa que se instala en cada computadora o celular de trabajo: conecta a su personal con la empresa y revisa que el equipo sea seguro antes de dejarlo entrar.',
    para: 'Trabajar desde cualquier lugar por una conexión cifrada, abrir a cada persona solo las aplicaciones que le tocan y saber en qué estado está cada equipo.',
    ejemplo: 'Una vendedora abre el sistema de ventas desde el Wi-Fi de un hotel. Si su laptop está al día y con antivirus, entra. Si el antivirus está apagado, no entra hasta corregirlo.',
    escena: {
      label: 'Animación en cuatro momentos. Una laptop en el Wi-Fi de un hotel intenta entrar a la empresa y encuentra la puerta cerrada. FortiClient revisa el sistema, el antivirus y el usuario. Se abre una conexión cifrada solo al sistema de ventas; la nómina sigue cerrada. El antivirus se apaga y el acceso se cierra; al corregirlo, vuelve a abrirse.',
      equipo: 'Laptop de ventas',
      estados: ['Fuera de la oficina', 'En revisión', 'Conexión cifrada', 'Acceso cerrado', 'Acceso abierto'],
      red: 'Wi-Fi de hotel',
      puerta: 'FortiGate',
      revisiones: ['Sistema al día', 'Antivirus activo', 'Usuario verificado'],
      permitida: 'Sistema de ventas',
      restringida: 'Nómina, sin permiso',
    },
    story: {
      title: 'Primero revisa, luego abre',
      sub: 'Así entra a la empresa una computadora que está fuera de la oficina.',
      captions: [
        ['Nadie entra solo por llegar.', 'La laptop está en una red ajena. Tener la dirección del sistema no basta para entrar.'],
        ['Revisa el equipo y a la persona.', 'Comprueba lo que usted pida: sistema actualizado, antivirus activo e identidad del usuario.'],
        ['Abre solo lo autorizado.', 'La información viaja cifrada hasta la aplicación que le toca. Las demás siguen cerradas.'],
        ['Si algo cambia, se cierra.', 'Cuando el equipo deja de cumplir, pierde el acceso. Al corregirlo, lo recupera.'],
      ],
      note: 'Representación conceptual. Requiere licencia.',
    },
    steps: [[0.06, 0.24], [0.3, 0.48], [0.54, 0.7], [0.76, 0.94]],
    beneficios: [
      ['Trabajo remoto sin abrir de más', 'Cada persona llega a sus aplicaciones, no a toda la red de la empresa.', 'House'],
      ['Menos riesgo por equipos descuidados', 'Una computadora sin actualizar o sin antivirus se detecta antes de que entre.', 'Bandage'],
      ['Una vista de todos los equipos', 'Su área de sistemas ve qué computadoras cumplen, cuáles no y qué les falta.', 'Monitor'],
      ['Un solo programa', 'Conexión remota, revisión del equipo y filtrado web en el mismo agente. Con la licencia completa se suma la protección contra virus.', 'Package'],
    ],
    funciones: [
      ['VPN', 'Red privada virtual: un túnel IPsec cifrado entre el equipo y el FortiGate de su empresa.', 'LockKeyhole'],
      ['Acceso de confianza cero (ZTNA)', 'Abre una aplicación a la vez, según quién es el usuario y cómo está su equipo.', 'ShieldUser'],
      ['Verificación en dos pasos', 'Pide un segundo dato además de la contraseña al conectarse.', 'Smartphone'],
      ['Revisión del equipo', 'Comprueba versión del sistema, antivirus, cifrado del disco y otras condiciones que usted define. Cambian según el sistema operativo.', 'MonitorCheck'],
      ['Búsqueda de fallas conocidas', 'Encuentra programas con vulnerabilidades y ayuda a instalar sus correcciones.', 'ScanSearch'],
      ['Filtrado web', 'Aplica sus reglas de navegación también fuera de la oficina.', 'Globe'],
      ['Administración central (EMS)', 'Servidor de administración de equipos: instala, configura y supervisa todos los FortiClient, en la nube o en sus instalaciones.', 'MonitorCog'],
      ['Protección contra virus y ransomware', 'Antivirus con inteligencia artificial, control de memorias USB y aislamiento del equipo. Solo con la licencia de protección (EPP).', 'Biohazard'],
    ],
    casos: [
      'Su personal entra a sistemas internos desde casa, hoteles u obras.',
      'Hoy la VPN da acceso a toda la red y quiere limitarlo.',
      'No sabe qué computadoras están actualizadas y cuáles no.',
      'Usa el FortiClient gratuito y necesita soporte y administración.',
    ],
    specs: [
      ['Tipo', 'Agente para computadoras y celulares: acceso remoto, revisión del equipo y protección'],
      ['Sistemas', 'Windows, macOS, Linux, iOS, Android y Chromebook. Las funciones cambian según el sistema'],
      ['Administración', 'FortiClient EMS, en la nube o en sus instalaciones'],
      ['Requiere', 'Un FortiGate para recibir la VPN y aplicar el acceso de confianza cero'],
      ['Licencia ZTNA', 'VPN, acceso de confianza cero, revisión del equipo, búsqueda de fallas y filtrado web. Tiene un mínimo de equipos'],
      ['Licencia EPP', 'Todo lo anterior, más antivirus, protección contra ransomware, control de USB y aislamiento. Ambas son por suscripción'],
    ],
    faq: [
      ['¿No era gratis FortiClient?', 'Existió una versión gratuita solo para VPN, sin soporte del fabricante, y las versiones recientes ya no la incluyen. La revisión del equipo, el acceso por aplicación y la administración central requieren licencia.'],
      ['¿Sigue funcionando la VPN SSL?', 'Depende de la versión de su FortiGate: las más recientes retiraron el túnel SSL y usan IPsec. Antes de actualizar, conviene planear el cambio para no dejar fuera a su personal.'],
      ['¿Reemplaza a mi antivirus?', 'Solo con la licencia EPP. Con la licencia ZTNA conserva su antivirus actual, y en Windows FortiClient puede comprobar que esté activo y al día.'],
    ],
  },
  {
    slug: 'fortidlp',
    icono: 'Vault',
    marca: 'fortinet',
    nombre: 'FortiDLP',
    description: 'FortiDLP con DEFYNIA: detecte y detenga la salida de información confidencial por USB, correo, impresión, nube o inteligencia artificial. Asesoría y soporte.',
    que: 'Vigila cómo se mueve la información de su empresa y actúa cuando alguien intenta sacarla: por una memoria USB, un correo, un sitio web o una aplicación externa.',
    para: 'Evitar que listas de clientes, precios, nóminas o diseños salgan de la empresa, por descuido o a propósito, y saber qué pasó cuando alguien lo intenta.',
    ejemplo: 'Un empleado que está por irse copia la lista de clientes a una memoria USB. La copia se detiene, él ve un aviso en su pantalla y su equipo de seguridad recibe el registro.',
    escena: {
      label: 'Animación en cuatro momentos. FortiDLP reconoce los datos confidenciales de una lista de clientes. Alguien intenta copiarla a una memoria USB y la copia se bloquea. Intenta enviarla a su correo personal y el envío se bloquea. Intenta subirla a una aplicación de inteligencia artificial y recibe un aviso. Los tres intentos quedan registrados.',
      archivo: 'Lista de clientes',
      marca: 'Confidencial',
      estados: ['Revisando', 'Datos reconocidos', 'Copia detenida', 'Envío detenido', 'Usuario avisado'],
      vigilada: 'Salida vigilada',
      salidas: [
        ['Memoria USB', 'Copia bloqueada'],
        ['Correo personal', 'Envío bloqueado'],
        ['Aplicación de IA', 'Aviso en pantalla'],
      ],
      registro: 'Intentos registrados',
    },
    story: {
      title: 'El archivo no sale',
      sub: 'Un documento confidencial, tres intentos de sacarlo.',
      captions: [
        ['Reconoce lo que importa.', 'Identifica datos confidenciales por su contenido, su etiqueta o el sistema de donde salieron.'],
        ['Detiene la copia.', 'Si alguien conecta una memoria USB y arrastra el archivo, la copia no se completa.'],
        ['Cuida las salidas por internet.', 'Bloquea el envío a un correo personal o la carga a un sitio que usted no autorizó.'],
        ['Avisa y deja registro.', 'También puede solo advertir a la persona. Cada intento queda guardado para revisarlo.'],
      ],
      note: 'Representación conceptual.',
    },
    steps: [[0.06, 0.24], [0.3, 0.48], [0.54, 0.7], [0.76, 0.94]],
    beneficios: [
      ['Su información se queda en casa', 'Detiene la salida en el momento, no semanas después en una auditoría.', 'Vault'],
      ['Menos errores del personal', 'Un aviso en pantalla explica qué está mal y qué opción autorizada usar.', 'HeartHandshake'],
      ['Respuestas cuando algo pasa', 'Muestra de dónde salió el archivo, quién lo movió y a dónde quiso llevarlo.', 'BellRing'],
      ['Inteligencia artificial con reglas', 'Su gente puede usar herramientas como ChatGPT o Gemini sin entregarles datos confidenciales.', 'BrainCircuit'],
    ],
    funciones: [
      ['Prevención de fuga de datos (DLP)', 'Revisa el contenido en la propia computadora y aplica la regla que corresponde.', 'ShieldCheck'],
      ['Control de memorias USB', 'Bloquea el dispositivo o solo la copia de archivos hacia él.', 'Usb'],
      ['Control de navegador y correo', 'Detiene cargas a sitios no autorizados y correos salientes de Outlook con datos confidenciales.', 'Mail'],
      ['Impresión y portapapeles', 'Detecta la impresión y el copiado de información, y puede impedirlos.', 'Printer'],
      ['Seguimiento desde el origen', 'Recuerda de qué sistema salió un dato y lo sigue aunque cambie el archivo (Secure Data Flow).', 'GitBranch'],
      ['Aplicaciones en la nube e IA', 'Muestra qué servicios usa su personal, autorizados o no, y qué información llevan a ellos.', 'Cloud'],
      ['Riesgo interno', 'Relaciona acciones sospechosas de una misma persona y las ordena por riesgo. Según el nivel contratado.', 'UserRoundSearch'],
      ['Respuesta gradual', 'Registrar, avisar, bloquear o aislar el equipo, según la gravedad.', 'Gauge'],
    ],
    casos: [
      'Maneja datos personales, financieros o de salud que debe proteger.',
      'Le preocupa lo que se llevan las personas al dejar la empresa.',
      'Su personal usa aplicaciones de inteligencia artificial sin reglas claras.',
      'Un cliente o una auditoría le pide demostrar cómo cuida su información.',
    ],
    specs: [
      ['Tipo', 'Prevención de fuga de datos y gestión de riesgo interno'],
      ['Cómo trabaja', 'Agente en cada computadora, extensión de navegador y consola en la nube'],
      ['Sistemas', 'Windows, macOS y Linux. Los controles disponibles cambian según el sistema'],
      ['Conexión con la nube', 'Google Drive, SharePoint y OneDrive, según el nivel contratado'],
      ['Sin conexión', 'Las reglas siguen activas cuando el equipo trabaja fuera de la red'],
      ['Licenciamiento', 'Suscripción por equipo en varios niveles, con un mínimo de equipos. El riesgo interno y la conexión con la nube son de los niveles superiores'],
    ],
    faq: [
      ['¿Va a estorbar el trabajo diario?', 'No tiene que hacerlo. Conviene empezar solo observando, ajustar las reglas con lo que se encuentra y después activar los bloqueos.'],
      ['¿Vigila todo lo que hace mi personal?', 'Registra actividad relacionada con sus datos y sus reglas, y usted define el alcance. Recomendamos informar a su personal y revisar la política con su área legal.'],
      ['¿Mis archivos se suben a la nube para revisarlos?', 'No. El contenido se revisa en la propia computadora; a la consola llega el registro de lo que ocurrió. Guardar una copia como evidencia es opcional.'],
    ],
  },
  {
    slug: 'fortiweb',
    icono: 'Globe',
    marca: 'fortinet',
    nombre: 'FortiWeb',
    description: 'FortiWeb con DEFYNIA: firewall de aplicaciones web (WAF) que protege portales, tiendas en línea y API contra ataques, bots y fallas sin corregir.',
    que: 'Un firewall para sus aplicaciones web. Se coloca delante de su portal o su tienda en línea y revisa cada solicitud antes de que llegue al servidor.',
    para: 'Evitar que alguien robe datos o altere su sitio aprovechando una falla, frenar bots que prueban contraseñas y cuidar la conexión con apps y otros sistemas.',
    ejemplo: 'El portal de clientes de una distribuidora tiene un formulario con una falla. Alguien intenta usarlo para leer la base de datos; FortiWeb lo detiene y los clientes siguen consultando sus pedidos.',
    // Escena (SceneFortiweb.jsx). solicitudes, en este orden: cliente (pasa), inyección y bots (se detienen), app (pasa).
    escena: {
      label: 'Animación en cuatro momentos. FortiWeb se coloca delante de un portal y la consulta de un cliente pasa. Una inyección SQL se detiene antes de llegar. Los bots que prueban contraseñas robadas también se detienen, y la app móvil sigue entrando. Aparece una falla en el portal y un parche virtual la cubre.',
      titulo: 'Portal de clientes',
      estados: ['En línea', 'Ataque detenido', 'Bots detenidos', 'Falla descubierta', 'Falla cubierta'],
      columnas: ['Solicitudes', 'FortiWeb', 'Su portal'],
      solicitudes: [
        ['Cliente', 'Consulta su pedido'],
        ['Inyección SQL', 'Comando en un formulario'],
        ['Bots', 'Prueban contraseñas'],
        ['App móvil', 'Pide datos por la API'],
      ],
      falla: 'Falla sin corregir',
      parche: 'Parche virtual',
    },
    story: {
      title: 'Cómo trabaja',
      sub: 'Las solicitudes legítimas llegan a su portal. Los ataques se quedan antes.',
      captions: [
        ['Se coloca delante de su portal.', 'Todas las solicitudes pasan primero por FortiWeb. Las de sus clientes siguen su camino.'],
        ['Detiene los ataques.', 'Por ejemplo, una inyección SQL: comandos escondidos en un formulario para leer o alterar la base de datos.'],
        ['Distingue personas de bots.', 'Frena los programas que prueban contraseñas robadas. Sus clientes y su app siguen entrando.'],
        ['Cubre la falla mientras la corrigen.', 'Un parche virtual bloquea los ataques a ese punto débil hasta que se arregle el código.'],
      ],
    },
    steps: [[0.05, 0.24], [0.3, 0.48], [0.54, 0.73], [0.78, 0.96]],
    beneficios: [
      ['Menos riesgo para sus datos', 'Bloquea los intentos de leer o alterar su información a través de formularios y páginas.', 'Database'],
      ['Menos falsas alarmas', 'Aprende cómo se usa su aplicación y separa lo poco común de lo peligroso, para no estorbar a clientes reales.', 'BellOff'],
      ['Tiempo para corregir', 'Si aparece una falla, la cubre con una regla mientras se arregla el código, sin apagar el sitio.', 'Timer'],
      ['Apoyo para cumplir', 'Registra y clasifica los ataques, y ayuda con requisitos de PCI DSS, la norma para quien cobra con tarjeta.', 'Scale'],
    ],
    funciones: [
      ['Protección OWASP Top 10', 'Cubre la lista pública de los riesgos más críticos en aplicaciones web, como la inyección SQL y los scripts maliciosos (XSS).', 'ShieldCheck'],
      ['Aprendizaje automático', 'Crea un modelo del uso normal de cada aplicación y detecta lo que se sale de él, incluidos ataques que aún no se conocen.', 'BrainCircuit'],
      ['Control de bots', 'Combina trampas, límites de uso y análisis del comportamiento. Cuando hace falta, pide un CAPTCHA, la prueba para confirmar que es una persona.', 'Bot'],
      ['Defensa contra contraseñas robadas', 'Compara los inicios de sesión con una lista de cuentas filtradas y avisa o bloquea el acceso.', 'KeyRound'],
      ['Protección de API', 'Una API es la puerta que usan las apps y otros sistemas. FortiWeb descubre las que tiene su aplicación y revisa que cada solicitud cumpla el formato esperado.', 'Webhook'],
      ['Parches virtuales', 'Convierte los hallazgos de un escáner de vulnerabilidades en reglas que bloquean el ataque.', 'Bandage'],
      ['Revisión de archivos', 'Analiza con antivirus los archivos que las personas suben a su sitio.', 'FileSearch'],
      ['Protección en el navegador', 'Vigila los scripts de sus páginas de pago para detectar código que roba datos de tarjetas.', 'Globe'],
    ],
    casos: [
      'Tiene un portal de clientes, una tienda en línea o una app conectada a sus sistemas.',
      'Su aplicación es antigua o corregirla toma tiempo.',
      'Recibe intentos de acceso automatizados o bots que copian su información.',
      'Cobra con tarjeta en su sitio y debe cumplir PCI DSS.',
    ],
    specs: [
      ['Tipo', 'Firewall de aplicaciones web y API (WAF)'],
      ['Presentación', 'Equipo físico, máquina virtual, contenedor o servicio en la nube'],
      ['Formas de instalación', 'Proxy inverso (recibe las solicitudes en nombre de su servidor), transparente en la red o solo como observador'],
      ['Entrega de la aplicación', 'Reparto de carga entre servidores y manejo del cifrado HTTPS, según la forma de instalación'],
      ['Se integra con', 'FortiGate, FortiSandbox y escáneres de vulnerabilidades de otros fabricantes'],
      ['Licenciamiento', 'Equipo o máquina virtual más suscripción a servicios de FortiGuard, o todo como servicio en la nube. Algunas funciones dependen del paquete'],
    ],
    faq: [
      ['¿No me protege ya el firewall de la red?', 'Se complementan. El firewall de la red controla qué conexiones entran; FortiWeb se especializa en lo que se pide dentro de su aplicación, como lo que alguien escribe en un formulario.'],
      ['¿Hay que modificar mi aplicación?', 'Por lo general no. FortiWeb se coloca delante y revisa las solicitudes; lo que sí puede requerir es un ajuste en la red o en el dominio.'],
      ['¿Puede bloquear a un cliente real?', 'Puede ocurrir al inicio. Por eso conviene empezar solo observando, revisar lo que se habría bloqueado y activar el bloqueo después.'],
    ],
  },
  {
    slug: 'fortiguard-forticare',
    icono: 'RefreshCw',
    marca: 'fortinet',
    nombre: 'Servicios FortiGuard y FortiCare',
    description: 'FortiGuard y FortiCare con DEFYNIA: actualizaciones contra amenazas nuevas, soporte del fabricante y reemplazo de equipos Fortinet. Contratación y renovación.',
    que: 'Las dos suscripciones que mantienen útil a su equipo Fortinet: FortiGuard le enseña a reconocer las amenazas nuevas y FortiCare lo respalda con soporte y reemplazo.',
    para: 'Que su firewall reconozca los ataques de hoy y no solo los del día en que lo compró, y que tenga a quién acudir si el equipo falla.',
    ejemplo: 'Aparece un virus nuevo y los firewalls de sus tres sedes reciben la protección sin que nadie los toque. Meses después falla uno: se abre un caso y el fabricante lo reemplaza.',
    escena: {
      label: 'Animación en cuatro momentos. Aparece una amenaza nueva en internet. FortiGuard la identifica. La protección llega como actualización a los equipos de la oficina central, la sucursal y la bodega. Falla el equipo de la sucursal; FortiCare abre un caso y se reemplaza.',
      titulo: 'FortiGuard',
      estados: ['Vigilando', 'Amenaza identificada', 'Equipos al día', 'Falla un equipo', 'Equipo reemplazado'],
      amenaza: 'Amenaza nueva',
      sedes: ['Oficina central', 'Sucursal', 'Bodega'],
      soporte: 'FortiCare',
      seguimiento: ['Contrato vigente', 'Caso abierto', 'Reemplazo entregado'],
    },
    story: {
      title: 'Al día y con respaldo',
      sub: 'Un servicio cuida lo que el equipo sabe. El otro cuida el equipo.',
      captions: [
        ['Aparece algo nuevo.', 'Cada día surgen virus, sitios falsos y formas de entrar que su equipo todavía no conoce.'],
        ['FortiGuard lo identifica.', 'El laboratorio de seguridad de Fortinet lo analiza y prepara la protección.'],
        ['La protección llega sola.', 'Sus equipos descargan la actualización y empiezan a reconocer esa amenaza.'],
        ['FortiCare responde.', 'Si un equipo falla, el fabricante atiende el caso y lo reemplaza según su contrato.'],
      ],
      note: 'Representación conceptual.',
    },
    steps: [[0.06, 0.24], [0.3, 0.48], [0.54, 0.7], [0.76, 0.94]],
    beneficios: [
      ['Protección que no envejece', 'Su equipo aprende a reconocer amenazas que no existían cuando lo compró.', 'ShieldCheck'],
      ['Sin trabajo diario', 'Las actualizaciones de seguridad se descargan solas, a la hora que se programe.', 'RefreshCw'],
      ['Alguien responde por el equipo', 'Si el hardware falla, hay un contrato que cubre el reemplazo.', 'Headset'],
      ['Paga lo que usa', 'Los servicios se contratan por paquete o por separado, según lo que revisa su equipo.', 'Wallet'],
    ],
    funciones: [
      ['Prevención de intrusiones (IPS)', 'FortiGuard. Reglas nuevas para cortar intentos de aprovechar fallas conocidas.', 'ShieldExclamationPoint'],
      ['Antivirus', 'FortiGuard. Actualiza la lista de archivos dañinos que el equipo reconoce.', 'Bug'],
      ['Filtrado web y de DNS', 'FortiGuard. Clasifica al momento los sitios que visita su personal y bloquea los peligrosos. DNS es el sistema que traduce el nombre de un sitio a su dirección.', 'Funnel'],
      ['Análisis de archivos sospechosos', 'FortiGuard. Abre archivos desconocidos en un ambiente aislado para ver si son dañinos. Según el paquete.', 'FlaskConical'],
      ['Soporte técnico del fabricante', 'FortiCare. Atención de los ingenieros de Fortinet, por web o por teléfono según el nivel.', 'Headset'],
      ['Actualizaciones del sistema', 'FortiCare. Versiones nuevas del sistema del equipo, con mejoras y correcciones de seguridad.', 'RefreshCw'],
      ['Reemplazo de equipos (RMA)', 'FortiCare. Autorización de devolución: el fabricante cambia el equipo con falla. En los niveles superiores envía el nuevo antes de recibir el dañado.', 'Repeat'],
    ],
    casos: [
      'Su suscripción está por vencer o ya venció.',
      'Compró un equipo Fortinet y no sabe qué servicios incluye.',
      'Una falla del firewall detendría su operación.',
      'Tiene varios equipos con fechas de renovación distintas.',
    ],
    specs: [
      ['Tipo', 'Suscripciones del fabricante para equipos y programas Fortinet'],
      ['FortiGuard', 'Inteligencia y actualizaciones de seguridad, por paquete o por servicio'],
      ['FortiCare', 'Soporte, versiones nuevas del sistema y reemplazo de equipos'],
      ['Niveles de FortiCare', 'Essential, en algunos equipos pequeños · Premium · Elite'],
      ['Se contrata', 'Por equipo y por plazo. El nivel puede ser distinto en cada equipo'],
      ['Al vencer', 'El equipo sigue encendido, pero deja de recibir protección nueva y algunas funciones se detienen'],
    ],
    faq: [
      ['¿Qué pasa si no renuevo?', 'El antivirus y la prevención de intrusiones siguen con lo último que descargaron. El filtrado web por categorías deja de funcionar y, con la configuración de fábrica, puede bloquear la navegación. Conviene renovar antes de la fecha.'],
      ['¿Necesito los dos?', 'Son complementarios: FortiGuard mantiene al día la protección y FortiCare cubre el soporte y el equipo. En un firewall normalmente se contratan juntos, en un paquete.'],
      ['¿El equipo no trae garantía?', 'Trae una garantía limitada del fabricante. El soporte técnico y un reemplazo más ágil dependen del contrato de FortiCare.'],
    ],
  },

  // ───── SentinelOne ─────
  // ───── fin de SentinelOne ─────

  // ───── HPE Aruba Networking ─────
  // ───── fin de HPE Aruba Networking ─────

  // ───── Nutanix ─────
  // ───── fin de Nutanix ─────

  // ───── Veeam ─────
  // ───── fin de Veeam ─────

];
export const modulePage = {
  back: (brand) => `Productos ${brand}`,
  para: 'Para qué sirve',
  ejemplo: 'Un ejemplo',
  beneficios: 'Qué gana su empresa',
  funciones: 'Qué hace',
  casos: '¿Le pasa esto?',
  specs: 'Ficha técnica',
  faq: 'Preguntas frecuentes',
  // Lista para marcar: `marcados` cuenta lo elegido y `mensaje` lo lleva escrito al formulario.
  casosLead: 'Marque lo que hoy pasa en su empresa.',
  marcados: (n, total) => `${n} de ${total} situaciones`,
  resultado: ['Marque una o más y las llevamos al formulario.', 'Cuéntenos y revisamos si le conviene.'],
  casosCta: 'Enviar lo que marqué',
  mensaje: (name) => `Me interesa ${name}. De la lista «¿Le pasa esto?», marqué:`,
  cierre: (name) => `¿${name} es lo que necesita?`,
  cierreTexto: 'Cuéntenos cómo trabaja hoy su empresa. Nuestros ingenieros revisan su caso y le proponen lo que le conviene.',
  cta: (name) => `Solicitar cotización de ${name}`,
  others: (brand) => `Otros productos ${brand}`,
};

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
