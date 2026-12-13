import { NextResponse, type NextRequest } from "next/server";
import { prefersMarkdown } from "@/lib/accept";

/**
 * Negociación de contenido para agentes de IA.
 * - `Accept: text/markdown` (preferido sobre HTML) → la misma URL responde Markdown.
 * - `/ruta.md` → Markdown de `/ruta` (y `/index.md` → portada).
 * - Navegadores (text/html) → HTML de siempre. La respuesta Markdown lleva `Vary: Accept`.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const mdSuffix = pathname.endsWith(".md");
  // HTML: sin cambios. En Vercel el proxy corre antes del caché, así que HTML y Markdown nunca se mezclan;
  // no se fuerza Vary en el HTML porque Next lo usa para separar las respuestas RSC.
  if (!mdSuffix && !prefersMarkdown(req.headers.get("accept"))) return NextResponse.next();
  const target = mdSuffix ? pathname.slice(0, -3).replace(/\/index$/, "") || "/" : pathname;
  const url = req.nextUrl.clone();
  url.pathname = "/api/md";
  url.search = `?path=${encodeURIComponent(target)}`;
  // La ruta también viaja en un header: en el handler, req.url puede conservar la URL original.
  const headers = new Headers(req.headers);
  headers.set("x-md-path", target);
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = {
  // Todo menos API, internos de Next y archivos estáticos (imágenes, video, fuentes, txt, xml...). `.md` sí pasa.
  matcher: ["/((?!api/|_next/|.*\\.(?:png|jpe?g|webp|avif|gif|svg|ico|mp4|webm|vtt|txt|xml|json|js|css|map|woff2?|ttf|webmanifest)$).*)"],
};
