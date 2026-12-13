import { readAnswer } from "@/content/geo";
import { ensureSchema, db } from "@/lib/server/db";
import { configured } from "@/lib/server/env";
import { AiError, askLikeCustomer, engineReady } from "@/lib/server/geo-ai";
import { fail, json, loadAudit, readJson, slotsOf } from "@/lib/server/geo-api";
import { sameOrigin } from "@/lib/server/http";
import { clientIpHash, rateLimit } from "@/lib/server/security";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 120;

/** Paso 2: una pregunta de cliente a un motor (ChatGPT o Gemini), con búsqueda web real. Cada una se responde una sola vez por auditoría. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, "origen");
  if (!configured().database) return fail(503, "no-configurado");
  const body = await readJson(req, 1000);
  await ensureSchema();
  const row = await loadAudit(body?.ref);
  const i = Number(body?.i);
  const slots = row ? slotsOf(row.scan) : [];
  if (!row || !Number.isInteger(i) || i < 0 || i >= slots.length) return fail(404, "no-encontrado");
  if (row.answers[i]) return json({ answer: row.answers[i] });
  const { q, engine } = slots[i];
  if (!engineReady(engine)) return fail(503, "no-configurado");
  if (!(await rateLimit(`geo-ask:${clientIpHash(req)}`, 30, 60))) return fail(429, "limite");

  try {
    const raw = await askLikeCustomer(row.scan.queries[q], row.input, engine, req.signal);
    const answer = readAnswer(raw, row.input, engine);
    await db()`update geo_audits set answers = jsonb_set(answers, ${`{${i}}`}::text[], ${JSON.stringify(answer)}::jsonb) where token = ${row.token}`;
    return json({ answer });
  } catch (e) {
    const code = e instanceof AiError ? e.code : "error";
    const detail = e instanceof AiError ? e.detail : "";
    return json({ error: code, ...(detail ? { detail } : {}) }, code === "limite" || code === "ocupado" ? 429 : code === "rechazo" ? 422 : 502);
  }
}
