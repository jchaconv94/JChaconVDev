import iconYupana from '../assets/project-icons/yupana.svg';
import iconYupanaPos from '../assets/project-icons/yupana-pos.svg';
import iconKhipuy from '../assets/project-icons/khipuy.svg';
import iconPagadia from '../assets/project-icons/pagadia.svg';
import iconTenlo from '../assets/project-icons/tenlo.webp';
import iconInmunia from '../assets/project-icons/inmunia.webp';
import iconServiqo from '../assets/project-icons/serviqo.webp';
import iconComprobanteOk from '../assets/project-icons/comprobante-ok.webp';
import iconToolkitSismed from '../assets/project-icons/toolkit-sismed.webp';
import iconToolkitOgm from '../assets/project-icons/toolkit-ogm.webp';
import iconEcopiel from '../assets/project-icons/ecopiel.webp';
import iconBingoOnline from '../assets/project-icons/bingo-online.svg';

export type CharacterPose = 'idle' | 'coding' | 'hardware' | 'server' | 'automation' | 'mobile';

export type StationEffect = 'none' | 'coding' | 'hardware' | 'server' | 'automation' | 'mobile';

export type ModalTab = 'portafolio' | 'servicios' | 'stack' | 'sobre' | 'contacto';

export type PortfolioCategory = 'todos' | 'movil' | 'web-saas' | 'salud' | 'automatizacion';

export type TechCategory = 'todos' | 'frontend' | 'backend' | 'automatizacion';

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
  | 'yupana'
  | 'yupana-pos'
  | 'khipuy'
  | 'pagadia'
  | 'tenlo'
  | 'inmunia'
  | 'pharmacy-web'
  | 'pharmacy-desktop'
  | 'backup'
  | 'bingo-online'
  | 'studio-16bit'
  | 'comprobante-ok'
  | 'serviq'
  | 'ecopiel'
  | 'restaurante-saas'
  | 'easy-farma'
  | 'agroacopio';

export interface PortfolioProject {
  id: string;
  name: string;
  platformBadge: string;
  category: Exclude<PortfolioCategory, 'todos'>;
  accentColor: string;
  iconKey: ProjectIconKey;
  logoUrl?: string;
  desc: string;
  techs: string[];
  liveUrl?: string;
  repoUrl?: string;
  linkedServiceId: string;
  featured?: boolean;
}

export interface TechItem {
  name: string;
  cat: string;
  group: Exclude<TechCategory, 'todos'>;
  level: number;
  logo: string;
  useCase: string;
  usedIn: string[];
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
  cip: 'CIP N.º 263541',
  role: 'Ingeniero de Sistemas Colegiado • Egresado Maestría en TI',
  location: 'Rioja, San Martín, Perú',
  bio: 'Ingeniero de Sistemas colegiado y habilitado (CIP N.º 263541), egresado de la Maestría en Ciencias con mención en Tecnologías de la Información (UNSM) y 1.er puesto (Quinto Superior) en la UCV Tarapoto. Cuento con más de 8 años de experiencia en desarrollo de software, gestión de TI, soporte tecnológico y transformación digital en el sector público y privado.',
  highlights: [
    '2.º Puesto Nacional del MINSA (2026) y 1.er Puesto Regional DIRESA San Martín con Toolkit SISMED: redujo informes de farmacia de 1 día a menos de 1 hora, usado por 7 de las 10 UNGET de San Martín.',
    'Creador de aplicativos y plataformas en producción: Yupana + Yupana POS, Khipuy, Pagadia, Tenlo, Inmunia, Serviqo Finanzas, Comprobante OK y EcoPiel.',
    'Especialista en automatización empresarial (n8n, AppScript, AppSheet, bots WhatsApp), soporte técnico TI, redes, backups y seguridad informática.',
  ],
  experience: [
    {
      period: '2022 – Actualidad',
      role: 'Responsable Informático SISMED',
      org: 'UNGET Bellavista • DIRESA San Martín (Sector Público)',
      summary: 'Creador de Toolkit SISMED y herramientas internas de automatización de datos y disponibilidad de medicamentos.',
    },
    {
      period: '2019 – 2022',
      role: 'Coordinador de Innovación y Soporte Tecnológico (CIST)',
      org: 'UGEL San Martín • I.E. San Juan Bautista / I.E. Daniel Alcides Carrión',
      summary: 'Implementación de plataforma web institucional, Google Workspace for Education, soporte TI y capacitación docente.',
    },
    {
      period: '2018 – 2019',
      role: 'Analista Programador & Diseñador Web',
      org: 'Gokiebox E.I.R.L. (Sector Privado)',
      summary: 'Desarrollo de sistemas de información a medida y páginas web optimizadas (+60% visibilidad SEO).',
    },
    {
      period: '2015 – 2017',
      role: 'Encargado de Soporte Técnico e Informático',
      org: 'Ábaco Ingenieros S.A.C. (Sector Privado)',
      summary: 'Soporte técnico de equipos de cómputo, sistemas empresariales y elaboración de guías de usuario.',
    },
  ],
  certifications: [
    'Maestría en TI (UNSM – Egresado)',
    'Colegiado CIP N.º 263541',
    '1.er Puesto Quinto Superior (UCV)',
    '2.º Puesto Nacional MINSA (2026)',
    'Scrum Foundation (CertiProf)',
    'Python Essentials (Cisco)',
    'IA Servidores Públicos (ENAP – Nota 20)',
    'IA en Salud (INSN San Borja)',
    'Diplomados SIGA · SIAF · Contrataciones',
    'Pruebas Web con Cypress',
  ],
};

