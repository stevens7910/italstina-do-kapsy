export type CategoryId = 'restaurace' | 'hory' | 'auto';

export interface Phrase {
  id: string;
  category: CategoryId;
  subcategory: string;
  cs: string;
  it: string;
  phonetic: string;
  tip?: string;
}

export interface PronunciationRule {
  id: string;
  pattern: string;
  sound: string;
  explanation: string;
  exampleIt: string;
  examplePhonetic: string;
  exampleCs: string;
}

export interface VocabItem {
  id: string;
  category: CategoryId;
  cs: string;
  it: string;
  phonetic: string;
}

export type TipTag = 'pozor' | 'usetris' | 'zvyky';

export interface PracticalTip {
  id: string;
  category: CategoryId;
  tag: TipTag;
  title: string;
  summary: string;
  highlight?: string;
}

export type EnglishGroupId =
  | 'cislovky'
  | 'zakladni'
  | 'slovesa'
  | 'pridavna'
  | 'cas'
  | 'jidlo'
  | 'cestovani'
  | 'nouze';

export interface EnglishItem {
  id: string;
  group: EnglishGroupId;
  en: string;
  cs: string;
  phonetic: string;
}

export type AppTab = 'fraze' | 'slovicka' | 'tipy' | 'oblibene' | 'karticky' | 'anglictina';

export type SpeechSpeed = 1 | 0.75;

export interface FlashcardProgress {
  knownIds: string[];
  reviewIds: string[];
}
