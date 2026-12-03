import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import Modal from './Modal';
import { Mic, MicOff, Volume2, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function VoiceModal({ isOpen, onClose }) {
  const { isVoiceModalOpen, setIsVoiceModalOpen, showToast, addWaterGlass } = useApp();
  const [voiceState, setVoiceState] = useState('idle'); // 'idle' | 'listening' | 'processing' | 'speaking'
  const [transcript, setTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);

  // Check speech recognition support
  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setSpeechSupported(false);
    }
  }, []);

  const handleStartListening = () => {
    setVoiceState('listening');
    setTranscript('');
    setAiResponse('');

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event) => {
          const spokenText = event.results[0][0].transcript;
          setTranscript(spokenText);
          processVoiceCommand(spokenText);
        };

        recognition.onerror = () => {
          simulateVoiceResponse("How did I sleep this week?");
        };

        recognition.start();
      } catch (err) {
        simulateVoiceResponse("What should I focus on today?");
      }
    } else {
      // Graceful fallback for non-Chrome or permissions blocked
      simulateVoiceResponse("Remind me to take my medicine at 8 PM");
    }
  };

  const simulateVoiceResponse = (sampleText) => {
    setTranscript(sampleText);
    setTimeout(() => {
      processVoiceCommand(sampleText);
    }, 1200);
  };

  const processVoiceCommand = (command) => {
    setVoiceState('processing');

    setTimeout(() => {
      let reply = "";
      const lower = command.toLowerCase();

      if (lower.includes("sleep")) {
        reply = "You averaged 7 hours and 12 minutes of sleep last night, up 8% from last week. Your deep sleep recovery was 25%. Maintain your 10:30 PM wind-down tonight!";
      } else if (lower.includes("medicine") || lower.includes("medication") || lower.includes("pill")) {
        reply = "Your next scheduled dose is Vitamin D3 at 10:30 AM with breakfast. Would you like me to mark it as taken?";
      } else if (lower.includes("burnout") || lower.includes("stress")) {
        reply = "Your Caregiver Burnout Index is 42, which is in the Moderate watchful zone. Take a 10-minute quiet breather this afternoon.";
      } else if (lower.includes("water") || lower.includes("hydrat")) {
        addWaterGlass();
        reply = "I have logged one fresh glass of water for you. You are at 6 of 8 glasses today. Keep it up!";
      } else if (lower.includes("focus") || lower.includes("today")) {
        reply = "Today's top self-care focus: Take your Vitamin D at 10:30 AM, protect 15 minutes for your evening walk, and wind down by 10:30 PM.";
      } else {
        reply = `I heard: "${command}". As your Saarthi companion, I've noted this in your lifestyle log. Remember to take a gentle breath right now.`;
      }

      setAiResponse(reply);
      setVoiceState('speaking');

      // Speech synthesis
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(reply);
          utterance.rate = 1.0;
          utterance.pitch = 1.05;
          utterance.onend = () => {
            setVoiceState('idle');
          };
          window.speechSynthesis.speak(utterance);
        } catch (e) {
          setTimeout(() => setVoiceState('idle'), 4000);
        }
      } else {
        setTimeout(() => setVoiceState('idle'), 4000);
      }
    }, 900);
  };

  const handleStopListening = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setVoiceState('idle');
  };

  const sampleCommands = [
    "Remind me to take my medicine at 8 PM.",
    "How did I sleep this week?",
    "What should I focus on today?",
    "Log a glass of water."
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        handleStopListening();
        onClose();
      }}
      title="Talk to Saarthi"
      subtitle="Hands-free voice companion when you're busy caregiving"
      maxWidth="max-w-md"
    >
      <div className="flex flex-col items-center text-center py-4 space-y-6">
        {/* Animated Central Mic */}
        <div className="relative flex items-center justify-center">
          {voiceState === 'listening' && (
            <div className="absolute inset-0 w-28 h-28 -m-2 rounded-full bg-saarthi-mint-400/30 animate-pulse-ring pointer-events-none" />
          )}
          {voiceState === 'speaking' && (
            <div className="absolute inset-0 w-28 h-28 -m-2 rounded-full bg-saarthi-blue-400/30 animate-pulse-ring pointer-events-none" />
          )}

          <button
            onClick={voiceState === 'listening' ? handleStopListening : handleStartListening}
            className={`w-24 h-24 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300 transform active:scale-95 ${
              voiceState === 'listening'
                ? 'bg-rose-500 scale-105 ring-4 ring-rose-300/50'
                : voiceState === 'processing'
                ? 'bg-amber-500 animate-spin'
                : voiceState === 'speaking'
                ? 'bg-saarthi-blue-600 ring-4 ring-blue-300/50'
                : 'bg-gradient-to-tr from-saarthi-mint-600 via-saarthi-blue-600 to-saarthi-navy-800 hover:scale-105'
            }`}
            aria-label="Toggle voice"
          >
            {voiceState === 'listening' ? (
              <MicOff className="w-10 h-10 animate-bounce" />
            ) : voiceState === 'speaking' ? (
              <Volume2 className="w-10 h-10" />
            ) : (
              <Mic className="w-10 h-10" />
            )}
          </button>
        </div>

        {/* State Label */}
        <div className="space-y-1">
          <p className="font-bold text-base text-slate-900 dark:text-white capitalize">
            {voiceState === 'listening' && 'Listening to you...'}
            {voiceState === 'processing' && 'Saarthi is thinking...'}
            {voiceState === 'speaking' && 'Saarthi is speaking...'}
            {voiceState === 'idle' && 'Tap microphone to speak'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {voiceState === 'listening'
              ? 'Speak naturally or tap a sample command below'
              : 'Ask about your sleep, meds, routine, or stress levels'}
          </p>
        </div>

        {/* Wave visualizer */}
        {(voiceState === 'listening' || voiceState === 'speaking') && (
          <div className="flex items-center gap-1.5 h-10 justify-center">
            <span className="w-1.5 bg-saarthi-mint-500 rounded-full animate-wave-1" />
            <span className="w-1.5 bg-saarthi-blue-500 rounded-full animate-wave-2" />
            <span className="w-1.5 bg-saarthi-mint-600 rounded-full animate-wave-3" />
            <span className="w-1.5 bg-saarthi-blue-600 rounded-full animate-wave-4" />
            <span className="w-1.5 bg-saarthi-mint-500 rounded-full animate-wave-5" />
          </div>
        )}

        {/* Transcript / AI Response Display */}
        {(transcript || aiResponse) && (
          <div className="w-full text-left p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-2 text-xs">
            {transcript && (
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  You said
                </span>
                <p className="text-slate-800 dark:text-slate-200 font-medium">
                  "{transcript}"
                </p>
              </div>
            )}
            {aiResponse && (
              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                <span className="text-[10px] font-bold text-saarthi-mint-600 dark:text-saarthi-mint-400 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Saarthi's Response
                </span>
                <p className="text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                  {aiResponse}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Quick Sample Commands Chips */}
        <div className="w-full pt-2">
          <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Try saying (or tap to test):
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {sampleCommands.map((cmd, idx) => (
              <button
                key={idx}
                onClick={() => simulateVoiceResponse(cmd)}
                className="text-[11px] px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-saarthi-mint-50 dark:hover:bg-teal-950/40 text-slate-700 dark:text-slate-300 hover:text-saarthi-mint-700 dark:hover:text-saarthi-mint-300 border border-slate-200/60 dark:border-slate-700/60 transition-colors text-left"
              >
                "{cmd}"
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
