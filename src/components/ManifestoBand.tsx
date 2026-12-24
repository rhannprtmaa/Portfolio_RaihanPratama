import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

interface ManifestoBandProps {
  lead: string;
  muted: string;
}

export function ManifestoBand({ lead, muted }: ManifestoBandProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  // Smooth scroll-linked illumination & hairline architectural expansion
  const mutedOpacity = useTransform(scrollYProgress, [0.15, 0.9], [0.35, 0.95]);
  const lineScale = useTransform(scrollYProgress, [0.05, 0.85], [0.2, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.85], [22, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[var(--bg-canvas)] py-20 transition-colors duration-300 sm:py-24 lg:py-32"
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        {/* Left Hairline + Double-Square Colon Anchor */}
        <div className="hidden flex-1 items-center gap-4 md:flex" aria-hidden="true">
          <motion.span
            style={{ scaleX: lineScale }}
            className="h-px flex-1 origin-left bg-[var(--border-hairline)]"
          />
          <span className="flex flex-col gap-1.5">
            <span className="h-[4px] w-[4px] bg-[var(--ink-secondary)]" />
            <span className="h-[4px] w-[4px] bg-[var(--ink-secondary)]" />
          </span>
        </div>

        {/* Centered Two-Tone Editorial Statement with Scroll-Linked Reveal */}
        <motion.p
          style={{ y: textY }}
          className="mx-auto max-w-[780px] text-center font-display text-[clamp(1.35rem,2.6vw,2.35rem)] font-medium leading-[1.22] tracking-[-0.02em] uppercase"
        >
          <span className="text-[var(--ink-primary)]">{lead} </span>
          <motion.span style={{ opacity: mutedOpacity }} className="text-[var(--ink-muted)]">
            {muted}
          </motion.span>
        </motion.p>

        {/* Right Double-Square Colon Anchor + Hairline */}
        <div className="hidden flex-1 items-center gap-4 md:flex" aria-hidden="true">
          <span className="flex flex-col gap-1.5">
            <span className="h-[4px] w-[4px] bg-[var(--ink-secondary)]" />
            <span className="h-[4px] w-[4px] bg-[var(--ink-secondary)]" />
          </span>
          <motion.span
            style={{ scaleX: lineScale }}
            className="h-px flex-1 origin-right bg-[var(--border-hairline)]"
          />
        </div>
      </div>
    </section>
  );
}
