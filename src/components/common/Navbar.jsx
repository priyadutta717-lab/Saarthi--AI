import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  Heart,
  Moon,
  Sun,
  Menu,
  X,
  ArrowRight,
  Shield,
  Sparkles
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useApp();
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-saarthi-mint-600 via-saarthi-blue-600 to-saarthi-navy-800 flex items-center justify-center text-white shadow-soft group-hover:scale-105 transition-transform duration-300">
              <Heart className="w-5 h-5 fill-white/20 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                  Saarthi
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-saarthi-mint-100 dark:bg-saarthi-mint-950 text-saarthi-mint-700 dark:text-saarthi-mint-300 border border-saarthi-mint-200 dark:border-saarthi-mint-800">
                  AI Companion
                </span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-tight hidden sm:block">
                Your health. Your balance. Your Saarthi.
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#why-saarthi" className="hover:text-saarthi-blue-600 dark:hover:text-saarthi-mint-400 transition-colors">
              Why Saarthi
            </a>
            <a href="#features" className="hover:text-saarthi-blue-600 dark:hover:text-saarthi-mint-400 transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-saarthi-blue-600 dark:hover:text-saarthi-mint-400 transition-colors">
              How It Works
            </a>
            <a href="#who-is-it-for" className="hover:text-saarthi-blue-600 dark:hover:text-saarthi-mint-400 transition-colors">
              Who It's For
            </a>
            <a href="#sdg-impact" className="hover:text-saarthi-blue-600 dark:hover:text-saarthi-mint-400 transition-colors flex items-center gap-1">
              <span>SDGs</span>
              <span className="w-1.5 h-1.5 rounded-full bg-saarthi-mint-500"></span>
            </a>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-saarthi-blue-600 dark:hover:text-saarthi-mint-300 transition-colors"
            >
              Log In
            </Link>

            <Link
              to="/signup"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-saarthi-navy-900 to-saarthi-blue-700 hover:from-saarthi-navy-800 hover:to-saarthi-blue-600 text-white text-sm font-semibold shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-500 dark:text-slate-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Open menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-2.5 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a
              href="#why-saarthi"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              Why Saarthi
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              How It Works
            </a>
            <a
              href="#who-is-it-for"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              Who It's For
            </a>
            <a
              href="#sdg-impact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 flex items-center justify-between"
            >
              <span>SDGs & Impact</span>
              <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full">
                UN Goals
              </span>
            </a>
          </nav>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-saarthi-navy-900 to-saarthi-blue-700 text-white text-sm font-semibold shadow-soft"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
