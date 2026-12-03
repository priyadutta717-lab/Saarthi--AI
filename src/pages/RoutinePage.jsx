import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Modal from '../components/common/Modal';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import {
  Clock,
  CheckCircle2,
  Circle,
  Plus,
  Moon,
  Footprints,
  Briefcase,
  Coffee,
  Utensils,
  Pill,
  Heart,
  TrendingUp,
  Calendar
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

export default function RoutinePage() {
  const { routineTimeline, toggleRoutineCompleted, addRoutineItem } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('04:00 PM');
  const [newCategory, setNewCategory] = useState('Self-Care');
  const [newDesc, setNewDesc] = useState('');

  const routineWeeklyConsistency = [
    { day: 'Mon', score: 75, completed: 6, total: 8 },
    { day: 'Tue', score: 80, completed: 7, total: 8 },
    { day: 'Wed', score: 62, completed: 5, total: 8 },
    { day: 'Thu', score: 78, completed: 6, total: 8 },
    { day: 'Fri', score: 85, completed: 7, total: 8 },
    { day: 'Sat', score: 88, completed: 7, total: 8 },
    { day: 'Sun', score: 70, completed: 5, total: 8 },
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Nutrition':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
      case 'Medication':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300';
      case 'Self-Care':
        return 'bg-saarthi-mint-100 text-saarthi-mint-800 dark:bg-teal-950 dark:text-teal-300';
      case 'Activity':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300';
      case 'Sleep':
        return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  const handleCreateRoutine = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    addRoutineItem({
      time: newTime,
      title: newTitle,
      description: newDesc || 'Caregiver routine block',
      category: newCategory,
    });

    setNewTitle('');
    setNewDesc('');
    setIsAddModalOpen(false);
  };

  const completedCount = routineTimeline.filter(item => item.completed).length;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Routine & Lifestyle Monitoring
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Protecting your personal boundaries across caregiving, meals, work, and rest
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-saarthi-navy-900 to-saarthi-blue-700 hover:from-saarthi-navy-800 hover:to-saarthi-blue-600 text-white font-bold text-xs sm:text-sm shadow-soft shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Routine Activity</span>
        </button>
      </div>

      {/* Routine Consistency Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="saarthi-card p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Today's Adherence
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">
                {Math.round((completedCount / Math.max(1, routineTimeline.length)) * 100)}%
              </span>
              <span className="text-xs text-slate-500">
                ({completedCount} of {routineTimeline.length} completed)
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
              Establishing a steady rhythm around meals and wind-down prevents fatigue accumulation during peak caregiving hours.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 text-xs space-y-1">
            <span className="font-bold text-slate-800 dark:text-slate-200 block">
              💡 Nudge: The 10-Minute Breather Rule
            </span>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Research shows micro-breaks between tasks lower cortisol levels by up to 23%.
            </p>
          </div>
        </div>

        {/* Weekly Consistency Chart */}
        <div className="lg:col-span-2 saarthi-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-saarthi-mint-600" />
              7-Day Routine Consistency Trend
            </h3>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Avg 77% Consistency
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={routineWeeklyConsistency} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94A3B8' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94A3B8' }} />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900 text-white text-xs p-2.5 rounded-xl shadow-lg">
                          <p className="font-bold">{payload[0].payload.day}</p>
                          <p className="text-saarthi-mint-400">Consistency: {payload[0].value}%</p>
                          <p className="text-slate-300 text-[10px]">{payload[0].payload.completed} of {payload[0].payload.total} blocks completed</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="score" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Daily Routine Schedule List */}
      <div className="saarthi-card p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Today's Scheduled Blocks
          </h3>
          <span className="text-xs text-slate-500">Tap circle to toggle completion</span>
        </div>

        <div className="space-y-3">
          {routineTimeline.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleRoutineCompleted(item.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 group ${
                item.completed
                  ? 'bg-slate-50/70 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800/50 opacity-80'
                  : 'bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-saarthi-mint-400 hover:shadow-xs'
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="text-slate-300 dark:text-slate-600 group-hover:text-emerald-500 transition-colors shrink-0"
                >
                  {item.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-100 dark:fill-emerald-950" />
                  ) : (
                    <Circle className="w-5 h-5" />
                  )}
                </button>

                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs sm:text-sm font-bold ${
                      item.completed
                        ? 'line-through text-slate-400 dark:text-slate-500'
                        : 'text-slate-900 dark:text-white'
                    }`}>
                      {item.title}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>

              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 shrink-0 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Add Routine Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Routine Block"
        subtitle="Schedule a recurring healthy habit or caregiving task"
      >
        <form onSubmit={handleCreateRoutine} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Activity Title
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g., 10-Minute Afternoon Stretch, Herbal Tea Wind-down"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none focus:border-saarthi-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Time
              </label>
              <input
                type="text"
                required
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                placeholder="e.g., 04:00 PM"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Category
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none"
              >
                <option value="Self-Care">Self-Care</option>
                <option value="Activity">Activity / Exercise</option>
                <option value="Nutrition">Nutrition / Meal</option>
                <option value="Sleep">Sleep / Wind-down</option>
                <option value="Family">Family Support</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Short Description / Notes
            </label>
            <input
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="e.g., Step away from screens and breathe deeply"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-saarthi-blue-600 hover:bg-saarthi-blue-700 text-white text-xs font-bold shadow-soft"
            >
              Add Activity
            </button>
          </div>
        </form>
      </Modal>

      {/* Non-Diagnostic Disclaimer */}
      <DisclaimerBanner />
    </div>
  );
}
