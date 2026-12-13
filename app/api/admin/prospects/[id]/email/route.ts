import { NextResponse } from "next/server";
import type { Fingerprint } from "@/content/prospect";
import { adminRequest } from "@/lib/server/admin";
import { db, ensureSchema } from "@/lib/server/db";
import { configured } from "@/lib/server/env";
import { sameOrigin } from "@/lib/server/http";
import { AiError } from "@/lib/server/llm";
import { writeEmail, type Analysis } from "@/lib/server/prospect-ai";
import { clean, cleanMultiline, normEmail, validEmail } from "@/lib/server/security";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 90;

const json = (data: unknown, status = 200) => NextResponse.json(data, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });

/** Genera (o regenera) el email de aproximación de un prospecto. No envía nada. */
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!adminRequest(req)) return json({ error: "sesion" }, 401);
  if (!sameOrigin(req)) return json({ error: "origen" }, 403);
  if (!configured().gemini) return json({ error: "config", message: "Falta GEMINI_API_KEY en Vercel." }, 503);
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id) || id <= 0) return json({ error: "id" }, 400);
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  await ensureSchema();
  const sql = db();
  const [row] = (await sql`select fingerprint, analysis, contact_name, contact_email from prospects where id = ${id}`) as { fingerprint: Fingerprint; analysis: Analysis; contact_name: string | null; contact_email: string | null }[];
  if (!row) return json({ error: "no_existe" }, 404);
  const contactName = b.contactName === undefined ? row.contact_name ?? "" : clean(b.contactName, 80);
  const em = b.contactEmail === undefined ? row.contact_email ?? "" : normEmail(b.contactEmail);
  const contactEmail = em && validEmail(em) ? em : null;
  const selected = Array.isArray(b.selected) ? b.selected.filter((x): x is string => typeof x === "string").slice(0, 5) : [];
  try {
    const email = await writeEmail({
      fp: row.fingerprint, analysis: row.analysis, selected, contactName,
      tone: b.tone === "usted" ? "usted" : "tu", extra: cleanMultiline(b.extra, 400),
    }, req.signal, () => {});
    await sql`update prospects set email = ${JSON.stringify(email)}::jsonb, contact_name = ${contactName || null}, contact_email = ${contactEmail}, updated_at = now() where id = ${id}`;
    return json({ email, contactEmail });
  } catch (e) {
    const code = e instanceof AiError ? e.code : "error";
    const detail = e instanceof AiError ? e.detail : String((e as Error)?.message ?? "").slice(0, 240);
    if (!(e instanceof AiError)) console.error("[prospect] email", detail);
    return json({ error: code, message: code === "ocupado" ? "Gemini está ocupado o sin cuota. Intenta en un minuto." : "No se pudo generar el email.", detail }, 502);
  }
}
