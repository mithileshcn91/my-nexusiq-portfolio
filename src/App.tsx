import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import ScrollProgress from './components/ScrollProgress';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import Story from './components/Story';
import PankajERP from './components/PankajERP';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Services from './components/Services';
import Philosophy from './components/Philosophy';
import DigitalProducts from './components/DigitalProducts';
import TerminalExperience from './components/TerminalExperience';
import Contact from './components/Contact';

function SectionDivider() {
  return (
    <div className="relative h-px max-w-7xl mx-auto">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.15)] to-transparent" />
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const handleLoadComplete = useCallback(() => setLoading(false), []);

  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden">
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      <CustomCursor />
      <ScrollProgress />
      <Navigation />

      <main>
        <Hero />
        <TerminalExperience />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Story />
        <SectionDivider />
        <DigitalProducts />
        <SectionDivider />
        <PankajERP />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Philosophy />
        <SectionDivider />
        <Services />
        <SectionDivider />
        <Contact />
      </main>
    </div>
  );
}

export default App;
