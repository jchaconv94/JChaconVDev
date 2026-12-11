/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Volume2,
  VolumeX,
  Wifi,
  Terminal,
  Heart,
  RotateCcw,
  BookOpen,
  Home,
  Briefcase,
  Layers,
  User,
  Send,
  ArrowLeft,
  Minimize2,
} from 'lucide-react';
import { db } from './firebase';
import { doc, getDoc, setDoc, updateDoc, onSnapshot, increment } from 'firebase/firestore';
import roomIdleImg from './assets/room-idle-16bit.webp';
import roomCodingImg from './assets/room-coding-16bit.webp';
import roomHardwareImg from './assets/room-hardware-16bit.webp';
import roomServerImg from './assets/room-server-16bit.webp';
import roomAutomationImg from './assets/room-automation-16bit.webp';
import roomMobileImg from './assets/room-mobile-16bit.webp';
import {
  ALL_SERVICES,
  PORTFOLIO_PROJECTS,
  ServiceItem,
  ModalTab,
  CharacterPose,
  StationEffect,
  buildWhatsAppUrl,
} from './data/studioData';
import {
  ServiceDetailWindow,
  MenuModalWindow,
  NotebookModalWindow,
  WhatsappIcon,
  getServiceIcon,
} from './components/InRoomWindow';
import { playPixelBlip, playQuestConfirmSfx } from './utils/retroAudio';

