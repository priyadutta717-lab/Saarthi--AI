import React, { useState, useRef, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, Menu, Check, User, Heart, Settings, LogOut, ShieldCheck, Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { MeenaJiAvatar, PriyaAvatar } from './Illustrations';

export default function TopBar({ onOpenMobileMenu }) {
  const { user, reminders, authRole, switchRole, logout } = useApp();
  const { language, setLanguage, toggleLanguage, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

  const isGuardian = authRole === 'guardian';

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSwitchRole = (newRole) => {
    switchRole(newRole);
    setProfileDropdownOpen(false);
    if (newRole === 'guardian') {
      navigate('/guardian');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex items-center justify-between py-3.5 px-4 sm:px-8 border-b border-[#F2DFEB]/60 bg-[#FAF0F5]/80 backdrop-blur-xs sticky top-0 z-30">
      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 lg:hidden">
        <button
          onClick={onOpenMobileMenu}
          className="p-2 rounded-xl bg-white text-[#6B246B] border border-[#F2DFEB] shadow-xs"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="font-script text-2xl font-bold text-[#6B246B]" style={{ fontFamily: '"Dancing Script", cursive' }}>
          Saarthi
        </span>
      </div>

      {/* Role Badge Indicator */}
      <div className="hidden sm:flex items-center gap-2">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-xs ${
          isGuardian
            ? 'bg-purple-50 text-purple-700 border-purple-200'
            : 'bg-[#FAF0F5] text-[#D94693] border-[#F3DDEB]'
        }`}>
          {isGuardian ? <ShieldCheck className="w-3.5 h-3.5" /> : <Heart className="w-3.5 h-3.5 fill-[#D94693]" />}
          <span>{t('activePortal')}: {isGuardian ? `${t('guardian')} (${t('guardianName')})` : `${t('caregiver')} (${t('caregiverName')})`}</span>
        </span>
      </div>

      {/* Right Side: Language Switcher + Notification Icon + Profile Dropdown */}
      <div className="flex items-center gap-2.5 sm:gap-4 ml-auto">
        {/* Prominent Language Switcher Toggle */}
        <div className="flex items-center bg-white border border-[#F2DFEB] rounded-full p-1 shadow-soft">
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-all ${
              language === 'en'
                ? 'bg-[#D94693] text-white shadow-xs'
                : 'text-[#756D7A] hover:text-[#29213A]'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLanguage('hi')}
            className={`px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold transition-all ${
              language === 'hi'
                ? 'bg-[#D94693] text-white shadow-xs'
                : 'text-[#756D7A] hover:text-[#29213A]'
            }`}
          >
            हिन्दी
          </button>
        </div>

        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="w-10 h-10 rounded-full bg-white border border-[#F2DFEB] shadow-soft flex items-center justify-center text-[#6B246B] hover:text-[#D94693] transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#D94693]" />
          </button>

          {/* Notifications Dropdown */}
          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-3xl p-4 shadow-soft-lg border border-[#F3DDEB] z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#F7E7F0]">
                <h4 className="font-bold text-xs text-[#29213A]">{t('caregiverAlerts')}</h4>
                <span className="text-[10px] text-[#D94693] font-semibold">{t('newAlerts')}</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-2xl bg-[#FFF9F8] border border-[#FCEBF4]">
                  <p className="font-bold text-[#29213A]">{t('alertVitaminD')}</p>
                  <p className="text-[11px] text-[#756D7A] mt-0.5">{t('alertVitaminDDesc')}</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-[#FFF9F8] border border-[#FCEBF4]">
                  <p className="font-bold text-[#29213A]">{t('alertWater')}</p>
                  <p className="text-[11px] text-[#756D7A] mt-0.5">{t('alertWaterDesc')}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Badge */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full bg-white border border-[#F2DFEB] shadow-soft hover:border-[#D94693] transition-all"
          >
            {isGuardian ? (
              <PriyaAvatar className="w-8 h-8 shrink-0" />
            ) : (
              <MeenaJiAvatar className="w-8 h-8 shrink-0" />
            )}
            <div className="text-left hidden md:block">
              <span className="block text-xs font-bold text-[#29213A] leading-tight">
                {isGuardian ? t('guardianName') : (language === 'hi' ? t('caregiverName') : user.name)}
              </span>
              <span className="block text-[10px] text-[#D94693] font-semibold leading-tight">
                {isGuardian ? t('guardian') : t('caregiver')}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#756D7A]" />
          </button>

          {/* Profile Dropdown Menu */}
          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-3xl p-3 shadow-soft-lg border border-[#F3DDEB] z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-2 border-b border-[#F7E7F0] mb-1">
                <p className="text-xs font-bold text-[#29213A]">
                  {isGuardian ? t('guardianName') : user.name}
                </p>
                <p className="text-[10px] text-[#756D7A]">
                  {t('activePortal')}: <strong className="text-[#6B246B]">{isGuardian ? t('guardian') : t('caregiver')}</strong>
                </p>
              </div>

              {/* Demo Role Switcher */}
              <div className="p-2 my-1 rounded-2xl bg-[#FAF0F5] border border-[#F3DDEB]">
                <span className="text-[10px] font-bold text-[#6B246B] block mb-1">
                  {t('switchDemoView')}:
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => handleSwitchRole('caregiver')}
                    className={`px-2 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                      !isGuardian
                        ? 'bg-[#D94693] text-white shadow-xs'
                        : 'bg-white text-[#756D7A] hover:bg-[#F3DDEB]'
                    }`}
                  >
                    {t('caregiver')}
                  </button>
                  <button
                    onClick={() => handleSwitchRole('guardian')}
                    className={`px-2 py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                      isGuardian
                        ? 'bg-[#D94693] text-white shadow-xs'
                        : 'bg-white text-[#756D7A] hover:bg-[#F3DDEB]'
                    }`}
                  >
                    {t('guardian')}
                  </button>
                </div>
              </div>

              <div className="space-y-0.5 pt-1">
                <Link
                  to="/settings"
                  onClick={() => setProfileDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-2xl text-xs font-semibold text-[#29213A] hover:bg-[#FAF0F5] hover:text-[#D94693] transition-colors"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>{t('settings')}</span>
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-2xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{t('signOut')}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
