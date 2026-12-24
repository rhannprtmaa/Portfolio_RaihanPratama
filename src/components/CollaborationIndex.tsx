import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { CollaborationRow, ProjectItem } from '../data/portfolioData';

interface CollaborationIndexProps {
  rows: CollaborationRow[];
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

type YearScope = 'All' | '2026–2025' | '2024';

export function CollaborationIndex({
  rows,
  projects,
  onSelectProject,
}: CollaborationIndexProps) {
  const [yearScope, setYearScope] = useState<YearScope>('All');
  const [activeRowId, setActiveRowId] = useState<string>(rows[0]?.id ?? '');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleRows = rows.filter((row) => {
    if (yearScope === 'All') return true;
    if (yearScope === '2026–2025') return row.year === '2026' || row.year === '2025';
    return row.year === '2024';
  });

  const handleRowAction = (row: CollaborationRow) => {
    setActiveRowId(row.id);
    if (row.linkedProjectId) {
      const target = projects.find((p) => p.id === row.linkedProjectId);
      if (target) {
        onSelectProject(target);
        return;
      }
    }
    setExpandedId((prev) => (prev === row.id ? null : row.id));
  };

  return (
    <section
      id="index"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 transition-colors duration-300 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-start">
          {/* LEFT COLUMN: Sculpted Editorial Title */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-[4px] w-[4px] bg-[var(--ink-primary)]" />
              <span className="h-[4px] w-[4px] bg-[var(--ink-primary)]" />
            </div>

            <h2 className="mt-4 max-w-[260px] font-display text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-[var(--ink-primary)] uppercase sm:text-[28px]">
              <span className="flex justify-between">
                <span>A</span>
                <span>SELECTION</span>
                <span>OF</span>
              </span>
              <span className="block">RECENT</span>
              <span className="block text-[var(--ink-muted)]">COLLABORATIONS.</span>
            </h2>

            {/* Functional Year Scope Filter */}
            <div
              role="group"
              aria-label="Filter collaborations by year"
              className="mt-7 inline-flex items-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 sm:mt-8"
            >
              {(['All', '2026–2025', '2024'] as YearScope[]).map((scope) => {
                const active = yearScope === scope;
                return (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => setYearScope(scope)}
                    aria-pressed={active}
                    className={`relative min-h-[40px] px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 sm:min-h-[34px] sm:px-2.5 cursor-pointer ${
                      active
                        ? 'text-[var(--accent-ink)] font-semibold'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="collab-year-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-[var(--accent-solid)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{scope}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Indexed Collaboration Ledger with Sliding Active Bar */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {visibleRows.map((row) => {
                const hasCaseStudy = Boolean(row.linkedProjectId);
                const isExpanded = expandedId === row.id;
                const isHighlighted = activeRowId === row.id;

                return (
                  <div key={row.id} className="relative">
                    <button
                      type="button"
                      onMouseEnter={() => setActiveRowId(row.id)}
                      onFocus={() => setActiveRowId(row.id)}
                      onClick={() => handleRowAction(row)}
                      aria-expanded={!hasCaseStudy ? isExpanded : undefined}
                      className={`group relative grid min-h-[48px] w-full grid-cols-12 items-center gap-2 px-3 py-3 text-left transition-colors duration-150 sm:min-h-[44px] sm:gap-3 sm:px-4 sm:py-3.5 cursor-pointer ${
                        isHighlighted
                          ? 'text-[var(--accent-ink)]'
                          : 'bg-transparent text-[var(--ink-secondary)] hover:text-[var(--accent-ink)]'
                      }`}
                    >
                      {isHighlighted && (
                        <motion.span
                          layoutId="collab-active-row-bg"
                          transition={{ type: 'spring', stiffness: 440, damping: 36 }}
                          className="pointer-events-none absolute inset-0 bg-[var(--accent-solid)]"
                          aria-hidden="true"
                        />
                      )}

                      {/* Marker + Client Name */}
                      <span className="relative z-10 col-span-6 flex items-center gap-2.5 sm:gap-3">
                        {isHighlighted ? (
                          <span className="flex items-center gap-1 shrink-0" aria-hidden="true">
                            <span className="h-[4px] w-[4px] bg-current" />
                            <span className="h-[4px] w-[4px] bg-current" />
                          </span>
                        ) : (
                          <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums shrink-0">
                            {row.index}
                          </span>
                        )}
                        <span className="truncate font-display text-xs font-semibold tracking-[0.05em] uppercase sm:text-[13px] sm:tracking-[0.06em]">
                          {row.client}
                        </span>
                      </span>

                      {/* Discipline */}
                      <span
                        className={`relative z-10 col-span-4 truncate text-[9.5px] tracking-[0.08em] uppercase sm:text-[10px] sm:tracking-[0.1em] ${
                          isHighlighted ? 'opacity-80 font-medium' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {row.discipline}
                      </span>

                      {/* Year + Affordance */}
                      <span className="relative z-10 col-span-2 flex items-center justify-end gap-1.5 font-mono text-[10.5px] tabular-nums sm:gap-2 sm:text-[11px]">
                        <span>{row.year}</span>
                        {hasCaseStudy ? (
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown
                            className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    </button>

                    {/* Inline Editorial Note for non-linked archive collaborations */}
                    <AnimatePresence initial={false}>
                      {!hasCaseStudy && isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                        >
                          <div className="grid grid-cols-1 gap-4 px-4 py-5 sm:grid-cols-2">
                            <div>
                              <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                                Engineering Scope · {row.role}
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                                {row.brief}
                              </p>
                            </div>
                            <div>
                              <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                                Outcome · {row.location}
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                                {row.outcome}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
