import { ArrowDown, Moon, RotateCcw, Sun, Volume2, VolumeX } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface HeroRibbonProps {
  onOpenContact: () => void;
}

const SPARK_RAYS = [
  { deg: 0, dist: 155, len: 42 },
  { deg: 28, dist: 168, len: 52 },
  { deg: 58, dist: 148, len: 34 },
  { deg: 90, dist: 132, len: 36 },
  { deg: 122, dist: 150, len: 44 },
  { deg: 152, dist: 170, len: 54 },
  { deg: 180, dist: 158, len: 42 },
  { deg: 208, dist: 166, len: 48 },
  { deg: 238, dist: 144, len: 34 },
  { deg: 270, dist: 132, len: 36 },
  { deg: 302, dist: 150, len: 46 },
  { deg: 332, dist: 168, len: 50 },
];

const DIAGONAL_WALL_ROWS = [
  {
    words: ['FULL-STACK', 'TYPESCRIPT', 'REACT', 'NEXT.JS', 'WEBGL'],
    reverse: false,
  },
  {
    words: ['CLOUD', 'DOCKER', 'BACKEND', 'GOLANG', 'POSTGRESQL'],
    reverse: true,
  },
  {
    words: ['DEVOPS', 'SYSTEMS', 'ARCHITECTURE', 'SCALABLE', 'APIS'],
    reverse: false,
  },
  {
    words: ['SOFTWARE ENGINEER', 'KUBERNETES', 'CLEAN CODE', 'LOW LATENCY'],
    reverse: true,
  },
];

