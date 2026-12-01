import { limited } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Visitor counter backed by Upstash Redis (Vercel Marketplace → Upstash → Redis).
// Both env-var naming schemes are accepted. Without them the count is simply hidden.
// Vercel may add a prefix to the variable names (e.g. STORAGE_KV_REST_API_URL), so match by suffix.
function env(re: RegExp): string {
  for (const [k, v] of Object.entries(process.env)) if (v && re.test(k) && !/READ_ONLY/.test(k)) return v;
  return "";
}
const URL_ = env(/(KV_REST_API_URL|UPSTASH_REDIS_REST_URL)$/);
const TOKEN = env(/(KV_REST_API_TOKEN|UPSTASH_REDIS_REST_TOKEN)$/);
const KEY = "designerchimp:visitors";

async function redis(cmd: string[]): Promise<number | null> {
  try {
    const r = await fetch(URL_, {
      method: "POST",
      headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify(cmd),
      cache: "no-store",
    });
    if (!r.ok) return null;
    const j = (await r.json()) as { result?: number | string | null };
    const n = Number(j.result ?? 0);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

const json = (count: number | null) =>
  Response.json({ count }, { headers: { "Cache-Control": "no-store" } });

// GET: read the current count.
export async function GET() {
  if (!URL_ || !TOKEN) return json(null);
  return json(await redis(["GET", KEY]));
}

// POST: count one new visitor (the browser calls this once per visitor).
export async function POST(req: Request) {
  if (!URL_ || !TOKEN) return json(null);
  const ua = req.headers.get("user-agent") || "";
  if (/bot|crawl|spider|headless|lighthouse|vercel|preview|slurp|facebookexternalhit|whatsapp|telegram/i.test(ua))
    return json(await redis(["GET", KEY]));
  const ip = (req.headers.get("x-forwarded-for") || "x").split(",")[0].trim();
  if (limited("visit:" + ip, 3, 60 * 60 * 1000)) return json(await redis(["GET", KEY]));
  return json(await redis(["INCR", KEY]));
}
