import "server-only";
import { NextResponse } from "next/server";
import type { Check, GeoAnswer, GeoInput, GeoReport, Slot } from "@/content/geo";
import { db } from "@/lib/server/db";

export const json = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
export const fail = (status: number, error: string) => json({ error }, status);

export async function readJson(req: Request, max = 20_000): Promise<Record<string, unknown> | null> {
  try {
    const raw = await req.text();
    if (raw.length > max) return null;
    const v = JSON.parse(raw);
    return v && typeof v === "object" ? (v as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export type GeoScanStored = { checks: Check[]; tech: number; partial: boolean; detected: string | null; queries: string[]; finalUrl: string; slots?: Slot[] };

/** Auditorías anteriores a ChatGPT y Gemini: una respuesta de Claude por pregunta. */
export const slotsOf = (s: GeoScanStored): Slot[] => s.slots ?? s.queries.map((_, q) => ({ q, engine: "claude" as const }));
export type GeoRow = { token: string; input: GeoInput; scan: GeoScanStored; answers: (GeoAnswer | null)[]; report: GeoReport | null };

/** Auditoría reciente (la IA solo trabaja sobre auditorías de las últimas 2 horas). */
export async function loadAudit(ref: unknown, maxAge = "2 hours"): Promise<GeoRow | null> {
  if (typeof ref !== "string" || !/^[\w-]{6,40}$/.test(ref)) return null;
  const rows = (await db()`select token, input, scan, answers, report from geo_audits where token = ${ref} and created_at > now() - ${maxAge}::interval`) as GeoRow[];
  return rows[0] ?? null;
}
