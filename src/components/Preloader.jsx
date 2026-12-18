import React, { useEffect, useState } from 'react';

const bootLines = [
  '> initializing portfolio kernel v3.0...',
  '> mounting components ............ OK',
  '> loading experience ............ OK',
  '> ready.'
];

export default function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [lineCount, setLineCount] = useState(0);

  useEffect(() => {
    const lineTimer = setInterval(() => {
      setLineCount((c) => {
        if (c >= bootLines.length) {
          clearInterval(lineTimer);
          return c;
        }
        return c + 1;
      });
    }, 220);

    const hideTimer = setTimeout(() => setHidden(true), 1400);
    return () => {
      clearInterval(lineTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-darkbg flex items-center justify-center transition-opacity duration-500">
      <div className="font-mono text-sm text-gray-400 space-y-1.5 px-6">
        {bootLines.slice(0, lineCount).map((l, i) => (
          <p key={i} className={l.includes('OK') ? 'text-green-400' : ''}>{l}</p>
        ))}
        <span className="inline-block w-2 h-4 bg-accent animate-pulse align-middle" />
      </div>
    </div>
  );
}
