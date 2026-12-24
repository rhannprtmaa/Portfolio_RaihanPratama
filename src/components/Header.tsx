import { Moon, Sun } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/portfolioData';

interface HeaderProps {
  onOpenContact: () => void;
}

type ActiveNav = 'about' | 'experience' | 'services' | 'projects';

const NAV_LINKS: { id: ActiveNav; label: string; href: string }[] = [
  { id: 'about', label: 'About', href: '#about-dossier' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'services', label: 'Service', href: '#services' },
  { id: 'projects', label: 'Projects', href: '#projects' },
];

export function Header({ onOpenContact }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState<ActiveNav>('about');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const projectsEl = document.getElementById('projects');
      const servicesEl = document.getElementById('services');
      const expEl = document.getElementById('experience');
      const aboutEl = document.getElementById('about-dossier');
      const y = window.scrollY + window.innerHeight * 0.35;

      if (projectsEl && y >= projectsEl.offsetTop) {
        setActiveNav('projects');
      } else if (servicesEl && y >= servicesEl.offsetTop) {
        setActiveNav('services');
      } else if (expEl && y >= expEl.offsetTop) {
        setActiveNav('experience');
      } else if (aboutEl && y >= aboutEl.offsetTop) {
        setActiveNav('about');
      } else {
        setActiveNav('about');
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[var(--border-hairline)] bg-[var(--bg-overlay)] py-2.5 backdrop-blur-md'
          : 'bg-transparent py-3.5 sm:py-4'
      }`}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8 lg:px-12">
        {/* Zone 1: Single-line Condensed Wordmark */}
        <a
          href="#top"
          className="text-[24px] leading-none font-semibold tracking-[-0.01em] text-[var(--ink-primary)] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 sm:text-[28px]"
          style={{ fontFamily: 'var(--font-condensed)' }}
        >
          {PROFILE.wordmark}
        </a>

        {/* Zone 2: Clean Single-Line Editorial Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-[10.5px] font-medium tracking-[0.18em] uppercase md:flex lg:gap-9"
        >
          {NAV_LINKS.map((item, idx) => {
            const isActive = activeNav === item.id;
            return (
              <div key={item.id} className="flex items-center gap-7 lg:gap-9">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-[4px] w-[4px] shrink-0 bg-[var(--border-strong)]"
                  />
                )}
                <a
                  href={item.href}
                  className={`relative inline-flex min-h-[36px] items-center py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--ink-primary)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 bottom-0.5 h-px bg-[var(--ink-primary)]"
                    />
                  )}
                </a>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Compact Theme Switcher */}
        <div className="flex items-center gap-2.5 shrink-0 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to Light Studio mode' : 'Switch to Dark Graphite mode'
            }
            title={theme === 'dark' ? 'Light Studio Mode' : 'Dark Graphite Mode'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] sm:h-9 sm:w-9 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex min-h-[40px] items-center justify-center border border-[var(--accent-solid)] bg-[var(--accent-solid)] px-3.5 py-2 text-[10px] font-semibold tracking-[0.16em] text-[var(--accent-ink)] uppercase whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 sm:min-h-[36px] sm:px-4 cursor-pointer"
          >
            Contact
          </button>
        </div>
      </div>

      {/* Compact Single-Line Mobile Quick Links (keeps total mobile sticky header well under 15% height) */}
      <nav
        aria-label="Mobile navigation"
        className="mt-2 flex items-center justify-center gap-5 border-t border-[var(--border-hairline)]/60 px-4 pt-1.5 text-[9.5px] font-medium tracking-[0.16em] uppercase md:hidden"
      >
        {NAV_LINKS.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`inline-flex min-h-[28px] items-center whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'text-[var(--ink-primary)] font-semibold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      {/* Ultra-thin Scroll Progress Hairline */}
      {scrolled && (
        <motion.div
          aria-hidden="true"
          className="absolute right-0 bottom-0 left-0 h-px origin-left bg-[var(--ink-primary)]/70"
          style={{ scaleX: smoothProgress }}
        />
      )}
    </motion.header>
  );
}
