import React, { useState } from 'react';
import { useFinancial } from '../context/FinancialContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  PiggyBank,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import { formatINR } from '../utils/formatters';
import { DataInsightActionCard } from '../components/common/DataInsightActionCard';

interface SavingsPlannerPageProps {
  onNavigate: (route: string) => void;
}

export const SavingsPlannerPage: React.FC<SavingsPlannerPageProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const { totalMonthlyExpenses } = useFinancial();
  const { t } = useLanguage();

  const currentSavings = currentUser?.currentSavings || 80000;
  const [monthlyContribution, setMonthlyContribution] = useState<number>(5000);
  const [targetRunwayMonths, setTargetRunwayMonths] = useState<number>(6);

  const targetEmergencyAmount = Math.max(50000, totalMonthlyExpenses * targetRunwayMonths);
  const remainingToSave = Math.max(0, targetEmergencyAmount - currentSavings);
  const monthsToTarget = monthlyContribution > 0 ? Math.ceil(remainingToSave / monthlyContribution) : 0;
  const progressPercent = Math.min(100, Math.round((currentSavings / targetEmergencyAmount) * 100));

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-soft">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <PiggyBank className="w-6 h-6 text-royal" />
            <h1 className="text-2xl font-black text-slate-900">Savings & Emergency Runway Planner</h1>
          </div>
          <p className="text-xs text-slate-500">
            Build bulletproof financial cushions with automated milestone projections.
          </p>
        </div>

        <button
          onClick={() => onNavigate('/goals')}
          className="px-4 py-2 rounded-xl bg-royal hover:bg-royal-dark text-white text-xs font-bold shadow-card transition-all"
        >
          View Long-Term Goals →
        </button>
      </div>

      {/* Emergency Fund Milestone Card */}
      <div className="bg-gradient-to-br from-royal via-royal-dark to-slate-900 text-white p-8 rounded-3xl shadow-card space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-accent" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                Primary Financial Safety Net
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
              Emergency Fund Milestone
            </h2>
            <p className="text-xs text-emerald-100/80 mt-1">
              Covers rent, food, medical, and essentials if income stops temporarily.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 text-right">
            <span className="text-[10px] uppercase font-bold text-emerald-200">Progress</span>
            <p className="text-3xl font-black text-amber-accent">{progressPercent}%</p>
          </div>
        </div>

        {/* Milestone Bar */}
        <div className="space-y-2">
          <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden p-0.5">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-emerald-400 to-amber-accent transition-all duration-700"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-xs font-bold text-emerald-100">
            <span>Saved: {formatINR(currentSavings)}</span>
            <span>Target ({targetRunwayMonths} Months): {formatINR(targetEmergencyAmount)}</span>
          </div>
        </div>

        {/* Projection Ribbon */}
        <div className="p-4 rounded-2xl bg-white/10 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-amber-accent" />
            <span>
              At <strong>{formatINR(monthlyContribution)}/month</strong>, you will reach your 100% target in approximately{' '}
              <strong className="text-amber-accent">{monthsToTarget} months</strong>.
            </span>
          </div>
          <span className="text-[11px] font-bold text-emerald-200">
            Remaining: {formatINR(remainingToSave)}
          </span>
        </div>
      </div>

      {/* Interactive Savings Adjuster */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft space-y-4">
          <h3 className="font-bold text-slate-900 text-base">Adjust Runway Target</h3>
          <p className="text-xs text-slate-500">
            Indian financial planners recommend 3 to 6 months of mandatory living expenses.
          </p>

          <div className="space-y-3">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Target Runway Duration</span>
              <span className="text-royal font-black">{targetRunwayMonths} Months</span>
            </div>
            <input
              type="range"
              min={3}
              max={12}
              value={targetRunwayMonths}
              onChange={(e) => setTargetRunwayMonths(Number(e.target.value))}
              className="w-full accent-royal"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>3 Months (Starter)</span>
              <span>6 Months (Standard)</span>
              <span>12 Months (Freelancers)</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Monthly Allocation Towards Emergency Fund</span>
              <span className="text-royal font-black">{formatINR(monthlyContribution)}/mo</span>
            </div>
            <input
              type="range"
              min={1000}
              max={25000}
              step={500}
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(Number(e.target.value))}
              className="w-full accent-royal"
            />
          </div>
        </div>

        {/* Where to Park Emergency Fund Guide */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft space-y-3 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              Where to Park Your Emergency Fund?
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Never invest emergency funds in volatile stocks. Use these 3 low-risk vehicles:
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-2xl bg-sand-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">1. Instant-Redeem Liquid Funds</span>
                <span className="text-[10px] font-bold text-emerald-700">6.5% – 7.2% Returns</span>
              </div>
              <p className="text-slate-600 text-[11px]">
                Instant withdrawal up to ₹50,000 within 30 minutes 24x7.
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-sand-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">2. Bank Sweep-in Fixed Deposits</span>
                <span className="text-[10px] font-bold text-blue-700">6.8% – 7.5% Returns</span>
              </div>
              <p className="text-slate-600 text-[11px]">
                Linked directly to your savings bank account; auto-breaks when you swipe your debit card.
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-sand-50 border border-slate-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">3. Arbitrage Mutual Funds</span>
                <span className="text-[10px] font-bold text-purple-700">Equity Tax Advantage</span>
              </div>
              <p className="text-slate-600 text-[11px]">
                Low risk cash-futures spread with equity capital gains tax benefit.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* DATA -> EXPLANATION -> INSIGHT -> ACTION Banner */}
      <DataInsightActionCard
        title="Emergency Runway Blueprint"
        dataText={`Current Buffer: ${formatINR(currentSavings)} (${(currentSavings / totalMonthlyExpenses).toFixed(1)} months)`}
        explanationText={`Your monthly mandatory living expenses are ${formatINR(totalMonthlyExpenses)}.`}
        insightText={`At ${formatINR(monthlyContribution)}/month, you are on track to build a solid 6-month safety net in ${monthsToTarget} months without affecting other SIPs.`}
        actionText="Set up an auto-debit on salary day directly into a liquid mutual fund."
      />
    </div>
  );
};
