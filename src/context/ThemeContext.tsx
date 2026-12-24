import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export type ThemeMode = 'dark' | 'light';

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  sfxEnabled: boolean;
  toggleSfx: () => void;
  playHudClick: (pitchOffset?: number) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getInitialTheme(): ThemeMode {
  try {
    return localStorage.getItem('rhann-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const sounds = useRef<{ select: HTMLAudioElement; toggle: HTMLAudioElement } | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('rhann-theme', theme);
    } catch {
      // The theme still works when browser storage is disabled.
    }
  }, [theme]);

  useEffect(() => () => {
    sounds.current?.select.pause();
    sounds.current?.toggle.pause();
  }, []);

  const playHudClick = useCallback((pitchOffset = 0) => {
    const sound = sounds.current?.select;
    if (!sound) return;
    sound.currentTime = 0;
    sound.playbackRate = 1 + Math.max(-2, Math.min(2, pitchOffset)) * 0.1;
    void sound.play().catch(() => {});
  }, []);

  const toggleSfx = useCallback(() => {
    if (sounds.current) {
      sounds.current.select.pause();
      sounds.current.toggle.pause();
      sounds.current = null;
      setSfxEnabled(false);
      return;
    }
    const select = new Audio('/select.wav');
    const toggle = new Audio('/toggle.wav');
    select.volume = 0.46;
    toggle.volume = 0.32;
    select.preservesPitch = false;
    toggle.preservesPitch = false;
    sounds.current = { select, toggle };
    setSfxEnabled(true);
    playHudClick(1);
  }, [playHudClick]);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    const sound = sounds.current?.toggle;
    if (!sound) return;
    sound.currentTime = 0;
    sound.playbackRate = next === 'light' ? 1.15 : 0.84;
    void sound.play().catch(() => {});
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, sfxEnabled, toggleSfx, playHudClick }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
