/**
 * Auditoría de visibilidad en IA (GEO / LLMO). Lógica pura y textos: sin dependencias, testeable.
 * Reglas: el puntaje técnico sale de mediciones reales del sitio; la presencia sale de respuestas reales
 * de ChatGPT y Gemini con búsqueda web (sus API oficiales). Nada se simula ni se atribuye a otra IA.
 */

/* ───────── Motores consultados ───────── */

/** «claude» queda como respaldo cuando no hay claves de OpenAI ni de Google. */
export type Engine = "chatgpt" | "gemini" | "claude";
export const engineLabel: Record<Engine, string> = { chatgpt: "ChatGPT", gemini: "Gemini", claude: "Claude" };
/** Cada respuesta es una pregunta (q) hecha a un motor. */
export type Slot = { q: number; engine: Engine };
export const buildSlots = (queries: number, engines: Engine[]): Slot[] =>
  Array.from({ length: queries }, (_, q) => engines.map((engine) => ({ q, engine }))).flat();
/** Asistentes que la auditoría no consulta: motivo para conversar. */
export const otherAssistants = ["Claude", "Perplexity", "Copilot", "las respuestas con IA de Google"];

/* ───────── Entrada ───────── */

export type Platform = "wordpress" | "shopify" | "wix" | "webflow" | "squarespace" | "vtex" | "jumpseller" | "nextjs" | "a-medida" | "otra" | "no-se";
export const platforms: { id: Platform; label: string }[] = [
  { id: "wordpress", label: "WordPress / WooCommerce" },
  { id: "shopify", label: "Shopify" },
  { id: "wix", label: "Wix" },
  { id: "webflow", label: "Webflow" },
  { id: "squarespace", label: "Squarespace" },
  { id: "vtex", label: "VTEX" },
  { id: "jumpseller", label: "Jumpseller" },
  { id: "nextjs", label: "Next.js / React" },
  { id: "a-medida", label: "Desarrollo a medida" },
  { id: "otra", label: "Otra" },
  { id: "no-se", label: "No lo sé" },
];

export const countries: { code: string; label: string }[] = [
  { code: "CL", label: "Chile" }, { code: "AR", label: "Argentina" }, { code: "PE", label: "Perú" }, { code: "CO", label: "Colombia" },
  { code: "MX", label: "México" }, { code: "UY", label: "Uruguay" }, { code: "EC", label: "Ecuador" }, { code: "ES", label: "España" }, { code: "US", label: "Estados Unidos" },
];

export const audiences = [
  { id: "b2b", label: "Empresas (B2B)" },
  { id: "b2c", label: "Personas (B2C)" },
  { id: "ambos", label: "Ambos" },
] as const;

export const yesNo = [
  { id: "si", label: "Sí" },
  { id: "poco", label: "Poco" },
  { id: "no", label: "No" },
] as const;

export type GeoInput = {
  brand: string;
  website: string;
  keywords: string[];
  country: string;
  city: string;
  platform: Platform;
  audience: "b2b" | "b2c" | "ambos" | "";
  industry: string;
  business: string;
  competitors: string[];
  content: "si" | "poco" | "no" | "";
  googleProfile: "si" | "poco" | "no" | "";
};

const txt = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "");
const oneOf = <T extends string>(v: unknown, ids: readonly T[], dflt: T) => (ids.includes(v as T) ? (v as T) : dflt);

/** Normaliza el sitio ingresado a su origen (https://dominio/). Solo http(s), puertos estándar y nombres con punto. */
export function normalizeSiteUrl(input: string): URL | null {
  let s = input.trim();
  if (!s || s.length > 200) return null;
  if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
  try {
    const u = new URL(s);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    if (u.username || u.password) return null;
    if (u.port && u.port !== "80" && u.port !== "443") return null;
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(u.hostname)) return null;
    return new URL(`${u.protocol}//${u.hostname}/`);
  } catch {
    return null;
  }
}

export const hostOf = (u: string) => {
  try { return new URL(u).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; }
};

/** Valida y recorta la entrada. Devuelve null si falta lo esencial. */
export function sanitizeGeoInput(raw: unknown): GeoInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const brand = txt(r.brand, 80);
  const website = txt(r.website, 200);
  const keywords = (Array.isArray(r.keywords) ? r.keywords : []).map((k) => txt(k, 80)).filter(Boolean).slice(0, 3);
  if (brand.length < 2 || !normalizeSiteUrl(website) || keywords.length < 1) return null;
  return {
    brand,
    website: normalizeSiteUrl(website)!.toString(),
    keywords,
    country: oneOf(r.country, countries.map((c) => c.code), "CL"),
    city: txt(r.city, 60),
    platform: oneOf(r.platform, platforms.map((p) => p.id), "no-se"),
    audience: oneOf(r.audience, ["b2b", "b2c", "ambos", ""] as const, ""),
    industry: txt(r.industry, 80),
    business: txt(r.business, 600),
    competitors: (Array.isArray(r.competitors) ? r.competitors : []).map((c) => txt(c, 80)).filter(Boolean).slice(0, 3),
    content: oneOf(r.content, ["si", "poco", "no", ""] as const, ""),
    googleProfile: oneOf(r.googleProfile, ["si", "poco", "no", ""] as const, ""),
  };
}

