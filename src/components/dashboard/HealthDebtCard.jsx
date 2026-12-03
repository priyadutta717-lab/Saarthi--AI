import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Scale, TrendingDown, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function HealthDebtCard() {
  const { healthDebt } = useApp();
  const { currentDebtPercent, previousWeekPercent, breakdown, message } = healthDebt;

  return (
    <div className="saarthi-card p-5 sm:p-6 flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-saarthi-mint-600 dark:text-saarthi-mint-400 flex items-center justify-center border border-teal-200/50 dark:border-teal-800/50">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                Health Debt Tracker
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Accumulated neglected self-care
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>-6% this week</span>
          </div>
        </div>

        {/* Score & Meter */}
        <div className="my-5">
          <div className="flex items-baseline justify-between mb-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {currentDebtPercent}%
              </span>
              <span className="text-xs text-slate-400">
                vs {previousWeekPercent}% prev week
              </span>
            </div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Improving
            </span>
          </div>

          {/* Progress Debt bar */}
          <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex">
            {breakdown.map((item, idx) => (
              <div
                key={idx}
                className="h-full transition-all duration-500 first:rounded-l-full last:rounded-r-full"
                style={{
                  width: `${(item.debtPercent / currentDebtPercent) * 100}%`,
                  backgroundColor: item.color
                }}
                title={`${item.category}: ${item.debtPercent}%`}
              />
            ))}
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed">
            {message}
          </p>
        </div>

        {/* Category Breakdown Chips */}
        <div className="grid grid-cols-2 gap-2 my-2">
          {breakdown.slice(0, 4).map((item, i) => (
            <div
              key={i}
              className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between"
            >
              <div className="flex items-center gap-1.5 truncate">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300 truncate">
                  {item.category}
                </span>
              </div>
              <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 ml-1">
                {item.debtPercent}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer link */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <span className="text-[11px] text-slate-400">
          Small habits reduce debt daily
        </span>
        <Link
          to="/health-debt"
          className="text-xs font-semibold text-saarthi-blue-600 dark:text-saarthi-mint-400 hover:underline flex items-center gap-1"
        >
          <span>Reduce Health Debt</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
