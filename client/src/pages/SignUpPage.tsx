import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { UserPersona } from '../types';
import { Sparkles, ArrowRight, Mail, Lock, User, Briefcase, Calendar } from 'lucide-react';

interface SignUpPageProps {
  onNavigate: (route: string) => void;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({ onNavigate }) => {
  const { signup } = useAuth();
  const { t } = useLanguage();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState(23);
  const [persona, setPersona] = useState<UserPersona>('student');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await signup({
      name,
      email,
      age: Number(age),
      persona,
    });
    setLoading(false);
    onNavigate('/otp-verify');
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
            {t('auth.signup', 'Create Your Account')}
          </h2>
          <p className="text-xs text-slate-500">
            Start your financial intelligence journey with ArthaWise
          </p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Full Name</label>
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 focus-within:border-royal bg-sand-50">
              <User className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 bg-transparent text-slate-900 focus:outline-none"
                placeholder="Rohan Kumar"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Email Address</label>
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 focus-within:border-royal bg-sand-50">
              <Mail className="w-4 h-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent text-slate-900 focus:outline-none"
                placeholder="rohan@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Age</label>
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 focus-within:border-royal bg-sand-50">
                <Calendar className="w-4 h-4 text-slate-400" />
                <input
                  type="number"
                  min={18}
                  max={80}
                  required
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="flex-1 bg-transparent text-slate-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Occupation</label>
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 focus-within:border-royal bg-sand-50">
                <Briefcase className="w-4 h-4 text-slate-400" />
                <select
                  value={persona}
                  onChange={(e) => setPersona(e.target.value as UserPersona)}
                  className="flex-1 bg-transparent text-slate-900 focus:outline-none capitalize"
                >
                  <option value="student">Student</option>
                  <option value="professional">Professional</option>
                  <option value="self_employed">Self Employed</option>
                  <option value="homemaker">Homemaker</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Password</label>
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 focus-within:border-royal bg-sand-50">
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
            className="w-full py-3 rounded-xl bg-royal hover:bg-royal-dark text-white font-bold text-sm shadow-card hover:shadow-lg transition-all flex items-center justify-center gap-2 mt-2"
          >
            <span>{loading ? 'Creating Account...' : 'Continue to Financial Onboarding'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-slate-500 border-t border-slate-100">
          <span>Already have an account? </span>
          <button
            onClick={() => onNavigate('/login')}
            className="font-bold text-royal hover:underline"
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};
