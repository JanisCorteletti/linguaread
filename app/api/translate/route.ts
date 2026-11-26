import { NextRequest, NextResponse } from "next/server";

// Proxy to the free MyMemory translation API with a server-side cache.
// No API key needed (anonymous quota applies); limits are handled gracefully.
const cache = new Map<string, string>();

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim();
  const from = req.nextUrl.searchParams.get("from") ?? "nl";
  const to = req.nextUrl.searchParams.get("to") ?? "en";
  if (!q || q.length > 500) return NextResponse.json({ error: "bad request" }, { status: 400 });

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
    cache.set(key, text);
    return NextResponse.json({ translation: text });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
