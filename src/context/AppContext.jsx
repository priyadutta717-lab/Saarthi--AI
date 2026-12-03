import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initialUserProfile,
  initialReminders,
  initialMetrics,
  initialGuardianActivity,
  initialAIChatHistory,
} from '../data/mockData';
import { api } from '../services/apiClient';

const AppContext = createContext();

const initialBurnoutData = {
  score: 43,
  maxScore: 100,
  level: "Moderate",
  riskCategory: "Moderate Risk (Needs Recovery)",
  change: -4,
  explanation: "Moderate strain detected primarily from accumulated household tasks and occasional short sleep nights. Scheduling a 20-minute afternoon pause will restore vitality.",
  factorBreakdown: [
    { name: "Sleep Deprivation", score: 48, status: "Manageable", color: "#F59E0B" },
    { name: "Physical Inactivity", score: 42, status: "Manageable", color: "#3B82F6" },
    { name: "Caregiving Workload", score: 55, status: "Elevated", color: "#EC4899" },
    { name: "Reported Stress", score: 35, status: "Manageable", color: "#10B981" },
    { name: "Routine Irregularity", score: 32, status: "Manageable", color: "#8B5CF6" },
  ],
  trend7Days: [
    { day: "Mon", score: 47 },
    { day: "Tue", score: 45 },
    { day: "Wed", score: 49 },
    { day: "Thu", score: 42 },
    { day: "Fri", score: 44 },
    { day: "Sat", score: 38 },
    { day: "Sun", score: 43 },
  ],
  trend30Days: [
    { week: "Week 1", score: 51 },
    { week: "Week 2", score: 48 },
    { week: "Week 3", score: 45 },
    { week: "Week 4", score: 43 },
  ],
  personalizedSuggestions: [
    {
      id: 1,
      title: "20-Minute Mid-Day Horizontal Rest",
      description: "Lie down or recline with legs elevated for 20 minutes before 3:00 PM to lower cortisol levels.",
      impact: "-6 CBI Points",
      actionType: "Restorative"
    },
    {
      id: 2,
      title: "Delegate Evening Heavy Chores",
      description: "Have family or helper assist with sweeping, lifting heavy buckets, and kitchen cleanup tonight.",
      impact: "-5 CBI Points",
      actionType: "Boundary"
    },
    {
      id: 3,
      title: "Gentle 5-Minute Seated Breathing Break",
      description: "Perform calm 4-4-6 breathing in a quiet corner with a cup of warm chamomile or tulsi infusion.",
      impact: "-4 CBI Points",
      actionType: "Mindfulness"
    }
  ]
};

const initialHealthDebt = {
  currentDebtPercent: 44,
  previousWeekPercent: 52,
  changePercent: -8,
  breakdown: [
    { category: "Medication", debtPercent: 14, color: "#F43F5E", note: "1 scheduled dose pending today", impact: "High" },
    { category: "Sleep", debtPercent: 12, color: "#F59E0B", note: "2 nights under 6.5-hour target this week", impact: "High" },
    { category: "Activity", debtPercent: 9, color: "#3B82F6", note: "1,500 steps below 6k daily mobility goal", impact: "Moderate" },
    { category: "Checkup", debtPercent: 8, color: "#8B5CF6", note: "Overdue for semi-annual blood sugar & eye screening", impact: "Preventive" },
    { category: "Hydration", debtPercent: 5, color: "#06B6D4", note: "Water intake tracking on track today", impact: "Mild" }
  ],
  actionPlan: [
    { id: 1, category: "Medication", text: "Take evening Calcium tablet on time", impact: "-4% Debt", completed: false },
    { id: 2, category: "Sleep", text: "Turn off mobile phone screen by 10:15 PM", impact: "-6% Debt", completed: true },
    { id: 3, category: "Activity", text: "Perform 5-min seated Cat-Cow stretch break", impact: "-3% Debt", completed: false },
    { id: 4, category: "Checkup", text: "Schedule 6-month routine blood sugar test", impact: "-8% Debt", completed: false },
    { id: 5, category: "Hydration", text: "Drink warm lemon-water glass before 4 PM", impact: "-2% Debt", completed: true }
  ],
  message: "Your health debt balance is moderate. Checking off 2 small self-care micro-habits today will bring your score down noticeably."
};

