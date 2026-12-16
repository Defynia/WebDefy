// Todo el texto del sitio vive aquí. Se trata de «usted» al visitante.
// Inicio: lenguaje para cualquier persona. Páginas de marca (/fortinet, /sentinelone…): lo técnico.
//
// Regla de pendientes (docs/seguimiento/PENDIENTES.md): un dato con `pendiente: true` no se muestra.
// Para confirmarlo, se llena el valor y se quita la marca. Nada más.
export const visible = (d) => Boolean(d) && !d.pendiente;

export const seo = {
  home: {
    title: 'DEFYNIA: integrador de tecnología para empresas',
    description: 'DEFYNIA integra ciberseguridad, redes, infraestructura y respaldo para su empresa, desde el diagnóstico hasta el soporte. Fortinet, SentinelOne, HPE Aruba Networking, Nutanix y Veeam.',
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
    { ciudad: 'Zapopan, Jalisco', telefono: { valor: '', pendiente: true } },
    { ciudad: 'Ciudad de México', telefono: { valor: '', pendiente: true } },
  ],
  whatsapp: { valor: '', pendiente: true },
  horario: { valor: '', pendiente: true },
  redes: [
    { nombre: 'Facebook', url: '', pendiente: true },
    { nombre: 'Instagram', url: '', pendiente: true },
  ],
  // Bloque aparte del contacto comercial.
  emergencias: { titulo: 'Emergencias 24/7', texto: 'Para incidentes graves, a cualquier hora:', valor: '', pendiente: true },
  turnstileSitekey: '',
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
    ['Casos de éxito', '#casos', 'Proyectos y resultados'],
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
};

// Quiénes somos, en el inicio (justo después del hero) y en /nosotros. Datos del portafolio de la empresa.
// La experiencia es del equipo, no de la empresa: la marca DEFYNIA es reciente.
export const about = {
  title: 'Quiénes somos',
  text: 'Somos un integrador de tecnología fundado en Guadalajara. Ayudamos a empresas medianas y grandes a proteger, conectar y respaldar su operación: desde el diagnóstico hasta el soporte de todos los días.',
  more: 'Conocer a DEFYNIA',
  cifras: [
    ['+10 años', 'de experiencia de nuestro equipo de ingeniería'],
    ['+10 estados', 'con proyectos, en el centro y occidente del país'],
    ['+8 sectores', 'atendidos, de gobierno y manufactura a salud y transporte'],
    ['24/7', 'mesa de servicio, con respuesta de hasta 30 minutos'],
  ],
};

