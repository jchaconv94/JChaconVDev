/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Mail,
  Volume2,
  VolumeX,
  Wifi,
  Terminal,
  Heart,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { db } from './firebase';
import { doc, getDoc, setDoc, updateDoc, onSnapshot, increment } from 'firebase/firestore';
import roomIdleImg from './assets/room-idle-16bit.webp';
import roomCodingImg from './assets/room-coding-16bit.webp';
import roomHardwareImg from './assets/room-hardware-16bit.webp';
import {
  ALL_SERVICES,
  ServiceItem,
  ModalTab,
  CharacterPose,
  StationEffect,
  buildWhatsAppUrl,
} from './data/studioData';
import {
  ServiceDetailWindow,
  MenuModalWindow,
  WhatsappIcon,
  getServiceIcon,
} from './components/InRoomWindow';
import { playPixelBlip, playQuestConfirmSfx } from './utils/retroAudio';

export default function App() {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [activeModalTab, setActiveModalTab] = useState<ModalTab | null>(null);
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(true);
  const [visitCount, setVisitCount] = useState<number | null>(null);
  const [hpLevel, setHpLevel] = useState<number>(88);
  const [coffeeToast, setCoffeeToast] = useState<boolean>(false);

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
    setActiveServiceId(id);
  };

  const handleOpenTab = (tab: ModalTab) => {
    playPixelBlip(sfxEnabled);
    setActiveModalTab(tab);
  };

  const handleResetIdle = () => {
    playPixelBlip(sfxEnabled);
    setActiveServiceId(null);
    setActiveModalTab(null);
  };

  const handleDrinkCoffee = () => {
    playQuestConfirmSfx(sfxEnabled);
    setHpLevel(100);
    setCoffeeToast(true);
    setTimeout(() => setCoffeeToast(false), 2000);
  };

  const bubblePos =
    currentPose === 'hardware'
      ? { left: '38%', top: '31%' }
      : { left: '50%', top: '26%' };

  const POSE_FRAMES: { pose: CharacterPose; src: string; alt: string }[] = [
    { pose: 'idle', src: roomIdleImg, alt: 'Jordan Chacón en su estudio 16-bit — Bienvenida' },
    { pose: 'coding', src: roomCodingImg, alt: 'Jordan Chacón programando en su laptop' },
    { pose: 'hardware', src: roomHardwareImg, alt: 'Jordan Chacón girando en su silla revisando la PC y servidores' },
  ];

  const NAV_ITEMS: { id: ModalTab; label: string }[] = [
    { id: 'portafolio', label: 'PORTAFOLIO' },
    { id: 'servicios', label: 'SERVICIOS' },
    { id: 'stack', label: 'STACK' },
    { id: 'sobre', label: 'SOBRE MÍ' },
    { id: 'contacto', label: 'CONTACTO' },
  ];

  return (
    <div className="h-[100dvh] w-screen flex flex-col bg-[#070b1a] text-[#fff7eb] overflow-hidden select-none">
      {/* ================================================================
          TOP 16-BIT HUD HEADER BAR (EXACT REFERENCE AESTHETIC)
          ================================================================ */}
      <header className="h-14 sm:h-16 bg-[#0d132b] border-b-[3px] border-[#3d4f85] shadow-[0_3px_0_#050711] px-2.5 sm:px-5 flex items-center justify-between gap-2 shrink-0 z-40">
        {/* Left: Name + Heart + HP Bar + Status */}
        <div className="flex flex-col justify-center min-w-0">
          <button
            type="button"
            onClick={handleResetIdle}
            className="text-left font-pixel font-bold text-xs sm:text-base md:text-lg text-[#fff7eb] leading-none truncate cursor-pointer hover:text-[#ffc470] transition-colors"
            title="Volver al inicio del cuarto"
          >
            JORDAN CHACÓN - ING. DE SISTEMAS
          </button>

          <div className="flex items-center gap-2 sm:gap-2.5 mt-1">
            {/* Pixel Heart + HP Energy Bar */}
            <div
              className="flex items-center gap-1.5"
              title={`Energía: ${hpLevel}% (haz clic en la taza de café para recargar)`}
            >
              <Heart className="w-3.5 h-3.5 text-[#f43f5e] fill-[#f43f5e] shrink-0" />
              <div className="w-16 sm:w-24 h-2.5 bg-[#070b1a] border-2 border-[#3d4f85] p-[1px]">
                <div
                  className="h-full bg-[#22c55e] transition-all duration-300"
                  style={{ width: `${hpLevel}%` }}
                />
              </div>
            </div>

            <Wifi className="w-3.5 h-3.5 text-[#67e8f9] hidden sm:block shrink-0" />
            <Terminal className="w-3.5 h-3.5 text-[#8d9dc7] hidden sm:block shrink-0" />

            <span className="font-pixel text-[9px] sm:text-[11px] text-[#8d9dc7] whitespace-nowrap">
              STATUS:{' '}
              <strong className="text-[#4ade80]">ONLINE</strong>
            </span>
          </div>
        </div>

        {/* Right: Sound Toggle + COTIZAR AHORA + Mail Icon */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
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
              <Volume2 className="w-4 h-4 text-[#67e8f9]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#8d9dc7]" />
            )}
          </button>

          <button
            id="hud-cotizar-btn"
            type="button"
            onClick={() => handleOpenTab('contacto')}
            className="pixel-btn pixel-btn-emerald px-2.5 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-xs"
          >
            <span>COTIZAR AHORA</span>
          </button>

          <button
            id="hud-mail-btn"
            type="button"
            onClick={() => handleOpenTab('contacto')}
            aria-label="Abrir contacto y correo"
            title="Correo y contacto rápido"
            className="hidden sm:inline-flex pixel-btn pixel-btn-cyan p-2"
          >
            <Mail className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ================================================================
          MAIN SINGLE-SCREEN WORKSPACE (ZERO OUTER PAGE SCROLL!)
          Desktop: Full-bleed interactive room with floating in-room windows
          Mobile:  16:9 interactive room on top + docked RPG control panel below
          ================================================================ */}
      <main className="flex-1 min-h-0 flex flex-col md:block relative overflow-hidden bg-[#060916]">
        {/* Interactive Room Container */}
        <div className="relative w-full aspect-[16/9] md:aspect-auto md:h-full shrink-0 flex items-center justify-center bg-[#060916] overflow-hidden">
          {/* Exact 16:9 Locked Coordinate Canvas (guarantees 100% pixel-aligned hotspots on ALL screens!) */}
          <div className="relative w-full h-full md:w-auto md:h-full md:max-w-full aspect-[16/9] overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.9)]">
            {/* ==========================================================
                3 PURE AI-GENERATED CHARACTER ACTION FRAMES + SMOOTH FOCUS
                ========================================================== */}
            <div
              className="absolute inset-0 transition-transform duration-500 ease-out"
              style={{
                transform:
                  activeService && !activeModalTab
                    ? activeService.cameraFocus
                    : 'scale(1) translate(0%, 0%)',
              }}
            >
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

            {/* ==========================================================
                LIVE 16-BIT ANIMATED EFFECTS ON ROOM EQUIPMENT
                ========================================================== */}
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

            {/* CODING EFFECT: Floating cyan code glyphs above laptop */}
            {currentEffect === 'coding' && (
              <div
                aria-hidden="true"
                style={{ left: '53%', top: '46%', width: '16%', height: '20%' }}
                className="absolute pointer-events-none z-15"
              >
                <span className="absolute left-[15%] bottom-0 font-pixel text-xs text-[#67e8f9] anim-code-glyph">
                  &lt;/&gt;
                </span>
                <span
                  className="absolute left-[55%] bottom-2 font-pixel text-xs text-[#4ade80] anim-code-glyph"
                  style={{ animationDelay: '0.55s' }}
                >
                  {'{ }'}
                </span>
                <span
                  className="absolute left-[35%] bottom-4 font-pixel text-[10px] text-[#ffc470] anim-code-glyph"
                  style={{ animationDelay: '1.1s' }}
                >
                  01
                </span>
              </div>
            )}

            {/* HARDWARE REPAIR EFFECT: Oscilloscope glow + diagnostic sparks on open PC */}
            {currentEffect === 'hardware' && (
              <div
                aria-hidden="true"
                style={{ left: '14%', top: '47%', width: '19%', height: '24%' }}
                className="absolute pointer-events-none z-15"
              >
                <div className="absolute left-[3%] top-[6%] w-[34%] h-[34%] border-2 border-[#4ade80] bg-[#4ade80]/15 animate-pulse" />
                <span className="absolute right-[18%] top-[48%] w-2.5 h-2.5 bg-[#ffc470] anim-spark" />
                <span
                  className="absolute right-[26%] top-[36%] w-2 h-2 bg-[#67e8f9] anim-spark"
                  style={{ animationDelay: '0.35s' }}
                />
              </div>
            )}

            {/* SERVER SECURITY EFFECT: Sweeping Firewall Scan Beam on Server Rack */}
            {currentEffect === 'server' && (
              <div
                aria-hidden="true"
                style={{ left: '1%', top: '34%', width: '12.5%', height: '59%' }}
                className="absolute pointer-events-none z-15 border-2 border-[#4ade80]/80 bg-[#22c55e]/10 overflow-hidden"
              >
                <div className="absolute left-0 right-0 h-1.5 bg-[#4ade80] shadow-[0_0_16px_#4ade80] anim-scan-beam" />
                <span className="absolute top-1.5 left-1.5 px-1 py-0.5 bg-[#050711]/90 font-pixel text-[7px] text-[#4ade80]">
                  SCAN OK
                </span>
              </div>
            )}

            {/* AUTOMATION EFFECT: Glowing dual monitors & active robot gears */}
            {currentEffect === 'automation' && (
              <div
                aria-hidden="true"
                style={{ left: '72%', top: '16%', width: '26%', height: '52%' }}
                className="absolute pointer-events-none z-15"
              >
                <div className="absolute right-[6%] top-[2%] w-[45%] h-[32%] border-2 border-[#ff9f38]/80 bg-[#ff9f38]/12 animate-pulse" />
                <div className="absolute left-[2%] bottom-[6%] right-[2%] h-[46%] border-2 border-[#22d3ee]/80 bg-[#22d3ee]/10" />
                <span className="absolute right-[20%] top-[14%] w-2.5 h-2.5 bg-[#ffc470] anim-spark" />
                <span
                  className="absolute left-[46%] bottom-[26%] w-2.5 h-2.5 bg-[#67e8f9] anim-spark"
                  style={{ animationDelay: '0.3s' }}
                />
              </div>
            )}

            {/* MOBILE APPS EFFECT: Holographic App Preview rising over Smartphone Dock */}
            {currentEffect === 'mobile' && (
              <div
                aria-hidden="true"
                style={{ left: '82%', top: '57%', width: '10%', height: '24%' }}
                className="absolute pointer-events-none z-15 flex flex-col items-center"
              >
                <div className="w-full h-[65%] border-2 border-[#a78bfa] bg-[#141c3c]/90 shadow-[0_0_20px_rgba(167,139,250,0.65)] p-1 flex flex-col justify-between animate-pulse">
                  <span className="block h-1 bg-[#a78bfa] w-3/4" />
                  <span className="block h-2 bg-[#22d3ee]/60 w-full" />
                  <span className="block h-1.5 bg-[#4ade80] w-2/3" />
                </div>
              </div>
            )}

            {/* ==========================================================
                HANGING LED VISITOR COUNTER (LIVE FIREBASE)
                ========================================================== */}
            <div
              style={{ left: '3.2%', top: '5%' }}
              className="absolute z-20 pointer-events-none"
            >
              <div className="flex justify-between px-3 -mt-5">
                <span className="w-1 h-5 bg-[#202b52] border-x border-[#050711] block" />
                <span className="w-1 h-5 bg-[#202b52] border-x border-[#050711] block" />
              </div>
              <div className="led-board px-2 py-1 sm:px-3.5 sm:py-1.5 flex items-center gap-1.5 sm:gap-2">
                <span className="font-pixel text-[8px] sm:text-xs text-[#67e8f9]">
                  VISITAS:
                </span>
                <span
                  id="led-visits-counter"
                  className="led-digits text-[9px] sm:text-sm tracking-widest"
                >
                  {formattedVisits}
                </span>
              </div>
            </div>

            {/* ==========================================================
                JORDAN'S LIVE PIXEL SPEECH BUBBLE (WHEN WORKING ON A STATION)
                ========================================================== */}
            {activeService && !activeModalTab && (
              <div
                key={activeService.id}
                style={{ left: bubblePos.left, top: bubblePos.top }}
                className="hidden sm:flex absolute z-25 pointer-events-none anim-bubble-pop items-center gap-1.5 px-2.5 py-1 bg-[#fff7eb] text-[#0b1024] border-2 border-[#050711] shadow-[0_4px_0_#050711] font-pixel font-bold text-[10px] whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 text-[#b85d14] shrink-0" />
                <span>{activeService.speechBubble}</span>
              </div>
            )}

            {/* Coffee Power-up Easter Egg Toast */}
            {coffeeToast && (
              <div
                style={{ left: '44%', top: '71%' }}
                className="absolute z-30 -translate-x-1/2 pointer-events-none px-2 py-0.5 bg-[#22c55e] text-[#03150a] border-2 border-[#050711] font-pixel font-bold text-[10px] whitespace-nowrap anim-bubble-pop"
              >
                +10 CAFEÍNA! HP 100%
              </div>
            )}

            {/* ==========================================================
                CLICKABLE ROOM OBJECT HIT ZONES & FLOATING 16-BIT TAGS
                ========================================================== */}
            {/* Clickable Hit Zones for each Station */}
            {roomPinnedServices.map((srv) => {
              const pin = srv.roomPin!;
              const isSelected = activeServiceId === srv.id;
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
                  className={`absolute z-15 cursor-pointer border-2 transition-colors ${
                    isSelected
                      ? 'border-[#ff9f38] bg-[#ff9f38]/12'
                      : 'border-transparent hover:border-[#22d3ee]/70 hover:bg-[#22d3ee]/10'
                  }`}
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
              className="absolute z-15 cursor-pointer border-2 border-transparent hover:border-[#67e8f9]/70 hover:bg-[#22d3ee]/10 transition-colors"
            />

            {/* Clickable Coffee Mug -> Refills HP Bar! */}
            <button
              id="room-zone-coffee"
              type="button"
              onClick={handleDrinkCoffee}
              title="Tomar café (+HP)"
              aria-label="Recargar café"
              style={{ left: '40%', top: '79%', width: '8%', height: '13%' }}
              className="absolute z-20 cursor-pointer border-2 border-transparent hover:border-[#ffc470]/80 rounded-sm"
            />

            {/* Clickable Floating 16-Bit Speech-Pointer Tags (exact reference look!) */}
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
                  className={`room-tag z-20 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[8px] sm:text-[11px] whitespace-nowrap ${
                    isSelected ? 'is-active' : ''
                  }`}
                >
                  {srv.shortLabel}
                </button>
              );
            })}

            {/* Neon Green WHATSAPP DIRECTO Callout on Desk Smartphone (exact reference look!) */}
            <a
              id="room-tag-whatsapp"
              href={buildWhatsAppUrl(activeService?.whatsappMsg)}
              target="_blank"
              rel="noreferrer"
              onClick={() => playQuestConfirmSfx(sfxEnabled)}
              style={{ left: '78%', top: '81%' }}
              className="room-tag-whatsapp z-20 px-2 py-1 sm:px-3 sm:py-1.5 text-[8px] sm:text-[11px] flex items-center gap-1.5 whitespace-nowrap"
            >
              <WhatsappIcon className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>WHATSAPP DIRECTO</span>
            </a>

            {/* Subtle CRT Scanline Finish */}
            <div className="crt-scanlines absolute inset-0 z-10" />

            {/* ==========================================================
                DESKTOP FLOATING IN-ROOM SERVICE WINDOW
                (Docks opposite Jordan so you WATCH him animate!)
                ========================================================== */}
            {activeService && !activeModalTab && (
              <div
                className={`hidden md:flex flex-col absolute top-3 bottom-14 w-[340px] lg:w-[375px] z-35 ${
                  activeService.dockSide === 'right' ? 'right-3' : 'left-3'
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

            {/* ==========================================================
                DESKTOP BOTTOM-LEFT DIAGONAL BEVELED NAVIGATION BAR
                (EXACT STYLE OF REFERENCE IMAGE!)
                ========================================================== */}
            <nav
              aria-label="Menú del estudio"
              className="hidden md:flex items-center gap-1 bevel-bottom-nav absolute left-0 bottom-0 z-30 pl-4 pr-9 py-2.5"
            >
              {NAV_ITEMS.map((item, idx) => (
                <React.Fragment key={item.id}>
                  <button
                    id={`bottom-nav-${item.id}`}
                    type="button"
                    onClick={() => handleOpenTab(item.id)}
                    className={`font-pixel text-xs tracking-wide cursor-pointer transition-colors px-1.5 ${
                      activeModalTab === item.id
                        ? 'text-[#ff9f38]'
                        : 'text-[#ccd6f2] hover:text-[#67e8f9]'
                    }`}
                  >
                    {item.label}
                  </button>
                  {idx < NAV_ITEMS.length - 1 && (
                    <span className="text-[#485b96] font-pixel text-xs">|</span>
                  )}
                </React.Fragment>
              ))}
            </nav>

            {/* Quick Hint Pill on Bottom-Right (when idle on desktop) */}
            {!activeService && !activeModalTab && (
              <div className="hidden md:flex items-center gap-2 absolute right-3 bottom-3 z-25 px-3 py-1.5 bg-[#0b1024]/90 border-2 border-[#3d4f85] font-pixel text-[10px] text-[#ccd6f2]">
                <span className="w-2 h-2 bg-[#4ade80] animate-pulse" />
                <span>HAZ CLIC EN CUALQUIER OBJETO DEL CUARTO PARA INTERACTUAR</span>
              </div>
            )}

            {/* Quick Return to Idle button on Bottom-Right (when inspecting a station) */}
            {activeService && !activeModalTab && (
              <button
                type="button"
                onClick={handleResetIdle}
                className="hidden md:inline-flex pixel-btn pixel-btn-slate absolute right-3 bottom-3 z-30 px-3 py-1.5 text-[10px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>VER CUARTO LIBRE</span>
              </button>
            )}
          </div>
        </div>

        {/* ==============================================================
            MOBILE IN-SCREEN INTERACTIVE PANEL (FILLS REMAINING VIEWPORT —
            ZERO OUTER PAGE SCROLL, THUMB-FRIENDLY!)
            ============================================================== */}
        <div className="md:hidden flex-1 min-h-0 flex flex-col bg-[#0b1126] border-t-[3px] border-[#3d4f85] overflow-hidden">
          {/* Quick-tap Service Strip (tap any service -> Jordan animates right above!) */}
          <div className="flex items-center gap-1.5 px-2.5 py-2 bg-[#0f1733] border-b-2 border-[#253363] overflow-x-auto retro-scroll shrink-0">
            {ALL_SERVICES.map((srv) => {
              const isSelected = activeServiceId === srv.id && !activeModalTab;
              return (
                <button
                  key={`mob-${srv.id}`}
                  type="button"
                  onClick={() => handleSelectService(srv.id)}
                  className={`px-2.5 py-1 font-pixel text-[10px] uppercase whitespace-nowrap cursor-pointer border-2 flex items-center gap-1 shrink-0 ${
                    isSelected
                      ? 'bg-[#ff9f38] text-[#140902] border-[#050711]'
                      : 'bg-[#0b1024] text-[#ccd6f2] border-[#2d3e73]'
                  }`}
                >
                  {getServiceIcon(srv.id, 'w-3 h-3')}
                  <span>{srv.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile Active Content Area */}
          <div className="flex-1 min-h-0 overflow-y-auto retro-scroll p-3">
            {activeModalTab ? (
              <MenuModalWindow
                tab={activeModalTab}
                visitCount={visitCount}
                sfxEnabled={sfxEnabled}
                onChangeTab={setActiveModalTab}
                onSelectService={handleSelectService}
                onClose={() => setActiveModalTab(null)}
              />
            ) : activeService ? (
              <ServiceDetailWindow
                service={activeService}
                onClose={() => setActiveServiceId(null)}
                onSelectService={handleSelectService}
                onOpenAllServices={() => handleOpenTab('servicios')}
                sfxEnabled={sfxEnabled}
              />
            ) : (
              /* Welcome Quick-Sales Card on Mobile Idle */
              <div className="pixel-frame p-3.5 bg-[#121a38] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-[10px] text-[#67e8f9]">
                    // TOCA UN OBJETO ARRIBA O UN SERVICIO
                  </span>
                  <span className="font-pixel text-[10px] text-[#ffc470]">
                    +50 PROYECTOS
                  </span>
                </div>
                <p className="text-xs text-[#ccd6f2] leading-relaxed">
                  Soy el <strong className="text-[#fff7eb]">Ing. Jordan Chacón</strong>. Desarrollo software a medida, apps móviles, automatizaciones con bots, soporte TI y seguridad informática.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playQuestConfirmSfx(sfxEnabled)}
                    className="pixel-btn pixel-btn-emerald py-2.5 px-2 text-[10px]"
                  >
                    <WhatsappIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>WHATSAPP YA</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleOpenTab('servicios')}
                    className="pixel-btn pixel-btn-amber py-2.5 px-2 text-[10px]"
                  >
                    <span>VER 7 SERVICIOS</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Bottom Navigation Bar */}
          <nav
            aria-label="Menú inferior móvil"
            className="grid grid-cols-5 bg-[#0d132b] border-t-2 border-[#3d4f85] shrink-0"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={`mob-nav-${item.id}`}
                type="button"
                onClick={() => handleOpenTab(item.id)}
                className={`py-2.5 font-pixel text-[9px] text-center cursor-pointer border-r border-[#1f2c59] last:border-r-0 ${
                  activeModalTab === item.id
                    ? 'bg-[#ff9f38] text-[#140902] font-bold'
                    : 'text-[#ccd6f2]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* ==============================================================
            DESKTOP CENTERED IN-ROOM MODAL OVERLAY
            (PORTAFOLIO / SERVICIOS / STACK / SOBRE MÍ / CONTACTO)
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
      </main>
    </div>
  );
}
