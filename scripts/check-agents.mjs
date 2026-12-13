#!/usr/bin/env node
/**
 * Verifica la preparación para agentes de una URL base (local o producción).
 * Uso: node scripts/check-agents.mjs https://nelsongonzalez.online
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
let failed = 0;
const check = (name, ok, info = "") => {
  if (!ok) failed++;
  console.log(`${ok ? "✓" : "✗"} ${name}${info ? ` — ${info}` : ""}`);
};
/** Vary como lista de tokens (no confundir Accept con Accept-Encoding). */
const varies = (r, h) => (r.headers.get("vary") ?? "").split(",").map((s) => s.trim().toLowerCase()).includes(h.toLowerCase());
const get = (path, headers = {}, redirect = "follow") => fetch(base + path, { headers, redirect });

// 1. Negociación Markdown en la portada
{
  const r = await get("/", { Accept: "text/markdown" });
  const t = await r.text();
  check("Portada con Accept: text/markdown → 200", r.status === 200, String(r.status));
  check("  Content-Type text/markdown", (r.headers.get("content-type") ?? "").startsWith("text/markdown"), r.headers.get("content-type"));
  check("  Vary incluye Accept", varies(r, "Accept"), r.headers.get("vary"));
  check("  Cuerpo Markdown no vacío", t.startsWith("# ") && t.length > 500, `${t.length} caracteres`);
  check("  Incluye «Cuándo usar»", t.includes("Cuándo usar este sitio"));
}
{
  const r = await get("/", { Accept: "text/html" });
  const t = await r.text();
  check("Portada con Accept: text/html → HTML", (r.headers.get("content-type") ?? "").startsWith("text/html") && t.includes("<html"), r.headers.get("content-type"));
  check("  <html lang>", /<html[^>]+lang="es/.test(t));
  check("  canonical", /<link rel="canonical" href="[^"]+"/.test(t), t.match(/<link rel="canonical" href="([^"]+)"/)?.[1]);
  check("  og:image y og:type", t.includes('property="og:image"') && t.includes('property="og:type"'));
  check("  JSON-LD Person con contactPoint y address", t.includes('"contactPoint"') && t.includes('"PostalAddress"'));
}
// 2. Otras páginas y sufijo .md
for (const [p, title] of [["/sobre-mi", "# ¿Quién es"], ["/proyectos/avizora", "# Avizora"], ["/privacidad", "# Privacidad"], ["/diagnostico-ia", "# Diagnóstico con IA"], ["/auditoria-visibilidad-ia", "# Auditoría de visibilidad en IA"], ["/activos-growth", "# Activos digitales de growth"]]) {
  const r = await get(p, { Accept: "text/markdown" });
  const t = await r.text();
  check(`${p} en Markdown (su propio contenido)`, r.status === 200 && (r.headers.get("content-type") ?? "").startsWith("text/markdown") && t.startsWith(title), `${r.status} ${t.split("\n")[0]}`);
}
{
  const r = await get("/index.md");
  check("/index.md → Markdown", r.status === 200 && (r.headers.get("content-type") ?? "").startsWith("text/markdown"));
  const r2 = await get("/skills.md");
  check("/skills.md → Markdown de Skills", r2.status === 200 && (await r2.text()).startsWith("# Skills"));
}
// 3. 404 para agentes
{
  const r = await get("/__probe-404-agentes", { Accept: "text/markdown" });
  const t = await r.text();
  check("404 con Accept: text/markdown → status 404", r.status === 404, String(r.status));
  check("  Content-Type text/markdown", (r.headers.get("content-type") ?? "").startsWith("text/markdown"));
  check("  Cuerpo explica el error y enlaza llms.txt / sitemap", t.length > 20 && t.includes("llms.txt") && t.includes("sitemap.xml"));
  const h = await get("/__probe-404-agentes", { Accept: "text/html" });
  check("404 con Accept: text/html → HTML 404", h.status === 404 && (h.headers.get("content-type") ?? "").startsWith("text/html"), String(h.status));
  const m = await get("/no-existe.md");
  check("/no-existe.md → 404", m.status === 404, String(m.status));
}
// 4. Archivos para máquinas
{
  const r = await get("/llms.txt");
  const t = await r.text();
  check("llms.txt", r.status === 200 && t.startsWith("# ") && /\n> /.test(t));
  check("  sección When to use", /## When to use/.test(t));
  const f = await get("/llms-full.txt");
  check("llms-full.txt", f.status === 200 && (await f.text()).length > 5000);
  const rb = await get("/robots.txt");
  check("robots.txt con sitemap", rb.status === 200 && /Sitemap:/i.test(await rb.text()));
  const sm = await get("/sitemap.xml");
  check("sitemap.xml", sm.status === 200 && (await sm.text()).includes("<urlset"));
}
// 5. Páginas de confianza (rutas estándar)
for (const [from, to] of [["/about", "/sobre-mi"], ["/contact", "/contacto"], ["/privacy", "/privacidad"]]) {
  const r = await get(from, {}, "manual");
  check(`${from} → ${to}`, [301, 308].includes(r.status) && (r.headers.get("location") ?? "").endsWith(to), `${r.status} ${r.headers.get("location")}`);
  const page = await get(to);
  const text = (await page.text()).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, " ").replace(/\s+/g, " ");
  check(`  ${to} con ≥ 500 caracteres`, page.status === 200 && text.length >= 500, `${text.length}`);
}
// 6. Agentes no rompen la app
{
  const r = await get("/api/health");
  check("API no afectada por la negociación", r.status === 200 && (r.headers.get("content-type") ?? "").includes("json"));
}

console.log(failed ? `\n${failed} chequeo(s) fallaron` : "\nTodo OK");
process.exit(failed ? 1 : 0);
