"use client";

import Link from "next/link";
import { BOOKS, getBook } from "@/lib/books";
import { useStore } from "@/lib/store";
import { BookCard, BookCover, LevelBadge } from "@/components/BookCard";
import { langName } from "@/lib/types";

export default function Home() {
  const { settings, progress, library, vocab, addToLibrary, ready } = useStore();
  const continuing = Object.values(progress)
    .filter((p) => !p.completed && getBook(p.bookId))
    .sort((a, b) => b.lastRead.localeCompare(a.lastRead));
  const recommended = BOOKS.filter(
    (b) => b.language === settings.learning && b.cefr === settings.level
  );
  const fallback = recommended.length ? recommended : BOOKS.filter((b) => b.language === settings.learning);

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
      <header className="mb-8">
        <p className="text-sm text-muted">
          Learning {langName(settings.learning)} · {settings.level}
        </p>
        <h1 className="font-serif text-3xl font-semibold sm:text-4xl">Welkom terug 👋</h1>
        <p className="mt-1 text-muted">Pick up where you left off, or find your next story.</p>
      </header>

      <section className="mb-10">
        <h2 className="mb-3 font-serif text-xl font-semibold">Continue Reading</h2>
        {ready && continuing.length ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {continuing.slice(0, 2).map((p) => {
              const b = getBook(p.bookId)!;
              const pct = Math.round(((p.page + 1) / Math.max(p.totalPages, 1)) * 100);
              return (
                <Link key={p.bookId} href={`/read/${b.id}`} className="card-shadow flex gap-4 rounded-2xl border border-line bg-card p-4 transition hover:-translate-y-0.5">
                  <div className="w-20 shrink-0">
                    <BookCover book={b} />
                  </div>
                  <div className="flex flex-1 flex-col justify-center">
                    <h3 className="font-serif text-lg font-semibold">{b.title}</h3>
                    <p className="text-sm text-muted">
                      Page {p.page + 1} of {p.totalPages}
                    </p>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-line">
                      <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="mt-3 text-sm font-medium text-accent">Continue reading →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-line bg-card p-6 text-muted">
            You haven&apos;t started a book yet.{" "}
            <Link href="/explore" className="font-medium text-accent">
              Explore books →
            </Link>
          </div>
        )}
      </section>

      <section className="mb-10 grid grid-cols-3 gap-3">
        {[
          ["Books in library", library.length],
          ["Words saved", vocab.length],
          ["Words learned", vocab.filter((v) => v.learned).length],
        ].map(([l, n]) => (
          <div key={l} className="rounded-2xl border border-line bg-card p-4 text-center">
            <div className="font-serif text-3xl font-semibold text-accent">{n}</div>
            <div className="text-xs text-muted">{l}</div>
          </div>
        ))}
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-serif text-xl font-semibold">
            Recommended for {settings.level} {langName(settings.learning)}
          </h2>
          <Link href="/explore" className="text-sm text-accent">
            See all
          </Link>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {fallback.map((b) => (
            <BookCard key={b.id} book={b} inLibrary={library.includes(b.id)} onAdd={() => addToLibrary(b.id)} />
          ))}
        </div>
        <p className="mt-3 text-xs text-muted">
          <LevelBadge book={BOOKS[0]} /> means the level comes from the source. “Estimated” levels are calculated by LinguaRead and may differ.
        </p>
      </section>
    </div>
  );
}
