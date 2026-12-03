import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { Mail, Lock, Eye, EyeOff, ShieldCheck, Heart, ArrowRight } from 'lucide-react';
import {
  SaarthiBrandLogo,
  WomanDrinkingTeaIllustration,
  FloralCornerSprig
} from '../components/common/Illustrations';

export default function LoginPage() {
  const [emailOrPhone, setEmailOrPhone] = useState('caregiver@saarthi.demo');
  const [password, setPassword] = useState('demo123');
  const [selectedRole, setSelectedRole] = useState('caregiver'); // 'caregiver' or 'guardian'
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useApp();
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e?.preventDefault();
    setIsLoading(true);

    let role = selectedRole;
    if (emailOrPhone.toLowerCase().includes('guardian')) {
      role = 'guardian';
    }

    const result = await login(emailOrPhone, password, role);
    setIsLoading(false);

    if (role === 'guardian') {
      navigate('/guardian');
    } else if (result && result.profileCompleted === false) {
      navigate('/onboarding');
    } else {
      navigate('/dashboard');
    }
  };

  const handleQuickDemo = async (role) => {
    if (role === 'guardian') {
      setEmailOrPhone('guardian@saarthi.demo');
      setPassword('demo123');
      setSelectedRole('guardian');
      await login('guardian@saarthi.demo', 'demo123', 'guardian');
      navigate('/guardian');
    } else {
      setEmailOrPhone('caregiver@saarthi.demo');
      setPassword('demo123');
      setSelectedRole('caregiver');
      await login('caregiver@saarthi.demo', 'demo123', 'caregiver');
      navigate('/dashboard');
    }
  };

  const isHi = language === 'hi';

  return (
    <div className="min-h-screen bg-[#FAF0F5] flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="w-full max-w-5xl bg-white rounded-3xl sm:rounded-4xl shadow-soft-lg border border-[#F3DDEB] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        {/* LEFT SECTION (Branding + Woman Drinking Tea Illustration) */}
        <div className="lg:col-span-6 bg-[#FCEBF4]/90 p-8 sm:p-12 flex flex-col items-center justify-between text-center relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#F3DDEB]">
          {/* Subtle Decorative Floral Corners */}
          <div className="absolute top-0 left-0 p-4 opacity-40 pointer-events-none">
            <FloralCornerSprig className="w-16 h-16 text-[#D94693]" />
          </div>
          <div className="absolute bottom-0 right-0 p-4 rotate-180 opacity-40 pointer-events-none">
            <FloralCornerSprig className="w-16 h-16 text-[#D94693]" />
          </div>

          {/* Logo & Tagline Header */}
          <div className="space-y-2 z-10 pt-2">
            <SaarthiBrandLogo className="scale-110" />

            <p className="text-sm sm:text-base font-serif italic text-[#6B246B] font-medium pt-2 max-w-xs mx-auto leading-snug">
              {isHi ? 'क्योंकि आप सबका ध्यान रखती हैं, और आपको भी देखभाल की आवश्यकता है।' : 'Because you care, and you deserve care too.'}
            </p>

            <span className="inline-block text-[11px] font-bold text-[#8C3A5A] uppercase tracking-wider bg-white/70 px-3 py-1 rounded-full border border-[#F3DDEB]/80 mt-1">
              {t('appTagline')}
            </span>
          </div>

          {/* Peaceful Woman Drinking Tea Illustration */}
          <div className="my-4 z-10 w-full flex items-center justify-center">
            <WomanDrinkingTeaIllustration className="w-64 sm:w-72" />
          </div>

          <p className="text-xs text-[#756D7A] max-w-xs z-10 italic">
            {isHi ? 'आपकी सेहत का ख्याल, ताकि आप अपनों का ख्याल रख सकें। 💗' : 'Taking care of you, so you can continue to care for those you love. 💗'}
          </p>
        </div>

        {/* RIGHT SECTION (Welcome Back Login Card) */}
        <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center bg-white">
          <div className="max-w-md w-full mx-auto space-y-6">
            {/* Top Bar with Language Switcher */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight">
                  {t('loginTitle')}
                </h2>
                <p className="text-xs sm:text-sm text-[#756D7A]">
                  {t('loginSubtitle')}
                </p>
              </div>

              {/* Language Switcher */}
              <div className="flex items-center bg-[#FAF0F5] border border-[#F3DDEB] rounded-full p-1 text-xs font-bold shrink-0">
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

            {/* Quick Demo One-Click Fillers */}
            <div className="p-3 rounded-2xl bg-[#FAF0F5] border border-[#F3DDEB] space-y-2">
              <span className="text-[11px] font-bold text-[#6B246B] block">
                {isHi ? 'एक-क्लिक डेमो लॉगिन:' : 'Quick Demo Logins:'}
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemo('caregiver')}
                  className="px-3 py-2 rounded-xl bg-white hover:bg-[#FCEBF4] text-[#D94693] border border-[#F3DDEB] text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5 fill-[#D94693]" />
                  <span>{t('caregiver')} ({t('caregiverName')})</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemo('guardian')}
                  className="px-3 py-2 rounded-xl bg-white hover:bg-purple-50 text-purple-700 border border-purple-200 text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{t('guardian')} ({t('guardianName')})</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 pt-1">
              {/* Role Selection Toggle */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#29213A]">{t('loginRoleSelect')}</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRole('caregiver');
                      if (emailOrPhone.includes('guardian')) setEmailOrPhone('caregiver@saarthi.demo');
                    }}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                      selectedRole === 'caregiver'
                        ? 'bg-[#FAF0F5] border-[#D94693] text-[#D94693]'
                        : 'bg-white border-[#F3DDEB] text-[#756D7A]'
                    }`}
                  >
                    {t('caregiver')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRole('guardian');
                      if (emailOrPhone.includes('caregiver')) setEmailOrPhone('guardian@saarthi.demo');
                    }}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                      selectedRole === 'guardian'
                        ? 'bg-purple-50 border-purple-500 text-purple-700'
                        : 'bg-white border-[#F3DDEB] text-[#756D7A]'
                    }`}
                  >
                    {t('guardian')}
                  </button>
                </div>
              </div>

              {/* Email / Phone input */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#29213A]">{t('loginEmailLabel')}</label>
                <div className="relative flex items-center">
                  <Mail className="w-4 h-4 text-[#756D7A] absolute left-4 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                    placeholder={t('loginEmailPlaceholder')}
                    className="w-full bg-[#FAF0F5] border border-[#F3DDEB] rounded-full pl-11 pr-4 py-3 text-xs sm:text-sm text-[#29213A] placeholder-[#8A7E91] focus:outline-none focus:ring-2 focus:ring-[#D94693]/20 focus:border-[#D94693] transition-all"
                  />
                </div>
              </div>

              {/* Password input */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#29213A]">{t('loginPasswordLabel')}</label>
                <div className="relative flex items-center">
                  <Lock className="w-4 h-4 text-[#756D7A] absolute left-4 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t('loginPasswordPlaceholder')}
                    className="w-full bg-[#FAF0F5] border border-[#F3DDEB] rounded-full pl-11 pr-11 py-3 text-xs sm:text-sm text-[#29213A] placeholder-[#8A7E91] focus:outline-none focus:ring-2 focus:ring-[#D94693]/20 focus:border-[#D94693] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 text-[#756D7A] hover:text-[#29213A] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-full bg-[#D94693] hover:bg-[#BF2676] disabled:opacity-50 text-white font-bold text-sm shadow-soft hover:shadow-soft-lg active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isLoading ? t('loading') : t('loginBtn')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Bottom link to Signup */}
            <div className="text-center text-xs text-[#756D7A] pt-2 border-t border-[#F5E6F0]">
              {t('loginNoAccount')}{' '}
              <Link to="/signup" className="text-[#D94693] font-bold hover:underline">
                {t('loginSignUpLink')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
