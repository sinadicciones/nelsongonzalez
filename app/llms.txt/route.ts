import { site } from "@/content/site";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

/** Resumen del sitio para modelos de lenguaje (formato llms.txt). Se genera desde el mismo contenido del sitio. */
export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const body = `# ${site.person}

> ${site.description}

Sitio personal y portafolio profesional de ${site.person} (Chile). Las cifras del sitio indican su origen: «reportada por Nelson» (evidencia pendiente) o fuente pública con fecha. Las demostraciones usan datos ficticios y están marcadas como tales.

## Páginas principales

- [Sobre mí](${u("/sobre-mi")}): quién es, preguntas frecuentes y las 13 métricas con su estado de verificación.
- [Trayectoria](${u("/trayectoria")}): evolución profesional en ocho capítulos.
- [Proyectos](${u("/proyectos")}): nueve proyectos propios con caso de estudio.
- [Skills](${u("/skills")}): competencias y herramientas (niveles autoevaluados).
- [Liderazgo](${u("/liderazgo")}): principios de liderazgo y plan de 90 días.
- [Laboratorio](${u("/lab")}): mapa del ecosistema de marketing y módulos interactivos.
- [De una señal a una oportunidad](${u("/lab/inteligencia-comercial")}): demostración de inteligencia comercial B2B.
- [Resultados en vivo](${u("/lab/resultados")}): datos agregados del A/B del hero (con prueba estadística) y del funnel de automatización.
- [Automatización de marketing en vivo](${u("/lab/automatizacion")}): suscripción con doble opt-in, flujos por intereses, carrito abandonado y simulador.
- [Asistente con IA](${u("/lab/asistente")}): responde preguntas sobre Nelson usando solo el contenido del sitio (en prueba).
- [Contacto](${u("/contacto")}): cómo contactar a Nelson${site.contactEmail ? ` (${site.contactEmail})` : ""}.
- [Solicitar una entrevista](${u("/entrevista")}): formulario en dos pasos.

## Proyectos

${projects.map((p) => `- [${p.name}](${u(`/proyectos/${p.slug}`)}): ${p.summary} Estado: ${p.status}. Rol: ${p.role}.`).join("\n")}

## Busca

${site.targetRoles.map((r) => `- ${r}`).join("\n")}

## Perfiles

${site.sameAs.map((s) => `- ${s}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
