import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage, SUPPORTED_LANGUAGES } from '../../context/LanguageContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useFinancial } from '../../context/FinancialContext';
import {
  Globe,
  Bell,
  Sparkles,
  RotateCcw,
  Sun,
  Eye,
  Type,
  Check,
  ChevronDown,
  User,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { LanguageCode } from '../../types';

interface HeaderProps {
  onNavigate: (route: string) => void;
  activeRoute: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, activeRoute }) => {
  const { currentUser, currentPersonaId, demoLogin, resetDemoData, availableDemoPersonas } = useAuth();
  const { language, setLanguage, t, currentLanguageDetails } = useLanguage();
  const { settings, setHighContrast, setFontScale, setReducedMotion } = useAccessibility();
  const { notifications, markNotificationRead, clearAllNotifications } = useFinancial();

  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showPersonaMenu, setShowPersonaMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showA11yMenu, setShowA11yMenu] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleReset = () => {
    resetDemoData();
    setResetSuccess(true);
    setTimeout(() => setResetSuccess(false), 3000);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 lg:px-8 py-3 transition-colors">
      <div className="flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('/dashboard')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-royal to-brand-700 flex items-center justify-center text-white shadow-card group-hover:scale-105 transition-transform">
              <span className="font-extrabold text-lg tracking-wider text-amber-accent font-serif">
                अ
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-royal tracking-tight">
                  {t('brandName', 'ArthaWise')}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-100 text-royal px-2 py-0.5 rounded-full border border-brand-200">
                  CodeFury 9.0
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                {t('tagline', 'Understand Money. Plan Better. Grow Smarter.')}
              </p>
            </div>
          </button>
        </div>

        {/* Right Actions Toolbar */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Demo Reset Button */}
          <button
            onClick={handleReset}
            title="Reset to default hackathon demo state"
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              resetSuccess
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-sand-100 hover:bg-sand-200 text-slate-700 border-slate-200'
            }`}
          >
            <RotateCcw className={`w-3.5 h-3.5 ${resetSuccess ? 'animate-spin' : ''}`} />
            <span>{resetSuccess ? 'Demo Data Reset!' : 'Reset Demo'}</span>
          </button>

          {/* Persona Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowPersonaMenu(!showPersonaMenu);
                setShowLangMenu(false);
                setShowNotifMenu(false);
                setShowA11yMenu(false);
              }}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-sand-100 hover:bg-sand-200 border border-slate-200 text-slate-800 text-xs font-semibold transition-all"
            >
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                alt={currentUser?.name}
                className="w-6 h-6 rounded-full object-cover border border-royal/30"
              />
              <span className="hidden sm:inline-block max-w-[100px] truncate">
                {currentUser?.name.split(' ')[0]} ({currentUser?.persona})
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {showPersonaMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-3 py-2 border-b border-slate-100">
                  <p className="text-[11px] font-bold uppercase text-slate-400">
                    Switch Judge Demo Persona
                  </p>
                </div>
                <div className="mt-1 space-y-1">
                  {availableDemoPersonas.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        demoLogin(p.id);
                        setShowPersonaMenu(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-left text-xs transition-colors ${
                        currentPersonaId === p.id
                          ? 'bg-emerald-50 text-royal font-bold'
                          : 'hover:bg-sand-100 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={p.avatar}
                          alt={p.name}
                          className="w-7 h-7 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-semibold leading-tight">{p.name}</p>
                          <p className="text-[10px] text-slate-500 capitalize">
                            {p.persona} • Age {p.age}
                          </p>
                        </div>
                      </div>
                      {currentPersonaId === p.id && <Check className="w-4 h-4 text-royal" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowLangMenu(!showLangMenu);
                setShowPersonaMenu(false);
                setShowNotifMenu(false);
                setShowA11yMenu(false);
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-sand-100 hover:bg-sand-200 border border-slate-200 text-slate-800 text-xs font-semibold transition-all"
              title="Change Language"
            >
              <Globe className="w-4 h-4 text-royal" />
              <span className="font-bold">{currentLanguageDetails.nativeName}</span>
              <ChevronDown className="w-3 h-3 text-slate-500" />
            </button>

            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50">
                <div className="px-3 py-1.5 border-b border-slate-100">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Select Language</p>
                </div>
                <div className="mt-1 space-y-1">
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setShowLangMenu(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition-colors ${
                        language === lang.code
                          ? 'bg-emerald-50 text-royal font-bold'
                          : 'hover:bg-sand-100 text-slate-700'
                      }`}
                    >
                      <span>{lang.nativeName} ({lang.name})</span>
                      {language === lang.code && <Check className="w-3.5 h-3.5 text-royal" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Accessibility Quick Settings Button */}
          <div className="relative">
            <button
              onClick={() => {
                setShowA11yMenu(!showA11yMenu);
                setShowLangMenu(false);
                setShowPersonaMenu(false);
                setShowNotifMenu(false);
              }}
              className={`p-2 rounded-xl border text-xs font-semibold transition-all ${
                settings.highContrast
                  ? 'bg-black text-white border-white'
                  : 'bg-sand-100 hover:bg-sand-200 border-slate-200 text-slate-700'
              }`}
              title="Accessibility Controls"
            >
              <Eye className="w-4 h-4 text-royal" />
            </button>

            {showA11yMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50">
                <div className="px-1 py-1 border-b border-slate-100 mb-2">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Accessibility Preferences
                  </p>
                </div>
                <div className="space-y-3 text-xs">
                  {/* High Contrast */}
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700 font-medium">High Contrast</span>
                    <button
                      onClick={() => setHighContrast(!settings.highContrast)}
                      className={`w-10 h-5 rounded-full transition-colors relative ${
                        settings.highContrast ? 'bg-royal' : 'bg-slate-300'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform ${
                          settings.highContrast ? 'right-0.5' : 'left-0.5'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Font Size Scaling */}
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700 font-medium">Text Size</span>
                    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                      <button
                        onClick={() => setFontScale(0.85)}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          settings.fontScale === 0.85 ? 'bg-white text-royal shadow-sm' : 'text-slate-600'
                        }`}
                      >
                        A-
                      </button>
                      <button
                        onClick={() => setFontScale(1)}
                        className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          settings.fontScale === 1 ? 'bg-white text-royal shadow-sm' : 'text-slate-600'
                        }`}
                      >
                        A
                      </button>
                      <button
                        onClick={() => setFontScale(1.15)}
                        className={`px-2 py-0.5 rounded text-[12px] font-bold ${
                          settings.fontScale === 1.15 ? 'bg-white text-royal shadow-sm' : 'text-slate-600'
                        }`}
                      >
                        A+
                      </button>
                    </div>
                  </div>

                  {/* Reduced Motion */}
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700 font-medium">Reduce Motion</span>
                    <button
                      onClick={() => setReducedMotion(!settings.reducedMotion)}
                      className={`w-10 h-5 rounded-full transition-colors relative ${
                        settings.reducedMotion ? 'bg-royal' : 'bg-slate-300'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform ${
                          settings.reducedMotion ? 'right-0.5' : 'left-0.5'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Notifications Center Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifMenu(!showNotifMenu);
                setShowLangMenu(false);
                setShowPersonaMenu(false);
                setShowA11yMenu(false);
              }}
              className="relative p-2 rounded-xl bg-sand-100 hover:bg-sand-200 border border-slate-200 text-slate-700 transition-all"
              title="Notifications"
            >
              <Bell className="w-4 h-4 text-royal" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[9px] font-extrabold flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-800">Financial Alerts</span>
                  {notifications.length > 0 && (
                    <button
                      onClick={clearAllNotifications}
                      className="text-[10px] text-royal hover:underline font-semibold"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                <div className="mt-2 space-y-2 max-h-72 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-4">No active alerts</p>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => {
                          markNotificationRead(notif.id);
                          if (notif.actionUrl) onNavigate(notif.actionUrl);
                          setShowNotifMenu(false);
                        }}
                        className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                          notif.read
                            ? 'bg-slate-50 border-slate-100 text-slate-600'
                            : 'bg-emerald-50/50 border-emerald-200/80 text-slate-900 font-medium'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-slate-900">{notif.title}</span>
                          <span className="text-[10px] text-slate-400">{notif.timestamp}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-snug">{notif.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
