import { useState, useMemo } from 'react';
import {
  Search,
  X,
  Volume2,
  UtensilsCrossed,
  MountainSnow,
  Car,
  LayoutGrid,
  SearchX,
} from 'lucide-react';
import { CategoryId, VocabItem } from '../types/phrase';
import { CATEGORIES } from '../data/phrases';

interface VocabularyViewProps {
  items: VocabItem[];
  speakingId: string | null;
  onSpeak: (id: string, text: string) => void;
}

const CATEGORY_META = {
  restaurace: {
    icon: UtensilsCrossed,
    dot: 'bg-amber-500',
    activeRing: 'border-amber-500 ring-amber-200 dark:ring-amber-900/50',
    playIcon: 'bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300',
  },
  hory: {
    icon: MountainSnow,
    dot: 'bg-teal-600',
    activeRing: 'border-teal-600 ring-teal-200 dark:ring-teal-900/50',
    playIcon: 'bg-teal-100 text-teal-700 dark:bg-teal-950/80 dark:text-teal-300',
  },
  auto: {
    icon: Car,
    dot: 'bg-blue-600',
    activeRing: 'border-blue-600 ring-blue-200 dark:ring-blue-900/50',
    playIcon: 'bg-blue-100 text-blue-700 dark:bg-blue-950/80 dark:text-blue-300',
  },
};

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function renderPhoneticWithStress(phonetic: string) {
  const parts = phonetic.split(/([A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]{2,})/g);
  return parts.map((part, i) =>
    /^[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]{2,}$/.test(part) ? (
      <span
        key={i}
        className="font-black text-teal-950 underline decoration-teal-400 decoration-2 underline-offset-2 dark:text-white"
      >
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export function VocabularyView({ items, speakingId, onSpeak }: VocabularyViewProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');

  const filtered = useMemo(() => {
    const q = normalizeText(query.trim());
    return items.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return normalizeText(`${item.cs} ${item.it} ${item.phonetic}`).includes(q);
    });
  }, [items, query, selectedCategory]);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black tracking-tight text-slate-950 dark:text-white">
          Nejpoužívanější slovíčka ({items.length})
        </h2>
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Klepnutím na libovolné slovíčko ihned uslyšíte italskou výslovnost (100% offline).
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Hledat slovíčko (např. sníh, nafta, účet, klíč…)"
          aria-label="Hledat slovíčko"
          className="w-full rounded-2xl border-2 border-slate-200 bg-white py-3 pl-11 pr-10 text-sm font-semibold text-slate-900 shadow-xs transition-all placeholder:font-medium placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-teal-400"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Vymazat hledání"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category Filter Pills */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-extrabold transition-all ${
            selectedCategory === 'all'
              ? 'bg-slate-900 text-white shadow-xs dark:bg-white dark:text-slate-950'
              : 'border-2 border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <span>Vše ({items.length})</span>
        </button>

        {CATEGORIES.map((cat) => {
          const Icon = CATEGORY_META[cat.id].icon;
          const count = items.filter((i) => i.category === cat.id).length;
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-extrabold transition-all ${
                active
                  ? `${cat.accentBg} text-white shadow-xs`
                  : 'border-2 border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>
                {cat.shortLabel} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Vocabulary Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
          <SearchX className="mx-auto h-10 w-10 text-slate-400" />
          <h3 className="mt-3 text-base font-black text-slate-900 dark:text-white">
            Slovíčko nenalezeno
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Zkuste jiný výraz nebo přepněte kategorii na Vše.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {filtered.map((item) => {
            const meta = CATEGORY_META[item.category];
            const isSpeaking = speakingId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSpeak(item.id, item.it)}
                aria-label={`Přehrát slovíčko ${item.it} (${item.cs})`}
                className={`group flex items-center justify-between gap-3 rounded-2xl border-2 bg-white p-3.5 text-left shadow-xs transition-all active:scale-[0.98] dark:bg-slate-900 ${
                  isSpeaking
                    ? `${meta.activeRing} ring-4`
                    : 'border-slate-200/80 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${meta.dot}`} />
                    <span className="truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {item.cs}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-base font-black text-slate-950 dark:text-white">
                    {item.it}
                  </div>
                  <div className="mt-1 inline-block rounded-lg bg-teal-50/90 px-2 py-0.5 font-mono text-xs font-semibold text-teal-800 dark:bg-teal-950/60 dark:text-teal-200">
                    {renderPhoneticWithStress(item.phonetic)}
                  </div>
                </div>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                    isSpeaking ? 'bg-rose-500 text-white' : meta.playIcon
                  }`}
                >
                  {isSpeaking ? (
                    <span className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
                      <span className="animate-soundbar-1 h-full w-1 rounded-full bg-white" />
                      <span className="animate-soundbar-2 h-full w-1 rounded-full bg-white" />
                      <span className="animate-soundbar-3 h-full w-1 rounded-full bg-white" />
                    </span>
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
