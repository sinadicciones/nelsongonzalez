import "server-only";
import { env } from "@/lib/server/env";

/**
 * Llamadas a Gemini (Google) y a ChatGPT (OpenAI) por su API REST, sin SDK.
 * Las claves solo se leen en el servidor (GEMINI_API_KEY, OPENAI_API_KEY) y nunca se registran.
 */

export type AiCode = "limite" | "ocupado" | "rechazo" | "error";
export class AiError extends Error {
  /** detail: estado y tipo de error del proveedor (p. ej. «openai 404 model_not_found»). Nunca claves ni contenido. */
  constructor(public code: AiCode, public detail = "") { super(code); }
}

export type Usage = { input: number; output: number; cacheRead: number; cacheWrite: number };
export const zeroUsage = (): Usage => ({ input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });

// Solo para pruebas locales se puede apuntar a un servidor simulado; en Vercel siempre son las API oficiales.
const local = !process.env.VERCEL && !process.env.VERCEL_ENV;
const GEMINI = (local && process.env.GEMINI_BASE_URL) || "https://generativelanguage.googleapis.com/v1beta";
const OPENAI = (local && process.env.OPENAI_BASE_URL) || "https://api.openai.com/v1";

/** Une la señal del cliente con un tiempo máximo propio. */
function deadline(ms: number, signal?: AbortSignal) {
  const t = AbortSignal.timeout(ms);
  return signal ? AbortSignal.any([signal, t]) : t;
}

function httpError(provider: string, status: number, body: string): AiError {
  // Solo se registra el estado y el tipo de error, nunca la clave ni el contenido del usuario.
  const kinds = [...body.matchAll(/"(?:status|type|code|reason)"\s*:\s*"([\w.-]{1,60})"/g)].map((m) => m[1]);
  const kind = [...new Set(kinds)].slice(0, 3).join(" ");
  const detail = `${provider} ${status} ${kind}`.trim();
  console.warn(`[${provider}] ${status} ${kind}`);
  return new AiError(status === 429 ? "ocupado" : "error", detail);
}

/* ───────────────────────── Gemini ───────────────────────── */

type GeminiPart = { text?: string; thought?: boolean };
type GeminiResponse = {
  candidates?: {
    content?: { parts?: GeminiPart[] };
    finishReason?: string;
    groundingMetadata?: { groundingChunks?: { web?: { uri?: string; title?: string } }[] };
  }[];
  promptFeedback?: { blockReason?: string };
  usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number; thoughtsTokenCount?: number; cachedContentTokenCount?: number };
};
export type GeminiTurn = { role: "user" | "model"; text: string };

const BLOCKED = new Set(["SAFETY", "PROHIBITED_CONTENT", "BLOCKLIST", "SPII", "RECITATION"]);

const geminiUsage = (r: GeminiResponse): Usage => {
  const m = r.usageMetadata ?? {};
  return { input: m.promptTokenCount ?? 0, output: (m.candidatesTokenCount ?? 0) + (m.thoughtsTokenCount ?? 0), cacheRead: m.cachedContentTokenCount ?? 0, cacheWrite: 0 };
};

const geminiText = (r: GeminiResponse) =>
  (r.candidates?.[0]?.content?.parts ?? []).flatMap((p) => (p.text && !p.thought ? [p.text] : [])).join("");

function geminiCheck(r: GeminiResponse) {
  if (r.promptFeedback?.blockReason) throw new AiError("rechazo");
  const reason = r.candidates?.[0]?.finishReason ?? "";
  if (BLOCKED.has(reason)) throw new AiError("rechazo");
  return reason;
}

/** Modelos a probar en orden: el configurado y respaldos estables, por si uno no existe o no tiene cuota. */
const chain = (first: string, backups: string[]) => [...new Set([first, ...backups])];
let geminiWorking = "";

