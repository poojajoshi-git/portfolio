import React from 'react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28 px-6 max-w-6xl mx-auto space-y-12">
      <SectionHeading label="skills" title="Technical Stack & Skills" desc="Core competencies and technologies mastered over 5+ years of engineering." />
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <Reveal delay={0} className="md:col-span-3">
        <SpotlightCard className="gradient-border h-full bg-white dark:bg-darkcard p-8 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <h3 className="font-mono text-accent font-bold">languages & backend</h3>
          <div className="flex flex-wrap gap-2">
            {['Python', 'SQL', 'FastAPI', 'RESTful APIs', 'Jinja SQL'].map((s, i) => (
              <span key={i} className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium hover:bg-forest/10 dark:hover:bg-accent/20 hover:text-forest dark:hover:text-accent transition-colors duration-200 cursor-default">{s}</span>
            ))}
          </div>
        </SpotlightCard>
        </Reveal>
        <Reveal delay={100} className="md:col-span-3">
        <SpotlightCard className="gradient-border h-full bg-white dark:bg-darkcard p-8 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <h3 className="font-mono text-accent font-bold">data & orchestration</h3>
          <div className="flex flex-wrap gap-2">
            {['Apache Airflow', 'Pandas', 'PySpark', 'PostgreSQL', 'Amazon Redshift'].map((s, i) => (
              <span key={i} className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium hover:bg-forest/10 dark:hover:bg-accent/20 hover:text-forest dark:hover:text-accent transition-colors duration-200 cursor-default">{s}</span>
            ))}
          </div>
        </SpotlightCard>
        </Reveal>
        <Reveal delay={200} className="md:col-span-2">
        <SpotlightCard className="gradient-border h-full bg-white dark:bg-darkcard p-8 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <h3 className="font-mono text-accent font-bold">cloud, devops & tools</h3>
          <div className="flex flex-wrap gap-2">
            {['AWS', 'Docker', 'Kafka', 'Git & CI/CD', 'Grafana'].map((s, i) => (
              <span key={i} className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium hover:bg-forest/10 dark:hover:bg-accent/20 hover:text-forest dark:hover:text-accent transition-colors duration-200 cursor-default">{s}</span>
            ))}
          </div>
        </SpotlightCard>
        </Reveal>
        <Reveal delay={300} className="md:col-span-4">
        <SpotlightCard className="gradient-border h-full bg-gradient-to-br from-forest/5 to-accent/5 dark:from-accent/5 dark:to-forest/5 p-8 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <h3 className="font-mono text-accent font-bold">ai & llm engineering</h3>
          <div className="flex flex-wrap gap-2">
            {['LLM Document Generation', 'Prompt Engineering', 'Structured Outputs', 'FastAPI + LLM APIs', 'Clinical Data Pipelines'].map((s, i) => (
              <span key={i} className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium hover:bg-forest/10 dark:hover:bg-accent/20 hover:text-forest dark:hover:text-accent transition-colors duration-200 cursor-default">{s}</span>
            ))}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">// shipped inside DocGenAI — clinical document generation</p>
        </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
