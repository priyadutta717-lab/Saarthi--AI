import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import {
  HeartPulse,
  Moon,
  Footprints,
  Pill,
  Activity,
  Heart,
  Scale,
  TrendingUp,
  TrendingDown,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Download
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';

export default function HealthPage() {
  const { sleepData, activityData, medications, burnoutData, healthDebt, showToast } = useApp();
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = ['Overview', 'Sleep', 'Activity', 'Medication', 'Lifestyle'];

  // Heart & vitals mock data
  const vitalsMock = {
    restingHeartRate: '68 bpm',
    hrv: '54 ms',
    bloodPressure: '118/76 mmHg',
    oxygenSaturation: '99%',
    stressIndex: '34 (Low)',
    weightKg: '58.4 kg',
  };

  const hrTrend = [
    { time: '6 AM', hr: 62 },
    { time: '9 AM', hr: 74 },
    { time: '12 PM', hr: 78 },
    { time: '3 PM', hr: 72 },
    { time: '6 PM', hr: 82 },
    { time: '9 PM', hr: 68 },
    { time: '12 AM', hr: 60 },
  ];

  const adherenceWeekly = [
    { day: 'Mon', taken: 3, scheduled: 3 },
    { day: 'Tue', taken: 3, scheduled: 3 },
    { day: 'Wed', taken: 2, scheduled: 3 },
    { day: 'Thu', taken: 3, scheduled: 3 },
    { day: 'Fri', taken: 3, scheduled: 3 },
    { day: 'Sat', taken: 2, scheduled: 3 },
    { day: 'Sun', taken: 2, scheduled: 2 },
  ];

  const lifestyleCorrelation = [
    { day: 'Mon', sleep: 6.2, steps: 5.2, stress: 45 },
    { day: 'Tue', sleep: 6.5, steps: 5.9, stress: 42 },
    { day: 'Wed', sleep: 5.8, steps: 4.8, stress: 56 },
    { day: 'Thu', sleep: 6.8, steps: 6.1, stress: 38 },
    { day: 'Fri', sleep: 7.0, steps: 6.3, stress: 36 },
    { day: 'Sat', sleep: 7.8, steps: 6.7, stress: 28 },
    { day: 'Sun', sleep: 7.2, steps: 6.4, stress: 30 },
  ];

  const handleExportSummary = () => {
    showToast("Prepared Doctor Visit Lifestyle Summary report! Ready to share.", "success");
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            My Health & Vitality
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Holistic lifestyle metrics, cardiovascular wellness indicators, and medication adherence
          </p>
        </div>

        <button
          onClick={handleExportSummary}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold shadow-soft hover:bg-slate-50 transition-colors shrink-0"
        >
          <Download className="w-4 h-4 text-saarthi-blue-600 dark:text-saarthi-mint-400" />
          <span>Export Summary for Doctor</span>
        </button>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === tab
                ? 'bg-white dark:bg-slate-900 text-saarthi-blue-700 dark:text-saarthi-mint-300 shadow-soft'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'Overview' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Key Vitals Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            <div className="saarthi-card p-4">
              <span className="text-[10px] font-semibold text-slate-400 block">Resting HR</span>
              <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{vitalsMock.restingHeartRate}</p>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Optimal zone</span>
            </div>

            <div className="saarthi-card p-4">
              <span className="text-[10px] font-semibold text-slate-400 block">Heart Rate Var (HRV)</span>
              <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{vitalsMock.hrv}</p>
              <span className="text-[10px] text-saarthi-blue-500 font-medium">+4ms recovery</span>
            </div>

            <div className="saarthi-card p-4">
              <span className="text-[10px] font-semibold text-slate-400 block">Blood Pressure</span>
              <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{vitalsMock.bloodPressure}</p>
              <span className="text-[10px] text-emerald-600 font-medium">Healthy</span>
            </div>

            <div className="saarthi-card p-4">
              <span className="text-[10px] font-semibold text-slate-400 block">Blood Oxygen</span>
              <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{vitalsMock.oxygenSaturation}</p>
              <span className="text-[10px] text-emerald-600 font-medium">Excellent</span>
            </div>

            <div className="saarthi-card p-4">
              <span className="text-[10px] font-semibold text-slate-400 block">Stress Indicator</span>
              <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{vitalsMock.stressIndex}</p>
              <span className="text-[10px] text-emerald-600 font-medium">Stable balance</span>
            </div>

            <div className="saarthi-card p-4">
              <span className="text-[10px] font-semibold text-slate-400 block">Current Weight</span>
              <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{vitalsMock.weightKg}</p>
              <span className="text-[10px] text-slate-400 font-medium">BMI 21.8</span>
            </div>
          </div>

          {/* Heart Rate 24h Rhythm Chart */}
          <div className="saarthi-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Intraday Heart Rate Pattern
                </h3>
              </div>
              <span className="text-xs text-slate-400">Mock wearable sensor feed</span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hrTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="hrGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#F43F5E" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 11, fill: '#94A3B8' }} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-slate-900 text-white text-xs p-2.5 rounded-xl shadow-lg">
                            <p className="font-bold">{payload[0].payload.time}</p>
                            <p className="text-rose-400">{payload[0].value} BPM</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area type="monotone" dataKey="hr" stroke="#F43F5E" strokeWidth={2.5} fill="url(#hrGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SLEEP */}
      {activeTab === 'Sleep' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="saarthi-card p-6 space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Moon className="w-5 h-5 text-indigo-500" />
                Sleep Architecture
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Total Duration</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{sleepData.durationToday}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Deep Restorative Sleep</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{sleepData.deepSleep}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">REM Dreaming Sleep</span>
                  <span className="font-bold text-purple-600 dark:text-purple-400">{sleepData.remSleep}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Bedtime</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{sleepData.bedtime}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Wake time</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{sleepData.wakeTime}</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 saarthi-card p-6 space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Weekly Sleep Duration & Quality Score
              </h3>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sleepData.weeklyHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                    <YAxis domain={[0, 9]} tick={{ fontSize: 11, fill: '#94A3B8' }} />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-slate-900 text-white text-xs p-2.5 rounded-xl shadow-lg">
                              <p className="font-bold">{payload[0].payload.day}</p>
                              <p>{payload[0].value} hours of sleep</p>
                              <p className="text-emerald-400">Quality: {payload[0].payload.quality}/100</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="hours" fill="#6366F1" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ACTIVITY */}
      {activeTab === 'Activity' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="saarthi-card p-6 space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Footprints className="w-5 h-5 text-saarthi-blue-500" />
                Mobility Metrics
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Steps Today</span>
                  <span className="font-bold text-slate-900 dark:text-white">{activityData.stepsToday.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Distance</span>
                  <span className="font-bold text-slate-900 dark:text-white">{activityData.distanceKm} km</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Active Minutes</span>
                  <span className="font-bold text-saarthi-blue-600">{activityData.activeMinutes} mins</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Estimated Caloric Burn</span>
                  <span className="font-bold text-amber-500">{activityData.caloriesBurned} kcal</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 saarthi-card p-6 space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Daily Steps vs Target Goal (9,000)
              </h3>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activityData.weeklySteps} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} />
                    <Tooltip />
                    <Bar dataKey="steps" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: MEDICATION */}
      {activeTab === 'Medication' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="saarthi-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Pill className="w-5 h-5 text-purple-500" />
                Weekly Medication Adherence Trend (86%)
              </h3>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                18 of 21 Doses Taken
              </span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={adherenceWeekly} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                  <YAxis domain={[0, 4]} tick={{ fontSize: 11, fill: '#94A3B8' }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="taken" fill="#10B981" name="Taken on time" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="scheduled" fill="#E2E8F0" name="Scheduled" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: LIFESTYLE CORRELATION */}
      {activeTab === 'Lifestyle' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="saarthi-card p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-saarthi-mint-600" />
              Sleep vs Daily Stress Correlation
            </h3>
            <p className="text-xs text-slate-500">
              Notice how nights with 7+ hours of sleep correlate with lower perceived caregiving stress.
            </p>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lifestyleCorrelation} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                  <Tooltip />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="sleep" stroke="#6366F1" strokeWidth={3} name="Sleep (Hours)" />
                  <Line yAxisId="right" type="monotone" dataKey="stress" stroke="#F43F5E" strokeWidth={3} name="Stress Index" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Non-Diagnostic Disclaimer */}
      <DisclaimerBanner />
    </div>
  );
}
