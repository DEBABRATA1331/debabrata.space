import { useCallback, useEffect, useState } from 'react';
import { Loader } from './components/Loader';
import { Header } from './components/Header';
import { HeroStage } from './components/HeroStage';
import { WorksSection } from './components/WorksSection';
import { BuildsSection } from './components/BuildsSection';
import { HockeyCaseStudy } from './components/HockeyCaseStudy';
import { AboutSection } from './components/AboutSection';
import { JourneySection } from './components/JourneySection';
import { ContactFooter } from './components/ContactFooter';
import { CATEGORIES, type CategoryId } from './data/portfolio';
import { initAudio, playBlip } from './utils/sound';

const VALID_CATS = new Set<string>(CATEGORIES.map(([id]) => id));

function getInitialFilter(): CategoryId {
  try {
    const saved = localStorage.getItem('ds-f');
    if (saved && VALID_CATS.has(saved)) {
      return saved as CategoryId;
    }
  } catch {
    // Ignore storage errors
  }
  return 'all';
}

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem('ds-theme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return 'light';
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<CategoryId>(getInitialFilter);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('ds-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const handleSelectFilter = useCallback((cat: CategoryId) => {
    setActiveFilter(cat);
    try {
      localStorage.setItem('ds-f', cat);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        const ok = initAudio();
        if (!ok) return false;
        playBlip(660, true);
      }
      return next;
    });
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleBlip = useCallback(
    (freq: number) => {
      playBlip(freq, soundEnabled);
    },
    [soundEnabled]
  );

  return (
    <>
      <Loader />
      <Header
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
      <main>
        <HeroStage
          activeFilter={activeFilter}
          onSelectFilter={handleSelectFilter}
          onBlip={handleBlip}
        />
        <WorksSection
          activeFilter={activeFilter}
          onSelectFilter={handleSelectFilter}
          onBlip={handleBlip}
        />
        <BuildsSection />
        <HockeyCaseStudy onBlip={handleBlip} />
        <AboutSection />
        <JourneySection />
        <ContactFooter />
      </main>
    </>
  );
}
