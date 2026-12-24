import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';
import { ArtworkVisual } from './ArtworkVisual';

interface FeaturedProjectShowcaseProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function FeaturedProjectShowcase({
  projects,
  onSelectProject,
}: FeaturedProjectShowcaseProps) {
  const featuredList = projects.slice(0, 5);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  const active = featuredList[activeIdx] ?? featuredList[0];

  const jumpTo = (nextIdx: number) => {
    setDirection(nextIdx >= activeIdx ? 1 : -1);
    setActiveIdx(nextIdx);
  };

  const goPrev = () => {
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + featuredList.length) % featuredList.length);
  };

  const goNext = () => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % featuredList.length);
  };

  const topQuickSlots = [
    { label: 'ART DIRECTION', targetIdx: 0 },
    { label: 'BRAND IDENTITY', targetIdx: 1 },
    { label: 'DIGITAL PRODUCT', targetIdx: 4 },
  ];

  return (
    <section
      id="featured"
      className="relative min-h-[680px] overflow-hidden border-y border-[#1F2422] bg-[#070908] lg:min-h-[780px]"
    >
      {/* Atmospheric Full-Bleed Crossfading Blurred Project Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <AnimatePresence mode="wait">
          {active.image && (
            <motion.img
              key={active.id}
              src={active.image}
              alt=""
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.14 }}
              animate={{ opacity: 0.35, scale: 1.1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full object-cover grayscale blur-md"
            />
          )}
        </AnimatePresence>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 64% at 52% 46%, rgba(88, 96, 93, 0.24) 0%, rgba(5, 6, 6, 0.72) 66%, rgba(5, 6, 6, 0.96) 100%)',
          }}
        />
      </div>

      {/* Main Content Stage */}
      <div className="relative z-10 mx-auto flex min-h-[640px] max-w-[1380px] flex-col justify-between px-5 py-7 sm:min-h-[680px] sm:px-8 lg:min-h-[780px] lg:px-12 lg:py-9">
        {/* TOP HUD BAR: Left Active Project Card + Right 3 Discipline Switcher Bars */}
        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12 lg:items-start lg:gap-4">
          {/* Left Floating Info Card */}
          <div className="border border-[#3A423F]/80 bg-[#050606]/78 backdrop-blur-md lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#1F2422] px-3 py-2 text-[10px] font-medium tracking-[0.14em] uppercase">
              <span className="bg-[#EEF1EF] px-2 py-0.5 font-semibold text-[#050606]">
                {active.client.split(' ')[0]}
              </span>
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="h-[4px] w-[4px] bg-[#DDE2E0]" />
                <span className="h-[4px] w-[4px] bg-[#DDE2E0]" />
              </span>
              <span className="text-[#C8D0CD]">{active.category}</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={`desc-${active.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.24 }}
                className="px-3.5 py-3 text-[10px] leading-[1.65] tracking-[0.06em] text-[#B8C0BD] uppercase"
              >
                {active.summary}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Right 3 Minimalist Selector Strips (Compact 1-row bar on mobile, full dropdown width) */}
          <div className="relative lg:col-span-8">
            <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
              {topQuickSlots.map((slot, idx) => {
                const isSelected = activeIdx === slot.targetIdx;
                const isOpen = openDropdown === idx;
                return (
                  <div key={slot.label} className="sm:relative">
                    <button
                      type="button"
                      onClick={() => {
                        jumpTo(slot.targetIdx);
                        setOpenDropdown(isOpen ? null : idx);
                      }}
                      className={`flex min-h-[42px] w-full items-center justify-between gap-1 border px-2 py-2 text-[9px] font-medium tracking-[0.1em] uppercase backdrop-blur-md transition-colors sm:min-h-[40px] sm:px-3.5 sm:text-[10px] sm:tracking-[0.16em] cursor-pointer ${
                        isSelected
                          ? 'border-[#6C7471] bg-[#121514]/90 text-[#F4F6F5]'
                          : 'border-[#1F2422] bg-[#050606]/70 text-[#8E9693] hover:border-[#3A423F] hover:text-[#DDE2E0]'
                      }`}
                    >
                      <span className="truncate">{slot.label}</span>
                      <ChevronDown
                        className={`h-3 w-3 shrink-0 transition-transform duration-150 sm:h-3.5 sm:w-3.5 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute right-0 left-0 z-30 mt-1 border border-[#3A423F] bg-[#0B0D0C]/95 p-1 backdrop-blur-md"
                        >
                          {featuredList.map((proj, pIdx) => (
                            <button
                              key={proj.id}
                              type="button"
                              onClick={() => {
                                jumpTo(pIdx);
                                setOpenDropdown(null);
                              }}
                              className={`flex min-h-[40px] w-full items-center justify-between px-2.5 py-2 text-left text-[10px] tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                                pIdx === activeIdx
                                  ? 'bg-[#EEF1EF] text-[#050606] font-semibold'
                                  : 'text-[#C8D0CD] hover:bg-[#181C1A] hover:text-[#F4F6F5]'
                              }`}
                            >
                              <span className="truncate">{proj.title}</span>
                              <span className="font-mono tabular-nums">{proj.index}</span>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CENTER STAGE: Prev Arrow + Spring Viewfinder Frame + Next Arrow */}
        <div className="relative my-8 flex flex-col items-center justify-between gap-4 sm:my-10 sm:flex-row lg:my-8">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous featured project"
            className="hidden min-h-[44px] items-center gap-1.5 text-[10px] font-medium tracking-[0.18em] text-[#C8D0CD] uppercase transition-colors hover:text-[#F4F6F5] sm:inline-flex cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>PREV</span>
          </button>

          {/* Center Architectural Viewfinder with Registration Dots */}
          <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[420px]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 left-0 h-1 w-1 bg-[#8A928F] sm:-top-5"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 left-1/2 h-1 w-1 -translate-x-1/2 bg-[#8A928F] sm:-top-5"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 right-0 h-1 w-1 bg-[#8A928F] sm:-top-5"
            />

            <div className="group relative overflow-hidden border border-[#6C7471]/60 bg-[#0B0D0C] shadow-[0_28px_70px_rgba(0,0,0,0.85)]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={active.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 28, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -28, scale: 0.96 }}
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ArtworkVisual
                    image={active.image}
                    graphicPlate={active.graphicPlate}
                    alt={active.imageAlt}
                    title={active.title}
                    indexLabel={active.index}
                    className="aspect-[4/4] w-full"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Subtle bottom gradient + dual crisp viewfinder actions */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050606]/92 via-[#050606]/50 to-transparent p-3.5 sm:p-4">
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(active)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#EEF1EF] px-3.5 py-2 text-[10px] font-semibold tracking-[0.12em] text-[#050606] uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-white sm:min-h-[36px] sm:tracking-[0.14em] cursor-pointer"
                  >
                    View Case Study
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex min-h-[40px] items-center border border-[#6C7471] bg-[#050606]/80 px-3 py-2 text-[10px] font-medium tracking-[0.12em] text-[#F4F6F5] uppercase whitespace-nowrap shrink-0 transition-colors hover:border-[#F4F6F5] sm:min-h-[36px] sm:tracking-[0.14em] cursor-pointer"
                  >
                    Next Plate
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom plate counter */}
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#8A928F] uppercase tabular-nums">
              <span>
                {active.index} / {String(featuredList.length).padStart(2, '0')}
              </span>
              <span className="truncate px-3 text-[#DDE2E0]">{active.title}</span>
              <span>{active.year}</span>
            </div>

            {/* Dedicated Mobile 44px Prev / Next Controls */}
            <div className="mt-3 flex items-center justify-between gap-2 sm:hidden">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous featured project"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 border border-[#1F2422] bg-[#0B0D0C]/85 text-[10px] font-medium tracking-[0.16em] text-[#C8D0CD] uppercase transition-colors hover:border-[#6C7471] hover:text-[#F4F6F5] cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PREV</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next featured project"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 border border-[#1F2422] bg-[#0B0D0C]/85 text-[10px] font-medium tracking-[0.16em] text-[#C8D0CD] uppercase transition-colors hover:border-[#6C7471] hover:text-[#F4F6F5] cursor-pointer"
              >
                <span>NEXT</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next featured project"
            className="hidden min-h-[44px] items-center gap-1.5 text-[10px] font-medium tracking-[0.18em] text-[#C8D0CD] uppercase transition-colors hover:text-[#F4F6F5] sm:inline-flex cursor-pointer"
          >
            <span>NEXT</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* BOTTOM STAGE: Giant Stepped FEATURED / PROJECT Headline + Editorial Caption */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-6"
        >
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.15rem,8.5vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[#F4F6F5] uppercase sm:text-[clamp(2.6rem,5.2vw,4.5rem)]">
              <span className="block">FEATURED</span>
              <span className="block pl-[14%] sm:pl-[24%] text-[#C8D0CD]">
                PROJECT
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <AnimatePresence mode="wait">
              <motion.p
                key={`dir-${active.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="max-w-md text-[10px] leading-[1.7] tracking-[0.07em] text-[#B8C0BD] uppercase sm:text-[11px] lg:ml-auto"
              >
                {active.direction}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
