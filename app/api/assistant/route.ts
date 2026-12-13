import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { ensureSchema, db } from "@/lib/server/db";
import { configured, env } from "@/lib/server/env";
import { sameOrigin } from "@/lib/server/http";
import { AiError, geminiStream } from "@/lib/server/llm";
import { ASSISTANT_RULES, knowledge } from "@/lib/server/knowledge";
import { answerText, questions, type DxAnswers, type DxReport } from "@/content/diagnosis";
import { clientIpHash, clean, cleanMultiline, rateLimit } from "@/lib/server/security";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

/** Respaldo si no hay GEMINI_API_KEY. */
const MODEL = "claude-opus-5-5";
/** Tope de salida por respuesta (incluye el razonamiento interno). Control de costo. */
const MAX_TOKENS = 2000;
const MAX_QUESTION = 500;
const MAX_TURNS = 8;

/** Marca que el cliente interpreta como error al final del texto transmitido. */
const ERR = "\u0000ERR:";

const fail = (status: number, code: string) =>
  NextResponse.json({ error: code }, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });

type InMsg = { role?: unknown; content?: unknown };

/** Historial del cliente: alterna user/assistant, empieza y termina en user, recortado. */
function parseMessages(raw: unknown): Anthropic.Beta.BetaMessageParam[] | null {
  if (!Array.isArray(raw) || !raw.length) return null;
  const msgs = (raw as InMsg[]).slice(-MAX_TURNS).map((m) => ({
    role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
    content: m.role === "assistant" ? cleanMultiline(m.content, 3000) : clean(m.content, MAX_QUESTION),
  }));
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null;
  for (let i = 0; i < msgs.length; i++) {
    if (!msgs[i].content) return null;
    if (i > 0 && msgs[i].role === msgs[i - 1].role) return null;
  }
  return msgs;
}

/**
 * Fase 5 · Asistente para reclutadores.
 * Responde solo con el contenido del sitio (base de conocimiento cacheada), en streaming.
 * Controles de costo: límite por IP, tope diario global, tope de tokens por respuesta e historial corto.
 * No guarda el texto de las preguntas: solo el conteo de tokens para controlar el gasto.
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, "origen");
  if (!configured().assistant) return fail(503, "no-configurado");
  if (!configured().database) return fail(503, "no-configurado");

  let body: { messages?: unknown; website?: unknown; dx?: unknown };
  try {
    const raw = await req.text();
    if (raw.length > 30_000) return fail(413, "muy-largo");
    body = JSON.parse(raw);
  } catch {
    return fail(400, "invalido");
  }
  if (typeof body.website === "string" && body.website) return fail(400, "invalido"); // honeypot
  const messages = parseMessages(body.messages);
  if (!messages) return fail(400, "invalido");

  await ensureSchema();
  const ip = clientIpHash(req);
  if (!(await rateLimit(`ai:${ip}`, 10, 10)) || !(await rateLimit(`ai-day:${ip}`, 30, 24 * 60))) return fail(429, "limite");

  const sql = db();
  const [{ n }] = (await sql`select count(*)::int as n from assistant_log where created_at > date_trunc('day', now())`) as { n: number }[];
  if (n >= env.assistantDailyCap) return fail(429, "tope-diario");
  // Si viene de un diagnóstico, se agrega como contexto (datos, no instrucciones) al primer mensaje.
  if (typeof body.dx === "string" && /^[\w-]{6,40}$/.test(body.dx)) {
    const rows = (await sql`select answers, report from diagnoses where token = ${body.dx} and created_at > now() - interval '2 days'`) as { answers: DxAnswers; report: DxReport }[];
    if (rows.length) {
      const { answers, report } = rows[0];
      const ctx = questions.filter((q) => answers[q.id]).map((q) => `${q.q} ${answerText(q, answers[q.id])}`).join("\n");
      messages[0] = { role: "user", content: `<diagnostico_del_visitante>\nRespuestas:\n${ctx}\n\nInforme entregado:\n${JSON.stringify(report)}\n</diagnostico_del_visitante>\n\n${messages[0].content as string}` };
    }
  }
  const useGemini = configured().gemini;
  const [{ id }] = (await sql`insert into assistant_log (status, model) values ('started', ${useGemini ? `gemini:${env.geminiModel}` : MODEL}) returning id`) as { id: number }[];
  const system = `${ASSISTANT_RULES}\n\n<base_de_conocimiento>\n${knowledge()}\n</base_de_conocimiento>`;

  const client = new Anthropic({ apiKey: env.anthropicKey, maxRetries: 1, timeout: 55_000 });
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let status = "ok";
      let usage = { input_tokens: 0, output_tokens: 0, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 };
      try {
        if (useGemini) {
          const turns = messages.map((m) => ({ role: m.role === "assistant" ? ("model" as const) : ("user" as const), text: String(m.content) }));
          const r = await geminiStream({ system, turns, maxTokens: MAX_TOKENS * 2, signal: req.signal }, (t) => controller.enqueue(encoder.encode(t)));
          usage = { input_tokens: r.usage.input, output_tokens: r.usage.output, cache_read_input_tokens: r.usage.cacheRead, cache_creation_input_tokens: 0 };
          if (r.finish === "MAX_TOKENS") { status = "max_tokens"; controller.enqueue(encoder.encode(" …")); }
          return;
        }
        const s = client.beta.messages.stream(
          {
            model: MODEL,
            max_tokens: MAX_TOKENS,
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            output_config: { effort: "low" },
            system: [
              {
                type: "text",
                text: system,
                cache_control: { type: "ephemeral" },
              },
            ],
            messages,
          },
          { signal: req.signal },
        );
        for await (const ev of s) {
          if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") controller.enqueue(encoder.encode(ev.delta.text));
        }
        const final = await s.finalMessage();
        usage = {
          input_tokens: final.usage.input_tokens ?? 0,
          output_tokens: final.usage.output_tokens ?? 0,
          cache_read_input_tokens: final.usage.cache_read_input_tokens ?? 0,
          cache_creation_input_tokens: final.usage.cache_creation_input_tokens ?? 0,
        };
        if (final.stop_reason === "refusal") {
          status = "refusal";
          controller.enqueue(encoder.encode(`${ERR}rechazo`));
        } else if (final.stop_reason === "max_tokens") {
          status = "max_tokens";
          controller.enqueue(encoder.encode(" …"));
        }
      } catch (e) {
        status = req.signal.aborted ? "aborted" : "error";
        if (!req.signal.aborted) {
          const code = e instanceof AiError ? (e.code === "limite" ? "ocupado" : e.code) : e instanceof Anthropic.RateLimitError ? "ocupado" : e instanceof Anthropic.AuthenticationError ? "no-configurado" : "error";
          console.warn("[assistant]", e instanceof Anthropic.APIError ? `${e.status} ${e.name}` : (e as Error)?.name);
          try { controller.enqueue(encoder.encode(`${ERR}${code}`)); } catch {}
        }
      } finally {
        try { controller.close(); } catch {}
        await sql`update assistant_log set status = ${status}, input_tokens = ${usage.input_tokens}, output_tokens = ${usage.output_tokens},
          cache_read_tokens = ${usage.cache_read_input_tokens}, cache_write_tokens = ${usage.cache_creation_input_tokens} where id = ${id}`.catch(() => {});
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "X-Accel-Buffering": "no" },
  });
}
