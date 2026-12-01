import { limited } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Visitor counter backed by Upstash Redis (Vercel Marketplace → Upstash → Redis).
// Both env-var naming schemes are accepted. Without them the count is simply hidden.
const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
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
  const ip = (req.headers.get("x-forwarded-for") || "x").split(",")[0].trim();
  if (limited("visit:" + ip, 3, 60 * 60 * 1000)) return json(await redis(["GET", KEY]));
  return json(await redis(["INCR", KEY]));
}
