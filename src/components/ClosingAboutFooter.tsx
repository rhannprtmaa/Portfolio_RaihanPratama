import { Check, Copy } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PROFILE, PROJECTS, SERVICES, type ProjectItem } from '../data/portfolioData';
import { ArtworkVisual } from './ArtworkVisual';
import { ManifestoBand } from './ManifestoBand';

interface ClosingAboutFooterProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenContact: () => void;
}

const RIBBON_TEXT = [
  'TURNING COMPLEXITY INTO CLARITY',
  'SOFTWARE ENGINEER',
  'TURNING COMPLEXITY INTO CLARITY',
  'SOFTWARE ARCHITECTURE',
];

const FOOTER_LETTERS = [
  { char: 'r', cls: '-rotate-6 translate-y-2' },
  { char: 'h', cls: 'rotate-6 -translate-y-2' },
  { char: 'a', cls: '-rotate-12 translate-y-4' },
  { char: 'n', cls: 'rotate-12 translate-y-6' },
  { char: 'n', cls: '-rotate-6 translate-y-1' },
  { char: 'p', cls: 'rotate-12 translate-y-3' },
  { char: 'r', cls: '-rotate-12 translate-y-6' },
  { char: 't', cls: 'rotate-6 translate-y-2' },
  { char: 'm', cls: '-rotate-6 translate-y-4' },
  { char: 'a', cls: 'rotate-6 translate-y-1' },
  { char: 'a', cls: '-rotate-12 translate-y-3' },
];

