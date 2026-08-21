import React from 'react';
import { useFinancial } from '../context/FinancialContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  ShieldCheck,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Flame,
} from 'lucide-react';
import { FinancialHealthGauge } from '../components/common/FinancialHealthGauge';
import { DataInsightActionCard } from '../components/common/DataInsightActionCard';

interface HealthScorePageProps {
  onNavigate: (route: string) => void;
}

export const HealthScorePage: React.FC<HealthScorePageProps> = ({ onNavigate }) => {
  const { healthScore } = useFinancial();
  const { currentUser } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-royal" />
            <h1 className="text-2xl font-black text-slate-900">
              {t('dashboard.healthScore', 'Financial Health Score')}
            </h1>
          </div>
          <p className="text-xs text-slate-500">
            A comprehensive, multi-dimensional assessment of your financial resilience and wealth compounding potential.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
          <Sparkles className="w-4 h-4 text-royal" />
          <span className="text-xs font-bold text-royal">Tier: {healthScore.tier}</span>
        </div>
      </div>

      {/* Main Circular Score Component */}
      <FinancialHealthGauge healthScore={healthScore} />

      {/* Actionable Recommendations to Boost Score */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-amber-500" />
          <h2 className="text-lg font-black text-slate-900">
            {t('health.actionableHeader', 'Personalized Action Plan to Boost Your Score')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {healthScore.actionableInsights.map((action, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft flex flex-col justify-between space-y-4 hover:shadow-md transition-all group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                    +{action.potentialScoreImpact} Score Points
                  </span>
                  <span className="text-xs text-slate-400 font-bold">#0{idx + 1}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-royal transition-colors">
                  {action.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{action.description}</p>
              </div>

              <button
                onClick={() => onNavigate(action.routeTo)}
                className="w-full py-2.5 rounded-xl bg-royal hover:bg-royal-dark text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5"
              >
                <span>{action.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Core Principle Banner */}
      <DataInsightActionCard
        title="Health Score Optimization"
        dataText={`Current Score: ${healthScore.overallScore}/100 • Emergency Buffer: ${healthScore.breakdown.emergencyFund.runwayMonths} months`}
        explanationText="Your score is penalized when emergency savings fall below 3 months of mandatory expenses."
        insightText="Increasing emergency fund reserves to 3 full months will increase your score by +8 points and protect your investments from forced liquidations."
        actionText="Automate an additional ₹1,500/month into a high-interest liquid fund."
        actionButtonLabel="Setup Savings Target"
        onActionClick={() => onNavigate('/savings')}
      />
    </div>
  );
};
