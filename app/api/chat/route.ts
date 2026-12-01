import Anthropic from "@anthropic-ai/sdk";
import { CHIMP_SYSTEM } from "@/lib/chimp-prompt";
import { limited } from "@/lib/rate-limit";

export const runtime = "nodejs";

const MODEL = process.env.CHAT_MODEL || "claude-haiku-5-5";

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

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ code: "none" }, { status: 503 });
  }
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

  const client = new Anthropic();
  const stream = client.messages.stream({
    model: MODEL,
    max_tokens: 220,
    system: CHIMP_SYSTEM,
    messages,
  });

  const enc = new TextEncoder();
  return new Response(
    new ReadableStream({
      async start(controller) {
        try {
          for await (const ev of stream) {
            if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") {
              controller.enqueue(enc.encode(ev.delta.text));
            }
          }
        } catch {
          /* client shows its friendly fallback if nothing arrived */
        }
        controller.close();
      },
    }),
    { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } },
  );
}
