import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500 font-mono">
          <p>© 2026 Pooja Joshi. Designed & Engineered with precision.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>all systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
