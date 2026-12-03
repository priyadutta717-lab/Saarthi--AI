import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import {
  Sparkles,
  Send,
  Mic,
  RotateCcw,
  Shield,
  Heart,
  Bot,
  User as UserIcon,
  HelpCircle
} from 'lucide-react';

export default function AIChatPage() {
  const { chatMessages, sendChatMessage, clearChat, isAITyping, setIsVoiceModalOpen } = useApp();
  const [inputText, setInputText] = useState('');
  const [searchParams] = useSearchParams();
  const messagesEndRef = useRef(null);

  // Suggested prompts
  const suggestedPrompts = [
    "How was my week?",
    "Why is my burnout score high?",
    "How can I improve my sleep?",
    "What should I focus on today?",
    "Show my health debt.",
    "I feel tired today."
  ];

  // Pick up query from URL params if present
  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      sendChatMessage(q);
    }
  }, [searchParams]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isAITyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    sendChatMessage(inputText.trim());
    setInputText('');
  };

  const handlePromptClick = (prompt) => {
    sendChatMessage(prompt);
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="saarthi-card p-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-saarthi-mint-600 via-saarthi-blue-600 to-saarthi-navy-800 flex items-center justify-center text-white shadow-soft">
            <Sparkles className="w-5 h-5 text-saarthi-mint-200 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
                Saarthi AI
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                Active Companion
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your supportive wellness companion
            </p>
          </div>
        </div>

        <button
          onClick={clearChat}
          className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center gap-1.5 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Clear chat history"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Clear Chat</span>
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 p-2">
        {chatMessages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-saarthi-mint-50 dark:bg-teal-950/60 text-saarthi-mint-600 flex items-center justify-center shadow-soft">
              <Bot className="w-8 h-8" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                How can I support your day, Priya?
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ask anything about your caregiver burnout score, sleep irregularities, medication reminders, or micro-break strategies.
              </p>
            </div>
          </div>
        ) : (
          chatMessages.map((msg) => {
            const isAI = msg.sender === 'saarthi';

            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-2xl ${isAI ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white text-xs ${
                  isAI
                    ? 'bg-gradient-to-tr from-saarthi-mint-600 to-saarthi-blue-600'
                    : 'bg-slate-800 dark:bg-slate-700'
                }`}>
                  {isAI ? <Sparkles className="w-4 h-4 text-saarthi-mint-100" /> : <UserIcon className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div className={`rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-1 shadow-xs ${
                  isAI
                    ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-800'
                    : 'bg-saarthi-blue-600 text-white'
                }`}>
                  <div className="whitespace-pre-line">
                    {msg.text}
                  </div>
                  <span className={`text-[10px] block mt-1 ${isAI ? 'text-slate-400' : 'text-blue-200'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })
        )}

        {/* AI Typing Indicator */}
        {isAITyping && (
          <div className="flex gap-3 max-w-md mr-auto animate-in fade-in">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-saarthi-mint-600 to-saarthi-blue-600 flex items-center justify-center text-white shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-1.5 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-saarthi-mint-500 animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2 h-2 rounded-full bg-saarthi-blue-500 animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '300ms' }}></span>
              <span className="text-xs text-slate-400 ml-2 font-medium">Saarthi is thinking...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompt Chips */}
      <div className="shrink-0 flex items-center gap-2 overflow-x-auto pb-1 px-1">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5" />
          Suggested:
        </span>
        {suggestedPrompts.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handlePromptClick(prompt)}
            className="text-xs px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 hover:bg-saarthi-mint-50 dark:hover:bg-teal-950/40 text-slate-700 dark:text-slate-300 hover:text-saarthi-mint-700 dark:hover:text-saarthi-mint-300 border border-slate-200 dark:border-slate-800 transition-colors whitespace-nowrap shadow-xs"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Input Bar */}
      <form onSubmit={handleSend} className="shrink-0 relative flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsVoiceModalOpen(true)}
          className="p-3 text-slate-500 hover:text-saarthi-mint-600 dark:text-slate-400 dark:hover:text-saarthi-mint-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-soft hover:shadow transition-all"
          title="Speak using voice assistant"
        >
          <Mic className="w-5 h-5" />
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask Saarthi about your sleep, burnout index, stress, or medication..."
          className="flex-1 py-3 px-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-saarthi-blue-500 focus:ring-2 focus:ring-saarthi-blue-500/20 shadow-soft transition-all"
        />

        <button
          type="submit"
          disabled={!inputText.trim()}
          className="p-3 bg-gradient-to-r from-saarthi-navy-900 to-saarthi-blue-700 hover:from-saarthi-navy-800 hover:to-saarthi-blue-600 disabled:opacity-40 text-white rounded-2xl shadow-soft transition-all"
          title="Send message"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>

      {/* Compact non-diagnostic disclaimer */}
      <div className="shrink-0 text-center">
        <DisclaimerBanner compact />
      </div>
    </div>
  );
}
