import { ArrowUpRight, ChevronDown, ChevronUp, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROJECTS, SERVICES, type ProjectItem } from '../data/portfolioData';
import { ArtworkVisual } from './ArtworkVisual';

interface ServiceGameMenuProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenContact: () => void;
}

export function ServiceGameMenu({
  onSelectProject,
  onOpenContact,
}: ServiceGameMenuProps) {
  const { sfxEnabled, toggleSfx, playHudClick } = useTheme();
  const [activeIdx, setActiveIdx] = useState(2);
  const [selectionPulse, setSelectionPulse] = useState(0);
  const [dragNudge, setDragNudge] = useState(0);
  const swipePointerIdRef = useRef<number | null>(null);
  const swipeAnchorYRef = useRef(0);
  const didSwipeRef = useRef(false);

  const selectService = useCallback(
    (nextIdx: number) => {
      const wrapped = (nextIdx + SERVICES.length) % SERVICES.length;
      if (wrapped === activeIdx) return;
      setActiveIdx(wrapped);
      setSelectionPulse((p) => p + 1);
      playHudClick(wrapped - activeIdx);
    },
    [activeIdx, playHudClick]
  );

  const activeService = SERVICES[activeIdx] ?? SERVICES[0];
  const leftProject =
    PROJECTS.find((p) => p.id === activeService.leftProjectId) ?? PROJECTS[0];
  const rightProject =
    PROJECTS.find((p) => p.id === activeService.rightProjectId) ?? PROJECTS[1];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectService(activeIdx - 1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectService(activeIdx + 1);
    }
  };

  // Tactile vertical swipe / drag gesture on the 3D service wheel
  const handleWheelPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    swipePointerIdRef.current = e.pointerId;
    swipeAnchorYRef.current = e.clientY;
    didSwipeRef.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleWheelPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipePointerIdRef.current !== e.pointerId) return;
    const dy = e.clientY - swipeAnchorYRef.current;
    const STEP_THRESHOLD = 38;

    if (Math.abs(dy) >= STEP_THRESHOLD) {
      didSwipeRef.current = true;
      const step = dy < 0 ? 1 : -1;
      selectService(activeIdx + step);
      swipeAnchorYRef.current = e.clientY;
      setDragNudge(0);
    } else {
      setDragNudge(Math.max(-14, Math.min(14, dy * 0.36)));
    }
  };

  const handleWheelPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipePointerIdRef.current !== e.pointerId) return;
    swipePointerIdRef.current = null;
    setDragNudge(0);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="services"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Interactive Service Selector Menu"
      className="relative scroll-mt-16 overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 transition-colors duration-300 focus:outline-none sm:py-24 lg:py-32"
    >
      {/* Subtle Ambient Vertical Spotlight adapting to Dark/Light polarity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 52% at 50% 50%, var(--spotlight-core) 0%, transparent 74%)',
        }}
      />

      {/* TOP HEADER: ▪ SERVICE ▪ + Game HUD Controls (>= 44px touch targets on mobile) */}
      <div className="relative z-20 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3 font-mono text-[10px] font-medium tracking-[0.26em] text-[var(--ink-muted)] uppercase">
            <span className="h-[4px] w-[4px] bg-[var(--ink-muted)]" aria-hidden="true" />
            <span>What I build</span>
            <span className="h-[4px] w-[4px] bg-[var(--ink-muted)]" aria-hidden="true" />
          </div>

          <h2 className="mt-2 uppercase">Services</h2>
          <div className="mt-4 flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => selectService(activeIdx - 1)}
              aria-label="Previous service"
              className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] sm:h-9 sm:w-9 cursor-pointer"
            >
              <ChevronUp className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            </button>
            <span className="min-w-[54px] font-mono text-[11px] tracking-[0.18em] text-[var(--ink-muted)] uppercase tabular-nums sm:text-[10px]">
              {activeService.index} / {String(SERVICES.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => selectService(activeIdx + 1)}
              aria-label="Next service"
              className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] sm:h-9 sm:w-9 cursor-pointer"
            >
              <ChevronDown className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            </button>
            <button
              type="button"
              onClick={toggleSfx}
              aria-pressed={sfxEnabled}
              aria-label={sfxEnabled ? 'Mute menu sound effects' : 'Enable menu sound effects'}
              className={`inline-flex h-11 items-center gap-1.5 border px-3 font-mono text-[10px] tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors sm:h-9 sm:px-2.5 cursor-pointer ${
                sfxEnabled
                  ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-ink)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {sfxEnabled ? (
                <Volume2 className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" />
              )}
              <span>SFX</span>
            </button>
          </div>
        </div>
      </div>

      {/* MAIN INTERACTIVE GAME WHEEL STAGE */}
      <div className="relative mt-8 flex min-h-[300px] w-full items-center justify-center sm:mt-10 sm:min-h-[340px] lg:mt-12 lg:min-h-[380px]">
        {/* FULL-WIDTH TACTICAL SELECTOR RIBBON BAR (Silver in Dark, Anodized Graphite in Light) */}
        <div
          aria-hidden="true"
          className="tactical-service-bar pointer-events-none absolute inset-x-0 top-1/2 z-10 h-[52px] -translate-y-1/2 overflow-hidden border-y border-[var(--border-strong)] shadow-[0_0_40px_rgba(0,0,0,0.14)] sm:h-[64px]"
        >
          <div
            key={`sheen-${selectionPulse}`}
            className="animate-silver-sheen absolute inset-y-0 left-0 w-44"
            style={{
              background:
                'linear-gradient(90deg, transparent, var(--service-sheen), transparent)',
            }}
          />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
        </div>

        {/* STAGE INNER CONTAINER: Left Preview + Center Spring 3D Wheel + Right Preview */}
        <div className="relative z-20 mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          {/* LEFT FLANKING SPRING PREVIEW CARD */}
          <div className="hidden lg:col-span-3 lg:flex lg:justify-start">
            <AnimatePresence mode="wait">
              <motion.button
                key={`left-${activeService.id}`}
                type="button"
                initial={{ opacity: 0, x: -32, y: 12, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                whileHover={{ scale: 1.03, y: -3 }}
                onClick={() => onSelectProject(leftProject)}
                className="group relative w-[250px] overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] text-left shadow-[0_24px_60px_rgba(0,0,0,0.22)] transition-colors hover:border-[var(--ink-primary)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.85)] cursor-pointer"
                aria-label={`Open linked project: ${leftProject.title}`}
              >
                <ArtworkVisual
                  image={leftProject.image}
                  graphicPlate={leftProject.graphicPlate}
                  alt={leftProject.imageAlt}
                  title={leftProject.title}
                  indexLabel={leftProject.index}
                  className="aspect-[16/10] w-full"
                />
                <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-[10px]">
                  <span className="truncate font-semibold tracking-[0.08em] text-[var(--ink-primary)] uppercase">
                    {leftProject.title}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]" />
                </div>
              </motion.button>
            </AnimatePresence>
          </div>

          {/* CENTER SPRING 3D PERSPECTIVE SERVICE WHEEL (Vertical Swipe + Tap + Hover) */}
          <div
            role="listbox"
            aria-label="Service capabilities — swipe vertically or tap to switch"
            onPointerDown={handleWheelPointerDown}
            onPointerMove={handleWheelPointerMove}
            onPointerUp={handleWheelPointerEnd}
            onPointerCancel={handleWheelPointerEnd}
            className="relative mx-auto h-[290px] w-full max-w-[460px] touch-none select-none sm:h-[320px] sm:max-w-[540px] lg:col-span-6 lg:max-w-none"
            style={{ perspective: '900px' }}
          >
            {SERVICES.map((service, idx) => {
              const offset = idx - activeIdx;
              const absOffset = Math.abs(offset);
              const isActive = offset === 0;

              const translateY = offset * 56 + dragNudge;
              const rotateX = -offset * 15;
              const scale = isActive ? 1.03 : Math.max(0.84, 1 - absOffset * 0.075);
              const opacity = isActive
                ? 1
                : absOffset === 1
                  ? 0.48
                  : absOffset === 2
                    ? 0.24
                    : 0.1;

              return (
                <motion.button
                  key={service.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => selectService(idx)}
                  onClick={() => {
                    if (didSwipeRef.current) return;
                    selectService(idx);
                  }}
                  animate={{
                    y: translateY,
                    rotateX,
                    scale,
                    opacity,
                    z: isActive ? 24 : -absOffset * 28,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 320,
                    damping: 30,
                    mass: 0.85,
                  }}
                  className="group absolute top-1/2 left-1/2 flex h-[52px] w-full max-w-[520px] -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap sm:h-[64px] cursor-pointer"
                  style={{
                    zIndex: isActive ? 30 : 20 - absOffset,
                  }}
                >
                  {isActive ? (
                    <span className="relative inline-flex items-center gap-2.5 px-3.5 py-1.5 text-[var(--service-bar-ink)] sm:gap-4 sm:px-5">
                      {/* Spring Lock-On Corner Reticles */}
                      <motion.span
                        layoutId="service-reticle"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                      >
                        <span className="absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 border-current sm:h-2.5 sm:w-2.5" />
                        <span className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-current sm:h-2.5 sm:w-2.5" />
                        <span className="absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 border-current sm:h-2.5 sm:w-2.5" />
                        <span className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-current sm:h-2.5 sm:w-2.5" />
                      </motion.span>

                      <span className="flex items-center gap-1" aria-hidden="true">
                        <span className="h-[3.5px] w-[3.5px] bg-current sm:h-[4px] sm:w-[4px]" />
                        <span className="h-[3.5px] w-[3.5px] bg-current sm:h-[4px] sm:w-[4px]" />
                      </span>

                      <span className="font-display text-[clamp(0.98rem,4.6vw,1.75rem)] font-bold tracking-[-0.02em] uppercase">
                        {service.title}
                      </span>

                      <span className="flex items-center gap-1" aria-hidden="true">
                        <span className="h-[3.5px] w-[3.5px] bg-current sm:h-[4px] sm:w-[4px]" />
                        <span className="h-[3.5px] w-[3.5px] bg-current sm:h-[4px] sm:w-[4px]" />
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-start gap-1.5 text-[var(--ink-secondary)] transition-colors group-hover:text-[var(--ink-primary)]">
                      <span className="mt-1 font-mono text-[9px] text-[var(--ink-muted)] tabular-nums sm:text-[10px]">
                        [{service.index}]
                      </span>
                      <span className="font-display text-[clamp(0.94rem,4.3vw,1.7rem)] font-medium tracking-[-0.01em] uppercase">
                        {service.title}
                      </span>
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* RIGHT FLANKING SPRING PREVIEW CARD */}
          <div className="hidden lg:col-span-3 lg:flex lg:justify-end">
            <AnimatePresence mode="wait">
              <motion.button
                key={`right-${activeService.id}`}
                type="button"
                initial={{ opacity: 0, x: 32, y: 12, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                whileHover={{ scale: 1.03, y: -3 }}
                onClick={() => onSelectProject(rightProject)}
                className="group relative w-[250px] overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-left shadow-[0_24px_60px_rgba(0,0,0,0.22)] transition-colors hover:border-[var(--ink-primary)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.85)] cursor-pointer"
                aria-label={`Open linked project: ${rightProject.title}`}
              >
                <ArtworkVisual
                  image={rightProject.image}
                  graphicPlate={rightProject.graphicPlate}
                  alt={rightProject.imageAlt}
                  title={rightProject.title}
                  indexLabel={rightProject.index}
                  className="aspect-[16/10] w-full"
                />
                <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-[10px]">
                  <span className="truncate font-semibold tracking-[0.08em] text-[var(--ink-primary)] uppercase">
                    {rightProject.title}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]" />
                </div>
              </motion.button>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* BOTTOM TACTICAL SERVICE BRIEF & MOBILE/TABLET PREVIEW PAIR */}
      <div className="relative z-20 mx-auto mt-8 max-w-[920px] px-5 text-center sm:mt-10 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={`brief-${activeService.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-[var(--ink-muted)] uppercase sm:text-[11px]">
              [{activeService.index}] {activeService.shortTag}
              <span aria-hidden="true" className="mx-2 opacity-50">
                ·
              </span>
              <span className="font-semibold text-[var(--ink-primary)]">
                {activeService.metric}
              </span>
            </p>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activeService.description}
            </p>

            <p className="mt-4 text-xs leading-relaxed text-[var(--ink-muted)]">
              {activeService.deliverables.join('  ·  ')}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Animated Mobile/Tablet preview pair */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`mobile-previews-${activeService.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-7 grid max-w-xl grid-cols-2 gap-3 lg:hidden"
          >
            {[leftProject, rightProject].map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => onSelectProject(proj)}
                className="group overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-left transition-colors hover:border-[var(--ink-primary)] cursor-pointer"
              >
                <ArtworkVisual
                  image={proj.image}
                  graphicPlate={proj.graphicPlate}
                  alt={proj.imageAlt}
                  title={proj.title}
                  indexLabel={proj.index}
                  className="aspect-[16/10] w-full"
                />
                <span className="flex items-center justify-between gap-1.5 border-t border-[var(--border-hairline)] px-2.5 py-2.5 text-[10px] font-semibold text-[var(--ink-primary)] uppercase">
                  <span className="truncate">{proj.title}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                </span>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-7">
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-[10.5px] font-semibold tracking-[0.16em] text-[var(--ink-primary)] uppercase whitespace-nowrap shrink-0 transition-colors hover:border-[var(--accent-solid)] hover:bg-[var(--accent-solid)] hover:text-[var(--accent-ink)] cursor-pointer"
          >
            [ INQUIRE {activeService.title} ]
          </button>
        </div>
      </div>
    </section>
  );
}
