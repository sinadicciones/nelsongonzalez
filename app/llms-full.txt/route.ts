import { site } from "@/content/site";
import { knowledge } from "@/lib/server/knowledge";

export const dynamic = "force-static";

/** Todos los hechos del sitio en un archivo (convención llms-full.txt). Misma fuente que el asistente con IA. */
export function GET() {
  const body = `# ${site.person} · contenido completo

> Hechos publicados en ${site.url}, generados desde el contenido versionado del sitio. Las cifras son reportadas por Nelson y ninguna está auditada; las demostraciones usan datos ficticios. Lo que no aparece aquí, el sitio no lo afirma.

${knowledge()}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
