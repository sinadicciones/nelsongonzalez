import "server-only";
import { NextResponse } from "next/server";

export type Body = Record<string, string | string[]>;

/** Acepta JSON (fetch) o formulario HTML (funciona sin JavaScript). */
export async function readBody(req: Request): Promise<{ body: Body; isForm: boolean }> {
  const ct = req.headers.get("content-type") ?? "";
  if (ct.includes("application/json")) {
    const j = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const body: Body = {};
    for (const [k, v] of Object.entries(j)) body[k] = Array.isArray(v) ? v.map(String) : typeof v === "boolean" ? (v ? "on" : "") : String(v ?? "");
    return { body, isForm: false };
  }
  const fd = await req.formData().catch(() => null);
  const body: Body = {};
  fd?.forEach((v, k) => {
    if (typeof v !== "string") return;
    const prev = body[k];
    body[k] = prev === undefined ? v : Array.isArray(prev) ? [...prev, v] : [prev, v];
  });
  return { body, isForm: true };
}

export const one = (b: Body, k: string) => (Array.isArray(b[k]) ? (b[k] as string[])[0] : (b[k] as string | undefined)) ?? "";
export const many = (b: Body, k: string) => (Array.isArray(b[k]) ? (b[k] as string[]) : b[k] ? [b[k] as string] : []);

/**
 * Mismo origen: bloquea envíos de formularios desde otros sitios.
 * Usa primero Sec-Fetch-Site (lo envían los navegadores modernos). Ojo: con una política
 * de referencia «no-referrer», los formularios envían «Origin: null» aunque sean del mismo sitio.
 */
export function sameOrigin(req: Request) {
  const site = req.headers.get("sec-fetch-site");
  if (site) return site === "same-origin" || site === "none";
  const origin = req.headers.get("origin");
  if (!origin || origin === "null") return true;
  try {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? new URL(req.url).host;
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function reply(req: Request, isForm: boolean, data: Record<string, unknown>, redirectTo: string, status = 200) {
  if (isForm) return NextResponse.redirect(new URL(redirectTo, req.url), 303);
  return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
}
