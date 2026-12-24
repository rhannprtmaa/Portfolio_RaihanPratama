import { Award, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE, type CertificateItem } from '../data/portfolioData';

interface CertificatesCarouselSectionProps {
  certificates: CertificateItem[];
}

export function CertificatesCarouselSection({
  certificates,
}: CertificatesCarouselSectionProps) {
  const { playHudClick } = useTheme();
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const touchStartX = useRef<number | null>(null);

  const active = certificates[activeIdx] ?? certificates[0];

  const goPrev = () => {
    playHudClick(-1);
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  const goNext = () => {
    playHudClick(1);
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % certificates.length);
  };

  const jumpTo = (idx: number) => {
    if (idx === activeIdx) return;
    playHudClick(idx > activeIdx ? 1 : -1);
    setDirection(idx > activeIdx ? 1 : -1);
    setActiveIdx(idx);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    touchStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || touchStartX.current === null) return;
    const dx = e.clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <section
      id="certificates"
      className="scroll-mt-16 overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 transition-colors duration-300 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="font-mono text-[10px] tracking-[0.22em] text-[var(--ink-muted)] uppercase">
            {certificates.length} credentials
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,4.4vw,3.15rem)] font-bold tracking-[-0.03em] text-[var(--ink-primary)] uppercase">
            CERTIFICATES &amp; ACHIEVEMENTS
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--ink-secondary)]">
            Verified technical certifications, hackathon recognition, and continuous
            engineering benchmarks.
          </p>
        </motion.div>

        {/* Main Swipeable Carousel Stage */}
        <div className="relative mt-10 select-none sm:mt-12">
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => { touchStartX.current = null; }}
            className="portfolio-card relative touch-pan-y overflow-hidden p-5 sm:p-8 lg:p-10"
          >
            {/* Tactical Corner Reticles */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2 border-[var(--ink-primary)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-px -bottom-px h-3.5 w-3.5 border-r-2 border-b-2 border-[var(--ink-primary)]"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active.id}
                custom={direction}
                variants={{
                  enter: (dir: number) => ({ opacity: 0, x: dir * 55, rotate: dir * 1.5 }),
                  leave: (dir: number) => ({ opacity: 0, x: dir * -55, rotate: dir * -1.5 }),
                }}
                initial="enter"
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit="leave"
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                {/* Left Editorial Credential Narrative */}
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[var(--ink-muted)] uppercase tabular-nums">
                    <span className="text-[var(--ink-primary)]">{active.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{active.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{active.year}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] uppercase sm:text-3xl">
                    {active.title}
                  </h3>

                  <p className="mt-2 font-mono text-xs tracking-[0.08em] text-[var(--ink-secondary)] uppercase">
                    Issued by {active.issuer}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
                    {active.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 font-mono text-[10.5px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                    <span className="text-[var(--ink-primary)]">{active.highlight}</span>
                    <span className="tabular-nums">ID: {active.credentialId}</span>
                  </div>
                </div>

                {/* Right Architectural Certificate Specimen Plate */}
                <div className="lg:col-span-6">
                  <div className="relative rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-3 sm:p-6">
                    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-7">
                      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                        <div className="flex items-center gap-2.5 text-[var(--ink-primary)]">
                          {active.category === 'CERTIFICATION' ? (
                            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <Award className="h-5 w-5" aria-hidden="true" />
                          )}
                          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">
                            {active.issuer}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--ink-muted)] tabular-nums">
                          {active.year}
                        </span>
                      </div>

                      <div className="py-6 sm:py-8">
                        <p className="font-mono text-[9.5px] tracking-[0.2em] text-[var(--ink-muted)] uppercase">
                          Awarded to
                        </p>
                        <p className="mt-1.5 font-display text-xl font-bold tracking-tight text-[var(--ink-primary)] uppercase sm:text-2xl">
                          {PROFILE.fullName}
                        </p>
                        <p className="mt-3 text-xs leading-relaxed font-medium text-[var(--ink-secondary)] sm:text-sm">
                          {active.title}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 font-mono text-[9.5px] tracking-[0.14em] text-[var(--ink-muted)] uppercase tabular-nums">
                        <span>{active.credentialId}</span>
                        <span className="font-semibold text-[var(--ink-primary)]">
                          VERIFIED RECORD
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Controls: Prev + Interactive Indicators + Next (Video 01:08) */}
          <div className="mt-6 flex items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous certificate"
              className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div
              role="tablist"
              aria-label="Select certificate slide"
              className="flex items-center gap-2"
            >
              {certificates.map((cert, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={cert.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View certificate ${cert.index}: ${cert.title}`}
                    onClick={() => jumpTo(idx)}
                    className={`h-2.5 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'w-7 bg-[var(--ink-primary)]'
                        : 'w-2.5 bg-[var(--border-strong)] hover:bg-[var(--ink-secondary)]'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next certificate"
              className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
