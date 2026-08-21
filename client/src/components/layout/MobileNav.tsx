import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAI } from '../../context/AIContext';
import {
  LayoutDashboard,
  WalletCards,
  Target,
  PieChart,
  Sparkles,
} from 'lucide-react';

interface MobileNavProps {
  activeRoute: string;
  onNavigate: (route: string) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeRoute, onNavigate }) => {
  const { t } = useLanguage();
  const { openAIDrawer } = useAI();

  const items = [
    { id: '/dashboard', label: t('nav.dashboard', 'Home'), icon: LayoutDashboard },
    { id: '/budget', label: t('nav.budget', 'Budget'), icon: WalletCards },
    { id: '/goals', label: t('nav.goals', 'Goals'), icon: Target },
    { id: '/portfolio', label: t('nav.portfolio', 'Portfolio'), icon: PieChart },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 flex items-center justify-around shadow-lg">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeRoute === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
              isActive ? 'text-royal font-bold scale-105' : 'text-slate-500 font-medium'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'text-royal' : 'text-slate-400'}`} />
            <span className="text-[10px]">{item.label}</span>
          </button>
        );
      })}

      {/* Artha AI trigger */}
      <button
        onClick={openAIDrawer}
        className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-royal font-bold"
      >
        <div className="w-7 h-7 rounded-full bg-royal text-white flex items-center justify-center shadow-sm">
          <Sparkles className="w-4 h-4 text-amber-accent" />
        </div>
        <span className="text-[10px]">Artha AI</span>
      </button>
    </nav>
  );
};
