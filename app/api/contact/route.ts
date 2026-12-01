import { limited } from "@/lib/rate-limit";

export const runtime = "nodejs";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ code: "none" }, { status: 503 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "anon";
  if (limited(`contact:${ip}`, 5, 60 * 60_000)) {
    return Response.json({ code: "rate_limited" }, { status: 429 });
  }

  let data: { phone?: unknown; need?: unknown };
  try {
    data = await req.json();
  } catch {
    return Response.json({ code: "bad_request" }, { status: 400 });
  }
  const phone = typeof data.phone === "string" ? data.phone.trim().slice(0, 32) : "";
  const need = typeof data.need === "string" ? data.need.trim().slice(0, 80) : "";
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15 || !/^[+\d\s()\-.]+$/.test(phone) || !need) {
    return Response.json({ code: "bad_request" }, { status: 400 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || "arjunpc.am@gmail.com"],
      subject: `New enquiry: ${need}`,
      html: `<p><b>Needs:</b> ${esc(need)}</p><p><b>Phone:</b> ${esc(phone)}</p><p><a href="https://wa.me/${digits}">Open in WhatsApp</a></p>`,
      text: `Needs: ${need}\nPhone: ${phone}\nhttps://wa.me/${digits}`,
    }),
  });
  if (!res.ok) return Response.json({ code: "send_failed" }, { status: 502 });
  return Response.json({ ok: true });
}
