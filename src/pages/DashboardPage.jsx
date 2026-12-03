import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/apiClient';
import {
  Heart,
  Bell,
  Activity,
  Sparkles,
  ArrowRight,
  Flame,
  ShieldCheck,
  TrendingDown,
  Volume2,
  VolumeX,
  Square,
  Loader2
} from 'lucide-react';
import { MeenaJiAvatar, BotanicalFlowerStem } from '../components/common/Illustrations';

export default function DashboardPage() {
  const { user, burnoutData, healthDebt } = useApp();
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [dailyTip, setDailyTip] = useState(null);
  const [isListeningAloud, setIsListeningAloud] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const tipAudioRef = useRef(null);

  // Fetch AI personalized daily recommendations
  useEffect(() => {
    let isMounted = true;
    const uid = user?.userId || user?.id || 'caregiver_1';
    api.recommendations.getDaily(uid, language)
      .then((data) => {
        if (isMounted && data?.recommendations?.length > 0) {
          setDailyTip(data.recommendations[0]);
        }
      })
      .catch(() => {
        // Fallback already provided in state
      });
    return () => {
      isMounted = false;
    };
  }, [language, user?.userId, user?.profileCompleted]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if (tipAudioRef.current) {
        tipAudioRef.current.pause();
        tipAudioRef.current = null;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const fallbackBrowserTTS = (text, activeLang, phoneticText = null) => {
    if (!('speechSynthesis' in window)) {
      setIsLoadingAudio(false);
      setIsListeningAloud(false);
      return;
    }

    const isHindiText = /[\u0900-\u097F]/.test(text);
    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find(
      (v) => (v.lang && v.lang.toLowerCase().replace('_', '-').startsWith('hi')) ||
             v.name.toLowerCase().includes('hindi') ||
             v.name.toLowerCase().includes('kalpana') ||
             v.name.toLowerCase().includes('hemant')
    );

    let cleanText = text;
    let speechLang = 'en-IN';
    let selectedVoice = null;

    if (isHindiText || activeLang === 'hi') {
      if (hindiVoice) {
        speechLang = 'hi-IN';
        selectedVoice = hindiVoice;
      } else {
        speechLang = 'en-IN';
        cleanText = phoneticText || text;
        const indianVoice = voices.find(
          (v) => (v.lang && v.lang.toLowerCase().replace('_', '-').startsWith('en-in')) ||
                 v.name.toLowerCase().includes('india') ||
                 v.name.toLowerCase().includes('neerja') ||
                 v.name.toLowerCase().includes('prabhat')
        );
        if (indianVoice) selectedVoice = indianVoice;
      }
    } else {
      speechLang = 'en-IN';
      const indianVoice = voices.find(
        (v) => (v.lang && v.lang.toLowerCase().replace('_', '-').startsWith('en-in')) ||
               v.name.toLowerCase().includes('india') ||
               v.name.toLowerCase().includes('neerja') ||
               v.name.toLowerCase().includes('prabhat')
      );
      if (indianVoice) selectedVoice = indianVoice;
    }

    cleanText = cleanText
      .replace(/[*#_~`>]/g, '')
      .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = speechLang;
    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.rate = 0.92;
    utterance.pitch = 1.05;

    utterance.onstart = () => {
      setIsLoadingAudio(false);
      setIsListeningAloud(true);
    };

    utterance.onend = () => {
      setIsListeningAloud(false);
      setIsLoadingAudio(false);
    };

    utterance.onerror = () => {
      setIsListeningAloud(false);
      setIsLoadingAudio(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleToggleListenAloud = async () => {
    // If audio is currently playing, stop it
    if (isListeningAloud) {
      if (tipAudioRef.current) {
        tipAudioRef.current.pause();
        tipAudioRef.current = null;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsListeningAloud(false);
      setIsLoadingAudio(false);
      return;
    }

    const textToSpeak = dailyTip?.text || `${displayName}, remember to take a quiet 20-minute horizontal rest before 3 PM to ease knee and lower back pressure. 💗`;
    if (!textToSpeak.trim()) return;

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (tipAudioRef.current) {
      tipAudioRef.current.pause();
      tipAudioRef.current = null;
    }

    setIsLoadingAudio(true);

    const isHindiText = /[\u0900-\u097F]/.test(textToSpeak);
    const activeLang = isHindiText || language === 'hi' ? 'hi' : 'en';

    try {
      const ttsResult = await api.voice.tts(textToSpeak, activeLang);
      if (ttsResult?.success && ttsResult?.audio_base64) {
        const audio = new Audio(`data:${ttsResult.mime_type || 'audio/wav'};base64,${ttsResult.audio_base64}`);
        tipAudioRef.current = audio;

        audio.onplay = () => {
          setIsLoadingAudio(false);
          setIsListeningAloud(true);
        };

        audio.onended = () => {
          setIsListeningAloud(false);
          setIsLoadingAudio(false);
          tipAudioRef.current = null;
        };

        audio.onerror = () => {
          console.warn('Sarvam audio playback failed; using browser fallback');
          fallbackBrowserTTS(textToSpeak, activeLang, ttsResult?.phonetic_text);
        };

        await audio.play();
      } else {
        fallbackBrowserTTS(textToSpeak, activeLang, ttsResult?.phonetic_text);
      }
    } catch (err) {
      console.warn('TTS API unavailable, using browser speech synthesis:', err);
      fallbackBrowserTTS(textToSpeak, activeLang);
    }
  };

  const quickActions = [
    {
      id: 1,
      title: t('dashAction1Title'),
      description: t('dashAction1Desc'),
      icon: Heart,
      iconColor: 'text-[#D94693]',
      bgColor: 'bg-[#FCEBF4]',
      link: '/profile',
    },
    {
      id: 2,
      title: t('dashAction2Title'),
      description: t('dashAction2Desc'),
      icon: Bell,
      iconColor: 'text-[#8B5CF6]',
      bgColor: 'bg-[#F3E8FA]',
      link: '/reminders',
    },
    {
      id: 3,
      title: t('dashAction3Title'),
      description: t('dashAction3Desc'),
      icon: Activity,
      iconColor: 'text-[#D94693]',
      bgColor: 'bg-[#FCEBF4]',
      link: '/exercises',
    },
    {
      id: 4,
      title: t('dashAction4Title'),
      description: t('dashAction4Desc'),
      icon: Sparkles,
      iconColor: 'text-[#7C3AED]',
      bgColor: 'bg-[#EDE9FE]',
      link: '/assistant',
    },
  ];

  const displayName = user?.name || (language === 'hi' ? 'प्रिय' : 'Caregiver');
  const isProfileIncomplete = Boolean(burnoutData?.profileIncomplete || (user?.userId && user.userId !== 'caregiver_1' && !user?.profileCompleted));
  const cbiScore = isProfileIncomplete ? '—' : (burnoutData?.score ?? 43);
  const cbiLevel = isProfileIncomplete ? 'Setup Required' : (burnoutData?.level || 'Moderate');
  const debtScore = isProfileIncomplete ? '—' : (healthDebt?.currentDebtPercent ?? 36);
  const debtChange = healthDebt?.changePercent || -8;

  return (
    <div className="space-y-7 max-w-6xl mx-auto">
      {/* Page Header / Greeting */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight flex items-center gap-2">
          <span>{t('dashGreeting', { name: displayName })}</span>
        </h1>
        <p className="text-sm font-medium text-[#756D7A]">{t('dashSubGreeting')}</p>
      </div>

      {/* Incomplete Health Profile Banner */}
      {isProfileIncomplete && (
        <div className="p-5 rounded-3xl bg-amber-50 border border-amber-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm sm:text-base font-extrabold text-amber-900">
              Complete your health profile to unlock personalized insights.
            </h3>
            <p className="text-xs text-amber-800">
              Share your body details, lifestyle routine, and wellness goals so Saarthi can calculate accurate burnout and self-care insights.
            </p>
          </div>
          <Link
            to="/onboarding"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white text-xs font-bold shadow-xs transition-all"
          >
            <span>Complete Health Profile</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Top Main Cards: Hero Banner + Motivational Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Main Hero Card: Small steps, big changes! */}
        <div className="lg:col-span-8 rounded-3xl sm:rounded-4xl p-6 sm:p-8 bg-gradient-to-r from-[#FEEFEA] via-[#FCECF3] to-[#FADBEB] border border-[#F3DDEB] shadow-soft flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden">
          {/* Portrait of Meena ji */}
          <div className="shrink-0 flex items-center justify-center">
            <MeenaJiAvatar className="w-28 h-28 sm:w-32 sm:h-32 shadow-soft ring-4 ring-white" />
          </div>

          {/* Hero Text & CTA */}
          <div className="space-y-3 text-center sm:text-left z-10 flex-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight leading-tight whitespace-pre-line">
              {t('dashHeroTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-[#544B5B] max-w-md leading-relaxed">
              {t('dashHeroDesc')}
            </p>
            <div className="pt-1 flex items-center gap-3 justify-center sm:justify-start flex-wrap">
              <Link
                to="/insights"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white text-xs sm:text-sm font-bold shadow-soft hover:shadow-soft-lg active:scale-95 transition-all"
              >
                <span>{t('dashViewHealthPlan')}</span>
              </Link>
              <Link
                to="/assistant"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/90 hover:bg-white text-[#6B246B] text-xs sm:text-sm font-bold border border-[#F3DDEB] shadow-xs hover:shadow-soft transition-all"
              >
                <Volume2 className="w-4 h-4 text-[#D94693]" />
                <span>AI Voice Assistant</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Side Motivational Card */}
        <div className="lg:col-span-4 rounded-3xl sm:rounded-4xl p-6 bg-[#FFF9F8] border border-[#F3DDEB] shadow-soft flex items-center justify-between gap-4">
          <div className="shrink-0">
            <BotanicalFlowerStem className="w-14 sm:w-16 h-28" />
          </div>

          <div className="flex-1 text-right sm:text-left pl-2">
            <p className="font-serif italic text-base sm:text-lg text-[#6B246B] font-semibold leading-relaxed">
              {t('dashQuote')}
            </p>
          </div>
        </div>
      </div>

      {/* AI Health Engines Summary Cards (CBI, Health Debt, AI Personalized Recommendation) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Caregiver Burnout Index Card */}
        <Link
          to="/burnout"
          className="bg-white rounded-3xl p-5 sm:p-6 border border-[#F3DDEB] shadow-soft hover:shadow-soft-lg hover:border-[#D94693] transition-all flex flex-col justify-between group cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shadow-xs">
                <Flame className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#29213A] group-hover:text-[#D94693] transition-colors">
                  Burnout Index (CBI)
                </h4>
                <p className="text-[11px] text-[#756D7A]">Caregiver Strain Engine</p>
              </div>
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
              cbiScore <= 35 ? 'bg-emerald-50 text-emerald-700' :
              cbiScore <= 60 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
            }`}>
              {cbiLevel}
            </span>
          </div>

          <div className="my-4 space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-[#29213A]">{cbiScore}</span>
              <span className="text-xs font-semibold text-[#756D7A]">/ 100 benchmark</span>
            </div>
            <div className="w-full bg-[#FAF0F5] h-2.5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-[#D94693] rounded-full transition-all duration-700"
                style={{ width: `${Math.min(100, Math.max(10, cbiScore))}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-bold text-[#D94693] pt-2 border-t border-[#F5E6F0]">
            <span>Deep CBI Analysis</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Health Debt Score Card */}
        <Link
          to="/health-debt"
          className="bg-white rounded-3xl p-5 sm:p-6 border border-[#F3DDEB] shadow-soft hover:shadow-soft-lg hover:border-[#D94693] transition-all flex flex-col justify-between group cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-[#D94693] flex items-center justify-center shadow-xs">
                <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#29213A] group-hover:text-[#D94693] transition-colors">
                  Health Debt Score
                </h4>
                <p className="text-[11px] text-[#756D7A]">Neglected Self-Care Habits</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 inline-flex items-center gap-1">
              <TrendingDown className="w-3 h-3" />
              {debtChange}%
            </span>
          </div>

          <div className="my-4 space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-extrabold text-[#29213A]">{debtScore}%</span>
              <span className="text-xs font-semibold text-[#756D7A]">cumulative debt</span>
            </div>
            <div className="w-full bg-[#FAF0F5] h-2.5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-400 to-[#D94693] rounded-full transition-all duration-700"
                style={{ width: `${Math.min(100, Math.max(10, debtScore))}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-bold text-[#D94693] pt-2 border-t border-[#F5E6F0]">
            <span>Manage Debt & Tasks</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Personalized AI Daily Recommendation */}
        <div className="bg-gradient-to-br from-[#FAF0F5] to-white rounded-3xl p-5 sm:p-6 border border-[#F3DDEB] shadow-soft flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shadow-xs">
                <Sparkles className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#29213A]">
                  AI Daily Recommendation
                </h4>
                <p className="text-[11px] text-purple-600 font-semibold">Gemini + Sarvam Bulbul</p>
              </div>
            </div>
          </div>

          <div className="my-3 text-xs sm:text-sm text-[#544B5B] leading-relaxed font-medium line-clamp-3">
            {dailyTip?.text || `${displayName}, remember to take a quiet 20-minute horizontal rest before 3 PM to ease knee and lower back pressure. 💗`}
          </div>

          <div className="pt-2 border-t border-[#F5E6F0] flex items-center justify-between">
            <button
              type="button"
              onClick={handleToggleListenAloud}
              disabled={isLoadingAudio}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                isListeningAloud
                  ? 'bg-rose-100 text-rose-700 border border-rose-300 shadow-xs animate-pulse'
                  : 'bg-pink-50 hover:bg-pink-100 text-[#D94693] border border-[#F3DDEB]'
              }`}
              title={isListeningAloud ? (language === 'hi' ? 'रोकें' : 'Stop') : (language === 'hi' ? 'बोलकर सुनें' : 'Listen Aloud')}
            >
              {isLoadingAudio ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D94693]" />
                  <span>{language === 'hi' ? 'तैयार हो रहा है...' : 'Loading...'}</span>
                </>
              ) : isListeningAloud ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-rose-600 text-rose-600" />
                  <span>{language === 'hi' ? 'रोकें' : 'Stop'}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{language === 'hi' ? 'बोलकर सुनें' : 'Listen Aloud'}</span>
                </>
              )}
            </button>
            <Link
              to="/exercises"
              className="text-xs font-bold text-[#756D7A] hover:text-[#29213A]"
            >
              Exercises →
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions Section */}
      <div className="space-y-3.5 pt-2">
        <h3 className="text-lg font-extrabold text-[#29213A] tracking-tight">
          {t('dashQuickActions')}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.id}
                to={action.link}
                className="bg-white rounded-3xl p-5 border border-[#F3DDEB] shadow-soft hover:shadow-soft-lg hover:border-[#D94693] hover:-translate-y-0.5 transition-all flex flex-col justify-between space-y-4 group"
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${action.bgColor} ${action.iconColor} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-6 h-6 stroke-[2.2]" />
                </div>

                <div className="space-y-1">
                  <h4 className="font-bold text-sm sm:text-base text-[#29213A] group-hover:text-[#D94693] transition-colors">
                    {action.title}
                  </h4>
                  <p className="text-xs text-[#756D7A] leading-snug">{action.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
