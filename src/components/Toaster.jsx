import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export function toast(message) {
  window.dispatchEvent(new CustomEvent('portfolio-toast', { detail: message }));
}

export default function Toaster() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handler = (e) => {
      const id = Date.now() + Math.random();
      setToasts((t) => [...t, { id, message: e.detail }]);
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
    };
    window.addEventListener('portfolio-toast', handler);
    return () => window.removeEventListener('portfolio-toast', handler);
  }, []);

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[95] flex flex-col items-center gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="px-4 py-2.5 rounded-xl bg-charcoal dark:bg-offwhite text-offwhite dark:text-charcoal text-sm font-medium shadow-2xl flex items-center gap-2 animate-toast-in"
        >
          <CheckCircle2 className="w-4 h-4 text-green-400 dark:text-green-600" />
          {t.message}
        </div>
      ))}
    </div>
  );
}