export function HeroRibbon({ onOpenContact }: HeroRibbonProps) {
  const { theme, toggleTheme, sfxEnabled, toggleSfx, playHudClick } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  // Opening intro choreography: 'boot' (giant zoomed-in switch) -> 'ready' (zoomed out to hero)
  const [introDone, setIntroDone] = useState(Boolean(prefersReducedMotion));
  const [introRunId, setIntroRunId] = useState(0);
  const [bootProgress, setBootProgress] = useState(prefersReducedMotion ? 100 : 0);
  const [burstKey, setBurstKey] = useState(0);
  const [wallBoost, setWallBoost] = useState(false);

  const isLight = theme === 'light';

  // Run crisp opening zoom-out sequence on initial load or manual replay
  useEffect(() => {
    if (prefersReducedMotion) {
      setIntroDone(true);
      setBootProgress(100);
      return;
    }

    setIntroDone(false);
    setBootProgress(12);

    const t1 = window.setTimeout(() => setBootProgress(58), 180);
    const t2 = window.setTimeout(() => setBootProgress(100), 420);
    const t3 = window.setTimeout(() => setIntroDone(true), 640);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [introRunId, prefersReducedMotion]);

  // Scroll-linked reveal of the angled monumental kinetic engineering wall (Video 00:10-00:13)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const wallOpacityScroll = useTransform(scrollYProgress, [0.06, 0.34, 0.85], [0, 0.92, 0.45]);
  const wallScaleScroll = useTransform(scrollYProgress, [0.06, 0.45], [0.96, 1.04]);
  const titleYScroll = useTransform(scrollYProgress, [0, 0.55], [0, -56]);
  const titleOpacityScroll = useTransform(scrollYProgress, [0.05, 0.42], [1, 0.08]);

  const handleGiantSwitchClick = () => {
    setBurstKey((prev) => prev + 1);
    setWallBoost(true);
    toggleTheme();
    window.setTimeout(() => setWallBoost(false), 1800);
  };

  const handleReplayIntro = () => {
    playHudClick(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIntroRunId((id) => id + 1);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="studio-hero-grade relative flex min-h-[100svh] flex-col justify-between overflow-hidden transition-colors duration-300"
    >
      {/* OPENING FULL-SCREEN INTRO BACKDROP CURTAIN (fades smoothly as switch zooms into Hero) */}
      <AnimatePresence>
        {!introDone && (
          <motion.div
            key={`intro-veil-${introRunId}`}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[50] flex flex-col items-center justify-end bg-[var(--bg-canvas)] pb-14"
          >
            <div className="flex flex-col items-center gap-2.5 font-mono text-[10px] tracking-[0.24em] text-[var(--ink-muted)] uppercase tabular-nums">
              <span>INITIALIZING INTERFACE · {String(bootProgress).padStart(3, '0')}%</span>
              <div className="h-[2px] w-44 overflow-hidden bg-[var(--border-hairline)]">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: bootProgress / 100 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full origin-left bg-[var(--ink-primary)]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MONUMENTAL DIAGONAL KINETIC ENGINEERING WALL (Video 00:10-00:13: surges on switch click & scroll) */}
      <motion.div
        aria-hidden="true"
        style={{
          opacity: wallBoost ? 0.9 : wallOpacityScroll,
          scale: wallScaleScroll,
        }}
        className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center gap-3 overflow-hidden transition-opacity duration-500 sm:gap-4"
      >
        <div className="-mx-24 flex -rotate-[8deg] flex-col gap-3 sm:gap-4">
          {DIAGONAL_WALL_ROWS.map((row, rIdx) => (
            <div
              key={rIdx}
              className="tactical-ribbon overflow-hidden py-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.22)] sm:py-2"
            >
              <div
                className={
                  row.reverse ? 'animate-marquee-reverse' : 'animate-marquee'
                }
              >
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    className="flex shrink-0 items-center gap-7 pr-7 text-[clamp(2rem,6vw,4.6rem)] leading-[0.88] font-bold tracking-[-0.02em] uppercase"
                    style={{ fontFamily: 'var(--font-condensed)' }}
                  >
                    {row.words.map((word, wIdx) => (
                      <span
                        key={`${dup}-${wIdx}`}
                        className="flex items-center gap-7 whitespace-nowrap"
                      >
                        <span>{word}</span>
                        <span className="h-2.5 w-2.5 bg-current opacity-60 sm:h-3 sm:w-3" />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* SUBTLE ARCHITECTURAL CORNER HUD COORDINATES (Minimalist Tactical Framing) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-24 z-20 hidden items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[var(--ink-muted)] uppercase sm:inset-x-8 md:flex lg:inset-x-12"
      >
        <span>SYS · {isLight ? 'LIGHT STUDIO' : 'DARK GRAPHITE'}</span>
        <span>EDITION · 2026</span>
      </div>

      {/* MAIN CENTERED HERO STAGE (Exact Video-Inspired Monumental Centered Hierarchy in Our Style) */}
      <div
        className={`relative mx-auto flex w-full max-w-[1380px] flex-1 flex-col items-center justify-center px-5 pt-28 pb-10 text-center sm:px-8 sm:pt-32 lg:px-12 ${
          introDone ? 'z-30' : 'z-[60]'
        }`}
      >
        {/* TOP MASSIVE CONDENSED DISPLAY NAME (Fades & settles right as switch zooms out) */}
        <motion.div
          style={{ y: titleYScroll, opacity: titleOpacityScroll }}
          className="w-full"
        >
          <motion.h1
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={
              introDone
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 26, scale: 0.96 }
            }
            transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full select-none text-[clamp(3.3rem,12.2vw,10.2rem)] leading-[0.84] font-bold tracking-[-0.025em] text-[var(--ink-primary)] uppercase"
            style={{ fontFamily: 'var(--font-condensed)' }}
          >
            <span className="block">LAODE RAIHAN</span>
            <span className="mt-1 block text-[var(--ink-primary)]">
              <span className="text-[var(--ink-muted)]">&ldquo;</span>
              PRATAMA
              <span className="text-[var(--ink-muted)]">&rdquo;</span>
            </span>
          </motion.h1>
        </motion.div>

        {/* CENTERPIECE: GIANT TACTILE MECHANICAL DARK / LIGHT SWITCH WITH ZOOM-OUT INTRO & SPARK BURST */}
        <div className="relative z-50 my-7 flex flex-col items-center justify-center sm:my-9">
          {/* 12-Ray Radial Tactical Energy Spark Burst on Click (Video 00:07-00:09) */}
          <AnimatePresence>
            {burstKey > 0 && (
              <span
                key={`spark-${burstKey}`}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
              >
                {SPARK_RAYS.map((ray, idx) => (
                  <motion.span
                    key={idx}
                    initial={{
                      opacity: 1,
                      scaleX: 0.25,
                      x: 0,
                    }}
                    animate={{
                      opacity: 0,
                      scaleX: 1.35,
                      x: ray.dist,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 0.52,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{
                      width: `${ray.len}px`,
                      rotate: `${ray.deg}deg`,
                      transformOrigin: 'left center',
                    }}
                    className="absolute top-0 left-0 h-[3px] rounded-full bg-[var(--ink-primary)]"
                  />
                ))}
              </span>
            )}
          </AnimatePresence>

          {/* Animated Giant Switch Wrapper — Starts MASSIVE on boot, zooms smoothly to 1x */}
          <motion.div
            key={`switch-intro-${introRunId}`}
            initial={prefersReducedMotion ? { scale: 1 } : { scale: 2.35 }}
            animate={introDone ? { scale: 1 } : { scale: 2.35 }}
            transition={{
              duration: 0.78,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative"
          >
            {/* Tactical Lock-On Corner Reticles Framing the Giant Switch */}
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.15 }}
              animate={introDone ? { opacity: 1, scale: 1 } : { opacity: 0.45, scale: 1.06 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="pointer-events-none absolute -inset-3.5 sm:-inset-4"
            >
              <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-[var(--border-strong)]" />
              <span className="absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 border-[var(--border-strong)]" />
              <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-[var(--border-strong)]" />
              <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b-2 border-r-2 border-[var(--border-strong)]" />
            </motion.span>

            <motion.button
              type="button"
              role="switch"
              aria-checked={isLight}
              aria-label={
                isLight
                  ? 'Light Studio Mode active — click to switch to Dark Graphite Mode'
                  : 'Dark Graphite Mode active — click to switch to Light Studio Mode'
              }
              onClick={handleGiantSwitchClick}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="group relative flex h-[106px] w-[224px] items-center rounded-full border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5 shadow-[inset_0_6px_18px_rgba(0,0,0,0.16),0_18px_48px_rgba(0,0,0,0.2)] transition-colors duration-300 hover:border-[var(--ink-primary)] dark:shadow-[inset_0_8px_22px_rgba(0,0,0,0.82),0_22px_56px_rgba(0,0,0,0.78)] sm:h-[126px] sm:w-[272px] sm:p-3 cursor-pointer"
            >
              {/* Subtle Recessed Track Indicator Labels */}
              <span
                aria-hidden="true"
                className="pointer-events-none flex w-full items-center justify-between px-6 font-mono text-[10px] font-semibold tracking-[0.2em] text-[var(--ink-muted)] uppercase sm:px-7 sm:text-[11px]"
              >
                <span className={!isLight ? 'opacity-0' : 'opacity-80'}>DARK</span>
                <span className={isLight ? 'opacity-0' : 'opacity-80'}>LIGHT</span>
              </span>

              {/* Sculpted Machined Sliding Core */}
              <motion.span
                layout
                transition={{
                  type: 'spring',
                  stiffness: 360,
                  damping: 26,
                  mass: 0.9,
                }}
                className={`absolute top-2.5 bottom-2.5 flex aspect-square items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--accent-solid)] text-[var(--accent-ink)] shadow-[0_10px_24px_rgba(0,0,0,0.35)] sm:top-3 sm:bottom-3 ${
                  isLight ? 'right-2.5 sm:right-3' : 'left-2.5 sm:left-3'
                }`}
              >
                {/* Concentric Machined Inner Ring */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-full border border-current opacity-25"
                />
                {isLight ? (
                  <Sun className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
                ) : (
                  <Moon className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
                )}
              </motion.span>
            </motion.button>
          </motion.div>

          {/* Crisp Interactive Prompt Caption below Switch */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={introDone ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-5 font-mono text-[10px] tracking-[0.2em] text-[var(--ink-muted)] uppercase"
          >
            {isLight ? 'MODE: LIGHT STUDIO' : 'MODE: DARK GRAPHITE'}
            <span aria-hidden="true" className="mx-2 opacity-50">
              ·
            </span>
            <span>CLICK SWITCH TO FLIP</span>
          </motion.p>
        </div>

        {/* BOTTOM CENTERED SOFTWARE ENGINEER IDENTITY & ACTIONS */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-xl flex-col items-center"
        >
          <p className="font-display text-base font-semibold tracking-[0.06em] text-[var(--ink-primary)] uppercase sm:text-lg">
            Software Engineer
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
            Passionate about building scalable full-stack systems, cloud
            architecture, and high-frame-rate interactive web experiences.
          </p>

          {/* Clean Primary Action Pair (>= 44px touch targets) */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center border border-[var(--accent-solid)] bg-[var(--accent-solid)] px-5 py-2.5 font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[var(--accent-ink)] uppercase whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
            >
              [ Explore Projects ]
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex min-h-[44px] items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[var(--ink-primary)] uppercase whitespace-nowrap shrink-0 transition-colors hover:border-[var(--ink-primary)] cursor-pointer"
            >
              [ Start a Project ]
            </button>
          </div>
        </motion.div>
      </div>

      {/* BOTTOM UTILITY BAR: Scroll Cue + Replay Intro + SFX Control */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="relative z-30 mx-auto flex w-full max-w-[1380px] items-center justify-between px-5 pb-5 sm:px-8 sm:pb-6 lg:px-12"
      >
        <a
          href="#about-dossier"
          className="inline-flex min-h-[40px] items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[var(--ink-muted)] uppercase transition-colors hover:text-[var(--ink-primary)]"
        >
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Scroll to explore</span>
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReplayIntro}
            aria-label="Replay opening animation"
            title="Replay opening animation"
            className="inline-flex h-10 items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 font-mono text-[10px] tracking-[0.14em] text-[var(--ink-secondary)] uppercase transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] sm:h-9 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span className="hidden sm:inline">Intro</span>
          </button>
          <button
            type="button"
            onClick={toggleSfx}
            aria-pressed={sfxEnabled}
            aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className={`inline-flex h-10 items-center gap-1.5 border px-3 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors sm:h-9 cursor-pointer ${
              sfxEnabled
                ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-ink)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {sfxEnabled ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>SFX</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
