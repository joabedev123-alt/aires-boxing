import { NextResponse } from "next/server";
import { schemas, type FormKind } from "./forms";

const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
// Em memória: suficiente para uma instância. Em várias instâncias, trocar por um armazenamento compartilhado.
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

const reply = (code: string, status: number) => NextResponse.json({ code }, { status });

export async function handleForm(request: Request, kind: FormKind) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return reply("rate", 429);

  const raw = await request.text();
  if (raw.length > 10_000) return reply("invalid", 413);
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return reply("invalid", 400); }

  const parsed = schemas[kind].safeParse(body);
  if (!parsed.success) return reply("invalid", 422);
  const { website, consent, ...data } = parsed.data;
  if (website) return reply("ok", 200); // robô: descarta sem avisar
  void consent;

  const { EMAIL_API_KEY, EMAIL_FROM, CONTACT_EMAIL } = process.env;
  if (!EMAIL_API_KEY || !EMAIL_FROM || !CONTACT_EMAIL) return reply("unavailable", 503);

  const clean = (v: string) => v.replace(/[\r\n]+/g, " ").slice(0, 150);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${EMAIL_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: CONTACT_EMAIL,
        reply_to: data.email,
        subject: `[Aires Boxing] ${kind === "contact" ? "Training request" : "Partnership"} — ${clean(data.fullName)}`,
        text: Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[${kind}] email provider returned ${res.status}`); // sem dados pessoais no log
      return reply("failed", 502);
    }
  } catch (error) {
    console.error(`[${kind}] email request failed: ${(error as Error).name}`);
    return reply("failed", 502);
  }
  return reply("ok", 200);
}
