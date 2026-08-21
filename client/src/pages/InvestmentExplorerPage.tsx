import React, { useState } from 'react';
import { INVESTMENT_INSTRUMENTS } from '../data/investmentInstruments';
import { InvestmentInstrument } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useAI } from '../context/AIContext';
import {
  Compass,
  Sparkles,
} from 'lucide-react';
import { DataInsightActionCard } from '../components/common/DataInsightActionCard';

interface InvestmentExplorerPageProps {
  onNavigate: (route: string) => void;
}

export const InvestmentExplorerPage: React.FC<InvestmentExplorerPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { askQuestionWithContext } = useAI();

  const [selectedInstrument, setSelectedInstrument] = useState<InvestmentInstrument | null>(null);
  const [explainLikeNew, setExplainLikeNew] = useState<boolean>(false);

  const getRiskBadge = (level: string) => {
    switch (level) {
      case 'Very Low':
        return 'bg-blue-100 text-blue-800';
      case 'Low':
        return 'bg-emerald-100 text-emerald-800';
      case 'Moderate':
        return 'bg-amber-100 text-amber-900';
      case 'High':
      case 'Very High':
        return 'bg-rose-100 text-rose-800';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-soft">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Compass className="w-6 h-6 text-royal" />
            <h1 className="text-2xl font-black text-slate-900">Investment Explorer</h1>
          </div>
          <p className="text-xs text-slate-500">
            Learn and compare every Indian investment vehicle before committing your money.
          </p>
        </div>

        {/* "Explain Like I'm New" toggle */}
        <button
          onClick={() => setExplainLikeNew(!explainLikeNew)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all border ${
            explainLikeNew
              ? 'bg-amber-100 text-amber-900 border-amber-300 ring-2 ring-amber-400/30'
              : 'bg-sand-100 hover:bg-sand-200 text-slate-700 border-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>{explainLikeNew ? '✓ "Explain Like I\'m New" Mode Active' : 'Explain Like I\'m New (Student Mode)'}</span>
        </button>
      </div>

      {/* Instruments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {INVESTMENT_INSTRUMENTS.map((inst) => (
          <div
            key={inst.id}
            className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400">
                    {inst.category}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base mt-0.5 leading-snug">
                    {inst.name}
                  </h3>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${getRiskBadge(inst.riskLevel)}`}>
                  {inst.riskLevel} Risk
                </span>
              </div>

              {/* Simplified or Standard description */}
              <div className="p-3 rounded-2xl bg-sand-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                {explainLikeNew ? (
                  <p className="font-medium text-slate-800">
                    💡 <strong>Simple Analogy:</strong> {inst.whatItIs}
                  </p>
                ) : (
                  <p>{inst.whatItIs}</p>
                )}
              </div>

              {/* Key Specs */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded-xl bg-sand-50">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">
                    Expected Returns
                  </span>
                  <span className="font-bold text-royal">{inst.expectedReturnsRange}</span>
                </div>
                <div className="p-2 rounded-xl bg-sand-50">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">
                    Ideal Horizon
                  </span>
                  <span className="font-bold text-slate-800">{inst.typicalHorizon}</span>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Best Suited For</span>
                <p className="text-slate-600 leading-snug">{inst.bestSuitedFor}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => setSelectedInstrument(inst)}
                className="text-xs font-bold text-royal hover:underline"
              >
                Deep Dive Specs →
              </button>

              <button
                onClick={() =>
                  askQuestionWithContext(`Explain how ${inst.name} works and whether it fits my profile.`)
                }
                className="flex items-center gap-1 text-xs font-bold text-amber-700 hover:text-amber-800 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-xl border border-amber-200 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask AI</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DATA -> EXPLANATION -> INSIGHT -> ACTION Banner */}
      <DataInsightActionCard
        title="Asset Discovery Philosophy"
        dataText="Nifty 50 Index Funds provide ~12–14% historical CAGR with low expense ratios (<0.15%)."
        explanationText="Broad-market passive index funds outperform 80%+ of active fund managers over 10-year horizons."
        insightText="For beginners and students, a single low-cost Nifty 50 Index SIP delivers the highest risk-adjusted compounding."
        actionText="Consider adding a Nifty 50 Index Fund holding to your portfolio."
        actionButtonLabel="Add to Portfolio"
        onActionClick={() => onNavigate('/portfolio')}
      />

      {/* Instrument Deep Dive Modal */}
      {selectedInstrument && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase text-slate-400">
                  {selectedInstrument.category}
                </span>
                <h3 className="font-black text-slate-900 text-xl">{selectedInstrument.name}</h3>
              </div>
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full ${getRiskBadge(
                  selectedInstrument.riskLevel
                )}`}
              >
                {selectedInstrument.riskLevel} Risk
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-sand-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="font-bold text-slate-900 block">How Returns are Generated:</span>
                <p className="text-slate-600 leading-relaxed">{selectedInstrument.howReturnsWork}</p>
              </div>

              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-1">
                <span className="font-bold text-emerald-900 block">Taxation Rules (India):</span>
                <p className="text-slate-700 leading-relaxed">{selectedInstrument.taxImplications}</p>
              </div>

              <div className="p-3 bg-rose-50 rounded-2xl border border-rose-200 space-y-1">
                <span className="font-bold text-rose-900 block">Primary Risks to Watch:</span>
                <ul className="list-disc list-inside text-rose-800 space-y-0.5">
                  {selectedInstrument.mainRisks.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-between items-center p-2.5 bg-sand-100 rounded-xl">
                <span className="text-slate-500 font-bold">Minimum Investment:</span>
                <span className="font-black text-slate-900">{selectedInstrument.minInvestment}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setSelectedInstrument(null)}
                className="px-4 py-2 rounded-xl bg-royal text-white font-bold text-xs"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
