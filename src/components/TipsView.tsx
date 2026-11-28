import { useState, useMemo } from 'react';
import {
  ShieldAlert,
  PiggyBank,
  Compass,
  UtensilsCrossed,
  MountainSnow,
  Car,
  LayoutGrid,
  Sparkles,
} from 'lucide-react';
import { TripCategoryId, PracticalTip, TipTag } from '../types/phrase';
import { CATEGORIES } from '../data/phrases';

interface TipsViewProps {
  tips: PracticalTip[];
}

const TAG_META: Record<
  TipTag,
  {
    label: string;
    icon: typeof ShieldAlert;
    badge: string;
    stripe: string;
    highlightBox: string;
  }
> = {
  pozor: {
    label: 'Pozor / Pokuta',
    icon: ShieldAlert,
    badge:
      'bg-rose-100 text-rose-800 ring-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:ring-rose-800/70',
    stripe: 'bg-rose-500',
    highlightBox:
      'bg-rose-50/80 text-rose-950 ring-rose-200/80 dark:bg-rose-950/40 dark:text-rose-200 dark:ring-rose-900/60',
  },
  usetris: {
    label: 'Ušetříš',
    icon: PiggyBank,
    badge:
      'bg-emerald-100 text-emerald-800 ring-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:ring-emerald-800/70',
    stripe: 'bg-emerald-500',
    highlightBox:
      'bg-emerald-50/80 text-emerald-950 ring-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-900/60',
  },
  zvyky: {
    label: 'Místní zvyk',
    icon: Compass,
    badge:
      'bg-blue-100 text-blue-800 ring-blue-200 dark:bg-blue-950/70 dark:text-blue-300 dark:ring-blue-800/70',
    stripe: 'bg-blue-500',
    highlightBox:
      'bg-blue-50/80 text-blue-950 ring-blue-200/80 dark:bg-blue-950/40 dark:text-blue-200 dark:ring-blue-900/60',
  },
};

const CATEGORY_ICONS = {
  restaurace: UtensilsCrossed,
  hory: MountainSnow,
  auto: Car,
};

export function TipsView({ tips }: TipsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<TripCategoryId | 'all'>('all');
  const [selectedTag, setSelectedTag] = useState<TipTag | 'all'>('all');
  const tripCategories = CATEGORIES.filter(
    (c): c is (typeof CATEGORIES)[number] & { id: TripCategoryId } => c.id !== 'zaklady'
  );

  const filtered = useMemo(() => {
    return tips.filter((tip) => {
      if (selectedCategory !== 'all' && tip.category !== selectedCategory) return false;
      if (selectedTag !== 'all' && tip.tag !== selectedTag) return false;
      return true;
    });
  }, [tips, selectedCategory, selectedTag]);

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="rounded-3xl border-2 border-indigo-200/80 bg-gradient-to-br from-indigo-50 via-white to-teal-50 p-4 dark:border-indigo-900/50 dark:from-indigo-950/40 dark:via-slate-900 dark:to-teal-950/30">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
          <Sparkles className="h-3 w-3" />
          <span>Itálie vs. Česko</span>
        </div>
        <h2 className="mt-1.5 text-xl font-black tracking-tight text-slate-950 dark:text-white">
          Tipy, zvyky &amp; pasti na turisty
        </h2>
        <p className="mt-0.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
          Co tě v Itálii překvapí, kde snadno ušetříš a za co hrozí zbytečné pokuty.
        </p>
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
          <span>Vše ({tips.length})</span>
        </button>

        {tripCategories.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.id];
          const count = tips.filter((t) => t.category === cat.id).length;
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

      {/* Tag Filter Chips */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
        <button
          type="button"
          onClick={() => setSelectedTag('all')}
          className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-extrabold transition-all ${
            selectedTag === 'all'
              ? 'bg-teal-600 text-white shadow-xs'
              : 'bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
          }`}
        >
          Všechny typy
        </button>
        {(['pozor', 'usetris', 'zvyky'] as TipTag[]).map((tagKey) => {
          const meta = TAG_META[tagKey];
          const Icon = meta.icon;
          const active = selectedTag === tagKey;
          return (
            <button
              key={tagKey}
              type="button"
              onClick={() => setSelectedTag(active ? 'all' : tagKey)}
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-extrabold transition-all ${
                active
                  ? `${meta.stripe} text-white shadow-xs`
                  : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{meta.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tip Cards */}
      <div className="space-y-3">
        {filtered.map((tip) => {
          const tagMeta = TAG_META[tip.tag];
          const TagIcon = tagMeta.icon;
          const catMeta = CATEGORIES.find((c) => c.id === tip.category);
          const CatIcon = CATEGORY_ICONS[tip.category];

          return (
            <article
              key={tip.id}
              className="relative overflow-hidden rounded-3xl border-2 border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              {/* Left Tag Accent Bar */}
              <div className={`absolute bottom-0 left-0 top-0 w-1.5 ${tagMeta.stripe}`} />

              <div className="p-4 pl-5 sm:p-5 sm:pl-6">
                {/* Badges Row */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ring-1 ${tagMeta.badge}`}
                  >
                    <TagIcon className="h-3 w-3" />
                    {tagMeta.label}
                  </span>

                  {catMeta && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <CatIcon className="h-3 w-3" />
                      {catMeta.shortLabel}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="mt-2.5 text-base font-black leading-snug text-slate-950 sm:text-lg dark:text-white">
                  {tip.title}
                </h3>

                {/* Explanation */}
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {tip.summary}
                </p>

                {/* Quick Pocket Highlight */}
                {tip.highlight && (
                  <div
                    className={`mt-3 rounded-2xl px-3.5 py-2.5 text-xs font-extrabold leading-relaxed ring-1 ${tagMeta.highlightBox}`}
                  >
                    <span className="mr-1.5 uppercase tracking-wide opacity-75">Tahák:</span>
                    <span>{tip.highlight}</span>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
