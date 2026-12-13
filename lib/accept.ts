/**
 * Negociación de contenido para agentes (acceptmarkdown.com).
 * Devuelve true cuando el cliente prefiere Markdown sobre HTML según el header Accept (RFC 9110, valores q).
 * Los navegadores nunca piden text/markdown, así que siempre reciben HTML.
 */
export function prefersMarkdown(accept: string | null | undefined): boolean {
  if (!accept) return false;
  let md = 0;
  let html = 0;
  for (const part of accept.split(",")) {
    const [type, ...params] = part.trim().toLowerCase().split(";");
    const qp = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    const q = qp ? Number(qp.slice(2)) : 1;
    if (!Number.isFinite(q)) continue;
    const t = type.trim();
    if (t === "text/markdown" || t === "text/x-markdown") md = Math.max(md, q);
    else if (t === "text/html" || t === "application/xhtml+xml") html = Math.max(html, q);
  }
  return md > 0 && md >= html;
}
