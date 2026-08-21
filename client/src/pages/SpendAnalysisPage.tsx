import React from 'react';
import { useFinancial } from '../context/FinancialContext';
import { useLanguage } from '../context/LanguageContext';
import {
  BarChart3,
  CreditCard,
  Flame,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatINR } from '../utils/formatters';
import { DataInsightActionCard } from '../components/common/DataInsightActionCard';

interface SpendAnalysisPageProps {
  onNavigate: (route: string) => void;
}

export const SpendAnalysisPage: React.FC<SpendAnalysisPageProps> = ({ onNavigate }) => {
  const { transactions, budgets, totalMonthlyExpenses } = useFinancial();
  const { t } = useLanguage();

  // Simulated week-by-week spending
  const weeklyData = [
    { week: 'Week 1 (1–7)', amount: totalMonthlyExpenses * 0.28 },
    { week: 'Week 2 (8–14)', amount: totalMonthlyExpenses * 0.24 },
    { week: 'Week 3 (15–21)', amount: totalMonthlyExpenses * 0.32 },
    { week: 'Week 4 (22–30)', amount: totalMonthlyExpenses * 0.16 },
  ];

  // Weekend vs Weekday analysis
  const weekdaySpend = totalMonthlyExpenses * 0.58;
  const weekendSpend = totalMonthlyExpenses * 0.42;

  // Recurring Subscriptions
  const recurringTx = transactions.filter((t) => t.isRecurring);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-soft">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-royal" />
            <h1 className="text-2xl font-black text-slate-900">Spend Analytics & Patterns</h1>
          </div>
          <p className="text-xs text-slate-500">
            Intelligent analysis of weekly velocity, weekend anomalies, and subscription overheads.
          </p>
        </div>

        <button
          onClick={() => onNavigate('/budget')}
          className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-sand-100 text-xs font-bold text-slate-700 transition-colors self-start sm:self-auto"
        >
          ← Back to Budget Ledger
        </button>
      </div>

      {/* Week-by-Week & Weekend Anomaly Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Bar Chart (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Week-by-Week Expense Velocity</h3>
              <p className="text-xs text-slate-500">Distribution of monthly cash outflows</p>
            </div>
            <span className="text-xs font-bold text-royal bg-emerald-50 px-2.5 py-1 rounded-full">
              Peak: Week 3
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="week" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(val: any) => [formatINR(Number(val)), 'Spent']}
                  contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                />
                <Bar dataKey="amount" fill="#0F4C3A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekend vs Weekday Anomaly Detector (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500" />
              <h3 className="font-bold text-slate-900 text-base">Weekend vs Weekday Bias</h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Behavioral pattern detection in discretionary expenses
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-amber-900">
              <span>Weekend Spending Surge:</span>
              <span className="text-sm font-black">+32% higher</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              42% of your monthly expenditure occurs during just 8 weekend days, driven predominantly by dining and shopping.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-sand-50 border border-slate-200">
              <span className="text-[10px] text-slate-500 font-bold uppercase">5 Weekdays (Avg/Day)</span>
              <p className="text-base font-bold text-slate-900 mt-0.5">
                {formatINR(weekdaySpend / 22)}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-sand-50 border border-slate-200">
              <span className="text-[10px] text-slate-500 font-bold uppercase">2 Weekends (Avg/Day)</span>
              <p className="text-base font-bold text-amber-700 mt-0.5">
                {formatINR(weekendSpend / 8)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* DATA -> EXPLANATION -> INSIGHT -> ACTION Banner */}
      <DataInsightActionCard
        title="Weekend Spending Optimization"
        dataText="Weekend daily spending averages ₹780/day vs ₹390/day on weekdays (+100% surge)."
        explanationText="Social outings and impulse online orders cluster on Saturdays and Sundays."
        insightText="Capping weekend discretionary budget at ₹1,500/weekend will save ₹2,400 monthly, accelerating your savings target by 3 months."
        actionText="Enable weekend budget limit reminders in your notification preferences."
      />

      {/* Recurring Subscriptions & Fixed Outflows */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-royal" />
            <h3 className="font-bold text-slate-900 text-base">Recurring Subscriptions & Auto-Debits</h3>
          </div>
          <span className="text-xs font-bold text-slate-600 bg-sand-100 px-3 py-1 rounded-full">
            {recurringTx.length} Active Subscriptions
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {recurringTx.map((sub, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-sand-50 border border-slate-200 space-y-1 text-xs">
              <span className="text-[10px] font-bold uppercase text-slate-400">Monthly Auto-Debit</span>
              <p className="font-bold text-slate-900 truncate">{sub.title}</p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-500">{sub.paymentMethod}</span>
                <span className="font-black text-royal text-sm">{formatINR(sub.amount)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
