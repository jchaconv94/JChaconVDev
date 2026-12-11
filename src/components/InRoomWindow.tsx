import React, { useState, useRef } from 'react';
import {
  X,
  CheckCircle2,
  Mail,
  Copy,
  Check,
  Code2,
  Smartphone,
  Cpu,
  Wrench,
  ShieldCheck,
  Globe,
  Linkedin,
  Youtube,
  Facebook,
  Github,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pill,
  Radio,
  HardDriveUpload,
  Gamepad2,
  CreditCard,
  Wallet,
  FileBadge2,
  MapPin,
  Receipt,
  Building2,
  UtensilsCrossed,
  Sprout,
  ShieldPlus,
  Leaf,
  Cross,
  Layers,
  Send,
  PiggyBank,
  BookOpen,
  Pin,
  CheckSquare,
  Lightbulb,
  Award,
  Briefcase,
  GraduationCap,
} from 'lucide-react';
import jordanPortraitImg from '../assets/jordan-neon-portrait.webp';
import {
  ALL_SERVICES,
  PORTFOLIO_PROJECTS,
  TECHNOLOGIES,
  CONTACT_INFO,
  ABOUT_PROFILE,
  NOTEBOOK_DATA,
  ServiceItem,
  PortfolioProject,
  PortfolioCategory,
  TechCategory,
  ProjectIconKey,
  ModalTab,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from '../data/studioData';
import { playPixelBlip, playQuestConfirmSfx } from '../utils/retroAudio';

export const WhatsappIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const TiktokIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

export function getServiceIcon(id: string, className = 'w-4 h-4') {
  switch (id) {
    case 'software':
      return <Code2 className={className} />;
    case 'moviles':
      return <Smartphone className={className} />;
    case 'automatizacion':
      return <Cpu className={className} />;
    case 'soporte':
      return <Wrench className={className} />;
    case 'seguridad':
      return <ShieldCheck className={className} />;
    default:
      return <Globe className={className} />;
  }
}

function ProjectIcon({ project }: { project: PortfolioProject }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.logoUrl && !imgFailed) {
    return (
      <img
        src={project.logoUrl}
        alt={`Icono de ${project.name}`}
        onError={() => setImgFailed(true)}
        className="w-8 h-8 rounded-md object-contain"
      />
    );
  }

  const cls = 'w-5 h-5';
  const renderIcon = (key: ProjectIconKey) => {
    switch (key) {
      case 'yupana':
      case 'yupana-pos':
        return <Wallet className={cls} />;
      case 'khipuy':
        return <PiggyBank className={cls} />;
      case 'pagadia':
        return <CreditCard className={cls} />;
      case 'tenlo':
        return <FileBadge2 className={cls} />;
      case 'inmunia':
        return <ShieldPlus className={cls} />;
      case 'pharmacy-web':
      case 'pharmacy-desktop':
        return <Pill className={cls} />;
      case 'easy-farma':
        return <Cross className={cls} />;
      case 'comprobante-ok':
        return <Receipt className={cls} />;
      case 'serviq':
        return <Building2 className={cls} />;
      case 'restaurante-saas':
        return <UtensilsCrossed className={cls} />;
      case 'agroacopio':
        return <Sprout className={cls} />;
      case 'ecopiel':
        return <Leaf className={cls} />;
      case 'bingo-online':
        return <Radio className={cls} />;
      case 'backup':
        return <HardDriveUpload className={cls} />;
      case 'studio-16bit':
        return <Gamepad2 className={cls} />;
    }
  };

  return <span style={{ color: project.accentColor }}>{renderIcon(project.iconKey)}</span>;
}

interface ServiceDetailWindowProps {
  service: ServiceItem;
  onClose: () => void;
  onSelectService: (serviceId: string) => void;
  onOpenAllServices: () => void;
  sfxEnabled: boolean;
}

