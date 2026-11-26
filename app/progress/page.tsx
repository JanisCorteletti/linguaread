"use client";

import { getBook } from "@/lib/books";
import { useStore } from "@/lib/store";

const fmt = (s: number) => {
  const m = Math.floor(s / 60);
  return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : m > 0 ? `${m} min` : `${s}s`;
};

export default function ProgressPage() {
  const { progress, vocab } = useStore();
  const all = Object.values(progress).filter((p) => getBook(p.bookId));
  const stats: [string, string | number][] = [
    ["Books started", all.length],
    ["Books completed", all.filter((p) => p.completed).length],
    ["Pages read", all.reduce((a, p) => a + p.pagesRead.length, 0)],
    ["Reading time", fmt(all.reduce((a, p) => a + p.seconds, 0))],
    ["Words saved", vocab.length],
    ["Words learned", vocab.filter((v) => v.learned).length],
  ];
  return (
    <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
      <h1 className="mb-6 font-serif text-3xl font-semibold">Reading Progress</h1>
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(([l, n]) => (
          <div key={l} className="card-shadow rounded-2xl border border-line bg-card p-4">
            <div className="font-serif text-3xl font-semibold text-accent">{n}</div>
            <div className="text-sm text-muted">{l}</div>
          </div>
        ))}
      </div>
      <h2 className="mb-3 font-serif text-xl font-semibold">By book</h2>
      {all.length === 0 && <p className="text-muted">Open a book to start tracking your progress.</p>}
      <ul className="space-y-3">
        {all.map((p) => {
          const b = getBook(p.bookId)!;
          const pct = Math.round(((p.page + 1) / p.totalPages) * 100);
          return (
            <li key={p.bookId} className="rounded-2xl border border-line bg-card p-4">
              <div className="flex justify-between">
                <span className="font-serif font-semibold">{b.title}</span>
                <span className="text-sm text-muted">{p.completed ? "✓ Completed" : `${pct}%`}</span>
              </div>
              <div className="my-2 h-2 overflow-hidden rounded-full bg-line">
                <div className="h-full bg-accent" style={{ width: `${p.completed ? 100 : pct}%` }} />
              </div>
              <div className="text-xs text-muted">
                Page {p.page + 1}/{p.totalPages} · {p.pagesRead.length} pages read · {fmt(p.seconds)} · last read{" "}
                {new Date(p.lastRead).toLocaleDateString()}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
