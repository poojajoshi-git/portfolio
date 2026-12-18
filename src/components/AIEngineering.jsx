import React from 'react';
import { FileText, PenTool, RefreshCcw, Database, ShieldCheck, Gauge } from 'lucide-react';
import Reveal from './Reveal';
import SpotlightCard from './SpotlightCard';
import Counter from './Counter';
import SectionHeading from './SectionHeading';

const capabilities = [
  {
    icon: FileText,
    title: 'LLM Document Generation',
    desc: 'Shipped DocGenAI — a FastAPI service that generates clinical trial protocols and CSRs using LLMs, streamlining medical writing workflows at Saama.',
    tag: 'DocGenAI · FastAPI'
  },
  {
    icon: PenTool,
    title: 'Prompt Engineering for Regulated Content',
    desc: 'Designed prompts and templates for consistent, structured clinical document output — section formats, terminology control, and review-friendly generation.',
    tag: 'Prompts · Templates'
  },
  {
    icon: RefreshCcw,
    title: 'Reliable LLM API Integration',
    desc: 'Built resilient LLM call handling inside FastAPI — timeouts, retries, and graceful fallbacks so document generation degrades cleanly instead of failing silently.',
    tag: 'Retries · Fallbacks'
  },
  {
    icon: Database,
    title: 'Clinical Data Pipeline Integration',
    desc: 'Connected generation workflows to real trial data through Airflow-orchestrated adapters — Veeva CTMS/EDC, REDCap Cloud, Medrio, and IBM CD.',
    tag: 'Airflow · EDC Adapters'
  },
  {
    icon: ShieldCheck,
    title: 'Secure Enterprise Delivery',
    desc: 'Shipped AI features behind JWT authentication, tenant isolation, and RBAC — the same production rigor applied across the platform.',
    tag: 'JWT · RBAC · Tenancy'
  },
  {
    icon: Gauge,
    title: 'Async & Performance',
    desc: 'Kept document generation endpoints responsive with async FastAPI patterns and background task handling for long-running LLM calls.',
    tag: 'Async · FastAPI'
  }
];

export default function AIEngineering() {
  return (
    <section id="ai-engineering" className="py-20 lg:py-28 px-6 max-w-7xl mx-auto space-y-12">
      <SectionHeading label="ai engineering" title="Applied AI, Engineered Like Infrastructure" desc="LLM features shipped inside real enterprise platforms — clinical document generation, prompt design, and reliable API delivery." />

      <Reveal delay={100}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { end: 5, suffix: '+', label: 'Years Engineering' },
            { end: 1, suffix: '', label: 'AI-Integrated Platform' },
            { end: 6, suffix: '', label: 'Clinical Data Adapters' },
            { end: 3, suffix: '', label: 'Enterprise Roles' }
          ].map((s) => (
            <div key={s.label} className="gradient-border bg-white dark:bg-darkcard border border-gray-200 dark:border-gray-700 rounded-2xl p-5 text-center shadow-sm">
              <div className="text-3xl font-extrabold text-accent font-mono">
                <Counter end={s.end} decimals={0} prefix="" suffix={s.suffix} />
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {capabilities.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}>
            <SpotlightCard className="gradient-border h-full bg-white dark:bg-darkcard border border-gray-200 dark:border-gray-700 rounded-2xl p-6 space-y-4 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-accent/40 transition-all duration-300">
              <div className="flex items-center justify-between">
                <c.icon className="w-6 h-6 text-accent" />
                <span className="font-mono text-xs text-gray-400 group-hover:text-accent transition-colors">{c.tag}</span>
              </div>
              <h3 className="font-bold text-lg">{c.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{c.desc}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
