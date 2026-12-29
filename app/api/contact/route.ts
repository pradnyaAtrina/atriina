import nodemailer from "nodemailer";

const EMAIL = /^[^\s@<>,;:"()]+@[^\s@<>,;:"()]+\.[^\s@<>,;:"()]{2,}$/;
const MINUTE = 60_000;
const PER_VISITOR = { max: 5, window: 10 * MINUTE };
const EVERYONE = { max: 30, window: 60 * MINUTE };

// Kept in memory: each server instance counts separately, and a restart clears the counts.
const sent = new Map<string, number[]>();

function overLimit(key: string, { max, window }: { max: number; window: number }, now: number) {
  const recent = (sent.get(key) ?? []).filter((t) => now - t < window);
  sent.set(key, recent);
  return recent.length >= max;
}

const fail = (status: number) => Response.json({ ok: false }, { status });

export async function POST(req: Request) {
  // Requiring JSON stops plain HTML forms on other sites from posting here.
  if (!req.headers.get("content-type")?.startsWith("application/json")) return fail(415);
  const raw = await req.text().catch(() => "");
  if (raw.length > 20_000) return fail(413);
  let data;
  try { data = JSON.parse(raw); } catch { return fail(400); }

  const { subject, text, email, website, elapsed } = data ?? {};
  // Bots fill the hidden "website" field, or submit faster than a person can type.
  if (website !== "" || typeof elapsed !== "number" || elapsed < 3000) return fail(400);
  if (typeof subject !== "string" || typeof text !== "string" || typeof email !== "string") return fail(400);
  const cleanSubject = subject.replace(/[\x00-\x1f\x7f]+/g, " ").trim();
  if (!cleanSubject || cleanSubject.length > 200 || !text.trim() || text.length > 5000) return fail(400);
  if (email.length > 254 || !EMAIL.test(email)) return fail(400);

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return fail(503);

  const now = Date.now();
  if (sent.size > 1000) for (const [k, times] of sent) if (times.every((t) => now - t >= EVERYONE.window)) sent.delete(k);
  const visitor = "ip:" + (req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown");
  if (overLimit(visitor, PER_VISITOR, now) || overLimit("all", EVERYONE, now)) return fail(429);
  sent.get(visitor)!.push(now);
  sent.get("all")!.push(now);

  const port = Number(SMTP_PORT) || 587;
  try {
    await nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: port !== 465, // never send the password unencrypted
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    }).sendMail({
      from: { name: "Atrina website", address: SMTP_USER },
      to: CONTACT_TO || "sales@atriina.com",
      replyTo: email,
      subject: cleanSubject,
      text,
    });
    return Response.json({ ok: true });
  } catch (e) {
    const { code, responseCode } = e as { code?: string; responseCode?: number };
    console.error("Contact form: email not sent.", code ?? "", responseCode ?? "");
    return fail(502);
  }
}
