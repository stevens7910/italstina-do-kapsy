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

export type AppTab = 'fraze' | 'oblibene' | 'karticky';

export type SpeechSpeed = 1 | 0.75;

export interface FlashcardProgress {
  knownIds: string[];
  reviewIds: string[];
}
