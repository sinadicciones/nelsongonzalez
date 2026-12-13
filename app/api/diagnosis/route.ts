import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { answerText, questions, sanitizeAnswers, type DxReport } from "@/content/diagnosis";
import { projects } from "@/content/projects";
import { ensureSchema, db } from "@/lib/server/db";
import { configured, env } from "@/lib/server/env";
import { sameOrigin } from "@/lib/server/http";
import { AiError, geminiJson } from "@/lib/server/llm";
import { DIAGNOSIS_RULES, knowledge } from "@/lib/server/knowledge";
import { clientIpHash, rateLimit, token } from "@/lib/server/security";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 90;

/** Respaldo si no hay GEMINI_API_KEY. */
const MODEL = "claude-opus-5-5";
const MAX_TOKENS = 6000;

const fail = (status: number, code: string) =>
  NextResponse.json({ error: code }, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });

const str = { type: "string" } as const;
const strList = { type: "array", items: str } as const;
const SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["context", "challenge", "opportunities", "solutions", "platforms", "skills", "cases", "modality", "modalityWhy", "nextSteps"],
  properties: {
    context: str,
    challenge: str,
    opportunities: {
      type: "array",
      items: { type: "object", additionalProperties: false, required: ["title", "why", "actions"], properties: { title: str, why: str, actions: strList } },
    },
    solutions: strList,
    platforms: str,
    skills: strList,
    cases: { type: "array", items: { type: "string", enum: projects.map((p) => p.slug) } },
    modality: { type: "string", enum: ["direccion", "proyecto", "asesoria", "orientacion"] },
    modalityWhy: str,
    nextSteps: strList,
  },
};

/** Recorta listas para que el informe mantenga su forma aunque el modelo se extienda. */
const arr = <T,>(x: unknown): T[] => (Array.isArray(x) ? (x as T[]) : []);
const slugs = new Set(projects.map((p) => p.slug));
const modalities = ["direccion", "proyecto", "asesoria", "orientacion"];
function tidy(r: DxReport): DxReport {
  if (!r || typeof r.context !== "string" || typeof r.challenge !== "string") throw new Error("forma");
  return {
    ...r,
    opportunities: arr<DxReport["opportunities"][number]>(r.opportunities).slice(0, 3).map((o) => ({ ...o, actions: arr<string>(o.actions).slice(0, 4) })),
    solutions: arr<string>(r.solutions).slice(0, 5),
    platforms: typeof r.platforms === "string" ? r.platforms : "",
    skills: arr<string>(r.skills).slice(0, 5),
    cases: [...new Set(arr<string>(r.cases).filter((c) => slugs.has(c)))].slice(0, 3) as DxReport["cases"],
    modality: (modalities.includes(r.modality) ? r.modality : "orientacion") as DxReport["modality"],
    modalityWhy: typeof r.modalityWhy === "string" ? r.modalityWhy : "",
    nextSteps: arr<string>(r.nextSteps).slice(0, 3),
  };
}

