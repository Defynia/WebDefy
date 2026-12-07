// Todo el texto del sitio vive aquí.
// Inicio: lenguaje para cualquier persona. Páginas de producto (/fortinet, /aruba…): la información técnica.

const nb = ' '; // espacio que no se corta entre número y unidad

export const contact = {
  // Formato internacional para el teléfono, p. ej. '+52 55 1234 5678'. Vacíos = no se muestran.
  email: '',
  phone: '',
  city: '',
  formEnabled: false, // true cuando contacto.php ya esté en el servidor
  turnstileSitekey: '',
};

export const hero = {
  tagline: 'Redes, seguridad y datos para tu empresa.',
  what: 'Diseñamos, instalamos y operamos la tecnología de tu empresa.',
  sectors: [
    ['Gobierno.', 'Servicios públicos que no se detienen.'],
    ['Finanzas.', 'La confianza de tus clientes, protegida.'],
    ['Industria y retail.', 'Plantas y tiendas siempre conectadas.'],
  ],
  productsLead: 'Con lo mejor de cada marca.',
};

export const products = [
  {
    slug: 'fortinet',
    brand: 'Fortinet',
    sequence: 'fortinet',
    steps: [[0.06, 0.241], [0.302, 0.482], [0.518, 0.678], [0.739, 0.94]],
    home: {
      title: 'Tu red, protegida.',
      sub: 'Un equipo que cuida todo lo que entra y sale de tu empresa.',
      captions: [
        ['Cabe en tu oficina.', 'Un solo equipo compacto protege la conexión de toda la empresa.'],
        ['Seguro sin ser lento.', 'Revisa cada conexión sin que el internet de tu equipo se sienta más lento.'],
        ['Detiene amenazas.', 'Bloquea virus, ataques y sitios peligrosos antes de que lleguen a tus computadoras.'],
        ['Lo operamos por ti.', 'Lo instalamos, lo mantenemos al día y lo vigilamos en cada sucursal.'],
      ],
    },
    tech: {
      title: 'FortiGate',
      sub: 'Seguridad con chip propio.',
      description: 'FortiGate de Fortinet: firewall de 1U con procesadores NP7 y CP9, instalado y operado por defynia.',
      captions: [
        ['Hecho para tu rack.', `Un equipo de 1U con 18 puertos RJ45, 8 SFP y 8 SFP+ de 10${nb}Gb.`],
        ['El NP7.', 'Un procesador de red diseñado por Fortinet. Acelera el firewall y la VPN en hardware, así que proteger tu red no la hace más lenta.'],
        ['9× más rendimiento de firewall.*', 'Además, 7× en VPN IPsec y 4× en inspección de tráfico cifrado. El CP9 se encarga de revisar el contenido.'],
        ['Lo operamos por ti.', 'Instalación, políticas, actualizaciones y monitoreo continuo de cada sede.'],
      ],
      note: '*Según Fortinet (Security Compute Rating): promedio de la gama media FortiGate frente a equipos de precio similar.',
      layers: [],
    },
    specs: [
      ['Formato', '1U para rack'],
      ['Puertos', `18 RJ45 · 8 SFP · 8 SFP+ de 10${nb}Gb`],
      ['Procesador de red', 'NP7: firewall y VPN acelerados en hardware'],
      ['Procesador de contenido', 'CP9: inspección de contenido'],
      ['Rendimiento*', '9× firewall · 7× VPN IPsec · 4× inspección de tráfico cifrado'],
      ['Servicio defynia', 'Instalación, políticas, actualizaciones y monitoreo continuo'],
    ],
  },
  {
    slug: 'aruba',
    brand: 'HPE Aruba Networking',
    short: 'Aruba',
    sequence: 'aruba',
    steps: [[0.08, 0.302], [0.382, 0.578], [0.618, 0.759], [0.799, 0.96]],
    home: {
      title: 'Wi-Fi que no falla.',
      sub: 'Internet inalámbrico y cableado para toda tu empresa, administrado desde un solo lugar.',
      captions: [
        ['Señal en cada rincón.', 'Wi-Fi estable para muchas personas al mismo tiempo, de la recepción a la bodega.'],
        ['Todo conectado.', 'Los mismos equipos dan red y energía a tus cámaras, teléfonos y antenas de Wi-Fi.'],
        ['Solo entra quien debe.', 'Cada persona y cada equipo se identifica antes de conectarse. Los visitantes van aparte.'],
        ['Fallas resueltas antes de que las notes.', 'El sistema detecta problemas y nos dice cómo corregirlos.'],
      ],
    },
    tech: {
      title: 'HPE Aruba Networking',
      sub: 'Wi-Fi, switches y acceso. Desde una sola consola.',
      description: 'HPE Aruba Networking: access points Wi-Fi 7 serie 730, switches CX, ClearPass y Aruba Central, operados por defynia.',
      captions: [
        ['Wi-Fi 7.', `Access points de la serie 730 con tres radios (2.4, 5 y 6${nb}GHz) y hasta 9.3${nb}Gbps combinados.*`],
        ['Switch CX.', 'Se apilan hasta 10 equipos y alimentan por PoE a access points, cámaras y teléfonos.'],
        ['Zero Trust.', 'ClearPass identifica a cada usuario y dispositivo antes de dejarlo entrar a la red.'],
        ['AIOps.', 'Aruba Central detecta anomalías y te dice cómo corregirlas antes de que las notes.'],
      ],
      note: '*Dato de HPE Aruba Networking para la serie 730.',
      layers: ['clearpass', 'central'],
    },
    specs: [
      ['Access points', `Serie 730, Wi-Fi 7, tres radios (2.4, 5 y 6${nb}GHz)`],
      ['Velocidad', `Hasta 9.3${nb}Gbps combinados*`],
      ['Switches', 'CX, apilables hasta 10 equipos, con PoE'],
      ['Control de acceso', 'ClearPass: política por usuario y dispositivo (Zero Trust)'],
      ['Gestión', 'Aruba Central con AIOps'],
    ],
  },
  {
    slug: 'nutanix',
    brand: 'Nutanix',
    sequence: 'nutanix',
    steps: [[0.06, 0.241], [0.281, 0.462], [0.503, 0.658], [0.698, 0.92]],
    home: {
      title: 'Tus sistemas, en un solo equipo.',
      sub: 'Servidores y almacenamiento juntos, más fáciles de operar y de hacer crecer.',
      captions: [
        ['Menos equipos, menos complicaciones.', 'Lo que antes ocupaba varios equipos ahora cabe en uno solo.'],
        ['Todo el espacio trabaja junto.', 'Tu información se guarda entre todas las piezas, sin un almacenamiento aparte.'],
        ['Crece cuando lo necesites.', 'Si tu empresa crece, agregamos otra pieza sin rehacer lo que ya funciona.'],
        ['Fácil de administrar.', 'Todo se controla desde una sola pantalla.'],
      ],
    },
    tech: {
      title: 'Nutanix',
      sub: 'Servidores, almacenamiento y red. En un solo equipo.',
      description: 'Nutanix: infraestructura hiperconvergente de 2U con 4 nodos, almacenamiento distribuido y administración con Prism.',
      captions: [
        ['Todo en un chasis.', 'La hiperconvergencia junta cómputo, almacenamiento y red en un equipo de 2U con 4 nodos.'],
        ['Almacenamiento distribuido.', 'Los discos de todos los nodos trabajan como uno solo, sin un arreglo de almacenamiento aparte.'],
        ['Crece nodo por nodo.', 'Cada nodo trae sus procesadores y su memoria. Para crecer, agregas otro.'],
        ['Una sola consola.', 'La red viene integrada en cada nodo y Prism administra todo desde un solo lugar.'],
      ],
      note: '',
      layers: ['prism'],
    },
    specs: [
      ['Formato', '2U con 4 nodos'],
      ['Arquitectura', 'Hiperconvergente: cómputo, almacenamiento y red'],
      ['Almacenamiento', 'Distribuido entre los nodos, sin arreglo externo'],
      ['Crecimiento', 'Nodo por nodo (procesadores y memoria en cada uno)'],
      ['Gestión', 'Prism'],
    ],
  },
  {
    slug: 'veeam',
    brand: 'Veeam',
    diagram: true,
    steps: [[0.06, 0.26], [0.3, 0.48], [0.52, 0.68], [0.72, 0.94]],
    home: {
      title: 'Tus datos siempre se pueden recuperar.',
      sub: 'Copias de seguridad automáticas, guardadas en varios lugares.',
      captions: [
        ['Copias automáticas.', 'Tus servidores y tu correo se respaldan solos, sin detener el trabajo.'],
        ['Una copia lejos de la oficina.', 'Si pasa algo en el edificio, tu información sigue a salvo.'],
        ['Nadie la puede borrar.', 'Ni siquiera un virus que secuestra datos puede alterar tus respaldos.'],
        ['Probamos que funcionen.', 'Revisamos que cada copia se pueda recuperar el día que la necesites.'],
      ],
    },
    tech: {
      title: 'Veeam',
      sub: 'Tus datos siempre se pueden recuperar.',
      description: 'Veeam: respaldo de servidores y Microsoft 365, réplica fuera del sitio y copias inmutables con la regla 3-2-1-1-0.',
      captions: [
        ['Respalda.', 'Copias automáticas de tus servidores y de Microsoft 365, sin detener la operación.'],
        ['Replica.', 'Una copia viaja fuera del sitio. Si pierdes el edificio, no pierdes tus datos.'],
        ['Inmutable.', 'Nadie, ni siquiera un ransomware, puede alterar o borrar tus respaldos.'],
        ['Recupera.', 'Probamos cada restauración. 3 copias, 2 medios, 1 fuera del sitio, 1 inmutable y 0 errores.'],
      ],
      note: 'Representación conceptual de la regla 3-2-1-1-0 de Veeam.',
      layers: [],
    },
    specs: [
      ['Qué respalda', 'Servidores y Microsoft 365'],
      ['Réplica', 'Copia fuera del sitio'],
      ['Protección', 'Copias inmutables (resistentes a ransomware)'],
      ['Regla', '3-2-1-1-0: 3 copias, 2 medios, 1 fuera del sitio, 1 inmutable, 0 errores'],
      ['Servicio defynia', 'Operación de respaldos y pruebas de restauración'],
    ],
  },
];

