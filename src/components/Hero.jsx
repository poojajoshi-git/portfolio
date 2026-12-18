import React, { useState, useEffect } from 'react';
import { Terminal, Download, ArrowRight, Zap, BrainCircuit, Workflow, Database } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Hero() {
  const words = ['Python Engineering', 'LLM Document Generation', 'FastAPI Architecture', 'Data Pipelines'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWordIndex];
    let timer;
    if (!isDeleting) {
      if (currentText.length < word.length) {
        timer = setTimeout(() => {
          setCurrentText(word.substring(0, currentText.length + 1));
        }, 100);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (currentText.length > 0) {
        timer = setTimeout(() => {
          setCurrentText(word.substring(0, currentText.length - 1));
        }, 50);
      } else {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    }
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  return (
    <section id="hero" className="min-h-screen pt-32 pb-20 flex items-center relative overflow-hidden px-6">
      <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
      <div className="absolute inset-0 hero-glow pointer-events-none" />
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full relative z-10">
        <div className="lg:col-span-7 space-y-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/10 dark:bg-accent/10 text-forest dark:text-accent font-mono text-xs font-semibold">
              <Zap className="w-3.5 h-3.5" />
              <span>Senior Software Engineer</span>
              <span>•</span>
              <span>5+ Years Experience</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 font-mono text-xs font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Open to Senior AI / Backend Roles
            </div>
          </div>
          <h1 className="text-3xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
            I engineer systems that make <span className="text-gradient-animated">complexity feel simple.</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl font-light">
            Specialized in designing robust Python backends, high-performance FastAPI microservices, and reliable, scalable data processing pipelines.
          </p>
          <p className="font-mono text-xs text-gray-400 dark:text-gray-500">
            <span className="text-accent">$</span> currently: senior software engineer @ saama technologies
          </p>
          <div className="h-8 font-mono text-accent text-lg font-semibold flex items-center gap-2">
            <span>&gt;</span> <span>{currentText}</span><span className="animate-pulse">|</span>
          </div>
          <div className="flex flex-wrap gap-4 pt-2 animate-fade-in-up">
            <Magnetic>
              <a href="#projects" className="inline-block px-6 py-3 rounded-xl bg-forest text-offwhite dark:bg-accent dark:text-charcoal font-semibold hover:opacity-95 transition-all shadow-lg">
                Explore My Work
              </a>
            </Magnetic>
            <Magnetic>
              <a 
  href="/Pooja_Joshi_Resume.pdf" 
  target="_blank" 
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-forest dark:border-accent text-forest dark:text-accent font-semibold hover:bg-forest/10 dark:hover:bg-accent/10 transition-all"
>
  <Download className="w-4 h-4" /> Download Résumé (PDF)
</a>
            </Magnetic>
          </div>
        </div>
        <div className="lg:col-span-5 animate-fade-in-right relative">
          <div className="hidden lg:flex absolute -left-10 top-6 z-10 items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-darkcard/80 backdrop-blur border border-gray-200 dark:border-gray-700 shadow-lg font-mono text-xs text-forest dark:text-accent animate-float-slow" style={{ animationDelay: '0.5s' }}><Zap className="w-3.5 h-3.5" /> FastAPI</div>
          <div className="hidden lg:flex absolute -right-8 top-1/3 z-10 items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-darkcard/80 backdrop-blur border border-gray-200 dark:border-gray-700 shadow-lg font-mono text-xs text-forest dark:text-accent animate-float-slow" style={{ animationDelay: '1.8s' }}><BrainCircuit className="w-3.5 h-3.5" /> LLM / DocGen</div>
          <div className="hidden lg:flex absolute -left-12 bottom-16 z-10 items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-darkcard/80 backdrop-blur border border-gray-200 dark:border-gray-700 shadow-lg font-mono text-xs text-forest dark:text-accent animate-float-slow" style={{ animationDelay: '3s' }}><Workflow className="w-3.5 h-3.5" /> Airflow</div>
          <div className="hidden lg:flex absolute -right-6 bottom-4 z-10 items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-darkcard/80 backdrop-blur border border-gray-200 dark:border-gray-700 shadow-lg font-mono text-xs text-forest dark:text-accent animate-float-slow" style={{ animationDelay: '2.2s' }}><Database className="w-3.5 h-3.5" /> PostgreSQL</div>
          <div className="bg-gray-900 text-gray-200 rounded-2xl shadow-2xl border border-gray-800 p-5 font-mono text-xs overflow-hidden relative hover:shadow-3xl transition-shadow duration-500 animate-float-slow">
            <div className="flex items-center justify-between pb-4 border-b border-gray-800 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
                <span className="text-gray-400 ml-2">pooja_engine.py</span>
              </div>
              <span className="text-green-400 font-semibold">● RUNNING</span>
            </div>
            <div className="space-y-2 text-gray-300 overflow-x-auto">
              <p className="text-gray-500"># Initializing enterprise pipeline service...</p>
              <p><span className="text-purple-400">import</span> fastapi, uvicorn, pandas, airflow</p>
              <p className="text-blue-400">app = FastAPI(title="PoojaEnterpriseCore", version="3.0.0")</p>
              <p className="text-yellow-400">@app.on_event("startup")</p>
              <p><span className="text-purple-400">async def</span> startup_event():</p>
              <p className="pl-4 text-green-300">print("Database connection pools established.")</p>
              <p className="pl-4 text-green-300">print("Airflow DAG orchestrators loaded successfully.")</p>
              <p className="text-accent">&gt; Service listening on port 8000. All health checks PASSED [200 OK].</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 dark:text-gray-500">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">scroll</span>
        <span className="w-px h-8 bg-gradient-to-b from-accent to-transparent animate-pulse" />
      </div>
    </section>
  );
}