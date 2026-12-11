import React, { useState } from 'react';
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
  Server,
  Sparkles,
  Linkedin,
  Youtube,
  Facebook,
  Github,
  ChevronRight,
  ExternalLink,
  Pill,
  Gift,
  Dices,
  Radio,
  HardDriveUpload,
  LayoutGrid,
  Gamepad2,
  CreditCard,
  Wallet,
  FileBadge2,
  MapPin,
} from 'lucide-react';
import jordanPortraitImg from '../assets/jordan-pixel-portrait.webp';
import {
  ALL_SERVICES,
  GITHUB_PROJECTS,
  TECHNOLOGIES,
  CONTACT_INFO,
  ABOUT_PROFILE,
  ServiceItem,
  GitHubProject,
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
    case 'web':
      return <Globe className={className} />;
    default:
      return <Server className={className} />;
  }
}

function ProjectIcon({ project }: { project: GitHubProject }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.logoUrl && !imgFailed) {
    return (
      <img
        src={project.logoUrl}
        alt={`Icono de ${project.name}`}
        onError={() => setImgFailed(true)}
        className="w-7 h-7 object-contain"
        referrerPolicy="no-referrer"
      />
    );
  }

  const cls = 'w-5 h-5';
  const renderIcon = (key: ProjectIconKey) => {
    switch (key) {
      case 'pharmacy-desktop':
        return <Pill className={cls} />;
      case 'gift-web':
        return <Gift className={cls} />;
      case 'bingo':
        return <Dices className={cls} />;
      case 'bingo-online':
        return <Radio className={cls} />;
      case 'backup':
        return <HardDriveUpload className={cls} />;
      case 'pharmacy-web':
        return <Pill className={cls} />;
      case 'portfolio-v1':
        return <LayoutGrid className={cls} />;
      case 'studio-16bit':
        return <Gamepad2 className={cls} />;
      case 'pagadia':
        return <CreditCard className={cls} />;
      case 'yupana':
        return <Wallet className={cls} />;
      case 'tenlo':
        return <FileBadge2 className={cls} />;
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

      {/* Sticky Footer CTA */}
      <div className="p-3 bg-[#0c1229] border-t-2 border-[#253363] space-y-2 shrink-0">
        <a
          id="window-quote-whatsapp-btn"
          href={buildWhatsAppUrl(service.whatsappMsg)}
          target="_blank"
          rel="noreferrer"
          onClick={() => playQuestConfirmSfx(sfxEnabled)}
          className="pixel-btn pixel-btn-emerald w-full py-2.5 px-3 text-xs sm:text-sm"
        >
          <WhatsappIcon className="w-4 h-4 shrink-0" />
          <span>COTIZAR POR WHATSAPP</span>
        </a>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onOpenAllServices}
            className="pixel-btn pixel-btn-slate py-1.5 px-2 text-[11px]"
          >
            <span>VER TODOS ({ALL_SERVICES.length})</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectService(nextService.id)}
            className="pixel-btn pixel-btn-cyan py-1.5 px-2 text-[11px]"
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
}

