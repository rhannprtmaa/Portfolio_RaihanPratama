import { motion } from 'motion/react';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import type { TechToolItem } from '../data/portfolioData';

interface ToolsMarqueeSectionProps {
  tools: TechToolItem[];
}

function TechEmblem({ iconKey }: { iconKey: TechToolItem['iconKey'] }) {
  switch (iconKey) {
    case 'ts':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="30" height="30" stroke="currentColor" strokeWidth="1.8" />
          <path d="M11 16H19M15 16V26" stroke="currentColor" strokeWidth="2.1" strokeLinecap="square" />
          <path
            d="M25.5 17.5C24.8 16.5 23.6 16 22.3 16C20.5 16 19.4 17 19.4 18.4C19.4 20.1 21 20.6 22.7 21.1C24.5 21.6 25.8 22.2 25.8 24C25.8 25.6 24.4 26.6 22.4 26.6C20.7 26.6 19.5 25.9 18.8 24.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="2.6" fill="currentColor" />
          <ellipse cx="18" cy="18" rx="13" ry="5.2" stroke="currentColor" strokeWidth="1.6" />
          <ellipse
            cx="18"
            cy="18"
            rx="13"
            ry="5.2"
            transform="rotate(60 18 18)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="13"
            ry="5.2"
            transform="rotate(120 18 18)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case 'next':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="13.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M13 24V12L25 27" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          <path d="M23 12V19" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
        </svg>
      );
    case 'node':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <polygon
            points="18,4 30,11 30,25 18,32 6,25 6,11"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M13 22V14L23 22V14" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
        </svg>
      );
    case 'go':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <path
            d="M16 13H10.5C8.5 13 7 15.2 7 18C7 20.8 8.5 23 11 23H15.5V18.5H12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
          <rect x="19.5" y="13" width="9.5" height="10" rx="4.7" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'postgres':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <ellipse cx="18" cy="10" rx="11" ry="4.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M7 10V26C7 28.5 11.9 30.5 18 30.5C24.1 30.5 29 28.5 29 26V10"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M7 18C7 20.5 11.9 22.5 18 22.5C24.1 22.5 29 20.5 29 18" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <rect x="8" y="14" width="4.5" height="4" stroke="currentColor" strokeWidth="1.6" />
          <rect x="13.5" y="14" width="4.5" height="4" stroke="currentColor" strokeWidth="1.6" />
          <rect x="19" y="14" width="4.5" height="4" stroke="currentColor" strokeWidth="1.6" />
          <rect x="13.5" y="9" width="4.5" height="4" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M5 20H29C29 25.5 24 29 17 29C10 29 5 25.5 5 20Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
    case 'gcp':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <path
            d="M11 26H25.5C28.5 26 31 23.8 31 21C31 18.4 29 16.3 26.5 16C25.5 11.6 21.8 8.5 17.3 8.5C12.3 8.5 8.5 12.4 8.5 17.2C6.5 17.8 5 19.6 5 21.8C5 24.1 7.6 26 11 26Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="18" cy="18.5" r="3" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'k8s':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <polygon
            points="18,4 29,9.5 31.5,21.5 24,31 12,31 4.5,21.5 7,9.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="18" cy="18" r="4" stroke="currentColor" strokeWidth="1.7" />
          <path d="M18 8V14M18 22V28M9 18H14M22 18H27" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'three':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <polygon points="18,5 31,29 5,29" stroke="currentColor" strokeWidth="1.8" />
          <polygon points="18,14 24.5,26 11.5,26" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <path
            d="M8 16C9.5 12 12 10.5 15.5 11.5C18 12.2 19.5 14.5 22 15C24.5 15.5 26.5 14.5 28 12.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
          <path
            d="M8 23.5C9.5 19.5 12 18 15.5 19C18 19.7 19.5 22 22 22.5C24.5 23 26.5 22 28 20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>
      );
    case 'redis':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <polygon points="18,6 31,12.5 18,19 5,12.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M5 18.5L18 25L31 18.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M5 24.5L18 31L31 24.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'graphql':
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <polygon points="18,5 29,11.5 29,24.5 18,31 7,24.5 7,11.5" stroke="currentColor" strokeWidth="1.6" />
          <polygon points="18,5 29,24.5 7,24.5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="18" cy="5" r="2" fill="currentColor" />
          <circle cx="29" cy="24.5" r="2" fill="currentColor" />
          <circle cx="7" cy="24.5" r="2" fill="currentColor" />
        </svg>
      );
    case 'git':
    default:
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <circle cx="11" cy="10" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="25" cy="14" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="11" cy="26" r="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M11 13V23M14 10H20C22.8 10 25 11.2 25 11" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}

