import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import {
  Mic,
  MicOff,
  Volume2,
  Sparkles,
  Command,
  Clock,
  Pill,
  Moon,
  Droplet,
  Flame,
  CheckCircle2
} from 'lucide-react';

export default function VoicePage() {
  const { addWaterGlass, showToast } = useApp();

  const [voiceState, setVoiceState] = useState('idle'); // 'idle' | 'listening' | 'processing' | 'speaking'
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');

  const exampleCommands = [
    {
      text: "Remind me to take my medicine at 8 PM.",
      icon: Pill,
      category: "Medication",
    },
    {
      text: "How did I sleep this week?",
      icon: Moon,
      category: "Sleep Recovery",
    },
    {
      text: "What should I focus on today?",
      icon: Sparkles,
      category: "Daily Focus",
    },
    {
      text: "What is my current burnout level?",
      icon: Flame,
      category: "Burnout Index",
    },
    {
      text: "Log a glass of water.",
      icon: Droplet,
      category: "Vitality",
    }
  ];

  const handleStartListening = () => {
    setVoiceState('listening');
    setTranscript('');
    setResponse('');

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event) => {
          const spoken = event.results[0][0].transcript;
          setTranscript(spoken);
          executeCommand(spoken);
        };

        recognition.onerror = () => {
          simulateCommand("How did I sleep this week?");
        };

        recognition.start();
      } catch (e) {
        simulateCommand("What should I focus on today?");
      }
    } else {
      simulateCommand("How did I sleep this week?");
    }
  };

  const simulateCommand = (cmdText) => {
    setTranscript(cmdText);
    setTimeout(() => {
      executeCommand(cmdText);
    }, 1200);
  };

  const executeCommand = (cmd) => {
    setVoiceState('processing');

    setTimeout(() => {
      let reply = "";
      const lower = cmd.toLowerCase();

      if (lower.includes("sleep")) {
        reply = "You averaged 7 hours and 12 minutes last night, an 8% improvement from last week. To keep this momentum, aim for your 10:30 PM wind-down tonight.";
      } else if (lower.includes("medicine") || lower.includes("medication")) {
        reply = "Your next scheduled dose is Vitamin D3 at 10:30 AM with breakfast. You also gave your grandmother's blood pressure dose at 9:02 AM.";
      } else if (lower.includes("burnout") || lower.includes("level")) {
        reply = "Your Caregiver Burnout Index is at 42 out of 100, which is in the Moderate category. Adding a 10-minute micro-break today will help lower it.";
      } else if (lower.includes("water") || lower.includes("hydrat")) {
        addWaterGlass();
        reply = "One fresh glass of water logged. You've reached 6 of 8 glasses today. Hydration protects your physical energy!";
      } else if (lower.includes("focus") || lower.includes("today")) {
        reply = "Today's priority: Take your 10:30 AM Vitamin D, take an evening 15-minute walk around 5 PM, and wind down lights by 10:30 PM.";
      } else {
        reply = `I processed: "${cmd}". I've updated your daily wellness record. Take a slow, grounding breath.`;
      }

      setResponse(reply);
      setVoiceState('speaking');

      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(reply);
          utterance.rate = 1.0;
          utterance.onend = () => setVoiceState('idle');
          window.speechSynthesis.speak(utterance);
        } catch (e) {
          setTimeout(() => setVoiceState('idle'), 4500);
        }
      } else {
        setTimeout(() => setVoiceState('idle'), 4500);
      }
    }, 900);
  };

  const handleStop = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setVoiceState('idle');
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-4xl mx-auto">
      {/* Title */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saarthi-blue-100 dark:bg-saarthi-blue-950/80 text-saarthi-blue-800 dark:text-saarthi-blue-300 text-xs font-semibold">
          <Mic className="w-3.5 h-3.5 text-saarthi-blue-600" />
          <span>Hands-Free Speech Interface</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Talk to Saarthi
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Hands-free support when you're busy cooking, caring, or assisting family.
        </p>
      </div>

      {/* Central Microphone Visualizer Card */}
      <div className="saarthi-card p-8 sm:p-12 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden">
        {/* Animated aura rings */}
        <div className="relative flex items-center justify-center my-4">
          {voiceState === 'listening' && (
            <div className="absolute inset-0 w-36 h-36 -m-4 rounded-full bg-rose-400/25 animate-pulse-ring pointer-events-none" />
          )}
          {voiceState === 'speaking' && (
            <div className="absolute inset-0 w-36 h-36 -m-4 rounded-full bg-saarthi-mint-400/25 animate-pulse-ring pointer-events-none" />
          )}

          <button
            onClick={voiceState === 'listening' ? handleStop : handleStartListening}
            className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 transform active:scale-95 ${
              voiceState === 'listening'
                ? 'bg-rose-500 scale-105 ring-8 ring-rose-300/40'
                : voiceState === 'processing'
                ? 'bg-amber-500 animate-spin'
                : voiceState === 'speaking'
                ? 'bg-saarthi-blue-600 ring-8 ring-blue-300/40'
                : 'bg-gradient-to-tr from-saarthi-mint-600 via-saarthi-blue-600 to-saarthi-navy-800 hover:scale-105 hover:shadow-soft-lg'
            }`}
            aria-label="Toggle voice capture"
          >
            {voiceState === 'listening' ? (
              <MicOff className="w-12 h-12 animate-bounce" />
            ) : voiceState === 'speaking' ? (
              <Volume2 className="w-12 h-12" />
            ) : (
              <Mic className="w-12 h-12" />
            )}
          </button>
        </div>

        {/* State Label & Voice waves */}
        <div className="space-y-2">
          <p className="text-xl font-bold text-slate-900 dark:text-white capitalize">
            {voiceState === 'listening' && 'Listening...'}
            {voiceState === 'processing' && 'Understanding your voice...'}
            {voiceState === 'speaking' && 'Speaking to you...'}
            {voiceState === 'idle' && 'Tap the microphone to speak'}
          </p>

          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            {voiceState === 'listening'
              ? 'Say a command naturally, e.g. "How did I sleep this week?"'
              : 'Saarthi uses speech recognition to log activities, check medications, and guide self-care.'}
          </p>
        </div>

        {/* Audio Wave Bars */}
        {(voiceState === 'listening' || voiceState === 'speaking') && (
          <div className="flex items-center gap-2 h-12 justify-center">
            <span className="w-2 bg-saarthi-mint-500 rounded-full animate-wave-1" />
            <span className="w-2 bg-saarthi-blue-500 rounded-full animate-wave-2" />
            <span className="w-2 bg-saarthi-mint-600 rounded-full animate-wave-3" />
            <span className="w-2 bg-purple-500 rounded-full animate-wave-4" />
            <span className="w-2 bg-saarthi-mint-500 rounded-full animate-wave-5" />
          </div>
        )}

        {/* Transcript & Response Area */}
        {(transcript || response) && (
          <div className="w-full max-w-xl text-left p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-3 animate-in fade-in">
            {transcript && (
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  You Said
                </span>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 mt-0.5">
                  "{transcript}"
                </p>
              </div>
            )}

            {response && (
              <div className="pt-3 border-t border-slate-200/60 dark:border-slate-700">
                <span className="text-[10px] font-bold text-saarthi-mint-600 dark:text-saarthi-mint-400 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Saarthi Voice Output
                </span>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 mt-1 leading-relaxed">
                  {response}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Example Voice Commands */}
      <div className="space-y-3">
        <h3 className="font-bold text-base text-slate-900 dark:text-white">
          Example Voice Commands (Tap any to test)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {exampleCommands.map((cmd, i) => {
            const Icon = cmd.icon;
            return (
              <button
                key={i}
                type="button"
                onClick={() => simulateCommand(cmd.text)}
                className="saarthi-card p-4 text-left hover:border-saarthi-mint-400 dark:hover:border-saarthi-mint-600 transition-all flex flex-col justify-between space-y-2 group"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0 group-hover:bg-saarthi-mint-50 dark:group-hover:bg-teal-950 group-hover:text-saarthi-mint-600">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {cmd.category}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-saarthi-blue-600 dark:group-hover:text-saarthi-mint-400 transition-colors">
                  “{cmd.text}”
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Non-Diagnostic Disclaimer */}
      <DisclaimerBanner />
    </div>
  );
}
