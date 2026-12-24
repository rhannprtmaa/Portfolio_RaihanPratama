import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/portfolioData';

interface HeaderProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'about-dossier', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
];

export function Header({ onOpenContact }: HeaderProps) {
  const { theme, toggleTheme, sfxEnabled, toggleSfx, playHudClick } = useTheme();
  const [active, setActive] = useState('top');
  const [collapsed, setCollapsed] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const sections = NAV_LINKS.map(({ id }) => document.getElementById(id));
    let lastY = window.scrollY;
    const update = () => {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - lastY) > 12 || y < 100) {
        setCollapsed(!reduced && y > 100 && y > lastY);
        lastY = y;
      }
      const current = sections.filter(section =>
        section && section.getBoundingClientRect().top <= window.innerHeight * 0.36
      );
      setActive(current.at(-1)?.id ?? 'top');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [reduced]);

  const themeLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  const sfxLabel = sfxEnabled ? 'Mute sound effects' : 'Enable sound effects';

  return (
    <header className="site-header" data-section={active} data-collapsed={collapsed && !reduced}>
      <a className="wordmark" href="#top" onClick={() => playHudClick()}>
        {PROFILE.wordmark}<span aria-hidden="true">.</span>
      </a>
      <nav aria-label="Primary navigation" onPointerLeave={() => setHovered(null)}>
        {NAV_LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={'#' + id}
            aria-current={active === id ? 'location' : undefined}
            onPointerEnter={event => {
              if (event.pointerType === 'mouse') setHovered(id);
            }}
            onClick={() => playHudClick()}
          >
            {(hovered ?? active) === id && (
              <motion.span
                layoutId="navigation-highlight"
                className="nav-highlight"
                aria-hidden="true"
                transition={{ type: 'spring', stiffness: 440, damping: 34 }}
              />
            )}
            {label}
          </a>
        ))}
        <button type="button" onClick={() => { playHudClick(1); onOpenContact(); }}>
          Contact <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </nav>
      <div className="header-controls">
        <button type="button" aria-label={sfxLabel} title={sfxLabel} aria-pressed={sfxEnabled} onClick={toggleSfx}>
          {sfxEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          <span>SFX</span>
        </button>
        <button className="theme-shortcut" type="button" aria-label={themeLabel} onClick={toggleTheme}>
          <span aria-hidden="true" />
        </button>
      </div>
      <motion.div className="reading-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