export function MenuModalWindow({
  tab,
  visitCount,
  sfxEnabled,
  onChangeTab,
  onSelectService,
  onClose,
}: MenuModalWindowProps) {
  const [contactServiceId, setContactServiceId] = useState<string>('software');
  const [contactNote, setContactNote] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const selectedContactService =
    ALL_SERVICES.find((s) => s.id === contactServiceId) || ALL_SERVICES[0];

  const finalMessage = contactNote.trim()
    ? `Hola Ing. Jordan, me interesa *${selectedContactService.title}*. Mi consulta: "${contactNote.trim()}". ¿Podemos cotizarlo?`
    : selectedContactService.whatsappMsg;

  const handleCopyEmail = () => {
    playQuestConfirmSfx(sfxEnabled);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CONTACT_INFO.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const TABS: { id: ModalTab; label: string }[] = [
    { id: 'portafolio', label: `PORTAFOLIO (${GITHUB_PROJECTS.length})` },
    { id: 'servicios', label: 'SERVICIOS' },
    { id: 'stack', label: 'STACK' },
    { id: 'sobre', label: 'SOBRE MÍ' },
    { id: 'contacto', label: 'CONTACTO' },
  ];

  return (
    <div
      role="dialog"
      aria-label={`Ventana ${tab}`}
      className="pixel-frame bg-[#101733]/97 flex flex-col max-h-full min-h-0 overflow-hidden anim-window-in"
    >
      {/* Top Tabs + Close */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#18234c] border-b-2 border-[#050711] shrink-0">
        <div className="flex items-center gap-1.5 overflow-x-auto retro-scroll">
          {TABS.map((t) => (
            <button
              key={t.id}
              id={`modal-tab-${t.id}`}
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
          id="close-menu-modal-btn"
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="w-8 h-8 bg-[#0b1024] border border-[#3d4f85] hover:border-[#ff9f38] text-[#ccd6f2] hover:text-white flex items-center justify-center cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 min-h-0 p-4 sm:p-5 overflow-y-auto retro-scroll">
        {/* TAB 1: ALL SERVICES */}
        {tab === 'servicios' && (
          <div className="space-y-3.5">
            <div>
              <h2 className="font-tech font-bold text-lg sm:text-xl text-[#fff7eb] uppercase">
                CATÁLOGO COMPLETO DE SERVICIOS ({ALL_SERVICES.length})
              </h2>
              <p className="text-xs sm:text-sm text-[#9eb0db] mt-0.5">
                Toca cualquier servicio para ver a Jordan en acción en el cuarto y cotizar directo por WhatsApp.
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

        {/* TAB 2: PORTAFOLIO — ALL 11 REAL GITHUB REPOSITORIES (FIRST TO LATEST) */}
        {tab === 'portafolio' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="font-tech font-bold text-lg sm:text-xl text-[#fff7eb] uppercase">
                  PORTAFOLIO REAL DE GITHUB ({GITHUB_PROJECTS.length} PROYECTOS)
                </h2>
                <p className="text-xs sm:text-sm text-[#9eb0db] mt-0.5">
                  Todos mis sistemas, apps móviles, automatizaciones y webs públicas en orden cronológico (del primero al más reciente).
                </p>
              </div>
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="pixel-btn pixel-btn-slate px-3 py-1.5 text-[11px]"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GITHUB.COM/JCHACONV94</span>
              </a>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {GITHUB_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="bg-[#0b1126] border-2 border-[#2a3a6d] hover:border-[#67e8f9] p-3.5 flex flex-col justify-between gap-3 transition-colors"
                >
                  <div>
                    {/* Header: Project Icon + Order & Date */}
                    <div className="flex items-start justify-between gap-2.5 mb-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-10 h-10 bg-[#141d3f] border-2 border-[#304178] flex items-center justify-center shrink-0 p-1">
                          <ProjectIcon project={project} />
                        </div>
                        <div className="min-w-0">
                          <span
                            className="font-tech font-bold text-[10px] uppercase block truncate"
                            style={{ color: project.accentColor }}
                          >
                            #{project.order} • {project.category}
                          </span>
                          <h3 className="font-tech font-bold text-sm text-[#fff7eb] leading-tight truncate">
                            {project.name}
                          </h3>
                        </div>
                      </div>
                      <span className="px-1.5 py-0.5 bg-[#141d3f] border border-[#2d3e73] font-tech font-semibold text-[10px] text-[#9eb0db] shrink-0">
                        {project.date}
                      </span>
                    </div>

                    <p className="text-xs text-[#ccd6f2] leading-relaxed">
                      {project.desc}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-[#1e2c57]">
                    <div className="flex flex-wrap gap-1">
                      {project.techs.map((t) => (
                        <span
                          key={t}
                          className="px-1.5 py-0.5 bg-[#141d3f] border border-[#2d3e73] font-tech font-semibold text-[10px] text-[#dbe4fa]"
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
                          <span>VER WEB</span>
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`pixel-btn pixel-btn-slate py-1.5 px-2 text-[10px] ${
                          project.liveUrl ? '' : 'flex-1'
                        }`}
                      >
                        <Github className="w-3 h-3 shrink-0" />
                        <span>CÓDIGO</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          `Hola Ing. Jordan, vi tu proyecto *${project.name}* (${project.repoName}) en tu portafolio y me interesa algo similar.`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => playQuestConfirmSfx(sfxEnabled)}
                        className="pixel-btn pixel-btn-emerald py-1.5 px-2.5 text-[10px]"
                        title="Cotizar un proyecto similar por WhatsApp"
                      >
                        <WhatsappIcon className="w-3 h-3 shrink-0" />
                        <span>SIMILAR</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: TECH STACK */}
        {tab === 'stack' && (
          <div className="space-y-3.5">
            <div>
              <h2 className="font-tech font-bold text-lg sm:text-xl text-[#fff7eb] uppercase">
                INVENTARIO TECNOLÓGICO ({TECHNOLOGIES.length} HERRAMIENTAS)
              </h2>
              <p className="text-xs sm:text-sm text-[#9eb0db] mt-0.5">
                Stack moderno y probado para desarrollo web, escritorio, apps móviles, bots e infraestructura.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
              {TECHNOLOGIES.map((tech) => (
                <div
                  key={tech.name}
                  className="bg-[#0b1126] border-2 border-[#2a3a6d] hover:border-[#67e8f9] p-3 flex flex-col items-center text-center gap-1.5 transition-colors"
                >
                  <div className="w-10 h-10 bg-[#141d3f] border border-[#304178] flex items-center justify-center p-1.5">
                    <img
                      src={tech.logo}
                      alt={tech.name}
                      className="w-6 h-6 object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="font-tech font-bold text-xs text-[#fff7eb]">
                    {tech.name}
                  </div>
                  <div className="text-[11px] text-[#9eb0db] leading-none">
                    {tech.cat}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SOBRE MÍ (ENRICHED WITH REAL BIO, LOCATION, PRODUCTS & LINKS) */}
        {tab === 'sobre' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start gap-4 bg-[#0b1126] border-2 border-[#2a3a6d] p-4">
              <img
                src={jordanPortraitImg}
                alt={ABOUT_PROFILE.fullName}
                className="w-20 h-24 object-cover object-top border-2 border-[#050711] shadow-[0_4px_0_#050711] shrink-0"
              />
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block px-2.5 py-0.5 bg-[#162654] border border-[#38bdf8] font-tech font-bold text-[11px] text-[#67e8f9] uppercase">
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

            {/* Key Real Achievements */}
            <div className="bg-[#0b1126] border-2 border-[#2a3a6d] p-4 space-y-2">
              <div className="font-tech font-bold text-xs text-[#ffc470] uppercase">
                EXPERIENCIA Y PRODUCTOS DESTACADOS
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

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 bg-[#0b1126] border-2 border-[#2a3a6d]">
                <div className="font-tech font-bold text-xl text-[#ffc470]">+5</div>
                <div className="font-tech font-bold text-[11px] text-[#9eb0db]">AÑOS EXP</div>
              </div>
              <div className="p-3 bg-[#0b1126] border-2 border-[#2a3a6d]">
                <div className="font-tech font-bold text-xl text-[#4ade80]">+50</div>
                <div className="font-tech font-bold text-[11px] text-[#9eb0db]">PROYECTOS</div>
              </div>
              <div className="p-3 bg-[#0b1126] border-2 border-[#2a3a6d]">
                <div className="font-tech font-bold text-xl text-[#a78bfa]">
                  {GITHUB_PROJECTS.length}
                </div>
                <div className="font-tech font-bold text-[11px] text-[#9eb0db]">REPOS GITHUB</div>
              </div>
              <div className="p-3 bg-[#0b1126] border-2 border-[#2a3a6d]">
                <div className="font-tech font-bold text-xl text-[#67e8f9]">
                  {visitCount !== null ? visitCount.toLocaleString() : '142'}
                </div>
                <div className="font-tech font-bold text-[11px] text-[#9eb0db]">VISITAS LIVE</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="pixel-btn pixel-btn-cyan px-4 py-2 text-xs"
              >
                <Linkedin className="w-4 h-4" />
                <span>VER MI LINKEDIN</span>
              </a>
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="pixel-btn pixel-btn-slate px-4 py-2 text-xs"
              >
                <Github className="w-4 h-4" />
                <span>VER MI GITHUB</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="pixel-btn pixel-btn-emerald px-4 py-2 text-xs"
              >
                <WhatsappIcon className="w-4 h-4" />
                <span>HABLEMOS POR WHATSAPP</span>
              </a>
            </div>
          </div>
        )}

        {/* TAB 5: FAST 10-SECOND CONTACT */}
        {tab === 'contacto' && (
          <div className="space-y-4">
            <div>
              <h2 className="font-tech font-bold text-lg sm:text-xl text-[#fff7eb] uppercase">
                COTIZACIÓN RÁPIDA EN 10 SEGUNDOS
              </h2>
              <p className="text-xs sm:text-sm text-[#9eb0db] mt-0.5">
                Elige tu servicio, escribe una línea opcional y abre tu WhatsApp listo para enviar.
              </p>
            </div>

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
                        : 'bg-[#0b1126] text-[#dbe4fa] border-[#2a3a6d] hover:border-[#67e8f9]'
                    }`}
                  >
                    <span className="truncate">{srv.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <input
              id="modal-contact-note"
              type="text"
              value={contactNote}
              onChange={(e) => setContactNote(e.target.value)}
              placeholder="Ej: Necesito un sistema web / app móvil / bot WhatsApp / soporte..."
              className="w-full px-3.5 py-2.5 bg-[#090e22] border-2 border-[#3d4f85] focus:border-[#ff9f38] focus:outline-none text-sm text-[#fff7eb] placeholder-[#7384b0]"
            />

            <div className="space-y-2.5">
              <a
                id="modal-whatsapp-send"
                href={buildWhatsAppUrl(finalMessage)}
                target="_blank"
                rel="noreferrer"
                onClick={() => playQuestConfirmSfx(sfxEnabled)}
                className="pixel-btn pixel-btn-emerald w-full py-3 px-4 text-xs sm:text-sm"
              >
                <WhatsappIcon className="w-4 h-4 shrink-0" />
                <span>ENVIAR A WHATSAPP ({CONTACT_INFO.whatsappShort})</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={buildMailtoUrl(`Cotización: ${selectedContactService.title}`, finalMessage)}
                  className="pixel-btn pixel-btn-cyan py-2.5 px-3 text-xs"
                >
                  <Mail className="w-4 h-4 shrink-0" />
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
                      <span className="text-[#4ade80]">COPIADO</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#ffc470]" />
                      <span>COPIAR EMAIL</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-3 border-t border-[#253363] flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-[#9eb0db] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#4ade80]" />
                {CONTACT_INFO.email}
              </span>
              <div className="flex items-center gap-2">
                <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn" className="pixel-btn pixel-btn-slate p-2">
                  <Linkedin className="w-4 h-4 text-[#38bdf8]" />
                </a>
                <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub" className="pixel-btn pixel-btn-slate p-2">
                  <Github className="w-4 h-4 text-[#fff7eb]" />
                </a>
                <a href={CONTACT_INFO.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" title="YouTube" className="pixel-btn pixel-btn-slate p-2">
                  <Youtube className="w-4 h-4 text-[#fb7185]" />
                </a>
                <a href={CONTACT_INFO.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok" title="TikTok" className="pixel-btn pixel-btn-slate p-2">
                  <TiktokIcon className="w-4 h-4 text-[#f472b6]" />
                </a>
                <a href={CONTACT_INFO.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook" className="pixel-btn pixel-btn-slate p-2">
                  <Facebook className="w-4 h-4 text-[#60a5fa]" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
