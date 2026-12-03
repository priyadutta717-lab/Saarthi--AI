import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import {
  ShieldCheck,
  Heart,
  Moon,
  Footprints,
  Smile,
  Activity,
  TrendingUp,
  Clock,
  Sparkles,
  Phone,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { MeenaJiAvatar, FloralBouquetVaseIllustration } from '../components/common/Illustrations';

export default function GuardianDashboardPage() {
  const { user, metrics, familySharingConsent, showToast } = useApp();
  const { t, language } = useLanguage();
  const [nudgeSent, setNudgeSent] = useState(false);

  const isHi = language === 'hi';

  const handleSendNudge = () => {
    setNudgeSent(true);
    showToast(isHi ? "स्नेह संदेश भेजा गया: 'माँ आपका ध्यान रख रहे हैं, समय पर पानी पीजिएगा! 💗'" : "Sent a warm love note: 'Thinking of you Ma, stay hydrated! 💗'", "success");
    setTimeout(() => setNudgeSent(false), 3000);
  };

  const displayName = isHi ? t('caregiverName') : user.name;

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight">
            {t('guardianTitle')}
          </h1>
          <p className="text-sm sm:text-base text-[#665E6D] mt-0.5">
            {t('guardianSubtitle')}
          </p>
        </div>

        {/* Clear Consent Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#F3DDEB] text-xs font-semibold text-[#6B246B] shadow-xs self-start sm:self-auto">
          <ShieldCheck className="w-4 h-4 text-[#3FB950]" />
          <span>{isHi ? 'सहमति आधारित साझाकरण' : 'Shared with your permission'}</span>
        </div>
      </div>

      {/* Prominent Consent Banner */}
      <div className="bg-[#FAF0F5] border border-[#F3DDEB] rounded-3xl p-4 sm:p-5 flex items-start gap-3.5">
        <div className="w-9 h-9 rounded-2xl bg-white text-[#D94693] flex items-center justify-center shrink-0 shadow-xs mt-0.5">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-[#6B246B]">
            {isHi ? 'सहमति और गोपनीयता सुरक्षा' : 'Consent-Based Guardian Transparency'}
          </h3>
          <p className="text-xs text-[#756D7A] mt-0.5 leading-relaxed">
            {isHi
              ? 'यहाँ केवल वही सामान्य स्वास्थ्य जानकारी दिखाई देती है जिसे मीना जी ने साझा करने की सहमति दी है। व्यक्तिगत स्वास्थ्य नोट्स और AI बातचीत पूरी तरह निजी हैं।'
              : 'Only the wellness information Meena ji has chosen to share is visible here. Private health notes, clinical details, and personal AI companion conversations are strictly private.'}
          </p>
        </div>
      </div>

      {/* Caregiver Identity Card */}
      <div className="bg-white rounded-3xl sm:rounded-4xl border border-[#F3DDEB] p-5 sm:p-6 shadow-card flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full overflow-hidden border-2 border-[#D94693]/30 p-0.5 bg-[#FAF0F5] shrink-0 shadow-soft">
            <MeenaJiAvatar className="w-full h-full" />
          </div>
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#29213A]">
                {displayName} {isHi ? 'का स्वास्थ्य अवलोकन' : "'s Wellness Overview"}
              </h2>
              <span className="w-2.5 h-2.5 rounded-full bg-[#3FB950]" title="Active today" />
            </div>
            <p className="text-xs sm:text-sm text-[#756D7A] font-medium mt-0.5">
              {t('caregiver')} • {isHi ? 'आयु' : 'Age'}: {user.age} {isHi ? 'वर्ष' : 'years'} • {isHi ? 'सहमति से निगरानी' : 'Monitored with consent'}
            </p>
          </div>
        </div>

        {/* Action Button: Send love nudge */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleSendNudge}
            disabled={nudgeSent}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF0F5] hover:bg-[#F3DDEB] text-[#6B246B] text-xs sm:text-sm font-bold border border-[#F3DDEB] transition-all shadow-xs cursor-pointer"
          >
            <Heart className="w-4 h-4 text-[#D94693] fill-[#D94693]" />
            <span>{nudgeSent ? (isHi ? 'संदेश भेजा गया! 💗' : 'Love Note Sent! 💗') : (isHi ? 'स्नेह संदेश भेजें 💗' : 'Send Love Nudge')}</span>
          </button>

          <a
            href="tel:+919823456789"
            className="p-2.5 rounded-full bg-white hover:bg-[#FAF0F5] text-[#D94693] border border-[#F3DDEB] transition-colors shadow-xs cursor-pointer"
            title="Call Caregiver"
          >
            <Phone className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* High-Level Overall Wellness Indicators Grid */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#756D7A] mb-3 px-1">
          {isHi ? 'दैनिक स्वास्थ्य सूचकांक' : 'High-Level Wellness Indicators'}
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {/* Indicator 1: Overall Wellness */}
          <div className="bg-white rounded-3xl border border-[#F3DDEB] p-4 shadow-card flex flex-col justify-between">
            <span className="text-xs font-semibold text-[#756D7A]">
              {isHi ? 'समग्र सेहत' : 'Overall Wellness'}
            </span>
            <div className="mt-3">
              {familySharingConsent.overallWellness ? (
                <>
                  <span className="text-xl sm:text-2xl font-extrabold text-[#28844F]">
                    {isHi ? 'उत्तम' : 'Good'}
                  </span>
                  <p className="text-[10px] text-[#756D7A] mt-0.5">{isHi ? 'स्थिर और स्वस्थ' : 'Steady & healthy'}</p>
                </>
              ) : (
                <span className="text-xs text-[#8C8494] italic flex items-center gap-1 mt-2">
                  <Lock className="w-3 h-3" /> {isHi ? 'निजी' : 'Private'}
                </span>
              )}
            </div>
          </div>

          {/* Indicator 2: Mood */}
          <div className="bg-white rounded-3xl border border-[#F3DDEB] p-4 shadow-card flex flex-col justify-between">
            <span className="text-xs font-semibold text-[#756D7A]">
              {isHi ? 'मनोदशा' : 'Mood'}
            </span>
            <div className="mt-3">
              {familySharingConsent.mood ? (
                <>
                  <span className="text-xl sm:text-2xl font-extrabold text-[#29213A]">
                    {isHi ? 'प्रसन्न' : metrics.mood.current}
                  </span>
                  <p className="text-[10px] text-[#756D7A] mt-0.5">{isHi ? 'शांत और उत्साहित' : 'Calm & cheerful'}</p>
                </>
              ) : (
                <span className="text-xs text-[#8C8494] italic flex items-center gap-1 mt-2">
                  <Lock className="w-3 h-3" /> {isHi ? 'निजी' : 'Private'}
                </span>
              )}
            </div>
          </div>

          {/* Indicator 3: Sleep */}
          <div className="bg-white rounded-3xl border border-[#F3DDEB] p-4 shadow-card flex flex-col justify-between">
            <span className="text-xs font-semibold text-[#756D7A]">
              {isHi ? 'नींद' : 'Sleep'}
            </span>
            <div className="mt-3">
              {familySharingConsent.sleep ? (
                <>
                  <span className="text-xl sm:text-2xl font-extrabold text-[#29213A]">
                    {isHi ? '7h 15m' : metrics.sleep.duration}
                  </span>
                  <p className="text-[10px] text-[#756D7A] mt-0.5">{isHi ? 'आरामदायक' : 'Restful duration'}</p>
                </>
              ) : (
                <span className="text-xs text-[#8C8494] italic flex items-center gap-1 mt-2">
                  <Lock className="w-3 h-3" /> {isHi ? 'निजी' : 'Private'}
                </span>
              )}
            </div>
          </div>

          {/* Indicator 4: Activity */}
          <div className="bg-white rounded-3xl border border-[#F3DDEB] p-4 shadow-card flex flex-col justify-between">
            <span className="text-xs font-semibold text-[#756D7A]">
              {isHi ? 'गतिविधि' : 'Activity'}
            </span>
            <div className="mt-3">
              {familySharingConsent.activity ? (
                <>
                  <span className="text-xl sm:text-2xl font-extrabold text-[#29213A]">
                    {metrics.steps.today.toLocaleString()}
                  </span>
                  <p className="text-[10px] text-[#756D7A] mt-0.5">{isHi ? 'कदम' : 'Steps walked'}</p>
                </>
              ) : (
                <span className="text-xs text-[#8C8494] italic flex items-center gap-1 mt-2">
                  <Lock className="w-3 h-3" /> {isHi ? 'निजी' : 'Private'}
                </span>
              )}
            </div>
          </div>

          {/* Indicator 5: Routine */}
          <div className="bg-white rounded-3xl border border-[#F3DDEB] p-4 shadow-card flex flex-col justify-between">
            <span className="text-xs font-semibold text-[#756D7A]">
              {isHi ? 'दिनचर्या' : 'Routine'}
            </span>
            <div className="mt-3">
              <span className="text-xl sm:text-2xl font-extrabold text-[#29213A]">
                {isHi ? 'नियमित' : 'On track'}
              </span>
              <p className="text-[10px] text-[#756D7A] mt-0.5">{isHi ? 'समय पर आराम' : 'Pacing duties well'}</p>
            </div>
          </div>

          {/* Indicator 6: Wellness Trend */}
          <div className="bg-white rounded-3xl border border-[#F3DDEB] p-4 shadow-card flex flex-col justify-between">
            <span className="text-xs font-semibold text-[#756D7A]">
              {isHi ? 'रुझान' : 'Wellness Trend'}
            </span>
            <div className="mt-3">
              <span className="text-xl sm:text-2xl font-extrabold text-[#D94693]">
                {isHi ? 'सकारात्मक' : 'Improving'}
              </span>
              <p className="text-[10px] text-[#756D7A] mt-0.5">{isHi ? 'कम थकान' : 'Lower fatigue'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Narrative Card */}
      <div className="bg-white rounded-3xl sm:rounded-4xl border border-[#F3DDEB] p-6 sm:p-8 shadow-card flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-4 max-w-lg text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF0F5] text-xs font-bold text-[#6B246B]">
            <Sparkles className="w-3.5 h-3.5 text-[#D94693]" />
            <span>{isHi ? 'दैनिक स्वास्थ्य स्थिति' : 'Daily Caregiver Status'}</span>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#29213A] leading-snug">
              {isHi ? 'मीना जी आज स्वस्थ और सहज हैं।' : 'Meena ji is doing well today.'}
            </h3>
            <p className="text-sm text-[#756D7A] leading-relaxed">
              {isHi
                ? 'उनकी समग्र स्वास्थ्य स्थिति स्थिर है। नींद और कोमल व्यायाम उनके आत्म-देखभाल लक्ष्यों के अनुरूप चल रहे हैं।'
                : 'Her overall wellness indicators are looking stable. Sleep and gentle mobility levels are consistent with her self-care goals.'}
            </p>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4 pt-1 text-xs text-[#8C8494]">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#3FB950]" />
              <span>{isHi ? 'पानी का नियमित सेवन' : 'Hydration steady'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#3FB950]" />
              <span>{isHi ? 'समय पर विश्राम' : 'Routine rests taken'}</span>
            </div>
          </div>
        </div>

        {/* Botanical Bouquet Illustration */}
        <div className="shrink-0 flex items-center justify-center">
          <FloralBouquetVaseIllustration className="w-36 h-44" />
        </div>
      </div>
    </div>
  );
}
