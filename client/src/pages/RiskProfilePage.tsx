import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useFinancial } from '../context/FinancialContext';
import { useLanguage } from '../context/LanguageContext';
import {
  ShieldCheck,
  TrendingUp,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Info,
  CheckCircle2,
  PieChart as PieIcon,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { DataInsightActionCard } from '../components/common/DataInsightActionCard';

interface RiskProfilePageProps {
  onNavigate: (route: string) => void;
}

export const RiskProfilePage: React.FC<RiskProfilePageProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const { riskProfile } = useFinancial();
  const { t } = useLanguage();

  const [showFactors, setShowFactors] = useState(true);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-soft">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-royal" />
            <h1 className="text-2xl font-black text-slate-900">
              {t('risk.profileTitle', 'Your Risk Profile')}
            </h1>
          </div>
          <p className="text-xs text-slate-500">
            Explainable mathematical risk scoring based on financial capacity and behavioral tolerance.
          </p>
        </div>

        <button
          onClick={() => onNavigate('/onboarding')}
          className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-sand-100 text-xs font-bold text-slate-700 transition-colors self-start sm:self-auto"
        >
          Reassess Risk Profile
        </button>
      </div>

      {/* Core Profile Summary Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left Score Gauge */}
        <div className="md:col-span-5 bg-gradient-to-br from-royal to-royal-dark text-white p-6 rounded-3xl shadow-card flex flex-col justify-between space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
              Calculated Category
            </span>
            <h2 className="text-3xl font-black text-white mt-1">{riskProfile.category}</h2>
            <p className="text-xs text-emerald-100/90 mt-1 font-medium italic">
              "{riskProfile.tagline}"
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-emerald-200">
                Composite Score
              </span>
              <p className="text-2xl font-black text-white">{riskProfile.score}/100</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-emerald-200">Target Horizon</span>
              <p className="text-sm font-bold text-white">{riskProfile.timeHorizon}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-white/10 border border-white/10">
              <span className="text-[10px] text-emerald-200 block uppercase font-bold">
                Emotional Tolerance
              </span>
              <span className="font-bold text-white text-sm">{riskProfile.tolerance}</span>
            </div>
            <div className="p-3 rounded-xl bg-white/10 border border-white/10">
              <span className="text-[10px] text-emerald-200 block uppercase font-bold">
                Financial Capacity
              </span>
              <span className="font-bold text-white text-sm">{riskProfile.capacity}</span>
            </div>
          </div>
        </div>

        {/* Right Asset Allocation Blueprint */}
        <div className="md:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-soft space-y-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <PieIcon className="w-5 h-5 text-royal" />
              <h3 className="font-bold text-slate-900 text-base">
                Recommended Asset Allocation Blueprint
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Mathematically balanced mix for your risk tier to optimize risk-adjusted returns.
            </p>
          </div>

          {/* Allocation Breakdown Bars */}
          <div className="space-y-3">
            {[
              {
                label: 'Equities & Index Mutual Funds',
                percent: riskProfile.suggestedAllocation.equity,
                color: 'bg-emerald-500',
                role: 'Wealth compounding & beat inflation',
              },
              {
                label: 'Fixed Income & Debt (FDs / PPF)',
                percent: riskProfile.suggestedAllocation.debt,
                color: 'bg-blue-500',
                role: 'Portfolio stability & safety anchor',
              },
              {
                label: 'Sovereign Gold Bonds / Gold ETF',
                percent: riskProfile.suggestedAllocation.gold,
                color: 'bg-amber-500',
                role: 'Currency depreciation & crisis hedge',
              },
              {
                label: 'Cash & Liquid Emergency Fund',
                percent: riskProfile.suggestedAllocation.cash,
                color: 'bg-slate-500',
                role: 'Instant liquidity without selling assets',
              },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>{item.label}</span>
                  <span className="font-bold text-slate-900">{item.percent}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-2.5 rounded-full ${item.color} transition-all duration-700`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400 block">{item.role}</span>
              </div>
            ))}
          </div>

          <div className="p-3 bg-sand-100 rounded-2xl border border-slate-200 text-xs text-slate-700 leading-relaxed">
            {riskProfile.explanation}
          </div>
        </div>
      </div>

      {/* "Why Did I Get This Score?" Transparent Factor Breakdown */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft space-y-4">
        <div className="flex items-center justify-between cursor-pointer" onClick={() => setShowFactors(!showFactors)}>
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-royal" />
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                Why Did I Get This Score? (Scoring Transparency)
              </h3>
              <p className="text-xs text-slate-500">
                ArthaWise never hides formulas. Here are the 4 weighted factors contributing to your score.
              </p>
            </div>
          </div>
          <button className="p-2 text-slate-400 hover:text-royal">
            {showFactors ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>

        {showFactors && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            {riskProfile.factors.map((factor, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-sand-50 border border-slate-200 space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-800">{factor.name}</span>
                  <span className="font-extrabold text-royal">
                    {factor.score} / {factor.weight} pts
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-snug">{factor.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* DATA -> EXPLANATION -> INSIGHT -> ACTION Banner */}
      <DataInsightActionCard
        title="Risk Strategy Takeaway"
        dataText={`Current Category: ${riskProfile.category} (${riskProfile.score}/100)`}
        explanationText={`Your monthly savings rate and ${currentUser?.age}-year life stage provide strong runway for compounding.`}
        insightText={`Your portfolio should maintain at least ${riskProfile.suggestedAllocation.equity}% in broad index funds while keeping ${riskProfile.suggestedAllocation.debt}% in safe debt.`}
        actionText="Inspect your consolidated portfolio to verify whether your actual holdings match this target asset mix."
        actionButtonLabel="Check Portfolio Alignment"
        onActionClick={() => onNavigate('/portfolio')}
      />

      {/* Suggested Next Steps */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft space-y-3">
        <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wide">
          Recommended Next Steps
        </h3>
        <div className="space-y-2 text-xs">
          {riskProfile.nextSteps.map((step, idx) => (
            <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-sand-50 border border-slate-200">
              <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
              <span className="text-slate-700 font-medium">{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
