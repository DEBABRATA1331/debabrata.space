import { useEffect, useState } from 'react';

interface HeaderProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

function formatDelhiTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
      .format(new Date())
      .toUpperCase();
  } catch {
    return '--:--';
  }
}

export function Header({
  soundEnabled,
  onToggleSound,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [clock, setClock] = useState<string>(() => formatDelhiTime());

  useEffect(() => {
    setClock(formatDelhiTime());
    const id = window.setInterval(() => setClock(formatDelhiTime()), 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header>
      <a className="logo" href="#top">
        <svg viewBox="0 0 200 80" aria-hidden="true">
          <ellipse
            cx="100"
            cy="40"
            rx="88"
            ry="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="14"
          />
        </svg>
        Debabrata Sahoo
      </a>
      <span className="clock">
        Delhi, IN <b id="clk">{clock}</b>
      </span>
      <span className="clock">
        Now <b>Head of Ops, Crazinos</b>
      </span>
      <nav>
        <a href="#works">Works</a>
        <a href="#builds">Builds</a>
        <a href="#about">About</a>
        <a href="#path">Journey</a>
        <a href="#contact">Contact</a>
        <button
          id="theme-btn"
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          aria-pressed={theme === 'dark'}
        >
          {theme === 'dark' ? 'Theme: Dark' : 'Theme: Light'}
        </button>
        <button
          id="snd"
          type="button"
          aria-pressed={soundEnabled}
          onClick={onToggleSound}
        >
          {soundEnabled ? 'Sound on' : 'Sound off'}
        </button>
      </nav>
    </header>
  );
}