export function ClosingAboutFooter({
  onSelectProject,
  onOpenContact,
}: ClosingAboutFooterProps) {
  const [copied, setCopied] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const floatingSamples = PROJECTS.slice(0, 4);

  return (
    <div id="about" className="bg-[var(--bg-canvas)] transition-colors duration-300">
      {/* Closing Editorial Manifesto Band */}
      <ManifestoBand
        lead="GOOD ENGINEERING IS BUILT ON CLEAR THINKING. ARCHITECTURE PROVIDES THE STRUCTURE, CODE GIVES IT SPEED, AND CRAFT"
        muted="ENSURES EVERY SYSTEM ENDURES AT SCALE."
      />

      {/* Dramatic Closing Portrait Stage with Unified Dual-Theme Studio Grade */}
      <section className="studio-closing-grade relative overflow-hidden border-b border-[var(--border-hairline)] pt-4 transition-colors duration-300">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[var(--bg-canvas)] to-transparent"
        />

        {/* Dual Horizontal Kinetic Ribbons Passing Behind Portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex flex-col gap-3 opacity-90"
        >
          <div className="tactical-ribbon marquee-wrapper -ml-8 w-[112vw] rotate-[4deg] overflow-hidden py-1">
            <div className="animate-marquee">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="flex shrink-0 items-center gap-6 pr-6 text-[9px] font-semibold tracking-[0.16em] uppercase"
                >
                  {RIBBON_TEXT.map((t, i) => (
                    <span key={i} className="whitespace-nowrap">
                      {t} ▪▪
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="tactical-ribbon marquee-wrapper -ml-8 w-[112vw] overflow-hidden py-1 opacity-80">
            <div className="animate-marquee-reverse">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="flex shrink-0 items-center gap-6 pr-6 text-[9px] font-semibold tracking-[0.16em] uppercase"
                >
                  {RIBBON_TEXT.map((t, i) => (
                    <span key={i} className="whitespace-nowrap">
                      {t} ▪▪
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Portrait + Floating Interactive Case Thumbnails */}
        <div className="relative z-20 mx-auto flex min-h-[420px] max-w-[1160px] items-end justify-center px-6 sm:min-h-[500px]">
          {/* Floating Left Project Cards (Desktop) */}
          <motion.button
            type="button"
            initial={{ opacity: 0, x: -24, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            whileHover={{ y: -6, scale: 1.03 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={() => onSelectProject(floatingSamples[0])}
            className="group absolute top-16 left-6 z-30 hidden w-[160px] overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl hover:border-[var(--ink-primary)] md:block cursor-pointer"
            aria-label={`Open ${floatingSamples[0].title}`}
          >
            <ArtworkVisual
              image={floatingSamples[0].image}
              alt={floatingSamples[0].imageAlt}
              title={floatingSamples[0].title}
              className="aspect-[16/10] w-full"
            />
          </motion.button>

          <motion.button
            type="button"
            initial={{ opacity: 0, x: -18, y: 16 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            whileHover={{ y: -6, scale: 1.03 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24, delay: 0.08 }}
            onClick={() => onSelectProject(floatingSamples[2])}
            className="group absolute bottom-16 left-14 z-30 hidden w-[176px] overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl hover:border-[var(--ink-primary)] lg:block cursor-pointer"
            aria-label={`Open ${floatingSamples[2].title}`}
          >
            <ArtworkVisual
              image={floatingSamples[2].image}
              alt={floatingSamples[2].imageAlt}
              title={floatingSamples[2].title}
              className="aspect-[16/10] w-full"
            />
          </motion.button>

          {/* Central Silhouetted Portrait */}
          <div className="relative z-20 flex flex-col items-center">
            {portraitFailed ? (
              <div className="flex h-[340px] w-[255px] items-end justify-center bg-[var(--bg-surface)] p-6 sm:h-[380px] sm:w-[280px]">
                <span className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                  {PROFILE.fullName}
                </span>
              </div>
            ) : (
              <div className="relative h-[340px] w-auto aspect-[3/4] sm:h-[440px] md:h-[460px]">
                <svg
                  viewBox="0 0 300 400"
                  className="h-full w-full overflow-visible drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)] dark:drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)]"
                  role="img"
                  aria-label={PROFILE.portraitAlt}
                >
                  <defs>
                    <filter id="em-closing-feather" x="-6%" y="-6%" width="112%" height="112%">
                      <feGaussianBlur stdDeviation="2.6" />
                    </filter>
                    <mask id="em-closing-silhouette">
                      <rect x="0" y="0" width="300" height="400" fill="black" />
                      <path
                        d="M 150 32
                           C 174 32, 192 52, 197 86
                           C 199 102, 198 110, 203 118
                           C 206 126, 204 142, 198 148
                           C 194 160, 190 169, 192 177
                           C 218 186, 258 198, 270 224
                           C 279 252, 282 315, 280 404
                           L 18 404
                           C 17 315, 22 252, 33 222
                           C 46 196, 86 184, 112 175
                           C 113 166, 108 158, 104 147
                           C 98 141, 97 125, 100 117
                           C 104 110, 103 100, 106 85
                           C 111 52, 127 32, 150 32 Z"
                        fill="white"
                        filter="url(#em-closing-feather)"
                      />
                    </mask>
                  </defs>
                  <image
                    href={PROFILE.portraitImage}
                    x="0"
                    y="0"
                    width="300"
                    height="400"
                    preserveAspectRatio="xMidYMin slice"
                    mask="url(#em-closing-silhouette)"
                    onError={() => setPortraitFailed(true)}
                  />
                </svg>

                {/* Crisp Center Overlay Bracket Actions on Dark Portrait Torso (>= 44px touch targets) */}
                <div className="absolute inset-x-0 bottom-4 flex flex-wrap items-center justify-center gap-4 sm:bottom-7 sm:gap-6">
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="inline-flex min-h-[44px] items-center text-[10px] font-medium tracking-[0.14em] text-[#EEF1EF] uppercase whitespace-nowrap transition-colors hover:text-white cursor-pointer"
                  >
                    [ START A PROJECT ]
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-[10px] font-medium tracking-[0.14em] text-[#C4CCC9] uppercase whitespace-nowrap transition-colors hover:text-white cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        [ EMAIL COPIED ]
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        [ GET IN TOUCH ]
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Floating Right Project Cards (Desktop) */}
          <motion.button
            type="button"
            initial={{ opacity: 0, x: 24, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            whileHover={{ y: -6, scale: 1.03 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24, delay: 0.04 }}
            onClick={() => onSelectProject(floatingSamples[1])}
            className="group absolute top-20 right-10 z-30 hidden w-[166px] overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl hover:border-[var(--ink-primary)] md:block cursor-pointer"
            aria-label={`Open ${floatingSamples[1].title}`}
          >
            <ArtworkVisual
              image={floatingSamples[1].image}
              alt={floatingSamples[1].imageAlt}
              title={floatingSamples[1].title}
              className="aspect-[16/10] w-full"
            />
          </motion.button>

          <motion.button
            type="button"
            initial={{ opacity: 0, x: 18, y: 16 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            whileHover={{ y: -6, scale: 1.03 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24, delay: 0.12 }}
            onClick={() => onSelectProject(floatingSamples[3])}
            className="group absolute right-6 bottom-12 z-30 hidden w-[172px] overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl hover:border-[var(--ink-primary)] lg:block cursor-pointer"
            aria-label={`Open ${floatingSamples[3].title}`}
          >
            <ArtworkVisual
              image={floatingSamples[3].image}
              alt={floatingSamples[3].imageAlt}
              title={floatingSamples[3].title}
              className="aspect-[16/10] w-full"
            />
          </motion.button>
        </div>
      </section>

      {/* EDITORIAL FOOTER — Seamless Dual-Theme Canvas */}
      <footer className="relative overflow-hidden bg-[var(--bg-canvas)] pt-16 transition-colors duration-300">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Statement */}
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink-primary)] uppercase sm:text-3xl">
                LET&apos;S BUILD
                <br />
                SOMETHING REMARKABLE
              </h2>
              <p className="mt-4 max-w-sm text-[11px] leading-[1.7] tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                {PROFILE.bioParagraphs[0]}
              </p>
              <button
                type="button"
                onClick={onOpenContact}
                className="mt-6 inline-flex min-h-[44px] items-center text-[11px] font-semibold tracking-[0.14em] text-[var(--ink-primary)] uppercase transition-opacity hover:opacity-75 cursor-pointer"
              >
                [ CONTACT ME ]
              </button>
            </div>

            {/* Right 3 Bracketed Directory Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:justify-items-end">
              <div className="flex flex-col gap-2.5 text-[10px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                <a href="#top" className="transition-colors hover:text-[var(--ink-primary)]">
                  [ HOME ]
                </a>
                <a href="#about-dossier" className="transition-colors hover:text-[var(--ink-primary)]">
                  [ ABOUT ]
                </a>
                <a href="#experience" className="transition-colors hover:text-[var(--ink-primary)]">
                  [ EXPERIENCE ]
                </a>
                <a href="#services" className="transition-colors hover:text-[var(--ink-primary)]">
                  [ SERVICES ]
                </a>
                <a href="#projects" className="transition-colors hover:text-[var(--ink-primary)]">
                  [ PROJECTS ]
                </a>
                <a href="#certificates" className="transition-colors hover:text-[var(--ink-primary)]">
                  [ CERTIFICATES ]
                </a>
              </div>

              <div className="flex flex-col gap-2.5 text-[10px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                {SERVICES.map((s) => (
                  <a
                    key={s.id}
                    href="#services"
                    className="whitespace-nowrap transition-colors hover:text-[var(--ink-primary)]"
                  >
                    [ {s.title} ]
                  </a>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 text-[10px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                {PROFILE.socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="whitespace-nowrap transition-colors hover:text-[var(--ink-primary)]"
                  >
                    [ {link.label} ]
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Monumental Kinetic Deconstructed Wordmark Footer Graphic (rhannprtmaa) */}
          <div className="mt-14 overflow-hidden border-t border-[var(--border-hairline)] pt-6 pb-4 sm:mt-16">
            <div
              aria-hidden="true"
              className="flex select-none items-end justify-between text-[var(--border-strong)]/80"
              style={{ fontFamily: 'var(--font-condensed)' }}
            >
              {FOOTER_LETTERS.map((item, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -10, color: 'var(--ink-primary)' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.03,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block text-[clamp(2.35rem,9.8vw,10.5rem)] leading-[0.84] font-bold tracking-tight ${item.cls}`}
                >
                  {item.char}
                </motion.span>
              ))}
            </div>
            <div className="mt-5 flex flex-col items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--ink-muted)] uppercase sm:mt-4 sm:flex-row">
              <span>© 2026 {PROFILE.fullName} — ALL RIGHTS RESERVED</span>
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
