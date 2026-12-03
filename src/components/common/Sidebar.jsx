import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  User,
  Bell,
  Sparkles,
  TrendingUp,
  Activity,
  Settings,
  LogOut,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { SaarthiBrandLogo, SidebarFloralAccent } from './Illustrations';

export default function Sidebar({ mobileOpen = false, setMobileOpen }) {
  const { authRole, logout } = useApp();
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  // Distinct navigation according to user role:
  const navItems = authRole === 'guardian'
    ? [
        { name: t('navOverview'), path: '/guardian', icon: Home },
      ]
    : [
        { name: t('navHome'), path: '/dashboard', icon: Home },
        { name: t('navProfile'), path: '/profile', icon: User },
        { name: t('navReminders'), path: '/reminders', icon: Bell },
        { name: t('navInsights'), path: '/insights', icon: TrendingUp },
        { name: t('navExercises'), path: '/exercises', icon: Activity },
        { name: t('navAssistant'), path: '/assistant', icon: Sparkles },
      ];

  const handleLogout = () => {
    logout();
    if (setMobileOpen) setMobileOpen(false);
    navigate('/login');
  };

  const handleNavClick = () => {
    if (setMobileOpen) setMobileOpen(false);
  };

  const homePath = authRole === 'guardian' ? '/guardian' : '/dashboard';

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#F5ECF3] border-r border-[#EEDCE8] flex flex-col justify-between py-6 px-4 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        {/* Top Logo */}
        <div className="px-2 pb-5 border-b border-[#E8D4E3]">
          <NavLink to={homePath} onClick={handleNavClick} className="block group">
            <SaarthiBrandLogo className="items-start" />
          </NavLink>
        </div>

        {/* Primary Role Navigation Menu */}
        <div className="flex-1 py-5 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path === '/dashboard' && location.pathname === '/');

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={handleNavClick}
                className={`flex items-center gap-3.5 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#D94693] text-white shadow-soft font-bold'
                    : 'text-[#3E2945] hover:bg-[#EED8E7] hover:text-[#6B246B]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-white' : 'text-[#6B246B]'
                  }`}
                />
                <span className="truncate">{item.name}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Bottom Section with Settings, Logout, and Floral Accent */}
        <div className="pt-2 border-t border-[#E8D4E3] space-y-1">
          <NavLink
            to="/settings"
            onClick={handleNavClick}
            className={`flex items-center gap-3.5 px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
              location.pathname === '/settings'
                ? 'bg-[#D94693] text-white shadow-soft'
                : 'text-[#3E2945] hover:bg-[#EED8E7] hover:text-[#6B246B]'
            }`}
          >
            <Settings
              className={`w-4 h-4 shrink-0 ${
                location.pathname === '/settings' ? 'text-white' : 'text-[#6B246B]'
              }`}
            />
            <span>{t('navSettings')}</span>
          </NavLink>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3.5 px-4 py-2.5 rounded-full text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>{t('signOut')}</span>
          </button>

          {/* Decorative Floral Accent at Base */}
          <div className="pt-2 opacity-80 pointer-events-none">
            <SidebarFloralAccent className="w-full h-16" />
          </div>
        </div>
      </aside>
    </>
  );
}
