"use client";

import { useMemo, useState } from "react";
import { BOOKS } from "@/lib/books";
import { useStore } from "@/lib/store";
import { BookCard } from "@/components/BookCard";
import { CEFR_LEVELS, LANGUAGES } from "@/lib/types";
import { bookStats, lengthCategory } from "@/lib/paginate";

const sel =
  "rounded-xl border border-line bg-card px-3 py-2 text-sm text-ink outline-none focus:border-accent";

export default function ExplorePage() {
  const { settings, library, addToLibrary } = useStore();
  const [lang, setLang] = useState<string>(settings.learning);
  const [level, setLevel] = useState<string>(settings.level);
  const [genre, setGenre] = useState("all");
  const [author, setAuthor] = useState("all");
  const [length, setLength] = useState("all");
  const [source, setSource] = useState("all");

  const genres = useMemo(() => [...new Set(BOOKS.map((b) => b.genre))], []);
  const authors = useMemo(() => [...new Set(BOOKS.map((b) => b.author))], []);

  const results = BOOKS.filter(
    (b) =>
      (lang === "all" || b.language === lang) &&
      (level === "all" || b.cefr === level) &&
      (genre === "all" || b.genre === genre) &&
      (author === "all" || b.author === author) &&
      (source === "all" || b.cefrSource === source) &&
      (length === "all" || lengthCategory(bookStats(b).words) === length)
  );

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
      <h1 className="font-serif text-3xl font-semibold">Explore Books</h1>
      <p className="mb-5 text-muted">Free, legally available books only (public domain or openly licensed).</p>

      <div className="mb-3 flex flex-wrap gap-2">
        <button
          onClick={() => {
            setLang(settings.learning);
            setLevel("B1");
          }}
          className={`rounded-full px-4 py-2 text-sm font-medium ${level === "B1" && lang === settings.learning ? "bg-accent text-accent-ink" : "border border-accent text-accent"}`}
        >
          ★ B1 books only
        </button>
        <button
          onClick={() => {
            setLang("all");
            setLevel("all");
            setGenre("all");
            setAuthor("all");
            setLength("all");
            setSource("all");
          }}
          className="rounded-full border border-line px-4 py-2 text-sm text-muted"
        >
          Clear filters
        </button>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        <select aria-label="Language" className={sel} value={lang} onChange={(e) => setLang(e.target.value)}>
          <option value="all">All languages</option>
          {LANGUAGES.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
        <select aria-label="CEFR level" className={sel} value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="all">All levels</option>
          {CEFR_LEVELS.map((l) => (
            <option key={l.id} value={l.id}>
              {l.label}
            </option>
          ))}
        </select>
        <select aria-label="Genre" className={sel} value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="all">All genres</option>
          {genres.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
        <select aria-label="Author" className={sel} value={author} onChange={(e) => setAuthor(e.target.value)}>
          <option value="all">All authors</option>
          {authors.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
        <select aria-label="Book length" className={sel} value={length} onChange={(e) => setLength(e.target.value)}>
          <option value="all">Any length</option>
          <option value="short">Short</option>
          <option value="medium">Medium</option>
          <option value="long">Long</option>
        </select>
        <select aria-label="Grading" className={sel} value={source} onChange={(e) => setSource(e.target.value)}>
          <option value="all">Official + estimated</option>
          <option value="official">Official CEFR only</option>
          <option value="estimated">Estimated only</option>
        </select>
      </div>

      <p className="mb-3 text-sm text-muted">{results.length} book(s)</p>
      <div className="grid gap-4 lg:grid-cols-2">
        {results.map((b) => (
          <BookCard key={b.id} book={b} inLibrary={library.includes(b.id)} onAdd={() => addToLibrary(b.id)} />
        ))}
      </div>
      {results.length === 0 && <p className="text-muted">No books match these filters.</p>}
    </div>
  );
}
