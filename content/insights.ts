/**
 * Insights (Fase 6). Artículos escritos por Nelson, pensados para SEO y GEO:
 * el título es una pregunta real y el primer párrafo la responde directo (lo que citan los buscadores con IA).
 *
 * Reglas editoriales:
 * - Solo Nelson escribe y aprueba el contenido. Nada se publica con cifras o casos inventados.
 * - Cada cifra se cita con su estado (reportada por Nelson / fuente pública con fecha) y su fuente en `evidence`.
 * - `status: "publicado"` + `publishedAt` es lo único que se ve en producción. Los borradores solo se ven
 *   en entornos de preview de Vercel (con noindex y un aviso), para revisarlos antes de publicar.
 *
 * Este archivo no importa nada con alias (@/) para poder validarse con `npm test`.
 */

export type InsightTopic = "Inbound" | "Growth" | "SEO y GEO" | "IA aplicada" | "Sales Intelligence" | "Automatización" | "Liderazgo";
export type InsightStatus = "borrador" | "publicado";

export type Insight = {
  slug: string;
  /** Título en forma de pregunta (H1). */
  question: string;
  /** Respuesta directa en el primer párrafo: 30 a 90 palabras. Es el fragmento que suelen citar los resúmenes de IA. */
  answer: string;
  /** Meta description: 70 a 160 caracteres. */
  description: string;
  topic: InsightTopic;
  status: InsightStatus;
  /** AAAA-MM-DD. Obligatoria para publicar. */
  publishedAt: string | null;
  updatedAt: string | null;
  /** Cuerpo: cada sección se titula con una pregunta y se responde en párrafos. */
  sections: { question: string; paragraphs: string[] }[];
  /** Fuentes de cada afirmación: fichas del sitio (/sobre-mi#metricas, /proyectos/...) o fuentes externas. */
  evidence: { label: string; href: string }[];
  /** Proyectos del sitio que respaldan el artículo (slugs de content/projects.ts). */
  relatedProjects: string[];
};

export const insights: Insight[] = [];

/**
 * Temas propuestos (NO se publican): preguntas que las cifras y proyectos del sitio ya pueden respaldar.
 * Para escribir uno, cópialo a `insights` con su respuesta, secciones y fuentes.
 */
export const editorialBacklog: { question: string; topic: InsightTopic; supportedBy: string }[] = [
  { question: "¿Qué son las señales empresariales y cómo se usan para prospectar en B2B?", topic: "Sales Intelligence", supportedBy: "Caso Avizora (/proyectos/avizora) y demo /lab/inteligencia-comercial" },
  { question: "¿Cuánto cuesta construir un MVP con IA frente a hacerlo de forma tradicional?", topic: "IA aplicada", supportedBy: "Analizatext y Bórrame: ≈ USD 500 y ≈ 1 mes cada uno vs. ≈ USD 10.000 y ≈ 3 meses (TuCumpleañosFeliz). Cifras reportadas" },
  { question: "¿Cómo crecer en redes de forma orgánica con un proyecto de impacto social?", topic: "Growth", supportedBy: "SinAdicciones: ≈ 200K seguidores en 4 meses (M-005, reportada)" },
  { question: "¿Qué es el GEO y en qué se diferencia del SEO?", topic: "SEO y GEO", supportedBy: "Este mismo sitio: llms.txt, Markdown para agentes y la pestaña IA · GEO del X-Ray" },
  { question: "¿Cómo diseñar una automatización de email que no se sienta invasiva?", topic: "Automatización", supportedBy: "/lab/automatizacion: doble opt-in, tope de frecuencia y carrito abandonado" },
  { question: "¿Qué debería hacer un líder de marketing en sus primeros 90 días?", topic: "Liderazgo", supportedBy: "/liderazgo: metodología Entender · Potenciar · Ejecutar" },
  { question: "¿Cómo pasó el inbound marketing de novedad a estándar en Chile?", topic: "Inbound", supportedBy: "InboundMarketingChile.cl, columnas en Startup Daily y charlas en la Universidad Mayor" },
];

/** ¿Se muestran borradores? Solo fuera de producción (previews de Vercel y local). */
export const showDrafts = () => process.env.VERCEL_ENV !== "production" && process.env.NODE_ENV !== "test" && process.env.INSIGHTS_DRAFTS !== "0";

export const publishedInsights = () =>
  insights.filter((i) => i.status === "publicado" && i.publishedAt).sort((a, b) => (b.publishedAt! > a.publishedAt! ? 1 : -1));

export const visibleInsights = () => (showDrafts() ? insights : publishedInsights());
export const getInsight = (slug: string) => visibleInsights().find((i) => i.slug === slug);

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

/** Problemas que impiden publicar un artículo. Vacío = listo. */
export function insightProblems(i: Insight): string[] {
  const p: string[] = [];
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(i.slug)) p.push("slug inválido (minúsculas, números y guiones)");
  if (!/[?¿]/.test(i.question)) p.push("el título debe ser una pregunta");
  const w = words(i.answer);
  if (w < 30 || w > 90) p.push(`la respuesta directa debe tener 30–90 palabras (tiene ${w})`);
  if (i.description.length < 70 || i.description.length > 160) p.push(`la descripción debe tener 70–160 caracteres (tiene ${i.description.length})`);
  if (i.status === "publicado") {
    if (!i.publishedAt || !/^\d{4}-\d{2}-\d{2}$/.test(i.publishedAt)) p.push("falta publishedAt (AAAA-MM-DD)");
    if (i.sections.length < 2) p.push("al menos 2 secciones");
    if (!i.evidence.length) p.push("al menos una fuente en evidence");
  }
  return p;
}
