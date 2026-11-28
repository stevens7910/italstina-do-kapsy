import { Search, X, MessagesSquare, UtensilsCrossed, MountainSnow, Car } from 'lucide-react';
import { CategoryId } from '../types/phrase';
import { CATEGORIES, PHRASES } from '../data/phrases';

interface SearchAndFiltersProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
  subcategories: string[];
  selectedSubcategory: string;
  onSelectSubcategory: (sub: string) => void;
  totalCount: number;
  knownIds: string[];
}

const CATEGORY_CARDS = {
  zaklady: {
    icon: MessagesSquare,
    iconBg: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300',
    activeBorder: 'border-emerald-500 bg-emerald-50/70 dark:border-emerald-500 dark:bg-emerald-950/40',
    barFill: 'bg-emerald-500',
  },
  restaurace: {
    icon: UtensilsCrossed,
    iconBg: 'bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300',
    activeBorder: 'border-amber-500 bg-amber-50/70 dark:border-amber-500 dark:bg-amber-950/40',
    barFill: 'bg-amber-500',
  },
  hory: {
    icon: MountainSnow,
    iconBg: 'bg-teal-100 text-teal-700 dark:bg-teal-950/80 dark:text-teal-300',
    activeBorder: 'border-teal-600 bg-teal-50/70 dark:border-teal-500 dark:bg-teal-950/40',
    barFill: 'bg-teal-600',
  },
  auto: {
    icon: Car,
    iconBg: 'bg-blue-100 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300',
    activeBorder: 'border-blue-600 bg-blue-50/70 dark:border-blue-500 dark:bg-blue-950/40',
    barFill: 'bg-blue-600',
  },
};

export function SearchAndFilters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  subcategories,
  selectedSubcategory,
  onSelectSubcategory,
  totalCount,
  knownIds,
}: SearchAndFiltersProps) {
  const knownSet = new Set(knownIds);

  return (
    <div className="space-y-3.5">
      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Hledat česky nebo italsky (účet, coperto, ZTL…)"
          aria-label="Hledat fráze"
          className="w-full rounded-2xl border-2 border-slate-200 bg-white py-3.5 pl-11 pr-10 text-sm font-semibold text-slate-900 shadow-xs transition-all placeholder:font-medium placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-teal-400"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Vymazat hledání"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Interactive Category Course Tiles */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {CATEGORIES.map((cat) => {
          const style = CATEGORY_CARDS[cat.id];
          const Icon = style.icon;
          const active = selectedCategory === cat.id;
          const catPhrases = PHRASES.filter((p) => p.category === cat.id);
          const masteredCount = catPhrases.filter((p) => knownSet.has(p.id)).length;
          const pct = Math.round((masteredCount / catPhrases.length) * 100);

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(active ? 'all' : cat.id)}
              aria-pressed={active}
              className={`flex flex-col items-start rounded-3xl border-2 p-3 text-left transition-all active:scale-[0.97] ${
                active
                  ? `${style.activeBorder} shadow-sm`
                  : 'border-slate-200/80 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
              }`}
            >
              <div className={`flex h-9 w-9 items-center justify-center rounded-2xl ${style.iconBg}`}>
                <Icon className="h-5 w-5" />
              </div>

              <span className="mt-2.5 text-xs font-black text-slate-900 sm:text-sm dark:text-white">
                {cat.shortLabel}
              </span>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {masteredCount}/{catPhrases.length} umím
              </span>

              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${style.barFill}`}
                  style={{ width: `${Math.max(pct, masteredCount > 0 ? 8 : 0)}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Subcategory Pill Chips */}
      {subcategories.length > 1 && (
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => onSelectSubcategory('all')}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
              selectedSubcategory === 'all'
                ? 'bg-slate-900 text-white shadow-xs dark:bg-white dark:text-slate-950'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
            }`}
          >
            Vše
          </button>
          {subcategories.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => onSelectSubcategory(sub)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                selectedSubcategory === sub
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      {/* Results Header */}
      <div className="flex items-center justify-between px-1 text-xs font-bold text-slate-500 dark:text-slate-400">
        <span>
          {selectedCategory === 'all' ? 'Všechny okruhy' : CATEGORIES.find((c) => c.id === selectedCategory)?.label}
          {' · '}
          <strong className="text-slate-800 dark:text-slate-200">{totalCount}</strong>{' '}
          {totalCount === 1 ? 'fráze' : totalCount >= 2 && totalCount <= 4 ? 'fráze' : 'frází'}
        </span>
        {selectedCategory !== 'all' && (
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className="text-teal-700 hover:underline dark:text-teal-400"
          >
            Zobrazit vše
          </button>
        )}
      </div>
    </div>
  );
}
