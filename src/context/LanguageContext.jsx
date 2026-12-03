import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    // Brand & Common
    appName: 'Saarthi',
    appTagline: 'AI-Powered Caregiver Companion',
    activePortal: 'Active Portal',
    caregiver: 'Caregiver',
    guardian: 'Guardian',
    caregiverName: 'Meena ji',
    guardianName: 'Priya',
    settings: 'Settings & Privacy',
    signOut: 'Sign Out',
    switchDemoView: 'Switch Demo View',
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
    back: 'Back',
    done: 'Done',
    loading: 'Loading...',
    start: 'Start',
    pause: 'Pause',
    reset: 'Reset',
    replay: 'Replay',
    mute: 'Mute',
    unmute: 'Unmute',
    fullscreen: 'Fullscreen',
    step: 'STEP',

    // Top Navigation & Alerts
    caregiverAlerts: 'Caregiver Alerts',
    newAlerts: '2 new',
    alertVitaminD: 'Vitamin D3 reminder',
    alertVitaminDDesc: 'Scheduled for 08:00 AM with breakfast.',
    alertWater: 'Hydration Check-in',
    alertWaterDesc: 'Time for your 2-hour water glass! 💧',
    langAuto: '🌐 Auto',
    langEn: 'English',
    langHi: 'हिन्दी',

    // Sidebar Navigation
    navHome: 'Home',
    navProfile: 'Health Profile',
    navReminders: 'Reminders',
    navInsights: 'Health Insights',
    navExercises: 'Exercises',
    navAssistant: 'AI Assistant',
    navOverview: 'Overview',
    navSettings: 'Settings',

    // Landing Page
    landingHeroTitle: 'The people who take care of everyone deserve someone to take care of them.',
    landingHeroSub: 'Saarthi is your gentle AI-powered companion for everyday wellness, self-care and caregiving.',
    landingGetStarted: 'Get Started',
    landingLogIn: 'Log In',
    landingAboutTitle: 'Care for yourself while caring for everyone else.',
    landingAboutSub: 'Designed with warmth and empathy for family caregivers.',
    landingFeat1Title: 'Personalized Wellness',
    landingFeat1Desc: 'Simple suggestions designed around your everyday routine and energy levels.',
    landingFeat2Title: 'Gentle Guided Movement',
    landingFeat2Desc: 'Short, visual, chair-based exercises for knee comfort and back relief.',
    landingFeat3Title: 'Voice & Language Support',
    landingFeat3Desc: 'Speak comfortably in English, हिन्दी, or Hinglish with immediate audio response.',
    landingFeat4Title: 'Family Peace of Mind',
    landingFeat4Desc: 'Keep your loved ones updated on your wellbeing while preserving your full privacy.',
    landingQuote: '“Taking care of my mother-in-law used to leave me with no time for my knees. Saarthi reminds me to breathe and take my vitamins.”',
    landingQuoteAuthor: '— Sunita S., 58, Family Caregiver',
    landingCtaTitle: 'Begin your self-care journey today.',
    landingCtaBtn: 'Join Saarthi for Free',

    // Login & Signup
    loginTitle: 'Welcome back to Saarthi',
    loginSubtitle: 'Your gentle wellness space awaits you.',
    loginEmailLabel: 'Email address',
    loginEmailPlaceholder: 'meena@example.com',
    loginPasswordLabel: 'Password',
    loginPasswordPlaceholder: '••••••••',
    loginRoleSelect: 'I am logging in as:',
    loginBtn: 'Log In to Saarthi',
    loginNoAccount: "Don't have an account?",
    loginSignUpLink: 'Sign Up',
    signupTitle: 'Create your Saarthi account',
    signupSubtitle: 'A supportive companion for your daily wellbeing.',
    signupNameLabel: 'Your Full Name',
    signupNamePlaceholder: 'Meena Sharma',
    signupBtn: 'Create Free Account',
    signupHasAccount: 'Already have an account?',
    signupLoginLink: 'Log In',

    // Dashboard Page
    dashGreeting: 'Good Morning, {name} ☀️',
    dashSubGreeting: "You're doing great! Take care of yourself too. 💗",
    dashHeroTitle: 'Small steps,\nbig changes!',
    dashHeroDesc: "Your health matters too. Let's keep you strong, happy and healthy.",
    dashViewHealthPlan: 'View Health Plan',
    dashQuote: '“You take care of everyone... now let us take care of you. 💗”',
    dashQuickActions: 'Quick Actions',
    dashAction1Title: 'My Health Profile',
    dashAction1Desc: 'Track your vitals & routine',
    dashAction2Title: 'Daily Reminders',
    dashAction2Desc: 'Medications & water schedule',
    dashAction3Title: 'Gentle Exercises',
    dashAction3Desc: 'Low-impact stretches for back & knees',
    dashAction4Title: 'Talk to AI Assistant',
    dashAction4Desc: 'Voice-enabled companion guidance',

    // Health Profile Page
    profileTitle: 'My Health Profile 🌸',
    profileSubtitle: 'Keep track of your health details and wellness routine.',
    profileEditBtn: 'Edit Profile',
    profileVitalsTitle: 'Current Health Vitals',
    profileBp: 'Blood Pressure',
    profileSugar: 'Fasting Sugar',
    profileMobility: 'Mobility Status',
    profileSleep: 'Average Sleep',
    profileMedicationsTitle: 'Current Daily Medications',
    profileDoctorNotesTitle: 'Caregiver Notes & Comfort Goals',
    profileGoals: 'Gentle knee movement, daily hydration, and 7+ hours restful sleep.',

    // Reminders Page
    remindersTitle: 'Daily Reminders ⏰',
    remindersSubtitle: 'Never miss your medicines, water intake, or restful breaks.',
    remindersAddBtn: '+ Add New Reminder',
    remindersAllTab: 'All Reminders',
    remindersTaken: 'Taken',
    remindersPending: 'Pending',
    remindersMarkTaken: 'Mark as Taken',
    remindersMarkPending: 'Mark as Pending',
    remindersEmpty: 'No reminders set yet.',

    // Health Insights Page
    insightsTitle: 'Health Insights & Wellbeing 📊',
    insightsSubtitle: 'Gentle reflections on your physical comfort and daily recovery.',
    insightsRecoveryScore: 'Daily Recovery Score',
    insightsSleepAnalysis: 'Sleep & Rest Analysis',
    insightsActivityLevel: 'Daily Activity Level',
    insightsTipsTitle: 'Personalized Care Tips for Today',

    // Exercises Page
    exercisesTitle: 'Move gently, feel better. 🌸',
    exercisesSubtitle: "Choose what you'd like help with and Saarthi will suggest suitable exercises.",
    exercisesGoalBadge: 'Suggested for your wellness goal',
    exercisesSelectConcerns: 'Select Your Wellness Concerns',
    exercisesSelectedCount: '{count} selected',
    exercisesLibraryTitle: 'Visual Exercise Library ({count})',
    exercisesLibraryPacing: 'Move gently 5 times • No strain 💗',
    exercisesViewBtn: 'View Exercise',
    exercisesDoneBtn: 'Done with Exercise 💗',
    exercisesSafetyTip: 'Safety Tip:',
    exercisesSafetyNotice: 'Stop if you feel pain or discomfort. If you have a medical condition or injury, consult a healthcare professional before exercising.',
    exercisesStepsTitle: 'Easy Steps to Follow',
    exercisesVideoLabel: 'Animated Demonstration',

    // AI Assistant Page
    assistantTitle: 'AI Assistant',
    assistantVoiceBadge: 'Voice-Enabled',
    assistantSubtitle: 'Talk or type in English, हिन्दी, or Hinglish — I am here to support you',
    assistantNewChat: 'New Chat',
    assistantSuggestions: 'Suggestions:',
    assistantPlaceholder: 'Ask Saarthi anything (e.g. back pain, tired, knee comfort)...',
    assistantListening: '🔴 Listening... Speak naturally to Saarthi',
    assistantProcessing: '✨ Understanding your words...',
    assistantThinking: 'Saarthi is thinking... 💗',
    assistantSpeaking: '🔊 Saarthi is speaking...',
    assistantStopSpeaking: '⏹ Stop',
    assistantListenAloud: '🔊 Listen',
    assistantEmptyTitle: 'Namaste, {name}! 💗',
    assistantEmptyDesc: 'Tap the large microphone or type below. Ask anything about knee stiffness, fatigue, morning routines, or gentle stretching.',
    assistantError: "I'm having a little trouble responding right now. Please try again in a moment. 💗",

    // Guardian Page
    guardianTitle: 'Guardian Family Portal 🛡️',
    guardianSubtitle: "Stay quietly reassured about Meena ji's daily comfort and medications.",
    guardianConsentNotice: 'Meena ji has consented to share general wellness and daily check-in activity.',
    guardianStatusTitle: "Today's Wellness Status",
    guardianRecentActivity: 'Recent Wellness Check-ins',

    // Settings Page
    settingsTitle: 'Settings & Privacy ⚙️',
    settingsSubtitle: 'Manage your preferences, language, and family sharing controls.',
    settingsLangTitle: 'Language Preference',
    settingsLangDesc: 'Choose how Saarthi talks and displays information for you.',
    settingsFamilyTitle: 'Family Sharing & Privacy',
    settingsFamilyDesc: 'Control what information your family guardian can see.',
  },

  hi: {
    // Brand & Common
    appName: 'सारथी',
    appTagline: 'AI-संचालित देखभाल साथी',
    activePortal: 'सक्रिय पोर्टल',
    caregiver: 'देखभालकर्ता',
    guardian: 'अभिभावक / परिवार',
    caregiverName: 'मीना जी',
    guardianName: 'प्रिया',
    settings: 'सेटिंग्स और गोपनीयता',
    signOut: 'लॉग आउट करें',
    switchDemoView: 'डेमो दृश्य बदलें',
    save: 'सुरक्षित करें',
    cancel: 'रद्द करें',
    close: 'बंद करें',
    back: 'वापस जाएं',
    done: 'पूरा हुआ',
    loading: 'लोड हो रहा है...',
    start: 'शुरू करें',
    pause: 'रोकें',
    reset: 'रीसेट करें',
    replay: 'पुनः चलाएं',
    mute: 'म्यूट करें',
    unmute: 'आवाज़ खोलें',
    fullscreen: 'फुलस्क्रीन',
    step: 'चरण',

    // Top Navigation & Alerts
    caregiverAlerts: 'स्वास्थ्य सूचनाएं',
    newAlerts: '2 नई',
    alertVitaminD: 'विटामिन D3 रिमाइंडर',
    alertVitaminDDesc: 'सुबह 08:00 बजे नाश्ते के साथ निर्धारित।',
    alertWater: 'पानी पीने का समय',
    alertWaterDesc: 'आपका 2 घंटे वाला पानी का गिलास पीने का समय! 💧',
    langAuto: '🌐 ऑटो',
    langEn: 'English',
    langHi: 'हिन्दी',

    // Sidebar Navigation
    navHome: 'होम',
    navProfile: 'स्वास्थ्य प्रोफाइल',
    navReminders: 'रिमाइंडर',
    navInsights: 'स्वास्थ्य जानकारी',
    navExercises: 'व्यायाम',
    navAssistant: 'AI सहायक',
    navOverview: 'अवलोकन',
    navSettings: 'सेटिंग्स',

    // Landing Page
    landingHeroTitle: 'जो सबका ख्याल रखते हैं, उनका ख्याल रखने वाला भी कोई होना चाहिए।',
    landingHeroSub: 'सारथी आपके दैनिक स्वास्थ्य, आत्म-देखभाल और देखभाल के लिए आपका कोमल AI साथी है।',
    landingGetStarted: 'शुरू करें',
    landingLogIn: 'लॉग इन करें',
    landingAboutTitle: 'सबका ख्याल रखते हुए खुद का भी ख्याल रखें।',
    landingAboutSub: 'पारिवारिक देखभालकर्ताओं के लिए स्नेह और समझदारी से बनाया गया।',
    landingFeat1Title: 'व्यक्तिगत स्वास्थ्य',
    landingFeat1Desc: 'आपकी दिनचर्या और ऊर्जा के अनुसार सरल और उपयोगी सुझाव।',
    landingFeat2Title: 'आसान व कोमल व्यायाम',
    landingFeat2Desc: 'कमर और घुटनों के आराम के लिए कुर्सी पर बैठकर करने वाले आसान वीडियो अभ्यास।',
    landingFeat3Title: 'आवाज़ और भाषा सहायता',
    landingFeat3Desc: 'हिन्दी, English या Hinglish में आसानी से बोलें और तुरंत उत्तर सुनें।',
    landingFeat4Title: 'परिवार का मानसिक सुकून',
    landingFeat4Desc: 'अपनी पूरी गोपनीयता बनाए रखते हुए परिवार को अपनी सेहत से निश्चिंत रखें।',
    landingQuote: '“सासू माँ की सेवा में मुझे अपने घुटनों के दर्द का ध्यान ही नहीं रहता था। सारथी मुझे समय पर पानी पीने और आराम करने की याद दिलाता है।”',
    landingQuoteAuthor: '— सुनीता एस., 58 वर्ष, पारिवारिक देखभालकर्ता',
    landingCtaTitle: 'आज ही अपनी आत्म-देखभाल की यात्रा शुरू करें।',
    landingCtaBtn: 'सारथी से निःशुल्क जुड़ें',

    // Login & Signup
    loginTitle: 'सारथी में आपका स्वागत है',
    loginSubtitle: 'आपका अपना कोमल स्वास्थ्य साथी उपस्थित है।',
    loginEmailLabel: 'ईमेल पता',
    loginEmailPlaceholder: 'meena@example.com',
    loginPasswordLabel: 'पासवर्ड',
    loginPasswordPlaceholder: '••••••••',
    loginRoleSelect: 'मैं इस रूप में प्रवेश कर रही हूँ:',
    loginBtn: 'सारथी में लॉग इन करें',
    loginNoAccount: 'खाता नहीं है?',
    loginSignUpLink: 'नया खाता बनाएं',
    signupTitle: 'सारथी खाता बनाएं',
    signupSubtitle: 'आपकी रोज़मर्रा की सेहत के लिए एक सच्चा मददगार।',
    signupNameLabel: 'आपका पूरा नाम',
    signupNamePlaceholder: 'मीना शर्मा',
    signupBtn: 'निःशुल्क खाता बनाएं',
    signupHasAccount: 'क्या पहले से खाता है?',
    signupLoginLink: 'लॉग इन करें',

    // Dashboard Page
    dashGreeting: 'सुप्रभात, {name} ☀️',
    dashSubGreeting: 'आप बहुत अच्छा कर रही हैं! अपना भी थोड़ा ध्यान रखें। 💗',
    dashHeroTitle: 'छोटे-छोटे कदम,\nबड़ा बदलाव!',
    dashHeroDesc: 'आपकी सेहत भी बहुत महत्वपूर्ण है। आइए आपको स्वस्थ और प्रसन्न रखें।',
    dashViewHealthPlan: 'स्वास्थ्य योजना देखें',
    dashQuote: '“आप सबका ख्याल रखती हैं... अब हमें आपका ख्याल रखने दें। 💗”',
    dashQuickActions: 'त्वरित सेवाएं',
    dashAction1Title: 'मेरी स्वास्थ्य प्रोफाइल',
    dashAction1Desc: 'अपनी सेहत और दिनचर्या देखें',
    dashAction2Title: 'दैनिक रिमाइंडर',
    dashAction2Desc: 'दवाइयां और पानी का समय',
    dashAction3Title: 'कोमल व्यायाम',
    dashAction3Desc: 'कमर और घुटनों के लिए आसान स्ट्रेच',
    dashAction4Title: 'AI सहायक से बात करें',
    dashAction4Desc: 'आवाज़ के साथ बातचीत और मार्गदर्शन',

    // Health Profile Page
    profileTitle: 'मेरी स्वास्थ्य प्रोफाइल 🌸',
    profileSubtitle: 'अपनी सेहत के मुख्य विवरण और दिनचर्या पर नज़र रखें।',
    profileEditBtn: 'प्रोफाइल बदलें',
    profileVitalsTitle: 'वर्तमान स्वास्थ्य आंकड़े',
    profileBp: 'रक्तचाप (BP)',
    profileSugar: 'खाली पेट शुगर',
    profileMobility: 'गतिशीलता स्थिति',
    profileSleep: 'औसत नींद',
    profileMedicationsTitle: 'दैनिक दवाइयां',
    profileDoctorNotesTitle: 'देखभालकर्ता नोट्स और लक्ष्य',
    profileGoals: 'घुटनों का हल्का व्यायाम, नियमित पानी पीना, और 7+ घंटे की शांतिपूर्ण नींद।',

    // Reminders Page
    remindersTitle: 'दैनिक रिमाइंडर ⏰',
    remindersSubtitle: 'अपनी दवाइयां, पानी पीने का समय या विश्राम का ब्रेक कभी न भूलें।',
    remindersAddBtn: '+ नया रिमाइंडर जोड़ें',
    remindersAllTab: 'सभी रिमाइंडर',
    remindersTaken: 'ली जा चुकी',
    remindersPending: 'बाकी है',
    remindersMarkTaken: 'ली गई के रूप में चिन्हित करें',
    remindersMarkPending: 'लंबित करें',
    remindersEmpty: 'अभी कोई रिमाइंडर नहीं है।',

    // Health Insights Page
    insightsTitle: 'स्वास्थ्य जानकारी और सेहत 📊',
    insightsSubtitle: 'आपके शारीरिक आराम और दैनिक रिकवरी का कोमल विश्लेषण।',
    insightsRecoveryScore: 'दैनिक रिकवरी स्कोर',
    insightsSleepAnalysis: 'नींद और विश्राम विश्लेषण',
    insightsActivityLevel: 'दैनिक गतिविधि स्तर',
    insightsTipsTitle: 'आज के लिए विशेष स्वास्थ्य सुझाव',

    // Exercises Page
    exercisesTitle: 'कोमल गति, बेहतर आराम। 🌸',
    exercisesSubtitle: 'चुनें कि आपको किस चीज़ में आराम चाहिए, सारथी उपयुक्त व्यायाम दिखाएगा।',
    exercisesGoalBadge: 'आपके स्वास्थ्य लक्ष्य के अनुसार',
    exercisesSelectConcerns: 'अपनी जरूरतें चुनें',
    exercisesSelectedCount: '{count} चुनी गई',
    exercisesLibraryTitle: 'व्यायाम वीडियो लाइब्रेरी ({count})',
    exercisesLibraryPacing: '5 बार धीरे-धीरे करें • कोई जोर न लगाएं 💗',
    exercisesViewBtn: 'व्यायाम देखें',
    exercisesDoneBtn: 'व्यायाम पूरा हुआ 💗',
    exercisesSafetyTip: 'सुरक्षा सूचना:',
    exercisesSafetyNotice: 'अगर आपको दर्द या असुविधा महसूस हो तो व्यायाम रोक दें। किसी बीमारी या चोट की स्थिति में व्यायाम शुरू करने से पहले स्वास्थ्य विशेषज्ञ से सलाह लें।',
    exercisesStepsTitle: 'आसान चरण',
    exercisesVideoLabel: 'एनिमेटेड वीडियो प्रदर्शन',

    // AI Assistant Page
    assistantTitle: 'AI सहायक',
    assistantVoiceBadge: 'आवाज़ समर्थित',
    assistantSubtitle: 'हिन्दी, English या Hinglish में बोलें या लिखें — मैं आपकी मदद के लिए उपस्थित हूँ',
    assistantNewChat: 'नई बातचीत',
    assistantSuggestions: 'सुझाव:',
    assistantPlaceholder: 'सारथी से कुछ भी पूछें (जैसे कमर दर्द, थकान, घुटनों का आराम)...',
    assistantListening: '🔴 सुन रही हूँ... सारथी से सहजता से बोलें',
    assistantProcessing: '✨ आपकी बात समझ रही हूँ...',
    assistantThinking: 'सारथी विचार कर रही है... 💗',
    assistantSpeaking: '🔊 सारथी बोल रही है...',
    assistantStopSpeaking: '⏹ रोकें',
    assistantListenAloud: '🔊 सुनें',
    assistantEmptyTitle: 'नमस्ते, {name}! 💗',
    assistantEmptyDesc: 'बड़ा माइक दबाकर बोलें या नीचे लिखें। घुटनों के दर्द, थकान, सुबह की दिनचर्या या आसान स्ट्रेचिंग के बारे में कुछ भी पूछें।',
    assistantError: 'मुझे उत्तर देने में थोड़ी परेशानी आ रही है। कृपया थोड़ी देर में पुनः प्रयास करें। 💗',

    // Guardian Page
    guardianTitle: 'परिवार / अभिभावक पोर्टल 🛡️',
    guardianSubtitle: 'मीना जी के दैनिक आराम और दवाइयों की जानकारी से निश्चिंत रहें।',
    guardianConsentNotice: 'मीना जी ने सामान्य स्वास्थ्य और दैनिक चेक-इन साझा करने की सहमति दी है।',
    guardianStatusTitle: 'आज का स्वास्थ्य स्तर',
    guardianRecentActivity: 'हाल की चेक-इन गतिविधियां',

    // Settings Page
    settingsTitle: 'सेटिंग्स और गोपनीयता ⚙️',
    settingsSubtitle: 'अपनी भाषा, प्राथमिकताएं और पारिवारिक साझाकरण प्रबंधित करें।',
    settingsLangTitle: 'भाषा का चयन',
    settingsLangDesc: 'चुनें कि सारथी आपके साथ किस भाषा में बात करे।',
    settingsFamilyTitle: 'पारिवारिक साझाकरण और गोपनीयता',
    settingsFamilyDesc: 'नियंत्रित करें कि परिवार के सदस्य क्या जानकारी देख सकते हैं।',
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('saarthi_language');
    return saved === 'hi' ? 'hi' : 'en';
  });

  useEffect(() => {
    localStorage.setItem('saarthi_language', language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'en' ? 'hi' : 'en'));
  };

  const changeLanguage = (newLang) => {
    if (newLang === 'en' || newLang === 'hi') {
      setLanguage(newLang);
    }
  };

  const t = (key, params = {}) => {
    const langDict = translations[language] || translations.en;
    let text = langDict[key] || translations.en[key] || key;
    if (typeof text === 'string') {
      Object.keys(params).forEach(pKey => {
        text = text.replace(new RegExp(`\\{${pKey}\\}`, 'g'), params[pKey]);
      });
    }
    return text;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
