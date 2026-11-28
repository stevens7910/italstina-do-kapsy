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

export type VocabGroupId =
  | 'cislovky'
  | 'zakladni'
  | 'slovesa'
  | 'pridavna'
  | 'cas'
  | 'restaurace'
  | 'hory'
  | 'auto';

export interface VocabItem {
  id: string;
  category: VocabGroupId;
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

export type AppTab = 'fraze' | 'slovicka' | 'tipy' | 'oblibene' | 'karticky';

export type SpeechSpeed = 1 | 0.75;

export interface FlashcardProgress {
  knownIds: string[];
  reviewIds: string[];
}
