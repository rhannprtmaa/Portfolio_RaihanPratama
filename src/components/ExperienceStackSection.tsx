import { motion, useReducedMotion } from 'motion/react';
import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import { playHudClick } from '../sounds';
import type { ExperienceItem } from '../data/portfolioData';

interface ExperienceStackSectionProps {
  experiences: ExperienceItem[];
}

export function ExperienceStackSection({ experiences }: ExperienceStackSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const markers = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    // Read the original positions, which stay put while the cards overlap.
    const syncIndex = () => {
      const line = Math.max(160, window.innerHeight * .38);
      let current = 0;
      markers.current.forEach((marker, idx) => {
        if (marker && marker.getBoundingClientRect().top <= line) current = idx;
      });
      setActiveIndex(current);
    };
    syncIndex();
    window.addEventListener('scroll', syncIndex, { passive: true });
    window.addEventListener('resize', syncIndex);
    return () => {
      window.removeEventListener('scroll', syncIndex);
      window.removeEventListener('resize', syncIndex);
    };
  }, [experiences.length]);

  const scrollToCard = (idx: number) => {
    playHudClick(idx - activeIndex);
    markers.current[idx]?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
  };

  return (
    <section
      id="experience"
      className="relative scroll-mt-16 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 transition-colors duration-300 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="experience-heading mb-10 flex flex-col items-start justify-between gap-4 sm:mb-14 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-[var(--ink-muted)] uppercase tabular-nums">
              Career timeline
            </p>
            <h2 tabIndex={-1} className="mt-2 font-display text-[clamp(1.85rem,4.4vw,3.15rem)] font-bold tracking-[-0.03em] text-[var(--ink-primary)] uppercase outline-none">
              EXPERIENCE &amp; EDUCATION
            </h2>
          </div>

          {/* Mobile / Tablet Quick Numeric Jump Bar */}
          <div
            role="tablist"
            aria-label="Jump to experience stage"
            className="flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 lg:hidden"
          >
            {experiences.map((exp, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => scrollToCard(idx)}
                  className={`inline-flex h-11 min-w-[44px] items-center justify-center font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-solid)] text-[var(--accent-ink)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {exp.index}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main 2-Column Sticky Stacking Stage */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Desktop Left Sticky Vertical Numeric Index Rail (Video 00:24–00:33) */}
          <div className="experience-rail hidden lg:col-span-2 lg:sticky lg:flex lg:flex-col lg:gap-2">
            {experiences.map((exp, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  aria-current={active ? 'step' : undefined}
                  className={`group flex h-12 items-center gap-3 border px-3 text-left font-mono text-xs font-semibold tabular-nums transition-all duration-200 cursor-pointer ${
                    active
                      ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-ink)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span>{exp.index}.</span>
                  <span className="truncate text-[9.5px] tracking-[0.12em] uppercase">
                    {exp.badgeCode}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Sticky Stacking Cards */}
          <div className="relative flex flex-col pb-8 lg:col-span-10">
            {experiences.map((exp, idx) => {
              const isActive = activeIndex === idx;
              const offset = { '--card-offset': `${idx * 16}px` } as CSSProperties;

              return (
                <Fragment key={exp.id}>
                  <span
                    id={exp.id}
                    ref={el => { markers.current[idx] = el; }}
                    className="experience-marker mt-6 first:mt-0 lg:mt-10"
                    style={offset}
                    aria-hidden="true"
                  />
                  <article
                    style={{ ...offset, zIndex: 10 + idx }}
                    data-covered={idx < activeIndex}
                    className={`experience-card portfolio-card relative p-5 sm:p-7 lg:p-9 ${
                      isActive
                        ? 'border-[var(--border-strong)]'
                        : 'border-[var(--border-hairline)]'
                    }`}
                  >
                    {/* Subtle Corner Lock-On Reticles on Active Card */}
                    {isActive && (
                      <>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[var(--ink-primary)]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-px -bottom-px h-3 w-3 border-r-2 border-b-2 border-[var(--ink-primary)]"
                        />
                      </>
                    )}

                    {/* Card Header Row */}
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
                      <div className="flex items-start gap-4">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent-solid)] font-mono text-sm font-bold text-[var(--accent-ink)] tabular-nums">
                          {exp.index}
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-bold tracking-tight text-[var(--ink-primary)] uppercase sm:text-xl lg:text-2xl">
                            {exp.role}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[var(--ink-secondary)]">
                            {exp.organization}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-start font-mono text-[10.5px] tracking-[0.12em] text-[var(--ink-muted)] uppercase tabular-nums sm:items-end">
                        <span className="font-semibold text-[var(--ink-primary)]">
                          {exp.period}
                        </span>
                        <span className="mt-1">
                          {exp.type} · {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Impact Highlights */}
                    <ul className="mt-5 space-y-3">
                      {exp.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-[var(--accent-solid)]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Unboxed Stack Focus Footer (Zero-Pill Discipline) */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 font-mono text-[10.5px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                      <span>STACK · {exp.stackFocus.join(' · ')}</span>

                    </div>
                  </article>
                </Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
