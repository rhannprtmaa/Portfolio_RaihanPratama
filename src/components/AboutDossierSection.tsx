import { ArrowUpRight, Check, Download, Github, Linkedin, Mail } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { EXPERIENCES, PROFILE, TECH_TOOLS } from '../data/portfolioData';

interface AboutDossierSectionProps {
  onOpenContact: () => void;
}

const ABOUT_TICKER = [
  'ABOUT ME',
  'SOFTWARE ENGINEER',
  'LAODE RAIHAN PRATAMA',
  'FULL-STACK & CLOUD SYSTEMS',
];

function AboutLetter({ letter, index, progress }: {
  letter: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = [0, .24, .05, .32, .1, .18, .36][index];
  const enter = useTransform(progress, [start, start + .53], [0, 1]);
  const y = useTransform(enter, [0, 1], ['65%', '0%']);
  const rotate = useTransform(enter, [0, 1], [index % 2 ? -58 : 45, 0]);
  const scale = useTransform(enter, [0, .8, 1], [.1, 1.06, 1]);
  return (
    <motion.span className="inline-block" style={{ y, rotate, scale, opacity: enter }}>
      {letter}
    </motion.span>
  );
}

export function AboutDossierSection({ onOpenContact }: AboutDossierSectionProps) {
  const { playHudClick } = useTheme();
  const [downloaded, setDownloaded] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [imgError, setImgError] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ['start end', 'start 35%'],
  });
  const titleProgress = useTransform(scrollYProgress, [.01, .53], [0, 1]);
  const cardScale = useTransform(scrollYProgress, [.38, .73, .93], [1.24, 1.06, 1]);
  const cardClip = useTransform(scrollYProgress, [.36, .87], [
    'inset(0% 48% 0% 48% round 1.25rem)',
    'inset(-2% -2% -2% -2% round 1.25rem)',
  ]);
  const cardY = useTransform(scrollYProgress, [.35, .87], [100, 0]);

  const handleDownloadCv = () => {
    playHudClick(1);
    const cvLines = [
      `${PROFILE.fullName.toUpperCase()} (${PROFILE.wordmark})`,
      `${PROFILE.role} — ${PROFILE.subtitle}`,
      `Email: ${PROFILE.email} | Location: ${PROFILE.location}`,
      '',
      'PROFILE SUMMARY',
      PROFILE.bioLead,
      ...PROFILE.bioParagraphs,
      '',
      'CORE TECHNICAL ARSENAL',
      TECH_TOOLS.map((t) => `${t.name} (${t.category})`).join(' · '),
      '',
      'EXPERIENCE & EDUCATION',
      ...EXPERIENCES.flatMap((exp) => [
        `${exp.index}. ${exp.role} — ${exp.organization} (${exp.period})`,
        ...exp.highlights.map((h) => `   - ${h}`),
        '',
      ]),
    ].join('\n');

    try {
      const blob = new Blob([cvLines], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Laode_Raihan_Pratama_CV.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2600);
    } catch {
      setDownloaded(false);
    }
  };

  const handleCopyEmail = async () => {
    playHudClick(0);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="about-dossier"
      className="scroll-mt-16 overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--bg-canvas)] transition-colors duration-300"
    >
      {/* Kinetic Ticker Band Header */}
      <div
        aria-hidden="true"
        className="tactical-ribbon marquee-wrapper overflow-hidden py-3"
      >
        <div className="animate-marquee">
          {[0, 1, 2, 3].map((dup) => (
            <div
              key={dup}
              className="flex shrink-0 items-center gap-8 pr-8 font-mono text-sm font-bold tracking-[0.12em] uppercase sm:text-lg"
            >
              {ABOUT_TICKER.map((item, idx) => (
                <span key={`${dup}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                  <span>{item}</span>
                  <span className="h-[4px] w-[4px] bg-current" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Main Dossier Stage */}
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div ref={stage} className="mb-10 text-center sm:mb-14">
          <h2 className="about-title" aria-label="About me">
            {reduced ? 'ABOUT ME' : (
              <span aria-hidden="true">
                {Array.from('ABOUTME').map((letter, index) => (
                  <AboutLetter key={index} letter={letter} index={index} progress={titleProgress} />
                ))}
              </span>
            )}
          </h2>
        </div>

        <motion.div
          style={reduced ? undefined : { scale: cardScale, clipPath: cardClip, y: cardY }}
          className="portfolio-card relative origin-top p-6 sm:p-8 lg:p-10"
        >
          {/* Tactical Corner Reticles */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[var(--ink-primary)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-px -right-px h-4 w-4 border-t-2 border-r-2 border-[var(--ink-primary)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-[var(--ink-primary)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[var(--ink-primary)]"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center lg:gap-10">
            {/* Portrait Frame Column */}
            <div className="md:col-span-4">
              <div className="portrait-frame overflow-hidden bg-[var(--bg-elevated)]">
                {imgError ? (
                  <div className="flex aspect-[3/4] w-full items-center justify-center p-6 text-center font-mono text-xs text-[var(--ink-muted)] uppercase">
                    {PROFILE.fullName}
                  </div>
                ) : (
                  <img
                    src={PROFILE.portraitImage}
                    alt={PROFILE.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="aspect-[3/4] w-full object-cover object-top grayscale contrast-110"
                  />
                )}
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[var(--ink-muted)] uppercase tabular-nums">
                <span>{PROFILE.wordmark}</span>
                <span>{PROFILE.location}</span>
              </div>
            </div>

            {/* Bio & Actions Column */}
            <div className="md:col-span-8">
              <p className="font-mono text-[10.5px] tracking-[0.18em] text-[var(--ink-muted)] uppercase">
                {PROFILE.role}
                <span aria-hidden="true" className="mx-2 opacity-50">
                  ·
                </span>
                {PROFILE.subtitle}
              </p>

              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl lg:text-[40px]">
                {PROFILE.fullName}
              </h3>

              <p className="mt-4 text-sm leading-[1.8] text-[var(--ink-secondary)] sm:text-[15px]">
                <strong className="font-semibold text-[var(--ink-primary)]">
                  {PROFILE.fullName}
                </strong>{' '}
                is a{' '}
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Software Engineer
                </strong>{' '}
                focused on resilient full-stack systems, cloud-native APIs, and tactile
                high-frame-rate web interfaces. Core architecture spans{' '}
                <span className="border-b border-[var(--border-strong)] font-medium text-[var(--ink-primary)]">
                  TypeScript &amp; React
                </span>
                ,{' '}
                <span className="border-b border-[var(--border-strong)] font-medium text-[var(--ink-primary)]">
                  Go &amp; Node.js Microservices
                </span>
                ,{' '}
                <span className="border-b border-[var(--border-strong)] font-medium text-[var(--ink-primary)]">
                  Docker &amp; Google Cloud
                </span>
                , and{' '}
                <span className="border-b border-[var(--border-strong)] font-medium text-[var(--ink-primary)]">
                  Three.js WebGL Systems
                </span>
                .
              </p>

              <p className="mt-3 text-sm leading-[1.75] text-[var(--ink-muted)]">
                {PROFILE.bioParagraphs[1]}
              </p>

              {/* Primary Dossier Actions (>= 44px touch targets) */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playHudClick(1);
                    onOpenContact();
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--accent-solid)] bg-[var(--accent-solid)] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-ink)] uppercase whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 cursor-pointer"
                >
                  Contact Me
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCv}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[var(--ink-primary)] uppercase whitespace-nowrap shrink-0 transition-colors hover:border-[var(--ink-primary)] cursor-pointer"
                >
                  {downloaded ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      CV Downloaded
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Download CV (.txt)
                    </>
                  )}
                </button>
              </div>

              {/* Clean Social & Direct Contact Strip */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-5">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] sm:h-10 sm:w-10"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] sm:h-10 sm:w-10"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-11 items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] sm:h-10 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied: {PROFILE.email}</span>
                    </>
                  ) : (
                    <>
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
