import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from '@studio-freight/lenis';
import Navigation from './components/Navigation';
import ScrollProgress from './components/ScrollProgress';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import BackgroundSystem from './components/BackgroundSystem';
import CommandPalette from './components/CommandPalette';
import FloatingDock from './components/FloatingDock';
import DeveloperMode from './components/DeveloperMode';
import EasterEggs from './components/EasterEggs';
import AudioToggle from './components/AudioToggle';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import GitHubSection from './components/GitHubSection';
import Contact from './components/Contact';

function App() {
  const [loading, setLoading] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const handleLoadComplete = useCallback(() => setLoading(false), []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(o => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="relative bg-[#FAFAFA] min-h-screen text-[#0A0A0A] overflow-x-hidden">
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      <CustomCursor />
      <BackgroundSystem />
      <ScrollProgress />
      <Navigation onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggleAudio={() => setAudioEnabled(a => !a)}
        audioEnabled={audioEnabled}
      />
      <FloatingDock />
      <DeveloperMode />
      <EasterEggs />
      <AudioToggle
        enabled={audioEnabled}
        onToggle={() => setAudioEnabled(a => !a)}
      />

      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <GitHubSection />
        <Contact />
      </main>
    </div>
  );
}

export default App;
