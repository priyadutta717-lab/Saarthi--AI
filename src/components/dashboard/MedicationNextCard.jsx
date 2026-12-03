import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Pill, CheckCircle2, Clock, ArrowUpRight, Bell, Shield } from 'lucide-react';

export default function MedicationNextCard() {
  const { medications, toggleMedicationTaken } = useApp();

  // Find next pending medication
  const pendingMeds = medications.filter(m => m.status === 'pending');
  const nextMed = pendingMeds[0] || medications[0];
  const subsequentMed = pendingMeds[1] || null;

  return (
    <div className="saarthi-card p-5 sm:p-6 flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-200/50 dark:border-purple-800/50">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                Medication Reminder
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Caregiver & family regimen
              </p>
            </div>
          </div>

          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {pendingMeds.length} pending today
          </span>
        </div>

        {/* Primary Next Medication Box */}
        {nextMed ? (
          <div className="my-4 p-4 rounded-xl bg-gradient-to-br from-slate-50 to-purple-50/30 dark:from-slate-800/60 dark:to-purple-950/20 border border-purple-100 dark:border-purple-900/40 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Upcoming at {nextMed.time}
                </span>
                <h4 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {nextMed.name}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Dosage: <strong className="text-slate-700 dark:text-slate-300">{nextMed.dosage}</strong> • {nextMed.instructions}
                </p>
              </div>

              {nextMed.status === 'taken' ? (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center gap-1 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Taken
                </span>
              ) : (
                <button
                  onClick={() => toggleMedicationTaken(nextMed.id)}
                  className="px-3.5 py-1.5 rounded-xl bg-saarthi-blue-600 hover:bg-saarthi-blue-700 text-white text-xs font-semibold shadow-soft hover:shadow hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 shrink-0"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mark as taken</span>
                </button>
              )}
            </div>

            {/* Caregiver note */}
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-purple-100/60 dark:border-purple-900/40">
              <span className="w-1.5 h-1.5 rounded-full bg-saarthi-mint-500" />
              <span>
                {nextMed.isCaregiverPrescription ? "Personal wellness dose (Priya's health)" : "Family caregiving dose"}
              </span>
            </div>
          </div>
        ) : (
          <div className="my-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 text-center text-xs">
            <CheckCircle2 className="w-6 h-6 mx-auto mb-1 text-emerald-600" />
            All scheduled medications completed for today!
          </div>
        )}

        {/* Subsequent Medication snippet */}
        {subsequentMed && (
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold text-slate-400">Next:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{subsequentMed.name} ({subsequentMed.dosage})</span>
            </div>
            <span className="text-slate-500 text-[11px]">{subsequentMed.time}</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <span className="text-[11px] text-slate-400">86% weekly adherence</span>
        <Link
          to="/medications"
          className="text-xs font-semibold text-saarthi-blue-600 dark:text-saarthi-mint-400 hover:underline flex items-center gap-1"
        >
          <span>All Medications</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
