import { useEffect, useState } from 'react';
import { WifiOff, VolumeX } from 'lucide-react';

interface OfflineBannerProps {
  noItalianVoice: boolean;
}

export function OfflineBanner({ noItalianVoice }: OfflineBannerProps) {
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [dismissedVoiceNotice, setDismissedVoiceNotice] = useState(false);

  useEffect(() => {
    const goOffline = () => setIsOffline(true);
    const goOnline = () => setIsOffline(false);

    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);
    return () => {
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
    };
  }, []);

  if (!isOffline && (!noItalianVoice || dismissedVoiceNotice)) {
    return null;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-2 px-4 pt-3">
      {isOffline && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
        >
          <WifiOff className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
          <span>Offline režim aktivní – všechny fráze a taháky fungují bez signálu.</span>
        </div>
      )}

      {noItalianVoice && !dismissedVoiceNotice && (
        <div
          role="status"
          className="flex items-center justify-between gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-950 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
        >
          <div className="flex items-center gap-2">
            <VolumeX className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
            <span>
              Váš prohlížeč nemá nainstalovaný italský hlas – pro snadné čtení využijte český
              fonetický přepis v závorkách.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setDismissedVoiceNotice(true)}
            className="shrink-0 rounded-lg px-2 py-1 font-bold text-amber-900 hover:bg-amber-200/70 dark:text-amber-200 dark:hover:bg-amber-900/70"
          >
            OK
          </button>
        </div>
      )}
    </div>
  );
}
