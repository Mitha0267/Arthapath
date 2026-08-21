import React from 'react';
import { SIMULATED_MARKET_INDICES, SIGNAL_VS_NOISE_NEWS } from '../data/marketData';
import { useLanguage } from '../context/LanguageContext';
import { useAI } from '../context/AIContext';
import {
  TrendingUp,
  TrendingDown,
  Sparkles,
  Radio,
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line } from 'recharts';
import { DataInsightActionCard } from '../components/common/DataInsightActionCard';

interface MarketInsightsPageProps {
  onNavigate: (route: string) => void;
}

export const MarketInsightsPage: React.FC<MarketInsightsPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { askQuestionWithContext } = useAI();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-soft">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Radio className="w-6 h-6 text-royal animate-pulse" />
            <h1 className="text-2xl font-black text-slate-900">
              {t('market.title', 'Market Trends & Signal vs Noise')}
            </h1>
          </div>
          <p className="text-xs text-slate-500">
            Simulated Indian market indicators and AI-powered financial noise filters to combat FOMO and hype.
          </p>
        </div>

        <span className="text-xs font-bold text-slate-600 bg-sand-100 px-3 py-1.5 rounded-full border border-slate-200 self-start sm:self-auto">
          Simulated / Demo Data
        </span>
      </div>

      {/* Major Indian Indices Cards */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide">
          {t('market.indices', 'Major Indian Indices (Simulated)')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {SIMULATED_MARKET_INDICES.map((idx) => (
            <div
              key={idx.symbol}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft space-y-2 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-900">{idx.symbol}</span>
                  <span
                    className={`text-[10px] font-extrabold flex items-center gap-0.5 ${
                      idx.isPositive ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {idx.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {idx.isPositive ? '+' : ''}
                    {idx.changePercent}%
                  </span>
                </div>
                <p className="text-lg font-black text-slate-900 mt-1">
                  {idx.currentValue.toLocaleString('en-IN')}
                </p>
              </div>

              {/* Sparkline chart */}
              <div className="h-10 w-full pt-1">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={idx.history}>
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke={idx.isPositive ? '#10B981' : '#EF4444'}
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* "Signal vs Noise" AI Financial News Verifier */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-black text-slate-900">
                {t('market.signalVsNoise', 'Signal vs Noise Verifier')}
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Artha AI evaluates financial headlines to separate actionable economic fundamentals from viral hype.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px]">
              ● Fundamental Signal
            </span>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px]">
              ● Short-term Noise
            </span>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px]">
              ● Hype Alert
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SIGNAL_VS_NOISE_NEWS.map((item) => {
            const isSignal = item.classification === 'Signal';
            const isHype = item.classification === 'Hype Warning';

            const badgeStyles = isSignal
              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
              : isHype
              ? 'bg-rose-100 text-rose-800 border-rose-300'
              : 'bg-amber-100 text-amber-900 border-amber-300';

            return (
              <div
                key={item.id}
                className="bg-white p-5 rounded-3xl border border-slate-200 shadow-soft space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border ${badgeStyles}`}>
                      {item.classification}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">{item.publishedAt}</span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm leading-snug">{item.title}</h3>
                  <p className="text-[11px] text-slate-500">Source: {item.source}</p>

                  <div className="p-3 bg-sand-50 rounded-2xl border border-slate-200 text-xs space-y-1.5">
                    <div>
                      <span className="font-bold text-slate-700 block text-[11px] uppercase">
                        AI Reasoning:
                      </span>
                      <p className="text-slate-600 leading-relaxed text-[11px]">
                        {item.classificationReason}
                      </p>
                    </div>

                    <div className="pt-1 border-t border-slate-200/60">
                      <span className="font-bold text-royal block text-[11px] uppercase">
                        Recommended Action:
                      </span>
                      <p className="text-slate-800 font-medium leading-relaxed text-[11px]">
                        {item.recommendedAction}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() =>
                    askQuestionWithContext(`Explain why this headline is classified as ${item.classification}: "${item.title}"`)
                  }
                  className="pt-2 text-xs font-bold text-royal hover:underline flex items-center gap-1 self-start"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask Artha AI for Deeper Analysis</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* DATA -> EXPLANATION -> INSIGHT -> ACTION Banner */}
      <DataInsightActionCard
        title="Disciplined Investor Mindset"
        dataText="Daily stock market fluctuations represent noise that distracts from long-term compounding."
        explanationText="Consistently reacting to breaking news leads to emotional buying at market peaks and selling at market dips."
        insightText="Automating SIPs on salary date completely immunizes your wealth plan against social media hype."
        actionText="Focus on your active financial goals rather than daily market commentary."
      />
    </div>
  );
};
