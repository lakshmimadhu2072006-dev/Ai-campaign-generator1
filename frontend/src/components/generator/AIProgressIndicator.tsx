import React, { useEffect, useState } from 'react';
import { Sparkles, Brain, Megaphone, Calendar, BarChart3, CheckCircle2 } from 'lucide-react';

export const AIProgressIndicator: React.FC = () => {
  const steps = [
    { title: 'Analyzing Brand & Target Persona', icon: Brain, duration: 1500 },
    { title: 'Generating Multi-Platform Copy & Emails', icon: Megaphone, duration: 2500 },
    { title: 'Structuring 7-Day Calendar & 30-Day Plan', icon: Calendar, duration: 2500 },
    { title: 'Calculating KPI Targets & Budget Allocation', icon: BarChart3, duration: 2000 },
    { title: 'Finalizing Campaign Suite...', icon: Sparkles, duration: 1500 }
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) return 95;
        return prev + 2;
      });
    }, 150);

    const stepInterval = setInterval(() => {
      setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2000);

    return () => {
      clearInterval(timer);
      clearInterval(stepInterval);
    };
  }, []);

  return (
    <div className="p-8 rounded-3xl bg-slate-900 text-white border border-brand-500/40 shadow-glow text-center max-w-xl mx-auto space-y-6">
      <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-4 border-brand-500/20 border-t-brand-500 animate-spin"></div>
        <Sparkles className="w-8 h-8 text-brand-400 animate-pulse" />
      </div>

      <div>
        <h3 className="text-xl font-bold text-gradient mb-1">Architecting Your Campaign</h3>
        <p className="text-xs text-slate-400">Our LLM engine is generating your marketing assets...</p>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-slate-400 font-medium">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-500 via-accent-purple to-accent-pink transition-all duration-300 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step Milestones */}
      <div className="space-y-3 pt-2 text-left">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isDone = idx < currentStep;
          const isCurrent = idx === currentStep;

          return (
            <div
              key={step.title}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 border ${
                isCurrent
                  ? 'bg-brand-500/10 border-brand-500/40 text-white shadow-sm'
                  : isDone
                  ? 'bg-slate-950/40 border-slate-800/40 text-slate-400'
                  : 'opacity-40 border-transparent text-slate-500'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              ) : (
                <Icon className={`w-5 h-5 shrink-0 ${isCurrent ? 'text-brand-400 animate-bounce' : 'text-slate-500'}`} />
              )}
              <span className="text-xs font-semibold">{step.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
