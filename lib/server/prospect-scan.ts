import "server-only";
import { GEMINI_AGENT, parseRobots, robotsAllows, SEARCH_AGENTS } from "@/content/geo";
import { fingerprint, type Fingerprint, type SiteExtras } from "@/content/prospect";
import { env } from "./env";
import { safeGet } from "./safe-fetch";

/** Solo para pruebas locales (servidor simulado). En Vercel siempre se usa la API real. */
const ZENROWS = (!process.env.VERCEL && !process.env.VERCEL_ENV && process.env.ZENROWS_BASE_URL) || "https://api.zenrows.com/v1/";

export class ScanError extends Error {
  constructor(public code: "url" | "bloqueado" | "zenrows" | "sin_creditos" | "sitio", public detail = "") { super(code); }
}

type Attempt = { label: string; credits: number; params: Record<string, string> };

/**
 * Lee la página con navegador real (JavaScript activo: así aparecen los píxeles que carga Google Tag Manager).
 * Si el sitio bloquea, reintenta con proxy residencial de Chile. Créditos aproximados según ZenRows: 5 y 25.
 */
const ATTEMPTS: Attempt[] = [
  { label: "ZenRows (navegador)", credits: 5, params: { js_render: "true", wait: "3000", block_resources: "image,media,font", original_status: "true" } },
  { label: "ZenRows (navegador + proxy residencial CL)", credits: 25, params: { js_render: "true", premium_proxy: "true", proxy_country: "cl", wait: "3000", block_resources: "image,media,font", original_status: "true" } },
];

const looksBlocked = (body: string) => /cf-chl|challenge-platform|Just a moment\.\.\.|Attention Required!|captcha-delivery|px-captcha/i.test(body.slice(0, 30_000));

async function zenrows(url: string, signal: AbortSignal) {
  let credits = 0;
  let last = "";
  for (const a of ATTEMPTS) {
    const q = new URLSearchParams({ url, apikey: env.zenrowsKey, ...a.params });
    const res = await fetch(`${ZENROWS}?${q.toString()}`, { signal, headers: { Accept: "text/html" } }).catch((e) => {
      throw new ScanError("zenrows", (e as Error).name === "AbortError" ? "tiempo agotado" : "sin conexión");
    });
    const body = await res.text().catch(() => "");
    // Solo se registra el estado y el código de ZenRows: nunca la clave (va en la URL de la petición, no en la respuesta).
    const code = body.trimStart().startsWith("{") ? (body.match(/"code"\s*:\s*"([\w.-]{1,40})"/)?.[1] ?? "") : "";
    if (res.ok && !looksBlocked(body)) {
      // Créditos según la tabla de ZenRows (el header de costo puede venir en otra unidad o con decimales).
      credits += a.credits;
      return { html: body, credits, fetchedWith: a.label, status: Number(res.headers.get("zr-status")) || res.status };
    }
    if (res.ok) credits += a.credits;
    last = `zenrows ${res.status} ${code}`.trim();
    console.warn(`[zenrows] ${a.label} → ${res.status} ${code}`);
    if (res.status === 401 || res.status === 402 || /AUTH|BLK0001/i.test(code)) throw new ScanError("sin_creditos", last);
    if (res.status === 429) throw new ScanError("zenrows", last);
    // Con original_status, un 404 o 410 del sitio es real: otro intento no lo arregla.
    if (res.status === 404 || res.status === 410) throw new ScanError("sitio", last);
  }
  throw new ScanError("bloqueado", last);
}

/** robots.txt, sitemap y llms.txt: archivos públicos, se leen directo (no gastan créditos). */
async function extras(origin: string): Promise<SiteExtras> {
  const ok = async (u: string, test: (b: string, t: string) => boolean) => {
    try {
      const r = await safeGet(u, { timeoutMs: 6000, maxBytes: 400_000 });
      return r.status >= 200 && r.status < 300 && test(r.body, String(r.headers["content-type"] ?? ""));
    } catch {
      return false;
    }
  };
  const out: SiteExtras = { robotsFound: false, aiAgentsBlocked: [], sitemap: false, llms: false };
  const [robots, llms] = await Promise.all([
    safeGet(`${origin}/robots.txt`, { timeoutMs: 6000, maxBytes: 300_000 }).catch(() => null),
    ok(`${origin}/llms.txt`, (b, t) => !/html/i.test(t) && !/^\s*</.test(b) && b.trim().length > 20),
  ]);
  out.llms = llms;
  let declared: string[] = [];
  if (robots && robots.status >= 200 && robots.status < 300 && !/html/i.test(String(robots.headers["content-type"] ?? ""))) {
    out.robotsFound = true;
    const parsed = parseRobots(robots.body);
    out.aiAgentsBlocked = [...SEARCH_AGENTS.filter((a) => a !== "Googlebot" && a !== "Bingbot"), GEMINI_AGENT, "GPTBot", "ChatGPT-User"].filter((a) => !robotsAllows(parsed, a, "/"));
    declared = parsed.sitemaps.slice(0, 2);
  }
  for (const u of [...declared, `${origin}/sitemap.xml`, `${origin}/sitemap_index.xml`]) {
    if (await ok(u, (b) => /<(urlset|sitemapindex)[\s>]/i.test(b))) { out.sitemap = true; break; }
  }
  return out;
}

export async function scanProspect(url: string, signal: AbortSignal): Promise<{ fp: Fingerprint; credits: number }> {
  const u = new URL(url);
  // La página la descarga ZenRows desde sus servidores; robots.txt y compañía pasan por safeGet,
  // que rechaza direcciones internas.
  const [page, ex] = await Promise.all([zenrows(url, signal), extras(u.origin)]);
  return { fp: fingerprint(page.html, { url, finalUrl: url, status: page.status, fetchedWith: page.fetchedWith }, ex), credits: page.credits };
}
