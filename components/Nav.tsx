"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/library", label: "My Library", icon: "📚" },
  { href: "/explore", label: "Explore Books", icon: "🧭" },
  { href: "/vocabulary", label: "My Vocabulary", icon: "🔖" },
  { href: "/progress", label: "Reading Progress", icon: "📈" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
];

export default function Nav() {
  const path = usePathname();
  if (path.startsWith("/read/")) return null;
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  return (
    <>
      <aside className="hidden md:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-line bg-card px-5 py-8">
        <Link href="/" className="mb-10 flex items-center gap-2 font-serif text-2xl font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-accent-ink">L</span>
          LinguaRead
        </Link>
        <nav className="flex flex-col gap-1">
          {ITEMS.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active(i.href) ? "bg-accent-soft text-accent" : "text-muted hover:bg-accent-soft/60"
              }`}
            >
              <span>{i.icon}</span>
              {i.label}
            </Link>
          ))}
        </nav>
        <p className="mt-auto text-xs text-muted">Free to read. Free to learn.</p>
      </aside>
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 flex justify-around border-t border-line bg-card/95 backdrop-blur px-1 py-2">
        {ITEMS.map((i) => (
          <Link
            key={i.href}
            href={i.href}
            aria-label={i.label}
            className={`flex flex-col items-center rounded-lg px-2 py-1 text-[10px] ${active(i.href) ? "text-accent" : "text-muted"}`}
          >
            <span className="text-lg">{i.icon}</span>
            {i.label.replace("My ", "").replace(" Books", "").replace("Reading ", "")}
          </Link>
        ))}
      </nav>
    </>
  );
}
