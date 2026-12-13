import { NextResponse } from "next/server";
import { ensureSchema } from "@/lib/server/db";
import { configured, env } from "@/lib/server/env";
import { processDue } from "@/lib/server/flows";
import { purgeExpired } from "@/lib/server/retention";
import { safeEqual } from "@/lib/server/security";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Vercel Cron llama aquí una vez al día: procesa los envíos pendientes y elimina datos vencidos (12 meses).
 * Vercel Cron llama aquí con «Authorization: Bearer $CRON_SECRET». */
export async function GET(req: Request) {
  const auth = req.headers.get("authorization") ?? "";
  if (!env.cronSecret || !safeEqual(auth, `Bearer ${env.cronSecret}`)) return NextResponse.json({ ok: false }, { status: 401 });
  if (!configured().database) return NextResponse.json({ ok: false, error: "db" }, { status: 503 });
  await ensureSchema();
  const total = { processed: 0, sent: 0, skipped: 0, deferred: 0, failed: 0 };
  for (let i = 0; i < 5; i++) {
    const r = await processDue(20);
    for (const k of Object.keys(total) as (keyof typeof total)[]) total[k] += r[k];
    if (r.processed < 20) break;
  }
  const purged = await purgeExpired();
  return NextResponse.json({ ok: true, ...total, purged }, { headers: { "Cache-Control": "no-store" } });
}
