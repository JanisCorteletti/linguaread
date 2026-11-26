export type Cefr = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export const CEFR_LEVELS: { id: Cefr; label: string }[] = [
  { id: "A1", label: "A1 – Beginner" },
  { id: "A2", label: "A2 – Elementary" },
  { id: "B1", label: "B1 – Intermediate" },
  { id: "B2", label: "B2 – Upper Intermediate" },
  { id: "C1", label: "C1 – Advanced" },
  { id: "C2", label: "C2 – Proficient" },
];

export type LangCode = "nl" | "en" | "de" | "fr" | "es";
export const LANGUAGES: { id: LangCode; name: string }[] = [
  { id: "nl", name: "Dutch" },
  { id: "en", name: "English" },
  { id: "de", name: "German" },
  { id: "fr", name: "French" },
  { id: "es", name: "Spanish" },
];
export const langName = (c: string) => LANGUAGES.find((l) => l.id === c)?.name ?? c;

export interface Chapter {
  title: string;
  text: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  language: LangCode;
  genre: string;
  cefr: Cefr;
  /** "official" only when the source itself provides the CEFR grade */
  cefrSource: "official" | "estimated";
  license: string;
  sourceName: string;
  sourceUrl?: string;
  cover: { from: string; to: string; emoji: string };
  chapters: Chapter[];
}

export interface Settings {
  learning: LangCode;
  native: LangCode;
  level: Cefr;
  dark: boolean;
  fontSize: number;
}

export interface Progress {
  bookId: string;
  page: number;
  totalPages: number;
  pagesRead: number[];
  seconds: number;
  lastRead: string;
  completed: boolean;
}

export interface VocabEntry {
  id: string;
  word: string;
  translation: string;
  lemma: string;
  pos: string;
  example: string;
  exampleTranslation?: string;
  bookId: string;
  bookTitle: string;
  added: string;
  learned: boolean;
}

export interface WordInfo {
  word: string;
  lemma: string;
  translation: string;
  pos: string;
  pronunciation?: string;
  context: string;
  example: string;
  exampleTranslation: string;
  source: "dictionary" | "online" | "unavailable";
}
