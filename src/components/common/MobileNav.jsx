import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  HeartPulse,
  Flame,
  Scale,
  Pill,
  Clock,
  Sparkles,
  Mic,
  Users,
  Lightbulb,
  Settings,
  X,
  Heart,
  LogOut,
  Shield
} from 'lucide-react';

export default function MobileNav({ isOpen, onClose }) {
  const { user, burnoutData, unreadNotificationsCount } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'My Health', path: '/health', icon: HeartPulse },
    { name: 'Burnout Index', path: '/burnout', icon: Flame, badge: `${burnoutData.score}` },
    { name: 'Health Debt', path: '/health-debt', icon: Scale },
    { name: 'Medications', path: '/medications', icon: Pill },
    { name: 'Routine', path: '/routine', icon: Clock },
    { name: 'AI Saarthi', path: '/ai', icon: Sparkles, highlight: true },
    { name: 'Voice Assistant', path: '/voice', icon: Mic },
    { name: 'Family Support', path: '/family', icon: Users },
    { name: 'Insights', path: '/insights', icon: Lightbulb },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  // Bottom navigation quick items
  const bottomNavItems = [
    { name: 'Home', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Burnout', path: '/burnout', icon: Flame },
    { name: 'Meds', path: '/medications', icon: Pill },
    { name: 'AI', path: '/ai', icon: Sparkles, highlight: true },
    { name: 'Family', path: '/family', icon: Users },
  ];

  const handleLogout = () => {
    localStorage.removeItem('saarthi_auth');
    onClose();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Drawer Slide-Over */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={onClose}
          />

          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white dark:bg-slate-900 shadow-2xl flex flex-col z-50 animate-in slide-in-from-left duration-250">
            {/* Drawer Header */}
            <div className="h-16 px-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-saarthi-mint-600 to-saarthi-blue-600 flex items-center justify-center text-white shadow-soft">
                  <Heart className="w-4 h-4 fill-white/20" />
                </div>
                <div>
                  <span className="font-extrabold text-base text-slate-900 dark:text-white">
                    Saarthi
                  </span>
                  <span className="text-[10px] text-saarthi-mint-600 dark:text-saarthi-mint-400 block font-semibold">
                    Caregiver Companion
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation links */}
            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all ${
                      isActive
                        ? 'bg-saarthi-blue-50 text-saarthi-blue-700 dark:bg-saarthi-blue-950/40 dark:text-saarthi-blue-300 font-semibold'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-saarthi-blue-600 dark:text-saarthi-blue-400' : item.highlight ? 'text-saarthi-mint-500' : 'text-slate-400'}`} />
                    <span className="flex-1">{item.name}</span>
                    {item.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>

            {/* User Profile Footer */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-800 dark:text-white truncate">
                    {user.name}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">
                    {user.role}
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-rose-600 rounded-lg"
                  title="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>

              <div className="text-[10px] text-slate-400 dark:text-slate-500 flex items-center gap-1">
                <Shield className="w-3 h-3 text-saarthi-mint-600" />
                Preventive wellness support only.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation Bar for Mobile */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 py-1.5 px-2 flex items-center justify-around shadow-lg">
        {bottomNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all relative ${
                isActive
                  ? 'text-saarthi-blue-600 dark:text-saarthi-mint-400 font-bold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
              }`}
            >
              <div className={`p-1 rounded-lg ${isActive ? 'bg-saarthi-blue-50 dark:bg-saarthi-blue-950/60' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight font-medium">
                {item.name}
              </span>
              {item.highlight && !isActive && (
                <span className="absolute top-1 right-3 w-1.5 h-1.5 rounded-full bg-saarthi-mint-500"></span>
              )}
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}
