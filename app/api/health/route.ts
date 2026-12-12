import { NextResponse } from "next/server";
import { ensureSchema, db } from "@/lib/server/db";
import { configured, env } from "@/lib/server/env";

export const dynamic = "force-dynamic";

/** Estado de la automatización. Solo booleanos: nunca expone valores de variables. */
export async function GET() {
  const c = configured();
  let databaseReachable = false;
  let schemaReady = false;
  if (c.database) {
    try {
      await db()`select 1`;
      databaseReachable = true;
      await ensureSchema();
      schemaReady = true;
    } catch {}
  }
  const ready = c.database && databaseReachable && schemaReady && c.resend && c.from;
  return NextResponse.json(
    { ok: ready, configured: c, databaseReachable, schemaReady, dryRun: env.dryRun, environment: process.env.VERCEL_ENV ?? "local" },
    { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );
}
