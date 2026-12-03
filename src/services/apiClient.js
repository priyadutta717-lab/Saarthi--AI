/**
 * Centralized API Client for Saarthi Backend
 * Connects frontend to Python FastAPI endpoints
 */

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const BASE_URL = API_ORIGIN ? `${API_ORIGIN}/api` : '/api';

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const token = sessionStorage.getItem('saarthi_auth_token') || localStorage.getItem('saarthi_auth_token');
  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const res = await fetch(url, config);
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`API Error ${res.status}: ${errorText}`);
    }
    return await res.json();
  } catch (err) {
    console.warn(`[apiClient] Request to ${endpoint} failed:`, err.message);
    throw err;
  }
}

export const api = {
  // Authentication & Profile
  auth: {
    login: (email, password, role) =>
      request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password, role }),
      }),
    register: (email, password, name, role) =>
      request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, name, role }),
      }),
    getProfile: () =>
      request('/auth/profile'),
    updateProfile: (fields) =>
      request('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(fields),
      }),
    completeOnboarding: (profileData) =>
      request('/auth/onboarding', {
        method: 'POST',
        body: JSON.stringify(profileData),
      }),
  },

  // Health Data Collection
  health: {
    getMetrics: (userId = 'caregiver_1') =>
      request(`/health/metrics?user_id=${userId}`),
    getSleep: (userId = 'caregiver_1') =>
      request(`/health/sleep?user_id=${userId}`),
    recordSleep: (record, userId = 'caregiver_1') =>
      request(`/health/sleep?user_id=${userId}`, {
        method: 'POST',
        body: JSON.stringify(record),
      }),
    getActivity: (userId = 'caregiver_1') =>
      request(`/health/activity?user_id=${userId}`),
    recordActivity: (record, userId = 'caregiver_1') =>
      request(`/health/activity?user_id=${userId}`, {
        method: 'POST',
        body: JSON.stringify(record),
      }),
    getDaily: (userId = 'caregiver_1') =>
      request(`/health/daily?user_id=${userId}`),
    recordDaily: (record, userId = 'caregiver_1') =>
      request(`/health/daily?user_id=${userId}`, {
        method: 'POST',
        body: JSON.stringify(record),
      }),
  },

  // AI & Analytics Engine
  analytics: {
    runAnalysis: (userId = 'caregiver_1') =>
      request(`/analytics/run-analysis?user_id=${userId}`, {
        method: 'POST',
      }),
    getCBI: (userId = 'caregiver_1') =>
      request(`/analytics/cbi?user_id=${userId}`),
    getHealthDebt: (userId = 'caregiver_1') =>
      request(`/analytics/health-debt?user_id=${userId}`),
    toggleHealthDebtTask: (taskId, completed = null, userId = 'caregiver_1') =>
      request(`/analytics/health-debt/toggle?user_id=${userId}`, {
        method: 'POST',
        body: JSON.stringify({ task_id: taskId, completed }),
      }),
    getAnomalies: (userId = 'caregiver_1') =>
      request(`/analytics/anomalies?user_id=${userId}`),
  },

  // Recommendation & Reminder Engine
  recommendations: {
    getDaily: (userId = 'caregiver_1', language = 'auto') =>
      request(`/recommendations/daily?user_id=${userId}&language=${language}`),
    generate: (userId = 'caregiver_1', language = 'auto') =>
      request(`/recommendations/generate?user_id=${userId}&language=${language}`, {
        method: 'POST',
      }),
    getSmartReminders: (userId = 'caregiver_1') =>
      request(`/recommendations/smart-reminders?user_id=${userId}`),
    getHistory: (userId = 'caregiver_1') =>
      request(`/recommendations/history?user_id=${userId}`),
    getNotifications: (userId = 'caregiver_1') =>
      request(`/recommendations/notifications?user_id=${userId}`),
  },

  // Reminders Management
  reminders: {
    getAll: (userId = 'caregiver_1') =>
      request(`/reminders?user_id=${userId}`),
    create: (data, userId = 'caregiver_1') =>
      request(`/reminders?user_id=${userId}`, {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id, updates) =>
      request(`/reminders/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates),
      }),
    complete: (id) =>
      request(`/reminders/${id}/complete`, {
        method: 'POST',
      }),
    dismiss: (id) =>
      request(`/reminders/${id}/dismiss`, {
        method: 'POST',
      }),
    delete: (id) =>
      request(`/reminders/${id}`, {
        method: 'DELETE',
      }),
  },

  // Sarvam AI Voice Engine (Bulbul TTS & Saaras STT)
  voice: {
    getStatus: () => request('/voice/status'),
    saveKeys: (keys) =>
      request('/voice/keys', {
        method: 'POST',
        body: JSON.stringify(keys),
      }),
    tts: (text, language = 'auto', speaker = null) =>
      request('/voice/tts', {
        method: 'POST',
        body: JSON.stringify({ text, language, speaker }),
      }),
    stt: (audioBase64, languageCode = 'unknown') =>
      request('/voice/stt', {
        method: 'POST',
        body: JSON.stringify({ audio_base64: audioBase64, language_code: languageCode }),
      }),
  },

  // Consent-Based Family Dashboard
  family: {
    getSummary: (userId = 'caregiver_1') =>
      request(`/family/summary?user_id=${userId}`),
    updateConsent: (consent, userId = 'caregiver_1') =>
      request(`/family/consent?user_id=${userId}`, {
        method: 'POST',
        body: JSON.stringify(consent),
      }),
    sendNudge: (message, sender = 'Priya', userId = 'caregiver_1') =>
      request(`/family/nudge?user_id=${userId}`, {
        method: 'POST',
        body: JSON.stringify({ message, sender }),
      }),
  },
};
