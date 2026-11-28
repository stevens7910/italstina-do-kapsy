import { BookOpen, Moon, Sun, Turtle, Zap, Languages } from 'lucide-react';
import { SpeechSpeed } from '../types/phrase';
import { ThemeMode } from '../hooks/useTheme';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenPronunciation: () => void;
  isEnglishActive: boolean;
  onToggleEnglish: () => void;
  canSpeak: boolean;
  speed: SpeechSpeed;
  onChangeSpeed: (speed: SpeechSpeed) => void;
}

export function Header({
  theme,
  onToggleTheme,
  onOpenPronunciation,
  isEnglishActive,
  onToggleEnglish,
  canSpeak,
  speed,
  onChangeSpeed,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-lg dark:border-slate-800/80 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-3">
        {/* Brand with Italian tricolor badge */}
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 overflow-hidden rounded-2xl border border-slate-200 shadow-xs sm:h-10 sm:w-10 dark:border-slate-700"
          >
            <div className="flex-1 bg-emerald-500" />
            <div className="flex-1 bg-white" />
            <div className="flex-1 bg-rose-500" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-black tracking-tight text-slate-900 sm:text-lg dark:text-white">
              Italština do kapsy
            </h1>
            <p className="truncate text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Restaurace · Hory · Auto
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5">
          {canSpeak && (
            <button
              type="button"
              onClick={() => onChangeSpeed(speed === 1 ? 0.75 : 1)}
              title={
                speed === 0.75
                  ? 'Pomalý poslech (0.75×) – klepněte pro normální rychlost'
                  : 'Normální rychlost (1.0×) – klepněte pro pomalý poslech'
              }
              aria-label={`Rychlost čtení: ${speed === 1 ? 'normální 1.0x' : 'pomalu 0.75x'}`}
              className={`inline-flex items-center gap-1 rounded-2xl border-2 px-2 py-2 text-xs font-extrabold transition-all active:scale-95 sm:px-2.5 ${
                speed === 0.75
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-500/70 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-slate-200 bg-slate-100/80 text-slate-700 hover:bg-slate-200/70 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {speed === 0.75 ? (
                <Turtle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Zap className="h-3.5 w-3.5 text-amber-500" />
              )}
              <span>{speed === 1 ? '1.0×' : '0.75×'}</span>
            </button>
          )}

          {/* English Section Button */}
          <button
            type="button"
            onClick={onToggleEnglish}
            aria-pressed={isEnglishActive}
            title="Základní angličtina (číslovky + 250 slovíček)"
            className={`inline-flex items-center gap-1 rounded-2xl border-b-[3px] px-2.5 py-2 text-xs font-extrabold transition-all active:translate-y-[2px] active:border-b-0 sm:px-3 ${
              isEnglishActive
                ? 'border-indigo-900 bg-indigo-600 text-white shadow-xs'
                : 'border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-200 dark:hover:bg-indigo-900/70'
            }`}
          >
            <Languages className="h-4 w-4" />
            <span>EN</span>
          </button>

          {/* Italian Pronunciation Guide */}
          <button
            type="button"
            onClick={onOpenPronunciation}
            title="Tahák italské výslovnosti"
            className="inline-flex items-center gap-1 rounded-2xl border-b-[3px] border-teal-900 bg-teal-600 px-2.5 py-2 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-teal-500 active:translate-y-[2px] active:border-b-0 sm:px-3"
          >
            <BookOpen className="h-4 w-4" />
            <span className="hidden sm:inline">Výslovnost</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border-2 border-slate-200 bg-slate-100/80 text-slate-700 transition-all hover:bg-slate-200/70 active:scale-95 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
