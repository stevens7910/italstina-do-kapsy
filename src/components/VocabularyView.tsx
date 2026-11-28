import { useState, useMemo } from 'react';
import {
  Search,
  X,
  Volume2,
  Hash,
  BookOpen,
  SearchX,
} from 'lucide-react';
import { VocabGroupId, VocabItem } from '../types/phrase';
import { VOCAB_GROUPS } from '../data/vocabulary';

interface VocabularyViewProps {
  items: VocabItem[];
  speakingId: string | null;
  onSpeak: (id: string, text: string) => void;
}

const GROUP_STYLE: Record<
  VocabGroupId,
  { dot: string; activeRing: string; playIcon: string }
> = {
  cislovky: {
    dot: 'bg-sky-500',
    activeRing: 'border-sky-500 ring-sky-200 dark:ring-sky-900/50',
    playIcon: 'bg-sky-100 text-sky-700 dark:bg-sky-950/80 dark:text-sky-300',
  },
  zakladni: {
    dot: 'bg-emerald-500',
    activeRing: 'border-emerald-500 ring-emerald-200 dark:ring-emerald-900/50',
    playIcon: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300',
  },
  slovesa: {
    dot: 'bg-violet-500',
    activeRing: 'border-violet-500 ring-violet-200 dark:ring-violet-900/50',
    playIcon: 'bg-violet-100 text-violet-700 dark:bg-violet-950/80 dark:text-violet-300',
  },
  pridavna: {
    dot: 'bg-pink-500',
    activeRing: 'border-pink-500 ring-pink-200 dark:ring-pink-900/50',
    playIcon: 'bg-pink-100 text-pink-700 dark:bg-pink-950/80 dark:text-pink-300',
  },
  cas: {
    dot: 'bg-indigo-500',
    activeRing: 'border-indigo-500 ring-indigo-200 dark:ring-indigo-900/50',
    playIcon: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300',
  },
  restaurace: {
    dot: 'bg-amber-500',
    activeRing: 'border-amber-500 ring-amber-200 dark:ring-amber-900/50',
    playIcon: 'bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300',
  },
  hory: {
    dot: 'bg-teal-600',
    activeRing: 'border-teal-600 ring-teal-200 dark:ring-teal-900/50',
    playIcon: 'bg-teal-100 text-teal-700 dark:bg-teal-950/80 dark:text-teal-300',
  },
  auto: {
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
  const [selectedGroup, setSelectedGroup] = useState<VocabGroupId | 'all' | 'words250'>('all');

  const numbersCount = useMemo(
    () => items.filter((i) => i.category === 'cislovky').length,
    [items]
  );
  const wordsCount = items.length - numbersCount;

  const filtered = useMemo(() => {
    const q = normalizeText(query.trim());
    return items.filter((item) => {
      if (selectedGroup === 'words250' && item.category === 'cislovky') return false;
      if (selectedGroup !== 'all' && selectedGroup !== 'words250' && item.category !== selectedGroup) {
        return false;
      }
      if (!q) return true;
      return normalizeText(`${item.cs} ${item.it} ${item.phonetic}`).includes(q);
    });
  }, [items, query, selectedGroup]);

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-600 p-4 text-white shadow-md sm:p-5 dark:from-teal-950 dark:via-teal-900 dark:to-emerald-950">
        <h2 className="text-xl font-black tracking-tight">
          Číslovky &amp; {wordsCount} nejpoužívanějších slovíček
        </h2>
        <p className="mt-0.5 text-xs font-medium text-teal-100">
          Klepnutím na libovolné slovíčko ihned uslyšíte italskou výslovnost (100% offline).
        </p>

        {/* Quick Jump Buttons */}
        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setSelectedGroup('cislovky')}
            className={`flex items-center justify-center gap-1.5 rounded-2xl py-2.5 text-xs font-black transition-all active:scale-95 ${
              selectedGroup === 'cislovky'
                ? 'bg-white text-teal-900 shadow-sm'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Hash className="h-4 w-4" />
            <span>Číslovky ({numbersCount})</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedGroup('words250')}
            className={`flex items-center justify-center gap-1.5 rounded-2xl py-2.5 text-xs font-black transition-all active:scale-95 ${
              selectedGroup === 'words250'
                ? 'bg-white text-teal-900 shadow-sm'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Slovíčka ({wordsCount})</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Hledat slovíčko (např. dvacet, zítra, sníh, nafta, účet…)"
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

      {/* Group Filter Pills */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
        <button
          type="button"
          onClick={() => setSelectedGroup('all')}
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
            selectedGroup === 'all'
              ? 'bg-slate-900 text-white shadow-xs dark:bg-white dark:text-slate-950'
              : 'bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
          }`}
        >
          Vše ({items.length})
        </button>

        {VOCAB_GROUPS.map((grp) => {
          const count = items.filter((i) => i.category === grp.id).length;
          const active = selectedGroup === grp.id;
          return (
            <button
              key={grp.id}
              type="button"
              onClick={() => setSelectedGroup(grp.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                active
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
              }`}
            >
              {grp.shortLabel} ({count})
            </button>
          );
        })}
      </div>

      {/* Results count */}
      <div className="px-1 text-xs font-bold text-slate-500 dark:text-slate-400">
        Zobrazeno <strong className="text-slate-800 dark:text-slate-200">{filtered.length}</strong>{' '}
        položek
      </div>

      {/* Vocabulary Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
          <SearchX className="mx-auto h-10 w-10 text-slate-400" />
          <h3 className="mt-3 text-base font-black text-slate-900 dark:text-white">
            Slovíčko nenalezeno
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Zkuste jiný výraz nebo přepněte filtr na Vše.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {filtered.map((item) => {
            const style = GROUP_STYLE[item.category];
            const isSpeaking = speakingId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSpeak(item.id, item.it)}
                aria-label={`Přehrát slovíčko ${item.it} (${item.cs})`}
                className={`group flex items-center justify-between gap-3 rounded-2xl border-2 bg-white p-3.5 text-left shadow-xs transition-all active:scale-[0.98] dark:bg-slate-900 ${
                  isSpeaking
                    ? `${style.activeRing} ring-4`
                    : 'border-slate-200/80 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`} />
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
                    isSpeaking ? 'bg-rose-500 text-white' : style.playIcon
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
