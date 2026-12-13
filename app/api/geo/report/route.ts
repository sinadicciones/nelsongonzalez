import { presenceScore } from "@/content/geo";
import { ensureSchema, db } from "@/lib/server/db";
import { configured } from "@/lib/server/env";
import { AiError, reportReady, writeReport } from "@/lib/server/geo-ai";
import { fail, json, loadAudit, readJson } from "@/lib/server/geo-api";
import { sameOrigin } from "@/lib/server/http";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 120;

/** Paso 3: diagnóstico y plan de solución con IA, sobre las mediciones guardadas. Se genera una vez por auditoría. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, "origen");
  if (!reportReady() || !configured().database) return fail(503, "no-configurado");
  const body = await readJson(req, 1000);
  await ensureSchema();
  const row = await loadAudit(body?.ref);
  if (!row) return fail(404, "no-encontrado");
  if (row.report) return json({ report: row.report });
  try {
    const report = await writeReport({ input: row.input, checks: row.scan.checks, tech: row.scan.tech, presence: presenceScore(row.answers), answers: row.answers, detected: row.scan.detected }, req.signal);
    const saved = (await db()`update geo_audits set report = ${JSON.stringify(report)}::jsonb where token = ${row.token} and report is null returning report`) as { report: unknown }[];
    return json({ report: saved[0]?.report ?? report });
  } catch (e) {
    const code = e instanceof AiError ? e.code : "error";
    const detail = e instanceof AiError ? e.detail : "";
    return json({ error: code, ...(detail ? { detail } : {}) }, code === "limite" || code === "ocupado" ? 429 : code === "rechazo" ? 422 : 502);
  }
}