export default function App() {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [activeModalTab, setActiveModalTab] = useState<ModalTab | null>(null);
  const [notebookOpen, setNotebookOpen] = useState<boolean>(false);
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(true);
  const [visitCount, setVisitCount] = useState<number | null>(null);
  const [hpLevel, setHpLevel] = useState<number>(88);
  const [coffeeToast, setCoffeeToast] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const hasTriggeredFullscreenRef = useRef<boolean>(false);

  // Sync browser Fullscreen API state (works when exiting via button, ESC, or mobile Back)
  useEffect(() => {
    type WebkitDoc = Document & {
      webkitFullscreenElement?: Element | null;
    };
    const syncFullscreenState = () => {
      const doc = document as WebkitDoc;
      setIsFullscreen(Boolean(doc.fullscreenElement || doc.webkitFullscreenElement));
    };

    syncFullscreenState();
    document.addEventListener('fullscreenchange', syncFullscreenState);
    document.addEventListener('webkitfullscreenchange', syncFullscreenState);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreenState);
      document.removeEventListener('webkitfullscreenchange', syncFullscreenState);
    };
  }, []);

  // Enter fullscreen cleanly ONLY on the very first click of the session
  const handleFirstClickFullscreen = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hasTriggeredFullscreenRef.current) return;

    const target = e.target as HTMLElement | null;
    // Never hijack clicks on external links (WhatsApp, GitHub, demos, mailto)
    if (target?.closest('a')) return;

    hasTriggeredFullscreenRef.current = true;

    type WebkitDoc = Document & {
      webkitFullscreenElement?: Element | null;
    };
    type WebkitEl = HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    const doc = document as WebkitDoc;
    if (doc.fullscreenElement || doc.webkitFullscreenElement) return;

    const rootEl = document.documentElement as WebkitEl;
    try {
      const req = rootEl.requestFullscreen
        ? rootEl.requestFullscreen()
        : rootEl.webkitRequestFullscreen?.();
      if (req && typeof (req as Promise<void>).catch === 'function') {
        (req as Promise<void>).catch(() => {
          // Silently ignore browsers/environments that restrict Fullscreen API (e.g. iOS Safari)
        });
      }
    } catch {
      // Silently ignore unsupported browsers
    }
  };

  const handleExitFullscreen = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    playPixelBlip(sfxEnabled);

    type WebkitDoc = Document & {
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    const doc = document as WebkitDoc;
    try {
      const res = doc.exitFullscreen
        ? doc.exitFullscreen()
        : doc.webkitExitFullscreen?.();
      if (res && typeof (res as Promise<void>).catch === 'function') {
        (res as Promise<void>).catch(() => {});
      }
    } catch {
      // Ignore if already exited
    }
  };

  // Preserve real-time Firebase visitor counter
  useEffect(() => {
    const statsRef = doc(db, 'stats', 'global');

    const incrementVisits = async () => {
      try {
        const docSnap = await getDoc(statsRef);
        if (docSnap.exists()) {
          await updateDoc(statsRef, { visitCount: increment(1) });
        } else {
          await setDoc(statsRef, { visitCount: 1 });
        }
      } catch (error) {
        console.error('Error updating visit count:', error);
      }
    };

    incrementVisits();

    const unsubscribe = onSnapshot(
      statsRef,
      (snap) => {
        if (snap.exists()) {
          setVisitCount(snap.data().visitCount);
        }
      },
      (err) => {
        console.error('Error reading live visit count:', err);
      }
    );

    return () => unsubscribe();
  }, []);

  // Close open windows on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveServiceId(null);
        setActiveModalTab(null);
        setNotebookOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeService: ServiceItem | null = activeServiceId
    ? ALL_SERVICES.find((s) => s.id === activeServiceId) || null
    : null;

  const currentPose: CharacterPose = activeService ? activeService.pose : 'idle';
  const currentEffect: StationEffect = activeService ? activeService.effect : 'none';
  const formattedVisits =
    visitCount !== null ? String(visitCount).padStart(5, '0') : '00142';

  const roomPinnedServices = ALL_SERVICES.filter((s) => s.roomPin);

  const handleSelectService = (id: string) => {
    playPixelBlip(sfxEnabled);
    setActiveModalTab(null);
    setNotebookOpen(false);
    setActiveServiceId(id);
  };

  const handleOpenTab = (tab: ModalTab) => {
    playPixelBlip(sfxEnabled);
    setNotebookOpen(false);
    setActiveModalTab(tab);
  };

  const handleOpenNotebook = () => {
    playQuestConfirmSfx(sfxEnabled);
    setActiveModalTab(null);
    setNotebookOpen(true);
  };

  const handleResetIdle = () => {
    playPixelBlip(sfxEnabled);
    setActiveServiceId(null);
    setActiveModalTab(null);
    setNotebookOpen(false);
  };

  const handleDrinkCoffee = () => {
    playQuestConfirmSfx(sfxEnabled);
    setHpLevel(100);
    setCoffeeToast(true);
    setTimeout(() => setCoffeeToast(false), 2000);
  };

  // Responsive comic speech bubble anchored directly above Jordan's hair in all 6 poses.
  // Outer wrapper handles exact (x, bottom) placement so CSS pop animation NEVER shifts it off-head.
  const bubbleConfig =
    currentPose === 'server'
      ? {
          anchorClass: 'left-[3%] md:left-[17.5%] md:-translate-x-1/2',
          bottom: '67.5%',
          tailClass: 'left-[56px] md:left-1/2 -translate-x-1/2',
        }
      : currentPose === 'hardware'
      ? {
          anchorClass: 'left-[40%] -translate-x-1/2',
          bottom: '63.5%',
          tailClass: 'left-1/2 -translate-x-1/2',
        }
      : currentPose === 'automation'
      ? {
          anchorClass: 'right-[3%] md:right-auto md:left-[72%] md:-translate-x-1/2',
          bottom: '63.5%',
          tailClass: 'right-[97px] md:right-auto md:left-1/2 md:-translate-x-1/2',
        }
      : currentPose === 'mobile'
      ? {
          anchorClass: 'left-[50.5%] -translate-x-1/2',
          bottom: '68.5%',
          tailClass: 'left-1/2 -translate-x-1/2',
        }
      : {
          anchorClass: 'left-[51%] -translate-x-1/2',
          bottom: '68%',
          tailClass: 'left-1/2 -translate-x-1/2',
        };

  const POSE_FRAMES: { pose: CharacterPose; src: string; alt: string }[] = [
    { pose: 'idle', src: roomIdleImg, alt: 'Jordan Chacón en su estudio 16-bit — Bienvenida' },
    { pose: 'coding', src: roomCodingImg, alt: 'Jordan Chacón programando en su laptop' },
    { pose: 'hardware', src: roomHardwareImg, alt: 'Jordan Chacón girando en su silla revisando la PC' },
    { pose: 'server', src: roomServerImg, alt: 'Jordan Chacón de pie revisando el rack de servidores' },
    { pose: 'automation', src: roomAutomationImg, alt: 'Jordan Chacón programando en las computadoras de la derecha' },
    { pose: 'mobile', src: roomMobileImg, alt: 'Jordan Chacón sosteniendo su celular probando una app móvil' },
  ];

  const NAV_ITEMS: { id: ModalTab; label: string }[] = [
    { id: 'portafolio', label: 'PORTAFOLIO' },
    { id: 'servicios', label: 'SERVICIOS' },
    { id: 'stack', label: 'STACK' },
    { id: 'sobre', label: 'SOBRE MÍ' },
    { id: 'contacto', label: 'CONTACTO' },
  ];

  return (
    <div
      onClickCapture={handleFirstClickFullscreen}
      className="h-[100dvh] w-screen flex flex-col bg-[#070b1a] text-[#fff7eb] overflow-hidden select-none"
    >
      {/* ================================================================
          TOP 16-BIT HUD HEADER BAR (EXACT REFERENCE AESTHETIC)
          ================================================================ */}
      <header className="h-12 sm:h-14 bg-[#0d132b] border-b-[3px] border-[#3d4f85] shadow-[0_3px_0_#050711] px-2.5 sm:px-5 flex items-center justify-between gap-2 shrink-0 z-40">
        {/* Left: Name + Heart + HP Bar + Status */}
        <div className="flex flex-col justify-center min-w-0">
          <button
            type="button"
            onClick={handleResetIdle}
            className="text-left font-tech font-bold text-sm sm:text-base md:text-lg text-[#fff7eb] leading-none truncate cursor-pointer hover:text-[#ffc470] transition-colors tracking-wide"
            title="Volver al inicio del cuarto"
          >
            <span className="sm:hidden">ING. JORDAN</span>
            <span className="hidden sm:inline">JORDAN CHACÓN - ING. DE SISTEMAS</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-2.5 mt-1">
            {/* Pixel Heart + HP Energy Bar */}
            <div
              className="flex items-center gap-1.5"
              title={`Energía: ${hpLevel}% (haz clic en la taza de café para recargar)`}
            >
              <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#f43f5e] fill-[#f43f5e] shrink-0" />
              <div className="w-14 sm:w-24 h-2 sm:h-2.5 bg-[#070b1a] border-2 border-[#3d4f85] p-[1px]">
                <div
                  className="h-full bg-[#22c55e] transition-all duration-300"
                  style={{ width: `${hpLevel}%` }}
                />
              </div>
            </div>

            <Wifi className="w-3.5 h-3.5 text-[#67e8f9] hidden sm:block shrink-0" />
            <Terminal className="w-3.5 h-3.5 text-[#8d9dc7] hidden sm:block shrink-0" />

            <span className="font-tech font-bold text-[10px] sm:text-xs text-[#8d9dc7] whitespace-nowrap">
              STATUS:{' '}
              <strong className="text-[#4ade80]">ONLINE</strong>
            </span>
          </div>
        </div>

        {/* Right: Exit Fullscreen (only while fullscreen) + Sound Toggle + COTIZAR AHORA + Mail Icon */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {isFullscreen && (
            <button
              id="hud-exit-fullscreen-btn"
              type="button"
              onClick={handleExitFullscreen}
              aria-label="Volver a pantalla normal"
              title="Salir de pantalla completa"
              className="pixel-btn pixel-btn-amber px-2 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs"
            >
              <Minimize2 className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">PANTALLA NORMAL</span>
              <span className="sm:hidden">NORMAL</span>
            </button>
          )}

          <button
            id="hud-sfx-btn"
            type="button"
            onClick={() => {
              const next = !sfxEnabled;
              setSfxEnabled(next);
              if (next) playPixelBlip(true);
            }}
            aria-label={sfxEnabled ? 'Silenciar efectos' : 'Activar efectos'}
            title={sfxEnabled ? 'Sonido 16-bit: ON' : 'Sonido 16-bit: OFF'}
            className="pixel-btn pixel-btn-slate p-1.5 sm:p-2"
          >
            {sfxEnabled ? (
              <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#67e8f9]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8d9dc7]" />
            )}
          </button>

          <button
            id="hud-cotizar-btn"
            type="button"
            onClick={() => handleOpenTab('contacto')}
            className="pixel-btn pixel-btn-emerald px-2.5 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs"
          >
            <span>COTIZAR</span>
            <span className="hidden sm:inline">AHORA</span>
          </button>

          <button
            id="hud-mail-btn"
            type="button"
            onClick={() => handleOpenTab('contacto')}
            aria-label="Abrir contacto y correo"
            title="Correo y contacto rápido"
            className="hidden sm:inline-flex pixel-btn pixel-btn-cyan p-1.5 sm:p-2"
          >
            <Mail className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ================================================================
          MAIN SINGLE-SCREEN WORKSPACE
          ================================================================ */}
      <main className="flex-1 min-h-0 flex flex-col md:block relative overflow-hidden bg-[#060916]">
        {/* Interactive Room Stage:
            - Desktop: 100% uncropped 16:9 room over seamless ambient studio wall
            - Mobile: Clean unobstructed 16:9 room with comic speech bubble above Jordan's head;
              collapses cleanly when full modal tabs or notebook are open */}
        <div
          className={`room-stage-outer relative w-full aspect-[16/9] md:aspect-auto md:h-full shrink-0 items-center justify-center bg-[#060916] overflow-hidden ${
            activeModalTab || notebookOpen ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* Ambient Blurred Studio Wall Extension (fills ultra-wide side edges seamlessly on desktop) */}
          <img
            src={
              POSE_FRAMES.find((f) => f.pose === currentPose)?.src || roomIdleImg
            }
            alt=""
            aria-hidden="true"
            className="hidden md:block absolute inset-0 w-full h-full object-cover scale-110 blur-2xl brightness-[0.38] saturate-125 pointer-events-none select-none"
            draggable={false}
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 bg-radial from-transparent via-transparent to-[#050814]/75 pointer-events-none"
          />

          {/* Sharp 100% Uncropped 16:9 Room Canvas (exact pixel alignment for every tag, desk item & LED counter) */}
          <div className="room-stage-canvas relative w-full aspect-[16/9] md:aspect-auto shrink-0 overflow-hidden md:shadow-[0_0_60px_rgba(4,7,18,0.85)]">
            {/* 6 PURE AI-GENERATED CHARACTER ACTION FRAMES */}
            <div className="absolute inset-0">
              {POSE_FRAMES.map((frame) => (
                <img
                  key={frame.pose}
                  src={frame.src}
                  alt={frame.alt}
                  className={`absolute inset-0 w-full h-full object-cover pixel-art-img transition-opacity duration-200 ${
                    currentPose === frame.pose ? 'opacity-100' : 'opacity-0'
                  }`}
                  draggable={false}
                />
              ))}
            </div>

            {/* Ambient Coffee Steam */}
            <div
              aria-hidden="true"
              style={{ left: '43.6%', top: '76%' }}
              className="absolute pointer-events-none z-10 flex gap-1"
            >
              <span className="w-1 h-2 bg-[#fff7eb]/60 anim-steam" />
              <span
                className="w-1 h-2 bg-[#fff7eb]/50 anim-steam"
                style={{ animationDelay: '0.8s' }}
              />
            </div>

            {/* Subtle Code Glyphs on Laptop when Coding */}
            {currentEffect === 'coding' && (
              <div
                aria-hidden="true"
                style={{ left: '53%', top: '46%', width: '16%', height: '20%' }}
                className="absolute pointer-events-none z-15"
              >
                <span className="absolute left-[15%] bottom-0 font-tech font-bold text-xs text-[#67e8f9] anim-code-glyph">
                  &lt;/&gt;
                </span>
                <span
                  className="absolute left-[55%] bottom-2 font-tech font-bold text-xs text-[#4ade80] anim-code-glyph"
                  style={{ animationDelay: '0.55s' }}
                >
                  {'{ }'}
                </span>
                <span
                  className="absolute left-[35%] bottom-4 font-tech font-bold text-[11px] text-[#ffc470] anim-code-glyph"
                  style={{ animationDelay: '1.1s' }}
                >
                  01
                </span>
              </div>
            )}

            {/* Subtle Oscilloscope Pulse on Hardware Repair */}
            {currentEffect === 'hardware' && (
              <div
                aria-hidden="true"
                style={{ left: '14%', top: '47%', width: '19%', height: '24%' }}
                className="absolute pointer-events-none z-15"
              >
                <div className="absolute left-[3%] top-[6%] w-[34%] h-[34%] border-2 border-[#4ade80]/80 bg-[#4ade80]/10 animate-pulse" />
              </div>
            )}

            {/* Subtle Firewall Scan Beam on Server Rack */}
            {currentEffect === 'server' && (
              <div
                aria-hidden="true"
                style={{ left: '1%', top: '34%', width: '12.5%', height: '59%' }}
                className="absolute pointer-events-none z-15 overflow-hidden"
              >
                <div className="absolute left-0 right-0 h-1 bg-[#4ade80] shadow-[0_0_14px_#4ade80] anim-scan-beam" />
              </div>
            )}

            {/* HANGING LED VISITOR COUNTER (EXACT WALL PERSPECTIVE — NEVER CLIPPED) */}
            <div
              style={{ left: '4.2%', top: '5.5%' }}
              className="absolute z-20 pointer-events-none flex flex-col"
            >
              <div className="hidden md:flex justify-between px-6 -mt-8">
                <span className="w-1.5 h-9 bg-[#232f5c] border-x border-[#050711] block" />
                <span className="w-1.5 h-9 bg-[#232f5c] border-x border-[#050711] block" />
              </div>
              <div className="led-board px-2 py-0.5 md:px-4 md:py-1.5 flex items-center gap-1.5 md:gap-2.5 -mt-0.5">
                <span className="font-tech font-bold text-[9px] md:text-base lg:text-lg text-[#67e8f9] tracking-wider leading-none">
                  VISITAS:
                </span>
                <span
                  id="led-visits-counter"
                  className="led-digits text-[11px] md:text-xl lg:text-2xl font-bold leading-none tracking-widest"
                >
                  {formattedVisits}
                </span>
              </div>
            </div>

            {/* COMIC SPEECH CLOUD BUBBLE DIRECTLY ABOVE JORDAN'S HEAD (BOTH DESKTOP & MOBILE!) */}
            {!activeModalTab && !notebookOpen && (
              <>
                {/* Active service bubble — outer anchor handles exact head coordinates, inner cloud animates cleanly */}
                {activeService && (
                  <div
                    id="jordan-speech-bubble"
                    key={activeService.id}
                    style={{ bottom: bubbleConfig.bottom }}
                    className={`absolute ${bubbleConfig.anchorClass} max-w-[calc(100%-16px)] z-45 pointer-events-none`}
                  >
                    <div className="speech-cloud-bubble anim-bubble-pop px-2.5 py-1 md:px-4 md:py-1.5 font-tech font-bold text-[10px] sm:text-xs md:text-[13px] text-center leading-tight">
                      <span className="relative z-10">{activeService.speechBubble}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-[6px] w-2.5 h-2.5 bg-[#fff6e6] border-r-[2.5px] border-b-[2.5px] border-[#050711] rotate-45 ${bubbleConfig.tailClass}`}
                      />
                    </div>
                  </div>
                )}

                {/* Friendly mobile onboarding greeting bubble when idle */}
                {!activeService && (
                  <div
                    id="jordan-mobile-greeting-bubble"
                    style={{ bottom: '68.5%' }}
                    className="md:hidden absolute left-[50.5%] -translate-x-1/2 max-w-[calc(100%-16px)] z-25 pointer-events-none"
                  >
                    <div className="speech-cloud-bubble anim-bubble-pop px-2.5 py-1 font-tech font-bold text-[10px] whitespace-nowrap leading-tight">
                      <span className="relative z-10">¡Hola! Elige un servicio abajo</span>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#fff6e6] border-r-[2.5px] border-b-[2.5px] border-[#050711] rotate-45"
                      />
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Coffee Power-up Toast */}
            {coffeeToast && (
              <div
                style={{ left: '44%', top: '71%' }}
                className="absolute z-30 -translate-x-1/2 pointer-events-none px-2.5 py-1 bg-[#22c55e] text-[#03150a] border-2 border-[#050711] font-tech font-bold text-xs whitespace-nowrap anim-bubble-pop"
              >
                +10 CAFEÍNA! HP 100%
              </div>
            )}

            {/* INVISIBLE CLEAN HIT ZONES (ZERO ORANGE BOX OUTLINE ON CLICK!) */}
            {roomPinnedServices.map((srv) => {
              const pin = srv.roomPin!;
              return (
                <button
                  key={`zone-${srv.id}`}
                  id={`room-zone-${srv.id}`}
                  type="button"
                  aria-label={`Ver ${srv.title}`}
                  onClick={() => handleSelectService(srv.id)}
                  style={{
                    left: pin.zoneLeft,
                    top: pin.zoneTop,
                    width: pin.zoneW,
                    height: pin.zoneH,
                  }}
                  className="absolute z-15 cursor-pointer bg-transparent border-0 focus:outline-none"
                />
              );
            })}

            {/* Clickable Bookshelf -> Opens Tech Stack Window */}
            <button
              id="room-zone-bookshelf-stack"
              type="button"
              onClick={() => handleOpenTab('stack')}
              title="Ver Stack Tecnológico"
              aria-label="Abrir Stack Tecnológico"
              style={{ left: '25%', top: '17%', width: '20%', height: '16%' }}
              className="absolute z-15 cursor-pointer bg-transparent border-0 focus:outline-none"
            />

            {/* Clickable Coffee Mug -> Refills HP Bar! */}
            <button
              id="room-zone-coffee"
              type="button"
              onClick={handleDrinkCoffee}
              title="Tomar café (+HP)"
              aria-label="Recargar café"
              style={{ left: '39.5%', top: '78%', width: '7%', height: '14%' }}
              className="absolute z-20 cursor-pointer bg-transparent border-0 focus:outline-none"
            />

            {/* Clickable Spiral Notebook on Desk -> Opens Jordan's Open Engineering Notebook! */}
            <button
              id="room-zone-notebook"
              type="button"
              onClick={handleOpenNotebook}
              title="Abrir cuaderno de notas de Jordan"
              aria-label="Abrir cuaderno de notas"
              style={{ left: '46.8%', top: '83%', width: '10.5%', height: '12%' }}
              className="absolute z-25 cursor-pointer bg-transparent border-0 focus:outline-none group"
            >
              <span className="hidden md:inline-block opacity-0 group-hover:opacity-100 transition-opacity absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-[#fef08a] text-[#140902] border border-[#050711] font-tech font-bold text-[10px] whitespace-nowrap pointer-events-none shadow-[0_2px_0_#050711]">
                VER NOTAS
              </span>
            </button>

            {/* DESKTOP-ONLY Floating 16-Bit Speech-Pointer Tags (hidden on mobile so they NEVER cover Jordan!) */}
            {roomPinnedServices.map((srv) => {
              const pin = srv.roomPin!;
              const isSelected = activeServiceId === srv.id;
              return (
                <button
                  key={`tag-${srv.id}`}
                  id={`room-tag-${srv.id}`}
                  type="button"
                  onClick={() => handleSelectService(srv.id)}
                  style={{ left: pin.x, top: pin.y }}
                  className={`hidden md:block room-tag z-20 px-3 py-1 text-xs whitespace-nowrap ${
                    isSelected ? 'is-active' : ''
                  }`}
                >
                  {srv.shortLabel}
                </button>
              );
            })}

            {/* DESKTOP-ONLY Neon Green WHATSAPP DIRECTO Callout on Desk Smartphone */}
            <a
              id="room-tag-whatsapp"
              href={buildWhatsAppUrl(activeService?.whatsappMsg)}
              target="_blank"
              rel="noreferrer"
              onClick={() => playQuestConfirmSfx(sfxEnabled)}
              style={{ left: '76%', top: '81%' }}
              className="hidden md:flex room-tag-whatsapp z-20 px-3 py-1.5 items-center gap-2 whitespace-nowrap"
            >
              <WhatsappIcon className="w-5 h-5 shrink-0" />
              <span className="flex flex-col leading-[1.05] text-[11px] text-left">
                <span>WHATSAPP</span>
                <span>DIRECTO</span>
              </span>
            </a>

            {/* Subtle CRT Scanline Finish */}
            <div className="crt-scanlines absolute inset-0 z-10" />
          </div>

          {/* ============================================================
              DESKTOP OVERLAYS ANCHORED TO OUTER VIEWPORT
              ============================================================ */}
          {/* Desktop Floating In-Room Service Window */}
          {activeService && !activeModalTab && !notebookOpen && (
            <div
              className={`hidden md:flex flex-col absolute top-3 bottom-14 w-[355px] lg:w-[385px] z-35 ${
                activeService.dockSide === 'right' ? 'right-4' : 'left-4'
              }`}
            >
              <ServiceDetailWindow
                service={activeService}
                onClose={() => setActiveServiceId(null)}
                onSelectService={handleSelectService}
                onOpenAllServices={() => handleOpenTab('servicios')}
                sfxEnabled={sfxEnabled}
              />
            </div>
          )}

          {/* Desktop Bottom-Left Diagonal Beveled Navigation Bar */}
          <nav
            aria-label="Menú del estudio"
            className="hidden md:flex items-center gap-1 bevel-bottom-nav absolute left-0 bottom-0 z-30 pl-5 pr-10 py-2.5"
          >
            {NAV_ITEMS.map((item) => (
              <React.Fragment key={item.id}>
                <button
                  id={`bottom-nav-${item.id}`}
                  type="button"
                  onClick={() => handleOpenTab(item.id)}
                  className={`font-tech font-bold text-xs tracking-wider cursor-pointer transition-colors px-1.5 ${
                    activeModalTab === item.id
                      ? 'text-[#ff9f38]'
                      : 'text-[#dbe4fa] hover:text-[#67e8f9]'
                  }`}
                >
                  {item.label}
                </button>
                <span className="text-[#485b96] font-tech text-xs">|</span>
              </React.Fragment>
            ))}
            <button
              id="bottom-nav-notas"
              type="button"
              onClick={handleOpenNotebook}
              className={`font-tech font-bold text-xs tracking-wider cursor-pointer transition-colors px-1.5 inline-flex items-center gap-1 ${
                notebookOpen
                  ? 'text-[#fef08a]'
                  : 'text-[#dbe4fa] hover:text-[#fef08a]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>NOTAS</span>
            </button>
          </nav>

          {/* Subtle Hint Pill at Top-Center (never collides with WHATSAPP DIRECTO or desk!) */}
          {!activeService && !activeModalTab && !notebookOpen && (
            <div className="hidden md:flex items-center gap-2 absolute top-2.5 left-1/2 -translate-x-1/2 z-25 px-3.5 py-1 bg-[#0b1024]/88 border-2 border-[#3d4f85] font-tech font-bold text-[11px] text-[#dbe4fa] whitespace-nowrap">
              <span className="w-2 h-2 bg-[#4ade80] animate-pulse" />
              <span>HAZ CLIC EN CUALQUIER ESTACIÓN O EN EL CUADERNO PARA INTERACTUAR</span>
            </div>
          )}

          {/* Quick Return to Idle button on Bottom-Right */}
          {activeService && !activeModalTab && !notebookOpen && (
            <button
              type="button"
              onClick={handleResetIdle}
              className="hidden md:inline-flex pixel-btn pixel-btn-slate absolute right-4 bottom-3 z-30 px-3 py-1.5 text-[11px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>VER CUARTO LIBRE</span>
            </button>
          )}
        </div>

        {/* ==============================================================
            NATIVE MOBILE APP EXPERIENCE (< md)
            Clean, breathable, large icons & touch targets, clear guidance
            ============================================================== */}
        <div className="md:hidden flex-1 min-h-0 flex flex-col bg-[#090e20] border-t-2 border-[#334478] overflow-hidden">
          <div
            className={`flex-1 min-h-0 overflow-y-auto retro-scroll flex flex-col ${
              activeModalTab || notebookOpen ? 'p-0' : 'p-3'
            }`}
          >
            {notebookOpen ? (
              <div className="flex-1 min-h-0 flex flex-col">
                <NotebookModalWindow
                  sfxEnabled={sfxEnabled}
                  onClose={() => setNotebookOpen(false)}
                  onOpenPortfolio={() => handleOpenTab('portafolio')}
                  idPrefix="mobile-"
                />
              </div>
            ) : activeModalTab ? (
              <div className="flex-1 min-h-0 flex flex-col">
                <MenuModalWindow
                  tab={activeModalTab}
                  visitCount={visitCount}
                  sfxEnabled={sfxEnabled}
                  onChangeTab={setActiveModalTab}
                  onSelectService={handleSelectService}
                  onClose={() => setActiveModalTab(null)}
                  idPrefix="mobile-"
                />
              </div>
            ) : activeService ? (
              <div className="space-y-2.5 flex flex-col min-h-0">
                <div className="flex items-center justify-between gap-2">
                  <button
                    id="mobile-back-stations-btn"
                    type="button"
                    onClick={handleResetIdle}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#131d40] border-2 border-[#3d4f85] font-tech font-bold text-xs text-[#67e8f9] uppercase cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Ver todos los servicios</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenNotebook}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#131d40] border-2 border-[#3d4f85] font-tech font-bold text-xs text-[#fef08a] uppercase cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Notas</span>
                  </button>
                </div>

                <ServiceDetailWindow
                  service={activeService}
                  onClose={() => setActiveServiceId(null)}
                  onSelectService={handleSelectService}
                  onOpenAllServices={() => handleOpenTab('servicios')}
                  sfxEnabled={sfxEnabled}
                />
              </div>
            ) : (
              /* MOBILE APP HOME DASHBOARD — ZERO CLUTTER, LARGE TOUCH TARGETS */
              <div className="space-y-3.5 pb-1">
                {/* Clear, Friendly First-Time Guidance */}
                <div className="flex items-center justify-between gap-2 px-1">
                  <div>
                    <div className="font-tech font-bold text-xs text-[#fff7eb] uppercase tracking-wide">
                      ¿Qué necesitas construir hoy?
                    </div>
                    <p className="text-[11px] text-[#9eb0db] leading-snug mt-0.5">
                      Toca un servicio para ver a Jordan en acción y cotizar rápido.
                    </p>
                  </div>
                </div>

                {/* Large 2-Column Native App Service Grid (Big Icons & Comfortable Tap Area) */}
                <div className="grid grid-cols-2 gap-2.5">
                  {ALL_SERVICES.map((srv) => (
                    <button
                      key={`mob-card-${srv.id}`}
                      id={`mobile-service-card-${srv.id}`}
                      type="button"
                      onClick={() => handleSelectService(srv.id)}
                      className="flex items-center gap-2.5 p-3 min-h-[64px] bg-[#121a38] hover:bg-[#19254d] active:scale-[0.98] border-2 border-[#2d3e73] hover:border-[#67e8f9] rounded-xl text-left cursor-pointer transition-all shadow-[0_3px_0_#050711]"
                    >
                      <div
                        className="w-10 h-10 rounded-lg bg-[#0b1126] border border-[#2d3e73] flex items-center justify-center shrink-0"
                        style={{ color: srv.accentColor }}
                      >
                        {getServiceIcon(srv.id, 'w-5 h-5')}
                      </div>
                      <div className="min-w-0">
                        <div className="font-tech font-bold text-xs text-[#fff7eb] uppercase leading-tight">
                          {srv.shortLabel}
                        </div>
                        <div className="text-[10px] text-[#9eb0db] truncate mt-0.5">
                          {srv.roiBadge}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Primary Full-Width WhatsApp CTA + Notebook Quick Access */}
                <div className="space-y-2 pt-0.5">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playQuestConfirmSfx(sfxEnabled)}
                    className="pixel-btn pixel-btn-emerald w-full py-3.5 px-4 text-xs rounded-xl"
                  >
                    <WhatsappIcon className="w-5 h-5 shrink-0" />
                    <span>WHATSAPP DIRECTO (+51 956 606 972)</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      id="mobile-open-notebook-btn"
                      type="button"
                      onClick={handleOpenNotebook}
                      className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#151f42] border-2 border-[#3d4f85] rounded-xl font-tech font-bold text-xs text-[#fef08a] uppercase cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 shrink-0" />
                      <span>CUADERNO</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenTab('portafolio')}
                      className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#151f42] border-2 border-[#3d4f85] rounded-xl font-tech font-bold text-xs text-[#67e8f9] uppercase cursor-pointer"
                    >
                      <Briefcase className="w-4 h-4 shrink-0" />
                      <span>{PORTFOLIO_PROJECTS.length} PROYECTOS</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* NATIVE MOBILE APP BOTTOM TAB BAR (LARGE ICONS + CLEAR LABELS) */}
          <nav
            aria-label="Menú inferior móvil"
            className="grid grid-cols-5 bg-[#0d132b] border-t-2 border-[#334478] shrink-0 pb-[env(safe-area-inset-bottom)]"
          >
            {[
              {
                id: 'estudio',
                label: 'Estudio',
                icon: Home,
                active: !activeModalTab && !notebookOpen,
                onClick: handleResetIdle,
              },
              {
                id: 'portafolio',
                label: 'Proyectos',
                icon: Briefcase,
                active: activeModalTab === 'portafolio',
                onClick: () => handleOpenTab('portafolio'),
              },
              {
                id: 'stack',
                label: 'Stack',
                icon: Layers,
                active: activeModalTab === 'stack',
                onClick: () => handleOpenTab('stack'),
              },
              {
                id: 'sobre',
                label: 'Sobre Mí',
                icon: User,
                active: activeModalTab === 'sobre',
                onClick: () => handleOpenTab('sobre'),
              },
              {
                id: 'contacto',
                label: 'Contacto',
                icon: Send,
                active: activeModalTab === 'contacto',
                onClick: () => handleOpenTab('contacto'),
              },
            ].map((tabItem) => {
              const IconComp = tabItem.icon;
              return (
                <button
                  key={`mob-tab-${tabItem.id}`}
                  id={`mobile-nav-${tabItem.id}`}
                  type="button"
                  onClick={tabItem.onClick}
                  className={`relative flex flex-col items-center justify-center gap-1 py-2.5 cursor-pointer transition-colors ${
                    tabItem.active
                      ? 'text-[#ff9f38] bg-[#141e42]'
                      : 'text-[#9eb0db] hover:text-[#fff7eb]'
                  }`}
                >
                  {tabItem.active && (
                    <span className="absolute top-0 left-2 right-2 h-[3px] bg-[#ff9f38]" />
                  )}
                  <IconComp className="w-5 h-5 shrink-0" />
                  <span className="font-tech font-bold text-[10px] leading-none uppercase">
                    {tabItem.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* ==============================================================
            DESKTOP CENTERED IN-ROOM MODAL OVERLAY (TABS)
            ============================================================== */}
        {activeModalTab && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveModalTab(null);
            }}
            className="hidden md:flex absolute inset-0 z-40 bg-[#050814]/70 backdrop-blur-[2px] items-center justify-center p-4 lg:p-6 overflow-hidden"
          >
            <div className="w-full max-w-5xl max-h-full flex flex-col min-h-0">
              <MenuModalWindow
                tab={activeModalTab}
                visitCount={visitCount}
                sfxEnabled={sfxEnabled}
                onChangeTab={setActiveModalTab}
                onSelectService={handleSelectService}
                onClose={() => setActiveModalTab(null)}
              />
            </div>
          </div>
        )}

        {/* ==============================================================
            DESKTOP CENTERED OPEN SPIRAL NOTEBOOK OVERLAY
            ============================================================== */}
        {notebookOpen && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setNotebookOpen(false);
            }}
            className="hidden md:flex absolute inset-0 z-45 bg-[#050814]/72 backdrop-blur-[2px] items-center justify-center p-4 lg:p-6 overflow-hidden"
          >
            <div className="w-full max-w-4xl max-h-full flex flex-col min-h-0">
              <NotebookModalWindow
                sfxEnabled={sfxEnabled}
                onClose={() => setNotebookOpen(false)}
                onOpenPortfolio={() => handleOpenTab('portafolio')}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
