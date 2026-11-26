import Link from "next/link";
import type { Book } from "@/lib/types";
import { bookStats } from "@/lib/paginate";
import { langName } from "@/lib/types";

export function BookCover({ book, className = "" }: { book: Book; className?: string }) {
  return (
    <div
      className={`relative aspect-[2/3] overflow-hidden rounded-xl p-4 text-white shadow-lg ${className}`}
      style={{ background: `linear-gradient(145deg, ${book.cover.from}, ${book.cover.to})` }}
    >
      <div className="absolute inset-y-0 left-0 w-2 bg-black/15" />
      <div className="pl-2 flex h-full flex-col justify-between">
        <span className="text-[10px] uppercase tracking-widest opacity-80">{book.author}</span>
        <span className="text-center text-5xl drop-shadow">{book.cover.emoji}</span>
        <span className="font-serif text-base font-semibold leading-tight drop-shadow">{book.title}</span>
      </div>
    </div>
  );
}

export function LevelBadge({ book }: { book: Book }) {
  const official = book.cefrSource === "official";
  return (
    <span
      title={official ? "CEFR level provided by the source" : "CEFR level estimated by LinguaRead's analyser"}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        official ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300" : "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
      }`}
    >
      {book.cefr} · {official ? "Official" : "Estimated"}
    </span>
  );
}

export function DifficultyMeter({ score }: { score: number }) {
  const dots = Math.max(1, Math.min(5, Math.ceil(score / 20)));
  return (
    <span className="inline-flex items-center gap-0.5" title={`Difficulty score ${score}/100`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`h-1.5 w-4 rounded-full ${i <= dots ? "bg-accent" : "bg-line"}`} />
      ))}
    </span>
  );
}

export function BookCard({
  book,
  inLibrary,
  onAdd,
  onRemove,
  progressPct,
}: {
  book: Book;
  inLibrary?: boolean;
  onAdd?: () => void;
  onRemove?: () => void;
  progressPct?: number;
}) {
  const s = bookStats(book);
  return (
    <article className="card-shadow flex gap-4 rounded-2xl border border-line bg-card p-4">
      <Link href={`/read/${book.id}`} className="w-24 shrink-0 sm:w-28">
        <BookCover book={book} />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <Link href={`/read/${book.id}`} className="font-serif text-lg font-semibold leading-snug hover:text-accent">
          {book.title}
        </Link>
        <p className="text-sm text-muted">{book.author}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <LevelBadge book={book} />
          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs text-accent">{book.genre}</span>
        </div>
        <p className="mt-2 line-clamp-3 text-sm text-ink/80">{book.description}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span>{langName(book.language)}</span>
          <span>⏱ ~{s.minutes} min</span>
          <span className="flex items-center gap-1">
            Difficulty <DifficultyMeter score={s.diff.score} />
          </span>
        </div>
        {progressPct !== undefined && (
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
            <div className="h-full bg-accent" style={{ width: `${progressPct}%` }} />
          </div>
        )}
        <div className="mt-auto flex gap-2 pt-3">
          <Link href={`/read/${book.id}`} className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-ink">
            {progressPct ? "Continue" : "Read"}
          </Link>
          {inLibrary ? (
            onRemove ? (
              <button onClick={onRemove} className="rounded-full border border-line px-4 py-1.5 text-sm text-muted hover:text-ink">
                Remove
              </button>
            ) : (
              <span className="rounded-full border border-line px-4 py-1.5 text-sm text-muted">✓ In library</span>
            )
          ) : (
            <button onClick={onAdd} className="rounded-full border border-accent px-4 py-1.5 text-sm font-medium text-accent hover:bg-accent-soft">
              + Add to My Library
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
