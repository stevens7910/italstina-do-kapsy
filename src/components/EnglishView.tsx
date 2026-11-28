import { useState, useMemo } from 'react';
import {
  Search,
  X,
  Volume2,
  Hash,
  BookOpen,
  SearchX,
  Languages,
} from 'lucide-react';
import { EnglishGroupId, EnglishItem } from '../types/phrase';
import { ENGLISH_GROUPS, ENGLISH_NUMBERS, ENGLISH_WORDS } from '../data/english';

interface EnglishViewProps {
  items: EnglishItem[];
  speakingId: string | null;
  onSpeakEnglish: (id: string, text: string) => void;
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function renderPhoneticWithStress(phonetic: string) {
  const parts = phonetic.split(/([A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽΘ]{2,})/g);
  return parts.map((part, i) =>
    /^[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽΘ]{2,}$/.test(part) ? (
      <span
        key={i}
        className="font-black text-indigo-950 underline decoration-indigo-400 decoration-2 underline-offset-2 dark:text-white"
      >
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export function EnglishView({ items, speakingId, onSpeakEnglish }: EnglishViewProps) {
  const [query, setQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<EnglishGroupId | 'all' | 'words250'>('all');

  const filtered = useMemo(() => {
    const q = normalizeText(query.trim());
    return items.filter((item) => {
      if (selectedGroup === 'words250' && item.group === 'cislovky') return false;
      if (selectedGroup !== 'all' && selectedGroup !== 'words250' && item.group !== selectedGroup) {
        return false;
      }
      if (!q) return true;
      return normalizeText(`${item.cs} ${item.en} ${item.phonetic}`).includes(q);
    });
  }, [items, query, selectedGroup]);

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-700 via-blue-700 to-sky-600 p-4 text-white shadow-md sm:p-5 dark:from-indigo-950 dark:via-blue-950 dark:to-slate-900">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-extrabold backdrop-blur-xs">
          <Languages className="h-3.5 w-3.5" />
          <span>Základní angličtina · EN</span>
        </div>
        <h2 className="mt-1.5 text-xl font-black tracking-tight">
          Číslovky &amp; 250 nejpoužívanějších slovíček
        </h2>
        <p className="mt-0.5 text-xs font-medium text-blue-100">
          Když italština nestačí – klepnutím na slovíčko uslyšíte anglickou výslovnost.
        </p>

        {/* Quick 2-tab jump: Číslovky vs 250 slovíček */}
        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setSelectedGroup('cislovky')}
            className={`flex items-center justify-center gap-1.5 rounded-2xl py-2.5 text-xs font-black transition-all active:scale-95 ${
              selectedGroup === 'cislovky'
                ? 'bg-white text-indigo-900 shadow-sm'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Hash className="h-4 w-4" />
            <span>Číslovky ({ENGLISH_NUMBERS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedGroup('words250')}
            className={`flex items-center justify-center gap-1.5 rounded-2xl py-2.5 text-xs font-black transition-all active:scale-95 ${
              selectedGroup === 'words250'
                ? 'bg-white text-indigo-900 shadow-sm'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>250 slovíček ({ENGLISH_WORDS.length})</span>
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
          placeholder="Hledat anglicky nebo česky (např. twenty, water, pomoc…)"
          aria-label="Hledat anglické slovíčko"
          className="w-full rounded-2xl border-2 border-slate-200 bg-white py-3 pl-11 pr-10 text-sm font-semibold text-slate-900 shadow-xs transition-all placeholder:font-medium placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400"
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

        {ENGLISH_GROUPS.map((grp) => {
          const count = items.filter((i) => i.group === grp.id).length;
          const active = selectedGroup === grp.id;
          return (
            <button
              key={grp.id}
              type="button"
              onClick={() => setSelectedGroup(grp.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                active
                  ? 'bg-indigo-600 text-white shadow-xs'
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

      {/* Grid of Words */}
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
            const isSpeaking = speakingId === item.id;
            const isNumber = item.group === 'cislovky';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSpeakEnglish(item.id, item.en)}
                aria-label={`Přehrát anglicky ${item.en} (${item.cs})`}
                className={`group flex items-center justify-between gap-3 rounded-2xl border-2 bg-white p-3.5 text-left shadow-xs transition-all active:scale-[0.98] dark:bg-slate-900 ${
                  isSpeaking
                    ? 'border-indigo-500 ring-4 ring-indigo-200 dark:ring-indigo-900/50'
                    : 'border-slate-200/80 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        isNumber ? 'bg-sky-500' : 'bg-indigo-500'
                      }`}
                    />
                    <span className="truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {item.cs}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-base font-black text-slate-950 dark:text-white">
                    {item.en}
                  </div>
                  <div className="mt-1 inline-block rounded-lg bg-indigo-50/90 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
                    {renderPhoneticWithStress(item.phonetic)}
                  </div>
                </div>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                    isSpeaking
                      ? 'bg-rose-500 text-white'
                      : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300'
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