export const countryName = (code: string) => countries.find((c) => c.code === code)?.label ?? "Chile";
export const placeOf = (i: Pick<GeoInput, "city" | "country">) => (i.city ? `${i.city}, ${countryName(i.country)}` : countryName(i.country));

/** Las preguntas que haría un cliente. No nombran la marca auditada, para no sesgar la respuesta. */
export function buildQueries(i: GeoInput): string[] {
  const forWhom = i.audience === "b2b" ? " para mi empresa" : "";
  return i.keywords.map((k) => `Estoy buscando ${k}${forWhom} en ${placeOf(i)}. ¿Qué empresas o proveedores me recomiendas?`);
}

/* ───────── robots.txt ───────── */

type RobotsGroup = { agents: string[]; rules: { allow: boolean; path: string }[] };
export type Robots = { groups: RobotsGroup[]; sitemaps: string[] };

export function parseRobots(text: string): Robots {
  const groups: RobotsGroup[] = [];
  const sitemaps: string[] = [];
  let cur: RobotsGroup | null = null;
  let lastWasAgent = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    const m = line.match(/^([a-z-]+)\s*:\s*(.*)$/i);
    if (!m) continue;
    const key = m[1].toLowerCase();
    const val = m[2].trim();
    if (key === "user-agent") {
      if (!cur || !lastWasAgent) { cur = { agents: [], rules: [] }; groups.push(cur); }
      cur.agents.push(val.toLowerCase());
      lastWasAgent = true;
    } else if (key === "allow" || key === "disallow") {
      if (cur && val) cur.rules.push({ allow: key === "allow", path: val });
      lastWasAgent = false;
    } else if (key === "sitemap") {
      if (val) sitemaps.push(val);
    } else lastWasAgent = false;
  }
  return { groups, sitemaps };
}

const ruleMatches = (rule: string, path: string) => {
  const re = new RegExp("^" + rule.replace(/[.+?^{}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$|\$$/, "$"));
  return re.test(path);
};

/** ¿El agente puede leer la ruta? Grupo más específico por nombre; si no hay, el de «*»; regla más larga gana, allow en empate. */
export function robotsAllows(r: Robots, agent: string, path = "/"): boolean {
  const a = agent.toLowerCase();
  let best: RobotsGroup[] = [];
  let bestLen = 0;
  for (const g of r.groups) {
    for (const t of g.agents) {
      if (t !== "*" && a.includes(t) && t.length >= bestLen) {
        if (t.length > bestLen) best = [];
        best.push(g);
        bestLen = t.length;
      }
    }
  }
  if (!best.length) best = r.groups.filter((g) => g.agents.includes("*"));
  const rules = best.flatMap((g) => g.rules).filter((x) => ruleMatches(x.path, path));
  if (!rules.length) return true;
  rules.sort((x, y) => y.path.length - x.path.length || Number(y.allow) - Number(x.allow));
  return rules[0].allow;
}

export const SEARCH_AGENTS = ["Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot", "Claude-SearchBot"] as const;
export const GEMINI_AGENT = "Google-Extended";

/* ───────── HTML ───────── */

export type HtmlFacts = {
  title: string;
  description: string;
  h1: number;
  lang: string;
  canonical: boolean;
  robotsMeta: string;
  og: boolean;
  jsonLdTypes: string[];
  words: number;
  keywordHits: string[];
  brandInText: boolean;
  detected: Platform | null;
};

const attrs = (tag: string) => {
  const out: Record<string, string> = {};
  for (const m of tag.matchAll(/([a-zA-Z:_-]+)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) out[m[1].toLowerCase()] = m[3] ?? m[4] ?? m[5] ?? "";
  return out;
};

const decode = (s: string) =>
  s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));

/** Minúsculas, sin tildes y solo letras y números separados por un espacio. */
export const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const hasPhrase = (haystack: string, phrase: string) => {
  const p = norm(phrase);
  return !!p && ` ${haystack} `.includes(` ${p} `);
};