async function geminiPost(method: string, body: unknown, signal: AbortSignal) {
  const models = chain(geminiWorking || env.geminiModel, [env.geminiModel, "gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-flash-latest"]);
  let res: Response | null = null;
  for (const model of models) {
    res = await fetch(`${GEMINI}/models/${encodeURIComponent(model)}:${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": env.geminiKey },
      body: JSON.stringify(body),
      signal,
    });
    // 404: el modelo no existe para esta clave; 429: sin cuota para ese modelo. Se prueba el siguiente.
    if (res.status !== 404 && res.status !== 429) { if (res.ok) geminiWorking = model; return res; }
    console.warn(`[gemini] ${model} → ${res.status}`);
  }
  return res!;
}

/** Quita lo que el esquema de Gemini no necesita (additionalProperties). */
function geminiSchema(s: unknown): unknown {
  if (Array.isArray(s)) return s.map(geminiSchema);
  if (!s || typeof s !== "object") return s;
  return Object.fromEntries(Object.entries(s).filter(([k]) => k !== "additionalProperties").map(([k, v]) => [k, geminiSchema(v)]));
}

/** Respuesta en JSON que cumple el esquema (salida estructurada de Gemini). */
export async function geminiJson<T>(o: { system: string; user: string; schema: object; maxTokens?: number; signal?: AbortSignal; timeoutMs?: number }, track: (u: Usage) => void): Promise<T> {
  const signal = deadline(o.timeoutMs ?? 85_000, o.signal);
  const base = { systemInstruction: { parts: [{ text: o.system }] }, contents: [{ role: "user", parts: [{ text: o.user }] }] };
  const cfg = { responseMimeType: "application/json", maxOutputTokens: o.maxTokens ?? 16_000 };
  let res = await geminiPost("generateContent", { ...base, generationConfig: { ...cfg, responseJsonSchema: geminiSchema(o.schema) } }, signal);
  if (res.status === 400) {
    // Modelos sin esquema JSON nativo: se pide el formato en el mensaje y se valida al leer.
    res = await geminiPost("generateContent", {
      ...base,
      contents: [{ role: "user", parts: [{ text: `${o.user}\n\nResponde solo con un objeto JSON que cumpla este esquema:\n${JSON.stringify(o.schema)}` }] }],
      generationConfig: cfg,
    }, signal);
  }
  if (!res.ok) throw httpError("gemini", res.status, await res.text().catch(() => ""));
  const r = (await res.json()) as GeminiResponse;
  track(geminiUsage(r));
  if (geminiCheck(r) === "MAX_TOKENS") throw new AiError("error");
  const out = geminiText(r).trim().replace(/^```(?:json)?\s*|\s*```$/g, "");
  try {
    return JSON.parse(out) as T;
  } catch {
    throw new AiError("error");
  }
}

/** Fuente de una cita de Google Search: la URI es una redirección; el título trae el dominio. */
function groundingUrl(w: { uri?: string; title?: string }) {
  const t = (w.title ?? "").trim().toLowerCase();
  if (/^[a-z0-9.-]+\.[a-z]{2,}$/.test(t)) return `https://${t}`;
  return w.uri ?? "";
}

/** Pregunta con búsqueda en Google (grounding). Devuelve texto y fuentes. */
export async function geminiSearch(o: { system: string; query: string; signal?: AbortSignal }, track: (u: Usage) => void) {
  const res = await geminiPost("generateContent", {
    systemInstruction: { parts: [{ text: o.system }] },
    contents: [{ role: "user", parts: [{ text: o.query }] }],
    tools: [{ google_search: {} }],
    generationConfig: { maxOutputTokens: 8000 },
  }, deadline(90_000, o.signal));
  if (!res.ok) throw httpError("gemini", res.status, await res.text().catch(() => ""));
  const r = (await res.json()) as GeminiResponse;
  track(geminiUsage(r));
  geminiCheck(r);
  const text = geminiText(r).trim();
  if (!text) throw new AiError("error");
  const sources = (r.candidates?.[0]?.groundingMetadata?.groundingChunks ?? []).flatMap((c) => (c.web ? [groundingUrl(c.web)] : [])).filter(Boolean);
  // Gemini no separa «resultados leídos» de «fuentes citadas»: las fuentes de grounding son ambas.
  return { text, citations: sources, results: sources };
}

/** Chat en streaming: entrega el texto a medida que llega. */
export async function geminiStream(o: { system: string; turns: GeminiTurn[]; maxTokens: number; signal?: AbortSignal }, onText: (t: string) => void): Promise<{ usage: Usage; finish: string }> {
  const res = await geminiPost("streamGenerateContent?alt=sse", {
    systemInstruction: { parts: [{ text: o.system }] },
    contents: o.turns.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
    generationConfig: { maxOutputTokens: o.maxTokens },
  }, deadline(55_000, o.signal));
  if (!res.ok || !res.body) throw httpError("gemini", res.status, await res.text().catch(() => ""));
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "";
  let usage = zeroUsage();
  let finish = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let nl: number;
    while ((nl = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line.startsWith("data:")) continue;
      let r: GeminiResponse;
      try { r = JSON.parse(line.slice(5)) as GeminiResponse; } catch { continue; }
      if (r.usageMetadata) usage = geminiUsage(r);
      finish = r.candidates?.[0]?.finishReason ?? finish;
      if (r.promptFeedback?.blockReason || BLOCKED.has(finish)) throw new AiError("rechazo");
      const t = geminiText(r);
      if (t) onText(t);
    }
  }
  return { usage, finish };
}

/* ───────────────────────── ChatGPT (OpenAI) ───────────────────────── */

type OpenAIOutput = {
  type: string;
  content?: { type: string; text?: string; refusal?: string; annotations?: { type: string; url?: string }[] }[];
  action?: { sources?: { url?: string }[] };
};
type OpenAIResponse = {
  status?: string;
  output?: OpenAIOutput[];
  usage?: { input_tokens?: number; output_tokens?: number; input_tokens_details?: { cached_tokens?: number } };
};

let openaiWorking = "";

/** Pregunta con la búsqueda web de OpenAI (Responses API), como lo haría alguien en ChatGPT. */
export async function openaiSearch(o: { instructions: string; query: string; country: string; city?: string; signal?: AbortSignal }, track: (u: Usage) => void) {
  const signal = deadline(100_000, o.signal);
  const body = {
    model: env.openaiModel,
    instructions: o.instructions,
    input: o.query,
    tools: [{ type: "web_search", user_location: { type: "approximate", country: o.country, ...(o.city ? { city: o.city } : {}) } }],
    reasoning: { effort: "low" },
    max_output_tokens: 6000,
    store: false,
  };
  const call = (b: object) => fetch(`${OPENAI}/responses`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${env.openaiKey}` },
    body: JSON.stringify(b),
    signal,
  });
  // Modelo configurado y respaldos con búsqueda web; los gpt-4.x no aceptan «reasoning».
  let res: Response | null = null;
  for (const model of chain(openaiWorking || env.openaiModel, [env.openaiModel, "gpt-5-mini", "gpt-4.1-mini", "gpt-4o-mini"])) {
    const b = { ...body, model, ...(model.startsWith("gpt-4") ? { reasoning: undefined } : {}) };
    // Pide también las páginas que leyó la búsqueda; si no lo admite, sigue sin ellas.
    res = await call({ ...b, include: ["web_search_call.action.sources"] });
    if (res.status === 400) res = await call(b);
    if (res.ok) { openaiWorking = model; break; }
    if (![400, 404].includes(res.status)) break; // clave, cuota o caída: otro modelo no lo arregla.
    console.warn(`[openai] ${model} → ${res.status}`);
  }
  res = res!;
  if (!res.ok) throw httpError("openai", res.status, await res.text().catch(() => ""));
  const r = (await res.json()) as OpenAIResponse;
  const u = r.usage ?? {};
  track({ input: u.input_tokens ?? 0, output: u.output_tokens ?? 0, cacheRead: u.input_tokens_details?.cached_tokens ?? 0, cacheWrite: 0 });
  const parts = (r.output ?? []).flatMap((x) => (x.type === "message" ? x.content ?? [] : []));
  if (parts.some((p) => p.type === "refusal")) throw new AiError("rechazo");
  const text = parts.flatMap((p) => (p.type === "output_text" && p.text ? [p.text] : [])).join("").trim();
  if (!text) throw new AiError("error");
  const citations = parts.flatMap((p) => (p.annotations ?? []).flatMap((a) => (a.type === "url_citation" && a.url ? [a.url] : [])));
  const results = (r.output ?? []).flatMap((x) => (x.type === "web_search_call" ? (x.action?.sources ?? []).flatMap((s) => (s.url ? [s.url] : [])) : []));
  return { text, citations, results: [...results, ...citations] };
}
