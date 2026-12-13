import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import type { BetaContentBlock, BetaMessage, BetaMessageParam } from "@anthropic-ai/sdk/resources/beta/messages/messages";
import { countryName, engineLabel, platforms, type Check, type Engine, type GeoAnswer, type GeoInput, type GeoReport } from "@/content/geo";
import { db } from "@/lib/server/db";
import { configured, env } from "@/lib/server/env";
import { GEO_ASK_RULES, GEO_REPORT_RULES } from "@/lib/server/knowledge";
import { AiError, geminiJson, geminiSearch, openaiSearch, type Usage } from "@/lib/server/llm";

export { AiError };
export const GEO_MODEL = "claude-opus-5-5";

/** Motores que responden en la auditoría: ChatGPT y Gemini si hay claves; Claude solo como respaldo. */
export function geoEngines(): Engine[] {
  const c = configured();
  const list: Engine[] = [...(c.openai ? (["chatgpt"] as const) : []), ...(c.gemini ? (["gemini"] as const) : [])];
  return list.length ? list : c.claude ? ["claude"] : [];
}
export const engineReady = (e: Engine) => (e === "chatgpt" ? configured().openai : e === "gemini" ? configured().gemini : configured().claude);
/** El informe se escribe con Gemini; Claude como respaldo. */
export const reportReady = () => configured().gemini || configured().claude;

const claudeUsage = (m: BetaMessage): Usage => ({
  input: m.usage.input_tokens ?? 0, output: m.usage.output_tokens ?? 0,
  cacheRead: m.usage.cache_read_input_tokens ?? 0, cacheWrite: m.usage.cache_creation_input_tokens ?? 0,
});

/** Registra cada llamada en assistant_log (tope diario compartido con el chat y el diagnóstico). */
async function logged<T>(label: string, fn: (track: (u: Usage) => void) => Promise<T>): Promise<T> {
  const sql = db();
  const [{ n }] = (await sql`select count(*)::int as n from assistant_log where created_at > date_trunc('day', now())`) as { n: number }[];
  if (n >= env.assistantDailyCap) throw new AiError("limite");
  const [{ id }] = (await sql`insert into assistant_log (status, model) values ('started', ${label}) returning id`) as { id: number }[];
  const u = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 };
  let status = "ok";
  try {
    return await fn((x) => {
      u.input += x.input;
      u.output += x.output;
      u.cacheRead += x.cacheRead;
      u.cacheWrite += x.cacheWrite;
    });
  } catch (e) {
    status = e instanceof AiError ? e.code : "error";
    if (e instanceof AiError) throw e;
    console.warn("[geo]", e instanceof Anthropic.APIError ? `${e.status} ${e.name}` : (e as Error)?.name);
    const err = e as Error;
    console.warn("[geo] inesperado", err?.name, String(err?.message ?? "").slice(0, 120));
    throw new AiError(e instanceof Anthropic.RateLimitError ? "ocupado" : "error", `${err?.name ?? "Error"}`.slice(0, 40));
  } finally {
    await sql`update assistant_log set status = ${status}, input_tokens = ${u.input}, output_tokens = ${u.output},
      cache_read_tokens = ${u.cacheRead}, cache_write_tokens = ${u.cacheWrite} where id = ${id}`.catch(() => {});
  }
}

const client = () => new Anthropic({ apiKey: env.anthropicKey, maxRetries: 1, timeout: 80_000 });

/**
 * Pregunta como lo haría un cliente, con búsqueda web real, al motor indicado. La pregunta no nombra la marca auditada.
 * Devuelve el texto, las URL citadas y las URL de los resultados que leyó.
 */
export async function askLikeCustomer(query: string, input: GeoInput, engine: Engine, signal?: AbortSignal) {
  if (engine === "chatgpt") {
    return logged(`geo-ask:openai:${env.openaiModel}`, async (track) => ({ query, ...(await openaiSearch({ instructions: GEO_ASK_RULES, query, country: input.country, city: input.city || undefined, signal }, track)) }));
  }
  if (engine === "gemini") {
    return logged(`geo-ask:gemini:${env.geminiModel}`, async (track) => ({ query, ...(await geminiSearch({ system: GEO_ASK_RULES, query, signal }, track)) }));
  }
  return logged(`geo-ask:${GEO_MODEL}`, async (track) => {
    const messages: BetaMessageParam[] = [{ role: "user", content: query }];
    const blocks: BetaContentBlock[] = [];
    for (let turn = 0; turn < 3; turn++) {
      const s = client().beta.messages.stream(
        {
          model: GEO_MODEL,
          max_tokens: 4000,
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          output_config: { effort: "low" },
          system: GEO_ASK_RULES,
          tools: [{ type: "web_search_20260318", name: "web_search", max_uses: 3, user_location: { type: "approximate", country: input.country, ...(input.city ? { city: input.city } : {}) } }],
          messages,
        },
        { signal },
      );
      const m = await s.finalMessage();
      track(claudeUsage(m));
      blocks.push(...m.content);
      if (m.stop_reason === "refusal") throw new AiError("rechazo");
      if (m.stop_reason !== "pause_turn") break;
      messages.push({ role: "assistant", content: m.content });
    }
    const text = blocks.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("").trim();
    const citations = blocks.flatMap((b) => (b.type === "text" ? (b.citations ?? []).flatMap((c) => (c.type === "web_search_result_location" ? [c.url] : [])) : []));
    const results = blocks.flatMap((b) => (b.type === "web_search_tool_result" && Array.isArray(b.content) ? b.content.map((r) => r.url) : []));
    if (!text) throw new AiError("error");
    return { query, text, citations, results };
  });
}

