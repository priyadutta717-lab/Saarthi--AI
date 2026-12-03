import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Send,
  Heart,
  Sparkles,
  Wind,
  Smile,
  Mic,
  MicOff,
  PhoneCall,
  Clock,
  CheckCircle2,
  X
} from 'lucide-react';
import { MeenaJiAvatar } from '../components/common/Illustrations';

export default function ChatSupportPage() {
  const { supportChat, isSupportTyping, sendSupportMessage, showToast, user } = useApp();
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showBreathingModal, setShowBreathingModal] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState('Inhale'); // Inhale, Hold, Exhale
  const [breathCount, setBreathCount] = useState(4);
  const chatEndRef = useRef(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [supportChat, isSupportTyping]);

  // Breathing exercise timer
  useEffect(() => {
    let timer;
    if (showBreathingModal) {
      let count = 4;
      setBreathingPhase('Inhale slowly...');
      setBreathCount(4);

      timer = setInterval(() => {
        setBreathCount((prev) => {
          if (prev > 1) return prev - 1;
          // Switch phase
          setBreathingPhase((currentPhase) => {
            if (currentPhase.startsWith('Inhale')) {
              return 'Gently hold...';
            } else if (currentPhase.startsWith('Gently hold')) {
              return 'Exhale softly...';
            } else {
              return 'Inhale slowly...';
            }
          });
          return 4;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [showBreathingModal]);

  const handleSend = (e) => {
    e?.preventDefault();
    if (!inputText.trim()) return;
    const msg = inputText.trim();
    setInputText('');
    sendSupportMessage(msg);
  };

  const handlePillClick = (promptText) => {
    if (promptText === 'Breathing Exercise') {
      setShowBreathingModal(true);
      sendSupportMessage("I'd like to try a breathing exercise.");
    } else if (promptText === 'Positive Affirmations') {
      sendSupportMessage("Please share some positive affirmations with me.");
    } else {
      sendSupportMessage("I just want to chat for a few minutes.");
    }
  };

  const handleToggleVoice = () => {
    if (!isListening) {
      setIsListening(true);
      showToast("Listening... Speak gently to Saarthi Support", "info");
      // Simulate speech recognition after 2.5s
      setTimeout(() => {
        setInputText("I'm feeling a bit tired and need some quiet words of comfort.");
        setIsListening(false);
        showToast("Voice transcribed! 💗", "success");
      }, 2500);
    } else {
      setIsListening(false);
    }
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto pb-6">
      {/* Top Header matching reference screen */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight">
            Chat Support
          </h1>
          <p className="text-sm sm:text-base text-[#665E6D] mt-0.5">
            Need to talk? I'm here for you. <span className="text-[#D94693]">💗</span>
          </p>
        </div>

        {/* 24/7 Companion Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF0F5] border border-[#F3DDEB] text-xs font-semibold text-[#6B246B] self-start sm:self-auto shadow-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-[#3FB950] animate-pulse"></span>
          <span>Caregiver Well-being Companion • 24/7</span>
        </div>
      </div>

      {/* Main Chat Box */}
      <div className="bg-white rounded-3xl border border-[#F3DDEB] shadow-card overflow-hidden flex flex-col h-[600px] sm:h-[640px]">
        {/* Chat Header Bar */}
        <div className="px-6 py-4 border-b border-[#F5E6F0] bg-[#FAF0F5] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#D94693] to-[#EB78AE] flex items-center justify-center text-white shadow-soft">
              <Heart className="w-5 h-5 fill-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-[#29213A]">Saarthi Emotional Support</h3>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#EBF8F1] text-[#28844F]">
                  Online
                </span>
              </div>
              <p className="text-xs text-[#756D7A]">Safe, private, and always compassionate</p>
            </div>
          </div>

          {/* Quick Guided Exercise Button */}
          <button
            onClick={() => setShowBreathingModal(true)}
            className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D94693] text-[#D94693] text-xs font-bold hover:bg-[#FAF0F5] transition-all shadow-xs"
          >
            <Wind className="w-3.5 h-3.5 text-[#D94693]" />
            <span>Quick Calm Breather</span>
          </button>
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-[#FCF8FB]">
          {/* Subtle Warm Welcome Pill */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF0F5] border border-[#F3DDEB] text-[11px] font-medium text-[#756D7A]">
              <Sparkles className="w-3 h-3 text-[#D94693]" />
              <span>Take a breath, Meena ji. This space is entirely for you.</span>
            </div>
          </div>

          {/* Chat Message Thread */}
          {supportChat.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-end gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {/* Assistant Avatar */}
                {!isUser && (
                  <div className="w-8 h-8 rounded-full bg-[#FAF0F5] border border-[#F3DDEB] flex items-center justify-center text-[#D94693] shrink-0 mb-1">
                    <Heart className="w-4 h-4 fill-[#D94693]" />
                  </div>
                )}

                {/* Message Bubble */}
                <div className={`max-w-[85%] sm:max-w-md md:max-w-lg ${isUser ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`px-4 sm:px-5 py-3.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line shadow-xs ${
                      isUser
                        ? 'bg-[#D94693] text-white rounded-br-xs font-medium'
                        : 'bg-white text-[#29213A] border border-[#F3DDEB] rounded-bl-xs'
                    }`}
                  >
                    {msg.text}
                  </div>

                  <div
                    className={`text-[10px] text-[#8C8494] mt-1 px-1 font-medium ${
                      isUser ? 'text-right' : 'text-left'
                    }`}
                  >
                    {msg.time}
                  </div>
                </div>

                {/* User Avatar */}
                {isUser && (
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-[#F3DDEB] shrink-0 mb-1 bg-white">
                    <MeenaJiAvatar className="w-full h-full" />
                  </div>
                )}
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isSupportTyping && (
            <div className="flex items-center gap-2 text-[#756D7A] text-xs">
              <div className="w-8 h-8 rounded-full bg-[#FAF0F5] border border-[#F3DDEB] flex items-center justify-center text-[#D94693]">
                <Heart className="w-4 h-4 fill-[#D94693]" />
              </div>
              <div className="bg-white border border-[#F3DDEB] rounded-2xl px-4 py-2.5 flex items-center gap-1.5 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#D94693] animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-[#D94693] animate-bounce" style={{ animationDelay: '180ms' }} />
                <span className="w-2 h-2 rounded-full bg-[#D94693] animate-bounce" style={{ animationDelay: '360ms' }} />
                <span className="text-[11px] text-[#756D7A] ml-2">Saarthi is typing...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Action Suggestion Pills (Exact 3 pills from screenshot) */}
        <div className="px-4 sm:px-6 py-2.5 bg-white border-t border-[#F5E6F0] flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-xs font-semibold text-[#756D7A] shrink-0 hidden sm:inline">
            Quick Actions:
          </span>
          <button
            onClick={() => handlePillClick('Breathing Exercise')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FAF0F5] hover:bg-[#F5DEEC] text-[#6B246B] border border-[#F3DDEB] transition-all shrink-0 hover:scale-102"
          >
            <Wind className="w-3.5 h-3.5 text-[#D94693]" />
            <span>Breathing Exercise</span>
          </button>

          <button
            onClick={() => handlePillClick('Positive Affirmations')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FAF0F5] hover:bg-[#F5DEEC] text-[#6B246B] border border-[#F3DDEB] transition-all shrink-0 hover:scale-102"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D94693]" />
            <span>Positive Affirmations</span>
          </button>

          <button
            onClick={() => handlePillClick('Just Chat')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FAF0F5] hover:bg-[#F5DEEC] text-[#6B246B] border border-[#F3DDEB] transition-all shrink-0 hover:scale-102"
          >
            <Smile className="w-3.5 h-3.5 text-[#D94693]" />
            <span>Just Chat</span>
          </button>
        </div>

        {/* Bottom Input Area matching screenshot */}
        <div className="p-3 sm:p-4 bg-white border-t border-[#F5E6F0]">
          <form onSubmit={handleSend} className="flex items-center gap-2 sm:gap-3">
            {/* Voice Input Button */}
            <button
              type="button"
              onClick={handleToggleVoice}
              className={`p-3 rounded-full transition-all shrink-0 ${
                isListening
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'bg-[#FAF0F5] text-[#6B246B] hover:bg-[#F3DDEB]'
              }`}
              title={isListening ? "Listening..." : "Click to speak"}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Text Input */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-[#FAF0F5] border border-[#F3DDEB] rounded-full px-5 py-3 text-sm text-[#29213A] placeholder-[#8C8494] focus:outline-none focus:ring-2 focus:ring-[#D94693]/20 focus:border-[#D94693] transition-all"
            />

            {/* Send Button */}
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="w-11 h-11 rounded-full bg-[#D94693] hover:bg-[#BF2676] disabled:opacity-40 disabled:hover:bg-[#D94693] text-white flex items-center justify-center shrink-0 shadow-soft transition-all hover:scale-105 active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Soothing Breathing Exercise Modal */}
      {showBreathingModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#F3DDEB] shadow-2xl max-w-sm w-full p-6 text-center space-y-6 animate-scale-up">
            <div className="flex items-center justify-between pb-2 border-b border-[#F5E6F0]">
              <div className="flex items-center gap-2">
                <Wind className="w-5 h-5 text-[#D94693]" />
                <h3 className="font-bold text-[#29213A]">4-4-4 Box Breathing</h3>
              </div>
              <button
                onClick={() => setShowBreathingModal(false)}
                className="p-1 rounded-full text-[#756D7A] hover:bg-[#FAF0F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Breathing Animation Circle */}
            <div className="relative py-8 flex items-center justify-center">
              <div
                className={`w-40 h-40 rounded-full bg-gradient-to-tr from-[#FAF0F5] to-[#F8D6E8] border-4 border-[#D94693]/40 flex flex-col items-center justify-center shadow-lg transition-transform duration-1000 ease-in-out ${
                  breathingPhase.startsWith('Inhale')
                    ? 'scale-115'
                    : breathingPhase.startsWith('Gently hold')
                    ? 'scale-110'
                    : 'scale-90'
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#6B246B]">
                  {breathingPhase}
                </span>
                <span className="text-4xl font-extrabold text-[#D94693] mt-1 font-mono">
                  {breathCount}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#756D7A] leading-relaxed">
              Relax your shoulders, close your eyes lightly, and follow the soothing rhythm.
            </p>

            <button
              onClick={() => setShowBreathingModal(false)}
              className="w-full py-2.5 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white font-bold text-sm shadow-soft transition-all"
            >
              I feel calmer now 💗
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
