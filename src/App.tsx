import { useState, useMemo } from 'react';
import { Star, SearchX, Sparkles, ArrowRight } from 'lucide-react';
import { AppTab, CategoryId, FlashcardProgress } from './types/phrase';
import { PHRASES } from './data/phrases';
import { VOCABULARY } from './data/vocabulary';
import { PRACTICAL_TIPS } from './data/tips';
import { ALL_ENGLISH_ITEMS } from './data/english';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import { useTTS } from './hooks/useTTS';
import { Header } from './components/Header';
import { OfflineBanner } from './components/OfflineBanner';
import { SearchAndFilters } from './components/SearchAndFilters';
import { PhraseCard } from './components/PhraseCard';
import { PronunciationModal } from './components/PronunciationModal';
import { FlashcardsView } from './components/FlashcardsView';
import { VocabularyView } from './components/VocabularyView';
import { TipsView } from './components/TipsView';
import { EnglishView } from './components/EnglishView';
import { BottomNav } from './components/BottomNav';

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { canSpeak, noItalianVoice, speakingId, speed, setSpeed, speak, speakEnglish, stop } = useTTS();

  const [activeTab, setActiveTab] = useState<AppTab>('fraze');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [isPronunciationOpen, setIsPronunciationOpen] = useState(false);

  const [favoriteIds, setFavoriteIds] = useLocalStorage<string[]>('italstina-favorites', [
    'rest-09',
    'rest-16',
    'auto-07',
    'auto-11',
  ]);

  const [flashcardProgress, setFlashcardProgress] = useLocalStorage<FlashcardProgress>(
    'italstina-flashcards-progress',
    { knownIds: [], reviewIds: [] }
  );

  const handleSelectCategory = (cat: CategoryId | 'all') => {
    setSelectedCategory(cat);
    setSelectedSubcategory('all');
  };

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleChangeTab = (tab: AppTab) => {
    stop();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const subcategories = useMemo(() => {
    if (selectedCategory === 'all') return [];
    const set = new Set<string>();
    PHRASES.forEach((p) => {
      if (p.category === selectedCategory) {
        set.add(p.subcategory);
      }
    });
    return Array.from(set);
  }, [selectedCategory]);

  const filteredPhrases = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    return PHRASES.filter((phrase) => {
      if (selectedCategory !== 'all' && phrase.category !== selectedCategory) return false;
      if (selectedSubcategory !== 'all' && phrase.subcategory !== selectedSubcategory) return false;
      if (!q) return true;
      const haystack = normalizeText(
        `${phrase.cs} ${phrase.it} ${phrase.phonetic} ${phrase.subcategory} ${phrase.tip ?? ''}`
      );
      return haystack.includes(q);
    });
  }, [searchQuery, selectedCategory, selectedSubcategory]);

  const favoritePhrases = useMemo(() => {
    const favSet = new Set(favoriteIds);
    return PHRASES.filter((p) => favSet.has(p.id));
  }, [favoriteIds]);

  const knownSet = useMemo(() => new Set(flashcardProgress.knownIds), [flashcardProgress.knownIds]);
  const readinessPct = Math.round((flashcardProgress.knownIds.length / PHRASES.length) * 100);

  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-28 text-slate-900 dark:bg-[#0B1120] dark:text-slate-100">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPronunciation={() => setIsPronunciationOpen(true)}
        isEnglishActive={activeTab === 'anglictina'}
        onToggleEnglish={() =>
          handleChangeTab(activeTab === 'anglictina' ? 'fraze' : 'anglictina')
        }
        canSpeak={canSpeak}
        speed={speed}
        onChangeSpeed={setSpeed}
      />

      <OfflineBanner noItalianVoice={noItalianVoice} />

      <main className="mx-auto max-w-3xl px-4 pt-4">
        {activeTab === 'fraze' && (
          <div className="space-y-4">
            {/* Compact Language-App Readiness Card */}
            {!searchQuery && (
              <section className="rounded-3xl bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-600 p-4 text-white shadow-md sm:p-5 dark:from-teal-900 dark:via-teal-800 dark:to-emerald-900">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-extrabold backdrop-blur-xs">
                      <Sparkles className="h-3 w-3" />
                      <span>Připravenost na Itálii</span>
                    </div>
                    <h2 className="mt-1.5 text-lg font-black tracking-tight sm:text-xl">
                      {flashcardProgress.knownIds.length} z {PHRASES.length} frází zvládnuto
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChangeTab('karticky')}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl border-b-[3px] border-teal-950/30 bg-white px-3.5 py-2.5 text-xs font-black text-teal-900 shadow-xs transition-all hover:bg-teal-50 active:translate-y-[2px] active:border-b-0"
                  >
                    <span>Procvičit</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-3 flex items-center gap-2.5">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-black/20 p-0.5">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-500"
                      style={{ width: `${Math.max(readinessPct, flashcardProgress.knownIds.length > 0 ? 6 : 0)}%` }}
                    />
                  </div>
                  <span className="text-xs font-black">{readinessPct} %</span>
                </div>
              </section>
            )}

            <SearchAndFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
              subcategories={subcategories}
              selectedSubcategory={selectedSubcategory}
              onSelectSubcategory={setSelectedSubcategory}
              totalCount={filteredPhrases.length}
              knownIds={flashcardProgress.knownIds}
            />

            {filteredPhrases.length === 0 ? (
              <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
                <SearchX className="mx-auto h-10 w-10 text-slate-400" />
                <h2 className="mt-3 text-base font-black text-slate-900 dark:text-white">
                  Nic jsme nenašli
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Zkuste jiný výraz nebo zrušte filtr kategorie.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setSelectedSubcategory('all');
                  }}
                  className="mt-4 rounded-2xl border-b-4 border-teal-800 bg-teal-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-teal-500 active:translate-y-[2px] active:border-b-0"
                >
                  Zobrazit všechny fráze
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredPhrases.map((phrase) => (
                  <PhraseCard
                    key={phrase.id}
                    phrase={phrase}
                    isFavorite={favoriteIds.includes(phrase.id)}
                    isMastered={knownSet.has(phrase.id)}
                    onToggleFavorite={handleToggleFavorite}
                    canSpeak={canSpeak}
                    isSpeaking={speakingId === phrase.id}
                    onSpeak={speak}
                    showCategoryBadge={selectedCategory === 'all'}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'slovicka' && (
          <VocabularyView items={VOCABULARY} speakingId={speakingId} onSpeak={speak} />
        )}

        {activeTab === 'tipy' && <TipsView tips={PRACTICAL_TIPS} />}

        {activeTab === 'anglictina' && (
          <EnglishView
            items={ALL_ENGLISH_ITEMS}
            speakingId={speakingId}
            onSpeakEnglish={speakEnglish}
          />
        )}

        {activeTab === 'oblibene' && (
          <div className="space-y-4">
            <div className="rounded-3xl border-2 border-amber-200/80 bg-gradient-to-r from-amber-50 to-orange-50 p-4 dark:border-amber-900/50 dark:from-amber-950/40 dark:to-orange-950/30">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400 text-white shadow-xs">
                  <Star className="h-5 w-5 fill-current" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-slate-950 dark:text-white">
                    Moje taháky
                  </h2>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Vaše nejpoužívanější fráze na jedno klepnutí – 100% offline.
                  </p>
                </div>
              </div>
            </div>

            {favoritePhrases.length === 0 ? (
              <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
                <Star className="mx-auto h-10 w-10 text-amber-400" />
                <h3 className="mt-3 text-base font-black text-slate-900 dark:text-white">
                  Zatím tu nemáte žádné fráze
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Klepněte na hvězdičku u libovolné fráze a uloží se sem pro bleskový přístup.
                </p>
                <button
                  type="button"
                  onClick={() => handleChangeTab('fraze')}
                  className="mt-4 rounded-2xl border-b-4 border-teal-800 bg-teal-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-teal-500 active:translate-y-[2px] active:border-b-0"
                >
                  Projít fráze
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {favoritePhrases.map((phrase) => (
                  <PhraseCard
                    key={phrase.id}
                    phrase={phrase}
                    isFavorite={true}
                    isMastered={knownSet.has(phrase.id)}
                    onToggleFavorite={handleToggleFavorite}
                    canSpeak={canSpeak}
                    isSpeaking={speakingId === phrase.id}
                    onSpeak={speak}
                    showCategoryBadge={true}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'karticky' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-black tracking-tight text-slate-950 dark:text-white">
                Procvičování kartiček
              </h2>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Zkuste říct frázi nahlas italsky, klepnutím otočte kartu a ohodnoťte se.
              </p>
            </div>

            <FlashcardsView
              phrases={PHRASES}
              favoriteIds={favoriteIds}
              progress={flashcardProgress}
              onUpdateProgress={setFlashcardProgress}
              canSpeak={canSpeak}
              speakingId={speakingId}
              onSpeak={speak}
            />
          </div>
        )}
      </main>

      <PronunciationModal
        isOpen={isPronunciationOpen}
        onClose={() => {
          stop();
          setIsPronunciationOpen(false);
        }}
        canSpeak={canSpeak}
        speakingId={speakingId}
        onSpeak={speak}
      />

      <BottomNav
        activeTab={activeTab}
        onChangeTab={handleChangeTab}
        favoritesCount={favoriteIds.length}
      />
    </div>
  );
}

export default App;
