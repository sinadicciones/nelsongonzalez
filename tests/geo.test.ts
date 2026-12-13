import { test } from "node:test";
import assert from "node:assert/strict";
import {
  analyzeHtml, buildQueries, buildSlots, checkDefs, computeChecks, normalizeSiteUrl, overallScore, parseRobots, presenceScore, readAnswer, robotsAllows,
  sanitizeGeoInput, techScore, type ScanFacts,
} from "../content/geo.ts";
import { isPublicAddress } from "../lib/ip.ts";

test("normaliza el sitio al origen y rechaza lo que no es un dominio público", () => {
  assert.equal(normalizeSiteUrl("empresa.cl/servicios?x=1")?.toString(), "https://empresa.cl/");
  assert.equal(normalizeSiteUrl("http://www.empresa.cl")?.toString(), "http://www.empresa.cl/");
  for (const bad of ["localhost", "ftp://empresa.cl", "https://user:pw@empresa.cl", "https://empresa.cl:8080", "http://127.0.0.1", ""]) assert.equal(normalizeSiteUrl(bad), null, bad);
});

test("la entrada exige marca, sitio y al menos una palabra clave", () => {
  assert.equal(sanitizeGeoInput({ brand: "Acme", website: "acme.cl", keywords: [] }), null);
  const i = sanitizeGeoInput({ brand: "Acme", website: "acme.cl", keywords: ["grúas", "", "repuestos", "x", "y"], country: "ZZ", platform: "nada" })!;
  assert.deepEqual(i.keywords, ["grúas", "repuestos", "x"]);
  assert.equal(i.country, "CL");
  assert.equal(i.platform, "no-se");
});

test("las preguntas a la IA no nombran la marca auditada", () => {
  const i = sanitizeGeoInput({ brand: "Acme", website: "acme.cl", keywords: ["arriendo de grúas"], city: "Santiago", audience: "b2b" })!;
  const [q] = buildQueries(i);
  assert.match(q, /arriendo de grúas para mi empresa en Santiago, Chile/);
  assert.doesNotMatch(q, /acme/i);
});

test("robots.txt: grupo más específico, regla más larga y comodín", () => {
  const r = parseRobots("User-agent: *\nDisallow: /admin\n\nUser-agent: GPTBot\nUser-agent: PerplexityBot\nDisallow: /\n\nUser-agent: Googlebot\nAllow: /\nSitemap: https://a.cl/sitemap.xml");
  assert.equal(robotsAllows(r, "PerplexityBot"), false);
  assert.equal(robotsAllows(r, "OAI-SearchBot"), true);
  assert.equal(robotsAllows(r, "OAI-SearchBot", "/admin/x"), false);
  assert.equal(robotsAllows(r, "Googlebot"), true);
  assert.deepEqual(r.sitemaps, ["https://a.cl/sitemap.xml"]);
  assert.equal(robotsAllows(parseRobots("User-agent: *\nDisallow: /\nAllow: /$"), "Bingbot", "/"), true);
  assert.equal(robotsAllows(parseRobots(""), "Bingbot"), true);
});

const html = `<!doctype html><html lang="es-CL"><head><title>Arriendo de grúas en Santiago | Acme</title>
<meta name="description" content="Arriendo de grúas y mantención para empresas en Santiago, con operador y respuesta en 24 horas.">
<link rel="canonical" href="https://acme.cl/"><meta property="og:title" content="Acme">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"LocalBusiness","name":"Acme"},{"@type":"FAQPage"}]}</script>
<script>var x = "no cuenta como texto";</script></head><body><h1>Arriendo de grúas</h1><p>${"Texto real sobre grúas y servicios. ".repeat(60)}</p><img src="/wp-content/a.png"></body></html>`;

test("lee el HTML: título, descripción, H1, JSON-LD, palabras y plataforma", () => {
  const h = analyzeHtml(html, ["arriendo de grúas", "venta de repuestos"], "Acme");
  assert.equal(h.h1, 1);
  assert.equal(h.lang, "es-CL");
  assert.ok(h.canonical && h.og);
  assert.deepEqual(h.jsonLdTypes.sort(), ["FAQPage", "LocalBusiness"]);
  assert.ok(h.words > 300);
  assert.deepEqual(h.keywordHits, ["arriendo de grúas"]);
  assert.equal(h.brandInText, true);
  assert.equal(h.detected, "wordpress");
});

