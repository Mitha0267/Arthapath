import React, { useState } from 'react';
import { useFinancial } from '../context/FinancialContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  PieChart as PieIcon,
  Plus,
  Trash2,
  TrendingUp,
  Building,
  Coins,
  Landmark,
  Compass,
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { AssetClass, InvestmentHolding } from '../types';
import { formatINR } from '../utils/formatters';
import { DataInsightActionCard } from '../components/common/DataInsightActionCard';

interface PortfolioPageProps {
  onNavigate: (route: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate }) => {
  const { holdings, portfolioSummary, addHolding, deleteHolding } = useFinancial();
  const { currentUser } = useAuth();
  const { t } = useLanguage();

  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // New Holding State
  const [newHolding, setNewHolding] = useState<Omit<InvestmentHolding, 'id' | 'returnsPercentage'>>({
    name: '',
    symbol: '',
    assetClass: 'Mutual Funds',
    platform: 'Platform A (Zerodha-mock)',
    investedAmount: 15000,
    currentValue: 16800,
    riskRating: 'Medium',
    sipActive: true,
    monthlySIPAmount: 1500,
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHolding.name.trim() || newHolding.investedAmount <= 0) return;
    addHolding(newHolding);
    setShowAddModal(false);
    setNewHolding({
      name: '',
      symbol: '',
      assetClass: 'Mutual Funds',
      platform: 'Platform A (Zerodha-mock)',
      investedAmount: 15000,
      currentValue: 16800,
      riskRating: 'Medium',
      sipActive: true,
      monthlySIPAmount: 1500,
    });
  };

  const platforms = ['All', ...Array.from(new Set(holdings.map((h) => h.platform)))];

  const filteredHoldings =
    selectedPlatform === 'All'
      ? holdings
      : holdings.filter((h) => h.platform === selectedPlatform);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-soft">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <PieIcon className="w-6 h-6 text-royal" />
            <h1 className="text-2xl font-black text-slate-900">
              {t('portfolio.title', 'Consolidated Investment Portfolio')}
            </h1>
          </div>
          <p className="text-xs text-slate-500">
            {t(
              'portfolio.subtitle',
              'Track all your investments across Zerodha, Groww, Banks, Gold & PPF in one unified view.'
            )}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onNavigate('/explorer')}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-sand-100 text-xs font-bold text-slate-700 transition-colors"
          >
            <Compass className="w-4 h-4 text-royal" />
            <span>Investment Explorer</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-royal hover:bg-royal-dark text-white text-xs font-bold shadow-card transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>{t('portfolio.consolidateBtn', 'Add Investment / Platform')}</span>
          </button>
        </div>
      </div>

      {/* Portfolio Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase">Total Current Value</span>
          <p className="text-2xl font-black text-slate-900">
            {formatINR(portfolioSummary.totalCurrent)}
          </p>
          <span className="text-[11px] text-slate-400">Across all consolidated platforms</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase">Total Amount Invested</span>
          <p className="text-2xl font-black text-slate-700">
            {formatINR(portfolioSummary.totalInvested)}
          </p>
          <span className="text-[11px] text-slate-400">Original purchase cost</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase">Unrealized Wealth Gain</span>
          <p className="text-2xl font-black text-emerald-700">
            +{formatINR(portfolioSummary.totalGain)}
          </p>
          <span className="text-[11px] font-bold text-emerald-600">
            +{portfolioSummary.gainPercentage.toFixed(1)}% All-time returns
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase">Risk Profile Alignment</span>
          <p className="text-2xl font-black text-royal">{currentUser?.riskCategory}</p>
          <span className="text-[11px] text-slate-500">
            {holdings.length} Active Holdings
          </span>
        </div>
      </div>

      {/* Asset Allocation & Platform Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Asset Allocation Donut (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Consolidated Asset Allocation</h3>
              <p className="text-xs text-slate-500">Distribution across asset classes</p>
            </div>
            <span className="text-xs font-bold text-royal bg-emerald-50 px-2.5 py-1 rounded-full">
              Multi-Asset Diversified
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-6 h-52 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={portfolioSummary.allocation}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="amount"
                  >
                    {portfolioSummary.allocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: any) => [formatINR(Number(val)), 'Current Value']}
                    contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="sm:col-span-6 space-y-2">
              {portfolioSummary.allocation.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-slate-800">{item.assetClass}</span>
                    </div>
                    <span className="text-slate-900 font-bold">
                      {item.percentage}% ({formatINR(item.amount, true)})
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-1.5 rounded-full"
                      style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Platform Breakdown (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Building className="w-5 h-5 text-royal" />
              <h3 className="font-bold text-slate-900 text-base">
                {t('portfolio.platforms', 'Holdings by Platform')}
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Consolidated brokerages and bank deposits
            </p>
          </div>

          <div className="space-y-2.5">
            {portfolioSummary.platformBreakdown.map((plat, idx) => (
              <div
                key={idx}
                className="p-3 rounded-2xl bg-sand-50 border border-slate-200/80 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900">{plat.platform}</p>
                  <p className="text-[10px] text-slate-500">{plat.percentage}% of total wealth</p>
                </div>
                <span className="font-black text-royal text-sm">{formatINR(plat.amount)}</span>
              </div>
            ))}
          </div>

          <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-slate-700">
            <span className="font-bold text-royal">Consolidation Benefit: </span>
            You can rebalance and monitor risk without logging into 4 different apps separately.
          </div>
        </div>
      </div>

      {/* DATA -> EXPLANATION -> INSIGHT -> ACTION Banner */}
      <DataInsightActionCard
        title="Portfolio Health & Concentration Analysis"
        dataText={`Equity & Mutual Funds: ${((portfolioSummary.allocation.find((a) => a.assetClass === 'Mutual Funds')?.percentage || 0) + (portfolioSummary.allocation.find((a) => a.assetClass === 'Equity')?.percentage || 0)).toFixed(0)}% • Debt/FDs: ${portfolioSummary.allocation.find((a) => a.assetClass === 'Debt & FDs')?.percentage || 0}% • Gold: ${portfolioSummary.allocation.find((a) => a.assetClass === 'Gold')?.percentage || 0}%`}
        explanationText={`Your calculated risk profile is ${currentUser?.riskCategory}. Your asset allocation matches the recommended growth model.`}
        insightText="You have healthy exposure across broad-market index funds and sovereign gold, protecting against single-sector drawdowns."
        actionText="Continue existing monthly SIPs and review allocation after 6 months."
      />

      {/* Holdings List with Platform Filtering */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Consolidated Holdings Ledger</h3>
            <p className="text-xs text-slate-500">All instruments across consolidated platforms</p>
          </div>

          {/* Platform Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {platforms.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedPlatform(p)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedPlatform === p
                    ? 'bg-royal text-white shadow-sm'
                    : 'bg-sand-100 hover:bg-sand-200 text-slate-700 border border-slate-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Holdings Table */}
        <div className="divide-y divide-slate-100">
          {filteredHoldings.map((h) => (
            <div
              key={h.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-sand-50/80 px-2 rounded-xl transition-colors text-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-royal flex items-center justify-center font-bold text-xs flex-shrink-0">
                  {h.assetClass === 'Gold' ? (
                    <Coins className="w-5 h-5 text-amber-600" />
                  ) : h.assetClass === 'PPF & NPS' ? (
                    <Landmark className="w-5 h-5 text-purple-600" />
                  ) : (
                    <TrendingUp className="w-5 h-5 text-royal" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-slate-900 truncate text-sm">{h.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {h.platform} • <span className="font-semibold text-slate-700">{h.assetClass}</span>
                    {h.sipActive && (
                      <span className="ml-2 text-emerald-700 font-bold">
                        • SIP: {formatINR(h.monthlySIPAmount || 0)}/mo
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6">
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block font-semibold">Invested</span>
                  <span className="font-semibold text-slate-700">{formatINR(h.investedAmount)}</span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block font-semibold">Current Value</span>
                  <span className="font-black text-slate-900 text-sm">{formatINR(h.currentValue)}</span>
                </div>

                <div className="text-right min-w-[70px]">
                  <span className="text-[10px] text-slate-400 block font-semibold">Returns</span>
                  <span
                    className={`font-black text-xs ${
                      h.returnsPercentage >= 0 ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {h.returnsPercentage >= 0 ? '+' : ''}
                    {h.returnsPercentage.toFixed(1)}%
                  </span>
                </div>

                <button
                  onClick={() => deleteHolding(h.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                  title="Remove Holding"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Investment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <h3 className="font-black text-slate-900 text-lg">Consolidate New Investment</h3>

            <form onSubmit={handleAddSubmit} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Instrument / Scheme Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. HDFC Top 100 Fund, Tata Motors, SGB 2026"
                  value={newHolding.name}
                  onChange={(e) => setNewHolding({ ...newHolding, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Asset Class</label>
                  <select
                    value={newHolding.assetClass}
                    onChange={(e) => setNewHolding({ ...newHolding, assetClass: e.target.value as AssetClass })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs"
                  >
                    <option value="Mutual Funds">Mutual Funds</option>
                    <option value="Equity">Direct Stocks (Equity)</option>
                    <option value="Debt & FDs">Debt & Bank FDs</option>
                    <option value="Gold">Gold / SGB / ETF</option>
                    <option value="PPF & NPS">PPF & NPS</option>
                    <option value="Cash & Bank">Cash & Bank Balance</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Platform Source</label>
                  <select
                    value={newHolding.platform}
                    onChange={(e) => setNewHolding({ ...newHolding, platform: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs"
                  >
                    <option value="Platform A (Zerodha-mock)">Platform A (Zerodha-mock)</option>
                    <option value="Platform B (Groww-mock)">Platform B (Groww-mock)</option>
                    <option value="SBI Bank">State Bank of India</option>
                    <option value="HDFC Bank">HDFC Bank</option>
                    <option value="Post Office / PPF">Post Office / PPF</option>
                    <option value="Other App">Other Broker / Bank</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Amount Invested (₹)</label>
                  <input
                    type="number"
                    min={100}
                    step={500}
                    required
                    value={newHolding.investedAmount}
                    onChange={(e) =>
                      setNewHolding({ ...newHolding, investedAmount: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Current Value (₹)</label>
                  <input
                    type="number"
                    min={100}
                    step={500}
                    required
                    value={newHolding.currentValue}
                    onChange={(e) =>
                      setNewHolding({ ...newHolding, currentValue: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-royal bg-sand-50 text-slate-900 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-royal hover:bg-royal-dark text-white font-bold shadow-sm"
                >
                  Add to Portfolio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
