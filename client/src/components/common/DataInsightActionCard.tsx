import React from 'react';
import { Sparkles, ArrowRight, Info, AlertTriangle, CheckCircle2 } from 'lucide-react';

export interface DataInsightActionProps {
  title?: string;
  dataText: string;
  explanationText: string;
  insightText: string;
  actionText: string;
  actionButtonLabel?: string;
  onActionClick?: () => void;
  variant?: 'emerald' | 'amber' | 'blue' | 'rose';
  className?: string;
}

export const DataInsightActionCard: React.FC<DataInsightActionProps> = ({
  title = "ArthaWise Intelligence",
  dataText,
  explanationText,
  insightText,
  actionText,
  actionButtonLabel,
  onActionClick,
  variant = 'emerald',
  className = '',
}) => {
  const styles = {
    emerald: {
      bg: 'bg-emerald-50/70 border-emerald-200/80',
      badgeBg: 'bg-emerald-100 text-emerald-800',
      borderAccent: 'border-l-emerald-600',
      btn: 'bg-royal hover:bg-royal-dark text-white',
    },
    amber: {
      bg: 'bg-amber-50/70 border-amber-200/80',
      badgeBg: 'bg-amber-100 text-amber-900',
      borderAccent: 'border-l-amber-500',
      btn: 'bg-amber-600 hover:bg-amber-700 text-white',
    },
    blue: {
      bg: 'bg-blue-50/70 border-blue-200/80',
      badgeBg: 'bg-blue-100 text-blue-800',
      borderAccent: 'border-l-blue-600',
      btn: 'bg-blue-600 hover:bg-blue-700 text-white',
    },
    rose: {
      bg: 'bg-rose-50/70 border-rose-200/80',
      badgeBg: 'bg-rose-100 text-rose-800',
      borderAccent: 'border-l-rose-600',
      btn: 'bg-rose-600 hover:bg-rose-700 text-white',
    },
  }[variant];

  return (
    <div
      className={`rounded-2xl border ${styles.bg} border-l-4 ${styles.borderAccent} p-5 shadow-sm transition-all hover:shadow-md ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-royal" />
          <span className="text-xs font-semibold uppercase tracking-wider text-royal">
            {title}
          </span>
        </div>
        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/80 text-slate-600 border border-slate-200">
          Data → Explanation → Insight → Action
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-sm">
        {/* DATA */}
        <div className="bg-white/90 p-3 rounded-xl border border-slate-200/60 flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase text-slate-500 tracking-wide">
            1. Data
          </span>
          <p className="font-semibold text-slate-900 mt-1 text-sm leading-snug">{dataText}</p>
        </div>

        {/* EXPLANATION */}
        <div className="bg-white/90 p-3 rounded-xl border border-slate-200/60 flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase text-slate-500 tracking-wide">
            2. Explanation
          </span>
          <p className="text-slate-700 mt-1 text-xs leading-relaxed">{explanationText}</p>
        </div>

        {/* INSIGHT */}
        <div className="bg-white/90 p-3 rounded-xl border border-slate-200/60 flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase text-amber-700 tracking-wide">
            3. Insight
          </span>
          <p className="text-slate-800 mt-1 text-xs leading-relaxed font-medium">{insightText}</p>
        </div>

        {/* ACTION */}
        <div className="bg-white/90 p-3 rounded-xl border border-slate-200/60 flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase text-emerald-700 tracking-wide">
            4. Recommended Action
          </span>
          <p className="text-slate-900 mt-1 text-xs leading-relaxed font-medium">{actionText}</p>
          {actionButtonLabel && (
            <button
              onClick={onActionClick}
              className={`mt-2 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${styles.btn}`}
            >
              <span>{actionButtonLabel}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