// Las soluciones, por necesidad y sin tecnicismos. Cada una tiene su página (/ciberseguridad, /redes…) con las
// animaciones de las marcas que la resuelven (marcas: slugs de `products`). Lo técnico sigue en la página de cada marca.
// frase: la necesidad en palabras del visitante. corto: una línea para el menú. hace: qué hacemos, en lenguaje llano.
export const solutionsIntro = {
  title: '¿Qué necesita su empresa?',
  lead: 'Elija lo que más se parezca a su caso. Le explicamos qué hacemos, sin tecnicismos.',
  servicio: { frase: 'No tengo un equipo de TI que se encargue', con: 'Servicios administrados y mesa de servicio' },
  // En la página de cada solución:
  sintomas: '¿Le pasa algo de esto?',
  hace: 'Qué hacemos',
  como: 'Así funciona',
  comoLead: 'Las marcas con las que lo resolvemos, paso a paso.',
  marcas: 'Con qué marcas',
  cta: 'Solicitar asesoría',
  otras: 'Otras soluciones',
};
export const solutions = [
  {
    slug: 'ciberseguridad',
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
    slug: 'redes',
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
    slug: 'infraestructura',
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
    slug: 'respaldo',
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
  lead: 'Administramos su tecnología día a día y le damos soporte cuando lo necesita.',
  cta: 'Solicitar información',
  // Resumen del inicio: el servicio que más piden.
  home: {
    title: 'Su equipo de TI, sin tener que contratarlo',
    text: 'Nuestra mesa de servicio atiende sus fallas y solicitudes en horario de oficina o las 24 horas, con ingenieros certificados y tiempos de respuesta por contrato.',
    more: 'Ver todos los servicios',
  },
  grupos: { operacion: 'Soporte y operación', proyectos: 'Consultoría y proyectos' },
  items: [
    {
      id: 'administrados', icon: 'monitor', grupo: 'operacion',
      title: 'Servicios administrados de TI',
      text: 'Nos encargamos de la operación diaria de su tecnología, en dos niveles: Advance y +.',
      niveles: [
        { nombre: 'Advance', incluye: '', pendiente: true },
        { nombre: '+', incluye: '', pendiente: true },
      ],
    },
    {
      id: 'diagnostico', icon: 'search', grupo: 'proyectos',
      title: 'Diagnóstico tecnológico',
      text: 'Un cuestionario y una entrevista para revisar un área o un panorama general. Usted recibe un resumen con hallazgos y recomendaciones.',
      note: 'No es una auditoría completa ni una prueba de penetración, y no incluye configurar ni corregir nada.',
    },
    { id: 'auditoria', icon: 'shield-check', grupo: 'proyectos', title: 'Auditoría de seguridad e infraestructura', text: 'Revisamos a fondo su red, sus equipos y su seguridad, y le entregamos una hoja de ruta con lo que conviene mejorar primero. Incluye, si usted lo pide, pruebas de ataque controladas.' },
    { id: 'consultoria', icon: 'clipboard-list', grupo: 'proyectos', title: 'Consultoría tecnológica', text: 'Un análisis a fondo con recomendaciones y un plan de trabajo alineado a los objetivos de su empresa.' },
    { id: 'implementacion', icon: 'layers', grupo: 'proyectos', title: 'Diseño e implementación', text: 'Calculamos la capacidad que necesita, y planeamos, instalamos, configuramos y probamos la solución.' },
    { id: 'soporte', icon: 'headset', grupo: 'operacion', title: 'Mesa de servicio 8x5 y 24x7', text: 'Atención de fallas y solicitudes con ingenieros certificados, en horario de oficina o las 24 horas, con tiempos de respuesta por contrato.' },
    { id: 'mantenimiento', icon: 'wrench', grupo: 'operacion', title: 'Mantenimiento de infraestructura', text: 'Revisiones y actualizaciones programadas.' },
    {
      id: 'emergencias', icon: 'zap', grupo: 'operacion',
      title: 'Atención de emergencias 24/7',
      text: 'Respuesta a incidentes graves, como un ataque o la caída de un sistema, a cualquier hora.',
      condiciones: { valor: '', pendiente: true },
    },
  ],
};

export const brandsIntro = {
  also: 'También trabajamos con HPE Juniper Networking, HPE, Lenovo, Microsoft y Object First.',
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
      ['Singularity Identity', 'Detecta el uso indebido de cuentas y contraseñas. Aplica a empresas con Active Directory.'],
      ['Singularity Cloud', 'Revisa la configuración de su nube, le indica qué corregir y muestra su avance hacia normas como ISO 27001.'],
      ['Singularity Data Lake', 'Concentra y analiza los datos de seguridad de varias fuentes.'],
      ['Purple AI', 'Asistente que explica en minutos qué pasó en un incidente, sin que la información salga de su consola.'],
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
      ['Cuentas', 'Singularity Identity, para empresas con Active Directory'],
      ['Consola', 'La administra usted, o DEFYNIA como servicio'],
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
      ['Switches', 'CX, apilables y con PoE'],
      ['Control de acceso', 'ClearPass: política por usuario y dispositivo (Zero Trust)'],
      ['Gestión', 'Aruba Central con AIOps'],
      ['Oficinas pequeñas', 'HPE Networking Instant On'],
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
      ['Veeam Data Platform', 'Todos sus ambientes y Microsoft 365 en una sola plataforma.'],
      ['Veeam Agent', 'Respalda laptops y equipos físicos, incluso los que se conectan de forma remota.'],
      ['Respaldo en la nube como servicio', 'Una copia fuera de sus instalaciones sin montar otro centro de datos.'],
      ['Object First (Ootbi)', 'Almacenamiento donde los respaldos no se pueden modificar ni borrar.'],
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
  cta: (brand) => `Solicitar asesoría sobre ${brand}`,
  others: 'Otras marcas',
};

export const why = {
  title: 'Por qué DEFYNIA',
  // cifra: el dato en grande; texto: lo que significa. dato: complemento que se muestra solo cuando se confirma.
  items: [
    { cifra: '24/7', texto: 'Atención los 365 días, con tiempos de respuesta acordados por contrato (SLA).' },
    { cifra: '30 min', texto: 'Tiempo de respuesta de hasta 30 minutos.' },
  ],
  nota: 'Otras empresas del sector nos subcontratan para sus implementaciones.',
  sectores: 'Trabajamos con empresas de manufactura, comercio, logística, servicios financieros, educación y gobierno, entre otras.',
};

// Inicio y /nosotros. Los datos entre corchetes son relleno del mockup: se cambian cuando lleguen las respuestas.
export const sectors = {
  title: 'Sectores que atendemos',
  items: ['Gobierno', 'Manufactura', 'Servicios financieros', 'Salud', 'Seguridad pública y privada', 'Transporte y logística', 'Comercio', 'Educación'],
  marcas: 'Fabricantes que nos respaldan',
  marcasLead: 'Somos partners de los fabricantes que integramos: nos dan respaldo técnico y precios para proyectos de cualquier tamaño.',
};
export const cases = {
  title: 'Casos de éxito',
  lead: 'Lo que han logrado empresas como la suya.',
  items: [
    { sector: '[Sector]', titulo: '[Caso 1: el problema del cliente, en una frase]', texto: '[Qué hicimos y con qué solución.]', cifra: '[Resultado medible]' },
    { sector: '[Sector]', titulo: '[Caso 2: el problema del cliente, en una frase]', texto: '[Qué hicimos y con qué solución.]', cifra: '[Resultado medible]' },
  ],
};

// /nosotros
export const aboutPage = {
  title: 'Nosotros',
  description: 'DEFYNIA es un integrador de tecnología fundado en Guadalajara, con proyectos en más de 10 estados: ciberseguridad, redes, infraestructura, respaldo y soporte 24/7.',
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
  cta: 'Cotizar',
  guia: '¿No sabe cuál elegir? Lea la guía',
  items: [
    { slug: 'fortigate-40f', nombre: 'FortiGate 40F', para: 'Oficinas pequeñas y sucursales', texto: 'Para una sucursal o una oficina con pocas personas que necesita navegar segura y conectarse con la oficina central.', usuarios: '[Hasta XX usuarios, por confirmar]' },
    { slug: 'fortigate-60f', nombre: 'FortiGate 60F', destacado: true, para: 'Oficinas medianas', texto: 'El punto de partida más común: una oficina que necesita protección completa, conectar sucursales y dar acceso a personal remoto.', usuarios: '[Hasta XX usuarios, por confirmar]' },
    { slug: 'fortigate-100f', nombre: 'FortiGate 100F', para: 'Oficinas centrales', texto: 'Para la oficina que concentra la conexión de varias sucursales y necesita más capacidad de revisión.', usuarios: '[Hasta XX usuarios, por confirmar]' },
    { slug: 'fortigate-200f', nombre: 'FortiGate 200F', para: 'Corporativos y centros de datos', texto: 'Para corporativos con mucho tráfico, varias redes internas y la necesidad de revisar todo lo que entra y sale.', usuarios: '[Hasta XX usuarios, por confirmar]' },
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
  description: 'Autoevaluación gratuita de 2 minutos: protección, red, respaldo y soporte de su empresa. Resultado inmediato y sin registro.',
  start: 'Empezar la evaluación',
  minutos: '2 minutos · sin registro',
  revision: '[Preguntas y calificación de ejemplo, por validar con ingeniería]',
  respuestas: { si: 'Sí', no: 'No', nose: 'No sé' },
  submit: 'Ver mi resultado',
  faltan: 'Faltan preguntas por contestar.',
  resultado: 'Su resultado',
  de: 'de',
  cubiertos: 'puntos cubiertos',
  niveles: { bien: 'Bien cubierto', mejorar: 'Puede mejorar', atencion: 'Requiere atención' },
  revisar: 'Lo que conviene revisar',
  todoBien: 'Todo lo que preguntamos está cubierto. Una revisión periódica ayuda a que siga así.',
  ver: 'Ver cómo se resuelve',
  cta: 'Revisar esto con un ingeniero',
  ctaLead: 'Le enviamos su resultado junto con la solicitud, para que la llamada empiece por lo importante.',
  repetir: 'Contestar de nuevo',
  mensaje: 'Hice la autoevaluación del sitio. Puntos a revisar:',
  areas: {
    proteccion: { nombre: 'Protección', ir: 'ciberseguridad/' },
    red: { nombre: 'Red e internet', ir: 'redes/' },
    respaldo: { nombre: 'Respaldo', ir: 'respaldo/' },
    soporte: { nombre: 'Soporte', ir: 'servicios/#servicio-administrados' },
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
export const guidesPage = {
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
  offices: 'Oficinas',
  phone: 'Teléfono',
  whatsapp: 'WhatsApp',
  hours: 'Horario',
  social: 'Redes',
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
    context: 'Su solicitud',
    change: 'Cambiar',
    optional: '(opcional)',
    choose: 'Seleccione…',
    servicesGroup: 'Servicios',
    solutionsGroup: 'Soluciones',
    brandsGroup: 'Marcas',
    other: 'Aún no lo sé',
  },
  placeholders: {
    nombre: 'Ana López…',
    empresa: 'Nombre de su empresa…',
    correo: 'nombre@empresa.com…',
    telefono: '33 1234 5678…',
    mensaje: 'Cuéntenos qué le gustaría resolver…',
  },
  privacy: ['He leído y acepto el ', 'Aviso de privacidad', '.'],
  submit: 'Solicitar asesoría',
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
  trademarks: 'Fortinet, FortiGate, SentinelOne, HPE Aruba Networking, HPE Juniper Networking, Nutanix, Veeam, Microsoft, Lenovo, HPE y Object First son marcas de sus respectivos dueños.',
};

// Aviso de privacidad. Los datos con `pendiente: true` no se publican (no se inventan); su frase se omite.
export const privacy = {
  title: 'Aviso de privacidad',
  updatedLabel: 'Última actualización:',
  updated: { valor: '', pendiente: true },
  razonSocial: { valor: '', pendiente: true },
  domicilio: { valor: '', pendiente: true },
  correoArco: { valor: '', pendiente: true },
  hosting: { valor: '', pendiente: true },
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
        ['Proveedor de hospedaje y correo:', 'recibe el formulario y nos entrega el mensaje.'], // + nombre cuando privacy.hosting se confirme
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