const str = { type: "string" } as const;
const REPORT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["summary", "diagnosis", "solutions", "contentPlan", "offsite"],
  properties: {
    summary: str,
    diagnosis: { type: "array", items: { type: "object", additionalProperties: false, required: ["area", "finding", "impact"], properties: { area: str, finding: str, impact: { type: "string", enum: ["alta", "media", "baja"] } } } },
    solutions: {
      type: "array",
      items: {
        type: "object", additionalProperties: false, required: ["title", "why", "steps", "onPlatform", "effort"],
        properties: { title: str, why: str, steps: { type: "array", items: str }, onPlatform: str, effort: { type: "string", enum: ["bajo", "medio", "alto"] } },
      },
    },
    contentPlan: { type: "array", items: { type: "object", additionalProperties: false, required: ["question", "page"], properties: { question: str, page: str } } },
    offsite: { type: "array", items: str },
  },
};

const arr = <T,>(x: unknown): T[] => (Array.isArray(x) ? (x as T[]) : []);
const tidy = (r: GeoReport): GeoReport => {
  if (!r || typeof r.summary !== "string") throw new AiError("error");
  return {
    summary: r.summary,
    diagnosis: arr<GeoReport["diagnosis"][number]>(r.diagnosis).slice(0, 5),
    solutions: arr<GeoReport["solutions"][number]>(r.solutions).slice(0, 5).map((s) => ({ ...s, steps: arr<string>(s.steps).slice(0, 4) })),
    contentPlan: arr<GeoReport["contentPlan"][number]>(r.contentPlan).slice(0, 5),
    offsite: arr<string>(r.offsite).slice(0, 4),
  };
};

/** Diagnóstico y plan de solución con salida estructurada, a partir de mediciones reales. */
export async function writeReport(a: { input: GeoInput; checks: Check[]; tech: number; presence: number | null; answers: (GeoAnswer | null)[]; detected: string | null }, signal?: AbortSignal) {
  const useGemini = configured().gemini;
  return logged(`geo-report:${useGemini ? `gemini:${env.geminiModel}` : GEO_MODEL}`, async (track) => {
    const i = a.input;
    const plat = platforms.find((p) => p.id === i.platform)?.label ?? "No lo sé";
    const company = [
      `Marca: ${i.brand}`, `Sitio: ${i.website}`, `Palabras clave: ${i.keywords.join(", ")}`, `Ubicación: ${i.city ? `${i.city}, ` : ""}${countryName(i.country)}`,
      `Plataforma declarada: ${plat}${a.detected ? ` · detectada en el HTML: ${a.detected}` : ""}`,
      i.audience && `Vende a: ${i.audience}`, i.industry && `Industria: ${i.industry}`, i.business && `Negocio: ${i.business}`,
      i.competitors.length && `Competidores: ${i.competitors.join(", ")}`, i.content && `Publica contenido o blog: ${i.content}`, i.googleProfile && `Perfil de empresa en Google: ${i.googleProfile}`,
    ].filter(Boolean).join("\n");
    const checks = a.checks.map((c) => `- [${c.status}] ${c.label} (peso ${c.weight}): ${c.detail}`).join("\n");
    const answers = a.answers.map((x, n) => (!x ? `${n + 1}. (sin respuesta)` : x.error ? `${n + 1}. ${x.query} → error` :
      `${n + 1}. ${x.engine ? `IA: ${engineLabel[x.engine]} · ` : ""}Pregunta: ${x.query}\nMencionada: ${x.mentioned ? "sí" : "no"} · citada como fuente: ${x.cited ? "sí" : "no"} · vista en los resultados: ${x.seen ? "sí" : "no"}\nEmpresas recomendadas: ${x.companies.join(", ") || "—"}\nCompetidores nombrados: ${x.competitors.join(", ") || "—"}\nFuentes: ${x.sources.join(", ") || "—"}`)).join("\n\n");
    const user = `<empresa>\n${company}\n</empresa>\n\n<chequeos_tecnicos puntaje="${a.tech}">\n${checks}\n</chequeos_tecnicos>\n\n<respuestas_ia puntaje="${a.presence ?? "sin medir"}">\n${answers}\n</respuestas_ia>\n\nPrepara el diagnóstico y el plan de solución.`;
    if (useGemini) return tidy(await geminiJson<GeoReport>({ system: GEO_REPORT_RULES, user, schema: REPORT_SCHEMA, signal }, track));
    const s = client().beta.messages.stream(
      {
        model: GEO_MODEL,
        max_tokens: 6000,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "low", format: { type: "json_schema", schema: REPORT_SCHEMA } },
        system: [{ type: "text", text: GEO_REPORT_RULES, cache_control: { type: "ephemeral" } }],
        messages: [{ role: "user", content: user }],
      },
      { signal },
    );
    const m = await s.finalMessage();
    track(claudeUsage(m));
    if (m.stop_reason === "refusal") throw new AiError("rechazo");
    if (m.stop_reason === "max_tokens") throw new AiError("error");
    try {
      return tidy(JSON.parse(m.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("")) as GeoReport);
    } catch {
      throw new AiError("error");
    }
  });
}
