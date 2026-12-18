import React from 'react';

const items = [
  'Python', 'FastAPI', 'Apache Airflow', 'LLM Document Generation', 'Prompt Engineering',
  'PostgreSQL', 'Amazon Redshift', 'AWS', 'Docker', 'Kafka',
  'PySpark', 'Pandas', 'Jinja SQL', 'REST APIs', 'CI/CD', 'Grafana'
];

export default function TechMarquee() {
  const row = [...items, ...items];
  return (
    <div className="py-10 border-y border-gray-200 dark:border-gray-800 bg-white dark:bg-darkbg overflow-hidden">
      <div className="marquee-track flex gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-mono text-sm text-gray-400 dark:text-gray-500">
            {t}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
