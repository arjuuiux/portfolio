import { CHIMP_SYSTEM } from "@/lib/chimp-prompt";
import { limited } from "@/lib/rate-limit";

export const runtime = "nodejs";

/*
 * Chimp chat → Groq (free tier, OpenAI-compatible API). Get a free key at console.groq.com.
 * Env: GROQ_API_KEY (required), GROQ_MODEL (optional), GROQ_BASE_URL (optional, for testing).
 */
const BASE = process.env.GROQ_BASE_URL || "https://api.groq.com/openai/v1";
const PRIMARY = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
const BACKUP = "llama-3.1-8b-instant"; // bigger daily allowance; used if the primary is rate-limited or unavailable

type Msg = { role: "user" | "assistant"; content: string };

function clean(input: unknown): Msg[] | null {
  if (!Array.isArray(input)) return null;
  const out: Msg[] = [];
  for (const m of input.slice(-12)) {
    if (!m || (m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string") return null;
    const content = m.content.trim().slice(0, 400);
    if (!content) return null;
    out.push({ role: m.role, content });
  }
  while (out.length && out[0].role !== "user") out.shift();
  return out.length && out[out.length - 1].role === "user" ? out : null;
}

function call(model: string, messages: Msg[], key: string) {
  return fetch(`${BASE}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      stream: true,
      max_tokens: 220,
      temperature: 0.8,
      messages: [{ role: "system", content: CHIMP_SYSTEM }, ...messages],
    }),
  });
}

export async function POST(req: Request) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return Response.json({ code: "none" }, { status: 503 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "anon";
  if (limited(`chat:${ip}`, 20, 10 * 60_000)) {
    return Response.json({ code: "rate_limited" }, { status: 429 });
  }
  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ code: "bad_request" }, { status: 400 });
  }
  const messages = clean(body.messages);
  if (!messages) return Response.json({ code: "bad_request" }, { status: 400 });

  let upstream: Response | null = null;
  let failStatus = 0;
  let failDetail = "";
  for (const model of [PRIMARY, BACKUP]) {
    try {
      const r = await call(model, messages, key);
      if (r.ok && r.body) {
        upstream = r;
        break;
      }
      failStatus = r.status;
      failDetail = (await r.text().catch(() => "")).slice(0, 300);
      console.error("groq error", model, failStatus, failDetail);
      if (failStatus === 401 || failStatus === 403) break; // a bad key will fail on every model
    } catch (e) {
      failDetail = String(e).slice(0, 200);
      console.error("groq fetch failed", model, failDetail);
    }
  }
  if (!upstream || !upstream.body) {
    // Groq's own message (e.g. "Invalid API Key") contains no secrets; it is returned to help debugging.
    const code = failStatus === 429 ? "rate_limited" : failStatus === 401 || failStatus === 403 ? "auth" : "error";
    return Response.json({ code, status: failStatus, detail: failDetail }, { status: failStatus === 429 ? 429 : 502 });
  }

  const enc = new TextEncoder();
  const dec = new TextDecoder();
  const reader = upstream.body.getReader();
  return new Response(
    new ReadableStream({
      async start(controller) {
        let buf = "";
        try {
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            buf += dec.decode(value, { stream: true });
            let nl;
            while ((nl = buf.indexOf("\n")) >= 0) {
              const line = buf.slice(0, nl).trim();
              buf = buf.slice(nl + 1);
              if (!line.startsWith("data:")) continue;
              const data = line.slice(5).trim();
              if (!data || data === "[DONE]") continue;
              try {
                const text = JSON.parse(data).choices?.[0]?.delta?.content;
                if (text) controller.enqueue(enc.encode(text));
              } catch {
                /* ignore partial/odd lines */
              }
            }
          }
        } catch {
          /* the client shows its friendly fallback if nothing arrived */
        }
        controller.close();
      },
    }),
    { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } },
  );
}
