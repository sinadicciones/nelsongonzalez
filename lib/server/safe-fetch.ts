import "server-only";
import { lookup as dnsLookup, type LookupAddress } from "node:dns";
import http from "node:http";
import https from "node:https";
import { isIP } from "node:net";
import zlib from "node:zlib";
import { isPublicAddress } from "@/lib/ip";

export const GEO_UA = "NelsonGonzalezGEOAudit/1.0 (+https://nelsongonzalez.online/auditoria-visibilidad-ia)";

/** Solo para pruebas locales: permite leer 127.0.0.1. En Vercel nunca se activa. */
const allowPrivate = () => process.env.GEO_ALLOW_PRIVATE === "1" && !process.env.VERCEL && !process.env.VERCEL_ENV;

export class BlockedHostError extends Error {}

/** Resuelve el nombre y rechaza direcciones internas en cada conexión (también protege de DNS rebinding). */
function guardedLookup(hostname: string, options: { all?: boolean } | number, cb: (err: Error | null, address?: string | LookupAddress[], family?: number) => void) {
  dnsLookup(hostname, { all: true, verbatim: true }, (err, addrs) => {
    if (err) return cb(err);
    if (!addrs.length) return cb(new Error("ENOTFOUND"));
    if (!allowPrivate() && addrs.some((a) => !isPublicAddress(a.address))) return cb(new BlockedHostError("Dirección no permitida."));
    if (typeof options === "object" && options?.all) return cb(null, addrs);
    return cb(null, addrs[0].address, addrs[0].family);
  });
}

export type FetchResult = { status: number; url: string; headers: http.IncomingHttpHeaders; body: string; ms: number };

function once(u: URL, timeoutMs: number, maxBytes: number): Promise<Omit<FetchResult, "url" | "ms">> {
  return new Promise((resolve, reject) => {
    if (isIP(u.hostname.replace(/^\[|\]$/g, "")) && !allowPrivate() && !isPublicAddress(u.hostname)) return reject(new BlockedHostError("Dirección no permitida."));
    const mod = u.protocol === "https:" ? https : http;
    const req = mod.request(u, {
      method: "GET",
      lookup: guardedLookup as never,
      headers: { "User-Agent": GEO_UA, Accept: "text/html,text/plain,application/xml;q=0.9,*/*;q=0.5", "Accept-Encoding": "gzip, deflate, br", "Accept-Language": "es-CL,es;q=0.9" },
    });
    const timer = setTimeout(() => req.destroy(new Error("timeout")), timeoutMs);
    req.on("error", (e) => { clearTimeout(timer); reject(e); });
    req.on("response", (res) => {
      const enc = String(res.headers["content-encoding"] ?? "").toLowerCase();
      const stream = enc.includes("br") ? res.pipe(zlib.createBrotliDecompress()) : enc.includes("gzip") ? res.pipe(zlib.createGunzip()) : enc.includes("deflate") ? res.pipe(zlib.createInflate()) : res;
      const chunks: Buffer[] = [];
      let size = 0;
      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        const buf = Buffer.concat(chunks);
        const charset = String(res.headers["content-type"] ?? "").match(/charset=([\w-]+)/i)?.[1] ?? "utf-8";
        let body: string;
        try { body = new TextDecoder(charset).decode(buf); } catch { body = buf.toString("utf8"); }
        resolve({ status: res.statusCode ?? 0, headers: res.headers, body });
      };
      stream.on("data", (c: Buffer) => {
        if (finished) return;
        size += c.length;
        if (size > maxBytes) { chunks.push(c.subarray(0, Math.max(0, maxBytes - (size - c.length)))); res.destroy(); done(); return; }
        chunks.push(c);
      });
      stream.on("end", done);
      stream.on("error", () => done());
    });
    req.end();
  });
}

/** GET con redirecciones manuales (máx. 4), tiempo y tamaño limitados. Cada salto se vuelve a validar. */
export async function safeGet(url: string, { timeoutMs = 8000, maxBytes = 1_500_000 } = {}): Promise<FetchResult> {
  const t0 = Date.now();
  let u = new URL(url);
  for (let hop = 0; hop < 5; hop++) {
    if (u.protocol !== "https:" && u.protocol !== "http:") throw new BlockedHostError("Protocolo no permitido.");
    if (u.username || u.password || (u.port && u.port !== "80" && u.port !== "443")) throw new BlockedHostError("URL no permitida.");
    const r = await once(u, timeoutMs, maxBytes);
    const loc = r.headers.location;
    if (r.status >= 300 && r.status < 400 && loc) { u = new URL(loc, u); continue; }
    return { ...r, url: u.toString(), ms: Date.now() - t0 };
  }
  throw new Error("Demasiadas redirecciones.");
}
