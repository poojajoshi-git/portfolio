import React from 'react';
import Reveal from './Reveal';

export default function SectionHeading({ label, title, desc }) {
  return (
    <Reveal className="space-y-4">
      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-accent font-semibold">
        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        {label}
      </span>
      <div className="space-y-3">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">{title}</h2>
        {desc && <p className="text-gray-600 dark:text-gray-400 font-light max-w-3xl leading-relaxed">{desc}</p>}
      </div>
    </Reveal>
  );
}
