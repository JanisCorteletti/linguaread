"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Progress, Settings, VocabEntry } from "./types";

const KEY = "linguaread:state:v1";

interface Persisted {
  settings: Settings;
  library: string[];
  progress: Record<string, Progress>;
  vocab: VocabEntry[];
}

const DEFAULTS: Persisted = {
  settings: { learning: "nl", native: "en", level: "B1", dark: false, fontSize: 20 },
  library: ["een-dag-in-utrecht"],
  progress: {},
  vocab: [],
};

interface Store extends Persisted {
  ready: boolean;
  updateSettings: (s: Partial<Settings>) => void;
  addToLibrary: (id: string) => void;
  removeFromLibrary: (id: string) => void;
  saveProgress: (p: Partial<Progress> & { bookId: string }, addSeconds?: number) => void;
  addVocab: (v: Omit<VocabEntry, "id" | "added" | "learned">) => void;
  removeVocab: (id: string) => void;
  toggleLearned: (id: string) => void;
  resetAll: () => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Persisted>(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const p = JSON.parse(raw) as Persisted;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from localStorage after mount
        setState({ ...DEFAULTS, ...p, settings: { ...DEFAULTS.settings, ...p.settings } });
      }
    } catch {
      /* ignore corrupt state */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, ready]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.settings.dark);
  }, [state.settings.dark]);

  const updateSettings = useCallback(
    (s: Partial<Settings>) => setState((st) => ({ ...st, settings: { ...st.settings, ...s } })),
    []
  );
  const addToLibrary = useCallback(
    (id: string) => setState((st) => (st.library.includes(id) ? st : { ...st, library: [...st.library, id] })),
    []
  );
  const removeFromLibrary = useCallback(
    (id: string) => setState((st) => ({ ...st, library: st.library.filter((b) => b !== id) })),
    []
  );
  const saveProgress = useCallback((p: Partial<Progress> & { bookId: string }, addSeconds = 0) => {
    setState((st) => {
      const prev: Progress = st.progress[p.bookId] ?? {
        bookId: p.bookId,
        page: 0,
        totalPages: 1,
        pagesRead: [],
        seconds: 0,
        lastRead: new Date().toISOString(),
        completed: false,
      };
      const next: Progress = {
        ...prev,
        ...p,
        seconds: prev.seconds + addSeconds,
        lastRead: new Date().toISOString(),
      };
      const pagesRead = new Set([...(prev.pagesRead ?? []), ...(p.pagesRead ?? [])]);
      next.pagesRead = [...pagesRead];
      next.completed = prev.completed || (p.completed ?? false);
      const library = st.library.includes(p.bookId) ? st.library : [...st.library, p.bookId];
      return { ...st, library, progress: { ...st.progress, [p.bookId]: next } };
    });
  }, []);
  const addVocab = useCallback((v: Omit<VocabEntry, "id" | "added" | "learned">) => {
    setState((st) => {
      if (st.vocab.some((x) => x.lemma === v.lemma && x.bookId === v.bookId && x.word.toLowerCase() === v.word.toLowerCase()))
        return st;
      const entry: VocabEntry = { ...v, id: crypto.randomUUID(), added: new Date().toISOString(), learned: false };
      return { ...st, vocab: [entry, ...st.vocab] };
    });
  }, []);
  const removeVocab = useCallback(
    (id: string) => setState((st) => ({ ...st, vocab: st.vocab.filter((v) => v.id !== id) })),
    []
  );
  const toggleLearned = useCallback(
    (id: string) =>
      setState((st) => ({ ...st, vocab: st.vocab.map((v) => (v.id === id ? { ...v, learned: !v.learned } : v)) })),
    []
  );
  const resetAll = useCallback(() => setState(DEFAULTS), []);

  const value = useMemo(
    () => ({
      ...state,
      ready,
      updateSettings,
      addToLibrary,
      removeFromLibrary,
      saveProgress,
      addVocab,
      removeVocab,
      toggleLearned,
      resetAll,
    }),
    [state, ready, updateSettings, addToLibrary, removeFromLibrary, saveProgress, addVocab, removeVocab, toggleLearned, resetAll]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore outside StoreProvider");
  return c;
}
