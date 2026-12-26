import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, type MotionStyle } from 'motion/react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { PROFILE } from '../data/portfolioData';
import { playHudClick, playSwitch } from '../sounds';
import { HeroSwitch } from './HeroSwitch';
import './HeroRibbon.css';

export type PowerState = 'standby' | 'charging' | 'starting' | 'ready';

interface HeroRibbonProps {
  power: PowerState;
  reduced: boolean;
  onPowerChange: (power: PowerState) => void;
  onOpenContact: () => void;
}

const RIBBONS = [
  ['TYPESCRIPT', 'REACT', 'NEXT.JS'],
  ['CLOUD', 'DOCKER', 'GOLANG'],
  ['WEBGL', 'THREE.JS', 'INTERACTIVE'],
  ['FULL-STACK', 'POSTGRESQL', 'NODE.JS'],
];

export function HeroRibbon({ power, reduced, onPowerChange, onOpenContact }: HeroRibbonProps) {
  const objects = useRef<HTMLDivElement>(null);
  const ready = power === 'ready';
  const standby = power === 'standby' || power === 'charging';
  const position = useMotionValue(0);
  const [ribbons, setRibbons] = useState(false);
  const [arriving, setArriving] = useState(!reduced);
  const entering = arriving && power === 'standby';

  function activate() {
    playSwitch(!ribbons);
    if (ready) setRibbons(current => !current);
    else onPowerChange('charging');
  }

  useEffect(() => {
    if (power === 'charging') {
      // Let the knob latch while the two high-priority images finish decoding.
      // A stalled request must never lock visitors out of the portfolio.
      let active = true;
      const start = () => { if (active) onPowerChange('starting'); };
      const images = Array.from(objects.current!.querySelectorAll('img'), img => img.decode());
      const latch = new Promise(resolve => window.setTimeout(resolve, 170));
      const fallback = window.setTimeout(start, 950);
      void Promise.allSettled([...images, latch]).then(start);
      return () => {
        active = false;
        window.clearTimeout(fallback);
      };
    }
    if (power === 'starting') {
      const timer = window.setTimeout(() => onPowerChange('ready'), 1150);
      return () => window.clearTimeout(timer);
    }
  }, [power, onPowerChange]);

  const splitAt = PROFILE.fullName.lastIndexOf(' ');
  const titleLines = [PROFILE.fullName.slice(0, splitAt), PROFILE.fullName.slice(splitAt + 1)];

  return (
    <section
      id="top"
      className="hero"
      data-entering={entering || undefined}
      data-standby={standby}
      data-ribbons={ribbons}
      onPointerDownCapture={entering ? () => setArriving(false) : undefined}
    >
      <motion.div className="hero-screen" style={{ '--dial': position } as MotionStyle}>
        <div className="hero-wall" aria-hidden="true">
          {RIBBONS.map((row, i) => (
            <div className="hero-ribbon" key={row[0]}>
              <div className={i % 2 ? 'animate-marquee-reverse' : 'animate-marquee'}>
                {[0, 1].map(copy => (
                  <div key={copy}>{row.map(word => <span key={word}>{word}</span>)}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="hero-stage">
          <div className="hero-core">
            <h1 aria-label={PROFILE.fullName} tabIndex={-1} className="outline-none">
              {titleLines.map((line, row) => (
                <span className="name-line" key={line} aria-hidden="true">
                  {Array.from(line, (letter, i) => (
                    <span key={i} style={{ '--order': row ? i : line.length - i - 1 } as CSSProperties}>
                      {letter}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <div ref={objects} className="hero-objects" aria-hidden="true">
              <img className="hero-handheld" src="/handheld-orange.webp" alt="" fetchPriority="high" />
              <img className="hero-joystick" src="/joystick-orange.webp" alt="" fetchPriority="high" />
            </div>
            <HeroSwitch
              power={power}
              reduced={reduced}
              ribbons={ribbons}
              position={position}
              onActivate={activate}
            />
          </div>
          <div className="hero-intro" inert={!ready || ribbons}>
            <p className="hero-role">{PROFILE.role}</p>
            <p className="hero-summary">
              I build full-stack applications, cloud APIs, and interactive 3D experiences for the web.
            </p>
          </div>
        </div>

        {standby && (
          <p className="standby-role" onAnimationEnd={() => setArriving(false)}>
            {PROFILE.role}
          </p>
        )}
        <div className="hero-bottom" inert={!ready || ribbons}>
          <span className="hero-location">{PROFILE.location}</span>
          <a href="#about-dossier" onClick={() => playHudClick()}>
            Scroll to explore <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