function collectTypes(node: unknown, out: Set<string>, depth = 0) {
  if (depth > 6 || !node || typeof node !== "object") return;
  if (Array.isArray(node)) { node.forEach((n) => collectTypes(n, out, depth + 1)); return; }
  const o = node as Record<string, unknown>;
  const t = o["@type"];
  if (typeof t === "string") out.add(t);
  if (Array.isArray(t)) t.forEach((x) => typeof x === "string" && out.add(x));
  for (const [k, v] of Object.entries(o)) if (k !== "@context" && typeof v === "object") collectTypes(v, out, depth + 1);
}

export function detectPlatform(html: string): Platform | null {
  if (/wp-content|wp-includes|content="WordPress/i.test(html)) return "wordpress";
  if (/cdn\.shopify\.com|Shopify\.theme/i.test(html)) return "shopify";
  if (/static\.wixstatic\.com|content="Wix\.com/i.test(html)) return "wix";
  if (/data-wf-site|webflow\.com/i.test(html)) return "webflow";
  if (/squarespace/i.test(html)) return "squarespace";
  if (/vtex(commerce|assets|\.com)/i.test(html)) return "vtex";
  if (/jumpseller/i.test(html)) return "jumpseller";
  if (/\/_next\/|__NEXT_DATA__/.test(html)) return "nextjs";
  return null;
}

export function analyzeHtml(html: string, keywords: string[], brand: string): HtmlFacts {
  const head = html.slice(0, 400_000);
  const metas = [...head.matchAll(/<meta\s[^>]*>/gi)].map((m) => attrs(m[0]));
  const meta = (k: string) => metas.find((m) => (m.name ?? m.property ?? "").toLowerCase() === k)?.content?.trim() ?? "";
  const links = [...head.matchAll(/<link\s[^>]*>/gi)].map((m) => attrs(m[0]));
  const types = new Set<string>();
  for (const m of head.matchAll(/<script[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { collectTypes(JSON.parse(m[1].trim()), types); } catch { /* JSON-LD inválido: no suma */ }
  }
  const body = decode(
    head.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<svg[\s\S]*?<\/svg>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ").replace(/<head[\s\S]*?<\/head>/i, " ").replace(/<[^>]+>/g, " "),
  );
  const title = decode(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").replace(/\s+/g, " ").trim();
  const description = decode(meta("description"));
  const all = norm(`${title} ${description} ${body}`);
  return {
    title,
    description,
    h1: (head.match(/<h1[\s>]/gi) ?? []).length,
    lang: attrs(head.match(/<html[^>]*>/i)?.[0] ?? "").lang ?? "",
    canonical: links.some((l) => (l.rel ?? "").toLowerCase() === "canonical" && !!l.href),
    robotsMeta: meta("robots").toLowerCase(),
    og: !!meta("og:title") || !!meta("og:image"),
    jsonLdTypes: [...types].slice(0, 30),
    words: (body.match(/\p{L}{2,}/gu) ?? []).length,
    keywordHits: keywords.filter((k) => hasPhrase(all, k) || norm(k).split(" ").filter((w) => w.length > 3).every((w) => all.includes(w))),
    brandInText: hasPhrase(all, brand),
    detected: detectPlatform(head),
  };
}

/* ───────── Lo que mide el servidor ───────── */

export type ScanFacts = {
  url: string;
  finalUrl: string;
  status: number | null;
  https: boolean;
  blocked: boolean;
  error: string | null;
  ms: number;
  noindexHeader: boolean;
  html: HtmlFacts | null;
  robotsFound: boolean;
  agents: Record<string, boolean>;
  sitemap: boolean;
  llms: boolean;
};

/* ───────── Chequeos y puntaje ───────── */

export type CheckId = "access" | "bots" | "gemini" | "indexable" | "text" | "titles" | "h1" | "org" | "rich" | "keywords" | "sitemap" | "canonical" | "llms" | "lang" | "og";
export type CheckStatus = "ok" | "warn" | "fail" | "na";
export type Check = { id: CheckId; label: string; weight: number; status: CheckStatus; detail: string };

/** Peso de cada chequeo técnico. Se publica en la página tal cual. */
export const checkDefs: { id: CheckId; label: string; weight: number; what: string }[] = [
  { id: "access", label: "El sitio responde a una lectura automática", weight: 6, what: "La portada carga por HTTPS y no bloquea a un lector automático." },
  { id: "bots", label: "Los buscadores con IA pueden entrar", weight: 10, what: "robots.txt permite a Googlebot, Bingbot, OAI-SearchBot (ChatGPT), PerplexityBot y Claude-SearchBot." },
  { id: "gemini", label: "Google-Extended permitido (Gemini)", weight: 2, what: "robots.txt no bloquea a Google-Extended, que decide si Gemini puede usar el contenido." },
  { id: "indexable", label: "La portada se puede indexar", weight: 4, what: "Sin noindex ni nosnippet en la etiqueta robots o en la cabecera X-Robots-Tag." },
  { id: "text", label: "Hay texto legible sin JavaScript", weight: 8, what: "Al menos 300 palabras en el HTML que entrega el servidor." },
  { id: "titles", label: "Título y descripción", weight: 5, what: "Título de 10 a 70 caracteres y meta descripción de 50 a 170." },
  { id: "h1", label: "Un H1 claro", weight: 3, what: "Exactamente un encabezado H1 en la portada." },
  { id: "org", label: "Datos estructurados de la empresa", weight: 6, what: "JSON-LD de tipo Organization, LocalBusiness o similar." },
  { id: "rich", label: "Datos estructurados de oferta o respuestas", weight: 3, what: "JSON-LD de servicios, productos, preguntas frecuentes o artículos." },
  { id: "keywords", label: "Tus palabras clave están en la portada", weight: 4, what: "Las palabras clave que ingresaste aparecen en el título, la descripción o el texto." },
  { id: "sitemap", label: "Sitemap", weight: 4, what: "Sitemap declarado en robots.txt o publicado en /sitemap.xml." },
  { id: "canonical", label: "URL canónica", weight: 2, what: "Etiqueta canonical en la portada." },
  { id: "llms", label: "Archivo llms.txt", weight: 3, what: "Un resumen para asistentes en /llms.txt (propuesta reciente: no todos los asistentes lo leen)." },
  { id: "lang", label: "Idioma declarado", weight: 1, what: "Atributo lang en la etiqueta html." },
  { id: "og", label: "Vista previa para compartir", weight: 1, what: "Etiquetas Open Graph (título o imagen)." },
];

const ORG_RE = /Organization|LocalBusiness|Corporation|Store|ProfessionalService|Restaurant|Hotel|Dentist|Physician|LegalService|RealEstateAgent|AutoDealer|Business$/;
const RICH_RE = /^(FAQPage|Service|Product|Offer|AggregateOffer|Article|BlogPosting|NewsArticle|HowTo|Review|AggregateRating|Course|Event|SoftwareApplication)$/;

export function computeChecks(f: ScanFacts, input: Pick<GeoInput, "keywords">): Check[] {
  const h = f.html;
  const st = (id: CheckId, status: CheckStatus, detail: string): Check => {
    const d = checkDefs.find((x) => x.id === id)!;
    return { id, label: d.label, weight: d.weight, status, detail };
  };
  const unread = "No se pudo leer la portada.";
  const out: Check[] = [];

  if (f.error && !f.status) out.push(st("access", "fail", f.error));
  else if (f.blocked) out.push(st("access", "fail", `El sitio rechazó la lectura automática (código ${f.status}). Si un firewall bloquea bots, los asistentes de IA tampoco pueden leerlo.`));
  else if (f.status && f.status >= 400) out.push(st("access", "fail", `La portada respondió con error ${f.status}.`));
  else if (!f.https) out.push(st("access", "warn", "El sitio responde, pero sin HTTPS."));
  else out.push(st("access", "ok", `Responde por HTTPS en ${(f.ms / 1000).toFixed(1)} s.`));

  const blockedBots = SEARCH_AGENTS.filter((a) => f.agents[a] === false);
  if (!f.robotsFound) out.push(st("bots", "ok", "No hay robots.txt: por defecto, todos pueden entrar."));
  else if (!blockedBots.length) out.push(st("bots", "ok", "robots.txt permite a los cinco buscadores revisados."));
  else out.push(st("bots", blockedBots.length >= 3 ? "fail" : "warn", `robots.txt bloquea a: ${blockedBots.join(", ")}.`));

  out.push(f.agents[GEMINI_AGENT] === false ? st("gemini", "warn", "robots.txt bloquea a Google-Extended.") : st("gemini", "ok", "Google-Extended no está bloqueado."));

  if (!h) {
    for (const id of ["indexable", "text", "titles", "h1", "org", "rich", "keywords", "canonical", "lang", "og"] as CheckId[]) out.push(st(id, "na", unread));
  } else {
    const noindex = f.noindexHeader || /noindex|none/.test(h.robotsMeta);
    const nosnippet = /nosnippet/.test(h.robotsMeta);
    out.push(noindex ? st("indexable", "fail", "La portada pide no ser indexada (noindex).") : nosnippet ? st("indexable", "warn", "La portada pide no mostrar fragmentos (nosnippet): limita las respuestas con IA.") : st("indexable", "ok", "Indexable y sin restricciones de fragmentos."));
    out.push(h.words >= 300 ? st("text", "ok", `${h.words} palabras legibles sin JavaScript.`) : h.words >= 100 ? st("text", "warn", `Solo ${h.words} palabras legibles: poco contexto para un asistente.`) : st("text", "fail", `${h.words} palabras legibles: el contenido probablemente depende de JavaScript o es muy escaso.`));
    const tOk = h.title.length >= 10 && h.title.length <= 70;
    const dOk = h.description.length >= 50 && h.description.length <= 170;
    out.push(tOk && dOk ? st("titles", "ok", `Título de ${h.title.length} y descripción de ${h.description.length} caracteres.`) : st("titles", !h.title && !h.description ? "fail" : "warn", [!h.title ? "Sin título." : !tOk ? `Título de ${h.title.length} caracteres.` : "", !h.description ? "Sin meta descripción." : !dOk ? `Descripción de ${h.description.length} caracteres.` : ""].filter(Boolean).join(" ")));
    out.push(h.h1 === 1 ? st("h1", "ok", "Un H1.") : h.h1 === 0 ? st("h1", "fail", "Sin H1.") : st("h1", "warn", `${h.h1} H1 en la misma página.`));
    const org = h.jsonLdTypes.filter((t) => ORG_RE.test(t));
    const rich = h.jsonLdTypes.filter((t) => RICH_RE.test(t));
    out.push(org.length ? st("org", "ok", `Encontrado: ${org.slice(0, 3).join(", ")}.`) : st("org", "fail", h.jsonLdTypes.length ? `Hay JSON-LD (${h.jsonLdTypes.slice(0, 3).join(", ")}), pero no describe a la empresa.` : "Sin datos estructurados."));
    out.push(rich.length ? st("rich", "ok", `Encontrado: ${rich.slice(0, 3).join(", ")}.`) : st("rich", "warn", "Sin datos de servicios, productos ni preguntas frecuentes."));
    const miss = input.keywords.filter((k) => !h.keywordHits.includes(k));
    out.push(!miss.length ? st("keywords", "ok", "Las palabras clave aparecen en la portada.") : st("keywords", miss.length === input.keywords.length ? "fail" : "warn", `No aparecen: ${miss.map((k) => `«${k}»`).join(", ")}.`));
    out.push(h.canonical ? st("canonical", "ok", "Tiene canonical.") : st("canonical", "warn", "Sin canonical."));
    out.push(h.lang ? st("lang", "ok", `lang="${h.lang}".`) : st("lang", "warn", "Sin atributo lang."));
    out.push(h.og ? st("og", "ok", "Tiene Open Graph.") : st("og", "warn", "Sin Open Graph."));
  }
  out.push(f.sitemap ? st("sitemap", "ok", "Sitemap encontrado.") : st("sitemap", "fail", "No se encontró sitemap."));
  out.push(f.llms ? st("llms", "ok", "Tiene /llms.txt.") : st("llms", "warn", "Sin /llms.txt."));
  const order = checkDefs.map((d) => d.id);
  return out.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}

const factor: Record<CheckStatus, number> = { ok: 1, warn: 0.5, fail: 0, na: 0 };

/** Puntaje técnico 0–100. Los chequeos que no se pudieron medir no cuentan (y se avisa que es parcial). */
export function techScore(checks: Check[]) {
  const counted = checks.filter((c) => c.status !== "na");
  const total = counted.reduce((s, c) => s + c.weight, 0);
  return { score: total ? Math.round((counted.reduce((s, c) => s + c.weight * factor[c.status], 0) / total) * 100) : 0, partial: counted.length < checks.length };
}

/* ───────── Presencia en respuestas de IA ───────── */

export type GeoAnswer = {
  query: string;
  engine?: Engine;
  mentioned: boolean;
  cited: boolean;
  seen: boolean;
  companies: string[];
  competitors: string[];
  sources: string[];
  text: string;
  error?: string;
};

const matchesHost = (url: string, host: string) => {
  const h = hostOf(url);
  return !!h && (h === host || h.endsWith(`.${host}`));
};

/** Lee la respuesta: ¿nombra la marca?, ¿cita el dominio?, ¿lo vio en la búsqueda?, ¿qué competidores nombra? */
export function readAnswer(a: { query: string; text: string; citations: string[]; results: string[] }, i: Pick<GeoInput, "brand" | "website" | "competitors">, engine?: Engine): GeoAnswer {
  const host = hostOf(i.website);
  const lines = a.text.split("\n");
  const listLine = lines.findIndex((l) => /^\s*EMPRESAS\s*:/i.test(l));
  const companies = listLine >= 0 ? lines[listLine].replace(/^\s*EMPRESAS\s*:/i, "").split("|").map((s) => s.trim()).filter(Boolean).slice(0, 10) : [];
  const text = (listLine >= 0 ? lines.filter((_, n) => n !== listLine).join("\n") : a.text).trim();
  const body = norm(`${text} ${companies.join(" ")}`);
  const has = (p: string) => !!norm(p) && ` ${body} `.includes(` ${norm(p)} `);
  const sources = [...new Set([...a.citations, ...a.results].map(hostOf).filter(Boolean))].slice(0, 12);
  return {
    query: a.query,
    ...(engine ? { engine } : {}),
    mentioned: has(i.brand) || has(host),
    cited: a.citations.some((u) => matchesHost(u, host)),
    seen: a.results.some((u) => matchesHost(u, host)),
    companies,
    competitors: i.competitors.filter(has),
    sources,
    text: text.slice(0, 1800),
  };
}

/** Presencia 0–100: mencionada 60 %, citada como fuente 25 %, vista en los resultados 15 %. */
export function presenceScore(answers: (GeoAnswer | null)[]) {
  const ok = answers.filter((a): a is GeoAnswer => !!a && !a.error);
  if (!ok.length) return null;
  const pts = ok.reduce((s, a) => s + (a.mentioned ? 60 : 0) + (a.cited ? 25 : 0) + (a.seen ? 15 : 0), 0);
  return Math.round(pts / ok.length);
}

/** Puntaje final: 60 % técnico y 40 % presencia. Sin presencia medida, solo el técnico. */
export const overallScore = (tech: number, presence: number | null) => (presence === null ? tech : Math.round(tech * 0.6 + presence * 0.4));
export const scoreBand = (n: number) => (n >= 70 ? "Alta" : n >= 40 ? "Media" : "Baja");

/* ───────── Cómo resolver cada chequeo ───────── */

type Fix = { why: string; fix: string; on?: Partial<Record<Platform, string>> };
export const fixes: Record<CheckId, Fix> = {
  access: {
    why: "Si un lector automático no puede abrir el sitio, los rastreadores de los asistentes probablemente tampoco.",
    fix: "Revisa el firewall o la protección contra bots (por ejemplo, Cloudflare) y permite a los rastreadores de buscadores y asistentes. Activa HTTPS si falta.",
  },
  bots: {
    why: "ChatGPT, Perplexity, Claude y los buscadores necesitan leer el sitio para citarlo.",
    fix: "Quita las reglas «Disallow: /» para estos agentes en robots.txt. Si usas Cloudflare, revisa la opción de bloquear bots de IA.",
    on: {
      wordpress: "En Yoast SEO: Herramientas › Editor de archivos. En Rank Math: Ajustes generales › Editar robots.txt.",
      shopify: "Edita la plantilla robots.txt.liquid del tema (Tienda online › Temas › Editar código).",
      wix: "Usa el editor de robots.txt de la configuración SEO de Wix.",
      webflow: "Configuración del sitio › SEO › robots.txt.",
      nextjs: "Ajusta app/robots.ts (Metadata API) o el archivo public/robots.txt.",
    },
  },
  gemini: {
    why: "Google-Extended decide si Gemini puede usar tu contenido. Las respuestas con IA del buscador de Google dependen de Googlebot.",
    fix: "Si quieres aparecer en Gemini, quita el bloqueo a Google-Extended en robots.txt.",
  },
  indexable: {
    why: "Una página con noindex no entra en los índices de los que leen los asistentes; nosnippet limita lo que pueden citar.",
    fix: "Quita noindex y nosnippet de la portada (etiqueta meta robots o cabecera X-Robots-Tag).",
    on: { wordpress: "Ajustes › Lectura: desmarca «Disuadir a los motores de búsqueda de indexar este sitio»." },
  },
  text: {
    why: "Muchos rastreadores de IA no ejecutan JavaScript: si el texto no viene en el HTML, no existe para ellos.",
    fix: "Explica en la portada, en texto, qué haces, para quién, dónde y por qué elegirte. Si el sitio se arma con JavaScript, renderiza en el servidor las páginas clave.",
    on: { nextjs: "Usa renderizado en el servidor o generación estática (SSR/SSG) en las páginas clave, no solo componentes de cliente.", "a-medida": "Entrega el contenido principal en el HTML inicial (SSR o páginas estáticas)." },
  },
  titles: {
    why: "Título y descripción son el resumen que buscadores y asistentes leen primero.",
    fix: "Título con tu servicio principal y tu marca; descripción que diga qué haces, para quién y dónde.",
    on: {
      wordpress: "Edítalos en Yoast SEO o Rank Math, en la página de inicio.",
      shopify: "Tienda online › Preferencias (título y metadescripción de la página de inicio).",
      wix: "Configuración SEO de la página de inicio.",
      webflow: "Configuración de la página › SEO.",
      nextjs: "metadata (title y description) en app/layout.tsx o app/page.tsx.",
    },
  },
  h1: { why: "El H1 le dice al lector y a la máquina de qué trata la página.", fix: "Deja un solo H1 que diga qué haces (no solo el nombre de la marca)." },
  org: {
    why: "Los datos estructurados de la empresa ayudan a que buscadores y asistentes reconozcan tu marca como entidad: nombre, logo, sitio, redes y contacto.",
    fix: "Agrega JSON-LD de Organization o LocalBusiness con nombre, URL, logo, sameAs (redes), dirección y teléfono si aplica.",
    on: {
      wordpress: "Yoast SEO y Rank Math lo generan al completar los datos de la organización (nombre, logo y redes).",
      shopify: "Revisa si el tema ya lo incluye; si no, agrega un bloque JSON-LD en theme.liquid o usa una app de datos estructurados.",
      wix: "Wix permite agregar marcado de datos estructurados en la configuración SEO de cada página.",
      webflow: "Agrega un bloque <script type=\"application/ld+json\"> en el código personalizado de la página.",
      nextjs: "Inserta un <script type=\"application/ld+json\"> en el layout.",
    },
  },
  rich: {
    why: "Describir servicios, productos y preguntas frecuentes con datos estructurados deja tu oferta en un formato que las máquinas entienden sin adivinar.",
    fix: "Marca tus servicios o productos (Service, Product) y crea preguntas frecuentes reales con FAQPage.",
  },
  keywords: {
    why: "Si tu sitio no usa las palabras con que tus clientes preguntan, es difícil que una IA te asocie con esa necesidad.",
    fix: "Crea o ajusta una página por cada servicio clave, con la palabra exacta en el título, el H1 y una respuesta directa al inicio.",
  },
  sitemap: {
    why: "El sitemap ayuda a que los rastreadores encuentren todas tus páginas.",
    fix: "Publica un sitemap y decláralo en robots.txt (línea «Sitemap:»). Envíalo también en Google Search Console y Bing Webmaster Tools.",
    on: {
      wordpress: "WordPress genera /wp-sitemap.xml; Yoast y Rank Math generan /sitemap_index.xml.",
      shopify: "Shopify genera /sitemap.xml automáticamente: envíalo en Search Console.",
      wix: "Wix lo genera automáticamente: envíalo en Search Console.",
      webflow: "Configuración del sitio › SEO › activa el sitemap automático.",
      nextjs: "Crea app/sitemap.ts.",
    },
  },
  canonical: { why: "Evita que versiones duplicadas de una página compitan entre sí.", fix: "Agrega una etiqueta canonical que apunte a la URL principal de cada página." },
  llms: {
    why: "llms.txt resume en Markdown qué es tu empresa y cuáles son tus páginas clave. Es una propuesta reciente: no todos los asistentes lo leen, pero cuesta poco.",
    fix: "Publica /llms.txt con una descripción breve y enlaces a tus páginas principales.",
    on: {
      wordpress: "Súbelo a la raíz del sitio por FTP o el administrador de archivos del hosting, o usa un plugin que lo genere.",
      shopify: "Shopify no permite subir archivos a la raíz: una alternativa es subirlo a Archivos y redirigir /llms.txt a ese archivo.",
      nextjs: "Agrega public/llms.txt o una ruta app/llms.txt/route.ts.",
    },
  },
  lang: { why: "Declarar el idioma ayuda a mostrar tu sitio a quien pregunta en español.", fix: "Agrega lang=\"es\" (o es-CL) a la etiqueta html." },
  og: { why: "Define cómo se ve tu sitio al compartirlo en redes y mensajería.", fix: "Agrega og:title, og:description y og:image." },
};

export const fixFor = (id: CheckId, p: Platform) => fixes[id].on?.[p] ?? null;

/* ───────── Informe con IA ───────── */

export type GeoReport = {
  summary: string;
  diagnosis: { area: string; finding: string; impact: "alta" | "media" | "baja" }[];
  solutions: { title: string; why: string; steps: string[]; onPlatform: string; effort: "bajo" | "medio" | "alto" }[];
  contentPlan: { question: string; page: string }[];
  offsite: string[];
};

/* ───────── Página ───────── */

export const geoPage = {
  path: "/auditoria-visibilidad-ia",
  title: "¿Te recomienda la IA cuando tus clientes preguntan?",
  intro: "Ingresa tu marca, tu sitio y tres palabras clave. Reviso si los asistentes de IA pueden leer tu sitio, pregunto en tiempo real a ChatGPT y a Gemini, con búsqueda web, por tus servicios y te entrego un puntaje, un diagnóstico y cómo resolver cada punto.",
  disclaimer: "Las respuestas de los asistentes de IA cambian según la pregunta, el momento y la persona. Este resultado es una muestra, no una medición definitiva, y no garantiza posiciones.",
};

export const geoFaq: { q: string; a: string }[] = [
  { q: "¿Qué es GEO o LLMO?", a: "GEO (Generative Engine Optimization) o LLMO (LLM Optimization) es optimizar tu sitio y tu presencia en internet para que los asistentes de IA, como ChatGPT, Gemini, Perplexity o Claude, entiendan tu negocio y lo mencionen o citen cuando alguien pregunta por lo que ofreces. Se apoya en el SEO: si los buscadores no te encuentran, los asistentes que buscan en la web tampoco." },
  { q: "¿Cómo aparecer en ChatGPT, Gemini y Perplexity?", a: "No hay un botón para aparecer. Lo que sí depende de ti: que sus rastreadores puedan leer tu sitio (robots.txt y firewall), que el contenido esté en texto y no solo en JavaScript, que cada servicio tenga una página que responda la pregunta del cliente, que tu empresa esté descrita con datos estructurados y que otros sitios confiables te mencionen: directorios, medios, reseñas y comparativas." },
  { q: "¿Esta auditoría consulta a ChatGPT y a Gemini?", a: "Sí. Cada palabra clave se pregunta en tiempo real a ChatGPT y a Gemini a través de sus API oficiales, con búsqueda web activada y sin nombrar tu marca, como lo haría un cliente. Las respuestas pueden variar respecto de la app que usa cada persona (versión del modelo, historial, ubicación). Claude, Perplexity o Copilot no se consultan aquí; si quieres saber qué dicen, conversemos. La parte técnica sí aplica a todos: revisa si cada rastreador puede leer tu sitio." },
  { q: "¿Cómo se calcula el puntaje?", a: "El puntaje combina la preparación técnica (60 %), medida en tu portada, robots.txt, sitemap y llms.txt, y la presencia en respuestas de IA (40 %): si te mencionan (60 % de la presencia), si citan tu sitio como fuente (25 %) y si tu sitio apareció en los resultados que leyó la IA (15 %). Cada chequeo técnico tiene un peso publicado en esta página." },
  { q: "¿Se puede garantizar aparecer en las respuestas de la IA?", a: "No. Nadie controla lo que responde un asistente. Lo que se puede hacer es quitar barreras técnicas, publicar contenido que responda lo que tus clientes preguntan y ganar menciones en fuentes confiables. Eso aumenta la probabilidad de aparecer y se mide en el tiempo." },
  { q: "¿Qué datos guarda la herramienta?", a: "Guarda lo que ingresas sobre tu empresa (marca, sitio, palabras clave y datos del negocio), los resultados técnicos, las respuestas de la IA y el informe, sin nombre ni correo, durante 12 meses. No escribas datos personales en los campos. Si decides enviarle el informe a Nelson, tu nombre y correo viajan solo en ese correo." },
];

/** Qué rastreador usa cada asistente. Se muestra en la página y en la versión Markdown. */
export const aiCrawlers: { assistant: string; search: string; training: string }[] = [
  { assistant: "ChatGPT", search: "OAI-SearchBot (búsqueda) y ChatGPT-User (cuando una persona pide abrir una página)", training: "GPTBot" },
  { assistant: "Gemini y Google", search: "Googlebot (buscador y respuestas con IA de Google)", training: "Google-Extended (uso del contenido en Gemini)" },
  { assistant: "Perplexity", search: "PerplexityBot y Perplexity-User", training: "—" },
  { assistant: "Claude", search: "Claude-SearchBot y Claude-User", training: "ClaudeBot" },
  { assistant: "Copilot", search: "Bingbot", training: "—" },
];

/** Guía breve para aparecer en respuestas de IA. */
export const geoSteps: { t: string; d: string }[] = [
  { t: "Abre la puerta a los rastreadores", d: "Revisa que robots.txt y el firewall no bloqueen a los buscadores con IA. Si no pueden leerte, no pueden recomendarte." },
  { t: "Pon tu contenido en texto", d: "Lo importante tiene que estar en el HTML que entrega el servidor. Muchos rastreadores de IA no ejecutan JavaScript." },
  { t: "Una página por cada pregunta de tus clientes", d: "Cada servicio clave merece su página: la respuesta directa al inicio y el detalle después. Es la arquitectura de contenidos que las IA pueden citar." },
  { t: "Describe tu empresa como entidad", d: "Nombre, servicios, ubicación y redes con datos estructurados (JSON-LD), y los mismos datos en tu sitio, tu perfil de Google y los directorios." },
  { t: "Gana menciones donde la IA busca", d: "Las IA citan directorios, medios, reseñas y comparativas. Estar ahí, con información correcta, pesa tanto como tu propio sitio." },
  { t: "Mide y repite", d: "Las respuestas cambian. Repite las mismas preguntas cada cierto tiempo y mide si empiezas a aparecer." },
];
