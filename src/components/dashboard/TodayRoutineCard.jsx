import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Clock, CheckCircle2, Circle, ArrowUpRight, Plus } from 'lucide-react';

export default function TodayRoutineCard() {
  const { routineTimeline, toggleRoutineCompleted } = useApp();

  const completedCount = routineTimeline.filter(item => item.completed).length;

  return (
    <div className="saarthi-card p-5 sm:p-6 flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-200/50 dark:border-emerald-800/50">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                Today's Routine
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Self-care & caregiving schedule
              </p>
            </div>
          </div>

          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {completedCount} of {routineTimeline.length} done
          </span>
        </div>

        {/* Timeline items */}
        <div className="my-4 space-y-2.5">
          {routineTimeline.slice(0, 5).map((item) => (
            <div
              key={item.id}
              onClick={() => toggleRoutineCompleted(item.id)}
              className={`group flex items-start gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                item.completed
                  ? 'bg-slate-50/70 dark:bg-slate-800/20 border-slate-200/50 dark:border-slate-800/50 opacity-75'
                  : 'bg-white dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700/60 hover:border-saarthi-mint-400'
              }`}
            >
              <button
                type="button"
                className="mt-0.5 text-slate-400 group-hover:text-saarthi-mint-600 dark:group-hover:text-saarthi-mint-400 transition-colors shrink-0"
              >
                {item.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-100 dark:fill-emerald-950" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600" />
                )}
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className={`text-xs font-bold ${
                    item.completed
                      ? 'line-through text-slate-400 dark:text-slate-500'
                      : 'text-slate-800 dark:text-slate-200'
                  }`}>
                    {item.title}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500 shrink-0">
                    {item.time}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <span className="text-[11px] text-slate-400">Tap item to check off</span>
        <Link
          to="/routine"
          className="text-xs font-semibold text-saarthi-blue-600 dark:text-saarthi-mint-400 hover:underline flex items-center gap-1"
        >
          <span>Full Routine Schedule</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
