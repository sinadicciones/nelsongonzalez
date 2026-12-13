import { NextResponse } from "next/server";
import { candidates, prospectUrl } from "@/content/prospect";
import { adminRequest } from "@/lib/server/admin";
import { db, ensureSchema } from "@/lib/server/db";
import { configured } from "@/lib/server/env";
import { sameOrigin } from "@/lib/server/http";
import { AiError } from "@/lib/server/llm";
import { analyzeProspect, type Analysis } from "@/lib/server/prospect-ai";
import { ScanError, scanProspect } from "@/lib/server/prospect-scan";
import { clean, cleanMultiline, normEmail, validEmail } from "@/lib/server/security";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 120;

const json = (data: unknown, status = 200) => NextResponse.json(data, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });

const MESSAGES: Record<string, string> = {
  url: "Esa dirección no es válida.",
  bloqueado: "El sitio bloqueó la lectura incluso con proxy residencial.",
  zenrows: "ZenRows no respondió. Intenta de nuevo en un momento.",
  sin_creditos: "ZenRows rechazó la clave o no quedan créditos.",
  sitio: "La página no existe (404). Revisa la dirección.",
};

/** Escanea un sitio y guarda el prospecto. Solo para la sesión del panel. */
export async function POST(req: Request) {
  try {
    return await handle(req);
  } catch (e) {
    // Panel privado: se muestra la causa para poder corregirla (nunca incluye claves).
    const detail = String((e as Error)?.message ?? e).replace(/apikey=[^&\s]+/gi, "apikey=***").slice(0, 240);
    console.error("[prospect] error inesperado", detail);
    return json({ error: "error", message: "Error inesperado al escanear.", detail }, 500);
  }
}

async function handle(req: Request) {
  if (!adminRequest(req)) return json({ error: "sesion" }, 401);
  if (!sameOrigin(req)) return json({ error: "origen" }, 403);
  if (!configured().zenrows) return json({ error: "config", message: "Falta ZENROWS_API_KEY en Vercel." }, 503);
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const url = prospectUrl(b.url);
  if (!url) return json({ error: "url", message: MESSAGES.url }, 400);
  const email = normEmail(b.contactEmail);
  const contactEmail = email && validEmail(email) ? email : null;
  const contactName = clean(b.contactName, 80) || null;
  const notes = cleanMultiline(b.notes, 1000) || null;

  await ensureSchema();
  let scanned;
  try {
    scanned = await scanProspect(url, req.signal);
  } catch (e) {
    if (e instanceof ScanError) return json({ error: e.code, message: MESSAGES[e.code], detail: e.detail }, 502);
    console.warn("[prospect] scan", (e as Error)?.message);
    return json({ error: "error", message: "No se pudo leer el sitio." }, 502);
  }
  const cands = candidates(scanned.fp);
  let analysis: Analysis | null = null;
  let aiError = "";
  if (configured().gemini) {
    try {
      analysis = await analyzeProspect(scanned.fp, cands, req.signal, () => {});
    } catch (e) {
      aiError = e instanceof AiError ? (e.detail || e.code) : "error";
    }
  } else aiError = "sin GEMINI_API_KEY";
  // Sin IA, el escaneo igual sirve: se guardan las oportunidades por reglas.
  analysis ??= { business: { name: scanned.fp.domain, what: "", audience: "", sector: "", country: "" }, summary: "", opportunities: cands.slice(0, 5).map((c) => ({ ...c, why: c.evidence })), angle: "" };

  const [row] = (await db()`insert into prospects (url, domain, contact_name, contact_email, notes, fingerprint, analysis, credits)
    values (${url}, ${scanned.fp.domain}, ${contactName}, ${contactEmail}, ${notes}, ${JSON.stringify(scanned.fp)}::jsonb, ${JSON.stringify(analysis)}::jsonb, ${Math.round(scanned.credits) || 0})
    returning id`) as { id: number }[];
  return json({ id: row.id, fingerprint: scanned.fp, analysis, candidates: cands, credits: scanned.credits, aiError });
}