const facts = (over: Partial<ScanFacts> = {}): ScanFacts => ({
  url: "https://acme.cl/", finalUrl: "https://acme.cl/", status: 200, https: true, blocked: false, error: null, ms: 800, noindexHeader: false,
  html: analyzeHtml(html, ["arriendo de grúas"], "Acme"), robotsFound: true,
  agents: { Googlebot: true, Bingbot: true, "OAI-SearchBot": true, PerplexityBot: true, "Claude-SearchBot": true, "Google-Extended": true }, sitemap: true, llms: true, ...over,
});

test("un sitio bien preparado obtiene 100 y cada chequeo tiene definición", () => {
  const checks = computeChecks(facts(), { keywords: ["arriendo de grúas"] });
  assert.equal(checks.length, checkDefs.length);
  assert.deepEqual(techScore(checks), { score: 100, partial: false });
});

test("bloquear rastreadores y no tener portada legible baja el puntaje y lo marca parcial", () => {
  const blocked = computeChecks(facts({ agents: { Googlebot: true, Bingbot: false, "OAI-SearchBot": false, PerplexityBot: false, "Claude-SearchBot": true, "Google-Extended": false } }), { keywords: ["arriendo de grúas"] });
  assert.equal(blocked.find((c) => c.id === "bots")!.status, "fail");
  assert.ok(techScore(blocked).score < 90);
  const unread = computeChecks(facts({ status: 403, blocked: true, html: null }), { keywords: ["x"] });
  assert.equal(unread.find((c) => c.id === "access")!.status, "fail");
  assert.equal(techScore(unread).partial, true);
});

test("lee la respuesta de la IA: mención, cita, lista de empresas y competidores", () => {
  const i = { brand: "Acme", website: "https://acme.cl/", competitors: ["Grúas Sur"] };
  const a = readAnswer({ query: "q", text: "1. Grúas Sur — gruassur.cl\n2. Acme — acme.cl\nEMPRESAS: Grúas Sur | Acme", citations: ["https://www.acme.cl/servicios"], results: ["https://gruassur.cl"] }, i);
  assert.deepEqual(a.companies, ["Grúas Sur", "Acme"]);
  assert.ok(a.mentioned && a.cited && !a.seen);
  assert.deepEqual(a.competitors, ["Grúas Sur"]);
  assert.doesNotMatch(a.text, /EMPRESAS:/);
  const b = readAnswer({ query: "q", text: "Te recomiendo Grúas Norte.", citations: [], results: ["https://acme.cl/"] }, i);
  assert.ok(!b.mentioned && !b.cited && b.seen);
  assert.equal(presenceScore([a, b, null]), Math.round((85 + 15) / 2));
  assert.equal(presenceScore([null]), null);
  assert.equal(overallScore(80, null), 80);
  assert.equal(overallScore(80, 50), 68);
});

test("solo se permiten direcciones IP públicas", () => {
  for (const ip of ["10.0.0.1", "127.0.0.1", "169.254.169.254", "172.16.5.4", "192.168.1.1", "100.64.0.1", "0.0.0.0", "::1", "fd00::1", "fe80::1", "::ffff:127.0.0.1"]) assert.equal(isPublicAddress(ip), false, ip);
  for (const ip of ["8.8.8.8", "190.98.1.1", "2606:4700::1111"]) assert.equal(isPublicAddress(ip), true, ip);
});

test("cada palabra clave se pregunta a cada motor y la respuesta guarda qué IA respondió", () => {
  assert.deepEqual(buildSlots(2, ["chatgpt", "gemini"]), [{ q: 0, engine: "chatgpt" }, { q: 0, engine: "gemini" }, { q: 1, engine: "chatgpt" }, { q: 1, engine: "gemini" }]);
  assert.deepEqual(buildSlots(3, []), []);
  const a = readAnswer({ query: "q", text: "Acme es buena.\nEMPRESAS: Acme | Otra", citations: ["https://acme.cl/x"], results: [] }, { brand: "Acme", website: "https://acme.cl/", competitors: [] }, "gemini");
  assert.equal(a.engine, "gemini");
  assert.equal(a.mentioned, true);
  assert.equal(a.cited, true);
});
