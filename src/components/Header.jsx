import React, { useState, useEffect } from 'react';
import { Moon, Sun, Command, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#experience', label: 'Experience', section: 'experience' },
  { href: '#projects', label: 'Projects', section: 'projects' },
  { href: '#ai-engineering', label: 'AI Engineering', section: 'ai-engineering' },
  { href: '#skills', label: 'Skills', section: 'skills' },
  { href: '#contact', label: 'Contact', section: 'contact' }
];

export default function Header({ onOpenPalette }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.section);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 bg-offwhite/80 dark:bg-darkbg/80 backdrop-blur-md border-b transition-shadow duration-300 ${
      scrolled ? 'border-gray-200 dark:border-gray-800 shadow-md' : 'border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#hero" className="font-mono font-bold text-lg tracking-tight flex items-center gap-2">
          <span className="text-accent">~/</span>pooja_joshi<span className="animate-pulse">_</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
          {navLinks.map((l) => (
            <a
              key={l.section}
              href={l.href}
              className={`transition-colors relative py-1 ${
                active === l.section ? 'text-accent' : 'hover:text-accent'
              }`}
            >
              {l.label}
              {active === l.section && (
                <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-accent rounded-full" />
              )}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg border border-gray-300 dark:border-gray-700 text-charcoal dark:text-offwhite"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <button
            onClick={onOpenPalette}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 text-xs font-mono text-gray-500 dark:text-gray-400 hover:border-accent hover:text-accent transition-colors"
            aria-label="Open command palette"
          >
            <Command className="w-3.5 h-3.5" />
            <span>K</span>
          </button>
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className="p-2 rounded-full border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 hover:rotate-12"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400 transition-transform duration-300" /> : <Moon className="w-5 h-5 text-charcoal transition-transform duration-300" />}
          </button>
          <a href="#contact" className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-forest text-offwhite dark:bg-accent dark:text-charcoal font-semibold text-sm hover:opacity-95 transition-opacity">
            Let's Connect
          </a>
        </div>
      </div>
      {menuOpen && (
        <nav className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-offwhite/95 dark:bg-darkbg/95 backdrop-blur-md px-6 py-4 flex flex-col gap-1">
          {navLinks.map((l) => (
            <a
              key={l.section}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active === l.section ? 'text-accent bg-accent/10' : 'text-charcoal dark:text-offwhite hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-3 py-2.5 rounded-lg bg-forest dark:bg-accent text-offwhite dark:text-charcoal text-sm font-semibold text-center"
          >
            Let's Connect
          </a>
        </nav>
      )}
    </header>
  );
}
