import React from 'react';
import { Sparkles, ShieldCheck, Zap, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-950/50 py-6 px-4 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-500" />
          <span className="font-semibold text-slate-700 dark:text-slate-300">AI Marketing Campaign Generator</span>

          <span>&copy; {new Date().getFullYear()} — Production Ready SaaS</span>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5 text-amber-400" /> Under 20s Generation</span>
          <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> JWT Secure Auth</span>
        </div>
      </div>
    </footer>
  );
};
