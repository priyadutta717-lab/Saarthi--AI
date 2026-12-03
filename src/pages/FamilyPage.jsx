import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Modal from '../components/common/Modal';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import {
  Users,
  Shield,
  ShieldCheck,
  Lock,
  Plus,
  Eye,
  CheckCircle2,
  Trash2,
  Share2,
  Smartphone,
  Phone,
  Mail,
  Heart,
  Pill,
  Flame,
  Clock
} from 'lucide-react';

export default function FamilyPage() {
  const { familyMembers, toggleFamilyPermission, addFamilyMember, revokeFamilyMember, burnoutData, user, showToast } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewMember, setPreviewMember] = useState(familyMembers[0] || null);

  // Add member form state
  const [newMember, setNewMember] = useState({
    name: '',
    relationship: 'Brother',
    phone: '',
    email: '',
    role: 'Co-caregiver',
    permissions: {
      wellnessTrend: true,
      medicationAdherence: true,
      routineConsistency: true,
      detailedHealthInfo: false,
    }
  });

  const relationships = [
    'Spouse / Partner',
    'Brother',
    'Sister',
    'Daughter',
    'Son',
    'Mother',
    'Father',
    'Family Physician',
    'Professional Nurse'
  ];

  const handleCreateMember = (e) => {
    e.preventDefault();
    if (!newMember.name.trim()) return;

    addFamilyMember(newMember);
    setNewMember({
      name: '',
      relationship: 'Brother',
      phone: '',
      email: '',
      role: 'Co-caregiver',
      permissions: {
        wellnessTrend: true,
        medicationAdherence: true,
        routineConsistency: true,
        detailedHealthInfo: false,
      }
    });
    setIsAddModalOpen(false);
  };

  const handleOpenPreview = (member) => {
    setPreviewMember(member);
    setIsPreviewOpen(true);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 dark:bg-cyan-950/80 text-cyan-800 dark:text-cyan-300 text-xs font-semibold mb-1">
            <Lock className="w-3.5 h-3.5 text-cyan-600" />
            <span>Strictly Consent-Based</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Family Support & Delegation
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Choose what you want to share. You control what your family can access at all times.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-saarthi-navy-900 to-saarthi-blue-700 hover:from-saarthi-navy-800 hover:to-saarthi-blue-600 text-white font-bold text-xs sm:text-sm shadow-soft shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Family Member</span>
        </button>
      </div>

      {/* Trust & Sovereignty Notice Banner */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-cyan-50/80 via-white to-blue-50/60 dark:from-slate-900 dark:via-slate-900 dark:to-cyan-950/30 border border-cyan-200/80 dark:border-cyan-900/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 flex items-center justify-center shrink-0 shadow-soft">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
              You Control What Your Family Can Access
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              Family sharing is never all-or-nothing. Grant access to your overall wellness trajectory so loved ones know when to step in, while keeping private symptoms or detailed clinical logs confidential.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto shrink-0 text-xs font-bold text-cyan-800 dark:text-cyan-300 bg-cyan-100/60 dark:bg-cyan-950/60 px-3 py-1.5 rounded-xl">
          <CheckCircle2 className="w-4 h-4 text-cyan-600" />
          <span>End-to-End Consent Active</span>
        </div>
      </div>

      {/* Family Members List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            Authorized Support Network ({familyMembers.length})
          </h3>
          <span className="text-xs text-slate-400">Toggle permissions individually below</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {familyMembers.map((member) => (
            <div
              key={member.id}
              className="saarthi-card p-6 space-y-5 flex flex-col justify-between"
            >
              <div>
                {/* Member Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-12 h-12 rounded-2xl object-cover border-2 border-slate-200 dark:border-slate-700 shadow-soft"
                    />
                    <div>
                      <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                        {member.name}
                      </h4>
                      <p className="text-xs font-semibold text-saarthi-blue-600 dark:text-saarthi-mint-400">
                        {member.relationship} • {member.role}
                      </p>
                      <span className="text-[10px] text-slate-400">
                        Active {member.lastActive}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleOpenPreview(member)}
                      className="p-2 text-slate-500 hover:text-saarthi-blue-600 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="Preview what this member sees"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => revokeFamilyMember(member.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                      title="Revoke access"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Granular Permission Toggles */}
                <div className="mt-5 space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    Granular Consent Toggles
                  </span>

                  <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100/60 cursor-pointer">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Wellness Trend (Burnout & Sleep Category)
                    </span>
                    <input
                      type="checkbox"
                      checked={member.permissions.wellnessTrend}
                      onChange={() => toggleFamilyPermission(member.id, 'wellnessTrend')}
                      className="rounded text-saarthi-blue-600 focus:ring-saarthi-blue-500 w-4 h-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100/60 cursor-pointer">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Medication Adherence (Taken vs Pending)
                    </span>
                    <input
                      type="checkbox"
                      checked={member.permissions.medicationAdherence}
                      onChange={() => toggleFamilyPermission(member.id, 'medicationAdherence')}
                      className="rounded text-saarthi-blue-600 focus:ring-saarthi-blue-500 w-4 h-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100/60 cursor-pointer">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Routine Consistency (Daily Chores/Walks)
                    </span>
                    <input
                      type="checkbox"
                      checked={member.permissions.routineConsistency}
                      onChange={() => toggleFamilyPermission(member.id, 'routineConsistency')}
                      className="rounded text-saarthi-blue-600 focus:ring-saarthi-blue-500 w-4 h-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100/60 cursor-pointer">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Detailed Clinical / Doctor Notes
                    </span>
                    <input
                      type="checkbox"
                      checked={member.permissions.detailedHealthInfo}
                      onChange={() => toggleFamilyPermission(member.id, 'detailedHealthInfo')}
                      className="rounded text-saarthi-blue-600 focus:ring-saarthi-blue-500 w-4 h-4"
                    />
                  </label>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  Status: <strong className="text-emerald-600 dark:text-emerald-400">{member.status}</strong>
                </span>
                <button
                  onClick={() => handleOpenPreview(member)}
                  className="font-bold text-saarthi-blue-600 dark:text-saarthi-mint-400 hover:underline flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview Their View</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAMILY VIEW PREVIEW MODAL */}
      {previewMember && (
        <Modal
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          title={`Family View Preview: ${previewMember.name}`}
          subtitle={`This is precisely what ${previewMember.name.split(' ')[0]} sees on their device`}
          maxWidth="max-w-md"
        >
          <div className="space-y-4 text-xs">
            {/* Phone Screen Mockup Frame */}
            <div className="p-5 rounded-3xl bg-slate-100 dark:bg-slate-800/80 border-2 border-slate-300 dark:border-slate-700 shadow-inner space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700 text-[11px] text-slate-500">
                <span className="font-bold text-slate-800 dark:text-slate-200">Saarthi Family Hub</span>
                <span>Priya's Shared Status</span>
              </div>

              {/* 1. Wellness trend preview */}
              {previewMember.permissions.wellnessTrend ? (
                <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-[10px] font-bold text-amber-600 uppercase">Burnout & Energy Level</span>
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm text-slate-900 dark:text-white">Moderate (42/100)</span>
                    <span className="text-[10px] text-emerald-600 font-bold">Stable</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Sleep was good (7.2h). Energy is stable.</p>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-slate-200/50 dark:bg-slate-900/30 text-slate-400 italic text-center">
                  🔒 Wellness score hidden by Priya
                </div>
              )}

              {/* 2. Medication adherence preview */}
              {previewMember.permissions.medicationAdherence ? (
                <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-[10px] font-bold text-purple-600 uppercase">Medication Adherence</span>
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm text-slate-900 dark:text-white">86% On Track</span>
                    <span className="text-[10px] text-emerald-600 font-bold">4-Day Streak</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Morning vitamins taken on time.</p>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-slate-200/50 dark:bg-slate-900/30 text-slate-400 italic text-center">
                  🔒 Medication schedule hidden by Priya
                </div>
              )}

              {/* 3. Routine consistency preview */}
              {previewMember.permissions.routineConsistency ? (
                <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase">Routine Support</span>
                  <p className="text-[11px] text-slate-700 dark:text-slate-300">
                    Priya has a 15-min walk scheduled at 5:00 PM.
                  </p>
                  <p className="text-[10px] text-saarthi-blue-600 dark:text-saarthi-mint-400 font-semibold mt-1">
                    Suggested Co-caregiver Action: Assist with evening errands.
                  </p>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-slate-200/50 dark:bg-slate-900/30 text-slate-400 italic text-center">
                  🔒 Routine schedule hidden by Priya
                </div>
              )}

              {/* 4. Detailed Clinical Information */}
              {previewMember.permissions.detailedHealthInfo ? (
                <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-[10px] font-bold text-rose-600 uppercase">Doctor / Clinical Notes</span>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">Detailed vitals: BP 118/76, Resting HR 68 bpm.</p>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-slate-200/50 dark:bg-slate-900/30 text-slate-400 italic text-center">
                  🔒 Clinical / Doctor Notes hidden by Priya
                </div>
              )}
            </div>

            <p className="text-[11px] text-slate-400 text-center leading-snug">
              Notice how locked categories cannot be inspected by {previewMember.name.split(' ')[0]}. You maintain complete privacy.
            </p>
          </div>
        </Modal>
      )}

      {/* Add Family Member Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Family Support Member"
        subtitle="Invite a co-caregiver, relative, or trusted doctor"
      >
        <form onSubmit={handleCreateMember} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Member Name
            </label>
            <input
              type="text"
              required
              value={newMember.name}
              onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
              placeholder="e.g., Rohan Dutta, Anita Dutta"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none focus:border-saarthi-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Relationship
              </label>
              <select
                value={newMember.relationship}
                onChange={(e) => setNewMember({ ...newMember, relationship: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none"
              >
                {relationships.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Support Role
              </label>
              <select
                value={newMember.role}
                onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none"
              >
                <option value="Co-caregiver">Secondary Co-caregiver</option>
                <option value="Family Support">Family Supporter</option>
                <option value="Healthcare Aide">Healthcare Professional</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Contact Phone / Email
            </label>
            <input
              type="text"
              value={newMember.phone}
              onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
              placeholder="+91 98765 43210 or email@family.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none"
            />
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
              Default Sharing Permissions:
            </span>
            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={newMember.permissions.wellnessTrend}
                onChange={(e) => setNewMember({
                  ...newMember,
                  permissions: { ...newMember.permissions, wellnessTrend: e.target.checked }
                })}
                className="rounded text-saarthi-blue-600"
              />
              <span>Share Burnout & Wellness Status</span>
            </label>
            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={newMember.permissions.medicationAdherence}
                onChange={(e) => setNewMember({
                  ...newMember,
                  permissions: { ...newMember.permissions, medicationAdherence: e.target.checked }
                })}
                className="rounded text-saarthi-blue-600"
              />
              <span>Share Medication Adherence Status</span>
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
              Add Member
            </button>
          </div>
        </form>
      </Modal>

      {/* Non-Diagnostic Disclaimer */}
      <DisclaimerBanner />
    </div>
  );
}