export function ServiceDetailWindow({
  service,
  onClose,
  onSelectService,
  onOpenAllServices,
  sfxEnabled,
}: ServiceDetailWindowProps) {
  const currentIdx = ALL_SERVICES.findIndex((s) => s.id === service.id);
  const nextService = ALL_SERVICES[(currentIdx + 1) % ALL_SERVICES.length];

  return (
    <div
      role="dialog"
      aria-label={service.title}
      className="pixel-frame-amber bg-[#101733]/96 flex flex-col max-h-full min-h-0 overflow-hidden anim-window-in"
    >
      {/* Window Title Bar */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#19244d] border-b-2 border-[#050711] shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-6 h-6 bg-[#0b1024] border border-[#050711] flex items-center justify-center shrink-0"
            style={{ color: service.accentColor }}
          >
            {getServiceIcon(service.id, 'w-3.5 h-3.5')}
          </span>
          <span className="font-tech font-bold text-xs text-[#ffc470] uppercase truncate">
            SERVICIO #{service.code} • {service.shortLabel}
          </span>
        </div>
        <button
          id="close-service-window-btn"
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="w-6 h-6 bg-[#0b1024] border border-[#3d4f85] hover:border-[#ff9f38] text-[#ccd6f2] hover:text-white flex items-center justify-center cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 min-h-0 p-3.5 sm:p-4 overflow-y-auto retro-scroll space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="px-2 py-0.5 bg-[#162654] border border-[#38bdf8]/60 font-tech font-bold text-[11px] text-[#67e8f9]">
            {service.roiBadge}
          </span>
          <span className="px-2 py-0.5 bg-[#122b25] border border-[#4ade80]/60 font-tech font-bold text-[11px] text-[#4ade80]">
            {service.responseTime}
          </span>
        </div>

        <div>
          <h2 className="font-tech font-bold text-base sm:text-lg text-[#fff7eb] leading-snug">
            {service.title}
          </h2>
          <p className="text-xs sm:text-sm font-medium text-[#67e8f9] mt-1">
            {service.tagline}
          </p>
          <p className="text-xs sm:text-sm text-[#dbe4fa] leading-relaxed mt-1.5">
            {service.desc}
          </p>
        </div>

        <ul className="space-y-1.5 bg-[#0a1024] border-2 border-[#253363] p-3">
          {service.deliverables.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#fff7eb] leading-snug">
              <CheckCircle2 className="w-4 h-4 text-[#4ade80] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5">
          {service.techs.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 bg-[#0b1024] border border-[#304178] font-tech font-semibold text-[11px] text-[#ccd6f2]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Sticky Footer CTA — 2 Clean Side-by-Side Buttons (Cotizar + Siguiente) */}
      <div className="p-3 bg-[#0c1229] border-t-2 border-[#253363] shrink-0">
        <div className="grid grid-cols-2 gap-2">
          <a
            id="window-quote-whatsapp-btn"
            href={buildWhatsAppUrl(service.whatsappMsg)}
            target="_blank"
            rel="noreferrer"
            onClick={() => playQuestConfirmSfx(sfxEnabled)}
            className="pixel-btn pixel-btn-emerald py-2.5 px-2.5 text-[11px] sm:text-xs"
          >
            <WhatsappIcon className="w-4 h-4 shrink-0" />
            <span className="truncate">COTIZAR WHATSAPP</span>
          </a>
          <button
            type="button"
            onClick={() => onSelectService(nextService.id)}
            className="pixel-btn pixel-btn-cyan py-2.5 px-2.5 text-[11px] sm:text-xs"
          >
            <span className="truncate">SIG: {nextService.shortLabel}</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface MenuModalWindowProps {
  tab: ModalTab;
  visitCount: number | null;
  sfxEnabled: boolean;
  onChangeTab: (tab: ModalTab) => void;
  onSelectService: (serviceId: string) => void;
  onClose: () => void;
  idPrefix?: string;
}

export function MenuModalWindow({
  tab,
  visitCount,
  sfxEnabled,
  onChangeTab,
  onSelectService,
  onClose,
  idPrefix = '',
}: MenuModalWindowProps) {
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioCategory>('todos');
  const [techFilter, setTechFilter] = useState<TechCategory>('todos');
  const [selectedTechName, setSelectedTechName] = useState<string>(TECHNOLOGIES[0].name);
  const [contactServiceId, setContactServiceId] = useState<string>('software');
  const [contactNote, setContactNote] = useState<string>('');
  const [contactSubTab, setContactSubTab] = useState<'cotizar' | 'canales'>('cotizar');
  const [copied, setCopied] = useState<boolean>(false);

  const selectedContactService =
    ALL_SERVICES.find((s) => s.id === contactServiceId) || ALL_SERVICES[0];

  const finalMessage = contactNote.trim()
    ? `Hola Ing. Jordan, me interesa *${selectedContactService.title}*. Mi consulta: "${contactNote.trim()}". ¿Podemos cotizarlo?`
    : selectedContactService.whatsappMsg;

  const filteredProjects =
    portfolioFilter === 'todos'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === portfolioFilter);

  const filteredTechs =
    techFilter === 'todos'
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((t) => t.group === techFilter);

  const activeTech =
    TECHNOLOGIES.find((t) => t.name === selectedTechName) || TECHNOLOGIES[0];

  const handleCopyEmail = () => {
    playQuestConfirmSfx(sfxEnabled);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CONTACT_INFO.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const TABS: { id: ModalTab; label: string }[] = [
    { id: 'portafolio', label: `PORTAFOLIO (${PORTFOLIO_PROJECTS.length})` },
    { id: 'servicios', label: `SERVICIOS (${ALL_SERVICES.length})` },
    { id: 'stack', label: 'STACK' },
    { id: 'sobre', label: 'SOBRE MÍ' },
    { id: 'contacto', label: 'CONTACTO' },
  ];

  const PORTFOLIO_FILTERS: { id: PortfolioCategory; label: string }[] = [
    { id: 'todos', label: `Todos (${PORTFOLIO_PROJECTS.length})` },
    { id: 'movil', label: 'Apps Móviles' },
    { id: 'web-saas', label: 'Sistemas Web & SaaS' },
    { id: 'salud', label: 'Salud & Farmacia' },
    { id: 'automatizacion', label: 'Automatización' },
  ];

  const TECH_FILTERS: { id: TechCategory; label: string }[] = [
    { id: 'todos', label: 'Todas' },
    { id: 'frontend', label: 'Web & Apps' },
    { id: 'backend', label: 'Backend & Datos' },
    { id: 'automatizacion', label: 'Automatización & Flujo' },
  ];

  const activeTabTitle =
    tab === 'portafolio'
      ? `Portafolio (${PORTFOLIO_PROJECTS.length})`
      : tab === 'servicios'
      ? `Servicios (${ALL_SERVICES.length})`
      : tab === 'stack'
      ? 'Stack Tecnológico'
      : tab === 'sobre'
      ? 'Sobre Mí'
      : 'Contacto Directo';

  return (
    <div
      role="dialog"
      aria-label={`Ventana ${tab}`}
      className="flex-1 h-full md:h-auto md:pixel-frame bg-[#0c1228] md:bg-[#101733]/97 flex flex-col max-h-full min-h-0 overflow-hidden anim-window-in"
    >
      {/* Top Bar: Native screen header on Mobile (NO duplicate tabs!) • Full tab bar on Desktop */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#152047] md:bg-[#18234c] border-b-2 border-[#050711] shrink-0">
        {/* Mobile Native Title (no repeated bottom nav tabs!) */}
        <div className="flex md:hidden items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#ff9f38] shrink-0" />
          <span className="font-tech font-bold text-sm text-[#fff7eb] uppercase tracking-wide truncate">
            {activeTabTitle}
          </span>
        </div>

        {/* Desktop Tab Switcher */}
        <div className="hidden md:flex items-center gap-1.5 overflow-x-auto retro-scroll">
          {TABS.map((t) => (
            <button
              key={t.id}
              id={`${idPrefix}modal-tab-${t.id}`}
              type="button"
              onClick={() => {
                playPixelBlip(sfxEnabled);
                onChangeTab(t.id);
              }}
              className={`px-3 py-1.5 font-tech font-bold text-xs uppercase cursor-pointer whitespace-nowrap border-2 transition-colors ${
                tab === t.id
                  ? 'bg-[#ff9f38] text-[#140902] border-[#050711]'
                  : 'bg-[#0c1228] text-[#dbe4fa] border-[#2d3e73] hover:border-[#67e8f9]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          id={`${idPrefix}close-menu-modal-btn`}
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="w-8 h-8 bg-[#0b1024] border border-[#3d4f85] hover:border-[#ff9f38] text-[#ccd6f2] hover:text-white flex items-center justify-center cursor-pointer shrink-0 rounded-md md:rounded-none"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 min-h-0 p-3.5 sm:p-5 overflow-y-auto retro-scroll">
        {/* ==============================================================
            TAB 1: PORTAFOLIO (17 VERIFIED SYSTEMS WITH CLEAN FILTERS)
            ============================================================== */}
        {tab === 'portafolio' && (
          <div className="space-y-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="hidden md:block font-tech font-bold text-xl text-[#fff7eb] uppercase">
                  PORTAFOLIO DE SISTEMAS, APPS Y WEBS ({filteredProjects.length})
                </h2>
                <p className="text-xs sm:text-sm text-[#9eb0db] leading-snug">
                  Aplicativos móviles, plataformas web, salud y automatizaciones en producción.
                </p>
              </div>
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="pixel-btn pixel-btn-slate px-2.5 py-1.5 text-[11px] shrink-0"
              >
                <Github className="w-3.5 h-3.5" />
                <span className="sm:hidden">GITHUB</span>
                <span className="hidden sm:inline">GITHUB.COM/JCHACONV94</span>
              </a>
            </div>

            {/* Single-Row Scrollable Category Filter Strip on Mobile, Wrapped on Desktop */}
            <div className="flex items-center gap-1.5 overflow-x-auto flex-nowrap sm:flex-wrap retro-scroll pb-1">
              {PORTFOLIO_FILTERS.map((f) => {
                const active = portfolioFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      playPixelBlip(sfxEnabled);
                      setPortfolioFilter(f.id);
                    }}
                    className={`px-3 py-1.5 font-tech font-bold text-[11px] sm:text-xs uppercase cursor-pointer whitespace-nowrap shrink-0 border-2 rounded-lg md:rounded-none transition-colors ${
                      active
                        ? 'bg-[#22d3ee] text-[#051221] border-[#050711]'
                        : 'bg-[#121a38] text-[#ccd6f2] border-[#2a3a6d] hover:border-[#67e8f9]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            {/* Redesigned Project Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-[#0b1126] border-2 border-[#273666] hover:border-[#67e8f9] flex flex-col justify-between overflow-hidden transition-colors"
                >
                  {/* Colored Top Accent Bar */}
                  <div
                    className="h-1 w-full"
                    style={{ backgroundColor: project.accentColor }}
                  />

                  <div className="p-3.5 flex flex-col justify-between flex-1 gap-3">
                    <div>
                      <div className="flex items-start gap-3 mb-2.5">
                        <div className="w-11 h-11 bg-[#141d3f] border-2 border-[#304178] flex items-center justify-center shrink-0 p-1.5">
                          <ProjectIcon project={project} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span
                            className="inline-block font-tech font-bold text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-[#131d40] border border-[#2d3e73] mb-1"
                            style={{ color: project.accentColor }}
                          >
                            {project.platformBadge}
                          </span>
                          <h3 className="font-tech font-bold text-sm sm:text-[15px] text-[#fff7eb] leading-snug">
                            {project.name}
                          </h3>
                        </div>
                      </div>

                      <p className="text-xs text-[#ccd6f2] leading-relaxed">
                        {project.desc}
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-2.5 border-t border-[#1e2c57]">
                      <div className="flex flex-wrap gap-1">
                        {project.techs.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 bg-[#131c3d] border border-[#2a3a6d] font-tech font-semibold text-[10px] text-[#dbe4fa]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-1.5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="pixel-btn pixel-btn-cyan flex-1 py-1.5 px-2 text-[10px]"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span>ABRIR WEB</span>
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className={`pixel-btn pixel-btn-slate py-1.5 px-2 text-[10px] ${
                              project.liveUrl ? '' : 'flex-1'
                            }`}
                          >
                            <Github className="w-3 h-3 shrink-0" />
                            <span>GITHUB</span>
                          </a>
                        )}
                        <a
                          href={buildWhatsAppUrl(
                            `Hola Ing. Jordan, vi el proyecto *${project.name}* en tu portafolio y me interesa solicitar una demo o algo similar.`
                          )}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => playQuestConfirmSfx(sfxEnabled)}
                          className={`pixel-btn pixel-btn-emerald py-1.5 px-2.5 text-[10px] ${
                            !project.liveUrl && !project.repoUrl ? 'w-full' : ''
                          }`}
                        >
                          <WhatsappIcon className="w-3.5 h-3.5 shrink-0" />
                          <span>{project.liveUrl ? 'SIMILAR' : 'PEDIR DEMO'}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ==============================================================
            TAB 2: SERVICIOS (6 AUTHENTIC SERVICES — NO SERVIDORES/CLOUD)
            ============================================================== */}
        {tab === 'servicios' && (
          <div className="space-y-3.5">
            <div>
              <h2 className="font-tech font-bold text-lg sm:text-xl text-[#fff7eb] uppercase">
                MIS SERVICIOS ({ALL_SERVICES.length} ÁREAS)
              </h2>
              <p className="text-xs sm:text-sm text-[#9eb0db] mt-0.5">
                Toca cualquier servicio para ver a Jordan en acción en su estación y cotizar directo por WhatsApp.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ALL_SERVICES.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-[#0b1126] border-2 border-[#2a3a6d] hover:border-[#ff9f38] p-3.5 flex flex-col justify-between gap-3 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className="inline-flex items-center gap-1.5 font-tech font-bold text-xs uppercase"
                        style={{ color: srv.accentColor }}
                      >
                        {getServiceIcon(srv.id, 'w-4 h-4')}
                        <span>{srv.shortLabel}</span>
                      </span>
                      <span className="font-tech font-semibold text-[11px] text-[#4ade80]">
                        {srv.roiBadge}
                      </span>
                    </div>
                    <h3 className="font-tech font-bold text-sm sm:text-[15px] text-[#fff7eb] leading-snug">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-[#ccd6f2] mt-1 leading-relaxed">
                      {srv.tagline}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectService(srv.id)}
                      className="pixel-btn pixel-btn-cyan flex-1 py-1.5 px-2 text-[11px]"
                    >
                      <span>VER EN CUARTO</span>
                    </button>
                    <a
                      href={buildWhatsAppUrl(srv.whatsappMsg)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => playQuestConfirmSfx(sfxEnabled)}
                      className="pixel-btn pixel-btn-emerald py-1.5 px-2.5 text-[11px]"
                    >
                      <WhatsappIcon className="w-3.5 h-3.5" />
                      <span>COTIZAR</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==============================================================
            TAB 3: INTERACTIVE TECH STACK INSPECTOR
            Mobile: Top horizontal tech carousel + instant detail card below (zero scroll ping-pong!)
            Desktop: Category filters + detail inspector + 4-column interactive grid
            ============================================================== */}
        {tab === 'stack' && (() => {
          const activeIdx = Math.max(
            0,
            TECHNOLOGIES.findIndex((t) => t.name === activeTech.name)
          );
          const prevTech =
            TECHNOLOGIES[(activeIdx - 1 + TECHNOLOGIES.length) % TECHNOLOGIES.length];
          const nextTech = TECHNOLOGIES[(activeIdx + 1) % TECHNOLOGIES.length];

          return (
            <div className="space-y-3.5">
              {/* Desktop Header + Category Filters */}
              <div className="hidden md:flex items-end justify-between gap-2">
                <div>
                  <h2 className="font-tech font-bold text-xl text-[#fff7eb] uppercase">
                    STACK TECNOLÓGICO INTERACTIVO
                  </h2>
                  <p className="text-sm text-[#9eb0db]">
                    Haz clic en cualquier herramienta para ver cómo la aplico en proyectos reales.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {TECH_FILTERS.map((tf) => (
                    <button
                      key={tf.id}
                      type="button"
                      onClick={() => {
                        playPixelBlip(sfxEnabled);
                        setTechFilter(tf.id);
                      }}
                      className={`px-3 py-1.5 font-tech font-bold text-[11px] uppercase cursor-pointer whitespace-nowrap border-2 transition-colors ${
                        techFilter === tf.id
                          ? 'bg-[#22d3ee] text-[#051221] border-[#050711]'
                          : 'bg-[#121a38] text-[#ccd6f2] border-[#2a3a6d] hover:border-[#67e8f9]'
                      }`}
                    >
                      {tf.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Top Horizontal Tech Carousel (replaces filters + bottom grid -> ZERO scroll ping-pong!) */}
              <div className="md:hidden space-y-2">
                <div className="flex items-center justify-between text-[11px] font-tech font-bold text-[#9eb0db] uppercase">
                  <span>DESLIZA Y TOCA UNA TECNOLOGÍA</span>
                  <span className="text-[#ffc470]">
                    {activeIdx + 1} / {TECHNOLOGIES.length}
                  </span>
                </div>
                <div
                  id={`${idPrefix}stack-carousel`}
                  className="flex items-center gap-2 overflow-x-auto flex-nowrap retro-scroll pb-1.5"
                >
                  {TECHNOLOGIES.map((tech) => {
                    const isSelected = tech.name === activeTech.name;
                    return (
                      <button
                        key={`mob-stack-${tech.name}`}
                        type="button"
                        onClick={() => {
                          playPixelBlip(sfxEnabled);
                          setSelectedTechName(tech.name);
                        }}
                        className={`flex flex-col items-center justify-center gap-1.5 px-3 py-2.5 min-w-[78px] rounded-xl border-2 shrink-0 cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#1b2b5e] border-[#ff9f38] shadow-[0_3px_0_#050711]'
                            : 'bg-[#121a38] border-[#2a3a6d]'
                        }`}
                      >
                        <img
                          src={tech.logo}
                          alt={tech.name}
                          className="w-7 h-7 object-contain"
                          referrerPolicy="no-referrer"
                        />
                        <span
                          className={`font-tech font-bold text-[10px] whitespace-nowrap ${
                            isSelected ? 'text-[#ffc470]' : 'text-[#dbe4fa]'
                          }`}
                        >
                          {tech.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Tech Detail Inspector Card */}
              <div className="bg-[#0b1126] border-2 border-[#ff9f38] p-4 grid md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-8 flex items-start gap-3.5">
                  <div className="w-14 h-14 bg-[#141d3f] border-2 border-[#3d4f85] flex items-center justify-center p-2.5 shrink-0">
                    <img
                      src={activeTech.logo}
                      alt={activeTech.name}
                      className="w-9 h-9 object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-tech font-bold text-base sm:text-lg text-[#fff7eb]">
                        {activeTech.name}
                      </h3>
                      <span className="px-2 py-0.5 bg-[#162654] border border-[#38bdf8]/60 font-tech font-bold text-[10px] text-[#67e8f9] uppercase">
                        {activeTech.cat}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#dbe4fa] leading-relaxed">
                      {activeTech.useCase}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="font-tech font-bold text-[10px] text-[#9eb0db] uppercase">
                        APLICADO EN:
                      </span>
                      {activeTech.usedIn.map((proj) => (
                        <span
                          key={proj}
                          className="px-2 py-0.5 bg-[#141d3f] border border-[#2d3e73] font-tech font-semibold text-[10px] text-[#ffc470]"
                        >
                          {proj}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 space-y-2.5 border-t md:border-t-0 md:border-l border-[#253363] pt-3 md:pt-0 md:pl-4">
                  <div>
                    <div className="flex justify-between font-tech font-bold text-[11px] mb-1">
                      <span className="text-[#9eb0db]">DOMINIO PRÁCTICO</span>
                      <span className="text-[#4ade80]">{activeTech.level}%</span>
                    </div>
                    <div className="h-3 bg-[#070b1a] border-2 border-[#3d4f85] p-[1px]">
                      <div
                        className="h-full bg-[#22c55e] transition-all duration-300"
                        style={{ width: `${activeTech.level}%` }}
                      />
                    </div>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      `Hola Ing. Jordan, necesito desarrollar o mejorar un proyecto usando *${activeTech.name}*.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playQuestConfirmSfx(sfxEnabled)}
                    className="pixel-btn pixel-btn-emerald w-full py-2.5 px-3 text-[11px]"
                  >
                    <WhatsappIcon className="w-3.5 h-3.5" />
                    <span>COTIZAR CON {activeTech.name}</span>
                  </a>
                </div>
              </div>

              {/* Mobile Quick Prev / Next Tech Buttons */}
              <div className="grid grid-cols-2 gap-2 md:hidden">
                <button
                  type="button"
                  onClick={() => {
                    playPixelBlip(sfxEnabled);
                    setSelectedTechName(prevTech.name);
                  }}
                  className="pixel-btn pixel-btn-slate py-2 px-3 text-[11px] rounded-lg"
                >
                  <ChevronLeft className="w-4 h-4 shrink-0" />
                  <span className="truncate">{prevTech.name}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playPixelBlip(sfxEnabled);
                    setSelectedTechName(nextTech.name);
                  }}
                  className="pixel-btn pixel-btn-cyan py-2 px-3 text-[11px] rounded-lg"
                >
                  <span className="truncate">{nextTech.name}</span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              </div>

              {/* Desktop 4-Column Interactive Selectable Grid */}
              <div className="hidden md:grid md:grid-cols-4 gap-2.5">
                {filteredTechs.map((tech) => {
                  const isSelected = tech.name === activeTech.name;
                  return (
                    <button
                      key={tech.name}
                      type="button"
                      onClick={() => {
                        playPixelBlip(sfxEnabled);
                        setSelectedTechName(tech.name);
                      }}
                      className={`p-3 border-2 text-left cursor-pointer transition-all flex items-center gap-3 ${
                        isSelected
                          ? 'bg-[#1a2857] border-[#ff9f38] shadow-[0_3px_0_#050711]'
                          : 'bg-[#0b1126] border-[#2a3a6d] hover:border-[#67e8f9]'
                      }`}
                    >
                      <div className="w-10 h-10 bg-[#141d3f] border border-[#304178] flex items-center justify-center p-1.5 shrink-0">
                        <img
                          src={tech.logo}
                          alt={tech.name}
                          className="w-6 h-6 object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-tech font-bold text-xs text-[#fff7eb] truncate">
                          {tech.name}
                        </div>
                        <div className="text-[11px] text-[#9eb0db] truncate">
                          {tech.cat}
                        </div>
                        <div className="mt-1.5 h-1.5 bg-[#070b1a] w-full overflow-hidden">
                          <div
                            className="h-full bg-[#22d3ee]"
                            style={{ width: `${tech.level}%` }}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* ==============================================================
            TAB 4: SOBRE MÍ (CLIENT-FOCUSED PROFILE + CENTERED PORTRAIT)
            ============================================================== */}
        {tab === 'sobre' && (
          <div className="space-y-4">
            {/* Hero Profile Card — Portrait Centered Vertically on Desktop & Horizontally on Mobile */}
            <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-5 bg-[#0b1126] border-2 border-[#2a3a6d] p-4 sm:p-5">
              <img
                src={jordanPortraitImg}
                alt={ABOUT_PROFILE.fullName}
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover object-center shrink-0 shadow-[0_0_24px_rgba(34,211,238,0.32)]"
              />
              <div className="space-y-2 min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="inline-block px-2.5 py-0.5 bg-[#162654] border border-[#38bdf8] font-tech font-bold text-[11px] text-[#67e8f9] uppercase">
                    {ABOUT_PROFILE.cip}
                  </span>
                  <span className="inline-block px-2.5 py-0.5 bg-[#1b2e23] border border-[#22c55e] font-tech font-bold text-[11px] text-[#4ade80] uppercase">
                    {ABOUT_PROFILE.role}
                  </span>
                  <span className="inline-flex items-center gap-1 font-tech font-semibold text-xs text-[#ffc470]">
                    <MapPin className="w-3.5 h-3.5" />
                    {ABOUT_PROFILE.location}
                  </span>
                </div>
                <h2 className="font-tech font-bold text-xl text-[#fff7eb] uppercase">
                  {ABOUT_PROFILE.fullName}
                </h2>
                <p className="text-xs sm:text-sm text-[#dbe4fa] leading-relaxed">
                  {ABOUT_PROFILE.bio}
                </p>
              </div>
            </div>

            {/* Key KPI Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 text-center">
              <div className="p-3 bg-[#0b1126] border-2 border-[#2a3a6d]">
                <div className="font-tech font-bold text-xl text-[#ffc470]">+8</div>
                <div className="font-tech font-bold text-[11px] text-[#9eb0db]">AÑOS EXP</div>
              </div>
              <div className="p-3 bg-[#0b1126] border-2 border-[#2a3a6d]">
                <div className="font-tech font-bold text-xl text-[#4ade80]">2.º</div>
                <div className="font-tech font-bold text-[11px] text-[#9eb0db]">MINSA 2026</div>
              </div>
              <div className="p-3 bg-[#0b1126] border-2 border-[#2a3a6d]">
                <div className="font-tech font-bold text-xl text-[#a78bfa]">
                  {PORTFOLIO_PROJECTS.length}
                </div>
                <div className="font-tech font-bold text-[11px] text-[#9eb0db]">SISTEMAS &amp; APPS</div>
              </div>
              <div className="p-3 bg-[#0b1126] border-2 border-[#2a3a6d]">
                <div className="font-tech font-bold text-xl text-[#67e8f9]">
                  {visitCount !== null ? visitCount.toLocaleString() : '142'}
                </div>
                <div className="font-tech font-bold text-[11px] text-[#9eb0db]">VISITAS LIVE</div>
              </div>
            </div>

            {/* Client Value & Professional Credibility (Clean, Concise 2-Column Split) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 bg-[#0b1126] border-2 border-[#2a3a6d] p-4 space-y-2.5">
                <div className="font-tech font-bold text-xs text-[#ffc470] uppercase flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  <span>QUÉ CONSTRUYO Y CÓMO TE AYUDO</span>
                </div>
                <ul className="space-y-2">
                  {ABOUT_PROFILE.highlights.map((hl, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#dbe4fa] leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#4ade80] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 bg-[#0b1126] border-2 border-[#2a3a6d] p-4 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="font-tech font-bold text-xs text-[#67e8f9] uppercase flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4" />
                    <span>RESPALDO PROFESIONAL</span>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {ABOUT_PROFILE.credentials.map((cred) => (
                      <div
                        key={cred}
                        className="px-2.5 py-1.5 bg-[#131d40] border border-[#2d3e73] font-tech font-semibold text-xs text-[#dbe4fa] flex items-center gap-2"
                      >
                        <Briefcase className="w-3.5 h-3.5 text-[#ffc470] shrink-0" />
                        <span>{cred}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* All Social Links Preserved */}
                <div className="pt-2.5 border-t border-[#243261] space-y-2">
                  <div className="font-tech font-bold text-[11px] text-[#9eb0db] uppercase">
                    REDES Y CONTACTO DIRECTO
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-cyan px-2 py-1.5 text-[11px]">
                      <Linkedin className="w-3.5 h-3.5 shrink-0" />
                      <span>LINKEDIN</span>
                    </a>
                    <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-slate px-2 py-1.5 text-[11px]">
                      <Github className="w-3.5 h-3.5 shrink-0" />
                      <span>GITHUB</span>
                    </a>
                    <a href={CONTACT_INFO.youtube} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-slate px-2 py-1.5 text-[11px]">
                      <Youtube className="w-3.5 h-3.5 text-[#fb7185] shrink-0" />
                      <span>YOUTUBE</span>
                    </a>
                    <a href={CONTACT_INFO.tiktok} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-slate px-2 py-1.5 text-[11px]">
                      <TiktokIcon className="w-3.5 h-3.5 text-[#f472b6] shrink-0" />
                      <span>TIKTOK</span>
                    </a>
                    <a href={CONTACT_INFO.facebook} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-slate px-2 py-1.5 text-[11px]">
                      <Facebook className="w-3.5 h-3.5 text-[#60a5fa] shrink-0" />
                      <span>FACEBOOK</span>
                    </a>
                    <a href={buildWhatsAppUrl()} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-emerald px-2 py-1.5 text-[11px]">
                      <WhatsappIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>WHATSAPP</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==============================================================
            TAB 5: REDESIGNED 2-COLUMN FAST CONTACT & SOCIAL HUB
            ============================================================== */}
        {tab === 'contacto' && (
          <div className="space-y-3.5 lg:space-y-0">
            {/* Mobile-only Segmented Tabs: Cotizar Proyecto | Canales y Redes */}
            <div className="grid grid-cols-2 gap-2 lg:hidden">
              <button
                id={`${idPrefix}contact-tab-cotizar`}
                type="button"
                onClick={() => {
                  playPixelBlip(sfxEnabled);
                  setContactSubTab('cotizar');
                }}
                className={`py-2.5 px-3 font-tech font-bold text-xs uppercase rounded-lg border-2 cursor-pointer transition-colors ${
                  contactSubTab === 'cotizar'
                    ? 'bg-[#ff9f38] text-[#140902] border-[#050711] shadow-[0_3px_0_#050711]'
                    : 'bg-[#121a38] text-[#cbd5e1] border-[#2a3a6d]'
                }`}
              >
                Cotizar Proyecto
              </button>
              <button
                id={`${idPrefix}contact-tab-canales`}
                type="button"
                onClick={() => {
                  playPixelBlip(sfxEnabled);
                  setContactSubTab('canales');
                }}
                className={`py-2.5 px-3 font-tech font-bold text-xs uppercase rounded-lg border-2 cursor-pointer transition-colors ${
                  contactSubTab === 'canales'
                    ? 'bg-[#22d3ee] text-[#051018] border-[#050711] shadow-[0_3px_0_#050711]'
                    : 'bg-[#121a38] text-[#cbd5e1] border-[#2a3a6d]'
                }`}
              >
                Canales y Redes
              </button>
            </div>

            <div className="grid lg:grid-cols-12 gap-5 items-start">
              {/* Left 7 cols: 10-Second Quote Builder */}
              <div
                className={`lg:col-span-7 bg-[#0b1126] border-2 border-[#ff9f38] p-4 sm:p-5 space-y-4 ${
                  contactSubTab === 'cotizar' ? 'block' : 'hidden lg:block'
                }`}
              >
                <div>
                  <h2 className="font-tech font-bold text-lg sm:text-xl text-[#fff7eb] uppercase">
                    COTIZA TU PROYECTO EN 10 SEGUNDOS
                  </h2>
                  <p className="text-xs sm:text-sm text-[#9eb0db] mt-0.5">
                    Elige el servicio, cuéntame brevemente qué necesitas y envíamelo directo a WhatsApp.
                  </p>
                </div>

                <div>
                  <label className="block font-tech font-bold text-[11px] text-[#67e8f9] uppercase mb-2">
                    1. SELECCIONA EL SERVICIO
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {ALL_SERVICES.map((srv) => {
                      const active = contactServiceId === srv.id;
                      return (
                        <button
                          key={`ct-${srv.id}`}
                          type="button"
                          onClick={() => {
                            playPixelBlip(sfxEnabled);
                            setContactServiceId(srv.id);
                          }}
                          className={`p-2.5 font-tech font-bold text-xs text-left cursor-pointer border-2 transition-colors flex items-center gap-1.5 ${
                            active
                              ? 'bg-[#ff9f38] text-[#140902] border-[#050711]'
                              : 'bg-[#121a38] text-[#dbe4fa] border-[#2a3a6d] hover:border-[#67e8f9]'
                          }`}
                        >
                          <span className="truncate">{srv.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${idPrefix}modal-contact-note`}
                    className="block font-tech font-bold text-[11px] text-[#67e8f9] uppercase mb-2"
                  >
                    2. CUÉNTAME TU IDEA O REQUERIMIENTO (OPCIONAL)
                  </label>
                  <textarea
                    id={`${idPrefix}modal-contact-note`}
                    rows={3}
                    value={contactNote}
                    onChange={(e) => setContactNote(e.target.value)}
                    placeholder="Ej: Necesito una app móvil o sistema web para mi negocio, bot de WhatsApp o soporte técnico..."
                    className="w-full px-3.5 py-2.5 bg-[#070b1a] border-2 border-[#3d4f85] focus:border-[#ff9f38] focus:outline-none text-sm text-[#fff7eb] placeholder-[#6d7ea8] resize-none"
                  />
                </div>

                <div className="space-y-2.5">
                  <a
                    id={`${idPrefix}modal-whatsapp-send`}
                    href={buildWhatsAppUrl(finalMessage)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playQuestConfirmSfx(sfxEnabled)}
                    className="pixel-btn pixel-btn-emerald w-full py-3 px-4 text-xs sm:text-sm"
                  >
                    <WhatsappIcon className="w-4 h-4 shrink-0" />
                    <span>ENVIAR A WHATSAPP ({CONTACT_INFO.whatsappDisplay})</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={buildMailtoUrl(`Cotización: ${selectedContactService.title}`, finalMessage)}
                      className="pixel-btn pixel-btn-cyan py-2.5 px-3 text-xs"
                    >
                      <Send className="w-3.5 h-3.5 shrink-0" />
                      <span>ENVIAR CORREO</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="pixel-btn pixel-btn-slate py-2.5 px-3 text-xs"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#4ade80]" />
                          <span className="text-[#4ade80]">EMAIL COPIADO</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#ffc470]" />
                          <span>COPIAR CORREO</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 5 cols: Direct Channels & Social Networks */}
              <div
                className={`lg:col-span-5 space-y-3 ${
                  contactSubTab === 'canales' ? 'block' : 'hidden lg:block'
                }`}
              >
                <div className="bg-[#0b1126] border-2 border-[#2a3a6d] p-4 space-y-3">
                  <div className="font-tech font-bold text-xs text-[#ffc470] uppercase">
                    CANALES DIRECTOS
                  </div>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 p-3 bg-[#102920] border-2 border-[#22c55e] hover:brightness-110 transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <WhatsappIcon className="w-5 h-5 text-[#4ade80] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-tech font-bold text-[10px] text-[#86efac] uppercase">
                          WHATSAPP DIRECTO
                        </div>
                        <div className="font-tech font-bold text-sm text-white truncate">
                          {CONTACT_INFO.whatsappDisplay}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#4ade80] shrink-0" />
                  </a>

                  <a
                    href={buildMailtoUrl()}
                    className="flex items-center justify-between gap-3 p-3 bg-[#121c3e] border-2 border-[#38bdf8]/60 hover:border-[#67e8f9] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="w-5 h-5 text-[#67e8f9] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-tech font-bold text-[10px] text-[#9eb0db] uppercase">
                          CORREO ELECTRÓNICO
                        </div>
                        <div className="font-tech font-bold text-xs sm:text-sm text-white truncate">
                          {CONTACT_INFO.email}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#67e8f9] shrink-0" />
                  </a>
                </div>

                <div className="bg-[#0b1126] border-2 border-[#2a3a6d] p-4 space-y-2.5">
                  <div className="font-tech font-bold text-xs text-[#ffc470] uppercase">
                    REDES PROFESIONALES Y CONTENIDO
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-slate py-2 px-2.5 text-[11px] justify-start">
                      <Linkedin className="w-4 h-4 text-[#38bdf8] shrink-0" />
                      <span className="truncate">LinkedIn</span>
                    </a>
                    <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-slate py-2 px-2.5 text-[11px] justify-start">
                      <Github className="w-4 h-4 text-[#fff7eb] shrink-0" />
                      <span className="truncate">GitHub</span>
                    </a>
                    <a href={CONTACT_INFO.youtube} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-slate py-2 px-2.5 text-[11px] justify-start">
                      <Youtube className="w-4 h-4 text-[#fb7185] shrink-0" />
                      <span className="truncate">YouTube</span>
                    </a>
                    <a href={CONTACT_INFO.tiktok} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-slate py-2 px-2.5 text-[11px] justify-start">
                      <TiktokIcon className="w-4 h-4 text-[#f472b6] shrink-0" />
                      <span className="truncate">@jordanduk</span>
                    </a>
                    <a href={CONTACT_INFO.facebook} target="_blank" rel="noreferrer" className="pixel-btn pixel-btn-slate py-2 px-2.5 text-[11px] justify-start col-span-2">
                      <Facebook className="w-4 h-4 text-[#60a5fa] shrink-0" />
                      <span className="truncate">Facebook · owoweb</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface NotebookModalWindowProps {
  sfxEnabled: boolean;
  onClose: () => void;
  onOpenPortfolio: () => void;
  idPrefix?: string;
}

export function NotebookModalWindow({
  sfxEnabled,
  onClose,
  onOpenPortfolio,
  idPrefix = '',
}: NotebookModalWindowProps) {
  const [mobilePageIndex, setMobilePageIndex] = useState<0 | 1>(0);
  const swipeTrackRef = useRef<HTMLDivElement | null>(null);

  const goToMobilePage = (pageIdx: 0 | 1) => {
    playPixelBlip(sfxEnabled);
    setMobilePageIndex(pageIdx);
    const track = swipeTrackRef.current;
    if (track) {
      track.scrollTo({
        left: pageIdx * track.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleMobileScroll = () => {
    const track = swipeTrackRef.current;
    if (!track || track.clientWidth === 0) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth) === 1 ? 1 : 0;
    if (idx !== mobilePageIndex) {
      setMobilePageIndex(idx);
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Proceso de trabajo — Cuaderno de ingeniería"
      className="flex-1 h-full md:h-auto md:pixel-frame bg-[#1a223f] flex flex-col max-h-full min-h-0 overflow-hidden anim-window-in"
    >
      {/* Notebook Leather Cover Top Bar */}
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#111830] border-b-[3px] border-[#050711] shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 bg-[#ff9f38] text-[#140902] border-2 border-[#050711] flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="font-tech font-bold text-sm sm:text-base text-[#fff7eb] uppercase leading-tight truncate">
              {NOTEBOOK_DATA.title}
            </h2>
            <p className="text-[11px] text-[#9eb0db] truncate">
              {NOTEBOOK_DATA.subtitle}
            </p>
          </div>
        </div>
        <button
          id={`${idPrefix}close-notebook-modal-btn`}
          type="button"
          onClick={onClose}
          aria-label="Cerrar cuaderno"
          className="w-8 h-8 bg-[#0b1024] border-2 border-[#3d4f85] hover:border-[#ff9f38] text-[#ccd6f2] hover:text-white flex items-center justify-center cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Mobile Slim Page-Indicator Bar: top-left "Pág. 1 de 2" + subtle swipe cue */}
      <div className="flex md:hidden items-center justify-between gap-2 px-3.5 py-1.5 bg-[#141c38] border-b-2 border-[#050711] shrink-0">
        <span
          id={`${idPrefix}notebook-page-counter`}
          className="font-tech font-bold text-xs text-[#ffc470] tracking-wide"
        >
          Pág. {mobilePageIndex + 1} de 2
        </span>
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1" aria-hidden="true">
            <span
              className={`h-1.5 rounded-full transition-all ${
                mobilePageIndex === 0 ? 'w-4 bg-[#ff9f38]' : 'w-1.5 bg-[#485b96]'
              }`}
            />
            <span
              className={`h-1.5 rounded-full transition-all ${
                mobilePageIndex === 1 ? 'w-4 bg-[#ff9f38]' : 'w-1.5 bg-[#485b96]'
              }`}
            />
          </div>
          <button
            id={`${idPrefix}notebook-flip-btn`}
            type="button"
            onClick={() => goToMobilePage(mobilePageIndex === 0 ? 1 : 0)}
            className="inline-flex items-center gap-0.5 font-tech font-bold text-[11px] text-[#67e8f9] cursor-pointer"
          >
            {mobilePageIndex === 0 ? (
              <>
                <span>Desliza</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Anterior</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Open Two-Page Spiral Notebook Body:
          - Mobile: Real horizontal swipeable notebook sheets (snap-x snap-mandatory)
          - Desktop: Open side-by-side 2-page spread with center spiral rings */}
      <div className="flex-1 min-h-0 flex flex-col md:block md:overflow-y-auto retro-scroll p-2.5 sm:p-4 bg-[#1c2547]">
        <div className="relative flex-1 min-h-0 flex md:block border-[3px] border-[#050711] shadow-[0_8px_0_rgba(5,7,17,0.7)] bg-[#2a3358] overflow-hidden">
          {/* Center Spiral Rings (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:flex flex-col justify-evenly items-center absolute top-3 bottom-3 left-1/2 -translate-x-1/2 z-20 w-7 pointer-events-none"
          >
            {Array.from({ length: 11 }).map((_, idx) => (
              <div key={idx} className="w-7 h-3 flex items-center justify-between">
                <span className="w-2 h-2 rounded-full bg-[#1a223f] border border-[#050711]" />
                <span className="flex-1 h-1.5 -mx-1 bg-gradient-to-b from-[#cbd5e1] via-[#64748b] to-[#1e293b] rounded-full border border-[#050711]" />
                <span className="w-2 h-2 rounded-full bg-[#1a223f] border border-[#050711]" />
              </div>
            ))}
          </div>

          <div
            ref={swipeTrackRef}
            id={`${idPrefix}notebook-swipe-track`}
            onScroll={handleMobileScroll}
            className="flex md:grid md:grid-cols-2 w-full h-full md:h-auto overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar scroll-smooth"
          >
            {/* PAGE 1: CÓMO TRABAJO (4-STEP PROCESS) */}
            <div className="notebook-paper relative w-full shrink-0 snap-center overflow-y-auto md:overflow-visible p-4 sm:p-5 pl-11 sm:pl-12 md:pr-8 border-r-2 border-[#d4c4a2] shadow-[inset_-14px_0_18px_-14px_rgba(15,23,42,0.3)] md:shadow-none">
              <div className="flex items-center justify-between gap-2 pb-1.5 mb-2.5 border-b-2 border-[#1e293b]/20">
                <div className="flex items-center gap-2 font-tech font-bold text-sm text-[#102a5c] uppercase">
                  <Lightbulb className="w-4 h-4 text-[#d97706]" />
                  <span>CÓMO TRABAJO CONTIGO</span>
                </div>
                <span className="hidden md:inline font-arcade text-xs text-[#64748b]">PÁG. 01</span>
              </div>

              <div className="space-y-3">
                {NOTEBOOK_DATA.workSteps.map((item) => (
                  <div key={item.step} className="flex items-start gap-2.5">
                    <span className="w-6 h-6 bg-[#102a5c] text-[#fff7eb] font-tech font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5 shadow-[0_2px_0_#050711]">
                      {item.step}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-tech font-bold text-[13px] text-[#0f172a] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#334155] leading-relaxed mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Subtle Page-Turn Cue at bottom-right of Sheet 1 */}
              <div className="md:hidden mt-4 pt-2 border-t border-[#cbb78b]/60 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => goToMobilePage(1)}
                  className="inline-flex items-center gap-1 font-tech font-bold text-[11px] text-[#102a5c] cursor-pointer"
                >
                  <span>Desliza para ver apuntes clave</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* PAGE 2: KEY NOTES + STICKY NOTE + ACTIVE LAB */}
            <div className="notebook-paper relative w-full shrink-0 snap-center overflow-y-auto md:overflow-visible p-4 sm:p-5 pl-11 sm:pl-12 md:pl-11 shadow-[inset_14px_0_18px_-14px_rgba(15,23,42,0.3)] md:shadow-none">
              <div className="flex items-center justify-between gap-2 pb-1.5 mb-2.5 border-b-2 border-[#1e293b]/20">
                <div className="flex items-center gap-2 font-tech font-bold text-sm text-[#102a5c] uppercase">
                  <CheckSquare className="w-4 h-4 text-[#15803d]" />
                  <span>APUNTES IMPORTANTES</span>
                </div>
                <span className="hidden md:inline font-arcade text-xs text-[#64748b]">PÁG. 02</span>
              </div>

              <ul className="space-y-1.5 mb-3">
                {NOTEBOOK_DATA.quickNotes.map((note, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-[#1e293b] leading-snug"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#16a34a] shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              {/* Yellow Pinned Sticky Note */}
              <div className="relative bg-[#fef08a] border-2 border-[#ca8a04] p-3 shadow-[3px_4px_0_rgba(15,23,42,0.22)] -rotate-[0.5deg] mb-3">
                <div className="flex items-center gap-1.5 font-tech font-bold text-[11px] text-[#854d0e] uppercase mb-1">
                  <Pin className="w-3.5 h-3.5 text-[#dc2626]" />
                  <span>{NOTEBOOK_DATA.stickyNote.label}</span>
                </div>
                <p className="text-xs text-[#422006] leading-snug font-medium">
                  {NOTEBOOK_DATA.stickyNote.text}
                </p>
              </div>

              {/* Active Lab Projects */}
              <div className="bg-[#f2e7cc] border border-[#cbb78b] p-2.5">
                <div className="font-tech font-bold text-[11px] text-[#102a5c] uppercase mb-1">
                  EN PRODUCCIÓN ACTUALMENTE:
                </div>
                <div className="grid grid-cols-1 gap-0.5">
                  {NOTEBOOK_DATA.activeLab.map((item) => (
                    <div key={item} className="text-[11px] text-[#334155] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-[#102a5c] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notebook Footer CTAs — Single row on BOTH mobile and desktop */}
      <div className="px-3 sm:px-4 py-2.5 bg-[#111830] border-t-2 border-[#050711] grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2 shrink-0">
        <button
          id={`${idPrefix}notebook-portfolio-btn`}
          type="button"
          onClick={() => {
            playPixelBlip(sfxEnabled);
            onOpenPortfolio();
          }}
          className="pixel-btn pixel-btn-cyan px-3 sm:px-4 py-2 text-[11px] sm:text-xs"
        >
          <span className="sm:hidden">PORTAFOLIO ({PORTFOLIO_PROJECTS.length})</span>
          <span className="hidden sm:inline">VER PORTAFOLIO ({PORTFOLIO_PROJECTS.length})</span>
        </button>
        <a
          id={`${idPrefix}notebook-whatsapp-btn`}
          href={buildWhatsAppUrl(
            'Hola Ing. Jordan, leí tu cuaderno de proceso de trabajo en tu web y quiero conversar sobre un proyecto.'
          )}
          target="_blank"
          rel="noreferrer"
          onClick={() => playQuestConfirmSfx(sfxEnabled)}
          className="pixel-btn pixel-btn-emerald px-3 sm:px-5 py-2 text-[11px] sm:text-xs"
        >
          <WhatsappIcon className="w-4 h-4 shrink-0" />
          <span className="sm:hidden">WHATSAPP</span>
          <span className="hidden sm:inline">CONVERSAR POR WHATSAPP</span>
        </a>
      </div>
    </div>
  );
}

