import "server-only";
import { publicRoutes, site } from "@/content/site";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import type { Candidate, Fingerprint, ProspectEmail } from "@/content/prospect";
import { geminiJson, type Usage } from "./llm";
import { knowledge } from "./knowledge";

/** Páginas del sitio que el email puede enlazar. La IA elige una; el servidor la valida. */
export function linkCatalog() {
  const pages: { path: string; what: string }[] = [
    ...services.map((s) => ({ path: `/servicios/${s.slug}`, what: `Servicio: ${s.name}. ${s.summary}` })),
    ...projects.map((p) => ({ path: `/proyectos/${p.slug}`, what: `Caso: ${p.name} (${p.domain}). ${p.headline} ${p.summary}` })),
    { path: "/auditoria-visibilidad-ia", what: "Herramienta gratuita: auditoría de visibilidad en ChatGPT y Gemini." },
    { path: "/diagnostico-ia", what: "Herramienta gratuita: diagnóstico de marketing con IA." },
    { path: "/activos-growth", what: "Galería de activos digitales de growth (herramientas, scans, experiencias) creados en proyectos propios." },
    { path: "/lab/automatizacion", what: "Demostración de automatización de email marketing (bienvenida, carrito, seguimiento)." },
    { path: "/lab/inteligencia-comercial", what: "Demostración de inteligencia comercial con señales de mercado." },
    { path: "/lab/resultados", what: "Panel público de medición del propio sitio (experimentos A/B y conversiones)." },
    { path: "/ecosistema-de-datos", what: "Ecosistema de plataformas de datos propias." },
    { path: "/sobre-mi", what: "Perfil de Nelson." },
  ];
  const valid = new Set<string>(publicRoutes.map((r) => r.path));
  return pages.filter((p) => valid.has(p.path) || p.path.startsWith("/servicios/") || p.path.startsWith("/proyectos/"));
}

const FACTS = (f: Fingerprint) => JSON.stringify({
  sitio: f.finalUrl, titulo: f.title, descripcion: f.description, idioma: f.lang, encabezados: f.headings,
  plataforma: f.platforms, medicion: f.tracking, email_marketing: f.marketing, chat: f.chat, agenda: f.booking, redes: f.socials,
  whatsapp: f.whatsapp, telefono_clicable: f.phone, formularios: f.forms, ecommerce: f.ecommerce, blog: f.blog, palabras_portada: f.words,
  https: f.https, sitemap: f.sitemap, llms_txt: f.llms, bots_ia_bloqueados: f.aiAgentsBlocked, datos_estructurados: f.jsonLdTypes,
  texto_portada: f.excerpt.slice(0, 3000),
});

const ANALYSIS_RULES = `Eres el analista comercial de ${site.person} (${site.role}). Recibes la huella digital de la portada del sitio de una empresa y una lista de oportunidades detectadas por reglas, cada una con su evidencia.
Tu trabajo:
1. Entender el negocio solo con lo que dice su sitio: qué vende, a quién, rubro y país si se deduce. Si algo no se deduce, escribe «no se deduce».
2. Elegir y ordenar entre 2 y 5 oportunidades SOLO de la lista recibida (usa sus id). Para cada una explica, en una o dos frases y aterrizado a ESTE negocio, por qué importa. No inventes problemas ni cifras ni resultados. «No detectado en la portada» no significa «no existe»: dilo con esa prudencia.
3. Proponer el ángulo de entrada para un email frío: una observación concreta y positiva o neutra de su sitio que muestre que se revisó de verdad.
Escribe en español de Chile, claro y sin jerga.`;

const ANALYSIS_SCHEMA = {
  type: "object",
  properties: {
    business: { type: "object", properties: { name: { type: "string" }, what: { type: "string" }, audience: { type: "string" }, sector: { type: "string" }, country: { type: "string" } }, required: ["name", "what", "audience", "sector", "country"] },
    summary: { type: "string" },
    opportunities: { type: "array", items: { type: "object", properties: { id: { type: "string" }, why: { type: "string" } }, required: ["id", "why"] } },
    angle: { type: "string" },
  },
  required: ["business", "summary", "opportunities", "angle"],
};

