import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Cpu, Eye, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useDialogFocus } from './useDialogFocus';
import { useTheme } from '../context/ThemeContext';
import type { ProjectItem } from '../data/portfolioData';
import { ArtworkVisual } from './ArtworkVisual';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onClose: () => void;
  onNavigate: (project: ProjectItem) => void;
  onInquire: () => void;
}

export function CaseStudyModal({
  project,
  allProjects,
  onClose,
  onNavigate,
  onInquire,
}: CaseStudyModalProps) {
  const { playHudClick } = useTheme();
  const dialog = useDialogFocus(Boolean(project));
  const [stageView, setStageView] = useState<'visual' | 'architecture'>('visual');
  const [activeNodeIdx, setActiveNodeIdx] = useState(0);

  useEffect(() => {
    dialog.current?.querySelector('[data-case-body]')?.scrollTo(0, 0);
    setStageView('visual');
    setActiveNodeIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const currentIndex = allProjects.findIndex((p) => p.id === project.id);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && allProjects.length > 1) {
        const next = allProjects[(currentIndex + 1) % allProjects.length];
        onNavigate(next);
      } else if (e.key === 'ArrowLeft' && allProjects.length > 1) {
        const prev =
          allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
        onNavigate(prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, allProjects, onClose, onNavigate]);

  const currentIdx = project
    ? allProjects.findIndex((p) => p.id === project.id)
    : 0;
  const prevProject =
    allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          ref={dialog}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-0 sm:p-5 lg:p-8"
          onClick={onClose}
        >
          <motion.div
            key="case-study-dialog"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="relative flex h-[100dvh] w-full max-w-[1180px] flex-col overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] sm:h-auto sm:max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-3.5 sm:px-6 sm:py-4 lg:px-8">
              <div className="flex items-center gap-2.5 text-xs text-[var(--ink-muted)]">
                <span className="font-mono font-semibold text-[var(--ink-primary)] tabular-nums">
                  SYSTEM {project.index} / {String(allProjects.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="opacity-50">
                  ·
                </span>
                <span className="truncate">{project.category}</span>
                <span aria-hidden="true" className="hidden opacity-50 sm:inline">
                  ·
                </span>
                <span className="hidden font-mono tabular-nums sm:inline">
                  {project.year}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] sm:h-10 sm:w-10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Engineering Case Study Content */}
            <div data-case-body className="flex-1 overflow-y-auto px-5 py-6 sm:px-6 sm:py-7 lg:px-9 lg:py-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Title & Action Bar */}
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-6">
                    <div className="lg:col-span-8">
                      <p className="font-mono text-[10.5px] tracking-[0.16em] text-[var(--ink-muted)] uppercase">
                        {project.role} · {project.client} · {project.location}
                      </p>
                      <h2
                        id="case-study-title"
                        className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] uppercase sm:text-3xl lg:text-4xl"
                      >
                        {project.title}
                      </h2>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 lg:col-span-4 lg:justify-end">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ink-primary)] uppercase whitespace-nowrap shrink-0 transition-colors hover:border-[var(--ink-primary)] sm:min-h-[40px]"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        View Code
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onInquire();
                        }}
                        className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--accent-solid)] bg-[var(--accent-solid)] px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-ink)] uppercase whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 sm:min-h-[40px] cursor-pointer"
                      >
                        Inquire Scope
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* MAIN INSPECTOR GRID: Center Visual / Architecture Switcher + Right Tech Stack & Metrics */}
                  <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                      {/* Stage Mode Switcher Tabs (Visual vs Interactive System Architecture) */}
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div
                          role="tablist"
                          aria-label="Inspect visual or system architecture"
                          className="inline-flex items-center gap-1 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1"
                        >
                          <button
                            type="button"
                            role="tab"
                            aria-selected={stageView === 'visual'}
                            onClick={() => {
                              playHudClick(0);
                              setStageView('visual');
                            }}
                            className={`inline-flex min-h-[38px] items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                              stageView === 'visual'
                                ? 'bg-[var(--accent-solid)] text-[var(--accent-ink)]'
                                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            Visual Preview
                          </button>
                          <button
                            type="button"
                            role="tab"
                            aria-selected={stageView === 'architecture'}
                            onClick={() => {
                              playHudClick(2);
                              setStageView('architecture');
                            }}
                            className={`inline-flex min-h-[38px] items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                              stageView === 'architecture'
                                ? 'bg-[var(--accent-solid)] text-[var(--accent-ink)]'
                                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                            System Architecture
                          </button>
                        </div>

                        <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                          {stageView === 'architecture'
                            ? 'Tap layer node to inspect pipeline'
                            : 'Production capture'}
                        </span>
                      </div>

                      {/* Stage Viewport */}
                      <div className="overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                        {stageView === 'visual' ? (
                          <ArtworkVisual
                            image={project.image}
                            graphicPlate={project.graphicPlate}
                            alt={project.imageAlt}
                            title={project.title}
                            indexLabel={project.index}
                            className="aspect-[16/10] w-full"
                          />
                        ) : (
                          <div className="flex aspect-[16/10] w-full flex-col justify-between p-5 sm:p-7">
                            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 font-mono text-[10px] tracking-[0.16em] text-[var(--ink-muted)] uppercase">
                              <span>END-TO-END REQUEST PIPELINE</span>
                              <span className="text-[var(--ink-primary)] tabular-nums">
                                04 LAYERS
                              </span>
                            </div>

                            {/* Interactive 4-Layer Architectural Flow Diagram */}
                            <div className="my-auto grid grid-cols-1 gap-3 py-4 sm:grid-cols-2 lg:grid-cols-4">
                              {project.architectureNodes.map((node, nIdx) => {
                                const selected = activeNodeIdx === nIdx;
                                return (
                                  <button
                                    key={node.layer}
                                    type="button"
                                    onClick={() => {
                                      playHudClick(nIdx);
                                      setActiveNodeIdx(nIdx);
                                    }}
                                    className={`relative flex flex-col justify-between border p-3.5 text-left transition-colors cursor-pointer ${
                                      selected
                                        ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-ink)]'
                                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                                    }`}
                                  >
                                    <span className="font-mono text-[9.5px] font-semibold tracking-[0.16em] opacity-75 uppercase">
                                      0{nIdx + 1} · {node.layer}
                                    </span>
                                    <span className="mt-3 font-display text-sm font-bold leading-snug">
                                      {node.title}
                                    </span>
                                    <span className="mt-1.5 text-[11px] opacity-80">
                                      {node.detail}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>

                            {/* Selected Layer Detail Strip */}
                            <div className="border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px] text-[var(--ink-secondary)]">
                              <span className="font-semibold text-[var(--ink-primary)]">
                                [{project.architectureNodes[activeNodeIdx]?.layer}]
                              </span>{' '}
                              {project.architectureNodes[activeNodeIdx]?.title} —{' '}
                              {project.architectureNodes[activeNodeIdx]?.detail}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Rail: Tech Stack & Proof Metrics (Video 00:48–00:53) */}
                    <div className="flex flex-col justify-between gap-5 lg:col-span-4">
                      <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
                        <h3 className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[var(--ink-muted)] uppercase">
                          Tech Stack
                        </h3>
                        <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium text-[var(--ink-primary)]">
                          {project.techStack.map((tech) => (
                            <li key={tech} className="flex items-center gap-2">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 bg-[var(--ink-primary)]"
                              />
                              <span className="truncate">{tech}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                          <h4 className="font-mono text-[10px] tracking-[0.16em] text-[var(--ink-muted)] uppercase">
                            Key Deliverables
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {project.deliverables.join(' · ')}
                          </p>
                        </div>
                      </div>

                      {/* Quantitative Metrics Block */}
                      <div className="grid grid-cols-3 gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] lg:grid-cols-1">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="bg-[var(--bg-canvas)] px-4 py-3.5"
                          >
                            <p className="font-mono text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                              {metric.label}
                            </p>
                            <p className="mt-1 font-display text-xl font-bold text-[var(--ink-primary)] tabular-nums sm:text-2xl">
                              {metric.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 3-Column Engineering Deep-Dive (Video 00:48–00:53: How Built / Challenges / Outcomes) */}
                  <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-7 lg:grid-cols-3">
                    <div>
                      <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ink-primary)] uppercase">
                        01. How It Was Built
                      </h3>
                      <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {project.howBuilt.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 bg-[var(--ink-muted)]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ink-primary)] uppercase">
                        02. Technical Challenges
                      </h3>
                      <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {project.technicalChallenges.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 bg-[var(--ink-muted)]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ink-primary)] uppercase">
                        03. Engineering Outcomes
                      </h3>
                      <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {project.engineeringOutcomes.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 bg-[var(--ink-muted)]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Prev/Next Navigation Bar */}
            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-3 sm:px-6 sm:py-3.5 lg:px-8">
              <button
                type="button"
                onClick={() => {
                  playHudClick(-1);
                  onNavigate(prevProject);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)] sm:min-h-[40px] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Prev: {prevProject.title}</span>
                <span className="sm:hidden">Previous</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playHudClick(1);
                  onNavigate(nextProject);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)] sm:min-h-[40px] cursor-pointer"
              >
                <span className="hidden sm:inline">Next: {nextProject.title}</span>
                <span className="sm:hidden">Next</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
