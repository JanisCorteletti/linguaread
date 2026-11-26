"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { getBook } from "@/lib/books";
import { paginate } from "@/lib/paginate";
import { useStore } from "@/lib/store";
import { estimateDifficulty } from "@/lib/difficulty";
import { lookupWord, sentenceAround } from "@/lib/translate";
import type { WordInfo } from "@/lib/types";
import { BookCover, LevelBadge } from "@/components/BookCard";

interface Selection {
  key: string;
  word: string;
  sentence: string;
}

export default function Reader({ id }: { id: string }) {
  const book = getBook(id);
  const store = useStore();
  const { settings, progress, vocab, ready, saveProgress, addVocab, updateSettings } = store;

  const pages = useMemo(() => (book ? paginate(book) : []), [book]);
  const [page, setPage] = useState(0);
  const [restored, setRestored] = useState(false);
  const [sel, setSel] = useState<Selection | null>(null);
  const [info, setInfo] = useState<WordInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const reqRef = useRef(0);
  const secondsRef = useRef(0);

  // Restore last page once state is loaded.
  useEffect(() => {
    if (!ready || restored || !book) return;
    const p = progress[book.id];
    if (p) setPage(Math.min(p.page, pages.length - 1)); // eslint-disable-line react-hooks/set-state-in-effect
    setRestored(true);
  }, [ready, restored, book, progress, pages.length]);

  // Persist position whenever the page changes.
  useEffect(() => {
    if (!restored || !book) return;
    saveProgress({
      bookId: book.id,
      page,
      totalPages: pages.length,
      pagesRead: [page],
      ...(page === pages.length - 1 ? { completed: true } : {}),
    });
  }, [page, restored, book, pages.length, saveProgress]);

  // Reading time: count seconds while the tab is visible.
  useEffect(() => {
    if (!restored || !book) return;
    const t = setInterval(() => {
      if (document.visibilityState === "visible") secondsRef.current += 1;
      if (secondsRef.current >= 10) {
        saveProgress({ bookId: book.id }, secondsRef.current);
        secondsRef.current = 0;
      }
    }, 1000);
    return () => {
      clearInterval(t);
      if (secondsRef.current) saveProgress({ bookId: book.id }, secondsRef.current);
      secondsRef.current = 0;
    };
  }, [restored, book, saveProgress]);

  const next = () => {
    setSel(null);
    setPage((p) => Math.min(pages.length - 1, p + 1));
  };
  const prev = () => {
    setSel(null);
    setPage((p) => Math.max(0, p - 1));
  };

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "Escape") setSel(null);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  const savedWords = useMemo(
    () => new Set(vocab.filter((v) => v.bookId === id).map((v) => v.word.toLowerCase())),
    [vocab, id]
  );

  if (!book) {
    return (
      <div className="fixed inset-0 grid place-items-center bg-paper">
        <div className="text-center">
          <p className="mb-3">Book not found.</p>
          <Link href="/explore" className="text-accent">
            Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  const cur = pages[page];
  const pct = Math.round(((page + 1) / pages.length) * 100);
  const chapterLevel = estimateDifficulty(cur.paragraphs.join(" "), book.language).level;

  const onWord = async (key: string, word: string, sentence: string) => {
    if (sel?.key === key) {
      setSel(null);
      return;
    }
    const my = ++reqRef.current;
    setSel({ key, word, sentence });
    setInfo(null);
    setLoading(true);
    const result = await lookupWord({ word, sentence, from: book.language, to: settings.native });
    if (my === reqRef.current) {
      setInfo(result);
      setLoading(false);
    }
  };

  const alreadySaved = info
    ? vocab.some((v) => v.bookId === book.id && v.word.toLowerCase() === info.word.toLowerCase())
    : false;

  const speak = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = book.language;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-paper" onClick={() => setSel(null)}>
      <header className="flex items-center gap-3 border-b border-line bg-card px-4 py-2.5" onClick={(e) => e.stopPropagation()}>
        <Link href="/library" className="rounded-lg px-2 py-1 text-sm text-muted hover:bg-accent-soft" aria-label="Back to library">
          ← Library
        </Link>
        <div className="hidden w-8 sm:block">
          <BookCover book={book} className="!rounded-md !p-0 [&>div]:hidden" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate font-serif font-semibold leading-tight">{book.title}</div>
          <div className="truncate text-xs text-muted">{book.author}</div>
        </div>
        <span className="hidden sm:inline">
          <LevelBadge book={book} />
        </span>
        <button
          onClick={() => updateSettings({ fontSize: Math.max(14, settings.fontSize - 2) })}
          className="rounded-lg px-2 py-1 text-sm hover:bg-accent-soft"
          aria-label="Smaller text"
        >
          A−
        </button>
        <button
          onClick={() => updateSettings({ fontSize: Math.min(32, settings.fontSize + 2) })}
          className="rounded-lg px-2 py-1 text-base hover:bg-accent-soft"
          aria-label="Larger text"
        >
          A+
        </button>
        <button
          onClick={() => updateSettings({ dark: !settings.dark })}
          className="rounded-lg px-2 py-1 hover:bg-accent-soft"
          aria-label="Toggle dark mode"
        >
          {settings.dark ? "☀️" : "🌙"}
        </button>
      </header>

      <div className="h-1 bg-line">
        <div className="h-full bg-accent transition-all" style={{ width: `${pct}%` }} />
      </div>

      <div className="flex-1 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <article className="mx-auto max-w-2xl px-6 py-8" onClick={() => setSel(null)}>
          <p className="mb-1 text-xs uppercase tracking-widest text-muted">
            {cur.chapterTitle.split(" – ")[0]} · this page ≈ {chapterLevel} (estimated)
          </p>
          <h2 className="mb-6 font-serif text-2xl font-semibold">{cur.chapterTitle.split(" – ")[1] ?? cur.chapterTitle}</h2>
          <div className="font-serif leading-[1.85]" style={{ fontSize: settings.fontSize }}>
            {cur.paragraphs.map((para, pi) => {
              const parts = para.match(/[\p{L}'’-]+|[^\p{L}'’-]+/gu) ?? [];
              let offset = 0;
              return (
                <p key={pi} className="mb-5">
                  {parts.map((t, ti) => {
                    const start = offset;
                    offset += t.length;
                    if (!/^[\p{L}]/u.test(t)) return <span key={ti}>{t}</span>;
                    const key = `${page}-${pi}-${ti}`;
                    const cls = `word${sel?.key === key ? " active" : ""}${savedWords.has(t.toLowerCase()) ? " saved" : ""}`;
                    return (
                      <span
                        key={ti}
                        className={cls}
                        role="button"
                        tabIndex={0}
                        onClick={(e) => {
                          e.stopPropagation();
                          onWord(key, t, sentenceAround(para, t, start));
                        }}
                        onKeyDown={(e) => e.key === "Enter" && onWord(key, t, sentenceAround(para, t, start))}
                      >
                        {t}
                      </span>
                    );
                  })}
                </p>
              );
            })}
          </div>
          <p className="mt-8 text-center text-xs text-muted">Tap any word for its translation.</p>
        </article>
      </div>

      <footer className="flex items-center justify-between gap-3 border-t border-line bg-card px-4 py-3" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={prev}
          disabled={page === 0}
          className="rounded-full border border-line px-4 py-2 text-sm font-medium disabled:opacity-40"
        >
          ← Previous
        </button>
        <div className="text-center text-sm">
          <div className="font-medium">
            Page {page + 1} of {pages.length}
          </div>
          <div className="text-xs text-muted">{pct}% read</div>
        </div>
        <button
          onClick={next}
          disabled={page === pages.length - 1}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-ink disabled:opacity-40"
        >
          Next →
        </button>
      </footer>

      {sel && (
        <div
          className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-md p-3 sm:bottom-24 sm:right-6 sm:left-auto sm:p-0"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-label="Word translation"
        >
          <div className="card-shadow rounded-2xl border border-line bg-card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-serif text-2xl font-semibold">{sel.word}</div>
                {info && (info.lemma.toLowerCase() !== sel.word.toLowerCase() || info.pos !== "—") && (
                  <div className="text-sm text-muted">
                    {info.lemma.toLowerCase() !== sel.word.toLowerCase() && <>base form: <b>{info.lemma}</b> · </>}
                    {info.pos}
                  </div>
                )}
              </div>
              <button onClick={() => setSel(null)} className="rounded-full px-2 text-xl text-muted hover:bg-accent-soft" aria-label="Close">
                ×
              </button>
            </div>

            {loading || !info ? (
              <p className="mt-4 animate-pulse text-muted">Translating…</p>
            ) : (
              <>
                <div className="mt-3 flex items-center gap-2">
                  <div className="text-xl font-medium text-accent">
                    {info.translation || "No translation available (offline or rate-limited)"}
                  </div>
                </div>
                <div className="mt-1 flex items-center gap-2 text-sm text-muted">
                  {info.pronunciation && <span>/{info.pronunciation}/</span>}
                  <button onClick={() => speak(sel.word)} className="rounded-full border border-line px-2 py-0.5 text-xs hover:bg-accent-soft">
                    🔊 Listen
                  </button>
                  <span className="ml-auto text-[10px] uppercase">{info.source}</span>
                </div>

                <div className="mt-3 space-y-2 text-sm">
                  {info.context && (
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-muted">In this sentence</div>
                      <p className="italic">“{sel.sentence}”</p>
                      <p>{info.context}</p>
                    </div>
                  )}
                  {info.example && info.example !== sel.sentence && (
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-muted">Example</div>
                      <p>{info.example}</p>
                      <p className="text-muted">{info.exampleTranslation}</p>
                    </div>
                  )}
                </div>

                <button
                  disabled={alreadySaved || !info.translation}
                  onClick={() =>
                    addVocab({
                      word: info.word,
                      translation: info.translation,
                      lemma: info.lemma,
                      pos: info.pos,
                      example: info.example,
                      exampleTranslation: info.exampleTranslation,
                      bookId: book.id,
                      bookTitle: book.title,
                    })
                  }
                  className="mt-4 w-full rounded-full bg-accent py-2.5 text-sm font-medium text-accent-ink disabled:opacity-60"
                >
                  {alreadySaved ? "✓ Saved to vocabulary" : "+ Save to vocabulary"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
