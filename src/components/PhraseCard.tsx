import {
  Star,
  Volume2,
  Lightbulb,
  MessagesSquare,
  UtensilsCrossed,
  MountainSnow,
  Car,
  CheckCircle2,
} from 'lucide-react';
import { Phrase } from '../types/phrase';
import { CATEGORIES } from '../data/phrases';

interface PhraseCardProps {
  phrase: Phrase;
  isFavorite: boolean;
  isMastered?: boolean;
  onToggleFavorite: (id: string) => void;
  canSpeak: boolean;
  isSpeaking: boolean;
  onSpeak: (id: string, text: string) => void;
  showCategoryBadge?: boolean;
}

const CATEGORY_STYLES = {
  zaklady: {
    icon: MessagesSquare,
    stripe: 'bg-emerald-500',
    pill: 'bg-emerald-50 text-emerald-800 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800/70',
    playBtn: 'border-emerald-800 bg-emerald-600 hover:bg-emerald-500 text-white',
  },
  restaurace: {
    icon: UtensilsCrossed,
    stripe: 'bg-amber-500',
    pill: 'bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800/70',
    playBtn: 'border-amber-700 bg-amber-500 hover:bg-amber-400 text-white',
  },
  hory: {
    icon: MountainSnow,
    stripe: 'bg-teal-600',
    pill: 'bg-teal-50 text-teal-800 ring-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:ring-teal-800/70',
    playBtn: 'border-teal-800 bg-teal-600 hover:bg-teal-500 text-white',
  },
  auto: {
    icon: Car,
    stripe: 'bg-blue-600',
    pill: 'bg-blue-50 text-blue-800 ring-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-800/70',
    playBtn: 'border-blue-800 bg-blue-600 hover:bg-blue-500 text-white',
  },
};

function renderPhoneticWithStress(phonetic: string) {
  const parts = phonetic.split(/([A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]{2,})/g);
  return parts.map((part, i) =>
    /^[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]{2,}$/.test(part) ? (
      <span
        key={i}
        className="font-black text-teal-950 underline decoration-teal-400 decoration-2 underline-offset-2 dark:text-white dark:decoration-teal-400"
      >
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export function PhraseCard({
  phrase,
  isFavorite,
  isMastered = false,
  onToggleFavorite,
  canSpeak,
  isSpeaking,
  onSpeak,
  showCategoryBadge = false,
}: PhraseCardProps) {
  const categoryMeta = CATEGORIES.find((c) => c.id === phrase.category);
  const style = CATEGORY_STYLES[phrase.category];
  const CategoryIcon = style.icon;

  return (
    <article className="group relative overflow-hidden rounded-3xl border-2 border-slate-200/80 bg-white shadow-xs transition-all hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
      {/* Category Accent Stripe */}
      <div className={`absolute bottom-0 left-0 top-0 w-1.5 ${style.stripe}`} />

      <div className="p-4 pl-5 sm:p-5 sm:pl-6">
        {/* Top Row: Badges + Mastered + Favorite */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {showCategoryBadge && categoryMeta && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ring-1 ${style.pill}`}
              >
                <CategoryIcon className="h-3 w-3" />
                {categoryMeta.shortLabel}
              </span>
            )}
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {phrase.subcategory}
            </span>
            {isMastered && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-extrabold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800">
                <CheckCircle2 className="h-3 w-3" />
                Umím
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleFavorite(phrase.id)}
            aria-label={isFavorite ? 'Odebrat z oblíbených' : 'Přidat do oblíbených'}
            aria-pressed={isFavorite}
            className={`-mr-1.5 -mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-all active:scale-90 ${
              isFavorite
                ? 'bg-amber-50 text-amber-500 dark:bg-amber-950/50 dark:text-amber-400'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-300'
            }`}
          >
            <Star className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Czech meaning */}
        <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
          {phrase.cs}
        </p>

        {/* Italian original + Tactile Audio Button */}
        <div className="mt-1.5 flex items-center justify-between gap-3">
          <p className="min-w-0 flex-1 text-lg font-black leading-snug tracking-tight text-slate-950 sm:text-xl dark:text-white">
            {phrase.it}
          </p>

          {canSpeak && (
            <button
              type="button"
              onClick={() => onSpeak(phrase.id, phrase.it)}
              aria-label={isSpeaking ? 'Zastavit přehrávání' : `Přehrát italsky: ${phrase.it}`}
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-b-4 shadow-xs transition-all active:translate-y-[2px] active:border-b-0 ${
                isSpeaking
                  ? 'border-rose-800 bg-rose-500 text-white ring-4 ring-rose-200 dark:ring-rose-900/60'
                  : style.playBtn
              }`}
            >
              {isSpeaking ? (
                <span className="flex h-4 items-end gap-0.5" aria-hidden="true">
                  <span className="animate-soundbar-1 h-full w-1 rounded-full bg-white" />
                  <span className="animate-soundbar-2 h-full w-1 rounded-full bg-white" />
                  <span className="animate-soundbar-3 h-full w-1 rounded-full bg-white" />
                </span>
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </button>
          )}
        </div>

        {/* Czech Phonetic Pill with Stressed Syllables */}
        <div className="mt-3 inline-block max-w-full rounded-2xl bg-teal-50/90 px-3.5 py-2 font-mono text-sm font-semibold text-teal-800 ring-1 ring-teal-200/80 dark:bg-teal-950/60 dark:text-teal-200 dark:ring-teal-800/70">
          {renderPhoneticWithStress(phrase.phonetic)}
        </div>

        {/* Practical / Cultural Tip */}
        {phrase.tip && (
          <div className="mt-3 flex items-start gap-2.5 rounded-2xl bg-amber-50/75 px-3.5 py-2.5 text-xs leading-relaxed font-medium text-amber-950 ring-1 ring-amber-200/70 dark:bg-amber-950/35 dark:text-amber-200 dark:ring-amber-900/50">
            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-amber-200/80 text-amber-800 dark:bg-amber-900/70 dark:text-amber-300">
              <Lightbulb className="h-3.5 w-3.5" />
            </div>
            <span>{phrase.tip}</span>
          </div>
        )}
      </div>
    </article>
  );
}
