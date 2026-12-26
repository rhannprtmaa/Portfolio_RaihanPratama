import { animate, type MotionValue } from 'motion/react';
import { useEffect, useLayoutEffect, useRef, type PointerEvent } from 'react';
import type { PowerState } from './HeroRibbon';
import './HeroSwitch.css';

interface HeroSwitchProps {
  power: PowerState;
  reduced: boolean;
  ribbons: boolean;
  position: MotionValue<number>;
  onActivate: () => void;
}

interface Gesture {
  id: number;
  x: number;
  y: number;
  origin: number;
  travel: number;
  dragging: boolean;
}

const spring = { type: 'spring', stiffness: 410, damping: 30 } as const;

export function HeroSwitch({ power, reduced, ribbons, position, onActivate }: HeroSwitchProps) {
  const ready = power === 'ready';
  const locked = power === 'charging' || power === 'starting';
  const rest = ribbons ? 1 : 0;
  const button = useRef<HTMLButtonElement>(null);
  const rail = useRef<HTMLSpanElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    if (power !== 'standby') return;
    // Also accept Enter/Space before the first Tab. Focused buttons are native.
    const start = (event: KeyboardEvent) => {
      if (event.target !== document.body || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        button.current?.click();
      }
    };
    window.addEventListener('keydown', start);
    return () => window.removeEventListener('keydown', start);
  }, [power]);

  useLayoutEffect(() => {
    if (gesture.current) {
      gesture.current = null;
      suppressClick.current = true;
    }
    if (power === 'charging') {
      animate(position, 1, { duration: .17, ease: [.2, .8, .3, 1] });
    } else if (power === 'starting') {
      position.jump(1);
      // Reset to the profile side while the first ribbons pass behind the switch.
      animate(position, 0, { delay: .16, duration: .48, ease: [.3, .8, .25, 1] });
    } else if (reduced || position.get() === rest) {
      position.jump(rest);
    } else {
      animate(position, rest, spring);
    }
    return () => position.stop();
  }, [power, reduced, rest, position]);

  function start(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || gesture.current) return;
    suppressClick.current = locked;
    if (locked) return;
    gesture.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      origin: position.get(),
      travel: rail.current!.offsetWidth, dragging: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const drag = gesture.current;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (!drag.dragging) {
      const dy = event.clientY - drag.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 5) return;
      suppressClick.current = true;
      if (Math.abs(dy) > Math.abs(dx)) {
        gesture.current = null;
        return;
      }
      drag.dragging = true;
    }
    position.jump(Math.max(0, Math.min(1, drag.origin + dx / drag.travel)));
  }

  function finish(event: PointerEvent<HTMLButtonElement>) {
    const released = event.type === 'pointerup';
    if (released) move(event);
    const drag = gesture.current;
    if (!drag || drag.id !== event.pointerId) return;
    gesture.current = null;
    // A quick tap after a touch drag doesn't always produce a browser click.
    const touch = event.pointerType === 'touch';
    if (!released || touch) suppressClick.current = true;
    if (!drag.dragging) {
      if (touch && released) onActivate();
      return;
    }
    const threshold = ready ? .45 : .55;
    if (released && Math.abs(position.get() - rest) >= threshold) {
      onActivate();
    } else if (reduced) {
      position.jump(rest);
    } else {
      animate(position, rest, spring);
    }
  }

  return (
    <button
      ref={button}
      className="hero-switch"
      type="button"
      role={ready ? 'switch' : undefined}
      aria-label={ready ? 'Technology ribbons' : locked ? 'Powering on' : 'Power on'}
      aria-description={power === 'standby' ? 'Drag right, click, or press Enter or Space to open the portfolio.' : undefined}
      aria-checked={ready ? ribbons : undefined}
      aria-disabled={locked || undefined}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={finish}
      onPointerCancel={finish}
      onLostPointerCapture={finish}
      onKeyDown={event => {
        if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
      }}
      onClick={event => {
        // Ignore the follow-up click after a drag or a handled tap.
        if (locked || (event.detail !== 0 && suppressClick.current)) return;
        onActivate();
      }}
    >
      <span className="switch-shell" aria-hidden="true">
        <span className="switch-track">
          <span className="switch-rail" ref={rail}>
            <span className="switch-slider"><span className="switch-knob" /></span>
          </span>
        </span>
      </span>
      {['left', 'right'].map(side => (
        <svg key={side} className={`switch-lines wind-${side}`} viewBox="0 -12 164 168"
          preserveAspectRatio="none" aria-hidden="true">
          <path d="M14 46 C54 22 104 35 148 10 C113 38 57 27 17 51 Q10 54 14 46Z" />
          <path d="M26 70 C57 61 85 72 112 72 C151 72 151 44 136 44 C125 44 122 56 132 59 C119 59 120 40 136 40 C159 40 157 78 112 78 C81 78 58 66 28 76 Q21 77 26 70Z" />
          <path d="M16 103 C59 126 97 113 144 148 C100 121 60 133 13 108 Q9 102 16 103Z" />
          <path d="M8 32 Q34 13 83 14 Q38 16 10 35 Q5 38 8 32Z" />
          <path d="M29 87 C53 84 78 98 116 91 C81 102 56 88 30 91 Q25 90 29 87Z" />
          <path d="M4 120 Q29 140 76 145 Q30 144 2 123 Q0 118 4 120Z" />
        </svg>
      ))}
    </button>
  );
}
