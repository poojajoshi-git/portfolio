import React, { useState } from 'react';
import { Mail, Linkedin, Github, Check } from 'lucide-react';
import { toast } from './Toaster';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('jpooja0211@gmail.com');
    toast('Email copied to clipboard!');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-forest to-[#0f2a26] dark:from-[#1a1206] dark:to-darkcard border border-gray-200 dark:border-gray-700 p-8 sm:p-12 lg:p-16 text-center space-y-10 shadow-2xl">
          <div className="absolute inset-0 hero-grid-bg opacity-60 pointer-events-none" />
          <div className="relative space-y-10">
            <div className="text-white [&_p]:text-white/70">
              <SectionHeading label="contact" title="Let's Build Something Exceptional" desc="Open for Senior Python Developer, Backend, and Data Engineering roles." />
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <button onClick={copyEmail} className="px-6 py-4 rounded-xl bg-white dark:bg-darkcard text-charcoal dark:text-offwhite font-semibold flex items-center gap-3 hover:border-accent transition-colors shadow-sm">
                <Mail className="w-5 h-5 text-accent" />
                <span>{copied ? 'Copied to clipboard!' : 'jpooja0211@gmail.com'}</span>
                {copied && <Check className="w-4 h-4 text-green-500" />}
              </button>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="px-6 py-4 rounded-xl bg-white/10 dark:bg-white/5 border border-white/20 text-white font-semibold flex items-center gap-3 hover:bg-white/20 transition-colors backdrop-blur-sm">
                <Linkedin className="w-5 h-5 text-accent" />
                <span>LinkedIn Profile</span>
              </a>
              <a href="https://github.com/poojajoshi-git" target="_blank" rel="noreferrer" className="px-6 py-4 rounded-xl bg-white/10 dark:bg-white/5 border border-white/20 text-white font-semibold flex items-center gap-3 hover:bg-white/20 transition-colors backdrop-blur-sm">
                <Github className="w-5 h-5 text-accent" />
                <span>GitHub Profile</span>
              </a>
            </div>
            <p className="font-mono text-xs text-white/50">// response within 24 hours — usually faster</p>
          </div>
        </div>
      </div>
    </section>
  );
}