export type Analysis = {
  business: { name: string; what: string; audience: string; sector: string; country: string };
  summary: string;
  opportunities: (Candidate & { why: string })[];
  angle: string;
};

const s = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

export async function analyzeProspect(f: Fingerprint, cands: Candidate[], signal: AbortSignal, track: (u: Usage) => void): Promise<Analysis> {
  const user = `<huella>${FACTS(f)}</huella>\n<oportunidades>${JSON.stringify(cands.map(({ id, area, title, evidence }) => ({ id, area, title, evidence })))}</oportunidades>`;
  const raw = await geminiJson<Record<string, unknown>>({ system: ANALYSIS_RULES, user, schema: ANALYSIS_SCHEMA, maxTokens: 16_000, signal, timeoutMs: 70_000 }, track);
  const b = (raw.business ?? {}) as Record<string, unknown>;
  const seen = new Set<string>();
  const opps = (Array.isArray(raw.opportunities) ? raw.opportunities : []).flatMap((o: Record<string, unknown>) => {
    const c = cands.find((x) => x.id === o?.id);
    if (!c || seen.has(c.id)) return [];
    seen.add(c.id);
    return [{ ...c, why: s(o.why, 400) || c.evidence }];
  }).slice(0, 5);
  return {
    business: { name: s(b.name, 80) || f.domain, what: s(b.what, 300), audience: s(b.audience, 200), sector: s(b.sector, 80), country: s(b.country, 40) },
    summary: s(raw.summary, 600),
    // Si la IA no eligió ninguna válida, se usan las tres de mayor peso.
    opportunities: opps.length ? opps : cands.slice(0, 3).map((c) => ({ ...c, why: c.evidence })),
    angle: s(raw.angle, 300),
  };
}

const EMAIL_RULES = `Escribes emails de primer contacto (email frío B2B) para ${site.person}, ${site.role}, en Chile. El email lo enviará él mismo, uno a uno, desde su correo.
Reglas:
- Español de Chile. Tratamiento según se indique (tú o usted). Máximo 130 palabras en el cuerpo. Párrafos cortos. Nada de «Espero que estés muy bien» ni frases de relleno.
- Abre con una observación concreta del sitio del destinatario (usa el ángulo y los datos recibidos). Muestra que lo revisaste, sin sonar a auditoría ni a reproche.
- Menciona solo las oportunidades seleccionadas (una o dos), en lenguaje de negocio: qué ganan, no tecnicismos. Si algo «no se detectó», dilo con prudencia («no vi…», «no encontré…»).
- Preséntate en una o dos frases usando SOLO lo que dice <perfil>: no inventes cargos, títulos, certificaciones, clientes, fechas ni resultados. Conecta la experiencia más pertinente para este negocio (un proyecto o capacidad del perfil). Evita cifras; si usas una, cópiala tal cual del perfil.
- Escribe [ENLACE] exactamente una vez, en una frase natural que explique qué verá ahí (por ejemplo «te dejo un caso parecido: [ENLACE]»). Elige en "link" la ruta más coherente con lo que necesita, de la lista <paginas>.
- Cierra con una llamada a la acción para una conversación breve (20 a 30 minutos) y escribe [AGENDA] donde va el link para agendar. Una sola pregunta de cierre, fácil de responder.
- No firmes, no agregues despedida final ni línea de baja: se agregan después.
- No menciones herramientas de escaneo, robots, IA que analizó el sitio ni «huella digital».
- Asuntos: tres opciones, cortas (máximo 7 palabras), específicas para la empresa, sin clickbait, sin mayúsculas sostenidas ni emojis.`;

const EMAIL_SCHEMA = {
  type: "object",
  properties: { subjects: { type: "array", items: { type: "string" } }, body: { type: "string" }, link: { type: "string" } },
  required: ["subjects", "body", "link"],
};

