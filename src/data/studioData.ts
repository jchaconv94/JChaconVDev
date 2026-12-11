export type CharacterPose = 'idle' | 'coding' | 'hardware';

export type StationEffect = 'none' | 'coding' | 'hardware' | 'server' | 'automation' | 'mobile';

export type ModalTab = 'servicios' | 'portafolio' | 'stack' | 'sobre' | 'contacto';

export interface ServiceItem {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  tagline: string;
  desc: string;
  roiBadge: string;
  responseTime: string;
  accentColor: string;
  pose: CharacterPose;
  effect: StationEffect;
  dockSide: 'left' | 'right';
  cameraFocus: string;
  speechBubble: string;
  deliverables: string[];
  techs: string[];
  whatsappMsg: string;
  /** Optional interactive hotspot directly inside the 16:9 room */
  roomPin?: {
    x: string;
    y: string;
    zoneLeft: string;
    zoneTop: string;
    zoneW: string;
    zoneH: string;
  };
}

export interface PortfolioCase {
  id: string;
  tag: string;
  title: string;
  impact: string;
  desc: string;
  techs: string[];
  linkedServiceId: string;
}

export const CONTACT_INFO = {
  whatsappNumber: '51956606972',
  whatsappShort: '956 606 972',
  whatsappDisplay: '+51 956 606 972',
  email: 'jchaconvillacis@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jordan-chac%C3%B3n-villac%C3%ADs-0150b63b3/',
  youtube: 'https://www.youtube.com/@Jchaconvillacis',
  tiktok: 'https://tiktok.com/@jordanduk',
  facebook: 'https://facebook.com/owoweb',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const msg =
    customMessage ||
    'Hola Ing. Jordan, visité tu estudio interactivo 16-bit y quiero cotizar un proyecto o servicio tecnológico.';
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export function buildMailtoUrl(subject?: string, body?: string): string {
  const s = subject || 'Consulta de Proyecto Tecnológico — Jordan Chacón';
  const b =
    body ||
    'Hola Ing. Jordan,\n\nVisité tu estudio interactivo 16-bit y me gustaría cotizar el siguiente servicio:\n\n';
  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`;
}

export const ALL_SERVICES: ServiceItem[] = [
  {
    id: 'software',
    code: '01',
    shortLabel: 'SOFTWARE',
    title: 'Desarrollo de Software a Medida',
    tagline: 'Sistemas web y plataformas diseñadas 100% para hacer crecer tu negocio',
    desc: 'Diseño y desarrollo sistemas administrativos, control de inventarios, ventas, facturación, portales de clientes y plataformas web a medida para elevar tu productividad.',
    roiBadge: '+Control y Ventas',
    responseTime: 'Cotización < 1h',
    accentColor: '#22d3ee',
    pose: 'coding',
    effect: 'coding',
    dockSide: 'left',
    cameraFocus: 'scale(1.04) translate(-1%, -1%)',
    speechBubble: '¡Programando tu sistema a medida!',
    deliverables: [
      'Sistemas web administrativos, CRMs e inventarios a medida',
      'Bases de datos rápidas, seguras y listas para escalar',
      'Despliegue en la nube + capacitación para tu equipo',
    ],
    techs: ['React', 'TypeScript', 'Node.js', 'Python', 'PHP', 'MySQL', 'Firebase'],
    whatsappMsg:
      'Hola Ing. Jordan, toqué la estación de *Desarrollo de Software a Medida* en tu estudio 16-bit y quiero cotizar un sistema para mi negocio.',
    roomPin: {
      x: '61%',
      y: '58%',
      zoneLeft: '47%',
      zoneTop: '57%',
      zoneW: '25%',
      zoneH: '31%',
    },
  },
  {
    id: 'moviles',
    code: '02',
    shortLabel: 'APPS MÓVILES',
    title: 'Aplicaciones Móviles & PWAs',
    tagline: 'Lleva tu negocio al bolsillo de tus clientes o equipo de campo',
    desc: 'Creo aplicaciones móviles ágiles para Android, iOS, PWAs instalables y apps empresariales en AppSheet conectadas a tus datos en tiempo real.',
    roiBadge: 'Android / iOS / AppSheet',
    responseTime: 'Prototipo Rápido',
    accentColor: '#a78bfa',
    pose: 'coding',
    effect: 'mobile',
    dockSide: 'left',
    cameraFocus: 'scale(1.06) translate(-3%, -2%)',
    speechBubble: '¡Compilando tu app móvil!',
    deliverables: [
      'Apps móviles para pedidos, catálogos, reservas y seguimiento',
      'Apps internas en AppSheet para inventario, ventas y personal en campo',
      'Sincronización en tiempo real con Firebase y paneles web',
    ],
    techs: ['AppSheet', 'React', 'PWA', 'Firebase', 'TypeScript', 'REST APIs'],
    whatsappMsg:
      'Hola Ing. Jordan, me interesa cotizar una *Aplicación Móvil* para mi negocio.',
    roomPin: {
      x: '86%',
      y: '68%',
      zoneLeft: '81%',
      zoneTop: '66%',
      zoneW: '11%',
      zoneH: '14%',
    },
  },
  {
    id: 'automatizacion',
    code: '03',
    shortLabel: 'AUTOMATIZACIÓN',
    title: 'Automatización y Soluciones Digitales',
    tagline: 'Bots 24/7 y flujos automáticos que ahorran decenas de horas semanales',
    desc: 'Conecto WhatsApp, Google Workspace, correos, hojas de cálculo y sistemas mediante bots y workflows inteligentes que eliminan el trabajo repetitivo sin errores.',
    roiBadge: 'Ahorra +15h/semana',
    responseTime: 'Entrega Ágil',
    accentColor: '#ff9f38',
    pose: 'coding',
    effect: 'automation',
    dockSide: 'left',
    cameraFocus: 'scale(1.06) translate(-3.5%, 1%)',
    speechBubble: '¡Activando bots y flujos en n8n!',
    deliverables: [
      'Bots de atención al cliente, cotización y seguimiento por WhatsApp',
      'Automatizaciones en n8n, Google AppScript y webhooks empresariales',
      'Reportes automáticos, alertas en tiempo real e integración de APIs',
    ],
    techs: ['n8n', 'AppScript', 'AppSheet', 'Bots WhatsApp', 'Python', 'APIs'],
    whatsappMsg:
      'Hola Ing. Jordan, quiero *Automatizar procesos o crear Bots* para ahorrar tiempo en mi empresa.',
    roomPin: {
      x: '85%',
      y: '39%',
      zoneLeft: '72%',
      zoneTop: '17%',
      zoneW: '26%',
      zoneH: '46%',
    },
  },
  {
    id: 'soporte',
    code: '04',
    shortLabel: 'SOPORTE TI',
    title: 'Soporte Técnico Informático',
    tagline: 'Tus equipos, redes e impresoras operando al 100% sin paradas',
    desc: 'Mantenimiento preventivo y correctivo, instalación, optimización y solución rápida de fallas en computadoras, laptops, impresoras, software y redes.',
    roiBadge: 'Cero Tiempos Muertos',
    responseTime: 'Atención Inmediata',
    accentColor: '#4ade80',
    pose: 'hardware',
    effect: 'hardware',
    dockSide: 'right',
    cameraFocus: 'scale(1.05) translate(2.5%, 0%)',
    speechBubble: '¡Revisando hardware y diagnóstico!',
    deliverables: [
      'Diagnóstico, reparación y aceleración de PCs y Laptops',
      'Instalación de sistemas Windows/Linux, licencias y software empresarial',
      'Soporte remoto inmediato o planes de mantenimiento mensual TI',
    ],
    techs: ['Hardware', 'Windows', 'Linux', 'Redes LAN/WiFi', 'Mantenimiento'],
    whatsappMsg:
      'Hola Ing. Jordan, necesito *Soporte Técnico Informático* para mis equipos o empresa.',
    roomPin: {
      x: '24%',
      y: '46%',
      zoneLeft: '14%',
      zoneTop: '43%',
      zoneW: '19%',
      zoneH: '33%',
    },
  },
  {
    id: 'seguridad',
    code: '05',
    shortLabel: 'SEGURIDAD',
    title: 'Consultoría Tecnológica y Seguridad Informática',
    tagline: 'Protege los datos críticos de tu empresa contra pérdidas y ataques',
    desc: 'Asesoría experta para optimizar tu arquitectura TI e implementar buenas prácticas de seguridad, respaldos automáticos, firewalls y protección continua.',
    roiBadge: 'Datos 100% Blindados',
    responseTime: 'Auditoría Preventiva',
    accentColor: '#fb7185',
    pose: 'hardware',
    effect: 'server',
    dockSide: 'right',
    cameraFocus: 'scale(1.07) translate(4%, -1%)',
    speechBubble: '¡Auditando el servidor y backups!',
    deliverables: [
      'Copias de seguridad automáticas locales y en la nube anti-pérdidas',
      'Configuración de Firewalls, VPNs, antivirus corporativo y accesos',
      'Auditoría de vulnerabilidades y consultoría estratégica tecnológica',
    ],
    techs: ['Auditoría TI', 'Backups', 'Firewalls', 'Antivirus', 'Linux Security'],
    whatsappMsg:
      'Hola Ing. Jordan, busco *Consultoría Tecnológica / Seguridad Informática y Backups* para proteger mi negocio.',
    roomPin: {
      x: '8%',
      y: '33%',
      zoneLeft: '1%',
      zoneTop: '31%',
      zoneW: '13%',
      zoneH: '64%',
    },
  },
  {
    id: 'web',
    code: '06',
    shortLabel: 'PÁGINAS WEB',
    title: 'Diseño Web, Landing Pages & Tiendas Online',
    tagline: 'Sitios rápidos, memorables y optimizados para convertir visitas en clientes',
    desc: 'Creo páginas web corporativas, landing pages de alta conversión, catálogos digitales y tiendas online conectadas directamente a tu WhatsApp.',
    roiBadge: 'Enfoque 100% Ventas',
    responseTime: 'Entrega Rápida',
    accentColor: '#38bdf8',
    pose: 'coding',
    effect: 'coding',
    dockSide: 'left',
    cameraFocus: 'scale(1.04) translate(-1%, -1%)',
    speechBubble: '¡Diseñando una web que vende!',
    deliverables: [
      'Landing pages comerciales rápidas y 100% adaptadas a celular',
      'Integración directa con WhatsApp, formularios y métricas en vivo',
      'Optimización SEO para posicionarte en Google',
    ],
    techs: ['React', 'Vite', 'TypeScript', 'SEO', 'Firebase', 'NGINX'],
    whatsappMsg:
      'Hola Ing. Jordan, quiero cotizar una *Página Web / Landing Page* profesional que venda para mi negocio.',
  },
  {
    id: 'cloud',
    code: '07',
    shortLabel: 'SERVIDORES & CLOUD',
    title: 'Redes, Servidores Linux & Cloud',
    tagline: 'Infraestructura estable, rápida y lista para operar 24/7',
    desc: 'Implemento, migro y administro servidores Linux, contenedores Docker, proxies NGINX, bases de datos y redes corporativas de alto rendimiento.',
    roiBadge: 'Disponibilidad 99.9%',
    responseTime: 'Soporte Experto',
    accentColor: '#f59e0b',
    pose: 'hardware',
    effect: 'server',
    dockSide: 'right',
    cameraFocus: 'scale(1.07) translate(4%, -1%)',
    speechBubble: '¡Revisando servidores y Docker!',
    deliverables: [
      'Despliegue de servidores VPS/Cloud con Docker y NGINX + SSL',
      'Monitoreo, optimización de rendimiento y migraciones sin caídas',
      'Diseño y ordenamiento de redes empresariales',
    ],
    techs: ['Linux', 'Docker', 'NGINX', 'MySQL', 'Firebase', 'Redes'],
    whatsappMsg:
      'Hola Ing. Jordan, necesito ayuda con *Servidores, Docker, Linux o Infraestructura Cloud*.',
  },
];

export const PORTFOLIO_CASES: PortfolioCase[] = [
  {
    id: 'erp',
    tag: 'SOFTWARE A MEDIDA',
    title: 'Sistemas de Gestión, Inventario y Ventas',
    impact: '-60% errores operativos',
    desc: 'Plataformas web a medida con control de stock, reportes automáticos, roles de usuario y acceso desde cualquier dispositivo.',
    techs: ['React', 'Node.js', 'MySQL', 'PHP'],
    linkedServiceId: 'software',
  },
  {
    id: 'bots',
    tag: 'AUTOMATIZACIÓN',
    title: 'Bots de Atención y Flujos n8n + WhatsApp',
    impact: 'Respuesta 24/7 en segundos',
    desc: 'Automatización de cotizaciones, registro de leads en Google Sheets/CRM y notificaciones instantáneas sin intervención manual.',
    techs: ['n8n', 'AppScript', 'APIs', 'Python'],
    linkedServiceId: 'automatizacion',
  },
  {
    id: 'apps',
    tag: 'APPS MÓVILES',
    title: 'Apps Móviles para Equipos y Negocios',
    impact: 'Control en tiempo real',
    desc: 'Aplicaciones móviles en AppSheet y React PWA para registrar pedidos, visitas técnicas e inventarios directo desde el celular.',
    techs: ['AppSheet', 'Firebase', 'PWA'],
    linkedServiceId: 'moviles',
  },
  {
    id: 'infra',
    tag: 'SEGURIDAD & TI',
    title: 'Blindaje de Servidores, Backups y Soporte TI',
    impact: 'Operación continua 99.9%',
    desc: 'Respaldos automáticos en la nube, hardened Linux/NGINX y mantenimiento preventivo para empresas sin paradas.',
    techs: ['Linux', 'Docker', 'NGINX', 'Backups'],
    linkedServiceId: 'seguridad',
  },
];

export const TECHNOLOGIES = [
  { name: 'Python', cat: 'Backend & Bots', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'React', cat: 'Web & Apps', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'TypeScript', cat: 'Full-Stack', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'JavaScript', cat: 'Web App', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'Node.js', cat: 'APIs', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'PHP', cat: 'Sistemas Web', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
  { name: 'n8n', cat: 'Automatización', logo: 'https://cdn.simpleicons.org/n8n/EA4B71' },
  { name: 'AppScript', cat: 'Google Auto', logo: 'https://cdn.simpleicons.org/googleappsscript/4285F4' },
  { name: 'MySQL', cat: 'Base de Datos', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'Firebase', cat: 'Cloud Live', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg' },
  { name: 'Docker', cat: 'Servidores', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'Linux', cat: 'Sistemas', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
  { name: 'NGINX', cat: 'Seguridad', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg' },
  { name: 'GitHub', cat: 'DevOps', logo: 'https://cdn.simpleicons.org/github/white' },
];
