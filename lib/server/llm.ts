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
  const kinds = [...body.matchAll(/"(?:status|type|code|reason|quotaId|quotaValue)"\s*:\s*"([\w.-]{1,80})"/g)].map((m) => m[1]);
  const kind = [...new Set(kinds)].slice(0, 5).join(" ");
  // En 403 se agrega el inicio del mensaje de Google (sin números de proyecto ni claves) para saber qué permiso falta.
  const msg = status === 403 ? (body.match(/"message"\s*:\s*"([^"]{1,160})/)?.[1] ?? "").replace(/projects?\/[\w-]+|\d{6,}|AIza[\w-]+/g, "…").slice(0, 110) : "";
  const detail = `${provider} ${status} ${kind}${msg ? ` · ${msg}` : ""}`.trim();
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
  if (r.promptFeedback?.blockReason) throw new AiError("rechazo", `gemini bloqueo ${r.promptFeedback.blockReason}`);
  const reason = r.candidates?.[0]?.finishReason ?? "";
  if (BLOCKED.has(reason)) throw new AiError("rechazo", `gemini ${reason}`);
  return reason;
}

/** Modelos a probar en orden: el configurado y respaldos estables, por si uno no existe o no tiene cuota. */
const chain = (first: string, backups: string[]) => [...new Set([first, ...backups])];
let geminiWorking = "";
let geminiFound: Promise<string[]> | null = null;

/**
 * Modelos «flash» que esta clave puede usar, según la API de Google (se consulta una vez por instancia).
 * Primero los estables, luego las versiones más nuevas; los «lite» y las vistas previas al final.
 */
function discoverGemini(): Promise<string[]> {
  geminiFound ??= (async () => {
    try {
      const r = await fetch(`${GEMINI}/models?pageSize=1000`, { headers: { "x-goog-api-key": env.geminiKey }, signal: AbortSignal.timeout(8000) });
      if (!r.ok) { console.warn(`[gemini] lista de modelos → ${r.status}`); return []; }
      const d = (await r.json()) as { models?: { name?: string; supportedGenerationMethods?: string[] }[] };
      const names = (d.models ?? [])
        .filter((m) => m.supportedGenerationMethods?.includes("generateContent"))
        .map((m) => (m.name ?? "").replace(/^models\//, ""))
        .filter((n) => /^gemini-.*flash/.test(n) && !/image|tts|audio|live|embed|exp|thinking|robotics|computer/.test(n));
      const ver = (n: string) => Number(n.match(/gemini-(\d+(?:\.\d+)?)/)?.[1] ?? 0);
      const rank = (n: string) => (n.includes("lite") ? 2 : 0) + (n.includes("preview") ? 1 : 0) + (n.includes("latest") ? 0.5 : 0);
      const out = names.sort((a, b) => rank(a) - rank(b) || ver(b) - ver(a)).slice(0, 5);
      console.warn(`[gemini] modelos disponibles: ${out.join(", ") || "ninguno"}`);
      return out;
    } catch {
      return [];
    }
  })();
  return geminiFound;
}

const RETRY = new Set([403, 404, 429, 500, 503]);
async function geminiPost(method: string, body: unknown, signal: AbortSignal) {
  const send = (model: string) => fetch(`${GEMINI}/models/${encodeURIComponent(model)}:${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": env.geminiKey },
    body: JSON.stringify(body),
    signal,
  });
  const first = geminiWorking || env.geminiModel;
  let res = await send(first);
  if (!RETRY.has(res.status)) { if (res.ok) geminiWorking = first; return res; }
  // 403: la clave no tiene permiso para ese modelo; 404: no existe; 429: sin cuota; 500/503: saturado. Se prueban los disponibles.
  let worst = res.status === 429 ? res : null;
  console.warn(`[gemini] ${first} → ${res.status}`);
  for (const model of (await discoverGemini()).filter((m) => m !== first)) {
    res = await send(model);
    if (!RETRY.has(res.status)) { if (res.ok) geminiWorking = model; return res; }
    if (res.status === 429 && !worst) worst = res;
    console.warn(`[gemini] ${model} → ${res.status}`);
  }
  // Si alguno respondió «sin cuota», ese es el error que importa.
  return worst ?? res;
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
  if (geminiCheck(r) === "MAX_TOKENS") throw new AiError("error", `gemini MAX_TOKENS (${r.usageMetadata?.thoughtsTokenCount ?? 0} de razonamiento)`);
  const out = geminiText(r).trim().replace(/^```(?:json)?\s*|\s*```$/g, "");
  try {
    return JSON.parse(out) as T;
  } catch {
    throw new AiError("error", "gemini JSON inválido");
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
  const base = {
    systemInstruction: { parts: [{ text: o.system }] },
    contents: [{ role: "user", parts: [{ text: o.query }] }],
    generationConfig: { maxOutputTokens: 8000 },
  };
  const signal = deadline(90_000, o.signal);
  let res = await geminiPost("generateContent", { ...base, tools: [{ google_search: {} }] }, signal);
  // La búsqueda de Google tiene una cuota propia, más estrecha que la del modelo. Si se agota,
  // Gemini responde con lo que ya sabe, igual que su app cuando no navega (sin fuentes).
  if (res.status === 429) {
    httpError("gemini-search", 429, await res.text().catch(() => ""));
    res = await geminiPost("generateContent", base, signal);
  }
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
