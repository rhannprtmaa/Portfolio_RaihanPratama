import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, LayoutGrid, Rows3 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import type { ProjectCategory, ProjectItem } from '../data/portfolioData';
import { ArtworkVisual } from './ArtworkVisual';

interface DenseCaseGridProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'Cloud & Backend',
  'Interactive 3D',
  'Systems & UI',
];

const PAGE_SIZE = 6;

export function DenseCaseGrid({ projects, onSelectProject }: DenseCaseGridProps) {
  const { playHudClick } = useTheme();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'editorial'>('grid');
  const [page, setPage] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  const handleCategoryChange = (category: ProjectCategory) => {
    playHudClick(0);
    setActiveCategory(category);
    setPage(0);
  };

  return (
    <section
      id="projects"
      className="scroll-mt-16 overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] transition-colors duration-300"
    >
      {/* Kinetic Tilted Transition Band Echoing Video Reference */}
      <div className="relative overflow-hidden py-5">
        <div
          aria-hidden="true"
          className="tactical-ribbon marquee-wrapper -mx-6 w-[calc(100%+3rem)] -rotate-[1.2deg] overflow-hidden py-2"
        >
          <div className="animate-marquee">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex shrink-0 items-center gap-8 pr-8 font-mono text-[10.5px] font-semibold tracking-[0.22em] uppercase"
              >
                {[
                  'SELECTED PROJECTS',
                  'SYSTEM ARCHITECTURE',
                  'FULL-STACK & CLOUD',
                  'WEBGL & INTERACTIVE',
                ].map((label, i) => (
                  <span key={`${dup}-${i}`} className="flex items-center gap-8 whitespace-nowrap">
                    <span>{label}</span>
                    <span className="h-[4px] w-[4px] bg-current" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1380px] px-5 pt-12 pb-20 sm:px-8 lg:px-12 lg:pt-16 lg:pb-28">
        {/* Section Header + Functional Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-5 pb-8 sm:gap-6 sm:pb-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--ink-muted)] uppercase tabular-nums">
              05 · ENGINEERING ARCHIVE ({String(filteredProjects.length).padStart(2, '0')} SYSTEMS)
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[var(--ink-primary)] uppercase lg:text-4xl">
              SELECTED PROJECTS
            </h2>
          </div>

          <div className="flex w-full items-center justify-between gap-3 lg:w-auto lg:justify-end">
            {/* Functional category filter tabs — smooth horizontal scroll on narrow mobile */}
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="flex max-w-full items-center gap-1 overflow-x-auto border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 sm:flex-wrap"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`relative min-h-[40px] px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 sm:min-h-[34px] cursor-pointer ${
                      isActive
                        ? 'text-[var(--accent-ink)] font-semibold'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="archive-filter-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-[var(--accent-solid)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            {/* Grid vs Editorial Split density toggle */}
            <div
              className="hidden items-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 sm:flex shrink-0"
              role="group"
              aria-label="Switch project layout"
            >
              <button
                type="button"
                onClick={() => setLayoutMode('grid')}
                aria-label="Dense case grid"
                aria-pressed={layoutMode === 'grid'}
                className={`inline-flex h-[34px] w-[34px] items-center justify-center transition-colors duration-150 cursor-pointer ${
                  layoutMode === 'grid'
                    ? 'bg-[var(--accent-solid)] text-[var(--accent-ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('editorial')}
                aria-label="Editorial split view"
                aria-pressed={layoutMode === 'editorial'}
                className={`inline-flex h-[34px] w-[34px] items-center justify-center transition-colors duration-150 cursor-pointer ${
                  layoutMode === 'editorial'
                    ? 'bg-[var(--accent-solid)] text-[var(--accent-ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Rows3 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Dense Case Grid or Editorial Split */}
        {layoutMode === 'grid' ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative flex flex-col border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition-colors duration-150 hover:border-[var(--border-strong)] sm:p-5"
                >
                  {/* Visual Plate */}
                  <button
                    type="button"
                    onClick={() => {
                      playHudClick(1);
                      onSelectProject(project);
                    }}
                    className="w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-left cursor-pointer"
                    aria-label={`Inspect ${project.title} architecture and case study`}
                  >
                    <ArtworkVisual
                      image={project.image}
                      graphicPlate={project.graphicPlate}
                      alt={project.imageAlt}
                      title={project.title}
                      indexLabel={project.index}
                      className="aspect-[16/10] w-full"
                    />
                  </button>

                  {/* Primary Title & Year */}
                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <h3 className="truncate font-display text-base font-bold tracking-tight text-[var(--ink-primary)] uppercase">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums shrink-0">
                      {project.year}
                    </span>
                  </div>

                  {/* Role & Discipline (Unboxed text) */}
                  <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
                    {project.index} · {project.category} · {project.role}
                  </p>

                  <p className="mt-2.5 line-clamp-2 flex-1 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                    {project.summary}
                  </p>

                  {/* Unboxed Tech Stack Line (Zero-Pill Discipline) */}
                  <p className="mt-3 truncate font-mono text-[10px] tracking-[0.06em] text-[var(--ink-muted)]">
                    {project.techStack.join(' · ')}
                  </p>

                  {/* Bottom Tactical Actions */}
                  <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-hairline)] pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        playHudClick(1);
                        onSelectProject(project);
                      }}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 border border-[var(--accent-solid)] bg-[var(--accent-solid)] px-3 py-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[var(--accent-ink)] uppercase transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View source repository for ${project.title}`}
                      className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                    >
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(idx * 0.03, 0.16),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      playHudClick(1);
                      onSelectProject(project);
                    }}
                    className="group grid w-full grid-cols-1 gap-6 py-8 text-left transition-colors duration-150 hover:bg-[var(--bg-surface)] lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-4 cursor-pointer"
                  >
                    <div className="lg:col-span-5">
                      <div className="overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
                        <ArtworkVisual
                          image={project.image}
                          graphicPlate={project.graphicPlate}
                          alt={project.imageAlt}
                          title={project.title}
                          indexLabel={project.index}
                          className="aspect-[16/10] w-full"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col justify-between lg:col-span-7">
                      <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                        <span className="font-semibold text-[var(--ink-primary)] tabular-nums">
                          {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.client}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] uppercase lg:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {project.summary}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4 font-mono text-[11px] text-[var(--ink-muted)]">
                        <span>{project.techStack.join(' · ')}</span>
                        <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.12em] text-[var(--ink-primary)] uppercase">
                          VIEW ARCHITECTURE
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Pagination + Show All Controls (Video 00:57–00:59) */}
        {filteredProjects.length > PAGE_SIZE && (
          <div className="mt-10 flex flex-col items-center justify-center gap-4">
            {!showAll && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={safePage === 0}
                  onClick={() => {
                    playHudClick(-1);
                    setPage((p) => Math.max(0, p - 1));
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--ink-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <span className="font-mono text-[11px] tracking-[0.16em] text-[var(--ink-muted)] uppercase tabular-nums">
                  Page {safePage + 1} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages - 1}
                  onClick={() => {
                    playHudClick(1);
                    setPage((p) => Math.min(totalPages - 1, p + 1));
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--ink-primary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                playHudClick(1);
                setShowAll((prev) => !prev);
                setPage(0);
              }}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2 font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-solid)] hover:bg-[var(--accent-solid)] hover:text-[var(--accent-ink)] cursor-pointer"
            >
              {showAll
                ? `[ SHOW PAGINATED VIEW ]`
                : `[ SEE ALL ${filteredProjects.length} PROJECTS ]`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
