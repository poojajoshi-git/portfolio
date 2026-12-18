import React, { useEffect, useRef, useState } from 'react';

const items = [
  { id: 'hero', label: 'Home', section: 'hero' },
  { id: 'experience', label: 'Experience', section: 'experience' },
  { id: 'projects', label: 'Projects', section: 'projects' },
  { id: 'ai', label: 'AI Engineering', section: 'ai-engineering' },
  { id: 'skills', label: 'Skills', section: 'skills' },
  { id: 'contact', label: 'Contact', section: 'contact' },
  { id: 'docgen', label: 'Project: DocGenAI', section: 'projects' },
  { id: 'scale', label: 'Project: SCALE', section: 'projects' },
  { id: 'copy-email', label: 'Action: Copy email address', action: 'copy-email' },
  { id: 'resume', label: 'Action: Download résumé (PDF)', action: 'resume' }
];

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);

  const filtered = items.filter((i) =>
    i.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (open) {
      setQuery('');
      setIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  const run = (item) => {
    onClose();
    if (item.action === 'copy-email') {
      navigator.clipboard.writeText('jpooja0211@gmail.com');
      window.dispatchEvent(new CustomEvent('portfolio-toast', { detail: 'Email copied to clipboard!' }));
      return;
    }
    if (item.action === 'resume') {
      window.open('/Pooja_Joshi_Resume.pdf', '_blank');
      return;
    }
    document.getElementById(item.section)?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[15vh] px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-darkcard border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 border-b border-gray-200 dark:border-gray-700">
          <span className="text-accent font-mono">&gt;</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((i) => Math.min(i + 1, filtered.length - 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)); }
              if (e.key === 'Enter' && filtered[index]) run(filtered[index]);
              if (e.key === 'Escape') onClose();
            }}
            placeholder="Type a command or search..."
            className="flex-1 py-4 bg-transparent text-sm focus:outline-none"
          />
          <kbd className="text-[10px] font-mono text-gray-400 border border-gray-300 dark:border-gray-600 rounded px-1.5 py-0.5">ESC</kbd>
        </div>
        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 && (
            <p className="px-3 py-6 text-sm text-gray-400 text-center">No results found.</p>
          )}
          {filtered.map((item, i) => (
            <button
              key={item.id}
              onClick={() => run(item)}
              onMouseEnter={() => setIndex(i)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm flex items-center justify-between transition-colors ${
                i === index ? 'bg-accent/10 text-accent' : 'text-charcoal dark:text-offwhite'
              }`}
            >
              <span>{item.label}</span>
              {i === index && <span className="font-mono text-xs">↵</span>}
            </button>
          ))}
        </div>
        <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700 text-[10px] font-mono text-gray-400 flex gap-4">
          <span>↑↓ navigate</span><span>↵ select</span><span>esc close</span>
        </div>
      </div>
    </div>
  );
}