export function ToolsMarqueeSection({ tools }: ToolsMarqueeSectionProps) {
  const { playHudClick } = useTheme();
  const [activeTool, setActiveTool] = useState<TechToolItem>(tools[0]);

  const midpoint = Math.ceil(tools.length / 2);
  const rowOne = tools.slice(0, midpoint);
  const rowTwo = tools.slice(midpoint);

  const renderTile = (tool: TechToolItem, key: string) => {
    const isSelected = activeTool.id === tool.id;
    return (
      <button
        key={key}
        type="button"
        onMouseEnter={() => setActiveTool(tool)}
        onFocus={() => setActiveTool(tool)}
        onClick={() => {
          playHudClick(1);
          setActiveTool(tool);
        }}
        className={`group relative flex h-[108px] w-[124px] shrink-0 flex-col items-center justify-center gap-2.5 border px-3 text-center transition-all duration-150 sm:h-[120px] sm:w-[144px] cursor-pointer ${
          isSelected
            ? 'border-[var(--ink-primary)] bg-[var(--accent-solid)] text-[var(--accent-ink)]'
            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]'
        }`}
      >
        {isSelected && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 left-1 h-2 w-2 border-t border-l border-current"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-1 bottom-1 h-2 w-2 border-r border-b border-current"
            />
          </>
        )}
        <TechEmblem iconKey={tool.iconKey} />
        <span className="font-mono text-[10.5px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap">
          {tool.name}
        </span>
      </button>
    );
  };

  return (
    <section className="overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 transition-colors duration-300 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-5 text-center sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-[10px] tracking-[0.22em] text-[var(--ink-muted)] uppercase">
            03 · TECHNICAL ARSENAL
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,4.4vw,3.15rem)] font-bold tracking-[-0.03em] text-[var(--ink-primary)] uppercase">
            TOOLS &amp; LANGUAGES
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--ink-secondary)]">
            Production technologies powering scalable backends, cloud deployments, and
            fluid GPU-accelerated web interfaces.
          </p>
        </motion.div>
      </div>

      {/* Dual Counter-Scrolling Marquee Rows */}
      <div className="mt-10 space-y-3.5 sm:mt-12 sm:space-y-4">
        <div className="marquee-wrapper overflow-hidden py-1">
          <div className="animate-marquee-slow">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex shrink-0 items-center gap-3.5 pr-3.5 sm:gap-4 sm:pr-4"
                aria-hidden={dup === 1}
              >
                {rowOne.map((tool) => renderTile(tool, `r1-${dup}-${tool.id}`))}
              </div>
            ))}
          </div>
        </div>

        <div className="marquee-wrapper overflow-hidden py-1">
          <div className="animate-marquee-slow-reverse">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex shrink-0 items-center gap-3.5 pr-3.5 sm:gap-4 sm:pr-4"
                aria-hidden={dup === 1}
              >
                {rowTwo.map((tool) => renderTile(tool, `r2-${dup}-${tool.id}`))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Inline Technical Specification Inspector (Zero Pills) */}
      <div className="mx-auto mt-8 max-w-[920px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 text-left sm:flex-row sm:items-center sm:gap-6">
          <div className="shrink-0 font-mono text-[10.5px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
            <span className="font-semibold text-[var(--ink-primary)]">
              {activeTool.name}
            </span>
            <span aria-hidden="true" className="mx-2 opacity-50">
              ·
            </span>
            <span>{activeTool.category}</span>
          </div>
          <p className="text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-right sm:text-[13px]">
            {activeTool.note}
          </p>
        </div>

        {/* Bold Engineering Motto Echoing Video Reference */}
        <p className="mt-12 text-center font-display text-[clamp(1.25rem,3vw,2.15rem)] font-bold tracking-[-0.02em] text-[var(--ink-primary)] uppercase">
          &ldquo;EVERY EXPERT WAS ONCE A BEGINNER — BUILD UNTIL IT SCALES.&rdquo;
        </p>
      </div>
    </section>
  );
}
