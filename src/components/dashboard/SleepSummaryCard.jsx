import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Moon, TrendingUp, ArrowUpRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';

export default function SleepSummaryCard() {
  const { sleepData } = useApp();
  const { durationToday, changeText, qualityScore, deepSleep, remSleep, weeklyHistory } = sleepData;

  return (
    <div className="saarthi-card p-5 sm:p-6 flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-200/50 dark:border-indigo-800/50">
              <Moon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                Sleep Recovery
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Nightly restoration
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+8%</span>
          </div>
        </div>

        {/* Metrics */}
        <div className="my-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {durationToday}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              (Score: {qualityScore}/100)
            </span>
          </div>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1">
            {changeText}
          </p>
        </div>

        {/* Mini Recharts Area Chart */}
        <div className="h-28 w-full -mx-2 my-1">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyHistory} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="sleepGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-slate-900 text-white text-[11px] p-2 rounded-lg shadow-lg">
                        <p className="font-bold">{payload[0].payload.day}</p>
                        <p>{payload[0].value} hours</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="hours"
                stroke="#6366F1"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#sleepGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Sleep Stage Chips */}
        <div className="grid grid-cols-2 gap-2 text-xs pt-1">
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800/50">
            <span className="text-[10px] text-slate-400 block font-medium">Deep Sleep</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">{deepSleep}</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800/50">
            <span className="text-[10px] text-slate-400 block font-medium">REM Sleep</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">{remSleep}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <span className="text-[11px] text-slate-400">Target: 7.5 hrs/night</span>
        <Link
          to="/health"
          className="text-xs font-semibold text-saarthi-blue-600 dark:text-saarthi-mint-400 hover:underline flex items-center gap-1"
        >
          <span>Sleep Analytics</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
