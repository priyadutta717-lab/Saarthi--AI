import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Flame, ArrowUpRight, Info, ShieldCheck } from 'lucide-react';

export default function BurnoutRadialCard() {
  const { burnoutData } = useApp();
  const { score, maxScore, level, factorBreakdown } = burnoutData;

  // Circular gauge calculations
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / maxScore) * circumference;

  return (
    <div className="saarthi-card p-5 sm:p-6 flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200/50 dark:border-amber-800/50">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                Caregiver Burnout Index
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Indicative wellness measure
              </p>
            </div>
          </div>

          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            {level}
          </span>
        </div>

        {/* Center Radial Progress */}
        <div className="my-6 flex flex-col sm:flex-row items-center justify-center gap-6">
          <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
              {/* Background circle track */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                className="stroke-slate-100 dark:stroke-slate-800"
                strokeWidth="10"
                fill="transparent"
              />
              {/* Animated Progress circle */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                className="stroke-amber-500 dark:stroke-amber-400 transition-all duration-1000 ease-out"
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white leading-none">
                {score}
              </span>
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mt-1">
                / {maxScore}
              </span>
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                {level}
              </span>
            </div>
          </div>

          {/* Factor Breakdown Bars */}
          <div className="flex-1 w-full space-y-2.5">
            {factorBreakdown.slice(0, 4).map((factor) => (
              <div key={factor.name} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-300 font-medium">
                    {factor.name}
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {factor.score}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${factor.score}%`, backgroundColor: factor.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer & Disclaimer */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-saarthi-mint-600" />
            Not a clinical diagnosis
          </span>
          <Link
            to="/burnout"
            className="text-xs font-semibold text-saarthi-blue-600 dark:text-saarthi-mint-400 hover:underline flex items-center gap-1"
          >
            <span>View detailed analysis</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
