"use client";

import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import type { VocabEntry } from "@/lib/types";

const sel = "rounded-xl border border-line bg-card px-3 py-2 text-sm outline-none focus:border-accent";

function Flashcards({ cards, onClose }: { cards: VocabEntry[]; onClose: () => void }) {
  const { toggleLearned } = useStore();
  const [queue, setQueue] = useState(cards.map((c) => c.id));
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const card = cards.find((c) => c.id === queue[0]);

  if (!card)
    return (
      <div className="rounded-2xl border border-line bg-card p-10 text-center">
        <div className="text-5xl">🎉</div>
        <h2 className="mt-3 font-serif text-2xl font-semibold">Session complete</h2>
        <p className="text-muted">You marked {known} word(s) as learned.</p>
        <button onClick={onClose} className="mt-5 rounded-full bg-accent px-5 py-2 text-accent-ink">
          Back to vocabulary
        </button>
      </div>
    );

  const answer = (gotIt: boolean) => {
    setFlipped(false);
    if (gotIt) {
      toggleLearned(card.id);
      setKnown((k) => k + 1);
      setQueue((q) => q.slice(1));
    } else setQueue((q) => [...q.slice(1), q[0]]);
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm text-muted">
        <button onClick={onClose}>← Exit</button>
        <span>{queue.length} left</span>
      </div>
      <button
        onClick={() => setFlipped((f) => !f)}
        className="card-shadow grid min-h-72 w-full place-items-center rounded-3xl border border-line bg-card p-8 text-center"
      >
        {!flipped ? (
          <div>
            <div className="font-serif text-4xl font-semibold">{card.word}</div>
            <p className="mt-6 text-sm text-muted">Tap to reveal</p>
          </div>
        ) : (
          <div>
            <div className="font-serif text-3xl font-semibold text-accent">{card.translation}</div>
            <p className="mt-2 text-sm text-muted">
              {card.lemma} · {card.pos}
            </p>
            <p className="mt-5 italic">{card.example}</p>
            {card.exampleTranslation && <p className="text-sm text-muted">{card.exampleTranslation}</p>}
          </div>
        )}
      </button>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button onClick={() => answer(false)} className="rounded-full border border-line py-3 font-medium" disabled={!flipped}>
          Again
        </button>
        <button onClick={() => answer(true)} className="rounded-full bg-accent py-3 font-medium text-accent-ink disabled:opacity-50" disabled={!flipped}>
          I know it ✓
        </button>
      </div>
    </div>
  );
}

export default function VocabularyPage() {
  const { vocab, removeVocab, toggleLearned } = useStore();
  const [q, setQ] = useState("");
  const [book, setBook] = useState("all");
  const [when, setWhen] = useState("all");
  const [status, setStatus] = useState("all");
  const [study, setStudy] = useState(false);

  const [since, setSince] = useState(0);
  const books = useMemo(() => [...new Map(vocab.map((v) => [v.bookId, v.bookTitle])).entries()], [vocab]);
  const filtered = vocab.filter((v) => {
    const t = q.toLowerCase();
    return (
      (!t || v.word.toLowerCase().includes(t) || v.translation.toLowerCase().includes(t) || v.lemma.toLowerCase().includes(t)) &&
      (book === "all" || v.bookId === book) &&
      new Date(v.added).getTime() >= since &&
      (status === "all" || (status === "learned") === v.learned)
    );
  });
  const toStudy = filtered.filter((v) => !v.learned);

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold">My Vocabulary</h1>
          <p className="text-muted">
            {vocab.length} saved · {vocab.filter((v) => v.learned).length} learned
          </p>
        </div>
        {!study && (
          <button
            onClick={() => setStudy(true)}
            disabled={!toStudy.length}
            className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-ink disabled:opacity-40"
          >
            🃏 Flashcards ({toStudy.length})
          </button>
        )}
      </div>

      {study ? (
        <Flashcards cards={toStudy} onClose={() => setStudy(false)} />
      ) : (
        <>
          <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <input
              className={`${sel} col-span-2 sm:col-span-4`}
              placeholder="Search words or translations…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <select className={sel} value={book} onChange={(e) => setBook(e.target.value)} aria-label="Book">
              <option value="all">All books</option>
              {books.map(([id, t]) => (
                <option key={id} value={id}>
                  {t}
                </option>
              ))}
            </select>
            <select
              className={sel}
              value={when}
              onChange={(e) => {
                const days = { all: 0, today: 1, week: 7, month: 30 }[e.target.value as "all"] ?? 0;
                setWhen(e.target.value);
                setSince(days ? Date.now() - days * 86400000 : 0);
              }}
              aria-label="Date"
            >
              <option value="all">Any date</option>
              <option value="today">Today</option>
              <option value="week">Past 7 days</option>
              <option value="month">Past 30 days</option>
            </select>
            <select className={sel} value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
              <option value="all">All words</option>
              <option value="learning">Still learning</option>
              <option value="learned">Learned</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line bg-card p-6 text-muted">
              {vocab.length ? "No words match." : "No words yet. Tap a word while reading and save it."}
            </p>
          ) : (
            <ul className="space-y-3">
              {filtered.map((v) => (
                <li key={v.id} className="card-shadow rounded-2xl border border-line bg-card p-4">
                  <div className="flex items-start gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className={`font-serif text-xl font-semibold ${v.learned ? "line-through opacity-60" : ""}`}>{v.word}</span>
                        <span className="text-accent">{v.translation}</span>
                      </div>
                      <div className="text-xs text-muted">
                        {v.lemma !== v.word.toLowerCase() && <>base: {v.lemma} · </>}
                        {v.pos} · {v.bookTitle} · {new Date(v.added).toLocaleDateString()}
                      </div>
                      <p className="mt-1 text-sm italic">{v.example}</p>
                      {v.exampleTranslation && <p className="text-sm text-muted">{v.exampleTranslation}</p>}
                    </div>
                    <div className="flex flex-col gap-1">
                      <button
                        onClick={() => toggleLearned(v.id)}
                        className={`rounded-full border px-3 py-1 text-xs ${v.learned ? "border-emerald-500 text-emerald-600" : "border-line text-muted"}`}
                      >
                        {v.learned ? "✓ Learned" : "Mark learned"}
                      </button>
                      <button onClick={() => removeVocab(v.id)} className="rounded-full border border-line px-3 py-1 text-xs text-muted hover:text-red-600">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
