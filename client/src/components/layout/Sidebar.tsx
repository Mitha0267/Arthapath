import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAI } from '../../context/AIContext';
import {
  LayoutDashboard,
  WalletCards,
  Target,
  PieChart,
  SlidersHorizontal,
  Compass,
  TrendingUp,
  GraduationCap,
  Sparkles,
  UserCheck,
  ShieldCheck,
  HelpCircle,
} from 'lucide-react';

interface SidebarProps {
  activeRoute: string;
  onNavigate: (route: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeRoute, onNavigate }) => {
  const { t } = useLanguage();
  const { openAIDrawer } = useAI();

  const navItems = [
    {
      id: '/dashboard',
      label: t('nav.dashboard', 'Dashboard'),
      icon: LayoutDashboard,
    },
    {
      id: '/budget',
      label: t('nav.budget', 'Budget & Spend'),
      icon: WalletCards,
    },
    {
      id: '/goals',
      label: t('nav.goals', 'My Goals'),
      icon: Target,
    },
    {
      id: '/portfolio',
      label: t('nav.portfolio', 'Consolidated Portfolio'),
      icon: PieChart,
    },
    {
      id: '/simulator',
      label: t('nav.simulator', 'What-If Simulator'),
      icon: SlidersHorizontal,
    },
    {
      id: '/explorer',
      label: 'Investment Explorer',
      icon: Compass,
    },
    {
      id: '/market',
      label: t('nav.insights', 'Market & Signal/Noise'),
      icon: TrendingUp,
    },
    {
      id: '/academy',
      label: t('nav.academy', 'Money Academy'),
      icon: GraduationCap,
    },
    {
      id: '/ai',
      label: t('nav.aiAssistant', 'Artha AI Assistant'),
      icon: Sparkles,
      highlight: true,
    },
    {
      id: '/profile',
      label: t('nav.settings', 'Profile & Risk Score'),
      icon: UserCheck,
    },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200/80 min-h-[calc(100vh-65px)] p-4 justify-between select-none">
      <div className="space-y-1">
        <div className="px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Financial Suite
          </p>
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-royal text-white shadow-sm'
                  : item.highlight
                  ? 'text-royal bg-emerald-50/80 hover:bg-emerald-100/80 font-bold border border-emerald-200/60'
                  : 'text-slate-700 hover:bg-sand-100 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive
                      ? 'text-amber-accent'
                      : item.highlight
                      ? 'text-royal'
                      : 'text-slate-500'
                  }`}
                />
                <span>{item.label}</span>
              </div>
              {item.highlight && !isActive && (
                <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-emerald-200 text-royal font-black">
                  AI
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Educational / AI Copilot Widget */}
      <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-sand-200 to-sand-300 border border-sand-300 text-slate-800">
          <div className="flex items-center gap-2 mb-1.5">
            <Sparkles className="w-4 h-4 text-royal" />
            <span className="text-xs font-bold text-royal">Need Quick Advice?</span>
          </div>
          <p className="text-[11px] text-slate-600 leading-snug">
            Ask Artha AI anything about your expenses, risk, or investments.
          </p>
          <button
            onClick={openAIDrawer}
            className="mt-2.5 w-full py-1.5 bg-royal hover:bg-royal-dark text-white rounded-lg text-xs font-semibold shadow-sm transition-colors flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-accent" />
            <span>Launch Copilot</span>
          </button>
        </div>

        {/* Safety Disclaimer */}
        <div className="flex items-center gap-2 px-2 text-[10px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
          <span>Non-custodial mock mode. No real bank credentials required.</span>
        </div>
      </div>
    </aside>
  );
};
