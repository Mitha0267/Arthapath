import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage, SUPPORTED_LANGUAGES } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { useFinancial } from '../context/FinancialContext';
import {
  User,
  ShieldCheck,
  Globe,
  Eye,
  RotateCcw,
  LogOut,
  Lock,
  Download,
} from 'lucide-react';

interface ProfilePageProps {
  onNavigate: (route: string) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const { currentUser, currentPersonaId, demoLogin, resetDemoData, availableDemoPersonas, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { settings, setHighContrast, setFontScale, setReducedMotion } = useAccessibility();
  const { healthScore, riskProfile } = useFinancial();

  const [resetDone, setResetDone] = useState(false);

  const handleReset = () => {
    resetDemoData();
    setResetDone(true);
    setTimeout(() => setResetDone(false), 3000);
  };

  const handleExportData = () => {
    const backup = {
      user: currentUser,
      healthScore,
      riskProfile,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arthawise_financial_data_${Date.now()}.json`;
    a.click();
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-soft">
        <div className="flex items-center gap-4">
          <img
            src={currentUser?.avatar}
            alt={currentUser?.name}
            className="w-16 h-16 rounded-3xl object-cover border-2 border-royal/30 shadow-sm"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-slate-900">{currentUser?.name}</h1>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 capitalize">
                {currentUser?.persona}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {currentUser?.email} • Age {currentUser?.age} • Risk Profile:{' '}
              <strong>{currentUser?.riskCategory}</strong>
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs border transition-all self-start sm:self-auto ${
            resetDone
              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
              : 'bg-sand-100 hover:bg-sand-200 text-slate-800 border-slate-200'
          }`}
        >
          <RotateCcw className={`w-4 h-4 ${resetDone ? 'animate-spin' : ''}`} />
          <span>{resetDone ? '✓ Demo Data Reset!' : 'Reset Demo State'}</span>
        </button>
      </div>

      {/* Switch Persona Grid */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft space-y-4">
        <h3 className="font-bold text-slate-900 text-base">Judge Demonstration Personas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {availableDemoPersonas.map((p) => (
            <button
              key={p.id}
              onClick={() => demoLogin(p.id)}
              className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                currentPersonaId === p.id
                  ? 'border-royal bg-emerald-50 ring-1 ring-royal shadow-xs'
                  : 'border-slate-200 bg-sand-50 hover:bg-slate-50'
              }`}
            >
              <img
                src={p.avatar}
                alt={p.name}
                className="w-10 h-10 rounded-full object-cover border border-royal/20"
              />
              <div className="min-w-0">
                <p className="font-bold text-slate-900 text-xs truncate">{p.name}</p>
                <p className="text-[11px] text-slate-500 capitalize">
                  {p.persona} • ₹{(p.income / 1000).toFixed(0)}k/mo
                </p>
                {currentPersonaId === p.id && (
                  <span className="text-[10px] text-royal font-black">Active Persona</span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Language Selector */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft space-y-4">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-royal" />
          <h3 className="font-bold text-slate-900 text-base">Multi-Language Localization (i18n)</h3>
        </div>
        <p className="text-xs text-slate-500">
          Switch the application interface and AI guidance across 5 major Indian languages.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`p-3 rounded-2xl border text-center text-xs font-bold transition-all ${
                language === lang.code
                  ? 'border-royal bg-royal text-white shadow-card'
                  : 'border-slate-200 bg-sand-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className="text-base block mb-0.5">{lang.flag}</span>
              <span>{lang.nativeName}</span>
              <span className="block text-[10px] opacity-80">({lang.name})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Accessibility Suite */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft space-y-4">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-royal" />
          <h3 className="font-bold text-slate-900 text-base">
            {t('accessibility.title', 'Accessibility Settings')}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {/* High Contrast */}
          <div className="p-4 rounded-2xl bg-sand-50 border border-slate-200 flex items-center justify-between">
            <div>
              <span className="font-bold text-slate-900 block">High Contrast Mode</span>
              <span className="text-[11px] text-slate-500">Enhance visual contrast for low vision</span>
            </div>
            <button
              onClick={() => setHighContrast(!settings.highContrast)}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                settings.highContrast ? 'bg-royal' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                  settings.highContrast ? 'right-0.5' : 'left-0.5'
                }`}
              />
            </button>
          </div>

          {/* Reduced Motion */}
          <div className="p-4 rounded-2xl bg-sand-50 border border-slate-200 flex items-center justify-between">
            <div>
              <span className="font-bold text-slate-900 block">Reduced Motion</span>
              <span className="text-[11px] text-slate-500">Disable transitions and decorative animations</span>
            </div>
            <button
              onClick={() => setReducedMotion(!settings.reducedMotion)}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                settings.reducedMotion ? 'bg-royal' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                  settings.reducedMotion ? 'right-0.5' : 'left-0.5'
                }`}
              />
            </button>
          </div>

          {/* Font Scaling */}
          <div className="p-4 rounded-2xl bg-sand-50 border border-slate-200 flex items-center justify-between sm:col-span-2">
            <div>
              <span className="font-bold text-slate-900 block">Text Font Scaling</span>
              <span className="text-[11px] text-slate-500">Scale interface typography dynamically</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-200 p-1 rounded-xl">
              {[
                { scale: 0.85, label: 'Small (85%)' },
                { scale: 1, label: 'Default (100%)' },
                { scale: 1.15, label: 'Large (115%)' },
                { scale: 1.3, label: 'Extra Large (130%)' },
              ].map((s) => (
                <button
                  key={s.scale}
                  onClick={() => setFontScale(s.scale)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    settings.fontScale === s.scale
                      ? 'bg-white text-royal shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Financial Safety & Data Export */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft space-y-4">
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-royal" />
          <h3 className="font-bold text-slate-900 text-base">Privacy & Non-Custodial Security</h3>
        </div>

        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-slate-700 space-y-1 leading-relaxed">
          <p className="font-bold text-royal">🛡️ Privacy Architecture:</p>
          <p>
            ArthaWise operates completely on non-custodial mock simulations. We never request bank passwords,
            brokerage logins, OTPs, or UPI PINs. All financial profiles are stored safely on your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            onClick={handleExportData}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 hover:bg-sand-100 text-xs font-bold text-slate-700 transition-colors"
          >
            <Download className="w-4 h-4 text-royal" />
            <span>Export Financial State (JSON)</span>
          </button>

          <button
            onClick={() => {
              logout();
              onNavigate('/splash');
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout Session</span>
          </button>
        </div>
      </div>
    </div>
  );
};
