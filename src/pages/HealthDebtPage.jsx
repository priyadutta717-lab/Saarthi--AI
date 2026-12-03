import React from 'react';
import { useApp } from '../context/AppContext';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import {
  Scale,
  TrendingDown,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Sparkles,
  Info,
  Calendar,
  Pill,
  Moon,
  Footprints,
  Stethoscope,
  Droplet
} from 'lucide-react';

export default function HealthDebtPage() {
  const { healthDebt, toggleHealthDebtTask } = useApp();
  const { currentDebtPercent, previousWeekPercent, changePercent, breakdown, actionPlan, message } = healthDebt;

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Medication':
        return <Pill className="w-4 h-4 text-rose-500" />;
      case 'Sleep':
        return <Moon className="w-4 h-4 text-amber-500" />;
      case 'Activity':
        return <Footprints className="w-4 h-4 text-blue-500" />;
      case 'Checkup':
        return <Stethoscope className="w-4 h-4 text-purple-500" />;
      default:
        return <Droplet className="w-4 h-4 text-cyan-500" />;
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-950/80 text-saarthi-mint-800 dark:text-saarthi-mint-300 text-xs font-semibold">
          <Scale className="w-3.5 h-3.5 text-saarthi-mint-600" />
          <span>Preventive Health Deficit Metric</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Health Debt Tracker
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Small neglected habits can accumulate over time. Let's systematically pay down your debt.
        </p>
      </div>

      {/* Main Top Overview: Big Meter Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 saarthi-card p-6 sm:p-8 space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Current Health Debt Balance
              </span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                <TrendingDown className="w-3.5 h-3.5" />
                <span>{changePercent}% from last week</span>
              </span>
            </div>

            <div className="my-6">
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-black text-slate-900 dark:text-white">
                  {currentDebtPercent}%
                </span>
                <div className="text-xs text-slate-400">
                  <span>Down from </span>
                  <strong className="text-slate-700 dark:text-slate-200">{previousWeekPercent}%</strong>
                  <span> last week</span>
                </div>
              </div>

              {/* Stacked Colorful Category Debt Bar */}
              <div className="w-full h-4 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex my-4 shadow-inner">
                {breakdown.map((item, idx) => (
                  <div
                    key={idx}
                    className="h-full transition-all duration-500 first:rounded-l-full last:rounded-r-full"
                    style={{
                      width: `${(item.debtPercent / Math.max(1, currentDebtPercent)) * 100}%`,
                      backgroundColor: item.color
                    }}
                    title={`${item.category}: ${item.debtPercent}%`}
                  />
                ))}
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                {message}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-saarthi-mint-50/60 dark:bg-teal-950/30 border border-saarthi-mint-200/60 dark:border-teal-900/40 text-xs text-saarthi-mint-900 dark:text-saarthi-mint-200 space-y-1">
            <span className="font-bold flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-saarthi-mint-600" />
              How Health Debt Works
            </span>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
              When caregivers repeatedly skip meals, defer annual screenings, or sleep under 6 hours, the body incurs physical "debt." Checking off action items pays this balance down in real time.
            </p>
          </div>
        </div>

        {/* Category Breakdown Cards */}
        <div className="lg:col-span-6 saarthi-card p-6 sm:p-8 space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            Category Breakdown of Current Debt
          </h3>

          <div className="space-y-3">
            {breakdown.map((item) => (
              <div
                key={item.category}
                className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {item.category}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {item.note}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {item.debtPercent}%
                  </span>
                  <span className="block text-[10px] text-slate-400 font-medium">
                    {item.impact} impact
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive "Reduce Health Debt" Action Plan */}
      <div className="saarthi-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              “Reduce Health Debt” Action Plan
            </h3>
            <p className="text-xs text-slate-500">
              Check off tasks as you complete them today to immediately reduce your debt percentage:
            </p>
          </div>

          <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 self-start sm:self-auto">
            {actionPlan.filter(a => a.completed).length} of {actionPlan.length} actions completed
          </span>
        </div>

        <div className="space-y-3">
          {actionPlan.map((action) => (
            <div
              key={action.id}
              onClick={() => toggleHealthDebtTask(action.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 group ${
                action.completed
                  ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/40'
                  : 'bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-saarthi-mint-400 hover:shadow-xs'
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="text-slate-300 dark:text-slate-600 group-hover:text-emerald-500 transition-colors shrink-0"
                >
                  {action.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-100 dark:fill-emerald-950" />
                  ) : (
                    <Circle className="w-5 h-5" />
                  )}
                </button>

                <div>
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(action.category)}
                    <span className={`text-xs sm:text-sm font-bold ${
                      action.completed
                        ? 'line-through text-slate-400 dark:text-slate-500'
                        : 'text-slate-900 dark:text-white'
                    }`}>
                      {action.text}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    Category: {action.category}
                  </span>
                </div>
              </div>

              <span className={`text-xs font-bold px-2.5 py-1 rounded-xl shrink-0 ${
                action.completed
                  ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300'
                  : 'bg-saarthi-blue-50 dark:bg-saarthi-blue-950 text-saarthi-blue-700 dark:text-saarthi-blue-300'
              }`}>
                {action.impact}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Non-Diagnostic Disclaimer */}
      <DisclaimerBanner />
    </div>
  );
}
