import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/apiClient';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { SaarthiBrandLogo, FloralCornerSprig } from '../components/common/Illustrations';

export default function SignupPage() {
  const { updateUser, login, showToast } = useApp();
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const [role, setRole] = useState('Caregiver');
  const [fullName, setFullName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState(null);

  const handleSignup = async (e) => {
    e.preventDefault();
    setFormError(null);
    const cleanName = fullName.trim();
    if (!cleanName) {
      const msg = language === 'hi' ? 'कृपया अपना नाम दर्ज करें' : 'Please enter your name';
      setFormError(msg);
      showToast(msg, 'error');
      return;
    }
    if (password !== confirmPassword) {
      const msg = language === 'hi' ? 'पासवर्ड मेल नहीं खाते' : 'Passwords do not match';
      setFormError(msg);
      showToast(msg, 'error');
      return;
    }

    setIsLoading(true);
    const chosenRole = role === 'Guardian' ? 'guardian' : 'caregiver';

    try {
      const regRes = await api.auth.register(
        emailOrPhone.trim(),
        password,
        cleanName,
        chosenRole
      );
      if (regRes?.token) {
        sessionStorage.setItem('saarthi_auth_token', regRes.token);
      }
    } catch (err) {
      setIsLoading(false);
      let errMsg = language === 'hi' ? 'खाता बनाने में त्रुटि हुई' : 'Could not create account. Please try again.';
      if (err.message?.includes('already exists')) {
        errMsg = language === 'hi'
          ? 'इस ईमेल से खाता पहले से मौजूद है। कृपया लॉग इन करें।'
          : 'An account with this email already exists. Please log in.';
      }
      setFormError(errMsg);
      showToast(errMsg, 'error');
      return;
    }

    const loginResult = await login(emailOrPhone.trim(), password, chosenRole, cleanName);
    setIsLoading(false);
    if (chosenRole === 'guardian') {
      navigate('/guardian');
    } else if (!loginResult?.profileCompleted) {
      navigate('/onboarding');
    } else {
      navigate('/dashboard');
    }
  };

  const isHi = language === 'hi';

  return (
    <div className="min-h-screen bg-[#FAF0F5] flex items-center justify-center p-4 sm:p-8 font-sans relative overflow-hidden">
      {/* Decorative Floral Sprigs in Corners */}
      <div className="absolute top-4 right-4 pointer-events-none opacity-40">
        <FloralCornerSprig className="w-24 h-24 text-[#D94693]" />
      </div>
      <div className="absolute bottom-4 left-4 rotate-180 pointer-events-none opacity-40">
        <FloralCornerSprig className="w-24 h-24 text-[#D94693]" />
      </div>

      <div className="w-full max-w-lg bg-white rounded-3xl sm:rounded-4xl shadow-soft-lg border border-[#F3DDEB] p-8 sm:p-11 z-10 space-y-6">
        {/* Top Header & Language Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col space-y-1">
            <SaarthiBrandLogo className="scale-100" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight pt-2">
              {t('signupTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-[#756D7A]">
              {t('signupSubtitle')}
            </p>
          </div>

          <div className="flex items-center bg-[#FAF0F5] border border-[#F3DDEB] rounded-full p-1 text-xs font-bold shrink-0 self-start">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                language === 'en' ? 'bg-[#D94693] text-white' : 'text-[#756D7A]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                language === 'hi' ? 'bg-[#D94693] text-white' : 'text-[#756D7A]'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        {/* Role Toggle Selector */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-[#29213A]">
            {t('loginRoleSelect')}
          </label>
          <div className="grid grid-cols-2 gap-3 p-1.5 rounded-full bg-[#FAF0F5] border border-[#EEDCE8]">
            <button
              type="button"
              onClick={() => setRole('Caregiver')}
              className={`py-2 px-4 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                role === 'Caregiver'
                  ? 'bg-[#D94693] text-white shadow-soft'
                  : 'text-[#756D7A] hover:text-[#29213A]'
              }`}
            >
              {t('caregiver')}
            </button>
            <button
              type="button"
              onClick={() => setRole('Guardian')}
              className={`py-2 px-4 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                role === 'Guardian'
                  ? 'bg-[#D94693] text-white shadow-soft'
                  : 'text-[#756D7A] hover:text-[#29213A]'
              }`}
            >
              {t('guardian')}
            </button>
          </div>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleSignup} className="space-y-3.5 pt-1">
          {formError && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold text-center">
              {formError}
            </div>
          )}
          {/* Full Name */}
          <div className="relative flex items-center">
            <User className="w-4 h-4 text-[#756D7A] absolute left-4 pointer-events-none" />
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t('signupNamePlaceholder')}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] placeholder-[#8A7E91] focus:bg-white focus:border-[#D94693] focus:ring-2 focus:ring-[#F8D6E8] outline-none transition-all"
            />
          </div>

          {/* Email or Phone */}
          <div className="relative flex items-center">
            <Mail className="w-4 h-4 text-[#756D7A] absolute left-4 pointer-events-none" />
            <input
              type="text"
              required
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              placeholder={t('loginEmailLabel')}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] placeholder-[#8A7E91] focus:bg-white focus:border-[#D94693] focus:ring-2 focus:ring-[#F8D6E8] outline-none transition-all"
            />
          </div>

          {/* Password */}
          <div className="relative flex items-center">
            <Lock className="w-4 h-4 text-[#756D7A] absolute left-4 pointer-events-none" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('loginPasswordLabel')}
              className="w-full pl-11 pr-11 py-3 rounded-full bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] placeholder-[#8A7E91] focus:bg-white focus:border-[#D94693] focus:ring-2 focus:ring-[#F8D6E8] outline-none transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 text-[#756D7A] hover:text-[#29213A] transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative flex items-center">
            <Lock className="w-4 h-4 text-[#756D7A] absolute left-4 pointer-events-none" />
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder={isHi ? 'पासवर्ड की पुष्टि करें' : 'Confirm Password'}
              className="w-full pl-11 pr-11 py-3 rounded-full bg-[#FAF0F5]/50 border border-[#EEDCE8] text-sm text-[#29213A] placeholder-[#8A7E91] focus:bg-white focus:border-[#D94693] focus:ring-2 focus:ring-[#F8D6E8] outline-none transition-all"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 text-[#756D7A] hover:text-[#29213A] transition-colors cursor-pointer"
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Sign Up Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white font-bold text-sm sm:text-base shadow-soft hover:shadow-soft-lg active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <span>{t('signupBtn')}</span>
              )}
            </button>
          </div>

          <p className="text-[11px] text-[#756D7A] text-center leading-snug px-2">
            {isHi ? 'साइन अप करके आप हमारी सेवा की शर्तों और गोपनीयता नीति से सहमत होते हैं।' : 'By signing up, you agree to our Terms & Conditions and Privacy Policy.'}
          </p>
        </form>

        <p className="text-center text-xs text-[#756D7A] pt-1">
          {t('signupHasAccount')}{' '}
          <Link to="/login" className="font-bold text-[#D94693] hover:underline">
            {t('signupLoginLink')}
          </Link>
        </p>
      </div>
    </div>
  );
}
