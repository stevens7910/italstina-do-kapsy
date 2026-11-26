import { MessageSquareText, BookA, Lightbulb, Star, Layers } from 'lucide-react';
import { AppTab } from '../types/phrase';

interface BottomNavProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
  favoritesCount: number;
}

export function BottomNav({ activeTab, onChangeTab, favoritesCount }: BottomNavProps) {
  const tabs: { id: AppTab; label: string; icon: typeof MessageSquareText; badge?: number }[] = [
    { id: 'fraze', label: 'Fráze', icon: MessageSquareText },
    { id: 'slovicka', label: 'Slovíčka', icon: BookA },
    { id: 'tipy', label: 'Tipy', icon: Lightbulb },
    { id: 'oblibene', label: 'Taháky', icon: Star, badge: favoritesCount },
    { id: 'karticky', label: 'Kartičky', icon: Layers },
  ];

  return (
    <nav
      aria-label="Hlavní navigace"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200/80 bg-white/95 px-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 backdrop-blur-lg dark:border-slate-800/80 dark:bg-slate-950/95"
    >
      <div className="mx-auto grid max-w-xl grid-cols-5 gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`relative flex flex-col items-center justify-center gap-1 rounded-2xl py-2 text-[10px] font-extrabold transition-all active:scale-95 sm:text-[11px] ${
                isActive
                  ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/80 dark:text-teal-300'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <Icon
                  className={`h-5 w-5 transition-transform ${
                    isActive ? 'scale-110' : ''
                  } ${isActive && tab.id === 'oblibene' ? 'fill-amber-400 text-amber-500' : ''}`}
                />
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-black text-white shadow-xs">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