export const extras = {
  title: 'Y cada equipo, protegido.',
  tiles: [
    { icon: 'pulse', title: 'SentinelOne', lead: 'Protección inteligente en cada computadora y servidor.', text: 'Si un equipo se infecta, lo aísla y deshace el daño. Nuestro equipo revisa cada alerta.' },
    { icon: 'scan', title: 'Revisión de riesgos', lead: 'Sabes qué corregir primero.', text: 'Revisamos tu red por dentro y por fuera, te decimos qué es más urgente y te acompañamos hasta resolverlo.' },
  ],
};

export const services = {
  title: 'Nos encargamos de todo.',
  lead: 'Un solo equipo diseña, instala y opera tu tecnología.',
  tiles: [
    ['Red y seguridad', 'Cuidamos la conexión de cada sucursal y te avisamos antes de que alguien note un problema.'],
    ['Wi-Fi y servidores', 'Instalamos y operamos tu red inalámbrica y tus servidores desde un solo lugar.'],
    ['Atención a incidentes', 'Revisamos cada alerta, contenemos el problema y te entregamos un reporte.'],
    ['Respaldos', 'Operamos tus copias y probamos que funcionen el día que las necesites.'],
    ['Revisión de riesgos', 'Te decimos qué corregir primero y damos seguimiento con tu equipo.'],
  ],
  accent: ['Diagnóstico sin costo', 'Revisamos tu red, tus equipos y tus respaldos, y te entregamos un plan priorizado.'],
};

export const process = {
  title: 'Así trabajamos.',
  steps: [
    ['Evaluamos.', 'Revisamos tu red, tus equipos, tus respaldos y lo que está expuesto.'],
    ['Diseñamos.', 'Elegimos la combinación de marcas que necesita tu operación. Ni más, ni menos.'],
    ['Implementamos.', 'Por fases, en horarios acordados y sin detener tu operación.'],
    ['Operamos.', 'Vigilancia, atención a incidentes y mejoras continuas, con reportes claros.'],
  ],
};

export const why = {
  title: 'Todo en un solo lugar.',
  tiles: [
    ['Una sola operación.', 'Red, Wi-Fi, servidores, equipos y respaldos, con un solo responsable y un solo reporte.', true],
    ['Partimos de lo que ya tienes.', 'Integramos, reemplazamos o complementamos solo lo necesario.'],
    ['Servidores en México.', 'Tu información se almacena en servidores en México.'],
    ['Soporte en español.', 'Un equipo que conoce tu operación y te atiende en tu idioma.', true],
  ],
};

export const trademarks = 'Fortinet, FortiGate, HPE Aruba Networking, Nutanix, Veeam y SentinelOne son marcas de sus respectivos dueños.';
