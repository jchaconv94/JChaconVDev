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
  role: 'Ing. de Sistemas Colegiado • Maestría en TI',
  location: 'San Martín, Perú',
  bio: 'Soy Ingeniero de Sistemas colegiado (CIP N.º 263541) con más de 8 años creando software a medida, aplicativos móviles, automatizaciones con bots, soporte técnico, redes y seguridad informática. Ayudo a negocios, emprendedores e instituciones a ordenar su operación, ahorrar horas de trabajo manual y vender más con tecnología práctica.',
  highlights: [
    'Desarrollo apps y plataformas reales en producción: Yupana + Yupana POS (Yape/Plin y facturación), Khipuy, Pagadia, Tenlo, Inmunia, Serviqo Finanzas, Comprobante OK y EcoPiel.',
    'Resultados medibles y reconocidos: creador de Toolkit SISMED (2.º Puesto Nacional MINSA 2026), reduciendo reportes de 1 día a menos de 1 hora en 7 redes de salud.',
    'Acompañamiento completo sin intermediarios: desde la idea y el diseño hasta la publicación, capacitación, soporte técnico TI, redes y backups automáticos.',
  ],
  credentials: [
    'Colegiado CIP N.º 263541',
    'Egresado Maestría en TI (UNSM)',
    '2.º Puesto Nacional MINSA 2026',
    'Scrum Foundation · Python · IA',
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
    tagline: 'Deja atrás los cuadernos y Excel desordenados con un sistema hecho para tu negocio',
    desc: 'Creo el sistema exacto que tu negocio o institución necesita para controlar ventas, stock, caja, clientes o reportes sin complicaciones. Fácil de usar desde el primer día y adaptado a tu forma real de trabajar.',
    roiBadge: 'Ordena tu negocio',
    responseTime: 'Hecho a medida',
    accentColor: '#22d3ee',
    pose: 'coding',
    effect: 'coding',
    dockSide: 'left',
    speechBubble: 'Programando tu sistema a medida...',
    deliverables: [
      'Sistemas para boticas, restaurantes, tiendas, centros de acopio y oficinas',
      'Control claro de ventas, inventario, caja diaria y reportes en Excel o PDF',
      'Entrega lista para usar y capacitación práctica para ti y tu equipo',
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
    title: 'Aplicaciones Móviles',
    tagline: 'Lleva el control de tu negocio o idea directamente en el celular, estés donde estés',
    desc: 'Desarrollo aplicaciones para celular pensadas para que tú, tu equipo o tus clientes puedan registrar ventas, revisar cobros, consultar información o gestionar pedidos desde cualquier lugar, conectados con tu computadora.',
    roiBadge: 'Desde tu celular',
    responseTime: 'Fácil de usar',
    accentColor: '#a78bfa',
    pose: 'mobile',
    effect: 'mobile',
    dockSide: 'left',
    speechBubble: 'Probando tu app en el móvil...',
    deliverables: [
      'Apps Android y aplicaciones instalables directo desde el navegador',
      'Herramientas móviles para ventas, pedidos, control de caja o trabajo en campo',
      'Sincronización con tu computadora y alertas útiles en el celular',
    ],
    techs: ['Android', 'React', 'PWA', 'AppSheet', 'Firebase', 'Supabase'],
    whatsappMsg:
      'Hola Ing. Jordan, me interesa cotizar una *Aplicación Móvil* para mi negocio o proyecto.',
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
    title: 'Automatización y Bots',
    tagline: 'Atiende clientes las 24 horas y convierte horas de trabajo manual repetitivo en minutos',
    desc: 'No pierdas clientes por responder tarde ni desperdicies tu día copiando datos a mano. Implemento bots de WhatsApp que responden consultas, envían catálogos y registran pedidos al instante, junto con automatizaciones que arman tus reportes, envían recordatorios y respaldan tus archivos en piloto automático.',
    roiBadge: 'Piloto automático',
    responseTime: 'Atención 24/7',
    accentColor: '#ff9f38',
    pose: 'automation',
    effect: 'automation',
    dockSide: 'left',
    speechBubble: 'Programando bots y automatizaciones...',
    deliverables: [
      'Bots de WhatsApp 24/7: responden preguntas frecuentes, envían catálogos y capturan datos del cliente sin demoras',
      'Reportes y consolidados automáticos en Excel, Google Sheets o PDF listos en minutos en vez de horas',
      'Alertas, recordatorios y copias de seguridad automáticas a Google Drive para que nada se olvide ni se pierda',
    ],
    techs: ['Bots WhatsApp', 'n8n', 'Google AppScript', 'AppSheet', 'Python'],
    whatsappMsg:
      'Hola Ing. Jordan, quiero *Automatizar tareas o crear un Bot* para ahorrar tiempo en mi negocio.',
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
    tagline: '¿Tu PC está lenta o falla cuando más la necesitas? La dejamos lista para trabajar',
    desc: 'Brindo mantenimiento, limpieza, reparación e instalación de programas para computadoras, laptops e impresoras de casa u oficina. Resuelvo fallas rápido y te ayudo a prevenir problemas antes de que frenen tu trabajo.',
    roiBadge: 'Equipos al día',
    responseTime: 'Atención rápida',
    accentColor: '#4ade80',
    pose: 'hardware',
    effect: 'hardware',
    dockSide: 'right',
    speechBubble: 'Diagnosticando equipos y hardware...',
    deliverables: [
      'Revisión, mantenimiento y optimización de PCs y laptops lentas',
      'Instalación y configuración de Windows, Office, programas e impresoras',
      'Soporte remoto o presencial y asesoría honesta antes de comprar repuestos',
    ],
    techs: ['PCs y Laptops', 'Windows', 'Office & Programas', 'Impresoras', 'Mantenimiento'],
    whatsappMsg:
      'Hola Ing. Jordan, necesito *Soporte Técnico Informático* para mis equipos u oficina.',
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
    title: 'Consultoría, Redes y Seguridad Informática',
    tagline: 'Cuida la información de tu negocio y mejora la conexión de tu oficina sin enredos',
    desc: 'Te asesoro para elegir las herramientas adecuadas, ordenar tu red WiFi o cableada y proteger tus archivos importantes contra virus, fallas o pérdidas inesperadas mediante respaldos automáticos.',
    roiBadge: 'Protege tus datos',
    responseTime: 'Asesoría clara',
    accentColor: '#fb7185',
    pose: 'server',
    effect: 'server',
    dockSide: 'right',
    speechBubble: 'Auditando redes, backups y seguridad...',
    deliverables: [
      'Respaldos automáticos en Google Drive para no perder información valiosa',
      'Ordenamiento y mejora de redes WiFi/LAN, routers e impresoras compartidas',
      'Instalación de antivirus, revisión de accesos y asesoría tecnológica práctica',
    ],
    techs: ['Redes WiFi/LAN', 'Backups', 'Antivirus', 'Seguridad Básica', 'Asesoría TI'],
    whatsappMsg:
      'Hola Ing. Jordan, busco *Asesoría en Redes, Backups o Seguridad Informática* para mi negocio.',
    roomPin: {
      x: '7.5%',
      y: '41%',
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
    title: 'Diseño de Páginas Web y Catálogos',
    tagline: 'Muestra tu negocio de forma profesional y recibe clientes directo a tu WhatsApp',
    desc: 'Diseño páginas web modernas, rápidas y pensadas para verse bien en cualquier celular. Ideales para presentar tus servicios, mostrar tu catálogo de productos y facilitar que tus clientes te escriban en un clic.',
    roiBadge: 'Más clientes',
    responseTime: 'Lista para compartir',
    accentColor: '#38bdf8',
    pose: 'coding',
    effect: 'coding',
    dockSide: 'left',
    speechBubble: 'Diseñando una web que vende...',
    deliverables: [
      'Páginas web para negocios, profesionales, marcas y catálogos de productos',
      'Botón directo a tu WhatsApp, enlaces a redes y vista pensada para celular',
      'Publicación en internet lista para compartir en WhatsApp, redes y tarjetas',
    ],
    techs: ['Diseño Web', 'Catálogos', 'WhatsApp Directo', 'Vista Móvil', 'SEO Básico'],
    whatsappMsg:
      'Hola Ing. Jordan, quiero cotizar una *Página Web o Catálogo Digital* para mi negocio.',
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