export const NOTEBOOK_DATA = {
  title: 'Cuaderno de Ingeniería — Jordan Chacón',
  subtitle: 'Ing. de Sistemas (CIP 263541) • Proceso de trabajo y apuntes clave',
  workSteps: [
    {
      step: '01',
      title: 'Diagnóstico gratuito (15 min)',
      detail: 'Me escribes por WhatsApp y analizamos tu negocio, proceso manual o idea sin compromiso.',
    },
    {
      step: '02',
      title: 'Propuesta y alcance claros',
      detail: 'Definimos pantallas, tiempo real de entrega y presupuesto cerrado antes de escribir código.',
    },
    {
      step: '03',
      title: 'Desarrollo ágil (Scrum) con avances reales',
      detail: 'Ves tu sistema, app o bot funcionando en entregas cortas para validar cada detalle contigo.',
    },
    {
      step: '04',
      title: 'Puesta en marcha + acompañamiento',
      detail: 'Dejo tu solución publicada, capacito a tu equipo y sigo disponible para soporte y mejoras.',
    },
  ],
  quickNotes: [
    '+8 años de experiencia real en sector público y privado (CIP N.º 263541, Maestría en TI).',
    'Trato directo conmigo de inicio a fin (sin agencias ni intermediarios).',
    'Soluciones pensadas para negocios peruanos: Yape, Plin, SUNAT, SISMED, reportes y automatización.',
    'Reconocimiento 2.º Puesto Nacional MINSA (2026) por impacto real en optimización de tiempos.',
  ],
  stickyNote: {
    label: 'NOTA IMPORTANTE',
    text: '¿Tienes una idea para tu negocio o un proceso repetitivo que te quita horas? Escríbeme y te muestro en 10 minutos cómo automatizarlo o convertirlo en app.',
  },
  activeLab: [
    'Yupana + Yupana POS (Yape/Plin y facturación)',
    'Khipuy (App móvil de finanzas compartidas)',
    'ToolKit SISMED (2.º Puesto Nacional MINSA 2026) & Inmunia',
    'Comprobante OK, EcoPiel y Serviqo Finanzas',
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
    'Hola Ing. Jordan,\n\nVisité tu página web y me gustaría cotizar el siguiente servicio:\n\n';
  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`;
}

export const ALL_SERVICES: ServiceItem[] = [
  {
    id: 'software',
    code: '01',
    shortLabel: 'SOFTWARE',
    title: 'Desarrollo de Software a Medida',
    tagline: 'Sistemas web, SaaS y escritorio diseñados para ordenar y escalar tu negocio',
    desc: 'Diseño y desarrollo sistemas comerciales, control de inventarios, ventas, comprobantes, farmacias, restaurantes, acopio y plataformas a medida según tu operación real.',
    roiBadge: '+Control y Ventas',
    responseTime: 'Cotización < 1h',
    accentColor: '#22d3ee',
    pose: 'coding',
    effect: 'coding',
    dockSide: 'left',
    speechBubble: 'Programando tu sistema a medida...',
    deliverables: [
      'Sistemas web administrativos, SaaS, inventarios y software Windows',
      'Bases de datos rápidas, seguras y en tiempo real (MySQL / Supabase / Firebase)',
      'Puesta en marcha + capacitación para tu equipo',
    ],
    techs: ['React', 'TypeScript', 'Python', 'Node.js', 'PHP', 'Supabase', 'MySQL'],
    whatsappMsg:
      'Hola Ing. Jordan, vi tu servicio de *Desarrollo de Software a Medida* y quiero cotizar un sistema para mi negocio.',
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
    tagline: 'Apps rápidas en el celular conectadas a tu panel web en tiempo real',
    desc: 'Creo aplicativos móviles (como Yupana, Pagadia y Tenlo) para finanzas, cobros Yape/Plin, ventas, documentos y operaciones en campo con sincronización web.',
    roiBadge: 'Android / iOS / Web',
    responseTime: 'Prototipo Rápido',
    accentColor: '#a78bfa',
    pose: 'mobile',
    effect: 'mobile',
    dockSide: 'left',
    speechBubble: 'Probando tu app en el móvil...',
    deliverables: [
      'Apps móviles nativas y PWAs instalables con panel web sincronizado',
      'Apps internas en AppSheet para inventarios, entregas y equipo en campo',
      'Notificaciones, alertas inteligentes y funcionamiento rápido en celular',
    ],
    techs: ['React', 'PWA', 'AppSheet', 'Firebase', 'Supabase', 'TypeScript'],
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
    tagline: 'Bots 24/7 y flujos automáticos que ahorran horas de trabajo manual',
    desc: 'Conecto WhatsApp, Google Workspace, Drive, correos y hojas de cálculo con flujos automáticos y bots inteligentes que trabajan sin errores.',
    roiBadge: 'Ahorra +15h/semana',
    responseTime: 'Entrega Ágil',
    accentColor: '#ff9f38',
    pose: 'automation',
    effect: 'automation',
    dockSide: 'left',
    speechBubble: 'Programando bots y automatizaciones...',
    deliverables: [
      'Bots de atención al cliente, cotización y seguimiento por WhatsApp',
      'Automatizaciones en n8n, Google AppScript y respaldos a Drive',
      'Reportes automáticos, alertas e integración de APIs',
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
    tagline: 'Tus equipos, laptops, impresoras y software funcionando al 100%',
    desc: 'Mantenimiento preventivo y correctivo, instalación de sistemas y software, optimización de rendimiento y solución rápida de fallas en equipos.',
    roiBadge: 'Cero Tiempos Muertos',
    responseTime: 'Atención Inmediata',
    accentColor: '#4ade80',
    pose: 'hardware',
    effect: 'hardware',
    dockSide: 'right',
    speechBubble: 'Diagnosticando equipos y hardware...',
    deliverables: [
      'Diagnóstico, reparación y optimización de PCs y Laptops',
      'Instalación de Windows, programas empresariales e impresoras',
      'Soporte remoto inmediato o mantenimiento preventivo para oficinas',
    ],
    techs: ['Hardware', 'Windows', 'Software', 'Impresoras', 'Mantenimiento'],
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
    title: 'Consultoría Tecnológica, Redes y Seguridad Informática',
    tagline: 'Asesoría TI, redes ordenadas y protección de tu información crítica',
    desc: 'Asesoría para optimizar tus herramientas tecnológicas, configuración de redes LAN/WiFi, respaldos automáticos anti-pérdidas y buenas prácticas de seguridad informática.',
    roiBadge: 'Redes & Datos Seguros',
    responseTime: 'Asesoría Preventiva',
    accentColor: '#fb7185',
    pose: 'server',
    effect: 'server',
    dockSide: 'right',
    speechBubble: 'Auditando redes, backups y seguridad...',
    deliverables: [
      'Copias de seguridad automáticas locales y en la nube (Google Drive)',
      'Configuración y mejora de redes WiFi/LAN, routers y accesos seguros',
      'Auditoría tecnológica, antivirus corporativo y protección de información',
    ],
    techs: ['Redes LAN/WiFi', 'Backups', 'Firewalls', 'Antivirus', 'Auditoría TI'],
    whatsappMsg:
      'Hola Ing. Jordan, busco *Consultoría Tecnológica, Redes o Seguridad Informática* para proteger mi negocio.',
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
    tagline: 'Sitios rápidos, atractivos y optimizados para vender por WhatsApp',
    desc: 'Creo páginas web corporativas, landing pages de alta conversión, catálogos digitales y tiendas online modernas adaptadas al celular.',
    roiBadge: 'Enfoque 100% Ventas',
    responseTime: 'Entrega Rápida',
    accentColor: '#38bdf8',
    pose: 'coding',
    effect: 'coding',
    dockSide: 'left',
    speechBubble: 'Diseñando una web que vende...',
    deliverables: [
      'Landing pages comerciales rápidas y 100% adaptadas a celular',
      'Botones de contacto directo a WhatsApp, formularios y métricas',
      'Posicionamiento SEO básico y publicación lista para compartir',
    ],
    techs: ['React', 'TypeScript', 'Vite', 'SEO', 'Firebase'],
    whatsappMsg:
      'Hola Ing. Jordan, quiero cotizar una *Página Web / Landing Page* profesional para mi negocio.',
  },
];

/**
 * Full verified portfolio: ONLY working live URLs (HTTP 200 verified) + all real systems
 * built by Jordan (apps móviles, web SaaS, salud/SISMED y automatización).
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'yupana',
    name: 'Yupana — ¡Tu caja se anota sola!',
    platformBadge: 'APP MÓVIL + WEB',
    category: 'movil',
    accentColor: '#4ade80',
    iconKey: 'yupana',
    logoUrl: iconYupana,
    desc: 'Aplicativo móvil Android + web: cada Yape y Plin que llega al celular se anota solo, cuadra tu caja al cierre y controla cuánto cobró cada miembro del equipo.',
    techs: ['App Móvil', 'Yape / Plin', 'Caja Automática', 'Web'],
    liveUrl: 'https://jchaconv94.github.io/yupana-web/',
    repoUrl: 'https://github.com/jchaconv94/yupana-web',
    linkedServiceId: 'moviles',
    featured: true,
  },
  {
    id: 'yupana-pos',
    name: 'Yupana POS',
    platformBadge: 'WEB EN VIVO • POS',
    category: 'web-saas',
    accentColor: '#22c55e',
    iconKey: 'yupana-pos',
    logoUrl: iconYupanaPos,
    desc: 'Sistema Punto de Venta web conectado al ecosistema Yupana para emitir boletas y facturas electrónicas, consultar DNI al instante y sincronizar turnos y caja en tiempo real.',
    techs: ['Web POS', 'Boletas & Facturas', 'Consulta DNI', 'PWA'],
    liveUrl: 'https://jchaconv94.github.io/yupana-web/pos/',
    repoUrl: 'https://github.com/jchaconv94/yupana-web',
    linkedServiceId: 'software',
    featured: true,
  },
  {
    id: 'khipuy',
    name: 'Khipuy',
    platformBadge: 'APP MÓVIL • FINANZAS',
    category: 'movil',
    accentColor: '#f43f5e',
    iconKey: 'khipuy',
    logoUrl: iconKhipuy,
    desc: 'Aplicativo móvil de finanzas personales y grupales para Android: registra ingresos, gastos y metas compartidas mediante invitaciones rápidas con sincronización en la nube.',
    techs: ['App Móvil', 'Finanzas', 'Android', 'Invitaciones'],
    linkedServiceId: 'moviles',
    featured: true,
  },
  {
    id: 'pagadia',
    name: 'Pagadia',
    platformBadge: 'APP MÓVIL + WEB',
    category: 'movil',
    accentColor: '#a78bfa',
    iconKey: 'pagadia',
    logoUrl: iconPagadia,
    desc: 'Aplicativo móvil para controlar tarjetas de crédito: te indica con qué tarjeta comprar hoy, te avisa antes de cada fecha de pago y organiza consumos y cuotas en tu celular.',
    techs: ['App Móvil', 'Finanzas', 'Alertas', 'Web'],
    liveUrl: 'https://jchaconv94.github.io/pagadia-web/',
    repoUrl: 'https://github.com/jchaconv94/pagadia-web',
    linkedServiceId: 'moviles',
    featured: true,
  },
  {
    id: 'tenlo',
    name: 'Tenlo',
    platformBadge: 'APP MÓVIL + WEB',
    category: 'movil',
    accentColor: '#ff9f38',
    iconKey: 'tenlo',
    logoUrl: iconTenlo,
    desc: 'Aplicativo móvil que guarda tu SOAT, DNI, licencia de conducir y documentos clave siempre a la mano en tu celular, con alertas automáticas antes de que venzan.',
    techs: ['App Móvil', 'Documentos', 'Recordatorios', 'Web'],
    liveUrl: 'https://jchaconv94.github.io/tenlo-web/',
    repoUrl: 'https://github.com/jchaconv94/tenlo-web',
    linkedServiceId: 'moviles',
    featured: true,
  },
  {
    id: 'toolkit-sismed-web',
    name: 'ToolKit SISMED Web',
    platformBadge: '2.º PUESTO MINSA 2026',
    category: 'salud',
    accentColor: '#34d399',
    iconKey: 'pharmacy-web',
    logoUrl: iconToolkitSismed,
    desc: '2.º Puesto Nacional MINSA 2026 (DIRESA San Martín): redujo informes de farmacia de 1 día a menos de 1 hora; usado por 7 de 10 UNGET para stock, requerimiento y backups SISMED.',
    techs: ['React 19', 'TypeScript', 'Supabase', 'Premio MINSA 2026'],
    liveUrl: 'https://jchaconv94.github.io/ToolkitSISMED/inicio',
    repoUrl: 'https://github.com/jchaconv94/ToolkitSISMED',
    linkedServiceId: 'software',
    featured: true,
  },
  {
    id: 'inmunia',
    name: 'Inmunia',
    platformBadge: 'WEB EN VIVO • SALUD',
    category: 'salud',
    accentColor: '#2195a5',
    iconKey: 'inmunia',
    logoUrl: iconInmunia,
    desc: 'Tus vacunas, siempre bajo control. Aplicativo web PWA para el control y trazabilidad de biológicos por lote de la DIRESA San Martín.',
    techs: ['PWA Web', 'Biológicos por Lote', 'DIRESA San Martín', 'Salud'],
    liveUrl: 'https://inmunia.duckdns.org/',
    linkedServiceId: 'software',
    featured: true,
  },
  {
    id: 'serviqo-finanzas',
    name: 'Serviqo Finanzas',
    platformBadge: 'WEB EN VIVO • FINANZAS',
    category: 'web-saas',
    accentColor: '#38bdf8',
    iconKey: 'serviq',
    logoUrl: iconServiqo,
    desc: 'Gestión integral de finanzas, espacios compartidos y microcréditos con seguimiento en tiempo real, control de cuotas y reportes claros.',
    techs: ['PWA Web', 'Finanzas', 'Microcréditos', 'Espacios Compartidos'],
    liveUrl: 'https://serviqo-finanzas.vercel.app/',
    linkedServiceId: 'software',
    featured: true,
  },
  {
    id: 'comprobante-ok',
    name: 'Comprobante OK',
    platformBadge: 'WEB EN VIVO • SUNAT',
    category: 'web-saas',
    accentColor: '#14b8a6',
    iconKey: 'comprobante-ok',
    logoUrl: iconComprobanteOk,
    desc: 'Valida tus comprobantes y facturas electrónicas en SUNAT al instante y descarga cada constancia en PDF A4 con organización por lotes.',
    techs: ['Next.js', 'Validador SUNAT', 'Constancia PDF A4', 'Lotes'],
    liveUrl: 'https://comprobante-ok.vercel.app/',
    linkedServiceId: 'software',
  },
  {
    id: 'ecopiel',
    name: 'EcoPiel — Jabones Artesanales',
    platformBadge: 'WEB EN VIVO • E-COMMERCE',
    category: 'web-saas',
    accentColor: '#34d399',
    iconKey: 'ecopiel',
    logoUrl: iconEcopiel,
    desc: 'Tienda web y catálogo interactivo de jabones artesanales de glicerina vegetal hechos a mano en San Martín, Perú, con explorador de ingredientes y pedidos rápidos.',
    techs: ['Next.js', 'Catálogo Web', 'PWA', 'UX Móvil'],
    liveUrl: 'https://ecopielperu.vercel.app/',
    linkedServiceId: 'web',
  },
  {
    id: 'toolkit-ogm',
    name: 'ToolKit SISMED (Desktop)',
    platformBadge: 'SOFTWARE WINDOWS',
    category: 'salud',
    accentColor: '#22d3ee',
    iconKey: 'pharmacy-desktop',
    logoUrl: iconToolkitOgm,
    desc: 'Software de escritorio en Python para farmacias SISMED: lee tablas DBF, genera el Informe de Consumo Integrado (ICI Excel/PDF), corrige datos y sincroniza con Google Sheets.',
    techs: ['Python', 'DBF / SISMED', 'Excel / PDF', 'Google Sheets'],
    repoUrl: 'https://github.com/jchaconv94/Toolkit-OGM',
    linkedServiceId: 'software',
  },
  {
    id: 'easy-farma',
    name: 'Easy Farma',
    platformBadge: 'SISTEMA FARMACIAS',
    category: 'salud',
    accentColor: '#2dd4bf',
    iconKey: 'easy-farma',
    desc: 'Sistema de gestión diseñado para boticas y farmacias: control rápido de ventas, inventario por lotes y fechas de vencimiento, caja diaria y reportes comerciales.',
    techs: ['Sistema POS', 'Inventario', 'Lotes & Vencimientos', 'Farmacias'],
    linkedServiceId: 'software',
  },
  {
    id: 'restaurante-saas',
    name: 'Restaurante SaaS',
    platformBadge: 'SISTEMA SAAS WEB',
    category: 'web-saas',
    accentColor: '#fb923c',
    iconKey: 'restaurante-saas',
    desc: 'Sistema SaaS integral para restaurantes y pollerías: toma de pedidos por mesa, cocina, carta digital, control de caja, reportes de ventas y multi-sucursal.',
    techs: ['SaaS Web', 'Mesas & Cocina', 'Caja', 'Carta Digital'],
    linkedServiceId: 'software',
  },
  {
    id: 'agroacopio',
    name: 'Agroacopio',
    platformBadge: 'SISTEMA AGRÍCOLA',
    category: 'web-saas',
    accentColor: '#84cc16',
    iconKey: 'agroacopio',
    desc: 'Sistema de control para centros de acopio agrícola: registro de productores, pesaje, control de calidad/humedad, liquidaciones de compra y trazabilidad de lotes.',
    techs: ['Sistema Web', 'Acopio', 'Liquidaciones', 'Trazabilidad'],
    linkedServiceId: 'software',
  },
  {
    id: 'virtual-bingo-online',
    name: 'Virtual Bingo Pro Online',
    platformBadge: 'WEB EN VIVO • TIEMPO REAL',
    category: 'web-saas',
    accentColor: '#fbbf24',
    iconKey: 'bingo-online',
    logoUrl: iconBingoOnline,
    desc: 'Aplicación web de bingo virtual online con sistema de roles, salas en vivo, generación de cartillas e integración con Google Apps Script.',
    techs: ['TypeScript', 'React', 'Roles', 'Google Apps Script'],
    liveUrl: 'https://virtualbingoproonline.onrender.com',
    repoUrl: 'https://github.com/jchaconv94/VirtualBingoProOnline',
    linkedServiceId: 'software',
  },
  {
    id: 'autobackup-sismed',
    name: 'Autobackup SISMED',
    platformBadge: 'AUTOMATIZACIÓN & BACKUP',
    category: 'automatizacion',
    accentColor: '#fb7185',
    iconKey: 'backup',
    desc: 'Herramienta automática de respaldo de bases de datos SISMED hacia Google Drive para evitar pérdida de información en establecimientos de salud.',
    techs: ['Automatización', 'Google Drive', 'Backups SISMED'],
    repoUrl: 'https://github.com/jchaconv94/Autobackup_SISMED',
    linkedServiceId: 'seguridad',
  },
  {
    id: 'jchaconvdev',
    name: 'JChaconVDev Estudio 16-Bit',
    platformBadge: 'WEB EN VIVO • 16-BIT',
    category: 'web-saas',
    accentColor: '#38bdf8',
    iconKey: 'studio-16bit',
    desc: 'Estudio interactivo point-and-click en pixel art de 16 bits con animaciones de personaje, contador de visitas live en Firebase y cotización rápida por WhatsApp.',
    techs: ['React 19', 'TypeScript', 'Firebase', '16-Bit UI'],
    liveUrl: 'https://jchaconv94.github.io/JChaconVDev/',
    repoUrl: 'https://github.com/jchaconv94/JChaconVDev',
    linkedServiceId: 'web',
  },
];

export const TECHNOLOGIES: TechItem[] = [
  {
    name: 'React',
    cat: 'Web & PWAs',
    group: 'frontend',
    level: 95,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    useCase: 'Interfaces rápidas, sistemas administrativos web, dashboards en tiempo real y apps instalables (PWA).',
    usedIn: ['ToolKit SISMED Web', 'Virtual Bingo Pro Online', 'JChaconVDev'],
  },
  {
    name: 'TypeScript',
    cat: 'Código Robusto',
    group: 'frontend',
    level: 92,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
    useCase: 'Desarrollo tipado y mantenible para aplicaciones web y móviles sin errores inesperados en producción.',
    usedIn: ['ToolKit SISMED Web', 'Virtual Bingo Pro Online', 'JChaconVDev'],
  },
  {
    name: 'JavaScript',
    cat: 'Full-Stack Web',
    group: 'frontend',
    level: 95,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    useCase: 'Interactividad en navegador, lógica POS en tiempo real y scripts para sistemas web ligeros.',
    usedIn: ['Yupana Web POS', 'Pagadia', 'Tenlo'],
  },
  {
    name: 'Python',
    cat: 'Desktop & Datos',
    group: 'backend',
    level: 93,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
    useCase: 'Software de escritorio Windows, procesamiento masivo de archivos DBF/Excel/PDF y automatización de datos.',
    usedIn: ['ToolKit SISMED Desktop', 'Reportes ICI'],
  },
  {
    name: 'Supabase',
    cat: 'Backend & Postgres',
    group: 'backend',
    level: 90,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg',
    useCase: 'Base de datos PostgreSQL en la nube, autenticación con roles y sincronización instantánea para sistemas SaaS.',
    usedIn: ['ToolKit SISMED Web', 'Sistemas SaaS'],
  },
  {
    name: 'Firebase',
    cat: 'Tiempo Real',
    group: 'backend',
    level: 90,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg',
    useCase: 'Bases de datos Firestore en vivo, autenticación rápida y almacenamiento para apps móviles y webs.',
    usedIn: ['JChaconVDev', 'Apps Móviles'],
  },
  {
    name: 'Node.js',
    cat: 'APIs & Bots',
    group: 'backend',
    level: 88,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
    useCase: 'Servicios backend, integraciones REST API, webhooks y bots conectados a WhatsApp.',
    usedIn: ['Bots WhatsApp', 'APIs Comerciales'],
  },
  {
    name: 'PHP',
    cat: 'Sistemas Web',
    group: 'backend',
    level: 86,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
    useCase: 'Sistemas administrativos empresariales, facturación y mantenimiento de plataformas web existentes.',
    usedIn: ['Sistemas Comerciales', 'Web Corporativas'],
  },
  {
    name: 'MySQL',
    cat: 'Bases de Datos',
    group: 'backend',
    level: 90,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
    useCase: 'Modelado relacional para inventarios, facturación, caja, clientes y reportes gerenciales.',
    usedIn: ['Easy Farma', 'Restaurante SaaS', 'Agroacopio'],
  },
  {
    name: 'n8n',
    cat: 'Workflows & Bots',
    group: 'automatizacion',
    level: 92,
    logo: 'https://cdn.simpleicons.org/n8n/EA4B71',
    useCase: 'Orquestación de flujos automáticos conectando WhatsApp, CRM, correos, Google Sheets e IA.',
    usedIn: ['Bots de Ventas', 'Alertas Automáticas'],
  },
  {
    name: 'AppScript',
    cat: 'Google Workspace',
    group: 'automatizacion',
    level: 94,
    logo: 'https://cdn.simpleicons.org/googleappsscript/4285F4',
    useCase: 'Automatización de Google Sheets, Drive, Gmail y creación de webhooks/APIs sin costo de servidor.',
    usedIn: ['Virtual Bingo Pro', 'Sincronización SISMED'],
  },
  {
    name: 'GitHub',
    cat: 'Control & Deploy',
    group: 'automatizacion',
    level: 90,
    logo: 'https://cdn.simpleicons.org/github/white',
    useCase: 'Versionado seguro de código, publicación automatizada con GitHub Actions y GitHub Pages.',
    usedIn: ['Yupana', 'Pagadia', 'Tenlo', 'ToolKit SISMED'],
  },
];
