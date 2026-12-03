import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import {
  User,
  HeartPulse,
  Activity,
  Target,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Edit2,
  Loader2,
  Lock
} from 'lucide-react';
import { SaarthiBrandLogo, FloralCornerSprig } from '../components/common/Illustrations';

const MEDICAL_CONDITION_OPTIONS = [
  'Knee or joint pain',
  'Lower back stiffness',
  'Hypertension (BP)',
  'Diabetes',
  'Thyroid',
  'Asthma / Breathing sensitivity',
  'Arthritis',
  'Migraine / Frequent headaches',
  'Sleep difficulty / Insomnia'
];

const CHRONIC_CONDITION_OPTIONS = [
  'Hypertension',
  'Type 2 Diabetes',
  'Osteoarthritis',
  'Hypothyroidism',
  'None / Prefer not to say'
];

const WELLNESS_GOAL_OPTIONS = [
  'Improve sleep',
  'Improve physical activity',
  'Manage stress',
  'Maintain a healthy routine',
  'Improve self-care consistency'
];

export default function OnboardingPage() {
  const { user, completeOnboarding, showToast } = useApp();
  const { language } = useLanguage();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSavedSuccess, setIsSavedSuccess] = useState(false);

  const [formData, setFormData] = useState({
    // Step 1: Basic Body Information
    name: user?.name && user.name !== 'Caregiver' ? user.name : '',
    age: user?.age || '',
    dateOfBirth: user?.dateOfBirth || '',
    biologicalSex: user?.biologicalSex || user?.gender || 'Prefer not to say',
    heightCm: user?.heightCm || '',
    weightKg: user?.weightKg || '',
    activityLevel: user?.activityLevel || 'Moderately Active',

    // Step 2: Medical Information (All Optional)
    medicalConditions: Array.isArray(user?.medicalConditions) ? user.medicalConditions : [],
    otherMedicalCondition: user?.otherMedicalCondition || '',
    chronicConditions: Array.isArray(user?.chronicConditions) ? user.chronicConditions : [],
    allergies: user?.allergies || '',
    currentMedications: user?.currentMedications || '',
    medicalHistory: user?.medicalHistory || '',
    physicalLimitations: user?.physicalLimitations || '',

    // Step 3: Lifestyle Information
    avgSleepHours: user?.avgSleepHours || '7',
    physicalActivityLevel: user?.physicalActivityLevel || 'Moderate',
    dailyWorkloadHours: user?.dailyWorkloadHours || '6',
    stressLevel: user?.stressLevel || 'Moderate',
    waterIntakeGlasses: user?.waterIntakeGlasses || '6',
    dailyRoutine: user?.dailyRoutine || '',

    // Step 4: Wellness Goals
    wellnessGoals: Array.isArray(user?.wellnessGoals) && user.wellnessGoals.length > 0
      ? user.wellnessGoals
      : ['Improve sleep', 'Manage stress'],
    customWellnessGoal: user?.customWellnessGoal || '',

    // Step 5: Privacy & Consent
    privacyConsentGiven: Boolean(user?.privacyConsentGiven),
    familySharingConsent: {
      overallWellness: true,
      mood: true,
      sleep: true,
      activity: true,
      medicationDetails: false,
      aiConversations: false,
      privateHealthNotes: false,
    },
  });

  const isHi = language === 'hi';

  const stepMeta = [
    { num: 1, title: isHi ? 'बुनियादी शारीरिक जानकारी' : 'Basic Body Information', icon: User },
    { num: 2, title: isHi ? 'चिकित्सा जानकारी (वैकल्पिक)' : 'Medical Information (Optional)', icon: HeartPulse },
    { num: 3, title: isHi ? 'जीवनशैली व दिनचर्या' : 'Lifestyle Information', icon: Activity },
    { num: 4, title: isHi ? 'स्वास्थ्य लक्ष्य' : 'Wellness Goals', icon: Target },
    { num: 5, title: isHi ? 'समीक्षा, सहमति व सहेजें' : 'Review & Save', icon: ShieldCheck },
  ];

  const toggleArrayItem = (field, value) => {
    setFormData((prev) => {
      const list = prev[field] || [];
      const exists = list.includes(value);
      return {
        ...prev,
        [field]: exists ? list.filter((item) => item !== value) : [...list, value],
      };
    });
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.name || !formData.name.trim()) {
        newErrors.name = isHi ? 'कृपया अपना पूरा नाम दर्ज करें।' : 'Full name is required.';
      }
      const ageNum = Number(formData.age);
      if (!formData.age || isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
        newErrors.age = isHi ? 'कृपया 1 से 120 के बीच सही आयु दर्ज करें।' : 'Please enter a valid age between 1 and 120.';
      }
      const heightNum = Number(formData.heightCm);
      if (!formData.heightCm || isNaN(heightNum) || heightNum < 50 || heightNum > 250) {
        newErrors.heightCm = isHi ? 'कृपया 50 से 250 सेमी के बीच सही ऊँचाई दर्ज करें।' : 'Please enter a valid height between 50 and 250 cm.';
      }
      const weightNum = Number(formData.weightKg);
      if (!formData.weightKg || isNaN(weightNum) || weightNum < 20 || weightNum > 300) {
        newErrors.weightKg = isHi ? 'कृपया 20 से 300 किग्रा के बीच सही वज़न दर्ज करें।' : 'Please enter a valid weight between 20 and 300 kg.';
      }
    }

    if (step === 3) {
      const sleepNum = Number(formData.avgSleepHours);
      if (formData.avgSleepHours === '' || isNaN(sleepNum) || sleepNum < 0 || sleepNum > 24) {
        newErrors.avgSleepHours = isHi ? 'नींद की अवधि 0 से 24 घंटे के बीच होनी चाहिए।' : 'Sleep duration must be between 0 and 24 hours.';
      }
      const workNum = Number(formData.dailyWorkloadHours);
      if (formData.dailyWorkloadHours === '' || isNaN(workNum) || workNum < 0 || workNum > 24) {
        newErrors.dailyWorkloadHours = isHi ? 'दैनिक कार्यभार 0 से 24 घंटे के बीच होना चाहिए।' : 'Daily workload must be between 0 and 24 hours.';
      }
      if (formData.waterIntakeGlasses !== '') {
        const waterNum = Number(formData.waterIntakeGlasses);
        if (isNaN(waterNum) || waterNum < 0 || waterNum > 30) {
          newErrors.waterIntakeGlasses = isHi ? 'पानी की मात्रा 0 से 30 गिलास के बीच होनी चाहिए।' : 'Water intake must be between 0 and 30 glasses.';
        }
      }
    }

    if (step === 4) {
      if ((!formData.wellnessGoals || formData.wellnessGoals.length === 0) && !formData.customWellnessGoal.trim()) {
        newErrors.wellnessGoals = isHi ? 'कृपया कम से कम एक स्वास्थ्य लक्ष्य चुनें।' : 'Please select at least one wellness goal or add your own.';
      }
    }

    if (step === 5) {
      if (!formData.privacyConsentGiven) {
        newErrors.privacyConsentGiven = isHi
          ? 'प्रोफ़ाइल सहेजने के लिए कृपया गोपनीयता सहमति दें।'
          : 'Please provide explicit consent to process your health profile.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    setSubmitError(null);
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(totalSteps, prev + 1));
    }
  };

  const handleBack = () => {
    setErrors({});
    setSubmitError(null);
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleSaveProfile = async () => {
    setSubmitError(null);
    if (!validateStep(1) || !validateStep(3) || !validateStep(4) || !validateStep(5)) {
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        name: formData.name.trim(),
        age: Number(formData.age),
        dateOfBirth: formData.dateOfBirth || null,
        biologicalSex: formData.biologicalSex,
        gender: formData.biologicalSex,
        heightCm: Number(formData.heightCm),
        weightKg: Number(formData.weightKg),
        activityLevel: formData.activityLevel,
        medicalConditions: formData.medicalConditions,
        otherMedicalCondition: formData.otherMedicalCondition.trim() || null,
        chronicConditions: formData.chronicConditions,
        allergies: formData.allergies.trim() || null,
        currentMedications: formData.currentMedications.trim() || null,
        medicalHistory: formData.medicalHistory.trim() || null,
        physicalLimitations: formData.physicalLimitations.trim() || null,
        avgSleepHours: Number(formData.avgSleepHours),
        physicalActivityLevel: formData.physicalActivityLevel,
        dailyWorkloadHours: Number(formData.dailyWorkloadHours),
        workHours: Number(formData.dailyWorkloadHours),
        stressLevel: formData.stressLevel,
        waterIntakeGlasses: formData.waterIntakeGlasses !== '' ? Number(formData.waterIntakeGlasses) : null,
        dailyRoutine: formData.dailyRoutine.trim() || null,
        wellnessGoals: formData.wellnessGoals,
        customWellnessGoal: formData.customWellnessGoal.trim() || null,
        privacyConsentGiven: formData.privacyConsentGiven,
        familySharingConsent: formData.familySharingConsent,
      };

      await completeOnboarding(payload);
      setIsSavedSuccess(true);
      showToast(
        isHi ? 'आपकी स्वास्थ्य प्रोफ़ाइल सफलतापूर्वक सहेजी गई! 💗' : 'Health profile saved! Personalized wellness insights unlocked. 💗',
        'success'
      );
      setTimeout(() => {
        navigate('/dashboard');
      }, 900);
    } catch (err) {
      console.error('Onboarding save failed:', err);
      setSubmitError(err.message || 'Could not save your profile to the server. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const ActiveIcon = stepMeta[currentStep - 1].icon;

  return (
    <div className="min-h-screen bg-[#FAF0F5] flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-4 right-4 pointer-events-none opacity-35">
        <FloralCornerSprig className="w-24 h-24 text-[#D94693]" />
      </div>
      <div className="absolute bottom-4 left-4 rotate-180 pointer-events-none opacity-35">
        <FloralCornerSprig className="w-24 h-24 text-[#D94693]" />
      </div>

      <div className="max-w-2xl w-full mx-auto space-y-6 z-10">
        {/* Header & Progress */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <SaarthiBrandLogo className="scale-105" />
          </div>
          <p className="text-xs sm:text-sm text-[#756D7A] font-medium">
            {isHi
              ? 'अपने स्वास्थ्य प्रोफ़ाइल को पूरा करें ताकि सारथी आपको सही सुझाव दे सके।'
              : 'Complete your personalized health profile so Saarthi can tailor wellness insights safely for you.'}
          </p>

          {/* Progress Bar */}
          <div className="pt-1 space-y-2">
            <div className="flex justify-between text-xs font-bold text-[#6B246B]">
              <span>Step {currentStep} of {totalSteps}</span>
              <span>{Math.round((currentStep / totalSteps) * 100)}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-white border border-[#F3DDEB] overflow-hidden">
              <div
                className="h-full bg-[#D94693] transition-all duration-300 rounded-full"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>

            {/* Step Pills */}
            <div className="grid grid-cols-5 gap-1.5 pt-1">
              {stepMeta.map((s) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => s.num < currentStep && setCurrentStep(s.num)}
                  disabled={s.num > currentStep}
                  className={`py-1.5 px-1 rounded-xl text-[10px] sm:text-xs font-bold transition-all truncate ${
                    currentStep === s.num
                      ? 'bg-[#D94693] text-white shadow-xs'
                      : s.num < currentStep
                      ? 'bg-white text-[#6B246B] border border-[#F3DDEB] hover:bg-[#FCEBF4] cursor-pointer'
                      : 'bg-white/50 text-[#8A7E91] border border-transparent cursor-not-allowed'
                  }`}
                >
                  {s.num}. {s.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 shadow-soft-lg border border-[#F3DDEB] space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-[#F7E7F0]">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF0F5] border border-[#F3DDEB] flex items-center justify-center text-[#D94693] shrink-0">
              <ActiveIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#29213A]">
                {stepMeta[currentStep - 1].title}
              </h2>
              <p className="text-xs text-[#756D7A]">
                {currentStep === 2
                  ? 'All medical fields are optional. Share only what you feel comfortable sharing.'
                  : currentStep === 5
                  ? 'Review your details, confirm privacy consent, and save your profile.'
                  : 'Required fields are marked with *'}
              </p>
            </div>
          </div>

          {submitError && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          {isSavedSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Profile saved to database! Redirecting to your personalized dashboard...</span>
            </div>
          )}

          {/* STEP 1: Basic Body Information */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#29213A] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                />
                {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    Age (years) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    placeholder="e.g., 45"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  />
                  {errors.age && <p className="text-xs text-rose-600 mt-1">{errors.age}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    Date of Birth <span className="text-[#8A7E91] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    Height (cm) *
                  </label>
                  <input
                    type="number"
                    min="50"
                    max="250"
                    step="0.1"
                    value={formData.heightCm}
                    onChange={(e) => setFormData({ ...formData, heightCm: e.target.value })}
                    placeholder="e.g., 160"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  />
                  {errors.heightCm && <p className="text-xs text-rose-600 mt-1">{errors.heightCm}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    Weight (kg) *
                  </label>
                  <input
                    type="number"
                    min="20"
                    max="300"
                    step="0.1"
                    value={formData.weightKg}
                    onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })}
                    placeholder="e.g., 60"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  />
                  {errors.weightKg && <p className="text-xs text-rose-600 mt-1">{errors.weightKg}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    Biological Sex <span className="text-[#8A7E91] font-normal">(Optional)</span>
                  </label>
                  <select
                    value={formData.biologicalSex}
                    onChange={(e) => setFormData({ ...formData, biologicalSex: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  >
                    <option value="Prefer not to say">Prefer not to say</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Non-binary">Non-binary</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    General Activity Level <span className="text-[#8A7E91] font-normal">(Optional)</span>
                  </label>
                  <select
                    value={formData.activityLevel}
                    onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  >
                    <option value="Sedentary">Sedentary (Mostly seated)</option>
                    <option value="Lightly Active">Lightly Active</option>
                    <option value="Moderately Active">Moderately Active</option>
                    <option value="Very Active">Very Active</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Medical Information (Optional) */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#29213A] mb-2">
                  Existing Medical Conditions <span className="text-[#8A7E91] font-normal">(Optional — select any that apply)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {MEDICAL_CONDITION_OPTIONS.map((cond) => {
                    const active = formData.medicalConditions.includes(cond);
                    return (
                      <button
                        key={cond}
                        type="button"
                        onClick={() => toggleArrayItem('medicalConditions', cond)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#D94693] text-white border-[#D94693] shadow-xs'
                            : 'bg-[#FAF0F5] text-[#6B246B] border-[#F3DDEB] hover:border-[#D94693]'
                        }`}
                      >
                        {cond}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={formData.otherMedicalCondition}
                  onChange={(e) => setFormData({ ...formData, otherMedicalCondition: e.target.value })}
                  placeholder="Other condition (Optional)"
                  className="mt-2.5 w-full px-4 py-2 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-xs text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213A] mb-2">
                  Chronic Conditions <span className="text-[#8A7E91] font-normal">(Optional)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {CHRONIC_CONDITION_OPTIONS.map((cond) => {
                    const active = formData.chronicConditions.includes(cond);
                    return (
                      <button
                        key={cond}
                        type="button"
                        onClick={() => toggleArrayItem('chronicConditions', cond)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#6B246B] text-white border-[#6B246B]'
                            : 'bg-white text-[#756D7A] border-[#F3DDEB] hover:border-[#6B246B]'
                        }`}
                      >
                        {cond}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    Allergies <span className="text-[#8A7E91] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.allergies}
                    onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                    placeholder="e.g., Dust, Penicillin, None"
                    className="w-full px-4 py-2 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-xs text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    Current Medications <span className="text-[#8A7E91] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.currentMedications}
                    onChange={(e) => setFormData({ ...formData, currentMedications: e.target.value })}
                    placeholder="e.g., Vitamin D3, Calcium"
                    className="w-full px-4 py-2 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-xs text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213A] mb-1">
                  Physical Limitations Affecting Daily Activity <span className="text-[#8A7E91] font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.physicalLimitations}
                  onChange={(e) => setFormData({ ...formData, physicalLimitations: e.target.value })}
                  placeholder="e.g., Difficulty climbing stairs or lifting heavy items"
                  className="w-full px-4 py-2 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-xs text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213A] mb-1">
                  Relevant Medical History <span className="text-[#8A7E91] font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={2}
                  value={formData.medicalHistory}
                  onChange={(e) => setFormData({ ...formData, medicalHistory: e.target.value })}
                  placeholder="Any surgeries, past conditions, or comfort notes..."
                  className="w-full px-4 py-2 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-xs text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                />
              </div>
            </div>
          )}

          {/* STEP 3: Lifestyle Information */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    Average Sleep Duration (hours/night) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="24"
                    step="0.5"
                    value={formData.avgSleepHours}
                    onChange={(e) => setFormData({ ...formData, avgSleepHours: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  />
                  {errors.avgSleepHours && <p className="text-xs text-rose-600 mt-1">{errors.avgSleepHours}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    Daily Caregiving / Work Workload (hours/day) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="24"
                    step="0.5"
                    value={formData.dailyWorkloadHours}
                    onChange={(e) => setFormData({ ...formData, dailyWorkloadHours: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  />
                  {errors.dailyWorkloadHours && <p className="text-xs text-rose-600 mt-1">{errors.dailyWorkloadHours}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    Physical Activity Level *
                  </label>
                  <select
                    value={formData.physicalActivityLevel}
                    onChange={(e) => setFormData({ ...formData, physicalActivityLevel: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  >
                    <option value="Sedentary">Sedentary (Minimal movement)</option>
                    <option value="Light">Light (Short walks / chores)</option>
                    <option value="Moderate">Moderate (Regular walks / stretches)</option>
                    <option value="Active">Active (Daily structured exercise)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    Current Stress Level *
                  </label>
                  <select
                    value={formData.stressLevel}
                    onChange={(e) => setFormData({ ...formData, stressLevel: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  >
                    <option value="Low">Low (Manageable)</option>
                    <option value="Moderate">Moderate (Occasional strain)</option>
                    <option value="High">High (Frequent overwhelm)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    Water Intake (glasses/day) <span className="text-[#8A7E91] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="30"
                    value={formData.waterIntakeGlasses}
                    onChange={(e) => setFormData({ ...formData, waterIntakeGlasses: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  />
                  {errors.waterIntakeGlasses && <p className="text-xs text-rose-600 mt-1">{errors.waterIntakeGlasses}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#29213A] mb-1">
                    General Daily Routine <span className="text-[#8A7E91] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.dailyRoutine}
                    onChange={(e) => setFormData({ ...formData, dailyRoutine: e.target.value })}
                    placeholder="e.g., Morning cooking, afternoon care, evening walk"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Wellness Goals */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <p className="text-xs text-[#756D7A]">
                Select the wellness areas you want Saarthi to prioritize in your daily recommendations:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {WELLNESS_GOAL_OPTIONS.map((goal) => {
                  const selected = formData.wellnessGoals.includes(goal);
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => toggleArrayItem('wellnessGoals', goal)}
                      className={`p-3.5 rounded-2xl border text-left text-xs sm:text-sm font-bold flex items-center justify-between transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#FAF0F5] border-[#D94693] text-[#6B246B] shadow-xs'
                          : 'bg-white border-[#F3DDEB] text-[#756D7A] hover:border-[#D94693]'
                      }`}
                    >
                      <span>{goal}</span>
                      {selected && <CheckCircle2 className="w-4 h-4 text-[#D94693] shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213A] mb-1">
                  Other Personal Wellness Goal <span className="text-[#8A7E91] font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.customWellnessGoal}
                  onChange={(e) => setFormData({ ...formData, customWellnessGoal: e.target.value })}
                  placeholder="e.g., Reduce afternoon knee fatigue"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] focus:bg-white focus:border-[#D94693] outline-none"
                />
              </div>
              {errors.wellnessGoals && <p className="text-xs text-rose-600">{errors.wellnessGoals}</p>}
            </div>
          )}

          {/* STEP 5: Review, Privacy Consent & Save */}
          {currentStep === 5 && (
            <div className="space-y-4">
              {/* Summary Sections with Edit Buttons */}
              <div className="space-y-3 text-xs">
                <div className="p-4 rounded-2xl bg-[#FAF0F5] border border-[#F3DDEB] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-[#6B246B]">1. Body Information</span>
                    <button type="button" onClick={() => setCurrentStep(1)} className="text-[#D94693] font-bold flex items-center gap-1 hover:underline cursor-pointer">
                      <Edit2 className="w-3 h-3" /> Edit
                    </button>
                  </div>
                  <p className="text-[#29213A]">
                    <strong>{formData.name}</strong> • Age {formData.age} • {formData.heightCm} cm • {formData.weightKg} kg • {formData.biologicalSex}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF0F5] border border-[#F3DDEB] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-[#6B246B]">2. Medical Information (Optional)</span>
                    <button type="button" onClick={() => setCurrentStep(2)} className="text-[#D94693] font-bold flex items-center gap-1 hover:underline cursor-pointer">
                      <Edit2 className="w-3 h-3" /> Edit
                    </button>
                  </div>
                  <p className="text-[#29213A]">
                    Conditions: {formData.medicalConditions.length > 0 ? formData.medicalConditions.join(', ') : 'None shared'}
                    {formData.otherMedicalCondition ? `, ${formData.otherMedicalCondition}` : ''}
                  </p>
                  {(formData.allergies || formData.currentMedications) && (
                    <p className="text-[#756D7A]">
                      {formData.allergies ? `Allergies: ${formData.allergies} ` : ''}
                      {formData.currentMedications ? `• Medications: ${formData.currentMedications}` : ''}
                    </p>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF0F5] border border-[#F3DDEB] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-[#6B246B]">3. Lifestyle & Goals</span>
                    <button type="button" onClick={() => setCurrentStep(3)} className="text-[#D94693] font-bold flex items-center gap-1 hover:underline cursor-pointer">
                      <Edit2 className="w-3 h-3" /> Edit
                    </button>
                  </div>
                  <p className="text-[#29213A]">
                    Sleep: {formData.avgSleepHours}h/night • Activity: {formData.physicalActivityLevel} • Workload: {formData.dailyWorkloadHours}h/day • Stress: {formData.stressLevel}
                  </p>
                  <p className="text-[#756D7A]">
                    Goals: {[...formData.wellnessGoals, formData.customWellnessGoal].filter(Boolean).join(', ')}
                  </p>
                </div>
              </div>

              {/* Privacy Explanation & Consent */}
              <div className="p-4 rounded-2xl bg-[#FFF9F8] border border-[#F3DDEB] space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-[#D94693] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="font-bold text-[#29213A]">Why we collect this & Privacy Control</h4>
                    <p className="text-[#756D7A] leading-relaxed">
                      Saarthi uses your lifestyle and wellness context solely to compute non-diagnostic burnout insights and safe self-care recommendations. Your private medical notes and medications are <strong>never</strong> shared on the Family Dashboard unless you explicitly allow it.
                    </p>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={formData.privacyConsentGiven}
                    onChange={(e) => setFormData({ ...formData, privacyConsentGiven: e.target.checked })}
                    className="mt-0.5 accent-[#D94693] w-4 h-4 rounded cursor-pointer"
                  />
                  <span className="font-semibold text-[#29213A]">
                    I consent to Saarthi securely storing and using my health profile to generate personalized, non-diagnostic wellness insights. *
                  </span>
                </label>
                {errors.privacyConsentGiven && (
                  <p className="text-xs text-rose-600 font-semibold">{errors.privacyConsentGiven}</p>
                )}

                <label className="flex items-center justify-between pt-2 border-t border-[#F7E7F0] cursor-pointer">
                  <span className="text-[#756D7A] font-medium">
                    Share general wellness status (sleep & activity) with Family Guardian
                  </span>
                  <input
                    type="checkbox"
                    checked={formData.familySharingConsent.overallWellness}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        familySharingConsent: {
                          ...formData.familySharingConsent,
                          overallWellness: e.target.checked,
                          sleep: e.target.checked,
                          activity: e.target.checked,
                        },
                      })
                    }
                    className="accent-[#D94693] w-4 h-4 cursor-pointer"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-[#F7E7F0]">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                disabled={isSaving}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#EEDCE8] text-xs sm:text-sm font-bold text-[#756D7A] hover:bg-[#FAF0F5] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {currentStep < totalSteps ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white text-xs sm:text-sm font-bold shadow-soft cursor-pointer transition-all"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSaveProfile}
                disabled={isSaving || isSavedSuccess}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D94693] hover:bg-[#BF2676] disabled:opacity-60 text-white text-xs sm:text-sm font-bold shadow-soft cursor-pointer transition-all"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving Profile...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Save Profile</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
