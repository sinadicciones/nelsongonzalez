import "server-only";
import { analyzeHtml, GEMINI_AGENT, parseRobots, robotsAllows, SEARCH_AGENTS, type GeoInput, type ScanFacts } from "@/content/geo";
import { BlockedHostError, safeGet } from "@/lib/server/safe-fetch";

const looksBlocked = (status: number, body: string) =>
  status === 401 || status === 403 || status === 429 || status === 503 || /cf-chl|challenge-platform|Just a moment\.\.\.|Attention Required!|captcha/i.test(body.slice(0, 20_000));

const ok = async (url: string, test: (body: string, type: string) => boolean, maxBytes = 300_000) => {
  try {
    const r = await safeGet(url, { timeoutMs: 6000, maxBytes });
    return r.status >= 200 && r.status < 300 && test(r.body, String(r.headers["content-type"] ?? ""));
  } catch {
    return false;
  }
};

/** Lee la portada, robots.txt, sitemap y llms.txt del sitio. Solo mide: no interpreta. */
export async function scanSite(input: GeoInput): Promise<ScanFacts> {
  const facts: ScanFacts = {
    url: input.website, finalUrl: input.website, status: null, https: input.website.startsWith("https:"), blocked: false, error: null, ms: 0,
    noindexHeader: false, html: null, robotsFound: false, agents: {}, sitemap: false, llms: false,
  };
  let origin = new URL(input.website).origin;
  try {
    const r = await safeGet(input.website, { timeoutMs: 9000, maxBytes: 2_000_000 });
    facts.status = r.status;
    facts.finalUrl = r.url;
    facts.ms = r.ms;
    facts.https = r.url.startsWith("https:");
    origin = new URL(r.url).origin;
    facts.blocked = looksBlocked(r.status, r.body);
    facts.noindexHeader = /noindex|none/i.test(String(r.headers["x-robots-tag"] ?? ""));
    if (r.status < 400 && !facts.blocked && /html/i.test(String(r.headers["content-type"] ?? "text/html"))) facts.html = analyzeHtml(r.body, input.keywords, input.brand);
  } catch (e) {
    facts.error = e instanceof BlockedHostError ? "Esa dirección no se puede revisar." : /timeout/i.test(String((e as Error)?.message)) ? "El sitio tardó demasiado en responder." : "No se pudo conectar con el sitio. Revisa la dirección.";
    return facts;
  }

  const [robots, llms] = await Promise.all([
    safeGet(`${origin}/robots.txt`, { timeoutMs: 6000, maxBytes: 300_000 }).catch(() => null),
    ok(`${origin}/llms.txt`, (b, t) => !/html/i.test(t) && !/^\s*</.test(b) && b.trim().length > 20, 200_000),
  ]);
  facts.llms = llms;
  let declared: string[] = [];
  if (robots && robots.status >= 200 && robots.status < 300 && !/html/i.test(String(robots.headers["content-type"] ?? ""))) {
    facts.robotsFound = true;
    const parsed = parseRobots(robots.body);
    for (const a of [...SEARCH_AGENTS, GEMINI_AGENT]) facts.agents[a] = robotsAllows(parsed, a, "/");
    declared = parsed.sitemaps.slice(0, 2);
  }
  const isSitemap = (b: string) => /<(urlset|sitemapindex)[\s>]/i.test(b);
  for (const u of [...declared, `${origin}/sitemap.xml`, `${origin}/sitemap_index.xml`]) {
    if (await ok(u, isSitemap, 400_000)) { facts.sitemap = true; break; }
  }
  return facts;
}
