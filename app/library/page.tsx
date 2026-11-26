"use client";

import Link from "next/link";
import { BOOKS } from "@/lib/books";
import { useStore } from "@/lib/store";
import { BookCard } from "@/components/BookCard";

export default function LibraryPage() {
  const { library, progress, removeFromLibrary } = useStore();
  const books = BOOKS.filter((b) => library.includes(b.id));
  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
      <h1 className="mb-6 font-serif text-3xl font-semibold">My Library</h1>
      {books.length === 0 ? (
        <p className="text-muted">
          Your library is empty.{" "}
          <Link className="text-accent" href="/explore">
            Explore books
          </Link>
        </p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {books.map((b) => {
            const p = progress[b.id];
            const pct = p ? Math.round(((p.page + 1) / Math.max(p.totalPages, 1)) * 100) : undefined;
            return <BookCard key={b.id} book={b} inLibrary onRemove={() => removeFromLibrary(b.id)} progressPct={pct} />;
          })}
        </div>
      )}
    </div>
  );
}
