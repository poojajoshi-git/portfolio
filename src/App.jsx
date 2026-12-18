import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import AIEngineering from './components/AIEngineering';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import CommandPalette from './components/CommandPalette';
import Toaster from './components/Toaster';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import TechMarquee from './components/TechMarquee';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen bg-offwhite text-charcoal dark:bg-darkbg dark:text-offwhite transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Header onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main-content">
        <Hero />
        <TechMarquee />
        <Experience />
        <Projects />
        <AIEngineering />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
      <BackToTop />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <Toaster />
    </div>
  );
}
