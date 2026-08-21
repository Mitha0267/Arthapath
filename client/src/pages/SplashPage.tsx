import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  PieChart,
  Target,
  GraduationCap,
} from 'lucide-react';

interface SplashPageProps {
  onNavigate: (route: string) => void;
}

export const SplashPage: React.FC<SplashPageProps> = ({ onNavigate }) => {
  const { demoLogin, availableDemoPersonas } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-sand-100 flex flex-col justify-between">
      {/* Top Bar */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-slate-200/60 bg-white/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-royal to-brand-700 flex items-center justify-center text-white shadow-card">
            <span className="font-extrabold text-xl text-amber-accent font-serif">अ</span>
          </div>
          <div>
            <span className="font-extrabold text-xl text-royal tracking-tight">ArthaWise</span>
            <span className="ml-2 text-[10px] font-bold uppercase tracking-wider bg-brand-100 text-royal px-2 py-0.5 rounded-full border border-brand-200">
              CodeFury 9.0
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('/login')}
            className="text-xs font-bold text-slate-700 hover:text-royal px-3 py-1.5 rounded-lg transition-colors"
          >
            {t('auth.signInBtn', 'Sign In')}
          </button>
          <button
            onClick={() => onNavigate('/signup')}
            className="text-xs font-bold text-white bg-royal hover:bg-royal-dark px-4 py-2 rounded-xl shadow-sm transition-all"
          >
            {t('auth.signUpBtn', 'Get Started Free')}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-12 flex-1 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="lg:w-1/2 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100 text-royal border border-brand-200 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-amber-accent" />
            <span>Intelligent Indian WealthTech Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 leading-[1.15] tracking-tight">
            Understand Money. <br />
            <span className="text-royal">Plan Better.</span> <br />
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Grow Smarter.
            </span>
          </h1>

          <p className="text-base text-slate-600 leading-relaxed max-w-xl">
            Built specifically for Indian students, first-time investors, and young professionals.
            Transform complex market data into clear <strong>DATA → EXPLANATION → INSIGHT → ACTION</strong>.
          </p>

          {/* Persona 1-Click Demo Launchers */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                ⚡ Instant Judge Demo Login:
              </span>
              <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-full">
                Pre-populated Indian Data
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {availableDemoPersonas.map((persona) => (
                <button
                  key={persona.id}
                  onClick={() => {
                    demoLogin(persona.id);
                    onNavigate('/dashboard');
                  }}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:border-royal bg-sand-50 hover:bg-emerald-50/60 transition-all text-left group"
                >
                  <img
                    src={persona.avatar}
                    alt={persona.name}
                    className="w-8 h-8 rounded-full object-cover border border-royal/20"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 group-hover:text-royal truncate">
                      {persona.name.split(' ')[0]}
                    </p>
                    <p className="text-[10px] text-slate-500 capitalize">
                      {persona.persona} (₹{(persona.income / 1000).toFixed(0)}k/mo)
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('/onboarding')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-royal hover:bg-royal-dark text-white font-bold text-sm shadow-card hover:shadow-lg transition-all group"
            >
              <span>Start Financial Onboarding</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('/academy')}
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-sand-200 text-slate-800 font-bold text-sm border border-slate-200 transition-all"
            >
              <GraduationCap className="w-4 h-4 text-royal" />
              <span>Explore Money Academy</span>
            </button>
          </div>
        </div>

        {/* Hero Features Visual Grid */}
        <div className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Financial Health Score</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Transparent 0–100 score analyzing your savings runway, SIP discipline, and emergency buffers.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Artha AI Copilot</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Context-aware personal finance assistant with 5 Indian language translations.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-2">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
              <PieChart className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Portfolio Consolidation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Aggregate mutual funds, direct stocks, gold, PPF, and FDs from multiple platforms in one unified view.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-2">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Signal vs Noise AI</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Filter out market hype, finfluencer pump-and-dumps, and FOMO headlines with plain-language verifiers.
            </p>
          </div>
        </div>
      </main>

      {/* Footer / Compliance Disclaimer */}
      <footer className="px-6 py-4 bg-white border-t border-slate-200 text-center text-xs text-slate-500 space-y-1">
        <p className="font-medium text-slate-600">
          CodeFury 9.0 Hackathon Project • Original Brand: <strong>ArthaWise</strong>
        </p>
        <p className="text-[11px] text-slate-400 max-w-3xl mx-auto">
          {t('disclaimer', 'ArthaWise provides educational information, simulations and personalized insights for informational purposes. It does not guarantee investment returns or replace licensed financial advice.')}
        </p>
      </footer>
    </div>
  );
};
