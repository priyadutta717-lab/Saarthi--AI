import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useApp } from './context/AppContext';

// Public Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

// Shared Layout Shell (Sidebar + TopBar + Toast)
import DashboardLayout from './components/layout/DashboardLayout';
import Toast from './components/common/Toast';

// Caregiver Exclusive Pages
import DashboardPage from './pages/DashboardPage';
import HealthProfilePage from './pages/HealthProfilePage';
import RemindersPage from './pages/RemindersPage';
import HealthInsightsPage from './pages/HealthInsightsPage';
import ExercisesPage from './pages/ExercisesPage';
import AIAssistantPage from './pages/AIAssistantPage';
import BurnoutPage from './pages/BurnoutPage';
import HealthDebtPage from './pages/HealthDebtPage';

// Guardian Exclusive Page
import GuardianDashboardPage from './pages/GuardianDashboardPage';

// Common Authenticated Page
import SettingsPage from './pages/SettingsPage';
import OnboardingPage from './pages/OnboardingPage';

// Route Guard for Caregiver
function CaregiverRoute() {
  const { isAuthenticated, authRole } = useApp();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If Guardian manually tries to access Caregiver pages, redirect to /guardian
  if (authRole === 'guardian') {
    return <Navigate to="/guardian" replace />;
  }

  return <Outlet />;
}

// Route Guard for Guardian
function GuardianRoute() {
  const { isAuthenticated, authRole } = useApp();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If Caregiver manually tries to access Guardian dashboard, redirect to /dashboard
  if (authRole === 'caregiver') {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

// Route Guard for Common Authenticated Pages (like /settings)
function AuthenticatedRoute() {
  const { isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default function App() {
  return (
    <>
      <Toast />
      <Routes>
      {/* 1. PUBLIC ROUTES */}
      {/* Website Root MUST ALWAYS open the public Landing Page */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* 2. PROTECTED SHELL UNDER DASHBOARD LAYOUT */}
      <Route element={<DashboardLayout />}>
        {/* Caregiver Only Routes */}
        <Route element={<CaregiverRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<HealthProfilePage />} />
          <Route path="/reminders" element={<RemindersPage />} />
          <Route path="/insights" element={<HealthInsightsPage />} />
          <Route path="/exercises" element={<ExercisesPage />} />
          <Route path="/assistant" element={<AIAssistantPage />} />
          <Route path="/burnout" element={<BurnoutPage />} />
          <Route path="/health-debt" element={<HealthDebtPage />} />

          {/* Aliases for convenience */}
          <Route path="/health" element={<Navigate to="/profile" replace />} />
          <Route path="/medications" element={<Navigate to="/reminders" replace />} />
          <Route path="/cbi" element={<Navigate to="/burnout" replace />} />
          <Route path="/debt" element={<Navigate to="/health-debt" replace />} />
          <Route path="/ai" element={<Navigate to="/assistant" replace />} />
          <Route path="/chat" element={<Navigate to="/assistant" replace />} />
        </Route>

        {/* Guardian Only Route */}
        <Route element={<GuardianRoute />}>
          <Route path="/guardian" element={<GuardianDashboardPage />} />
          <Route path="/family" element={<Navigate to="/guardian" replace />} />
        </Route>

        {/* Common Authenticated Routes */}
        <Route element={<AuthenticatedRoute />}>
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>

      {/* Full-Screen Onboarding Wizard (Protected) */}
      <Route element={<AuthenticatedRoute />}>
        <Route path="/onboarding" element={<OnboardingPage />} />
      </Route>

      {/* Fallback to Public Landing Page */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  );
}
