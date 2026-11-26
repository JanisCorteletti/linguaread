import { lookupDutch, lookupFunctionWord } from "./dictionary";
import type { WordInfo } from "./types";

const CACHE_KEY = "linguaread:translations:v1";
const MAX_ENTRIES = 2000;

type Cache = Record<string, unknown>;
let memory: Cache | null = null;

function load(): Cache {
  if (memory) return memory;
  try {
    memory = JSON.parse(localStorage.getItem(CACHE_KEY) ?? "{}");
  } catch {
    memory = {};
  }
  return memory!;
}
function save() {
  try {
    const c = load();
    const keys = Object.keys(c);
    if (keys.length > MAX_ENTRIES) keys.slice(0, keys.length - MAX_ENTRIES).forEach((k) => delete c[k]);
    localStorage.setItem(CACHE_KEY, JSON.stringify(c));
  } catch {
    /* storage full or unavailable: cache stays in memory only */
  }
}

/** Translate free text through the server proxy (free MyMemory API). Returns null on failure / rate limit. */
export async function translateText(text: string, from: string, to: string): Promise<string | null> {
  const key = `t|${from}|${to}|${text.toLowerCase()}`;
  const cache = load();
  if (typeof cache[key] === "string") return cache[key] as string;
  try {
    const res = await fetch(`/api/translate?q=${encodeURIComponent(text)}&from=${from}&to=${to}`);
    if (!res.ok) return null;
    const data = (await res.json()) as { translation?: string };
    if (!data.translation) return null;
    cache[key] = data.translation;
    save();
    return data.translation;
  } catch {
    return null;
  }
}

export function sentenceAround(text: string, word: string, index?: number): string {
  const parts = text.split(/(?<=[.!?…])\s+/);
  if (index !== undefined) {
    let pos = 0;
    for (const p of parts) {
      const start = text.indexOf(p, pos);
      if (index >= start && index < start + p.length) return p.trim();
      pos = start + p.length;
    }
  }
  return (parts.find((p) => p.toLowerCase().includes(word.toLowerCase())) ?? word).trim();
}

export async function lookupWord(opts: {
  word: string;
  sentence: string;
  from: string;
  to: string;
}): Promise<WordInfo> {
  const { sentence, from, to } = opts;
  const word = opts.word.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
  const key = `w|${from}|${to}|${word.toLowerCase()}`;
  const cache = load();

  let base = cache[key] as Omit<WordInfo, "context" | "example" | "exampleTranslation"> & {
    exampleNl?: string;
    exampleEn?: string;
  };

  if (!base) {
    const dict = from === "nl" && to === "en" ? lookupDutch(word) : undefined;
    if (dict) {
      base = {
        word,
        lemma: dict.lemma,
        translation: dict.translation,
        pos: dict.pos,
        pronunciation: dict.ipa,
        source: "dictionary",
        exampleNl: dict.exampleNl,
        exampleEn: dict.exampleEn,
      };
    } else {
      const fw = from === "nl" && to === "en" ? lookupFunctionWord(word) : undefined;
      if (fw) {
        base = { word, lemma: word.toLowerCase(), translation: fw.translation, pos: fw.pos, source: "dictionary" };
      } else {
        const online = await translateText(word, from, to);
        base = {
          word,
          lemma: word.toLowerCase(),
          translation: online ?? "",
          pos: "—",
          source: online ? "online" : "unavailable",
        };
      }
    }
    if (base.source !== "unavailable") {
      cache[key] = base;
      save();
    }
  }

  // Contextual meaning: translate the full sentence so the learner sees the word in use.
  const context = (await translateText(sentence, from, to)) ?? "";
  const hasOwnExample = !!base.exampleNl;
  return {
    word: base.word,
    lemma: base.lemma,
    translation: base.translation,
    pos: base.pos,
    pronunciation: base.pronunciation,
    source: base.source,
    context,
    example: hasOwnExample ? base.exampleNl! : sentence,
    exampleTranslation: hasOwnExample ? base.exampleEn! : context,
  };
}
