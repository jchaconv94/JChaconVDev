export type CharacterPose = 'idle' | 'coding' | 'hardware' | 'server' | 'automation' | 'mobile';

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
  roomPin?: {
    x: string;
    y: string;
    zoneLeft: string;
    zoneTop: string;
    zoneW: string;
    zoneH: string;
  };
}

export type ProjectIconKey =
  | 'pharmacy-desktop'
  | 'gift-web'
  | 'bingo'
  | 'bingo-online'
  | 'backup'
  | 'pharmacy-web'
  | 'portfolio-v1'
  | 'studio-16bit'
  | 'pagadia'
  | 'yupana'
  | 'tenlo';

export interface GitHubProject {
  order: string;
  id: string;
  repoName: string;
  name: string;
  date: string;
  category: string;
  accentColor: string;
  iconKey: ProjectIconKey;
  logoUrl?: string;
  desc: string;
  techs: string[];
  repoUrl: string;
  liveUrl?: string;
  linkedServiceId: string;
}

export const CONTACT_INFO = {
  whatsappNumber: '51956606972',
  whatsappShort: '956 606 972',
  whatsappDisplay: '+51 956 606 972',
  email: 'jchaconvillacis@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jordanchaconvillacis/',
  github: 'https://github.com/jchaconv94',
  youtube: 'https://www.youtube.com/@Jchaconvillacis',
  tiktok: 'https://tiktok.com/@jordanduk',
  facebook: 'https://facebook.com/owoweb',
};

