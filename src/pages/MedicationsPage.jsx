import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Modal from '../components/common/Modal';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import {
  Pill,
  Plus,
  Clock,
  CheckCircle2,
  Circle,
  Trash2,
  Edit2,
  Bell,
  BellOff,
  Filter,
  Calendar,
  Sparkles,
  AlertCircle
} from 'lucide-react';

export default function MedicationsPage() {
  const { medications, addMedication, updateMedication, deleteMedication, toggleMedicationTaken } = useApp();

  const [activeFilter, setActiveFilter] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    time: '08:30 AM',
    period: 'Morning',
    frequency: 'Daily',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '2026-12-31',
    instructions: 'Take after meal with water',
    reminderEnabled: true,
    isCaregiverPrescription: true,
    pillColor: 'teal',
  });

  const periods = ['Morning', 'Afternoon', 'Evening', 'Night'];
  const frequencies = ['Daily', 'Twice daily', 'Weekly', 'As needed'];
  const pillColors = ['teal', 'blue', 'amber', 'purple', 'rose'];

  const handleOpenAdd = () => {
    setEditingMed(null);
    setFormData({
      name: '',
      dosage: '',
      time: '10:00 AM',
      period: 'Morning',
      frequency: 'Daily',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '2026-12-31',
      instructions: 'Take after meal with water',
      reminderEnabled: true,
      isCaregiverPrescription: true,
      pillColor: 'teal',
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (med) => {
    setEditingMed(med);
    setFormData({
      name: med.name,
      dosage: med.dosage,
      time: med.time,
      period: med.period,
      frequency: med.frequency,
      startDate: med.startDate || new Date().toISOString().split('T')[0],
      endDate: med.endDate || '2026-12-31',
      instructions: med.instructions || '',
      reminderEnabled: med.reminderEnabled ?? true,
      isCaregiverPrescription: med.isCaregiverPrescription ?? true,
      pillColor: med.pillColor || 'teal',
    });
    setIsAddModalOpen(true);
  };

  const handleSaveMedication = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.dosage.trim()) return;

    if (editingMed) {
      updateMedication(editingMed.id, formData);
    } else {
      addMedication(formData);
    }

    setIsAddModalOpen(false);
  };

  // Filtered list
  const filteredMeds = medications.filter((m) => {
    if (activeFilter === 'Morning') return m.period === 'Morning';
    if (activeFilter === 'Afternoon') return m.period === 'Afternoon';
    if (activeFilter === 'Evening') return m.period === 'Evening' || m.period === 'Night';
    if (activeFilter === 'Personal') return m.isCaregiverPrescription;
    if (activeFilter === 'Family') return !m.isCaregiverPrescription;
    return true;
  });

  const takenCount = medications.filter(m => m.status === 'taken').length;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Medication Reminders
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Synchronize your personal wellness supplements with family caregiving prescriptions
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-saarthi-navy-900 to-saarthi-blue-700 hover:from-saarthi-navy-800 hover:to-saarthi-blue-600 text-white font-bold text-xs sm:text-sm shadow-soft hover:shadow-soft-lg active:scale-95 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Medication</span>
        </button>
      </div>

      {/* Adherence Overview Banner */}
      <div className="saarthi-card p-5 sm:p-6 bg-gradient-to-br from-purple-50/50 via-white to-blue-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-purple-950/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-300 flex items-center justify-center shrink-0 shadow-soft">
            <Pill className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Today's Adherence: {takenCount} of {medications.length} Doses Taken
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Consistent timing protects cardiovascular health and prevents chronic caregiver health debt.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-center">
            <span className="text-[10px] text-slate-400 block font-semibold">Weekly Streak</span>
            <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">4 Days 🔥</span>
          </div>

          <div className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-center">
            <span className="text-[10px] text-slate-400 block font-semibold">Adherence</span>
            <span className="text-sm font-extrabold text-saarthi-blue-600 dark:text-saarthi-mint-400">86%</span>
          </div>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'Morning', 'Afternoon', 'Evening', 'Personal', 'Family'].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
              activeFilter === filter
                ? 'bg-saarthi-blue-600 text-white shadow-soft'
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Medication Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMeds.map((med) => {
          const isTaken = med.status === 'taken';

          return (
            <div
              key={med.id}
              className={`saarthi-card p-5 space-y-4 flex flex-col justify-between transition-all ${
                isTaken ? 'bg-slate-50/50 dark:bg-slate-900/50 border-emerald-200/50 dark:border-emerald-900/30' : ''
              }`}
            >
              <div className="space-y-3">
                {/* Top Badge & Timing */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      med.isCaregiverPrescription
                        ? 'bg-saarthi-mint-100 text-saarthi-mint-800 dark:bg-teal-950 dark:text-teal-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    }`}>
                      {med.isCaregiverPrescription ? "Priya's Personal" : "Family Care"}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400">
                      {med.period}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEdit(med)}
                      className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                      title="Edit medication"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteMedication(med.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30"
                      title="Delete medication"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Name & Dosage */}
                <div>
                  <h3 className={`text-base font-extrabold ${isTaken ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                    {med.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                    {med.dosage} • {med.frequency}
                  </p>
                </div>

                {/* Instructions */}
                {med.instructions && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                    {med.instructions}
                  </p>
                )}

                {/* Time & Reminder status */}
                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{med.time}</span>
                  </div>

                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    {med.reminderEnabled ? (
                      <>
                        <Bell className="w-3 h-3 text-saarthi-mint-600" />
                        Reminder on
                      </>
                    ) : (
                      <>
                        <BellOff className="w-3 h-3 text-slate-400" />
                        Muted
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Status Action Button */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => toggleMedicationTaken(med.id)}
                  className={`w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    isTaken
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200'
                      : 'bg-saarthi-blue-600 hover:bg-saarthi-blue-700 text-white shadow-soft active:scale-98'
                  }`}
                >
                  {isTaken ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Taken {med.takenAt ? `at ${med.takenAt}` : ''} • Tap to Undo</span>
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4" />
                      <span>Mark as Taken</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Medication Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={editingMed ? "Edit Medication Schedule" : "Add Medication to Schedule"}
        subtitle="Manage timings and reminder preferences"
      >
        <form onSubmit={handleSaveMedication} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Medication Name
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Vitamin D3, Metformin, Levothyroxine"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none focus:border-saarthi-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Dosage
              </label>
              <input
                type="text"
                required
                value={formData.dosage}
                onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                placeholder="e.g., 1000 IU, 500mg, 1 tablet"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none focus:border-saarthi-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Time of Day
              </label>
              <input
                type="text"
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                placeholder="e.g., 10:30 AM"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none focus:border-saarthi-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Schedule Period
              </label>
              <select
                value={formData.period}
                onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none"
              >
                {periods.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Frequency
              </label>
              <select
                value={formData.frequency}
                onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none"
              >
                {frequencies.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Instructions
            </label>
            <input
              type="text"
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              placeholder="e.g., Post-breakfast with water, do not take on empty stomach"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={formData.isCaregiverPrescription}
                onChange={(e) => setFormData({ ...formData, isCaregiverPrescription: e.target.checked })}
                className="rounded text-saarthi-blue-600"
              />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Personal Dose (Caregiver)
              </span>
            </label>

            <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-700 cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={formData.reminderEnabled}
                onChange={(e) => setFormData({ ...formData, reminderEnabled: e.target.checked })}
                className="rounded text-saarthi-blue-600"
              />
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Push Alert Enabled
              </span>
            </label>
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
              {editingMed ? "Save Changes" : "Add Medication"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Non-Diagnostic Disclaimer */}
      <DisclaimerBanner />
    </div>
  );
}
