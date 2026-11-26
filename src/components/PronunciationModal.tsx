import { useEffect } from 'react';
import { X, Volume2, Square, Sparkles, ArrowRight } from 'lucide-react';
import { PRONUNCIATION_RULES } from '../data/phrases';

interface PronunciationModalProps {
  isOpen: boolean;
  onClose: () => void;
  canSpeak: boolean;
  speakingId: string | null;
  onSpeak: (id: string, text: string) => void;
}

export function PronunciationModal({
  isOpen,
  onClose,
  canSpeak,
  speakingId,
  onSpeak,
}: PronunciationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pronunciation-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-[#F7F8FA] shadow-2xl sm:rounded-3xl dark:bg-slate-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-xs font-extrabold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Rychlokurz pro Čecha</span>
            </div>
            <h2
              id="pronunciation-title"
              className="mt-1.5 text-xl font-black tracking-tight text-slate-900 dark:text-white"
            >
              Tahák italské výslovnosti
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              8 zlatých pravidel, díky kterým přečtete italštinu bez zaváhání.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zavřít tahák výslovnosti"
            className="rounded-2xl bg-slate-100 p-2 text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Rules List */}
        <div className="space-y-3 overflow-y-auto px-4 py-4 sm:px-5">
          {PRONUNCIATION_RULES.map((rule, index) => {
            const isSpeaking = speakingId === rule.id;
            return (
              <div
                key={rule.id}
                className="rounded-3xl border-2 border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-xs font-black text-white shadow-xs">
                      {index + 1}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {rule.pattern}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-xl bg-teal-50 px-2.5 py-1 font-mono text-xs font-black text-teal-800 ring-1 ring-teal-200 dark:bg-teal-950/70 dark:text-teal-300 dark:ring-teal-800">
                    {rule.sound}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {rule.explanation}
                </p>

                <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-3.5 py-3 ring-1 ring-slate-200/80 dark:bg-slate-950/60 dark:ring-slate-800">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-sm font-black text-slate-900 dark:text-white">
                      <span>{rule.exampleIt}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                      <span className="font-mono text-teal-700 dark:text-teal-300">
                        {rule.examplePhonetic}
                      </span>
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {rule.exampleCs}
                    </div>
                  </div>
                  {canSpeak && (
                    <button
                      type="button"
                      onClick={() => onSpeak(rule.id, rule.exampleIt)}
                      aria-label={`Přehrát příklad ${rule.exampleIt}`}
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-b-[3px] transition-all active:translate-y-[2px] active:border-b-0 ${
                        isSpeaking
                          ? 'border-rose-800 bg-rose-500 text-white'
                          : 'border-teal-800 bg-teal-600 text-white hover:bg-teal-500'
                      }`}
                    >
                      {isSpeaking ? (
                        <Square className="h-4 w-4 fill-current" />
                      ) : (
                        <Volume2 className="h-5 w-5" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl border-b-4 border-teal-900 bg-teal-600 py-3 text-sm font-extrabold text-white transition-all hover:bg-teal-500 active:translate-y-[2px] active:border-b-0"
          >
            Rozumím, zpět na fráze
          </button>
        </div>
      </div>
    </div>
  );
}
