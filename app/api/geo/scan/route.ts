import { buildQueries, buildSlots, computeChecks, sanitizeGeoInput, techScore } from "@/content/geo";
import { ensureSchema, db } from "@/lib/server/db";
import { configured } from "@/lib/server/env";
import { fail, json, readJson, type GeoScanStored } from "@/lib/server/geo-api";
import { scanSite } from "@/lib/server/geo-scan";
import { geoEngines, reportReady } from "@/lib/server/geo-ai";
import { sameOrigin } from "@/lib/server/http";
import { clientIpHash, rateLimit, token } from "@/lib/server/security";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

/** Paso 1 de la auditoría de visibilidad en IA: chequeos técnicos medidos en el sitio. No usa IA. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, "origen");
  if (!configured().database) return fail(503, "no-configurado");
  const body = await readJson(req);
  if (!body) return fail(400, "invalido");
  if (typeof body.url_hp === "string" && body.url_hp) return fail(400, "invalido"); // honeypot
  const input = sanitizeGeoInput(body.input);
  if (!input) return fail(400, "invalido");

  await ensureSchema();
  const ip = clientIpHash(req);
  if (!(await rateLimit(`geo:${ip}`, 4, 60)) || !(await rateLimit(`geo-day:${ip}`, 10, 24 * 60))) return fail(429, "limite");

  const facts = await scanSite(input);
  // Sin respuesta del sitio (dirección mal escrita, DNS o red interna): no se guarda ni se consulta a la IA.
  if (facts.error && !facts.status) return json({ error: "sin-acceso", message: facts.error }, 422);
  const checks = computeChecks(facts, input);
  const { score, partial } = techScore(checks);
  const queries = buildQueries(input);
  const slots = buildSlots(queries.length, geoEngines());
  const scan: GeoScanStored = { checks, tech: score, partial, detected: facts.html?.detected ?? null, queries, finalUrl: facts.finalUrl, slots };
  const ref = token(9);
  await db()`insert into geo_audits (token, input, scan, answers) values (${ref}, ${JSON.stringify(input)}::jsonb, ${JSON.stringify(scan)}::jsonb, ${JSON.stringify(slots.map(() => null))}::jsonb)`;
  return json({ ref, ...scan, ai: slots.length > 0, report: reportReady() });
}
