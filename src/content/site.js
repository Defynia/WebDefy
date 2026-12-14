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

// Menú: «Soluciones» despliega las páginas de marca; el resto son anclas del inicio.
export const nav = {
  soluciones: 'Soluciones',
  links: [
    ['Servicios', 'servicios'],
    ['Contacto', 'contacto'],
  ],
  cta: 'Solicitar diagnóstico',
  ctaShort: 'Diagnóstico', // en teléfono, donde no cabe el texto completo
  menu: 'Menú',
  theme: { dark: 'Cambiar a tema oscuro', light: 'Cambiar a tema claro' },
  home: 'Inicio',
};

// El titular nombra cuatro verbos; cada uno (`chapters.verbos[].dice`) enlaza al capítulo de su solución.
export const hero = {
  title: 'Protegemos, conectamos, modernizamos y respaldamos la tecnología de su empresa.',
  sub: 'Integramos ciberseguridad, redes, infraestructura y respaldo, desde el diagnóstico hasta el soporte.',
  primary: 'Solicitar diagnóstico',
  secondary: 'Ver soluciones',
  place: 'Integrador de tecnología para empresas',
  brands: 'Marcas que integramos',
};

// Entre el hero y los capítulos: el problema en palabras del visitante. Cada frase baja al capítulo de su primera marca
// (marcas: slugs de `products`) o, si no es de una marca, al servicio indicado (servicio: id de `services.items`).
export const needs = {
  title: '¿Qué necesita su empresa?',
  lead: 'Elija lo que más se parezca a su caso y vea cómo lo resolvemos.',
  items: [
    { frase: 'Quiero proteger mi empresa de ataques', marcas: ['fortinet', 'sentinelone'] },
    { frase: 'Necesito conectar mis oficinas y sucursales', marcas: ['aruba', 'fortinet'] },
    { frase: 'Mis servidores ya son viejos o caros de mantener', marcas: ['nutanix'] },
    { frase: 'No quiero perder mi información', marcas: ['veeam'] },
    { frase: 'No tengo un equipo de TI que se encargue', servicio: 'administrados' },
  ],
  // Los mismos datos de `why`, en corto.
  trust: ['Atención 24/7', 'Respuesta de hasta 30 minutos', 'Best Seller de Fortinet'],
};

// Capítulos del inicio: uno por solución (`products`, en su orden), con su nombre como título. Aquí solo va el verbo
// que agrupa a cada solución: rotula su capítulo, y en el titular («Protegemos, conectamos…») enlaza al capítulo de
// la primera marca de su lista.
export const chapters = {
  title: 'Soluciones',
  verbos: [
    { verbo: 'Proteger', dice: 'Protegemos', marcas: ['fortinet', 'sentinelone'] },
    { verbo: 'Conectar', dice: 'conectamos', marcas: ['aruba'] },
    { verbo: 'Modernizar', dice: 'modernizamos', marcas: ['nutanix'] },
    { verbo: 'Respaldar', dice: 'respaldamos', marcas: ['veeam'] },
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

export const services = {
  title: 'Servicios',
  lead: 'Administramos su tecnología día a día y le damos soporte cuando lo necesita.',
  cta: 'Solicitar información',
  items: [
    {
      id: 'administrados', icon: 'monitor',
      title: 'Servicios administrados de TI',
      text: 'Nos encargamos de la operación diaria de su tecnología, en dos niveles: Advance y +.',
      niveles: [
        { nombre: 'Advance', incluye: '', pendiente: true },
        { nombre: '+', incluye: '', pendiente: true },
      ],
    },
    {
      id: 'diagnostico', icon: 'search',
      title: 'Diagnóstico tecnológico',
      text: 'Un cuestionario y una entrevista para revisar un área o un panorama general. Usted recibe un resumen con hallazgos y recomendaciones.',
      note: 'No es una auditoría completa ni una prueba de penetración, y no incluye configurar ni corregir nada.',
    },
    { id: 'consultoria', icon: 'clipboard-list', title: 'Consultoría tecnológica', text: 'Un análisis a fondo con recomendaciones y un plan de trabajo.' },
    { id: 'implementacion', icon: 'layers', title: 'Diseño e implementación', text: 'Planeamos, instalamos, configuramos y probamos la solución.' },
    { id: 'soporte', icon: 'headset', title: 'Soporte técnico especializado', text: 'Prevención y atención de fallas y solicitudes.' },
    { id: 'mantenimiento', icon: 'wrench', title: 'Mantenimiento de infraestructura', text: 'Revisiones y actualizaciones programadas.' },
    {
      id: 'emergencias', icon: 'zap',
      title: 'Atención de emergencias 24/7',
      text: 'Respuesta a incidentes graves a cualquier hora.',
      condiciones: { valor: '', pendiente: true },
    },
  ],
};

export const brandsIntro = {
  also: 'También trabajamos con Microsoft, Lenovo, HPE y Object First.',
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
    { cifra: 'Best Seller', texto: 'Reconocimiento de Fortinet por nuestras implementaciones.', dato: { valor: '', pendiente: true } }, // valor: el año
    { cifra: '10 años', title: '10 años de experiencia', pendiente: true },
  ],
  nota: 'Otras empresas del sector nos subcontratan para sus implementaciones.',
  sectores: 'Trabajamos con empresas de manufactura, comercio, logística, servicios financieros, educación y gobierno, entre otras.',
};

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
  trademarks: 'Fortinet, FortiGate, SentinelOne, HPE Aruba Networking, Nutanix, Veeam, Microsoft, Lenovo, HPE y Object First son marcas de sus respectivos dueños.',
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
