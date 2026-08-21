import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { calculateRiskProfile } from '../utils/calculations';
import { UserPersona } from '../types';

interface OnboardingPageProps {
  onNavigate: (route: string) => void;
}

export const OnboardingPage: React.FC<OnboardingPageProps> = ({ onNavigate }) => {
  const { currentUser, updateProfile } = useAuth();
  const { t } = useLanguage();

  const [step, setStep] = useState(1);

  // Form state
  const [formData, setFormData] = useState({
    age: currentUser?.age || 22,
    persona: currentUser?.persona || ('student' as UserPersona),
    monthlyIncome: currentUser?.monthlyIncome || 25000,
    monthlyExpenses: currentUser?.monthlyExpenses || 15000,
    currentSavings: currentUser?.currentSavings || 80000,
    currentInvestments: currentUser?.currentInvestments || 45000,
    monthlySIP: currentUser?.monthlySIP || 3000,
    emergencyFundAmount: currentUser?.emergencyFundAmount || 45000,
    dependents: currentUser?.dependents || 0,
    experienceLevel: currentUser?.experienceLevel || 'beginner',
    timeHorizonYears: currentUser?.timeHorizonYears || 5,
    reactionToDrop: 'wait' as 'sell' | 'wait' | 'buy_more' | 'not_sure',
    primaryGoal: 'Wealth Creation & Higher Education',
  });

  const liveRisk = calculateRiskProfile(formData);

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      // Save and complete onboarding
      updateProfile({
        ...formData,
        riskScore: liveRisk.score,
        riskCategory: liveRisk.category,
        onboardingCompleted: true,
      });
      onNavigate('/risk-profile');
    }
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-sand-100 flex flex-col justify-between p-4 sm:p-6">
      {/* Top Progress Header */}
      <div className="max-w-3xl mx-auto w-full flex items-center justify-between py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-royal text-white flex items-center justify-center font-serif font-bold text-sm">
            अ
          </div>
          <span className="font-extrabold text-slate-800 text-sm">ArthaWise Financial Onboarding</span>
        </div>

        <span className="text-xs font-bold text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-2xs">
          Step {step} of 5
        </span>
      </div>

      {/* Main Step Wizard Container */}
      <div className="max-w-2xl mx-auto w-full bg-white rounded-3xl shadow-card border border-slate-200 p-6 sm:p-8 space-y-6 my-auto">
        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div
            className="bg-royal h-2 rounded-full transition-all duration-500"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>

        {/* STEP 1: Life Stage & Profile */}
        {step === 1 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-xs font-bold uppercase text-royal">Step 1: Life Stage</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Tell us about yourself
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Your age and profession help us calibrate suitable risk and time horizon models.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700">What is your current occupation?</label>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: 'student', label: '🎓 Student / Intern' },
                    { id: 'professional', label: '💼 Salaried Professional' },
                    { id: 'self_employed', label: '🚀 Freelancer / Business' },
                    { id: 'homemaker', label: '🏡 Homemaker' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, persona: item.id as UserPersona })}
                      className={`p-3 rounded-2xl border text-left font-semibold transition-all ${
                        formData.persona === item.id
                          ? 'border-royal bg-emerald-50 text-royal ring-1 ring-royal'
                          : 'border-slate-200 bg-sand-50 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Your Age</label>
                  <input
                    type="number"
                    min={18}
                    max={75}
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 font-bold text-sm text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Financial Dependents</label>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={formData.dependents}
                    onChange={(e) => setFormData({ ...formData, dependents: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 font-bold text-sm text-slate-800"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Monthly Cashflow */}
        {step === 2 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-xs font-bold uppercase text-royal">Step 2: Monthly Cashflow</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Income and Expenses
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                We calculate your savings rate and runway based on realistic monthly cashflow.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Monthly In-Hand Income (₹)</label>
                <input
                  type="number"
                  step={1000}
                  value={formData.monthlyIncome}
                  onChange={(e) => setFormData({ ...formData, monthlyIncome: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 font-bold text-base text-slate-900"
                />
                <span className="text-[11px] text-slate-400">
                  Include stipends, salary, freelance retainers, and allowances.
                </span>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Monthly Living Expenses (₹)</label>
                <input
                  type="number"
                  step={1000}
                  value={formData.monthlyExpenses}
                  onChange={(e) => setFormData({ ...formData, monthlyExpenses: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 font-bold text-base text-slate-900"
                />
                <span className="text-[11px] text-slate-400">
                  Rent, dining, groceries, utilities, recharge, and subscriptions.
                </span>
              </div>

              {/* Real-time cashflow badge */}
              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200/80 flex items-center justify-between text-xs">
                <span className="font-semibold text-emerald-900">Estimated Monthly Surplus:</span>
                <span className="font-black text-royal text-sm">
                  ₹{Math.max(0, formData.monthlyIncome - formData.monthlyExpenses).toLocaleString('en-IN')}/month
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Current Savings & Investments */}
        {step === 3 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-xs font-bold uppercase text-royal">Step 3: Assets & SIP</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Savings & Current Portfolio
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Approximate numbers are fine. You can consolidate actual holdings later.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Liquid Savings & Bank Balance (₹)</label>
                <input
                  type="number"
                  step={5000}
                  value={formData.currentSavings}
                  onChange={(e) => setFormData({ ...formData, currentSavings: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 font-bold text-sm text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Existing Investments (₹)</label>
                <input
                  type="number"
                  step={5000}
                  value={formData.currentInvestments}
                  onChange={(e) => setFormData({ ...formData, currentInvestments: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 font-bold text-sm text-slate-900"
                />
                <span className="text-[11px] text-slate-400">
                  Total in Mutual funds, direct stocks, gold, PPF, and FDs.
                </span>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Current Monthly SIP (₹)</label>
                <input
                  type="number"
                  step={500}
                  value={formData.monthlySIP}
                  onChange={(e) => setFormData({ ...formData, monthlySIP: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 font-bold text-sm text-slate-900"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Behavioral Risk Question */}
        {step === 4 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-xs font-bold uppercase text-royal">Step 4: Market Risk Comfort</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                How would you react to volatility?
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Suppose you invested ₹1,00,000 and within 3 months the market drops 20% to ₹80,000.
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                {
                  id: 'sell',
                  title: 'A. Sell immediately to prevent further losses',
                  desc: 'Capital preservation is my primary instinct (Conservative).',
                },
                {
                  id: 'wait',
                  title: 'B. Wait patiently and observe market recovery',
                  desc: 'I understand market fluctuations are temporary (Moderate/Balanced).',
                },
                {
                  id: 'buy_more',
                  title: 'C. Invest more at discounted lower prices!',
                  desc: 'Market crashes represent great buying opportunities (Growth/Aggressive).',
                },
                {
                  id: 'not_sure',
                  title: 'D. I am not sure / Need guidance',
                  desc: 'I am a beginner and prefer expert education.',
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, reactionToDrop: opt.id as any })}
                  className={`w-full p-3.5 rounded-2xl border text-left transition-all ${
                    formData.reactionToDrop === opt.id
                      ? 'border-royal bg-emerald-50 text-royal ring-1 ring-royal shadow-2xs'
                      : 'border-slate-200 bg-sand-50 hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <p className="font-bold text-xs">{opt.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 5: Review */}
        {step === 5 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-xs font-bold uppercase text-royal">Step 5: Review & Confirm</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Your Calculated Risk Profile
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Based on your cashflow surplus, age ({formData.age}), and volatility comfort.
              </p>
            </div>

            {/* Calculated Risk Profile Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Calculated Risk Score
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-2xl font-black text-royal">{liveRisk.score}/100</span>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-royal text-white">
                      {liveRisk.category}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold uppercase text-slate-500">Target Horizon</span>
                  <p className="text-xs font-bold text-slate-800">{liveRisk.timeHorizon}</p>
                </div>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {liveRisk.explanation}
              </p>

              <div className="pt-2 border-t border-emerald-200/60">
                <span className="text-[11px] font-bold text-slate-700">
                  Recommended Asset Allocation:
                </span>
                <div className="grid grid-cols-4 gap-2 mt-1.5 text-center text-xs">
                  <div className="bg-white p-2 rounded-xl border border-emerald-100">
                    <span className="text-[10px] text-slate-500 block">Equity</span>
                    <span className="font-black text-emerald-700">{liveRisk.suggestedAllocation.equity}%</span>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-emerald-100">
                    <span className="text-[10px] text-slate-500 block">Debt/FD</span>
                    <span className="font-black text-blue-700">{liveRisk.suggestedAllocation.debt}%</span>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-emerald-100">
                    <span className="text-[10px] text-slate-500 block">Gold</span>
                    <span className="font-black text-amber-700">{liveRisk.suggestedAllocation.gold}%</span>
                  </div>
                  <div className="bg-white p-2 rounded-xl border border-emerald-100">
                    <span className="text-[10px] text-slate-500 block">Cash</span>
                    <span className="font-black text-slate-700">{liveRisk.suggestedAllocation.cash}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Wizard Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          {step > 1 ? (
            <button
              onClick={handlePrev}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-sand-100 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-royal hover:bg-royal-dark text-white font-bold text-xs shadow-card hover:shadow-lg transition-all"
          >
            <span>{step === 5 ? 'Complete & View Risk Deep Dive' : 'Next Step'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
