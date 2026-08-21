import React from 'react';
import { FinancialHealthScore } from '../../types';
import { ShieldCheck, TrendingUp, AlertCircle, ArrowUpRight } from 'lucide-react';

interface HealthGaugeProps {
  healthScore: FinancialHealthScore;
  onViewDeepDive?: () => void;
  compact?: boolean;
}

export const FinancialHealthGauge: React.FC<HealthGaugeProps> = ({
  healthScore,
  onViewDeepDive,
  compact = false,
}) => {
  const { overallScore, tier, summary, breakdown } = healthScore;

  // Determine color theme based on score
  const color =
    overallScore >= 80
      ? { stroke: '#10B981', text: 'text-emerald-600', bg: 'bg-emerald-500', badge: 'bg-emerald-100 text-emerald-800' }
      : overallScore >= 65
      ? { stroke: '#0F4C3A', text: 'text-royal', bg: 'bg-royal', badge: 'bg-emerald-50 text-royal' }
      : overallScore >= 45
      ? { stroke: '#F59E0B', text: 'text-amber-600', bg: 'bg-amber-500', badge: 'bg-amber-100 text-amber-900' }
      : { stroke: '#EF4444', text: 'text-rose-600', bg: 'bg-rose-500', badge: 'bg-rose-100 text-rose-800' };

  // SVG Gauge calculations
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallScore / 100) * circumference;

  if (compact) {
    return (
      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft">
        <div className="relative w-16 h-16 flex items-center justify-center">
          <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 140 140">
            <circle
              cx="70"
              cy="70"
              r={radius}
              stroke="#E2E8F0"
              strokeWidth="12"
              fill="transparent"
            />
            <circle
              cx="70"
              cy="70"
              r={radius}
              stroke={color.stroke}
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-extrabold text-slate-900 leading-none">{overallScore}</span>
            <span className="text-[9px] text-slate-400 font-medium">/100</span>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase">Health Score</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${color.badge}`}>
              {tier}
            </span>
          </div>
          <p className="text-xs text-slate-600 truncate mt-0.5">{summary}</p>
        </div>

        {onViewDeepDive && (
          <button
            onClick={onViewDeepDive}
            className="p-2 rounded-xl text-royal hover:bg-emerald-50 transition-colors"
            title="View Breakdown"
          >
            <ArrowUpRight className="w-4 h-4" />
          </button>
        )}
      </div>
    );
  }

  const breakdownList = [
    breakdown.savingsRate,
    breakdown.emergencyFund,
    breakdown.investmentConsistency,
    breakdown.spendingDiscipline,
    breakdown.goalAlignment,
    breakdown.diversification,
  ];

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-soft">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-royal" />
            <h3 className="font-bold text-slate-900 text-lg">Financial Health Score</h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Holistic 6-pillar financial wellness index (0–100)
          </p>
        </div>
        <span className={`text-xs font-bold px-3 py-1 rounded-full ${color.badge}`}>{tier}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Circular Gauge */}
        <div className="md:col-span-4 flex flex-col items-center justify-center p-2">
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 140 140">
              <circle
                cx="70"
                cy="70"
                r={radius}
                stroke="#F1F5F9"
                strokeWidth="12"
                fill="transparent"
              />
              <circle
                cx="70"
                cy="70"
                r={radius}
                stroke={color.stroke}
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-slate-900 tracking-tight">{overallScore}</span>
              <span className="text-xs text-slate-400 font-semibold uppercase">out of 100</span>
            </div>
          </div>
          <p className="text-xs text-center text-slate-600 mt-2 max-w-[200px] leading-relaxed">
            {summary}
          </p>
        </div>

        {/* 6 Pillars Breakdown */}
        <div className="md:col-span-8 space-y-2.5">
          {breakdownList.map((item, idx) => {
            const percent = (item.score / item.max) * 100;
            return (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-700">{item.label}</span>
                  <span className="text-slate-500 font-medium">
                    <span className="font-bold text-slate-900">{item.score}</span> / {item.max} pts
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-2 rounded-full transition-all duration-700 ${
                      percent >= 80 ? 'bg-emerald-500' : percent >= 50 ? 'bg-royal' : 'bg-amber-500'
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {onViewDeepDive && (
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Based on monthly savings rate, runway buffer, and SIP consistency.
          </span>
          <button
            onClick={onViewDeepDive}
            className="text-xs font-semibold text-royal hover:text-royal-dark flex items-center gap-1 hover:underline"
          >
            <span>View Full Score Report & Tips</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
