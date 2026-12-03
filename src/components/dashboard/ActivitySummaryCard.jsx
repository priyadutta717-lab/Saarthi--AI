import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Footprints, Flame, Clock, ArrowUpRight } from 'lucide-react';

export default function ActivitySummaryCard() {
  const { activityData } = useApp();
  const { stepsToday, dailyGoal, percentAchieved, caloriesBurned, activeMinutes, distanceKm } = activityData;

  return (
    <div className="saarthi-card p-5 sm:p-6 flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-saarthi-blue-600 dark:text-saarthi-blue-400 flex items-center justify-center border border-blue-200/50 dark:border-blue-800/50">
              <Footprints className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                Physical Activity
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Movement & stamina
              </p>
            </div>
          </div>

          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
            {percentAchieved}% of goal
          </span>
        </div>

        {/* Big Step Counter */}
        <div className="my-5">
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {stepsToday.toLocaleString()}
            </span>
            <span className="text-xs text-slate-400">
              Goal: {dailyGoal.toLocaleString()} steps
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-saarthi-blue-500 to-saarthi-mint-500 transition-all duration-700"
              style={{ width: `${percentAchieved}%` }}
            />
          </div>
        </div>

        {/* Sub-metrics */}
        <div className="grid grid-cols-3 gap-2 text-center pt-1">
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800/50">
            <Flame className="w-4 h-4 text-amber-500 mx-auto mb-1" />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
              {caloriesBurned}
            </span>
            <span className="text-[10px] text-slate-400">kcal burned</span>
          </div>

          <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800/50">
            <Clock className="w-4 h-4 text-saarthi-mint-500 mx-auto mb-1" />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
              {activeMinutes}m
            </span>
            <span className="text-[10px] text-slate-400">active time</span>
          </div>

          <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800/50">
            <Footprints className="w-4 h-4 text-indigo-500 mx-auto mb-1" />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
              {distanceKm}
            </span>
            <span className="text-[10px] text-slate-400">distance km</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <span className="text-[11px] text-slate-400">2,580 steps to goal</span>
        <Link
          to="/health"
          className="text-xs font-semibold text-saarthi-blue-600 dark:text-saarthi-mint-400 hover:underline flex items-center gap-1"
        >
          <span>Activity Trends</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