export const AppProvider = ({ children }) => {
  // Auth & Role State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const saved = localStorage.getItem('saarthi_auth_active');
    return saved !== null ? saved === 'true' : true; // Default true for immediate demo accessibility
  });

  const [authRole, setAuthRole] = useState(() => {
    const saved = localStorage.getItem('saarthi_auth_role');
    return saved === 'guardian' ? 'guardian' : 'caregiver';
  });

  useEffect(() => {
    localStorage.setItem('saarthi_auth_active', String(isAuthenticated));
    localStorage.setItem('saarthi_auth_role', authRole);
  }, [isAuthenticated, authRole]);

  // User Profile
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('saarthi_user_v2');
    return saved ? JSON.parse(saved) : initialUserProfile;
  });

  // Reminders
  const [reminders, setReminders] = useState(() => {
    const saved = localStorage.getItem('saarthi_reminders_v2');
    return saved ? JSON.parse(saved) : initialReminders;
  });

  // Metrics
  const [metrics, setMetrics] = useState(initialMetrics);

  // Caregiver Burnout Index
  const [burnoutData, setBurnoutData] = useState(() => {
    const saved = localStorage.getItem('saarthi_cbi');
    return saved ? JSON.parse(saved) : initialBurnoutData;
  });

  // Health Debt Tracker
  const [healthDebt, setHealthDebt] = useState(() => {
    const saved = localStorage.getItem('saarthi_health_debt');
    return saved ? JSON.parse(saved) : initialHealthDebt;
  });

  // Family Sharing Consent State
  const [familySharingConsent, setFamilySharingConsent] = useState(() => {
    const saved = localStorage.getItem('saarthi_family_consent');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      overallWellness: true,
      mood: true,
      sleep: true,
      activity: true,
      medicationDetails: false,
      aiConversations: false,
      privateHealthNotes: false,
    };
  });

  // Guardian Activity Feed
  const [guardianActivity, setGuardianActivity] = useState(() => {
    const saved = localStorage.getItem('saarthi_guardian_activity');
    return saved ? JSON.parse(saved) : initialGuardianActivity;
  });

  // AI Assistant Chat History
  const [aiChat, setAiChat] = useState(() => {
    const saved = localStorage.getItem('saarthi_ai_chat');
    return saved ? JSON.parse(saved) : initialAIChatHistory;
  });

  const [isAITyping, setIsAITyping] = useState(false);
  const [aiError, setAiError] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('saarthi_reminders_v2', JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem('saarthi_family_consent', JSON.stringify(familySharingConsent));
  }, [familySharingConsent]);

  useEffect(() => {
    localStorage.setItem('saarthi_cbi', JSON.stringify(burnoutData));
  }, [burnoutData]);

  useEffect(() => {
    localStorage.setItem('saarthi_health_debt', JSON.stringify(healthDebt));
  }, [healthDebt]);

  useEffect(() => {
    localStorage.setItem('saarthi_ai_chat', JSON.stringify(aiChat));
  }, [aiChat]);

  // Request browser notification permission gently on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }
  }, []);

  // Strip sensitive medical fields before storing non-sensitive UI cache in localStorage
  const sanitizeUserForStorage = (u) => {
    if (!u || typeof u !== 'object') return {};
    const {
      conditions,
      medicalConditions,
      otherMedicalCondition,
      chronicConditions,
      allergies,
      currentMedications,
      medicalHistory,
      physicalLimitations,
      password_hash,
      ...safeFields
    } = u;
    return safeFields;
  };

  const fetchBackendData = async () => {
    try {
      const profile = await api.auth.getProfile();
      if (profile && (profile.name || profile.userId)) {
        setUser(prev => {
          const merged = { ...prev, ...profile };
          localStorage.setItem('saarthi_user_v2', JSON.stringify(sanitizeUserForStorage(merged)));
          return merged;
        });
      }

      const liveMetrics = await api.health.getMetrics();
      if (liveMetrics && liveMetrics.steps) {
        setMetrics(liveMetrics);
      }

      const liveReminders = await api.reminders.getAll();
      if (Array.isArray(liveReminders) && liveReminders.length > 0) {
        setReminders(liveReminders);
      }

      const liveCBI = await api.analytics.getCBI();
      if (liveCBI) {
        setBurnoutData(liveCBI);
      }

      const liveDebt = await api.analytics.getHealthDebt();
      if (liveDebt) {
        setHealthDebt(liveDebt);
      }

      const familySummary = await api.family.getSummary();
      if (familySummary) {
        if (familySummary.consent) setFamilySharingConsent(familySummary.consent);
        if (familySummary.recentActivity) setGuardianActivity(familySummary.recentActivity);
      }
    } catch (err) {
      console.info('[AppContext] Using local persistent companion cache:', err.message);
    }
  };

  // Fetch live backend data on mount
  useEffect(() => {
    fetchBackendData();
  }, []);

  // Toast Helpers
  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3200);

    // Browser native notification when supported and permission granted
    if ('Notification' in window && Notification.permission === 'granted' && type === 'success') {
      try {
        new Notification("Saarthi Wellness", {
          body: message,
          icon: '/logo.svg'
        });
      } catch (e) {}
    }
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Auth Operations
  const login = async (email, password, role, explicitName = null) => {
    let chosenRole = role;
    if (!chosenRole) {
      chosenRole = email?.toLowerCase().includes('guardian') ? 'guardian' : 'caregiver';
    }
    setIsAuthenticated(true);
    setAuthRole(chosenRole);
    localStorage.setItem('saarthi_auth_active', 'true');
    localStorage.setItem('saarthi_auth_role', chosenRole);

    let activeName = explicitName || user?.name || (chosenRole === 'guardian' ? 'Priya' : 'Caregiver');
    let profileCompleted = chosenRole === 'guardian';
    let resolvedProfile = null;

    // Sync with backend
    try {
      const res = await api.auth.login(email, password, chosenRole);
      if (res.token) {
        sessionStorage.setItem('saarthi_auth_token', res.token);
      }
      if (res.profile) {
        resolvedProfile = res.profile;
        profileCompleted = Boolean(res.profile.profileCompleted ?? res.profileCompleted);
        if (res.profile.name && (!explicitName || res.profile.name !== 'Meena ji')) {
          activeName = res.profile.name;
        }
        setUser(prev => {
          const next = { ...res.profile, name: explicitName || res.profile.name || activeName };
          localStorage.setItem('saarthi_user_v2', JSON.stringify(sanitizeUserForStorage(next)));
          return next;
        });
      }
      await fetchBackendData();
    } catch (e) {
      if (explicitName) {
        setUser(prev => {
          const next = { ...prev, name: explicitName, email: email || prev.email, role: chosenRole };
          localStorage.setItem('saarthi_user_v2', JSON.stringify(sanitizeUserForStorage(next)));
          return next;
        });
      }
    }

    showToast(
      chosenRole === 'guardian'
        ? `Welcome, ${activeName || 'Guardian'}! Guardian portal ready.`
        : `Welcome back, ${activeName || 'Caregiver'}! 💗`,
      "success"
    );

    return { role: chosenRole, profileCompleted, profile: resolvedProfile };
  };

  const logout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('saarthi_auth_token');
    localStorage.removeItem('saarthi_auth_token');
    localStorage.setItem('saarthi_auth_active', 'false');
    showToast("Signed out safely.", "info");
  };

  const switchRole = (role) => {
    setAuthRole(role);
    localStorage.setItem('saarthi_auth_role', role);
    showToast(`Switched view to ${role === 'guardian' ? 'Guardian' : `${user?.name || 'Caregiver'}`}`, 'info');
  };

  // Profile Update
  const updateUser = async (fields) => {
    let savedProfile = null;
    try {
      const res = await api.auth.updateProfile(fields);
      if (res?.profile) {
        savedProfile = res.profile;
      }
    } catch (e) {}

    setUser(prev => {
      const updated = { ...prev, ...fields, ...(savedProfile || {}) };
      localStorage.setItem('saarthi_user_v2', JSON.stringify(sanitizeUserForStorage(updated)));
      return updated;
    });
    showToast("Profile details updated successfully! 💗", "success");
    await fetchBackendData();
    return savedProfile;
  };

  // Complete Onboarding
  const completeOnboarding = async (onboardingPayload) => {
    const res = await api.auth.completeOnboarding(onboardingPayload);
    if (res?.profile) {
      setUser(res.profile);
      localStorage.setItem('saarthi_user_v2', JSON.stringify(sanitizeUserForStorage(res.profile)));
    }
    if (onboardingPayload.familySharingConsent) {
      setFamilySharingConsent(onboardingPayload.familySharingConsent);
    }
    await fetchBackendData();
    return res;
  };

  // Family Consent Update
  const updateConsent = async (key, value) => {
    let updatedConsent;
    setFamilySharingConsent(prev => {
      const next = { ...prev, [key]: typeof value === 'boolean' ? value : !prev[key] };
      updatedConsent = next;
      showToast(`Sharing setting updated.`, 'info');
      return next;
    });

    try {
      if (updatedConsent) {
        await api.family.updateConsent(updatedConsent);
      }
    } catch (e) {}
  };

  // Reminders Operations
  const toggleReminder = async (id) => {
    let nextState;
    setReminders(prev => prev.map(r => {
      if (r.id === id) {
        nextState = !r.enabled;
        showToast(`${r.name} reminder ${nextState ? 'enabled' : 'disabled'}.`, "info");
        return { ...r, enabled: nextState };
      }
      return r;
    }));

    try {
      await api.reminders.update(id, { enabled: nextState });
    } catch (e) {}
  };

  const toggleReminderTaken = async (id) => {
    let nextTaken;
    let now;
    setReminders(prev => prev.map(r => {
      if (r.id === id) {
        nextTaken = !r.taken;
        now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        showToast(nextTaken ? `Marked ${r.name} as taken! 💗` : `Marked ${r.name} as pending.`, "success");
        return { ...r, taken: nextTaken, takenAt: nextTaken ? now : null };
      }
      return r;
    }));

    try {
      await api.reminders.update(id, { taken: nextTaken, takenAt: nextTaken ? now : null });
    } catch (e) {}
  };

  const addReminder = async (newReminder) => {
    const item = {
      ...newReminder,
      id: Date.now(),
      enabled: true,
      taken: false,
      takenAt: null
    };
    setReminders(prev => [item, ...prev]);
    showToast(`Added reminder: ${newReminder.name}`, "success");

    try {
      const created = await api.reminders.create(item);
      if (created && created.id) {
        setReminders(prev => prev.map(r => r.id === item.id ? created : r));
      }
    } catch (e) {}
  };

  const deleteReminder = async (id) => {
    setReminders(prev => prev.filter(r => r.id !== id));
    showToast("Reminder removed.", "info");
    try {
      await api.reminders.delete(id);
    } catch (e) {}
  };

  // Health Debt Task Toggle
  const toggleHealthDebtTask = async (taskId) => {
    setHealthDebt(prev => {
      const updatedPlan = prev.actionPlan.map(a =>
        a.id === taskId ? { ...a, completed: !a.completed } : a
      );
      const completedCount = updatedPlan.filter(a => a.completed).length;
      const newDebt = Math.max(12, 54 - (completedCount * 6));
      return {
        ...prev,
        currentDebtPercent: newDebt,
        actionPlan: updatedPlan,
      };
    });

    try {
      const res = await api.analytics.toggleHealthDebtTask(taskId);
      if (res && res.healthDebt) {
        setHealthDebt(res.healthDebt);
      }
    } catch (e) {}
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        authRole,
        login,
        logout,
        switchRole,
        user,
        updateUser,
        completeOnboarding,
        refreshBackendData: fetchBackendData,
        familySharingConsent,
        updateConsent,
        reminders,
        toggleReminder,
        toggleReminderTaken,
        addReminder,
        deleteReminder,
        metrics,
        burnoutData,
        healthDebt,
        toggleHealthDebtTask,
        guardianActivity,
        aiChat,
        setAiChat,
        isAITyping,
        setIsAITyping,
        aiError,
        setAiError,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
