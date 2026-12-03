import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import {
  Flame,
  Shield,
  TrendingDown,
  Sparkles,
  Info,
  Clock,
  Moon,
  Footprints,
  Users,
  CheckCircle2,
  Calendar,
  AlertTriangle,
  Lightbulb
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

export default function BurnoutPage() {
  const { burnoutData, showToast } = useApp();
  const { score, maxScore, level, riskCategory, change, explanation, factorBreakdown, trend7Days, trend30Days, personalizedSuggestions } = burnoutData;

  const [trendView, setTrendView] = useState('7days'); // '7days' | '30days'

  // Radial calculation
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / maxScore) * circumference;

  const handleApplySuggestion = (suggestionTitle) => {
    showToast(`Added action to today's plan: "${suggestionTitle}"`, "success");
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 text-xs font-semibold">
          <Flame className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
          <span>Behavioral Wellness Metric</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Caregiver Burnout Index
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          An indicative wellness measure based on lifestyle and routine patterns.
        </p>
      </div>

      {/* Main Top Section: Gauge & AI Diagnostic Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Large Circular Gauge Card */}
        <div className="lg:col-span-5 saarthi-card p-6 sm:p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="relative w-48 h-48 flex items-center justify-center my-3">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="stroke-slate-100 dark:stroke-slate-800"
                strokeWidth="14"
                fill="transparent"
              />
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="stroke-amber-500 dark:stroke-amber-400 transition-all duration-1000 ease-out"
                strokeWidth="14"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>

            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                {score}
              </span>
              <span className="text-xs font-semibold text-slate-400 mt-1">
                out of {maxScore}
              </span>
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mt-1 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800">
                {level}
              </span>
            </div>
          </div>

          <div className="mt-2 space-y-1">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Classification: {riskCategory}
            </p>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
              Improved by {Math.abs(change)} points compared to last week
            </p>
          </div>

          <div className="mt-6 w-full pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span>Low Risk (0-30)</span>
            <span className="font-bold text-amber-500">Moderate (31-60)</span>
            <span>Elevated (61-100)</span>
          </div>
        </div>

        {/* AI Explanation & Factor Breakdown */}
        <div className="lg:col-span-7 saarthi-card p-6 sm:p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            {/* AI Explanation Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50/70 to-orange-50/40 dark:from-amber-950/30 dark:to-orange-950/20 border border-amber-200/60 dark:border-amber-900/40 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
                <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>AI Algorithmic Diagnosis</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                “{explanation}”
              </p>
            </div>

            {/* Factor Breakdown Bars */}
            <div className="space-y-3 pt-1">
              <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">
                Factor Contribution Breakdown
              </h3>

              {factorBreakdown.map((factor) => (
                <div key={factor.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {factor.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-400 font-medium">
                        {factor.status}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {factor.score}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${factor.score}%`, backgroundColor: factor.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-snug">
            *Scores above 60 indicate accumulated strain that warrants proactive chore delegation and mandatory daily micro-breaks.
          </p>
        </div>
      </div>

      {/* Historical Trend Chart (7-day vs 30-day) */}
      <div className="saarthi-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Burnout Score Trajectory
            </h3>
            <p className="text-xs text-slate-500">
              Visualizing how your lifestyle patterns correlate with daily balance
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 self-start sm:self-auto text-xs font-semibold">
            <button
              onClick={() => setTrendView('7days')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                trendView === '7days'
                  ? 'bg-white dark:bg-slate-900 text-saarthi-blue-700 dark:text-saarthi-mint-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Last 7 Days
            </button>
            <button
              onClick={() => setTrendView('30days')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                trendView === '30days'
                  ? 'bg-white dark:bg-slate-900 text-saarthi-blue-700 dark:text-saarthi-mint-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Last 4 Weeks
            </button>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={trendView === '7days' ? trend7Days : trend30Days}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="burnoutGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey={trendView === '7days' ? 'day' : 'week'} tick={{ fontSize: 11, fill: '#94A3B8' }} />
              <YAxis domain={[30, 60]} tick={{ fontSize: 11, fill: '#94A3B8' }} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-slate-900 text-white text-xs p-2.5 rounded-xl shadow-lg">
                        <p className="font-bold">{payload[0].payload.day || payload[0].payload.week}</p>
                        <p className="text-amber-400">Burnout Index: {payload[0].value} / 100</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area type="monotone" dataKey="score" stroke="#F59E0B" strokeWidth={2.5} fill="url(#burnoutGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Personalized Actionable Suggestions */}
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            Personalized Recovery Suggestions
          </h3>
          <p className="text-xs text-slate-500">
            Micro-interventions tailored to lower your burnout score within 48 hours
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(personalizedSuggestions || []).map((sug) => (
            <div
              key={sug.id}
              className="saarthi-card p-5 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-saarthi-mint-50 dark:bg-teal-950 text-saarthi-mint-700 dark:text-saarthi-mint-300">
                    {sug.actionType} Action
                  </span>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {sug.impact}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white pt-1">
                  {sug.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {sug.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  onClick={() => handleApplySuggestion(sug.title)}
                  className="px-3.5 py-1.5 rounded-xl bg-saarthi-blue-50 dark:bg-saarthi-blue-950 hover:bg-saarthi-blue-100 text-saarthi-blue-700 dark:text-saarthi-blue-300 font-semibold text-xs transition-colors flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Adopt Recommendation</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mandatory Non-Diagnostic Disclaimer */}
      <DisclaimerBanner />
    </div>
  );
}