export const ABOUT_PROFILE = {
  fullName: 'Ing. Jordan Chacón Villacís',
  role: 'Ingeniero de Sistemas • Full-Stack, Apps Móviles & Automatización',
  location: 'San Martín, Perú',
  bio: 'Ingeniero de Sistemas especializado en crear software a medida, aplicaciones móviles, automatización de procesos y soluciones de soporte y seguridad TI. Combino experiencia real en el sector salud (DIRESA San Martín — sistemas SISMED y respaldos automáticos) con el desarrollo de productos digitales propios como Yupana, Pagadia y Tenlo.',
  highlights: [
    'Creador de Yupana (control automático de caja para Yape/Plin), Pagadia (control inteligente de tarjetas de crédito) y Tenlo (gestor de documentos personales).',
    'Desarrollador de ToolKit SISMED (escritorio Python + web React/Supabase) y Autobackup SISMED para logística farmacéutica en la DIRESA San Martín.',
    'Experto en automatización con n8n, Google AppScript, AppSheet, bots de WhatsApp, servidores Linux/Docker y soporte técnico empresarial.',
  ],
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
    tagline: 'Sistemas web y de escritorio diseñados 100% para hacer crecer tu negocio',
    desc: 'Diseño y desarrollo sistemas administrativos, control de inventarios, ventas, facturación, reportes institucionales y plataformas web/desktop a medida.',
    roiBadge: '+Control y Ventas',
    responseTime: 'Cotización < 1h',
    accentColor: '#22d3ee',
    pose: 'coding',
    effect: 'coding',
    dockSide: 'left',
    cameraFocus: 'scale(1.04) translate(-1%, -1%)',
    speechBubble: '¡Programando tu sistema a medida!',
    deliverables: [
      'Sistemas web administrativos, CRMs, inventarios y software Windows',
      'Bases de datos rápidas, seguras y listas para escalar (MySQL / Supabase / Firebase)',
      'Despliegue en la nube + capacitación para tu equipo',
    ],
    techs: ['React', 'TypeScript', 'Python', 'Node.js', 'PHP', 'MySQL', 'Supabase'],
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
    desc: 'Creo aplicaciones móviles reales y rápidas (como Yupana, Pagadia y Tenlo) para Android, iOS, PWAs instalables y apps empresariales en AppSheet.',
    roiBadge: 'Android / iOS / AppSheet',
    responseTime: 'Prototipo Rápido',
    accentColor: '#a78bfa',
    pose: 'mobile',
    effect: 'mobile',
    dockSide: 'left',
    cameraFocus: 'scale(1.04) translate(-1%, -1%)',
    speechBubble: '¡Probando tu app en el móvil!',
    deliverables: [
      'Apps móviles nativas/PWA para finanzas, ventas, pedidos y documentos',
      'Apps internas en AppSheet para inventario, visitas y personal en campo',
      'Sincronización en tiempo real con Firebase, Supabase y paneles web',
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
    desc: 'Conecto WhatsApp, Google Workspace, Drive, correos, hojas de cálculo y sistemas mediante bots y workflows inteligentes que eliminan el trabajo repetitivo.',
    roiBadge: 'Ahorra +15h/semana',
    responseTime: 'Entrega Ágil',
    accentColor: '#ff9f38',
    pose: 'automation',
    effect: 'automation',
    dockSide: 'left',
    cameraFocus: 'scale(1.04) translate(-2%, 0%)',
    speechBubble: '¡Programando bots en los monitores!',
    deliverables: [
      'Bots de atención al cliente, cotización y seguimiento por WhatsApp',
      'Automatizaciones en n8n, Google AppScript y respaldos automáticos a Drive',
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
    cameraFocus: 'scale(1.04) translate(2%, 0%)',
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
    pose: 'server',
    effect: 'server',
    dockSide: 'right',
    cameraFocus: 'scale(1.04) translate(3%, 0%)',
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
    pose: 'server',
    effect: 'server',
    dockSide: 'right',
    cameraFocus: 'scale(1.04) translate(3%, 0%)',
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

/**
 * ALL 11 public projects from github.com/jchaconv94 ordered from the very first (Nov 2024)
 * to the latest (Oct 2026) as requested!
 */
export const GITHUB_PROJECTS: GitHubProject[] = [
  {
    order: '01',
    id: 'toolkit-ogm',
    repoName: 'Toolkit-OGM',
    name: 'ToolKit SISMED (Desktop)',
    date: 'Nov 2024',
    category: 'Software Desktop • Salud',
    accentColor: '#22d3ee',
    iconKey: 'pharmacy-desktop',
    desc: 'Herramienta Windows para farmacias de la DIRESA San Martín (Perú): procesa tablas DBF de SISMED, genera el Informe de Consumo Integrado (ICI en Excel/PDF), corrige datos, sincroniza stock con Google Sheets y sube backups.',
    techs: ['Python', 'DBF / SISMED', 'Excel / PDF', 'Google Sheets'],
    repoUrl: 'https://github.com/jchaconv94/Toolkit-OGM',
    linkedServiceId: 'software',
  },
  {
    order: '02',
    id: 'sorpresa-web',
    repoName: 'jchaconv94.github.io',
    name: 'Una Sorpresa Para Ti',
    date: 'Jun 2025',
    category: 'Experiencia Web Interactiva',
    accentColor: '#f472b6',
    iconKey: 'gift-web',
    desc: 'Aplicación web interactiva personalizada construida con React, TypeScript y Vite, desplegada en GitHub Pages.',
    techs: ['TypeScript', 'React', 'Vite', 'GitHub Pages'],
    repoUrl: 'https://github.com/jchaconv94/jchaconv94.github.io',
    liveUrl: 'https://jchaconv94.github.io/',
    linkedServiceId: 'web',
  },
  {
    order: '03',
    id: 'bingo-pro',
    repoName: 'Bingo',
    name: 'Virtual Bingo Pro',
    date: 'Nov 2025',
    category: 'Aplicación Web Interactiva',
    accentColor: '#fbbf24',
    iconKey: 'bingo',
    desc: 'Sistema de bingo virtual profesional con generación de cartillas, control de sorteos en vivo e integración con Google Apps Script.',
    techs: ['TypeScript', 'React', 'Google Apps Script'],
    repoUrl: 'https://github.com/jchaconv94/Bingo',
    linkedServiceId: 'software',
  },
  {
    order: '04',
    id: 'virtual-bingo-online',
    repoName: 'VirtualBingoProOnline',
    name: 'Virtual Bingo Pro Online',
    date: 'Nov 2025',
    category: 'Plataforma Web Multijugador',
    accentColor: '#fb923c',
    iconKey: 'bingo-online',
    desc: 'Evolución online de Virtual Bingo Pro con sistema completo de roles, salas en línea, sincronización en tiempo real, Google Apps Script y despliegue continuo en Render.',
    techs: ['TypeScript', 'Roles & Auth', 'Render', 'GAS'],
    repoUrl: 'https://github.com/jchaconv94/VirtualBingoProOnline',
    linkedServiceId: 'software',
  },
  {
    order: '05',
    id: 'autobackup-sismed',
    repoName: 'Autobackup_SISMED',
    name: 'Autobackup SISMED',
    date: 'Nov 2025',
    category: 'Automatización & Backups',
    accentColor: '#fb7185',
    iconKey: 'backup',
    desc: 'Sistema automático de respaldo de bases de datos SISMED hacia Google Drive para proteger la información crítica de farmacias ante fallas o pérdidas.',
    techs: ['Automatización', 'Google Drive', 'Backups SISMED'],
    repoUrl: 'https://github.com/jchaconv94/Autobackup_SISMED',
    linkedServiceId: 'seguridad',
  },
  {
    order: '06',
    id: 'toolkit-sismed-web',
    repoName: 'ToolkitSISMED',
    name: 'ToolKit SISMED Web',
    date: 'Ene 2026',
    category: 'Sistema Web Institucional',
    accentColor: '#34d399',
    iconKey: 'pharmacy-web',
    desc: 'Plataforma web de logística de salud para la DIRESA San Martín: análisis de requerimiento, consulta de stock, redistribución, claves de envío, gestión de backups SISMED y administración.',
    techs: ['React 19', 'TypeScript', 'Supabase', 'NGINX'],
    repoUrl: 'https://github.com/jchaconv94/ToolkitSISMED',
    liveUrl: 'https://jchaconv94.github.io/ToolkitSISMED/',
    linkedServiceId: 'software',
  },
  {
    order: '07',
    id: 'jordandev',
    repoName: 'JordanDev',
    name: 'JordanDev Portafolio v1',
    date: 'Mar 2026',
    category: 'Landing Page Profesional',
    accentColor: '#60a5fa',
    iconKey: 'portfolio-v1',
    desc: 'Primera versión de portafolio de servicios tecnológicos con despliegue automatizado en GitHub Pages.',
    techs: ['React', 'TypeScript', 'Tailwind CSS'],
    repoUrl: 'https://github.com/jchaconv94/JordanDev',
    liveUrl: 'https://jchaconv94.github.io/JordanDev/',
    linkedServiceId: 'web',
  },
  {
    order: '08',
    id: 'jchaconvdev',
    repoName: 'JChaconVDev',
    name: 'JChaconVDev Estudio 16-Bit',
    date: 'Mar 2026',
    category: 'Web Interactiva 16-Bit',
    accentColor: '#38bdf8',
    iconKey: 'studio-16bit',
    desc: 'Landing y estudio interactivo point-and-click en pixel art de 16 bits con contador de visitas en tiempo real con Firebase y cotización rápida por WhatsApp.',
    techs: ['React 19', 'Firebase', 'TypeScript', '16-Bit UI'],
    repoUrl: 'https://github.com/jchaconv94/JChaconVDev',
    liveUrl: 'https://jchaconv94.github.io/JChaconVDev/',
    linkedServiceId: 'web',
  },
  {
    order: '09',
    id: 'pagadia',
    repoName: 'pagadia-web',
    name: 'Pagadia',
    date: 'Oct 2026',
    category: 'App Móvil Finanzas & Web',
    accentColor: '#a78bfa',
    iconKey: 'pagadia',
    logoUrl: 'https://raw.githubusercontent.com/jchaconv94/pagadia-web/main/icono.svg',
    desc: 'App móvil para controlar tus tarjetas de crédito: te dice con qué tarjeta comprar hoy, te avisa antes de cada fecha de pago y lleva tus consumos y cuotas en tu celular con privacidad total.',
    techs: ['App Móvil', 'Finanzas', 'HTML / CSS', 'GitHub Pages'],
    repoUrl: 'https://github.com/jchaconv94/pagadia-web',
    liveUrl: 'https://jchaconv94.github.io/pagadia-web/',
    linkedServiceId: 'moviles',
  },
  {
    order: '10',
    id: 'yupana',
    repoName: 'yupana-web',
    name: 'Yupana — ¡Tu caja se anota sola!',
    date: 'Oct 2026',
    category: 'App Móvil POS • Yape & Plin',
    accentColor: '#4ade80',
    iconKey: 'yupana',
    logoUrl: 'https://raw.githubusercontent.com/jchaconv94/yupana-web/main/icono.svg',
    desc: 'Cada Yape y Plin que llega al celular se anota solo. Al cerrar el día, Yupana te dice si tu caja cuadra y controla cuánto cobró cada miembro de tu equipo, con panel web y módulo POS.',
    techs: ['App Móvil', 'POS Web', 'Yape / Plin', 'Automatización'],
    repoUrl: 'https://github.com/jchaconv94/yupana-web',
    liveUrl: 'https://jchaconv94.github.io/yupana-web/',
    linkedServiceId: 'moviles',
  },
  {
    order: '11',
    id: 'tenlo',
    repoName: 'tenlo-web',
    name: 'Tenlo',
    date: 'Oct 2026',
    category: 'App Móvil Utilidad & Web',
    accentColor: '#ff9f38',
    iconKey: 'tenlo',
    logoUrl: 'https://raw.githubusercontent.com/jchaconv94/tenlo-web/main/icono.png',
    desc: 'Tus documentos siempre a la mano: guarda tu SOAT, DNI, licencia de conducir y documentos clave en el celular, los muestra al instante y te avisa antes de que venzan.',
    techs: ['App Móvil', 'Alertas', 'Documentos', 'GitHub Pages'],
    repoUrl: 'https://github.com/jchaconv94/tenlo-web',
    liveUrl: 'https://jchaconv94.github.io/tenlo-web/',
    linkedServiceId: 'moviles',
  },
];

export const TECHNOLOGIES = [
  { name: 'Python', cat: 'Backend & Desktop', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'React', cat: 'Web & Apps', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'TypeScript', cat: 'Full-Stack', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'JavaScript', cat: 'Web App', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'Node.js', cat: 'APIs', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'PHP', cat: 'Sistemas Web', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
  { name: 'n8n', cat: 'Automatización', logo: 'https://cdn.simpleicons.org/n8n/EA4B71' },
  { name: 'AppScript', cat: 'Google Auto', logo: 'https://cdn.simpleicons.org/googleappsscript/4285F4' },
  { name: 'Supabase', cat: 'Postgres Cloud', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg' },
  { name: 'Firebase', cat: 'Cloud Live', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg' },
  { name: 'MySQL', cat: 'Base de Datos', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'Docker', cat: 'Servidores', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'Linux', cat: 'Sistemas', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
  { name: 'NGINX', cat: 'Seguridad', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg' },
  { name: 'GitHub', cat: 'DevOps', logo: 'https://cdn.simpleicons.org/github/white' },
];
