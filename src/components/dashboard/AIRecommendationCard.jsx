import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, MessageSquare, HeartHandshake, Shield } from 'lucide-react';

export default function AIRecommendationCard() {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-saarthi-navy-900 via-saarthi-navy-950 to-slate-900 text-white p-6 sm:p-7 shadow-soft-lg border border-slate-800">
      {/* Decorative gradient glow orb in background */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 rounded-full bg-saarthi-mint-500/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-10 w-40 h-40 rounded-full bg-saarthi-blue-500/20 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
        {/* Header Badge */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-saarthi-mint-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-saarthi-mint-400 animate-pulse" />
            <span>AI Caregiver Insight</span>
          </div>

          <span className="text-[11px] text-slate-400 font-medium">
            Updated 15m ago
          </span>
        </div>

        {/* The Core AI Recommendation Quote */}
        <div className="space-y-2">
          <p className="text-sm sm:text-base md:text-lg font-medium text-slate-100 leading-relaxed">
            “Your sleep has been slightly irregular for the last 3 days. Consider setting aside <span className="text-saarthi-mint-300 font-bold underline decoration-saarthi-mint-500/40 decoration-2 underline-offset-4">20 minutes for a consistent wind-down routine tonight</span>.”
          </p>
          <p className="text-xs text-slate-400 leading-relaxed">
            Based on pattern correlation between your evening family responsibilities and bedtime latency.
          </p>
        </div>

        {/* Interactive Action Buttons */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            onClick={() => navigate('/ai?q=Tell me more about how to set up my 20-minute wind-down routine tonight')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-saarthi-mint-600 hover:bg-saarthi-mint-500 text-slate-950 font-bold text-xs sm:text-sm shadow-soft transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Ask Saarthi</span>
          </button>

          <Link
            to="/insights"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-xs sm:text-sm backdrop-blur-md border border-white/10 transition-colors"
          >
            <span>View More Insights</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
