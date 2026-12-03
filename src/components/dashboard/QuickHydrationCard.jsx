import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Droplet, Plus, Smile, Meh, Frown, Sparkles, Check } from 'lucide-react';

export default function QuickHydrationCard() {
  const { waterGlasses, addWaterGlass, showToast } = useApp();
  const [selectedMood, setSelectedMood] = useState('calm');

  const moods = [
    { id: 'energized', label: 'Energized', icon: '⚡', color: 'hover:border-amber-400' },
    { id: 'calm', label: 'Balanced', icon: '🌿', color: 'hover:border-emerald-400' },
    { id: 'busy', label: 'Busy', icon: '⏳', color: 'hover:border-blue-400' },
    { id: 'overwhelmed', label: 'Overwhelmed', icon: '🌧️', color: 'hover:border-rose-400' },
  ];

  const handleMoodSelect = (moodId, label) => {
    setSelectedMood(moodId);
    if (moodId === 'overwhelmed') {
      showToast("Feeling overwhelmed is normal for caregivers. Take 3 deep breaths. Saarthi is here.", "info", 5000);
    } else {
      showToast(`Mood logged: ${label}. Saarthi adapts suggestions to your energy.`, "success");
    }
  };

  return (
    <div className="saarthi-card p-5 sm:p-6 flex flex-col justify-between">
      <div>
        {/* Top: Hydration */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center border border-cyan-200/50 dark:border-cyan-800/50">
              <Droplet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                Hydration & Energy Check-in
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Caregiver vitality markers
              </p>
            </div>
          </div>

          <button
            onClick={addWaterGlass}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold shadow-soft transition-transform active:scale-95"
            title="Log one glass of water"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log +1 Glass</span>
          </button>
        </div>

        {/* Water Glasses visual dots */}
        <div className="my-4">
          <div className="flex items-baseline justify-between text-xs mb-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Water Intake: <strong className="text-cyan-600 dark:text-cyan-400">{waterGlasses} of 8 glasses</strong> ({waterGlasses * 250} ml)
            </span>
            <span className="text-slate-400 text-[11px]">
              {Math.round((waterGlasses / 8) * 100)}%
            </span>
          </div>

          <div className="grid grid-cols-8 gap-1.5">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className={`h-7 rounded-lg flex items-center justify-center transition-all ${
                  i < waterGlasses
                    ? 'bg-cyan-500 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600'
                }`}
              >
                <Droplet className={`w-3.5 h-3.5 ${i < waterGlasses ? 'fill-white' : ''}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Mid-day Mood Check-in */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            How is your caregiving stress feeling right now?
          </p>

          <div className="grid grid-cols-4 gap-2">
            {moods.map((m) => {
              const isSelected = selectedMood === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => handleMoodSelect(m.id, m.label)}
                  className={`p-2 rounded-xl text-center border transition-all text-xs flex flex-col items-center gap-1 ${
                    isSelected
                      ? 'bg-saarthi-blue-50 dark:bg-saarthi-blue-950/60 border-saarthi-blue-400 dark:border-saarthi-blue-600 text-saarthi-blue-700 dark:text-saarthi-blue-300 font-bold'
                      : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-base">{m.icon}</span>
                  <span className="text-[10px] leading-tight truncate">{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