export const SIGNATURE = `${site.person}\n${site.role}\n${site.url.replace(/^https?:\/\//, "")}`;
export const optOut = (tone: "tu" | "usted") => tone === "usted"
  ? "Si no es un tema para ustedes ahora, respóndame «no» y no vuelvo a escribirle."
  : "Si no es un tema para ustedes ahora, respóndeme «no» y no vuelvo a escribirte.";

const utm = (path: string, content: string) => `${site.url}${path}${path.includes("?") ? "&" : "?"}utm_source=email&utm_medium=prospeccion&utm_campaign=email-frio&utm_content=${content}`;

export async function writeEmail(
  o: { fp: Fingerprint; analysis: Analysis; selected: string[]; contactName: string; tone: "tu" | "usted"; extra: string },
  signal: AbortSignal,
  track: (u: Usage) => void,
): Promise<ProspectEmail> {
  const chosen = o.analysis.opportunities.filter((x) => o.selected.includes(x.id));
  const opps = (chosen.length ? chosen : o.analysis.opportunities.slice(0, 2)).slice(0, 3);
  const catalog = linkCatalog();
  const greeting = o.contactName ? `Hola ${o.contactName.split(/\s+/)[0]},` : `Hola, equipo de ${o.analysis.business.name}:`;
  const user = [
    `<perfil>\n${knowledge()}\n</perfil>`,
    `<paginas>${JSON.stringify(catalog)}</paginas>`,
    `<empresa>${JSON.stringify({ ...o.analysis.business, sitio: o.fp.finalUrl, resumen: o.analysis.summary, angulo: o.analysis.angle, titulo: o.fp.title })}</empresa>`,
    `<oportunidades_seleccionadas>${JSON.stringify(opps.map(({ title, evidence, why, links }) => ({ title, evidence, why, paginas_sugeridas: links })))}</oportunidades_seleccionadas>`,
    `Tratamiento: ${o.tone === "usted" ? "usted (formal)" : "tú (cercano y profesional)"}.`,
    `El email empieza con este saludo, que ya está escrito (no lo repitas): «${greeting}»`,
    o.extra ? `Indicación de Nelson para este email: ${o.extra}` : "",
  ].filter(Boolean).join("\n\n");
  const raw = await geminiJson<{ subjects?: unknown; body?: unknown; link?: unknown }>({ system: EMAIL_RULES, user, schema: EMAIL_SCHEMA, maxTokens: 16_000, signal, timeoutMs: 80_000 }, track);
  const wanted = s(raw.link, 120).replace(/^https?:\/\/[^/]+/, "").split("?")[0];
  const link = catalog.some((p) => p.path === wanted) ? wanted : (opps[0]?.links[0] ?? "/servicios");
  const linkUrl = utm(link, "caso");
  const agenda = utm("/agendar-reunion", "agenda");
  let body = typeof raw.body === "string" ? raw.body.trim().replace(/\r/g, "").replace(/\n{3,}/g, "\n\n").slice(0, 3000) : "";
  if (!body) throw new Error("email vacío");
  body = body.replace(/^(hola|estimad[oa]s?)[^\n]*\n+/i, "");
  body = body.includes("[ENLACE]") ? body.replace("[ENLACE]", linkUrl).replaceAll("[ENLACE]", "") : `${body}\n\nTe dejo más contexto aquí: ${linkUrl}`;
  body = body.includes("[AGENDA]") ? body.replace("[AGENDA]", agenda).replaceAll("[AGENDA]", "") : `${body}\n\nSi te acomoda, puedes elegir un horario aquí: ${agenda}`;
  const subjects = (Array.isArray(raw.subjects) ? raw.subjects : []).map((x) => s(x, 90)).filter(Boolean).slice(0, 3);
  return {
    subjects: subjects.length ? subjects : [`Una idea para ${o.analysis.business.name}`],
    body: `${greeting}\n\n${body}\n\nSaludos,\n${SIGNATURE}\n\n${optOut(o.tone)}`,
    link,
    opportunities: opps.map((x) => x.id),
  };
}
