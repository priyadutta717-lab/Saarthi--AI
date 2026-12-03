import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { Pill, Droplets, Plus, Clock, X, Check, Bell, CheckCircle2, Trash2, Heart } from 'lucide-react';

export default function RemindersPage() {
  const { reminders, toggleReminder, addReminder, toggleReminderTaken, deleteReminder } = useApp();
  const { t, language } = useLanguage();

  const [activeFilter, setActiveFilter] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New reminder form state
  const [formData, setFormData] = useState({
    name: '',
    instruction: '',
    time: '10:00 AM',
    frequency: 'Daily',
    type: 'Medications',
    color: 'pink',
  });

  const isHi = language === 'hi';

  const filterTabs = isHi
    ? [
        { id: 'All', label: 'सभी' },
        { id: 'Medications', label: 'दवाइयां' },
        { id: 'Water', label: 'पानी' },
        { id: 'Breaks', label: 'आराम व सैर' },
        { id: 'Appointments', label: 'डॉक्टर' },
        { id: 'Custom', label: 'अन्य' },
      ]
    : [
        { id: 'All', label: 'All' },
        { id: 'Medications', label: 'Medications' },
        { id: 'Water', label: 'Water' },
        { id: 'Breaks', label: 'Breaks & Walking' },
        { id: 'Appointments', label: 'Appointments' },
        { id: 'Custom', label: 'Custom' },
      ];

  const filteredReminders = reminders.filter((r) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Breaks') {
      return (
        r.type?.toLowerCase().includes('break') ||
        r.type?.toLowerCase().includes('walk') ||
        r.type?.toLowerCase().includes('activity')
      );
    }
    return r.type?.toLowerCase() === activeFilter.toLowerCase();
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    addReminder(formData);
    setFormData({
      name: '',
      instruction: '',
      time: '10:00 AM',
      frequency: isHi ? 'दैनिक' : 'Daily',
      type: 'Medications',
      color: 'pink',
    });
    setIsAddModalOpen(false);
  };

  const getPillIconBg = (color, type) => {
    if (type === 'Water') return 'bg-[#EBF5FB] text-[#3B82F6]';
    if (type === 'Breaks') return 'bg-[#ECFDF5] text-[#10B981]';
    if (color === 'coral') return 'bg-[#FFF0EB] text-[#F97316]';
    if (color === 'rose') return 'bg-[#FFEBEF] text-[#F43F5E]';
    return 'bg-[#FCEBF4] text-[#D94693]';
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight">
            {t('remindersTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-[#756D7A]">{t('remindersSubtitle')}</p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white text-xs sm:text-sm font-bold shadow-soft hover:shadow-soft-lg active:scale-95 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t('remindersAddBtn')}</span>
        </button>
      </div>

      {/* Filter Tabs Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeFilter === tab.id
                ? 'bg-[#D94693] text-white shadow-soft'
                : 'bg-white text-[#756D7A] hover:bg-[#F8D6E8] hover:text-[#29213A] border border-[#F3DDEB]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Reminders List */}
      <div className="space-y-3.5">
        {filteredReminders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center text-[#756D7A] text-xs border border-[#F3DDEB]">
            {t('remindersEmpty')}
          </div>
        ) : (
          filteredReminders.map((rem) => {
            const isWater = rem.type === 'Water';

            return (
              <div
                key={rem.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-[#F3DDEB] shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#D94693]/40 transition-colors"
              >
                {/* Left: Icon + Title & Instruction */}
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${getPillIconBg(
                      rem.color,
                      rem.type
                    )}`}
                  >
                    {isWater ? (
                      <Droplets className="w-6 h-6 stroke-[2.2]" />
                    ) : (
                      <Pill className="w-6 h-6 stroke-[2.2]" />
                    )}
                  </div>

                  <div className="space-y-0.5">
                    <h3 className="text-base sm:text-lg font-extrabold text-[#29213A]">
                      {rem.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#756D7A]">{rem.instruction}</p>
                  </div>
                </div>

                {/* Right: Actions (Mark Done, Timing, Toggle Active, Delete) */}
                <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-5 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#F5E6F0]">
                  {/* Mark as Completed / Taken */}
                  <button
                    type="button"
                    onClick={() => toggleReminderTaken(rem.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
                      rem.taken
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-[#FAF0F5] hover:bg-[#F3DDEB] text-[#6B246B] border border-[#F3DDEB]'
                    }`}
                    title={rem.taken ? 'Completed! Click to mark pending' : 'Click to complete'}
                  >
                    {rem.taken ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{rem.takenAt ? `Taken (${rem.takenAt})` : isHi ? 'लिया गया' : 'Done'}</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#D94693]" />
                        <span>{isHi ? 'पूरा करें' : 'Mark Done'}</span>
                      </>
                    )}
                  </button>

                  {/* Timing text */}
                  <div className="text-right hidden sm:block">
                    <p className="text-xs sm:text-sm font-bold text-[#29213A]">{rem.time}</p>
                    <p className="text-[11px] text-[#756D7A] font-medium">{rem.frequency}</p>
                  </div>

                  {/* Toggle Active Switch */}
                  <button
                    type="button"
                    onClick={() => toggleReminder(rem.id)}
                    className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      rem.enabled ? 'bg-[#D94693]' : 'bg-[#E5D7E2]'
                    }`}
                    role="switch"
                    aria-checked={rem.enabled}
                    title={rem.enabled ? 'Enabled' : 'Disabled'}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                        rem.enabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>

                  {/* Delete button */}
                  <button
                    type="button"
                    onClick={() => deleteReminder(rem.id)}
                    className="p-1.5 rounded-full text-[#756D7A] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    title={isHi ? 'हटाएं' : 'Delete reminder'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Reminder Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-soft-lg border border-[#F3DDEB] max-w-md w-full p-6 sm:p-8 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-[#F7E7F0]">
              <h3 className="text-lg font-extrabold text-[#29213A]">
                {isHi ? 'नया रिमाइंडर जोड़ें' : 'Add New Reminder'}
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-[#756D7A] hover:bg-[#FAF0F5] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-[#29213A] block mb-1">
                  {isHi ? 'रिमाइंडर का नाम' : 'Reminder Name'}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={
                    isHi
                      ? 'जैसे: विटामिन D3, शाम की सैर, पानी का समय'
                      : 'e.g., Vitamin D3, Evening Walk, Water Intake'
                  }
                  className="w-full px-3.5 py-2.5 rounded-full border border-[#EEDCE8] bg-[#FAF0F5]/50 text-sm outline-none focus:border-[#D94693]"
                />
              </div>

              <div>
                <label className="font-bold text-[#29213A] block mb-1">
                  {isHi ? 'खुराक या निर्देश' : 'Dosage or Instructions'}
                </label>
                <input
                  type="text"
                  required
                  value={formData.instruction}
                  onChange={(e) => setFormData({ ...formData, instruction: e.target.value })}
                  placeholder={
                    isHi
                      ? 'जैसे: 1 गोली • नाश्ते के बाद, 1 गिलास गुनगुना पानी'
                      : 'e.g., 1 tablet • After breakfast, Drink 1 glass'
                  }
                  className="w-full px-3.5 py-2.5 rounded-full border border-[#EEDCE8] bg-[#FAF0F5]/50 text-sm outline-none focus:border-[#D94693]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-[#29213A] block mb-1">
                    {isHi ? 'समय' : 'Time'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    placeholder="08:00 AM"
                    className="w-full px-3.5 py-2.5 rounded-full border border-[#EEDCE8] bg-[#FAF0F5]/50 text-sm outline-none focus:border-[#D94693]"
                  />
                </div>

                <div>
                  <label className="font-bold text-[#29213A] block mb-1">
                    {isHi ? 'श्रेणी' : 'Category'}
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-full border border-[#EEDCE8] bg-[#FAF0F5]/50 text-sm outline-none cursor-pointer"
                  >
                    <option value="Medications">{isHi ? 'दवाइयां' : 'Medications'}</option>
                    <option value="Water">{isHi ? 'पानी' : 'Water'}</option>
                    <option value="Breaks">{isHi ? 'आराम व सैर' : 'Breaks & Walking'}</option>
                    <option value="Appointments">{isHi ? 'डॉक्टर' : 'Appointments'}</option>
                    <option value="Custom">{isHi ? 'अन्य' : 'Custom'}</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#EEDCE8] font-bold text-[#756D7A] hover:bg-[#FAF0F5] cursor-pointer"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white font-bold shadow-soft cursor-pointer"
                >
                  {t('save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
