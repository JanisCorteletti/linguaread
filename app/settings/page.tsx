"use client";

import { useStore } from "@/lib/store";
import { CEFR_LEVELS, LANGUAGES, type Cefr, type LangCode } from "@/lib/types";

const sel = "w-full rounded-xl border border-line bg-card px-3 py-2.5 outline-none focus:border-accent";

export default function SettingsPage() {
  const { settings, updateSettings, resetAll } = useStore();
  return (
    <div className="mx-auto max-w-xl px-5 py-8 sm:px-8">
      <h1 className="mb-6 font-serif text-3xl font-semibold">Settings</h1>
      <div className="space-y-5 rounded-2xl border border-line bg-card p-6">
        <label className="block text-sm font-medium">
          I&apos;m learning
          <select className={`${sel} mt-1`} value={settings.learning} onChange={(e) => updateSettings({ learning: e.target.value as LangCode })}>
            {LANGUAGES.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          I already understand
          <select className={`${sel} mt-1`} value={settings.native} onChange={(e) => updateSettings({ native: e.target.value as LangCode })}>
            {LANGUAGES.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          My CEFR level
          <select className={`${sel} mt-1`} value={settings.level} onChange={(e) => updateSettings({ level: e.target.value as Cefr })}>
            {CEFR_LEVELS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
        {settings.learning === settings.native && (
          <p className="text-sm text-amber-600">Learning and known language are the same — translations won&apos;t be useful.</p>
        )}
        {settings.learning !== "nl" || settings.native !== "en" ? (
          <p className="text-sm text-muted">
            Offline dictionary currently covers Dutch → English. Other pairs use the free online translator (rate limits apply).
          </p>
        ) : null}
        <label className="flex items-center justify-between text-sm font-medium">
          Dark reading mode
          <input type="checkbox" className="h-5 w-5 accent-[var(--accent)]" checked={settings.dark} onChange={(e) => updateSettings({ dark: e.target.checked })} />
        </label>
        <label className="block text-sm font-medium">
          Reading text size ({settings.fontSize}px)
          <input type="range" min={14} max={32} step={2} className="mt-1 w-full accent-[var(--accent)]" value={settings.fontSize} onChange={(e) => updateSettings({ fontSize: +e.target.value })} />
        </label>
      </div>
      <button
        onClick={() => confirm("Delete all progress, vocabulary and settings from this device?") && resetAll()}
        className="mt-6 text-sm text-red-600"
      >
        Reset all local data
      </button>
    </div>
  );
}
