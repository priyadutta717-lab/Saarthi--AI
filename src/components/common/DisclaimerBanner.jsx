import React from 'react';
import { ShieldCheck, Info } from 'lucide-react';

export default function DisclaimerBanner({ compact = false, className = '' }) {
  if (compact) {
    return (
      <div className={`flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 py-1.5 px-3 rounded-lg bg-slate-100/70 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800/50 ${className}`}>
        <Info className="w-3.5 h-3.5 text-saarthi-mint-600 shrink-0" />
        <span>
          <strong className="font-semibold text-slate-700 dark:text-slate-300">Preventive Wellness Notice:</strong> Saarthi provides indicative lifestyle insights, not medical diagnoses or treatment advice.
        </span>
      </div>
    );
  }

  return (
    <div className={`p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 flex items-start gap-3.5 text-xs text-slate-600 dark:text-slate-400 ${className}`}>
      <div className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-saarthi-mint-600 dark:text-saarthi-mint-400 flex items-center justify-center shrink-0 border border-teal-200/50 dark:border-teal-800/50">
        <ShieldCheck className="w-4 h-4" />
      </div>
      <div className="space-y-1">
        <p className="font-semibold text-slate-800 dark:text-slate-200 text-xs">
          Healthcare & Clinical Disclaimer
        </p>
        <p className="leading-relaxed">
          Saarthi is an AI-powered caregiver companion engineered for preventive wellness support, routine balance, and habit tracking. The Caregiver Burnout Index and Health Debt metrics represent subjective and behavioral wellness indicators, not clinical or psychiatric diagnoses. Always consult a qualified medical professional for health conditions.
        </p>
      </div>
    </div>
  );
}
