import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Mail,
  Lock,
  Zap,
} from 'lucide-react';

interface LoginPageProps {
  onNavigate: (route: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  const { login, demoLogin, availableDemoPersonas } = useAuth();
  const { t } = useLanguage();

  const [email, setEmail] = useState('ananya.sharma@campus.edu');
  const [password, setPassword] = useState('wealthwise2026');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await login(email);
    setLoading(false);
    onNavigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-sand-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-card border border-slate-200 p-8 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-royal to-brand-700 flex items-center justify-center text-white shadow-card mx-auto">
            <span className="font-extrabold text-2xl text-amber-accent font-serif">अ</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {t('auth.login', 'Login to ArthaWise')}
          </h2>
          <p className="text-xs text-slate-500">
            {t('tagline', 'Understand Money. Plan Better. Grow Smarter.')}
          </p>
        </div>

        {/* 1-Click Judge Demo Box */}
        <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-royal">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>{t('auth.demoLogin', '1-Click Demo Profiles')}</span>
            </div>
            <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
              For Hackathon Judges
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {availableDemoPersonas.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  demoLogin(p.id);
                  onNavigate('/dashboard');
                }}
                className="p-2 rounded-xl bg-white border border-emerald-200/60 hover:border-royal text-center text-xs font-semibold text-slate-800 hover:bg-emerald-50 transition-all flex flex-col items-center gap-1 shadow-2xs"
              >
                <img
                  src={p.avatar}
                  alt={p.name}
                  className="w-7 h-7 rounded-full object-cover border border-royal/20"
                />
                <span className="text-[11px] font-bold truncate w-full">{p.name.split(' ')[0]}</span>
                <span className="text-[9px] text-slate-500 capitalize">{p.persona}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Email Password Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">{t('auth.email', 'Email Address')}</label>
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 focus-within:border-royal focus-within:ring-2 focus-within:ring-royal/10 bg-sand-50 transition-all">
              <Mail className="w-4 h-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent text-slate-900 focus:outline-none"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="font-semibold text-slate-700">{t('auth.password', 'Password')}</label>
              <button
                type="button"
                onClick={() => onNavigate('/forgot-password')}
                className="text-royal hover:underline text-[11px] font-semibold"
              >
                {t('auth.forgotPassword', 'Forgot Password?')}
              </button>
            </div>
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 focus-within:border-royal focus-within:ring-2 focus-within:ring-royal/10 bg-sand-50 transition-all">
              <Lock className="w-4 h-4 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 bg-transparent text-slate-900 focus:outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-royal hover:bg-royal-dark text-white font-bold text-sm shadow-card hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Logging in...' : t('auth.signInBtn', 'Sign In')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Bottom Signup Switch */}
        <div className="pt-2 text-center text-xs text-slate-500 border-t border-slate-100">
          <span>Don't have an account? </span>
          <button
            onClick={() => onNavigate('/signup')}
            className="font-bold text-royal hover:underline"
          >
            Create an Account
          </button>
        </div>
      </div>
    </div>
  );
};
