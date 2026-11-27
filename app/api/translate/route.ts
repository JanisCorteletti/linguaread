import { NextRequest, NextResponse } from "next/server";

// Proxy to the free MyMemory translation API with a server-side cache.
// No API key needed (anonymous quota applies); limits are handled gracefully.
const cache = new Map<string, string>();

const LANGS = new Set(["nl", "en", "de", "fr", "es"]);
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 60;
const hits = new Map<string, { count: number; reset: number }>();

// Best-effort per-instance limiter; resets on cold start, which is fine for a free tier.
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  const h = hits.get(ip);
  if (!h || h.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  return ++h.count > MAX_PER_WINDOW;
}

export async function GET(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "rate limited" }, { status: 429, headers: { "Retry-After": "60" } });

  const q = req.nextUrl.searchParams.get("q")?.trim();
  const from = req.nextUrl.searchParams.get("from") ?? "nl";
  const to = req.nextUrl.searchParams.get("to") ?? "en";
  if (!q || q.length > 500 || !LANGS.has(from) || !LANGS.has(to))
    return NextResponse.json({ error: "bad request" }, { status: 400 });

  const key = `${from}|${to}|${q.toLowerCase()}`;
  const hit = cache.get(key);
  if (hit) return NextResponse.json({ translation: hit, cached: true });

  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${from}|${to}`,
      { signal: AbortSignal.timeout(6000) }
    );
    if (res.status === 429) return NextResponse.json({ error: "rate limited" }, { status: 429 });
    const data = await res.json();
    const text: string | undefined = data?.responseData?.translatedText;
    if (!text || data.responseStatus !== 200 || /MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(text)) {
      return NextResponse.json({ error: "unavailable" }, { status: 503 });
    }
    if (cache.size > 2000) cache.clear();
    cache.set(key, text);
    return NextResponse.json({ translation: text });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
