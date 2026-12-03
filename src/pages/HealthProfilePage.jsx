import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import {
  Edit2,
  CheckCircle2,
  AlertCircle,
  X,
  Save,
  Loader2,
  Target,
  Activity,
  HeartPulse,
  User
} from 'lucide-react';
import { MeenaJiAvatar, BotanicalFlowerStem } from '../components/common/Illustrations';

const GOAL_OPTIONS = [
  'Improve sleep',
  'Improve physical activity',
  'Manage stress',
  'Maintain a healthy routine',
  'Improve self-care consistency'
];

export default function HealthProfilePage() {
  const { user, updateUser, reminders, showToast } = useApp();
  const { t, language } = useLanguage();

  const [activeTab, setActiveTab] = useState('personal');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editSection, setEditSection] = useState('personal'); // 'personal' | 'medical' | 'lifestyle' | 'goals'
  const [isSaving, setIsSaving] = useState(false);
  const [formError, setFormError] = useState(null);

  const [formData, setFormData] = useState({});

  const isHi = language === 'hi';

  const syncFormFromUser = () => {
    setFormData({
      name: user?.name || '',
      age: user?.age || '',
      dateOfBirth: user?.dateOfBirth || '',
      biologicalSex: user?.biologicalSex || user?.gender || 'Prefer not to say',
      heightCm: user?.heightCm || (typeof user?.height === 'string' && parseFloat(user.height)) || '',
      weightKg: user?.weightKg || (typeof user?.weight === 'string' && parseFloat(user.weight)) || '',
      bloodGroup: user?.bloodGroup || '',
      activityLevel: user?.activityLevel || 'Moderately Active',

      medicalConditionsText: Array.isArray(user?.medicalConditions)
        ? user.medicalConditions.join(', ')
        : (user?.conditions || ''),
      chronicConditionsText: Array.isArray(user?.chronicConditions)
        ? user.chronicConditions.join(', ')
        : '',
      allergies: user?.allergies || '',
      currentMedications: user?.currentMedications || '',
      medicalHistory: user?.medicalHistory || '',
      physicalLimitations: user?.physicalLimitations || '',

      avgSleepHours: user?.avgSleepHours ?? '',
      physicalActivityLevel: user?.physicalActivityLevel || 'Moderate',
      dailyWorkloadHours: user?.dailyWorkloadHours ?? user?.workHours ?? '',
      stressLevel: user?.stressLevel || 'Moderate',
      waterIntakeGlasses: user?.waterIntakeGlasses ?? '',
      dailyRoutine: user?.dailyRoutine || '',

      wellnessGoals: Array.isArray(user?.wellnessGoals) ? user.wellnessGoals : [],
      customWellnessGoal: user?.customWellnessGoal || '',
    });
  };

  useEffect(() => {
    syncFormFromUser();
  }, [user]);

  const openEditModal = (section) => {
    syncFormFromUser();
    setFormError(null);
    setEditSection(section);
    setIsEditModalOpen(true);
  };

  const toggleGoal = (goal) => {
    setFormData((prev) => {
      const list = prev.wellnessGoals || [];
      const exists = list.includes(goal);
      return {
        ...prev,
        wellnessGoals: exists ? list.filter((g) => g !== goal) : [...list, goal],
      };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setFormError(null);

    let payload = {};
    if (editSection === 'personal') {
      const ageNum = Number(formData.age);
      const heightNum = Number(formData.heightCm);
      const weightNum = Number(formData.weightKg);

      if (!formData.name?.trim()) {
        setFormError('Full name is required.');
        return;
      }
      if (!formData.age || isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
        setFormError('Please enter a valid age (1–120).');
        return;
      }
      if (!formData.heightCm || isNaN(heightNum) || heightNum < 50 || heightNum > 250) {
        setFormError('Please enter a valid height in cm (50–250).');
        return;
      }
      if (!formData.weightKg || isNaN(weightNum) || weightNum < 20 || weightNum > 300) {
        setFormError('Please enter a valid weight in kg (20–300).');
        return;
      }

      payload = {
        name: formData.name.trim(),
        age: ageNum,
        dateOfBirth: formData.dateOfBirth || null,
        biologicalSex: formData.biologicalSex,
        gender: formData.biologicalSex,
        heightCm: heightNum,
        weightKg: weightNum,
        bloodGroup: formData.bloodGroup || null,
        activityLevel: formData.activityLevel,
      };
    } else if (editSection === 'medical') {
      const conds = formData.medicalConditionsText
        ? formData.medicalConditionsText.split(',').map((s) => s.trim()).filter(Boolean)
        : [];
      const chronics = formData.chronicConditionsText
        ? formData.chronicConditionsText.split(',').map((s) => s.trim()).filter(Boolean)
        : [];

      payload = {
        medicalConditions: conds,
        chronicConditions: chronics,
        allergies: formData.allergies?.trim() || null,
        currentMedications: formData.currentMedications?.trim() || null,
        medicalHistory: formData.medicalHistory?.trim() || null,
        physicalLimitations: formData.physicalLimitations?.trim() || null,
      };
    } else if (editSection === 'lifestyle') {
      const sleepNum = Number(formData.avgSleepHours);
      const workNum = Number(formData.dailyWorkloadHours);
      if (formData.avgSleepHours === '' || isNaN(sleepNum) || sleepNum < 0 || sleepNum > 24) {
        setFormError('Sleep duration must be between 0 and 24 hours.');
        return;
      }
      if (formData.dailyWorkloadHours === '' || isNaN(workNum) || workNum < 0 || workNum > 24) {
        setFormError('Daily workload must be between 0 and 24 hours.');
        return;
      }
      payload = {
        avgSleepHours: sleepNum,
        physicalActivityLevel: formData.physicalActivityLevel,
        dailyWorkloadHours: workNum,
        workHours: workNum,
        stressLevel: formData.stressLevel,
        waterIntakeGlasses: formData.waterIntakeGlasses !== '' ? Number(formData.waterIntakeGlasses) : null,
        dailyRoutine: formData.dailyRoutine?.trim() || null,
      };
    } else if (editSection === 'goals') {
      payload = {
        wellnessGoals: formData.wellnessGoals || [],
        customWellnessGoal: formData.customWellnessGoal?.trim() || null,
      };
    }

    setIsSaving(true);
    try {
      await updateUser(payload);
      setIsEditModalOpen(false);
    } catch (err) {
      setFormError('Failed to save profile changes.');
      showToast('Could not save profile changes.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = isHi
    ? [
        { id: 'personal', label: 'शारीरिक विवरण' },
        { id: 'conditions', label: 'चिकित्सा जानकारी' },
        { id: 'lifestyle', label: 'जीवनशैली व लक्ष्य' },
        { id: 'medications', label: 'दवाइयां' },
      ]
    : [
        { id: 'personal', label: 'Body Details' },
        { id: 'conditions', label: 'Medical Info' },
        { id: 'lifestyle', label: 'Lifestyle & Goals' },
        { id: 'medications', label: 'Medications' },
      ];

  const displayName = user?.name || (isHi ? 'प्रिय' : 'Caregiver');
  const isCompleted = Boolean(user?.profileCompleted);
  const completionPct = user?.profileCompletionPercent ?? (isCompleted ? 100 : 10);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight">
            {t('profileTitle')}
          </h1>
          <p className="text-xs sm:text-sm text-[#756D7A]">
            {t('profileSubtitle')}
          </p>
        </div>

        {/* Profile Completion Status Pill */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <div className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border ${
            isCompleted
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-amber-50 text-amber-800 border-amber-200'
          }`}>
            {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
            <span>{isCompleted ? `Profile Complete (${completionPct}%)` : `Incomplete (${completionPct}%)`}</span>
          </div>
          {!isCompleted && (
            <Link
              to="/onboarding"
              className="px-3.5 py-1.5 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white text-xs font-bold shadow-xs"
            >
              Complete Setup
            </Link>
          )}
        </div>
      </div>

      {/* Top Profile Summary Card */}
      <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-7 border border-[#F3DDEB] shadow-soft space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <MeenaJiAvatar className="w-16 h-16 sm:w-18 sm:h-18 shadow-soft" />
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#29213A]">
                {displayName}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-[#756D7A] mt-0.5">
                {isHi ? 'आयु' : 'Age'}: {user?.age || '—'} {user?.age ? (isHi ? 'वर्ष' : 'yrs') : ''}
                <span className="text-[#C8A0BD] px-1.5">|</span>
                {isHi ? 'ऊँचाई' : 'Height'}: {user?.height || (user?.heightCm ? `${user.heightCm} cm` : '—')}
                <span className="text-[#C8A0BD] px-1.5">|</span>
                {isHi ? 'वज़न' : 'Weight'}: {user?.weight || (user?.weightKg ? `${user.weightKg} kg` : '—')}
              </p>
            </div>
          </div>

          <button
            onClick={() => openEditModal('personal')}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D94693] text-[#D94693] hover:bg-[#FCEBF4] text-xs font-bold transition-colors shadow-xs cursor-pointer"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>{t('profileEditBtn')}</span>
          </button>
        </div>

        {/* Tab Pills Row */}
        <div className="flex items-center gap-2 pt-2 border-t border-[#F7E7F0] overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#D94693] text-white shadow-soft'
                  : 'bg-[#FAF0F5]/80 text-[#756D7A] hover:bg-[#F8D6E8] hover:text-[#29213A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab: Body Details */}
      {activeTab === 'personal' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 border border-[#F3DDEB] shadow-soft space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#F7E7F0]">
              <h3 className="font-extrabold text-base text-[#29213A] flex items-center gap-2">
                <User className="w-4 h-4 text-[#D94693]" />
                <span>{isHi ? 'शारीरिक विवरण' : 'Basic Body Details'}</span>
              </h3>
              <button
                onClick={() => openEditModal('personal')}
                className="text-xs font-bold text-[#D94693] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Edit2 className="w-3 h-3" />
                <span>{isHi ? 'बदलें' : 'Edit'}</span>
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between py-1 border-b border-[#FAF0F5]">
                <span className="text-[#756D7A] font-medium">Age</span>
                <span className="font-bold text-[#29213A]">{user?.age ? `${user.age} years` : 'Not set'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#FAF0F5]">
                <span className="text-[#756D7A] font-medium">Height</span>
                <span className="font-bold text-[#29213A]">{user?.height || (user?.heightCm ? `${user.heightCm} cm` : 'Not set')}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#FAF0F5]">
                <span className="text-[#756D7A] font-medium">Weight</span>
                <span className="font-bold text-[#29213A]">{user?.weight || (user?.weightKg ? `${user.weightKg} kg` : 'Not set')}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#FAF0F5]">
                <span className="text-[#756D7A] font-medium">Biological Sex</span>
                <span className="font-bold text-[#29213A]">{user?.biologicalSex || user?.gender || 'Prefer not to say'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#FAF0F5]">
                <span className="text-[#756D7A] font-medium">Activity Level</span>
                <span className="font-bold text-[#29213A]">{user?.activityLevel || user?.physicalActivityLevel || 'Not set'}</span>
              </div>
              {user?.dateOfBirth && (
                <div className="flex justify-between py-1">
                  <span className="text-[#756D7A] font-medium">Date of Birth</span>
                  <span className="font-bold text-[#29213A]">{user.dateOfBirth}</span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FFF9F8] rounded-3xl sm:rounded-4xl p-6 sm:p-8 border border-[#F3DDEB] shadow-soft flex items-center justify-between gap-4 relative overflow-hidden">
            <div className="space-y-2 z-10 max-w-[200px]">
              <p className="font-serif italic text-lg sm:text-xl text-[#6B246B] font-semibold leading-relaxed">
                {isHi ? '“खुद का थोड़ा सा ध्यान आपको हमेशा ऊर्जावान रखता है। 💗”' : '“A little self-care goes a long way. 💗”'}
              </p>
              <p className="text-xs text-[#756D7A]">
                {isHi ? 'याद रखें कि छोटे-छोटे ब्रेक आपके परिवार की देखभाल के लिए ताकत देते हैं।' : 'Remember that taking small pauses sustains your energy for your family.'}
              </p>
            </div>
            <div className="shrink-0 z-10">
              <BotanicalFlowerStem className="w-16 h-32" />
            </div>
          </div>
        </div>
      )}

      {/* Tab: Medical Info */}
      {activeTab === 'conditions' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F3DDEB] shadow-soft space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#F7E7F0]">
            <h3 className="font-extrabold text-base text-[#29213A] flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-[#D94693]" />
              <span>Medical & Comfort Information (Private)</span>
            </h3>
            <button
              onClick={() => openEditModal('medical')}
              className="text-xs font-bold text-[#D94693] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Edit2 className="w-3 h-3" />
              <span>Edit Medical Info</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl bg-[#FFF9F8] border border-[#F3DDEB] space-y-1">
              <span className="text-xs font-bold text-[#6B246B] block">Medical Conditions</span>
              <p className="text-[#29213A] font-medium">
                {Array.isArray(user?.medicalConditions) && user.medicalConditions.length > 0
                  ? user.medicalConditions.join(', ')
                  : (user?.conditions || 'None reported')}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFF9F8] border border-[#F3DDEB] space-y-1">
              <span className="text-xs font-bold text-[#6B246B] block">Chronic Conditions</span>
              <p className="text-[#29213A] font-medium">
                {Array.isArray(user?.chronicConditions) && user.chronicConditions.length > 0
                  ? user.chronicConditions.join(', ')
                  : 'None reported'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF0F5]/60 border border-[#F3DDEB] space-y-1">
              <span className="text-xs font-bold text-[#6B246B] block">Allergies</span>
              <p className="text-[#29213A] font-medium">{user?.allergies || 'None reported'}</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF0F5]/60 border border-[#F3DDEB] space-y-1">
              <span className="text-xs font-bold text-[#6B246B] block">Current Medications</span>
              <p className="text-[#29213A] font-medium">{user?.currentMedications || 'None reported'}</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-[#F3DDEB] space-y-1 sm:col-span-2">
              <span className="text-xs font-bold text-[#6B246B] block">Physical Limitations & Medical History</span>
              <p className="text-[#756D7A]">
                {user?.physicalLimitations || user?.medicalHistory
                  ? `${user?.physicalLimitations ? `Limitations: ${user.physicalLimitations}. ` : ''}${user?.medicalHistory ? `History: ${user.medicalHistory}` : ''}`
                  : 'No additional notes recorded.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Lifestyle & Wellness Goals */}
      {activeTab === 'lifestyle' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F3DDEB] shadow-soft space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#F7E7F0]">
              <h3 className="font-extrabold text-base text-[#29213A] flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#D94693]" />
                <span>Lifestyle & Routine</span>
              </h3>
              <button
                onClick={() => openEditModal('lifestyle')}
                className="text-xs font-bold text-[#D94693] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Edit2 className="w-3 h-3" /> Edit
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between py-1 border-b border-[#FAF0F5]">
                <span className="text-[#756D7A]">Average Sleep</span>
                <span className="font-bold text-[#29213A]">{user?.avgSleepHours ? `${user.avgSleepHours} hrs/night` : 'Not set'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#FAF0F5]">
                <span className="text-[#756D7A]">Physical Activity</span>
                <span className="font-bold text-[#29213A]">{user?.physicalActivityLevel || 'Not set'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#FAF0F5]">
                <span className="text-[#756D7A]">Daily Workload</span>
                <span className="font-bold text-[#29213A]">
                  {user?.dailyWorkloadHours ?? user?.workHours ? `${user.dailyWorkloadHours ?? user.workHours} hrs/day` : 'Not set'}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#FAF0F5]">
                <span className="text-[#756D7A]">Stress Level</span>
                <span className="font-bold text-[#29213A]">{user?.stressLevel || 'Not set'}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#756D7A]">Water Intake</span>
                <span className="font-bold text-[#29213A]">{user?.waterIntakeGlasses ? `${user.waterIntakeGlasses} glasses/day` : 'Not tracked'}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F3DDEB] shadow-soft space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#F7E7F0]">
              <h3 className="font-extrabold text-base text-[#29213A] flex items-center gap-2">
                <Target className="w-4 h-4 text-[#D94693]" />
                <span>Wellness Goals</span>
              </h3>
              <button
                onClick={() => openEditModal('goals')}
                className="text-xs font-bold text-[#D94693] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Edit2 className="w-3 h-3" /> Edit
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {Array.isArray(user?.wellnessGoals) && user.wellnessGoals.length > 0 ? (
                user.wellnessGoals.map((g, idx) => (
                  <span key={idx} className="px-3.5 py-1.5 rounded-full bg-[#FAF0F5] border border-[#F3DDEB] text-xs font-bold text-[#6B246B]">
                    {g}
                  </span>
                ))
              ) : (
                <p className="text-xs text-[#756D7A]">No wellness goals selected yet.</p>
              )}
              {user?.customWellnessGoal && (
                <span className="px-3.5 py-1.5 rounded-full bg-[#FCEBF4] border border-[#D94693]/30 text-xs font-bold text-[#D94693]">
                  {user.customWellnessGoal}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab: Medications */}
      {activeTab === 'medications' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F3DDEB] shadow-soft space-y-4">
          <h3 className="font-extrabold text-base text-[#29213A]">
            {isHi ? `दैनिक दवाइयां (${reminders.length})` : `Active Medication Reminders (${reminders.length})`}
          </h3>
          <div className="space-y-3">
            {reminders.map((r) => (
              <div key={r.id} className="p-3.5 rounded-2xl bg-[#FAF0F5] border border-[#F3DDEB] flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-[#29213A]">{r.name}</h4>
                  <p className="text-xs text-[#756D7A]">{r.instruction}</p>
                </div>
                <span className="text-xs font-bold text-[#6B246B]">{r.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-xs">
          <div className="bg-white rounded-3xl shadow-soft-lg border border-[#F3DDEB] max-w-lg w-full p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#F7E7F0]">
              <h3 className="text-lg font-extrabold text-[#29213A]">
                {editSection === 'personal' && 'Edit Body Details'}
                {editSection === 'medical' && 'Edit Medical Information'}
                {editSection === 'lifestyle' && 'Edit Lifestyle Information'}
                {editSection === 'goals' && 'Edit Wellness Goals'}
              </h3>
              <button onClick={() => setIsEditModalOpen(false)} className="p-1 rounded-lg text-[#756D7A] hover:bg-[#FAF0F5] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {formError}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-3.5 text-xs">
              {editSection === 'personal' && (
                <>
                  <div>
                    <label className="font-bold text-[#29213A] block mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-[#29213A] block mb-1">Age *</label>
                      <input
                        type="number"
                        min="1"
                        max="120"
                        value={formData.age || ''}
                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-[#29213A] block mb-1">Biological Sex</label>
                      <select
                        value={formData.biologicalSex || 'Prefer not to say'}
                        onChange={(e) => setFormData({ ...formData, biologicalSex: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                      >
                        <option value="Prefer not to say">Prefer not to say</option>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Non-binary">Non-binary</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-[#29213A] block mb-1">Height (cm) *</label>
                      <input
                        type="number"
                        min="50"
                        max="250"
                        step="0.1"
                        value={formData.heightCm || ''}
                        onChange={(e) => setFormData({ ...formData, heightCm: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-[#29213A] block mb-1">Weight (kg) *</label>
                      <input
                        type="number"
                        min="20"
                        max="300"
                        step="0.1"
                        value={formData.weightKg || ''}
                        onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {editSection === 'medical' && (
                <>
                  <div>
                    <label className="font-bold text-[#29213A] block mb-1">Medical Conditions (comma-separated, Optional)</label>
                    <input
                      type="text"
                      value={formData.medicalConditionsText || ''}
                      onChange={(e) => setFormData({ ...formData, medicalConditionsText: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#29213A] block mb-1">Allergies (Optional)</label>
                    <input
                      type="text"
                      value={formData.allergies || ''}
                      onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#29213A] block mb-1">Current Medications (Optional)</label>
                    <input
                      type="text"
                      value={formData.currentMedications || ''}
                      onChange={(e) => setFormData({ ...formData, currentMedications: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#29213A] block mb-1">Physical Limitations (Optional)</label>
                    <input
                      type="text"
                      value={formData.physicalLimitations || ''}
                      onChange={(e) => setFormData({ ...formData, physicalLimitations: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                    />
                  </div>
                </>
              )}

              {editSection === 'lifestyle' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-[#29213A] block mb-1">Avg Sleep (hrs/night) *</label>
                      <input
                        type="number"
                        min="0"
                        max="24"
                        step="0.5"
                        value={formData.avgSleepHours ?? ''}
                        onChange={(e) => setFormData({ ...formData, avgSleepHours: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-[#29213A] block mb-1">Daily Workload (hrs/day) *</label>
                      <input
                        type="number"
                        min="0"
                        max="24"
                        step="0.5"
                        value={formData.dailyWorkloadHours ?? ''}
                        onChange={(e) => setFormData({ ...formData, dailyWorkloadHours: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-[#29213A] block mb-1">Activity Level</label>
                      <select
                        value={formData.physicalActivityLevel || 'Moderate'}
                        onChange={(e) => setFormData({ ...formData, physicalActivityLevel: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                      >
                        <option value="Sedentary">Sedentary</option>
                        <option value="Light">Light</option>
                        <option value="Moderate">Moderate</option>
                        <option value="Active">Active</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-bold text-[#29213A] block mb-1">Stress Level</label>
                      <select
                        value={formData.stressLevel || 'Moderate'}
                        onChange={(e) => setFormData({ ...formData, stressLevel: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                      >
                        <option value="Low">Low</option>
                        <option value="Moderate">Moderate</option>
                        <option value="High">High</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {editSection === 'goals' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {GOAL_OPTIONS.map((goal) => {
                      const active = (formData.wellnessGoals || []).includes(goal);
                      return (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => toggleGoal(goal)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                            active
                              ? 'bg-[#D94693] text-white border-[#D94693]'
                              : 'bg-[#FAF0F5] text-[#6B246B] border-[#F3DDEB]'
                          }`}
                        >
                          {goal}
                        </button>
                      );
                    })}
                  </div>
                  <div>
                    <label className="font-bold text-[#29213A] block mb-1">Other Goal (Optional)</label>
                    <input
                      type="text"
                      value={formData.customWellnessGoal || ''}
                      onChange={(e) => setFormData({ ...formData, customWellnessGoal: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#F3DDEB] bg-[#FAF0F5]/50 focus:border-[#D94693] outline-none"
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-3 border-t border-[#F7E7F0]">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#EEDCE8] font-bold text-[#756D7A] hover:bg-[#FAF0F5] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white font-bold shadow-xs cursor-pointer disabled:opacity-60"
                >
                  {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                  <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
