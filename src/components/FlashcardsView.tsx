import { useState, useMemo } from 'react';
import {
  RotateCcw,
  Volume2,
  CheckCircle2,
  RefreshCw,
  Lightbulb,
  Trophy,
  Star,
  Flame,
  Hand,
} from 'lucide-react';
import { CategoryId, FlashcardProgress, Phrase } from '../types/phrase';
import { CATEGORIES } from '../data/phrases';

interface FlashcardsViewProps {
  phrases: Phrase[];
  favoriteIds: string[];
  progress: FlashcardProgress;
  onUpdateProgress: (updater: (prev: FlashcardProgress) => FlashcardProgress) => void;
  canSpeak: boolean;
  speakingId: string | null;
  onSpeak: (id: string, text: string) => void;
}

type DeckFilter = 'all' | 'favorites' | CategoryId;

export function FlashcardsView({
  phrases,
  favoriteIds,
  progress,
  onUpdateProgress,
  canSpeak,
  speakingId,
  onSpeak,
}: FlashcardsViewProps) {
  const [deckFilter, setDeckFilter] = useState<DeckFilter>('all');
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [streak, setStreak] = useState(0);

  const deck = useMemo(() => {
    let filtered = phrases;
    if (deckFilter === 'favorites') {
      filtered = phrases.filter((p) => favoriteIds.includes(p.id));
    } else if (deckFilter !== 'all') {
      filtered = phrases.filter((p) => p.category === deckFilter);
    }
    const knownSet = new Set(progress.knownIds);
    const reviewSet = new Set(progress.reviewIds);
    const toPractice = filtered.filter((p) => !knownSet.has(p.id));
    toPractice.sort((a, b) => {
      const aRev = reviewSet.has(a.id) ? 0 : 1;
      const bRev = reviewSet.has(b.id) ? 0 : 1;
      return aRev - bRev;
    });
    return {
      totalInScope: filtered.length,
      knownInScope: filtered.length - toPractice.length,
      queue: toPractice,
    };
  }, [phrases, deckFilter, favoriteIds, progress.knownIds, progress.reviewIds]);

  const safeIndex = deck.queue.length > 0 ? currentIndex % deck.queue.length : 0;
  const currentCard = deck.queue[safeIndex];

  const handleSelectDeck = (next: DeckFilter) => {
    setDeckFilter(next);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleMarkKnown = () => {
    if (!currentCard) return;
    setStreak((s) => s + 1);
    onUpdateProgress((prev) => ({
      knownIds: prev.knownIds.includes(currentCard.id)
        ? prev.knownIds
        : [...prev.knownIds, currentCard.id],
      reviewIds: prev.reviewIds.filter((id) => id !== currentCard.id),
    }));
    setIsFlipped(false);
  };

  const handleMarkReview = () => {
    if (!currentCard) return;
    setStreak(0);
    onUpdateProgress((prev) => ({
      knownIds: prev.knownIds.filter((id) => id !== currentCard.id),
      reviewIds: prev.reviewIds.includes(currentCard.id)
        ? prev.reviewIds
        : [...prev.reviewIds, currentCard.id],
    }));
    setIsFlipped(false);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleResetScope = () => {
    const scopeIds = new Set(
      (deckFilter === 'favorites'
        ? phrases.filter((p) => favoriteIds.includes(p.id))
        : deckFilter === 'all'
          ? phrases
          : phrases.filter((p) => p.category === deckFilter)
      ).map((p) => p.id)
    );
    onUpdateProgress((prev) => ({
      knownIds: prev.knownIds.filter((id) => !scopeIds.has(id)),
      reviewIds: prev.reviewIds.filter((id) => !scopeIds.has(id)),
    }));
    setCurrentIndex(0);
    setIsFlipped(false);
    setStreak(0);
  };

  const percent =
    deck.totalInScope > 0 ? Math.round((deck.knownInScope / deck.totalInScope) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Deck selector pills */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
        <button
          type="button"
          onClick={() => handleSelectDeck('all')}
          className={`shrink-0 rounded-2xl px-3.5 py-2 text-xs font-extrabold transition-all ${
            deckFilter === 'all'
              ? 'bg-slate-900 text-white shadow-xs dark:bg-white dark:text-slate-950'
              : 'border-2 border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          Všechny ({phrases.length})
        </button>

        <button
          type="button"
          onClick={() => handleSelectDeck('favorites')}
          className={`inline-flex shrink-0 items-center gap-1 rounded-2xl px-3.5 py-2 text-xs font-extrabold transition-all ${
            deckFilter === 'favorites'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'border-2 border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          <Star className="h-3.5 w-3.5 fill-current" />
          <span>Taháky ({favoriteIds.length})</span>
        </button>

        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => handleSelectDeck(cat.id)}
            className={`shrink-0 rounded-2xl px-3.5 py-2 text-xs font-extrabold transition-all ${
              deckFilter === cat.id
                ? `${cat.accentBg} text-white shadow-xs`
                : 'border-2 border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {cat.shortLabel}
          </button>
        ))}
      </div>

      {/* Gamified Progress + Streak Bar */}
      <div className="rounded-3xl border-2 border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
          <div className="flex items-center gap-2">
            <span className="text-slate-800 dark:text-slate-200">
              {deck.knownInScope} / {deck.totalInScope} zvládnuto
            </span>
            {streak > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-black text-orange-700 dark:bg-orange-950/80 dark:text-orange-300">
                <Flame className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
                Série {streak}
              </span>
            )}
          </div>
          {deck.knownInScope > 0 && (
            <button
              type="button"
              onClick={handleResetScope}
              className="inline-flex items-center gap-1 text-teal-700 hover:underline dark:text-teal-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
        <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-slate-100 p-0.5 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-500"
            style={{ width: `${Math.max(percent, deck.knownInScope > 0 ? 5 : 0)}%` }}
          />
        </div>
      </div>

      {/* Empty favorites state */}
      {deck.totalInScope === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-amber-100 text-amber-500 dark:bg-amber-950/60">
            <Star className="h-7 w-7 fill-current" />
          </div>
          <h3 className="mt-4 text-base font-black text-slate-900 dark:text-white">
            Zatím nemáte žádné oblíbené taháky
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Označte si fráze hvězdičkou v přehledu frází a pak si je tady procvičte.
          </p>
        </div>
      ) : !currentCard ? (
        /* Completed deck state */
        <div className="rounded-3xl border-2 border-emerald-300 bg-gradient-to-b from-emerald-50 to-white p-8 text-center shadow-sm dark:border-emerald-800 dark:from-emerald-950/50 dark:to-slate-900">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-500 text-white shadow-md">
            <Trophy className="h-9 w-9" />
          </div>
          <h3 className="mt-4 text-2xl font-black text-emerald-950 dark:text-emerald-100">
            Bravissimo!
          </h3>
          <p className="mt-1.5 text-sm font-medium text-emerald-800 dark:text-emerald-300">
            Všech {deck.totalInScope} frází z tohoto balíčku máte v malíčku.
          </p>
          <button
            type="button"
            onClick={handleResetScope}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl border-b-4 border-emerald-800 bg-emerald-600 px-6 py-3.5 text-sm font-extrabold text-white transition-all hover:bg-emerald-500 active:translate-y-[2px] active:border-b-0"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Procvičit balíček znovu</span>
          </button>
        </div>
      ) : (
        /* Stacked 3D Flashcard */
        <div className="space-y-4">
          <div className="relative pt-2">
            {/* Background stacked deck card illusions */}
            {deck.queue.length > 1 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-[-8px] top-4 rounded-3xl border-2 border-slate-200/70 bg-slate-100/80 dark:border-slate-800 dark:bg-slate-900/60"
              />
            )}

            <div className="perspective-1000 relative">
              <div
                role="button"
                tabIndex={0}
                onClick={() => setIsFlipped((prev) => !prev)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsFlipped((prev) => !prev);
                  }
                }}
                aria-label={isFlipped ? 'Otočit zpět na češtinu' : 'Otočit na italský překlad'}
                className={`transform-style-3d relative grid min-h-[330px] w-full cursor-pointer select-none transition-transform duration-500 ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* FRONT FACE: Czech */}
                <div className="backface-hidden col-start-1 row-start-1 flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-md dark:border-slate-700 dark:bg-slate-900">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {currentCard.subcategory}
                    </span>
                    <span className="text-slate-400">
                      Zbývá {deck.queue.length}
                    </span>
                  </div>

                  <div className="my-auto py-6 text-center">
                    <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                      Řekněte italsky
                    </span>
                    <p className="mt-4 text-2xl font-black leading-snug text-slate-950 sm:text-3xl dark:text-white">
                      {currentCard.cs}
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-400">
                    <Hand className="h-4 w-4" />
                    <span>Klepněte na kartu pro otočení</span>
                  </div>
                </div>

                {/* BACK FACE: Italian + Phonetic + TTS + Tip */}
                <div className="backface-hidden rotate-y-180 col-start-1 row-start-1 flex flex-col justify-between rounded-3xl border-2 border-teal-500 bg-white p-6 shadow-md dark:border-teal-500 dark:bg-slate-900">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300">
                      Italsky
                    </span>
                    <span className="truncate text-slate-400">{currentCard.cs}</span>
                  </div>

                  <div className="my-auto flex flex-col items-center py-4 text-center">
                    <p className="text-2xl font-black leading-snug text-slate-950 sm:text-3xl dark:text-white">
                      {currentCard.it}
                    </p>

                    <div className="mt-3.5 rounded-2xl bg-teal-50 px-4 py-2 font-mono text-sm font-bold text-teal-900 ring-1 ring-teal-200 dark:bg-teal-950/70 dark:text-teal-200 dark:ring-teal-800">
                      {currentCard.phonetic}
                    </div>

                    {canSpeak && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSpeak(`fc-${currentCard.id}`, currentCard.it);
                        }}
                        className={`mt-4 inline-flex items-center gap-2 rounded-2xl border-b-4 px-5 py-2.5 text-sm font-extrabold text-white transition-all active:translate-y-[2px] active:border-b-0 ${
                          speakingId === `fc-${currentCard.id}`
                            ? 'border-rose-800 bg-rose-500'
                            : 'border-teal-800 bg-teal-600 hover:bg-teal-500'
                        }`}
                      >
                        {speakingId === `fc-${currentCard.id}` ? (
                          <>
                            <span className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
                              <span className="animate-soundbar-1 h-full w-1 rounded-full bg-white" />
                              <span className="animate-soundbar-2 h-full w-1 rounded-full bg-white" />
                              <span className="animate-soundbar-3 h-full w-1 rounded-full bg-white" />
                            </span>
                            <span>Přehrávám…</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-4 w-4" />
                            <span>Poslechnout</span>
                          </>
                        )}
                      </button>
                    )}

                    {currentCard.tip && (
                      <div className="mt-4 flex w-full items-start gap-2 rounded-2xl bg-amber-50/90 px-3.5 py-2.5 text-left text-xs font-medium text-amber-950 ring-1 ring-amber-200/80 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-900/50">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        <span>{currentCard.tip}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chunky Tactile Language-App Action Buttons */}
          {isFlipped ? (
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handleMarkReview}
                className="flex items-center justify-center gap-2 rounded-2xl border-2 border-b-4 border-amber-400 bg-amber-50 py-3.5 text-sm font-black text-amber-950 transition-all hover:bg-amber-100 active:translate-y-[2px] active:border-b-2 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Zopakovat</span>
              </button>
              <button
                type="button"
                onClick={handleMarkKnown}
                className="flex items-center justify-center gap-2 rounded-2xl border-b-4 border-emerald-800 bg-emerald-500 py-3.5 text-sm font-black text-white shadow-xs transition-all hover:bg-emerald-400 active:translate-y-[2px] active:border-b-0"
              >
                <CheckCircle2 className="h-5 w-5" />
                <span>Umím!</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsFlipped(true)}
              className="w-full rounded-2xl border-b-4 border-teal-900 bg-teal-600 py-3.5 text-sm font-black text-white transition-all hover:bg-teal-500 active:translate-y-[2px] active:border-b-0"
            >
              Zobrazit italský překlad
            </button>
          )}
        </div>
      )}
    </div>
  );
}
