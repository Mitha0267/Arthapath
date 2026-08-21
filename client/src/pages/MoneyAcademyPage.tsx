import React, { useState } from 'react';
import { FINANCIAL_GLOSSARY } from '../data/glossaryData';
import { FinancialTerm } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useAI } from '../context/AIContext';
import {
  GraduationCap,
  Search,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { DataInsightActionCard } from '../components/common/DataInsightActionCard';

interface MoneyAcademyPageProps {
  onNavigate: (route: string) => void;
}

export const MoneyAcademyPage: React.FC<MoneyAcademyPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { askQuestionWithContext } = useAI();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTerm, setActiveTerm] = useState<FinancialTerm | null>(null);

  const categories = ['All', 'Investing', 'Personal Finance', 'Banking', 'Economics'];

  const filteredTerms = FINANCIAL_GLOSSARY.filter((item) => {
    const matchesSearch =
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortDefinition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.nativeTerm && item.nativeTerm.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-soft">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-royal" />
            <h1 className="text-2xl font-black text-slate-900">
              {t('academy.title', 'Money Academy & Glossary')}
            </h1>
          </div>
          <p className="text-xs text-slate-500">
            {t(
              'academy.subtitle',
              'Master financial literacy with plain-language Indian concepts, real examples, and AI explanations.'
            )}
          </p>
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-sand-50 w-full sm:w-80 shadow-2xs">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('academy.searchPlaceholder', 'Search terms (e.g. SIP, CAGR, NAV, PPF)...')}
            className="bg-transparent focus:outline-none text-xs text-slate-900 w-full placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-royal text-white shadow-sm'
                : 'bg-white hover:bg-sand-200 text-slate-700 border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Glossary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTerms.map((term) => (
          <div
            key={term.id}
            className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-soft hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400">
                    {term.category}
                  </span>
                  <h3 className="font-black text-slate-900 text-base mt-0.5 leading-snug">
                    {term.term}
                  </h3>
                  {term.nativeTerm && (
                    <p className="text-[11px] font-medium text-slate-500 mt-0.5">{term.nativeTerm}</p>
                  )}
                </div>
                <button
                  onClick={() =>
                    askQuestionWithContext(`Explain ${term.term} with an Indian real-life example.`)
                  }
                  className="p-1.5 text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-xl border border-amber-200 transition-colors"
                  title="Ask Artha AI"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {term.shortDefinition}
              </p>

              <div className="p-3 bg-sand-50 rounded-2xl border border-slate-200 text-xs space-y-1">
                <span className="text-[10px] font-bold text-royal uppercase">Real Life Example:</span>
                <p className="text-slate-600 text-[11px] leading-relaxed">{term.realLifeExample}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => setActiveTerm(term)}
                className="text-xs font-bold text-royal hover:underline flex items-center gap-1"
              >
                <span>Read Why It Matters & Mistakes</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DATA -> EXPLANATION -> INSIGHT -> ACTION Banner */}
      <DataInsightActionCard
        title="Financial Literacy Principle"
        dataText="Over 70% of first-time investors stop their SIP during standard 10% market corrections."
        explanationText="This happens because investors confuse short-term price volatility with permanent loss of money."
        insightText="Understanding Rupee Cost Averaging and Compounding transforms market corrections into high-value accumulation opportunities."
        actionText="Review the 'SIP' and 'Rupee Cost Averaging' glossary entries above."
      />

      {/* Full Term Details Modal */}
      {activeTerm && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase text-slate-400">{activeTerm.category}</span>
                <h3 className="font-black text-slate-900 text-2xl mt-0.5">{activeTerm.term}</h3>
                {activeTerm.nativeTerm && (
                  <p className="text-xs font-semibold text-slate-500">{activeTerm.nativeTerm}</p>
                )}
              </div>
              <button
                onClick={() => setActiveTerm(null)}
                className="text-slate-400 hover:text-slate-700 font-bold p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="p-3.5 bg-sand-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="font-bold text-slate-900 block text-xs">Detailed Explanation:</span>
                <p className="text-slate-700 leading-relaxed">{activeTerm.detailedExplanation}</p>
              </div>

              <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-1">
                <span className="font-bold text-emerald-900 block text-xs">
                  Real Life Indian Scenario:
                </span>
                <p className="text-slate-700 leading-relaxed">{activeTerm.realLifeExample}</p>
              </div>

              <div className="p-3.5 bg-blue-50 rounded-2xl border border-blue-200 space-y-1">
                <span className="font-bold text-blue-900 block text-xs">
                  Why It Matters to Your Wealth:
                </span>
                <p className="text-slate-700 leading-relaxed">{activeTerm.whyItMatters}</p>
              </div>

              <div className="p-3.5 bg-rose-50 rounded-2xl border border-rose-200 space-y-1">
                <span className="font-bold text-rose-900 block text-xs">
                  Common Mistakes to Avoid:
                </span>
                <p className="text-slate-800 leading-relaxed">{activeTerm.commonMistakes}</p>
              </div>

              {activeTerm.relatedTerms && (
                <div className="pt-2">
                  <span className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
                    Related Concepts:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeTerm.relatedTerms.map((rt, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-full bg-sand-200 text-slate-700 text-[11px] font-semibold"
                      >
                        {rt}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                onClick={() => {
                  askQuestionWithContext(`Tell me more about ${activeTerm.term} and its applications.`);
                  setActiveTerm(null);
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                <span>Ask Artha AI More</span>
              </button>

              <button
                onClick={() => setActiveTerm(null)}
                className="px-5 py-2 rounded-xl bg-royal text-white font-bold text-xs shadow-sm"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
