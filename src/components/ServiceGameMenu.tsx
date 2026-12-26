import {
  ArrowUpRight, Award, BriefcaseBusiness, ChevronDown, ChevronUp, Cloud,
  GitBranch, Medal, Server, Trophy, Users,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { playHudClick } from '../sounds';
import {
  SERVICES, type CertificateItem, type CredentialView, type ProjectItem,
  type ServiceItem, type ServicePreview,
} from '../data/portfolioData';
import { ArtworkVisual } from './ArtworkVisual';
import './ServiceGameMenu.css';

interface ServiceGameMenuProps {
  activeService: ServiceItem;
  onSelectService: (service: ServiceItem) => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectCredential: (view: CredentialView) => void;
}

const ICONS = {
  work: [BriefcaseBusiness, Cloud],
  community: [Users, GitBranch],
  achievements: [Trophy, Medal],
  certificates: [Award, Server],
};

function previewContent(preview: ServicePreview) {
  switch (preview.kind) {
    case 'project':
      return { title: preview.entry.title, caption: preview.entry.category, date: preview.entry.year };
    case 'credential':
      return { title: preview.entry.title, caption: preview.entry.issuer, date: preview.entry.year };
    case 'experience':
      return {
        title: preview.activity ?? preview.entry.role,
        caption: preview.entry.organization,
        date: preview.entry.period,
      };
  }
}

export function ServiceGameMenu({
  activeService, onSelectService, onSelectProject, onSelectCredential,
}: ServiceGameMenuProps) {
  const activeIdx = SERVICES.indexOf(activeService);
  const action = useRef<HTMLAnchorElement>(null);
  const [dragNudge, setDragNudge] = useState(0);
  const drag = useRef({ id: -1, y: 0, moved: false });
  const hover = useRef({ x: -1, y: -1 });
  const position = (index: number) => String(index + 1).padStart(2, '0');

  const moveTo = (next: number) => {
    const item = SERVICES[(next + SERVICES.length) % SERVICES.length];
    if (item === activeService) return;
    playHudClick(Math.sign(next - activeIdx));
    onSelectService(item);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowUp': moveTo(activeIdx - 1); break;
      case 'ArrowDown': moveTo(activeIdx + 1); break;
      case 'Home': moveTo(0); break;
      case 'End': moveTo(SERVICES.length - 1); break;
      case 'Enter':
      case ' ': action.current?.click(); break;
      default: return;
    }
    event.preventDefault();
  };

  const startDrag = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, y: event.clientY, moved: false };
  };

  const handleDrag = (event: PointerEvent<HTMLDivElement>) => {
    const pointer = drag.current;
    if (pointer.id !== event.pointerId) return;
    const dy = event.clientY - pointer.y;
    if (Math.abs(dy) < 38) {
      setDragNudge(Math.max(-14, Math.min(14, dy * .36)));
      return;
    }
    pointer.moved = true;
    pointer.y = event.clientY;
    setDragNudge(0);
    moveTo(activeIdx - Math.sign(dy));
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current.id !== event.pointerId) return;
    drag.current.id = -1;
    setDragNudge(0);
  };

  const handleHover = (event: PointerEvent<HTMLButtonElement>, idx: number) => {
    if (event.pointerType !== 'mouse' || event.buttons || drag.current.id !== -1) return;
    // The moving wheel can put a new option under a stationary cursor.
    const { clientX: x, clientY: y } = event;
    if (x === hover.current.x && y === hover.current.y) return;
    hover.current = { x, y };
    moveTo(idx);
  };

  const openCredential = (active: CertificateItem) => {
    onSelectCredential({
      group: active.category === 'CERTIFICATION' ? 'certificates' : 'achievements',
      active,
    });
  };

  const renderPreview = (preview: ServicePreview, side: number, mobile = false) => {
    const { title, caption, date } = previewContent(preview);
    const Icon = activeService.id === 'projects' ? null : ICONS[activeService.id][side];
    const body = (
      <>
        {preview.kind === 'project' ? (
          <ArtworkVisual
            image={preview.entry.image}
            graphicPlate={preview.entry.graphicPlate}
            alt={preview.entry.imageAlt}
            title={title}
            indexLabel={preview.entry.index}
            className="aspect-[16/10] w-full"
          />
        ) : Icon && (
          <span className="service-emblem aspect-[16/10] w-full">
            <Icon size={36} strokeWidth={1.5} aria-hidden="true" />
            <span>{caption}</span>
            <span>{date}</span>
          </span>
        )}
        <span className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] px-3 py-2 text-[10px]">
          <span className="font-semibold tracking-[0.08em] text-[var(--ink-primary)] uppercase">
            {title}
          </span>
          <ArrowUpRight size={14} aria-hidden="true" className="shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </>
    );
    const cardStyle = 'group block w-full cursor-pointer overflow-hidden border text-left transition-colors hover:border-[var(--ink-primary)] ' +
      (mobile
        ? 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
        : 'max-w-[250px] border-[var(--border-strong)] shadow-[0_24px_60px_rgba(0,0,0,0.85)] ' +
          (side ? 'bg-[var(--bg-elevated)]' : 'bg-[var(--bg-surface)]'));
    const direction = side ? 1 : -1;
    const animation = mobile ? {} : {
      initial: { opacity: 0, x: direction * 32, y: 12, scale: .92 },
      animate: { opacity: 1, x: 0, y: 0, scale: 1 },
      exit: { opacity: 0, x: direction * 20, scale: .94 },
      transition: { type: 'spring' as const, stiffness: 320, damping: 28 },
      whileHover: { scale: 1.03, y: -3 },
    };

    if (preview.kind === 'project') {
      return (
        <motion.button
          key={preview.entry.id}
          {...animation}
          type="button"
          className={cardStyle}
          onClick={() => { playHudClick(1); onSelectProject(preview.entry); }}
        >
          {body}
        </motion.button>
      );
    }
    return (
      <motion.a
        key={preview.entry.id}
        {...animation}
        className={cardStyle}
        href={preview.kind === 'experience' ? '#' + preview.entry.id : '#certificates'}
        onClick={() => {
          playHudClick(1);
          if (preview.kind === 'credential') openCredential(preview.entry);
        }}
      >
        {body}
      </motion.a>
    );
  };

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative scroll-mt-16 overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 transition-colors duration-300 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 52% at 50% 50%, var(--spotlight-core) 0%, transparent 74%)',
        }}
      />

      {/* Menu controls */}
      <div className="relative z-20 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3 font-mono text-[10px] font-medium tracking-[0.26em] text-[var(--ink-muted)] uppercase">
            <span className="h-[4px] w-[4px] bg-[var(--ink-muted)]" aria-hidden="true" />
            <span>Portfolio</span>
            <span className="h-[4px] w-[4px] bg-[var(--ink-muted)]" aria-hidden="true" />
          </div>

          <h2 id="services-title" className="mt-2 uppercase">Services</h2>
          <div className="mt-4 flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => moveTo(activeIdx - 1)}
              aria-label="Previous service"
              className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] sm:h-9 sm:w-9 cursor-pointer"
            >
              <ChevronUp className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            </button>
            <span className="min-w-[54px] font-mono text-[11px] tracking-[0.18em] text-[var(--ink-muted)] uppercase tabular-nums sm:text-[10px]">
              {position(activeIdx)} / {String(SERVICES.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => moveTo(activeIdx + 1)}
              aria-label="Next service"
              className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] sm:h-9 sm:w-9 cursor-pointer"
            >
              <ChevronDown className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Wheel */}
      <div className="service-stage relative mt-8 flex min-h-[300px] w-full items-center justify-center sm:mt-10 sm:min-h-[340px] lg:mt-12 lg:min-h-[380px]">
        {/* Fixed selection band */}
        <div
          aria-hidden="true"
          className="tactical-service-bar pointer-events-none absolute inset-x-0 top-1/2 z-10 h-[52px] -translate-y-1/2 overflow-hidden border-y border-[var(--border-strong)] shadow-[0_0_40px_rgba(0,0,0,0.14)] sm:h-[64px]"
        >
          <div
            key={activeService.id}
            className="animate-silver-sheen absolute inset-y-0 left-0 w-44"
            style={{
              background:
                'linear-gradient(90deg, transparent, var(--service-sheen), transparent)',
            }}
          />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
        </div>

        {/* Desktop previews flank the wheel. */}
        <div className="relative z-20 mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="hidden lg:col-span-3 lg:flex lg:justify-start">
            <AnimatePresence mode="wait">
              {activeService.previews[0] && renderPreview(activeService.previews[0], 0)}
            </AnimatePresence>
          </div>

          {/* 3D wheel */}
          <div
            role="listbox"
            aria-label="Portfolio categories"
            aria-activedescendant={'service-' + activeService.id}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onPointerMove={handleDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onLostPointerCapture={endDrag}
            className="relative mx-auto h-[290px] w-full max-w-[460px] service-wheel touch-none select-none sm:h-[320px] sm:max-w-[540px] lg:col-span-6 lg:max-w-none"
            style={{ perspective: '900px' }}
          >
            {SERVICES.map((service, idx) => {
              const offset = idx - activeIdx;
              const absOffset = Math.abs(offset);
              const isActive = offset === 0;

              const translateY = offset * 56 + dragNudge;
              const rotateX = -offset * 15;
              const scale = isActive ? 1.03 : Math.max(0.84, 1 - absOffset * 0.075);
              const opacity = [1, .58, .36][absOffset] ?? 0;

              return (
                <motion.button
                  key={service.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  id={'service-' + service.id}
                  tabIndex={-1}
                  onPointerDown={startDrag}
                  onPointerMove={event => handleHover(event, idx)}
                  onClick={event => {
                    if (!event.detail || !drag.current.moved) moveTo(idx);
                  }}
                  animate={{
                    y: translateY,
                    rotateX,
                    scale,
                    opacity,
                    z: isActive ? 24 : -absOffset * 28,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 320,
                    damping: 30,
                    mass: 0.85,
                  }}
                  className="group absolute top-1/2 left-1/2 flex h-[52px] w-full max-w-[520px] -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap sm:h-[64px] cursor-pointer"
                  style={{
                    zIndex: isActive ? 30 : 20 - absOffset,
                    pointerEvents: absOffset > 2 ? 'none' : 'auto',
                  }}
                >
                  {isActive ? (
                    <span className="service-selection relative inline-flex items-center gap-1.5 px-2 py-1.5 text-[var(--accent-ink)] sm:gap-4 sm:px-5">
                      {/* Spring Lock-On Corner Reticles */}
                      <motion.span
                        layoutId="service-reticle"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                      >
                        <span className="absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 border-current sm:h-2.5 sm:w-2.5" />
                        <span className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-current sm:h-2.5 sm:w-2.5" />
                        <span className="absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 border-current sm:h-2.5 sm:w-2.5" />
                        <span className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-current sm:h-2.5 sm:w-2.5" />
                      </motion.span>

                      <span className="hidden items-center gap-1 min-[380px]:flex" aria-hidden="true">
                        <span className="h-[3.5px] w-[3.5px] bg-current sm:h-[4px] sm:w-[4px]" />
                        <span className="h-[3.5px] w-[3.5px] bg-current sm:h-[4px] sm:w-[4px]" />
                      </span>

                      <span className="font-display text-[clamp(0.84rem,5cqw,1.75rem)] font-bold tracking-[-0.02em] uppercase">
                        {service.title}
                      </span>

                      <span className="hidden items-center gap-1 min-[380px]:flex" aria-hidden="true">
                        <span className="h-[3.5px] w-[3.5px] bg-current sm:h-[4px] sm:w-[4px]" />
                        <span className="h-[3.5px] w-[3.5px] bg-current sm:h-[4px] sm:w-[4px]" />
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-start gap-1.5 text-[var(--ink-secondary)] transition-colors group-hover:text-[var(--ink-primary)]">
                      <span className="mt-1 font-mono text-[9px] text-[var(--ink-muted)] tabular-nums sm:text-[10px]">
                        [{position(idx)}]
                      </span>
                      <span className="font-display text-[clamp(0.82rem,4.7cqw,1.7rem)] font-medium tracking-[-0.01em] uppercase">
                        {service.title}
                      </span>
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>

          <div className="hidden lg:col-span-3 lg:flex lg:justify-end">
            <AnimatePresence mode="wait">
              {activeService.previews[1] && renderPreview(activeService.previews[1], 1)}
            </AnimatePresence>
          </div>

        </div>
      </div>

      <div className="service-brief relative z-20 mx-auto mt-8 max-w-[920px] px-5 text-center sm:mt-10 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            aria-live="polite"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-[var(--ink-muted)] uppercase sm:text-[11px]">
              [{position(activeIdx)}] {activeService.previews.map(item => previewContent(item).caption).join(' · ')}
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activeService.description}
            </p>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-7 grid max-w-xl grid-cols-2 items-start gap-3 lg:hidden"
          >
            {activeService.previews.map((preview, side) => renderPreview(preview, side, true))}
          </motion.div>
        </AnimatePresence>

        <a
          ref={action}
          href={activeService.href}
          className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-[.65rem] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-[10.5px] font-semibold tracking-[0.16em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--accent-solid)] hover:bg-[var(--accent-solid)] hover:text-[var(--accent-ink)]"
          onClick={() => {
            playHudClick(1);
            const first = activeService.previews[0];
            if (first?.kind === 'credential') openCredential(first.entry);
          }}
        >
          [ {activeService.action} ] <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
