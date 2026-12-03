import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import {
  User,
  ShieldCheck,
  Bell,
  Globe,
  Save,
  LogOut,
  Download,
  RotateCcw,
  Lock,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { MeenaJiAvatar } from '../components/common/Illustrations';

export default function SettingsPage() {
  const {
    user,
    updateUser,
    familySharingConsent,
    updateConsent,
    authRole,
    logout,
    showToast
  } = useApp();
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(authRole === 'guardian' ? 'guardianSettings' : 'familySharing');

  // Form states
  const [profileData, setProfileData] = useState({
    name: user.name,
    age: user.age,
    email: user.email,
    phone: user.phone,
    guardianName: user.guardianName,
    guardianPhone: user.guardianPhone,
    bloodGroup: user.bloodGroup,
  });

  const [reminderPrefs, setReminderPrefs] = useState({
    soundChime: true,
    vibration: true,
    highPriorityBanners: true,
    quietHours: true,
  });

  const [largeText, setLargeText] = useState(true);

  const isHi = language === 'hi';

  const caregiverTabs = isHi
    ? [
        { id: 'familySharing', label: 'पारिवारिक साझाकरण', icon: ShieldCheck },
        { id: 'profile', label: 'प्रोफाइल विवरण', icon: User },
        { id: 'reminders', label: 'रिमाइंडर व सूचनाएं', icon: Bell },
        { id: 'language', label: 'भाषा और प्रदर्शन', icon: Globe },
      ]
    : [
        { id: 'familySharing', label: 'Family Sharing', icon: ShieldCheck },
        { id: 'profile', label: 'Profile Details', icon: User },
        { id: 'reminders', label: 'Reminders & Alerts', icon: Bell },
        { id: 'language', label: 'Language & Display', icon: Globe },
      ];

  const guardianTabs = isHi
    ? [
        { id: 'guardianSettings', label: 'अभिभावक प्राथमिकताएं', icon: ShieldCheck },
        { id: 'language', label: 'भाषा और प्रदर्शन', icon: Globe },
      ]
    : [
        { id: 'guardianSettings', label: 'Guardian Preferences', icon: ShieldCheck },
        { id: 'language', label: 'Language & Display', icon: Globe },
      ];

  const tabs = authRole === 'guardian' ? guardianTabs : caregiverTabs;

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateUser(profileData);
  };

  const handleToggleReminder = (key) => {
    setReminderPrefs((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      showToast(isHi ? 'सेटिंग अपडेट हो गई।' : 'Reminder setting updated.', 'info');
      return updated;
    });
  };

  const handleExportData = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify({ user, familySharingConsent, reminderPrefs }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `saarthi_caregiver_profile_${user.name.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast(isHi ? 'वेलनेस प्रोफाइल सुरक्षित डाउनलोड हो गई! 💗' : 'Exported wellness profile to JSON file! 💗', 'success');
  };

  const handleResetData = () => {
    if (window.confirm(isHi ? 'क्या आप सभी डेमो डेटा को रीसेट करना चाहते हैं?' : 'Reset all demo data back to default initial state?')) {
      localStorage.clear();
      showToast(isHi ? 'रीसेट हो रहा है...' : 'Resetting demo state...', 'info');
      setTimeout(() => {
        window.location.reload();
      }, 500);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight">
            {t('settingsTitle')}
          </h1>
          <p className="text-sm sm:text-base text-[#665E6D] mt-0.5">
            {t('settingsSubtitle')}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-bold transition-all self-start sm:self-auto shadow-xs cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>{t('signOut')}</span>
        </button>
      </div>

      {/* Navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#D94693] text-white shadow-soft'
                  : 'bg-white text-[#756D7A] hover:bg-[#FAF0F5] hover:text-[#29213A] border border-[#F3DDEB]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-3xl border border-[#F3DDEB] p-6 sm:p-8 shadow-card">
        {/* TAB: FAMILY SHARING (Caregiver Consent Controls) */}
        {activeTab === 'familySharing' && (
          <div className="space-y-6">
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF0F5] border border-[#F3DDEB]">
              <div className="flex items-center gap-2 text-[#6B246B] font-bold text-sm sm:text-base">
                <ShieldCheck className="w-5 h-5 text-[#D94693]" />
                <span>{isHi ? 'पारिवारिक साझाकरण: चुनें कि परिवार क्या देख सकता है।' : 'Family Sharing: Choose what your guardian can see.'}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#756D7A] mt-1 leading-relaxed">
                {isHi
                  ? 'आपकी गोपनीयता पर आपका पूरा नियंत्रण है। जिस विकल्प को बंद (OFF) करेंगे, वह आपकी पुत्री (प्रिया) से पूरी तरह छुपा रहेगा।'
                  : 'You are in complete control of your privacy. Information toggled OFF will be completely hidden from your Guardian (Priya).'}
              </p>
            </div>

            {/* Consent Toggles */}
            <div className="space-y-4 divide-y divide-[#FAF0F5]">
              {/* Overall Wellness */}
              <div className="pt-3 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#29213A]">
                    {isHi ? 'समग्र स्वास्थ्य स्थिति' : 'Overall Wellness'}
                  </h4>
                  <p className="text-xs text-[#756D7A]">
                    {isHi ? 'सामान्य स्वास्थ्य स्थिति कि आज आप कैसा महसूस कर रही हैं।' : 'High-level status indicating whether you are doing well today.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => updateConsent('overallWellness')}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    familySharingConsent.overallWellness ? 'bg-[#D94693]' : 'bg-[#E2D2DE]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform ${
                      familySharingConsent.overallWellness ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Mood */}
              <div className="pt-3 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#29213A]">
                    {isHi ? 'मनोदशा (Mood)' : 'Mood'}
                  </h4>
                  <p className="text-xs text-[#756D7A]">
                    {isHi ? 'दैनिक मनोदशा (जैसे: शांत, प्रसन्न, विश्राम की आवश्यकता)।' : 'General daily mood sentiment (e.g. Good, Calm, Need Rest).'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => updateConsent('mood')}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    familySharingConsent.mood ? 'bg-[#D94693]' : 'bg-[#E2D2DE]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform ${
                      familySharingConsent.mood ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Sleep */}
              <div className="pt-3 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#29213A]">
                    {isHi ? 'नींद के घंटे' : 'Sleep'}
                  </h4>
                  <p className="text-xs text-[#756D7A]">
                    {isHi ? 'रात की नींद की अवधि ताकि परिवार जान सके कि आपने विश्राम किया।' : 'Nightly sleep duration (e.g. 6h 45m) to ensure you are resting.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => updateConsent('sleep')}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    familySharingConsent.sleep ? 'bg-[#D94693]' : 'bg-[#E2D2DE]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform ${
                      familySharingConsent.sleep ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Activity */}
              <div className="pt-3 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#29213A]">
                    {isHi ? 'गतिविधि व कदम' : 'Activity'}
                  </h4>
                  <p className="text-xs text-[#756D7A]">
                    {isHi ? 'दैनिक कदमों की संख्या जिससे परिवार को आपकी गतिशीलता का पता रहे।' : 'Daily step count to keep family reassured of your mobility.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => updateConsent('activity')}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    familySharingConsent.activity ? 'bg-[#D94693]' : 'bg-[#E2D2DE]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform ${
                      familySharingConsent.activity ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Medication Details (Default OFF) */}
              <div className="pt-3 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#29213A]">
                    {isHi ? 'दवाइयों के विस्तृत नाम' : 'Medication Details'}
                  </h4>
                  <p className="text-xs text-[#756D7A]">
                    {isHi ? 'विशिष्ट दवाइयों के नाम और खुराक का विवरण।' : 'Specific names and dosage schedules of your prescribed medicines.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => updateConsent('medicationDetails')}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    familySharingConsent.medicationDetails ? 'bg-[#D94693]' : 'bg-[#E2D2DE]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform ${
                      familySharingConsent.medicationDetails ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* AI Conversations (Default OFF) */}
              <div className="pt-3 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#29213A]">
                    {isHi ? 'AI बातचीत (निजी)' : 'AI Conversations'}
                  </h4>
                  <p className="text-xs text-[#756D7A]">
                    {isHi ? 'सारथी AI के साथ आपकी व्यक्तिगत बातचीत और सवाल।' : 'Your private dialogue and questions with Saarthi AI Assistant.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => updateConsent('aiConversations')}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    familySharingConsent.aiConversations ? 'bg-[#D94693]' : 'bg-[#E2D2DE]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform ${
                      familySharingConsent.aiConversations ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB: PROFILE DETAILS */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="space-y-6">
            <div className="flex items-center gap-4 pb-6 border-b border-[#F5E6F0]">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#D94693]/30 p-0.5 bg-[#FAF0F5]">
                <MeenaJiAvatar className="w-full h-full" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#29213A]">{user.name}</h3>
                <p className="text-xs text-[#756D7A]">{t('caregiver')} • 62 {isHi ? 'वर्ष' : 'Years'}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#29213A] mb-1.5">{isHi ? 'पूरा नाम' : 'Full Name'}</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="w-full bg-[#FAF0F5] border border-[#F3DDEB] rounded-2xl px-4 py-2.5 text-sm text-[#29213A] focus:outline-none focus:ring-2 focus:ring-[#D94693]/20 focus:border-[#D94693]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213A] mb-1.5">{isHi ? 'आयु' : 'Age'}</label>
                <input
                  type="number"
                  value={profileData.age}
                  onChange={(e) => setProfileData({ ...profileData, age: parseInt(e.target.value) || 62 })}
                  className="w-full bg-[#FAF0F5] border border-[#F3DDEB] rounded-2xl px-4 py-2.5 text-sm text-[#29213A] focus:outline-none focus:ring-2 focus:ring-[#D94693]/20 focus:border-[#D94693]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213A] mb-1.5">{isHi ? 'ईमेल पता' : 'Email Address'}</label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="w-full bg-[#FAF0F5] border border-[#F3DDEB] rounded-2xl px-4 py-2.5 text-sm text-[#29213A] focus:outline-none focus:ring-2 focus:ring-[#D94693]/20 focus:border-[#D94693]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#29213A] mb-1.5">{isHi ? 'मोबाइल नंबर' : 'Mobile Number'}</label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="w-full bg-[#FAF0F5] border border-[#F3DDEB] rounded-2xl px-4 py-2.5 text-sm text-[#29213A] focus:outline-none focus:ring-2 focus:ring-[#D94693]/20 focus:border-[#D94693]"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white text-sm font-bold shadow-soft transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{t('save')}</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB: REMINDERS & ALERTS */}
        {activeTab === 'reminders' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-[#29213A]">{isHi ? 'ध्वनि एवं सूचना प्राथमिकताएं' : 'Chime & Notification Preferences'}</h3>
              <p className="text-xs text-[#756D7A]">{isHi ? 'वरिष्ठ देखभालकर्ताओं के लिए कोमल और स्पष्ट आवाजें।' : 'Gentle tones created specifically for comfort and high audibility.'}</p>
            </div>

            <div className="space-y-4 divide-y divide-[#FAF0F5]">
              <div className="pt-3 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#29213A]">{isHi ? 'कोमल घंटी की ध्वनि' : 'Gentle Chime Sound'}</h4>
                  <p className="text-xs text-[#756D7A]">{isHi ? 'दवा के समय शांत घंटी बजती है।' : 'Soft singing bowl chime when a medication is due.'}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleReminder('soundChime')}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    reminderPrefs.soundChime ? 'bg-[#D94693]' : 'bg-[#E2D2DE]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform ${
                      reminderPrefs.soundChime ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="pt-3 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#29213A]">{isHi ? 'बड़े बैनर अलर्ट' : 'Large Banner Alerts'}</h4>
                  <p className="text-xs text-[#756D7A]">{isHi ? 'स्क्रीन पर बड़े और स्पष्ट अक्षरों में रिमाइंडर कार्ड।' : 'Displays clear, high-contrast reminder cards on your screen.'}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleReminder('highPriorityBanners')}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    reminderPrefs.highPriorityBanners ? 'bg-[#D94693]' : 'bg-[#E2D2DE]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform ${
                      reminderPrefs.highPriorityBanners ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB: GUARDIAN PREFERENCES */}
        {activeTab === 'guardianSettings' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200">
              <h4 className="font-bold text-sm text-purple-900">{isHi ? 'अभिभावक पोर्टल सूचनाएं' : 'Guardian Portal Notifications'}</h4>
              <p className="text-xs text-purple-700 mt-0.5">
                {isHi ? 'मीना जी के स्वास्थ्य रुझानों की संक्षिप्त सूचना प्राप्त करें।' : "Receive subtle email or SMS digests about Meena ji's shared wellness trends."}
              </p>
            </div>

            <div className="space-y-4 text-xs text-[#29213A]">
              <div className="flex items-center justify-between">
                <span>{isHi ? 'दैनिक शाम 6:00 बजे स्वास्थ्य सारांश' : 'Daily 6:00 PM Wellness Summary Email'}</span>
                <input type="checkbox" defaultChecked className="accent-[#D94693] w-4 h-4 rounded cursor-pointer" />
              </div>
              <div className="flex items-center justify-between">
                <span>{isHi ? 'दवा छूटने पर तुरंत सूचना' : 'SMS Alert if scheduled medications are skipped'}</span>
                <input type="checkbox" defaultChecked className="accent-[#D94693] w-4 h-4 rounded cursor-pointer" />
              </div>
            </div>
          </div>
        )}

        {/* TAB: LANGUAGE & DISPLAY */}
        {activeTab === 'language' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-[#29213A]">{t('settingsLangTitle')}</h3>
              <p className="text-xs text-[#756D7A]">{t('settingsLangDesc')}</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#29213A] mb-2">{isHi ? 'भाषा चुनें' : 'Preferred Language'}</label>
                <div className="grid grid-cols-2 gap-3 max-w-sm">
                  {[
                    { id: 'en', label: 'English' },
                    { id: 'hi', label: 'हिन्दी (Hindi)' }
                  ].map((lang) => (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => {
                        setLanguage(lang.id);
                        showToast(`Language set to ${lang.label}`, 'success');
                      }}
                      className={`py-3 px-4 rounded-2xl text-xs font-bold border transition-all text-center cursor-pointer ${
                        language === lang.id
                          ? 'border-[#D94693] bg-[#FAF0F5] text-[#6B246B] shadow-xs'
                          : 'border-[#F3DDEB] bg-white text-[#756D7A] hover:bg-[#FAF0F5]'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-[#F5E6F0]">
                <div>
                  <h4 className="text-sm font-bold text-[#29213A]">{isHi ? 'बड़े और आसान अक्षर' : 'Large Easy-Read Typography'}</h4>
                  <p className="text-xs text-[#756D7A]">{isHi ? 'पढ़ने में आसानी के लिए बड़े अक्षरों का प्रदर्शन।' : 'Enlarges font sizes across all daily reminder cards.'}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLargeText(!largeText);
                    showToast(isHi ? 'फॉन्ट सेटिंग अपडेट हो गई।' : `Large font display ${!largeText ? 'enabled' : 'disabled'}.`, 'info');
                  }}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    largeText ? 'bg-[#D94693]' : 'bg-[#E2D2DE]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transform transition-transform ${
                      largeText ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Demo Controls Bar */}
      <div className="p-4 rounded-3xl bg-white border border-[#F3DDEB] shadow-card flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#756D7A]">
        <span>{isHi ? 'अकादमिक प्रदर्शन नियंत्रण' : 'Academic Demonstration Controls'}</span>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportData}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF0F5] hover:bg-[#F3DDEB] text-[#6B246B] font-bold border border-[#F3DDEB] transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isHi ? 'प्रोफाइल डाउनलोड (JSON)' : 'Export Profile (JSON)'}</span>
          </button>
          <button
            onClick={handleResetData}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold border border-slate-200 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isHi ? 'डेमो रीसेट करें' : 'Reset Demo'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
