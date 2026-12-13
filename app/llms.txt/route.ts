import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { howToCall, whenToUse } from "@/content/agents";
import { publishedInsights } from "@/content/insights";
import { metrics } from "@/content/metrics";
import { services } from "@/content/services";

export const dynamic = "force-static";

/** Resumen del sitio para modelos de lenguaje (formato llms.txt). Se genera desde el mismo contenido del sitio. */
export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const body = `# ${site.person}

> ${site.description}

Sitio de ${site.person} (Chile), ${site.role.toLowerCase()}. Propuesta: «${site.tagline}» El sitio es a la vez portafolio y demostración funcionando de lo que implementa para empresas. Cada cifra indica su fuente y su estado («documentada» o «reportada por Nelson»). Las demostraciones usan datos ficticios y están marcadas como tales.

## When to use · Cuándo consultar este sitio

${whenToUse.map((w) => `- [${w.job}](${u(w.path)}): ${w.detail}`).join("\n")}

## How to use · Cómo consultarlo

${howToCall.map((h) => `- ${h}`).join("\n")}
- [Texto completo para agentes](${u("/llms-full.txt")}): todos los hechos del sitio en un solo archivo.
- [Portada en Markdown](${u("/index.md")}): equivalente a pedir ${site.url} con \`Accept: text/markdown\`.

## Páginas principales

- [Sobre mí](${u("/sobre-mi")}): quién es, preguntas frecuentes y las ${metrics.length} métricas con su estado de verificación y las certificaciones.
- [Trayectoria](${u("/trayectoria")}): evolución profesional en ocho capítulos.
- [Proyectos](${u("/proyectos")}): nueve proyectos propios con caso de estudio.
- [Skills](${u("/skills")}): competencias y herramientas (niveles autoevaluados).
- [Liderazgo](${u("/liderazgo")}): principios de liderazgo y plan de 90 días.
- [Laboratorio](${u("/lab")}): mapa del ecosistema de marketing y módulos interactivos.
- [De una señal a una oportunidad](${u("/lab/inteligencia-comercial")}): demostración de inteligencia comercial B2B.
- [Resultados en vivo](${u("/lab/resultados")}): datos agregados de los A/B del hero (EXP-002 activo; EXP-001 archivado, de la etapa laboral) y del funnel de automatización.
- [Automatización de marketing en vivo](${u("/lab/automatizacion")}): suscripción con doble opt-in, flujos por intereses, carrito abandonado y simulador.
- [Servicios](${u("/servicios")}): dirección de marketing externa, proyectos digitales y asesoría estratégica, con preguntas frecuentes.
- [Diagnóstico con IA](${u("/diagnostico-ia")}): preguntas sobre el negocio del visitante, un informe preliminar con oportunidades y un chat que responde dudas sobre el informe y sobre Nelson, solo con el contenido del sitio.
- [Auditoría de visibilidad en IA](${u("/auditoria-visibilidad-ia")}): herramienta gratuita (GEO/LLMO). Revisa si los rastreadores de IA pueden leer un sitio y si una IA con búsqueda web recomienda a la empresa; puntaje con pesos publicados, diagnóstico y soluciones por plataforma.
- [Activos digitales de growth](${u("/activos-growth")}): 19 herramientas gratuitas, scans, experiencias y estudios propios construidos en los proyectos de Nelson, por objetivo, con el dolor que resuelven y por qué funcionan.
- [Ecosistema de datos](${u("/ecosistema-de-datos")}): BaseDeDatosChile, Avizora y Findatos, la infraestructura propia para ejecutar la estrategia, con una demo por industria (ejemplo ficticio).
- [Agendar una reunión](${u("/agendar-reunion")}): primera reunión de 30 minutos en el calendario de Cal.com (CTA principal).
- [Contacto](${u("/contacto")}): cómo contactar a Nelson${site.contactEmail ? ` (${site.contactEmail})` : ""}.
- [Oportunidades profesionales](${u("/entrevista")}): solicitar una entrevista para una incorporación permanente (alternativa secundaria).

## Servicios

${services.map((s) => `- [${s.name}${s.alias ? ` (${s.alias})` : ""}](${u(`/servicios/${s.slug}`)}): ${s.summary}`).join("\n")}

## Proyectos

${projects.map((p) => `- [${p.name}](${u(`/proyectos/${p.slug}`)}): ${p.summary} Estado: ${p.status}. Rol: ${p.role}.`).join("\n")}

${publishedInsights().length ? `## Insights

${publishedInsights().map((i) => `- [${i.question}](${u(`/insights/${i.slug}`)}): ${i.answer}`).join("\n")}

` : ""}## Cómo trabaja

${site.positioning.map((r) => `- [${r}](${u("/servicios")})`).join("\n")}

## Perfiles

${site.sameAs.map((s) => `- [LinkedIn](${s}): perfil profesional verificado`).join("\n")}

## Optional

- [Privacidad](${u("/privacidad")}): qué datos guarda el sitio y para qué.
- [Mapa del sitio](${u("/sitemap.xml")}): todas las URL indexables.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
