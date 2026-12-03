import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import {
  Bell,
  Check,
  Pill,
  Flame,
  Sparkles,
  Clock,
  Users,
  ExternalLink,
  CheckCircle2,
  Trash2
} from 'lucide-react';

export default function NotificationsPage() {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, unreadNotificationsCount } = useApp();
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'medication':
        return <Pill className="w-5 h-5 text-purple-500" />;
      case 'wellness':
        return <Flame className="w-5 h-5 text-amber-500" />;
      case 'ai':
        return <Sparkles className="w-5 h-5 text-saarthi-mint-600" />;
      case 'routine':
        return <Clock className="w-5 h-5 text-emerald-500" />;
      case 'family':
        return <Users className="w-5 h-5 text-blue-500" />;
      default:
        return <Bell className="w-5 h-5 text-slate-500" />;
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'Unread') return !n.read;
    if (filter === 'Medications') return n.type === 'medication';
    if (filter === 'AI & Wellness') return n.type === 'ai' || n.type === 'wellness';
    if (filter === 'Family') return n.type === 'family';
    return true;
  });

  return (
    <div className="space-y-6 sm:space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Notifications & Timely Alerts
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Gentle micro-reminders for your routine, medications, and caregiver support
          </p>
        </div>

        {unreadNotificationsCount > 0 && (
          <button
            onClick={markAllNotificationsAsRead}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-saarthi-blue-600 dark:text-saarthi-mint-400 shadow-soft hover:bg-slate-50 transition-colors shrink-0"
          >
            <Check className="w-4 h-4" />
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'Unread', 'Medications', 'AI & Wellness', 'Family'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
              filter === tab
                ? 'bg-saarthi-blue-600 text-white shadow-soft'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            {tab}
            {tab === 'Unread' && unreadNotificationsCount > 0 && (
              <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px]">
                {unreadNotificationsCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="saarthi-card divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden">
        {filteredNotifications.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs space-y-2">
            <Bell className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600" />
            <p>No notifications matching this filter</p>
          </div>
        ) : (
          filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => {
                markNotificationAsRead(notif.id);
                if (notif.actionUrl) navigate(notif.actionUrl);
              }}
              className={`p-4 sm:p-5 flex items-start gap-4 transition-colors cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 ${
                !notif.read ? 'bg-saarthi-blue-50/30 dark:bg-saarthi-blue-950/20' : ''
              }`}
            >
              <div className="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 shrink-0 mt-0.5">
                {getNotificationIcon(notif.type)}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className={`text-sm font-bold truncate ${
                    !notif.read ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'
                  }`}>
                    {notif.title}
                  </h4>
                  <span className="text-[10px] text-slate-400 shrink-0 font-medium">
                    {notif.timestamp}
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {notif.message}
                </p>

                {notif.actionUrl && (
                  <div className="pt-1">
                    <span className="text-[11px] font-bold text-saarthi-blue-600 dark:text-saarthi-mint-400 inline-flex items-center gap-1 hover:underline">
                      <span>View details</span>
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                )}
              </div>

              {!notif.read && (
                <span className="w-2.5 h-2.5 rounded-full bg-saarthi-blue-600 dark:bg-saarthi-mint-500 shrink-0 mt-2" />
              )}
            </div>
          ))
        )}
      </div>

      {/* Non-Diagnostic Disclaimer */}
      <DisclaimerBanner />
    </div>
  );
}
