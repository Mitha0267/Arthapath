import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useFinancial } from '../context/FinancialContext';
import { useLanguage } from '../context/LanguageContext';
import { useAI } from '../context/AIContext';
import {
  Wallet,
  ShieldCheck,
  TrendingUp,
  PiggyBank,
  PieChart as PieIcon,
  Target,
  Sparkles,
  ArrowRight,
  Plus,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import { formatINR } from '../utils/formatters';
import { DataInsightActionCard } from '../components/common/DataInsightActionCard';

interface DashboardPageProps {
  onNavigate: (route: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const {
    netWorth,
    healthScore,
    totalMonthlyIncome,
    totalMonthlyExpenses,
    portfolioSummary,
    goals,
    budgets,
  } = useFinancial();
  const { t } = useLanguage();
  const { askQuestionWithContext, openAIDrawer } = useAI();

  // Cashflow chart data
  const cashflowData = [
    { name: 'May', income: totalMonthlyIncome * 0.95, expenses: totalMonthlyExpenses * 0.92 },
    { name: 'Jun', income: totalMonthlyIncome * 0.98, expenses: totalMonthlyExpenses * 1.05 },
    { name: 'Jul', income: totalMonthlyIncome, expenses: totalMonthlyExpenses * 0.88 },
    { name: 'Aug (Current)', income: totalMonthlyIncome, expenses: totalMonthlyExpenses },
  ];

  // Spending categories data
  const categoryData = budgets
    .filter((b) => b.spentAmount > 0)
    .map((b) => ({
      name: b.category,
      value: b.spentAmount,
    }));

  const COLORS = ['#0F4C3A', '#10B981', '#F59E0B', '#3B82F6', '#8B5CF6', '#EC4899', '#64748B'];

  // Net worth growth trend
  const netWorthTrend = [
    { month: 'Mar', value: netWorth * 0.82 },
    { month: 'Apr', value: netWorth * 0.87 },
    { month: 'May', value: netWorth * 0.91 },
    { month: 'Jun', value: netWorth * 0.94 },
    { month: 'Jul', value: netWorth * 0.97 },
    { month: 'Aug', value: netWorth },
  ];

  const emergencyRunwayMonths =
    totalMonthlyExpenses > 0 ? (currentUser?.currentSavings || 0) / totalMonthlyExpenses : 3.0;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Greeting Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-royal via-royal-dark to-slate-900 text-white p-6 rounded-3xl shadow-card relative overflow-hidden">
        <div className="relative z-10 space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Personal Wealth Dashboard
            </span>
            <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full font-semibold">
              {currentUser?.persona}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            {t('dashboard.greeting', 'Welcome back')}, {currentUser?.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-xs text-emerald-100/80">
            Risk Profile: <strong>{currentUser?.riskCategory}</strong> • Target Horizon:{' '}
            <strong>{currentUser?.timeHorizonYears}+ Years</strong>
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => onNavigate('/budget')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Transaction</span>
          </button>

          <button
            onClick={openAIDrawer}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-accent hover:bg-amber-500 text-slate-950 text-xs font-black shadow-card transition-all"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>Ask Artha AI</span>
          </button>
        </div>
      </div>

      {/* Main KPI Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Total Net Worth */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">
              {t('dashboard.netWorth', 'Total Net Worth')}
            </span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 tracking-tight">
            {formatINR(netWorth)}
          </p>
          <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5">
            <TrendingUp className="w-3 h-3" /> +14.2% from last year
          </span>
        </div>

        {/* 2. Financial Health Score */}
        <div
          onClick={() => onNavigate('/health-score')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-2 cursor-pointer hover:border-royal transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">
              {t('dashboard.healthScore', 'Health Score')}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              {healthScore.tier}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-black text-royal tracking-tight">
              {healthScore.overallScore}
            </p>
            <span className="text-xs text-slate-400 font-bold">/100</span>
          </div>
          <p className="text-[10px] text-royal font-semibold flex items-center gap-1 group-hover:underline">
            <span>View 6-pillar breakdown</span>
            <ArrowRight className="w-3 h-3" />
          </p>
        </div>

        {/* 3. Portfolio Value */}
        <div
          onClick={() => onNavigate('/portfolio')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-2 cursor-pointer hover:border-royal transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">
              {t('dashboard.investmentValue', 'Portfolio Value')}
            </span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
              <PieIcon className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 tracking-tight">
            {formatINR(portfolioSummary.totalCurrent)}
          </p>
          <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5">
            <TrendingUp className="w-3 h-3" /> +{portfolioSummary.gainPercentage.toFixed(1)}% total returns
          </span>
        </div>

        {/* 4. Emergency Runway */}
        <div
          onClick={() => onNavigate('/savings')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-2 cursor-pointer hover:border-royal transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">
              {t('dashboard.emergencyFund', 'Emergency Runway')}
            </span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <PiggyBank className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 tracking-tight">
            {emergencyRunwayMonths.toFixed(1)} Months
          </p>
          <span className="text-[10px] font-bold text-slate-500">
            {formatINR(currentUser?.currentSavings || 0)} Liquid Reserve
          </span>
        </div>
      </div>

      {/* TODAY'S FINANCIAL INSIGHT (DATA -> EXPLANATION -> INSIGHT -> ACTION) */}
      <DataInsightActionCard
        title={t('dashboard.todaysInsight', "Today's Financial Insight")}
        dataText="Dining & Food Spending: ₹4,200 (28% of monthly budget)"
        explanationText="Food and shopping represent your highest variable expenses this month, pacing 18% above your student baseline."
        insightText="Trimming non-essential weekend dining by ₹800/month would fund your ₹85,000 M3 MacBook goal 2 months earlier."
        actionText="Review your category spending limits or ask Artha AI to simulate a budget trim."
        actionButtonLabel={t('dashboard.askAiWhy', 'Ask AI why this matters →')}
        onActionClick={() =>
          askQuestionWithContext('Why is my dining spending high and how can I optimize it?')
        }
      />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Cashflow Bar Chart (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                {t('dashboard.cashflowOverview', 'Income vs Expenses (Monthly)')}
              </h3>
              <p className="text-xs text-slate-500">Track monthly surplus and cashflow trends</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-royal" />
                <span className="text-slate-600">Income</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-slate-600">Expenses</span>
              </div>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashflowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(value: any) => [formatINR(Number(value)), '']}
                  contentStyle={{
                    borderRadius: '12px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="income" fill="#0F4C3A" radius={[6, 6, 0, 0]} name="Income" />
                <Bar dataKey="expenses" fill="#F59E0B" radius={[6, 6, 0, 0]} name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Spending by Category Donut (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                {t('dashboard.spendingByCategory', 'Spending by Category')}
              </h3>
              <p className="text-xs text-slate-500">Current month distribution</p>
            </div>
            <button
              onClick={() => onNavigate('/budget')}
              className="text-xs font-bold text-royal hover:underline"
            >
              View All
            </button>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => [formatINR(Number(val)), 'Spent']}
                  contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {categoryData.slice(0, 4).map((cat, idx) => (
              <div key={idx} className="flex items-center gap-2 p-1.5 rounded-lg bg-sand-50">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                />
                <span className="text-slate-700 truncate font-medium">{cat.name}</span>
                <span className="font-bold text-slate-900 ml-auto">{formatINR(cat.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Goals and Net Worth Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Goals (6 cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-royal" />
              <h3 className="font-bold text-slate-900 text-base">
                {t('dashboard.activeGoals', 'Active Goal Milestones')}
              </h3>
            </div>
            <button
              onClick={() => onNavigate('/goals')}
              className="text-xs font-bold text-royal hover:underline flex items-center gap-1"
            >
              <span>Manage Goals</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {goals.slice(0, 3).map((goal) => {
              const percent = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
              return (
                <div
                  key={goal.id}
                  onClick={() => onNavigate('/goals')}
                  className="p-3.5 rounded-2xl bg-sand-50 border border-slate-200/80 hover:border-royal transition-all cursor-pointer space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">{goal.title}</span>
                    <span className="font-extrabold text-royal">{percent}%</span>
                  </div>

                  <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-2 rounded-full bg-royal transition-all duration-700"
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                    <span>{formatINR(goal.currentAmount)} saved</span>
                    <span>Target: {formatINR(goal.targetAmount)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Net Worth Compounding Curve (6 cols) */}
        <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Net Worth Growth Trajectory</h3>
              <p className="text-xs text-slate-500">6-Month wealth compounding trend</p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
              Compounding Steady
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={netWorthTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorNetWorth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(val: any) => [formatINR(Number(val)), 'Net Worth']}
                  contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#0F4C3A"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorNetWorth)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
