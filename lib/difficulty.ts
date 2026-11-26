import type { Cefr } from "./types";

// Common Dutch function/high-frequency words (approximate A1–A2 core vocabulary).
const COMMON = new Set(
  `de het een en of maar want dus ik jij je u hij zij ze wij we jullie mij me hem haar ons hun dat dit die deze wat wie waar wanneer hoe waarom
  is zijn was waren ben bent heb hebt heeft hebben had hadden kan kun kunnen kon wil wilt willen wilde zal zullen zou moet moeten moest mag mogen
  niet geen niets niemand wel nog al ook nu dan daar hier er te van in op aan met voor naar uit bij om door over onder tot na tegen zonder
  heel erg zeer veel weinig meer minder goed slecht groot klein oud nieuw mooi lekker leuk gaan gaat ging gingen komen komt kwam kwamen doen doet deed
  zien ziet zag zeggen zegt zei maken maakt maakte weten weet wist denken denkt dacht geven geeft gaf nemen neemt nam
  dag jaar tijd man vrouw kind huis stad werk water eten drinken lezen schrijven zitten staan liggen
  mensen jongen meisje vriend vriendin familie moeder vader vandaag morgen gisteren ochtend avond middag week weekend`.split(/\s+/)
);

export interface DifficultyResult {
  level: Cefr;
  score: number; // 0..100
  avgSentenceLength: number;
  avgWordLength: number;
  rareWordRatio: number;
  complexConnectors: number;
  words: number;
}

const COMPLEX_CONNECTORS = [
  "hoewel", "indien", "tenzij", "aangezien", "opdat", "alhoewel", "derhalve", "bovendien", "niettemin",
  "eer", "gij", "zoo", "waarvan", "waarop", "waaruit", "waarbij", "teneinde",
];

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[\p{L}'-]+/gu) ?? []).filter(Boolean);
}

export function sentences(text: string): string[] {
  return text.split(/(?<=[.!?…])\s+/).filter((s) => s.trim().length > 0);
}

/**
 * Heuristic CEFR estimator combining sentence length, word length,
 * proportion of non-core vocabulary and complex connector density.
 * The core-vocabulary list is Dutch; other languages use length features only.
 */
export function estimateDifficulty(text: string, lang = "nl"): DifficultyResult {
  const words = tokenize(text);
  const sents = sentences(text);
  const n = Math.max(words.length, 1);
  const avgSentenceLength = n / Math.max(sents.length, 1);
  const avgWordLength = words.reduce((a, w) => a + w.length, 0) / n;
  const rare = lang === "nl" ? words.filter((w) => !COMMON.has(w) && w.length > 4).length / n : 0.3;
  const connectors = words.filter((w) => COMPLEX_CONNECTORS.includes(w)).length;

  const score = Math.min(
    100,
    Math.max(0, (avgSentenceLength - 5) * 2.2 + (avgWordLength - 3.8) * 12 + rare * 55 + (connectors / n) * 400)
  );
  const level: Cefr =
    score < 18 ? "A1" : score < 32 ? "A2" : score < 48 ? "B1" : score < 62 ? "B2" : score < 78 ? "C1" : "C2";
  return { level, score: Math.round(score), avgSentenceLength, avgWordLength, rareWordRatio: rare, complexConnectors: connectors, words: n };
}

export const LEVEL_ORDER: Cefr[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const levelIndex = (c: Cefr) => LEVEL_ORDER.indexOf(c);

export const wordCount = (text: string) => tokenize(text).length;
export const readingMinutes = (words: number) => Math.max(1, Math.round(words / 200));
