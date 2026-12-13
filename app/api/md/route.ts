import { markdownFor, notFoundMarkdown } from "@/lib/agent-markdown";
import { site } from "@/content/site";

export const dynamic = "force-dynamic";

/**
 * Versión Markdown de las páginas (acceptmarkdown.com). `proxy.ts` reescribe aquí las solicitudes
 * con `Accept: text/markdown` y las rutas con sufijo `.md`; la URL pública no cambia.
 */
function respond(req: Request, head = false) {
  const raw = req.headers.get("x-md-path") ?? new URL(req.url).searchParams.get("path") ?? "/";
  const path = raw.startsWith("/") ? raw.slice(0, 200) : "/";
  const md = markdownFor(path);
  const body = md ?? notFoundMarkdown(path);
  const headers: Record<string, string> = {
    "Content-Type": "text/markdown; charset=utf-8",
    Vary: "Accept",
    "Cache-Control": md ? "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" : "no-store",
    "X-Content-Type-Options": "nosniff",
  };
  if (md) headers.Link = `<${site.url}${path === "/" ? "" : path.replace(/\/+$/, "")}>; rel="canonical"`;
  return new Response(head ? null : body, { status: md ? 200 : 404, headers });
}

export const GET = (req: Request) => respond(req);
export const HEAD = (req: Request) => respond(req, true);
