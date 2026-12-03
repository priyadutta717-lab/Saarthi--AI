import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import {
  Footprints,
  Moon,
  Sparkles,
  Smile,
  TrendingUp,
  Heart,
  Lightbulb,
  Flame,
  Scale,
  ArrowRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';
import { WomanStretchingIllustration } from '../components/common/Illustrations';

export default function HealthInsightsPage() {
  const { metrics, burnoutData, healthDebt } = useApp();
  const { t, language } = useLanguage();

  const isHi = language === 'hi';

  const dayLabels = isHi
    ? { Mon: 'सोम', Tue: 'मंगल', Wed: 'बुध', Thu: 'गुरु', Fri: 'शुक्र', Sat: 'शनि', Sun: 'रवि' }
    : { Mon: 'Mon', Tue: 'Tue', Wed: 'Wed', Thu: 'Thu', Fri: 'Fri', Sat: 'Sat', Sun: 'Sun' };

  const localizedSteps = metrics.steps.history.map(d => ({
    ...d,
    dayLabel: dayLabels[d.day] || d.day
  }));

  const localizedSleep = metrics.sleep.history.map(d => ({
    ...d,
    dayLabel: dayLabels[d.day] || d.day
  }));

  return (
    <div className="space-y-7 max-w-6xl mx-auto">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight">
          {t('insightsTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-[#756D7A]">
          {t('insightsSubtitle')}
        </p>
      </div>

      {/* Top 4 Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Steps Today */}
        <div className="bg-white rounded-3xl p-5 border border-[#F3DDEB] shadow-soft flex flex-col justify-between space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
            <Footprints className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-[#756D7A] block">
              {isHi ? 'आज के कदम' : 'Steps Today'}
            </span>
            <p className="text-2xl sm:text-3xl font-black text-[#29213A] tracking-tight mt-0.5">
              {metrics.steps.today.toLocaleString()}
            </p>
            <span className="text-xs font-bold text-[#10B981] mt-1 block">
              {isHi ? 'लक्ष्य' : 'Goal'}: {metrics.steps.goal.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Card 2: Sleep */}
        <div className="bg-white rounded-3xl p-5 border border-[#F3DDEB] shadow-soft flex flex-col justify-between space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#F3E8FA] text-[#8B5CF6] flex items-center justify-center shrink-0">
            <Moon className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-[#756D7A] block">
              {isHi ? 'नींद और विश्राम' : 'Sleep'}
            </span>
            <p className="text-2xl sm:text-3xl font-black text-[#29213A] tracking-tight mt-0.5">
              {isHi ? '7 घंटे 15 मि.' : metrics.sleep.duration}
            </p>
            <span className="text-xs font-bold text-[#10B981] mt-1 block">
              {isHi ? 'संतोषजनक' : metrics.sleep.status}
            </span>
          </div>
        </div>

        {/* Card 3: Stress Level */}
        <div className="bg-white rounded-3xl p-5 border border-[#F3DDEB] shadow-soft flex flex-col justify-between space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#DCFCE7] text-[#10B981] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-[#756D7A] block">
              {isHi ? 'तनाव स्तर' : 'Stress Level'}
            </span>
            <p className="text-2xl sm:text-3xl font-black text-[#29213A] tracking-tight mt-0.5">
              {isHi ? 'कम' : metrics.stress.level}
            </p>
            <span className="text-xs font-bold text-[#D94693] mt-1 block">
              {isHi ? 'शांत और स्थिर' : metrics.stress.note}
            </span>
          </div>
        </div>

        {/* Card 4: Mood */}
        <div className="bg-white rounded-3xl p-5 border border-[#F3DDEB] shadow-soft flex flex-col justify-between space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#FFEDD5] text-[#EA580C] flex items-center justify-center shrink-0">
            <Smile className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-[#756D7A] block">
              {isHi ? 'मनोदशा (Mood)' : 'Mood'}
            </span>
            <p className="text-2xl sm:text-3xl font-black text-[#29213A] tracking-tight mt-0.5">
              {isHi ? 'प्रसन्न 🌸' : metrics.mood.current}
            </p>
            <span className="text-xs font-bold text-[#D94693] mt-1 block">
              {isHi ? 'सकारात्मक ऊर्जा' : metrics.mood.note}
            </span>
          </div>
        </div>
      </div>

      {/* AI Behavioral Analytics: Caregiver Burnout & Health Debt */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* CBI Card */}
        <div className="bg-white rounded-3xl p-6 border border-[#F3DDEB] shadow-soft flex flex-col justify-between space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-200">
                <Flame className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider">
                  {isHi ? 'केयरगिवर बर्नआउट इंडेक्स' : 'Caregiver Burnout Index'}
                </span>
                <h3 className="text-xl font-extrabold text-[#29213A]">
                  {burnoutData?.score || 43} <span className="text-xs font-semibold text-[#756D7A]">/ 100</span>
                </h3>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800">
              {burnoutData?.level || 'Moderate'} Risk
            </span>
          </div>

          <p className="text-xs text-[#544B5B] leading-relaxed">
            {burnoutData?.explanation || 'Calculated from sleep deficit, caregiving workload, and daily physical pacing.'}
          </p>

          <div className="pt-2 border-t border-[#F7E7F0] flex justify-end">
            <Link
              to="/burnout"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D94693] hover:text-[#BF2676] transition-colors"
            >
              <span>{isHi ? 'विस्तृत बर्नआउट विश्लेषण देखें' : 'View Full CBI Breakdown'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Health Debt Card */}
        <div className="bg-white rounded-3xl p-6 border border-[#F3DDEB] shadow-soft flex flex-col justify-between space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 border border-teal-200">
                <Scale className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wider">
                  {isHi ? 'हेल्थ डेब्ट ट्रैकर' : 'Health Debt Tracker'}
                </span>
                <h3 className="text-xl font-extrabold text-[#29213A]">
                  {healthDebt?.currentDebtPercent || 44}% <span className="text-xs font-semibold text-[#756D7A]">{isHi ? 'बकाया' : 'balance'}</span>
                </h3>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
              {healthDebt?.changePercent || -8}% {isHi ? 'इस सप्ताह' : 'this week'}
            </span>
          </div>

          <p className="text-xs text-[#544B5B] leading-relaxed">
            {healthDebt?.message || 'Identifies neglected self-care habits. Completing micro-actions pays down your debt balance.'}
          </p>

          <div className="pt-2 border-t border-[#F7E7F0] flex justify-end">
            <Link
              to="/health-debt"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D94693] hover:text-[#BF2676] transition-colors"
            >
              <span>{isHi ? 'हेल्थ डेब्ट टास्क पूरे करें' : 'Pay Down Health Debt'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Section: Health Trends */}
      <div className="space-y-4 pt-1">
        <h3 className="text-lg font-extrabold text-[#29213A] tracking-tight">
          {isHi ? 'साप्ताहिक स्वास्थ्य रुझान' : 'Health Trends'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {/* Card 1: Steps Bar Chart */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-5 sm:p-6 border border-[#F3DDEB] shadow-soft space-y-3 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-sm text-[#29213A]">
                {isHi ? 'दैनिक कदम' : 'Steps'}
              </h4>
              <span className="text-[11px] font-bold text-[#756D7A]">
                {isHi ? 'साप्ताहिक' : 'Weekly'}
              </span>
            </div>

            <div className="h-44 w-full -mx-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={localizedSteps} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                  <XAxis dataKey="dayLabel" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8A7E91' }} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-[#29213A] text-white text-[11px] p-2 rounded-xl shadow-lg">
                            <p className="font-bold">{payload[0].payload.dayLabel}</p>
                            <p>{payload[0].value.toLocaleString()} {isHi ? 'कदम' : 'steps'}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="value" fill="#E9D9F4" hoverFill="#D94693" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Card 2: Sleep Line Chart */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-5 sm:p-6 border border-[#F3DDEB] shadow-soft space-y-3 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-sm text-[#29213A]">
                {isHi ? 'नींद के घंटे' : 'Sleep'}
              </h4>
              <span className="text-[11px] font-bold text-[#756D7A]">
                {isHi ? 'साप्ताहिक' : 'Weekly'}
              </span>
            </div>

            <div className="h-44 w-full -mx-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={localizedSleep} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                  <XAxis dataKey="dayLabel" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8A7E91' }} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-[#29213A] text-white text-[11px] p-2 rounded-xl shadow-lg">
                            <p className="font-bold">{payload[0].payload.dayLabel}</p>
                            <p>{payload[0].value} {isHi ? 'घंटे' : 'hours'}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#8B5CF6"
                    strokeWidth={2.5}
                    dot={{ fill: '#8B5CF6', r: 3.5 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Card 3: Wellness Tip with Woman Stretching */}
          <div className="lg:col-span-4 rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-[#FFF5F7] via-[#FFF0F4] to-[#FCEBF4] border border-[#F3DDEB] shadow-soft flex flex-col justify-between space-y-3">
            <div>
              <span className="text-xs font-bold text-[#D94693] flex items-center gap-1.5 uppercase tracking-wide">
                <Lightbulb className="w-3.5 h-3.5" />
                {isHi ? 'दैनिक स्वास्थ्य सुझाव' : 'Wellness Tip'}
              </span>
              <p className="text-xs sm:text-sm text-[#29213A] font-medium leading-relaxed mt-2">
                {isHi
                  ? 'हर 2 घंटे में 5 मिनट का हल्का स्ट्रेच ब्रेक लें। यह कमर दर्द कम करता है और रक्त संचार सुधारता है।'
                  : 'Try a 5-minute stretch break every 2 hours. It helps with back pain and improves circulation.'}
              </p>
            </div>

            <div className="flex justify-end pt-1">
              <WomanStretchingIllustration className="w-24 h-24" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
