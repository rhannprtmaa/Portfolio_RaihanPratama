import { ArrowDown, ArrowUpRight, RotateCcw } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/portfolioData';
import './HeroRibbon.css';

interface HeroRibbonProps {
  onOpenContact: () => void;
}

const RIBBONS = [
  'TYPESCRIPT   REACT   NEXT.JS   TYPESCRIPT   REACT   NEXT.JS',
  'CLOUD   DOCKER   GOLANG   CLOUD   DOCKER   GOLANG',
  'WEBGL   THREE.JS   INTERACTIVE   WEBGL   THREE.JS   INTERACTIVE',
  'FULL-STACK   POSTGRESQL   NODE.JS   FULL-STACK   POSTGRESQL   NODE.JS',
];

export function HeroRibbon({ onOpenContact }: HeroRibbonProps) {
  const { theme, toggleTheme, playHudClick } = useTheme();
  const reduced = useReducedMotion();
  const screen = useRef<HTMLDivElement>(null);
  const [replay, setReplay] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const previousTheme = useRef(theme);

  useEffect(() => {
    const hero = screen.current;
    if (!hero || reduced) return;
    let fits = false;
    // Complete each transition even when a trackpad stops between two frames.
    const syncScroll = () => {
      const progress = window.scrollY / window.innerHeight;
      setScrolled(visible => fits && progress > (visible ? .06 : .12));
    };
    const measure = () => {
      fits = hero.offsetHeight <= window.innerHeight + 12;
      setCompact(!fits);
      syncScroll();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(hero);
    measure();
    window.addEventListener('scroll', syncScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', syncScroll);
      window.removeEventListener('resize', measure);
    };
  }, [reduced]);

  useEffect(() => {
    const changed = previousTheme.current !== theme;
    previousTheme.current = theme;
    if (!changed || reduced || scrolled || (screen.current?.getBoundingClientRect().bottom ?? 0) <= 0) {
      setFlipping(false);
      return;
    }
    setFlipping(true);
    const timer = window.setTimeout(() => setFlipping(false), 1900);
    return () => window.clearTimeout(timer);
  }, [theme, reduced, scrolled]);

  const splitAt = PROFILE.fullName.lastIndexOf(' ');
  const titleLines = [PROFILE.fullName.slice(0, splitAt), PROFILE.fullName.slice(splitAt + 1)];

  return (
    <section
      id="top"
      className="hero"
      data-compact={compact}
      data-scrolled={scrolled && !reduced}
      data-flipping={flipping && !reduced}
    >
      <div className="hero-screen" ref={screen}>
        <div key={theme} className="hero-wall" aria-hidden="true">
          {RIBBONS.map((row, i) => (
            <div className="hero-ribbon" key={row}>
              <div className={i % 2 ? 'animate-marquee-reverse' : 'animate-marquee'}>
                <span>{row}</span><span>{row}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="hero-stage" key={replay}>
          <div className="hero-name">
            <h1 aria-label={PROFILE.fullName}>
              {titleLines.map((line, row) => (
                <span className="name-line" key={line} aria-hidden="true">
                  {Array.from(line).map((letter, i) => (
                    <span key={i} style={{ animationDelay: 330 + row * 125 + i * 26 + 'ms' }}>
                      {letter === ' ' ? '\u00a0' : letter}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
          </div>
          <div className="hero-objects" aria-hidden="true">
            <img className="hero-handheld" src="/handheld.webp" alt="" fetchPriority="high" />
            <img className="hero-joystick" src="/joystick.webp" alt="" fetchPriority="high" />
          </div>
          <button
            className="hero-switch"
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label="Dark mode"
            onClick={toggleTheme}
          >
            <span className="switch-track" aria-hidden="true">
              <span className="switch-knob" />
            </span>
          </button>
          <div className="hero-intro">
            <p className="hero-role">{PROFILE.role}</p>
            <p className="hero-summary">
              I build full-stack applications, cloud APIs, and interactive 3D experiences for the web.
            </p>
            <div className="hero-actions">
              <a href="#projects" onClick={() => playHudClick(1)}>
                Explore projects <ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <button type="button" onClick={() => { playHudClick(1); onOpenContact(); }}>
                Get in touch
              </button>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span className="hero-location">{PROFILE.location}</span>
          <a href="#about-dossier" onClick={() => playHudClick()}>
            Scroll to explore <ArrowDown size={16} aria-hidden="true" />
          </a>
          {!reduced && (
            <button type="button" onClick={() => { playHudClick(1); setReplay(replay + 1); }}
              aria-label="Replay opening animation" title="Replay opening animation">
              <RotateCcw size={17} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
