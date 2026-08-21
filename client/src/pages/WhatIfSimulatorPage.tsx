import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import {
  SlidersHorizontal,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatINR } from '../utils/formatters';
import { calculateSIPFutureValue } from '../utils/calculations';
import { DataInsightActionCard } from '../components/common/DataInsightActionCard';

interface WhatIfSimulatorPageProps {
  onNavigate: (route: string) => void;
}

export const WhatIfSimulatorPage: React.FC<WhatIfSimulatorPageProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const { t } = useLanguage();

  const [monthlySIP, setMonthlySIP] = useState<number>(currentUser?.monthlySIP || 5000);
  const [returnRate, setReturnRate] = useState<number>(12);
  const [tenureYears, setTenureYears] = useState<number>(10);
  const [expenseCutMonthly, setExpenseCutMonthly] = useState<number>(2000);

  // Baseline SIP calculation
  const baseline = calculateSIPFutureValue(monthlySIP, returnRate, tenureYears);

  // Enhanced SIP with expense cuts reinvested
  const enhancedSIP = monthlySIP + expenseCutMonthly;
  const enhanced = calculateSIPFutureValue(enhancedSIP, returnRate, tenureYears);

  const extraCorpusGained = enhanced.totalValue - baseline.totalValue;

  // Chart time series projection
  const chartData = [];
  for (let yr = 1; yr <= tenureYears; yr++) {
    const baseVal = calculateSIPFutureValue(monthlySIP, returnRate, yr);
    const enhVal = calculateSIPFutureValue(enhancedSIP, returnRate, yr);
    chartData.push({
      year: `Yr ${yr}`,
      invested: baseVal.invested,
      baselineCorpus: baseVal.totalValue,
      enhancedCorpus: enhVal.totalValue,
    });
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-soft">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-6 h-6 text-royal" />
            <h1 className="text-2xl font-black text-slate-900">
              {t('nav.simulator', 'What-If Wealth Simulator')}
            </h1>
          </div>
          <p className="text-xs text-slate-500">
            Interactive financial modeling: simulate SIP step-ups, expense optimizations, and compounding trajectories.
          </p>
        </div>

        <span className="text-xs font-bold text-slate-600 bg-sand-100 px-3 py-1.5 rounded-full border border-slate-200 self-start sm:self-auto">
          Projections & Illustrations (Not Guaranteed)
        </span>
      </div>

      {/* Main Simulator Playground Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Interactive Sliders (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-5">
          <h3 className="font-bold text-slate-900 text-base">Adjust Simulation Variables</h3>

          {/* Slider 1: Monthly SIP */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-700">Monthly SIP Amount</span>
              <span className="text-royal font-black text-sm">{formatINR(monthlySIP)}/mo</span>
            </div>
            <input
              type="range"
              min={1000}
              max={50000}
              step={500}
              value={monthlySIP}
              onChange={(e) => setMonthlySIP(Number(e.target.value))}
              className="w-full accent-royal"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>₹1,000</span>
              <span>₹25,000</span>
              <span>₹50,000</span>
            </div>
          </div>

          {/* Slider 2: Return Rate */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-700">Expected Annual CAGR</span>
              <span className="text-royal font-black text-sm">{returnRate}% p.a.</span>
            </div>
            <input
              type="range"
              min={6}
              max={18}
              step={0.5}
              value={returnRate}
              onChange={(e) => setReturnRate(Number(e.target.value))}
              className="w-full accent-royal"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>6% (FD/Debt)</span>
              <span>12% (Nifty Index)</span>
              <span>18% (High Growth)</span>
            </div>
          </div>

          {/* Slider 3: Tenure */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-700">Investment Time Horizon</span>
              <span className="text-royal font-black text-sm">{tenureYears} Years</span>
            </div>
            <input
              type="range"
              min={1}
              max={30}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full accent-royal"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>1 Year</span>
              <span>15 Years</span>
              <span>30 Years</span>
            </div>
          </div>

          {/* Slider 4: Monthly Expense Cut Reinvested */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-amber-800 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>Trim Monthly Discretionary Expenses By</span>
              </span>
              <span className="text-amber-700 font-black text-sm">+{formatINR(expenseCutMonthly)}/mo</span>
            </div>
            <input
              type="range"
              min={0}
              max={10000}
              step={500}
              value={expenseCutMonthly}
              onChange={(e) => setExpenseCutMonthly(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
            <span className="text-[10px] text-slate-400 block">
              Simulates saving on dining/shopping and channeling straight into your SIP.
            </span>
          </div>
        </div>

        {/* Right Output Projections & Growth Curve (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-5 flex flex-col justify-between">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-sand-50 border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Total Invested</span>
              <p className="text-lg font-black text-slate-800">{formatINR(baseline.invested)}</p>
              <span className="text-[10px] text-slate-400">{tenureYears} years of monthly SIPs</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1">
              <span className="text-[10px] font-bold text-emerald-800 uppercase">Compounded Growth</span>
              <p className="text-lg font-black text-emerald-700">{formatINR(baseline.returns)}</p>
              <span className="text-[10px] text-emerald-600 font-semibold">
                +{((baseline.returns / Math.max(1, baseline.invested)) * 100).toFixed(0)}% from compounding
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-royal text-white space-y-1">
              <span className="text-[10px] font-bold text-emerald-200 uppercase">
                Final Projected Corpus
              </span>
              <p className="text-lg font-black text-amber-accent">{formatINR(baseline.totalValue)}</p>
              <span className="text-[10px] text-emerald-100">At {returnRate}% annual CAGR</span>
            </div>
          </div>

          {/* Supercharged comparison highlight */}
          {expenseCutMonthly > 0 && (
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>
                  Trimming <strong>{formatINR(expenseCutMonthly)}/mo</strong> boosts your corpus by an extra{' '}
                  <strong className="text-royal text-sm">{formatINR(extraCorpusGained)}</strong>! (Total:{' '}
                  <strong>{formatINR(enhanced.totalValue)}</strong>)
                </span>
              </div>
            </div>
          )}

          {/* Area Chart Comparison */}
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorEnhanced" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorBase" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  tickFormatter={(val) => `₹${(val / 100000).toFixed(1)}L`}
                />
                <Tooltip
                  formatter={(val: any, name: any) => [
                    formatINR(Number(val)),
                    name === 'enhancedCorpus' ? 'With Expense Trim SIP' : 'Standard SIP Corpus',
                  ]}
                  contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                />
                <Area
                  type="monotone"
                  dataKey="enhancedCorpus"
                  stroke="#F59E0B"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorEnhanced)"
                  name="enhancedCorpus"
                />
                <Area
                  type="monotone"
                  dataKey="baselineCorpus"
                  stroke="#0F4C3A"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorBase)"
                  name="baselineCorpus"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* DATA -> EXPLANATION -> INSIGHT -> ACTION Banner */}
      <DataInsightActionCard
        title="Compounding Superpower Insight"
        dataText={`Investing ${formatINR(monthlySIP)}/mo for ${tenureYears} years @ ${returnRate}% CAGR grows to ${formatINR(baseline.totalValue)} on ${formatINR(baseline.invested)} invested.`}
        explanationText="Compounding returns accelerate in the second half of your investment timeline as accumulated interest begins generating its own returns."
        insightText={`Adding a small monthly step-up of ${formatINR(expenseCutMonthly)} yields ${formatINR(extraCorpusGained)} in extra long-term wealth!`}
        actionText="Increase your monthly SIP in your portfolio by adjusting your auto-debit."
        actionButtonLabel="Update Portfolio SIP"
        onActionClick={() => onNavigate('/portfolio')}
      />
    </div>
  );
};
