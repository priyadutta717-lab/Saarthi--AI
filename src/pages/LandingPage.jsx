import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  Sparkles,
  Bell,
  Users,
  ShieldCheck,
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  CheckCircle2,
  Mic,
  Activity,
  Smile,
  Globe
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  SaarthiBrandLogo,
  WomanDrinkingTeaIllustration,
  FloralCornerSprig,
  SidebarFloralAccent
} from '../components/common/Illustrations';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const isHi = language === 'hi';

  return (
    <div className="min-h-screen bg-[#FAF0F5] text-[#29213A] selection:bg-[#F8D6E8] selection:text-[#6B246B] flex flex-col justify-between">
      {/* 1. PUBLIC LANDING NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#FAF0F5]/90 backdrop-blur-md border-b border-[#F2DFEB]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <SaarthiBrandLogo className="items-start" />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#665E6D]">
            <a href="#hero" className="hover:text-[#D94693] transition-colors">
              {t('navHome')}
            </a>
            <a href="#how-it-helps" className="hover:text-[#D94693] transition-colors">
              {isHi ? 'सारथी कैसे मदद करता है' : 'How Saarthi Helps'}
            </a>
            <a href="#features" className="hover:text-[#D94693] transition-colors">
              {isHi ? 'विशेषताएं' : 'Features'}
            </a>
            <a href="#guardians" className="hover:text-[#D94693] transition-colors">
              {isHi ? 'परिवार / अभिभावक' : 'For Guardians'}
            </a>
          </nav>

          {/* Desktop Action Buttons & Language Switcher */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher */}
            <div className="flex items-center bg-white border border-[#F2DFEB] rounded-full p-1 shadow-xs mr-1">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#D94693] text-white shadow-xs'
                    : 'text-[#756D7A] hover:text-[#29213A]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  language === 'hi'
                    ? 'bg-[#D94693] text-white shadow-xs'
                    : 'text-[#756D7A] hover:text-[#29213A]'
                }`}
              >
                हिन्दी
              </button>
            </div>

            <Link
              to="/login"
              className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#6B246B] hover:text-[#D94693] bg-white border border-[#F3DDEB] hover:bg-[#FAF0F5] transition-all shadow-xs"
            >
              {t('landingLogIn')}
            </Link>
            <Link
              to="/signup"
              className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#D94693] hover:bg-[#BF2676] shadow-soft hover:shadow-soft-lg active:scale-95 transition-all"
            >
              {t('landingGetStarted')}
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center gap-2">
            {/* Language Switcher on mobile */}
            <div className="flex items-center bg-white border border-[#F2DFEB] rounded-full p-0.5 shadow-xs">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  language === 'en' ? 'bg-[#D94693] text-white' : 'text-[#756D7A]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  language === 'hi' ? 'bg-[#D94693] text-white' : 'text-[#756D7A]'
                }`}
              >
                हिन्दी
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-2xl bg-white border border-[#F2DFEB] text-[#6B246B] shadow-xs"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#F2DFEB] px-6 py-5 space-y-4 shadow-xl animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col space-y-3 text-sm font-bold text-[#29213A]">
              <a
                href="#hero"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#D94693]"
              >
                {t('navHome')}
              </a>
              <a
                href="#how-it-helps"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#D94693]"
              >
                {isHi ? 'सारथी कैसे मदद करता है' : 'How Saarthi Helps'}
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#D94693]"
              >
                {isHi ? 'विशेषताएं' : 'Features'}
              </a>
              <a
                href="#guardians"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#D94693]"
              >
                {isHi ? 'परिवार / अभिभावक' : 'For Guardians'}
              </a>
            </nav>

            <div className="pt-3 border-t border-[#F5E6F0] flex flex-col gap-2.5">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-full text-xs font-bold text-[#6B246B] bg-[#FAF0F5] border border-[#F3DDEB]"
              >
                {t('landingLogIn')}
              </Link>
              <Link
                to="/signup"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-full text-xs font-bold text-white bg-[#D94693]"
              >
                {t('landingGetStarted')}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section id="hero" className="relative pt-12 sm:pt-20 pb-16 sm:pb-24 overflow-hidden">
        {/* Ambient Pastel Background Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] sm:h-[500px] bg-gradient-to-tr from-[#FCEBF4] via-[#F8D6E8]/50 to-[#EFE2F5]/40 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Emotional Heading, Subtitle & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Supportive Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#F3DDEB] text-xs font-bold text-[#6B246B] shadow-xs">
                <Heart className="w-3.5 h-3.5 fill-[#D94693] text-[#D94693]" />
                <span>{isHi ? 'भारतीय देखभालकर्ताओं को समर्पित' : 'Dedicated to Everyday Indian Caregivers'}</span>
              </div>

              {/* Exact Main Hero Message */}
              <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-extrabold text-[#29213A] tracking-tight leading-[1.2]">
                {isHi ? (
                  <>
                    जो सबका ख्याल रखते हैं <br className="hidden sm:inline" />
                    <span className="text-[#D94693]">उनका ख्याल रखने वाला भी कोई होना चाहिए।</span>
                  </>
                ) : (
                  <>
                    The people who take care of everyone <br className="hidden sm:inline" />
                    <span className="text-[#D94693]">deserve someone to take care of them.</span>
                  </>
                )}
              </h1>

              {/* Supportive Subtitle */}
              <p className="text-base sm:text-lg text-[#665E6D] font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
                {t('landingHeroSub')}
              </p>

              {/* Two Prominent Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4">
                <Link
                  to="/signup"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white font-bold text-sm sm:text-base shadow-soft hover:shadow-soft-lg active:scale-95 transition-all"
                >
                  <span>{t('landingGetStarted')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-[#FAF0F5] text-[#29213A] border-2 border-[#F3DDEB] hover:border-[#D94693] font-bold text-sm sm:text-base shadow-xs active:scale-95 transition-all"
                >
                  <span>{t('landingLogIn')}</span>
                </Link>
              </div>

              {/* Reassurance Badges */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-[#756D7A] font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3FB950]" />
                  <span>{isHi ? 'निःशुल्क प्रोटोटाइप' : 'Free Academic Prototype'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3FB950]" />
                  <span>{isHi ? 'पारिवारिक गोपनीयता' : 'Consent-Based Family Privacy'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3FB950]" />
                  <span>{isHi ? 'आवाज़ सहायता समर्थित' : 'Voice-Enabled Support'}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Warm, Mature, Feminine Caregiver Illustration */}
            <div className="lg:col-span-5 flex items-center justify-center relative">
              <div className="relative w-full max-w-md">
                <WomanDrinkingTeaIllustration className="w-full h-auto drop-shadow-xl" />

                {/* Floating Quote Card */}
                <div className="absolute -bottom-4 right-2 sm:right-6 bg-white/95 backdrop-blur-xs border border-[#F3DDEB] rounded-3xl p-3.5 sm:p-4 shadow-card max-w-xs animate-fade-in">
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles className="w-4 h-4 text-[#D94693]" />
                    <span className="text-xs font-bold text-[#6B246B]">{isHi ? 'मीना जी का अनुभव' : "Meena ji's Daily Note"}</span>
                  </div>
                  <p className="text-xs text-[#29213A] italic leading-snug">
                    {isHi ? '"5 मिनट का विश्राम और एक गिलास गुनगुना पानी मेरी पूरी दोपहर बदल देता है।" 💗' : '"A 5-minute pause and a glass of warm water changed my entire afternoon." 💗'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE EXPLANATION SECTION */}
      <section id="features" className="py-16 sm:py-20 bg-white/70 border-y border-[#F2DFEB]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#29213A] tracking-tight">
              {t('landingAboutTitle')}
            </h2>
            <p className="text-sm sm:text-base text-[#665E6D]">
              {t('landingAboutSub')}
            </p>
          </div>

          {/* 4 Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Personalized Wellness */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#F3DDEB] shadow-card hover:shadow-soft hover:border-[#D94693]/50 transition-all flex flex-col justify-between space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF0F5] text-2xl flex items-center justify-center shadow-xs">
                💗
              </div>
              <div className="space-y-1.5">
                <h3 className="font-bold text-base sm:text-lg text-[#29213A]">
                  {t('landingFeat1Title')}
                </h3>
                <p className="text-xs sm:text-sm text-[#756D7A] leading-relaxed">
                  {t('landingFeat1Desc')}
                </p>
              </div>
            </div>

            {/* Card 2: Gentle Movement */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#F3DDEB] shadow-card hover:shadow-soft hover:border-[#D94693]/50 transition-all flex flex-col justify-between space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF0F5] text-2xl flex items-center justify-center shadow-xs">
                🌸
              </div>
              <div className="space-y-1.5">
                <h3 className="font-bold text-base sm:text-lg text-[#29213A]">
                  {t('landingFeat2Title')}
                </h3>
                <p className="text-xs sm:text-sm text-[#756D7A] leading-relaxed">
                  {t('landingFeat2Desc')}
                </p>
              </div>
            </div>

            {/* Card 3: AI Companion */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#F3DDEB] shadow-card hover:shadow-soft hover:border-[#D94693]/50 transition-all flex flex-col justify-between space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF0F5] text-2xl flex items-center justify-center shadow-xs">
                ✨
              </div>
              <div className="space-y-1.5">
                <h3 className="font-bold text-base sm:text-lg text-[#29213A]">
                  {t('landingFeat3Title')}
                </h3>
                <p className="text-xs sm:text-sm text-[#756D7A] leading-relaxed">
                  {t('landingFeat3Desc')}
                </p>
              </div>
            </div>

            {/* Card 4: Guardian Support */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#F3DDEB] shadow-card hover:shadow-soft hover:border-[#D94693]/50 transition-all flex flex-col justify-between space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF0F5] text-2xl flex items-center justify-center shadow-xs">
                👨‍👩‍👧
              </div>
              <div className="space-y-1.5">
                <h3 className="font-bold text-base sm:text-lg text-[#29213A]">
                  {t('landingFeat4Title')}
                </h3>
                <p className="text-xs sm:text-sm text-[#756D7A] leading-relaxed">
                  {t('landingFeat4Desc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW SAARTHI HELPS */}
      <section id="how-it-helps" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D94693]">
              {isHi ? 'संवेदनशील तकनीक' : 'Thoughtful Technology'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#29213A]">
              {isHi ? 'सारथी आपके रोज़मर्रा के जीवन में कैसे मदद करता है' : 'How Saarthi Supports Your Daily Life'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-[#F3DDEB] shadow-card space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF0F5] text-[#D94693] flex items-center justify-center">
                <Mic className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#29213A]">
                {isHi ? 'सहजता से बोलें' : 'Speak Naturally'}
              </h3>
              <p className="text-xs sm:text-sm text-[#756D7A] leading-relaxed">
                {isHi ? 'टाइपिंग की कोई मजबूरी नहीं। माइक दबाकर घुटनों के दर्द, थकान या दिनचर्या के बारे में सीधे हिन्दी में बात करें।' : 'No complex typing needed. Press the microphone and tell Saarthi about knee stiffness, fatigue, or questions about your routine.'}
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-[#F3DDEB] shadow-card space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF0F5] text-[#D94693] flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#29213A]">
                {isHi ? 'कोमल स्ट्रेचिंग व व्यायाम' : 'Gentle Pacing & Stretches'}
              </h3>
              <p className="text-xs sm:text-sm text-[#756D7A] leading-relaxed">
                {isHi ? 'कमर या घुटनों के लिए सचित्र और वीडियो प्रदर्शन के साथ 2 मिनट के आसान अभ्यास अपनाएं।' : 'Choose concerns like "Back & Posture" or "Knee Comfort" and follow relaxing, low-impact movements designed for older bodies.'}
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-[#F3DDEB] shadow-card space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF0F5] text-[#D94693] flex items-center justify-center">
                <Smile className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#29213A]">
                {isHi ? 'देखभालकर्ता की अपनी सेहत' : 'Preventive Caregiver Care'}
              </h3>
              <p className="text-xs sm:text-sm text-[#756D7A] leading-relaxed">
                {isHi ? 'दैनिक चेक-इन आपको अत्यधिक थकान से पहले विश्राम करने और ताज़ा रहने में मदद करता है।' : 'Subtle check-ins help identify physical exhaustion before burnout occurs, keeping you energized for those you love.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOR GUARDIANS SECTION */}
      <section id="guardians" className="py-16 sm:py-20 bg-[#FFF9F8] border-t border-[#F2DFEB]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl sm:rounded-4xl border border-[#F3DDEB] p-8 sm:p-12 shadow-card flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF0F5] text-xs font-bold text-[#6B246B]">
                <ShieldCheck className="w-4 h-4 text-[#3FB950]" />
                <span>{isHi ? 'गरिमा और विश्वास के साथ पारिवारिक सहयोग' : 'Family Reassurance with Dignity'}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight">
                {isHi ? 'अभिभावकों के लिए: बिना हस्तक्षेप के मानसिक सुकून।' : 'For Guardians: Peace of mind, without intrusion.'}
              </h2>

              <p className="text-sm text-[#756D7A] leading-relaxed">
                {isHi ? 'अपनी माता जी के दैनिक आराम, नींद और गतिविधियों की सुरक्षित जानकारी रखें — उनकी व्यक्तिगत गोपनीयता का पूरा सम्मान करते हुए।' : "Keep an eye on your mother's daily wellness, sleep, and activity through high-level summaries — while respecting her personal autonomy and privacy."}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <Link
                  to="/login"
                  className="px-6 py-3 rounded-full bg-[#6B246B] hover:bg-[#521b52] text-white text-xs sm:text-sm font-bold shadow-soft transition-all"
                >
                  {isHi ? 'अभिभावक पोर्टल खोलें' : 'Open Guardian Portal'}
                </Link>
                <Link
                  to="/signup"
                  className="px-6 py-3 rounded-full bg-[#FAF0F5] text-[#6B246B] text-xs sm:text-sm font-bold border border-[#F3DDEB] transition-all"
                >
                  {isHi ? 'नया खाता बनाएं' : 'Create Guardian Account'}
                </Link>
              </div>
            </div>

            {/* Quick Summary Preview Box */}
            <div className="bg-[#FAF0F5] p-5 sm:p-6 rounded-3xl border border-[#F3DDEB] w-full max-w-sm space-y-3">
              <span className="text-xs font-bold text-[#6B246B] block">
                {isHi ? 'अभिभावक दृश्य पूर्वावलोकन' : 'Guardian View Preview'}
              </span>
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-white rounded-2xl flex items-center justify-between">
                  <span className="text-[#756D7A]">{isHi ? 'समग्र स्वास्थ्य' : 'Overall Wellness'}</span>
                  <span className="font-bold text-[#28844F]">{isHi ? 'अच्छा' : 'Good'}</span>
                </div>
                <div className="p-3 bg-white rounded-2xl flex items-center justify-between">
                  <span className="text-[#756D7A]">{isHi ? 'रात की नींद' : 'Night Sleep'}</span>
                  <span className="font-bold text-[#29213A]">6h 45m</span>
                </div>
                <div className="p-3 bg-white rounded-2xl flex items-center justify-between">
                  <span className="text-[#756D7A]">{isHi ? 'दैनिक गति' : 'Activity'}</span>
                  <span className="font-bold text-[#29213A]">3,850 {isHi ? 'कदम' : 'steps'}</span>
                </div>
              </div>
              <p className="text-[11px] text-[#8C8494] text-center italic">
                {isHi ? 'केवल सहमति प्राप्त जानकारी ही साझा की जाती है।' : 'Only consented indicators are shared.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER WITH SUBTLE DISCLAIMER */}
      <footer className="bg-white border-t border-[#F2DFEB] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <SaarthiBrandLogo className="items-start" />

            <div className="flex items-center gap-6 text-xs font-semibold text-[#756D7A]">
              <Link to="/login" className="hover:text-[#D94693]">{t('landingLogIn')}</Link>
              <Link to="/signup" className="hover:text-[#D94693]">{t('landingGetStarted')}</Link>
              <a href="#how-it-helps" className="hover:text-[#D94693]">{isHi ? 'सारथी के बारे में' : 'About Saarthi'}</a>
            </div>
          </div>

          <div className="border-t border-[#F5E6F0] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8C8494]">
            {/* Subtle Mandatory Disclaimer */}
            <p className="text-center sm:text-left">
              {isHi
                ? 'सारथी निवारक स्वास्थ्य और आत्म-देखभाल का साथी है, यह कोई मेडिकल डायग्नोसिस उपकरण नहीं है।'
                : 'Saarthi supports preventive wellness and is not a medical diagnosis tool.'}
            </p>

            <p>© {new Date().getFullYear()} Saarthi Caregiver Companion. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