/**
 * Fase E · Diagnóstico con IA. Genera un informe preliminar solo con las respuestas del visitante
 * (no visita su sitio). Guarda respuestas e informe sin datos de contacto; el envío a Nelson
 * es un paso aparte y opcional (/api/diagnosis/send).
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, "origen");
  if (!configured().assistant || !configured().database) return fail(503, "no-configurado");

  let body: { answers?: unknown; website?: unknown };
  try {
    const raw = await req.text();
    if (raw.length > 20_000) return fail(413, "muy-largo");
    body = JSON.parse(raw);
  } catch {
    return fail(400, "invalido");
  }
  if (typeof body.website === "string" && body.website) return fail(400, "invalido"); // honeypot
  const answers = sanitizeAnswers(body.answers);
  if (!answers) return fail(400, "invalido");

  await ensureSchema();
  const ip = clientIpHash(req);
  if (!(await rateLimit(`dx:${ip}`, 3, 60)) || !(await rateLimit(`dx-day:${ip}`, 6, 24 * 60))) return fail(429, "limite");

  const sql = db();
  const [{ n }] = (await sql`select count(*)::int as n from assistant_log where created_at > date_trunc('day', now())`) as { n: number }[];
  if (n >= env.assistantDailyCap) return fail(429, "tope-diario");
  const useGemini = configured().gemini;
  const model = useGemini ? `gemini:${env.geminiModel}` : MODEL;
  const [{ id }] = (await sql`insert into assistant_log (status, model) values ('started', ${"dx:" + model}) returning id`) as { id: number }[];

  const text = questions.filter((q) => answers[q.id]).map((q) => `${q.q}\n${answerText(q, answers[q.id])}`).join("\n\n");
  const system = `${DIAGNOSIS_RULES}\n\n<base_de_conocimiento>\n${knowledge()}\n</base_de_conocimiento>`;
  const user = `<respuestas>\n${text}\n</respuestas>\n\nPrepara el diagnóstico preliminar.`;

  if (useGemini) {
    let status = "ok";
    let usage = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
    try {
      const report = tidy(await geminiJson<DxReport>({ system, user, schema: SCHEMA, signal: req.signal }, (u) => { usage = u; }));
      const ref = token(9);
      await sql`insert into diagnoses (token, answers, report, model) values (${ref}, ${JSON.stringify(answers)}::jsonb, ${JSON.stringify(report)}::jsonb, ${model})`;
      return NextResponse.json({ ref, report }, { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
    } catch (e) {
      const code = e instanceof AiError ? e.code : "error";
      status = req.signal.aborted ? "aborted" : code;
      return fail(code === "ocupado" ? 429 : code === "rechazo" ? 422 : 502, code);
    } finally {
      await sql`update assistant_log set status = ${status}, input_tokens = ${usage.input}, output_tokens = ${usage.output},
        cache_read_tokens = ${usage.cacheRead}, cache_write_tokens = ${usage.cacheWrite} where id = ${id}`.catch(() => {});
    }
  }
  const client = new Anthropic({ apiKey: env.anthropicKey, maxRetries: 1, timeout: 85_000 });
  let status = "ok";
  let usage = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
  try {
    const s = client.beta.messages.stream(
      {
        model: MODEL,
        max_tokens: MAX_TOKENS,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
        system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
        messages: [{ role: "user", content: user }],
      },
      { signal: req.signal },
    );
    const final = await s.finalMessage();
    usage = { input: final.usage.input_tokens ?? 0, output: final.usage.output_tokens ?? 0, cacheRead: final.usage.cache_read_input_tokens ?? 0, cacheWrite: final.usage.cache_creation_input_tokens ?? 0 };
    if (final.stop_reason === "refusal") { status = "refusal"; return fail(422, "rechazo"); }
    if (final.stop_reason === "max_tokens") { status = "max_tokens"; return fail(502, "error"); }
    const out = final.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
    let report: DxReport;
    try {
      report = tidy(JSON.parse(out) as DxReport);
    } catch {
      status = "parse";
      return fail(502, "error");
    }
    const ref = token(9);
    await sql`insert into diagnoses (token, answers, report, model) values (${ref}, ${JSON.stringify(answers)}::jsonb, ${JSON.stringify(report)}::jsonb, ${final.model ?? MODEL})`;
    return NextResponse.json({ ref, report }, { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
  } catch (e) {
    status = req.signal.aborted ? "aborted" : "error";
    console.warn("[diagnosis]", e instanceof Anthropic.APIError ? `${e.status} ${e.name}` : (e as Error)?.name);
    return fail(e instanceof Anthropic.RateLimitError ? 429 : 502, e instanceof Anthropic.RateLimitError ? "ocupado" : "error");
  } finally {
    await sql`update assistant_log set status = ${status}, input_tokens = ${usage.input}, output_tokens = ${usage.output},
      cache_read_tokens = ${usage.cacheRead}, cache_write_tokens = ${usage.cacheWrite} where id = ${id}`.catch(() => {});
  }
}
