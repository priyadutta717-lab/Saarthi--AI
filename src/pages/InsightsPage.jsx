import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import { api } from '../services/apiClient';
import {
  Lightbulb,
  Sparkles,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Flame,
  Moon,
  Footprints,
  Pill,
  Award,
  Activity,
  Cpu
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';

export default function InsightsPage() {
  const { insights, showToast } = useApp();
  const [anomalyData, setAnomalyData] = useState(null);
  const [loadingAnomalies, setLoadingAnomalies] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchAnomalies = async () => {
      setLoadingAnomalies(true);
      try {
        const res = await api.analytics.getAnomalies();
        if (isMounted && res) {
          setAnomalyData(res);
        }
      } catch (err) {
        console.info('[InsightsPage] Anomaly engine offline or cached:', err);
      } finally {
        if (isMounted) setLoadingAnomalies(false);
      }
    };
    fetchAnomalies();
    return () => { isMounted = false; };
  }, []);

  // Weekly comparison data
  const comparisonData = [
    { metric: 'Sleep Avg (h)', thisWeek: 7.2, lastWeek: 6.4 },
    { metric: 'Steps (k)', thisWeek: 6.4, lastWeek: 7.8 },
    { metric: 'Med Adherence (%)', thisWeek: 86, lastWeek: 75 },
    { metric: 'Burnout Score', thisWeek: 42, lastWeek: 47 },
  ];

  const handleAdoptSuggestion = (text) => {
    showToast(`Adopted insight: "${text}" into daily habit focus!`, "success");
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saarthi-blue-100 dark:bg-saarthi-blue-950/80 text-saarthi-blue-800 dark:text-saarthi-blue-300 text-xs font-semibold">
          <Lightbulb className="w-3.5 h-3.5 text-saarthi-blue-600" />
          <span>Continuous Pattern Recognition</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          AI Weekly Insights & Diagnostics
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Translating passive lifestyle tracking into clear, compassionate caregiver nudges
        </p>
      </div>

      {/* Featured Weekly Highlights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. This Week Summary */}
        <div className="saarthi-card p-6 border-l-4 border-l-saarthi-mint-500 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-saarthi-mint-600 dark:text-saarthi-mint-400">
              This Week In Summary
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              +12% Consistency
            </span>
          </div>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Sleep Consistency Improved by 12%
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Your nightly sleep latency narrowed. Going to bed within 25 minutes of your target bedtime for 4 nights directly stabilized your midday cognitive focus.
          </p>
        </div>

        {/* 2. Positive Habit */}
        <div className="saarthi-card p-6 border-l-4 border-l-saarthi-blue-500 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-saarthi-blue-600 dark:text-saarthi-blue-400">
              Positive Habit Identified
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              Peak Adherence
            </span>
          </div>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Medication Adherence Increased to 86%
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            You successfully marked 18 out of 21 scheduled doses on time this week. Morning adherence for Vitamin D3 reached 100%, lowering your health debt load.
          </p>
        </div>

        {/* 3. Attention Needed */}
        <div className="saarthi-card p-6 border-l-4 border-l-amber-500 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Attention Needed
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center gap-1">
              <TrendingDown className="w-3.5 h-3.5" />
              -18% Activity
            </span>
          </div>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Physical Activity Decreased Mid-Week
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            During heavy caregiving on Wednesday and Thursday, your average daily steps dropped from 7,800 to 4,800 steps. Prolonged static posture contributed to your shoulder stiffness.
          </p>
        </div>

        {/* 4. AI Suggestion */}
        <div className="saarthi-card p-6 border-l-4 border-l-purple-500 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                AI Personalized Suggestion
              </span>
              <span className="text-[10px] font-semibold text-slate-400">Actionable</span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              “Try a short evening walk 3 days this week.”
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Splitting your physical activity into 15 minutes before dinner will break continuous sitting cycles and encourage natural melatonin release.
            </p>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={() => handleAdoptSuggestion("Short evening walk 3 days this week")}
              className="px-3.5 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950 hover:bg-purple-100 text-purple-700 dark:text-purple-300 text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Add to Routine Plan</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scikit-Learn Isolation Forest & Baseline Anomaly Detection Card */}
      {anomalyData && (
        <div className="saarthi-card p-6 sm:p-8 space-y-5 border-l-4 border-l-saarthi-blue-500">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-saarthi-blue-50 dark:bg-saarthi-blue-950 text-saarthi-blue-600 flex items-center justify-center">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  Machine Learning Anomaly Detection
                </h3>
                <p className="text-[11px] text-slate-500">
                  Engine: Scikit-learn Isolation Forest & Moving Window Baselines
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                Method: {anomalyData.analysisMethod || 'IsolationForest'}
              </span>
              <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                anomalyData.anomaliesDetected
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300'
                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
              }`}>
                {anomalyData.anomaliesDetected ? `${anomalyData.anomalyCount} Deviation(s) Detected` : 'Normal Pacing'}
              </span>
            </div>
          </div>

          {/* Baseline Summary Pill Box */}
          {anomalyData.baselineSummary && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">7-Day Baseline Sleep</span>
                <strong className="text-slate-800 dark:text-slate-200 text-sm">
                  {anomalyData.baselineSummary.averageSleep}
                </strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">7-Day Baseline Steps</span>
                <strong className="text-slate-800 dark:text-slate-200 text-sm">
                  {anomalyData.baselineSummary.averageSteps?.toLocaleString()} steps/day
                </strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Data Points Evaluated</span>
                <strong className="text-slate-800 dark:text-slate-200 text-sm">
                  {anomalyData.baselineSummary.totalRecords} longitudinal logs
                </strong>
              </div>
            </div>
          )}

          {/* Anomalies List */}
          {anomalyData.anomalies && anomalyData.anomalies.length > 0 ? (
            <div className="space-y-3">
              {anomalyData.anomalies.map((anom, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-amber-900 dark:text-amber-200">
                    <span className="flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      {anom.metric}
                    </span>
                    <span className="text-[10px] uppercase px-2 py-0.5 rounded bg-amber-200/60 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 font-semibold">
                      {anom.severity}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    {anom.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-slate-500">
                    <span>Observed: <strong className="text-slate-700 dark:text-slate-300">{anom.current_value}</strong></span>
                    <span>Baseline: <strong className="text-slate-700 dark:text-slate-300">{anom.baseline_value}</strong></span>
                  </div>
                  {anom.suggestion && (
                    <p className="text-xs font-medium text-saarthi-blue-700 dark:text-saarthi-blue-300 pt-1">
                      💡 Recommended Action: {anom.suggestion}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-900/40 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <p className="text-xs text-emerald-900 dark:text-emerald-200">
                All longitudinal sleep and activity features remain within normal Gaussian bounds (±1.5σ). No anomalies detected today.
              </p>
            </div>
          )}

          {/* Unhealthy Patterns Identified */}
          {anomalyData.unhealthyPatterns && anomalyData.unhealthyPatterns.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Identified Repeated Behavioral Patterns
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {anomalyData.unhealthyPatterns.map((pat, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <strong className="text-slate-800 dark:text-slate-200">{pat.pattern}</strong>
                      <span className="text-[10px] text-slate-400">{pat.duration}</span>
                    </div>
                    <p className="text-[11px] text-slate-500">{pat.impact}</p>
                    <p className="text-[11px] text-saarthi-mint-700 dark:text-saarthi-mint-400 font-medium pt-1">
                      👉 {pat.recommendation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Week vs Previous Week Comparison Chart */}
      <div className="saarthi-card p-6 sm:p-8 space-y-4">
        <h3 className="font-bold text-base text-slate-900 dark:text-white">
          This Week vs Previous Week Performance
        </h3>
        <p className="text-xs text-slate-500">
          Comparative balance shifts across core wellness pillars
        </p>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="metric" tick={{ fontSize: 11, fill: '#94A3B8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="thisWeek" fill="#10B981" name="This Week" radius={[4, 4, 0, 0]} />
              <Bar dataKey="lastWeek" fill="#94A3B8" name="Previous Week" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Non-Diagnostic Disclaimer */}
      <DisclaimerBanner />
    </div>
  );
}
